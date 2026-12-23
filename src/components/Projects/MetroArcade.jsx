// MetroArcade.jsx
import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, X, Phone, Maximize2,
  Building2, Home, MapPin, TrendingUp, Users, Car, ArrowRight, ArrowUpRight,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import SEO from '../SEO/SEO';
import { ARCADE_GALLERY_SLIDES } from '../../data/projectGalleries';
import { ShareActionButton } from '../UI/GalleryShareButton';
import { buildProjectShareUrl, buildGalleryShareUrl } from '../../utils/shareLink';
import { metroArcadePageSchema, propertySchema, createBreadcrumbSchema } from '../../utils/schemas';

const EASE = [0.16, 1, 0.3, 1];

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  border:    isDark ? 'border-white/[0.14]' : 'border-gray-300',
  divide:    isDark ? 'divide-white/[0.14]' : 'divide-gray-200',
  textMain:  isDark ? 'text-white' : 'text-gray-950',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-800',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-600',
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

const MetroArcade = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const { slideNum } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const images = ARCADE_GALLERY_SLIDES;
  const isGalleryRoute = /\/gallery(\/\d+)?\/?$/.test(pathname);
  const parsedRouteSlide = slideNum ? Number.parseInt(slideNum, 10) - 1 : 0;
  const galleryParam = searchParams.get('gallery');
  const slideParam = searchParams.get('slide');
  const isGalleryOpen = isGalleryRoute || galleryParam === '1' || galleryParam === 'true';

  const parsedSlide = Number.parseInt(slideParam || '0', 10);
  const urlSlideIndex = isGalleryRoute
    ? (Number.isFinite(parsedRouteSlide) && parsedRouteSlide >= 0 && parsedRouteSlide < images.length ? parsedRouteSlide : 0)
    : (Number.isFinite(parsedSlide) && parsedSlide >= 0 && parsedSlide < images.length ? parsedSlide : 0);

  const [currentSlide, setCurrentSlide]   = useState(() => (isGalleryOpen ? urlSlideIndex : 0));
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => !isGalleryOpen);
  const activeSlideIndex = isGalleryOpen ? urlSlideIndex : currentSlide;

  const specifications = [
    { label: 'Location',      value: 'Main Road, Moraiya' },
    { label: 'Ideal Usage',   value: 'Retail · Offices · Showrooms' },
    { label: 'Status',        value: 'Bookings Open' },
  ];

  const features = [
    { code: '01', icon: <Building2 size={16} aria-hidden="true" />, title: 'G+1 RCC Structure' },
    { code: '02', icon: <Home size={16} aria-hidden="true" />,      title: '20 Commercial Units' },
    { code: '03', icon: <MapPin size={16} aria-hidden="true" />,    title: 'Main Road Frontage' },
    { code: '04', icon: <Car size={16} aria-hidden="true" />,       title: 'Personal Unit Parking' },
    { code: '05', icon: <TrendingUp size={16} aria-hidden="true" />,title: 'Steady Rental Demand' },
    { code: '06', icon: <Users size={16} aria-hidden="true" />,     title: 'Retail & Office Ready' },
  ];

  const arcadeSchemas = [
    metroArcadePageSchema,
    propertySchema,
    createBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Metro Arcade', path: '/metro-arcade' },
    ]),
  ];

  const nextSlide = useCallback(() => {
    const nextIdx = (activeSlideIndex + 1) % images.length;
    setCurrentSlide(nextIdx);
    setIsAutoPlaying(false);
    if (isGalleryOpen) {
      navigate(`/metro-arcade/gallery/${nextIdx + 1}`, { replace: true });
    }
  }, [activeSlideIndex, images.length, isGalleryOpen, navigate]);

  const prevSlide = useCallback(() => {
    const prevIdx = (activeSlideIndex - 1 + images.length) % images.length;
    setCurrentSlide(prevIdx);
    setIsAutoPlaying(false);
    if (isGalleryOpen) {
      navigate(`/metro-arcade/gallery/${prevIdx + 1}`, { replace: true });
    }
  }, [activeSlideIndex, images.length, isGalleryOpen, navigate]);

  const openGallery = useCallback((idx) => {
    const safeIdx = Number.isFinite(idx) && idx >= 0 && idx < images.length ? idx : 0;
    setCurrentSlide(safeIdx);
    setIsAutoPlaying(false);
    navigate(`/metro-arcade/gallery/${safeIdx + 1}`, { replace: true });
  }, [images.length, navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const closeGallery = useCallback(() => {
    if (isGalleryRoute) {
      navigate('/metro-arcade', { replace: true });
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete('gallery');
    next.delete('slide');
    setSearchParams(next, { replace: true });
  }, [isGalleryRoute, navigate, searchParams, setSearchParams]);

  useEffect(() => {
    if (!isAutoPlaying || isGalleryOpen) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isGalleryOpen, images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isGalleryOpen) closeGallery();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft')  prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isGalleryOpen, closeGallery, nextSlide, prevSlide]);

  const activeGallerySlide = isGalleryOpen ? images[activeSlideIndex] : null;

  return (
    <>
      <SEO
        title={activeGallerySlide ? `${activeGallerySlide.title} | Metro Arcade` : 'Commercial Shops and warehouses in Moraiya, Changodar, Ahmedabad | Metro Arcade'}
        description={activeGallerySlide?.description || 'Book commercial shops and warehouses in Moraiya, Changodar, Ahmedabad. Metro Arcade offers G+1 RCC construction, main-road visibility, and personal parking for retail and office use.'}
        keywords="commercial shops moraiya, shops changodar, commercial property ahmedabad, retail shops in moraiya, main road commercial shops changodar"
        canonical="/metro-arcade"
        ogUrl={isGalleryRoute ? pathname : '/metro-arcade'}
        ogImage={activeGallerySlide?.url || '/images/arcade-top.jpeg'}
        ogImageAlt={activeGallerySlide?.alt || 'Commercial shops and warehouses in Moraiya Changodar Ahmedabad'}
        schema={arcadeSchemas}
      />

      <div
        className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}
      >
        {/* ════════ ARCHITECTURAL HERO SLIDESHOW ════════ */}
        <section
          className="relative"
          style={{ paddingTop: 'var(--navbar-height, 67px)' }}
        >
          <div data-hero-gallery className="relative h-[52svh] sm:h-[64svh] lg:h-[72svh] overflow-hidden bg-black">
            {images.map((image, index) => (
              <div
                key={image.url}
                aria-hidden={index !== currentSlide}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full h-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : undefined}
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? 'bg-gradient-to-t from-black/90 via-black/40 to-black/25'
                      : 'bg-gradient-to-t from-black/55 via-black/10 to-black/10'
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}

            {/* Top Coordinate & Status Bar */}
            <div className="absolute top-0 inset-x-0 z-10 border-b border-white/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/85">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                  <span>Commercial Complex · Bookings Open</span>
                </span>
                <span className="tabular-nums text-white/70">
                  0{currentSlide + 1} / 0{images.length}
                </span>
              </div>
            </div>

            {/* Crisp Architectural Slide Controls */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-2.5 sm:left-4 top-[31%] sm:top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-2.5 sm:right-4 top-[31%] sm:top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-black/65 hover:bg-brand-red border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>

            {/* Bottom-Left Editorial Title */}
            <div className="absolute inset-x-0 bottom-0 z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-5 sm:pb-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-6">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/75 mb-2">
                      Main Road · Moraiya, Changodar
                    </p>
                    <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.15] mb-3">
                      Metro{' '}
                      <span className="font-serif-editorial italic font-normal text-[1.16em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-500 to-brand-red inline-block pr-2 -mr-1">
                        Arcade
                      </span>
                      <span className="text-brand-red">.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-white/85 max-w-xl">
                      {images[currentSlide].description}
                    </p>
                  </div>

                  {/* Right Gallery & Slide Bars */}
                  <div className="flex flex-col sm:items-end gap-3">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openGallery(currentSlide)}
                        className="py-2.5 px-4 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors w-fit"
                      >
                        <Maximize2 size={13} aria-hidden="true" />
                        <span>Full Gallery</span>
                      </button>
                      <ShareActionButton
                        label="Share Gallery"
                        ariaLabel="Share direct Metro Arcade gallery link"
                        iconSize={13}
                        getSharePayload={() => ({
                          title: 'Metro Arcade — Gallery',
                          text: images[currentSlide]?.title || 'Metro Arcade Gallery',
                          url: buildGalleryShareUrl('/metro-arcade', currentSlide),
                        })}
                        className="py-2.5 px-3.5 bg-black/70 hover:bg-brand-red border border-white/25 text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => { setCurrentSlide(index); setIsAutoPlaying(false); }}
                          aria-label={`Go to slide ${index + 1}`}
                          className={`h-[3px] transition-all duration-300 ${
                            index === currentSlide ? 'w-10 bg-brand-red' : 'w-4 bg-white/40 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Title Block Strip: Quick Specs + Actions ── */}
          <div className={`border-y ${t.border} ${t.bgSurface}`}>
            <div className="max-w-7xl mx-auto">
              <div className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${t.divide}`}>
                <div className={`lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-x ${t.divide}`}>
                  {[
                    { value: '15,000', label: 'Sq.ft Total Area', accent: false },
                    { value: '20',     label: 'Commercial Units', accent: false },
                    { value: 'G+1',    label: 'RCC Structure',    accent: false },
                    { value: '15×45',  label: 'Unit Size (ft)',   accent: true  },
                  ].map((s) => (
                    <div key={s.label} className="px-5 py-5">
                      <div className={`text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${s.accent ? 'text-brand-red' : t.textMain}`}>
                        {s.value}
                      </div>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.14em] mt-1 ${t.textMuted}`}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`lg:col-span-4 grid grid-cols-3 divide-x ${t.divide}`}>
                  <a
                    href="https://wa.me/919624965017"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 lg:py-0 px-4 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <FaWhatsapp size={15} aria-hidden="true" />
                    <span>Book Now</span>
                  </a>
                  <a
                    href="tel:+919624965017"
                    className={`py-4 lg:py-0 px-4 ${t.bgSurface} ${t.textMain} hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors`}
                  >
                    <Phone size={14} className="text-brand-red" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <ShareActionButton
                    label="Share"
                    ariaLabel="Share Metro Arcade project link"
                    iconSize={13}
                    getSharePayload={() => ({
                      title: 'Metro Arcade — Moraiya, Changodar',
                      text: '20 G+1 commercial retail shops & warehouses on main road, Moraiya.',
                      url: buildProjectShareUrl('/metro-arcade'),
                    })}
                    className={`py-4 lg:py-0 px-4 ${t.bgSurface} ${t.textMain} hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer`}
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

              {/* Left 8 Cols */}
              <div className="lg:col-span-8 space-y-12">

                {/* 01. Core Highlights */}
                <div>
                  <SectionHeading
                    index="01"
                    kicker="Key Specifications"
                    title={
                      <>
                        Core{' '}
                        <span className="font-serif-editorial italic text-brand-red inline-block">
                          Highlights
                        </span>
                      </>
                    }
                    isDark={isDark}
                  />
                  <div className={`grid grid-cols-1 sm:grid-cols-2 border-t border-l ${t.border}`}>
                    {features.map((feature) => (
                      <div
                        key={feature.code}
                        className={`p-5 border-r border-b ${t.border} ${t.bgSurface} flex items-center justify-between gap-4`}
                      >
                        <div>
                          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-brand-red block mb-1">
                            {feature.code}
                          </span>
                          <span className={`text-sm sm:text-base font-bold tracking-tight ${t.textMain}`}>
                            {feature.title}
                          </span>
                        </div>
                        <span className={`w-8 h-8 border ${t.border} ${t.bgPage} flex items-center justify-center shrink-0 ${t.textMain}`}>
                          {feature.icon}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4 Cols Sticky Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-6">
                  {/* Specifications Ledger */}
                  <div className={`border ${t.border} ${t.bgSurface}`}>
                    <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
                      <h3 className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${t.textMain}`}>
                        Specifications
                      </h3>
                      <span className="font-mono text-[10px] text-brand-red font-semibold">Metro Arcade</span>
                    </div>
                    <dl className={`divide-y ${t.divide} px-6`}>
                      {specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between items-start gap-4 py-3 text-xs">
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

                  {/* Direct Contact */}
                  <div className={`border ${t.border} ${t.bgSurface} p-6`}>
                    <h3 className={`text-base font-bold tracking-tight mb-4 ${t.textMain}`}>
                      Direct Desk
                    </h3>
                    <div className="space-y-2.5">
                      <a
                        href="https://wa.me/919624965017"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FaWhatsapp size={15} aria-hidden="true" />
                          <span>WhatsApp Desk</span>
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                      <a
                        href="tel:+919624965017"
                        className={`w-full py-3.5 px-4 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between transition-colors`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Phone size={14} className="text-brand-red" aria-hidden="true" />
                          <span className="tabular-nums">+91 96249 65017</span>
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

        {/* ════════ FULL-SCREEN GALLERY MODAL ════════ */}
        {isGalleryOpen && (
          <div
            style={{ paddingTop: 'var(--app-top-padding, env(safe-area-inset-top, 0px))' }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <div
              style={{ top: 'calc(var(--app-top-padding, 0px) + 1rem)' }}
              className="absolute right-4 flex items-center gap-2"
            >
              <ShareActionButton
                label="Share"
                ariaLabel="Share direct Metro Arcade gallery slide link"
                iconSize={15}
                getSharePayload={() => ({
                  title: `Metro Arcade — ${images[activeSlideIndex]?.title || 'Gallery'}`,
                  text: images[activeSlideIndex]?.description || 'Metro Arcade Photo Gallery',
                  url: buildGalleryShareUrl('/metro-arcade', activeSlideIndex),
                })}
                className="h-10 px-3.5 bg-black border border-white/25 hover:border-brand-red hover:text-brand-red text-white font-mono text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              />
              <button
                type="button"
                onClick={closeGallery}
                className="w-10 h-10 bg-black border border-white/25 hover:border-brand-red hover:text-brand-red text-white flex items-center justify-center transition-colors"
                aria-label="Close gallery"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-4 w-10 h-10 bg-black border border-white/25 hover:bg-brand-red text-white flex items-center justify-center transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            <div data-custom-gallery-modal className="max-w-5xl mx-auto px-6 text-center">
              <img
                src={images[activeSlideIndex].url}
                alt={images[activeSlideIndex].alt}
                width={images[activeSlideIndex].width}
                height={images[activeSlideIndex].height}
                className="w-full h-auto max-h-[78vh] object-contain border border-white/15"
              />
              <div className="mt-4">
                <h3 className="text-white text-base font-bold">{images[activeSlideIndex].title}</h3>
                <p className="text-neutral-400 text-xs mt-1">{images[activeSlideIndex].description}</p>
                <p className="font-mono text-neutral-500 text-[11px] mt-2 tabular-nums">
                  0{activeSlideIndex + 1} / 0{images.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-4 w-10 h-10 bg-black border border-white/25 hover:bg-brand-red text-white flex items-center justify-center transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default MetroArcade;