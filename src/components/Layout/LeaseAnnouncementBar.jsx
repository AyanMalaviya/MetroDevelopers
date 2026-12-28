// src/components/Layout/LeaseAnnouncementBar.jsx
import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { useLiveNotifications } from '../../hooks/useLiveAnnouncement';

/**
 * Compact single-row running advertisement bar inside the fixed header.
 * Reads its scrolling text from the `alert_line` column of the live notifications
 * Google Sheet (when VITE_NOTIFICATIONS_SHEET_CSV_URL is set), otherwise defaults
 * to the MIP 1 Sheds 1–11 lease promotion.
 */
export default function LeaseAnnouncementBar({ isDark }) {
  const { alertLineItem: announcement } = useLiveNotifications();
  const dismissKey = announcement ? `metro-ad-dismissed:${announcement.id}` : '';
  const [isPaused, setIsPaused] = useState(false);
  const [dismissedId, setDismissedId] = useState(null);

  const handleDismiss = useCallback(() => {
    if (!announcement) return;
    setDismissedId(announcement.id);
    try {
      window.sessionStorage.setItem(dismissKey, '1');
    } catch {
      // ignore storage errors
    }
  }, [announcement, dismissKey]);

  if (!announcement) return null;

  let isDismissed = dismissedId === announcement.id;
  if (!isDismissed && typeof window !== 'undefined') {
    try {
      isDismissed = window.sessionStorage.getItem(dismissKey) === '1';
    } catch {
      isDismissed = false;
    }
  }
  if (isDismissed) return null;

  const isExternal = /^https?:\/\//i.test(announcement.link);
  const stripCls = isDark
    ? 'bg-[#160B0D] border-b border-red-500/35 text-white'
    : 'bg-[#FEF2F2] border-b border-red-200 text-gray-950';

  const iconBtnCls = isDark
    ? 'border-white/20 text-gray-200 hover:text-white hover:border-white/40 bg-black/30'
    : 'border-red-200 text-red-900 hover:text-brand-red hover:border-red-400 bg-white/80';

  const separatorDot = (
    <span
      aria-hidden="true"
      className="mx-4 inline-block h-1 w-1 rounded-full bg-brand-red/80 align-middle"
    />
  );

  const renderPhrase = (keyPrefix) => (
    <span key={keyPrefix} className="inline-flex items-center whitespace-nowrap pr-8">
      <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-brand-red mr-2">
        LIVE ALERT
      </span>
      <span className="text-[11px] sm:text-xs font-semibold tracking-wide">
        {announcement.alertLine || announcement.tickerHeadline}
      </span>
      {announcement.tickerSub && (
        <>
          {separatorDot}
          <span
            className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] ${
              isDark ? 'text-amber-300' : 'text-amber-800'
            }`}
          >
            {announcement.tickerSub}
          </span>
        </>
      )}
      {separatorDot}
    </span>
  );

  const ctaCls =
    'h-6 px-2 sm:px-2.5 bg-brand-red hover:bg-red-700 text-white font-mono text-[10px] font-bold uppercase tracking-[0.06em] inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-red';

  return (
    <div
      role="region"
      aria-label={`${announcement.parkCode} announcement`}
      className={`h-9 w-full overflow-x-clip ${stripCls}`}
    >
      <div className="max-w-7xl mx-auto h-full px-2 sm:px-4 xl:px-6 flex items-center gap-1.5 sm:gap-2.5 min-w-0">
        {/* Blinking live dot */}
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full bg-brand-red shrink-0 metro-blink-dot ${
            isPaused ? 'is-paused' : ''
          }`}
        />

        {/* Scrolling ad line (pauses on hover, focus, reduced-motion, or Pause button) */}
        <div className="metro-marquee-viewport flex-1 min-w-0 overflow-hidden">
          <div className={`metro-marquee-track ${isPaused ? 'is-paused' : ''}`}>
            <div className="flex items-center shrink-0">
              {renderPhrase('a1')}
              {renderPhrase('a2')}
            </div>
            <div
              className="metro-marquee-duplicate flex items-center shrink-0"
              aria-hidden="true"
            >
              {renderPhrase('b1')}
              {renderPhrase('b2')}
            </div>
          </div>
        </div>

        {/* Stationary CTA button + Pause/Play + Close */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {isExternal ? (
            <a href={announcement.link} target="_blank" rel="noopener noreferrer" className={ctaCls}>
              <span className="sm:hidden">{announcement.ctaLabelShort}</span>
              <span className="hidden sm:inline">{announcement.ctaLabel}</span>
              <ArrowRight size={11} aria-hidden="true" />
            </a>
          ) : (
            <Link to={announcement.link} className={ctaCls}>
              <span className="sm:hidden">{announcement.ctaLabelShort}</span>
              <span className="hidden sm:inline">{announcement.ctaLabel}</span>
              <ArrowRight size={11} aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsPaused((v) => !v)}
            aria-label={isPaused ? 'Play announcement' : 'Pause announcement'}
            title={isPaused ? 'Play announcement' : 'Pause announcement'}
            className={`w-6 h-6 border inline-flex items-center justify-center transition-colors ${iconBtnCls}`}
          >
            {isPaused ? (
              <Play size={10} aria-hidden="true" />
            ) : (
              <Pause size={10} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            title="Dismiss announcement"
            className={`w-6 h-6 border inline-flex items-center justify-center transition-colors ${iconBtnCls}`}
          >
            <X size={11} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
