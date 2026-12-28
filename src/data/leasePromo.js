// src/data/leasePromo.js

/**
 * Single source of truth for the active MIP 1 Sheds 1–11 lease promotion,
 * site-map highlight deep link, and notification messaging.
 */
export const MIP1_LEASE_PROMO = {
  id: 'mip1-sheds-1-11-lease-2026-12',
  updatedDate: '28/12',
  parkCode: 'MIP 1',
  parkName: 'Metro Industrial Park 1',
  location: 'Moraiya, Changodar',
  shedIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
  highlightParam: '1-11',
  highlightUrl: '/site-map?tab=park&view=map&dim=2d&highlight=1-11',
  tickerHeadline: 'MIP 1 · Shed 1 to 11 Available for Lease · Possession in 1 Month',
  tickerSub: 'Phase B · Direct 60 ft RCC Road · Moraiya, Changodar',
  ctaLabel: 'View Map 1–11',
  ctaLabelShort: 'Map 1–11',
  badgeLabel: 'Possession in 1 Month',
  toastTitle: 'Shed 1 to 11 Available for Rent',
  toastDescription: 'MIP 1, Moraiya · Possession in 1 month. Open the site map to see highlighted units.',
  browserTitle: 'MIP 1: Shed 1 to 11 Available for Rent',
  browserBody: 'Possession in 1 month at Metro Industrial Park 1, Moraiya. Click to open the highlighted site map.',
};

/**
 * Parses a URL query param like "1-11" or "1,2,3" into a Set of string unit IDs.
 */
export const parseHighlightParam = (rawParam, validIds = null) => {
  const result = new Set();
  if (!rawParam || typeof rawParam !== 'string') return result;

  const validSet = validIds ? new Set(validIds.map(String)) : null;
  const parts = rawParam.split(',');

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const rangeMatch = trimmed.match(/^(\d{1,3})\s*-\s*(\d{1,3})$/);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (Number.isInteger(start) && Number.isInteger(end) && end >= start && end - start <= 200) {
        for (let n = start; n <= end; n++) {
          const id = String(n);
          if (!validSet || validSet.has(id)) {
            result.add(id);
          }
        }
      }
      continue;
    }

    if (/^\d{1,3}$/.test(trimmed)) {
      const id = String(Number(trimmed));
      if (!validSet || validSet.has(id)) {
        result.add(id);
      }
    }
  }

  return result;
};

/**
 * Formats a Set/Array of numeric string IDs concisely (e.g. "1–11" when contiguous).
 */
export const formatUnitRangeLabel = (ids) => {
  const nums = Array.from(ids || [])
    .map((id) => Number(id))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);

  if (nums.length === 0) return '';
  if (nums.length === 1) return `#${nums[0]}`;

  let contiguous = true;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1] + 1) {
      contiguous = false;
      break;
    }
  }

  if (contiguous) return `#${nums[0]}–#${nums[nums.length - 1]}`;
  return nums.map((n) => `#${n}`).join(', ');
};
