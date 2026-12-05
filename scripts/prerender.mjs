import fs from 'node:fs';
import path from 'node:path';
import {
  SEO_ROUTES,
  LOCAL_MARKET_PAGES,
  GUIDE_PAGES,
  SITE_BASE_URL,
} from '../src/data/seoRoutes.js';
import { SSG_SHARE_ROUTES } from '../src/data/projectGalleries.js';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found, cannot prerender static routes');
  process.exit(1);
}

const template = fs.readFileSync(indexPath, 'utf8');

const CORE_ROUTE_META = {
  '/metro-industrial-park': {
    title: 'Industrial Sheds for Lease & Sale in Changodar, Ahmedabad | Metro Industrial Park 1',
    description:
      'Ready industrial sheds & warehouses for lease and outright sale in Changodar (Moraiya), Ahmedabad on NH 47. 4,000 to 50,000 sq.ft, 60ft RCC roads, 24/7 security. Contact for per sq.ft lease rates & purchase pricing.',
    keywords:
      'industrial shed for rent changodar, industrial shed for lease changodar ahmedabad, warehouse for rent changodar, warehouse on lease ahmedabad, industrial shed for sale changodar, industrial shed in changodar, industrial shed in moraiya, metro industrial park 1, MIP 1',
    ogImage: '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg',
    ogImageAlt: 'Industrial sheds for lease and sale in Changodar Ahmedabad — Metro Industrial Park 1',
  },
  '/metro-industrial-estate': {
    title: 'Industrial Plots for Sale in Changodar, Ahmedabad | Metro Industrial Park 2',
    description:
      'Clear-title NA industrial plots (312 to 1,930 sq.yds) for sale in Changodar (Moraiya), Ahmedabad to Build Your Own Shed. Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
    keywords:
      'industrial plots in changodar, industrial land for sale changodar, industrial plots in moraiya, industrial plots ahmedabad, build your own shed ahmedabad, NA industrial plots changodar, metro industrial park 2, MIP 2',
    ogImage: '/images/metro-industrial-park-2-byos-aerial.jpg',
    ogImageAlt: 'Metro Industrial Park 2 BYOS plots aerial concept visual (AI-generated image) in Moraiya, Changodar, Ahmedabad',
  },
  '/metro-industrial-park-3': {
    title: 'Industrial Plots & Sheds for Sale in Bavla, Ahmedabad | Metro Industrial Park 3',
    description:
      '39 clear-title BYOS industrial plots and 38 industrial sheds (#24–#47, #59–#72) on Bavla–Rajoda Road, Ahmedabad. Wide heavy RCC roads, streetlights, Puran leveling, compound wall, 24/7 gated security.',
    keywords:
      'industrial plots in bavla, industrial sheds in bavla, industrial plots bavla ahmedabad, industrial land for sale in bavla, build your own shed bavla, metro industrial park 3, MIP 3, industrial sheds bavla rajoda road',
    ogImage: '/images/metro-industrial-park-3-byos-aerial.jpg',
    ogImageAlt: 'Metro Industrial Park 3 aerial concept visual (AI-generated image) for 39 plots & 38 sheds on Bavla Rajoda Road',
  },
  '/metro-values': {
    title: 'Metro Values Logistics & Industrial Hub | New Launch on NH 64, Kheda',
    description:
      'New Launch: Metro-Values Logistics & Industrial Hub on NH 64 (Ahmedabad–Kheda Highway). Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Office (2,997 sq.ft), Cafeteria (290 sq.ft), Garden (3,157 sq.ft), truck parking & staff quarters.',
    keywords:
      'metro values logistics hub, metro values industrial hub, 68432 sqft warehouse ahmedabad kheda, 42150 sqft warehouse nh 64, logistics hub kheda, metro developers new launch',
    ogImage: '/images/metro-values-site-map.jpg',
    ogImageAlt: 'Metro-Values Logistics Hub Official Site Map with Area Specifications',
  },
  '/metro-arcade': {
    title: 'Commercial Shops and warehouses in Moraiya, Changodar, Ahmedabad | Metro Arcade',
    description:
      'Book commercial shops and warehouses in Moraiya, Changodar, Ahmedabad. Metro Arcade offers G+1 RCC construction, main-road visibility, and personal parking for retail and office use.',
    keywords:
      'commercial shops moraiya, shops changodar, commercial property ahmedabad, retail shops in moraiya, main road commercial shops changodar',
    ogImage: '/images/arcade-top.jpeg',
    ogImageAlt: 'Commercial shops and warehouses in Moraiya Changodar Ahmedabad',
  },
  '/contact': {
    title: 'Contact Metro Industrial Park | Industrial Sheds Moraiya, Ahmedabad',
    description:
      'Inquire about industrial sheds for sale or lease in Moraiya, Changodar, Ahmedabad. Call or WhatsApp +91 98242 35642 or +91 63567 66767 — Mon to Sun, 11 AM–7 PM.',
    ogImage: '/images/metro-industrial-park-office-changodar.jpg',
    ogImageAlt: 'Metro Developers Contact Office in Moraiya Changodar Ahmedabad',
  },
  '/calculator': {
    title: 'Industrial Shed ROI Calculator for Moraiya, Changodar, Ahmedabad',
    description:
      'Calculate ROI, rental yield, and estimated returns for industrial sheds and warehouses in Moraiya, Changodar, and Ahmedabad.',
    ogImage: '/images/warehouse-unit-lease-changodar-ahmedabad.jpg',
    ogImageAlt: 'Industrial shed ROI calculator for Moraiya Changodar Ahmedabad',
  },
  '/why-choose-us': {
    title: 'Why Choose Us & About Metro Developers | Industrial Real Estate Ahmedabad',
    description:
      'Meet Metro Enterprise — founded in 2021 across Moraiya, Changodar, Bavla & NH 64. 86+ industrial sheds built & sold, BYOS NA plots sold, 100% clear titles, and 6–8% industrial rental yields.',
    keywords:
      'why choose metro developers, about metro developers, metro enterprise ahmedabad, industrial shed developers moraiya changodar, industrial plots bavla, industrial real estate roi gujarat',
    ogImage: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
    ogImageAlt: 'Metro Developers Track Record & Why Choose Industrial Real Estate',
  },
  '/site-map': {
    title: 'Interactive Site Map | Metro Industrial Parks (MIP 1, 2 & 3)',
    description:
      'Live shed and plot availability across Metro Industrial Park 1 (63 sheds), Park 2 (23 plots), and Park 3 (39 plots & 38 sheds) with official SQ.YD and SQ.MT schedules.',
    ogImage: '/images/metro-industrial-park-site-plan-moraiya.jpg',
    ogImageAlt: 'Industrial shed and plot availability map in Moraiya Changodar Bavla Ahmedabad',
  },
};

const ROUTE_META_BY_PATH = {
  ...CORE_ROUTE_META,
  ...Object.fromEntries(
    [...LOCAL_MARKET_PAGES, ...GUIDE_PAGES].map((p) => [
      p.path,
      {
        title: p.title,
        description: p.description,
        keywords: p.keywords,
        ogImage: p.image,
        ogImageAlt: p.ogImageAlt,
      },
    ]),
  ),
};

const escapeHtmlAttr = (str) =>
  String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const escapeHtmlText = (str) =>
  String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const toFullUrl = (routePath) =>
  routePath === '/'
    ? `${SITE_BASE_URL}/`
    : `${SITE_BASE_URL}${routePath.startsWith('/') ? routePath : `/${routePath}`}`;

const applyRouteMeta = (html, {
  routePath,
  canonicalPath,
  ogUrlPath,
  title,
  description,
  keywords,
  ogImage = '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg',
  ogImageAlt = 'Metro Developers — Industrial Sheds & Plots in Ahmedabad',
  noIndex = false,
}) => {
  const canonicalUrl = toFullUrl(canonicalPath || routePath);
  const ogUrl = toFullUrl(ogUrlPath || routePath);
  const fullOgImage = ogImage.startsWith('http')
    ? ogImage
    : `${SITE_BASE_URL}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
  const robotsValue = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  let out = html;

  if (title) {
    out = out.replace(
      /<title[^>]*>[\s\S]*?<\/title>/i,
      `<title data-rh="true">${escapeHtmlText(title)}</title>`,
    );
    out = out.replace(
      /<meta[^>]*property=["']og:title["'][^>]*>/i,
      `<meta data-rh="true" property="og:title" content="${escapeHtmlAttr(title)}" />`,
    );
    out = out.replace(
      /<meta[^>]*name=["']twitter:title["'][^>]*>/i,
      `<meta data-rh="true" name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
    );
  }

  if (description) {
    out = out.replace(
      /<meta[^>]*name=["']description["'][^>]*>/i,
      `<meta data-rh="true" name="description" content="${escapeHtmlAttr(description)}" />`,
    );
    out = out.replace(
      /<meta[^>]*property=["']og:description["'][^>]*>/i,
      `<meta data-rh="true" property="og:description" content="${escapeHtmlAttr(description)}" />`,
    );
    out = out.replace(
      /<meta[^>]*name=["']twitter:description["'][^>]*>/i,
      `<meta data-rh="true" name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
    );
  }

  if (keywords) {
    out = out.replace(
      /<meta[^>]*name=["']keywords["'][^>]*>/i,
      `<meta data-rh="true" name="keywords" content="${escapeHtmlAttr(keywords)}" />`,
    );
  } else {
    out = out.replace(/<meta[^>]*name=["']keywords["'][^>]*>\s*/i, '');
  }

  out = out.replace(
    /<meta[^>]*name=["']robots["'][^>]*>/i,
    `<meta data-rh="true" name="robots" content="${robotsValue}" />`,
  );
  out = out.replace(
    /<link[^>]*rel=["']canonical["'][^>]*>/i,
    `<link data-rh="true" rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  );
  out = out.replace(
    /<meta[^>]*property=["']og:url["'][^>]*>/i,
    `<meta data-rh="true" property="og:url" content="${escapeHtmlAttr(ogUrl)}" />`,
  );
  out = out.replace(
    /<meta[^>]*property=["']og:image["'][^>]*>/i,
    `<meta data-rh="true" property="og:image" content="${escapeHtmlAttr(fullOgImage)}" />`,
  );
  out = out.replace(
    /<meta[^>]*property=["']og:image:alt["'][^>]*>/i,
    `<meta data-rh="true" property="og:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
  );
  out = out.replace(
    /<meta[^>]*name=["']twitter:image["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image" content="${escapeHtmlAttr(fullOgImage)}" />`,
  );
  out = out.replace(
    /<meta[^>]*name=["']twitter:image:alt["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
  );

  return out;
};

let generatedCount = 0;

for (const route of SEO_ROUTES) {
  if (route.path === '/') continue;

  const meta = ROUTE_META_BY_PATH[route.path];
  if (!meta) {
    console.warn(`Missing CORE_ROUTE_META for prerender route: ${route.path}`);
    continue;
  }

  const cleanPath = route.path.startsWith('/') ? route.path.slice(1) : route.path;
  const routeHtml = applyRouteMeta(template, {
    routePath: route.path,
    ...meta,
  });

  const cleanHtmlFile = path.join(distDir, `${cleanPath}.html`);
  fs.mkdirSync(path.dirname(cleanHtmlFile), { recursive: true });
  fs.writeFileSync(cleanHtmlFile, routeHtml, 'utf8');

  generatedCount++;
}

let shareCount = 0;
for (const shareRoute of SSG_SHARE_ROUTES) {
  const cleanPath = shareRoute.path.startsWith('/') ? shareRoute.path.slice(1) : shareRoute.path;
  const shareHtml = applyRouteMeta(template, {
    routePath: shareRoute.path,
    canonicalPath: shareRoute.canonical,
    ogUrlPath: shareRoute.path,
    title: shareRoute.title,
    description: shareRoute.description,
    ogImage: shareRoute.ogImage,
    ogImageAlt: shareRoute.ogImageAlt,
  });

  const shareHtmlFile = path.join(distDir, `${cleanPath}.html`);
  fs.mkdirSync(path.dirname(shareHtmlFile), { recursive: true });
  fs.writeFileSync(shareHtmlFile, shareHtml, 'utf8');
  shareCount++;
}

// Static 404 page with explicit noindex, nofollow
const notFoundHtml = applyRouteMeta(template, {
  routePath: '/404',
  title: 'Page Not Found (404) – Metro Developers',
  description:
    "The page you're looking for doesn't exist. Browse Metro Industrial Park's available industrial sheds and plots in Moraiya, Changodar, Bavla, and Kheda.",
  noIndex: true,
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(
  `Successfully prerendered route-specific HTML for ${generatedCount} canonical routes + ${shareCount} gallery/drawing share pages + 404.html in dist/`
);
