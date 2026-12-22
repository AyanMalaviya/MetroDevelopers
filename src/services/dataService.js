// src/services/dataService.js
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSlkFBTES7Dt-Qe6ocFozJNhckRwVPHfFE4g0rv4EuFyDsoN6zk3NUwqa8sVVA2s4GhXADDYnCOiSKm/pub?gid=0&single=true&output=csv';

import Papa from 'papaparse';
import { getEstatePlotData } from './estateDataService';
import { getPark3PlotData } from './park3DataService';
import { plotCoordinates } from '../data/plotcoordinates';
import { estatePlotCoordinates } from '../data/estatePlotCoordinates';
import { park3PlotCoordinates } from '../data/park3PlotCoordinates';
import { isPark3Shed } from '../data/park3PlotsData';
import { sqMtToSqYd } from '../utils/areaConversions';

const CACHE_TTL_MS = 15000;
let cachedPlotData = null;
let cachedAt = 0;
let inFlightPromise = null;

export const getPlotData = (forceRefresh = false) => {
  const now = Date.now();
  if (!forceRefresh && cachedPlotData && now - cachedAt < CACHE_TTL_MS) {
    return Promise.resolve(cachedPlotData);
  }
  if (!forceRefresh && inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = new Promise((resolve, reject) => {
    Papa.parse(SHEET_URL, {
      download: true,
      header: true,
      transformHeader: (h) => h.trim().toLowerCase(),
      complete: (results) => {
        try {
          const plotData = {};

          results.data.forEach(row => {
            if (!row.id || !row.id.trim()) return;

            const id          = row.id.trim();
            const status      = (row.status || 'available').toLowerCase().trim();
            const area        = (row.area   || 'N/A').trim();
            const owner       = (row.owner  || '').trim();
            const lessee      = (row.lessee || '').trim();
            const monthlyRent = (row.monthlyrent || row.monthly_rent || '').trim();

            const validStatuses = ['available', 'pre-leased', 'for-lease', 'sold'];
            const finalStatus   = validStatuses.includes(status) ? status : 'available';

            plotData[id] = {
              status: finalStatus,
              area,
              ...(owner       && { owner }),
              ...(lessee      && { lessee }),
              ...(monthlyRent && { monthlyRent }),
            };
          });

          if (Object.keys(plotData).length > 0) {
            cachedPlotData = plotData;
            cachedAt = Date.now();
          }
          inFlightPromise = null;
          resolve(plotData);
        } catch (error) {
          console.error('Error parsing sheet data:', error);
          inFlightPromise = null;
          resolve({});
        }
      },
      error: (error) => {
        console.error('Error fetching Google Sheet:', error);
        inFlightPromise = null;
        reject(error);
      }
    });
  });

  return inFlightPromise;
};

export const parseAreaToSqYd = (areaString) => {
  if (!areaString || areaString === 'LARGE' || areaString === 'N/A') return null;
  const match = areaString.match(/([0-9.]+)\s*(YD|FT)?/i);
  if (!match) return null;
  const value = parseFloat(match[1]);
  const unit  = match[2] ? match[2].toUpperCase() : 'YD';
  return unit === 'FT' ? value / 9 : value;
};

export const calculateMultiplePlotArea = async (plotInput) => {
  const plotData = await getPlotData();

  let plotIds = [];
  if (Array.isArray(plotInput)) {
    plotIds = plotInput;
  } else if (typeof plotInput === 'string') {
    const cleaned = plotInput.toLowerCase().replace(/p/g, ' ').trim();
    plotIds = cleaned.split(/[,\s]+/).filter(id => id && /^\d+$/.test(id));
  }

  let totalSqYd = 0;
  const validPlots   = [];
  const invalidPlots = [];

  plotIds.forEach(id => {
    const plot = plotData[id];
    if (plot?.area) {
      const sqYd = parseAreaToSqYd(plot.area);
      if (sqYd !== null) {
        totalSqYd += sqYd;
        validPlots.push({
          id, area: plot.area, sqYd,
          sqFt:        Math.round(sqYd * 9 * 100) / 100,
          status:      plot.status,
          owner:       plot.owner       || null,
          lessee:      plot.lessee      || null,
          monthlyRent: plot.monthlyRent || null,
        });
      } else {
        invalidPlots.push({ id, reason: 'LARGE or unmeasured plot' });
      }
    } else {
      invalidPlots.push({ id, reason: 'Plot not found' });
    }
  });

  return {
    totalSqYd:   Math.round(totalSqYd * 100) / 100,
    totalSqFt:   Math.round(totalSqYd * 9 * 100) / 100,
    plotCount:   validPlots.length,
    validPlots,
    invalidPlots,
  };
};

const CAMPUS_META = {
  'park-1': { label: 'MIP 1 · Ready Sheds',    rangeHint: '1–63' },
  'park-2': { label: 'MIP 2 · Industrial Plots', rangeHint: '1–23' },
  'park-3': { label: 'MIP 3 · Plots & Sheds',  rangeHint: '1–77' },
};

/**
 * Resolve comma/space-separated unit numbers across MIP 1, MIP 2, or MIP 3
 * using live Google Sheet areas with static architectural schedule fallback.
 */
export const calculateCampusPlotArea = async (parkId = 'park-1', unitInput = '') => {
  const rawList = Array.isArray(unitInput)
    ? unitInput
    : String(unitInput || '').replace(/#/g, ' ').split(/[,\s]+/);
  const unitIds = rawList.map((s) => s.trim()).filter((id) => /^\d+$/.test(id));

  let liveMap = {};
  if (parkId === 'park-1') {
    liveMap = await getPlotData().catch(() => ({}));
  } else if (parkId === 'park-2') {
    liveMap = await getEstatePlotData().catch(() => ({}));
  } else if (parkId === 'park-3') {
    liveMap = await getPark3PlotData().catch(() => ({}));
  }

  let totalSqYd = 0;
  const validPlots = [];
  const invalidPlots = [];

  unitIds.forEach((id) => {
    const live = liveMap[id];
    let unitLabel = `Unit #${id}`;
    let areaText = live?.area || null;
    let sqYd = parseAreaToSqYd(areaText);

    if (parkId === 'park-1') {
      unitLabel = `Shed #${id}`;
      const staticEntry = plotCoordinates[id];
      if (!staticEntry && !live) {
        invalidPlots.push({ id, reason: 'Not in MIP 1 (1–63)' });
        return;
      }
      if (sqYd === null && staticEntry?.area) {
        areaText = staticEntry.area;
        sqYd = parseAreaToSqYd(areaText);
      }
    } else if (parkId === 'park-2') {
      unitLabel = `Plot #${id}`;
      const staticEntry = estatePlotCoordinates[id];
      if (!staticEntry && !live) {
        invalidPlots.push({ id, reason: 'Not in MIP 2 (1–23)' });
        return;
      }
      if (sqYd === null && staticEntry) {
        areaText = staticEntry.area || `${staticEntry.totalPlotAreaSqYd?.toFixed(2)} YD`;
        sqYd = staticEntry.totalPlotAreaSqYd ?? parseAreaToSqYd(areaText);
      }
    } else if (parkId === 'park-3') {
      unitLabel = isPark3Shed(id) ? `Shed #${id}` : `Plot #${id}`;
      const staticEntry = park3PlotCoordinates[id];
      if (!staticEntry && !live) {
        invalidPlots.push({ id, reason: 'Not in MIP 3 (1–77)' });
        return;
      }
      if (staticEntry) {
        areaText = staticEntry.totalSqyd ? `${staticEntry.totalSqyd.toFixed(2)} YD` : staticEntry.area;
        sqYd = staticEntry.totalSqyd ?? parseAreaToSqYd(areaText) ?? (staticEntry.totalSqmt ? sqMtToSqYd(staticEntry.totalSqmt) : null);
      }
    }

    if (sqYd !== null && Number.isFinite(sqYd) && sqYd > 0) {
      totalSqYd += sqYd;
      validPlots.push({
        id,
        unitLabel,
        area: areaText || `${sqYd.toFixed(2)} YD`,
        sqYd: Math.round(sqYd * 100) / 100,
        sqFt: Math.round(sqYd * 9 * 100) / 100,
        status: live?.status || 'available',
      });
    } else {
      invalidPlots.push({ id, reason: 'Unmeasured unit area' });
    }
  });

  const roundedSqYd = Math.round(totalSqYd * 100) / 100;
  return {
    parkId,
    parkLabel: CAMPUS_META[parkId]?.label || parkId,
    totalSqYd: roundedSqYd,
    totalSqFt: Math.round(roundedSqYd * 9 * 100) / 100,
    totalSqMt: Math.round(roundedSqYd * 0.83612736 * 100) / 100,
    plotCount: validPlots.length,
    validPlots,
    invalidPlots,
  };
};