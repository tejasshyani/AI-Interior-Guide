import { Injectable } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist';
import { RoomItem, RoomType } from '../models/floor-plan.models';
import { ScopeCatalogService } from './scope-catalog.service';

export interface ExtractedPdfData {
  rawText: string;
  pageCount: number;
  previewImageUrl: string;
  hasSelectableText: boolean;
  detectedBhk?: string;
  detectedArea?: string;
  detectedAreaSqFt?: number;
  detectedRooms: RoomItem[];
}

@Injectable({
  providedIn: 'root',
})
export class PdfExtractorService {
  constructor(private readonly scopeCatalog: ScopeCatalogService) {
    this.initWorker();
  }

  private initWorker(): void {
    if (typeof window !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
    }
  }

  /**
   * Reads a PDF File, extracts text content across pages, and generates a rendered canvas preview.
   */
  async extractPdf(file: File): Promise<ExtractedPdfData> {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;

    let fullText = '';
    let previewImageUrl = '';

    // Render Page 1 to Canvas for high-res preview and possible vision analysis
    if (pageCount > 0) {
      try {
        const firstPage = await pdfDoc.getPage(1);
        const viewport = firstPage.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          await (firstPage.render as any)({
            canvasContext: ctx,
            viewport: viewport,
            canvas: canvas,
          }).promise;
          previewImageUrl = canvas.toDataURL('image/jpeg', 0.85);
        }
      } catch (err) {
        console.warn('Could not render PDF preview canvas:', err);
      }
    }

    // Extract text from pages
    for (let i = 1; i <= Math.min(pageCount, 5); i++) {
      const page = await pdfDoc.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str || '')
        .join(' ');
      fullText += `\n--- Page ${i} ---\n` + pageText;
    }

    const hasSelectableText = fullText.trim().length > 30;
    const parsed = this.parseTextData(fullText);

    return {
      rawText: fullText,
      pageCount,
      previewImageUrl,
      hasSelectableText,
      detectedBhk: parsed.bhk,
      detectedArea: parsed.areaString,
      detectedAreaSqFt: parsed.areaSqFt,
      detectedRooms: parsed.rooms,
    };
  }

  /**
   * Uses heuristic pattern matching and regex to extract BHK, total area, and room dimensions.
   */
  parseTextData(text: string): {
    bhk?: string;
    areaString?: string;
    areaSqFt?: number;
    rooms: RoomItem[];
  } {
    let bhk: string | undefined;
    let areaString: string | undefined;
    let areaSqFt: number | undefined;

    // 1. Detect BHK
    const bhkMatch = text.match(/\b([1-6])\s*(?:BHK|BEDROOM|B\.H\.K|BED)\b/i);
    if (bhkMatch) {
      bhk = `${bhkMatch[1]} BHK`;
    } else if (/STUDIO/i.test(text)) {
      bhk = 'Studio Apartment';
    } else if (/PENTHOUSE/i.test(text)) {
      bhk = 'Penthouse';
    } else if (/VILLA/i.test(text)) {
      bhk = '4 BHK Villa';
    }

    // 2. Detect Total Area from printed labels (e.g. "Total Area: 1450 sq.ft.", "SBA: 1650 sft", "1250 SQFT")
    const areaRegexes = [
      /(?:SUPER\s*BUILT-?UP|SBA|SALEABLE|BUILT-?UP|CARPET|TOTAL|UNIT)\s*(?:AREA)?\s*[:=\-]?\s*([0-9,]+(?:\.[0-9]+)?)\s*(?:SQ\.?\s*FT|SQFT|SFT|SQM|SQ\.?\s*M)?/i,
      /\b([0-9]{3,5}(?:\.[0-9]+)?)\s*(?:SQ\.?\s*FT|SQFT|SFT)\b/i,
      /\b([0-9]{2,4}(?:\.[0-9]+)?)\s*(?:SQ\.?\s*M|SQM|SQMTR)\b/i,
    ];

    for (const regex of areaRegexes) {
      const match = text.match(regex);
      if (match) {
        let num = parseFloat(match[1].replace(/,/g, ''));
        // If in sq. meters (e.g. 120 sq.m), convert to sq.ft (* 10.764)
        if (/SQ\.?\s*M|SQM/i.test(match[0]) && num < 600) {
          num = num * 10.764;
        }
        if (!isNaN(num) && num >= 300 && num <= 25000) {
          areaSqFt = Math.round(num);
          areaString = `${areaSqFt.toLocaleString('en-IN')} sq.ft.`;
          break;
        }
      }
    }

    // 3. Extract Rooms & Dimensions
    const rooms: RoomItem[] = [];
    const roomKeywords = [
      { name: 'Living / Dining', type: 'living' as RoomType, regex: /\b(LIVING(?:\s*(?:ROOM|AREA|&|AND)\s*DINING)?)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Master Bedroom', type: 'master_bedroom' as RoomType, regex: /\b(MASTER\s*BED(?:ROOM)?|M\.?\s*BED(?:ROOM)?)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Kitchen', type: 'kitchen' as RoomType, regex: /\b(KITCHEN|MODULAR\s*KITCHEN)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Bedroom 2', type: 'bedroom' as RoomType, regex: /\b(BEDROOM\s*2|BED\s*2|CHILDREN'?S?\s*BEDROOM|GUEST\s*BED(?:ROOM)?)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Bedroom 3', type: 'bedroom' as RoomType, regex: /\b(BEDROOM\s*3|BED\s*3|KIDS?\s*BED(?:ROOM)?)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Master Bathroom', type: 'bathroom' as RoomType, regex: /\b(MASTER\s*(?:TOILET|BATH|WC)|TOILET\s*1|BATH\s*1)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Common Bathroom', type: 'bathroom' as RoomType, regex: /\b(COMMON\s*(?:TOILET|BATH|WC)|TOILET\s*2|BATH\s*2|TOILET|BATH)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Balcony / Deck', type: 'balcony' as RoomType, regex: /\b(BALCONY|DECK|TERRACE|SITOUT)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Utility / Dry Balcony', type: 'utility' as RoomType, regex: /\b(UTILITY|WASH\s*AREA|DRY\s*BALCONY)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Pooja Room', type: 'pooja' as RoomType, regex: /\b(POOJA(?:\s*ROOM|\s*SPACE)?|MANDIR)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
      { name: 'Foyer / Entry', type: 'foyer' as RoomType, regex: /\b(FOYER|ENTRY|ENTRANCE\s*LOBBY)\s*[:\-]?\s*([0-9'\s"xX×*.,\-–—mftin]+)?/i },
    ];

    for (const kw of roomKeywords) {
      const match = text.match(kw.regex);
      if (match) {
        let dimStr = match[2] ? match[2].trim() : '';
        dimStr = dimStr.replace(/^[:\-–—\s]+/, '').replace(/[\s\r\n]+/g, ' ');
        if (!dimStr || !/[0-9]/.test(dimStr)) {
          dimStr = this.getDefaultDimensions(kw.type);
        }

        const area = this.calculateAreaFromDimension(dimStr, kw.type);
        const scopes = this.scopeCatalog.getDefaultScopesForRoom(kw.type, kw.name);

        rooms.push({
          id: crypto.randomUUID(),
          name: kw.name,
          type: kw.type,
          dimensions: dimStr,
          areaSqFt: area,
          scopes: scopes,
          detectedFeatures: ['Extracted from PDF text layer'],
        });
      }
    }

    // 4. Compute Total Square Feet accurately:
    const totalRoomCarpet = rooms.reduce((sum, r) => sum + r.areaSqFt, 0);

    if (areaSqFt) {
      // If the extracted area is unrealistically lower than room sum, adjust to realistic super built-up
      if (rooms.length > 0 && areaSqFt < totalRoomCarpet) {
        areaSqFt = Math.round(totalRoomCarpet * 1.25);
        areaString = `${areaSqFt.toLocaleString('en-IN')} sq.ft.`;
      }
    } else if (rooms.length > 0) {
      // Standard architectural formula: Carpet sum * 1.25 (includes internal/external walls & circulation)
      areaSqFt = Math.round(totalRoomCarpet * 1.25);
      areaString = `${areaSqFt.toLocaleString('en-IN')} sq.ft.`;
    }

    return {
      bhk,
      areaString,
      areaSqFt,
      rooms,
    };
  }

  /**
   * Robust parser that converts a single dimension token (e.g. `14'6"`, `14-6`, `4500mm`, `4.5m`, `14.5`) into decimal feet.
   */
  parseSingleDimensionToFeet(token: string): number {
    if (!token) return 10;
    const clean = token.trim();

    // 1. Check if token is in millimeters (e.g. 4500, 3600mm, 2400)
    const mmMatch = clean.match(/^([0-9]{4,5})\s*(?:mm)?$/i);
    if (mmMatch) {
      const mm = parseFloat(mmMatch[1]);
      return (mm / 1000) * 3.28084;
    }

    // 2. Check if token is in meters (e.g. 4.5m, 3.65 m)
    const meterMatch = clean.match(/^([0-9]+(?:\.[0-9]+)?)\s*m(?:tr|eters?)?$/i);
    if (meterMatch) {
      return parseFloat(meterMatch[1]) * 3.28084;
    }

    // 3. Check feet & inches (e.g. 14'6", 14'-6", 14ft 6in, 14' 0", 14-6)
    const ftInMatch = clean.match(
      /^([0-9]{1,2}(?:\.[0-9]+)?)\s*(?:'|ft|feet|-)?\s*([0-9]{1,2}(?:\.[0-9]+)?)?\s*(?:"|in|inch|inches)?$/i
    );
    if (
      ftInMatch &&
      (clean.includes("'") || clean.includes('"') || clean.includes('ft') || clean.includes('in') || clean.includes('-'))
    ) {
      const feet = parseFloat(ftInMatch[1]) || 0;
      const inches = ftInMatch[2] ? parseFloat(ftInMatch[2]) : 0;
      return feet + inches / 12;
    }

    // 4. Plain decimal number
    const num = parseFloat(clean);
    if (!isNaN(num)) {
      // If between 1.0 and 8.0, it is likely in meters
      if (num >= 1.0 && num <= 8.5) {
        return num * 3.28084;
      }
      // If between 8.5 and 65, it is in feet
      if (num > 8.5 && num <= 65) {
        return num;
      }
      // If > 1000, it is mm
      if (num >= 1000) {
        return (num / 1000) * 3.28084;
      }
      return num;
    }

    return 10;
  }

  /**
   * Computes accurate square footage from a dimension string like `18'0" × 14'0"`, `14'-6" x 12'-0"`, or `4500 x 3600`.
   */
  calculateAreaFromDimension(dim: string, roomType: RoomType): number {
    const parts = dim.split(/[xX×*]/);
    if (parts.length === 2) {
      const ft1 = this.parseSingleDimensionToFeet(parts[0]);
      const ft2 = this.parseSingleDimensionToFeet(parts[1]);
      if (ft1 > 0 && ft2 > 0) {
        const area = Math.round(ft1 * ft2);
        if (area >= 15 && area <= 2500) {
          return area;
        }
      }
    }

    // Default fallback room areas
    switch (roomType) {
      case 'living': return 250;
      case 'dining': return 120;
      case 'master_bedroom': return 180;
      case 'bedroom': return 140;
      case 'kitchen': return 110;
      case 'bathroom': return 45;
      case 'balcony': return 60;
      case 'pooja': return 25;
      case 'utility': return 35;
      case 'foyer': return 40;
      default: return 100;
    }
  }

  getDefaultDimensions(type: RoomType): string {
    switch (type) {
      case 'living': return '18\'0" × 14\'0"';
      case 'dining': return '12\'0" × 10\'0"';
      case 'master_bedroom': return '14\'0" × 12\'0"';
      case 'bedroom': return '12\'0" × 11\'0"';
      case 'kitchen': return '12\'0" × 9\'0"';
      case 'bathroom': return '8\'0" × 5\'0"';
      case 'balcony': return '10\'0" × 5\'0"';
      case 'pooja': return '5\'0" × 4\'0"';
      case 'utility': return '7\'0" × 5\'0"';
      case 'foyer': return '8\'0" × 5\'0"';
      default: return '10\'0" × 10\'0"';
    }
  }

  /**
   * Generates intelligent preset room layouts when no text or key is available.
   */
  generatePresetRooms(bhkType: string, areaSqFt: number = 1650): RoomItem[] {
    const is2BHK = bhkType.includes('2');
    const is4BHK = bhkType.includes('4') || bhkType.includes('Villa');

    const rooms: { name: string; type: RoomType; dim: string; area: number }[] = [
      { name: 'Living Room', type: 'living', dim: is4BHK ? '22\'0" × 16\'0"' : is2BHK ? '16\'0" × 12\'0"' : '18\'0" × 14\'0"', area: is4BHK ? 350 : is2BHK ? 190 : 252 },
      { name: 'Dining Space', type: 'dining', dim: '12\'0" × 10\'0"', area: 120 },
      { name: 'Master Bedroom', type: 'master_bedroom', dim: is4BHK ? '16\'0" × 14\'0"' : '14\'0" × 12\'0"', area: is4BHK ? 224 : 168 },
      { name: 'Modular Kitchen', type: 'kitchen', dim: '12\'0" × 9\'0"', area: 108 },
      { name: 'Bedroom 2 (Guest / Kids)', type: 'bedroom', dim: '12\'0" × 11\'0"', area: 132 },
    ];

    if (!is2BHK) {
      rooms.push({ name: 'Bedroom 3', type: 'bedroom', dim: '11\'0" × 10\'0"', area: 110 });
    }

    if (is4BHK) {
      rooms.push({ name: 'Bedroom 4 / Study', type: 'bedroom', dim: '12\'0" × 10\'0"', area: 120 });
    }

    rooms.push(
      { name: 'Master Toilet', type: 'bathroom', dim: '8\'0" × 5\'6"', area: 44 },
      { name: 'Common Toilet', type: 'bathroom', dim: '7\'0" × 5\'0"', area: 35 },
      { name: 'Balcony', type: 'balcony', dim: '12\'0" × 5\'0"', area: 60 },
      { name: 'Utility / Dry Balcony', type: 'utility', dim: '7\'0" × 5\'0"', area: 35 },
      { name: 'Pooja Area', type: 'pooja', dim: '5\'0" × 4\'0"', area: 20 },
      { name: 'Foyer', type: 'foyer', dim: '8\'0" × 5\'0"', area: 40 },
    );

    return rooms.map((r) => ({
      id: crypto.randomUUID(),
      name: r.name,
      type: r.type,
      dimensions: r.dim,
      areaSqFt: r.area,
      scopes: this.scopeCatalog.getDefaultScopesForRoom(r.type, r.name),
      detectedFeatures: ['Architectural Blueprint Standard'],
    }));
  }
}
