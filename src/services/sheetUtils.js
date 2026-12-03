import Papa from 'papaparse';

export const DEFAULT_VALID_STATUSES = ['available', 'pre-leased', 'for-lease', 'sold'];

const sheetSourceMeta = new WeakMap();

export const isLiveSheetResult = (data) => Boolean(data && sheetSourceMeta.get(data)?.live);

export const createSheetPlotFetcher = ({
  url,
  cacheTtlMs = 15000,
  validStatuses = DEFAULT_VALID_STATUSES,
  fallbackData = null,
}) => {
  let cachedPlotData = null;
  let cachedAt = 0;
  let inFlightPromise = null;

  const resolveFallback = () => {
    const raw = typeof fallbackData === 'function' ? fallbackData() : (fallbackData || {});
    if (raw && typeof raw === 'object') {
      sheetSourceMeta.set(raw, { live: false });
    }
    return raw;
  };

  return (forceRefresh = false) => {
    const now = Date.now();
    if (!forceRefresh && cachedPlotData && now - cachedAt < cacheTtlMs) {
      return Promise.resolve(cachedPlotData);
    }
    if (!forceRefresh && inFlightPromise) {
      return inFlightPromise;
    }
    if (!url) {
      return Promise.resolve(resolveFallback());
    }

    inFlightPromise = new Promise((resolve, reject) => {
      Papa.parse(url, {
        download: true,
        header: true,
        transformHeader: (h) => h.trim().toLowerCase(),
        complete: (results) => {
          try {
            const plotData = {};

            results.data.forEach((row) => {
              if (!row.id || !row.id.trim()) return;

              const id = row.id.trim();
              const status = (row.status || 'available').toLowerCase().trim();
              const area = (row.area || 'N/A').trim();
              const owner = (row.owner || '').trim();
              const lessee = (row.lessee || '').trim();
              const monthlyRent = (row.monthlyrent || row.monthly_rent || '').trim();

              const finalStatus = validStatuses.includes(status) ? status : 'available';

              plotData[id] = {
                status: finalStatus,
                area,
                ...(owner && { owner }),
                ...(lessee && { lessee }),
                ...(monthlyRent && { monthlyRent }),
              };
            });

            if (Object.keys(plotData).length > 0) {
              sheetSourceMeta.set(plotData, { live: true });
              cachedPlotData = plotData;
              cachedAt = Date.now();
            }
            inFlightPromise = null;
            resolve(plotData);
          } catch (error) {
            console.error('Error parsing sheet data:', error);
            inFlightPromise = null;
            resolve(fallbackData ? resolveFallback() : {});
          }
        },
        error: (error) => {
          console.error('Error fetching Google Sheet:', error);
          inFlightPromise = null;
          if (fallbackData) {
            resolve(resolveFallback());
          } else {
            reject(error);
          }
        },
      });
    });

    return inFlightPromise;
  };
};
