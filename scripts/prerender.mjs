import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  SEO_ROUTES,
  LOCAL_MARKET_PAGES,
  GUIDE_PAGES,
  SITE_BASE_URL,
} from '../src/data/seoRoutes.js';
import { SSG_SHARE_ROUTES, PARK1_VIDEOS } from '../src/data/projectGalleries.js';
import {
  websiteSchema,
  homePageSchema,
  propertySchema,
  realEstateListingSchema,
  faqSchema,
  imageObjectSchema,
  socialProfileSchema,
  directorSchemas,
  homeIntroVideoSchema,
  park1ProgressVideosSchema,
  metroPark1Schema,
  metroPark1IndividualUnitsSchema,
  metroEstateSchema,
  metroEstateListingSchema,
  metroEstateIndividualUnitsSchema,
  metroEstateFaqSchema,
  park2GallerySchema,
  metroPark3Schema,
  metroPark3ListingSchema,
  metroPark3IndividualUnitsSchema,
  metroPark3FaqSchema,
  park3GallerySchema,
  metroValuesSchema,
  metroValuesListingSchema,
  metroValuesVideoSchema,
  metroValuesGallerySchema,
  metroArcadePageSchema,
  siteMapDatasetSchema,
  calculatorSchema,
  createLeaseLandingPageSchema,
  investmentComparisonSchema,
  createBreadcrumbSchema,
  createLocationPageSchema,
  createLocalMarketMediaSchemas,
  createArticleSchema,
  buildVideoObjectSchema,
} from '../src/utils/schemas.js';

const distDir = path.resolve(process.cwd(), 'dist');
const publicDir = path.resolve(process.cwd(), 'public');
const ssrDir = path.resolve(process.cwd(), 'dist-ssr');
const indexPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found, cannot prerender static routes');
  process.exit(1);
}

if (!fs.existsSync(ssrEntryPath)) {
  console.error('dist-ssr/entry-server.js not found, run vite build --ssr first');
  process.exit(1);
}

const { render: renderApp } = await import(pathToFileURL(ssrEntryPath).href);

const template = fs.readFileSync(indexPath, 'utf8');
const TODAY_ISO_DATETIME = '2026-12-28T10:00:00+05:30';

const imageDimCache = new Map();
const getImageDimensions = (imgPath) => {
  if (!imgPath || /^https?:\/\//i.test(imgPath)) return null;
  if (imageDimCache.has(imgPath)) return imageDimCache.get(imgPath);
  const fullPath = path.join(publicDir, imgPath.replace(/^\//, ''));
  let dims = null;
  try {
    const buf = fs.readFileSync(fullPath);
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf.length >= 24) {
      dims = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    } else if (buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        if (marker >= 0xc0 && marker <= 0xc3) {
          dims = { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
          break;
        }
        const len = buf.readUInt16BE(i + 2);
        if (len < 2) break;
        i += 2 + len;
      }
    }
  } catch {
    dims = null;
  }
  imageDimCache.set(imgPath, dims);
  return dims;
};

// React 19 + react-helmet-async v3 hoists metadata tags into the rendered string;
// strip those hoisted head tags from body HTML so <head> stays the single source of truth.
const stripHoistedHeadTags = (bodyHtml) =>
  bodyHtml
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta[^>]*>/gi, '')
    .replace(/<link[^>]*rel=["']canonical["'][^>]*\/?>/gi, '')
    .replace(/<script[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');

const renderRouteBody = (routePath) => {
  const { html } = renderApp(routePath);
  return stripHoistedHeadTags(html);
};

const CORE_ROUTE_META = {
  '/': {
    title: 'Metro Developers | Industrial Parks in Ahmedabad & Gujarat (MIP 1, 2, 3)',
    description:
      'Official website of Metro Developers — developers of Metro Industrial Park 1, 2, 3, Metro Values Logistics & Industrial Hub, and Metro Arcade across Moraiya, Changodar, Bavla, and Kheda, Gujarat.',
    keywords:
      'metro developers, metro industrial park, metro values, metro arcade, MIP 1, MIP 2, MIP 3, industrial sheds moraiya, industrial plots changodar, industrial plots bavla, logistics hub kheda',
    ogImage: '/images/metro-industrial-park-entrance-dawn.jpg',
    ogImageAlt: 'Metro Developers — Industrial Parks & Logistics Hubs in Gujarat',
  },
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
      'Clear-title NA industrial plots (312 to 1,930 sq.yds) for sale in Changodar (Moraiya), Ahmedabad. Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
    keywords:
      'industrial plots in changodar, industrial land for sale changodar, industrial plots in moraiya, industrial plots ahmedabad, NA industrial plots changodar, metro industrial park 2, MIP 2',
    ogImage: '/images/metro-industrial-park-2-moraiya-aerial.jpg',
    ogImageAlt: 'Metro Industrial Park 2 aerial 3D campus view of 23 clear-title NA industrial plots in Moraiya, Changodar, Ahmedabad',
  },
  '/metro-industrial-park-3': {
    title: 'Industrial Plots & Sheds for Sale in Bavla, Ahmedabad | Metro Industrial Park 3',
    description:
      '39 clear-title industrial plots and 38 industrial sheds (#24–#47, #59–#72) on Bavla–Rajoda Road, Ahmedabad. Wide heavy RCC roads, streetlights, Leveling & Puran for Industrial Plots, compound wall, 24/7 gated security.',
    keywords:
      'industrial plots in bavla, industrial sheds in bavla, industrial plots bavla ahmedabad, industrial land for sale in bavla, metro industrial park 3, MIP 3, industrial sheds bavla rajoda road',
    ogImage: '/images/metro-industrial-park-3-aerial-perspective.jpg',
    ogImageAlt: 'Metro Industrial Park 3 aerial perspective visual for 39 plots & 38 sheds on Bavla Rajoda Road',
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
      'Meet Metro Enterprise — founded in 2021 across Moraiya, Changodar, Bavla & NH 64. 86+ industrial sheds built & sold, clear-title NA industrial plots sold, 100% clear titles, and 6–8% industrial rental yields.',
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

const LOCAL_MARKET_BY_PATH = new Map(LOCAL_MARKET_PAGES.map((p) => [p.path, p]));
const GUIDE_BY_PATH = new Map(GUIDE_PAGES.map((p) => [p.path, p]));

const getSchemasForRoute = (routePath) => {
  if (routePath === '/') {
    return [
      websiteSchema,
      homePageSchema,
      realEstateListingSchema,
      metroPark1IndividualUnitsSchema,
      metroEstateIndividualUnitsSchema,
      metroPark3IndividualUnitsSchema,
      metroValuesSchema,
      homeIntroVideoSchema,
      faqSchema,
      imageObjectSchema,
      socialProfileSchema,
    ];
  }
  if (routePath === '/metro-industrial-park') {
    return [
      metroPark1Schema,
      propertySchema,
      realEstateListingSchema,
      metroPark1IndividualUnitsSchema,
      faqSchema,
      imageObjectSchema,
      park1ProgressVideosSchema,
    ];
  }
  if (routePath === '/metro-industrial-estate') {
    return [
      metroEstateSchema,
      metroEstateListingSchema,
      metroEstateIndividualUnitsSchema,
      park2GallerySchema,
      metroEstateFaqSchema,
    ];
  }
  if (routePath === '/metro-industrial-park-3') {
    return [
      metroPark3Schema,
      metroPark3ListingSchema,
      metroPark3IndividualUnitsSchema,
      park3GallerySchema,
      metroPark3FaqSchema,
    ];
  }
  if (routePath === '/metro-values') {
    return [
      metroValuesSchema,
      metroValuesListingSchema,
      metroValuesVideoSchema,
      metroValuesGallerySchema,
    ];
  }
  if (routePath === '/metro-arcade') {
    return [
      metroArcadePageSchema,
      propertySchema,
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Metro Arcade', path: '/metro-arcade' },
      ]),
    ];
  }
  if (routePath === '/site-map') {
    return [
      propertySchema,
      siteMapDatasetSchema,
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Interactive Site Map', path: '/site-map' },
      ]),
    ];
  }
  if (routePath === '/calculator') {
    return [
      propertySchema,
      calculatorSchema,
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'ROI Calculator', path: '/calculator' },
      ]),
    ];
  }
  if (routePath === '/contact') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${SITE_BASE_URL}/contact#webpage`,
        name: 'Contact Metro Industrial Park — Industrial Sheds in Moraiya, Ahmedabad',
        description:
          'Reach Metro Industrial Park by phone, WhatsApp, or visit our site in Moraiya, Changodar, Ahmedabad. Two directors available Mon–Sun, 11 AM–7 PM.',
        url: `${SITE_BASE_URL}/contact`,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
        about: { '@id': `${SITE_BASE_URL}/#metro-developers` },
        mainEntity: { '@id': `${SITE_BASE_URL}/#metro-developers` },
        datePublished: '2024-01-01T10:00:00+05:30',
        dateModified: TODAY_ISO_DATETIME,
      },
      propertySchema,
      ...directorSchemas,
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact Metro Industrial Park', path: '/contact' },
      ]),
    ];
  }
  if (routePath === '/why-choose-us') {
    return [
      propertySchema,
      ...directorSchemas,
      createArticleSchema({
        headline: 'Why Choose Metro Developers & About Us | Industrial Real Estate in Ahmedabad',
        description:
          'Learn about Metro Enterprise & Metro Developers, founded in 2021 with 86+ industrial sheds built & sold and clear-title NA industrial plots across Moraiya, Changodar, and Bavla, direct director leadership, clear-title NA compliance, and 16–20% total annual returns.',
        path: '/why-choose-us',
        keywords: [
          'why choose metro developers',
          'about metro developers ahmedabad',
          'metro enterprise moraiya directors',
          'industrial sheds ROI ahmedabad',
          'clear title NA industrial plots gujarat',
        ],
      }),
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Why Choose Us & About', path: '/why-choose-us' },
      ]),
    ];
  }

  const localPage = LOCAL_MARKET_BY_PATH.get(routePath);
  if (localPage) {
    const primaryPlaceSchema =
      localPage.targetProjectUrl === '/metro-industrial-park-3'
        ? metroPark3Schema
        : localPage.targetProjectUrl === '/metro-industrial-estate'
          ? metroEstateSchema
          : propertySchema;
    const baseListingSchema =
      localPage.targetProjectUrl === '/metro-industrial-park-3'
        ? metroPark3ListingSchema
        : localPage.targetProjectUrl === '/metro-industrial-estate'
          ? metroEstateListingSchema
          : realEstateListingSchema;
    const schemas = [
      primaryPlaceSchema,
      {
        ...baseListingSchema,
        name: localPage.schemaName,
        description: localPage.description,
        url: `${SITE_BASE_URL}${localPage.path}`,
      },
      createLocationPageSchema({
        pageTitle: localPage.title,
        pageDescription: localPage.description,
        path: localPage.path,
        locationName: localPage.locationName,
        focusKeyword: localPage.focusKeyword,
      }),
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: localPage.breadcrumb, path: localPage.path },
      ]),
      ...createLocalMarketMediaSchemas(localPage),
    ];
    if (localPage.isLeaseFocused) schemas.push(createLeaseLandingPageSchema(localPage));
    if (localPage.showInvestmentComparison || localPage.path === '/investment-in-real-estate-in-ahmedabad') {
      schemas.push(investmentComparisonSchema);
    }
    if (localPage.faqs?.length) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: localPage.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
    }
    return schemas;
  }

  const guidePage = GUIDE_BY_PATH.get(routePath);
  if (guidePage) {
    const schemas = [
      propertySchema,
      createArticleSchema({
        headline: guidePage.title,
        description: guidePage.description,
        path: guidePage.path,
        keywords: guidePage.keywords.split(',').map((item) => item.trim()),
        image: guidePage.image,
        datePublished: guidePage.datePublished,
        dateModified: guidePage.dateModified,
        citations: guidePage.sources || [],
      }),
      createBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: guidePage.breadcrumb, path: guidePage.path },
      ]),
    ];
    if (guidePage.faqs?.length) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guidePage.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
    }
    return schemas;
  }

  return [];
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

const serializeJsonLd = (schema) =>
  JSON.stringify(schema).replaceAll('<', '\\u003c');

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
  schemas = [],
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

  const headEnd = out.indexOf('</head>');
  const headPart = headEnd !== -1 ? out.slice(0, headEnd) : out;
  const restPart = headEnd !== -1 ? out.slice(headEnd) : '';

  const replaceHeadRegex = (src, pattern, replacement) => {
    // Only operate outside HTML comments so comments can never swallow tags.
    return src.replace(/(<!--[\s\S]*?-->)|([\s\S]*?)(?=<!--|$)/g, (m, comment, code) => {
      if (comment) return comment;
      return code ? code.replace(pattern, () => replacement) : '';
    });
  };

  let head = headPart;

  if (title) {
    head = replaceHeadRegex(
      head,
      /<title[^>]*>[\s\S]*?<\/title>/i,
      `<title data-rh="true">${escapeHtmlText(title)}</title>`,
    );
    head = replaceHeadRegex(
      head,
      /<meta[^>]*property=["']og:title["'][^>]*>/i,
      `<meta data-rh="true" property="og:title" content="${escapeHtmlAttr(title)}" />`,
    );
    head = replaceHeadRegex(
      head,
      /<meta[^>]*name=["']twitter:title["'][^>]*>/i,
      `<meta data-rh="true" name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
    );
  }

  if (description) {
    head = replaceHeadRegex(
      head,
      /<meta[^>]*name=["']description["'][^>]*>/i,
      `<meta data-rh="true" name="description" content="${escapeHtmlAttr(description)}" />`,
    );
    head = replaceHeadRegex(
      head,
      /<meta[^>]*property=["']og:description["'][^>]*>/i,
      `<meta data-rh="true" property="og:description" content="${escapeHtmlAttr(description)}" />`,
    );
    head = replaceHeadRegex(
      head,
      /<meta[^>]*name=["']twitter:description["'][^>]*>/i,
      `<meta data-rh="true" name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
    );
  }

  if (keywords) {
    head = replaceHeadRegex(
      head,
      /<meta[^>]*name=["']keywords["'][^>]*>/i,
      `<meta data-rh="true" name="keywords" content="${escapeHtmlAttr(keywords)}" />`,
    );
  } else {
    head = replaceHeadRegex(head, /<meta[^>]*name=["']keywords["'][^>]*>\s*/i, '');
  }

  head = replaceHeadRegex(
    head,
    /<meta[^>]*name=["']robots["'][^>]*>/i,
    `<meta data-rh="true" name="robots" content="${robotsValue}" />`,
  );
  head = replaceHeadRegex(
    head,
    /<link[^>]*rel=["']canonical["'][^>]*>/i,
    `<link data-rh="true" rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  );
  head = replaceHeadRegex(
    head,
    /<meta[^>]*property=["']og:url["'][^>]*>/i,
    `<meta data-rh="true" property="og:url" content="${escapeHtmlAttr(ogUrl)}" />`,
  );
  head = replaceHeadRegex(
    head,
    /<meta[^>]*property=["']og:image["'][^>]*>/i,
    `<meta data-rh="true" property="og:image" content="${escapeHtmlAttr(fullOgImage)}" />`,
  );

  const dims = getImageDimensions(ogImage);
  if (dims?.width && dims?.height) {
    head = replaceHeadRegex(
      head,
      /<meta[^>]*property=["']og:image:width["'][^>]*>/i,
      `<meta data-rh="true" property="og:image:width" content="${dims.width}" />`,
    );
    head = replaceHeadRegex(
      head,
      /<meta[^>]*property=["']og:image:height["'][^>]*>/i,
      `<meta data-rh="true" property="og:image:height" content="${dims.height}" />`,
    );
  } else {
    head = replaceHeadRegex(head, /<meta[^>]*property=["']og:image:width["'][^>]*>\s*/i, '');
    head = replaceHeadRegex(head, /<meta[^>]*property=["']og:image:height["'][^>]*>\s*/i, '');
  }

  head = replaceHeadRegex(
    head,
    /<meta[^>]*property=["']og:image:alt["'][^>]*>/i,
    `<meta data-rh="true" property="og:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
  );
  head = replaceHeadRegex(
    head,
    /<meta[^>]*name=["']twitter:image["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image" content="${escapeHtmlAttr(fullOgImage)}" />`,
  );
  head = replaceHeadRegex(
    head,
    /<meta[^>]*name=["']twitter:image:alt["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image:alt" content="${escapeHtmlAttr(ogImageAlt)}" />`,
  );

  out = `${head}${restPart}`;

  if (schemas.length > 0) {
    const schemaScripts = schemas
      .filter(Boolean)
      .map(
        (s) =>
          `  <script data-rh="true" type="application/ld+json">${serializeJsonLd(s)}</script>`,
      )
      .join('\n');
    out = out.replace('</head>', `${schemaScripts}\n</head>`);
  }

  const bodyHtml = renderRouteBody(routePath);
  out = out.replace('<div id="root"></div>', () => `<div id="root">${bodyHtml}</div>`);

  return out;
};

let generatedCount = 0;

for (const route of SEO_ROUTES) {
  const meta = ROUTE_META_BY_PATH[route.path];
  if (!meta) {
    console.warn(`Missing CORE_ROUTE_META for prerender route: ${route.path}`);
    continue;
  }

  const routeSchemas = getSchemasForRoute(route.path);
  const routeHtml = applyRouteMeta(template, {
    routePath: route.path,
    ...meta,
    schemas: routeSchemas,
  });

  if (route.path === '/') {
    fs.writeFileSync(indexPath, routeHtml, 'utf8');
  } else {
    const cleanPath = route.path.startsWith('/') ? route.path.slice(1) : route.path;
    const cleanHtmlFile = path.join(distDir, `${cleanPath}.html`);
    fs.mkdirSync(path.dirname(cleanHtmlFile), { recursive: true });
    fs.writeFileSync(cleanHtmlFile, routeHtml, 'utf8');
  }

  generatedCount++;
}

let shareCount = 0;
for (const shareRoute of SSG_SHARE_ROUTES) {
  const cleanPath = shareRoute.path.startsWith('/') ? shareRoute.path.slice(1) : shareRoute.path;
  const park1VidMatch = /^\/metro-industrial-park\/gallery\/(\d+)$/.exec(shareRoute.path);
  const slideOneBased = park1VidMatch ? Number.parseInt(park1VidMatch[1], 10) : 0;
  const videoIdx = slideOneBased - 7; // Items 7, 8, 9 correspond to PARK1_VIDEOS[0..2]
  const shareSchemas =
    videoIdx >= 0 && videoIdx < PARK1_VIDEOS.length
      ? [buildVideoObjectSchema(PARK1_VIDEOS[videoIdx])]
      : [];

  const shareHtml = applyRouteMeta(template, {
    routePath: shareRoute.path,
    canonicalPath: shareRoute.canonical,
    ogUrlPath: shareRoute.path,
    title: shareRoute.title,
    description: shareRoute.description,
    ogImage: shareRoute.ogImage,
    ogImageAlt: shareRoute.ogImageAlt,
    schemas: shareSchemas,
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

try {
  fs.rmSync(ssrDir, { recursive: true, force: true });
} catch {
  // Ignore temp cleanup errors
}

console.log(
  `Successfully prerendered full HTML & JSON-LD for ${generatedCount} canonical routes + ${shareCount} gallery/drawing share pages + 404.html in dist/`
);
