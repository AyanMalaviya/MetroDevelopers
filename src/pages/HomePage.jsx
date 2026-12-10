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
      code: 'MIP 1',
      title: 'Industrial Park 1',
      location: 'Moraiya, NH 47',
      specs: '63 Sheds · 5,739–24,287 sq.ft',
      showAvailBar: true,
      neonClass:
        'from-emerald-200 via-teal-100 to-cyan-300 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(52,211,153,0.85))]',
      image: '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
      alt: 'Metro Industrial Park 1 ready industrial sheds aerial view in Moraiya Ahmedabad',
      to: '/metro-industrial-park',
    },
    {
      id: 'park-2',
      code: 'MIP 2',
      title: 'Industrial Park 2',
      location: 'Opp. MIP 1, Moraiya',
      specs: '23 Plots · 312–1,931 sq.yd',
      showAvailBar: true,
      isAiGenerated: true,
      neonClass:
        'from-pink-200 via-rose-200 to-amber-200 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(244,63,94,0.85))]',
      image: '/images/metro-industrial-park-2-industrial-plots-aerial.jpg',
      alt: 'Metro Industrial Park 2 industrial plots aerial concept visual (AI-generated image) in Moraiya',
      to: '/metro-industrial-estate',
    },
    {
      id: 'park-3',
      code: 'MIP 3',
      title: 'Industrial Park 3',
      location: 'Bavla – Rajoda Rd',
      specs: '39 Industrial Plots · 38 Sheds · 300–2,876 sq.yd',
      showAvailBar: true,
      isAiGenerated: true,
      neonClass:
        'from-amber-100 via-yellow-200 to-orange-300 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(251,191,36,0.85))]',
      image: '/images/metro-industrial-park-3-industrial-plots-aerial.jpg',
      alt: 'Metro Industrial Park 3 industrial plots and ready sheds aerial concept visual (AI-generated image) on Bavla Rajoda Road',
      to: '/metro-industrial-park-3',
    },
    {
      id: 'metro-values',
      code: 'New Launch',
      title: 'Metro Values',
      location: 'NH 64, Kheda',
      specs: '1,10,582 sq.ft Warehouses · Logistics Hub',
      statusBadge: { text: 'Active Logistics Launch', tone: 'sky' },
      footerNote: 'Site Map Inside',
      footerCta: 'Explore Hub →',
      showAvailBar: false,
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
      code: 'Metro Arcade',
      title: 'Metro Arcade',
      location: 'Main Road, Moraiya',
      specs: '20 Commercial Units · G+1 RCC',
      statusBadge: { text: 'Bookings Open', tone: 'amber' },
      footerNote: 'Retail & Office Units',
      footerCta: 'Explore Complex →',
      showAvailBar: false,
      neonClass:
        'from-rose-200 via-fuchsia-200 to-amber-200 [filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.95))_drop-shadow(0_0_14px_rgba(244,114,182,0.85))]',
      badgeSizeClass: 'text-[22px] sm:text-3xl md:text-[36px]',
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

        {/* ════════ DIRECT ALTERNATING 2/3 IMAGE + 1/3 INFO BROCHURE CARDS (MOBILE & DESKTOP) ════════ */}
        <section
          style={{ paddingTop: 'calc(var(--navbar-height, 67px) + 1rem)' }}
          aria-label="Our Projects — Industrial Park 1, 2, 3, Metro Values and Metro Arcade"
          className={`pb-10 sm:pb-14 ${t.bgPage}`}
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5 sm:space-y-8">
            {projects.map((project, idx) => {
              const imageRight = idx % 2 === 1;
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
                  className={`group relative grid grid-cols-12 border ${t.border} ${t.bgSurface} hover:border-brand-red transition-colors duration-300 overflow-hidden`}
                >
                  {/* 2/3 Media Slot with Neon Calligraphy Overlay (Alternating Left <-> Right on Mobile & Desktop) */}
                  <div
                    data-card-media
                    className={`relative col-span-7 h-full min-h-[205px] sm:min-h-[250px] md:min-h-[285px] overflow-hidden ${
                      isDark ? 'bg-[#09090B]' : 'bg-gray-100'
                    } ${imageRight ? 'order-2' : 'order-1'}`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={960}
                      height={540}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {project.isAiGenerated && (
                      <span
                        data-ai-badge
                        className="pointer-events-none absolute top-2 right-2 z-10 px-1 sm:px-2 py-0.5 bg-black/75 border border-white/25 text-white/95 font-mono text-[6px] sm:text-[7.5px] uppercase tracking-[0.1em] select-none"
                      >
                        AI-IMG
                      </span>
                    )}
                    {/* Subtle bottom edge vignette so glowing calligraphy stays sharp without any badge background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    />
                    <span
                      data-card-badge
                      className={`pointer-events-none absolute bottom-0.5 left-2 sm:bottom-1.5 sm:left-3.5 z-10 font-calligraphy font-normal tracking-[0.04em] ${project.badgeSizeClass || 'text-[28px] sm:text-4xl md:text-[44px]'} leading-[1.35] bg-transparent bg-gradient-to-r bg-clip-text text-transparent inline-block pl-1 pr-3 py-2 select-none whitespace-nowrap ${project.neonClass}`}
                    >
                      {project.code}
                    </span>
                  </div>

                  {/* 1/3 Info Slot */}
                  <div
                    data-card-body
                    className={`col-span-5 p-2.5 sm:p-5 flex flex-col justify-between gap-2 sm:gap-4 min-w-0 ${
                      imageRight ? 'order-1' : 'order-2'
                    }`}
                  >
                    <div className="min-w-0">
                      {/* Top Action Row: Share + Explore Arrow */}
                      <div className="flex items-center justify-between gap-1">
                        <ShareActionButton
                          label="Share"
                          iconSize={10}
                          getSharePayload={() => ({
                            title: `${project.title} — Metro Developers`,
                            text: `${project.title} (${project.location}) — ${project.specs}`,
                            url: buildProjectShareUrl(project.to),
                          })}
                          className={`relative z-20 px-1.5 py-0.5 sm:px-2.5 sm:py-1 border ${t.border} ${t.bgPage} ${t.textMuted} hover:border-brand-red hover:text-brand-red font-mono text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] inline-flex items-center gap-1 transition-colors cursor-pointer`}
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 sm:w-7 sm:h-7 border ${t.border} ${t.bgPage} ${t.textMain} group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white flex items-center justify-center shrink-0 transition-colors`}
                        >
                          <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                        </span>
                      </div>

                      {/* Project Name */}
                      <h2 className="font-bold tracking-tight leading-tight mt-1.5 sm:mt-2.5">
                        <Link
                          to={project.to}
                          aria-label={`Explore ${project.title} — ${project.location}`}
                          className={`block !text-[14px] sm:!text-lg md:!text-xl after:absolute after:inset-0 after:z-10 focus:outline-none ${t.textMain} group-hover:text-brand-red transition-colors`}
                        >
                          {project.title}
                        </Link>
                      </h2>

                      {/* Normal-Font Location + Compact Specs */}
                      <p className="mt-1 flex items-start sm:items-center gap-1 sm:gap-1.5">
                        <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-brand-red shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                        <span
                          data-card-location
                          className={`font-sans text-[10px] sm:text-xs font-medium leading-tight ${t.textBody}`}
                        >
                          {project.location}
                        </span>
                      </p>

                      <p className={`mt-1 font-mono text-[9.5px] sm:text-[10.5px] leading-tight ${t.textMuted}`}>
                        {project.specs}
                      </p>

                      {/* Launch / Booking Status */}
                      {project.statusBadge && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.06em]">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusDotCls}`} aria-hidden="true" />
                          <span className={statusToneCls}>{project.statusBadge.text}</span>
                        </p>
                      )}
                    </div>

                    {/* Sleek Hairline Availability Ledger / Hub Action Strip */}
                    {project.showAvailBar && availability[project.id] ? (
                      <ProjectAvailabilityBar
                        stats={availability[project.id]}
                        isLoading={isLoading}
                        variant="card"
                        compactMobile
                      />
                    ) : (
                      <div className={`pt-2 sm:pt-3 border-t ${t.border} flex items-center justify-between gap-1 font-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.08em] sm:tracking-[0.12em]`}>
                        <span className={`hidden sm:inline ${t.textMuted} truncate`}>
                          {project.footerNote || 'Site Map Inside'}
                        </span>
                        <span className={`${isDark ? 'text-red-400' : 'text-red-700'} font-semibold shrink-0`}>
                          <span className="sm:hidden">Explore →</span>
                          <span className="hidden sm:inline">{project.footerCta || 'Explore Hub →'}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ════════ VIDEO AT BOTTOM AFTER PROJECTS (SHORT TITLE + PLAY BUTTON) ════════ */}
        <section
          aria-label="Metro Industrial Park Video"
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
                poster="/images/metro-industrial-park-site-map-moraiya-gujarat.jpg"
                onPlay={() => setIsVideoStarted(true)}
                className="w-full h-full object-cover object-center"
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
