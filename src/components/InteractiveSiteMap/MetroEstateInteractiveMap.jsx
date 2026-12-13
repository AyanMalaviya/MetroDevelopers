// src/components/InteractiveSiteMap/MetroEstateInteractiveMap.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { estatePlotCoordinates, getEstatePlotCenter } from '../../data/estatePlotCoordinates';
import { getEstatePlotData } from '../../services/estateDataService';
import {
  sqYdToSqFt,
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
  getSiteMapStatusColor,
  getSiteMapStatusTextColor,
  getSiteMapStatusAccentHex,
} from '../../utils/siteMapColors';

const ADMIN_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1Xu3J7wNp5Q7BanTlbLNeOrpRNpSP1UQGYFWbfQ1Hs9c/edit';
const ESTATE_PLOT_ENTRIES = Object.entries(estatePlotCoordinates);
const ESTATE_PLOT_IDS = ESTATE_PLOT_ENTRIES.map(([id]) => id);

const getStatusColor = (status, isDark) => getSiteMapStatusColor(status === 'sold' ? 'sold' : 'available', isDark);
const getStatusLabel = (status) => (status === 'sold' ? 'Sold' : 'Available');

const EstatePlotDot = React.memo(function EstatePlotDot({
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
  const statusColor = getStatusColor(status, isDark);
  const radius = isSel ? 12.5 : isHov ? 11.5 : 10.5;
  const stroke = isSel || isHov
    ? SITEMAP_COLORS.dots2D.strokeActive
    : pickThemeColor(SITEMAP_COLORS.dots2D.park2Stroke, isDark);
  const strokeWidth = isSel ? 3 : isHov ? 2.5 : 2;

  return (
    <g style={{ opacity: dimmed ? 0.2 : 1, transition: 'opacity 150ms ease' }}>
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
          fontSize: isSel ? '10px' : isHov ? '9.5px' : '8.5px',
          fill: SITEMAP_COLORS.dots2D.labelText,
          fontWeight: '900',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {plotNumber}
      </text>
    </g>
  );
});

export default function MetroEstateInteractiveMap({ initialUnitId = null }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [plotData, setPlotData] = useState({});
  const [selectedPlot, setSelectedPlot] = useState(() =>
    initialUnitId && ESTATE_PLOT_IDS.includes(String(initialUnitId)) ? String(initialUnitId) : null
  );
  const [hoveredPlot, setHoveredPlot] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await getEstatePlotData();
      if (!data || Object.keys(data).length === 0) {
        const init = {};
        ESTATE_PLOT_ENTRIES.forEach(([id, p]) => {
          init[id] = { status: 'available', area: p.area || 'N/A' };
        });
        setPlotData(init);
      } else {
        setPlotData(data);
      }
    } catch (err) {
      console.error('Error loading Estate data:', err);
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
    const total = ESTATE_PLOT_ENTRIES.length;
    let available = 0;
    let sold = 0;
    for (let i = 0; i < total; i++) {
      const id = ESTATE_PLOT_ENTRIES[i][0];
      const st = plotData[id]?.status || 'available';
      if (st === 'sold') sold++;
      else available++;
    }
    return { total, available, sold };
  }, [plotData]);

  const statItems = useMemo(() => {
    const allPalette = SITEMAP_COLORS.status.all;
    const clearTitle = SITEMAP_COLORS.status.clearTitle;
    return [
      {
        key: 'ALL',
        filterKey: 'ALL',
        value: stats.total,
        label: 'Total Plots',
        numColor: isDark ? allPalette.textDark : allPalette.textLight,
        lblColor: isDark ? allPalette.labelDark : allPalette.labelLight,
        accentHex: getSiteMapStatusAccentHex('ALL'),
      },
      {
        key: 'available',
        filterKey: 'available',
        value: stats.available,
        label: 'Available',
        numColor: getSiteMapStatusTextColor('available', isDark),
        lblColor: getSiteMapStatusTextColor('available', isDark),
        accentHex: getSiteMapStatusAccentHex('available'),
      },
      {
        key: 'sold',
        filterKey: 'sold',
        value: stats.sold,
        label: 'Sold',
        numColor: getSiteMapStatusTextColor('sold', isDark),
        lblColor: getSiteMapStatusTextColor('sold', isDark),
        accentHex: getSiteMapStatusAccentHex('sold'),
      },
      {
        key: 'title',
        filterKey: null,
        value: '100% NA',
        label: 'Clear Title',
        numColor: isDark ? clearTitle.textDark : clearTitle.textLight,
        lblColor: isDark ? clearTitle.textDark : clearTitle.textLight,
      },
    ];
  }, [stats, isDark]);

  const modalProps = useMemo(() => {
    if (!selectedPlot || !estatePlotCoordinates[selectedPlot]) return { isOpen: false };
    const coord = estatePlotCoordinates[selectedPlot];
    const live = plotData[selectedPlot] || {};
    const status = live.status || 'available';
    const statusColor = getStatusColor(status, isDark);

    const totalYd = coord.totalPlotAreaSqYd;
    const totalMt = coord.totalPlotAreaSqMt;
    const totalFt = sqYdToSqFt(totalYd);
    const vigha = sqYdToVigha(totalYd);

    const netYd = coord.netPlotAreaSqYd;
    const netMt = coord.netPlotAreaSqMt;
    const netFt = sqYdToSqFt(netYd);

    const subYd = coord.subPlotAreaSqYd;
    const subMt = coord.subPlotAreaSqMt;
    const subFt = sqYdToSqFt(subYd);

    const roadMt = coord.roadAreaSqMt;
    const roadYd = sqMtToSqYd(roadMt);
    const roadFt = sqMtToSqFt(roadMt);

    const cpMt = coord.extraLandCpSqMt || 0;
    const cpYd = cpMt > 0 ? sqMtToSqYd(cpMt) : 0;
    const cpFt = cpMt > 0 ? sqMtToSqFt(cpMt) : 0;

    const loadingPct = totalMt > 0 ? (((totalMt - netMt) / totalMt) * 100).toFixed(2) : null;

    const conversionRows = [
      { label: 'Net Plotted', sqYd: fmtNum(netYd), sqMt: fmtNum(netMt), sqFt: fmtNum(netFt), accent: 'text-emerald-500' },
      { label: 'Sub Plot', sqYd: fmtNum(subYd), sqMt: fmtNum(subMt), sqFt: fmtNum(subFt) },
      { label: 'Road Share', sqYd: fmtNum(roadYd), sqMt: fmtNum(roadMt), sqFt: fmtNum(roadFt) },
      ...(cpMt > 0
        ? [{ label: 'Extra Land CP', sqYd: fmtNum(cpYd), sqMt: fmtNum(cpMt), sqFt: fmtNum(cpFt), accent: 'text-amber-500' }]
        : []),
    ];

    const extraMetadata = [
      { label: 'Block / Zone', value: `Block ${coord.section || 'A'} · NA Industrial` },
      loadingPct ? { label: 'Road Loading', value: `${loadingPct}%` } : null,
      coord.dimensions ? { label: 'Front × Depth', value: coord.dimensions } : null,
      coord.roadAccess ? { label: 'Road Access', value: coord.roadAccess } : null,
      live.monthlyRent ? { label: 'Monthly Rent', value: live.monthlyRent, accent: 'text-emerald-500' } : null,
      live.lessee ? { label: 'Lessee', value: live.lessee } : null,
      live.owner ? { label: 'Owner', value: live.owner } : null,
    ].filter(Boolean);

    const calculatorPrefill = buildCalculatorPrefill({
      parkCode: 'MIP 02',
      parkName: 'Industrial Park 2',
      unitTitle: `Plot #${selectedPlot} (Block ${coord.section || 'A'})`,
      superSqYd: totalYd,
      carpetSqYd: netYd,
      monthlyRent: live.monthlyRent,
      loadingNote: `${loadingPct || '24.08'}% road loading · Net ${fmtNum(netYd)} SQ.YD`,
    });

    const whatsappMessage = encodeURIComponent(
      `Hello, I would like to inquire about Plot #${selectedPlot} (Block ${coord.section || 'A'}, ${fmtNum(totalYd)} SQ.YD / ${fmtNum(totalMt)} SQ.MT) in Industrial Park 2, Moraiya. Please share pricing and possession details.`
    );

    return {
      isOpen: true,
      unitNumber: selectedPlot,
      title: `Industrial Plot #${selectedPlot}`,
      locationText: 'MIP 02 · Moraiya, Changodar',
      statusLabel: getStatusLabel(status),
      statusColor,
      badges: [{ text: `Block ${coord.section || 'A'}`, cls: 'bg-blue-500/20 text-blue-400 border border-blue-500/30' }],
      primaryTotal: {
        heading: 'Total Plot Area & Conversions',
        sqYd: fmtNum(totalYd),
        sqMt: fmtNum(totalMt),
        sqFt: fmtNum(totalFt),
        vigha: fmtNum(vigha),
      },
      conversionRows,
      extraMetadata,
      calculatorPrefill,
      whatsappMessage,
      sharePayload: {
        title: `Industrial Plot #${selectedPlot} — Metro Industrial Park 2`,
        text: `Plot #${selectedPlot} (${getStatusLabel(status)}, ${fmtNum(totalYd)} SQ.YD) at Metro Industrial Park 2, Moraiya.`,
        url: buildSiteMapShareUrl({ tab: 'estate', view: 'map', unit: selectedPlot }),
      },
    };
  }, [selectedPlot, plotData, isDark]);

  return (
    <>
      <SiteMap2DViewport
        isDark={isDark}
        imageSrc="/images/P2-06-12-2026-Model.jpg"
        imageAlt="Industrial Park 2 Master Site Plan"
        nativeWidth={3509}
        nativeHeight={2480}
        svgViewBox={[0, 0, 1132, 800]}
        statItems={statItems}
        activeStatusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        adminSheetUrl={ADMIN_SHEET_URL}
        loading={loading}
        onSync={loadData}
        fullscreenTitle="MIP 02 · Industrial Park 2"
        getSharePayload={() => ({
          title: 'Metro Industrial Park 2 — Live 2D Plot Availability',
          text: 'Inspect live availability across 23 industrial plots in Metro Industrial Park 2, Moraiya.',
          url: buildSiteMapShareUrl({ tab: 'estate', view: 'map' }),
        })}
        hoveredPlot={hoveredPlot}
        plotIds={ESTATE_PLOT_IDS}
        onSelectPlot={setSelectedPlot}
        getPlotCenter={getEstatePlotCenter}
        renderSvg={({ movedRef }) => (
          <svg viewBox="0 0 1132 800" className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
            {ESTATE_PLOT_ENTRIES.map(([plotNumber, plot]) => {
              const center = plot.center || getEstatePlotCenter(plotNumber);
              const status = plotData[plotNumber]?.status || 'available';
              const dimmed = statusFilter !== 'ALL' && status !== statusFilter;
              return (
                <EstatePlotDot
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
          const plotInfo = estatePlotCoordinates[plotId];
          const status = plotData[plotId]?.status || 'available';
          const statusColor = getStatusColor(status, isDark);

          return (
            <div
              className={`absolute pointer-events-none p-2.5 border shadow-xl z-30 ${
                isDark ? 'text-white' : 'text-gray-950'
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
                <span className="font-mono font-bold text-xs">Plot #{plotId}</span>
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold text-white uppercase" style={{ background: statusColor }}>
                  {getStatusLabel(status)}
                </span>
              </div>
              {plotInfo && (
                <>
                  <p className="text-xs font-bold tabular-nums" style={{ color: SITEMAP_COLORS.status.brandAccent }}>
                    {plotInfo.totalPlotAreaSqYd?.toFixed(2)} SQ.YD
                    <span className={`text-[10px] font-normal ml-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>({plotInfo.totalPlotAreaSqMt?.toFixed(2)} m²)</span>
                  </p>
                  {plotInfo.dimensions && (
                    <p className={`font-mono text-[10px] mt-0.5 tabular-nums ${isDark ? 'text-neutral-300' : 'text-slate-600'}`}>
                      {plotInfo.dimensions}
                    </p>
                  )}
                </>
              )}
              <p className={`font-mono text-[10px] mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Block {plotInfo?.section || 'A'}{plotInfo?.roadAccess ? ` · ${plotInfo.roadAccess}` : ''}
              </p>
            </div>
          );
        }}
      />

      <UnitDetailModal {...modalProps} isDark={isDark} onClose={() => setSelectedPlot(null)} />
    </>
  );
}
