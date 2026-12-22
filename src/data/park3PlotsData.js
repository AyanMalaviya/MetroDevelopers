// src/data/park3PlotsData.js
// Metro Industrial Park 3 — Bavla Rajoda Road (77 Units: 39 Industrial Plots + 38 Industrial Sheds)
// Units 24–47 (24 units) and 59–72 (14 units) are Industrial Sheds; remaining 39 units are Industrial Plots.
// Updated from official architectural schedule drawings (metro-industrial-park-3-area-table-1.png & table-2.png).
// Totals: 35,879.75 Plot + 100.62 Curve + 2,556.63 C.P = 38,537.00 SQ.MT Carpet + 11,219.03 Super (22.55%) = 49,756.03 SQ.MT (59,508.21 SQ.YD).

export const isPark3Shed = (id) => {
  const n = Number.parseInt(String(id), 10);
  return (n >= 24 && n <= 47) || (n >= 59 && n <= 72);
};

export const PARK3_SHED_COUNT = 38;
export const PARK3_PLOT_COUNT = 39;

export const PARK3_TOTAL_STATS = {
  plotAreaSqmt: 35879.75,
  curveAreaSqmt: 100.62,
  cpAreaSqmt: 2556.63,
  carpetSqmt: 38537.00,
  superPct: '22.55%',
  superSqmt: 11219.03,
  totalSqmt: 49756.03,
  totalSqyd: 59508.21,
  minSqyd: 297,
  maxSqyd: 2844,
  cp4Sqmt: 541.17,
};

const rawPark3Units = [
  { id: '1',  plotAreaSqmt: 1588.48, curveAreaSqmt: 0.00, cpAreaSqmt: 253.40, carpetSqmt: 1841.88, superPct: '22.55%', superSqmt: 536.21, totalSqmt: 2378.09, totalSqyd: 2844.20, area: '2844 YD', status: 'available' },
  { id: '2',  plotAreaSqmt:  773.69, curveAreaSqmt: 0.00, cpAreaSqmt: 116.45, carpetSqmt:  890.14, superPct: '22.55%', superSqmt: 259.14, totalSqmt: 1149.28, totalSqyd: 1374.54, area: '1375 YD', status: 'available' },
  { id: '3',  plotAreaSqmt:  773.69, curveAreaSqmt: 0.00, cpAreaSqmt: 116.45, carpetSqmt:  890.14, superPct: '22.55%', superSqmt: 259.14, totalSqmt: 1149.28, totalSqyd: 1374.54, area: '1375 YD', status: 'available' },
  { id: '4',  plotAreaSqmt:  765.96, curveAreaSqmt: 7.74, cpAreaSqmt: 116.45, carpetSqmt:  890.15, superPct: '22.55%', superSqmt: 259.14, totalSqmt: 1149.29, totalSqyd: 1374.56, area: '1375 YD', status: 'available' },
  { id: '5',  plotAreaSqmt:  875.96, curveAreaSqmt: 7.74, cpAreaSqmt: 133.00, carpetSqmt: 1016.70, superPct: '22.55%', superSqmt: 295.99, totalSqmt: 1312.69, totalSqyd: 1569.97, area: '1570 YD', status: 'available' },
  { id: '6',  plotAreaSqmt:  883.68, curveAreaSqmt: 0.00, cpAreaSqmt: 133.00, carpetSqmt: 1016.68, superPct: '22.55%', superSqmt: 295.98, totalSqmt: 1312.66, totalSqyd: 1569.94, area: '1570 YD', status: 'available' },
  { id: '7',  plotAreaSqmt:  883.68, curveAreaSqmt: 0.00, cpAreaSqmt: 133.00, carpetSqmt: 1016.68, superPct: '22.55%', superSqmt: 295.98, totalSqmt: 1312.66, totalSqyd: 1569.94, area: '1570 YD', status: 'available' },
  { id: '8',  plotAreaSqmt: 1097.00, curveAreaSqmt: 0.00, cpAreaSqmt: 141.88, carpetSqmt: 1238.88, superPct: '22.55%', superSqmt: 360.67, totalSqmt: 1599.55, totalSqyd: 1913.06, area: '1913 YD', status: 'available' },
  { id: '9',  plotAreaSqmt:  515.65, curveAreaSqmt: 0.00, cpAreaSqmt:  49.77, carpetSqmt:  565.42, superPct: '22.55%', superSqmt: 164.61, totalSqmt:  730.03, totalSqyd:  873.11, area: '873 YD',  status: 'available' },
  { id: '10', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '11', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '12', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '13', plotAreaSqmt:  524.77, curveAreaSqmt: 7.74, cpAreaSqmt:  45.00, carpetSqmt:  577.51, superPct: '22.55%', superSqmt: 168.13, totalSqmt:  745.64, totalSqyd:  891.78, area: '892 YD',  status: 'available' },
  { id: '14', plotAreaSqmt:  524.77, curveAreaSqmt: 7.74, cpAreaSqmt:  45.00, carpetSqmt:  577.51, superPct: '22.55%', superSqmt: 168.13, totalSqmt:  745.64, totalSqyd:  891.78, area: '892 YD',  status: 'available' },
  { id: '15', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '16', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '17', plotAreaSqmt:  532.50, curveAreaSqmt: 0.00, cpAreaSqmt:  45.00, carpetSqmt:  577.50, superPct: '22.55%', superSqmt: 168.12, totalSqmt:  745.62, totalSqyd:  891.77, area: '892 YD',  status: 'available' },
  { id: '18', plotAreaSqmt:  991.46, curveAreaSqmt: 0.00, cpAreaSqmt:  79.43, carpetSqmt: 1070.89, superPct: '22.55%', superSqmt: 311.76, totalSqmt: 1382.65, totalSqyd: 1653.65, area: '1654 YD', status: 'available' },
  { id: '19', plotAreaSqmt:  977.53, curveAreaSqmt: 0.00, cpAreaSqmt: 160.98, carpetSqmt: 1138.51, superPct: '22.55%', superSqmt: 331.45, totalSqmt: 1469.96, totalSqyd: 1758.07, area: '1758 YD', status: 'available' },
  { id: '20', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '21', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '22', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '23', plotAreaSqmt:  464.77, curveAreaSqmt: 7.74, cpAreaSqmt:  74.84, carpetSqmt:  547.35, superPct: '22.55%', superSqmt: 159.35, totalSqmt:  706.70, totalSqyd:  845.21, area: '845 YD',  status: 'available' },
  { id: '24', plotAreaSqmt:  184.63, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  192.37, superPct: '22.55%', superSqmt:  56.00, totalSqmt:  248.37, totalSqyd:  297.05, area: '297 YD',  status: 'available' },
  { id: '25', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '26', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '27', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '28', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '29', plotAreaSqmt:  234.04, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  234.04, superPct: '22.55%', superSqmt:  68.13, totalSqmt:  302.17, totalSqyd:  361.40, area: '361 YD',  status: 'available' },
  { id: '30', plotAreaSqmt:  272.34, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  272.34, superPct: '22.55%', superSqmt:  79.28, totalSqmt:  351.62, totalSqyd:  420.54, area: '421 YD',  status: 'available' },
  { id: '31', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '32', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '33', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '34', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '35', plotAreaSqmt:  184.63, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  192.37, superPct: '22.55%', superSqmt:  56.00, totalSqmt:  248.37, totalSqyd:  297.05, area: '297 YD',  status: 'available' },
  { id: '36', plotAreaSqmt:  184.63, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  192.37, superPct: '22.55%', superSqmt:  56.00, totalSqmt:  248.37, totalSqyd:  297.05, area: '297 YD',  status: 'available' },
  { id: '37', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '38', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '39', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '40', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '41', plotAreaSqmt:  332.13, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  332.13, superPct: '22.55%', superSqmt:  96.69, totalSqmt:  428.82, totalSqyd:  512.87, area: '513 YD',  status: 'available' },
  { id: '42', plotAreaSqmt:  370.62, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  370.62, superPct: '22.55%', superSqmt: 107.90, totalSqmt:  478.52, totalSqyd:  572.31, area: '572 YD',  status: 'available' },
  { id: '43', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '44', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '45', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '46', plotAreaSqmt:  192.76, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  192.76, superPct: '22.55%', superSqmt:  56.12, totalSqmt:  248.88, totalSqyd:  297.66, area: '298 YD',  status: 'available' },
  { id: '47', plotAreaSqmt:  184.63, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  192.37, superPct: '22.55%', superSqmt:  56.00, totalSqmt:  248.37, totalSqyd:  297.05, area: '297 YD',  status: 'available' },
  { id: '48', plotAreaSqmt:  464.77, curveAreaSqmt: 7.74, cpAreaSqmt:  74.84, carpetSqmt:  547.35, superPct: '22.55%', superSqmt: 159.35, totalSqmt:  706.70, totalSqyd:  845.21, area: '845 YD',  status: 'available' },
  { id: '49', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '50', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '51', plotAreaSqmt:  472.50, curveAreaSqmt: 0.00, cpAreaSqmt:  74.84, carpetSqmt:  547.34, superPct: '22.55%', superSqmt: 159.34, totalSqmt:  706.68, totalSqyd:  845.19, area: '845 YD',  status: 'available' },
  { id: '52', plotAreaSqmt: 1108.27, curveAreaSqmt: 0.00, cpAreaSqmt: 164.10, carpetSqmt: 1272.37, superPct: '22.55%', superSqmt: 370.42, totalSqmt: 1642.79, totalSqyd: 1964.77, area: '1965 YD', status: 'available' },
  { id: '53', plotAreaSqmt: 1127.28, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt: 1127.28, superPct: '22.55%', superSqmt: 328.18, totalSqmt: 1455.46, totalSqyd: 1740.73, area: '1741 YD', status: 'available' },
  { id: '54', plotAreaSqmt:  517.29, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  517.29, superPct: '22.55%', superSqmt: 150.60, totalSqmt:  667.89, totalSqyd:  798.79, area: '799 YD',  status: 'available' },
  { id: '55', plotAreaSqmt:  528.78, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  528.78, superPct: '22.55%', superSqmt: 153.94, totalSqmt:  682.72, totalSqyd:  816.53, area: '817 YD',  status: 'available' },
  { id: '56', plotAreaSqmt:  540.27, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  540.27, superPct: '22.55%', superSqmt: 157.29, totalSqmt:  697.56, totalSqyd:  834.28, area: '834 YD',  status: 'available' },
  { id: '57', plotAreaSqmt:  551.77, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  551.77, superPct: '22.55%', superSqmt: 160.63, totalSqmt:  712.40, totalSqyd:  852.03, area: '852 YD',  status: 'available' },
  { id: '58', plotAreaSqmt:  555.53, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  563.27, superPct: '22.55%', superSqmt: 163.98, totalSqmt:  727.25, totalSqyd:  869.79, area: '870 YD',  status: 'available' },
  { id: '59', plotAreaSqmt:  225.12, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  232.86, superPct: '22.55%', superSqmt:  67.79, totalSqmt:  300.65, totalSqyd:  359.58, area: '360 YD',  status: 'available' },
  { id: '60', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '61', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '62', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '63', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '64', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '65', plotAreaSqmt:  280.02, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  280.02, superPct: '22.55%', superSqmt:  81.52, totalSqmt:  361.54, totalSqyd:  432.40, area: '432 YD',  status: 'available' },
  { id: '66', plotAreaSqmt:  332.02, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  332.02, superPct: '22.55%', superSqmt:  96.66, totalSqmt:  428.68, totalSqyd:  512.70, area: '513 YD',  status: 'available' },
  { id: '67', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '68', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '69', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '70', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '71', plotAreaSqmt:  225.10, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  225.10, superPct: '22.55%', superSqmt:  65.53, totalSqmt:  290.63, totalSqyd:  347.60, area: '348 YD',  status: 'available' },
  { id: '72', plotAreaSqmt:  225.12, curveAreaSqmt: 7.74, cpAreaSqmt:   0.00, carpetSqmt:  232.86, superPct: '22.55%', superSqmt:  67.79, totalSqmt:  300.65, totalSqyd:  359.58, area: '360 YD',  status: 'available' },
  { id: '73', plotAreaSqmt: 1180.30, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt: 1180.30, superPct: '22.55%', superSqmt: 343.61, totalSqmt: 1523.91, totalSqyd: 1822.60, area: '1823 YD', status: 'available' },
  { id: '74', plotAreaSqmt:  830.44, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  830.44, superPct: '22.55%', superSqmt: 241.76, totalSqmt: 1072.20, totalSqyd: 1282.35, area: '1282 YD', status: 'available' },
  { id: '75', plotAreaSqmt:  814.83, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  814.83, superPct: '22.55%', superSqmt: 237.22, totalSqmt: 1052.05, totalSqyd: 1258.25, area: '1258 YD', status: 'available' },
  { id: '76', plotAreaSqmt:  799.51, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  799.51, superPct: '22.55%', superSqmt: 232.76, totalSqmt: 1032.27, totalSqyd: 1234.59, area: '1235 YD', status: 'available' },
  { id: '77', plotAreaSqmt:  844.53, curveAreaSqmt: 0.00, cpAreaSqmt:   0.00, carpetSqmt:  844.53, superPct: '22.55%', superSqmt: 245.86, totalSqmt: 1090.39, totalSqyd: 1304.11, area: '1304 YD', status: 'available' },
];

export const park3Plots = rawPark3Units.map((unit) => ({
  ...unit,
  unitType: isPark3Shed(unit.id) ? 'shed' : 'plot',
}));

export const getPark3PlotMap = () => {
  const map = {};
  park3Plots.forEach((p) => {
    map[p.id] = {
      status: p.status,
      area: p.area,
      totalSqmt: p.totalSqmt,
      totalSqyd: p.totalSqyd,
      unitType: p.unitType,
    };
  });
  return map;
};
