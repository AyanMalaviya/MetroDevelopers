// src/pages/HomePage.jsx
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Play } from 'lucide-react';
import SEO from '../components/SEO/SEO';
import { useTheme } from '../context/ThemeContext.jsx';
import ProjectAvailabilityBar from '../components/UI/ProjectAvailabilityBar.jsx';
import { ShareActionButton } from '../components/UI/GalleryShareButton.jsx';
import { useProjectsAvailability } from '../utils/projectAvailability.js';
import { buildProjectShareUrl } from '../utils/shareLink.js';
import { HERO_INTRO_AD_VIDEO_URL } from '../data/projectGalleries.js';
import { toFastImage } from '../utils/fastImages.js';
import {
  propertySchema,
  faqSchema,
  imageObjectSchema,
  websiteSchema,
  realEstateListingSchema,
  socialProfileSchema,
  metroPark1IndividualUnitsSchema,
  metroEstateIndividualUnitsSchema,
  metroPark3IndividualUnitsSchema,
  metroValuesSchema,
  homeIntroVideoSchema,
} from '../utils/schemas.js';

const getTokens = (isDark) => ({
  bgPage:    isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]',
  bgSurface: isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]',
  border:    isDark ? 'border-white/[0.14]' : 'border-gray-300',
  textMain:  isDark ? 'text-white' : 'text-gray-950',
  textBody:  isDark ? 'text-gray-200' : 'text-gray-800',
  textMuted: isDark ? 'text-gray-400' : 'text-gray-600',
});

export default function HomePage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const { availability, isLoading } = useProjectsAvailability();
  const videoRef = useRef(null);
  const [isVideoStarted, setIsVideoStarted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePlayVideo = () => {
    setIsVideoStarted(true);
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(() => {});
    });
  };

  const projects = useMemo(() => [
    {
      id: 'park-1',
      indexNo: '01',
      category: 'Ready Sheds',
      code: 'MIP 1',
      title: 'Park 1',
      titleLead: '',
      titleAccent: 'Park 1',
      titleSizeClass: '!text-[23px] sm:!text-[29px] md:!text-[36px] lg:!text-[48px]',
      titleAccentStyle: isDark
        ? {
            color: '#6EE7B7',
            WebkitTextFillColor: '#6EE7B7',
            WebkitTextStroke: '1.1px #064E3B',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 14px rgba(16, 185, 129, 0.45)',
          }
        : {
            color: '#059669',
            WebkitTextFillColor: '#059669',
            WebkitTextStroke: '1.15px #022C22',
            paintOrder: 'stroke fill',
            textShadow: '0 1px 0 rgba(2, 44, 34, 0.18)',
          },
      accentClass: isDark
        ? 'from-emerald-300 via-teal-200 to-cyan-300'
        : 'from-emerald-700 via-teal-700 to-cyan-700',
      glowTint: 'from-emerald-500/[0.07] via-transparent to-transparent',
      location: 'Moraiya, NH 47',
      specs: '63 Sheds · 5,739–24,287 sq.ft',
      unitInfo: '63 Sheds',
      areaInfo: '5,739–24,287 sq.ft',
      showAvailBar: true,
      imgWidth: 1600,
      imgHeight: 900,
      imagePos: 'object-center',
      neonClass:
        'from-emerald-200 via-teal-100 to-cyan-300 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(52,211,153,0.85))]',
      image: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
      alt: 'Metro Industrial Park 1 ready industrial sheds aerial view in Moraiya Ahmedabad',
      to: '/metro-industrial-park',
    },
    {
      id: 'park-2',
      indexNo: '02',
      category: 'NA Plots',
      code: 'MIP 2',
      title: 'Park 2',
      titleLead: '',
      titleAccent: 'Park 2',
      titleSizeClass: '!text-[23px] sm:!text-[29px] md:!text-[36px] lg:!text-[48px]',
      titleAccentStyle: isDark
        ? {
            color: '#FDA4AF',
            WebkitTextFillColor: '#FDA4AF',
            WebkitTextStroke: '1.1px #881337',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 14px rgba(244, 63, 94, 0.48)',
          }
        : {
            color: '#E11D48',
            WebkitTextFillColor: '#E11D48',
            WebkitTextStroke: '1.15px #4C0519',
            paintOrder: 'stroke fill',
            textShadow: '0 1px 0 rgba(76, 5, 25, 0.18)',
          },
      accentClass: isDark
        ? 'from-rose-300 via-brand-red to-amber-300'
        : 'from-red-700 via-rose-600 to-amber-600',
      glowTint: 'from-rose-500/[0.07] via-transparent to-transparent',
      location: 'Opp. MIP 1, Moraiya',
      specs: '23 Plots · 312–1,931 sq.yd',
      unitInfo: '23 Plots',
      areaInfo: '312–1,931 sq.yd',
      showAvailBar: true,
      imgWidth: 1344,
      imgHeight: 756,
      imagePos: 'object-center',
      neonClass:
        'from-pink-200 via-rose-200 to-amber-200 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(244,63,94,0.85))]',
      image: '/images/metro-industrial-park-2-moraiya-aerial.jpg',
      alt: 'Metro Industrial Park 2 aerial 3D view showing gated industrial campus in Moraiya, Changodar',
      to: '/metro-industrial-estate',
    },
    {
      id: 'park-3',
      indexNo: '03',
      category: 'Plots & Sheds',
      code: 'MIP 3',
      title: 'Park 3',
      titleLead: '',
      titleAccent: 'Park 3',
      titleSizeClass: '!text-[23px] sm:!text-[29px] md:!text-[36px] lg:!text-[48px]',
      titleAccentStyle: isDark
        ? {
            color: '#FDE047',
            WebkitTextFillColor: '#FDE047',
            WebkitTextStroke: '1.1px #78350F',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 14px rgba(245, 158, 11, 0.48)',
          }
        : {
            color: '#D97706',
            WebkitTextFillColor: '#D97706',
            WebkitTextStroke: '1.15px #451A03',
            paintOrder: 'stroke fill',
            textShadow: '0 1px 0 rgba(69, 26, 3, 0.18)',
          },
      accentClass: isDark
        ? 'from-amber-300 via-orange-400 to-brand-red'
        : 'from-amber-700 via-orange-600 to-red-700',
      glowTint: 'from-amber-500/[0.07] via-transparent to-transparent',
      location: 'Bavla – Rajoda Rd',
      specs: '39 Plots · 38 Sheds · 297–2,844 sq.yd',
      unitInfo: '39 Plots · 38 Sheds',
      areaInfo: '297–2,844 sq.yd',
      showAvailBar: true,
      imgWidth: 1344,
      imgHeight: 756,
      imagePos: 'object-[center_45%]',
      neonClass:
        'from-amber-100 via-yellow-200 to-orange-300 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(251,191,36,0.85))]',
      image: '/images/metro-industrial-park-3-aerial-perspective.jpg',
      alt: 'Metro Industrial Park 3 industrial plots and ready sheds aerial perspective visual on Bavla Rajoda Road',
      to: '/metro-industrial-park-3',
    },
    {
      id: 'metro-values',
      indexNo: '04',
      category: 'Logistics Hub',
      code: 'New Launch',
      title: 'Metro Values',
      titleLead: 'Metro',
      titleAccent: 'Values',
      titleSizeClass: '!text-[17px] sm:!text-[23px] md:!text-[28px] lg:!text-[38px]',
      titleAccentStyle: isDark
        ? {
            color: '#7DD3FC',
            WebkitTextFillColor: '#7DD3FC',
            WebkitTextStroke: '0.9px #0C4A6E',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 12px rgba(56, 189, 248, 0.4)',
          }
        : {
            color: '#0284C7',
            WebkitTextFillColor: '#0284C7',
            WebkitTextStroke: '0.95px #082F49',
            paintOrder: 'stroke fill',
          },
      accentClass: isDark
        ? 'from-sky-300 via-cyan-200 to-indigo-300'
        : 'from-sky-700 via-blue-700 to-indigo-700',
      glowTint: 'from-sky-500/[0.07] via-transparent to-transparent',
      location: 'NH 64, Kheda',
      specs: '1,10,582 sq.ft Warehouses · Logistics Hub',
      unitInfo: '2 Warehouses',
      areaInfo: '1,10,582 sq.ft',
      statusBadge: { text: 'Active Logistics Launch', tone: 'sky' },
      footerNote: 'Site Map Inside',
      footerCta: 'Explore Hub →',
      showAvailBar: false,
      imgWidth: 1600,
      imgHeight: 870,
      imagePos: 'object-[62%_center]',
      neonClass:
        'from-cyan-100 via-sky-200 to-indigo-300 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(56,189,248,0.88))]',
      image: isDark
        ? '/images/metro-values-entrance-gate-night.jpg'
        : '/images/metro-values-entrance-gate-day.jpg',
      alt: 'Metro Values Logistics and Industrial Hub entrance gate on Ahmedabad Kheda Highway',
      to: '/metro-values',
    },
    {
      id: 'metro-arcade',
      indexNo: '05',
      category: 'Commercial',
      code: 'Metro Arcade',
      title: 'Metro Arcade',
      titleLead: 'Metro',
      titleAccent: 'Arcade',
      titleSizeClass: '!text-[17px] sm:!text-[23px] md:!text-[28px] lg:!text-[38px]',
      titleAccentStyle: isDark
        ? {
            color: '#F0ABFC',
            WebkitTextFillColor: '#F0ABFC',
            WebkitTextStroke: '0.9px #701A75',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 12px rgba(217, 70, 239, 0.4)',
          }
        : {
            color: '#C026D3',
            WebkitTextFillColor: '#C026D3',
            WebkitTextStroke: '0.95px #4A044E',
            paintOrder: 'stroke fill',
          },
      accentClass: isDark
        ? 'from-fuchsia-300 via-rose-300 to-amber-300'
        : 'from-rose-700 via-fuchsia-700 to-amber-700',
      glowTint: 'from-fuchsia-500/[0.07] via-transparent to-transparent',
      location: 'Main Road, Moraiya',
      specs: '20 Commercial Units · G+1 RCC',
      unitInfo: '20 Commercial Units',
      areaInfo: 'G+1 RCC Complex',
      statusBadge: { text: 'Bookings Open', tone: 'amber' },
      footerNote: 'Retail & Office Units',
      footerCta: 'Explore Complex →',
      showAvailBar: false,
      imgWidth: 1280,
      imgHeight: 720,
      imagePos: 'object-center',
      neonClass:
        'from-rose-200 via-fuchsia-200 to-amber-200 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(244,114,182,0.85))]',
      badgeSizeClass: 'text-[20px] sm:text-2xl lg:text-[32px]',
      image: '/images/arcade-top.jpeg',
      alt: 'Metro Arcade G+1 RCC commercial shops and showrooms on Moraiya main road',
      to: '/metro-arcade',
    },
  ], [isDark]);

  const homeSchemas = useMemo(() => [
    websiteSchema,
    propertySchema,
    realEstateListingSchema,
    metroPark1IndividualUnitsSchema,
    metroEstateIndividualUnitsSchema,
    metroPark3IndividualUnitsSchema,
    metroValuesSchema,
    homeIntroVideoSchema,
    faqSchema,
    imageObjectSchema,
    socialProfileSchema,
  ], []);

  return (
    <>
      <SEO
        title="Metro Developers | Industrial Parks in Ahmedabad & Gujarat (MIP 1, 2, 3)"
        description="Official website of Metro Developers — developers of Metro Industrial Park 1, 2, 3, Metro Values Logistics & Industrial Hub, and Metro Arcade across Moraiya, Changodar, Bavla, and Kheda, Gujarat."
        keywords="metro developers, metro industrial park, metro values, metro arcade, MIP 1, MIP 2, MIP 3, industrial sheds moraiya, industrial plots changodar, industrial plots bavla, logistics hub kheda"
        canonical="/"
        ogImage="/images/metro-industrial-park-entrance-dawn.jpg"
        ogImageAlt="Metro Developers — Industrial Parks & Logistics Hubs in Gujarat"
        schema={homeSchemas}
      />

      <div className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}>
        {/* ════════ SEO-ONLY HIDDEN HERO SEMANTICS ════════ */}
        <section aria-label="Metro Developers Overview" className="sr-only">
          <h1>
            Metro Developers — Industrial Parks (MIP 1, MIP 2, MIP 3), Metro Values Logistics Hub &amp; Metro Arcade
          </h1>
          <p>
            Ready industrial sheds, clear-title NA industrial plots, highway logistics warehousing, and commercial shops across Moraiya, Changodar, Bavla &amp; NH 64, Gujarat.
          </p>
          <Link to="/site-map">Site Maps &amp; Availability</Link>
          <Link to="/why-choose-us">Why Choose Us</Link>
        </section>

        {/* ════════ COMPACT ARCHITECTURAL CARDS (IMAGE LEFT · INFO RIGHT) ════════ */}
        <section
          style={{ paddingTop: 'calc(var(--navbar-height, 67px) + 1rem)' }}
          aria-label="Our Projects — Industrial Park 1, 2, 3, Metro Values and Metro Arcade"
          className={`pb-10 sm:pb-14 ${t.bgPage}`}
        >
          <div className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4 sm:space-y-6">
            {projects.map((project, index) => {
              const statusToneCls =
                project.statusBadge?.tone === 'amber'
                  ? isDark ? 'text-amber-400' : 'text-amber-700'
                  : isDark ? 'text-sky-400' : 'text-sky-700';
              const statusDotCls =
                project.statusBadge?.tone === 'amber'
                  ? isDark ? 'bg-amber-400' : 'bg-amber-600'
                  : isDark ? 'bg-sky-400' : 'bg-sky-600';

              return (
                <article
                  key={project.id}
                  data-project-card={project.id}
                  className={`group relative grid grid-cols-12 items-stretch border mx-2 cursor-pointer ${t.border} ${
                    isDark
                      ? 'bg-[#121215] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.85)] hover:shadow-[0_16px_40px_-14px_rgba(220,38,38,0.22)]'
                      : 'bg-white shadow-[0_6px_24px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_-10px_rgba(220,38,38,0.16)]'
                  } hover:border-brand-red/80 transition-all duration-300`}
                >
                  {/* Full-Card Stretched Link Overlay (Image + Info Both Clickable) */}
                  <Link
                    to={project.to}
                    aria-label={`Explore ${project.title} — ${project.location}`}
                    className="absolute inset-0 z-[15] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                  />
                  {/* Architectural Corner Registration Brackets */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-[1px] -left-[1px] w-2.5 h-2.5 sm:w-3 sm:h-3 border-t-2 border-l-2 transition-all duration-300 z-20 ${
                      isDark ? 'border-white/30' : 'border-black/25'
                    } group-hover:w-4 group-hover:h-4 sm:group-hover:w-5 sm:group-hover:h-5 group-hover:border-brand-red`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 sm:w-3 sm:h-3 border-b-2 border-r-2 transition-all duration-300 z-20 ${
                      isDark ? 'border-white/30' : 'border-black/25'
                    } group-hover:w-4 group-hover:h-4 sm:group-hover:w-5 sm:group-hover:h-5 group-hover:border-brand-red`}
                  />

                  {/* Left Media Slot (Uniform 16:10 Homogeneous Ratio Across All Cards & Breakpoints) */}
                  <div
                    data-card-media
                    className={`relative col-span-8 w-full min-w-0 aspect-[16/10] overflow-hidden border-r ${t.border}`}
                  >
                    <img
                      src={toFastImage(project.image)}
                      alt={project.alt}
                      width={project.imgWidth}
                      height={project.imgHeight}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      className={`absolute inset-0 block w-full h-full object-cover ${project.imagePos || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                    <ShareActionButton
                      iconOnly
                      iconSize={12}
                      getSharePayload={() => ({
                        title: `${project.title} — Metro Developers`,
                        text: `${project.title} (${project.location}) — ${project.specs}`,
                        url: buildProjectShareUrl(project.to),
                      })}
                      ariaLabel={`Share ${project.title}`}
                      className="sm:hidden absolute top-1.5 left-1.5 z-20 w-6 h-6 bg-black/75 backdrop-blur-sm border border-white/25 text-white hover:bg-brand-red hover:border-brand-red flex items-center justify-center transition-colors cursor-pointer"
                    />
                    {/* Subtle bottom edge vignette so glowing calligraphy stays sharp without any badge background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    />
                    <span
                      data-card-badge
                      className={`pointer-events-none absolute bottom-0 left-1.5 sm:bottom-1 sm:left-3 z-10 font-calligraphy font-normal tracking-[0.04em] ${project.badgeSizeClass || 'text-[22px] sm:text-2xl md:text-3xl lg:text-[34px]'} leading-[1.35] bg-transparent bg-gradient-to-r bg-clip-text text-transparent inline-block pl-1 pr-2.5 py-1.5 select-none whitespace-nowrap ${project.neonClass}`}
                    >
                      {project.code}
                    </span>
                  </div>

                  {/* Right Editorial Info Panel (col-span-4 Across All Screen Sizes) */}
                  <div
                    data-card-body
                    className={`relative col-span-4 flex flex-col justify-between min-w-0 overflow-hidden ${
                      isDark
                        ? 'bg-gradient-to-br from-[#16161B] via-[#121215] to-[#0D0D10]'
                        : 'bg-gradient-to-br from-white via-[#FCFBF9] to-[#F4F1EA]'
                    }`}
                  >
                    {/* Subtle Ambient Accent Tint */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.glowTint}`}
                    />

                    {/* Top 2px Signal Red Hover Sweep Line */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 h-[2px] w-full bg-brand-red scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"
                    />

                    {/* Tablet / Desktop Header Bar */}
                    <div
                      className={`relative hidden sm:flex items-center justify-between px-2.5 md:px-3.5 lg:px-5 py-1.5 md:py-2 lg:py-2.5 border-b ${t.border} ${
                        isDark ? 'bg-white/[0.02]' : 'bg-black/[0.02]'
                      }`}
                    >
                      <div className="inline-flex items-center gap-1 font-mono text-[9px] md:text-[9.5px] lg:text-[12.5px] uppercase tracking-[0.05em] lg:tracking-[0.08em] min-w-0">
                        <span className="text-brand-red font-bold tabular-nums">{project.indexNo}</span>
                        <span className={t.textMuted}>/</span>
                        <span className={`font-semibold truncate ${t.textMuted}`}>{project.category}</span>
                      </div>

                      <div className="flex items-center gap-1 md:gap-1.5 lg:gap-2 shrink-0">
                        <ShareActionButton
                          label="Share"
                          iconSize={11}
                          getSharePayload={() => ({
                            title: `${project.title} — Metro Developers`,
                            text: `${project.title} (${project.location}) — ${project.specs}`,
                            url: buildProjectShareUrl(project.to),
                          })}
                          className={`relative z-20 px-1.5 py-0.5 lg:px-2.5 lg:py-1 border ${t.border} ${t.bgPage} ${t.textMuted} hover:border-brand-red hover:text-brand-red font-mono text-[8.5px] md:text-[9px] lg:text-[11px] font-semibold uppercase tracking-[0.06em] inline-flex items-center gap-1 transition-colors cursor-pointer`}
                        />
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 border ${t.border} ${t.bgPage} ${t.textMain} group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white flex items-center justify-center shrink-0 transition-colors`}
                        >
                          <ArrowRight className="w-2.5 h-2.5 lg:w-3 lg:h-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Core Typography & Spec Block (Sheds/Plots + Area + Availability) */}
                    <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between p-1.5 sm:p-2.5 md:p-3.5 lg:p-5 gap-0.5 sm:gap-1 md:gap-1.5 lg:gap-2">
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h2 className={`font-bold tracking-tight leading-[1.04] lg:leading-[1.06] min-w-0 ${project.titleSizeClass || '!text-[18px] sm:!text-[24px] md:!text-[28px] lg:!text-[40px]'} ${t.textMain} group-hover:text-brand-red transition-colors`}>
                            {project.titleLead ? <>{project.titleLead}{' '}</> : null}
                            <span
                              style={project.titleAccentStyle}
                              className={`font-serif-editorial italic font-normal text-[1.12em] inline-block pr-1.5 ${
                                project.titleAccentStyle
                                  ? ''
                                  : `text-transparent bg-clip-text bg-gradient-to-r ${project.accentClass}`
                              }`}
                            >
                              {project.titleAccent}
                            </span>
                          </h2>
                          <span
                            aria-hidden="true"
                            className={`sm:hidden w-3.5 h-3.5 border ${t.border} ${t.bgPage} ${t.textMain} flex items-center justify-center shrink-0 mt-0.5`}
                          >
                            <ArrowRight className="w-2.5 h-2.5" />
                          </span>
                        </div>

                        <p className="mt-0.5 sm:mt-1 md:mt-1.5 lg:mt-2.5 flex items-center gap-1 lg:gap-1.5 min-w-0">
                          <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 lg:w-4.5 lg:h-4.5 text-brand-red shrink-0" aria-hidden="true" />
                          <span
                            data-card-location
                            className={`font-sans text-[9px] sm:text-[12.5px] md:text-[14.5px] lg:text-[18.5px] font-medium leading-[1.15] whitespace-normal sm:truncate ${t.textBody}`}
                          >
                            {project.location}
                          </span>
                        </p>

                        {/* Compact Units (Sheds/Plots) & Area Matrix — stacked cleanly on Desktop to prevent hyphen wrapping & fill vertical space */}
                        <div className={`mt-1 sm:mt-1.5 md:mt-2 lg:mt-3.5 pt-1 sm:pt-1.5 md:pt-2 lg:pt-3.5 border-t ${t.border} flex flex-col gap-0 sm:grid sm:grid-cols-2 sm:gap-x-2 lg:grid-cols-1 lg:gap-y-2`}>
                          <div className="min-w-0">
                            <span className={`hidden sm:block font-mono text-[9.5px] md:text-[10.5px] lg:text-[12.5px] uppercase tracking-[0.08em] ${t.textMuted}`}>
                              Units
                            </span>
                            <span className={`block font-mono text-[8px] sm:text-[11px] md:text-[12px] lg:text-[20px] font-semibold tabular-nums leading-[1.15] sm:leading-snug whitespace-normal lg:whitespace-nowrap ${t.textMain}`}>
                              {project.unitInfo}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className={`hidden sm:block font-mono text-[9.5px] md:text-[10.5px] lg:text-[12.5px] uppercase tracking-[0.08em] ${t.textMuted}`}>
                              Area
                            </span>
                            <span className={`block font-mono text-[8px] sm:text-[11px] md:text-[12px] lg:text-[20px] font-semibold tabular-nums leading-[1.15] sm:leading-snug whitespace-normal lg:whitespace-nowrap ${t.textMain}`}>
                              {project.areaInfo}
                            </span>
                          </div>
                        </div>

                        {project.statusBadge && (
                          <p className={`hidden md:inline-flex mt-2 lg:mt-3 items-center gap-1.5 px-2 py-0.5 lg:px-2.5 lg:py-1 border ${t.border} ${t.bgPage} font-mono text-[9px] lg:text-[11px] font-semibold uppercase tracking-[0.06em]`}>
                            <span className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full shrink-0 ${statusDotCls}`} aria-hidden="true" />
                            <span className={statusToneCls}>{project.statusBadge.text}</span>
                          </p>
                        )}
                      </div>

                      {/* Bottom Ledger / Availability Bar */}
                      {project.showAvailBar && availability[project.id] ? (
                        <ProjectAvailabilityBar
                          stats={availability[project.id]}
                          isLoading={isLoading}
                          variant="card"
                          compactMobile
                        />
                      ) : (
                        <div className={`pt-1 sm:pt-1.5 md:pt-2 lg:pt-3.5 border-t ${t.border} flex items-center justify-between gap-1 font-mono text-[8.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[15px] uppercase tracking-[0.06em] lg:tracking-[0.08em]`}>
                          <span className={`hidden md:inline ${t.textMuted} truncate`}>
                            {project.footerNote || 'Site Map Inside'}
                          </span>
                          <span className={`${isDark ? 'text-red-400' : 'text-red-700'} font-semibold shrink-0 inline-flex items-center gap-1`}>
                            <span className="md:hidden">Explore →</span>
                            <span className="hidden md:inline">{project.footerCta || 'Explore Hub →'}</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ════════ VIDEO AT BOTTOM AFTER PROJECTS (SHORT TITLE + PLAY BUTTON) ════════ */}
        <section
          aria-label="Metro Industrial Park Video"
          style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto none auto 560px' }}
          className={`pb-14 sm:pb-20 ${t.bgPage}`}
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className={`text-lg sm:text-xl font-bold tracking-tight mb-3 sm:mb-4 ${t.textMain}`}>
              Metro Industrial Park
            </h2>

            <div className={`relative aspect-video border ${t.border} bg-black overflow-hidden`}>
              <video
                ref={videoRef}
                controls={isVideoStarted}
                playsInline
                preload="metadata"
                poster={toFastImage('/images/metro-industrial-park-site-map-moraiya-gujarat.jpg')}
                onPlay={() => setIsVideoStarted(true)}
                className="w-full h-full object-contain object-center"
              >
                <source src={HERO_INTRO_AD_VIDEO_URL} type="video/mp4" />
              </video>

              {!isVideoStarted && (
                <button
                  type="button"
                  onClick={handlePlayVideo}
                  aria-label="Play Metro Industrial Park video"
                  className="group absolute inset-0 z-10 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer"
                >
                  <span className="w-14 h-14 sm:w-16 sm:h-16 bg-brand-red group-hover:bg-red-700 border border-white/30 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-white ml-0.5" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
