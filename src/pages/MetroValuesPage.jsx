// src/pages/MetroValuesPage.jsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Truck, Phone, Maximize2,
  MapPin, ArrowRight, ArrowUpRight, ExternalLink,
  ShieldCheck, Building2, Home,
} from 'lucide-react';
import { FaRoad, FaWhatsapp } from 'react-icons/fa';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Download from 'yet-another-react-lightbox/plugins/download';
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/counter.css';

import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO/SEO';
import { GalleryShareButton, ShareActionButton } from '../components/UI/GalleryShareButton';
import { buildProjectShareUrl, buildGalleryShareUrl } from '../utils/shareLink';
import { metroValuesSchema, metroValuesListingSchema } from '../utils/schemas';

const GOOGLE_LOCATION_URL = 'https://share.google/23if2bcrZnDjK3gty';

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  border:    isDark ? 'border-white/[0.12]' : 'border-gray-200',
  divide:    isDark ? 'divide-white/[0.12]' : 'divide-gray-200',
  textMain:  isDark ? 'text-white' : 'text-gray-900',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-700',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-500',
});

const SectionHeading = ({ index, kicker, title, isDark }) => {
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

const MetroValuesPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const [searchParams, setSearchParams] = useSearchParams();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeDocTab, setActiveDocTab] = useState('aerial');

  const whatsappMessage = encodeURIComponent(
    'Hello, I am interested in Metro Values Logistics & Industrial Hub (Warehouse-01 68,432 sq.ft & Warehouse-02 42,150 sq.ft) on NH 64, Ahmedabad-Kheda Highway. Please share pricing and leasing terms.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const slides = useMemo(() => [
    {
      src: '/images/metro-values-entrance-gate-day.jpg',
      alt: 'Metro-Values Logistics and Industrial Hub main entrance gate with dual boom barriers and NH 64 frontage',
      title: 'Main Entrance Gate (Day View)',
      description: 'Dual boom-barrier security archway off NH 64, Ahmedabad–Kheda Highway.',
    },
    {
      src: '/images/metro-values-entrance-gate-night.jpg',
      alt: 'Metro-Values Logistics and Industrial Hub illuminated entrance gate at night',
      title: 'Illuminated Entrance Gate (Night View)',
      description: 'Perimeter & archway LED illumination for 24/7 fleet operations.',
    },
    {
      src: '/images/metro-values-site-map.jpg',
      alt: 'Official CAD site map with area specifications — Warehouse-01 68,432 sq.ft, Warehouse-02 42,150 sq.ft, Office 2,997 sq.ft, Cafeteria 290 sq.ft, Garden 3,157 sq.ft',
      title: 'Approved Site Map & Area Schedule',
      description: 'Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Office (2,997 sq.ft), Cafeteria (290 sq.ft) & Garden (3,157 sq.ft).',
    },
    {
      src: '/images/metro-values-aerial-site-map.jpg',
      alt: 'Metro-Values Logistics Hub realistic aerial site map showing warehouses, freight spine road, and staff quarters',
      title: 'Aerial Site Map View',
      description: 'Complete master overview of dual warehouses, wide cross road, and on-campus quarters.',
    },
    {
      src: '/images/metro-values-loading-docks-3d-view.jpg',
      alt: 'Warehouse-01 with 10 ft canopy and truck loading bays along wide cross road',
      title: 'Warehouse-01 · 68,432 SQ.FT.',
      description: 'Linear docking frontage with 10 ft canopy area along wide cross road.',
    },
    {
      src: '/images/metro-values-warehouse-rear-3d-view.jpg',
      alt: 'Warehouse-02 42,150 sq.ft with surround RCC apron',
      title: 'Warehouse-02 · 42,150 SQ.FT.',
      description: 'Dual-span warehousing block (207\'-4" × 210\') with surround RCC apron.',
    },
    {
      src: '/images/metro-values-office-lawn-3d-view.jpg',
      alt: 'Office 2,997 sq.ft, Cafeteria 290 sq.ft, Garden 3,157 sq.ft and car parking area',
      title: 'Office, Cafeteria & Garden Plaza',
      description: '2,997 sq.ft office, 290 sq.ft cafeteria, 3,157 sq.ft garden & front parking.',
    },
    {
      src: '/images/metro-values-quarters-campus-aerial.jpg',
      alt: 'Aerial spine corridor looking toward North staff quarters block',
      title: 'Campus Corridor & Quarters Aerial',
      description: 'Wide cross road connecting warehouse loading bays to staff quarters.',
    },
    {
      src: '/images/metro-values-quarters-and-warehouse.jpg',
      alt: 'On-campus staff quarters block beside Warehouse-01',
      title: 'Staff Quarters & Utility Block',
      description: 'Dedicated staff accommodation rooms and pantry units.',
    },
    {
      src: '/images/metro-values-quarters-campus-3d-view.jpg',
      alt: '3D elevation of Metro Values staff quarters',
      title: 'Staff Housing Elevation',
      description: 'Multi-room shift staff block inside compound wall.',
    },
    {
      src: '/images/metro-values-site-plan-top-view.jpg',
      alt: 'Top-view campus plan render',
      title: 'Top Layout Render',
      description: 'Rendered top view of entry gate, warehouses, and quarters.',
    },
  ], []);

  const galleryParam = searchParams.get('gallery');
  const slideParam = searchParams.get('slide');
  const parsedGallerySlide = Number.parseInt(slideParam || '0', 10);
  const galleryOpen = galleryParam === '1' || galleryParam === 'true';
  const galleryIndex = Number.isFinite(parsedGallerySlide) && parsedGallerySlide >= 0 && parsedGallerySlide < slides.length
    ? parsedGallerySlide
    : 0;

  const openGallery = useCallback((index = 0) => {
    const safeIdx = Number.isFinite(index) && index >= 0 && index < slides.length ? index : 0;
    const next = new URLSearchParams(searchParams);
    next.set('gallery', '1');
    next.set('slide', String(safeIdx));
    setSearchParams(next, { replace: true });
  }, [slides.length, searchParams, setSearchParams]);

  const updateGallerySlide = useCallback((index) => {
    if (!galleryOpen) return;
    const next = new URLSearchParams(searchParams);
    next.set('gallery', '1');
    next.set('slide', String(index));
    setSearchParams(next, { replace: true });
  }, [galleryOpen, searchParams, setSearchParams]);

  const closeGallery = useCallback(() => {
    const next = new URLSearchParams(searchParams);
    next.delete('gallery');
    next.delete('slide');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  }, [slides.length]);

  useEffect(() => {
    if (!isAutoPlaying || galleryOpen) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, galleryOpen, slides.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && !galleryOpen) nextSlide();
      if (e.key === 'ArrowLeft' && !galleryOpen) prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryOpen, nextSlide, prevSlide]);

  const areaHighlights = [
    { value: '1,10,582', unit: 'SQ.FT.', label: 'Total Warehousing', accent: true },
    { value: '68,432',   unit: 'SQ.FT.', label: 'Warehouse-01 (WH 01)' },
    { value: '42,150',   unit: 'SQ.FT.', label: 'Warehouse-02 (WH 02)' },
    { value: '2,997',    unit: 'SQ.FT.', label: 'Admin Office (+290 Cafeteria)' },
  ];

  const zoneTags = [
    { code: 'ZONE 01', icon: <Building2 size={16} aria-hidden="true" />, title: 'Warehouse-01 · 68,432 SQ.FT.', meta: '90\'-10" to 116\'-2" Width · 10\' Canopy' },
    { code: 'ZONE 02', icon: <Building2 size={16} aria-hidden="true" />, title: 'Warehouse-02 · 42,150 SQ.FT.', meta: '207\'-4" × 176\'-7" to 210\' · Surround RCC' },
    { code: 'ZONE 03', icon: <ShieldCheck size={16} aria-hidden="true" />, title: 'Office 2,997 + Cafeteria 290 SQ.FT.', meta: '3,157 SQ.FT. Garden · Entry Security Cabin' },
    { code: 'ZONE 04', icon: <Truck size={16} aria-hidden="true" />, title: '5 Truck Bays + Car Parking', meta: 'Dedicated Front Heavy Trailer Bays' },
    { code: 'ZONE 05', icon: <FaRoad size={16} aria-hidden="true" />, title: 'Wide Cross Road & Surround RCC', meta: 'B.C.L @ 35.00 MT from C/L of Road' },
    { code: 'ZONE 06', icon: <Home size={16} aria-hidden="true" />, title: 'On-Campus Staff Quarters', meta: 'Twin-Row Rooms + Pantry & Toilets' },
  ];

  const specifications = [
    { label: 'Location',       value: 'NH 64, Ahmedabad–Kheda' },
    { label: 'Warehouse-01',   value: '68,432 SQ.FT.' },
    { label: 'Warehouse-02',   value: '42,150 SQ.FT.' },
    { label: 'Admin Office',   value: '2,997 SQ.FT.' },
    { label: 'Cafeteria',      value: '290 SQ.FT.' },
    { label: 'Garden Area',    value: '3,157 SQ.FT.' },
    { label: 'Launch Status',  value: 'New Launch' },
  ];

  const docTabs = [
    { key: 'aerial', label: 'Aerial Site Map' },
    { key: 'top',    label: 'Top View' },
    { key: 'tour',   label: '3D Walkthrough' },
  ];

  return (
    <>
      <SEO
        title="Metro Values Logistics & Industrial Hub | New Launch on NH 64, Kheda"
        description="New Launch: Metro-Values Logistics & Industrial Hub on NH 64 (Ahmedabad–Kheda Highway). Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Office (2,997 sq.ft), Cafeteria (290 sq.ft), Garden (3,157 sq.ft), truck parking & staff quarters."
        keywords="metro values logistics hub, metro values industrial hub, 68432 sqft warehouse ahmedabad kheda, 42150 sqft warehouse nh 64, logistics hub kheda, metro developers new launch"
        canonical="/metro-values"
        ogImage="/images/metro-values-site-map.jpg"
        ogImageAlt="Metro-Values Logistics Hub Official Site Map with Area Specifications"
        schema={[metroValuesSchema, metroValuesListingSchema]}
      />

      <div className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}>
        {/* ════════ ARCHITECTURAL HERO SLIDESHOW ════════ */}
        <section
          style={{ paddingTop: 'var(--navbar-height, 67px)' }}
          className="relative"
        >
          <div className="relative h-[50svh] sm:h-[60svh] lg:h-[72svh] overflow-hidden bg-black">
            {slides.map((img, idx) => (
              <div
                key={img.src}
                aria-hidden={idx !== currentSlide}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1600}
                  height={900}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-black/80 via-black/20 to-black/30'
                      : 'bg-gradient-to-t from-black/55 via-black/10 to-black/20'
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}

            {/* Top Coordinate & New Launch Banner */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/90">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  <span className="font-bold text-white">NEW LAUNCH</span>
                  <span className="text-white/50 hidden sm:inline">·</span>
                  <span className="hidden sm:inline text-white/80">1,10,582 SQ.FT. Warehouses · NH 64</span>
                </span>
                <span className="tabular-nums text-white/75">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous render"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next render"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </button>

            <div className="absolute bottom-4 inset-x-0 z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openGallery(currentSlide)}
                    className="py-2 px-4 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors"
                  >
                    <Maximize2 size={13} aria-hidden="true" />
                    <span>Gallery</span>
                  </button>

                  <ShareActionButton
                    label="Share Gallery"
                    ariaLabel="Share Metro Values photo gallery link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Values — Photo & Site Map Gallery',
                      text: slides[currentSlide]?.title || 'Metro Values Logistics Hub Gallery',
                      url: buildGalleryShareUrl('/metro-values', currentSlide),
                    })}
                    className="py-2 px-3.5 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => { setCurrentSlide(i); setIsAutoPlaying(false); }}
                      aria-label={`Go to image ${i + 1}`}
                      className={`h-[3px] transition-all duration-300 ${
                        i === currentSlide ? 'bg-brand-red w-7' : 'bg-white/45 hover:bg-white/80 w-2.5'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Architect's Title Block ── */}
          <div className={`border-y ${t.border} ${t.bgSurface}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <a
                    href={GOOGLE_LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] mb-3 ${t.textMuted} hover:text-brand-red transition-colors`}
                  >
                    <MapPin size={13} className="text-brand-red shrink-0" aria-hidden="true" />
                    <span>NH 64, Ahmedabad–Kheda Highway</span>
                    <span className="text-brand-red font-semibold inline-flex items-center gap-1">
                      · Open Location <ExternalLink size={11} aria-hidden="true" />
                    </span>
                  </a>

                  <div className="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="px-2 py-0.5 bg-brand-red text-white font-bold">NEW LAUNCH</span>
                    <span className={t.textMuted}>·</span>
                    <span className={t.textMuted}>MVH — 01 · Logistics &amp; Industrial Hub</span>
                  </div>

                  <h1 className={`text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-2 ${t.textMain}`}>
                    Metro{' '}
                    <span className="font-calligraphy font-normal text-[1.22em] text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                      Values
                    </span>
                    <span className="text-brand-red">.</span>
                  </h1>

                  <p className={`font-mono text-xs uppercase tracking-[0.14em] ${t.textMuted}`}>
                    {slides[currentSlide].title}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <a
                    href={`https://wa.me/919824235642?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaWhatsapp size={15} aria-hidden="true" />
                      <span>Pre-Launch Inquiry</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={GOOGLE_LOCATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors`}
                    >
                      <MapPin size={13} className="text-brand-red" aria-hidden="true" />
                      <span>Location</span>
                    </a>

                    <ShareActionButton
                      label="Share Project"
                      ariaLabel="Share Metro Values project link"
                      iconSize={13}
                      getSharePayload={() => ({
                        title: 'Metro Values — New Launch Logistics & Industrial Hub',
                        text: 'Warehouse-01 (68,432 sq.ft) & Warehouse-02 (42,150 sq.ft) on NH 64, Ahmedabad–Kheda Highway.',
                        url: buildProjectShareUrl('/metro-values'),
                      })}
                      className={`py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════ MAIN 12-COL ARCHITECTURAL SPLIT ════════ */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

              {/* ── LEFT 8 COLS: Real Site Map with Area Specs, Zone Tags, Renders & Video ── */}
              <div className="lg:col-span-8 space-y-16">

                {/* 01. Approved Site Map & Area Schedule */}
                <div>
                  <SectionHeading
                    index="01"
                    kicker="Area Specifications"
                    title={
                      <>
                        Official{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Site Map &amp; Areas
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

                  <div className={`grid grid-cols-2 lg:grid-cols-4 border ${t.border} ${t.bgSurface} divide-x divide-y lg:divide-y-0 ${t.divide} mb-6`}>
                    {areaHighlights.map((m) => (
                      <div key={m.label} className="p-4 sm:p-5">
                        <div className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${t.textMuted}`}>
                          {m.label}
                        </div>
                        <div className={`text-xl sm:text-2xl font-bold tracking-tight tabular-nums mt-1 ${m.accent ? 'text-brand-red' : t.textMain}`}>
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-brand-red mt-0.5">
                          {m.unit}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Real CAD Site Map Image */}
                  <div className={`border ${t.border} ${t.bgSurface}`}>
                    <div className={`px-4 sm:px-5 py-3 border-b ${t.border} flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]`}>
                      <span className={t.textMuted}>Measured Campus Site Map · Full Dimensions</span>
                      <button
                        type="button"
                        onClick={() => openGallery(2)}
                        className="inline-flex items-center gap-1.5 text-brand-red font-semibold hover:underline"
                      >
                        <Maximize2 size={12} aria-hidden="true" />
                        <span>Zoom Full Map</span>
                      </button>
                    </div>
                    <div className="bg-white p-3 sm:p-5 flex justify-center">
                      <img
                        src="/images/metro-values-site-map.jpg"
                        alt="Metro-Values official site map showing Warehouse-01 68,432 sq.ft, Warehouse-02 42,150 sq.ft, Office 2,997 sq.ft, Cafeteria 290 sq.ft, Garden 3,157 sq.ft, and dimensions"
                        width={1400}
                        height={2100}
                        loading="lazy"
                        decoding="async"
                        onClick={() => openGallery(2)}
                        className="w-full max-h-[760px] object-contain cursor-zoom-in"
                      />
                    </div>
                  </div>
                </div>

                {/* 02. Site-Map Zone Breakdown */}
                <div>
                  <SectionHeading
                    index="02"
                    kicker="Measured Campus Zones"
                    title={
                      <>
                        Campus{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Zones
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`grid grid-cols-1 sm:grid-cols-2 border-t border-l ${t.border}`}>
                    {zoneTags.map((zone) => (
                      <div
                        key={zone.code}
                        className={`p-5 border-r border-b ${t.border} ${t.bgSurface} flex items-start justify-between gap-4`}
                      >
                        <div>
                          <div className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-red mb-1">
                            {zone.code}
                          </div>
                          <div className={`text-sm sm:text-base font-bold tracking-tight ${t.textMain}`}>
                            {zone.title}
                          </div>
                          <div className={`font-mono text-[11px] mt-1 ${t.textMuted}`}>
                            {zone.meta}
                          </div>
                        </div>
                        <span className={`w-8 h-8 border ${t.border} ${t.bgPage} flex items-center justify-center shrink-0 ${t.textMain}`}>
                          {zone.icon}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 03. Aerial Map, Top Render & 3D Walkthrough Video */}
                <div>
                  <SectionHeading
                    index="03"
                    kicker="3D Renders & Tour"
                    title={
                      <>
                        Visual{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Walkthrough
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

                  <div className={`inline-flex flex-wrap border ${t.border} divide-x ${t.divide} mb-6`}>
                    {docTabs.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveDocTab(tab.key)}
                        className={`px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                          activeDocTab === tab.key
                            ? 'bg-brand-red text-white'
                            : `${t.bgSurface} ${t.textBody} hover:text-brand-red`
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {activeDocTab === 'tour' ? (
                    <div className={`border ${t.border} ${t.bgSurface}`}>
                      <div className={`px-4 sm:px-5 py-3 border-b ${t.border} flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]`}>
                        <span className={t.textMuted}>Metro-Values 3D Flythrough</span>
                        <span className="text-brand-red font-semibold">MP4 Video</span>
                      </div>
                      <div className="bg-black">
                        <video
                          controls
                          preload="metadata"
                          playsInline
                          poster="/images/metro-values-entrance-gate-day.jpg"
                          className="w-full max-h-[480px] object-contain"
                        >
                          <source src="/images/metro-values-3d-flythrough-tour.mp4" type="video/mp4" />
                        </video>
                      </div>
                    </div>
                  ) : (
                    (() => {
                      const targetSlide = activeDocTab === 'aerial' ? 3 : 10;
                      const img = slides[targetSlide];
                      return (
                        <div className={`border ${t.border} ${t.bgSurface}`}>
                          <div className={`px-4 sm:px-5 py-3 border-b ${t.border} flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]`}>
                            <span className={t.textMuted}>{img.title}</span>
                            <button
                              type="button"
                              onClick={() => openGallery(targetSlide)}
                              className="inline-flex items-center gap-1.5 text-brand-red font-semibold hover:underline"
                            >
                              <Maximize2 size={12} aria-hidden="true" />
                              <span>Zoom</span>
                            </button>
                          </div>
                          <div className={`p-4 sm:p-6 ${isDark ? 'bg-[#09090B]' : 'bg-[#EFECE6]'}`}>
                            <img
                              src={img.src}
                              alt={img.alt}
                              width={1400}
                              height={900}
                              loading="lazy"
                              decoding="async"
                              onClick={() => openGallery(targetSlide)}
                              className={`w-full h-auto cursor-zoom-in border ${t.border}`}
                            />
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>

              </div>

              {/* ── RIGHT 4 COLS: Sticky Specifications, Review QR & Contact Desk ── */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-24 space-y-6">

                  {/* 1. Specifications Ledger */}
                  <div className={`border ${t.border} ${t.bgSurface}`}>
                    <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
                      <h3 className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${t.textMain}`}>
                        Area Summary
                      </h3>
                      <span className="font-mono text-[10px] text-brand-red font-semibold">MVH 01</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between items-start gap-4 py-3 text-xs">
                          <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.textMuted}`}>
                            {spec.label}
                          </dt>
                          <dd className={`font-semibold text-right tabular-nums ${
                            spec.label === 'Launch Status'
                              ? 'text-emerald-500'
                              : t.textMain
                          }`}>
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* 2. Google Review QR Card */}
                  <div className={`border ${t.border} ${t.bgSurface} p-6`}>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3 className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${t.textMain}`}>
                        Google Review QR
                      </h3>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-red">
                        Scan Code
                      </span>
                    </div>

                    <div className="bg-white border border-gray-200 p-4 flex flex-col items-center">
                      <img
                        src="/images/Metro-Values-Logistics-Hub-Review.png"
                        alt="Scan QR code to review Metro-Values Logistics Hub on Google"
                        width={220}
                        height={220}
                        loading="lazy"
                        className="w-44 h-44 object-contain"
                      />
                      <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-gray-800 text-center">
                        Metro-Values Logistics Hub
                      </span>
                    </div>

                    <a
                      href={GOOGLE_LOCATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-3 w-full py-2.5 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-mono text-[11px] font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                    >
                      <span>Open Google Profile</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>

                  {/* 3. Direct Contact Desk */}
                  <div className={`border ${t.border} ${t.bgSurface} p-6`}>
                    <h3 className={`text-base font-bold tracking-tight mb-4 ${t.textMain}`}>
                      Direct Pre-Launch Desk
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
                          <span>WhatsApp Team</span>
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
                    </div>
                  </div>

                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ════════ GALLERY LIGHTBOX ════════ */}
        <Lightbox
          open={galleryOpen}
          close={closeGallery}
          index={galleryIndex}
          slides={slides}
          plugins={[Zoom, Captions, Fullscreen, Counter, Download, Slideshow]}
          on={{ view: ({ index }) => updateGallerySlide(index) }}
          toolbar={{
            buttons: [
              <GalleryShareButton
                key="share-metro-values-gallery"
                getSharePayload={() => ({
                  title: `Metro Values — ${slides[galleryIndex]?.title || 'Gallery'}`,
                  text: 'Explore Metro-Values Logistics & Industrial Hub site map & renders.',
                  url: buildGalleryShareUrl('/metro-values', galleryIndex),
                })}
              />,
              'close',
            ],
          }}
          zoom={{ maxZoomPixelRatio: 5, zoomInMultiplier: 2, doubleTapDelay: 300, doubleClickDelay: 300, scrollToZoom: true }}
          captions={{ descriptionTextAlign: 'center', descriptionMaxLines: 2, showToggle: true }}
          counter={{ container: { style: { top: '44px' } } }}
          slideshow={{ autoplay: false, delay: 4000 }}
          carousel={{ finite: false, preload: 2 }}
          styles={{
            container: { backgroundColor: 'rgba(0,0,0,0.97)' },
          }}
        />
      </div>
    </>
  );
};

export default MetroValuesPage;
