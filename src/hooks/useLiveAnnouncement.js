// src/hooks/useLiveAnnouncement.js
import { useEffect, useState } from 'react';
import {
  DEFAULT_FEED,
  fetchNotificationsFeed,
  isRemoteNotificationsConfigured,
} from '../services/notificationService';

const POLL_MS = 60 * 1000;

const fingerprintFeed = (feed) =>
  JSON.stringify(
    (feed?.notifications || []).map((n) => [n.id, n.order, n.title, n.message, n.alertLine, n.link, n.ctaLabel, n.badgeLabel, n.displayDate])
  );

/**
 * Returns the live ordered notifications feed ({ notifications, primary, alertLineItem, source }).
 * Defaults to DEFAULT_FEED (MIP 1 Sheds 1–11). When VITE_NOTIFICATIONS_SHEET_CSV_URL is configured,
 * polls every 60s and on window focus so directors can add, reorder, edit, or delete notifications
 * directly from Google Sheets without redeploying.
 */
export function useLiveNotifications() {
  const [feed, setFeed] = useState(DEFAULT_FEED);

  useEffect(() => {
    if (!isRemoteNotificationsConfigured()) return undefined;

    let active = true;

    const load = (force = false) => {
      fetchNotificationsFeed(force)
        .then((next) => {
          if (!active || !next) return;
          setFeed((prev) => (fingerprintFeed(prev) === fingerprintFeed(next) ? prev : next));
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

  return feed;
}
