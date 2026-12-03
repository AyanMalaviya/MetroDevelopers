// src/pages/MetroIndustrialPark/MetroIndustrialPark.jsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Truck, Phone,
  Maximize2, Factory, TrendingUp, MapPin,
  Check, ArrowRight, ArrowUpRight, Globe, ExternalLink,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Download from 'yet-another-react-lightbox/plugins/download';
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import { useTheme } from '../../context/ThemeContext';
import SEO from '../SEO/SEO';
import { GalleryShareButton, ShareActionButton } from '../UI/GalleryShareButton';
import { Park1ShedDiagram } from './ProjectVisualGraphics';
import { buildProjectShareUrl, buildGalleryShareUrl, buildDrawingShareUrl } from '../../utils/shareLink';
import {
  metroPark1Schema,
  propertySchema,
  faqSchema,
  imageObjectSchema,
  realEstateListingSchema,
  metroPark1IndividualUnitsSchema,
} from '../../utils/schemas';

const EASE = [0.16, 1, 0.3, 1];

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  bgTint:    isDark ? 'bg-[#18181C]' : 'bg-[#F1F3F5]',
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
const ImageCard = ({ src, alt, title, onOpen, isDark, tall = false }) => {
  const t = getTokens(isDark);
  return (
    <div className={`border ${t.border} ${t.bgSurface}`}>
      <div className={`flex items-center justify-between px-4 sm:px-5 py-3 border-b ${t.border} font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]`}>
        <span className={t.textMuted}>{title}</span>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 text-brand-red font-semibold hover:underline"
        >
          <Maximize2 size={12} aria-hidden="true" />
          <span>Expand</span>
        </button>
      </div>
      <div
        className={`${tall ? 'min-h-[440px]' : 'min-h-[340px]'} w-full ${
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
          className={`max-w-full h-auto cursor-zoom-in border ${t.border}`}
          onClick={onOpen}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = `<div class="text-gray-500 text-center p-8"><p class="text-base font-semibold mb-1">${title}</p><p class="text-xs font-mono uppercase">Drawing coming soon</p></div>`;
          }}
        />
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
const MetroIndustrialPark = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const [searchParams, setSearchParams] = useSearchParams();

  const [currentSlide, setCurrentSlide] = useState(() => {
    const p = Number.parseInt(searchParams.get('slide') || '0', 10);
    return (searchParams.get('gallery') === '1' || searchParams.get('gallery') === 'true') && Number.isFinite(p) && p >= 0 && p < 6 ? p : 0;
  });
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    const g = searchParams.get('gallery');
    return g !== '1' && g !== 'true';
  });
  const [activeTab,     setActiveTab]     = useState(() => (searchParams.get('drawing') === 'siteMap' ? 'siteMap' : 'areaTables'));

  const whatsappMessage = encodeURIComponent('Hello, I would like to inquire about the industrial sheds.');

  const images = [
    {
      src:         '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg',
      alt:         'Metro Industrial Park - Industrial shed for sale in Moraiya, Changodar, Ahmedabad',
      title:       'Industrial Shed for Sale in Moraiya, Changodar, Ahmedabad',
      description: 'State-of-the-art industrial sheds with 30–35 ft clear ceiling height',
    },
    {
      src:         '/images/warehouse-unit-lease-changodar-ahmedabad.jpg',
      alt:         'Metro Industrial Park - Warehouse unit available for lease near Changodar Ahmedabad',
      title:       'Warehouse Unit Available for Lease near Changodar',
      description: 'Spacious warehouse bays built for high-density pallet racking',
    },
    {
      src:         '/images/metro-industrial-park-entrance-security-moraiya.jpg',
      alt:         'Metro Industrial Park entrance with 24x7 CCTV security — Moraiya',
      title:       'Metro Industrial Park Entrance — 24x7 Security',
      description: 'Gated main entrance with round-the-clock CCTV and security personnel',
    },
    {
      src:         '/images/60ft-road-metro-industrial-park-ahmedabad.jpg',
      alt:         '60 ft wide internal road inside Metro Industrial Park Ahmedabad',
      title:       '60ft RCC Road Inside Metro Industrial Park',
      description: '60 ft wide heavy-duty RCC internal roads engineered for multi-axle trailers',
    },
    {
      src:         '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
      alt:         'Aerial drone view site map of Metro Industrial Park Moraiya Gujarat',
      title:       'Metro Industrial Park — Aerial Site Map Moraiya Gujarat',
      description: 'Master-planned 54,000 sq.yard industrial layout in Moraiya',
    },
    {
      src:         '/images/metro-industrial-park-office-changodar.jpg',
      alt:         'Office building at Metro Industrial Park Changodar Ahmedabad',
      title:       'Metro Industrial Park Office',
      description: 'Dedicated administrative office block within the industrial campus',
    },
  ];

  const layoutImages = useMemo(() => ({
    areaTable1: {
      key: 'areaTable1',
      src: '/images/metro-industrial-park-area-details-table-1.jpg',
      alt: 'Metro Industrial Park unit area details table 1 — Moraiya Ahmedabad',
      title: 'Area Details — Table 1',
    },
    areaTable2: {
      key: 'areaTable2',
      src: '/images/metro-industrial-park-area-details-table-2.jpg',
      alt: 'Metro Industrial Park unit area details table 2 — Moraiya Ahmedabad',
      title: 'Area Details — Table 2',
    },
    siteMap: {
      key: 'siteMap',
      src: '/images/metro-industrial-park-site-plan-moraiya.jpg',
      alt: 'Metro Industrial Park high-resolution site plan layout — Moraiya Changodar',
      title: 'Master Site Plan Layout — 63 Units',
    },
  }), []);

  const drawingSlides = useMemo(
    () => [layoutImages.areaTable1, layoutImages.areaTable2, layoutImages.siteMap].map((item) => ({
      ...item,
      description: 'Click zoom icon or scroll to zoom · Pinch on mobile',
    })),
    [layoutImages]
  );

  const specifications = [
    { label: 'Location',       value: 'Moraiya, Changodar · NH 47' },
    { label: 'Lease Tenure',   value: '5–10 Yr Corporate Lease' },
    { label: 'Tax Credit',     value: '18% GST ITC Eligible' },
    { label: 'Title Status',   value: '100% Clear NA Industrial' },
    { label: 'Custom RCC',     value: 'Available on Request' },
    { label: 'Status',         value: 'Available Now' },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((p) => (p + 1) % images.length);
    setIsAutoPlaying(false);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((p) => (p - 1 + images.length) % images.length);
    setIsAutoPlaying(false);
  }, [images.length]);

  const galleryParam = searchParams.get('gallery');
  const slideParam = searchParams.get('slide');
  const drawingParam = searchParams.get('drawing');

  const galleryOpen = galleryParam === '1' || galleryParam === 'true';
  const parsedSlide = Number.parseInt(slideParam || '0', 10);
  const galleryIndex = galleryOpen && Number.isFinite(parsedSlide) && parsedSlide >= 0 && parsedSlide < images.length
    ? parsedSlide
    : 0;

  const resolvedDrawingIdx = drawingParam
    ? drawingSlides.findIndex((item, i) => item.key === drawingParam || String(i) === drawingParam)
    : -1;
  const viewerOpen = resolvedDrawingIdx >= 0;
  const viewerIndex = viewerOpen ? resolvedDrawingIdx : 0;

  const openGallery = useCallback((index) => {
    const next = new URLSearchParams(searchParams);
    next.delete('drawing');
    next.set('gallery', '1');
    next.set('slide', String(index));
    setSearchParams(next, { replace: true });
    setIsAutoPlaying(false);
  }, [searchParams, setSearchParams]);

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

  const openViewer = useCallback((keyOrSrc) => {
    const found = drawingSlides.find((s) => s.key === keyOrSrc || s.src === keyOrSrc) || drawingSlides[0];
    const next = new URLSearchParams(searchParams);
    next.delete('gallery');
    next.delete('slide');
    next.set('drawing', found.key);
    setSearchParams(next, { replace: true });
  }, [drawingSlides, searchParams, setSearchParams]);

  const updateViewerSlide = useCallback((index) => {
    if (!viewerOpen) return;
    const slide = drawingSlides[index];
    if (!slide) return;
    const next = new URLSearchParams(searchParams);
    next.set('drawing', slide.key);
    setSearchParams(next, { replace: true });
  }, [viewerOpen, drawingSlides, searchParams, setSearchParams]);

  const closeViewer = useCallback(() => {
    const next = new URLSearchParams(searchParams);
    next.delete('drawing');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (!isAutoPlaying || galleryOpen || viewerOpen) return;
    const id = setInterval(() => setCurrentSlide((p) => (p + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [isAutoPlaying, galleryOpen, viewerOpen, images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (galleryOpen || viewerOpen) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft')  prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryOpen, viewerOpen, nextSlide, prevSlide]);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <SEO
        title="Industrial Sheds for Lease & Sale in Changodar, Ahmedabad | Metro Industrial Park 1"
        description="Ready industrial sheds & warehouses for lease and outright sale in Changodar (Moraiya), Ahmedabad on NH 47. 4,000 to 50,000 sq.ft, 30–35ft clear height, 60ft RCC roads, 24/7 security. Contact for per sq.ft lease rates & purchase pricing."
        keywords="industrial shed for rent changodar, industrial shed for lease changodar ahmedabad, warehouse for rent changodar, warehouse on lease ahmedabad, industrial shed for sale changodar, industrial shed in changodar, industrial shed in moraiya, industrial shed ahmedabad, factory shed for rent changodar, warehouse for sale ahmedabad, metro industrial park 1, MIP 1"
        canonical="/metro-industrial-park"
        ogImage="/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg"
        ogImageAlt="Industrial sheds for lease and sale in Changodar Ahmedabad — Metro Industrial Park 1"
        schema={[
          metroPark1Schema,
          propertySchema,
          realEstateListingSchema,
          metroPark1IndividualUnitsSchema,
          faqSchema,
          imageObjectSchema,
        ]}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ ARCHITECTURAL HERO SLIDESHOW ════════ */}
        <section
          className="flex flex-col"
          style={{ paddingTop: 'var(--navbar-height, 67px)' }}
        >
          <div className="relative flex-shrink-0 overflow-hidden h-[50svh] sm:h-[60svh] lg:h-[72svh] bg-black">
            {images.map((img, i) => (
              <div
                key={img.src}
                aria-hidden={i !== currentSlide}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  i === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1920}
                  height={1080}
                  className="w-full h-full object-cover object-center"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding={i === 0 ? 'sync' : 'async'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-black/75 via-black/15 to-black/30'
                      : 'bg-gradient-to-t from-black/50 via-transparent to-black/15'
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}

            {/* Top Coordinate Bar */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/85">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>MIP — 01 · Ready Possession · Moraiya, Changodar</span>
                </span>
                <span className="tabular-nums text-white/75">
                  0{currentSlide + 1} / 0{images.length}
                </span>
              </div>
            </div>

            {/* Sharp Prev / Next */}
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
                    aria-label="View all photos"
                  >
                    <Maximize2 size={13} aria-hidden="true" />
                    <span>Gallery</span>
                  </button>
                  <ShareActionButton
                    label="Share Gallery"
                    ariaLabel="Share direct photo gallery link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Industrial Park 1 — Photo Gallery',
                      text: images[currentSlide]?.title || 'Metro Industrial Park 1 Photo Gallery',
                      url: buildGalleryShareUrl('/metro-industrial-park', currentSlide),
                    })}
                    className="py-2 px-3.5 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  {images.map((_, i) => (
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
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2.5 mb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-brand-red font-semibold">MIP — 01</span>
                    <span className={t.textMuted}>/</span>
                    <span className={t.textMuted}>For Lease &amp; Outright Sale · NH 47</span>
                  </div>

                  <h1 className={`text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] mb-3 ${t.textMain}`}>
                    Metro{' '}
                    <span className="font-calligraphy font-normal text-[1.25em] text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-red-500 to-amber-400 inline-block">
                      Industrial
                    </span>{' '}
                    Park 1<span className="text-brand-red">.</span>
                  </h1>

                  <AnimatePresence mode="wait">
                    <Motion.p
                      key={currentSlide}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className={`text-sm sm:text-base mb-2 ${t.textBody}`}
                    >
                      {images[currentSlide].description}
                    </Motion.p>
                  </AnimatePresence>

                  <p className={`font-mono text-[11px] ${t.textMuted}`}>
                    Note: Custom RCC construction available on request with additional charges.
                  </p>
                </div>

                {/* Action Stack */}
                <div className="lg:col-span-4 flex flex-col gap-2.5">
                  <a
                    href={`https://wa.me/919824235642?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaWhatsapp size={15} aria-hidden="true" />
                      <span>Inquire Now</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>

                  <Link
                    to="/site-map"
                    className={`w-full py-3.5 px-5 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={14} className="text-brand-red" aria-hidden="true" />
                      <span>Open Interactive Site Map</span>
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>

                  <ShareActionButton
                    label="Share Project"
                    ariaLabel="Share Industrial Park 1 link"
                    iconSize={14}
                    getSharePayload={() => ({
                      title: 'Metro Industrial Park 1 — Moraiya, Ahmedabad',
                      text: '63 ready industrial sheds (5,739–24,287 sq.ft) for lease & outright sale on NH 47.',
                      url: buildProjectShareUrl('/metro-industrial-park'),
                    })}
                    className={`w-full py-3 px-5 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red font-bold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════ MAIN 12-COL ARCHITECTURAL SPLIT ════════ */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

              {/* ── LEFT 8 COLS ── */}
              <div className="lg:col-span-8 space-y-16">

                {/* 01. Key Metrics & Return Mix */}
                <div>
                  <SectionHeader
                    index="01"
                    kicker="Key Specifications & Returns"
                    title={
                      <>
                        Campus{' '}
                        <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                          Numbers
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <Park1ShedDiagram isDark={isDark} />
                </div>

                {/* 02. Core Facilities Visual Grid */}
                <div>
                  <SectionHeader
                    index="02"
                    kicker="Campus Highlights"
                    title={
                      <>
                        Site{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Infrastructure
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l ${t.border}`}>
                    {[
                      { label: '30–35 ft PEB Sheds', src: '/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg' },
                      { label: 'Direct NH 47 Access', src: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg' },
                      { label: '24/7 CCTV Gate Security', src: '/images/metro-industrial-park-entrance-security-moraiya.jpg' },
                      { label: '60 ft Heavy RCC Roads', src: '/images/60ft-road-metro-industrial-park-ahmedabad.jpg' },
                      { label: '24/7 Unit Water Supply', src: '/images/feature-water-supply.jpg' },
                      { label: 'On-Site Weighbridge', src: '/images/feature-weighbridge.jpg' },
                    ].map((tile) => (
                      <div key={tile.label} className={`border-r border-b ${t.border} ${t.bgSurface}`}>
                        <div className="aspect-[16/10] overflow-hidden bg-black/20">
                          <img
                            src={tile.src}
                            alt={tile.label}
                            width={640}
                            height={400}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className={`px-3.5 py-2.5 font-mono text-[11px] font-semibold ${t.textMain}`}>
                          {tile.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 03. Dual Intent: For Lease vs. For Outright Sale */}
                <div>
                  <SectionHeader
                    index="03"
                    kicker="Transaction Modes"
                    title={
                      <>
                        Lease &amp;{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Sale
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`border ${t.border} grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x ${t.divide}`}>
                    {/* Option 1: Lease */}
                    <div className={`p-6 flex flex-col justify-between relative ${t.bgTint}`}>
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" aria-hidden="true" />
                      <div className="pl-1">
                        <h3 className={`text-lg font-bold tracking-tight mb-3 flex items-center gap-2 ${t.textMain}`}>
                          <Factory className="text-brand-red" size={17} aria-hidden="true" />
                          <span>Corporate Lease / Rent</span>
                        </h3>
                        <ul className="space-y-2 text-xs mb-5">
                          {[
                            '5–10 yr leases · 5% annual escalation',
                            'Full 18% GST input credit',
                            'Rapid fit-out ready',
                          ].map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <Check size={13} className="text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                              <span className={t.textMain}>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href={`https://wa.me/919824235642?text=${encodeURIComponent('Hello, I am interested in leasing an industrial shed/warehouse at Metro Industrial Park 1 in Changodar. Please share available units and lease rates.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FaWhatsapp size={15} aria-hidden="true" />
                          <span>Inquire Lease</span>
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </div>

                    {/* Option 2: Outright Sale */}
                    <div className={`p-6 flex flex-col justify-between ${t.bgSurface}`}>
                      <div>
                        <h3 className={`text-lg font-bold tracking-tight mb-3 flex items-center gap-2 ${t.textMain}`}>
                          <TrendingUp className="text-brand-red" size={17} aria-hidden="true" />
                          <span>Outright Freehold Sale</span>
                        </h3>
                        <ul className="space-y-2 text-xs mb-5">
                          {[
                            '100% Clear NA Industrial Title',
                            'Immediate deed registration',
                            'Bank & NBFC loan approved',
                          ].map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <Check size={13} className="text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                              <span className={t.textMain}>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href={`https://wa.me/919824235642?text=${encodeURIComponent('Hello, I am interested in purchasing an industrial shed for sale at Metro Industrial Park 1 in Changodar. Please share pricing and title details.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-3 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <FaWhatsapp size={15} className="text-emerald-600" aria-hidden="true" />
                          <span>Inquire Purchase</span>
                        </span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* 04. Layout & Site Plan */}
                <div>
                  <SectionHeader
                    index="04"
                    kicker="Technical Drawings"
                    title={
                      <>
                        Layout &amp;{' '}
                        <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                          Site Plan
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />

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
                            title="Area Details — Table 1"
                            onOpen={() => openViewer(layoutImages.areaTable1.key)}
                            isDark={isDark}
                          />
                          <ImageCard
                            src={layoutImages.areaTable2.src}
                            alt={layoutImages.areaTable2.alt}
                            title="Area Details — Table 2"
                            onOpen={() => openViewer(layoutImages.areaTable2.key)}
                            isDark={isDark}
                          />
                        </>
                      ) : (
                        <ImageCard
                          src={layoutImages.siteMap.src}
                          alt={layoutImages.siteMap.alt}
                          title={layoutImages.siteMap.title}
                          onOpen={() => openViewer(layoutImages.siteMap.key)}
                          isDark={isDark}
                        />
                      )}
                    </Motion.div>
                  </AnimatePresence>
                </div>

                {/* 05. Compact Corridor Connectivity */}
                <div>
                  <SectionHeader
                    index="05"
                    kicker="Transit Matrix"
                    title={
                      <>
                        Highway{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Connectivity
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`grid grid-cols-2 sm:grid-cols-4 border-t border-l ${t.border}`}>
                    {[
                      { place: 'Sarkhej NH 47', time: '10 Mins · 8 km' },
                      { place: 'SP Ring Road',  time: '10 Mins · 8.5 km' },
                      { place: 'SG Highway',    time: '12 Mins · 10.2 km' },
                      { place: 'Sanand GIDC',   time: '15 Mins · 14 km' },
                    ].map((c) => (
                      <div key={c.place} className={`p-4 border-r border-b ${t.border} ${t.bgSurface}`}>
                        <div className="font-mono text-xs font-bold text-brand-red tabular-nums">{c.time}</div>
                        <div className={`text-xs font-semibold mt-1 ${t.textMain}`}>{c.place}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── RIGHT 4 COLS STICKY SIDEBAR ── */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-6">

                  {/* Specifications Ledger */}
                  <div className={`border ${t.border} ${t.bgSurface}`}>
                    <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
                      <h3 className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${t.textMain}`}>
                        Specifications
                      </h3>
                      <span className="font-mono text-[10px] text-brand-red font-semibold">MIP 01</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between items-start gap-4 py-3 text-xs">
                          <dt className={`font-mono uppercase tracking-wider shrink-0 ${t.textMuted}`}>
                            {spec.label}
                          </dt>
                          <dd className={`font-semibold text-right tabular-nums ${
                            spec.label === 'Status' ? 'text-emerald-500' : t.textMain
                          }`}>
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Direct Contact + Investment Link */}
                  <div className={`border ${t.border} ${t.bgSurface} p-6`}>
                    <h3 className={`text-base font-bold tracking-tight mb-4 ${t.textMain}`}>
                      Direct Site Office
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
                          <span>WhatsApp Us</span>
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
          slides={images}
          plugins={[Zoom, Captions, Fullscreen, Counter, Download, Slideshow]}
          on={{ view: ({ index }) => updateGallerySlide(index) }}
          toolbar={{
            buttons: [
              <GalleryShareButton
                key="share-gallery"
                getSharePayload={() => ({
                  title: 'Metro Industrial Park 1 — Photo Gallery',
                  text: images[galleryIndex]?.title || 'Metro Industrial Park 1 Photo Gallery',
                  url: buildGalleryShareUrl('/metro-industrial-park', galleryIndex),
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

        {/* SINGLE-IMAGE VIEWER */}
        <Lightbox
          open={viewerOpen}
          close={closeViewer}
          index={viewerIndex}
          slides={drawingSlides}
          plugins={[Zoom, Fullscreen, Download, Captions]}
          on={{ view: ({ index }) => updateViewerSlide(index) }}
          toolbar={{
            buttons: [
              <GalleryShareButton
                key="share-drawing"
                getSharePayload={() => ({
                  title: `Metro Industrial Park 1 — ${drawingSlides[viewerIndex]?.title || 'Drawing'}`,
                  text: 'Inspect layout and area details directly on Metro Developers.',
                  url: buildDrawingShareUrl('/metro-industrial-park', drawingSlides[viewerIndex]?.key),
                })}
              />,
              'close',
            ],
          }}
          zoom={{ maxZoomPixelRatio: 8, scrollToZoom: true, doubleTapDelay: 300, doubleClickDelay: 300 }}
          captions={{ showToggle: false, descriptionTextAlign: 'center' }}
          carousel={{ finite: true }}
          styles={{
            container: { backgroundColor: 'rgba(0,0,0,0.98)' },
            slide: { padding: '16px' },
          }}
        />
      </div>
    </>
  );
};

export default MetroIndustrialPark;