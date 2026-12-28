// src/components/InteractiveSiteMap/InteractiveSiteMap.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { getPlotCenter } from '../../data/plotcoordinates';
import { phaseCoordinates } from '../../data/phaseCoordinates';
import { getPlotData } from '../../services/dataService';
import {
  PARK1_ADMIN_SHEET_URL,
  PARK1_PLOT_ENTRIES,
  PARK1_PLOT_IDS,
  normalizePark1Status,
  getPark1StatusColor,
  computePark1Stats,
  getPark1StatItems,
  getPark1HoverSummary,
  buildPark1ModalProps,
  matchesPark1StatusFilter,
} from '../../utils/park1UnitData';
import SiteMap2DViewport from './SiteMap2DViewport';
import UnitDetailModal from './UnitDetailModal';
import HighlightBanner from './HighlightBanner';
import { buildSiteMapShareUrl } from '../../utils/shareLink';
import { SITEMAP_COLORS, pickThemeColor } from '../../utils/siteMapColors';
import { MIP1_LEASE_PROMO, parseHighlightParam } from '../../data/leasePromo';

const PLOT_ENTRIES = PARK1_PLOT_ENTRIES;
const PLOT_IDS = PARK1_PLOT_IDS;

const LeaseHighlightOverlay = React.memo(function LeaseHighlightOverlay({
  highlightedIds,
  isBlinkPaused,
}) {
  if (!highlightedIds || highlightedIds.size === 0) return null;

  const isLeasePromoGroup = MIP1_LEASE_PROMO.shedIds.every((id) => highlightedIds.has(id));
  if (!isLeasePromoGroup) return null;

  const phaseB = phaseCoordinates.B;
  const pts = phaseB?.points || phaseB?.polygonCoordinates || phaseB?.rectCoordinates;
  if (!pts) return null;
  const pointsStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const pausedCls = isBlinkPaused ? 'is-paused' : '';

  return (
    <g className="lease-highlight-overlay" pointerEvents="none">
      {/* Blinking outline halo framing Sheds 1–11 (Phase B) */}
      <polygon
        points={pointsStr}
        fill="rgba(245, 158, 11, 0.14)"
        stroke="#DC2626"
        strokeWidth="4"
        strokeLinejoin="round"
        className={`metro-blink-border ${pausedCls}`}
      />
      <polygon
        points={pointsStr}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeDasharray="8 5"
        strokeLinejoin="round"
      />

      {/* Leader line + blinking "Possession in 1 Month" callout in empty east margin */}
      <line
        x1="742"
        y1="645"
        x2="754"
        y2="645"
        stroke="#DC2626"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className={`metro-blink-border ${pausedCls}`}>
        <rect
          x="754"
          y="609"
          width="118"
          height="72"
          rx="8"
          fill="#DC2626"
          stroke="#FBBF24"
          strokeWidth="2.5"
        />
        <text
          x="813"
          y="628"
          textAnchor="middle"
          style={{
            fontSize: '10.5px',
            fontWeight: '800',
            fill: '#FEF08A',
            fontFamily: 'IBM Plex Mono, monospace',
            letterSpacing: '0.06em',
          }}
        >
          SHEDS 1–11
        </text>
        <text
          x="813"
          y="646"
          textAnchor="middle"
          style={{
            fontSize: '12px',
            fontWeight: '800',
            fill: '#FFFFFF',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          POSSESSION
        </text>
        <text
          x="813"
          y="663"
          textAnchor="middle"
          style={{
            fontSize: '12px',
            fontWeight: '800',
            fill: '#FFFFFF',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          IN 1 MONTH
        </text>
      </g>
    </g>
  );
});

const PhaseOverlays = React.memo(function PhaseOverlays({ showPhases, isDark }) {
  if (!showPhases) return null;
  return (
    <g className="phase-overlays" pointerEvents="none">
      {Object.values(phaseCoordinates).map((phase) => {
        const pts = phase.points || phase.polygonCoordinates || phase.rectCoordinates;
        const pointsStr = pts.map((p) => `${p.x},${p.y}`).join(' ');
        const { labelCenter, label, id, theme } = phase;
        return (
          <g key={id}>
            <polygon
              points={pointsStr}
              fill={isDark ? (theme?.fill || 'rgba(100, 116, 139, 0.28)') : (theme?.lightFill || theme?.fill || 'rgba(51, 65, 85, 0.22)')}
              stroke={isDark ? (theme?.stroke || 'rgba(71, 85, 105, 0.75)') : (theme?.lightStroke || theme?.stroke || 'rgba(15, 23, 42, 0.85)')}
              strokeWidth={isDark ? '1.5' : '2'}
              strokeLinejoin="round"
              strokeDasharray="5 3"
            />
            <text
              x={labelCenter.x}
              y={labelCenter.y}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                fontSize: '56px',
                fontWeight: '900',
                fill: isDark ? (theme?.watermarkColor || '#94A3B8') : (theme?.lightWatermarkColor || '#1E293B'),
                opacity: isDark ? 0.38 : 0.58,
                paintOrder: 'stroke',
                stroke: pickThemeColor(SITEMAP_COLORS.phases.watermarkStroke, isDark),
                strokeWidth: isDark ? '3px' : '4px',
                strokeLinejoin: 'round',
                fontFamily: 'system-ui, sans-serif',
                letterSpacing: '-2px',
                userSelect: 'none',
              }}
            >
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
});

const PlotDot = React.memo(function PlotDot({
  plotNumber,
  center,
  status,
  dimmed,
  isHighlighted,
  isBlinkPaused,
  isHov,
  isSel,
  isDark,
  onSelect,
  onHover,
  onLeave,
}) {
  if (!center) return null;
  const statusColor = getPark1StatusColor(status, isDark);
  const radius = isSel ? 14 : isHov || isHighlighted ? 12 : 10;
  const stroke = isSel || isHov
    ? SITEMAP_COLORS.dots2D.strokeActive
    : isHighlighted
      ? '#FBBF24'
      : pickThemeColor(SITEMAP_COLORS.dots2D.park1Stroke, isDark);
  const strokeWidth = isSel ? 3 : isHov || isHighlighted ? 2.75 : 2;
  const pausedCls = isBlinkPaused ? 'is-paused' : '';

  return (
    <g style={{ opacity: dimmed ? 0.2 : 1, transition: 'opacity 150ms ease' }}>
      {isHighlighted && (
        <>
          <circle
            cx={center.x}
            cy={center.y}
            r={radius + 4}
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.5"
            className={`metro-svg-pulse-ring ${pausedCls}`}
          />
          <circle
            cx={center.x}
            cy={center.y}
            r={radius + 4.5}
            fill="rgba(251, 191, 36, 0.24)"
            stroke="#F59E0B"
            strokeWidth="1.5"
            className={`metro-blink-border ${pausedCls}`}
          />
        </>
      )}
      {(isHov || isSel) && (
        <circle cx={center.x} cy={center.y} r={radius + 6} fill={statusColor} opacity="0.35" className="animate-pulse" />
      )}
      <circle
        cx={center.x}
        cy={center.y}
        r={radius}
        fill={statusColor}
        stroke={stroke}
        strokeWidth={strokeWidth}
        style={{ pointerEvents: 'auto', cursor: 'pointer' }}
        onMouseEnter={() => onHover(plotNumber)}
        onMouseLeave={onLeave}
        onClick={() => onSelect(plotNumber)}
      />
      <text
        x={center.x}
        y={center.y}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          fontSize: isSel ? '11px' : isHov || isHighlighted ? '10px' : '9px',
          fill: SITEMAP_COLORS.dots2D.labelText,
          fontWeight: 'bold',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {plotNumber}
      </text>
    </g>
  );
});

export default function InteractiveSiteMap({
  initialUnitId = null,
  highlightParam = null,
  onClearHighlight,
}) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [plotData, setPlotData] = useState({});
  const [selectedPlot, setSelectedPlot] = useState(() =>
    initialUnitId && PLOT_IDS.includes(String(initialUnitId)) ? String(initialUnitId) : null
  );
  const [hoveredPlot, setHoveredPlot] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [showPhases, setShowPhases] = useState(true);
  const [isBlinkPaused, setIsBlinkPaused] = useState(false);

  const highlightedIds = useMemo(
    () => parseHighlightParam(highlightParam, PLOT_IDS),
    [highlightParam]
  );
  const hasHighlight = highlightedIds.size > 0;

  const loadData = useCallback(async (silent = false, forceRefresh = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await getPlotData(forceRefresh);
      if (!data || Object.keys(data).length === 0) {
        const init = {};
        PLOT_ENTRIES.forEach(([id, p]) => {
          init[id] = { status: 'available', area: p.area || 'N/A' };
        });
        setPlotData(init);
      } else {
        setPlotData(data);
      }
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(false, false);
    const id = setInterval(() => loadData(true, true), 30000);
    return () => clearInterval(id);
  }, [loadData]);

  const stats = useMemo(() => computePark1Stats(plotData), [plotData]);

  const statItems = useMemo(() => getPark1StatItems(stats, isDark), [stats, isDark]);

  // Build canonical modal view data with full unit conversions
  const modalProps = useMemo(
    () => buildPark1ModalProps({ shedId: selectedPlot, plotData, isDark }),
    [selectedPlot, plotData, isDark]
  );

  const highlightBanner = hasHighlight ? (
    <HighlightBanner
      highlightedIds={highlightedIds}
      isDark={isDark}
      isBlinkPaused={isBlinkPaused}
      onTogglePause={() => setIsBlinkPaused((v) => !v)}
      onClear={onClearHighlight}
    />
  ) : null;

  return (
    <>
      <SiteMap2DViewport
        isDark={isDark}
        imageSrc="/images/metro-industrial-park-site-plan-moraiya.jpg"
        imageAlt="Industrial Park 1 Master Site Plan"
        nativeWidth={2020}
        nativeHeight={2200}
        svgViewBox={[20, 150, 860, 930]}
        statItems={statItems}
        highlightBanner={highlightBanner}
        activeStatusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        showPhases={showPhases}
        onTogglePhases={() => setShowPhases((v) => !v)}
        adminSheetUrl={PARK1_ADMIN_SHEET_URL}
        loading={loading}
        onSync={() => loadData(false, true)}
        fullscreenTitle="MIP 01 · Industrial Park 1"
        getSharePayload={() => ({
          title: 'Metro Industrial Park 1 — Live 2D Site Map Availability',
          text: hasHighlight
            ? 'Sheds #1–#11 available for lease with possession in 1 month at Metro Industrial Park 1, Moraiya.'
            : 'Inspect live shed availability across all 63 sheds in Metro Industrial Park 1, Moraiya.',
          url: buildSiteMapShareUrl({ tab: 'park', view: 'map', dim: '2d' }) + (highlightParam ? `&highlight=${encodeURIComponent(highlightParam)}` : ''),
        })}
        hoveredPlot={hoveredPlot}
        plotIds={PLOT_IDS}
        onSelectPlot={setSelectedPlot}
        getPlotCenter={getPlotCenter}
        renderSvg={({ movedRef }) => (
          <svg viewBox="20 150 860 930" className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
            <PhaseOverlays showPhases={showPhases} isDark={isDark} />
            <LeaseHighlightOverlay highlightedIds={highlightedIds} isBlinkPaused={isBlinkPaused} />
            <g className="plots-layer">
              {PLOT_ENTRIES.map(([plotNumber, plot]) => {
                const center = plot.center || getPlotCenter(plotNumber);
                const status = normalizePark1Status(plotData[plotNumber]?.status);
                const isHighlighted = highlightedIds.has(plotNumber);
                const matchesFilter = matchesPark1StatusFilter(status, statusFilter);
                const dimmed = statusFilter !== 'ALL' ? !matchesFilter : (hasHighlight && !isHighlighted);
                return (
                  <PlotDot
                    key={plotNumber}
                    plotNumber={plotNumber}
                    center={center}
                    status={status}
                    dimmed={dimmed}
                    isHighlighted={isHighlighted}
                    isBlinkPaused={isBlinkPaused}
                    isHov={hoveredPlot === plotNumber}
                    isSel={selectedPlot === plotNumber}
                    isDark={isDark}
                    onSelect={(id) => {
                      if (!movedRef?.current) setSelectedPlot(id);
                    }}
                    onHover={setHoveredPlot}
                    onLeave={() => setHoveredPlot(null)}
                  />
                );
              })}
            </g>
          </svg>
        )}
        renderHoverTooltip={(plotId, posX, posY) => {
          const hover = getPark1HoverSummary({ shedId: plotId, plotData, isDark });

          return (
            <div
              className={`absolute pointer-events-none p-2.5 border shadow-xl z-30 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
              style={{
                top: Math.max(8, posY - 70),
                left: posX + 14,
                minWidth: '154px',
                backdropFilter: 'blur(8px)',
                backgroundColor: pickThemeColor(SITEMAP_COLORS.dots2D.tooltipBg, isDark),
                borderColor: pickThemeColor(SITEMAP_COLORS.dots2D.tooltipBorder, isDark),
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono font-bold text-xs">{hover.title}</span>
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold text-white uppercase" style={{ background: hover.statusColor }}>
                  {hover.statusLabel}
                </span>
              </div>
              {hover.sqYdText ? (
                <p className="text-xs font-bold tabular-nums" style={{ color: SITEMAP_COLORS.status.brandAccent }}>
                  {hover.sqYdText} SQ.YD
                  <span className="font-normal text-slate-500 ml-1 text-[10px]">({hover.sqFtText} ft²)</span>
                </p>
              ) : (
                <p className="text-xs font-bold" style={{ color: SITEMAP_COLORS.status.brandAccent }}>{hover.rawArea}</p>
              )}
              {hover.dimsFt && (
                <p className={`font-mono text-[10px] mt-0.5 tabular-nums ${isDark ? 'text-neutral-300' : 'text-slate-600'}`}>
                  {hover.dimsFt} · {hover.dimsMt}
                </p>
              )}
              {hover.phaseLabel && (
                <p className={`font-mono text-[10px] font-semibold mt-0.5 ${isDark ? 'text-neutral-200' : 'text-slate-800'}`}>
                  {hover.phaseLabel}
                </p>
              )}
            </div>
          );
        }}
      />

      <UnitDetailModal {...modalProps} isDark={isDark} onClose={() => setSelectedPlot(null)} />
    </>
  );
}
