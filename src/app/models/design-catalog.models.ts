export type PlatformSource =
  | 'Livspace'
  | 'HomeLane'
  | 'Houzz'
  | 'Design Cafe'
  | 'Architectural Digest';

export type DesignCategory =
  | 'tv_unit'
  | 'kitchen'
  | 'modular_kitchen'
  | 'wardrobe'
  | 'balcony'
  | 'balcony_deck'
  | 'bathroom'
  | 'pooja'
  | 'ceiling'
  | 'false_ceiling'
  | 'foyer'
  | 'dining'
  | 'bedroom'
  | 'bedroom_decor'
  | 'living_decor';

export interface DesignPhotoItem {
  id: string;
  title: string;
  category: DesignCategory;
  categoryLabel: string;
  style: string;
  platform: PlatformSource;
  imageUrl: string;
  materials: string;
  highlights: string[];
  estimatedCost: number; // in INR
  applicableScopeKeywords: string[];
}
