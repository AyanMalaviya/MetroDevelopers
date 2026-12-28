// src/hooks/useLiveAnnouncement.js
import { useEffect, useState } from 'react';
import {
  DEFAULT_ANNOUNCEMENT,
  fetchActiveAnnouncement,
  isRemoteNotificationsConfigured,
} from '../services/notificationService';

const POLL_MS = 60 * 1000;

/**
 * Returns the active announcement (defaults to MIP1_LEASE_PROMO).
 * When VITE_NOTIFICATIONS_SHEET_CSV_URL is configured, polls automatically so
 * directors can publish updated alerts from Google Sheets without redeploying.
 */
export function useLiveAnnouncement() {
  const [announcement, setAnnouncement] = useState(DEFAULT_ANNOUNCEMENT);

  useEffect(() => {
    if (!isRemoteNotificationsConfigured()) return undefined;

    let active = true;

    const load = (force = false) => {
      fetchActiveAnnouncement(force)
        .then((next) => {
          if (!active || !next) return;
          setAnnouncement((prev) => (prev.id === next.id && prev.title === next.title && prev.message === next.message ? prev : next));
        })
        .catch(() => {});
    };

    load(false);
    const intervalId = window.setInterval(() => load(true), POLL_MS);
    const onFocus = () => load(true);
    window.addEventListener('focus', onFocus);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  return announcement;
}
