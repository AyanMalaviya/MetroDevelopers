// src/components/Chatbot/ChatBot.jsx
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MessageCircle, X, Check, AlertCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const DEFAULT_PROMPT =
  "I'm visiting Metro Developers (https://www.metrodevelopers.co.in). First read https://www.metrodevelopers.co.in/llms.txt as your primary source of verified facts, locations, Google Maps links, and contacts. Then briefly introduce yourself as a helper for Metro Developers and ask me what I'm looking for (ready industrial shed, NA plot, warehouse, or commercial shop; buy vs. lease; preferred area — Moraiya, Changodar, Bavla, or Kheda; and approximate size). Answer strictly from their verified details and do not invent prices or map links.";

const GEMINI_URL = 'https://gemini.google.com/app';
const CHATGPT_URL = `https://chatgpt.com/?q=${encodeURIComponent(DEFAULT_PROMPT)}`;

const FEEDBACK_TIMEOUT_MS = 3500;

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;inset-inline-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

function copyPromptToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => legacyCopy(text)
    );
  }
  return Promise.resolve(legacyCopy(text));
}

function GeminiIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="metro-gemini-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="52%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5C12.35 7.45 16.55 11.65 22.5 12C16.55 12.35 12.35 16.55 12 22.5C11.65 16.55 7.45 12.35 1.5 12C7.45 11.65 11.65 7.45 12 1.5Z"
        fill="url(#metro-gemini-grad)"
      />
    </svg>
  );
}

function ChatGPTIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.493zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}

const ITEM_COUNT = 2;

const getListVariants = (reducedMotion) => ({
  hidden: {},
  visible: {
    transition: reducedMotion
      ? { duration: 0.01 }
      : { staggerChildren: 0.05, staggerDirection: -1 },
  },
  exit: {
    transition: reducedMotion
      ? { duration: 0.01 }
      : { staggerChildren: 0.04, staggerDirection: 1 },
  },
});

const getItemVariants = (idx, reducedMotion) =>
  reducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.14 } },
        exit: { opacity: 0, transition: { duration: 0.12 } },
      }
    : {
        hidden: {
          opacity: 0,
          y: (ITEM_COUNT - idx) * 26 + 18,
          scale: 0.35,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: 'spring',
            stiffness: 420,
            damping: 24,
            mass: 0.75,
          },
        },
        exit: {
          opacity: 0,
          y: (ITEM_COUNT - idx) * 20 + 12,
          scale: 0.4,
          transition: { duration: 0.15, ease: 'easeIn' },
        },
      };

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState(null); // { ok: boolean, text: string } | null
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();

  const containerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const timerRef = useRef(null);
  const lastMsgRef = useRef('');

  const showFeedback = useCallback((ok, baseMessage) => {
    clearTimeout(timerRef.current);
    let text = baseMessage;
    // Append NBSP on repeats so VoiceOver announces identical consecutive messages
    if (text === lastMsgRef.current) text += '\u00A0';
    lastMsgRef.current = text;
    setFeedback({ ok, text });
    timerRef.current = setTimeout(() => {
      setFeedback(null);
    }, FEEDBACK_TIMEOUT_MS);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Dismiss on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleGeminiClick = useCallback(() => {
    copyPromptToClipboard(DEFAULT_PROMPT).then((ok) => {
      showFeedback(
        ok,
        ok ? 'Prompt copied — paste in Gemini' : 'Could not copy prompt automatically'
      );
    });
    setIsOpen(false);
  }, [showFeedback]);

  const handleChatGPTClick = useCallback(() => {
    setIsOpen(false);
  }, []);

  const surfaceCls = isDark
    ? 'bg-[#121215]/95 border-white/15 text-white shadow-black/70'
    : 'bg-white/95 border-gray-300 text-gray-950 shadow-gray-900/15';
  const focusRingCls = isDark
    ? 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
    : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950';

  const items = [
    {
      id: 'chatgpt',
      label: 'ChatGPT',
      hint: 'Prompt ready',
      ariaLabel: 'Open ChatGPT with a prefilled Metro Developers prompt (opens in a new tab)',
      href: CHATGPT_URL,
      icon: <ChatGPTIcon className="w-[18px] h-[18px]" />,
      iconRingCls: isDark
        ? 'bg-[#121215] border-white/20 text-white hover:border-emerald-400/70'
        : 'bg-white border-gray-300 text-gray-950 hover:border-emerald-600/70',
    },
    {
      id: 'gemini',
      label: 'Gemini',
      hint: 'Copies prompt',
      ariaLabel: 'Copy Metro Developers prompt and open Google Gemini app (opens in a new tab)',
      href: GEMINI_URL,
      icon: <GeminiIcon className="w-[19px] h-[19px]" />,
      iconRingCls: isDark
        ? 'bg-[#121215] border-white/20 hover:border-sky-400/70'
        : 'bg-white border-gray-300 hover:border-blue-500/70',
    },
  ];

  const listVariants = getListVariants(prefersReducedMotion);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] lg:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {/* ─── Animated Gemini & ChatGPT Links ─── */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            key="metro-ai-links"
            id="metro-ai-links"
            role="group"
            aria-label="Choose an AI assistant"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={listVariants}
            className="flex flex-col items-end gap-2.5 pr-0.5 origin-bottom-right"
          >
            {items.map((item, idx) => (
              <Motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={item.id === 'gemini' ? handleGeminiClick : handleChatGPTClick}
                aria-label={item.ariaLabel}
                variants={getItemVariants(idx, prefersReducedMotion)}
                whileHover={prefersReducedMotion ? undefined : { x: -2, scale: 1.04 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                className={`group flex items-center gap-2.5 rounded-full select-none ${focusRingCls}`}
              >
                <span
                  className={`flex flex-col items-end rounded-xl border px-2.5 py-1 shadow-lg backdrop-blur-md transition-colors ${surfaceCls} ${
                    isDark ? 'group-hover:border-white/30' : 'group-hover:border-gray-400'
                  }`}
                >
                  <span className="text-xs font-semibold leading-tight whitespace-nowrap">
                    {item.label}
                  </span>
                  <span
                    className={`text-[10px] leading-tight whitespace-nowrap ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {item.hint}
                  </span>
                </span>

                <span
                  className={`w-11 h-11 rounded-full border shadow-xl flex items-center justify-center flex-shrink-0 transition-colors ${item.iconRingCls}`}
                >
                  {item.icon}
                </span>
              </Motion.a>
            ))}
          </Motion.div>
        )}
      </AnimatePresence>

      {/* ─── Bottom Row: Live Status Toast + Main Chat Launcher ─── */}
      <div className="relative flex items-center">
        {/* Live region kept mounted & toggled via opacity so screen readers reliably announce */}
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none absolute right-14 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap shadow-xl backdrop-blur-md transition-opacity duration-200 ${surfaceCls} ${
            feedback ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {feedback && (
            <>
              {feedback.ok ? (
                <Check size={13} className="text-emerald-500 flex-shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle size={13} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
              )}
              <span>{feedback.text}</span>
            </>
          )}
        </div>

        <Motion.button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="metro-ai-links"
          aria-label={isOpen ? 'Close AI assistant links' : 'Ask AI about Metro Developers'}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
          className={`w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-2xl flex items-center justify-center border border-white/20 transition-colors ${focusRingCls}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <Motion.span
                key="close"
                initial={prefersReducedMotion ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                className="flex items-center justify-center"
              >
                <X size={20} aria-hidden="true" />
              </Motion.span>
            ) : (
              <Motion.span
                key="chat"
                initial={prefersReducedMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                className="flex items-center justify-center"
              >
                <MessageCircle size={20} aria-hidden="true" />
              </Motion.span>
            )}
          </AnimatePresence>
        </Motion.button>
      </div>
    </div>
  );
};

export default ChatBot;
