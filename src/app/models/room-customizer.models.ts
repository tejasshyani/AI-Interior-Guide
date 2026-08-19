export type WallFinishId =
  | 'italian_stucco'
  | 'fluted_louvers'
  | 'limewash'
  | 'teak_paneling'
  | 'textured_plaster'
  | 'minimal_smooth';

export type CeilingStyleId =
  | 'magnetic_track'
  | 'wooden_rafters'
  | 'shadow_line'
  | 'coffered_tray'
  | 'flat_recessed';

export type CeilingLightTemp =
  | 'warm_3000k'
  | 'neutral_4000k'
  | 'cool_6000k'
  | 'amber_cove';

export type SofaStyleId =
  | 'l_shape_sectional'
  | 'curved_boucle'
  | 'chesterfield_3seater'
  | 'minimal_lowprofile'
  | 'modular_corner';

export type CurtainStyleId =
  | 'motorized_sfold'
  | 'organic_linen'
  | 'roman_blinds'
  | 'venetian_wood';

export type FlooringStyleId =
  | 'italian_marble'
  | 'herringbone_oak'
  | 'wpc_teak_deck'
  | 'matte_vitrified'
  | 'polished_microcement';

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  textDark?: boolean;
}

export interface WallFinishItem {
  id: WallFinishId;
  name: string;
  description: string;
  texturePattern: string;
  premiumMultiplier: number;
}

export interface CeilingStyleItem {
  id: CeilingStyleId;
  name: string;
  description: string;
  features: string[];
}

export interface SofaStyleItem {
  id: SofaStyleId;
  name: string;
  description: string;
  dimensions: string;
}

export interface CurtainStyleItem {
  id: CurtainStyleId;
  name: string;
  description: string;
}

export interface FlooringStyleItem {
  id: FlooringStyleId;
  name: string;
  description: string;
}

export interface RoomDesignConfig {
  wallFinish: WallFinishId;
  wallColor: ColorSwatch;
  ceilingStyle: CeilingStyleId;
  ceilingLight: CeilingLightTemp;
  sofaStyle: SofaStyleId;
  sofaColor: ColorSwatch;
  curtainStyle: CurtainStyleId;
  curtainColor: ColorSwatch;
  flooringStyle: FlooringStyleId;
  accentWallEnabled: boolean;
  notes?: string;
}

export interface MoodboardPreset {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  accentGradient: string;
  config: RoomDesignConfig;
}
