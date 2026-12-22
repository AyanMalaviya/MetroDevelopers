// src/components/Projects/ProjectVisualGraphics.jsx
import { useMemo } from 'react';
import { estatePlotsSchedule } from '../../data/estatePlotCoordinates';
import { park3Plots } from '../../data/park3PlotsData';

const getVisualTokens = (isDark) => ({
  bgPage: isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  border: isDark ? 'border-white/[0.14]' : 'border-gray-300',
  divide: isDark ? 'divide-white/[0.14]' : 'divide-gray-200',
  textMain: isDark ? 'text-white' : 'text-gray-950',
  textBody: isDark ? 'text-gray-200' : 'text-gray-800',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-600',
});

export const Park1ShedDiagram = ({ isDark = false }) => {
  const t = getVisualTokens(isDark);

  const metrics = [
    { value: '54,000', unit: 'SQ.YD', label: 'Campus Area' },
    { value: '63', unit: 'UNITS', label: 'Ready Sheds' },
    { value: '5,739 – 24,287', unit: 'SQ.FT', label: 'Unit Footprint', accent: true },
    { value: '90 Days', unit: 'HANDOVER', label: 'Rapid Possession' },
  ];

  const structuralSpecs = [
    '12 × 14 ft Motorized Shutters',
    '5–8 Ton/m² VDF Floor',
    '60 ft Heavy RCC Road',
    '24/7 CCTV Manned Gate Security',
    '24/7 Industrial Water',
    'On-Site Weighbridge',
  ];

  return (
    <div className={`border ${t.border} ${t.bgSurface}`}>
      {/* KPI Band */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 ${t.divide} border-b ${t.border}`}>
        {metrics.map((m) => (
          <div key={m.label} className="p-4 sm:p-5">
            <div className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${t.textMuted}`}>
              {m.label}
            </div>
            <div className={`text-lg sm:text-2xl font-bold tracking-tight tabular-nums mt-1 ${m.accent ? 'text-brand-red' : t.textMain}`}>
              {m.value}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-brand-red mt-0.5">
              {m.unit}
            </div>
          </div>
        ))}
      </div>

      {/* Structural Quick Strip */}
      <div className={`p-4 sm:p-5 border-b ${t.border} ${t.bgPage}`}>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {structuralSpecs.map((spec) => (
            <div
              key={spec}
              className={`border ${t.border} ${t.bgSurface} px-3 py-2 font-mono text-[11px] font-medium ${t.textMain} flex items-center gap-2`}
            >
              <span className="w-1.5 h-1.5 bg-brand-red shrink-0" aria-hidden="true" />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Return Potential Stacked Bar Chart */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${t.textMuted}`}>
            Combined Return Composition
          </span>
          <span className="font-mono text-sm font-bold text-brand-red tabular-nums">
            16 – 20% Annualized
          </span>
        </div>

        <div className={`h-4 w-full flex overflow-hidden border ${t.border}`}>
          <div style={{ width: '40%' }} className="bg-emerald-500 h-full" title="Rental Yield 6-8%" />
          <div style={{ width: '60%' }} className="bg-brand-red h-full" title="Annual Land Appreciation 10-12%" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 inline-block" aria-hidden="true" />
            <span className={t.textMain}>6–8% Net Rental Yield</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-brand-red inline-block" aria-hidden="true" />
            <span className={t.textMain}>10–12% Annual Appreciation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ParkPlotSchematic = ({ variant = 'park2', isDark = false }) => {
  const t = getVisualTokens(isDark);

  const park2Blocks = useMemo(() => {
    const blocks = { A: 0, B: 0, C: 0 };
    estatePlotsSchedule.forEach((p) => {
      if (blocks[p.section] !== undefined) blocks[p.section] += 1;
    });
    return [
      { key: 'Block A', count: blocks.A, range: 'Plots 1–8', color: 'bg-blue-500' },
      { key: 'Block B', count: blocks.B, range: 'Plots 9–16', color: 'bg-emerald-500' },
      { key: 'Block C', count: blocks.C, range: 'Plots 17–23', color: 'bg-brand-red' },
    ];
  }, []);

  const park3Tiers = useMemo(() => {
    let small = 0;
    let mid = 0;
    let large = 0;
    park3Plots.forEach((p) => {
      const yd = Number.parseFloat(p.area) || 0;
      if (yd < 500) small += 1;
      else if (yd <= 1000) mid += 1;
      else large += 1;
    });
    return [
      { key: '< 500 sq.yd', count: small, color: 'bg-emerald-500', pct: Math.round((small / park3Plots.length) * 100) },
      { key: '500 – 1,000 sq.yd', count: mid, color: 'bg-blue-500', pct: Math.round((mid / park3Plots.length) * 100) },
      { key: '> 1,000 sq.yd', count: large, color: 'bg-brand-red', pct: Math.round((large / park3Plots.length) * 100) },
    ];
  }, []);

  const isPark2 = variant === 'park2';

  const metrics = isPark2
    ? [
        { value: '17,545', unit: 'SQ.YD CAMPUS', label: 'Total Project Land' },
        { value: '23', unit: 'CLEAR NA', label: 'Plotted Parcels' },
        { value: '312 – 1,931', unit: 'SQ.YD RANGE', label: 'Industrial Plots', accent: true },
        { value: 'Heavy RCC', unit: 'TRAILER ROADS', label: 'Levelled Puran Campus' },
      ]
    : [
        { value: '59,508', unit: 'SQ.YD (~12.3 AC)', label: 'Total Campus Land' },
        { value: '39 + 38', unit: 'PLOTS + SHEDS', label: '77 Total Units' },
        { value: '297 – 2,844', unit: 'SQ.YD RANGE', label: 'Plots & Sheds (#24–47, 59–72)', accent: true },
        { value: '18m & 12m', unit: 'HEAVY RCC', label: 'Trailer Road Spine' },
      ];

  return (
    <div className={`border ${t.border} ${t.bgSurface}`}>
      {/* Metrics Row */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 ${t.divide} border-b ${t.border}`}>
        {metrics.map((m) => (
          <div key={m.label} className="p-4 sm:p-5">
            <div className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${t.textMuted}`}>
              {m.label}
            </div>
            <div className={`text-lg sm:text-2xl font-bold tracking-tight tabular-nums mt-1 ${m.accent ? 'text-brand-red' : t.textMain}`}>
              {m.value}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-brand-red mt-0.5">
              {m.unit}
            </div>
          </div>
        ))}
      </div>

      {/* Breakdown Visual Bars */}
      <div className="p-5 sm:p-6 space-y-5">
        {isPark2 ? (
          <div>
            <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className={t.textMuted}>Block Distribution (23 Plots)</span>
              <span className="text-brand-red font-bold">Block A · B · C</span>
            </div>
            <div className={`h-4 w-full flex overflow-hidden border ${t.border}`}>
              {park2Blocks.map((blk) => (
                <div
                  key={blk.key}
                  style={{ width: `${(blk.count / 23) * 100}%` }}
                  className={`${blk.color} h-full`}
                  title={`${blk.key}: ${blk.count} plots`}
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
              {park2Blocks.map((blk) => (
                <div key={blk.key} className={`border ${t.border} ${t.bgPage} p-2.5`}>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 ${blk.color} inline-block`} aria-hidden="true" />
                    <span className={`font-bold ${t.textMain}`}>{blk.key}</span>
                  </div>
                  <div className={`text-[10px] mt-1 ${t.textMuted}`}>
                    {blk.count} Plots · {blk.range}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className={t.textMuted}>Plot Size Tiers (77 Plots)</span>
                <span className="text-brand-red font-bold">297 – 2,844 YD</span>
              </div>
              <div className="space-y-2.5">
                {park3Tiers.map((tier) => (
                  <div key={tier.key}>
                    <div className="flex justify-between font-mono text-[10px] mb-1">
                      <span className={t.textMain}>{tier.key}</span>
                      <span className={`tabular-nums ${t.textMuted}`}>{tier.count} plots ({tier.pct}%)</span>
                    </div>
                    <div className={`h-2.5 w-full ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}>
                      <div style={{ width: `${tier.pct}%` }} className={`${tier.color} h-full`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className={t.textMuted}>Campus Land Allocation</span>
                <span className="text-brand-red font-bold">22.55% Super</span>
              </div>
              <div className={`h-4 w-full flex overflow-hidden border ${t.border}`}>
                <div style={{ width: '77.45%' }} className="bg-emerald-500 h-full" />
                <div style={{ width: '22.55%' }} className="bg-brand-red h-full" />
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className={t.textBody}>Carpet Plotted Area</span>
                  <span className={`font-bold ${t.textMain}`}>77.45%</span>
                </div>
                <div className="flex justify-between">
                  <span className={t.textBody}>18m / 12m / 9m Roads + 541.17 m² CP -4</span>
                  <span className={`font-bold ${t.textMain}`}>22.55%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Yearly Land Appreciation Visual Bar */}
        <div className={`pt-4 border-t ${t.border}`}>
          <div className="flex items-center justify-between font-mono text-[11px] mb-2">
            <span className={t.textMuted}>Estimated Land Appreciation Trajectory</span>
            <span className="font-bold text-brand-red tabular-nums">12 – 15% Annual</span>
          </div>
          <div className={`h-2.5 w-full ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}>
            <div style={{ width: '78%' }} className="bg-brand-red h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
