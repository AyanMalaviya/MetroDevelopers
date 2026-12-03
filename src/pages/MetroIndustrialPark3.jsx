// src/pages/MetroIndustrialPark3.jsx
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
  metroPark3Schema,
  metroPark3ListingSchema,
  metroPark3FaqSchema,
  metroPark3IndividualUnitsSchema,
} from '../utils/schemas';

const EASE = [0.16, 1, 0.3, 1];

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

const MetroIndustrialPark3 = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(() => {
    const s = searchParams.get('slide');
    const d = searchParams.get('drawing');
    return s === '2' || d === 'siteMap' ? 'siteMap' : 'areaTables';
  });

  const mapsUrl = 'https://maps.app.goo.gl/5SaRAjuzrQzLjoZh9';

  const whatsappMessage = encodeURIComponent(
    'Hello, I am interested in industrial plots at Industrial Park 3 on Bavla Rajoda Road to Build My Own Shed. Please share the layout, plot sizes, and pricing details.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const layoutImages = useMemo(() => ({
    areaTable1: {
      key: 'areaTable1',
      src: '/images/metro-industrial-park-3-area-table-1.png',
      alt: 'Metro Industrial Park 3 Plot Area Schedule Table 1 (Plots 1 to 39)',
      title: 'Area Schedule Table 1 — Plots 1 to 39',
    },
    areaTable2: {
      key: 'areaTable2',
      src: '/images/metro-industrial-park-3-area-table-2.png',
      alt: 'Metro Industrial Park 3 Plot Area Schedule Table 2 (Plots 40 to 77)',
      title: 'Area Schedule Table 2 — Plots 40 to 77',
    },
    siteMap: {
      key: 'siteMap',
      src: '/images/metro-industrial-park-3-site-plan.jpg',
      alt: 'Metro Industrial Park 3 Master Layout Site Plan — 77 Plots on Bavla Rajoda Road',
      title: 'Master Site Plan Layout — 77 Plots',
    },
  }), []);

  const features = [
    {
      code: 'INFRA 01',
      icon: <FaRoad size={18} aria-hidden="true" />,
      title: 'Wide Heavy RCC Road',
      description: '18m & 12m wide heavy RCC roads built for multi-axle freight trailers.',
    },
    {
      code: 'INFRA 02',
      icon: <Lightbulb size={18} aria-hidden="true" />,
      title: 'Street Lights',
      description: 'Internal street lighting for 24/7 visibility and night operations.',
    },
    {
      code: 'INFRA 03',
      icon: <Layers size={18} aria-hidden="true" />,
      title: 'Puran (Soil Filling & Leveling)',
      description: 'High-grade soil filling and mechanical leveling ready for foundations.',
    },
    {
      code: 'INFRA 04',
      icon: <Building2 size={18} aria-hidden="true" />,
      title: 'Compound Wall',
      description: 'Full perimeter boundary compound wall securing the ~60,000 sq.yd park.',
    },
    {
      code: 'INFRA 05',
      icon: <ShieldCheck size={18} aria-hidden="true" />,
      title: '24/7 Gated Security',
      description: 'Dedicated security entrance cabin and round-the-clock guards.',
    },
  ];

  const specifications = [
    { label: 'Location',      value: 'Bavla – Rajoda Rd, Ahmedabad' },
    { label: 'Concept',       value: 'Build Your Own Shed' },
    { label: 'Common Plot',   value: '851.31 sq.mt (1,018 sq.yd)' },
    { label: 'Title Status',  value: '100% Clear NA Industrial' },
    { label: 'Ground Work',   value: 'Puran Filling Ongoing' },
    { label: 'Status',        value: 'Bookings Open' },
  ];

  return (
    <>
      <SEO
        title="Industrial Plots for Sale in Bavla, Ahmedabad | Metro Industrial Park 3"
        description="77 prime NA industrial plots (300 to 2,876 sq.yds) for sale on Bavla–Rajoda Road, Bavla, Ahmedabad. Bookings open! Wide Heavy RCC roads, Street lights, Puran (ground leveling), compound wall, 24/7 gated security."
        canonical="/metro-industrial-park-3"
        keywords="industrial plots in bavla, industrial plots bavla ahmedabad, industrial land for sale in bavla, industrial land bavla rajoda road, plots in bavla gidc, build your own shed bavla, metro industrial park 3, MIP 3, industrial property bavla ahmedabad, NA industrial plots bavla, industrial plots near nh 47"
        ogImage="/images/metro-industrial-park-3-site-plan.jpg"
        ogImageAlt="Metro Industrial Park 3 Master Layout Site Plan Bavla Rajoda Road Ahmedabad"
        schema={[metroPark3Schema, metroPark3ListingSchema, metroPark3IndividualUnitsSchema, metroPark3FaqSchema]}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ ARCHITECTURAL PROJECT IMAGE HERO ════════ */}
        <section style={{ paddingTop: 'var(--navbar-height, 67px)' }}>
          <div className="relative overflow-hidden h-[44svh] sm:h-[56svh] lg:h-[66svh] bg-black">
            <img
              src="/images/metro-industrial-park-3-byos-aerial.jpg"
              alt="Metro Industrial Park 3 aerial view of 77 Build-Your-Own-Shed NA plots on Bavla Rajoda Road"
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
                  <span className="font-semibold text-white">MIP — 03</span>
                  <span className="text-white/50">/</span>
                  <span>New Launch · 77 Industrial Plots · Build Your Own Shed</span>
                </span>
                <span className="inline-flex items-center gap-2 text-white/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                  <span>Puran Leveling Ongoing · Bookings Open</span>
                </span>
              </div>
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
                    <span>Bavla – Rajoda Road, Ahmedabad (Near Bavla GIDC &amp; NH 47)</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>

                  <h1 className={`text-3xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.15] ${t.textMain}`}>
                    Metro{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.18em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-brand-red inline-block">
                      Industrial
                    </span>{' '}
                    Park 3<span className="text-brand-red">.</span>
                  </h1>

                  <p className={`mt-3 text-sm sm:text-base max-w-2xl ${t.textBody}`}>
                    300 to 2,876 sq.yd clear-title NA industrial plots on a ~60,000 sq.yd master-planned campus along Bavla–Rajoda Road.
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <Link
                    to="/site-map"
                    state={{ activeTab: 'park3' }}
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
                    ariaLabel="Share Industrial Park 3 link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Industrial Park 3 — Bavla Rajoda Road',
                      text: '77 NA industrial plots (300–2,876 sq.yd) across a ~60,000 sq.yd campus near Bavla GIDC.',
                      url: buildProjectShareUrl('/metro-industrial-park-3'),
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

                {/* 01. Campus Schematic & Plot Tier Breakdown */}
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
                  <ParkPlotSchematic variant="park3" isDark={isDark} />
                </div>

                {/* 02. Developer Infrastructure */}
                <div>
                  <SectionHeader
                    index="02"
                    kicker="Master-Planned Campus"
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
                      className="space-y-6"
                    >
                      {activeTab === 'areaTables' ? (
                        <>
                          <ImageCard
                            src={layoutImages.areaTable1.src}
                            alt={layoutImages.areaTable1.alt}
                            title={layoutImages.areaTable1.title}
                            isDark={isDark}
                          />
                          <ImageCard
                            src={layoutImages.areaTable2.src}
                            alt={layoutImages.areaTable2.alt}
                            title={layoutImages.areaTable2.title}
                            isDark={isDark}
                          />
                        </>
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
                        Interactive Plot Map · Bavla Campus
                      </span>
                      <h3 className={`text-xl font-bold tracking-tight mb-1.5 ${t.textMain}`}>
                        Explore Industrial Park 3 Master Layout
                      </h3>
                      <p className={`text-sm leading-relaxed ${t.textBody}`}>
                        Hover or tap any plot on the digital master plan to view exact carpet SQMT and total SQYD dimensions.
                      </p>
                    </div>

                    <Link
                      to="/site-map"
                      state={{ activeTab: 'park3' }}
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
                      <span className="font-mono text-[10px] text-brand-red font-semibold">MIP 03</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec, i) => (
                        <div key={i} className="flex justify-between items-start gap-4 py-3 text-xs">
                          <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.textMuted}`}>
                            {spec.label}
                          </dt>
                          <dd className={`font-semibold text-right tabular-nums ${
                            spec.label === 'Status' ? 'text-amber-500' : t.textMain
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

export default MetroIndustrialPark3;