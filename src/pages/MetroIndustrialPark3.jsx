// src/pages/MetroIndustrialPark3.jsx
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
import { PARK3_GALLERY_SLIDES } from '../data/projectGalleries';
import {
  metroPark3Schema,
  metroPark3ListingSchema,
  metroPark3FaqSchema,
  metroPark3IndividualUnitsSchema,
  park3GallerySchema,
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

const MetroIndustrialPark3 = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const { slideNum } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const slides = PARK3_GALLERY_SLIDES;
  const galleryGridSlides = useMemo(
    () => slides.map((s, idx) => ({ ...s, slideIndex: idx })),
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
    navigate(`/metro-industrial-park-3/gallery/${safeIdx + 1}`, { replace: true });
  }, [navigate, slides.length]);

  const updateGallerySlide = useCallback((index) => {
    if (!galleryOpen) return;
    setCurrentSlide(index);
    navigate(`/metro-industrial-park-3/gallery/${index + 1}`, { replace: true });
  }, [galleryOpen, navigate]);

  const closeGallery = useCallback(() => {
    if (isGalleryRoute) {
      navigate('/metro-industrial-park-3', { replace: true });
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

  const mapsUrl = 'https://maps.app.goo.gl/5SaRAjuzrQzLjoZh9';

  const whatsappMessage = encodeURIComponent(
    'Hello, I am interested in Industrial Plots & Sheds at Industrial Park 3 on Bavla Rajoda Road. Please share the layout, plot sizes, and pricing details.'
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
      title: 'Plot Leveling / Puran',
      description: 'Ground leveling and Puran specifically for the 39 Industrial Plots (#1–23, #48–58, #73–77).',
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
    { label: 'Industrial Plots', value: '39 Plots (#1–23, #48–58, #73–77)' },
    { label: 'Ready Sheds',   value: '38 Sheds (#24–47 & #59–72)' },
    { label: 'Common Plot',   value: '541.17 sq.mt (647 sq.yd · CP -4)' },
    { label: 'Title Status',  value: '100% Clear NA Industrial' },
    { label: 'Plot Ground Work', value: 'Leveling / Puran (Industrial Plots)' },
    { label: 'Status',        value: 'Bookings Open' },
  ];

  const activeGallerySlide = slides[galleryIndex];
  const seoTitle = galleryOpen && activeGallerySlide
    ? `${activeGallerySlide.title} | Metro Industrial Park 3`
    : 'Industrial Plots & Sheds for Sale in Bavla, Ahmedabad | Metro Industrial Park 3';
  const seoDescription = galleryOpen && activeGallerySlide
    ? activeGallerySlide.description
    : '39 clear-title industrial plots and 38 industrial sheds (#24–#47, #59–#72) on Bavla–Rajoda Road, Ahmedabad. Wide heavy RCC roads, streetlights, Puran leveling, compound wall, 24/7 gated security.';
  const seoOgUrl = isGalleryRoute ? pathname : '/metro-industrial-park-3';
  const seoOgImage = galleryOpen && activeGallerySlide
    ? activeGallerySlide.src
    : '/images/metro-industrial-park-3-aerial-perspective.png';
  const seoOgImageAlt = galleryOpen && activeGallerySlide
    ? activeGallerySlide.alt
    : 'Metro Industrial Park 3 aerial concept visual (AI-generated image) for 39 plots & 38 sheds on Bavla Rajoda Road';

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical="/metro-industrial-park-3"
        ogUrl={seoOgUrl}
        keywords="industrial plots in bavla, industrial sheds in bavla, industrial plots bavla ahmedabad, industrial land for sale in bavla, metro industrial park 3, MIP 3, industrial sheds bavla rajoda road, industrial plots near nh 47"
        ogImage={seoOgImage}
        ogImageAlt={seoOgImageAlt}
        schema={[metroPark3Schema, metroPark3ListingSchema, metroPark3IndividualUnitsSchema, park3GallerySchema, metroPark3FaqSchema]}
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
                  width={1280}
                  height={720}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding={i === 0 ? 'sync' : 'async'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-black/80 via-black/15 to-black/35'
                      : 'bg-gradient-to-t from-black/60 via-black/10 to-black/25'
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}

            {/* Top Coordinate & Status Bar */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15 bg-black/25 backdrop-blur-[2px]">
              <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white/90">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0 truncate">
                  <span className="w-1.5 h-1.5 bg-brand-red shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-white shrink-0">MIP — 03</span>
                  <span className="text-white/50 hidden sm:inline">/</span>
                  <span className="hidden sm:inline truncate">New Launch · 39 Plots &amp; 38 Sheds</span>
                </span>
                <span className="inline-flex items-center gap-2 sm:gap-3 text-white/85 shrink-0 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
                    <span>
                      Bookings Open<span className="hidden sm:inline"> · Bavla</span>
                    </span>
                  </span>
                  <span className="tabular-nums text-white/75">
                    0{currentSlide + 1} / 0{slides.length}
                  </span>
                </span>
              </div>
            </div>

            {/* Small Corner Disclosure Badge (Slide 0 AI image or Shed 3D Render) */}
            <div className="absolute top-10 sm:top-12 right-2.5 sm:right-5 z-10 pointer-events-none">
              {slides[currentSlide]?.isAiGenerated ? (
                <span
                  data-ai-badge
                  className="inline-flex items-center px-1.5 py-0.5 sm:px-2 bg-black/70 border border-white/20 text-white/90 font-mono text-[7.5px] sm:text-[9px] uppercase tracking-[0.08em]"
                >
                  <span className="sm:hidden">AI-Gen</span>
                  <span className="hidden sm:inline">AI-Generated</span>
                </span>
              ) : (
                <span className="inline-flex items-center px-1.5 py-0.5 sm:px-2 bg-black/70 border border-white/20 text-white/90 font-mono text-[7.5px] sm:text-[9px] uppercase tracking-[0.08em]">
                  <span className="sm:hidden">3D Render</span>
                  <span className="hidden sm:inline">Sheds (#24–#47, #59–#72) · 3D Render</span>
                </span>
              )}
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous image"
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-10">
              <div className="max-w-7xl mx-auto px-3 sm:px-6 flex flex-wrap items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openGallery(currentSlide)}
                    className="py-1.5 px-2.5 sm:py-2 sm:px-4 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-colors"
                    aria-label="Open photo gallery"
                  >
                    <Maximize2 size={12} aria-hidden="true" />
                    <span>Gallery</span>
                  </button>
                  <ShareActionButton
                    label="Share Gallery"
                    ariaLabel="Share direct MIP 3 photo gallery link"
                    iconSize={12}
                    getSharePayload={() => ({
                      title: `${slides[currentSlide]?.title || 'MIP 3'} — Photo Gallery`,
                      text: slides[currentSlide]?.description || 'Metro Industrial Park 3 — Industrial Sheds & Campus Gallery',
                      url: buildGalleryShareUrl('/metro-industrial-park-3', currentSlide),
                    })}
                    className="py-1.5 px-2.5 sm:py-2 sm:px-3.5 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-colors cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => { setCurrentSlide(i); setIsAutoPlaying(false); }}
                      aria-label={`Go to image ${i + 1}`}
                      className={`h-[3px] transition-all duration-300 ${
                        i === currentSlide ? 'bg-brand-red w-5 sm:w-8' : 'bg-white/45 hover:bg-white/80 w-2 sm:w-3.5'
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
                    <span>Bavla – Rajoda Road, Ahmedabad (Near Bavla GIDC &amp; NH 47)</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>

                  <h1 className={`text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.15] ${t.textMain}`}>
                    Metro{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.16em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-brand-red inline-block pr-2 -mr-1">
                      Industrial
                    </span>{' '}
                    Park 3<span className="text-brand-red">.</span>
                  </h1>

                  <p className={`mt-3 text-sm sm:text-base max-w-2xl ${t.textBody}`}>
                    39 industrial plots and 38 industrial sheds (#24–#47 &amp; #59–#72) on a ~60,000 sq.yd master-planned campus along Bavla–Rajoda Road.
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <Link
                    to="/site-map?tab=park3&view=map"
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
                    ariaLabel="Share Industrial Park 3 link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Industrial Park 3 — Bavla Rajoda Road',
                      text: '39 clear-title industrial plots & 38 industrial sheds (#24–#47, #59–#72) across a ~60,000 sq.yd campus near Bavla GIDC.',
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

                {/* 02. Campus & Industrial Sheds Gallery */}
                <div>
                  <SectionHeader
                    index="02"
                    kicker="Aerial Concept Visuals · 39 Plots & 38 Sheds"
                    title={
                      <>
                        Campus &amp; Sheds{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Gallery
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <p className={`text-xs sm:text-sm ${t.textBody}`}>
                      Aerial concept renders of the 59,508 sq.yd campus — 39 clear-title industrial plots and 38 PEB industrial sheds (<span className="font-mono font-semibold">#24–#47</span> &amp; <span className="font-mono font-semibold">#59–#72</span>).
                    </p>
                    <div className="flex flex-wrap items-center gap-2 max-w-full">
                      <button
                        type="button"
                        onClick={() => openGallery(0)}
                        className={`px-3 sm:px-3.5 py-2 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-colors`}
                      >
                        <Maximize2 size={13} aria-hidden="true" />
                        <span>View Gallery ({galleryGridSlides.length})</span>
                      </button>
                      <ShareActionButton
                        label="Share Gallery"
                        ariaLabel="Share direct MIP 3 photo gallery link"
                        iconSize={13}
                        getSharePayload={() => ({
                          title: 'Metro Industrial Park 3 — Campus & Sheds Gallery',
                          text: 'Aerial concept views of 39 industrial plots and 38 industrial sheds at Metro Industrial Park 3, Bavla.',
                          url: buildGalleryShareUrl('/metro-industrial-park-3', 0),
                        })}
                        className={`px-3 sm:px-3.5 py-2 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap transition-colors cursor-pointer`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {galleryGridSlides.map((slideImg, idx) => (
                      <div
                        key={slideImg.src}
                        className={`group border ${t.border} ${t.bgSurface} overflow-hidden flex flex-col`}
                      >
                        <button
                          type="button"
                          onClick={() => openGallery(slideImg.slideIndex)}
                          className="relative aspect-video w-full bg-black overflow-hidden cursor-zoom-in text-left focus:outline-none"
                          aria-label={`Open ${slideImg.title} in fullscreen gallery`}
                        >
                          <img
                            src={toFastImage(slideImg.src)}
                            alt={slideImg.alt}
                            width={1344}
                            height={756}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center"
                          />
                          {slideImg.isAiGenerated && (
                            <span
                              data-ai-badge
                              className="pointer-events-none absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 bg-black/70 border border-white/20 text-white/90 font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.08em] leading-none"
                            >
                              <span className="sm:hidden">AI-Gen</span>
                              <span className="hidden sm:inline">AI-Generated</span>
                            </span>
                          )}
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/75 border border-white/20 text-white font-mono text-[9.5px] uppercase tracking-[0.12em]">
                            0{idx + 1} / 0{galleryGridSlides.length}
                          </span>
                          <span className="absolute bottom-2 right-2 w-7 h-7 bg-black/75 border border-white/20 text-white flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-colors">
                            <Maximize2 size={12} aria-hidden="true" />
                          </span>
                        </button>
                        <div className="p-3.5 flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold leading-snug ${t.textMain}`}>
                            {slideImg.title}
                          </span>
                          <ShareActionButton
                            label="Share"
                            ariaLabel={`Share ${slideImg.title}`}
                            iconSize={11}
                            getSharePayload={() => ({
                              title: `Metro Industrial Park 3 — ${slideImg.title}`,
                              text: slideImg.description,
                              url: buildGalleryShareUrl('/metro-industrial-park-3', slideImg.slideIndex),
                            })}
                            className={`px-2 py-1 border ${t.border} ${t.bgPage} ${t.textMuted} hover:border-brand-red hover:text-brand-red font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 03. Developer Infrastructure */}
                <div>
                  <SectionHeader
                    index="03"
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
                      to="/site-map?tab=park3&view=map"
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
                      <span className="font-mono text-[10px] text-brand-red font-semibold">MIP 03</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec, i) => (
                        <div key={i} className="flex justify-between items-start gap-4 py-3 text-xs">
                          <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.textMuted}`}>
                            {spec.label}
                          </dt>
                          <dd className={`font-semibold text-right tabular-nums ${
                            spec.label === 'Status'
                              ? isDark ? 'text-amber-400' : 'text-amber-700'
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
                key="share-park3-gallery"
                getSharePayload={() => ({
                  title: `Metro Industrial Park 3 — ${slides[galleryIndex]?.title || 'Gallery'}`,
                  text: slides[galleryIndex]?.description || 'Metro Industrial Park 3 Gallery',
                  url: buildGalleryShareUrl('/metro-industrial-park-3', galleryIndex),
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

export default MetroIndustrialPark3;