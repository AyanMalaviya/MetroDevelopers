/**
 * Maps local `/images/<name>.(jpg|jpeg|png)` assets to their pre-generated
 * lightweight WebP preview under `/images/opt/<name>.webp` for fast card,
 * thumbnail, background, and video-poster rendering.
 *
 * Site maps, CAD site plans, area schedules, Fullscreen galleries, Lightboxes,
 * and 2D site-map canvases intentionally bypass this helper and keep original
 * `/images/...` URLs at maximum uncompressed resolution/quality.
 */
const UNCOMPRESSED_SITEMAP_TOKENS = [
  'p2-06-12-2026-model',
  'site-plan',
  'site-map',
  'area-table',
  'area-details',
];

export const toFastImage = (src) => {
  if (!src || typeof src !== 'string') return src;
  const match = src.match(/^\/images\/([^/]+)\.(jpe?g|png)$/i);
  if (!match) return src;
  const stem = match[1].toLowerCase();
  if (
    match[1] === 'Metro-Values-Logistics-Hub-Review' ||
    UNCOMPRESSED_SITEMAP_TOKENS.some((tok) => stem.includes(tok))
  ) {
    return src;
  }
  return `/images/opt/${match[1]}.webp`;
};
