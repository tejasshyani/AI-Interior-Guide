import { Injectable } from '@angular/core';
import {
  CeilingStyleItem,
  ColorSwatch,
  CurtainStyleItem,
  FlooringStyleItem,
  MoodboardPreset,
  RoomDesignConfig,
  SofaStyleItem,
  WallFinishItem,
} from '../models/room-customizer.models';
import { RoomType } from '../models/floor-plan.models';

@Injectable({
  providedIn: 'root',
})
export class RoomCustomizerService {
  // 1. Color Swatches
  readonly wallColors: ColorSwatch[] = [
    { id: 'alabaster', name: 'Alabaster White', hex: '#F5F2EB', textDark: true },
    { id: 'warm_linen', name: 'Warm Linen', hex: '#EBE3D5', textDark: true },
    { id: 'sage_mist', name: 'Sage Mist', hex: '#8FA99C', textDark: true },
    { id: 'dusty_terracotta', name: 'Dusty Terracotta', hex: '#BA6949', textDark: false },
    { id: 'charcoal_noir', name: 'Charcoal Noir', hex: '#24332C', textDark: false },
    { id: 'mustard_ochre', name: 'Mustard Ochre', hex: '#C99B4F', textDark: true },
    { id: 'greige_stone', name: 'Greige Stone', hex: '#D2CBBF', textDark: true },
    { id: 'deep_forest', name: 'Deep Forest', hex: '#1C2C24', textDark: false },
  ];

  readonly sofaColors: ColorSwatch[] = [
    { id: 'charcoal_boucle', name: 'Charcoal Bouclé', hex: '#2F3A35', textDark: false },
    { id: 'tan_leather', name: 'Cognac Tan Leather', hex: '#8D5530', textDark: false },
    { id: 'cream_linen', name: 'Ivory Textured Linen', hex: '#DFD7C7', textDark: true },
    { id: 'emerald_velvet', name: 'Emerald Velvet', hex: '#1B4332', textDark: false },
    { id: 'mustard_suede', name: 'Mustard Suede', hex: '#C4923E', textDark: true },
    { id: 'slate_blue', name: 'Muted Slate Blue', hex: '#4A5B6B', textDark: false },
  ];

  readonly curtainColors: ColorSwatch[] = [
    { id: 'champagne_sheer', name: 'Champagne Sheer', hex: '#F2EADB', textDark: true },
    { id: 'slate_linen', name: 'Slate Gray Linen', hex: '#6D7D76', textDark: false },
    { id: 'deep_olive', name: 'Deep Olive Velvet', hex: '#3D5244', textDark: false },
    { id: 'terracotta_warmth', name: 'Terracotta Blackout', hex: '#B8684A', textDark: false },
    { id: 'pure_snow', name: 'Pure Snow Sheer', hex: '#FAF9F6', textDark: true },
  ];

  // 2. Wall Finishes
  readonly wallFinishes: WallFinishItem[] = [
    {
      id: 'italian_stucco',
      name: 'Italian Stucco Plaster',
      description: 'Lustrous polished plaster with subtle depth and smooth texture.',
      texturePattern: 'stucco',
      premiumMultiplier: 1.15,
    },
    {
      id: 'fluted_louvers',
      name: 'Fluted Charcoal Louvers',
      description: 'Architectural vertical slats creating dynamic rhythm and acoustic dampening.',
      texturePattern: 'fluted',
      premiumMultiplier: 1.3,
    },
    {
      id: 'limewash',
      name: 'Textured Limewash Plaster',
      description: 'Organic, chalky matte aesthetic with natural mineral movement.',
      texturePattern: 'limewash',
      premiumMultiplier: 1.1,
    },
    {
      id: 'teak_paneling',
      name: 'Teak Wood Slat Paneling',
      description: 'Warm natural timber cladding with brass reveal profiles.',
      texturePattern: 'wood_slats',
      premiumMultiplier: 1.25,
    },
    {
      id: 'textured_plaster',
      name: 'Minimal Beige Plaster',
      description: 'Clean uniform fine-grain wall finish suitable for all spaces.',
      texturePattern: 'plaster',
      premiumMultiplier: 1.0,
    },
  ];

  // 3. Ceiling Styles
  readonly ceilingStyles: CeilingStyleItem[] = [
    {
      id: 'magnetic_track',
      name: 'Perimeter Drop & Magnetic Track Channels',
      description: 'Recessed black magnetic track rails with moveable spots & indirect cove LED.',
      features: ['3000K warm cove', 'Adjustable track spots', 'Shadow-reveal perimeter'],
    },
    {
      id: 'wooden_rafters',
      name: 'Wooden Rafters & Linear Coves',
      description: 'Exposed timber rafters with integrated low-glare warm downlights.',
      features: ['Architectural timber depth', 'Even ambient light', 'Statement dining/living focal point'],
    },
    {
      id: 'shadow_line',
      name: 'Architectural Shadow-Line Ceiling',
      description: 'Floating edge ceiling with concealed aluminum profile reveals.',
      features: ['Ultra-minimal aesthetic', 'Zero heavy cornices', 'Seamless flat plane'],
    },
    {
      id: 'coffered_tray',
      name: 'Coffered Tray Ceiling with Gold Cove Trims',
      description: 'Classic dimensional tray grid for grand high-ceiling spaces.',
      features: ['Timeless luxury', 'Dual-step indirect lighting', 'Acoustic treatment'],
    },
    {
      id: 'flat_recessed',
      name: 'Minimal Flat with Anti-Glare Spots',
      description: 'Clean flush ceiling with high-CRI 90+ deep recessed spotlights.',
      features: ['Clean unobtrusive look', 'Zero ceiling height loss', 'Directional task lighting'],
    },
  ];

  // 4. Sofa Styles
  readonly sofaStyles: SofaStyleItem[] = [
    {
      id: 'l_shape_sectional',
      name: 'L-Shape Lounge Sectional',
      description: 'Expansive family seating with chaise lounge extension and plush backrests.',
      dimensions: '10\'6" × 6\'2"',
    },
    {
      id: 'curved_boucle',
      name: 'Curved Organic Bouclé Sofa',
      description: 'Sculptural curved silhouette wrapped in cozy textured bouclé fabric.',
      dimensions: '8\'4" × 3\'8"',
    },
    {
      id: 'chesterfield_3seater',
      name: 'Classic Chesterfield 3-Seater',
      description: 'Deep button-tufted upholstery with rolled arms and solid brass casters.',
      dimensions: '7\'10" × 3\'4"',
    },
    {
      id: 'minimal_lowprofile',
      name: 'Scandinavian Low-Profile Daybed',
      description: 'Airy solid oak frame with floating bolster cushions and slim profile.',
      dimensions: '6\'8" × 3\'2"',
    },
    {
      id: 'modular_corner',
      name: 'Modular Deep Block Sectional',
      description: 'Flexible modular blocks that can be configured as a pit lounge or individual seats.',
      dimensions: '9\'0" × 9\'0"',
    },
  ];

  // 5. Curtain Styles
  readonly curtainStyles: CurtainStyleItem[] = [
    {
      id: 'motorized_sfold',
      name: 'Motorized S-Fold Double Layer (Sheer + Blackout)',
      description: 'Uniform continuous wave folds with smart-home automated whisper tracks.',
    },
    {
      id: 'organic_linen',
      name: 'Floor-Puddling Organic Linen Drapes',
      description: 'Textured natural Belgian linen with soft light filtration and relaxed drape.',
    },
    {
      id: 'roman_blinds',
      name: 'Tailored Flat Roman Blinds',
      description: 'Clean horizontal fabric folds ideal for compact windows and study zones.',
    },
    {
      id: 'venetian_wood',
      name: 'Basswood Venetian Louver Blinds',
      description: '50mm natural stained wooden slats with precision tilt light control.',
    },
  ];

  // 6. Flooring Styles
  readonly flooringStyles: FlooringStyleItem[] = [
    {
      id: 'italian_marble',
      name: 'Italian Statuario Marble with Gray Veins',
      description: 'Bookmatched high-gloss Italian marble slabs for timeless palatial elegance.',
    },
    {
      id: 'herringbone_oak',
      name: 'Herringbone Smoked Natural Oak',
      description: '45-degree angled chevron engineered timber flooring with matte polyurethane seal.',
    },
    {
      id: 'wpc_teak_deck',
      name: 'Waterproof WPC Teak Deck Slats',
      description: 'Interlocking composite deck tiles with rapid water drainage for balconies and patios.',
    },
    {
      id: 'matte_vitrified',
      name: 'Seamless Large-Format Matte Vitrified Tile',
      description: '1200×1800mm anti-scratch rectified porcelain tiles with paper-thin joints.',
    },
    {
      id: 'polished_microcement',
      name: 'Polished Seamless Microcement / Terrazzo',
      description: 'Monolithic jointless floor with fine aggregate specs and industrial warmth.',
    },
  ];

  // 7. Moodboard Presets
  readonly moodboardPresets: MoodboardPreset[] = [
    {
      id: 'emerald_luxury',
      name: 'Emerald Luxury',
      tagline: 'Deep jewel tones, fluted charcoal panels, and rich brass glow.',
      badge: 'Luxury Tier',
      accentGradient: 'linear-gradient(135deg, #1B4332, #BA6949)',
      config: {
        wallFinish: 'fluted_louvers',
        wallColor: this.wallColors[2], // Sage Mist
        ceilingStyle: 'magnetic_track',
        ceilingLight: 'warm_3000k',
        sofaStyle: 'curved_boucle',
        sofaColor: this.sofaColors[3], // Emerald Velvet
        curtainStyle: 'motorized_sfold',
        curtainColor: this.curtainColors[0], // Champagne Sheer
        flooringStyle: 'italian_marble',
        accentWallEnabled: true,
      },
    },
    {
      id: 'japandi_warmth',
      name: 'Japandi Warmth',
      tagline: 'Wabi-sabi limewash, organic oak rafters, and tactile linen textures.',
      badge: 'Trending',
      accentGradient: 'linear-gradient(135deg, #EBE3D5, #8D5530)',
      config: {
        wallFinish: 'limewash',
        wallColor: this.wallColors[1], // Warm Linen
        ceilingStyle: 'wooden_rafters',
        ceilingLight: 'amber_cove',
        sofaStyle: 'minimal_lowprofile',
        sofaColor: this.sofaColors[1], // Cognac Tan Leather
        curtainStyle: 'organic_linen',
        curtainColor: this.curtainColors[0], // Champagne Sheer
        flooringStyle: 'herringbone_oak',
        accentWallEnabled: true,
      },
    },
    {
      id: 'scandinavian_calm',
      name: 'Scandinavian Calm',
      tagline: 'Airy pastels, smooth alabaster surfaces, and functional simplicity.',
      badge: 'Minimalist',
      accentGradient: 'linear-gradient(135deg, #F5F2EB, #8FA99C)',
      config: {
        wallFinish: 'textured_plaster',
        wallColor: this.wallColors[0], // Alabaster White
        ceilingStyle: 'flat_recessed',
        ceilingLight: 'neutral_4000k',
        sofaStyle: 'l_shape_sectional',
        sofaColor: this.sofaColors[2], // Ivory Textured Linen
        curtainStyle: 'motorized_sfold',
        curtainColor: this.curtainColors[4], // Pure Snow
        flooringStyle: 'herringbone_oak',
        accentWallEnabled: false,
      },
    },
    {
      id: 'terracotta_heritage',
      name: 'Terracotta Heritage',
      tagline: 'Rich Indian contemporary tones, solid teak woodwork, and warm spice.',
      badge: 'Heritage',
      accentGradient: 'linear-gradient(135deg, #BA6949, #C99B4F)',
      config: {
        wallFinish: 'teak_paneling',
        wallColor: this.wallColors[3], // Dusty Terracotta
        ceilingStyle: 'wooden_rafters',
        ceilingLight: 'warm_3000k',
        sofaStyle: 'chesterfield_3seater',
        sofaColor: this.sofaColors[4], // Mustard Suede
        curtainStyle: 'organic_linen',
        curtainColor: this.curtainColors[3], // Terracotta Blackout
        flooringStyle: 'matte_vitrified',
        accentWallEnabled: true,
      },
    },
    {
      id: 'monochrome_noir',
      name: 'Monochrome Noir',
      tagline: 'Dramatic charcoal louvers, architectural track lighting, and moody bouclé.',
      badge: 'Editorial',
      accentGradient: 'linear-gradient(135deg, #24332C, #2F3A35)',
      config: {
        wallFinish: 'fluted_louvers',
        wallColor: this.wallColors[4], // Charcoal Noir
        ceilingStyle: 'magnetic_track',
        ceilingLight: 'neutral_4000k',
        sofaStyle: 'modular_corner',
        sofaColor: this.sofaColors[0], // Charcoal Bouclé
        curtainStyle: 'motorized_sfold',
        curtainColor: this.curtainColors[1], // Slate Gray Linen
        flooringStyle: 'polished_microcement',
        accentWallEnabled: true,
      },
    },
  ];

  /**
   * Generates a sensible default design configuration for a room based on its type.
   */
  getDefaultConfig(roomType: RoomType = 'living'): RoomDesignConfig {
    switch (roomType) {
      case 'living':
      case 'dining':
        return {
          wallFinish: 'italian_stucco',
          wallColor: this.wallColors[1], // Warm Linen
          ceilingStyle: 'magnetic_track',
          ceilingLight: 'warm_3000k',
          sofaStyle: 'l_shape_sectional',
          sofaColor: this.sofaColors[0], // Charcoal Bouclé
          curtainStyle: 'motorized_sfold',
          curtainColor: this.curtainColors[0], // Champagne Sheer
          flooringStyle: 'italian_marble',
          accentWallEnabled: true,
        };

      case 'master_bedroom':
      case 'bedroom':
        return {
          wallFinish: 'limewash',
          wallColor: this.wallColors[2], // Sage Mist
          ceilingStyle: 'shadow_line',
          ceilingLight: 'warm_3000k',
          sofaStyle: 'curved_boucle',
          sofaColor: this.sofaColors[2], // Ivory Linen
          curtainStyle: 'motorized_sfold',
          curtainColor: this.curtainColors[1], // Slate Linen
          flooringStyle: 'herringbone_oak',
          accentWallEnabled: true,
        };

      case 'balcony':
        return {
          wallFinish: 'textured_plaster',
          wallColor: this.wallColors[3], // Terracotta
          ceilingStyle: 'wooden_rafters',
          ceilingLight: 'warm_3000k',
          sofaStyle: 'minimal_lowprofile',
          sofaColor: this.sofaColors[1], // Tan Leather
          curtainStyle: 'venetian_wood',
          curtainColor: this.curtainColors[3],
          flooringStyle: 'wpc_teak_deck',
          accentWallEnabled: true,
        };

      default:
        return {
          wallFinish: 'textured_plaster',
          wallColor: this.wallColors[0],
          ceilingStyle: 'flat_recessed',
          ceilingLight: 'warm_3000k',
          sofaStyle: 'minimal_lowprofile',
          sofaColor: this.sofaColors[2],
          curtainStyle: 'roman_blinds',
          curtainColor: this.curtainColors[0],
          flooringStyle: 'matte_vitrified',
          accentWallEnabled: false,
        };
    }
  }
}
