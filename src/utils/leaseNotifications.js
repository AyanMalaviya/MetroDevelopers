// src/utils/leaseNotifications.js
import { createElement } from 'react';
import { toast } from 'sonner';
import LeaseToastCard from '../components/Notifications/LeaseToastCard';
import { DEFAULT_ANNOUNCEMENT } from '../services/notificationService';

const LEASE_TOAST_ID = 'mip1-lease-alert-toast';

export function getToastSessionKey(id = DEFAULT_ANNOUNCEMENT.id) {
  return `metro-toast-shown:${id}`;
}

export function supportsBrowserNotifications() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function dismissLeasePromoToast() {
  toast.dismiss(LEASE_TOAST_ID);
}

/**
 * Shows the persistent, dismissible Sonner toast notification for the active announcement.
 */
export function showLeasePromoToast(navigate, announcement = DEFAULT_ANNOUNCEMENT) {
  const item = announcement || DEFAULT_ANNOUNCEMENT;
  toast.custom(
    (id) =>
      createElement(LeaseToastCard, {
        announcement: item,
        onDismiss: () => toast.dismiss(id),
        onViewMap: () => {
          toast.dismiss(id);
          if (/^https?:\/\//i.test(item.link)) {
            window.open(item.link, '_blank', 'noopener,noreferrer');
          } else {
            navigate?.(item.link);
          }
        },
      }),
    {
      id: LEASE_TOAST_ID,
      duration: Infinity,
      dismissible: true,
    }
  );
}

/**
 * Fires a native browser notification immediately if permission is already granted
 * (e.g. when a new row appears in the optional Google Sheet feed while the app is open).
 */
export function sendGrantedBrowserNotification(navigate, announcement = DEFAULT_ANNOUNCEMENT) {
  if (!supportsBrowserNotifications() || window.Notification.permission !== 'granted') {
    return false;
  }
  const item = announcement || DEFAULT_ANNOUNCEMENT;
  try {
    const notification = new window.Notification(item.browserTitle || item.title, {
      body: item.browserBody || item.message,
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-96x96.png',
      tag: item.id,
      renotify: false,
    });
    notification.onclick = () => {
      window.focus();
      if (/^https?:\/\//i.test(item.link)) {
        window.open(item.link, '_blank', 'noopener,noreferrer');
      } else {
        navigate?.(item.link);
      }
      notification.close();
    };
    return true;
  } catch {
    return false;
  }
}

/**
 * Triggers a native OS/browser notification only from an explicit user click.
 * Falls back gracefully to an in-app Sonner toast if unsupported or permission is denied.
 */
export async function triggerBrowserLeaseNotification(navigate, announcement = DEFAULT_ANNOUNCEMENT) {
  const item = announcement || DEFAULT_ANNOUNCEMENT;
  if (!supportsBrowserNotifications()) {
    toast.info('Browser notifications are unavailable here — showing in-app update instead.');
    showLeasePromoToast(navigate, item);
    return 'unsupported';
  }

  let permission = window.Notification.permission;
  if (permission === 'default') {
    try {
      permission = await window.Notification.requestPermission();
    } catch {
      return 'denied';
    }
  }

  if (permission !== 'granted') {
    toast.info('Browser notifications are blocked. You can still view the latest update directly.', {
      action: {
        label: item.ctaLabelShort || 'Open',
        onClick: () => navigate?.(item.link),
      },
    });
    return 'denied';
  }

  const sent = sendGrantedBrowserNotification(navigate, item);
  if (sent) {
    toast.success(`Browser notification sent — ${item.title}.`);
    return 'granted';
  }
  showLeasePromoToast(navigate, item);
  return 'error';
}
