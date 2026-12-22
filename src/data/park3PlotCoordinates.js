// src/data/park3PlotCoordinates.js
// Exact coordinates mapped to 1200x849 master layout site plan (ratio matching 14042x9934 drawing)
import { park3Plots, isPark3Shed } from './park3PlotsData';

const centerMap = {
  '1':  { x: 870, y: 587 },
  '2':  { x: 871, y: 502 },
  '3':  { x: 871, y: 453 },
  '4':  { x: 870, y: 404 },
  '5':  { x: 870, y: 315 },
  '6':  { x: 870, y: 258 },
  '7':  { x: 870, y: 200 },
  '8':  { x: 877, y: 130 },
  '9':  { x: 717, y: 143 },
  '10': { x: 719, y: 186 },
  '11': { x: 718, y: 231 },
  '12': { x: 718, y: 276 },
  '13': { x: 719, y: 321 },
  '14': { x: 719, y: 403 },
  '15': { x: 718, y: 448 },
  '16': { x: 718, y: 493 },
  '17': { x: 718, y: 537 },
  '18': { x: 719, y: 590 },
  '19': { x: 591, y: 590 },
  '20': { x: 590, y: 538 },
  '21': { x: 589, y: 493 },
  '22': { x: 590, y: 448 },
  '23': { x: 590, y: 403 },
  '24': { x: 614, y: 326 },
  '25': { x: 614, y: 290 },
  '26': { x: 614, y: 254 },
  '27': { x: 613, y: 217 },
  '28': { x: 614, y: 182 },
  '29': { x: 614, y: 135 },
  '30': { x: 565, y: 140 },
  '31': { x: 565, y: 182 },
  '32': { x: 565, y: 218 },
  '33': { x: 566, y: 254 },
  '34': { x: 566, y: 290 },
  '35': { x: 567, y: 325 },
  '36': { x: 490, y: 325 },
  '37': { x: 490, y: 290 },
  '38': { x: 491, y: 254 },
  '39': { x: 491, y: 218 },
  '40': { x: 491, y: 182 },
  '41': { x: 490, y: 136 },
  '42': { x: 443, y: 134 },
  '43': { x: 443, y: 182 },
  '44': { x: 443, y: 218 },
  '45': { x: 443, y: 254 },
  '46': { x: 443, y: 290 },
  '47': { x: 444, y: 325 },
  '48': { x: 467, y: 403 },
  '49': { x: 467, y: 448 },
  '50': { x: 467, y: 492 },
  '51': { x: 465, y: 538 },
  '52': { x: 467, y: 600 },
  '53': { x: 340, y: 655 },
  '54': { x: 341, y: 582 },
  '55': { x: 339, y: 537 },
  '56': { x: 338, y: 492 },
  '57': { x: 337, y: 447 },
  '58': { x: 335, y: 403 },
  '59': { x: 363, y: 326 },
  '60': { x: 362, y: 290 },
  '61': { x: 362, y: 255 },
  '62': { x: 361, y: 218 },
  '63': { x: 363, y: 182 },
  '64': { x: 362, y: 146 },
  '65': { x: 362, y: 111 },
  '66': { x: 302, y: 108 },
  '67': { x: 302, y: 146 },
  '68': { x: 302, y: 182 },
  '69': { x: 302, y: 218 },
  '70': { x: 303, y: 254 },
  '71': { x: 303, y: 290 },
  '72': { x: 304, y: 326 },
  '73': { x: 180, y: 356 },
  '74': { x: 180, y: 297 },
  '75': { x: 182, y: 243 },
  '76': { x: 183, y: 190 },
  '77': { x: 182, y: 143 },
};

export const park3PlotCoordinates = {};

park3Plots.forEach((plot) => {
  const pid = String(plot.id);
  const shed = isPark3Shed(pid);
  park3PlotCoordinates[pid] = {
    ...plot,
    unitType: shed ? 'shed' : 'plot',
    name: `${shed ? 'Shed' : 'Plot'} ${pid}`,
    center: centerMap[pid] || { x: 0, y: 0 },
    plot_area_sqmt: plot.plotAreaSqmt,
    curve_area_sqmt: plot.curveAreaSqmt,
    cp_area_sqmt: plot.cpAreaSqmt,
    carpet_sqmt: plot.carpetSqmt,
    super_sqmt: plot.superSqmt,
    total_sqmt: plot.totalSqmt,
    total_sqyd: plot.totalSqyd,
    super_pct: plot.superPct,
  };
});

export const getPark3PlotCenter = (plotNumber) => {
  return park3PlotCoordinates[String(plotNumber)]?.center || { x: 0, y: 0 };
};

export const getPark3PlotsBySection = (section) => {
  return Object.entries(park3PlotCoordinates)
    .filter(([, data]) => data.section === section)
    .map(([number, data]) => ({ number, ...data }));
};
