// src/components/InteractiveSiteMap/HighlightBanner.jsx
import { Pause, Play, X } from 'lucide-react';
import { MIP1_LEASE_PROMO, formatUnitRangeLabel } from '../../data/leasePromo';

/**
 * Compact alert strip shown inside MIP 1 2D/3D site maps when unit highlighting (e.g. ?highlight=1-11) is active.
 * Includes keyboard-accessible Pause/Play (WCAG 2.2.2) and Clear controls.
 */
export default function HighlightBanner({
  highlightedIds,
  isDark,
  isBlinkPaused,
  onTogglePause,
  onClear,
}) {
  if (!highlightedIds || highlightedIds.size === 0) return null;

  const rangeLabel = formatUnitRangeLabel(highlightedIds);
  const isLeasePromoGroup = MIP1_LEASE_PROMO.shedIds.every((id) => highlightedIds.has(id));

  return (
    <div
      role="status"
      aria-live="polite"
      className={`px-2.5 sm:px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2 ${
        isDark
          ? 'bg-amber-950/45 border-amber-500/40 text-amber-100'
          : 'bg-amber-50 border-amber-300 text-amber-950'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span
          aria-hidden="true"
          className={`w-2.5 h-2.5 rounded-full bg-brand-red shrink-0 ring-2 ${
            isDark ? 'ring-amber-400/60' : 'ring-amber-500/70'
          } metro-blink-dot ${isBlinkPaused ? 'is-paused' : ''}`}
        />
        <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.06em] truncate">
          Sheds {rangeLabel} Highlighted
        </span>
        {isLeasePromoGroup && (
          <span
            className={`px-1.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.06em] bg-brand-red text-white whitespace-nowrap metro-blink-border ${
              isBlinkPaused ? 'is-paused' : ''
            }`}
          >
            {MIP1_LEASE_PROMO.badgeLabel}
          </span>
        )}
        <span
          className={`hidden md:inline font-mono text-[10px] uppercase tracking-wider ${
            isDark ? 'text-amber-200/80' : 'text-amber-900/80'
          }`}
        >
          · Available for Lease
        </span>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isBlinkPaused ? 'Resume highlight pulse' : 'Pause highlight pulse'}
          className={`h-6 px-2 border font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors ${
            isDark
              ? 'border-amber-400/40 bg-black/30 text-amber-100 hover:border-amber-300'
              : 'border-amber-400 bg-white text-amber-950 hover:border-brand-red'
          }`}
        >
          {isBlinkPaused ? (
            <>
              <Play size={10} aria-hidden="true" />
              <span>Pulse</span>
            </>
          ) : (
            <>
              <Pause size={10} aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear shed highlight"
            className={`h-6 px-2 border font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors ${
              isDark
                ? 'border-white/20 bg-black/30 text-gray-200 hover:text-white hover:border-white/40'
                : 'border-gray-300 bg-white text-gray-800 hover:border-brand-red hover:text-brand-red'
            }`}
          >
            <X size={10} aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>
    </div>
  );
}
