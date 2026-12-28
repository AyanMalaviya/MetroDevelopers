// src/utils/leaseNotifications.js
import { toast } from 'sonner';
import { DEFAULT_ANNOUNCEMENT } from '../services/notificationService';

export function supportsBrowserNotifications() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function dismissLeasePromoToast() {
  toast.dismiss();
}

/**
 * Fires a native browser notification immediately if permission is already granted.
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
 */
export async function triggerBrowserLeaseNotification(navigate, announcement = DEFAULT_ANNOUNCEMENT) {
  const item = announcement || DEFAULT_ANNOUNCEMENT;
  if (!supportsBrowserNotifications()) {
    toast.info('Browser notifications are not supported on this device.');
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
    toast.info('Browser notifications are blocked. You can still view the latest update from the bell icon.', {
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
  toast.info('Could not send browser notification right now.');
  return 'error';
}
