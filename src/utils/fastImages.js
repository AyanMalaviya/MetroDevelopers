/**
 * Maps local `/images/<name>.(jpg|jpeg|png)` assets to their pre-generated
 * lightweight WebP preview under `/images/opt/<name>.webp` for fast card,
 * thumbnail, background, video-poster, and SEO grid rendering.
 *
 * Fullscreen galleries, Lightboxes, expandable drawings, and 2D site-map
 * canvases intentionally bypass this helper and keep original `/images/...` URLs
 * for highest visual quality.
 */
export const toFastImage = (src) => {
  if (!src || typeof src !== 'string') return src;
  const match = src.match(/^\/images\/([^/]+)\.(jpe?g|png)$/i);
  if (!match) return src;
  if (match[1] === 'Metro-Values-Logistics-Hub-Review') return src;
  return `/images/opt/${match[1]}.webp`;
};
