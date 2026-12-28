// src/services/notificationService.js
import Papa from 'papaparse';
import { MIP1_LEASE_PROMO } from '../data/leasePromo';

/**
 * Optional Google Sheets CSV URL allowing directors to publish live in-website
 * announcements & alerts directly from a spreadsheet (same pattern as live plot maps).
 *
 * Expected CSV columns:
 *   id | title | message | headline | subtext | link | cta | active | expires_at
 *
 * When unset or unavailable, falls back cleanly to MIP1_LEASE_PROMO.
 */
const NOTIFICATIONS_SHEET_CSV_URL =
  import.meta.env.VITE_NOTIFICATIONS_SHEET_CSV_URL || '';

const CACHE_TTL_MS = 60 * 1000;
let cachedAnnouncement = null;
let cachedAt = 0;

export const DEFAULT_ANNOUNCEMENT = {
  id: MIP1_LEASE_PROMO.id,
  parkCode: MIP1_LEASE_PROMO.parkCode,
  parkName: MIP1_LEASE_PROMO.parkName,
  location: MIP1_LEASE_PROMO.location,
  title: MIP1_LEASE_PROMO.toastTitle,
  message: MIP1_LEASE_PROMO.toastDescription,
  browserTitle: MIP1_LEASE_PROMO.browserTitle,
  browserBody: MIP1_LEASE_PROMO.browserBody,
  tickerHeadline: MIP1_LEASE_PROMO.tickerHeadline,
  tickerSub: MIP1_LEASE_PROMO.tickerSub,
  ctaLabel: MIP1_LEASE_PROMO.ctaLabel,
  ctaLabelShort: MIP1_LEASE_PROMO.ctaLabelShort,
  link: MIP1_LEASE_PROMO.highlightUrl,
  badgeLabel: MIP1_LEASE_PROMO.badgeLabel,
  source: 'static',
};

const isRowActive = (row) => {
  const activeVal = String(row.active ?? 'true').trim().toLowerCase();
  if (['false', '0', 'no', 'off', 'inactive'].includes(activeVal)) {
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

const normalizeSheetRow = (row) => {
  const title = String(row.title || '').trim();
  const message = String(row.message || '').trim();
  if (!title && !message) return null;

  const id = String(row.id || `${title}-${message}`).trim().slice(0, 80);
  const link = String(row.link || MIP1_LEASE_PROMO.highlightUrl).trim();
  const ctaLabel = String(row.cta || MIP1_LEASE_PROMO.ctaLabel).trim();

  return {
    id,
    parkCode: String(row.park || row.code || MIP1_LEASE_PROMO.parkCode).trim(),
    parkName: String(row.park_name || MIP1_LEASE_PROMO.parkName).trim(),
    location: String(row.location || MIP1_LEASE_PROMO.location).trim(),
    title: title || MIP1_LEASE_PROMO.toastTitle,
    message: message || MIP1_LEASE_PROMO.toastDescription,
    browserTitle: title || MIP1_LEASE_PROMO.browserTitle,
    browserBody: message || MIP1_LEASE_PROMO.browserBody,
    tickerHeadline: String(row.headline || title || MIP1_LEASE_PROMO.tickerHeadline).trim(),
    tickerSub: String(row.subtext || message || MIP1_LEASE_PROMO.tickerSub).trim(),
    ctaLabel,
    ctaLabelShort: ctaLabel.length > 10 ? ctaLabel.slice(0, 10).trim() : ctaLabel,
    link: link.startsWith('/') || /^https?:\/\//i.test(link) ? link : MIP1_LEASE_PROMO.highlightUrl,
    badgeLabel: String(row.badge || MIP1_LEASE_PROMO.badgeLabel).trim(),
    source: 'sheet',
  };
};

export async function fetchActiveAnnouncement(forceRefresh = false) {
  if (!NOTIFICATIONS_SHEET_CSV_URL) {
    return DEFAULT_ANNOUNCEMENT;
  }

  const now = Date.now();
  if (!forceRefresh && cachedAnnouncement && now - cachedAt < CACHE_TTL_MS) {
    return cachedAnnouncement;
  }

  try {
    const sep = NOTIFICATIONS_SHEET_CSV_URL.includes('?') ? '&' : '?';
    const res = await fetch(`${NOTIFICATIONS_SHEET_CSV_URL}${sep}t=${now}`, {
      cache: 'no-store',
    });
    if (!res.ok) return cachedAnnouncement || DEFAULT_ANNOUNCEMENT;

    const csvText = await res.text();
    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, '_'),
    });

    const activeRow = (parsed.data || []).find(isRowActive);
    const normalized = activeRow ? normalizeSheetRow(activeRow) : null;

    cachedAnnouncement = normalized || DEFAULT_ANNOUNCEMENT;
    cachedAt = now;
    return cachedAnnouncement;
  } catch {
    return cachedAnnouncement || DEFAULT_ANNOUNCEMENT;
  }
}

export function isRemoteNotificationsConfigured() {
  return Boolean(NOTIFICATIONS_SHEET_CSV_URL);
}
