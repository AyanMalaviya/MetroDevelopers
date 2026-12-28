// src/services/notificationService.js
import Papa from 'papaparse';
import { MIP1_LEASE_PROMO } from '../data/leasePromo';

/**
 * Optional Google Sheets CSV URL allowing directors to publish, order, update,
 * and delete live website notifications directly from Google Sheets (with Google
 * Account edit access as built-in admin auth — identical to live availability maps).
 *
 * Supported CSV columns (case-insensitive, spaces or underscores):
 *   id | order | title | message | alert_line | subtext | link | cta | badge | park | active | expires_at
 *
 * - Add a row with active=TRUE  -> pushes a new notification & updates the bell list.
 * - Edit title/message/alert_line -> updates live for visitors within 60s (or refocus).
 * - Set active=FALSE or delete row -> removes the notification automatically.
 * - `alert_line` column -> controls the running top ticker line.
 */
const NOTIFICATIONS_SHEET_CSV_URL =
  import.meta.env.VITE_NOTIFICATIONS_SHEET_CSV_URL || '';

const CACHE_TTL_MS = 60 * 1000;
let cachedFeed = null;
let cachedAt = 0;

const formatDisplayDate = (rawValue, fallback = MIP1_LEASE_PROMO.updatedDate) => {
  const s = String(rawValue || '').trim();
  if (!s) return fallback;

  // Match DD/MM or D/M or DD-MM or DD/MM/YYYY
  const dmyMatch = s.match(/^(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?$/);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
    }
  }

  // Match YYYY-MM-DD (ISO date)
  const isoMatch = s.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})/);
  if (isoMatch) {
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
    }
  }

  const parsedMs = Date.parse(s);
  if (Number.isFinite(parsedMs)) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: '2-digit',
    }).formatToParts(new Date(parsedMs));
    const dd = parts.find((p) => p.type === 'day')?.value;
    const mm = parts.find((p) => p.type === 'month')?.value;
    if (dd && mm) return `${dd}/${mm}`;
  }

  return fallback;
};

export const DEFAULT_ANNOUNCEMENT = {
  id: MIP1_LEASE_PROMO.id,
  order: 1,
  parkCode: MIP1_LEASE_PROMO.parkCode,
  parkName: MIP1_LEASE_PROMO.parkName,
  location: MIP1_LEASE_PROMO.location,
  title: MIP1_LEASE_PROMO.toastTitle,
  message: MIP1_LEASE_PROMO.toastDescription,
  browserTitle: MIP1_LEASE_PROMO.browserTitle,
  browserBody: MIP1_LEASE_PROMO.browserBody,
  alertLine: MIP1_LEASE_PROMO.tickerHeadline,
  tickerHeadline: MIP1_LEASE_PROMO.tickerHeadline,
  tickerSub: MIP1_LEASE_PROMO.tickerSub,
  ctaLabel: MIP1_LEASE_PROMO.ctaLabel,
  ctaLabelShort: MIP1_LEASE_PROMO.ctaLabelShort,
  link: MIP1_LEASE_PROMO.highlightUrl,
  badgeLabel: MIP1_LEASE_PROMO.badgeLabel,
  displayDate: MIP1_LEASE_PROMO.updatedDate,
  hasExplicitAlertLine: true,
  source: 'static',
};

export const DEFAULT_FEED = {
  notifications: [DEFAULT_ANNOUNCEMENT],
  primary: DEFAULT_ANNOUNCEMENT,
  alertLineItem: DEFAULT_ANNOUNCEMENT,
  source: 'static',
};

const isRowActive = (row) => {
  const activeVal = String(row.active ?? 'true').trim().toLowerCase();
  if (['false', '0', 'no', 'off', 'inactive', 'deleted'].includes(activeVal)) {
    return false;
  }
  const expiresAt = String(row.expires_at || row.expiresat || '').trim();
  if (expiresAt) {
    const expiryMs = Date.parse(expiresAt);
    if (Number.isFinite(expiryMs) && Date.now() > expiryMs) {
      return false;
    }
  }
  return true;
};

const normalizeSheetRow = (row, rowIndex) => {
  const title = String(row.title || '').trim();
  const message = String(row.message || '').trim();
  const explicitAlertLine = String(row.alert_line || row.alertline || row.headline || '').trim();

  if (!title && !message && !explicitAlertLine) return null;

  const rawOrder = Number(row.order ?? row.priority ?? rowIndex + 1);
  const order = Number.isFinite(rawOrder) ? rawOrder : rowIndex + 1;
  const link = String(row.link || MIP1_LEASE_PROMO.highlightUrl).trim();
  const ctaLabel = String(row.cta || MIP1_LEASE_PROMO.ctaLabel).trim();
  const effectiveTitle = title || explicitAlertLine || MIP1_LEASE_PROMO.toastTitle;
  const effectiveMessage = message || explicitAlertLine || MIP1_LEASE_PROMO.toastDescription;
  const idSeed = String(row.id || `${effectiveTitle}-${effectiveMessage}-${explicitAlertLine}`).trim();
  const rawDate = row.date || row.updated_at || row.updatedat || row.update_date || '';

  return {
    id: idSeed.slice(0, 100),
    order,
    parkCode: String(row.park || row.code || MIP1_LEASE_PROMO.parkCode).trim(),
    parkName: String(row.park_name || MIP1_LEASE_PROMO.parkName).trim(),
    location: String(row.location || MIP1_LEASE_PROMO.location).trim(),
    title: effectiveTitle,
    message: effectiveMessage,
    browserTitle: effectiveTitle,
    browserBody: effectiveMessage,
    alertLine: explicitAlertLine || effectiveTitle,
    tickerHeadline: explicitAlertLine || effectiveTitle,
    tickerSub: String(row.subtext || effectiveMessage || '').trim(),
    ctaLabel,
    ctaLabelShort: ctaLabel.length > 10 ? ctaLabel.slice(0, 10).trim() : ctaLabel,
    link: link.startsWith('/') || /^https?:\/\//i.test(link) ? link : MIP1_LEASE_PROMO.highlightUrl,
    badgeLabel: String(row.badge || '').trim(),
    displayDate: formatDisplayDate(rawDate, MIP1_LEASE_PROMO.updatedDate),
    hasExplicitAlertLine: Boolean(explicitAlertLine),
    source: 'sheet',
  };
};

export async function fetchNotificationsFeed(forceRefresh = false) {
  if (!NOTIFICATIONS_SHEET_CSV_URL) {
    return DEFAULT_FEED;
  }

  const now = Date.now();
  if (!forceRefresh && cachedFeed && now - cachedAt < CACHE_TTL_MS) {
    return cachedFeed;
  }

  try {
    const sep = NOTIFICATIONS_SHEET_CSV_URL.includes('?') ? '&' : '?';
    const res = await fetch(`${NOTIFICATIONS_SHEET_CSV_URL}${sep}t=${now}`, {
      cache: 'no-store',
    });
    if (!res.ok) return cachedFeed || DEFAULT_FEED;

    const csvText = await res.text();
    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, '_'),
    });

    const notifications = (parsed.data || [])
      .filter(isRowActive)
      .map((row, idx) => normalizeSheetRow(row, idx))
      .filter(Boolean)
      .sort((a, b) => a.order - b.order);

    const primary = notifications[0] || null;
    const alertLineItem =
      notifications.find((item) => item.hasExplicitAlertLine) || primary || null;

    cachedFeed = {
      notifications,
      primary,
      alertLineItem,
      source: 'sheet',
    };
    cachedAt = now;
    return cachedFeed;
  } catch {
    return cachedFeed || DEFAULT_FEED;
  }
}

export function isRemoteNotificationsConfigured() {
  return Boolean(NOTIFICATIONS_SHEET_CSV_URL);
}
