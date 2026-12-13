// src/utils/siteMapColors.js

/**
 * ═════════════════════════════════════════════════════════════════════════════
 * INTERACTIVE SITE MAP — MASTER COLOR CONFIGURATION
 * ═════════════════════════════════════════════════════════════════════════════
 * Edit any hex / rgba color right here at the top to update ALL Interactive
 * Site Map views directly (Park 1 2D & 3D, Park 2 2D, Park 3 2D, stat strips,
 * unit dots, hover tooltips, unit modals, phase overlays, dimension lines,
 * and ProjectAvailabilityBar cards).
 *
 * Tip: Each status supports `{ light, dark, textLight, textDark, dotLight,
 * dotDark, accent, model3d }`, or you can simplify any status to `{ light, dark }`
 * or even a single hex string (e.g. `'#10B981'`) and all views will adapt.
 */
export const SITEMAP_COLORS = {
  // ── 1. Unit Availability Status Colors (Park 1 2D/3D, Park 2, Park 3 & Cards) ──
  status: {
    all: {
      textLight: '#030712',  // All Units / Total Plots number (light mode)
      textDark: '#FFFFFF',   // All Units / Total Plots number (dark mode)
      labelLight: '#4B5563', // All Units / Total Plots label (light mode)
      labelDark: '#9CA3AF',  // All Units / Total Plots label (dark mode)
      accent: '#E11D48',     // Active filter underline for All Units / Plots / Sheds
    },
    available: {
      light: '#10B981',      // 2D map dot & modal badge (light mode)
      dark: '#34D399',       // 2D map dot & modal badge (dark mode)
      textLight: '#047857',  // Stat strip & availability bar text (light mode)
      textDark: '#34D399',   // Stat strip & availability bar text (dark mode)
      dotLight: '#059669',   // Availability card dot indicator (light mode)
      dotDark: '#34D399',    // Availability card dot indicator (dark mode)
      accent: '#10B981',     // Active filter underline
      model3d: '#10B981',    // 3D shed pad & floating number badge
    },
    preLeased: {
      light: '#3B82F6',      // 2D map dot & modal badge (light mode)
      dark: '#60A5FA',       // 2D map dot & modal badge (dark mode)
      textLight: '#1D4ED8',  // Stat strip text (light mode)
      textDark: '#60A5FA',   // Stat strip text (dark mode)
      dotLight: '#2563EB',   // Availability card dot indicator (light mode)
      dotDark: '#60A5FA',    // Availability card dot indicator (dark mode)
      accent: '#3B82F6',     // Active filter underline
      model3d: '#3B82F6',    // 3D shed pad & floating number badge
    },
    forLease: {
      light: '#b5af00ff',      // 2D map dot & modal badge (light mode)
      dark: '#b5af00ff',       // 2D map dot & modal badge (dark mode)
      textLight: '#d0b800ff',  // Stat strip & availability bar text (light mode)
      textDark: '#e3db01ff',   // Stat strip & availability bar text (dark mode)
      dotLight: '#b5af00ff',   // Availability card dot indicator (light mode)
      dotDark: '#b5af00ff',    // Availability card dot indicator (dark mode)
      accent: '#b5af00ff',     // Active filter underline
      model3d: '#b5af00ff',    // 3D shed pad & floating number badge
    },
    sold: {
      light: '#DC2626',      // 2D map dot & modal badge (light mode)
      dark: '#EF4444',       // 2D map dot & modal badge (dark mode)
      textLight: '#DC2626',  // Stat strip & availability bar text (light mode)
      textDark: '#F87171',   // Stat strip & availability bar text (dark mode)
      dotLight: '#DC2626',   // Availability card dot indicator (light mode)
      dotDark: '#EF4444',    // Availability card dot indicator (dark mode)
      accent: '#EF4444',     // Active filter underline
      model3d: '#DC2626',    // 3D shed pad & floating number badge
    },
    clearTitle: {
      textLight: '#1D4ED8',  // Park 2 "100% NA / Clear Title" stat cell (light)
      textDark: '#60A5FA',   // Park 2 "100% NA / Clear Title" stat cell (dark)
    },
    park3Groups: {
      plotsHeadingLight: '#B91C1C', // Park 3 "Plots (39)" strip header (light)
      plotsHeadingDark: '#F87171',  // Park 3 "Plots (39)" strip header (dark)
      shedsHeadingLight: '#047857', // Park 3 "Sheds (77)" strip header (light)
      shedsHeadingDark: '#34D399',  // Park 3 "Sheds (77)" strip header (dark)
      resetLight: '#B91C1C',        // Park 3 "Show All 77" reset button (light)
      resetDark: '#F87171',         // Park 3 "Show All 77" reset button (dark)
    },
    mutedFallback: {
      light: '#374151',      // Card availability "—" / unloaded text (light)
      dark: '#D1D5DB',       // Card availability "—" / unloaded text (dark)
    },
    brandAccent: '#DC2626',  // Area SQ.YD highlight in hover tooltips & modals
  },

  // ── 2. 2D Map Dots, Canvas & Hover Tooltips ─────────────────────────────────
  dots2D: {
    labelText: '#FFFFFF',
    strokeActive: '#FFFFFF',
    park1Stroke: { light: '#E5E7EB', dark: '#374151' },
    park2Stroke: { light: '#E5E7EB', dark: '#374151' },
    park3Stroke: { light: '#FFFFFF', dark: '#1F2937' },
    canvasBg: { light: '#EEF0F3', dark: '#08090D' },
    tooltipBg: { light: 'rgba(255, 255, 255, 0.95)', dark: 'rgba(18, 18, 21, 0.95)' },
    tooltipBorder: { light: '#E2E8F0', dark: 'rgba(255, 255, 255, 0.15)' },
  },

  // ── 3. Park 1 Phase A–D Overlays & Modal Phase Badges ───────────────────────
  phases: {
    A: {
      fill: 'rgba(100, 116, 139, 0.28)',
      stroke: 'rgba(71, 85, 105, 0.75)',
      watermarkColor: '#64748B',
      lightFill: 'rgba(51, 65, 85, 0.22)',
      lightStroke: 'rgba(15, 23, 42, 0.85)',
      lightWatermarkColor: '#1E293B',
      tagClass: 'bg-slate-700 text-white',
      badgeBg: 'rgba(30, 41, 59, 1)',
    },
    B: {
      fill: 'rgba(59, 130, 246, 0.26)',
      stroke: 'rgba(37, 99, 235, 0.75)',
      watermarkColor: '#3B82F6',
      lightFill: 'rgba(29, 78, 216, 0.20)',
      lightStroke: 'rgba(30, 64, 175, 0.88)',
      lightWatermarkColor: '#1D4ED8',
      tagClass: 'bg-blue-600 text-white',
      badgeBg: 'rgba(29, 78, 216, 1)',
    },
    C: {
      fill: 'rgba(168, 85, 247, 0.26)',
      stroke: 'rgba(147, 51, 234, 0.75)',
      watermarkColor: '#A855F7',
      lightFill: 'rgba(109, 40, 217, 0.20)',
      lightStroke: 'rgba(91, 33, 182, 0.88)',
      lightWatermarkColor: '#6D28D9',
      tagClass: 'bg-purple-600 text-white',
      badgeBg: 'rgba(109, 40, 217, 1)',
    },
    D: {
      fill: 'rgba(245, 158, 11, 0.26)',
      stroke: 'rgba(217, 119, 6, 0.75)',
      watermarkColor: '#F59E0B',
      lightFill: 'rgba(180, 83, 9, 0.22)',
      lightStroke: 'rgba(146, 64, 14, 0.90)',
      lightWatermarkColor: '#B45309',
      tagClass: 'bg-amber-700 text-white',
      badgeBg: 'rgba(180, 83, 9, 1)',
    },
    watermarkStroke: {
      light: 'rgba(255, 255, 255, 0.92)',
      dark: 'rgba(0, 0, 0, 0.45)',
    },
  },

  // ── 4. 2D Dimension Lines & Measurement Pills ───────────────────────────────
  dimensions: {
    line: '#B91C1C',
    lineActive: '#DC2626',
    text: '#0F172A',
    textActive: '#B91C1C',
    pillFill: 'rgba(255, 255, 255, 0.94)',
  },

  // ── 5. Park 1 3D Model Scene, Outlines & Architectural Materials ────────────
  model3d: {
    dimmedPlot: '#334155',
    dimmedSpriteBg: '#1e293b',
    dimmedSpriteStroke: 'rgba(148,163,184,0.45)',
    spriteStroke: '#ffffff',
    spriteText: '#ffffff',
    hoverOutline: '#38bdf8',
    selectOutline: '#cc2936',
    landmarkStatusColor: '#CC2936',
    sceneBg: { light: '#e6edf3', dark: '#0f172a' },
    hemiSky: { light: '#f8fbff', dark: '#1e293b' },
    hemiGround: { light: '#b8b2a6', dark: '#0f172a' },
    sunLight: '#fffbf2',
    borderLines: { light: '#94a3b8', dark: '#64748b' },
    materials: {
      ground: { light: '#dce2e7', dark: '#0f172a' },
      siteBase: { light: '#d0d5d9', dark: '#1e293b' },
      asphalt: { light: '#47505a', dark: '#334155' },
      curb: { light: '#cfd5db', dark: '#475569' },
      roadDash: '#f8fafc',
      boundaryWall: { light: '#dcd7ce', dark: '#334155' },
      plotPadBase: '#ffffff',
      shedBody: { light: '#e5e1d8', dark: '#cbd5e1' },
      shedRoof: { light: '#d6dbe0', dark: '#94a3b8' },
      skylight: '#eef6fb',
      charcoalBand: '#334155',
      crimsonCanopy: '#cc2936',
      unitOffice: { light: '#ebe7df', dark: '#e2e8f0' },
      officeAccent: '#475569',
      darkGlass: '#0f172a',
      apronWall: { light: '#d8d3ca', dark: '#475569' },
      portalGrey: '#475569',
      gateGrey: '#334155',
      brightRed: '#dc2626',
      louverDark: '#1e293b',
      officeRear: { light: '#dad6ce', dark: '#cbd5e1' },
      planterGreen: '#15803d',
    },
  },
};

/* ═════════════════════════════════════════════════════════════════════════════
 * COLOR RESOLUTION HELPERS (consumed by maps, strips, modals & cards)
 * ═════════════════════════════════════════════════════════════════════════════ */

const STATUS_KEY_MAP = {
  available: 'available',
  'pre-leased': 'preLeased',
  preLeased: 'preLeased',
  'for-lease': 'forLease',
  forLease: 'forLease',
  sold: 'sold',
};

export const pickThemeColor = (entry, isDark = false) => {
  if (!entry) return undefined;
  if (typeof entry === 'string') return entry;
  return isDark ? (entry.dark ?? entry.light) : (entry.light ?? entry.dark);
};

export const getStatusPalette = (status) => {
  const key = STATUS_KEY_MAP[status] || 'available';
  return SITEMAP_COLORS.status[key] || SITEMAP_COLORS.status.available;
};

export const getSiteMapStatusColor = (status, isDark = false) => {
  const entry = getStatusPalette(status);
  if (typeof entry === 'string') return entry;
  return isDark ? (entry.dark ?? entry.light) : (entry.light ?? entry.dark);
};

export const getSiteMapStatusHex = (status) => {
  const entry = getStatusPalette(status);
  if (typeof entry === 'string') return entry;
  return entry.model3d ?? entry.light ?? entry.dark;
};

export const getSiteMapStatusTextColor = (status, isDark = false) => {
  const entry = getStatusPalette(status);
  if (typeof entry === 'string') return entry;
  return isDark
    ? (entry.textDark ?? entry.dark ?? entry.light)
    : (entry.textLight ?? entry.light ?? entry.dark);
};

export const getSiteMapStatusDotColor = (status, isDark = false) => {
  const entry = getStatusPalette(status);
  if (typeof entry === 'string') return entry;
  return isDark
    ? (entry.dotDark ?? entry.textDark ?? entry.dark ?? entry.light)
    : (entry.dotLight ?? entry.light ?? entry.textLight ?? entry.dark);
};

export const getSiteMapStatusAccentHex = (status) => {
  if (status === 'ALL' || status === 'all') {
    return SITEMAP_COLORS.status.all.accent;
  }
  const entry = getStatusPalette(status);
  if (typeof entry === 'string') return entry;
  return entry.accent ?? entry.dark ?? entry.light;
};
