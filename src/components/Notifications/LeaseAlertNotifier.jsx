// src/components/Notifications/LeaseAlertNotifier.jsx
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useTheme } from '../../context/ThemeContext';
import { useLiveAnnouncement } from '../../hooks/useLiveAnnouncement';
import {
  getToastSessionKey,
  showLeasePromoToast,
  sendGrantedBrowserNotification,
} from '../../utils/leaseNotifications';

/**
 * Global Sonner toaster + automatic once-per-announcement notification.
 * When directors add a new row to the optional Google Sheet feed, open tabs
 * automatically receive a new toast (and browser alert if permission was granted).
 */
export default function LeaseAlertNotifier() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const location = useLocation();
  const announcement = useLiveAnnouncement();

  useEffect(() => {
    const sessionKey = getToastSessionKey(announcement.id);
    const params = new URLSearchParams(location.search);
    const targetUrl = new URL(announcement.link || '/', 'https://metro.local');
    const targetHighlight = targetUrl.searchParams.get('highlight');
    const alreadyViewingHighlighted =
      Boolean(targetHighlight) &&
      location.pathname.startsWith('/site-map') &&
      params.get('highlight') === targetHighlight;

    if (alreadyViewingHighlighted) return undefined;

    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(sessionKey) === '1';
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) return undefined;

    const timer = window.setTimeout(() => {
      // Avoid surfacing background toast while a modal dialog is open
      if (document.querySelector('dialog[open]')) return;
      showLeasePromoToast(navigate, announcement);
      // If this came dynamically from the director's live sheet and user opted in, ping browser too
      if (announcement.source === 'sheet') {
        sendGrantedBrowserNotification(navigate, announcement);
      }
      try {
        window.sessionStorage.setItem(sessionKey, '1');
      } catch {
        // ignore storage errors
      }
    }, 1500);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [announcement.id]);

  return (
    <Toaster
      theme={isDark ? 'dark' : 'light'}
      position="bottom-left"
      containerAriaLabel="Notifications"
      offset={{ bottom: 20, left: 20 }}
      mobileOffset={{ bottom: 132, left: 12, right: 12 }}
      visibleToasts={2}
      gap={10}
      toastOptions={{
        classNames: {
          toast: 'rounded-none',
        },
      }}
    />
  );
}
