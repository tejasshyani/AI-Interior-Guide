export type StoredScreen = 'home' | 'upload' | 'analysis' | 'preferences' | 'dashboard';

export type RoomType =
  | 'living'
  | 'dining'
  | 'master_bedroom'
  | 'bedroom'
  | 'kitchen'
  | 'bathroom'
  | 'balcony'
  | 'pooja'
  | 'utility'
  | 'foyer'
  | 'passage'
  | 'study'
  | 'other';

export type ScopeCategory = 'woodwork' | 'ceiling' | 'civil' | 'fixtures' | 'decor';

export interface RoomScopeItem {
  id: string;
  name: string;
  category: ScopeCategory;
  selected: boolean;
  baseCost: number; // Cost in INR
  description?: string;
  icon?: string;
  selectedDesignPhotoUrl?: string;
  selectedDesignTitle?: string;
  selectedDesignPlatform?: string;
  selectedDesignMaterials?: string;
}

export interface RoomItem {
  id: string;
  name: string;
  type: RoomType;
  dimensions: string;
  lengthFt?: number;
  widthFt?: number;
  areaSqFt: number;
  scopes: RoomScopeItem[];
  detectedFeatures?: string[];
  customCost?: number;
  customDesignConfig?: import('./room-customizer.models').RoomDesignConfig;
  customSnapshotUrl?: string;
}

export type ExtractionSource = 'pdf_text' | 'ai_vision' | 'sample_template' | 'manual';

export interface PropertyAnalysis {
  propertyName: string;
  propertyType: string;
  propertyArea: string;
  propertyAreaSqFt: number;
  rooms: RoomItem[];
  source: ExtractionSource;
  rawExtractedText?: string;
  confidenceScore?: number;
  notes?: string[];
}

export interface StoredProject {
  id: string;
  screen: StoredScreen;
  propertyName: string;
  propertyType: string;
  propertyArea: string;
  propertyAreaSqFt: number;
  style: string;
  budgetTier: string;
  priorities: string[];
  rooms: RoomItem[];
  uploadedName: string;
  uploadedIsPdf: boolean;
  imagePreview?: string;
  geminiApiKey?: string;
  createdAt: string;
  updatedAt: string;
}
