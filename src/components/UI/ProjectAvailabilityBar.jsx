import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  SITEMAP_COLORS,
  pickThemeColor,
  getSiteMapStatusTextColor,
  getSiteMapStatusDotColor,
} from '../../utils/siteMapColors';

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
  const valueColor = isDark ? '#FFFFFF' : '#030712';
  const mutedValueColor = pickThemeColor(SITEMAP_COLORS.status.mutedFallback, isDark);

  const availTextColor = getSiteMapStatusTextColor('available', isDark);
  const soldTextColor = getSiteMapStatusTextColor('sold', isDark);
  const leaseTextColor = getSiteMapStatusTextColor('for-lease', isDark);

  const availDotColor = getSiteMapStatusDotColor('available', isDark);
  const soldDotColor = getSiteMapStatusDotColor('sold', isDark);
  const leaseDotColor = getSiteMapStatusDotColor('for-lease', isDark);

  const soldText = stats.hasSheet
    ? (stats.loaded && stats.sold !== null ? `${stats.sold}/${stats.total}` : (isLoading ? `—/${stats.total}` : `—/${stats.total}`))
    : (stats.statusText?.sold || '—');

  const saleText = stats.hasSheet
    ? (stats.loaded && stats.forSale !== null ? String(stats.forSale) : '—')
    : (stats.statusText?.forSale || '—');

  const leaseText = stats.hasSheet
    ? (stats.loaded && stats.forLease !== null ? String(stats.forLease) : '—')
    : (stats.statusText?.forLease || '—');

  const saleHighlightColor = stats.hasSheet && stats.loaded && stats.forSale > 0
    ? availTextColor
    : (stats.hasSheet ? mutedValueColor : availTextColor);

  const soldHighlightColor = stats.hasSheet
    ? soldTextColor
    : valueColor;

  const leaseHighlightColor = stats.hasSheet && stats.loaded && stats.forLease > 0
    ? leaseTextColor
    : mutedValueColor;

  const items = [
    {
      key: 'sold',
      label: 'Sold',
      value: soldText,
      valueColor: soldHighlightColor,
      dotColor: soldDotColor,
    },
    {
      key: 'sale',
      label: availableLabel,
      value: saleText,
      valueColor: saleHighlightColor,
      dotColor: availDotColor,
    },
    ...(showForLease
      ? [
          {
            key: 'lease',
            label: 'For Lease',
            value: leaseText,
            valueColor: leaseHighlightColor,
            dotColor: leaseDotColor,
          },
        ]
      : []),
  ];

  const groupColors = SITEMAP_COLORS.status.park3Groups;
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
        valColor: soldTextColor,
        dotColor: soldDotColor,
      },
      {
        key: 'p-avail',
        label: 'Avail',
        value: pLoaded && stats.plots.forSale !== null ? String(stats.plots.forSale) : '—',
        valColor: pLoaded && stats.plots.forSale > 0 ? availTextColor : mutedValueColor,
        dotColor: availDotColor,
      },
    ];

    const shedItems = [
      {
        key: 's-sold',
        label: 'Sold',
        value: sLoaded ? `${stats.sheds.sold}/${stats.sheds.total}` : `—/${stats.sheds.total}`,
        valColor: soldTextColor,
        dotColor: soldDotColor,
      },
      {
        key: 's-sale',
        label: 'Sale',
        value: sLoaded && stats.sheds.forSale !== null ? String(stats.sheds.forSale) : '—',
        valColor: sLoaded && stats.sheds.forSale > 0 ? availTextColor : mutedValueColor,
        dotColor: availDotColor,
      },
      {
        key: 's-lease',
        label: 'Lease',
        value: sLoaded && stats.sheds.forLease !== null ? String(stats.sheds.forLease) : '—',
        valColor: sLoaded && stats.sheds.forLease > 0 ? leaseTextColor : mutedValueColor,
        dotColor: leaseDotColor,
      },
    ];

    const renderGroup = (title, titleColor, groupItems, padCls) => (
      <div className={`${padCls} min-w-0`}>
        {title && (
          <div
            className="font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.06em] mb-0.5"
            style={{ color: titleColor }}
          >
            {title}
          </div>
        )}
        <div className="flex flex-col gap-0 sm:gap-0.5 lg:gap-1">
          {groupItems.map((it) => (
            <div key={it.key} className="flex items-center justify-between gap-0.5 sm:gap-1 min-w-0 leading-tight">
              <div className="inline-flex items-center gap-0.5 sm:gap-1 lg:gap-1.5 whitespace-nowrap">
                <span
                  className="w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0"
                  style={{ backgroundColor: it.dotColor }}
                  aria-hidden="true"
                />
                <span className={`font-mono text-[6.5px] sm:text-[8px] md:text-[9px] lg:text-[11.5px] uppercase tracking-normal sm:tracking-[0.02em] ${labelCls}`}>
                  {it.label}
                </span>
              </div>
              <div
                className="font-mono text-[7.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[16px] font-bold tabular-nums whitespace-nowrap"
                style={{ color: it.valColor }}
              >
                {it.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    );

    const plotsTitleColor = isDark ? groupColors.plotsHeadingDark : groupColors.plotsHeadingLight;
    const shedsTitleColor = isDark ? groupColors.shedsHeadingDark : groupColors.shedsHeadingLight;

    return (
      <div
        className={`border-t ${topBorderCls} ${isHero ? 'pt-3' : 'pt-1 sm:pt-1.5 md:pt-2 lg:pt-3'}`}
        aria-label="Live unit availability summary"
      >
        <div className={`grid grid-cols-2 divide-x ${divideCls}`}>
          {renderGroup('', plotsTitleColor || labelAccentCls, plotItems, 'pr-1 sm:pr-2 lg:pr-3')}
          {renderGroup('', shedsTitleColor || shedAccentCls, shedItems, 'pl-1 sm:pl-2 lg:pl-3')}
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
              <span
                className="w-1 h-1 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.dotColor }}
                aria-hidden="true"
              />
              <span
                className={`font-mono ${
                  compactMobile ? 'text-[8px] sm:text-[8px] md:text-[9px] lg:text-[11.5px]' : 'text-[10px]'
                } uppercase tracking-[0.02em] ${labelCls}`}
              >
                {item.label}
              </span>
            </div>
            <div
              className={`font-mono ${
                compactMobile ? 'text-[9px] sm:text-[11.5px] md:text-[13.5px] lg:text-[24px] sm:mt-0.5 lg:mt-1' : isHero ? 'text-sm sm:text-base mt-0.5' : 'text-sm sm:text-base mt-0.5'
              } font-bold tabular-nums whitespace-nowrap`}
              style={{ color: item.valueColor }}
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
