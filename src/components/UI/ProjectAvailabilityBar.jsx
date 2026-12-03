import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ProjectAvailabilityBar = ({ stats, isLoading = false, variant = 'card', compactMobile = false }) => {
  const { isDark } = useTheme();

  if (!stats) return null;

  const isHero = variant === 'hero';
  // Park 2 & Park 3 hide `For Lease` (`showForLease: false`) and only display Sold + Available.
  const showForLease = stats.showForLease !== false;
  const availableLabel = stats.availableLabel || 'For Sale';
  const cellBg = isDark
    ? 'bg-neutral-900/80 border-white/[0.08]'
    : 'bg-gray-50 border-gray-200/90';
  const labelCls = isDark ? 'text-neutral-400' : 'text-gray-500';
  const valueCls = isDark ? 'text-white' : 'text-gray-900';
  const mutedValueCls = isDark ? 'text-neutral-300' : 'text-gray-700';

  const soldText = stats.hasSheet
    ? (stats.loaded && stats.sold !== null ? `${stats.sold} / ${stats.total}` : (isLoading ? `— / ${stats.total}` : `— / ${stats.total}`))
    : (stats.statusText?.sold || '—');

  const saleText = stats.hasSheet
    ? (stats.loaded && stats.forSale !== null ? String(stats.forSale) : '—')
    : (stats.statusText?.forSale || '—');

  const leaseText = stats.hasSheet
    ? (stats.loaded && stats.forLease !== null ? String(stats.forLease) : '—')
    : (stats.statusText?.forLease || '—');

  const saleHighlight = stats.hasSheet && stats.loaded && stats.forSale > 0
    ? (isDark ? 'text-emerald-400' : 'text-emerald-600')
    : (stats.hasSheet ? mutedValueCls : (isDark ? 'text-emerald-400' : 'text-emerald-600'));

  const leaseHighlight = stats.hasSheet && stats.loaded && stats.forLease > 0
    ? (isDark ? 'text-amber-400' : 'text-amber-600')
    : mutedValueCls;

  const gridLayout = compactMobile
    ? `flex flex-col sm:grid ${showForLease ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-1 sm:gap-2`
    : `grid ${showForLease ? 'grid-cols-3' : 'grid-cols-2'} ${isHero ? 'gap-2.5' : 'gap-2'}`;

  const cellClasses = compactMobile
    ? `border ${cellBg} flex items-center justify-between gap-1 px-1.5 py-0.5 sm:block sm:px-2.5 sm:py-2 rounded-none`
    : `border ${cellBg} ${isHero ? 'px-2.5 sm:px-3 py-2.5' : 'px-2 sm:px-2.5 py-2'} rounded-none`;

  const valueMarginCls = compactMobile ? 'sm:mt-0.5' : 'mt-0.5';
  const valueSizeCls = compactMobile
    ? 'text-[10px] sm:text-sm'
    : (isHero ? 'text-sm sm:text-base' : 'text-xs sm:text-sm');

  return (
    <div
      className={gridLayout}
      aria-label="Live unit availability summary"
    >
      <div className={cellClasses}>
        <div className={`font-mono text-[8px] sm:text-[9.5px] uppercase tracking-[0.06em] sm:tracking-[0.14em] ${labelCls} whitespace-nowrap`}>
          Sold
        </div>
        <div className={`${valueMarginCls} font-mono ${valueSizeCls} font-bold ${valueCls} tabular-nums whitespace-nowrap`}>
          {soldText}
        </div>
      </div>

      <div className={cellClasses}>
        <div className={`font-mono text-[8px] sm:text-[9.5px] uppercase tracking-[0.06em] sm:tracking-[0.14em] ${labelCls} whitespace-nowrap`}>
          {availableLabel}
        </div>
        <div className={`${valueMarginCls} font-mono ${valueSizeCls} font-bold ${saleHighlight} tabular-nums whitespace-nowrap`}>
          {saleText}
        </div>
      </div>

      {showForLease && (
        <div className={cellClasses}>
          <div className={`font-mono text-[8px] sm:text-[9.5px] uppercase tracking-[0.06em] sm:tracking-[0.14em] ${labelCls} whitespace-nowrap`}>
            For Lease
          </div>
          <div className={`${valueMarginCls} font-mono ${valueSizeCls} font-bold ${leaseHighlight} tabular-nums whitespace-nowrap`}>
            {leaseText}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectAvailabilityBar;
