// Centralized gallery & drawing metadata shared across React UI, SSG prerendering, and XML sitemap.

export const PARK1_GALLERY_SLIDES = [
  {
    src: '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg',
    alt: 'Metro Industrial Park - Industrial shed for sale in Moraiya, Changodar, Ahmedabad',
    title: 'Industrial Shed for Sale in Moraiya, Changodar, Ahmedabad',
    description: 'State-of-the-art PEB & custom RCC industrial sheds for manufacturing and warehousing',
  },
  {
    src: '/images/warehouse-unit-lease-changodar-ahmedabad.jpg',
    alt: 'Metro Industrial Park - Warehouse unit available for lease near Changodar Ahmedabad',
    title: 'Warehouse Unit Available for Lease near Changodar',
    description: 'Spacious warehouse bays built for high-density pallet racking',
  },
  {
    src: '/images/metro-industrial-park-entrance-security-moraiya.jpg',
    alt: 'Metro Industrial Park entrance with 24x7 CCTV security — Moraiya',
    title: 'Metro Industrial Park Entrance — 24x7 Security',
    description: 'Gated main entrance with round-the-clock CCTV and security personnel',
  },
  {
    src: '/images/60ft-road-metro-industrial-park-ahmedabad.jpg',
    alt: '60 ft wide internal road inside Metro Industrial Park Ahmedabad',
    title: '60ft RCC Road Inside Metro Industrial Park',
    description: '60 ft wide heavy-duty RCC internal roads engineered for multi-axle trailers',
  },
  {
    src: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
    alt: 'Aerial drone view site map of Metro Industrial Park Moraiya Gujarat',
    title: 'Metro Industrial Park — Aerial Site Map Moraiya Gujarat',
    description: 'Master-planned 54,000 sq.yard industrial layout in Moraiya',
  },
  {
    src: '/images/metro-industrial-park-office-changodar.jpg',
    alt: 'Office building at Metro Industrial Park Changodar Ahmedabad',
    title: 'Metro Industrial Park Office',
    description: 'Dedicated administrative office block within the industrial campus',
  },
];

export const HERO_INTRO_AD_VIDEO_URL =
  'https://res.cloudinary.com/iz6nhmsy/video/upload/q_auto,f_auto/v1787560096/METRO_INDUSTRIAL_PARK_04.mp4';

const ENV_METRO_VALUES_VIDEO_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_METRO_VALUES_VIDEO_URL) || '';

export const METRO_VALUES_VIDEO_URL =
  ENV_METRO_VALUES_VIDEO_URL ||
  'https://res.cloudinary.com/iz6nhmsy/video/upload/v1796494908/VID-20261202-WA0019.mp4';

export const PARK1_VIDEOS = [
  {
    type: 'video',
    id: 'mip1-walkthrough',
    videoUrl: HERO_INTRO_AD_VIDEO_URL,
    poster: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
    src: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
    width: 1920,
    height: 1080,
    duration: 'PT1M19S',
    durationSeconds: 79,
    uploadDate: '2026-08-22T10:00:00+05:30',
    title: 'Complete Guide & Walkthrough — Metro Industrial Park 1',
    alt: 'Full walkthrough video of Metro Industrial Park 1 in Moraiya, Ahmedabad',
    description: 'Official campus film showcasing 60 ft heavy RCC roads, ready PEB/RCC sheds, and NH 47 access.',
  },
  {
    type: 'video',
    id: 'mip1-progress-reel',
    videoUrl: 'https://res.cloudinary.com/iz6nhmsy/video/upload/q_auto,f_auto/v1787560385/Metro_industrial_park_reel_1.mov',
    poster: '/images/post2.png',
    src: '/images/post2.png',
    width: 1080,
    height: 1920,
    duration: 'PT24S',
    durationSeconds: 24,
    uploadDate: '2026-08-20T10:00:00+05:30',
    title: 'Phase 1 Construction Progress — Metro Industrial Park 1',
    alt: 'On-ground construction progress reel across Phase 1 industrial sheds at Metro Industrial Park 1',
    description: 'On-ground structural construction progress across Metro Industrial Park 1 industrial sheds and utilities.',
  },
  {
    type: 'video',
    id: 'mip1-layout-viz',
    videoUrl: 'https://res.cloudinary.com/iz6nhmsy/video/upload/q_auto,f_auto/v1787560339/metro_industrial_park_pixel_art_video.mp4',
    poster: '/images/post1.png',
    src: '/images/post1.png',
    width: 720,
    height: 1280,
    duration: 'PT10S',
    durationSeconds: 10,
    uploadDate: '2026-08-24T10:00:00+05:30',
    title: 'Warehouses, Sheds & Plots Progress Visualization',
    alt: 'Digital layout visualization video of Metro Industrial Park sheds, warehouses, and plots',
    description: 'Visual layout breakdown of plot bays, 60 ft internal corridors, and ready industrial shed rows.',
  },
];

export const METRO_VALUES_VIDEO = {
  type: 'video',
  id: 'metro-values-tour',
  videoUrl: METRO_VALUES_VIDEO_URL,
  poster: '/images/metro-values-entrance-gate-day.jpg',
  src: '/images/metro-values-entrance-gate-day.jpg',
  width: 848,
  height: 478,
  duration: 'PT48S',
  durationSeconds: 48,
  uploadDate: '2026-04-01T10:00:00+05:30',
  title: 'Metro-Values Logistics & Industrial Hub — 3D Walkthrough Tour',
  alt: '3D walkthrough video of Metro-Values Logistics & Industrial Hub on NH 64, Kheda',
  description:
    '3D walkthrough tour of Metro-Values Logistics & Industrial Hub on NH 64 (Ahmedabad–Kheda Highway), showcasing Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Admin Office (2,997 sq.ft), Cafeteria (290 sq.ft), Garden (3,157 sq.ft), truck parking bays, and staff quarters.',
};

export const ALL_PROJECT_VIDEOS = [
  ...PARK1_VIDEOS,
  METRO_VALUES_VIDEO,
];

export const PARK1_GALLERY_ITEMS = [
  ...PARK1_GALLERY_SLIDES,
  ...PARK1_VIDEOS.map((v) => ({
    type: 'video',
    width: v.width,
    height: v.height,
    poster: v.poster,
    src: v.src,
    alt: v.alt,
    title: v.title,
    description: v.description,
    sources: [{ src: v.videoUrl, type: 'video/mp4' }],
  })),
];

export const PARK1_DRAWINGS = [
  {
    key: 'areaTable1',
    src: '/images/metro-industrial-park-area-details-table-1.jpg',
    alt: 'Metro Industrial Park unit area details table 1 — Moraiya Ahmedabad',
    title: 'Area Details — Table 1',
  },
  {
    key: 'areaTable2',
    src: '/images/metro-industrial-park-area-details-table-2.jpg',
    alt: 'Metro Industrial Park unit area details table 2 — Moraiya Ahmedabad',
    title: 'Area Details — Table 2',
  },
  {
    key: 'siteMap',
    src: '/images/metro-industrial-park-site-plan-moraiya.jpg',
    alt: 'Metro Industrial Park high-resolution site plan layout — Moraiya Changodar',
    title: 'Master Site Plan Layout — 63 Units',
  },
];

export const PARK3_GALLERY_SLIDES = [
  {
    src: '/images/metro-industrial-park-3-industrial-plots-aerial.jpg',
    alt: 'Metro Industrial Park 3 aerial view of 39 industrial plots and 38 industrial sheds on Bavla Rajoda Road (AI-generated concept visual)',
    title: 'MIP 3 Campus Aerial Concept View',
    description: 'Illustrative AI-generated concept aerial visual of ~60,000 sq.yd campus (39 industrial plots & 38 sheds) on Bavla–Rajoda Road.',
    isAiGenerated: true,
    category: 'campus',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-3d-aerial-loading-view.jpg',
    alt: 'Metro Industrial Park 3 Sheds 3D aerial view showing three parallel PEB industrial shed blocks and truck loading docks',
    title: 'Industrial Sheds (#24–#47, #59–#72) — Aerial Loading Bays',
    description: '3D architectural view of three parallel industrial shed rows with loading bay canopies and internal freight aprons.',
    isAiGenerated: false,
    category: 'sheds',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-3d-top-layout-view.jpg',
    alt: 'Metro Industrial Park 3 Sheds top-down 3D architectural layout with roof skylights and turbo ventilators',
    title: 'Industrial Sheds — Overhead 3-Block Roof Layout',
    description: 'Top-down 3D architectural render highlighting natural daylight skylights, turbo ventilators, and wide road spacing.',
    isAiGenerated: false,
    category: 'sheds',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-3d-campus-perspective.jpg',
    alt: 'Metro Industrial Park 3 Sheds 3D rear-quarter campus perspective with internal road corridors',
    title: 'Industrial Sheds — Multi-Row Campus Perspective',
    description: 'Elevated 3D concept render of the industrial shed blocks, corner turning radii, and contiguous bay layout.',
    isAiGenerated: false,
    category: 'sheds',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-internal-road-corridor-view.jpg',
    alt: 'Metro Industrial Park 3 eye-level corridor view down the wide internal heavy road between industrial shed rows',
    title: 'Industrial Sheds — Internal Heavy Road Corridor',
    description: 'Eye-level perspective along the heavy internal road between opposing industrial shed loading bays.',
    isAiGenerated: false,
    category: 'sheds',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-3d-block-overview.jpg',
    alt: 'Metro Industrial Park 3 corner elevated 3D view of Shed Blocks #24–#47 and #59–#72 alongside adjacent industrial plots',
    title: 'Industrial Sheds — Corner 3-Block & Plot Overview',
    description: '3D overview showing industrial shed rows (#24–#47, #59–#72) positioned alongside adjacent industrial plot clusters.',
    isAiGenerated: false,
    category: 'sheds',
  },
  {
    src: '/images/metro-industrial-park-3-sheds-3d-front-elevation.jpg',
    alt: 'Metro Industrial Park 3 industrial shed front facade and PEB structural elevation render',
    title: 'Industrial Sheds — PEB Front Facade Elevation',
    description: 'Front architectural elevation showing PEB cladding, masonry dado walls, roller shutters, and weather canopies.',
    isAiGenerated: false,
    category: 'sheds',
  },
];

export const METRO_VALUES_GALLERY_SLIDES = [
  {
    src: '/images/metro-values-entrance-gate-day.jpg',
    alt: 'Metro-Values Logistics and Industrial Hub main entrance gate with dual boom barriers and NH 64 frontage',
    title: 'Main Entrance Gate (Day View)',
    description: 'Dual boom-barrier security archway off NH 64, Ahmedabad–Kheda Highway.',
  },
  {
    src: '/images/metro-values-entrance-gate-night.jpg',
    alt: 'Metro-Values Logistics and Industrial Hub illuminated entrance gate at night',
    title: 'Illuminated Entrance Gate (Night View)',
    description: 'Perimeter & archway LED illumination for 24/7 fleet operations.',
  },
  {
    src: '/images/metro-values-site-map.jpg',
    alt: 'Official CAD site map with area specifications — Warehouse-01 68,432 sq.ft, Warehouse-02 42,150 sq.ft, Office 2,997 sq.ft, Cafeteria 290 sq.ft, Garden 3,157 sq.ft',
    title: 'Approved Site Map & Area Schedule',
    description: 'Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Office (2,997 sq.ft), Cafeteria (290 sq.ft) & Garden (3,157 sq.ft).',
  },
  {
    src: '/images/metro-values-aerial-site-map.jpg',
    alt: 'Metro-Values Logistics Hub realistic aerial site map showing warehouses, freight spine road, and staff quarters',
    title: 'Aerial Site Map View',
    description: 'Complete master overview of dual warehouses, wide cross road, and on-campus quarters.',
  },
  {
    src: '/images/metro-values-loading-docks-3d-view.jpg',
    alt: 'Warehouse-01 with 10 ft canopy and truck loading bays along wide cross road',
    title: 'Warehouse-01 · 68,432 SQ.FT.',
    description: 'Linear docking frontage with 10 ft canopy area along wide cross road.',
  },
  {
    src: '/images/metro-values-warehouse-rear-3d-view.jpg',
    alt: 'Warehouse-02 42,150 sq.ft with surround RCC apron',
    title: 'Warehouse-02 · 42,150 SQ.FT.',
    description: 'Dual-span warehousing block (207\'-4" × 210\') with surround RCC apron.',
  },
  {
    src: '/images/metro-values-office-lawn-3d-view.jpg',
    alt: 'Office 2,997 sq.ft, Cafeteria 290 sq.ft, Garden 3,157 sq.ft and car parking area',
    title: 'Office, Cafeteria & Garden Plaza',
    description: '2,997 sq.ft office, 290 sq.ft cafeteria, 3,157 sq.ft garden & front parking.',
  },
  {
    src: '/images/metro-values-quarters-campus-aerial.jpg',
    alt: 'Aerial spine corridor looking toward North staff quarters block',
    title: 'Campus Corridor & Quarters Aerial',
    description: 'Wide cross road connecting warehouse loading bays to staff quarters.',
  },
  {
    src: '/images/metro-values-quarters-and-warehouse.jpg',
    alt: 'On-campus staff quarters block beside Warehouse-01',
    title: 'Staff Quarters & Utility Block',
    description: 'Dedicated staff accommodation rooms and pantry units.',
  },
  {
    src: '/images/metro-values-quarters-campus-3d-view.jpg',
    alt: '3D elevation of Metro Values staff quarters',
    title: 'Staff Housing Elevation',
    description: 'Multi-room shift staff block inside compound wall.',
  },
  {
    src: '/images/metro-values-site-plan-top-view.jpg',
    alt: 'Top-view campus plan render',
    title: 'Top Layout Render',
    description: 'Rendered top view of entry gate, warehouses, and quarters.',
  },
];

export const ARCADE_GALLERY_SLIDES = [
  {
    url: '/images/arcade-top.jpeg',
    src: '/images/arcade-top.jpeg',
    alt: 'Metro Arcade Front View',
    title: 'Metro Arcade',
    description: 'Modern G+1 commercial complex on main road, Moraiya',
  },
  {
    url: '/images/arcade-shops.jpeg',
    src: '/images/arcade-shops.jpeg',
    alt: 'Metro Arcade Shop Units',
    title: 'Metro Arcade Commercial Units',
    description: 'Prime retail and office spaces with personal parking',
  },
];

export const SITE_MAP_DRAWINGS = [
  {
    key: 'park1-table1',
    tab: 'park',
    src: '/images/metro-industrial-park-area-details-table-1.jpg',
    title: 'Park 1 — Units 1–32 Schedule',
    alt: 'Industrial Park 1 Area Details Table 1 (Units 1 to 32)',
  },
  {
    key: 'park1-table2',
    tab: 'park',
    src: '/images/metro-industrial-park-area-details-table-2.jpg',
    title: 'Park 1 — Units 33–63 Schedule',
    alt: 'Industrial Park 1 Area Details Table 2 (Units 33 to 63)',
  },
  {
    key: 'park1-siteMap',
    tab: 'park',
    src: '/images/metro-industrial-park-site-plan-moraiya.jpg',
    title: 'Park 1 — Master Site Plan (63 Units)',
    alt: 'Industrial Park 1 Master Site Plan',
  },
  {
    key: 'park2-table',
    tab: 'estate',
    src: '/images/metro-industrial-park-2-area-table.png',
    title: 'Park 2 — Area Details Schedule (23 Plots)',
    alt: 'Industrial Park 2 Area Table',
  },
  {
    key: 'park2-siteMap',
    tab: 'estate',
    src: '/images/P2-06-12-2026-Model.jpg',
    title: 'Park 2 — Master Site Plan (23 Plots)',
    alt: 'Industrial Park 2 Master Site Plan',
  },
  {
    key: 'park3-table1',
    tab: 'park3',
    src: '/images/metro-industrial-park-3-area-table-1.png',
    title: 'Park 3 — Table 1 (Units 1–39)',
    alt: 'Industrial Park 3 Area Table 1',
  },
  {
    key: 'park3-table2',
    tab: 'park3',
    src: '/images/metro-industrial-park-3-area-table-2.png',
    title: 'Park 3 — Table 2 (Units 40–77)',
    alt: 'Industrial Park 3 Area Table 2',
  },
  {
    key: 'park3-siteMap',
    tab: 'park3',
    src: '/images/metro-industrial-park-3-site-plan.jpg',
    title: 'Park 3 — Master Site Plan (39 Plots & 38 Sheds)',
    alt: 'Industrial Park 3 Master Site Plan',
  },
];

export const PARK2_3D_SLIDES = [
  {
    src: '/images/metro-industrial-park-2-3d-front-right-aerial.jpg',
    alt: 'Metro Industrial Park 2 3D aerial view from highway approach showing compound layout and entrance gate',
    title: 'MIP 2 — Front-Right 3D Campus Aerial',
    description: '3D architectural view looking across the 60 ft main entrance boulevard and rear industrial blocks.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-aerial-front-angle.jpg',
    alt: 'Metro Industrial Park 2 3D orbital view from highway frontage showing main gate and sheds',
    title: 'MIP 2 — Highway Entrance Aerial 3D View',
    description: 'Three-quarter aerial perspective along the outer 16m approach road and red entrance arch.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-main-entrance-highway.jpg',
    alt: 'Metro Industrial Park 2 3D straight entrance gate alignment from main road',
    title: 'MIP 2 — Main Gate & 60 ft Entry Corridor',
    description: 'Direct perspective down the central 60 ft heavy RCC road from the highway gate.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-full-campus-birdseye.jpg',
    alt: 'Metro Industrial Park 2 full 3D campus overview showing all blocks and internal roads',
    title: 'MIP 2 — Complete Campus 3D Overview',
    description: 'Full campus perspective showing Blocks A, B, and C connected by wide RCC internal roads.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-campus-north-west.jpg',
    alt: 'Metro Industrial Park 2 3D campus angle looking along west flank and highway',
    title: 'MIP 2 — West Flank & Highway Axis View',
    description: 'Side-quarter elevation capturing outer perimeter wall, approach road, and extended wing.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-wing-perspective.jpg',
    alt: 'Metro Industrial Park 2 3D perspective down inner cross road and industrial units',
    title: 'MIP 2 — Inner Wing & Road Network',
    description: 'Elevated angle showing the T-junction cross road serving interior industrial plot blocks.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-rear-corridor-view.jpg',
    alt: 'Metro Industrial Park 2 rear corridor 3D perspective showing perimeter compound wall',
    title: 'MIP 2 — Rear Block Corridor 3D View',
    description: 'Rear compound perspective showing continuous RCC internal roads and turning clearances.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-isometric-overview.jpg',
    alt: 'Metro Industrial Park 2 isometric 3D layout highlighting corner plot access',
    title: 'MIP 2 — L-Junction Isometric Perspective',
    description: 'Isometric architectural angle across internal intersections and security gate access.',
  },
  {
    src: '/images/metro-industrial-park-2-3d-block-layout-view.jpg',
    alt: 'Metro Industrial Park 2 long-axis 3D model view toward entrance road',
    title: 'MIP 2 — Long-Axis Campus Elevation',
    description: 'Full-length view looking back from the rear cluster toward the main highway entrance.',
  },
];

export const PARK2_GALLERY_SLIDES = [
  {
    src: '/images/metro-industrial-park-2-moraiya-aerial.jpg',
    alt: 'Metro Industrial Park 2 (MIP 2) tree-lined aerial view opposite Park 1 in Moraiya, Changodar',
    title: 'MIP 2 Moraiya — Aerial Campus Cover View',
    description: 'Aerial view of the 23 clear-title NA industrial plots campus opposite MIP 1.',
    category: 'cover',
  },
  ...PARK2_3D_SLIDES.map((s) => ({ ...s, category: '3d' })),
];

export const PARK2_MEDIA_SLIDES = [
  ...PARK2_GALLERY_SLIDES,
  {
    src: '/images/P2-06-12-2026-Model.jpg',
    alt: 'Metro Industrial Park 2 (MIP 2) master CAD site plan with plot dimensions in Moraiya, Changodar, Ahmedabad',
    title: 'MIP 2 — Master CAD Site Plan (23 Plots)',
    description: 'Official CAD subdivision layout with plot dimensions, SBU, Net & Sub Plot areas for 312 to 1,931 sq.yd plots opposite Park 1.',
  },
  {
    src: '/images/metro-industrial-park-2-area-table.png',
    alt: 'Metro Industrial Park 2 (MIP 2) official plot area schedule in sq.yd and sq.mt',
    title: 'MIP 2 — Plot Area Details Schedule',
    description: 'Official engineering dimension schedule for all 23 industrial plots across Blocks A, B, and C.',
  },
];

export const SSG_SHARE_ROUTES = [
  // MIP 1 Gallery & Drawings (6 photos + 3 progress/walkthrough videos)
  {
    path: '/metro-industrial-park/gallery',
    canonical: '/metro-industrial-park',
    title: `${PARK1_GALLERY_SLIDES[0].title} — MIP 1 Gallery`,
    description: PARK1_GALLERY_SLIDES[0].description,
    ogImage: PARK1_GALLERY_SLIDES[0].src,
    ogImageAlt: PARK1_GALLERY_SLIDES[0].alt,
  },
  ...PARK1_GALLERY_ITEMS.map((s, idx) => ({
    path: `/metro-industrial-park/gallery/${idx + 1}`,
    canonical: '/metro-industrial-park',
    title: `${s.title} — MIP 1 Media ${idx + 1} of ${PARK1_GALLERY_ITEMS.length}`,
    description: s.description,
    ogImage: s.poster || s.src,
    ogImageAlt: s.alt,
  })),
  ...PARK1_DRAWINGS.map((d) => ({
    path: `/metro-industrial-park/drawing/${d.key}`,
    canonical: '/metro-industrial-park',
    title: `${d.title} — Metro Industrial Park 1`,
    description: `Official engineering drawing & area schedule for ${d.title} at Metro Industrial Park 1, Moraiya.`,
    ogImage: d.src,
    ogImageAlt: d.alt,
  })),

  // MIP 2 Gallery (Cover + 9 3D Campus Views)
  {
    path: '/metro-industrial-estate/gallery',
    canonical: '/metro-industrial-estate',
    title: `${PARK2_GALLERY_SLIDES[0].title} — MIP 2 Gallery`,
    description: PARK2_GALLERY_SLIDES[0].description,
    ogImage: PARK2_GALLERY_SLIDES[0].src,
    ogImageAlt: PARK2_GALLERY_SLIDES[0].alt,
  },
  ...PARK2_GALLERY_SLIDES.map((s, idx) => ({
    path: `/metro-industrial-estate/gallery/${idx + 1}`,
    canonical: '/metro-industrial-estate',
    title: `${s.title} — MIP 2 Gallery (${idx + 1}/${PARK2_GALLERY_SLIDES.length})`,
    description: s.description,
    ogImage: s.src,
    ogImageAlt: s.alt,
  })),

  // MIP 3 Gallery (Hero + Sheds 3D Renders)
  {
    path: '/metro-industrial-park-3/gallery',
    canonical: '/metro-industrial-park-3',
    title: `${PARK3_GALLERY_SLIDES[1].title} — MIP 3 Sheds Gallery`,
    description: PARK3_GALLERY_SLIDES[1].description,
    ogImage: PARK3_GALLERY_SLIDES[1].src,
    ogImageAlt: PARK3_GALLERY_SLIDES[1].alt,
  },
  ...PARK3_GALLERY_SLIDES.map((s, idx) => ({
    path: `/metro-industrial-park-3/gallery/${idx + 1}`,
    canonical: '/metro-industrial-park-3',
    title: `${s.title} — MIP 3 Gallery (${idx + 1}/${PARK3_GALLERY_SLIDES.length})`,
    description: s.description,
    ogImage: s.src,
    ogImageAlt: s.alt,
  })),

  // Metro Values Gallery
  {
    path: '/metro-values/gallery',
    canonical: '/metro-values',
    title: `${METRO_VALUES_GALLERY_SLIDES[0].title} — Metro Values Gallery`,
    description: METRO_VALUES_GALLERY_SLIDES[0].description,
    ogImage: METRO_VALUES_GALLERY_SLIDES[0].src,
    ogImageAlt: METRO_VALUES_GALLERY_SLIDES[0].alt,
  },
  ...METRO_VALUES_GALLERY_SLIDES.map((s, idx) => ({
    path: `/metro-values/gallery/${idx + 1}`,
    canonical: '/metro-values',
    title: `${s.title} — Metro Values (${idx + 1}/${METRO_VALUES_GALLERY_SLIDES.length})`,
    description: s.description,
    ogImage: s.src,
    ogImageAlt: s.alt,
  })),

  // Metro Arcade Gallery
  {
    path: '/metro-arcade/gallery',
    canonical: '/metro-arcade',
    title: `${ARCADE_GALLERY_SLIDES[0].title} — Metro Arcade Gallery`,
    description: ARCADE_GALLERY_SLIDES[0].description,
    ogImage: ARCADE_GALLERY_SLIDES[0].src,
    ogImageAlt: ARCADE_GALLERY_SLIDES[0].alt,
  },
  ...ARCADE_GALLERY_SLIDES.map((s, idx) => ({
    path: `/metro-arcade/gallery/${idx + 1}`,
    canonical: '/metro-arcade',
    title: `${s.title} — Metro Arcade (${idx + 1}/${ARCADE_GALLERY_SLIDES.length})`,
    description: s.description,
    ogImage: s.src,
    ogImageAlt: s.alt,
  })),

  // Site Map Official Drawings
  ...SITE_MAP_DRAWINGS.map((d) => ({
    path: `/site-map/drawing/${d.key}`,
    canonical: '/site-map',
    title: `${d.title} — Interactive Site Map`,
    description: d.alt,
    ogImage: d.src,
    ogImageAlt: d.alt,
  })),
];

export const INFRASTRUCTURE_EXTRA_SLIDES = [
  {
    src: '/images/metro-industrial-park-entrance-dawn.jpg',
    alt: 'Metro Industrial Park dawn panoramic entrance on NH 47 corridor, Ahmedabad',
    title: 'Metro Industrial Park — NH 47 Corridor Dawn View',
    description: 'Flagship gated entrance to Metro Developers industrial parks along Moraiya–Changodar corridor.',
  },
  {
    src: '/images/feature-water-supply.jpg',
    alt: '24/7 pressurized industrial water supply network at Metro Industrial Park Ahmedabad',
    title: '24/7 Pressurized Industrial Water Supply',
    description: 'Dedicated continuous water reserve and pressurized supply lines for manufacturing units.',
  },
  {
    src: '/images/feature-weighbridge.jpg',
    alt: 'On-site heavy truck weighbridge at Metro Industrial Park Changodar',
    title: 'On-Site Heavy Freight Weighbridge',
    description: 'Integrated campus weighbridge supporting inbound raw materials and outward freight dispatches.',
  },
  {
    src: '/images/feature-drainage-system.jpg',
    alt: 'Underground storm and industrial drainage network inside Metro Industrial Park',
    title: 'Underground Industrial Drainage Network',
    description: 'All-weather engineered storm and utility drainage preventing waterlogging year-round.',
  },
];

export const PARK3_PLAN_SLIDES = [
  {
    src: '/images/metro-industrial-park-3-site-plan.jpg',
    alt: 'Metro Industrial Park 3 (MIP 3) Bavla master CAD site plan for 39 plots and 38 sheds',
    title: 'MIP 3 Bavla — Master CAD Site Plan (77 Units)',
    description: 'Official 59,508 sq.yd layout featuring 18m/12m/9m wide RCC roads on Bavla–Rajoda Road.',
  },
  {
    src: '/images/metro-industrial-park-3-area-table-1.png',
    alt: 'Metro Industrial Park 3 (MIP 3) official area schedule Table 1 Units 1–39',
    title: 'MIP 3 — Units 1–39 Area Schedule',
    description: 'Official carpet and super-area schedule for Plots & Sheds #1–#39.',
  },
  {
    src: '/images/metro-industrial-park-3-area-table-2.png',
    alt: 'Metro Industrial Park 3 (MIP 3) official area schedule Table 2 Units 40–77',
    title: 'MIP 3 — Units 40–77 Area Schedule',
    description: 'Official carpet and super-area schedule for Plots & Sheds #40–#77.',
  },
];

const dedupeMediaBySrc = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    const key = item?.src || item?.url;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const getMediaBundleForRoute = (routePath = '') => {
  const p = routePath.toLowerCase();

  if (p.includes('investment')) {
    return {
      images: dedupeMediaBySrc([
        ...PARK1_GALLERY_SLIDES,
        ...INFRASTRUCTURE_EXTRA_SLIDES,
        ...PARK1_DRAWINGS,
        ...PARK3_GALLERY_SLIDES,
        ...PARK3_PLAN_SLIDES,
        ...PARK2_MEDIA_SLIDES,
        METRO_VALUES_GALLERY_SLIDES[2],
        METRO_VALUES_GALLERY_SLIDES[3],
        METRO_VALUES_GALLERY_SLIDES[4],
        METRO_VALUES_GALLERY_SLIDES[6],
      ]),
      videos: ALL_PROJECT_VIDEOS,
    };
  }

  if (p.includes('bavla') || p.includes('rajoda')) {
    return {
      images: dedupeMediaBySrc([
        ...PARK3_GALLERY_SLIDES,
        ...PARK3_PLAN_SLIDES,
      ]),
      videos: [],
    };
  }

  if ((p.includes('changodar') || p.includes('moraiya')) && p.includes('industrial-plots')) {
    return {
      images: dedupeMediaBySrc([...PARK2_MEDIA_SLIDES]),
      videos: [],
    };
  }

  if (p.includes('industrial-plots')) {
    return {
      images: dedupeMediaBySrc([
        ...PARK2_MEDIA_SLIDES,
        ...PARK3_GALLERY_SLIDES,
        ...PARK3_PLAN_SLIDES,
      ]),
      videos: [],
    };
  }

  // Shed, Warehouse, Factory, Godown, Industrial Park & Corridor routes
  const includeMip2ParkPreview =
    p.includes('industrial-park') && (p.includes('changodar') || p.includes('moraiya') || p.includes('ahmedabad') || p.includes('sanand'));

  return {
    images: dedupeMediaBySrc([
      ...PARK1_GALLERY_SLIDES,
      ...INFRASTRUCTURE_EXTRA_SLIDES,
      ...PARK1_DRAWINGS,
      ...(includeMip2ParkPreview ? [PARK2_GALLERY_SLIDES[0], PARK2_3D_SLIDES[0], PARK2_3D_SLIDES[3]] : []),
      ...(p.includes('ahmedabad') ? PARK3_GALLERY_SLIDES.slice(1, 7) : []),
    ]),
    videos: PARK1_VIDEOS,
  };
};
