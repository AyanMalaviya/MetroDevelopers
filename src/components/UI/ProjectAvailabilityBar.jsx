import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ProjectAvailabilityBar = ({ stats, isLoading = false, variant = 'card', compactMobile = false }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (!stats) return null;

  const isHero = variant === 'hero';
  // Park 2 & Park 3 rules: Park 2 hides `For Lease` (`showForLease: false`);
  // Park 3 combines Plots & Sheds and shows Sold / For Sale / For Lease (`showForLease: true`).
  const showForLease = stats.showForLease !== false;
  const availableLabel = stats.availableLabel || 'For Sale';

  const divideCls = isDark ? 'divide-white/[0.12]' : 'divide-gray-200';
  const topBorderCls = isDark ? 'border-white/[0.12]' : 'border-gray-200';
  const labelCls = isDark ? 'text-gray-400' : 'text-gray-600';
  const valueCls = isDark ? 'text-white' : 'text-gray-950';
  const mutedValueCls = isDark ? 'text-gray-300' : 'text-gray-700';

  const soldText = stats.hasSheet
    ? (stats.loaded && stats.sold !== null ? `${stats.sold}/${stats.total}` : (isLoading ? `—/${stats.total}` : `—/${stats.total}`))
    : (stats.statusText?.sold || '—');

  const saleText = stats.hasSheet
    ? (stats.loaded && stats.forSale !== null ? String(stats.forSale) : '—')
    : (stats.statusText?.forSale || '—');

  const leaseText = stats.hasSheet
    ? (stats.loaded && stats.forLease !== null ? String(stats.forLease) : '—')
    : (stats.statusText?.forLease || '—');

  const saleHighlight = stats.hasSheet && stats.loaded && stats.forSale > 0
    ? (isDark ? 'text-emerald-400' : 'text-emerald-700')
    : (stats.hasSheet ? mutedValueCls : (isDark ? 'text-emerald-400' : 'text-emerald-700'));

  const soldHighlight = stats.hasSheet && stats.loaded && stats.sold > 0
    ? (isDark ? 'text-red-400' : 'text-red-600')
    : (stats.hasSheet ? (isDark ? 'text-red-400' : 'text-red-600') : valueCls);

  const leaseHighlight = stats.hasSheet && stats.loaded && stats.forLease > 0
    ? (isDark ? 'text-orange-400' : 'text-orange-600')
    : mutedValueCls;

  const items = [
    {
      key: 'sold',
      label: 'Sold',
      value: soldText,
      valueCls: soldHighlight,
      dotCls: isDark ? 'bg-red-500' : 'bg-red-600',
    },
    {
      key: 'sale',
      label: availableLabel,
      value: saleText,
      valueCls: saleHighlight,
      dotCls: isDark ? 'bg-emerald-400' : 'bg-emerald-600',
    },
    ...(showForLease
      ? [
          {
            key: 'lease',
            label: 'For Lease',
            value: leaseText,
            valueCls: leaseHighlight,
            dotCls: isDark ? 'bg-orange-400' : 'bg-orange-600',
          },
        ]
      : []),
  ];

  const labelAccentCls = isDark ? 'text-red-400' : 'text-red-700';
  const shedAccentCls = isDark ? 'text-emerald-400' : 'text-emerald-700';

  // Side-by-side Plots + Sheds ledger (used by MIP 3 which mixes 39 Plots & 38 Sheds)
  if (stats.plots && stats.sheds) {
    const pLoaded = stats.loaded && stats.plots.sold !== null;
    const sLoaded = stats.loaded && stats.sheds.sold !== null;

    const plotItems = [
      {
        key: 'p-sold',
        label: 'Sold',
        value: pLoaded ? `${stats.plots.sold}/${stats.plots.total}` : `—/${stats.plots.total}`,
        valCls: isDark ? 'text-red-400' : 'text-red-600',
        dotCls: isDark ? 'bg-red-500' : 'bg-red-600',
      },
      {
        key: 'p-avail',
        label: 'Avail',
        value: pLoaded && stats.plots.forSale !== null ? String(stats.plots.forSale) : '—',
        valCls: pLoaded && stats.plots.forSale > 0 ? (isDark ? 'text-emerald-400' : 'text-emerald-700') : mutedValueCls,
        dotCls: isDark ? 'bg-emerald-400' : 'bg-emerald-600',
      },
    ];

    const shedItems = [
      {
        key: 's-sold',
        label: 'Sold',
        value: sLoaded ? `${stats.sheds.sold}/${stats.sheds.total}` : `—/${stats.sheds.total}`,
        valCls: isDark ? 'text-red-400' : 'text-red-600',
        dotCls: isDark ? 'bg-red-500' : 'bg-red-600',
      },
      {
        key: 's-sale',
        label: 'Sale',
        value: sLoaded && stats.sheds.forSale !== null ? String(stats.sheds.forSale) : '—',
        valCls: sLoaded && stats.sheds.forSale > 0 ? (isDark ? 'text-emerald-400' : 'text-emerald-700') : mutedValueCls,
        dotCls: isDark ? 'bg-emerald-400' : 'bg-emerald-600',
      },
      {
        key: 's-lease',
        label: 'Lease',
        value: sLoaded && stats.sheds.forLease !== null ? String(stats.sheds.forLease) : '—',
        valCls: sLoaded && stats.sheds.forLease > 0 ? (isDark ? 'text-orange-400' : 'text-orange-600') : mutedValueCls,
        dotCls: isDark ? 'bg-orange-400' : 'bg-orange-600',
      },
    ];

    const renderGroup = (title, titleCls, groupItems, padCls) => (
      <div className={`${padCls} min-w-0`}>
        {title && (
          <div className={`font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.06em] ${titleCls} mb-0.5`}>
            {title}
          </div>
        )}
        <div className="flex flex-col gap-0 sm:gap-0.5 lg:gap-1">
          {groupItems.map((it) => (
            <div key={it.key} className="flex items-center justify-between gap-1 min-w-0 leading-tight">
              <div className="inline-flex items-center gap-0.5 sm:gap-1 lg:gap-1.5 whitespace-nowrap">
                <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0 ${it.dotCls}`} aria-hidden="true" />
                <span className={`font-mono text-[7px] sm:text-[8px] md:text-[9px] lg:text-[11.5px] uppercase tracking-[0.02em] ${labelCls}`}>
                  {it.label}
                </span>
              </div>
              <div className={`font-mono text-[8.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[16px] font-bold ${it.valCls} tabular-nums whitespace-nowrap`}>
                {it.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    );

    return (
      <div
        className={`border-t ${topBorderCls} ${isHero ? 'pt-3' : 'pt-1 sm:pt-1.5 md:pt-2 lg:pt-3'}`}
        aria-label="Live unit availability summary"
      >
        <div className={`grid grid-cols-2 divide-x ${divideCls}`}>
          {renderGroup(``, labelAccentCls, plotItems, 'pr-1 sm:pr-2 lg:pr-3')}
          {renderGroup(``, shedAccentCls, shedItems, 'pl-1 sm:pl-2 lg:pl-3')}
        </div>
      </div>
    );
  }

  // Compact hairline architectural ledger (replaces bulky bordered cards)
  return (
    <div
      className={`border-t ${topBorderCls} ${isHero ? 'pt-3' : 'pt-1 sm:pt-1.5 md:pt-2 lg:pt-3'}`}
      aria-label="Live unit availability summary"
    >
      <div
        className={
          compactMobile
            ? `flex flex-col gap-0.5 sm:grid ${
                showForLease ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
              } sm:gap-0 sm:divide-x ${divideCls}`
            : `grid ${showForLease ? 'grid-cols-3' : 'grid-cols-2'} divide-x ${divideCls}`
        }
      >
        {items.map((item, idx) => (
          <div
            key={item.key}
            className={
              compactMobile
                ? `flex items-center justify-between gap-1 sm:block ${idx === 0 ? 'sm:pr-2 lg:pr-3' : 'sm:px-2 lg:px-3'} ${
                    idx === items.length - 1 ? 'sm:pr-0' : ''
                  } min-w-0 leading-tight`
                : `min-w-0 ${idx === 0 ? 'pr-2' : 'px-2'} ${idx === items.length - 1 ? 'pr-0' : ''}`
            }
          >
            <div className="inline-flex items-center gap-0.5 sm:gap-1 lg:gap-1.5 whitespace-nowrap">
              <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0 ${item.dotCls}`} aria-hidden="true" />
              <span
                className={`font-mono ${
                  compactMobile ? 'text-[7.5px] sm:text-[8px] md:text-[9px] lg:text-[11.5px]' : 'text-[10px]'
                } uppercase tracking-[0.02em] ${labelCls}`}
              >
                {item.label}
              </span>
            </div>
            <div
              className={`font-mono ${
                compactMobile ? 'text-[9px] sm:text-[11.5px] md:text-[13.5px] lg:text-[24px] sm:mt-0.5 lg:mt-1' : isHero ? 'text-sm sm:text-base mt-0.5' : 'text-sm sm:text-base mt-0.5'
              } font-bold ${item.valueCls} tabular-nums whitespace-nowrap`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectAvailabilityBar;
