import { useEffect, useState } from 'react';
import { getPlotData } from '../services/dataService';
import { getEstatePlotData } from '../services/estateDataService';
import { getPark3PlotData } from '../services/park3DataService';
import { isLiveSheetResult } from '../services/sheetUtils';
import { PARK1_PLOT_IDS, computePark1Stats, normalizePark1Status } from './park1UnitData';
import { parseAreaStringToSqYd } from './areaConversions';
import { estatePlotCoordinates } from '../data/estatePlotCoordinates';
import { park3Plots } from '../data/park3PlotsData';

const ESTATE_IDS = Object.keys(estatePlotCoordinates);
const PARK3_IDS = park3Plots.map((p) => String(p.id));
const CACHE_TTL_MS = 15000;

/**
 * BUSINESS RULE (Future LLM & Developer Reference):
 * 1. Across project availability summaries, `sold` MUST also include `for-lease` units
 *    (`sold = rawSold + forLease`), because `for-lease` units are already sold/allocated
 *    inventory being offered for lease. `forLease` is still tracked independently for Park 1.
 * 2. Park 2 & Park 3 are plotted industrial developments (`Build Your Own Shed`) with
 *    no leasing model — hide `For Lease` (`showForLease: false`) and only show `Sold` + `Available`.
 * 3. Metro Values Hub (`metro-values`) is `null` — no availability bar should be shown.
 */
export const INITIAL_PROJECTS_AVAILABILITY = {
  'park-1': {
    total: PARK1_PLOT_IDS.length,
    sold: null,
    soldSqYd: null,
    forSale: null,
    forLease: null,
    preLeased: null,
    hasSheet: true,
    loaded: false,
    showForLease: true,
    availableLabel: 'For Sale',
  },
  'park-2': {
    total: ESTATE_IDS.length,
    sold: null,
    soldSqYd: null,
    forSale: null,
    forLease: null,
    preLeased: null,
    hasSheet: true,
    loaded: false,
    showForLease: false,
    availableLabel: 'Available',
  },
  'park-3': {
    total: PARK3_IDS.length,
    sold: null,
    soldSqYd: null,
    forSale: null,
    forLease: null,
    preLeased: null,
    hasSheet: true,
    loaded: false,
    showForLease: false,
    availableLabel: 'Available',
  },
  'metro-arcade': {
    total: 20,
    sold: null,
    forSale: null,
    forLease: null,
    preLeased: null,
    hasSheet: false,
    loaded: true,
    showForLease: true,
    availableLabel: 'For Sale',
    statusText: { sold: 'Open', forSale: '20 Units', forLease: 'By Inquiry' },
  },
  'metro-values': null,
};

let sharedSnapshot = { ...INITIAL_PROJECTS_AVAILABILITY };
const fetchedAtByProject = { 'park-1': 0, 'park-2': 0, 'park-3': 0 };

export const summarizeSheetPlotMap = (plotMap = {}, unitIds = []) => {
  const ids = unitIds.length > 0 ? unitIds : Object.keys(plotMap);
  const total = ids.length;
  let rawSold = 0;
  let forSale = 0;
  let forLease = 0;
  let preLeased = 0;
  let soldSqYd = 0;

  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const status = normalizePark1Status(plotMap[id]?.status);
    if (status === 'sold') {
      rawSold++;
      soldSqYd += parseAreaStringToSqYd(plotMap[id]?.area) || 0;
    } else if (status === 'for-lease') {
      forLease++;
      soldSqYd += parseAreaStringToSqYd(plotMap[id]?.area) || 0;
    } else if (status === 'pre-leased') {
      preLeased++;
    } else {
      forSale++;
    }
  }

  // Sold count includes for-lease inventory (see BUSINESS RULE comment above).
  const sold = rawSold + forLease;

  return {
    total,
    sold,
    soldSqYd: Math.round(soldSqYd),
    forSale,
    forLease,
    preLeased,
    hasSheet: true,
    loaded: Object.keys(plotMap).length > 0,
  };
};

const fetchProjectByKey = async (key, forceRefresh = false) => {
  if (!forceRefresh && sharedSnapshot[key]?.loaded && Date.now() - fetchedAtByProject[key] < CACHE_TTL_MS) {
    return sharedSnapshot[key];
  }

  if (key === 'park-1') {
    const data = await getPlotData(forceRefresh);
    if (Object.keys(data || {}).length > 0) {
      const p1 = computePark1Stats(data);
      let soldSqYd = 0;
      for (let i = 0; i < PARK1_PLOT_IDS.length; i++) {
        const id = PARK1_PLOT_IDS[i];
        const st = normalizePark1Status(data[id]?.status);
        if (st === 'sold' || st === 'for-lease') {
          soldSqYd += parseAreaStringToSqYd(data[id]?.area) || 0;
        }
      }
      const entry = {
        ...INITIAL_PROJECTS_AVAILABILITY['park-1'],
        total: p1.total,
        // `p1.sold` from computePark1Stats already includes `for-lease` units.
        sold: p1.sold,
        soldSqYd: Math.round(soldSqYd),
        forSale: p1.available,
        forLease: p1.forLease,
        preLeased: p1.preLeased,
        hasSheet: true,
        loaded: true,
      };
      sharedSnapshot = { ...sharedSnapshot, 'park-1': entry };
      fetchedAtByProject['park-1'] = Date.now();
      return entry;
    }
  } else if (key === 'park-2') {
    const data = await getEstatePlotData(forceRefresh);
    if (Object.keys(data || {}).length > 0) {
      const entry = {
        ...INITIAL_PROJECTS_AVAILABILITY['park-2'],
        ...summarizeSheetPlotMap(data, ESTATE_IDS),
      };
      sharedSnapshot = { ...sharedSnapshot, 'park-2': entry };
      fetchedAtByProject['park-2'] = Date.now();
      return entry;
    }
  } else if (key === 'park-3') {
    const data = await getPark3PlotData(forceRefresh);
    if (Object.keys(data || {}).length > 0) {
      const entry = {
        ...INITIAL_PROJECTS_AVAILABILITY['park-3'],
        ...summarizeSheetPlotMap(data, PARK3_IDS),
        loaded: isLiveSheetResult(data),
      };
      sharedSnapshot = { ...sharedSnapshot, 'park-3': entry };
      fetchedAtByProject['park-3'] = Date.now();
      return entry;
    }
  }

  return sharedSnapshot[key];
};

export const fetchAllProjectsAvailability = async (forceRefresh = false) => {
  await Promise.allSettled([
    fetchProjectByKey('park-1', forceRefresh),
    fetchProjectByKey('park-2', forceRefresh),
    fetchProjectByKey('park-3', forceRefresh),
  ]);
  return sharedSnapshot;
};

export const useProjectsAvailability = (targetProjectId = null) => {
  const [availability, setAvailability] = useState(() => sharedSnapshot);
  const [isLoading, setIsLoading] = useState(() => {
    if (targetProjectId) {
      return !sharedSnapshot[targetProjectId]?.loaded;
    }
    return !(sharedSnapshot['park-1']?.loaded && sharedSnapshot['park-2']?.loaded && sharedSnapshot['park-3']?.loaded);
  });

  useEffect(() => {
    let active = true;
    const keys = targetProjectId ? [targetProjectId] : ['park-1', 'park-2', 'park-3'];
    const sheetKeys = keys.filter((k) => INITIAL_PROJECTS_AVAILABILITY[k]?.hasSheet);

    if (sheetKeys.length === 0) {
      return undefined;
    }

    let remaining = sheetKeys.length;
    sheetKeys.forEach((key) => {
      fetchProjectByKey(key)
        .then((entry) => {
          if (!active || !entry) return;
          setAvailability((prev) => ({ ...prev, [key]: entry }));
        })
        .catch(() => {})
        .finally(() => {
          remaining -= 1;
          if (active && remaining <= 0) {
            setIsLoading(false);
          }
        });
    });

    return () => {
      active = false;
    };
  }, [targetProjectId]);

  return { availability, isLoading };
};
