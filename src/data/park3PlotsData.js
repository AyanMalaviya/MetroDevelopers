// src/data/park3PlotsData.js
// Metro Industrial Park 3 — Bavla Rajoda Road (77 Units: 39 Industrial Plots + 38 Industrial Sheds)
// Units 24–47 (24 units) and 59–72 (14 units) are Industrial Sheds; remaining 39 units are BYOS Industrial Plots.
// Data extracted from official architectural schedule drawings (Tables 1 & 2)

export const isPark3Shed = (id) => {
  const n = Number.parseInt(String(id), 10);
  return (n >= 24 && n <= 47) || (n >= 59 && n <= 72);
};

export const PARK3_SHED_COUNT = 38;
export const PARK3_PLOT_COUNT = 39;

const rawPark3Units = [
  { id: '1',  carpetSqmt: 1841.84, superPct: '23.39%', totalSqmt: 2404.41, area: '2876 YD', status: 'available' },
  { id: '2',  carpetSqmt: 890.16,  superPct: '23.39%', totalSqmt: 1162.05, area: '1390 YD', status: 'available' },
  { id: '3',  carpetSqmt: 890.16,  superPct: '23.39%', totalSqmt: 1162.05, area: '1390 YD', status: 'available' },
  { id: '4',  carpetSqmt: 890.64,  superPct: '23.39%', totalSqmt: 1162.68, area: '1391 YD', status: 'available' },
  { id: '5',  carpetSqmt: 1016.69, superPct: '23.39%', totalSqmt: 1327.23, area: '1587 YD', status: 'available' },
  { id: '6',  carpetSqmt: 1016.67, superPct: '23.39%', totalSqmt: 1327.20, area: '1587 YD', status: 'available' },
  { id: '7',  carpetSqmt: 1016.67, superPct: '23.39%', totalSqmt: 1327.20, area: '1587 YD', status: 'available' },
  { id: '8',  carpetSqmt: 1239.43, superPct: '23.39%', totalSqmt: 1618.00, area: '1935 YD', status: 'available' },
  { id: '9',  carpetSqmt: 565.99,  superPct: '23.39%', totalSqmt: 738.87,  area: '884 YD',  status: 'available' },
  { id: '10', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '11', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '12', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '13', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '14', carpetSqmt: 877.50,  superPct: '23.39%', totalSqmt: 1145.52, area: '1370 YD', status: 'available' },
  { id: '15', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '16', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '17', carpetSqmt: 577.50,  superPct: '23.39%', totalSqmt: 753.89,  area: '902 YD',  status: 'available' },
  { id: '18', carpetSqmt: 1071.06, superPct: '23.39%', totalSqmt: 1398.21, area: '1672 YD', status: 'available' },
  { id: '19', carpetSqmt: 1138.51, superPct: '23.39%', totalSqmt: 1486.26, area: '1778 YD', status: 'available' },
  { id: '20', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '21', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '22', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '23', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '24', carpetSqmt: 192.36,  superPct: '23.39%', totalSqmt: 251.11,  area: '300 YD',  status: 'available' },
  { id: '25', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '26', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '27', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '28', carpetSqmt: 193.43,  superPct: '23.39%', totalSqmt: 252.51,  area: '302 YD',  status: 'available' },
  { id: '29', carpetSqmt: 224.97,  superPct: '23.39%', totalSqmt: 293.69,  area: '351 YD',  status: 'available' },
  { id: '30', carpetSqmt: 252.47,  superPct: '23.39%', totalSqmt: 329.58,  area: '394 YD',  status: 'available' },
  { id: '31', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '32', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '33', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '34', carpetSqmt: 193.76,  superPct: '23.39%', totalSqmt: 252.94,  area: '303 YD',  status: 'available' },
  { id: '35', carpetSqmt: 192.53,  superPct: '23.39%', totalSqmt: 251.34,  area: '301 YD',  status: 'available' },
  { id: '36', carpetSqmt: 192.65,  superPct: '23.39%', totalSqmt: 251.49,  area: '301 YD',  status: 'available' },
  { id: '37', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '38', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '39', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '40', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '41', carpetSqmt: 295.47,  superPct: '23.39%', totalSqmt: 385.72,  area: '461 YD',  status: 'available' },
  { id: '42', carpetSqmt: 323.13,  superPct: '23.39%', totalSqmt: 421.83,  area: '505 YD',  status: 'available' },
  { id: '43', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '44', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '45', carpetSqmt: 192.43,  superPct: '23.39%', totalSqmt: 251.21,  area: '300 YD',  status: 'available' },
  { id: '46', carpetSqmt: 192.76,  superPct: '23.39%', totalSqmt: 251.64,  area: '301 YD',  status: 'available' },
  { id: '47', carpetSqmt: 192.64,  superPct: '23.39%', totalSqmt: 251.48,  area: '301 YD',  status: 'available' },
  { id: '48', carpetSqmt: 547.18,  superPct: '23.39%', totalSqmt: 714.31,  area: '854 YD',  status: 'available' },
  { id: '49', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '50', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '51', carpetSqmt: 547.34,  superPct: '23.39%', totalSqmt: 714.52,  area: '855 YD',  status: 'available' },
  { id: '52', carpetSqmt: 1272.03, superPct: '23.39%', totalSqmt: 1660.56, area: '1986 YD', status: 'available' },
  { id: '53', carpetSqmt: 1087.75, superPct: '23.39%', totalSqmt: 1419.99, area: '1698 YD', status: 'available' },
  { id: '54', carpetSqmt: 507.22,  superPct: '23.39%', totalSqmt: 662.15,  area: '792 YD',  status: 'available' },
  { id: '55', carpetSqmt: 521.17,  superPct: '23.39%', totalSqmt: 680.36,  area: '814 YD',  status: 'available' },
  { id: '56', carpetSqmt: 535.12,  superPct: '23.39%', totalSqmt: 698.57,  area: '835 YD',  status: 'available' },
  { id: '57', carpetSqmt: 549.07,  superPct: '23.39%', totalSqmt: 716.78,  area: '857 YD',  status: 'available' },
  { id: '58', carpetSqmt: 563.03,  superPct: '23.39%', totalSqmt: 735.00,  area: '879 YD',  status: 'available' },
  { id: '59', carpetSqmt: 239.78,  superPct: '23.39%', totalSqmt: 313.02,  area: '374 YD',  status: 'available' },
  { id: '60', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '61', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '62', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '63', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '64', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '65', carpetSqmt: 218.73,  superPct: '23.39%', totalSqmt: 285.54,  area: '342 YD',  status: 'available' },
  { id: '66', carpetSqmt: 261.13,  superPct: '23.39%', totalSqmt: 340.89,  area: '408 YD',  status: 'available' },
  { id: '67', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '68', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '69', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '70', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '71', carpetSqmt: 239.77,  superPct: '23.39%', totalSqmt: 313.01,  area: '374 YD',  status: 'available' },
  { id: '72', carpetSqmt: 239.78,  superPct: '23.39%', totalSqmt: 313.02,  area: '374 YD',  status: 'available' },
  { id: '73', carpetSqmt: 823.55,  superPct: '23.39%', totalSqmt: 1075.10, area: '1286 YD', status: 'available' },
  { id: '74', carpetSqmt: 790.88,  superPct: '23.39%', totalSqmt: 1032.45, area: '1235 YD', status: 'available' },
  { id: '75', carpetSqmt: 774.81,  superPct: '23.39%', totalSqmt: 1011.47, area: '1210 YD', status: 'available' },
  { id: '76', carpetSqmt: 758.75,  superPct: '23.39%', totalSqmt: 990.50,  area: '1185 YD', status: 'available' },
  { id: '77', carpetSqmt: 747.69,  superPct: '23.39%', totalSqmt: 976.08,  area: '1167 YD', status: 'available' },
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
      unitType: p.unitType,
    };
  });
  return map;
};

