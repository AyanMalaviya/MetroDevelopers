// src/data/estatePlotCoordinates.js
import { estatePlotsSchedule, estateTotalStats } from './estatePlotsData';

// Centers calibrated to public/images/P2-06-12-2026-Model.jpg (scaled to 1132x800 viewport)
const centerMap = {
  1:  { x: 665, y: 234 },
  2:  { x: 512, y: 184 },
  3:  { x: 540, y: 266 },
  4:  { x: 630, y: 279 },
  5:  { x: 626, y: 325 },
  6:  { x: 539, y: 313 },
  7:  { x: 537, y: 360 },
  8:  { x: 623, y: 372 },
  9:  { x: 648, y: 449 },
  10: { x: 511, y: 405 },
  11: { x: 447, y: 398 },
  12: { x: 405, y: 398 },
  13: { x: 362, y: 396 },
  14: { x: 314, y: 393 },
  15: { x: 138, y: 519 },
  16: { x: 193, y: 520 },
  17: { x: 248, y: 521 },
  18: { x: 303, y: 522 },
  19: { x: 359, y: 523 },
  20: { x: 375, y: 558 },
  21: { x: 446, y: 620 },
  22: { x: 442, y: 565 },
  23: { x: 444, y: 527 },
};

export const estatePlotCoordinates = {};

estatePlotsSchedule.forEach((plot) => {
  estatePlotCoordinates[String(plot.plotNo)] = {
    name: `Plot ${plot.plotNo}`,
    area: `${plot.totalPlotAreaSqYd.toFixed(2)} YD`,
    section: plot.section,
    center: centerMap[plot.plotNo] || { x: 0, y: 0 },
    ...plot,
  };
});

export const getEstatePlotCenter = (plotNumber) => {
  return estatePlotCoordinates[plotNumber]?.center || { x: 0, y: 0 };
};

export const getEstatePlotsBySection = (section) => {
  return Object.entries(estatePlotCoordinates)
    .filter(([_, data]) => data.section === section)
    .map(([number, data]) => ({ number, ...data }));
};

export const estateSections = {
  A: { name: "Block A (Plots 1-8)",   color: "#3B82F6", plots: 8 },
  B: { name: "Block B (Plots 9-16)",  color: "#8B5CF6", plots: 8 },
  C: { name: "Block C (Plots 17-23)", color: "#10B981", plots: 7 }
};

export { estatePlotsSchedule, estateTotalStats };
