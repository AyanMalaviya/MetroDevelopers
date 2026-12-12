import { useCallback, useEffect, useRef, useState } from 'react';

const CANONICAL_ORIGIN = 'https://www.metrodevelopers.co.in';

export const getShareOrigin = () =>
  typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : CANONICAL_ORIGIN;

export const buildProjectShareUrl = (path) => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${getShareOrigin()}${cleanPath}`;
};

export const buildGalleryShareUrl = (path, slideIndex = 0) => {
  const cleanPath = (path.startsWith('/') ? path : `/${path}`).replace(/\/+$/, '');
  const slideNum = typeof slideIndex === 'number' && slideIndex >= 0 ? slideIndex + 1 : 1;
  return `${getShareOrigin()}${cleanPath}/gallery/${slideNum}`;
};

export const buildDrawingShareUrl = (path, drawingKey) => {
  const cleanPath = (path.startsWith('/') ? path : `/${path}`).replace(/\/+$/, '');
  if (!drawingKey) {
    return buildProjectShareUrl(cleanPath);
  }
  return `${getShareOrigin()}${cleanPath}/drawing/${encodeURIComponent(drawingKey)}`;
};

export const buildSiteMapShareUrl = ({ tab, view, dim, unit } = {}) => {
  const params = new URLSearchParams();
  if (tab) params.set('tab', tab);
  if (view) params.set('view', view);
  if (dim && view !== 'table') params.set('dim', dim);
  if (unit !== undefined && unit !== null && unit !== '') {
    params.set('unit', String(unit));
  }
  const query = params.toString();
  return `${getShareOrigin()}/site-map${query ? `?${query}` : ''}`;
};

const copyTextFallback = (text) => {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
};

export const shareOrCopyUrl = async ({ title, text, url }) => {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return 'copied';
    } catch {
      // Fall through to execCommand fallback
    }
  }

  return copyTextFallback(url) ? 'copied' : 'failed';
};

export const useShareAction = (resetMs = 2200) => {
  const [status, setStatus] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const triggerShare = useCallback(async (payload) => {
    const result = await shareOrCopyUrl(payload);
    if (result === 'copied' || result === 'shared') {
      setStatus(result);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setStatus(null), resetMs);
    }
    return result;
  }, [resetMs]);

  return { shareStatus: status, triggerShare };
};
