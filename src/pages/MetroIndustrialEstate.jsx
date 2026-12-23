// src/pages/MetroIndustrialEstate.jsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { GalleryShareButton, ShareActionButton } from '../components/UI/GalleryShareButton';
import { buildProjectShareUrl, buildGalleryShareUrl } from '../utils/shareLink';
import { toFastImage } from '../utils/fastImages';
import { ParkPlotSchematic } from '../components/Projects/ProjectVisualGraphics';
import {
  ChevronLeft, ChevronRight, Maximize2,
  MapPin, Phone, ShieldCheck, ArrowRight, ArrowUpRight,
  Building2, Layers, ExternalLink, Lightbulb,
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

import SEO from '../components/SEO/SEO';
import { PARK2_GALLERY_SLIDES } from '../data/projectGalleries';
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
  const { slideNum } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const slides = PARK2_GALLERY_SLIDES;
  const views3D = useMemo(
    () => slides.map((s, idx) => ({ ...s, slideIndex: idx })).filter((s) => s.category === '3d'),
    [slides],
  );

  const isGalleryRoute = /\/gallery(\/\d+)?\/?$/.test(pathname);
  const parsedRouteSlide = slideNum ? Number.parseInt(slideNum, 10) - 1 : 0;
  const galleryParam = searchParams.get('gallery');
  const slideParam = searchParams.get('slide');
  const legacySlideIdx = Number.parseInt(slideParam || '0', 10);

  const galleryOpen = isGalleryRoute || galleryParam === '1' || galleryParam === 'true';
  const resolvedGalleryIdx = isGalleryRoute
    ? (Number.isFinite(parsedRouteSlide) && parsedRouteSlide >= 0 && parsedRouteSlide < slides.length ? parsedRouteSlide : 0)
    : (Number.isFinite(legacySlideIdx) && legacySlideIdx >= 0 && legacySlideIdx < slides.length ? legacySlideIdx : 0);
  const galleryIndex = galleryOpen ? resolvedGalleryIdx : 0;

  const [currentSlide, setCurrentSlide] = useState(() => (galleryOpen ? resolvedGalleryIdx : 0));
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => !galleryOpen);

  const [activeTab, setActiveTab] = useState(() => {
    const d = searchParams.get('drawing');
    return d === 'siteMap' ? 'siteMap' : 'areaTables';
  });

  const openGallery = useCallback((index = 0) => {
    const safeIdx = Number.isFinite(index) && index >= 0 && index < slides.length ? index : 0;
    setCurrentSlide(safeIdx);
    setIsAutoPlaying(false);
    navigate(`/metro-industrial-estate/gallery/${safeIdx + 1}`, { replace: true });
  }, [navigate, slides.length]);

  const updateGallerySlide = useCallback((index) => {
    if (!galleryOpen) return;
    setCurrentSlide(index);
    navigate(`/metro-industrial-estate/gallery/${index + 1}`, { replace: true });
  }, [galleryOpen, navigate]);

  const closeGallery = useCallback(() => {
    if (isGalleryRoute) {
      navigate('/metro-industrial-estate', { replace: true });
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete('gallery');
    next.delete('slide');
    setSearchParams(next, { replace: true });
  }, [isGalleryRoute, navigate, searchParams, setSearchParams]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((p) => (p + 1) % slides.length);
    setIsAutoPlaying(false);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  }, [slides.length]);

  useEffect(() => {
    if (!isAutoPlaying || galleryOpen) return;
    const id = setInterval(() => setCurrentSlide((p) => (p + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, [isAutoPlaying, galleryOpen, slides.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (galleryOpen) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryOpen, nextSlide, prevSlide]);

  const mapsUrl = 'https://maps.app.goo.gl/oBMDfb38sNuo4pjD9';

  const whatsappMessage = encodeURIComponent(
    'Hello, I am interested in Industrial Plots at Industrial Park 2 (Moraiya, Changodar). Please share layout details, plot sizes, and pricing.'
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
      src: '/images/P2-06-12-2026-Model.jpg',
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
    { label: 'Category',       value: 'Industrial Plots' },
    { label: 'Title Status',   value: '100% Clear NA Industrial' },
    { label: 'Ground Work',    value: 'Leveling / Puran Completed' },
    { label: 'Plot Merging',   value: 'Contiguous Plots Eligible' },
    { label: 'Bank Finance',   value: 'Major Banks Approved' },
    { label: 'Status',         value: 'Bookings Open' },
  ];

  const activeGallerySlide = slides[galleryIndex];
  const seoTitle = galleryOpen && activeGallerySlide
    ? `${activeGallerySlide.title} | Metro Industrial Park 2`
    : 'Industrial Plots for Sale in Changodar, Ahmedabad | Metro Industrial Park 2';
  const seoDescription = galleryOpen && activeGallerySlide
    ? activeGallerySlide.description
    : 'Clear-title NA industrial plots (312 to 1,930 sq.yds) for sale in Changodar (Moraiya), Ahmedabad. Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.';
  const seoOgUrl = isGalleryRoute ? pathname : '/metro-industrial-estate';
  const seoOgImage = galleryOpen && activeGallerySlide
    ? activeGallerySlide.src
    : '/images/metro-industrial-park-2-moraiya-aerial.jpg';
  const seoOgImageAlt = galleryOpen && activeGallerySlide
    ? activeGallerySlide.alt
    : 'Metro Industrial Park 2 aerial 3D campus view of 23 clear-title NA industrial plots in Moraiya, Changodar, Ahmedabad';

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical="/metro-industrial-estate"
        ogUrl={seoOgUrl}
        keywords="industrial plots in changodar, industrial land for sale changodar, industrial plots in moraiya, industrial plots ahmedabad, NA industrial plots changodar, metro industrial park 2, MIP 2, industrial land changodar ahmedabad, industrial plots near nh 47"
        ogImage={seoOgImage}
        ogImageAlt={seoOgImageAlt}
        schema={[metroEstateSchema, metroEstateListingSchema, metroEstateIndividualUnitsSchema, park2GallerySchema, metroEstateFaqSchema]}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ ARCHITECTURAL PROJECT IMAGE HERO & SLIDESHOW ════════ */}
        <section style={{ paddingTop: 'var(--navbar-height, 67px)' }}>
          <div data-hero-gallery className="relative overflow-hidden h-[46svh] sm:h-[58svh] lg:h-[68svh] bg-black">
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                aria-hidden={i !== currentSlide}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  i === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1344}
                  height={756}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding={i === 0 ? 'sync' : 'async'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className={`w-full h-full ${slide.isDrawing ? 'object-contain bg-white' : 'object-cover object-center'}`}
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-black/80 via-black/15 to-black/35'
                      : 'bg-gradient-to-t from-black/55 via-black/10 to-black/25'
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}

            {/* Top Coordinate & Status Bar */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/90">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-red" aria-hidden="true" />
                  <span className="font-semibold text-white">MIP — 02</span>
                  <span className="text-white/50">/</span>
                  <span>23 Industrial Plots</span>
                </span>
                <span className="inline-flex items-center gap-3 text-white/85">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>100% Clear NA Industrial</span>
                  </span>
                  <span className="tabular-nums text-white/75">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                </span>
              </div>
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </button>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-4 inset-x-0 z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openGallery(currentSlide)}
                    className="py-2 px-4 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors"
                    aria-label="Open photo gallery"
                  >
                    <Maximize2 size={13} aria-hidden="true" />
                    <span>Gallery</span>
                  </button>
                  <ShareActionButton
                    label="Share Gallery"
                    ariaLabel="Share direct MIP 2 photo gallery link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: `${slides[currentSlide]?.title || 'MIP 2'} — Photo Gallery`,
                      text: slides[currentSlide]?.description || 'Metro Industrial Park 2 — 3D Campus & Plot Gallery',
                      url: buildGalleryShareUrl('/metro-industrial-estate', currentSlide),
                    })}
                    className="py-2 px-3.5 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  />
                </div>

                <div className="hidden sm:flex items-center gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => { setCurrentSlide(i); setIsAutoPlaying(false); }}
                      aria-label={`Go to image ${i + 1}`}
                      className={`h-[3px] transition-all duration-300 ${
                        i === currentSlide ? 'bg-brand-red w-8' : 'bg-white/45 hover:bg-white/80 w-3.5'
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
                    312 to 1,931 sq.yd clear-title NA industrial plots opposite Park 1, Moraiya.
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <Link
                    to="/site-map?tab=estate&view=map"
                    className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between shadow-lg shadow-brand-red/25 ring-1 ring-brand-red/40 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={15} aria-hidden="true" />
                      <span>Check Availability</span>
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

                {/* 03. 3D Campus Perspectives */}
                <div>
                  <SectionHeader
                    index="03"
                    kicker="Visual Gallery"
                    title={
                      <>
                        3D Campus{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Views
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {views3D.map((view, idx) => (
                      <div
                        key={view.src}
                        className={`group border ${t.border} ${t.bgSurface} overflow-hidden flex flex-col`}
                      >
                        <button
                          type="button"
                          onClick={() => openGallery(view.slideIndex)}
                          className="relative aspect-video w-full bg-black overflow-hidden cursor-zoom-in text-left focus:outline-none"
                          aria-label={`Open ${view.title} in fullscreen gallery`}
                        >
                          <img
                            src={toFastImage(view.src)}
                            alt={view.alt}
                            width={1280}
                            height={720}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain object-center"
                          />
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/75 border border-white/20 text-white font-mono text-[9.5px] uppercase tracking-[0.12em]">
                            0{idx + 1} / 0{views3D.length}
                          </span>
                          <span className="absolute bottom-2 right-2 w-7 h-7 bg-black/75 border border-white/20 text-white flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-colors">
                            <Maximize2 size={12} aria-hidden="true" />
                          </span>
                        </button>
                        <div className="p-3.5 flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold leading-snug ${t.textMain}`}>
                            {view.title.replace('MIP 2 — ', '')}
                          </span>
                          <ShareActionButton
                            label="Share"
                            ariaLabel={`Share ${view.title}`}
                            iconSize={11}
                            getSharePayload={() => ({
                              title: `Metro Industrial Park 2 — ${view.title}`,
                              text: view.description,
                              url: buildGalleryShareUrl('/metro-industrial-estate', view.slideIndex),
                            })}
                            className={`px-2 py-1 border ${t.border} ${t.bgPage} ${t.textMuted} hover:border-brand-red hover:text-brand-red font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 04. Layout & Area Details */}
                <div>
                  <SectionHeader
                    index="04"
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
                      to="/site-map?tab=estate&view=map"
                      className="py-3.5 px-6 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-brand-red/25 ring-1 ring-brand-red/40 transition-colors"
                    >
                      <MapPin size={14} aria-hidden="true" />
                      <span>Check Availability</span>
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
                key="share-park2-gallery"
                getSharePayload={() => ({
                  title: `Metro Industrial Park 2 — ${slides[galleryIndex]?.title || 'Gallery'}`,
                  text: slides[galleryIndex]?.description || 'Metro Industrial Park 2 Gallery',
                  url: buildGalleryShareUrl('/metro-industrial-estate', galleryIndex),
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

export default MetroIndustrialEstate;