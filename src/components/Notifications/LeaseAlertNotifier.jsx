// src/components/Notifications/LeaseAlertNotifier.jsx
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useTheme } from '../../context/ThemeContext';
import { useLiveNotifications } from '../../hooks/useLiveAnnouncement';
import {
  getToastSessionKey,
  showLeasePromoToast,
  sendGrantedBrowserNotification,
} from '../../utils/leaseNotifications';

/**
 * Global Sonner toaster + automatic once-per-announcement notification.
 * Bottom-aligned on both desktop and mobile (sitting cleanly beside the bottom-right ChatBot button).
 */
export default function LeaseAlertNotifier() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const location = useLocation();
  const { primary: announcement } = useLiveNotifications();

  useEffect(() => {
    if (!announcement) return undefined;

    const sessionKey = getToastSessionKey(announcement.id);
    const params = new URLSearchParams(location.search);
    let targetHighlight = null;
    try {
      const targetUrl = new URL(announcement.link || '/', 'https://metro.local');
      targetHighlight = targetUrl.searchParams.get('highlight');
    } catch {
      targetHighlight = null;
    }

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
      if (document.querySelector('dialog[open]')) return;
      showLeasePromoToast(navigate, announcement);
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
  }, [announcement?.id]);

  return (
    <Toaster
      theme={isDark ? 'dark' : 'light'}
      position="bottom-left"
      containerAriaLabel="Notifications"
      offset={{ bottom: 20, left: 20 }}
      mobileOffset={{ bottom: 16, left: 12, right: 72 }}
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
