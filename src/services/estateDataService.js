import { createSheetPlotFetcher } from './sheetUtils';

const ESTATE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRMFIwhTgrZBQuo-TLTJ8fL2Td39uPSsd0LWWbQmjbCRyWn9zuz_mOY45Y32NmKCV18nCnmOcfsom2M/pub?gid=0&single=true&output=csv';

export const getEstatePlotData = createSheetPlotFetcher({
  url: ESTATE_SHEET_URL,
  cacheTtlMs: 15000,
});

export const parseAreaToSqYd = (areaString) => {
  if (!areaString || areaString === 'LARGE' || areaString === 'N/A') return null;
  const match = areaString.match(/([0-9.]+)\s*(YD|FT)?/i);
  if (!match) return null;
  const value = parseFloat(match[1]);
  const unit = match[2] ? match[2].toUpperCase() : 'YD';
  return unit === 'FT' ? value / 9 : value;
};