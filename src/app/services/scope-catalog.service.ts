import { Injectable } from '@angular/core';
import { RoomScopeItem, RoomType } from '../models/floor-plan.models';

@Injectable({
  providedIn: 'root',
})
export class ScopeCatalogService {
  private readonly styleMultipliers: Record<string, number> = {
    'Modern Luxury': 1.35,
    'Indian Contemporary': 1.25,
    'Scandinavian': 1.15,
    'Warm Minimal': 1.05,
    'Default': 1.0,
  };

  /**
   * Generates default scope items for a given room type.
   */
  getDefaultScopesForRoom(roomType: RoomType, roomName: string): RoomScopeItem[] {
    switch (roomType) {
      case 'living':
        return [
          {
            id: 'liv-tv',
            name: 'TV Unit & Acoustic Louver Paneling',
            category: 'woodwork',
            selected: true,
            baseCost: 65000,
            description: 'Fluted charcoal/walnut back panel with floating console and concealed wiring.',
            icon: '📺',
          },
          {
            id: 'liv-ceiling',
            name: 'False Ceiling with Cove & Magnetic Track Lights',
            category: 'ceiling',
            selected: true,
            baseCost: 48000,
            description: 'Gypsum board false ceiling with dimmable warm 3000K LED coves.',
            icon: '💡',
          },
          {
            id: 'liv-crockery',
            name: 'Bar & Display Crockery Unit',
            category: 'woodwork',
            selected: true,
            baseCost: 55000,
            description: 'Tinted glass cabinets with internal sensor spotlights and quartz ledge.',
            icon: '🍷',
          },
          {
            id: 'liv-wall',
            name: 'Accent Wall Moulding & Italian Stucco Paint',
            category: 'civil',
            selected: true,
            baseCost: 35000,
            description: 'Textured luxury plaster finish with subtle polyurethane trims.',
            icon: '🎨',
          },
          {
            id: 'liv-curtain',
            name: 'Motorized Double Layer Curtains (Sheer + Blackout)',
            category: 'decor',
            selected: false,
            baseCost: 32000,
            description: 'S-fold sheer linen with smart home motorized blackout tracks.',
            icon: '🪟',
          },
          {
            id: 'liv-sofa',
            name: 'Custom L-Shape Sectional & Coffee Table Set',
            category: 'decor',
            selected: false,
            baseCost: 85000,
            description: 'High-density foam with stain-resistant bouclé/suede upholstery.',
            icon: '🛋️',
          },
        ];

      case 'dining':
        return [
          {
            id: 'din-table',
            name: '6-Seater Sintered Stone / Marble Dining Setup',
            category: 'decor',
            selected: true,
            baseCost: 75000,
            description: 'Heat & scratch-resistant matte top with ergonomic upholstered chairs.',
            icon: '🍽️',
          },
          {
            id: 'din-light',
            name: 'Linear Chandelier / Accent Pendant Array',
            category: 'ceiling',
            selected: true,
            baseCost: 24000,
            description: 'Brushed brass designer linear chandelier over dining center.',
            icon: '✨',
          },
          {
            id: 'din-buffet',
            name: 'Buffet Storage Console & Quartz Top',
            category: 'woodwork',
            selected: true,
            baseCost: 42000,
            description: 'Soft-close cutlery drawers with matching quartz top.',
            icon: '🍱',
          },
          {
            id: 'din-mirror',
            name: 'Bronze Tinted Mirror Grid Paneling',
            category: 'decor',
            selected: false,
            baseCost: 28000,
            description: 'Expands spatial depth with beveled edge bronze mirrors.',
            icon: '🪞',
          },
        ];

      case 'master_bedroom':
        return [
          {
            id: 'mbr-wardrobe',
            name: 'Floor-to-Ceiling 4-Door Wardrobe + Overhead Lofts',
            category: 'woodwork',
            selected: true,
            baseCost: 110000,
            description: 'Anti-scratch HDHMR with internal organizer, tie racks, and motion sensor LED.',
            icon: '🚪',
          },
          {
            id: 'mbr-bed',
            name: 'King Bed with Cushioned Headboard & Hydraulic Storage',
            category: 'woodwork',
            selected: true,
            baseCost: 68000,
            description: 'Padded acoustic headboard extending to side tables with built-in charging ports.',
            icon: '🛏️',
          },
          {
            id: 'mbr-dresser',
            name: 'Floating Dresser with Full-Length Backlit Mirror',
            category: 'woodwork',
            selected: true,
            baseCost: 32000,
            description: 'Touch sensor mirror with fluted drawer vanity.',
            icon: '🪞',
          },
          {
            id: 'mbr-desk',
            name: 'Ergonomic Work Desk & Floating Book Ledge',
            category: 'woodwork',
            selected: false,
            baseCost: 28000,
            description: 'Integrated cable management and task lighting for work from home.',
            icon: '💻',
          },
          {
            id: 'mbr-ceiling',
            name: 'Perimeter False Ceiling with Low-Glare Spotlights',
            category: 'ceiling',
            selected: true,
            baseCost: 38000,
            description: 'Clean shadow-line ceiling with anti-glare COB downlights.',
            icon: '💡',
          },
        ];

      case 'bedroom':
      case 'study':
        return [
          {
            id: 'bed-wardrobe',
            name: '3-Door Sliding / Hinged Wardrobe with Lofts',
            category: 'woodwork',
            selected: true,
            baseCost: 82000,
            description: 'Durable matte laminate finish with full extension soft-close baskets.',
            icon: '🚪',
          },
          {
            id: 'bed-frame',
            name: 'Queen Size Bed with Box/Hydraulic Storage',
            category: 'woodwork',
            selected: true,
            baseCost: 48000,
            description: 'Sturdy engineered wood with dual nightstands.',
            icon: '🛏️',
          },
          {
            id: 'bed-study',
            name: 'Study Workstation & Overhead Book Storage',
            category: 'woodwork',
            selected: true,
            baseCost: 26000,
            description: 'Spacious desk with stationery pullouts and pinboard.',
            icon: '📚',
          },
          {
            id: 'bed-ceiling',
            name: 'Minimal False Ceiling & Fan Coves',
            category: 'ceiling',
            selected: true,
            baseCost: 28000,
            description: 'Sleek perimeter drop with warm ambient lighting.',
            icon: '💡',
          },
          {
            id: 'bed-dresser',
            name: 'Compact Dresser & Dressing Mirror',
            category: 'woodwork',
            selected: false,
            baseCost: 16000,
            description: 'Vertical mirror with side shelves for perfume/accessories.',
            icon: '🪞',
          },
        ];

      case 'kitchen':
        return [
          {
            id: 'kit-base',
            name: 'Modular Base Units with Tandem Baskets & Cutlery Organizers',
            category: 'woodwork',
            selected: true,
            baseCost: 140000,
            description: 'Boiling Waterproof (BWP) marine ply with German Blum soft-close runners.',
            icon: '🍳',
          },
          {
            id: 'kit-wall',
            name: 'Upper Wall Cabinets with Lift-Up Hydraulic Flaps',
            category: 'woodwork',
            selected: true,
            baseCost: 85000,
            description: 'Anti-fingerprint acrylic shutter finish with integrated under-cabinet lighting.',
            icon: '🗄️',
          },
          {
            id: 'kit-tall',
            name: 'Tall Pantry Pull-Out & Appliance Garage',
            category: 'woodwork',
            selected: true,
            baseCost: 75000,
            description: 'Chrome wire 6-tier pull-out pantry and built-in microwave/oven cavity.',
            icon: '🥫',
          },
          {
            id: 'kit-counter',
            name: 'Quartz / Nano-White Countertop & Undermount Quartz Sink',
            category: 'civil',
            selected: true,
            baseCost: 65000,
            description: 'Seamless stain-proof engineered quartz with bevel profile and single bowl sink.',
            icon: '🚰',
          },
          {
            id: 'kit-backsplash',
            name: 'Vitrified Subway / Moroccan Accent Backsplash',
            category: 'civil',
            selected: true,
            baseCost: 28000,
            description: 'Easy-to-clean heat resistant glaze tiles.',
            icon: '🧱',
          },
          {
            id: 'kit-chimney',
            name: 'Chimney Ducting, Core Cutting & Exhaust Provisions',
            category: 'fixtures',
            selected: true,
            baseCost: 15000,
            description: 'Civil core cut with concealed acoustic duct piping.',
            icon: '💨',
          },
        ];

      case 'balcony':
        return [
          {
            id: 'bal-deck',
            name: 'Interlocking Weatherproof WPC Deck Flooring',
            category: 'civil',
            selected: true,
            baseCost: 35000,
            description: 'UV-resistant wood-plastic composite tiles with rapid water drainage.',
            icon: '🪵',
          },
          {
            id: 'bal-green',
            name: 'Vertical Garden / Green Wall with Drip Irrigation',
            category: 'decor',
            selected: true,
            baseCost: 22000,
            description: 'Trellis with evergreen foliage planters and automated micro-misting.',
            icon: '🌿',
          },
          {
            id: 'bal-seating',
            name: 'Outdoor Bistro Table & Weatherproof Rattan Chairs',
            category: 'decor',
            selected: false,
            baseCost: 18000,
            description: 'Rust-proof aluminum frame with all-weather synthetic weave.',
            icon: '☕',
          },
          {
            id: 'bal-storage',
            name: 'Compact Weatherproof Utility Storage Cabinet',
            category: 'woodwork',
            selected: false,
            baseCost: 16000,
            description: 'Waterproof PVC/WPC shutter storage for cleaning equipment or shoes.',
            icon: '🗄️',
          },
        ];

      case 'bathroom':
        return [
          {
            id: 'bath-vanity',
            name: 'Floating Quartz Counter Vanity with Soft-Close Drawers',
            category: 'woodwork',
            selected: true,
            baseCost: 32000,
            description: 'Water-resistant HDHMR body with undermount ceramic basin.',
            icon: '🧴',
          },
          {
            id: 'bath-mirror',
            name: 'LED Anti-Fog Medicine Mirror Cabinet',
            category: 'fixtures',
            selected: true,
            baseCost: 18000,
            description: 'Built-in concealed shaving socket and toothbrush organizer.',
            icon: '🪞',
          },
          {
            id: 'bath-shower',
            name: 'Toughened 10mm Glass Shower Partition (Frameless)',
            category: 'fixtures',
            selected: true,
            baseCost: 26000,
            description: 'Keeps dry and wet zones separated with brass matte black/chrome hardware.',
            icon: '🚿',
          },
          {
            id: 'bath-ceiling',
            name: 'Moisture-Resistant PVC/Grid Ceiling with Exhaust',
            category: 'ceiling',
            selected: false,
            baseCost: 14000,
            description: 'Water-vapor resistant access ceiling with silent ventilation.',
            icon: '💨',
          },
        ];

      case 'pooja':
        return [
          {
            id: 'pooja-mandir',
            name: 'Custom Wooden Mandir with CNC Jali & Brass Inlay',
            category: 'woodwork',
            selected: true,
            baseCost: 55000,
            description: 'Backlit Corian/Veneer paneling with pull-out brass diya trays.',
            icon: '🛕',
          },
          {
            id: 'pooja-lighting',
            name: 'Warm Accent Bell Pendants & Halo Backlighting',
            category: 'ceiling',
            selected: true,
            baseCost: 18000,
            description: 'Sacred warm glow with brass accent drop lights.',
            icon: '🪔',
          },
          {
            id: 'pooja-storage',
            name: 'Concealed Samagri Drawers & Pooja Platform',
            category: 'woodwork',
            selected: true,
            baseCost: 22000,
            description: 'Smooth sliding drawers for holy books and incense storage.',
            icon: '📦',
          },
        ];

      case 'foyer':
      case 'passage':
        return [
          {
            id: 'foy-console',
            name: 'Foyer Console with Wooden Slat Paneling',
            category: 'woodwork',
            selected: true,
            baseCost: 38000,
            description: 'Welcoming entrance statement wall with key tray and drawer.',
            icon: '🚪',
          },
          {
            id: 'foy-shoe',
            name: 'Ventilated Concealed Shoe Cabinet with Padded Bench',
            category: 'woodwork',
            selected: true,
            baseCost: 28000,
            description: 'Holds 20+ pairs with louvers for air circulation and seating cushion.',
            icon: '👞',
          },
          {
            id: 'foy-mirror',
            name: 'Full-Length Asymmetric Entryway Mirror with Backlight',
            category: 'decor',
            selected: true,
            baseCost: 18000,
            description: 'Perfect for quick final check before heading out.',
            icon: '🪞',
          },
        ];

      case 'utility':
        return [
          {
            id: 'ut-wash',
            name: 'Washing Machine Enclosure & Detergent Wall Cabinets',
            category: 'woodwork',
            selected: true,
            baseCost: 26000,
            description: 'BWP ply storage for laundry detergents, ironing setup, and plumbing concealment.',
            icon: '🧺',
          },
          {
            id: 'ut-sink',
            name: 'Deep Utility Ceramic Sink & Pull-Out Faucet',
            category: 'fixtures',
            selected: true,
            baseCost: 15000,
            description: 'Dedicated sink for mop rinsing and heavy utensils.',
            icon: '🧼',
          },
        ];

      default:
        return [
          {
            id: 'gen-storage',
            name: 'Built-in Storage & Shelving Unit',
            category: 'woodwork',
            selected: true,
            baseCost: 30000,
            description: 'Custom cabinetry tailored to the room space.',
            icon: '📦',
          },
          {
            id: 'gen-light',
            name: 'Ambient & Task Lighting Setup',
            category: 'ceiling',
            selected: true,
            baseCost: 18000,
            description: 'Optimized luminaire layout.',
            icon: '💡',
          },
        ];
    }
  }

  /**
   * Calculates estimated cost for a room given selected style and scopes.
   */
  calculateRoomCost(scopes: RoomScopeItem[], style: string): number {
    const multiplier = this.styleMultipliers[style] ?? 1.0;
    const baseSum = scopes
      .filter((s) => s.selected)
      .reduce((sum, item) => sum + item.baseCost, 0);
    return Math.round(baseSum * multiplier);
  }

  /**
   * Calculates total project cost breakdown.
   */
  calculateProjectSummary(rooms: { scopes: RoomScopeItem[] }[], style: string) {
    const multiplier = this.styleMultipliers[style] ?? 1.0;
    let total = 0;
    let woodwork = 0;
    let ceiling = 0;
    let civil = 0;
    let fixtures = 0;
    let decor = 0;

    for (const r of rooms) {
      for (const scope of r.scopes) {
        if (scope.selected) {
          const cost = Math.round(scope.baseCost * multiplier);
          total += cost;
          switch (scope.category) {
            case 'woodwork':
              woodwork += cost;
              break;
            case 'ceiling':
              ceiling += cost;
              break;
            case 'civil':
              civil += cost;
              break;
            case 'fixtures':
              fixtures += cost;
              break;
            case 'decor':
              decor += cost;
              break;
          }
        }
      }
    }

    return {
      total,
      totalLakhs: (total / 100000).toFixed(2),
      minRangeLakhs: (Math.round(total * 0.9) / 100000).toFixed(1),
      maxRangeLakhs: (Math.round(total * 1.15) / 100000).toFixed(1),
      categories: {
        woodwork,
        ceiling,
        civil,
        fixtures,
        decor,
      },
    };
  }
}
