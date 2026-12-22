// src/components/InteractiveSiteMap/Park3InteractiveMap.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { park3PlotCoordinates, getPark3PlotCenter } from '../../data/park3PlotCoordinates';
import { isPark3Shed } from '../../data/park3PlotsData';
import { getPark3PlotData } from '../../services/park3DataService';
import {
  normalizePark1Status,
  getPark1StatusColor,
  getPark1StatusLabel,
  getPark1StatItems,
  matchesPark1StatusFilter,
} from '../../utils/park1UnitData';
import {
  parseAreaStringToSqYd,
  sqYdToSqFt,
  sqYdToSqMt,
  sqMtToSqYd,
  sqMtToSqFt,
  sqYdToVigha,
  fmtNum,
  buildCalculatorPrefill,
} from '../../utils/areaConversions';
import SiteMap2DViewport from './SiteMap2DViewport';
import UnitDetailModal from './UnitDetailModal';
import { buildSiteMapShareUrl } from '../../utils/shareLink';
import {
  SITEMAP_COLORS,
  pickThemeColor,
  getSiteMapStatusTextColor,
  getSiteMapStatusAccentHex,
} from '../../utils/siteMapColors';

const ADMIN_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1om2y2hG15CsH39lIIPtdiLrsAncSOSe0tYx6H3ih-1A/edit';
const PARK3_PLOT_ENTRIES = Object.entries(park3PlotCoordinates);
const PARK3_PLOT_IDS = PARK3_PLOT_ENTRIES.map(([id]) => id);

const Park3PlotDot = React.memo(function Park3PlotDot({
  plotNumber,
  center,
  status,
  dimmed,
  isHov,
  isSel,
  isDark,
  onSelect,
  onHover,
  onLeave,
}) {
  const isShed = isPark3Shed(plotNumber);
  const statusColor = getPark1StatusColor(status, isDark);
  const radius = isSel ? 13 : isHov ? 12 : 10;
  const stroke = isSel || isHov
    ? SITEMAP_COLORS.dots2D.strokeActive
    : pickThemeColor(SITEMAP_COLORS.dots2D.park3Stroke, isDark);
  const strokeWidth = isSel ? 3 : isHov ? 2.5 : 1.5;

  return (
    <g style={{ opacity: dimmed ? 0.2 : 1, transition: 'opacity 150ms ease' }}>
      {(isHov || isSel) && (
        isShed ? (
          <rect
            x={center.x - (radius + 6)}
            y={center.y - (radius + 6)}
            width={(radius + 6) * 2}
            height={(radius + 6) * 2}
            rx={6}
            fill={statusColor}
            opacity="0.35"
            className="animate-pulse"
          />
        ) : (
          <circle cx={center.x} cy={center.y} r={radius + 6} fill={statusColor} opacity="0.35" className="animate-pulse" />
        )
      )}
      {isShed ? (
        <rect
          x={center.x - radius}
          y={center.y - radius}
          width={radius * 2}
          height={radius * 2}
          rx={4}
          fill={statusColor}
          stroke={stroke}
          strokeWidth={strokeWidth}
          style={{ pointerEvents: 'auto', cursor: 'pointer' }}
          onMouseEnter={() => onHover(plotNumber)}
          onMouseLeave={onLeave}
          onClick={() => onSelect(plotNumber)}
        />
      ) : (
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
      )}
      <text
        x={center.x}
        y={center.y + 3.5}
        textAnchor="middle"
        fill={SITEMAP_COLORS.dots2D.labelText}
        fontSize={plotNumber.length > 2 ? '8' : '9'}
        fontWeight="bold"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {plotNumber}
      </text>
    </g>
  );
});

export default function Park3InteractiveMap({ initialUnitId = null }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [plotData, setPlotData] = useState({});
  const [selectedPlot, setSelectedPlot] = useState(() =>
    initialUnitId && PARK3_PLOT_IDS.includes(String(initialUnitId)) ? String(initialUnitId) : null
  );
  const [hoveredPlot, setHoveredPlot] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'plot' | 'shed'
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await getPark3PlotData();
      if (!data || Object.keys(data).length === 0) {
        const init = {};
        PARK3_PLOT_ENTRIES.forEach(([id, p]) => {
          init[id] = { status: p.status || 'available', area: p.area || 'N/A' };
        });
        setPlotData(init);
      } else {
        setPlotData(data);
      }
    } catch (err) {
      console.error('Error loading Park 3 data:', err);
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    const id = setInterval(() => loadData(true), 30000);
    return () => clearInterval(id);
  }, [loadData]);

  const stats = useMemo(() => {
    const total = PARK3_PLOT_ENTRIES.length;
    let available = 0;
    let preLeased = 0;
    let forLease = 0;
    let rawSold = 0;

    let plotsTotal = 0;
    let plotsAvail = 0;
    let plotsSold = 0;

    let shedsTotal = 0;
    let shedsAvail = 0;
    let shedsPreLeased = 0;
    let shedsForLease = 0;
    let shedsRawSold = 0;

    for (let i = 0; i < total; i++) {
      const id = PARK3_PLOT_ENTRIES[i][0];
      const st = normalizePark1Status(plotData[id]?.status);
      if (st === 'available') available++;
      else if (st === 'pre-leased') preLeased++;
      else if (st === 'for-lease') forLease++;
      else if (st === 'sold') rawSold++;

      if (isPark3Shed(id)) {
        shedsTotal++;
        if (st === 'available') shedsAvail++;
        else if (st === 'pre-leased') shedsPreLeased++;
        else if (st === 'for-lease') shedsForLease++;
        else if (st === 'sold') shedsRawSold++;
      } else {
        plotsTotal++;
        if (st === 'sold' || st === 'for-lease') plotsSold++;
        else if (st !== 'pre-leased') plotsAvail++;
      }
    }
    // Same Shed availability rule as MIP 1: Sold includes For Lease units.
    return {
      total,
      available,
      preLeased,
      forLease,
      sold: rawSold + forLease,
      plots: { total: plotsTotal, available: plotsAvail, sold: plotsSold },
      sheds: {
        total: shedsTotal,
        available: shedsAvail,
        preLeased: shedsPreLeased,
        forLease: shedsForLease,
        sold: shedsRawSold + shedsForLease,
      },
    };
  }, [plotData]);

  const statItems = useMemo(() => getPark1StatItems(stats, isDark), [stats, isDark]);

  const toggleSplitFilter = useCallback((cat, st) => {
    setCategoryFilter((prevCat) => {
      if (prevCat === cat && statusFilter === st) {
        setStatusFilter('ALL');
        return 'all';
      }
      setStatusFilter(st);
      return cat;
    });
  }, [statusFilter]);

  const splitStatStrip = useMemo(() => {
    const border = isDark ? 'border-white/[0.12]' : 'border-slate-200';
    const divide = isDark ? 'divide-white/[0.12]' : 'divide-slate-200';
    const bgSub = isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]';
    const allPalette = SITEMAP_COLORS.status.all;
    const allNumColor = isDark ? allPalette.textDark : allPalette.textLight;
    const allLblColor = isDark ? allPalette.labelDark : allPalette.labelLight;
    const groupColors = SITEMAP_COLORS.status.park3Groups;

    const plotCells = [
      { key: 'ALL', label: 'Plots', val: stats.plots.total, numColor: allNumColor, lblColor: allLblColor, accent: getSiteMapStatusAccentHex('ALL') },
      { key: 'available', label: 'Avail', val: stats.plots.available, numColor: getSiteMapStatusTextColor('available', isDark), lblColor: getSiteMapStatusTextColor('available', isDark), accent: getSiteMapStatusAccentHex('available') },
      { key: 'sold', label: 'Sold', val: stats.plots.sold, numColor: getSiteMapStatusTextColor('sold', isDark), lblColor: getSiteMapStatusTextColor('sold', isDark), accent: getSiteMapStatusAccentHex('sold') },
    ];

    const shedCells = [
      { key: 'ALL', label: 'Sheds', val: stats.sheds.total, numColor: allNumColor, lblColor: allLblColor, accent: getSiteMapStatusAccentHex('ALL') },
      { key: 'available', label: 'Avail', val: stats.sheds.available, numColor: getSiteMapStatusTextColor('available', isDark), lblColor: getSiteMapStatusTextColor('available', isDark), accent: getSiteMapStatusAccentHex('available') },
      { key: 'pre-leased', label: 'Pre-Leased', val: stats.sheds.preLeased, numColor: getSiteMapStatusTextColor('pre-leased', isDark), lblColor: getSiteMapStatusTextColor('pre-leased', isDark), accent: getSiteMapStatusAccentHex('pre-leased') },
      { key: 'for-lease', label: 'For Lease', val: stats.sheds.forLease, numColor: getSiteMapStatusTextColor('for-lease', isDark), lblColor: getSiteMapStatusTextColor('for-lease', isDark), accent: getSiteMapStatusAccentHex('for-lease') },
      { key: 'sold', label: 'Sold', val: stats.sheds.sold, numColor: getSiteMapStatusTextColor('sold', isDark), lblColor: getSiteMapStatusTextColor('sold', isDark), accent: getSiteMapStatusAccentHex('sold') },
    ];

    const headingTextColor = isDark ? '#E5E7EB' : '#1F2937';

    const renderHalf = (cat, heading, cells) => (
      <div className="min-w-0 flex flex-col">
        <div className={`px-2 py-1 border-b ${border} flex items-center justify-between gap-1`}>
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.1em] whitespace-nowrap"
            style={{ color: headingTextColor }}
          >
            <span
              aria-hidden="true"
              className={`w-2.5 h-2.5 border-[1.5px] border-current shrink-0 ${
                cat === 'shed' ? 'rounded-[2px]' : 'rounded-full'
              }`}
            />
            <span>{heading}</span>
          </span>
          {categoryFilter !== 'all' && categoryFilter === cat && (
            <button
              type="button"
              onClick={() => { setCategoryFilter('all'); setStatusFilter('ALL'); }}
              className="font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-wider hover:underline"
              style={{ color: isDark ? groupColors.resetDark : groupColors.resetLight }}
            >
              Show All 77
            </button>
          )}
        </div>
        <div
          className={`grid divide-x ${divide}`}
          style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}
        >
          {cells.map((cell) => {
            const selected = categoryFilter === cat && statusFilter === cell.key;
            return (
              <button
                key={`${cat}-${cell.key}`}
                type="button"
                onClick={() => toggleSplitFilter(cat, cell.key)}
                className={`py-1.5 px-0.5 sm:px-1 text-center transition-colors flex flex-col items-center justify-start min-w-0 cursor-pointer ${
                  selected
                    ? isDark ? 'bg-white/[0.08]' : 'bg-white shadow-inner'
                    : isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-white/70'
                }`}
                style={selected ? { boxShadow: `inset 0 -2px 0 0 ${cell.accent}` } : undefined}
              >
                <span
                  className="text-[11px] sm:text-xs font-bold tabular-nums leading-none"
                  style={{ color: cell.numColor }}
                >
                  {cell.val}
                </span>
                <span
                  className="font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.02em] sm:tracking-wider leading-[1.15] mt-0.5 text-center whitespace-normal break-words max-w-full"
                  style={{ color: cell.lblColor }}
                >
                  {cell.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );

    return (
      <div className={`grid grid-cols-[2fr_3fr] border-b ${border} divide-x ${divide} ${bgSub}`}>
        {renderHalf('plot', `Plots (${stats.plots.total})`, plotCells)}
        {renderHalf('shed', `Sheds (${stats.sheds.total})`, shedCells)}
      </div>
    );
  }, [stats, isDark, categoryFilter, statusFilter, toggleSplitFilter]);

  const modalProps = useMemo(() => {
    if (!selectedPlot || !park3PlotCoordinates[selectedPlot]) return { isOpen: false };
    const info = park3PlotCoordinates[selectedPlot];
    const live = plotData[selectedPlot] || {};
    const status = normalizePark1Status(live.status || info.status);
    const statusColor = getPark1StatusColor(status, isDark);
    const isShed = isPark3Shed(selectedPlot);

    const totalMt = Number(info.totalSqmt ?? info.total_sqmt ?? 0) || null;
    const carpetMt = Number(info.carpetSqmt ?? info.carpet_sqmt ?? 0) || null;
    const plotMt = Number(info.plotAreaSqmt ?? info.plot_area_sqmt ?? 0) || null;
    const curveMt = Number(info.curveAreaSqmt ?? info.curve_area_sqmt ?? 0) || null;
    const cpMt = Number(info.cpAreaSqmt ?? info.cp_area_sqmt ?? 0) || null;
    const superMt = Number(info.superSqmt ?? info.super_sqmt ?? 0) || null;
    const superPct = info.superPct || info.super_pct || '22.55%';

    // Prefer official engineering schedule totals over potentially stale sheet area text
    const sqYd =
      Number(info.totalSqyd ?? info.total_sqyd ?? 0) ||
      parseAreaStringToSqYd(info.area || live.area) ||
      (totalMt ? sqMtToSqYd(totalMt) : null);
    const resolvedMt = totalMt || (sqYd ? sqYdToSqMt(sqYd) : null);
    const totalFt = sqYd ? sqYdToSqFt(sqYd) : null;
    const vigha = sqYd ? sqYdToVigha(sqYd) : null;

    const plotYd = plotMt ? sqMtToSqYd(plotMt) : null;
    const plotFt = plotMt ? sqMtToSqFt(plotMt) : null;
    const curveYd = curveMt ? sqMtToSqYd(curveMt) : null;
    const curveFt = curveMt ? sqMtToSqFt(curveMt) : null;
    const cpYd = cpMt ? sqMtToSqYd(cpMt) : null;
    const cpFt = cpMt ? sqMtToSqFt(cpMt) : null;

    const carpetYd = carpetMt ? sqMtToSqYd(carpetMt) : null;
    const carpetFt = carpetMt ? sqMtToSqFt(carpetMt) : null;

    const loadingMt = superMt || (carpetMt && resolvedMt ? resolvedMt - carpetMt : null);
    const loadingYd = loadingMt ? sqMtToSqYd(loadingMt) : (carpetYd && sqYd ? sqYd - carpetYd : null);
    const loadingFt = loadingMt ? sqMtToSqFt(loadingMt) : (loadingYd ? sqYdToSqFt(loadingYd) : null);

    const conversionRows = [
      ...(plotMt
        ? [{ label: 'Plot Area', sqYd: fmtNum(plotYd), sqMt: fmtNum(plotMt), sqFt: fmtNum(plotFt) }]
        : []),
      ...(curveMt > 0
        ? [{ label: 'Curve Area', sqYd: fmtNum(curveYd), sqMt: fmtNum(curveMt), sqFt: fmtNum(curveFt) }]
        : []),
      ...(cpMt > 0
        ? [{ label: 'C.P Area', sqYd: fmtNum(cpYd), sqMt: fmtNum(cpMt), sqFt: fmtNum(cpFt), accent: 'text-amber-500' }]
        : []),
      ...(carpetMt
        ? [{ label: 'Total Carpet', sqYd: fmtNum(carpetYd), sqMt: fmtNum(carpetMt), sqFt: fmtNum(carpetFt), accent: 'text-emerald-500' }]
        : []),
      ...(loadingMt
        ? [{ label: `Super (${superPct})`, sqYd: fmtNum(loadingYd), sqMt: fmtNum(loadingMt), sqFt: fmtNum(loadingFt) }]
        : []),
    ];

    const extraMetadata = [
      { label: 'Unit Category', value: isShed ? 'Industrial Shed' : 'Industrial Plot' },
      { label: 'Super Area', value: superPct },
      { label: 'Road Access', value: '18m, 12m & 9m RCC' },
      live.monthlyRent ? { label: 'Monthly Rent', value: live.monthlyRent, accent: 'text-emerald-500' } : null,
      live.lessee ? { label: 'Lessee', value: live.lessee } : null,
      live.owner ? { label: 'Owner', value: live.owner } : null,
    ].filter(Boolean);

    const calculatorPrefill = sqYd
      ? buildCalculatorPrefill({
          parkCode: 'MIP 03',
          parkName: 'Industrial Park 3',
          unitTitle: `${isShed ? 'Shed' : 'Plot'} #${selectedPlot}`,
          superSqYd: sqYd,
          carpetSqYd: carpetYd,
          monthlyRent: live.monthlyRent,
          loadingNote: `${superPct} super loading · Carpet ${fmtNum(carpetMt)} SQ.MT`,
        })
      : null;

    const whatsappMessage = encodeURIComponent(
      `Hello, I would like to inquire about Industrial ${isShed ? 'Shed' : 'Plot'} #${selectedPlot} (${fmtNum(sqYd)} SQ.YD / ${fmtNum(resolvedMt)} SQ.MT) in Industrial Park 3 on Bavla-Rajoda Road. Please share pricing and availability details.`
    );

    return {
      isOpen: true,
      unitNumber: selectedPlot,
      title: isShed ? `Industrial Shed #${selectedPlot}` : `Industrial Plot #${selectedPlot}`,
      locationText: isShed ? 'MIP 03 · Bavla – Rajoda Rd · Shed' : 'MIP 03 · Bavla – Rajoda Rd · Industrial Plot',
      statusLabel: getPark1StatusLabel(status),
      statusColor,
      badges: isShed
        ? [
            { text: 'Industrial Shed', cls: 'bg-brand-red/15 text-brand-red border border-brand-red/30' },
            { text: '100% NA Industrial', cls: 'bg-blue-500/20 text-blue-400 border border-blue-500/30' },
          ]
        : [{ text: '100% NA Industrial Plot', cls: 'bg-blue-500/20 text-blue-400 border border-blue-500/30' }],
      primaryTotal: {
        heading: isShed ? 'Total Shed Area & Conversions' : 'Total Plot Area & Conversions',
        sqYd: fmtNum(sqYd),
        sqMt: fmtNum(resolvedMt),
        sqFt: fmtNum(totalFt),
        vigha: vigha ? fmtNum(vigha) : null,
      },
      conversionRows,
      extraMetadata,
      calculatorPrefill,
      whatsappMessage,
      sharePayload: {
        title: isShed ? `Industrial Shed #${selectedPlot} — Metro Industrial Park 3` : `Industrial Plot #${selectedPlot} — Metro Industrial Park 3`,
        text: `${isShed ? 'Shed' : 'Plot'} #${selectedPlot} (${getPark1StatusLabel(status)}, ${fmtNum(sqYd)} SQ.YD) at Metro Industrial Park 3, Bavla.`,
        url: buildSiteMapShareUrl({ tab: 'park3', view: 'map', unit: selectedPlot }),
      },
    };
  }, [selectedPlot, plotData, isDark]);

  return (
    <>
      <SiteMap2DViewport
        isDark={isDark}
        imageSrc="/images/metro-industrial-park-3-site-plan.jpg"
        imageAlt="Industrial Park 3 Master Site Plan"
        nativeWidth={4000}
        nativeHeight={2830}
        svgViewBox={[0, 0, 1200, 849]}
        statItems={statItems}
        customStatStrip={splitStatStrip}
        activeStatusFilter={statusFilter}
        onStatusFilterChange={(st) => { setCategoryFilter('all'); setStatusFilter(st); }}
        adminSheetUrl={ADMIN_SHEET_URL}
        loading={loading}
        onSync={loadData}
        fullscreenTitle="MIP 03 · Industrial Park 3"
        getSharePayload={() => ({
          title: 'Metro Industrial Park 3 — Live 2D Plot & Shed Availability',
          text: 'Inspect live availability across 39 industrial plots & 38 sheds in Metro Industrial Park 3, Bavla.',
          url: buildSiteMapShareUrl({ tab: 'park3', view: 'map' }),
        })}
        hoveredPlot={hoveredPlot}
        plotIds={PARK3_PLOT_IDS}
        onSelectPlot={setSelectedPlot}
        getPlotCenter={getPark3PlotCenter}
        renderSvg={({ movedRef }) => (
          <svg viewBox="0 0 1200 849" className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
            {PARK3_PLOT_ENTRIES.map(([plotNumber, plot]) => {
              const center = plot.center || getPark3PlotCenter(plotNumber);
              const status = normalizePark1Status(plotData[plotNumber]?.status);
              const isShed = isPark3Shed(plotNumber);
              const catMatch = categoryFilter === 'all' || (categoryFilter === 'shed' ? isShed : !isShed);
              const dimmed = !catMatch || !matchesPark1StatusFilter(status, statusFilter);
              return (
                <Park3PlotDot
                  key={plotNumber}
                  plotNumber={plotNumber}
                  center={center}
                  status={status}
                  dimmed={dimmed}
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
          </svg>
        )}
        renderHoverTooltip={(plotId, posX, posY) => {
          const plotInfo = park3PlotCoordinates[plotId];
          const status = normalizePark1Status(plotData[plotId]?.status);
          const statusColor = getPark1StatusColor(status, isDark);
          const isShed = isPark3Shed(plotId);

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
                <span className="font-mono font-bold text-xs">
                  {isShed ? `Shed #${plotId}` : `Plot #${plotId}`}
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold text-white uppercase" style={{ background: statusColor }}>
                  {getPark1StatusLabel(status)}
                </span>
              </div>
              {plotInfo && (
                <p className="text-xs font-bold tabular-nums" style={{ color: SITEMAP_COLORS.status.brandAccent }}>
                  {typeof plotInfo.totalSqyd === 'number'
                    ? `${plotInfo.totalSqyd.toFixed(2)} SQ.YD`
                    : plotInfo.area}
                  {(plotInfo.totalSqmt || plotInfo.total_sqmt) && (
                    <span className={`text-[10px] font-normal ml-1 ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
                      ({typeof (plotInfo.totalSqmt || plotInfo.total_sqmt) === 'number'
                        ? (plotInfo.totalSqmt || plotInfo.total_sqmt).toFixed(2)
                        : (plotInfo.totalSqmt || plotInfo.total_sqmt)} m²)
                    </span>
                  )}
                </p>
              )}
              <p className={`font-mono text-[10px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
                {isShed ? 'Industrial Shed · Bavla–Rajoda Rd' : 'Industrial Plot · Bavla–Rajoda Rd'}
              </p>
            </div>
          );
        }}
      />

      <UnitDetailModal {...modalProps} isDark={isDark} onClose={() => setSelectedPlot(null)} />
    </>
  );
}
