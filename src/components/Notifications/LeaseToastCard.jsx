// src/components/Notifications/LeaseToastCard.jsx
import { BellRing, MapPin, ArrowRight, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { DEFAULT_ANNOUNCEMENT } from '../../services/notificationService';

/**
 * Architectural toast card rendered inside Sonner for the active announcement.
 * Reads ThemeContext directly so live theme toggles immediately update open toasts.
 */
export default function LeaseToastCard({ announcement = DEFAULT_ANNOUNCEMENT, onViewMap, onDismiss }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const item = announcement || DEFAULT_ANNOUNCEMENT;

  return (
    <div
      role="status"
      className={`w-full sm:max-w-[360px] border shadow-2xl p-2.5 sm:p-3.5 transition-colors ${
        isDark
          ? 'bg-[#121215] border-red-500/45 text-white shadow-black/80'
          : 'bg-white border-red-300 text-gray-950 shadow-gray-900/20'
      }`}
    >
      <div className="flex items-start gap-2 sm:gap-2.5">
        <div className="hidden sm:flex w-8 h-8 shrink-0 bg-brand-red/15 border border-brand-red/35 items-center justify-center mt-0.5">
          <BellRing size={15} className="text-brand-red" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-brand-red">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-brand-red metro-blink-dot"
              />
              {item.parkCode} · Latest Update
              {item.displayDate ? ` · ${item.displayDate}` : ''}
            </span>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close notification"
              className={`p-0.5 transition-colors ${
                isDark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-500 hover:text-gray-950'
              }`}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs sm:text-[13px] font-bold leading-snug mt-1">
            {item.title}
          </p>
          <p
            className={`text-[11px] leading-snug sm:leading-relaxed mt-0.5 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            {item.message}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onViewMap}
              className="flex-1 min-w-[120px] h-7 px-2 sm:px-2.5 bg-brand-red hover:bg-red-700 text-white font-mono text-[10px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
            >
              <MapPin size={11} className="hidden sm:inline" aria-hidden="true" />
              <span>{item.ctaLabel || 'Highlight 1–11'}</span>
              <ArrowRight size={11} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDismiss}
              className={`h-7 px-2 sm:px-2.5 border font-mono text-[10px] font-bold uppercase tracking-[0.05em] whitespace-nowrap transition-colors ${
                isDark
                  ? 'border-white/20 text-gray-300 hover:text-white hover:border-white/40'
                  : 'border-gray-300 text-gray-700 hover:text-gray-950 hover:border-gray-400'
              }`}
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
