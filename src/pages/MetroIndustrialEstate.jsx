// src/pages/MetroIndustrialEstate.jsx
import { useState, useEffect, useMemo } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { ShareActionButton } from '../components/UI/GalleryShareButton';
import { buildProjectShareUrl } from '../utils/shareLink';
import { ParkPlotSchematic } from '../components/Projects/ProjectVisualGraphics';
import {
  MapPin, Phone, ShieldCheck, ArrowRight, ArrowUpRight,
  Building2, Layers, ExternalLink, Lightbulb,
} from 'lucide-react';
import { FaRoad, FaWhatsapp } from 'react-icons/fa';

import SEO from '../components/SEO/SEO';
import {
  metroEstateSchema,
  metroEstateListingSchema,
  metroEstateFaqSchema,
  metroEstateIndividualUnitsSchema,
  park2GallerySchema,
} from '../utils/schemas';

const EASE = [0.16, 1, 0.3, 1];

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  bgSubtle:  isDark ? 'bg-[#18181C]' : 'bg-[#F1F3F5]',
  border:    isDark ? 'border-white/[0.14]' : 'border-gray-300',
  divide:    isDark ? 'divide-white/[0.14]' : 'divide-gray-200',
  textMain:  isDark ? 'text-white' : 'text-gray-950',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-800',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-600',
});

/* ── Editorial Section Heading ── */
const SectionHeader = ({ index, kicker, title, isDark }) => {
  const t = getTokens(isDark);
  return (
    <div className={`pb-5 mb-6 border-b ${t.border}`}>
      <div className="flex items-center gap-3 mb-2 font-mono text-[11px] tracking-[0.18em] uppercase">
        <span className="text-brand-red font-semibold">{index}</span>
        <span className={`w-5 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
        <span className={t.textMuted}>{kicker}</span>
      </div>
      <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${t.textMain}`}>
        {title}
      </h2>
    </div>
  );
};

/* ── Technical Blueprint / Schedule Frame ── */
const ImageCard = ({ src, alt, title, isDark, tall = false }) => {
  const t = getTokens(isDark);
  return (
    <div className={`border ${t.border} ${t.bgSurface}`}>
      <div className={`px-4 sm:px-5 py-3 border-b ${t.border} font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]`}>
        <span className={t.textMuted}>{title}</span>
      </div>
      <div
        className={`${tall ? 'min-h-[420px]' : 'min-h-[320px]'} w-full ${
          isDark ? 'bg-[#09090B]' : 'bg-[#EFECE6]'
        } flex flex-col items-center justify-center p-4 sm:p-6`}
      >
        <img
          src={src}
          alt={alt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className={`max-w-full h-auto border ${t.border}`}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = `<div class="text-gray-500 text-center p-8"><p class="text-base font-semibold mb-1">${title}</p><p class="text-xs font-mono uppercase">Drawing coming soon</p></div>`;
          }}
        />
      </div>
    </div>
  );
};

const MetroIndustrialEstate = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(() => {
    const s = searchParams.get('slide');
    const d = searchParams.get('drawing');
    return s === '1' || d === 'siteMap' ? 'siteMap' : 'areaTables';
  });

  const mapsUrl = 'https://maps.app.goo.gl/oBMDfb38sNuo4pjD9';

  const whatsappMessage = encodeURIComponent(
    'Hello, I am interested in industrial plots at Industrial Park 2 (Moraiya, Changodar) to Build My Own Shed. Please share layout details, plot sizes, and pricing.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const layoutImages = useMemo(() => ({
    areaTable: {
      key: 'areaTable',
      src: '/images/metro-industrial-park-2-area-table.png',
      alt: 'Industrial Park 2 Official Area Details Table — 23 Sub Plots Area Breakdown Moraiya Changodar',
      title: 'Area Details Table — 23 Plots Schedule',
    },
    siteMap: {
      key: 'siteMap',
      src: '/images/metro-industrial-park-2-site-plan.jpg',
      alt: 'Industrial Park 2 Master Site Plan Layout Map — Moraiya Changodar Ahmedabad',
      title: 'Master Site Plan — 23 Plots',
    },
  }), []);

  const features = [
    {
      code: 'INFRA 01',
      icon: <FaRoad size={18} aria-hidden="true" />,
      title: 'Wide Heavy RCC Road',
      description: 'Heavy RCC roads built for freight trailers.',
    },
    {
      code: 'INFRA 02',
      icon: <Lightbulb size={18} aria-hidden="true" />,
      title: 'Street Lights',
      description: 'Systematic lighting across all internal roads.',
    },
    {
      code: 'INFRA 03',
      icon: <Layers size={18} aria-hidden="true" />,
      title: 'Leveling / Puran Completed',
      description: 'Soil filling and precision ground leveling completed. Ready to build.',
    },
    {
      code: 'INFRA 04',
      icon: <Building2 size={18} aria-hidden="true" />,
      title: 'Compound Wall',
      description: 'Secure boundary wall around the campus.',
    },
    {
      code: 'INFRA 05',
      icon: <ShieldCheck size={18} aria-hidden="true" />,
      title: '24/7 Gated Security',
      description: '24/7 gated security cabin and guards.',
    },
  ];

  const specifications = [
    { label: 'Location',       value: 'Opp. Park 1, Moraiya' },
    { label: 'Concept',        value: 'Build Your Own Shed' },
    { label: 'Title Status',   value: '100% Clear NA Industrial' },
    { label: 'Ground Work',    value: 'Leveling / Puran Completed' },
    { label: 'Plot Merging',   value: 'Contiguous Plots Eligible' },
    { label: 'Bank Finance',   value: 'Major Banks Approved' },
    { label: 'Status',         value: 'Bookings Open' },
  ];

  return (
    <>
      <SEO
        title="Industrial Plots for Sale in Changodar, Ahmedabad | Metro Industrial Park 2"
        description="Clear-title NA industrial plots (312 to 1,930 sq.yds) for sale in Changodar (Moraiya), Ahmedabad to Build Your Own Shed. Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security."
        canonical="/metro-industrial-estate"
        keywords="industrial plots in changodar, industrial land for sale changodar, industrial plots in moraiya, industrial plots ahmedabad, build your own shed ahmedabad, NA industrial plots changodar, metro industrial park 2, MIP 2, industrial land changodar ahmedabad, industrial plots near nh 47"
        ogImage="/images/metro-industrial-park-2-byos-aerial.jpg"
        ogImageAlt="Metro Industrial Park 2 BYOS plots aerial concept visual (AI-generated image) in Moraiya, Changodar, Ahmedabad"
        schema={[metroEstateSchema, metroEstateListingSchema, metroEstateIndividualUnitsSchema, park2GallerySchema, metroEstateFaqSchema]}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ ARCHITECTURAL PROJECT IMAGE HERO ════════ */}
        <section style={{ paddingTop: 'var(--navbar-height, 67px)' }}>
          <div className="relative overflow-hidden h-[44svh] sm:h-[56svh] lg:h-[66svh] bg-black">
            <img
              src="/images/metro-industrial-park-2-byos-aerial.jpg"
              alt="Metro Industrial Park 2 build-your-own-shed NA plots aerial concept visual (AI-generated image) in Moraiya, Changodar"
              width={1200}
              height={896}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
            <div
              className={`absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-t from-black/80 via-black/15 to-black/35'
                  : 'bg-gradient-to-t from-black/55 via-black/10 to-black/25'
              }`}
              aria-hidden="true"
            />

            {/* Top Coordinate & Status Bar */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/90">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-red" aria-hidden="true" />
                  <span className="font-semibold text-white">MIP — 02</span>
                  <span className="text-white/50">/</span>
                  <span>23 Industrial Plots · Build Your Own Shed</span>
                </span>
                <span className="inline-flex items-center gap-2 text-white/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>100% Clear NA Industrial</span>
                </span>
              </div>
            </div>

            {/* AI-Generated Visual Notice */}
            <div className="absolute bottom-3 right-4 z-10 pointer-events-none">
              <span
                data-ai-badge
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/75 border border-white/25 text-white/95 font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em]"
              >
                AI-Generated Image · Illustrative Concept
              </span>
            </div>
          </div>

          {/* ── Architect's Title Block ── */}
          <div className={`border-y ${t.border} ${t.bgSurface}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
              <Motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
              >
                <div className="lg:col-span-8">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] mb-4 ${t.textMuted} hover:text-brand-red transition-colors`}
                  >
                    <MapPin size={13} className="text-brand-red shrink-0" aria-hidden="true" />
                    <span>Opp. Industrial Park 1, Moraiya, Changodar (Near NH 47)</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>

                  <h1 className={`text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.15] ${t.textMain}`}>
                    Metro{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.16em] text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block pr-2 -mr-1">
                      Industrial
                    </span>{' '}
                    Park 2<span className="text-brand-red">.</span>
                  </h1>

                  <p className={`mt-3 text-sm sm:text-base max-w-2xl ${t.textBody}`}>
                    312 to 1,931 sq.yd clear-title NA industrial plots to build your own custom shed opposite Park 1, Moraiya.
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <Link
                    to="/site-map"
                    state={{ activeTab: 'estate' }}
                    className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={15} aria-hidden="true" />
                      <span>Open Interactive Plot Map</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={`https://wa.me/919824235642?text=${whatsappMessage}`}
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

                  <ShareActionButton
                    label="Share Project"
                    ariaLabel="Share Industrial Park 2 link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Industrial Park 2 — Moraiya, Changodar',
                      text: '23 clear-title NA industrial plots (312–1,931 sq.yd) opposite MIP 1, Moraiya.',
                      url: buildProjectShareUrl('/metro-industrial-estate'),
                    })}
                    className={`w-full py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                  />
                </div>
              </Motion.div>
            </div>
          </div>
        </section>

        {/* ════════ MAIN CONTENT: 12-COL ARCHITECTURAL SPLIT ════════ */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

              {/* ── LEFT 8 COLS: Schematic, Infrastructure, Drawings, Live Map ── */}
              <div className="lg:col-span-8 space-y-16">

                {/* 01. Campus Schematic & Block Split */}
                <div>
                  <SectionHeader
                    index="01"
                    kicker="Graphical Overview"
                    title={
                      <>
                        Campus{' '}
                        <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                          Breakdown
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <ParkPlotSchematic variant="park2" isDark={isDark} />
                </div>

                {/* 02. Developer Infrastructure */}
                <div>
                  <SectionHeader
                    index="02"
                    kicker="Delivered on Site"
                    title={
                      <>
                        Developer{' '}
                        <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                          Infrastructure
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`grid grid-cols-1 sm:grid-cols-2 border-t border-l ${t.border}`}>
                    {features.map((feat) => (
                      <div
                        key={feat.code}
                        className={`p-5 border-r border-b ${t.border} ${t.bgSurface} flex items-center justify-between gap-4`}
                      >
                        <div>
                          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-red block mb-1">
                            {feat.code}
                          </span>
                          <span className={`text-sm sm:text-base font-bold tracking-tight ${t.textMain}`}>
                            {feat.title}
                          </span>
                        </div>
                        <span className={`w-8 h-8 border ${t.border} ${t.bgPage} flex items-center justify-center shrink-0 ${t.textMain}`}>
                          {feat.icon}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 03. Layout & Area Details */}
                <div>
                  <SectionHeader
                    index="03"
                    kicker="Technical Drawings"
                    title={
                      <>
                        Layout &amp;{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Area Details
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

                  {/* Sharp Segmented Tab Bar */}
                  <div className={`inline-grid grid-cols-2 border ${t.border} divide-x ${t.divide} mb-6`}>
                    {[
                      { key: 'areaTables', label: 'Area Details' },
                      { key: 'siteMap',    label: 'Site Map' },
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                          activeTab === tab.key
                            ? 'bg-brand-red text-white'
                            : `${t.bgSurface} ${t.textBody} hover:text-brand-red`
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <Motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="space-y-4"
                    >
                      {activeTab === 'areaTables' ? (
                        <ImageCard
                          src={layoutImages.areaTable.src}
                          alt={layoutImages.areaTable.alt}
                          title={layoutImages.areaTable.title}
                          isDark={isDark}
                        />
                      ) : (
                        <ImageCard
                          src={layoutImages.siteMap.src}
                          alt={layoutImages.siteMap.title}
                          title={layoutImages.siteMap.title}
                          isDark={isDark}
                        />
                      )}
                    </Motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Plot Selector Strip */}
                <div className={`relative border ${t.border} ${t.bgSurface} p-6 sm:p-8`}>
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pl-2">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red block mb-2">
                        Interactive Plot Map · Moraiya Campus
                      </span>
                      <h3 className={`text-xl font-bold tracking-tight mb-1.5 ${t.textMain}`}>
                        Explore Industrial Park 2 Master Site Plan
                      </h3>
                      <p className={`text-sm leading-relaxed ${t.textBody}`}>
                        Inspect Block A, B, and C parcel dimensions and plot boundaries on the interactive map.
                      </p>
                    </div>

                    <Link
                      to="/site-map"
                      state={{ activeTab: 'estate' }}
                      className="py-3.5 px-6 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
                    >
                      <MapPin size={14} aria-hidden="true" />
                      <span>Open Map</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

              </div>

              {/* ── RIGHT 4 COLS: STICKY SPECIFICATION LEDGER ── */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-6">

                  {/* 1. Specifications Ledger */}
                  <div className={`border ${t.border} ${t.bgSurface}`}>
                    <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
                      <h3 className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${t.textMain}`}>
                        Specifications
                      </h3>
                      <span className="font-mono text-[10px] text-brand-red font-semibold">MIP 02</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec, i) => (
                        <div key={i} className="flex justify-between items-start gap-4 py-3 text-xs">
                          <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.textMuted}`}>
                            {spec.label}
                          </dt>
                          <dd className={`font-semibold text-right tabular-nums ${
                            spec.label === 'Status'
                              ? isDark ? 'text-emerald-400' : 'text-emerald-700'
                              : t.textMain
                          }`}>
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* 2. Direct Directors Desk */}
                  <div className={`border ${t.border} ${t.bgSurface} p-6`}>
                    <h3 className={`text-base font-bold tracking-tight mb-4 ${t.textMain}`}>
                      Direct Directors Desk
                    </h3>
                    <div className="space-y-2.5">
                      <a
                        href={`https://wa.me/919824235642?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FaWhatsapp size={15} aria-hidden="true" />
                          <span>WhatsApp Directors</span>
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                      <a
                        href="tel:+919824235642"
                        className={`w-full py-3.5 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Phone size={14} className="text-brand-red" aria-hidden="true" />
                          <span className="tabular-nums">+91 98242 35642</span>
                        </span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <Link
                        to="/why-choose-us"
                        className={`w-full py-3 px-4 border ${t.border} ${t.bgPage} text-brand-red hover:border-brand-red font-mono text-[11px] font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                      >
                        <span>Why Choose Metro</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MetroIndustrialEstate;