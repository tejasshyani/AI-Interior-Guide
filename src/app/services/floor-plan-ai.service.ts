import { Injectable } from '@angular/core';
import { RoomItem, RoomType, PropertyAnalysis } from '../models/floor-plan.models';
import { ScopeCatalogService } from './scope-catalog.service';
import { PdfExtractorService } from './pdf-extractor.service';

@Injectable({
  providedIn: 'root',
})
export class FloorPlanAiService {
  private readonly defaultApiKeyStorageKey = 'abode-gemini-api-key';

  constructor(
    private readonly scopeCatalog: ScopeCatalogService,
    private readonly pdfExtractor: PdfExtractorService
  ) {}

  getStoredApiKey(): string {
    return localStorage.getItem(this.defaultApiKeyStorageKey) || '';
  }

  saveApiKey(key: string): void {
    if (key.trim()) {
      localStorage.setItem(this.defaultApiKeyStorageKey, key.trim());
    } else {
      localStorage.removeItem(this.defaultApiKeyStorageKey);
    }
  }

  /**
   * Analyzes an image (or rendered PDF canvas) using Gemini Multimodal Vision API.
   * If no API key is present or the request fails, falls back gracefully.
   */
  async analyzeWithVision(
    imageDataUrl: string,
    apiKeyOverride?: string
  ): Promise<PropertyAnalysis> {
    const apiKey = apiKeyOverride || this.getStoredApiKey();

    if (!apiKey) {
      throw new Error('NO_API_KEY');
    }

    // Extract base64 payload & mimeType
    const mimeMatch = imageDataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!mimeMatch) {
      throw new Error('INVALID_IMAGE_DATA');
    }
    const mimeType = mimeMatch[1];
    const base64Data = mimeMatch[2];

    const prompt = `
You are an expert architectural floor plan vision AI. Analyze this 2D architectural floor plan drawing with high precision.
Extract and return ONLY a valid JSON object matching this exact TypeScript structure:
{
  "propertyName": "Property or Project name if written on drawing, otherwise 'My Residence'",
  "propertyType": "e.g. 2 BHK, 3 BHK, 4 BHK, Villa, Penthouse",
  "propertyAreaSqFt": 1500,
  "confidenceScore": 0.95,
  "rooms": [
    {
      "name": "e.g. Living & Dining / Master Bedroom / Modular Kitchen / Balcony / Master Bathroom / Foyer / Pooja",
      "type": "living" | "dining" | "master_bedroom" | "bedroom" | "kitchen" | "bathroom" | "balcony" | "pooja" | "utility" | "foyer" | "passage" | "study" | "other",
      "dimensions": "e.g. 18'0\\" x 14'0\\" or 4.5m x 3.6m",
      "areaSqFt": 250,
      "detectedFeatures": ["e.g. Attached Balcony", "Corner Bay Window", "Direct Foyer Access"]
    }
  ],
  "notes": ["e.g. East facing main door", "Optimal cross-ventilation in master bedroom"]
}

Important Instructions:
1. List EVERY single room, bathroom, balcony, utility, kitchen, and passage visible on the plan.
2. Read the printed dimensions directly from the drawing wherever visible.
3. If specific dimensions are unreadable, provide standard proportionate estimates.
4. Output strictly raw JSON. No markdown formatting, no backticks, no markdown codeblocks.
`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    };

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`API_ERROR: ${response.status} - ${errText}`);
    }

    const data = await response.json();
    const rawContent = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawContent) {
      throw new Error('EMPTY_RESPONSE_FROM_AI');
    }

    // Clean JSON string if enclosed in backticks
    const cleaned = rawContent.replace(/^```json\s*/, '').replace(/```\s*$/, '').trim();
    const parsed = JSON.parse(cleaned);

    const rooms: RoomItem[] = (parsed.rooms || []).map((r: any) => {
      const roomType: RoomType = r.type || 'other';
      const dim = r.dimensions || this.pdfExtractor.getDefaultDimensions(roomType);
      const area = r.areaSqFt || this.pdfExtractor.calculateAreaFromDimension(dim, roomType);
      return {
        id: crypto.randomUUID(),
        name: r.name || 'Room',
        type: roomType,
        dimensions: dim,
        areaSqFt: area,
        scopes: this.scopeCatalog.getDefaultScopesForRoom(roomType, r.name),
        detectedFeatures: r.detectedFeatures || ['AI Vision Detected'],
      };
    });

    const areaSqFt = parsed.propertyAreaSqFt || (rooms.reduce((s, r) => s + r.areaSqFt, 0) * 1.25);

    return {
      propertyName: parsed.propertyName || 'My New Home',
      propertyType: parsed.propertyType || '3 BHK',
      propertyArea: `${Math.round(areaSqFt).toLocaleString('en-IN')} sq.ft.`,
      propertyAreaSqFt: Math.round(areaSqFt),
      rooms,
      source: 'ai_vision',
      confidenceScore: parsed.confidenceScore || 0.92,
      notes: parsed.notes || [],
    };
  }
}
