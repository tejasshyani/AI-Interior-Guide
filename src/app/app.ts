import { Component, computed, effect, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectStorageService } from './project-storage.service';
import { ScopeCatalogService } from './services/scope-catalog.service';
import { PdfExtractorService } from './services/pdf-extractor.service';
import { FloorPlanAiService } from './services/floor-plan-ai.service';
import { DesignCatalogService } from './services/design-catalog.service';
import { RoomCustomizerService } from './services/room-customizer.service';
import {
  ExtractionSource,
  RoomItem,
  RoomScopeItem,
  RoomType,
  StoredProject,
  StoredScreen,
} from './models/floor-plan.models';
import { DesignPhotoItem, PlatformSource } from './models/design-catalog.models';
import {
  CeilingLightTemp,
  CeilingStyleId,
  ColorSwatch,
  CurtainStyleId,
  FlooringStyleId,
  MoodboardPreset,
  RoomDesignConfig,
  SofaStyleId,
  WallFinishId,
} from './models/room-customizer.models';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Navigation & Screen State
  screen = signal<StoredScreen>('home');
  activeTab = signal<'overview' | 'scopes' | 'studio' | 'inspiration' | 'plan' | 'estimate'>('overview');
  selectedRoomId = signal<string | null>(null);

  // Analysis & AI Engine State
  isAnalyzing = signal(false);
  analysisStatus = signal<string>('');
  analysisSource = signal<ExtractionSource>('sample_template');
  extractedConfidence = signal<number>(92);
  extractedNotes = signal<string[]>([]);
  rawTextFound = signal<boolean>(false);
  geminiApiKey = signal<string>('');
  showApiKeyModal = signal(false);
  apiKeyInput = signal<string>('');

  // Modals & Forms
  showAddRoomModal = signal(false);
  newRoomName = signal('');
  newRoomType = signal<RoomType>('bedroom');
  newRoomDim = signal('12\'0" × 10\'0"');

  // Design Picker & Inspiration Feed State
  showDesignPickerModal = signal(false);
  targetRoomForDesign = signal<RoomItem | null>(null);
  targetScopeForDesign = signal<RoomScopeItem | null>(null);
  availableScopeDesigns = signal<DesignPhotoItem[]>([]);
  selectedDesignDetail = signal<DesignPhotoItem | null>(null);

  // Inspiration Gallery Filters
  activeInspirationCategory = signal<string>('all');
  activeInspirationPlatform = signal<string>('all');
  activeInspirationStyle = signal<string>('all');
  searchQuery = signal<string>('');

  // 2D/3D Visual Studio & Snapshot Customizer State
  activeStudioSection = signal<'preset' | 'walls' | 'ceiling' | 'sofa' | 'curtains' | 'flooring'>('walls');
  activeStudioRoomId = signal<string | null>(null);
  activeRoomDesign = signal<RoomDesignConfig>(null as any);
  studioAmbiance = signal<'daylight' | 'evening'>('daylight');
  showTvConsole = signal<boolean>(true);
  showDecorTable = signal<boolean>(true);
  showPlant = signal<boolean>(true);
  showFloorLamp = signal<boolean>(true);

  snapshotSuccessMessage = signal<string>('');
  isCapturingSnapshot = signal<boolean>(false);

  // Property Details State
  projectId = signal('');
  propertyName = signal('Skyline Crest Residence');
  propertyType = signal('3 BHK');
  propertyArea = signal('1,650 sq.ft.');
  propertyAreaSqFt = signal(1650);
  style = signal('Modern Luxury');
  budgetTier = signal('₹15–25 Lakhs');
  priorities = signal<string[]>([
    'Modular kitchen',
    'More storage',
    'False ceiling with ambient lighting',
  ]);

  // Uploaded Assets
  uploadedName = signal('');
  uploadedIsPdf = signal(false);
  uploadedPreview = signal<string | SafeResourceUrl>('');
  uploadedDataUrl = signal<string>('');
  generating = signal(false);

  // Rooms with Scopes
  rooms = signal<RoomItem[]>([]);

  // Computed Properties
  projectSummary = computed(() => {
    return this.scopeCatalog.calculateProjectSummary(this.rooms(), this.style());
  });

  selectedRoom = computed(() => {
    const id = this.selectedRoomId();
    if (!id) return this.rooms()[0] || null;
    return this.rooms().find((r) => r.id === id) || this.rooms()[0] || null;
  });

  activeStudioRoom = computed(() => {
    const id = this.activeStudioRoomId();
    if (!id) return this.rooms()[0] || null;
    return this.rooms().find((r) => r.id === id) || this.rooms()[0] || null;
  });

  filteredInspirationDesigns = computed(() => {
    return this.designCatalog.filterDesigns(
      this.activeInspirationCategory(),
      this.activeInspirationPlatform(),
      this.activeInspirationStyle(),
      this.searchQuery()
    );
  });

  availableStyles = [
    {
      name: 'Modern Luxury',
      tag: '1.35x standard multiplier',
      desc: 'Fluted panels, warm cove lighting, Italian stucco, brushed gold hardware.',
      gradient: 'linear-gradient(135deg, #2b3933, #5a4b41)',
    },
    {
      name: 'Indian Contemporary',
      tag: '1.25x standard multiplier',
      desc: 'Teak wood accents, CNC jali mandir, brass inlays, vibrant jewel upholstery.',
      gradient: 'linear-gradient(135deg, #a34e36, #e5a05b)',
    },
    {
      name: 'Scandinavian',
      tag: '1.15x standard multiplier',
      desc: 'Light birch veneers, airy pastels, functional minimalism, organic textures.',
      gradient: 'linear-gradient(135deg, #9bb0a8, #ded9d1)',
    },
    {
      name: 'Warm Minimal',
      tag: '1.05x standard multiplier',
      desc: 'Limewash walls, micro-cement finishes, concealed cabinetry, muted earth tones.',
      gradient: 'linear-gradient(135deg, #e8dbc7, #9c9276)',
    },
  ];

  availablePriorities = [
    'Modular kitchen',
    'More storage & lofts',
    'False ceiling with ambient lighting',
    'Home office / Study desk',
    'Pooja room & mandir',
    'Balcony garden deck',
    'Premium bathroom vanity',
    'Smart motorized curtains',
  ];

  budgetTiers = ['₹10–15 Lakhs', '₹15–25 Lakhs', '₹25–40 Lakhs', '₹40 Lakhs+'];

  constructor(
    private readonly sanitizer: DomSanitizer,
    private readonly storage: ProjectStorageService,
    public readonly scopeCatalog: ScopeCatalogService,
    public readonly designCatalog: DesignCatalogService,
    public readonly roomCustomizer: RoomCustomizerService,
    private readonly pdfExtractor: PdfExtractorService,
    private readonly aiService: FloorPlanAiService
  ) {
    this.activeRoomDesign.set(this.roomCustomizer.getDefaultConfig('living'));
    this.geminiApiKey.set(this.aiService.getStoredApiKey());
    this.apiKeyInput.set(this.geminiApiKey());
    this.restoreProject();

    // Auto-save on state changes
    effect(() => {
      this.persistProject();
    });
  }

  // --- 2D/3D Visual Studio Customizer Actions ---
  selectStudioRoom(roomId: string) {
    this.activeStudioRoomId.set(roomId);
    const room = this.rooms().find((r) => r.id === roomId);
    if (room) {
      if (room.customDesignConfig) {
        this.activeRoomDesign.set(JSON.parse(JSON.stringify(room.customDesignConfig)));
      } else {
        const def = this.roomCustomizer.getDefaultConfig(room.type);
        this.activeRoomDesign.set(def);
        this.updateRoomCustomConfig(room.id, def);
      }
    }
  }

  toggleAmbiance() {
    this.studioAmbiance.update((v) => (v === 'daylight' ? 'evening' : 'daylight'));
  }

  applyMoodboardPreset(preset: MoodboardPreset) {
    const config = JSON.parse(JSON.stringify(preset.config));
    this.activeRoomDesign.set(config);
    const room = this.activeStudioRoom();
    if (room) {
      this.updateRoomCustomConfig(room.id, config);
    }
  }

  updateWallFinish(id: WallFinishId) {
    this.activeRoomDesign.update((c) => ({ ...c, wallFinish: id }));
    this.syncActiveRoomConfig();
  }

  updateWallColor(swatch: ColorSwatch) {
    this.activeRoomDesign.update((c) => ({ ...c, wallColor: swatch }));
    this.syncActiveRoomConfig();
  }

  updateCeilingStyle(id: CeilingStyleId) {
    this.activeRoomDesign.update((c) => ({ ...c, ceilingStyle: id }));
    this.syncActiveRoomConfig();
  }

  updateCeilingLight(light: CeilingLightTemp) {
    this.activeRoomDesign.update((c) => ({ ...c, ceilingLight: light }));
    this.syncActiveRoomConfig();
  }

  updateSofaStyle(id: SofaStyleId) {
    this.activeRoomDesign.update((c) => ({ ...c, sofaStyle: id }));
    this.syncActiveRoomConfig();
  }

  updateSofaColor(swatch: ColorSwatch) {
    this.activeRoomDesign.update((c) => ({ ...c, sofaColor: swatch }));
    this.syncActiveRoomConfig();
  }

  updateCurtainStyle(id: CurtainStyleId) {
    this.activeRoomDesign.update((c) => ({ ...c, curtainStyle: id }));
    this.syncActiveRoomConfig();
  }

  updateCurtainColor(swatch: ColorSwatch) {
    this.activeRoomDesign.update((c) => ({ ...c, curtainColor: swatch }));
    this.syncActiveRoomConfig();
  }

  updateFlooringStyle(id: FlooringStyleId) {
    this.activeRoomDesign.update((c) => ({ ...c, flooringStyle: id }));
    this.syncActiveRoomConfig();
  }

  private syncActiveRoomConfig() {
    const room = this.activeStudioRoom();
    if (room) {
      this.updateRoomCustomConfig(room.id, this.activeRoomDesign());
    }
  }

  private updateRoomCustomConfig(roomId: string, config: RoomDesignConfig) {
    this.rooms.update((list) =>
      list.map((r) => (r.id === roomId ? { ...r, customDesignConfig: config } : r))
    );
  }

  // Studio-Grade High-Resolution Snapshot Generator (HTML5 Canvas Compositor)
  captureAndSaveSnapshot(downloadOnly: boolean = false) {
    const room = this.activeStudioRoom();
    if (!room) return;

    this.isCapturingSnapshot.set(true);

    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      this.isCapturingSnapshot.set(false);
      return;
    }

    const cfg = this.activeRoomDesign();
    const isEvening = this.studioAmbiance() === 'evening';

    // 1. Perspective Background & Main Wall
    ctx.fillStyle = cfg.wallColor.hex;
    ctx.fillRect(0, 0, 1600, 900);

    // 2. Wall Texture Shaders
    if (cfg.wallFinish === 'fluted_louvers') {
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      for (let x = 0; x < 1600; x += 22) {
        ctx.fillRect(x, 0, 11, 600);
      }
    } else if (cfg.wallFinish === 'teak_paneling') {
      ctx.fillStyle = 'rgba(120,60,20,0.18)';
      for (let x = 0; x < 1600; x += 32) {
        ctx.fillRect(x, 0, 26, 600);
      }
    } else if (cfg.wallFinish === 'limewash') {
      const grad = ctx.createRadialGradient(800, 320, 80, 800, 320, 800);
      grad.addColorStop(0, 'rgba(255,255,255,0.3)');
      grad.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1600, 600);
    } else if (cfg.wallFinish === 'italian_stucco') {
      const grad = ctx.createRadialGradient(450, 250, 40, 450, 250, 650);
      grad.addColorStop(0, 'rgba(255,255,255,0.35)');
      grad.addColorStop(1, 'rgba(0,0,0,0.08)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1600, 600);
    }

    // 3. Perspective Side Wall Shadows
    const leftShadow = ctx.createLinearGradient(0, 0, 280, 0);
    leftShadow.addColorStop(0, 'rgba(0,0,0,0.35)');
    leftShadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = leftShadow;
    ctx.fillRect(0, 0, 280, 600);

    const rightShadow = ctx.createLinearGradient(1600, 0, 1320, 0);
    rightShadow.addColorStop(0, 'rgba(0,0,0,0.35)');
    rightShadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rightShadow;
    ctx.fillRect(1320, 0, 280, 600);

    // 4. False Ceiling & Volumetric Light Cones
    const ceilGrad = ctx.createLinearGradient(0, 0, 0, 110);
    ceilGrad.addColorStop(0, '#16221C');
    ceilGrad.addColorStop(1, '#24332B');
    ctx.fillStyle = ceilGrad;
    ctx.fillRect(0, 0, 1600, 100);

    // Ceiling Ambient Light Glow
    const glowHex =
      cfg.ceilingLight === 'amber_cove'
        ? 'rgba(255, 175, 75, 0.55)'
        : cfg.ceilingLight === 'neutral_4000k'
        ? 'rgba(255, 255, 245, 0.45)'
        : 'rgba(255, 215, 140, 0.55)';

    const lightGlow = ctx.createRadialGradient(800, 100, 20, 800, 100, 650);
    lightGlow.addColorStop(0, glowHex);
    lightGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lightGlow;
    ctx.fillRect(0, 100, 1600, 520);

    // Volumetric Downlight Cones
    if (cfg.ceilingStyle === 'magnetic_track') {
      ctx.fillStyle = '#0F1714';
      ctx.fillRect(160, 86, 1280, 14);

      const spotPositions = [350, 800, 1250];
      for (const pos of spotPositions) {
        ctx.fillStyle = '#D4A373';
        ctx.fillRect(pos - 15, 96, 30, 12);

        // Cone
        const coneGrad = ctx.createLinearGradient(pos, 108, pos, 550);
        coneGrad.addColorStop(0, glowHex);
        coneGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(pos - 15, 108);
        ctx.lineTo(pos + 15, 108);
        ctx.lineTo(pos + 180, 550);
        ctx.lineTo(pos - 180, 550);
        ctx.closePath();
        ctx.fill();
      }
    } else if (cfg.ceilingStyle === 'wooden_rafters') {
      ctx.fillStyle = '#452611';
      for (let x = 80; x < 1520; x += 130) {
        ctx.fillRect(x, 0, 32, 100);
      }
    }

    // 5. Panoramic Window & Natural Daylight / Evening Vista
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(1020, 120, 480, 460, 4);
    ctx.clip();

    // Vista Gradient
    const vistaGrad = ctx.createLinearGradient(1020, 120, 1020, 580);
    if (isEvening) {
      vistaGrad.addColorStop(0, '#1E2333');
      vistaGrad.addColorStop(0.6, '#46324D');
      vistaGrad.addColorStop(1, '#8C5248');
    } else {
      vistaGrad.addColorStop(0, '#5C8DA8');
      vistaGrad.addColorStop(0.65, '#99C7DC');
      vistaGrad.addColorStop(1, '#6F996B');
    }
    ctx.fillStyle = vistaGrad;
    ctx.fillRect(1020, 120, 480, 460);

    // Window Mullions
    ctx.strokeStyle = '#223028';
    ctx.lineWidth = 12;
    ctx.strokeRect(1020, 120, 480, 460);
    ctx.beginPath();
    ctx.moveTo(1260, 120);
    ctx.lineTo(1260, 580);
    ctx.moveTo(1020, 350);
    ctx.lineTo(1500, 350);
    ctx.stroke();

    // Sheer Light Bleed
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(1020, 120, 480, 460);
    ctx.restore();

    // Curtains on Window Sides
    ctx.fillStyle = cfg.curtainColor.hex;
    ctx.fillRect(980, 100, 90, 500);
    ctx.fillRect(1450, 100, 90, 500);

    // 6. Media Console / TV Accent Unit on Main Wall
    if (this.showTvConsole()) {
      // Back paneling
      ctx.fillStyle = '#213028';
      ctx.fillRect(160, 180, 440, 250);
      // OLED Screen
      ctx.fillStyle = '#0F1613';
      ctx.fillRect(180, 195, 400, 220);
      // Screen reflection highlight
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.moveTo(180, 195);
      ctx.lineTo(400, 195);
      ctx.lineTo(320, 415);
      ctx.lineTo(180, 415);
      ctx.fill();

      // Floating Walnut Media Console
      ctx.fillStyle = '#5A381F';
      ctx.fillRect(120, 450, 520, 60);
      ctx.fillStyle = '#3E2413';
      ctx.fillRect(120, 505, 520, 8);
    }

    // 7. Flooring Plane (Perspective Bottom Section)
    const floorY = 570;
    let floorShader: CanvasGradient;

    if (cfg.flooringStyle === 'italian_marble') {
      floorShader = ctx.createLinearGradient(0, floorY, 0, 900);
      floorShader.addColorStop(0, '#EAE6DD');
      floorShader.addColorStop(0.3, '#D9D2C3');
      floorShader.addColorStop(1, '#B8AFA0');
    } else if (cfg.flooringStyle === 'herringbone_oak') {
      floorShader = ctx.createLinearGradient(0, floorY, 0, 900);
      floorShader.addColorStop(0, '#5C4028');
      floorShader.addColorStop(1, '#342111');
    } else if (cfg.flooringStyle === 'wpc_teak_deck') {
      floorShader = ctx.createLinearGradient(0, floorY, 0, 900);
      floorShader.addColorStop(0, '#694121');
      floorShader.addColorStop(1, '#3A200B');
    } else {
      floorShader = ctx.createLinearGradient(0, floorY, 0, 900);
      floorShader.addColorStop(0, '#86918A');
      floorShader.addColorStop(1, '#535E57');
    }
    ctx.fillStyle = floorShader;
    ctx.fillRect(0, floorY, 1600, 330);

    // Marble Specular Glow / Floor Reflection
    if (cfg.flooringStyle === 'italian_marble') {
      const reflectGlow = ctx.createRadialGradient(800, 660, 40, 800, 660, 450);
      reflectGlow.addColorStop(0, 'rgba(255,255,255,0.4)');
      reflectGlow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = reflectGlow;
      ctx.fillRect(0, floorY, 1600, 330);
    }

    // Plush Wool Area Rug
    ctx.fillStyle = 'rgba(240, 233, 220, 0.65)';
    ctx.beginPath();
    ctx.ellipse(820, 720, 520, 130, 0, 0, Math.PI * 2);
    ctx.fill();

    // 8. Furniture & Sofa
    // Sofa Ground Drop Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.beginPath();
    ctx.ellipse(800, 680, 410, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sofa Base Body
    ctx.fillStyle = cfg.sofaColor.hex;
    ctx.beginPath();
    ctx.roundRect(430, 510, 740, 160, [32, 32, 10, 10]);
    ctx.fill();

    // Sofa Backrest & Pillows
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.roundRect(470, 450, 660, 85, [24, 24, 4, 4]);
    ctx.fill();

    // Accent Throw Pillows
    ctx.fillStyle = '#C47447';
    ctx.beginPath();
    ctx.roundRect(480, 470, 65, 65, 12);
    ctx.fill();

    ctx.fillStyle = '#E8D2AF';
    ctx.beginPath();
    ctx.roundRect(1050, 470, 65, 65, 12);
    ctx.fill();

    // 9. Fluted Coffee Table & Ceramic Botanicals
    if (this.showDecorTable()) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(800, 750, 140, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Table Top (Marble)
      ctx.fillStyle = '#EAE4DA';
      ctx.beginPath();
      ctx.roundRect(700, 690, 200, 45, 12);
      ctx.fill();
      ctx.strokeStyle = '#D4A373';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Ceramic Vase & Leaves
      ctx.fillStyle = '#2B3D34';
      ctx.beginPath();
      ctx.roundRect(790, 650, 22, 42, 6);
      ctx.fill();

      // Plant leaves
      ctx.fillStyle = '#4C735B';
      ctx.beginPath();
      ctx.ellipse(801, 638, 14, 18, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 10. Indoor Fiddle Leaf Fig Plant
    if (this.showPlant()) {
      // Ceramic Planter
      ctx.fillStyle = '#E6E0D5';
      ctx.fillRect(80, 540, 70, 90);

      // Lush Leaves
      ctx.fillStyle = '#244533';
      ctx.beginPath();
      ctx.ellipse(115, 480, 45, 60, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(135, 430, 50, 65, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 11. Atmosphere Mood Lighting Tint (Day vs Evening)
    if (isEvening) {
      const eveningTint = ctx.createLinearGradient(0, 0, 0, 900);
      eveningTint.addColorStop(0, 'rgba(25, 15, 35, 0.18)');
      eveningTint.addColorStop(1, 'rgba(200, 110, 50, 0.15)');
      ctx.fillStyle = eveningTint;
      ctx.fillRect(0, 0, 1600, 900);
    }

    // 12. Studio Watermark Badge
    ctx.fillStyle = 'rgba(20, 30, 25, 0.9)';
    ctx.beginPath();
    ctx.roundRect(35, 35, 520, 85, [8, 8, 8, 8]);
    ctx.fill();

    ctx.fillStyle = '#FAF9F7';
    ctx.font = 'bold 22px "Playfair Display", Georgia, serif';
    ctx.fillText(`${this.propertyName()} · ${room.name}`, 55, 70);

    ctx.fillStyle = '#D4A373';
    ctx.font = '13px "DM Mono", monospace';
    ctx.fillText(
      `${cfg.wallColor.name} | ${cfg.ceilingStyle.replace('_', ' ')} | ${cfg.sofaColor.name} | ${cfg.flooringStyle.replace('_', ' ')}`,
      55,
      96
    );

    const snapshotUrl = canvas.toDataURL('image/png', 0.92);

    // Save to active room
    this.rooms.update((list) =>
      list.map((r) => (r.id === room.id ? { ...r, customSnapshotUrl: snapshotUrl } : r))
    );

    if (downloadOnly) {
      const a = document.createElement('a');
      a.href = snapshotUrl;
      a.download = `${this.propertyName().replace(/\s+/g, '_')}_${room.name.replace(/\s+/g, '_')}_3D_Render_Snapshot.png`;
      a.click();
    }

    this.snapshotSuccessMessage.set(`3D Render Snapshot captured & attached to ${room.name}!`);
    window.setTimeout(() => this.snapshotSuccessMessage.set(''), 3500);
    this.isCapturingSnapshot.set(false);
  }

  // --- Design Catalog Picker Actions ---
  openDesignPicker(room: RoomItem, scope: RoomScopeItem) {
    this.targetRoomForDesign.set(room);
    this.targetScopeForDesign.set(scope);
    const matched = this.designCatalog.getDesignsForScope(scope.name, scope.category);
    this.availableScopeDesigns.set(matched);
    this.showDesignPickerModal.set(true);
  }

  applyDesignToScope(design: DesignPhotoItem) {
    const room = this.targetRoomForDesign();
    const scope = this.targetScopeForDesign();
    if (!room || !scope) return;

    this.rooms.update((list) =>
      list.map((r) => {
        if (r.id === room.id) {
          const updatedScopes = r.scopes.map((s) => {
            if (s.id === scope.id) {
              return {
                ...s,
                selected: true,
                selectedDesignPhotoUrl: design.imageUrl,
                selectedDesignTitle: design.title,
                selectedDesignPlatform: design.platform,
                selectedDesignMaterials: design.materials,
              };
            }
            return s;
          });
          return { ...r, scopes: updatedScopes };
        }
        return r;
      })
    );

    this.showDesignPickerModal.set(false);
  }

  removeDesignFromScope(roomId: string, scopeId: string) {
    this.rooms.update((list) =>
      list.map((r) => {
        if (r.id === roomId) {
          const updatedScopes = r.scopes.map((s) => {
            if (s.id === scopeId) {
              return {
                ...s,
                selectedDesignPhotoUrl: undefined,
                selectedDesignTitle: undefined,
                selectedDesignPlatform: undefined,
                selectedDesignMaterials: undefined,
              };
            }
            return s;
          });
          return { ...r, scopes: updatedScopes };
        }
        return r;
      })
    );
  }

  viewDesignDetail(design: DesignPhotoItem) {
    this.selectedDesignDetail.set(design);
  }

  // Preset Floor Plan Loader
  loadSamplePlan(bhk: '2 BHK' | '3 BHK' | '4 BHK') {
    this.uploadedName.set(`Sample ${bhk} Floor Plan`);
    this.uploadedIsPdf.set(false);
    this.uploadedPreview.set('');
    this.uploadedDataUrl.set('');
    this.propertyType.set(bhk);

    const area = bhk === '2 BHK' ? 980 : bhk === '3 BHK' ? 1650 : 2200;
    this.propertyAreaSqFt.set(area);
    this.propertyArea.set(`${area.toLocaleString('en-IN')} sq.ft.`);
    this.propertyName.set(`Sample ${bhk} Luxury Suite`);

    const presetRooms = this.pdfExtractor.generatePresetRooms(bhk, area);
    this.rooms.set(presetRooms);
    this.analysisSource.set('sample_template');
    this.extractedConfidence.set(98);
    this.extractedNotes.set([
      `Pre-verified architectural template with ${presetRooms.length} standard zones.`,
      'Ready for instant customization and scope review.',
    ]);

    this.screen.set('analysis');
  }

  // File Upload & Intelligent Parser
  async onUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.uploadedName.set(file.name);
    this.isAnalyzing.set(true);
    this.analysisStatus.set('Analyzing floor plan file...');

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    this.uploadedIsPdf.set(isPdf);

    if (isPdf) {
      try {
        this.analysisStatus.set('Extracting PDF text layer and architectural labels...');
        const objectUrl = URL.createObjectURL(file);
        const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
        this.uploadedPreview.set(safeUrl);

        const extracted = await this.pdfExtractor.extractPdf(file);
        if (extracted.previewImageUrl) {
          this.uploadedDataUrl.set(extracted.previewImageUrl);
        }

        if (extracted.hasSelectableText && extracted.detectedRooms.length >= 3) {
          this.analysisSource.set('pdf_text');
          this.rawTextFound.set(true);
          this.extractedConfidence.set(95);
          if (extracted.detectedBhk) this.propertyType.set(extracted.detectedBhk);
          this.rooms.set(extracted.detectedRooms);

          if (extracted.detectedArea && extracted.detectedAreaSqFt) {
            this.propertyArea.set(extracted.detectedArea);
            this.propertyAreaSqFt.set(extracted.detectedAreaSqFt);
          } else {
            this.recalculateTotalAreaFromRooms();
          }

          this.extractedNotes.set([
            `Successfully parsed ${extracted.detectedRooms.length} rooms and dimensions from digital PDF text layer.`,
            `Total calculated area: ${this.propertyArea()}`,
            `Document pages: ${extracted.pageCount}`,
          ]);
        } else {
          this.rawTextFound.set(false);
          if (this.geminiApiKey() && extracted.previewImageUrl) {
            this.analysisStatus.set('Scanned drawing detected. Consulting Gemini Vision AI...');
            try {
              const aiResult = await this.aiService.analyzeWithVision(
                extracted.previewImageUrl,
                this.geminiApiKey()
              );
              this.applyAiAnalysis(aiResult);
            } catch (aiErr) {
              console.warn('AI Vision analysis failed, falling back to blueprint preset:', aiErr);
              this.applyFallbackPreset(this.propertyType(), this.propertyAreaSqFt());
            }
          } else {
            this.applyFallbackPreset('3 BHK', 1650);
          }
        }
      } catch (err) {
        console.error('PDF parsing error:', err);
        this.applyFallbackPreset('3 BHK', 1650);
      } finally {
        this.isAnalyzing.set(false);
        this.screen.set('analysis');
      }
    } else {
      // Image upload (PNG / JPG)
      this.uploadedIsPdf.set(false);
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = String(reader.result);
        this.uploadedPreview.set(dataUrl);
        this.uploadedDataUrl.set(dataUrl);

        if (this.geminiApiKey()) {
          this.analysisStatus.set('Analyzing floor plan drawing with Gemini Vision AI...');
          try {
            const aiResult = await this.aiService.analyzeWithVision(dataUrl, this.geminiApiKey());
            this.applyAiAnalysis(aiResult);
          } catch (aiErr) {
            console.warn('AI Vision error on image, falling back to preset:', aiErr);
            this.applyFallbackPreset('3 BHK', 1650);
          }
        } else {
          this.applyFallbackPreset('3 BHK', 1650);
        }
        this.isAnalyzing.set(false);
        this.screen.set('analysis');
      };
      reader.readAsDataURL(file);
    }
  }

  // Trigger Gemini Vision explicitly from UI
  async triggerAiVision() {
    const dataUrl = this.uploadedDataUrl();
    if (!dataUrl) {
      alert('Please upload a floor plan first.');
      return;
    }
    if (!this.geminiApiKey()) {
      this.showApiKeyModal.set(true);
      return;
    }

    this.isAnalyzing.set(true);
    this.analysisStatus.set('Analyzing floor plan drawing with Gemini Vision AI...');
    try {
      const result = await this.aiService.analyzeWithVision(dataUrl, this.geminiApiKey());
      this.applyAiAnalysis(result);
    } catch (err: any) {
      alert(`AI Vision Analysis note: ${err.message || 'Please check your API key and connection.'}`);
    } finally {
      this.isAnalyzing.set(false);
    }
  }

  private applyAiAnalysis(result: any) {
    this.analysisSource.set('ai_vision');
    this.extractedConfidence.set(Math.round((result.confidenceScore || 0.92) * 100));
    this.propertyName.set(result.propertyName || 'My Residence');
    this.propertyType.set(result.propertyType || '3 BHK');
    this.rooms.set(result.rooms);
    if (result.propertyArea && result.propertyAreaSqFt) {
      this.propertyArea.set(result.propertyArea);
      this.propertyAreaSqFt.set(result.propertyAreaSqFt);
    } else {
      this.recalculateTotalAreaFromRooms();
    }
    this.extractedNotes.set(result.notes || ['Room dimensions and layout extracted by AI Vision.']);
  }

  private applyFallbackPreset(bhk: string, area: number) {
    this.analysisSource.set('manual');
    this.extractedConfidence.set(88);
    const preset = this.pdfExtractor.generatePresetRooms(bhk, area);
    this.rooms.set(preset);
    this.recalculateTotalAreaFromRooms();
    this.extractedNotes.set([
      'Standard architectural blueprint template generated.',
      'You can freely edit room names, dimensions, or run AI Vision with a Gemini API key.',
    ]);
  }

  // Room Management
  openAddRoomModal() {
    this.newRoomName.set('');
    this.newRoomDim.set('12\'0" × 10\'0"');
    this.newRoomType.set('bedroom');
    this.showAddRoomModal.set(true);
  }

  confirmAddRoom() {
    const name = this.newRoomName().trim() || 'New Room';
    const type = this.newRoomType();
    const dim = this.newRoomDim().trim() || '12\'0" × 10\'0"';
    const area = this.pdfExtractor.calculateAreaFromDimension(dim, type);
    const scopes = this.scopeCatalog.getDefaultScopesForRoom(type, name);

    const newRoom: RoomItem = {
      id: crypto.randomUUID(),
      name,
      type,
      dimensions: dim,
      areaSqFt: area,
      scopes,
      detectedFeatures: ['Custom Added Room'],
    };

    this.rooms.update((list) => [...list, newRoom]);
    this.recalculateTotalAreaFromRooms();
    this.showAddRoomModal.set(false);
  }

  removeRoom(id: string) {
    this.rooms.update((list) => list.filter((r) => r.id !== id));
    this.recalculateTotalAreaFromRooms();
  }

  updateRoomDimension(id: string, newDim: string) {
    this.rooms.update((list) =>
      list.map((r) => {
        if (r.id === id) {
          const area = this.pdfExtractor.calculateAreaFromDimension(newDim, r.type);
          return { ...r, dimensions: newDim, areaSqFt: area };
        }
        return r;
      })
    );
    this.recalculateTotalAreaFromRooms();
  }

  updateRoomName(id: string, newName: string) {
    this.rooms.update((list) =>
      list.map((r) => (r.id === id ? { ...r, name: newName } : r))
    );
  }

  private recalculateTotalAreaFromRooms(): void {
    const list = this.rooms();
    if (list.length === 0) return;
    const carpetSum = list.reduce((sum, r) => sum + (r.areaSqFt || 0), 0);
    // Super Built-up Area = Carpet Area * 1.25 (standard 20-25% loading for walls, ducts, and common areas)
    const superBuiltUp = Math.round(carpetSum * 1.25);
    this.propertyAreaSqFt.set(superBuiltUp);
    this.propertyArea.set(`${superBuiltUp.toLocaleString('en-IN')} sq.ft.`);
  }

  // Scope Checklist Toggle
  toggleRoomScope(roomId: string, scopeId: string) {
    this.rooms.update((list) =>
      list.map((r) => {
        if (r.id === roomId) {
          const updatedScopes = r.scopes.map((s) =>
            s.id === scopeId ? { ...s, selected: !s.selected } : s
          );
          return { ...r, scopes: updatedScopes };
        }
        return r;
      })
    );
  }

  togglePriority(item: string) {
    this.priorities.update((list) =>
      list.includes(item) ? list.filter((p) => p !== item) : [...list, item]
    );
  }

  saveApiKey() {
    const key = this.apiKeyInput().trim();
    this.geminiApiKey.set(key);
    this.aiService.saveApiKey(key);
    this.showApiKeyModal.set(false);
  }

  createProposal() {
    this.generating.set(true);
    window.setTimeout(() => {
      this.generating.set(false);
      this.screen.set('dashboard');
      this.activeTab.set('overview');
    }, 1200);
  }

  printProposal() {
    window.print();
  }

  private restoreProject(): void {
    const saved = this.storage.getActiveProject();
    if (!saved) {
      this.rooms.set(this.pdfExtractor.generatePresetRooms('3 BHK', 1650));
      return;
    }

    this.screen.set(saved.screen);
    this.projectId.set(saved.id);
    this.propertyName.set(saved.propertyName);
    this.propertyType.set(saved.propertyType);
    this.propertyArea.set(saved.propertyArea);
    this.propertyAreaSqFt.set(saved.propertyAreaSqFt || 1650);
    this.style.set(saved.style || 'Modern Luxury');
    this.budgetTier.set(saved.budgetTier || '₹15–25 Lakhs');
    this.priorities.set(saved.priorities || []);
    this.uploadedName.set(saved.uploadedName || '');
    this.uploadedIsPdf.set(saved.uploadedIsPdf || false);
    if (saved.imagePreview) {
      if (saved.uploadedIsPdf) {
        this.uploadedPreview.set(this.sanitizer.bypassSecurityTrustResourceUrl(saved.imagePreview));
      } else {
        this.uploadedPreview.set(saved.imagePreview);
      }
      this.uploadedDataUrl.set(saved.imagePreview);
    }
    if (saved.rooms && saved.rooms.length > 0) {
      this.rooms.set(saved.rooms);
    } else {
      this.rooms.set(this.pdfExtractor.generatePresetRooms(saved.propertyType, 1650));
    }
  }

  private persistProject(): void {
    const preview = this.uploadedPreview();
    const dataUrl = this.uploadedDataUrl();

    const project: Omit<StoredProject, 'id' | 'createdAt' | 'updatedAt'> = {
      screen: this.screen(),
      propertyName: this.propertyName(),
      propertyType: this.propertyType(),
      propertyArea: this.propertyArea(),
      propertyAreaSqFt: this.propertyAreaSqFt(),
      style: this.style(),
      budgetTier: this.budgetTier(),
      priorities: this.priorities(),
      rooms: this.rooms(),
      uploadedName: this.uploadedName(),
      uploadedIsPdf: this.uploadedIsPdf(),
      imagePreview: dataUrl || (typeof preview === 'string' && preview.startsWith('data:') ? preview : undefined),
    };

    if (this.projectId()) {
      this.storage.updateProject(this.projectId(), project);
    } else {
      const created = this.storage.createProject(project);
      this.projectId.set(created.id);
    }
  }
}
