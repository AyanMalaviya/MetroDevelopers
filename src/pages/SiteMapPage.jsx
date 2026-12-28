// src/pages/SiteMapPage.jsx
import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useNavbar } from '../context/useNavbar';
import {
  ArrowLeft, Map, Table, Maximize2, Box,
} from 'lucide-react';
import { useNavigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';

import InteractiveSiteMap from '../components/InteractiveSiteMap/InteractiveSiteMap';
const Park1Model3D = lazy(() => import('../components/InteractiveSiteMap/Park1Model3D'));
import MetroEstateInteractiveMap from '../components/InteractiveSiteMap/MetroEstateInteractiveMap';
import Park3InteractiveMap from '../components/InteractiveSiteMap/Park3InteractiveMap';
import ParkDirectionsDropdown from '../components/Layout/ParkDirectionsDropdown';
import { GalleryShareButton, ShareActionButton } from '../components/UI/GalleryShareButton';
import { buildDrawingShareUrl, buildSiteMapShareUrl } from '../utils/shareLink';
import { SITE_MAP_DRAWINGS } from '../data/projectGalleries';
import SEO from '../components/SEO/SEO';
import { estatePlotsSchedule, estateTotalStats } from '../data/estatePlotCoordinates';
import { park3Plots, isPark3Shed, PARK3_TOTAL_STATS } from '../data/park3PlotsData';
import { siteMapDatasetSchema, propertySchema, createBreadcrumbSchema } from '../utils/schemas';

const EASE = [0.16, 1, 0.3, 1];

const PARK1_IMAGES = {
  table1: { src: '/images/metro-industrial-park-area-details-table-1.jpg', title: 'Park 1 — Units 1–32' },
  table2: { src: '/images/metro-industrial-park-area-details-table-2.jpg', title: 'Park 1 — Units 33–63' },
};

const PARK2_IMAGES = {
  table: { src: '/images/metro-industrial-park-2-area-table.png', title: 'Park 2 — 23 Plots Drawing' },
};

const PARK3_IMAGES = {
  table1: { src: '/images/metro-industrial-park-3-area-table-1.png', title: 'Park 3 — Plots 1–39' },
  table2: { src: '/images/metro-industrial-park-3-area-table-2.png', title: 'Park 3 — Plots 40–77' },
};

const DRAWING_LIST = SITE_MAP_DRAWINGS;

const TABS = [
  { id: 'park',   code: 'MIP 01', short: 'Park 1', count: '63', loc: 'Moraiya', area: '54K SQ.YD'   },
  { id: 'estate', code: 'MIP 02', short: 'Park 2', count: '23', loc: 'Moraiya', area: '17.5K SQ.YD' },
  { id: 'park3',  code: 'MIP 03', short: 'Park 3', count: '77', loc: 'Bavla',   area: '59.5K SQ.YD' },
];

const TABLE_DATASET_SCHEMA = [
  propertySchema,
  siteMapDatasetSchema,
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Interactive Site Map', path: '/site-map' },
  ]),
];

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  bgSubtle:  isDark ? 'bg-[#18181C]' : 'bg-[#F1F3F5]',
  border:    isDark ? 'border-white/[0.14]' : 'border-gray-300',
  divide:    isDark ? 'divide-white/[0.14]' : 'divide-gray-200',
  textMain:  isDark ? 'text-white' : 'text-gray-950',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-800',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-600',
});

const DrawingCard = ({ src, alt, title, onOpen, isDark, sharePayload }) => {
  const t = getTokens(isDark);
  return (
    <div className={`border ${t.border} ${t.bgSurface}`}>
      <div className={`flex items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b ${t.border} font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em]`}>
        <span className={`truncate ${t.textMuted}`}>{title}</span>
        <div className="flex items-center gap-2.5 shrink-0">
          {sharePayload && (
            <ShareActionButton
              getSharePayload={() => sharePayload}
              label="Share"
              copiedLabel="Copied"
              compactOnMobile
              iconSize={11}
              ariaLabel={`Share ${title}`}
              className={`inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-950'}`}
            />
          )}
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1 text-brand-red font-bold hover:underline shrink-0"
          >
            <Maximize2 size={11} aria-hidden="true" />
            <span>Expand</span>
          </button>
        </div>
      </div>
      <div className={`p-2 sm:p-3 ${t.bgSubtle}`}>
        <img
          src={src}
          alt={alt}
          width={1600}
          height={1200}
          className={`w-full h-auto cursor-zoom-in border ${t.border}`}
          onClick={onOpen}
          loading="lazy"
        />
      </div>
    </div>
  );
};

const SiteMapPage = () => {
  const { theme } = useTheme();
  const { isNavbarVisible } = useNavbar();
  const navigate  = useNavigate();
  const location  = useLocation();
  const { drawingKey: routeDrawingKey } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const isDark    = theme === 'dark';
  const t         = getTokens(isDark);

  const tabParam = searchParams.get('tab');
  const viewParam = searchParams.get('view');
  const dimParam = searchParams.get('dim');
  const unitParam = searchParams.get('unit');
  const highlightParam = searchParams.get('highlight');
  const drawingParam = routeDrawingKey || searchParams.get('drawing');
  const isDrawingRoute = Boolean(routeDrawingKey);

  const urlDrawingMatch = drawingParam
    ? DRAWING_LIST.find((d) => d.key === drawingParam) ||
      DRAWING_LIST.find((d) => (!tabParam || d.tab === tabParam) && d.key.endsWith(`-${drawingParam}`))
    : null;

  const [activeTabState, setActiveTabState] = useState(
    () => (tabParam && TABS.some((tab) => tab.id === tabParam) ? tabParam : location.state?.activeTab || 'park')
  );
  const [viewModeState, setViewModeState] = useState(
    () => (viewParam === 'table' || viewParam === 'map' ? viewParam : location.state?.viewMode || 'map')
  );
  const [mapDimensionState, setMapDimensionState] = useState(
    () => (dimParam === '2d' || dimParam === '3d' ? dimParam : location.state?.mapDimension || '2d')
  );

  const activeTab = urlDrawingMatch?.tab || (tabParam && TABS.some((tab) => tab.id === tabParam) ? tabParam : activeTabState);
  const viewMode = urlDrawingMatch ? 'table' : (viewParam === 'table' || viewParam === 'map' ? viewParam : viewModeState);
  const mapDimension = dimParam === '2d' || dimParam === '3d' ? dimParam : mapDimensionState;
  const viewerOpen = Boolean(urlDrawingMatch);
  const viewerDrawing = urlDrawingMatch;
  const viewerSlides = urlDrawingMatch ? [{ src: urlDrawingMatch.src, title: urlDrawingMatch.title }] : [];

  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    window.scrollTo(0, 0);
  }, []);

  const clearHighlight = useCallback(() => {
    if (!searchParams.has('highlight')) return;
    const next = new URLSearchParams(searchParams);
    next.delete('highlight');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const setViewMode = useCallback((mode) => {
    setViewModeState(mode);
    if (searchParams.has('view') || searchParams.has('drawing') || searchParams.has('unit')) {
      const next = new URLSearchParams(searchParams);
      next.delete('drawing');
      next.delete('unit');
      next.set('view', mode);
      if (mode === 'table') next.delete('dim');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleDimensionChange = useCallback((dim) => {
    setViewModeState('map');
    setMapDimensionState(dim);
    if (searchParams.has('dim') || searchParams.has('view') || searchParams.has('tab') || searchParams.has('unit')) {
      const next = new URLSearchParams(searchParams);
      next.delete('drawing');
      next.delete('unit');
      next.set('view', 'map');
      next.set('dim', dim);
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleTabSwitch = (id) => {
    setActiveTabState(id);
    setDirectionsOpen(false);
    if (searchParams.has('tab') || searchParams.has('drawing') || searchParams.has('unit') || searchParams.has('dim') || searchParams.has('highlight')) {
      const next = new URLSearchParams(searchParams);
      next.delete('drawing');
      next.delete('unit');
      if (id !== 'park') {
        next.delete('dim');
        next.delete('highlight');
      }
      next.set('tab', id);
      setSearchParams(next, { replace: true });
    }
  };

  const openViewer = useCallback((src) => {
    const match = DRAWING_LIST.find((d) => d.src === src) || null;
    if (!match) return;
    navigate(`/site-map/drawing/${match.key}`, { replace: true });
  }, [navigate]);

  const closeViewer = useCallback(() => {
    if (isDrawingRoute) {
      navigate('/site-map', { replace: true, state: { activeTab, viewMode: 'table' } });
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete('drawing');
    setSearchParams(next, { replace: true });
  }, [activeTab, isDrawingRoute, navigate, searchParams, setSearchParams]);

  const activeTabMeta = TABS.find((tab) => tab.id === activeTab);

  const getCurrentSharePayload = useCallback(() => {
    const labelMap = {
      park: viewMode === 'table'
        ? 'Metro Industrial Park 1 — 63 Sheds Availability & Schedule'
        : `Metro Industrial Park 1 — Live ${mapDimension.toUpperCase()} Shed Availability`,
      estate: viewMode === 'table'
        ? 'Metro Industrial Park 2 — 23 Plots Availability & Schedule'
        : 'Metro Industrial Park 2 — Live 2D Plot Availability',
      park3: viewMode === 'table'
        ? 'Metro Industrial Park 3 — 39 Plots & 38 Sheds Schedule'
        : 'Metro Industrial Park 3 — Live 2D Plot & Shed Availability',
    };
    const title = labelMap[activeTab] || 'Interactive Site Map | Metro Developers';
    return {
      title,
      text: `${title} (${activeTabMeta?.loc || 'Ahmedabad'}).`,
      url: buildSiteMapShareUrl({
        tab: activeTab,
        view: viewMode,
        dim: activeTab === 'park' && viewMode === 'map' ? mapDimension : undefined,
      }),
    };
  }, [activeTab, activeTabMeta?.loc, mapDimension, viewMode]);

  const getDrawingSharePayload = useCallback((src, fallbackTitle) => {
    const match = DRAWING_LIST.find((d) => d.src === src);
    const title = match?.title || fallbackTitle || 'Metro Developers Engineering Drawing';
    return {
      title: `${title} | Metro Developers`,
      text: match?.alt || `Inspect ${title} from Metro Developers.`,
      url: buildDrawingShareUrl('/site-map', match?.key),
    };
  }, []);

  // Unified compact mode switcher: [2D | 3D | Table] on Park 1, [2D Map | Table] on Park 2 & 3
  const modePills = activeTab === 'park'
    ? [
        { id: '2d',    label: '2D',    icon: Map,   active: viewMode === 'map' && mapDimension === '2d', onClick: () => handleDimensionChange('2d') },
        { id: '3d',    label: '3D',    icon: Box,   active: viewMode === 'map' && mapDimension === '3d', onClick: () => handleDimensionChange('3d') },
        { id: 'table', label: 'Table', icon: Table, active: viewMode === 'table',                        onClick: () => setViewMode('table') },
      ]
    : [
        { id: 'map',   label: '2D Map', icon: Map,   active: viewMode === 'map',   onClick: () => setViewMode('map') },
        { id: 'table', label: 'Table',  icon: Table, active: viewMode === 'table', onClick: () => setViewMode('table') },
      ];

  return (
    <>
      <SEO
        title={viewerDrawing ? `${viewerDrawing.title} | Interactive Site Map` : 'Interactive Site Map | Metro Industrial Parks (MIP 1, 2 & 3)'}
        description={viewerDrawing?.alt || 'Live shed and plot availability across Metro Industrial Park 1 (63 sheds), Park 2 (23 plots), and Park 3 (39 plots & 38 sheds) with official SQ.YD and SQ.MT schedules.'}
        canonical="/site-map"
        ogUrl={isDrawingRoute ? location.pathname : '/site-map'}
        ogImage={viewerDrawing?.src || '/images/metro-industrial-park-site-plan-moraiya.jpg'}
        ogImageAlt={viewerDrawing?.alt || 'Industrial shed and plot availability map in Moraiya Changodar Bavla Ahmedabad'}
        structuredData={TABLE_DATASET_SCHEMA}
      />

      <h1 className="sr-only">
        Metro Developers — Industrial Park 1, 2 &amp; 3 Interactive Site Maps &amp; Area Schedules
      </h1>

      <div
        style={{ paddingTop: 'var(--navbar-height, 67px)' }}
        className={`min-h-screen pb-10 ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ COMPACT SINGLE-LINE WORKSPACE TAB & MODE BAR ════════ */}
        <div
          id="sitemap-workspace-tabs"
          style={{
            top: 'calc(var(--app-top-padding, 0px) + var(--navbar-height, 67px))',
            transform: isNavbarVisible
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, calc(var(--navbar-height, 67px) * -1), 0)',
          }}
          className={`sticky z-30 border-b ${t.border} ${
            isDark ? 'bg-[#121215]/95' : 'bg-white/95'
          } backdrop-blur-md transition-transform duration-300 ease-out will-change-transform`}
        >
          <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1.5 lg:gap-4">
            {/* Row 1 (Single Line): Back + Compact Single-Line Park Selector */}
            <div className="flex items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className={`h-8 w-8 sm:w-auto sm:px-2.5 border ${t.border} ${t.bgPage} ${t.textMuted} hover:text-brand-red inline-flex items-center justify-center gap-1 font-mono text-[10.5px] font-bold uppercase shrink-0 transition-colors`}
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span className="hidden sm:inline">Back</span>
              </button>

              <div
                role="tablist"
                aria-label="Industrial Parks"
                className={`flex-1 lg:flex-none grid grid-cols-3 border ${t.border} divide-x ${t.divide} ${t.bgPage}`}
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => handleTabSwitch(tab.id)}
                      className={`h-8 px-1.5 sm:px-3 inline-flex items-center justify-center gap-1 font-mono text-[11px] font-bold whitespace-nowrap transition-colors min-w-0 ${
                        isActive
                          ? 'bg-brand-red text-white'
                          : `${t.textMain} ${isDark ? 'hover:bg-white/[0.05]' : 'hover:bg-gray-100'}`
                      }`}
                    >
                      <span className="truncate">{tab.short}</span>
                      <span className={`text-[9.5px] tabular-nums ${isActive ? 'text-white/95' : t.textMuted}`}>
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2 on Mobile/Tablet / Right Side on Desktop (Single Line): Datum + Directions + Mode Segmented Pills */}
            <div className="flex items-center justify-between lg:justify-end gap-1.5 sm:gap-2 min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <div className="flex items-center gap-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider min-w-0">
                  <span className={`${isDark ? 'text-red-400' : 'text-red-700'} font-bold shrink-0`}>{activeTabMeta?.code}</span>
                  <span className={`hidden sm:inline ${t.textMuted} whitespace-nowrap`}>
                    · {activeTabMeta?.loc}
                    <span className="lg:hidden xl:inline"> · {activeTabMeta?.area}</span>
                  </span>
                </div>

                <ParkDirectionsDropdown
                  isDark={isDark}
                  compact
                  align="left-sm-right-md"
                  activeParkId={activeTab}
                  open={directionsOpen}
                  onOpenChange={setDirectionsOpen}
                />
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className={`inline-flex border ${t.border} divide-x ${t.divide} ${t.bgPage} shrink-0`}>
                  {modePills.map((pill) => {
                    const Icon = pill.icon;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={pill.onClick}
                        className={`h-7 sm:h-8 px-2.5 sm:px-3 inline-flex items-center justify-center gap-1 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                          pill.active
                            ? 'bg-brand-red text-white'
                            : `${t.textBody} hover:text-brand-red`
                        }`}
                      >
                        <Icon size={11} aria-hidden="true" />
                        <span>{pill.label}</span>
                      </button>
                    );
                  })}
                </div>

                <ShareActionButton
                  getSharePayload={getCurrentSharePayload}
                  label="Share"
                  copiedLabel="Copied"
                  compactOnMobile
                  iconSize={12}
                  ariaLabel={`Share ${activeTabMeta?.short || 'Park'} availability`}
                  className={`h-7 sm:h-8 px-2 sm:px-2.5 border ${t.border} ${t.bgPage} ${t.textBody} hover:text-brand-red hover:border-brand-red/60 inline-flex items-center justify-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ════════ PRIMARY DATA CONTENT (MAP OR SCHEDULE) ════════ */}
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 pt-3 sm:pt-5">
          {viewMode === 'map' ? (
            <div className={`relative border ${t.border} ${t.bgSurface} overflow-hidden`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${mapDimension}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="w-full"
                >
                  {activeTab === 'park' ? (
                    mapDimension === '3d' ? (
                      isClient ? (
                        <Suspense
                          fallback={
                            <div className="flex items-center justify-center h-[56svh] min-h-[380px] gap-2.5">
                              <div className="w-5 h-5 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
                              <span className={`font-mono text-[11px] uppercase tracking-wider ${t.textMuted}`}>
                                Loading 3D Model...
                              </span>
                            </div>
                          }
                        >
                          <Park1Model3D
                            initialUnitId={activeTab === 'park' ? unitParam : null}
                            highlightParam={activeTab === 'park' ? highlightParam : null}
                            onClearHighlight={clearHighlight}
                          />
                        </Suspense>
                      ) : (
                        <div className="flex items-center justify-center h-[56svh] min-h-[380px] gap-2.5">
                          <div className="w-5 h-5 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
                          <span className={`font-mono text-[11px] uppercase tracking-wider ${t.textMuted}`}>
                            Loading 3D Model...
                          </span>
                        </div>
                      )
                    ) : (
                      <InteractiveSiteMap
                        initialUnitId={activeTab === 'park' ? unitParam : null}
                        highlightParam={activeTab === 'park' ? highlightParam : null}
                        onClearHighlight={clearHighlight}
                      />
                    )
                  ) : activeTab === 'estate' ? (
                    <MetroEstateInteractiveMap initialUnitId={activeTab === 'estate' ? unitParam : null} />
                  ) : (
                    <Park3InteractiveMap initialUnitId={activeTab === 'park3' ? unitParam : null} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            /* ════════ IMAGE-ONLY AREA TABLE VIEW ════════ */
            <motion.div
              key={`table-${activeTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              {activeTab === 'park' && (
                <div className="grid md:grid-cols-2 gap-4">
                  <DrawingCard
                    src={PARK1_IMAGES.table1.src}
                    alt="Industrial Park 1 Area Table 1 — Units 1–32"
                    title="Table 1 · Units 1–32"
                    onOpen={() => openViewer(PARK1_IMAGES.table1.src)}
                    sharePayload={getDrawingSharePayload(PARK1_IMAGES.table1.src, PARK1_IMAGES.table1.title)}
                    isDark={isDark}
                  />
                  <DrawingCard
                    src={PARK1_IMAGES.table2.src}
                    alt="Industrial Park 1 Area Table 2 — Units 33–63"
                    title="Table 2 · Units 33–63"
                    onOpen={() => openViewer(PARK1_IMAGES.table2.src)}
                    sharePayload={getDrawingSharePayload(PARK1_IMAGES.table2.src, PARK1_IMAGES.table2.title)}
                    isDark={isDark}
                  />
                </div>
              )}

              {activeTab === 'estate' && (
                <DrawingCard
                  src={PARK2_IMAGES.table.src}
                  alt="Industrial Park 2 Official Area Table — 23 Plots"
                  title="MIP 2 Official Area Table"
                  onOpen={() => openViewer(PARK2_IMAGES.table.src)}
                  sharePayload={getDrawingSharePayload(PARK2_IMAGES.table.src, PARK2_IMAGES.table.title)}
                  isDark={isDark}
                />
              )}

              {activeTab === 'park3' && (
                <div className="grid md:grid-cols-2 gap-4">
                  <DrawingCard
                    src={PARK3_IMAGES.table1.src}
                    alt="Industrial Park 3 Area Table 1 — Plots 1–39"
                    title="Table 1 · Plots 1–39"
                    onOpen={() => openViewer(PARK3_IMAGES.table1.src)}
                    sharePayload={getDrawingSharePayload(PARK3_IMAGES.table1.src, PARK3_IMAGES.table1.title)}
                    isDark={isDark}
                  />
                  <DrawingCard
                    src={PARK3_IMAGES.table2.src}
                    alt="Industrial Park 3 Area Table 2 — Plots 40–77"
                    title="Table 2 · Plots 40–77"
                    onOpen={() => openViewer(PARK3_IMAGES.table2.src)}
                    sharePayload={getDrawingSharePayload(PARK3_IMAGES.table2.src, PARK3_IMAGES.table2.title)}
                    isDark={isDark}
                  />
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* ════════ SEO / LLM STRUCTURED PLOT SCHEDULES (VISUALLY HIDDEN) ════════ */}
        <section className="sr-only" aria-label="Official Plot Schedules for Search and Accessibility">
          <h2>Metro Industrial Park 1 (MIP 01) — 63 Sheds Summary</h2>
          <p>
            Campus Area: 54,000 SQ.YD (Moraiya). Inventory: 63 Sheds (Ready Possession). Unit Sizing: 4K–50K SQ.FT (Modular PEB/RCC). Road Width: 60 FT RCC (Multi-Axle).
          </p>
          <ul>
            <li>Phase A (Sheds #19–#33): Sold Out &amp; Leased</li>
            <li>Phase B (Sheds #1–#11): Sold Out · Possession in 1 Month (Available for lease/rent)</li>
            <li>Phase C (Sheds #15–#18, #34–#37): PEB Ongoing</li>
            <li>Phase D (Sheds #45–#58): Ground Leveling Done · Compound Walls Ongoing</li>
          </ul>

          <h2>Metro Industrial Park 2 (MIP 02) — 23 Plots Area Schedule</h2>
          <p>
            Campus Area: 17,545.33 SQ.YD (14,670.01 SQ.MT). Net Plotted: 13,319.64 SQ.YD (11,136.82 SQ.MT). Ground Work: Leveling / Puran Completed. Extra Land CP: 1,281.32 SQ.MT (Plots 1, 2, 9, 10).
          </p>
          <table aria-label="Official Industrial Park 2 (MIP 2) Plot Area Schedule">
            <caption>
              Official engineering plot schedule for Metro Industrial Park 2 (23 plots in Square Meters and Square Yards).
            </caption>
            <thead>
              <tr>
                <th scope="col">Plot</th>
                <th scope="col">Block</th>
                <th scope="col">Sub (MT)</th>
                <th scope="col">CP (MT)</th>
                <th scope="col">Net (MT)</th>
                <th scope="col">Road (MT)</th>
                <th scope="col">Total (MT)</th>
                <th scope="col">Sub (YD)</th>
                <th scope="col">Net (YD)</th>
                <th scope="col">Total (YD)</th>
              </tr>
            </thead>
            <tbody>
              {estatePlotsSchedule.map((plot) => (
                <tr key={plot.plotNo}>
                  <td>#{plot.plotNo}</td>
                  <td>{plot.section}</td>
                  <td>{plot.subPlotAreaSqMt.toFixed(2)}</td>
                  <td>{plot.extraLandCpSqMt ? plot.extraLandCpSqMt.toFixed(2) : '—'}</td>
                  <td>{plot.netPlotAreaSqMt.toFixed(2)}</td>
                  <td>{plot.roadAreaSqMt.toFixed(2)}</td>
                  <td>{plot.totalPlotAreaSqMt.toFixed(2)}</td>
                  <td>{plot.subPlotAreaSqYd.toFixed(2)}</td>
                  <td>{plot.netPlotAreaSqYd.toFixed(2)}</td>
                  <td>{plot.totalPlotAreaSqYd.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>TOTAL (23)</td>
                <td>{estateTotalStats.subPlotAreaSqMt.toFixed(2)}</td>
                <td>{estateTotalStats.extraLandCpSqMt.toFixed(2)}</td>
                <td>{estateTotalStats.netPlotAreaSqMt.toFixed(2)}</td>
                <td>{estateTotalStats.roadAreaSqMt.toFixed(2)}</td>
                <td>{estateTotalStats.totalPlotAreaSqMt.toFixed(2)}</td>
                <td>{estateTotalStats.subPlotAreaSqYd.toFixed(2)}</td>
                <td>{estateTotalStats.netPlotAreaSqYd.toFixed(2)}</td>
                <td>{estateTotalStats.totalPlotAreaSqYd.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <h2>Metro Industrial Park 3 (MIP 03) — 39 Plots &amp; 38 Sheds Area Schedule</h2>
          <p>
            Campus Area: 59,508.21 SQ.YD (49,756.03 SQ.MT, ~12.3 Acres). Unit Mix: 39 Industrial Plots and 38 Industrial Sheds (297–2,844 SQ.YD). Common Plot: 541.17 SQ.MT (CP -4, 647 SQ.YD). Road Network: 18m, 12m &amp; 9m RCC.
          </p>
          <table aria-label="Official Industrial Park 3 (MIP 3) Plot Area Schedule">
            <caption>
              Official engineering plot schedule for Metro Industrial Park 3 (77 units with Plot Area, Curve Area, CP Allocation, Carpet Area, Super Loading 22.55%, and Total Area).
            </caption>
            <thead>
              <tr>
                <th scope="col">Unit</th>
                <th scope="col">Type</th>
                <th scope="col">Plot (MT)</th>
                <th scope="col">Curve (MT)</th>
                <th scope="col">CP (MT)</th>
                <th scope="col">Carpet (MT)</th>
                <th scope="col">Super %</th>
                <th scope="col">Super (MT)</th>
                <th scope="col">Total (MT)</th>
                <th scope="col">Total (YD)</th>
              </tr>
            </thead>
            <tbody>
              {park3Plots.map((plot) => (
                <tr key={plot.id}>
                  <td>#{plot.id}</td>
                  <td>{isPark3Shed(plot.id) ? 'Shed' : 'Plot'}</td>
                  <td>{plot.plotAreaSqmt?.toFixed(2)}</td>
                  <td>{plot.curveAreaSqmt?.toFixed(2)}</td>
                  <td>{plot.cpAreaSqmt?.toFixed(2)}</td>
                  <td>{plot.carpetSqmt?.toFixed(2)}</td>
                  <td>{plot.superPct || '22.55%'}</td>
                  <td>{plot.superSqmt?.toFixed(2)}</td>
                  <td>{plot.totalSqmt?.toFixed(2)}</td>
                  <td>{typeof plot.totalSqyd === 'number' ? plot.totalSqyd.toFixed(2) : plot.area}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>TOTAL (77)</td>
                <td>{PARK3_TOTAL_STATS.plotAreaSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.curveAreaSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.cpAreaSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.carpetSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.superPct}</td>
                <td>{PARK3_TOTAL_STATS.superSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.totalSqmt.toFixed(2)}</td>
                <td>{PARK3_TOTAL_STATS.totalSqyd.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </section>

        <Lightbox
          open={viewerOpen}
          close={closeViewer}
          slides={viewerSlides}
          toolbar={{
            buttons: [
              <GalleryShareButton
                key="share-sitemap-drawing"
                getSharePayload={() => ({
                  title: `${viewerDrawing?.title || viewerSlides[0]?.title || 'Area Schedule Drawing'} — Metro Developers`,
                  text: 'Inspect official park schedule & plot area drawing directly.',
                  url: buildDrawingShareUrl('/site-map', viewerDrawing?.key),
                })}
              />,
              'close',
            ],
          }}
          plugins={[Zoom]}
          zoom={{ maxZoomPixelRatio: 5, scrollToZoom: true }}
        />
      </div>
    </>
  );
};

export default SiteMapPage;
