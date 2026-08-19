import { Injectable } from '@angular/core';
import { DesignCategory, DesignPhotoItem, PlatformSource } from '../models/design-catalog.models';

@Injectable({
  providedIn: 'root',
})
export class DesignCatalogService {
  private readonly designs: DesignPhotoItem[] = [
    // 1. Modular Kitchen Designs (from HomeLane Interior Catalog)
    {
      id: 'hl-kitchen-01',
      title: 'HomeLane L-Shaped Acrylic Gloss Kitchen with Island & Profile LED',
      category: 'modular_kitchen',
      categoryLabel: 'Modular Kitchens',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
      materials: 'HDHMR Core, German Anti-Scratch Acrylic, Quartz Countertop, Hafele Tandem Box Drawers',
      highlights: [
        '10-year flat warranty',
        'Soft-close tandem drawers',
        'Tall pantry pull-out unit',
        'Concealed under-cabinet warm LED',
      ],
      estimatedCost: 185000,
      applicableScopeKeywords: ['kitchen', 'modular', 'island', 'countertop', 'cabinets', 'pantry'],
    },
    {
      id: 'hl-kitchen-02',
      title: 'HomeLane Parallel Galley Kitchen with Quartz Counter & Matte PU Finish',
      category: 'modular_kitchen',
      categoryLabel: 'Modular Kitchens',
      style: 'Warm Minimal',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80',
      materials: 'BWR Marine Plywood, Anti-Fingerprint Matte PU, Calacatta Gold Quartz Slab',
      highlights: [
        'Push-to-open overhead cabinets',
        'Blum Aventos bi-fold lift systems',
        'Built-in microwave & oven tall unit',
        'Magic corner carousel',
      ],
      estimatedCost: 165000,
      applicableScopeKeywords: ['kitchen', 'modular', 'parallel', 'cabinets', 'galley', 'lofts'],
    },
    {
      id: 'hl-kitchen-03',
      title: 'HomeLane U-Shaped Kitchen with Breakfast Counter & Tinted Glass Cabinets',
      category: 'modular_kitchen',
      categoryLabel: 'Modular Kitchens',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80',
      materials: 'Moisture-Resistant HDHMR, Fluted Tinted Glass, Solid Acrylic Stone Surface',
      highlights: [
        'Integrated 2-seater breakfast bar',
        'Profile lighting inside glass cabinets',
        'Concealed chimney ducting',
        'Cutlery & spice pullouts',
      ],
      estimatedCost: 215000,
      applicableScopeKeywords: ['kitchen', 'modular', 'u-shape', 'breakfast', 'chimney'],
    },
    {
      id: 'hl-kitchen-04',
      title: 'HomeLane Island Kitchen with Waterfall Countertop & Ceramic Subway Backsplash',
      category: 'modular_kitchen',
      categoryLabel: 'Modular Kitchens',
      style: 'Scandinavian',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=900&q=80',
      materials: 'Birch Plywood Substrate, Matte Lacquered Finish, Solid Quartz Waterfall Island',
      highlights: [
        'Central culinary prep island',
        'Ceramic handmade backsplash tile',
        'Dual-sink with pull-out spray faucet',
        'Under-sink dustbin & detergent holder',
      ],
      estimatedCost: 240000,
      applicableScopeKeywords: ['kitchen', 'modular', 'island', 'backsplash', 'sink'],
    },

    // 2. Wardrobes & Storage Systems (from HomeLane Interior Catalog)
    {
      id: 'hl-wardrobe-01',
      title: 'HomeLane 3-Door Floor-to-Ceiling Sliding Wardrobe with Lacquered Glass & Mirror',
      category: 'wardrobe',
      categoryLabel: 'Wardrobes & Storage',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80',
      materials: 'HDHMR Carcass, Champagne Gold Aluminum Profiles, Ultra-White Lacquered Glass, Bronze Mirror',
      highlights: [
        'Smooth bottom-roller sliding track',
        'Ceiling-high loft storage',
        'Motion sensor internal LED strip',
        'Velvet-lined jewellery drawer',
      ],
      estimatedCost: 95000,
      applicableScopeKeywords: ['wardrobe', 'sliding', 'mirror', 'storage', 'bedroom', 'lofts'],
    },
    {
      id: 'hl-wardrobe-02',
      title: 'HomeLane 4-Door Hinged Wardrobe with Fluted Louver Shutters & Long Handles',
      category: 'wardrobe',
      categoryLabel: 'Wardrobes & Storage',
      style: 'Warm Minimal',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=900&q=80',
      materials: 'Moisture-Resistant HDHMR, Fluted Louver Membrane, Brushed Brass 1200mm Handles',
      highlights: [
        '180-degree wide opening hinges',
        'Integrated trouser & saree pullouts',
        'Dedicated tie & belt organiser',
        'Built-in vanity dressing mirror',
      ],
      estimatedCost: 82000,
      applicableScopeKeywords: ['wardrobe', 'hinged', 'storage', 'fluted', 'bedroom', 'dresser'],
    },
    {
      id: 'hl-wardrobe-03',
      title: 'HomeLane Walk-In Master Closet with Open Modules, Glass Drawers & Island',
      category: 'wardrobe',
      categoryLabel: 'Wardrobes & Storage',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=80',
      materials: 'Dark Walnut Veneer, Tinted Smoked Glass Shutters, Brass Hanging Rails, Velvet Dividers',
      highlights: [
        'Dedicated his-and-hers zones',
        'Glass-top jewellery & watch display',
        'Full-height shoe shelves with angle ledges',
        'Automated warm perimeter illumination',
      ],
      estimatedCost: 175000,
      applicableScopeKeywords: ['wardrobe', 'walk-in', 'closet', 'luxury', 'master_bedroom'],
    },
    {
      id: 'hl-wardrobe-04',
      title: 'HomeLane Space-Saving 2-Door Sliding Wardrobe with Integrated Study Station',
      category: 'wardrobe',
      categoryLabel: 'Wardrobes & Storage',
      style: 'Scandinavian',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=900&q=80',
      materials: 'Birch & Warm White Dual-Tone Laminate, Soft-Close Sliding Runners',
      highlights: [
        'Fold-away computer desk ledge',
        'Overhead book display shelf',
        'Cable pass-through grommet',
        'Compact room footprint',
      ],
      estimatedCost: 68000,
      applicableScopeKeywords: ['wardrobe', 'study', 'desk', 'sliding', 'kids', 'storage'],
    },

    // 3. Living Room & TV Entertainment Units (from HomeLane Interior Catalog)
    {
      id: 'hl-tv-01',
      title: 'HomeLane Charcoal Fluted Louver Accent Wall with Floating Walnut Console',
      category: 'tv_unit',
      categoryLabel: 'TV Units',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      materials: 'Acoustic Charcoal HDHMR Louvers, Natural Walnut Veneer, Concealed Cable Raceway',
      highlights: [
        'Zero-visible-wire conduit design',
        '3000K warm ambient backlit cove',
        'Push-to-open deep media drawers',
        'Soundbar floating shelf',
      ],
      estimatedCost: 58000,
      applicableScopeKeywords: ['tv', 'living', 'entertainment', 'louvers', 'console', 'paneling'],
    },
    {
      id: 'hl-tv-02',
      title: 'HomeLane Calacatta Gold Marble Backlit Slab with Matte Black Drawers',
      category: 'tv_unit',
      categoryLabel: 'TV Units',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
      materials: 'Sintered Porcelain Calacatta Stone Slab, Matte Acrylic Drawers, Brass Trims',
      highlights: [
        'Bookmatched continuous marble veins',
        'Heavy-duty wall anchor bracket',
        'Concealed power hub with USB ports',
        'Edge-glow ambient lighting',
      ],
      estimatedCost: 72000,
      applicableScopeKeywords: ['tv', 'living', 'entertainment', 'marble', 'luxury'],
    },
    {
      id: 'hl-tv-03',
      title: 'HomeLane Minimalist Japandi TV Unit with Teak Wood Slats & Open Cubbies',
      category: 'tv_unit',
      categoryLabel: 'TV Units',
      style: 'Indian Contemporary',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
      materials: 'Natural Teak Slat Paneling, PVD Brass Beadings, Clear Glass Display Niches',
      highlights: [
        'Solid natural timber warmth',
        'Dedicated artefact display niches',
        'Warm downlight spot projection',
        'Under-unit vacuum clearance',
      ],
      estimatedCost: 62000,
      applicableScopeKeywords: ['tv', 'living', 'teak', 'jali', 'console', 'woodwork'],
    },
    {
      id: 'hl-tv-04',
      title: 'HomeLane Full-Wall Entertainment & Crockery Unit with Fluted Glass Shutters',
      category: 'tv_unit',
      categoryLabel: 'TV Units',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
      materials: 'Matte Grey HDHMR, Fluted Glass Doors, Integrated Wine Rack, Gold Edge Profiles',
      highlights: [
        'Dual living-dining partition feature',
        'Dedicated bar unit with glass racks',
        'Deep storage cabinets for dining sets',
        'Dimmable sensor LED shelves',
      ],
      estimatedCost: 88000,
      applicableScopeKeywords: ['tv', 'living', 'crockery', 'dining', 'partition', 'storage'],
    },

    // 4. Bedroom & Space-Saving Systems (from HomeLane Interior Catalog)
    {
      id: 'hl-bed-01',
      title: 'HomeLane Master Bedroom Upholstered Headboard Wall with Bedside Sconces',
      category: 'bedroom',
      categoryLabel: 'Bedrooms',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80',
      materials: 'Textured Belgian Linen Panels, Brushed Brass Sconces, Dual Floating Teak Nightstands',
      highlights: [
        'Acoustic padded headboard panel',
        'Integrated wireless phone chargers',
        'Concealed warm cove backlighting',
        'Soft-close bedside drawers',
      ],
      estimatedCost: 75000,
      applicableScopeKeywords: ['bedroom', 'bed', 'master_bedroom', 'headboard', 'paneling'],
    },
    {
      id: 'hl-bed-02',
      title: 'HomeLane Space-Saving Murphy Wall Bed with Integrated Daytime Sofa',
      category: 'bedroom',
      categoryLabel: 'Bedrooms',
      style: 'Scandinavian',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
      materials: 'Gas-Lift Hydraulic Mechanism, European Birch Frame, Textured Bouclé Sofa',
      highlights: [
        'Transforms from 3-seater sofa to Queen bed in 5 seconds',
        'Counter-balanced effortless mechanism',
        'Top loft storage for luggage',
        'Ideal for study or guest rooms',
      ],
      estimatedCost: 98000,
      applicableScopeKeywords: ['bedroom', 'bed', 'sofa', 'study', 'space-saving', 'murphy'],
    },
    {
      id: 'hl-bed-03',
      title: 'HomeLane Kids Bedroom Bunk Bed System with Study Desk & Step Drawers',
      category: 'bedroom',
      categoryLabel: 'Bedrooms',
      style: 'Scandinavian',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
      materials: 'Non-Toxic Low-VOC Matte Laminate, Solid Pine Railings, Safety Rounded Edges',
      highlights: [
        'Safety-first rounded edge profiles',
        'Storage built into every staircase step',
        'Under-bunk integrated study desk',
        'Modular & adaptable for growing kids',
      ],
      estimatedCost: 115000,
      applicableScopeKeywords: ['bedroom', 'kids', 'bunk', 'study', 'desk', 'storage'],
    },

    // 5. Pooja Room & Mandir Designs (from HomeLane Interior Catalog)
    {
      id: 'hl-pooja-01',
      title: 'HomeLane CNC Laser-Cut Backlit Jali Mandir with Brass Bells & Storage Drawers',
      category: 'pooja',
      categoryLabel: 'Pooja Mandir',
      style: 'Indian Contemporary',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80',
      materials: 'Solid Teak Sanctum, White Corian CNC Jali, Brass Hanging Diyas, Amber LED',
      highlights: [
        'Vastu-compliant northeast design',
        'Oil-stain resistant Corian counter',
        'Pull-out brass bhog / prasad tray',
        'Spacious drawers for pooja samagri',
      ],
      estimatedCost: 45000,
      applicableScopeKeywords: ['pooja', 'mandir', 'temple', 'jali', 'brass', 'sanctum'],
    },
    {
      id: 'hl-pooja-02',
      title: 'HomeLane Solid Teakwood Mandir Sanctum with Fluted Glass & Brass Inlays',
      category: 'pooja',
      categoryLabel: 'Pooja Mandir',
      style: 'Indian Contemporary',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
      materials: 'Carved Natural Teakwood, Fluted Glass Double Doors, Cast Solid Brass Inlays',
      highlights: [
        'Traditional Gopuram step pyramid crest',
        'Acoustic brass hanging bell fixtures',
        'Concealed incense ventilation vents',
        'Soft ambient amber cove lights',
      ],
      estimatedCost: 55000,
      applicableScopeKeywords: ['pooja', 'mandir', 'teak', 'temple', 'glass'],
    },

    // 6. Foyer & Entryway Designs (from HomeLane Interior Catalog)
    {
      id: 'hl-foyer-01',
      title: 'HomeLane Luxury Foyer Console with Fluted Slats, Tinted Mirror & Shoe Cabinet',
      category: 'foyer',
      categoryLabel: 'Foyer & Entry',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
      materials: 'Fluted HDHMR Panels, Bronze Tinted Full-Height Mirror, Cushioned Bench, Brass Hooks',
      highlights: [
        'Ventilated shoe pull-outs for 24 pairs',
        'Cushioned seating bench for wearing shoes',
        'Key organizer drop tray with concealed drawer',
        'Full-length mirror with backlighting',
      ],
      estimatedCost: 38000,
      applicableScopeKeywords: ['foyer', 'shoe', 'entry', 'mirror', 'console', 'bench'],
    },

    // 7. Balcony Decks & Outdoor Sit-Out (from HomeLane Interior Catalog)
    {
      id: 'hl-balcony-01',
      title: 'HomeLane Weatherproof WPC Teak Decking with Vertical Garden & Turf',
      category: 'balcony_deck',
      categoryLabel: 'Balcony Decks',
      style: 'Warm Minimal',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
      materials: 'Interlocking Composite WPC Teak Deck Tiles, 40mm Lush Green Artificial Turf, Metal Trellis',
      highlights: [
        '100% waterproof & anti-rot composite',
        'Rapid water drainage interlocking base',
        'Vertical hanging planter framework',
        'Weatherproof IP65 exterior wall lights',
      ],
      estimatedCost: 45000,
      applicableScopeKeywords: ['balcony', 'deck', 'turf', 'terrace', 'garden', 'planter'],
    },

    // 8. Bathroom Vanities & Fixtures (from HomeLane Interior Catalog)
    {
      id: 'hl-bath-01',
      title: 'HomeLane Floating Quartz Vanity with Smart LED Defogger Mirror & Fluted Glass',
      category: 'bathroom',
      categoryLabel: 'Bathrooms',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
      materials: 'Moisture-Proof Marine Ply BWR, Calacatta Quartz Counter, Fluted Glass Shower Partition',
      highlights: [
        'Anti-fog touch-switch LED mirror',
        'Deep soft-close vanity drawers',
        'Tempered 10mm glass shower partition',
        'Concealed drainage basin trap',
      ],
      estimatedCost: 52000,
      applicableScopeKeywords: ['bathroom', 'vanity', 'mirror', 'shower', 'glass', 'toilet'],
    },

    // 9. False Ceilings & Lighting (from HomeLane Interior Catalog)
    {
      id: 'hl-ceiling-01',
      title: 'HomeLane Perimeter Drop False Ceiling with Magnetic Track & Warm Cove',
      category: 'false_ceiling',
      categoryLabel: 'False Ceiling',
      style: 'Modern Luxury',
      platform: 'HomeLane',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      materials: 'Saint-Gobain Gyproc Gypsum Boards, Concealed 3000K Philips LED Coves, Matte Black Track Rails',
      highlights: [
        'Zero ceiling height loss design',
        'Dimmable indirect mood lighting',
        'Moveable anti-glare track spotlights',
        'Acoustic sound dampening gypsum core',
      ],
      estimatedCost: 65000,
      applicableScopeKeywords: ['ceiling', 'false', 'lights', 'track', 'cove', 'lighting'],
    },
  ];

  getCatalog(): DesignPhotoItem[] {
    return this.designs;
  }

  getCategories(): { id: string; label: string; icon: string }[] {
    return [
      { id: 'all', label: 'All Collections', icon: '✦' },
      { id: 'modular_kitchen', label: 'Modular Kitchens', icon: '🍳' },
      { id: 'wardrobe', label: 'Wardrobes & Storage', icon: '🚪' },
      { id: 'tv_unit', label: 'TV Entertainment Units', icon: '📺' },
      { id: 'bedroom', label: 'Bedroom Suites', icon: '🛏️' },
      { id: 'pooja', label: 'Pooja Mandir', icon: '🛕' },
      { id: 'foyer', label: 'Foyer & Entry', icon: '🚪' },
      { id: 'balcony_deck', label: 'Balcony Decks', icon: '🌿' },
      { id: 'bathroom', label: 'Bathroom Vanities', icon: '🚿' },
      { id: 'false_ceiling', label: 'False Ceilings', icon: '💡' },
    ];
  }

  getPlatforms(): PlatformSource[] {
    return ['HomeLane', 'Livspace', 'Houzz', 'Design Cafe', 'Architectural Digest'];
  }

  getDesignsForScope(scopeName: string, category: string): DesignPhotoItem[] {
    const query = `${scopeName} ${category}`.toLowerCase();
    const matches = this.designs.filter((d) => {
      const matchKeywords = d.applicableScopeKeywords.some((kw) => query.includes(kw));
      const matchCat = d.category.toLowerCase().includes(category.toLowerCase());
      const matchTitle = d.title.toLowerCase().includes(scopeName.toLowerCase());
      return matchKeywords || matchCat || matchTitle;
    });

    if (matches.length > 0) return matches;
    return this.designs.slice(0, 6);
  }

  filterDesigns(
    category: string = 'all',
    platform: string = 'all',
    style: string = 'all',
    search: string = ''
  ): DesignPhotoItem[] {
    return this.designs.filter((d) => {
      const matchCat = category === 'all' || d.category === category;
      const matchPlat = platform === 'all' || d.platform === platform;
      const matchStyle = style === 'all' || d.style.toLowerCase() === style.toLowerCase();
      const matchSearch =
        !search ||
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.materials.toLowerCase().includes(search.toLowerCase()) ||
        d.highlights.some((h) => h.toLowerCase().includes(search.toLowerCase()));

      return matchCat && matchPlat && matchStyle && matchSearch;
    });
  }
}
