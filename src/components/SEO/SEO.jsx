// src/components/SEO/SEO.jsx
import { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const BASE_URL   = 'https://www.metrodevelopers.co.in';
const SITE_NAME  = 'Metro Developers';
const DEFAULT_OG = '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg';

const normalizeCanonical = (canonical) => {
  if (!canonical) return null;
  if (canonical.startsWith('http')) return canonical;
  if (canonical === '/') return `${BASE_URL}/`;
  const clean = canonical.replace(/\/+$/, '');
  return `${BASE_URL}${clean.startsWith('/') ? clean : `/${clean}`}`;
};

export default function SEO({
  title,
  description,
  keywords       = null,
  canonical,
  ogUrl          = null,
  ogImage        = DEFAULT_OG,
  ogImageAlt     = 'Metro Developers — Industrial Sheds & Plots in Moraiya, Changodar, Bavla, Ahmedabad',
  ogType         = 'website',
  noIndex        = false,
  noindex        = false,
  schema         = null,
  structuredData = null,
  dateModified   = null,
}) {
  const fullCanonical = normalizeCanonical(canonical);
  const resolvedOgUrl = ogUrl ? normalizeCanonical(ogUrl) : fullCanonical;
  const fullOgImage   = ogImage.startsWith('http')
    ? ogImage
    : `${BASE_URL}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
  const isNoIndex     = Boolean(noIndex || noindex);
  const activeSchema  = schema ?? structuredData;

  const schemas = activeSchema
    ? Array.isArray(activeSchema)
      ? activeSchema.filter(Boolean)
      : [activeSchema]
    : [];

  // React 19's native metadata hoisting (used by react-helmet-async v3) appends
  // live head tags without replacing static pre-rendered tags. Clean up the
  // pre-rendered `[data-rh="true"]` placeholders once hydrated so only one
  // canonical, title, description, robots, and OG tag set exists in the live DOM.
  useLayoutEffect(() => {
    const staticTags = document.head.querySelectorAll('[data-rh="true"]');
    if (staticTags.length > 0) {
      staticTags.forEach((el) => el.remove());
    }
  }, []);

  return (
    <Helmet>
      {/* ── Core ── */}
      {title         && <title>{title}</title>}
      {description   && <meta name="description" content={description} />}
      {keywords      && <meta name="keywords"    content={keywords} />}
      {fullCanonical && <link rel="canonical"    href={fullCanonical} />}
      <meta
        name="robots"
        content={
          isNoIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      {dateModified && <meta name="revised" content={dateModified} />}

      {/* ── Open Graph ── */}
      {title         && <meta property="og:title"       content={title} />}
      {description   && <meta property="og:description" content={description} />}
      {resolvedOgUrl && <meta property="og:url"         content={resolvedOgUrl} />}
      <meta property="og:site_name"    content={SITE_NAME} />
      <meta property="og:image"        content={fullOgImage} />
      <meta property="og:image:width"  content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt"    content={ogImageAlt} />
      <meta property="og:type"         content={ogType} />
      <meta property="og:locale"       content="en_IN" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card"  content="summary_large_image" />
      {title       && <meta name="twitter:title"       content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image"     content={fullOgImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* ── JSON-LD Structured Data ── */}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}