// src/services/park3DataService.js
import { getPark3PlotMap } from '../data/park3PlotsData';
import { createSheetPlotFetcher } from './sheetUtils';

// Replace with published Google Sheet CSV URL when ready:
// e.g. File -> Share -> Publish to web -> Link -> CSV
export const PARK3_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTbpDHOEarWSXt8ip3w8XjlJIZ1PMG1IEqP8zPb8gXjNcYXFZQu0KwX_5w5ONIXYrBv77WeP1vCK6bi/pub?output=csv';

export const getPark3PlotData = createSheetPlotFetcher({
  url: PARK3_SHEET_URL,
  cacheTtlMs: 15000,
  fallbackData: getPark3PlotMap,
});

