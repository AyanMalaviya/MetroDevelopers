// src/pages/LocalMarketPage.jsx
import { useRef, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Building2, Check, ExternalLink, MapPin, Phone,
  Factory, Truck, Shield, ShieldCheck, Droplets,
  Award, Ruler, Plus, Minus, Film, Camera, Layers, Lightbulb,
} from 'lucide-react';
import { FaWhatsapp, FaRoad } from 'react-icons/fa';
import SEO from '../components/SEO/SEO';
import { useTheme } from '../context/ThemeContext';
import { LOCAL_MARKET_PAGES } from '../data/seoRoutes';
import { getMediaBundleForRoute } from '../data/projectGalleries';
import { toFastImage } from '../utils/fastImages';
import {
  createBreadcrumbSchema,
  createLocationPageSchema,
  createLocalMarketMediaSchemas,
  propertySchema,
  realEstateListingSchema,
  metroEstateSchema,
  metroEstateListingSchema,
  metroPark3Schema,
  metroPark3ListingSchema,
  metroLeaseLandingPageSchema,
  investmentComparisonSchema,
} from '../utils/schemas';
import TenantSpecTable from '../components/Projects/TenantSpecTable';
import DriveTimeMatrix from '../components/Projects/DriveTimeMatrix';
import InvestmentComparisonTable from '../components/Projects/InvestmentComparisonTable';

// ─── Constants & Tokens ──────────────────────────────────────────────────────

const EASE = [0.16, 1, 0.3, 1];

const SITE_PROFILES = {
  '/metro-industrial-park': {
    corridorTag: 'Near NH 47 (Sarkhej–Bavla)',
    statusLabel: 'Available Now · Moraiya',
    overviewImage: '/images/metro-industrial-park-entrance-security-moraiya.jpg',
    overviewImageAiGenerated: false,
    overviewAlt: 'Metro Industrial Park 1 entrance with 24/7 CCTV security in Moraiya, Changodar',
    eyebrow: 'Metro Industrial Park 1 · Near NH 47',
    headingStart: 'Premier Industrial Space on the',
    headingAccent: 'Sarkhej–Bavla Corridor',
    paragraphs: [
      'Metro Industrial Park 1 is a fully-serviced industrial development spread across 54,000 sq. yards in Moraiya, Changodar — minutes from NH 47. It hosts 63 industrial units ranging from 4,000 to 50,000 sq.ft, built for manufacturing, logistics, and warehousing at every scale.',
      'Investors target 6–8% annual rental yield alongside 10–12% yearly land appreciation in Ahmedabad\'s highest-velocity industrial belt.',
    ],
    specs: [
      ['Unit Sizes', '4,000 – 50,000 sq.ft'],
      ['Structure', 'High Clear-Span PEB'],
      ['Road Width', '60 ft heavy RCC internally'],
      ['Possession', '90 days from agreement'],
    ],
    features: [
      {
        code: 'SPEC 01',
        icon: Ruler,
        title: 'Flexible Unit Sizes',
        desc: '4,000–50,000 sq.ft units for manufacturing and warehousing.',
        img: '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg',
        imgAlt: 'Industrial shed units of various sizes at Metro Industrial Park 1 Moraiya',
      },
      {
        code: 'SPEC 02',
        icon: FaRoad,
        title: '60 ft RCC Roads',
        desc: '60 ft heavy RCC roads for multi-axle container trailers.',
        img: '/images/60ft-road-metro-industrial-park-ahmedabad.jpg',
        imgAlt: '60 ft wide RCC road inside Metro Industrial Park 1 Ahmedabad',
      },
      {
        code: 'SPEC 03',
        icon: Shield,
        title: '24/7 CCTV Security',
        desc: 'Round-the-clock HD CCTV surveillance and gated security guards.',
        img: '/images/metro-industrial-park-entrance-security-moraiya.jpg',
        imgAlt: 'CCTV security at Metro Industrial Park 1 entrance Moraiya Ahmedabad',
      },
      {
        code: 'SPEC 04',
        icon: Truck,
        title: 'Highway Connectivity',
        desc: 'Direct access to NH 47 and Changodar–Moraiya industrial belt.',
        img: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
        imgAlt: 'Aerial layout showing highway connectivity of Metro Industrial Park 1 Moraiya',
      },
      {
        code: 'SPEC 05',
        icon: Droplets,
        title: '24/7 Water Supply',
        desc: 'Dedicated pressurized water supply for every unit.',
        img: null,
        imgAlt: null,
      },
      {
        code: 'SPEC 06',
        icon: Award,
        title: 'Quick 90-Day Possession',
        desc: 'Fast possession timeline from agreement to key handover.',
        img: null,
        imgAlt: null,
      },
    ],
    faqSubtitle: 'Direct answers on titles, lease structures, sizing, and possession timelines.',
    mapHeading: 'Moraiya, Changodar · Near NH 47 · Ahmedabad',
    mapEmbedSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.97909554353!2d72.41748307531053!3d22.914141879249897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9729d95d01c7%3A0xf5a131a39485c5f6!2sMetro%20industrial%20park%20moraiya!5e1!3m2!1sen!2sin!4v1767639082192!5m2!1sen!2sin',
    mapTitle: 'Metro Industrial Park 1 location map — Moraiya Ahmedabad',
    mapDirectionsUrl: 'https://maps.app.goo.gl/6fBawQdYxcmUw3WE6',
    siteMapTab: 'park1',
    featuredSummary: 'Review full MIP 1 unit schedules, site photography, live shed availability, and ROI calculator.',
    ctaHighlight: 'NH 47 corridor',
  },
  '/metro-industrial-estate': {
    corridorTag: 'Opp. MIP 1, Moraiya · Near NH 47',
    statusLabel: 'Bookings Open · Moraiya Plots',
    overviewImage: '/images/metro-industrial-park-2-moraiya-aerial.jpg',
    overviewImageAiGenerated: false,
    overviewAlt: 'Metro Industrial Park 2 clear-title NA industrial plots aerial 3D campus view in Moraiya, Changodar',
    eyebrow: 'Metro Industrial Park 2 · Moraiya, Changodar',
    headingStart: 'Clear-Title NA Industrial Plots in',
    headingAccent: 'Moraiya, Changodar',
    paragraphs: [
      'Metro Industrial Park 2 (MIP 2) is located directly opposite Metro Industrial Park 1 across a leveled 17,545 sq.yard campus in Moraiya, Changodar — near NH 47.',
      'It provides 23 clear-title NA industrial plots from 312 to 1,931 sq.yd across Blocks A, B, and C, with Leveling / Puran completed and wide heavy RCC roads ready.',
    ],
    specs: [
      ['Campus Area', '17,545 sq.yd'],
      ['Total Units', '23 Industrial Plots (NA)'],
      ['Plot Range', '312 – 1,931 sq.yd'],
      ['Ground Work', 'Leveling / Puran Completed'],
    ],
    features: [
      {
        code: 'INFRA 01',
        icon: Ruler,
        title: '23 Clear-Title Industrial Plots',
        desc: '312 to 1,931 sq.yd NA plots eligible for contiguous merging across Blocks A, B & C.',
        img: '/images/metro-industrial-park-2-3d-front-right-aerial.jpg',
        imgAlt: 'Metro Industrial Park 2 3D aerial view of 23 clear-title industrial plots in Moraiya',
      },
      {
        code: 'INFRA 02',
        icon: FaRoad,
        title: 'Wide Heavy RCC Roads',
        desc: 'Wide heavy-duty internal RCC roads engineered for multi-axle industrial trucks.',
        img: '/images/metro-industrial-park-2-3d-main-entrance-highway.jpg',
        imgAlt: 'Metro Industrial Park 2 main gate and 60 ft heavy RCC entry corridor',
      },
      {
        code: 'INFRA 03',
        icon: Layers,
        title: 'Leveling / Puran Completed',
        desc: 'Precision soil filling and mechanical ground leveling completed on site.',
        img: '/images/metro-industrial-park-2-site-plan.jpg',
        imgAlt: 'Metro Industrial Park 2 master CAD site plan for 23 industrial plots',
      },
      {
        code: 'INFRA 04',
        icon: ShieldCheck,
        title: '24/7 Gated Security',
        desc: 'Dedicated entrance security cabin with trained round-the-clock guards.',
        img: '/images/metro-industrial-park-2-3d-aerial-front-angle.jpg',
        imgAlt: 'Metro Industrial Park 2 highway entrance gate and 24/7 security archway',
      },
      {
        code: 'INFRA 05',
        icon: Lightbulb,
        title: 'Street Lights',
        desc: 'Systematic street lighting installed across internal park roads.',
        img: '/images/metro-industrial-park-2-area-table.png',
        imgAlt: 'Metro Industrial Park 2 official plot area schedule in sq.yd and sq.mt',
      },
      {
        code: 'INFRA 06',
        icon: Building2,
        title: 'Compound Wall',
        desc: 'Full perimeter boundary compound wall securing the 23-plot campus.',
        img: '/images/metro-industrial-park-2-3d-campus-north-west.jpg',
        imgAlt: 'Metro Industrial Park 2 full perimeter compound wall and west flank road view',
      },
    ],
    faqSubtitle: 'Direct answers on NA titles, plot dimensions, Leveling / Puran, and infrastructure.',
    mapHeading: 'Opp. MIP 1 · Moraiya, Changodar · Ahmedabad',
    mapEmbedSrc: 'https://maps.google.com/maps?q=22.9138011,72.4212934&z=16&output=embed',
    mapTitle: 'Metro Industrial Park 2 location map — Moraiya, Changodar, Ahmedabad',
    mapDirectionsUrl: 'https://maps.app.goo.gl/oBMDfb38sNuo4pjD9',
    siteMapTab: 'estate',
    featuredSummary: 'Inspect all 23 MIP 2 plot schedules, CAD site map, live plot status, and plot area calculator.',
    ctaHighlight: 'Moraiya–Changodar belt',
  },
  '/metro-industrial-park-3': {
    corridorTag: 'Bavla – Rajoda Road · Near NH 47',
    statusLabel: 'Bookings Open · Bavla',
    overviewImage: '/images/metro-industrial-park-3-industrial-plots-aerial.jpg',
    overviewImageAiGenerated: true,
    overviewAlt: 'Metro Industrial Park 3 aerial concept visual showing 39 industrial plots and 38 sheds on Bavla Rajoda Road',
    eyebrow: 'Metro Industrial Park 3 · Bavla – Rajoda Road',
    headingStart: 'Master-Planned Plots & Sheds on',
    headingAccent: 'Bavla–Rajoda Road',
    paragraphs: [
      'Metro Industrial Park 3 (MIP 3) is spread across 59,508 sq. yards (~60,000 SQYD) directly on Bavla – Rajoda Road, Ahmedabad — close to Bavla GIDC and NH 47.',
      'The campus comprises 39 clear-title NA industrial plots (#1–23, #48–58, #73–77) and 38 industrial sheds (#24–47 & #59–72) from 300 to 2,876 sq.yd, with wide 18m & 12m heavy RCC roads and leveling & Puran for the Industrial Plots.',
    ],
    specs: [
      ['Campus Area', '59,508 sq.yd (~60,000 SQYD)'],
      ['Unit Mix', '39 Industrial Plots · 38 Sheds'],
      ['Unit Size Range', '300 – 2,876 sq.yd'],
      ['Road Width', '18m (~60 ft) & 12m heavy RCC'],
      ['Plot Ground Work', 'Leveling / Puran (Industrial Plots)'],
    ],
    features: [
      {
        code: 'INFRA 01',
        icon: Ruler,
        title: '39 Industrial Plots & 38 Sheds',
        desc: '300 to 2,876 sq.yd industrial plots plus 38 planned sheds (#24–#47, #59–#72) across a ~60,000 sq.yd campus.',
        img: '/images/metro-industrial-park-3-sheds-3d-aerial-loading-view.jpg',
        imgAlt: 'Metro Industrial Park 3 Sheds and Plots 3D aerial view on Bavla Rajoda Road',
      },
      {
        code: 'INFRA 02',
        icon: FaRoad,
        title: '18m & 12m Heavy RCC Roads',
        desc: '18.00-meter (~60 ft) main boulevard and 12.00-meter internal roads built for container trailers.',
        img: '/images/metro-industrial-park-3-sheds-internal-road-corridor-view.jpg',
        imgAlt: 'Wide heavy internal road corridor inside Metro Industrial Park 3 Bavla',
      },
      {
        code: 'INFRA 03',
        icon: Layers,
        title: 'Plot Leveling / Puran',
        desc: 'Soil filling and mechanical ground leveling provided specifically for the 39 Industrial Plots (#1–23, #48–58, #73–77).',
        img: '/images/metro-industrial-park-3-site-plan.jpg',
        imgAlt: 'Metro Industrial Park 3 master CAD layout plan for 77 plots and sheds in Bavla',
      },
      {
        code: 'INFRA 04',
        icon: ShieldCheck,
        title: '24/7 Gated Security',
        desc: 'Dedicated gated entrance with security cabin and trained round-the-clock guards.',
        img: null,
        imgAlt: null,
      },
      {
        code: 'INFRA 05',
        icon: Lightbulb,
        title: 'LED Street Lights & Compound Wall',
        desc: 'High-lumen internal road lighting and full perimeter compound wall securing the park.',
        img: null,
        imgAlt: null,
      },
      {
        code: 'INFRA 06',
        icon: Building2,
        title: '100% Clear NA Industrial Title',
        desc: 'Approved Non-Agricultural industrial zone on Bavla–Rajoda Road near NH 47.',
        img: null,
        imgAlt: null,
      },
    ],
    faqSubtitle: 'Direct answers on NA titles, plot & shed mix, Leveling / Puran, and Bavla connectivity.',
    mapHeading: 'Bavla – Rajoda Road · Near NH 47 · Ahmedabad',
    mapEmbedSrc: 'https://maps.google.com/maps?q=22.8443566,72.3762037&z=15&output=embed',
    mapTitle: 'Metro Industrial Park 3 location map — Bavla Rajoda Road, Ahmedabad',
    mapDirectionsUrl: 'https://maps.app.goo.gl/5SaRAjuzrQzLjoZh9',
    siteMapTab: 'park3',
    featuredSummary: 'Explore all 39 MIP 3 industrial plots, 38 industrial sheds (#24–#47, #59–#72), 3D renders, and Bavla site map.',
    ctaHighlight: 'Bavla–Rajoda corridor',
  },
};

const ALL_PROJECT_DIRECTORY = [
  {
    path: '/metro-industrial-park',
    label: 'Industrial Park 1 (MIP 1)',
    meta: 'Moraiya, NH 47 · 63 Ready Sheds (4,000–50,000 sq.ft · Lease & Sale)',
  },
  {
    path: '/metro-industrial-estate',
    label: 'Industrial Park 2 (MIP 2)',
    meta: 'Opp. MIP 1, Moraiya · 23 NA Industrial Plots (Puran Done · 312–1,931 sq.yd)',
  },
  {
    path: '/metro-industrial-park-3',
    label: 'Industrial Park 3 (MIP 3)',
    meta: 'Bavla – Rajoda Rd · 39 NA Plots & 38 Sheds (~60,000 sq.yd campus)',
  },
  {
    path: '/metro-values',
    label: 'Metro Values Logistics Hub',
    meta: 'NH 64, Kheda · 1,10,582 sq.ft Warehousing Campus (New Launch)',
  },
  {
    path: '/metro-arcade',
    label: 'Metro Arcade Commercial',
    meta: 'Main Road, Moraiya · 20 G+1 RCC Shops & Showrooms',
  },
];

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  bgSubtle:  isDark ? 'bg-[#18181C]' : 'bg-[#F1F3F5]',
  border:    isDark ? 'border-white/[0.12]' : 'border-gray-200',
  divide:    isDark ? 'divide-white/[0.12]' : 'divide-gray-200',
  textMain:  isDark ? 'text-white' : 'text-gray-900',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-700',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-500',
});

// ─── Editorial Section Header ────────────────────────────────────────────────

function SectionHeader({ index, kicker, title, description, isDark }) {
  const t = getTokens(isDark);
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-5 pb-8 sm:pb-10 border-b ${t.border}`}>
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
          <span className="text-brand-red font-semibold">{index}</span>
          <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
          <span className={t.textMuted}>{kicker}</span>
        </div>
        <h2 className={`text-2xl sm:text-4xl font-bold tracking-tight leading-[1.18] ${t.textMain}`}>
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5 flex items-end lg:justify-end lg:text-right">
          <p className={`text-sm leading-relaxed max-w-md ${t.textBody}`}>{description}</p>
        </div>
      )}
    </div>
  );
}

// ─── FAQ Row ─────────────────────────────────────────────────────────────────

function FaqItem({ faq, index, isDark }) {
  const [open, setOpen] = useState(index === 0);
  const t = getTokens(isDark);

  return (
    <div className={`${t.bgSurface} transition-colors`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left transition-colors ${
          isDark ? 'hover:bg-[#17171B]' : 'hover:bg-[#FAF9F6]'
        }`}
      >
        <div className="flex items-start gap-4">
          <span className="font-mono text-xs text-brand-red font-semibold pt-0.5 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={`font-bold text-sm sm:text-base tracking-tight ${t.textMain}`}>
            {faq.q}
          </span>
        </div>
        <span
          aria-hidden="true"
          className={`w-7 h-7 border ${t.border} flex items-center justify-center shrink-0 transition-colors ${
            open ? 'border-brand-red text-brand-red' : t.textMuted
          }`}
        >
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <div className={`px-5 sm:px-6 pb-5 pl-12 sm:pl-14 text-sm leading-relaxed ${t.textBody}`}>
              {faq.a}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function LocalMarketPage() {
  const { pathname } = useLocation();
  const { theme }    = useTheme();
  const isDark       = theme === 'dark';
  const t            = getTokens(isDark);

  const page               = LOCAL_MARKET_PAGES.find((e) => e.path === pathname);

  const targetProjectUrl   = page?.targetProjectUrl || '/metro-industrial-park';
  const targetProjectName  = page?.targetProjectName || 'Metro Industrial Park';
  const isBavlaRoute       = pathname.toLowerCase().includes('bavla') || pathname.toLowerCase().includes('rajoda') || targetProjectUrl === '/metro-industrial-park-3';
  const resolvedProjectKey = isBavlaRoute
    ? '/metro-industrial-park-3'
    : SITE_PROFILES[targetProjectUrl]
      ? targetProjectUrl
      : '/metro-industrial-park';
  const profile            = SITE_PROFILES[resolvedProjectKey];
  const otherSites         = ALL_PROJECT_DIRECTORY.filter((item) => item.path !== resolvedProjectKey);
  const dynamicWhatsappUrl = `https://wa.me/919824235642?text=${encodeURIComponent(
    `Hello, I want details regarding ${page?.focusKeyword || 'industrial space'} at ${targetProjectName} (${page?.locationName || 'Ahmedabad'}).`
  )}`;

  const aboutRef    = useRef(null);
  const whyRef      = useRef(null);
  const featuresRef = useRef(null);
  const faqRef      = useRef(null);
  const mapRef      = useRef(null);
  const ctaRef      = useRef(null);

  const aboutInView    = useInView(aboutRef,    { once: true, margin: '-60px' });
  const whyInView      = useInView(whyRef,      { once: true, margin: '-60px' });
  const faqInView      = useInView(faqRef,      { once: true, margin: '-60px' });
  const mapInView      = useInView(mapRef,      { once: true, margin: '-60px' });
  const ctaInView      = useInView(ctaRef,      { once: true, margin: '-60px' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!page) return null;

  /* Schemas */
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: page.breadcrumb, path: page.path },
  ]);
  const locationPageSchema = createLocationPageSchema({
    pageTitle:       page.title,
    pageDescription: page.description,
    path:            page.path,
    locationName:    page.locationName,
    focusKeyword:    page.focusKeyword,
  });
  const baseListingSchema =
    resolvedProjectKey === '/metro-industrial-park-3'
      ? metroPark3ListingSchema
      : resolvedProjectKey === '/metro-industrial-estate'
        ? metroEstateListingSchema
        : realEstateListingSchema;
  const primaryPlaceSchema =
    resolvedProjectKey === '/metro-industrial-park-3'
      ? metroPark3Schema
      : resolvedProjectKey === '/metro-industrial-estate'
        ? metroEstateSchema
        : propertySchema;
  const listingSchema = {
    ...baseListingSchema,
    name:        page.schemaName,
    description: page.description,
    url:         `https://www.metrodevelopers.co.in${page.path}`,
  };
  const faqSchema = page.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null;

  const mediaBundle = getMediaBundleForRoute(page.path);
  const mediaSchemas = createLocalMarketMediaSchemas(page);

  const structuredData = [
    primaryPlaceSchema,
    listingSchema,
    locationPageSchema,
    breadcrumbSchema,
    ...mediaSchemas,
  ];
  if (page.isLeaseFocused && metroLeaseLandingPageSchema) structuredData.push(metroLeaseLandingPageSchema);
  if ((page.showInvestmentComparison || page.path === '/investment-in-real-estate-in-ahmedabad') && investmentComparisonSchema) {
    structuredData.push(investmentComparisonSchema);
  }
  if (faqSchema) structuredData.push(faqSchema);

  return (
    <>
      <SEO
        title={page.title}
        description={page.description}
        keywords={page.keywords}
        canonical={page.path}
        ogImage={page.image}
        ogImageAlt={page.ogImageAlt}
        structuredData={structuredData}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ═══════════════════════════════════════════════════════════════
            HERO — ARCHITECTURAL BRIEF
        ════════════════════════════════════════════════════════════════ */}
        <section
          style={{ paddingTop: 'calc(var(--navbar-height, 67px) + 0.75rem)' }}
          className={`border-b ${t.border} ${t.bgSurface}`}
        >
          {/* Top Breadcrumb & Corridor Strip */}
          <div className={`border-y ${t.border} ${t.bgPage}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2">
                  <li>
                    <Link to="/" className={`${t.textMuted} hover:text-brand-red transition-colors`}>
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className={t.textMuted}>/</li>
                  <li className="text-brand-red font-semibold truncate max-w-[210px] sm:max-w-none">
                    {page.breadcrumb}
                  </li>
                </ol>
              </nav>
              <span className={`hidden sm:inline-flex items-center gap-2 ${t.textMuted}`}>
                <span className="w-1.5 h-1.5 bg-brand-red" aria-hidden="true" />
                {page.locationName} · {profile.corridorTag}
              </span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10 sm:pb-14">
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            >
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 mb-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <MapPin size={12} className="text-brand-red shrink-0" aria-hidden="true" />
                  <span className="text-brand-red font-semibold">{page.locationName}</span>
                  <span className={t.textMuted}>/</span>
                  <span className={t.textMuted}>{targetProjectName}</span>
                </div>

                <h1 className={`text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.15] mb-5 ${t.textMain}`}>
                  {page.heading}
                </h1>

                <p className={`text-base sm:text-lg max-w-3xl leading-relaxed ${t.textBody}`}>
                  {page.summary}
                </p>
              </div>

              {/* Stacked Action Column */}
              <div className="lg:col-span-4 flex flex-col gap-2.5">
                <Link
                  to={targetProjectUrl}
                  className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Factory size={15} aria-hidden="true" />
                    <span>Explore {targetProjectName}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={dynamicWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-emerald-600 hover:text-emerald-600 font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <FaWhatsapp size={14} className="text-emerald-600" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919824235642"
                    className={`py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <Phone size={13} className="text-brand-red" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            01. ABOUT THE PARK
        ════════════════════════════════════════════════════════════════ */}
        <section ref={aboutRef} className={`py-16 sm:py-24 border-b ${t.border} ${t.bgPage}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, ease: EASE }}
              className={`border ${t.border} ${t.bgSurface} grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${t.divide}`}
            >
              {/* Park Photo */}
              <div className="lg:col-span-6 flex flex-col">
                <div className={`flex items-center justify-between px-5 py-3 border-b ${t.border} font-mono text-[10px] uppercase tracking-[0.16em] ${t.textMuted}`}>
                  <span>01 / SITE OVERVIEW</span>
                  <span className="inline-flex items-center gap-1.5 text-brand-red font-semibold">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" aria-hidden="true" />
                    {profile.statusLabel}
                  </span>
                </div>
                <div className="flex-1 bg-neutral-950 flex flex-col justify-between p-3 sm:p-4">
                  <div className="relative w-full overflow-hidden">
                    <img
                      src={toFastImage(profile.overviewImage)}
                      alt={profile.overviewAlt}
                      width={1344}
                      height={756}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain block"
                      onError={(e) => { e.currentTarget.style.opacity = '0'; }}
                    />
                    {profile.overviewImageAiGenerated && (
                      <span
                        data-ai-badge
                        className="pointer-events-none absolute top-2.5 right-2.5 z-10 px-2 py-0.5 bg-black/75 border border-white/25 text-white/95 font-mono text-[9.5px] uppercase tracking-[0.12em] select-none"
                      >
                        AI-Generated Image
                      </span>
                    )}
                  </div>
                  <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-gray-400">
                    <span className="truncate">{profile.eyebrow}</span>
                    <span className="text-brand-red font-semibold shrink-0">{profile.ctaHighlight}</span>
                  </div>
                </div>
              </div>

              {/* Specification Copy */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-red font-semibold mb-3">
                    {profile.eyebrow}
                  </div>
                  <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight leading-snug mb-4 ${t.textMain}`}>
                    {profile.headingStart}{' '}
                    <span className="font-serif-editorial italic text-brand-red inline-block pr-1">{profile.headingAccent}</span>
                  </h2>
                  {profile.paragraphs.map((para) => (
                    <p key={para} className={`text-sm sm:text-base leading-relaxed mb-4 ${t.textBody}`}>
                      {para}
                    </p>
                  ))}

                  {page.localPitch && (
                    <blockquote className={`text-sm leading-relaxed border-l-2 border-brand-red pl-4 py-1 my-5 ${t.textMain}`}>
                      {page.localPitch}
                    </blockquote>
                  )}

                  <dl className={`border-t ${t.border} divide-y ${t.divide} mt-5`}>
                    {profile.specs.map(([label, val]) => (
                      <div key={label} className="flex items-center justify-between py-2.5 text-xs sm:text-sm gap-4">
                        <dt className={`font-mono uppercase tracking-wider text-[11px] ${t.textMuted}`}>{label}</dt>
                        <dd className={`font-semibold tabular-nums text-right ${t.textMain}`}>{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <Link
                  to={targetProjectUrl}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-red hover:underline"
                >
                  <span>Explore {targetProjectName} Details</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            02. WHY THIS LOCATION
        ════════════════════════════════════════════════════════════════ */}
        <section ref={whyRef} className={`py-16 sm:py-24 border-b ${t.border} ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeader
              index="02"
              kicker="Location Benefits"
              title={
                <>
                  Why Businesses Choose{' '}
                  <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                    {page.locationName}
                  </span>
                </>
              }
              description="Key location advantages and the types of industrial businesses well suited to this area."
              isDark={isDark}
            />

            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={whyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, ease: EASE }}
              className={`mt-10 border ${t.border} grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x ${t.divide}`}
            >
              {/* Location Advantages */}
              <article className={`p-6 sm:p-9 ${t.bgPage}`}>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-current/10">
                  <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${t.textMain}`}>
                    Location Advantages
                  </h3>
                  <span className="font-mono text-xs text-brand-red font-semibold">01</span>
                </div>
                <ul className="space-y-3.5">
                  {page.demandDrivers?.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={15} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
                      <span className={`text-sm leading-relaxed ${t.textBody}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Ideal Uses */}
              <article className={`p-6 sm:p-9 ${t.bgPage}`}>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-current/10">
                  <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${t.textMain}`}>
                    Ideal Businesses &amp; Uses
                  </h3>
                  <span className="font-mono text-xs text-brand-red font-semibold">02</span>
                </div>
                <ul className="space-y-3.5">
                  {page.bestFor?.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Building2 size={15} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
                      <span className={`text-sm leading-relaxed ${t.textBody}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            03. PARK INFRASTRUCTURE GRID
        ════════════════════════════════════════════════════════════════ */}
        <section ref={featuresRef} className={`py-16 sm:py-24 border-b ${t.border} ${t.bgPage}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeader
              index="03"
              kicker="Site Infrastructure"
              title={
                <>
                  Everything Your Business{' '}
                  <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-amber-500 inline-block">
                    Needs
                  </span>
                </>
              }
              description="Heavy-load civil infrastructure built into the park from day one so your team can focus on production."
              isDark={isDark}
            />

            <div className="mt-10 flex flex-col gap-6 sm:gap-8 w-full overflow-x-clip scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {profile.features.map((feat, i) => {
                const Icon = feat.icon;
                const isEven = i % 2 === 0;
                return (
                  <Motion.article
                    key={feat.title}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className={`group border ${t.border} ${t.bgSurface} flex flex-col w-[82%] sm:w-[70%] lg:w-[58%] max-w-xl ${
                      isEven ? 'self-start mr-auto ml-0' : 'self-end ml-auto mr-0'
                    }`}
                  >
                    <div className={`flex items-center justify-between px-5 py-3 border-b ${t.border} font-mono text-[10px] tracking-[0.16em] uppercase`}>
                      <span className="text-brand-red font-semibold">{feat.code}</span>
                      <Icon size={14} className={t.textMuted} aria-hidden="true" />
                    </div>

                    {feat.img && (
                      <div className={`overflow-hidden border-b ${t.border} bg-neutral-950 flex items-center justify-center p-2`}>
                        <img
                          src={toFastImage(feat.img)}
                          alt={feat.imgAlt}
                          width={800}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto max-h-[340px] object-contain"
                          onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
                        />
                      </div>
                    )}

                    <div className="p-5 sm:p-6">
                      <h3 className={`text-lg font-bold tracking-tight mb-2 ${t.textMain}`}>
                        {feat.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${t.textBody}`}>{feat.desc}</p>
                    </div>
                  </Motion.article>
                );
              })}
            </div>

            <div className="mt-8 flex justify-end">
              <Link
                to={targetProjectUrl}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] transition-colors"
              >
                <Factory size={15} aria-hidden="true" />
                <span>See {targetProjectName} Details &amp; Gallery</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            03B. PROJECT PHOTO & VIDEO WALKTHROUGH SHOWCASE
        ════════════════════════════════════════════════════════════════ */}
        <section className={`py-14 sm:py-20 border-b ${t.border} ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeader
              index="03B"
              kicker={mediaBundle.videos?.length ? 'Photos & Videos' : 'Photos & Site Plans'}
              title={
                mediaBundle.videos?.length ? (
                  <>
                    Campus Photos &amp;{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.14em] text-brand-red inline-block pr-1">
                      Video Tours
                    </span>
                  </>
                ) : (
                  <>
                    Campus Photos &amp;{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.14em] text-brand-red inline-block pr-1">
                      Master Plans
                    </span>
                  </>
                )
              }
              description={
                mediaBundle.videos?.length
                  ? `Explore real site photographs, 3D architectural perspectives, and walkthrough videos for ${targetProjectName}.`
                  : `Explore architectural renders, CAD site plans, and area schedules for ${targetProjectName} (${page.locationName}).`
              }
              isDark={isDark}
            />

            {/* Video Walkthrough Grid (shown only for projects with dedicated videos) */}
            {mediaBundle.videos?.length > 0 && (
              <div className="mt-8">
                <div className={`px-4 py-2.5 border border-b-0 ${t.border} ${t.bgSubtle} flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]`}>
                  <span className={`inline-flex items-center gap-2 font-bold ${t.textMain}`}>
                    <Film size={13} className="text-brand-red" aria-hidden="true" />
                    <span>Walkthrough &amp; Progress Videos ({mediaBundle.videos.length})</span>
                  </span>
                  <span className={t.textMuted}>HD Video Tour</span>
                </div>
                <div
                  className={`grid grid-cols-1 ${
                    mediaBundle.videos.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                  } border-t border-l ${t.border}`}
                >
                  {mediaBundle.videos.map((vid, vIdx) => (
                    <article key={vid.videoUrl} className={`border-r border-b ${t.border} ${t.bgPage} p-4 flex flex-col justify-between gap-3`}>
                      <div className="aspect-video w-full bg-black overflow-hidden border border-white/10">
                        <video
                          controls
                          preload="metadata"
                          playsInline
                          poster={toFastImage(vid.poster)}
                          width={vid.width}
                          height={vid.height}
                          aria-label={vid.alt}
                          title={vid.title}
                          className="w-full h-full object-contain"
                        >
                          <source src={vid.videoUrl} type="video/mp4" />
                        </video>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-red font-semibold mb-1">
                          Film 0{vIdx + 1} · {vid.duration.replace('PT', '')}
                        </div>
                        <h3 className={`text-sm font-bold leading-snug mb-1 ${t.textMain}`}>
                          {vid.title}
                        </h3>
                        <p className={`text-xs leading-relaxed ${t.textMuted}`}>
                          {vid.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Project Photo Grid */}
            <div className="mt-8">
              <div className={`px-4 py-2.5 border border-b-0 ${t.border} ${t.bgSubtle} flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]`}>
                <span className={`inline-flex items-center gap-2 font-bold ${t.textMain}`}>
                  <Camera size={13} className="text-brand-red" aria-hidden="true" />
                  <span>Campus Photographs, 3D Views &amp; Master Plans ({mediaBundle.images.length})</span>
                </span>
                <span className={t.textMuted}>{page.locationName}</span>
              </div>
              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l ${t.border}`}>
                {mediaBundle.images.map((img) => (
                  <figure key={img.src} className={`border-r border-b ${t.border} ${t.bgPage} overflow-hidden`}>
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-neutral-950 overflow-hidden border-b border-white/10 flex items-center justify-center">
                      <img
                        src={toFastImage(img.src)}
                        alt={img.alt || img.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                      {img.isAiGenerated && (
                        <span
                          data-ai-badge
                          className="pointer-events-none absolute top-2 right-2 z-10 px-2 py-0.5 bg-black/75 border border-white/25 text-white/95 font-mono text-[9px] uppercase tracking-[0.1em] select-none"
                        >
                          AI-Generated Image
                        </span>
                      )}
                    </div>
                    <figcaption className="p-3.5">
                      <div className={`text-xs font-bold leading-snug ${t.textMain}`}>
                        {img.title}
                      </div>
                      {(img.description || img.alt) && (
                        <p className={`text-[11px] leading-relaxed mt-1 ${t.textMuted}`}>
                          {img.description || img.alt}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            CONDITIONAL DATA MODULES (INVESTMENT / TENANT SPECS / DRIVE TIMES)
        ════════════════════════════════════════════════════════════════ */}
        {(page.showInvestmentComparison || page.path === '/investment-in-real-estate-in-ahmedabad') && (
          <section className={`py-14 sm:py-20 border-b ${t.border} ${t.bgSurface}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <InvestmentComparisonTable />
            </div>
          </section>
        )}

        {(page.showTenantSpecs || page.isLeaseFocused) && (
          <section className={`py-14 sm:py-20 border-b ${t.border} ${t.bgSurface}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <TenantSpecTable />
            </div>
          </section>
        )}

        {(page.showDriveTimes || page.isLeaseFocused) && (
          <section className={`py-14 sm:py-20 border-b ${t.border} ${t.bgPage}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <DriveTimeMatrix locationName={page.locationName} />
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            04. FAQ ACCORDION
        ════════════════════════════════════════════════════════════════ */}
        {page.faqs?.length > 0 && (
          <section ref={faqRef} className={`py-16 sm:py-24 border-b ${t.border} ${t.bgPage}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <SectionHeader
                index="04"
                kicker="Common Questions"
                title={
                  <>
                    Frequently Asked{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.16em] text-amber-500 inline-block pr-1.5">
                      Questions
                    </span>
                  </>
                }
                description={profile.faqSubtitle}
                isDark={isDark}
              />

              <Motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE }}
                className={`mt-10 border ${t.border} divide-y ${t.divide}`}
              >
                {page.faqs.map((faq, i) => (
                  <FaqItem key={i} faq={faq} index={i} isDark={isDark} />
                ))}
              </Motion.div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════════════════════════
            05. LOCATION MAP & RELATED INDEX
        ════════════════════════════════════════════════════════════════ */}
        <section ref={mapRef} className={`py-16 sm:py-24 border-b ${t.border} ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mapInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left 7 Cols: Embedded Map */}
              <article className={`lg:col-span-7 border ${t.border} ${t.bgPage}`}>
                <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-red font-semibold mb-1">
                      05 / Location
                    </div>
                    <h2 className={`text-lg font-bold tracking-tight ${t.textMain}`}>
                      {profile.mapHeading}
                    </h2>
                  </div>
                </div>
                <div className="h-80 sm:h-96">
                  <iframe
                    src={profile.mapEmbedSrc}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={profile.mapTitle}
                    allowFullScreen
                  />
                </div>
                <div className={`grid grid-cols-2 border-t ${t.border} divide-x ${t.divide}`}>
                  <a
                    href={profile.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 px-5 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MapPin size={14} aria-hidden="true" />
                    <span>Google Maps</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <Link
                    to="/site-map"
                    state={{ activeTab: profile.siteMapTab }}
                    className={`py-4 px-5 ${t.bgSurface} ${t.textMain} hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <span>Check Availability</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Right 5 Cols: Project Card + Explore Other Metro Sites */}
              <div className="lg:col-span-5 space-y-6">
                <div className={`border ${t.border} ${t.bgPage} relative`}>
                  <div className="h-1 bg-brand-red w-full" aria-hidden="true" />
                  <div className="p-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-red font-semibold mb-2">
                      Featured Development
                    </div>
                    <h3 className={`text-xl font-bold tracking-tight mb-2 ${t.textMain}`}>
                      {targetProjectName}
                    </h3>
                    <p className={`text-sm leading-relaxed mb-5 ${t.textBody}`}>
                      {profile.featuredSummary}
                    </p>

                    <Link
                      to={targetProjectUrl}
                      className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors mb-2.5"
                    >
                      <span>Explore {targetProjectName}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={dynamicWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`py-2.5 px-3 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-emerald-600 hover:text-emerald-600 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors`}
                      >
                        <FaWhatsapp size={13} className="text-emerald-600" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href="tel:+919824235642"
                        className={`py-2.5 px-3 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors`}
                      >
                        <Phone size={13} className="text-brand-red" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Explore Other Metro Sites & Tools */}
                <article className={`border ${t.border} ${t.bgPage}`} data-explore-other-sites>
                  <div className={`px-5 py-3.5 border-b ${t.border} flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] ${t.textMuted}`}>
                    <span>Explore Other Metro Sites</span>
                    <Link to="/" className="text-brand-red font-semibold hover:underline">
                      Home Page →
                    </Link>
                  </div>
                  <div className={`divide-y ${t.divide}`}>
                    {otherSites.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`group flex items-center justify-between gap-3 px-5 py-3 ${t.bgSurface} ${t.textMain} hover:text-brand-red transition-colors`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold leading-snug">{item.label}</div>
                          <div className={`font-mono text-[10px] mt-0.5 truncate ${t.textMuted}`}>{item.meta}</div>
                        </div>
                        <ArrowRight size={13} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    ))}
                    <Link
                      to="/"
                      className={`group flex items-center justify-between gap-3 px-5 py-3 ${t.bgPage} ${t.textMain} hover:text-brand-red transition-colors`}
                    >
                      <span className="text-xs font-mono uppercase tracking-[0.12em] font-semibold">
                        All Projects · Home Page Showcase
                      </span>
                      <ArrowRight size={13} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            BOTTOM SITE VISIT CTA
        ════════════════════════════════════════════════════════════════ */}
        <section ref={ctaRef} className={`py-16 sm:py-24 ${t.bgPage}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, ease: EASE }}
              className={`border ${t.border} ${t.bgSurface} grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${t.divide}`}
            >
              <div className="lg:col-span-7 p-7 sm:p-12">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-red font-semibold mb-4">
                  Book a Site Visit
                </div>
                <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight leading-[1.18] mb-4 ${t.textMain}`}>
                  Find your industrial space on the{' '}
                  <span className="font-serif-editorial italic text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block pr-1">
                    {profile.ctaHighlight}
                  </span>
                  <span className="text-brand-red">.</span>
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${t.textBody}`}>
                  Browse available units, inspect the interactive plot layout, and schedule a guided site visit at {targetProjectName}.
                </p>
              </div>

              <div className={`lg:col-span-5 p-7 sm:p-12 flex flex-col justify-center gap-3 ${t.bgPage}`}>
                <Link
                  to={targetProjectUrl}
                  className="w-full py-4 px-5 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Factory size={16} aria-hidden="true" />
                    <span>Explore {targetProjectName}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href={dynamicWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 px-5 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-emerald-600 hover:text-emerald-600 text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FaWhatsapp size={16} className="text-emerald-600" aria-hidden="true" />
                    <span>WhatsApp Site Office</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="tel:+919824235642"
                  className={`w-full py-4 px-5 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone size={15} className="text-brand-red" aria-hidden="true" />
                    <span className="tabular-nums">+91 98242 35642</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Motion.div>
          </div>
        </section>
      </div>
    </>
  );
}