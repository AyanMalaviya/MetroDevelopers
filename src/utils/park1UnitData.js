// src/utils/park1UnitData.js
import { plotCoordinates } from '../data/plotcoordinates';
import { getShedPhase } from '../data/phaseCoordinates';
import { PARK1_DIMENSIONS_BY_ID } from '../data/park1Dimensions';
import {
  parseAreaStringToSqYd,
  sqYdToSqFt,
  sqYdToSqMt,
  sqYdToVigha,
  DEFAULT_SHED_LOADING,
  fmtNum,
  buildCalculatorPrefill,
} from './areaConversions';
import { buildSiteMapShareUrl } from './shareLink';
import {
  SITEMAP_COLORS,
  getSiteMapStatusColor,
  getSiteMapStatusHex,
  getSiteMapStatusTextColor,
  getSiteMapStatusAccentHex,
} from './siteMapColors';

export const PARK1_ADMIN_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/100fiyz86pBVkMlU_Em8Veedqdhr-hV9yb1GrwD95n5w/edit';

export const PARK1_PLOT_ENTRIES = Object.entries(plotCoordinates);
export const PARK1_PLOT_IDS = PARK1_PLOT_ENTRIES.map(([id]) => id);

export const normalizePark1Status = (status) => {
  const s = String(status || 'available').toLowerCase().trim();
  if (s === 'sold' || s === 'for-lease' || s === 'pre-leased' || s === 'available') {
    return s;
  }
  return 'available';
};

export const getPark1StatusColor = (status, isDark = false) =>
  getSiteMapStatusColor(normalizePark1Status(status), isDark);

export const getPark1StatusHex = (status) =>
  getSiteMapStatusHex(normalizePark1Status(status));

export const getPark1StatusLabel = (status) => {
  switch (normalizePark1Status(status)) {
    case 'sold':       return 'Sold';
    case 'for-lease':  return 'For Lease';
    case 'pre-leased': return 'Pre-Leased';
    default:           return 'Available';
  }
};

/**
 * BUSINESS RULE (Future LLM & Maintainer Reference):
 * In Park 1 availability reporting, every unit marked `for-lease` is already sold/allocated
 * from primary developer inventory and listed for lease. Therefore:
 * 1. Aggregate `sold` counts and `'sold'` filters MUST include both `'sold'` and `'for-lease'`
 *    units (`sold = rawSold + forLease`).
 * 2. `forLease` is still returned separately so users can also see how many sheds are
 *    available to lease.
 */
export const matchesPark1StatusFilter = (status, filterKey) => {
  if (filterKey === 'ALL') return true;
  const normalized = normalizePark1Status(status);
  if (filterKey === 'sold') {
    return normalized === 'sold' || normalized === 'for-lease';
  }
  return normalized === filterKey;
};

export const computePark1Stats = (plotData = {}) => {
  const total = PARK1_PLOT_ENTRIES.length;
  let available = 0;
  let preLeased = 0;
  let forLease = 0;
  let rawSold = 0;

  for (let i = 0; i < total; i++) {
    const id = PARK1_PLOT_ENTRIES[i][0];
    const st = normalizePark1Status(plotData[id]?.status);
    if (st === 'available') available++;
    else if (st === 'pre-leased') preLeased++;
    else if (st === 'for-lease') forLease++;
    else if (st === 'sold') rawSold++;
  }

  // Sold total includes `for-lease` units (see BUSINESS RULE comment above).
  const sold = rawSold + forLease;

  return { total, available, preLeased, forLease, sold };
};

/**
 * Shared ordered availability ledger items for both 2D and 3D Park 1 site-maps:
 * All Units -> Available -> Pre-Leased -> For Lease -> Sold.
 */
export const getPark1StatItems = (stats, isDark) => {
  const allPalette = SITEMAP_COLORS.status.all;
  return [
    {
      key: 'ALL',
      filterKey: 'ALL',
      value: stats.total,
      label: 'All Units',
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
      key: 'pre-leased',
      filterKey: 'pre-leased',
      value: stats.preLeased,
      label: 'Pre-Leased',
      numColor: getSiteMapStatusTextColor('pre-leased', isDark),
      lblColor: getSiteMapStatusTextColor('pre-leased', isDark),
      accentHex: getSiteMapStatusAccentHex('pre-leased'),
    },
    {
      key: 'for-lease',
      filterKey: 'for-lease',
      value: stats.forLease,
      label: 'For Lease',
      numColor: getSiteMapStatusTextColor('for-lease', isDark),
      lblColor: getSiteMapStatusTextColor('for-lease', isDark),
      accentHex: getSiteMapStatusAccentHex('for-lease'),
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
  ];
};

export const getPark1HoverSummary = ({ shedId, plotData = {}, isDark = false }) => {
  const id = String(shedId);
  const coord = plotCoordinates[id] || {};
  const live = plotData[id] || {};
  const status = normalizePark1Status(live.status);
  const statusColor = getPark1StatusColor(status, isDark);
  const statusLabel = getPark1StatusLabel(status);
  const rawArea = live.area || coord.area || 'N/A';
  const sqYd = parseAreaStringToSqYd(rawArea);
  const phase = getShedPhase(id);
  const dim = PARK1_DIMENSIONS_BY_ID[id];

  return {
    id,
    title: `Shed #${id}`,
    status,
    statusColor,
    statusLabel,
    rawArea,
    dimsFt: dim?.dimsFt || null,
    dimsMt: dim?.dimsMt || null,
    sqYd,
    sqYdText: sqYd ? fmtNum(sqYd) : null,
    sqFtText: sqYd ? fmtNum(sqYdToSqFt(sqYd)) : null,
    phaseLabel: phase
      ? `Phase ${phase.label}${phase.status ? ` · ${phase.status}` : ''}`
      : coord.section
        ? `Section ${coord.section}`
        : null,
  };
};

/**
 * Builds canonical UnitDetailModal props for any Park 1 shed (#1-#63)
 * so both 2D and 3D maps present the exact same fields and sequence.
 */
export const buildPark1ModalProps = ({ shedId, plotData = {}, isDark = false, shareDim = '2d' }) => {
  const id = shedId ? String(shedId) : null;
  if (!id || !plotCoordinates[id]) return { isOpen: false };

  const coord = plotCoordinates[id];
  const live = plotData[id] || {};
  const status = normalizePark1Status(live.status);
  const statusColor = getPark1StatusColor(status, isDark);
  const phase = getShedPhase(id);

  const rawArea = live.area || coord.area;
  const sqYd = parseAreaStringToSqYd(rawArea);
  const sqMt = sqYd ? sqYdToSqMt(sqYd) : null;
  const sqFt = sqYd ? sqYdToSqFt(sqYd) : null;
  const vigha = sqYd ? sqYdToVigha(sqYd) : null;

  const carpetYd = sqYd ? sqYd * (1 - DEFAULT_SHED_LOADING) : null;
  const carpetMt = carpetYd ? sqYdToSqMt(carpetYd) : null;
  const carpetFt = carpetYd ? sqYdToSqFt(carpetYd) : null;

  const conversionRows = sqYd
    ? [
        { label: 'Super Built-Up', sqYd: fmtNum(sqYd), sqMt: fmtNum(sqMt), sqFt: fmtNum(sqFt), accent: 'text-brand-red' },
        { label: 'Carpet (75%)', sqYd: fmtNum(carpetYd), sqMt: fmtNum(carpetMt), sqFt: fmtNum(carpetFt) },
      ]
    : [];

  const dim = PARK1_DIMENSIONS_BY_ID[id];
  const extraMetadata = [
    coord.section ? { label: 'Section / Phase', value: phase ? `Sec ${coord.section} · Phase ${phase.label}` : `Section ${coord.section}` } : null,
    phase?.status ? { label: `Phase ${phase.label} Status`, value: phase.status } : null,
    dim
      ? { label: 'Length × Width', value: `${dim.dimsFt} (${dim.dimsMt})` }
      : coord.area && /FT/i.test(coord.area)
        ? { label: 'Front / Depth', value: coord.area }
        : { label: 'Conversion Base', value: '1 Vaar = 1 SQ.YD = 9 SQ.FT' },
    live.monthlyRent ? { label: 'Monthly Rent', value: live.monthlyRent, accent: 'text-emerald-500' } : null,
    live.lessee ? { label: 'Lessee', value: live.lessee } : null,
    live.owner ? { label: 'Owner', value: live.owner } : null,
  ].filter(Boolean);

  const calculatorPrefill = sqYd
    ? buildCalculatorPrefill({
        parkCode: 'MIP 01',
        parkName: 'Industrial Park 1',
        unitTitle: `Shed #${id}`,
        superSqYd: sqYd,
        carpetSqYd: carpetYd,
        monthlyRent: live.monthlyRent,
        loadingNote: '25% standard loading factor',
      })
    : null;

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in Shed #${id} (${sqYd ? `${fmtNum(sqYd)} SQ.YD / ${fmtNum(sqFt)} SQ.FT` : rawArea}) in Industrial Park 1, Moraiya. Please share pricing and possession details.`
  );

  return {
    isOpen: true,
    unitNumber: id,
    title: `Industrial Shed #${id}`,
    locationText: 'MIP 01 · Moraiya, Changodar',
    statusLabel: getPark1StatusLabel(status),
    statusColor,
    badges: phase
      ? [
          {
            text: `Phase ${phase.label}`,
            cls: `${phase.theme?.tagClass || 'bg-slate-700'} text-white`,
            style: phase.theme?.badgeBg ? { backgroundColor: phase.theme.badgeBg, color: '#FFFFFF' } : undefined,
          },
          ...(phase.id === 'B'
            ? [{
                text: 'Possession in 1 Month',
                cls: 'bg-amber-500 text-slate-950',
              }]
            : []),
        ]
      : [],
    primaryTotal: {
      heading: 'Super Built-Up & Conversions',
      sqYd: fmtNum(sqYd),
      sqMt: fmtNum(sqMt),
      sqFt: fmtNum(sqFt),
      vigha: vigha ? fmtNum(vigha) : null,
    },
    conversionRows,
    extraMetadata,
    calculatorPrefill,
    whatsappMessage,
    sharePayload: {
      title: `Industrial Shed #${id} — Metro Industrial Park 1`,
      text: `Shed #${id} (${getPark1StatusLabel(status)}${sqYd ? `, ${fmtNum(sqYd)} SQ.YD` : ''}) at Metro Industrial Park 1, Moraiya.`,
      url: buildSiteMapShareUrl({ tab: 'park', view: 'map', dim: shareDim, unit: id }),
    },
  };
};
