// src/components/Notifications/NotificationBellButton.jsx
import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, BellRing, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { useLiveAnnouncement } from '../../hooks/useLiveAnnouncement';
import {
  supportsBrowserNotifications,
  triggerBrowserLeaseNotification,
  dismissLeasePromoToast,
} from '../../utils/leaseNotifications';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Navbar bell button + popover so users can re-view the active alert anytime
 * or opt into native browser notifications.
 */
export default function NotificationBellButton({
  border,
  bgSurface,
  bgPage,
  divide,
  textMain,
  textMuted,
  isOpen,
  onOpenChange,
}) {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const announcement = useLiveAnnouncement();
  const [readId, setReadId] = useState(null);
  const [permState, setPermState] = useState(() =>
    supportsBrowserNotifications() ? window.Notification.permission : 'unsupported'
  );

  const hasUnread = readId !== announcement.id;

  useEffect(() => {
    if (!isOpen) return undefined;

    const onMouseDown = (e) => {
      const el = wrapperRef.current;
      // Ignore hidden breakpoint duplicate instances (desktop vs mobile)
      if (!el || el.getClientRects().length === 0) return;
      if (!el.contains(e.target)) {
        onOpenChange(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onOpenChange]);

  const handleToggle = useCallback(() => {
    const next = !isOpen;
    onOpenChange(next);
    if (next) setReadId(announcement.id);
  }, [announcement.id, isOpen, onOpenChange]);

  const handleEnableBrowserAlerts = useCallback(async () => {
    const result = await triggerBrowserLeaseNotification(navigate, announcement);
    setPermState(result);
    onOpenChange(false);
  }, [announcement, navigate, onOpenChange]);

  const handleViewMap = useCallback(() => {
    onOpenChange(false);
    dismissLeasePromoToast();
    if (/^https?:\/\//i.test(announcement.link)) {
      window.open(announcement.link, '_blank', 'noopener,noreferrer');
    } else {
      navigate(announcement.link);
    }
  }, [announcement.link, navigate, onOpenChange]);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={handleToggle}
        title="Lease notifications"
        aria-label={hasUnread ? 'Notifications (1 unread alert)' : 'Notifications'}
        aria-expanded={isOpen}
        className={`relative w-8 h-8 sm:w-9 sm:h-9 border flex items-center justify-center transition-colors ${
          isOpen
            ? 'bg-brand-red border-brand-red text-white'
            : `${border} ${bgSurface} ${textMain} hover:border-brand-red hover:text-brand-red`
        }`}
      >
        <Bell size={14} aria-hidden="true" />
        {hasUnread && !isOpen && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-red ring-2 ring-white dark:ring-[#121215] metro-blink-dot"
          />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            role="region"
            aria-label="Live alerts"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE }}
            className={`absolute right-0 top-full mt-2 w-[min(19rem,calc(100vw-1.5rem))] border ${border} ${bgSurface} shadow-2xl z-50`}
          >
            <div className={`px-4 py-2.5 border-b ${border} ${bgPage} flex items-center justify-between`}>
              <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${textMuted}`}>
                Live Alerts
              </span>
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-brand-red">
                1 Active
              </span>
            </div>

            <div className={`divide-y ${divide}`}>
              <div className="p-4 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 shrink-0 bg-brand-red/15 border border-brand-red/30 flex items-center justify-center mt-0.5">
                    <BellRing size={13} className="text-brand-red" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold leading-snug ${textMain}`}>
                      {announcement.title}
                    </p>
                    <p className={`text-[11px] leading-relaxed mt-0.5 ${textMuted}`}>
                      {announcement.parkName}, {announcement.location}.{' '}
                      <span className="font-semibold text-brand-red">
                        {announcement.badgeLabel}.
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleViewMap}
                  className="w-full h-8 px-3 bg-brand-red hover:bg-red-700 text-white font-mono text-[10px] font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MapPin size={12} aria-hidden="true" />
                  <span>{announcement.ctaLabel}</span>
                  <ArrowRight size={11} aria-hidden="true" />
                </button>
              </div>

              <div className="p-3">
                <button
                  type="button"
                  onClick={handleEnableBrowserAlerts}
                  className={`w-full py-2 px-3 border ${border} ${bgPage} ${textMain} hover:border-brand-red hover:text-brand-red font-mono text-[10px] font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 transition-colors`}
                >
                  {permState === 'granted' ? (
                    <>
                      <CheckCircle2 size={12} className="text-emerald-500" aria-hidden="true" />
                      <span>Send Browser Notification</span>
                    </>
                  ) : (
                    <>
                      <Bell size={12} className="text-brand-red" aria-hidden="true" />
                      <span>
                        {permState === 'denied'
                          ? 'Alerts Blocked · Show In-App'
                          : 'Notify Me in Browser'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
