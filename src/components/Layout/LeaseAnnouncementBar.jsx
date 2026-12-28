// src/components/Layout/LeaseAnnouncementBar.jsx
import { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { useLiveNotifications } from '../../hooks/useLiveAnnouncement';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Compact single-row running update bar inside the fixed header.
 * Reads its scrolling text from the live notifications Google Sheet
 * (when VITE_NOTIFICATIONS_SHEET_CSV_URL is set), displaying "LATEST UPDATE DD/MM"
 * and keeping action buttons tucked inside a small dropdown menu.
 */
export default function LeaseAnnouncementBar({ isDark }) {
  const { alertLineItem: announcement } = useLiveNotifications();
  const dismissKey = announcement ? `metro-ad-dismissed:${announcement.id}` : '';
  const [isPaused, setIsPaused] = useState(false);
  const [dismissedId, setDismissedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const handleDismiss = useCallback(() => {
    if (!announcement) return;
    setMenuOpen(false);
    setDismissedId(announcement.id);
    try {
      window.sessionStorage.setItem(dismissKey, '1');
    } catch {
      // ignore storage errors
    }
  }, [announcement, dismissKey]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onMouseDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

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
  const displayDate = announcement.displayDate || '28/12';

  const stripCls = isDark
    ? 'bg-[#160B0D] border-b border-red-500/35 text-white'
    : 'bg-[#FEF2F2] border-b border-red-200 text-gray-950';

  const iconBtnCls = isDark
    ? 'border-white/25 text-gray-200 hover:text-white hover:border-red-400 bg-black/30'
    : 'border-red-300 text-red-900 hover:text-brand-red hover:border-brand-red bg-white/90';

  const menuBgCls = isDark
    ? 'bg-[#121215] border-white/[0.14] text-white shadow-black/80'
    : 'bg-white border-gray-200 text-gray-950 shadow-gray-900/20';

  const menuItemCls = isDark
    ? 'border-white/[0.12] text-gray-200 hover:bg-white/[0.06] hover:text-white'
    : 'border-gray-200 text-gray-800 hover:bg-gray-50 hover:text-brand-red';

  const separatorDot = (
    <span
      aria-hidden="true"
      className="mx-4 inline-block h-1 w-1 rounded-full bg-brand-red/80 align-middle"
    />
  );

  const renderPhrase = (keyPrefix) => (
    <span key={keyPrefix} className="inline-flex items-center whitespace-nowrap pr-8">
      <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-brand-red mr-1.5">
        LATEST UPDATE
      </span>
      <span
        className={`font-mono text-[9.5px] sm:text-[10px] font-bold tabular-nums px-1.5 py-0.5 border mr-2 ${
          isDark
            ? 'border-red-500/40 bg-red-950/60 text-amber-300'
            : 'border-red-300 bg-white text-brand-red'
        }`}
      >
        {displayDate}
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
    'w-full h-8 px-3 bg-brand-red hover:bg-red-700 text-white font-mono text-[10px] font-bold uppercase tracking-[0.08em] inline-flex items-center justify-between gap-2 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-red';

  return (
    <div
      role="region"
      aria-label={`${announcement.parkCode} latest update ${displayDate}`}
      className={`relative h-9 w-full ${stripCls}`}
    >
      <div className="max-w-7xl mx-auto h-full px-2 sm:px-4 xl:px-6 flex items-center gap-2 min-w-0">
        {/* Blinking live dot */}
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full bg-brand-red shrink-0 metro-blink-dot ${
            isPaused ? 'is-paused' : ''
          }`}
        />

        {/* Scrolling latest update line */}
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

        {/* Single compact dropdown button holding all actions */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Latest update options"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            title="Update options"
            className={`h-6 w-6 border inline-flex items-center justify-center transition-colors ${
              menuOpen ? 'bg-brand-red border-brand-red text-white' : iconBtnCls
            }`}
          >
            <ChevronDown
              size={12}
              aria-hidden="true"
              className={`transition-transform duration-150 ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <Motion.div
                role="menu"
                aria-label="Latest update actions"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14, ease: EASE }}
                className={`absolute right-0 top-full mt-1.5 w-52 border shadow-2xl z-[60] p-2 space-y-1.5 ${menuBgCls}`}
              >
                <div
                  className={`px-1 pb-1.5 border-b flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] ${
                    isDark ? 'border-white/[0.12] text-gray-400' : 'border-gray-200 text-gray-500'
                  }`}
                >
                  <span>Latest Update</span>
                  <span className="font-bold text-brand-red tabular-nums">{displayDate}</span>
                </div>

                {isExternal ? (
                  <a
                    role="menuitem"
                    href={announcement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className={ctaCls}
                  >
                    <span>{announcement.ctaLabel}</span>
                    <ArrowRight size={11} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    role="menuitem"
                    to={announcement.link}
                    onClick={() => setMenuOpen(false)}
                    className={ctaCls}
                  >
                    <span>{announcement.ctaLabel}</span>
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => setIsPaused((v) => !v)}
                    className={`h-7 px-2 border font-mono text-[10px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1 transition-colors ${menuItemCls}`}
                  >
                    {isPaused ? (
                      <>
                        <Play size={10} aria-hidden="true" />
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <Pause size={10} aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>

                  <button
                    role="menuitem"
                    type="button"
                    onClick={handleDismiss}
                    className={`h-7 px-2 border font-mono text-[10px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1 transition-colors ${menuItemCls}`}
                  >
                    <X size={10} aria-hidden="true" />
                    <span>Hide</span>
                  </button>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
