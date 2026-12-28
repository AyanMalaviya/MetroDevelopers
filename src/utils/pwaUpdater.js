// src/utils/pwaUpdater.js
/* global __APP_BUILD_ID__ */
import { toast } from 'sonner';

const RELOAD_GUARD_KEY = 'metro-pwa-reloaded-build';
const CHECK_THROTTLE_MS = 15 * 1000;
const POLL_INTERVAL_MS = 5 * 60 * 1000;

let updaterStarted = false;
let isReloading = false;
let lastCheckedAt = 0;

export const APP_BUILD_ID =
  typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : 'dev';

export async function clearAllBrowserCaches() {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cacheNames = await window.caches.keys();
    await Promise.all(cacheNames.map((name) => window.caches.delete(name)));
  } catch {
    // ignore Cache Storage errors (e.g. private browsing)
  }
}

export async function clearAppCachesAndReload({
  nextBuildId = null,
  unregisterSW = false,
  showFeedback = false,
} = {}) {
  if (typeof window === 'undefined' || isReloading) return;
  isReloading = true;

  if (nextBuildId) {
    try {
      window.sessionStorage.setItem(RELOAD_GUARD_KEY, nextBuildId);
    } catch {
      // ignore storage errors
    }
  }

  if (showFeedback) {
    toast.info('Updating to the latest version…');
  }

  await clearAllBrowserCaches();

  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map(async (reg) => {
          if (unregisterSW) {
            await reg.unregister();
            return;
          }
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          } else {
            await reg.update().catch(() => {});
          }
        })
      );
    } catch {
      // ignore SW lookup errors
    }
  }

  // Brief yield so cache purge/toast settle before hard navigation
  window.setTimeout(() => {
    window.location.reload();
  }, showFeedback ? 350 : 120);
}

async function checkRemoteVersion() {
  if (typeof window === 'undefined' || isReloading) return;
  if (import.meta.env.DEV) return;

  const now = Date.now();
  if (now - lastCheckedAt < CHECK_THROTTLE_MS) return;
  lastCheckedAt = now;

  try {
    const res = await window.fetch(`/version.json?t=${now}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
    });
    if (!res.ok) return;

    const data = await res.json();
    const remoteBuildId = typeof data?.buildId === 'string' ? data.buildId : '';
    if (!remoteBuildId || remoteBuildId === APP_BUILD_ID) return;

    let alreadyReloadedFor = null;
    try {
      alreadyReloadedFor = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    } catch {
      alreadyReloadedFor = null;
    }

    if (alreadyReloadedFor === remoteBuildId) return;

    await clearAppCachesAndReload({
      nextBuildId: remoteBuildId,
      unregisterSW: false,
      showFeedback: true,
    });
  } catch {
    // offline or transient network error — keep current app usable
  }
}

/**
 * Registers the PWA service worker with immediate update detection,
 * periodic /version.json build checks, automatic stale-cache clearing,
 * and one-shot reload on controllerchange.
 */
export function initPwaAutoUpdater() {
  if (typeof window === 'undefined' || updaterStarted) return () => {};
  updaterStarted = true;

  let swRegistration = null;
  let pollTimer = null;

  const runUpdateCheck = () => {
    swRegistration?.update?.().catch(() => {});
    checkRemoteVersion();
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      runUpdateCheck();
    }
  };

  if ('serviceWorker' in navigator && !import.meta.env.DEV) {
    const hadController = Boolean(navigator.serviceWorker.controller);

    const onControllerChange = () => {
      // Avoid forcing a reload on very first install when no prior SW controlled the page
      if (!hadController || isReloading) return;
      clearAppCachesAndReload({ unregisterSW: false, showFeedback: false });
    };

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);

    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((registration) => {
        swRegistration = registration || null;
        if (registration?.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
        runUpdateCheck();
      })
      .catch((err) => {
        console.warn('Service worker registration error:', err);
      });

    window.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', runUpdateCheck);
    window.addEventListener('online', runUpdateCheck);
    pollTimer = window.setInterval(runUpdateCheck, POLL_INTERVAL_MS);

    const initialTimer = window.setTimeout(runUpdateCheck, 2000);

    return () => {
      window.clearTimeout(initialTimer);
      if (pollTimer) window.clearInterval(pollTimer);
      window.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', runUpdateCheck);
      window.removeEventListener('online', runUpdateCheck);
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      updaterStarted = false;
    };
  }

  return () => {
    updaterStarted = false;
  };
}
