// src/pages/WhyChooseUsPage.jsx
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Calculator,
  ChevronLeft, ChevronRight, Check, Minus, MapPin, Phone,
  ShieldCheck, Building2, Layers, Truck, User,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import CountUp from 'react-countup';
import { useTheme } from '../context/ThemeContext.jsx';
import SEO from '../components/SEO/SEO.jsx';
import InvestmentComparisonTable from '../components/Projects/InvestmentComparisonTable.jsx';
import { useProjectsAvailability } from '../utils/projectAvailability.js';
import { toFastImage } from '../utils/fastImages.js';
import {
  createArticleSchema,
  createBreadcrumbSchema,
  propertySchema,
  directorSchemas,
} from '../utils/schemas.js';

const SafeCountUp = typeof CountUp === 'function' ? CountUp : CountUp?.default || null;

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

/* ─── About Us: Core Developer Pillars ─── */
const companyPillars = [
  { code: 'SCALE',     value: '1,31,000+ SQ.YD',  label: 'Active Industrial Campuses', detail: 'MIP 1, MIP 2 & MIP 3 + Metro Values Hub' },
  { code: 'PORTFOLIO', value: '183+ Units',       label: 'Sheds, NA Plots & Shops',    detail: 'Moraiya · Changodar · Bavla · NH 64' },
  { code: 'TITLE',     value: '100% Clear NA',    label: 'Direct Documentation',       detail: 'Bank finance eligible · Zero middlemen' },
  { code: 'DESK',      value: '3 Directors',      label: 'Direct Decision Makers',     detail: 'Open Mon–Sun · 11 AM to 7 PM' },
];

/* ─── Why Choose Us: Six Developer Advantages ─── */
const whyChoosePillars = [
  {
    code: 'CORE 01',
    icon: <Truck size={18} aria-hidden="true" />,
    title: 'Highway Freight Corridors',
    accentClass: 'text-brand-red',
    desc: 'Every campus sits along NH 47 (Sarkhej–Bavla–Changodar–Moraiya) or NH 64 (Ahmedabad–Kheda) for direct multi-axle trailer access.',
  },
  {
    code: 'CORE 02',
    icon: <Building2 size={18} aria-hidden="true" />,
    title: 'Heavy Industrial Specifications',
    accentClass: 'text-brand-red',
    desc: 'Heavy PEB & custom RCC industrial sheds, 60 ft / 18m / 12m heavy RCC internal roads, laser-screed VDF flooring, and on-site weighbridge support.',
  },
  {
    code: 'CORE 03',
    icon: <Layers size={18} aria-hidden="true" />,
    title: 'Levelled Puran & Flexible Plotting',
    accentClass: 'text-brand-red',
    desc: 'Park 2 & Park 3 provide pre-leveled Puran ground and flexible NA plots & ready sheds across Moraiya and Bavla.',
  },
  {
    code: 'CORE 04',
    icon: <ShieldCheck size={18} aria-hidden="true" />,
    title: '24/7 Security & Park Infrastructure',
    accentClass: 'text-brand-red',
    desc: 'Dual boom-barrier manned gates, HD CCTV surveillance, perimeter compound walls, LED street lighting, and 24/7 industrial water supply.',
  },
  {
    code: 'CORE 05',
    icon: <User size={18} aria-hidden="true" />,
    title: 'Zero Brokerage Direct Ownership',
    accentClass: 'text-brand-red',
    desc: 'Negotiate directly with Metro Enterprise directors at our Moraiya site office — full transparency across pricing, schedules, and deeds.',
  },
  {
    code: 'CORE 06',
    icon: <Calculator size={18} aria-hidden="true" />,
    title: 'Proven Yield + Appreciation',
    accentClass: 'text-brand-red',
    desc: '6–8% net lease yields with 5–10 year corporate agreements, 5–10% annual escalations, GST input credit eligibility, and 10–12% land growth.',
  },
];

/* ─── Track Record Baselines (Company started in 2021; live sheet sales are added on top) ─── */
const COMPANY_START_YEAR = 2021;
const PRIOR_DELIVERED_SQYD = 30000;
const PRIOR_SHEDS_BUILT_SOLD = 43;

const FALLBACK_ACTIVE_SALES = {
  park1Sold: 43,
  park1Total: 63,
  park1SoldSqYd: 31346,
  park2Sold: 17,
  park2Total: 23,
  park2SoldSqYd: 10852,
  park3Sold: 2,
  park3Total: 77,
  park3PlotsSold: 2,
  park3PlotsTotal: 39,
  park3ShedsSold: 0,
  park3ShedsTotal: 38,
  park3SoldSqYd: 2781,
};

/* ─── Investment Comparison Ledger ─── */
const investments = [
  {
    name: 'Residential Real Estate',
    yieldLabel: '2 – 4%',
    barWidth: 22,
    incomeType: 'Low rental yield',
    taxBenefit: 'No GST input credit',
    notes: [
      'Only 2–4% rental yield in Tier-1 cities',
      'Frequent tenant turnover & high maintenance',
      'No GST input credit available',
    ],
    isUs: false,
  },
  {
    name: 'Gold',
    yieldLabel: '6 – 7%',
    barWidth: 36,
    incomeType: 'CAGR only, zero cashflow',
    taxBenefit: 'Capital gains tax',
    notes: [
      'Zero passive income — appreciation only',
      'Storage, insurance & custody risk',
      'Sentiment-driven, cyclical pricing',
    ],
    isUs: false,
  },
  {
    name: 'Fixed Deposit',
    yieldLabel: '6.5 – 7%',
    barWidth: 38,
    incomeType: 'Pre-tax fixed interest',
    taxBenefit: '100% taxed at slab rate',
    notes: [
      '100% taxable at your income slab',
      'Zero capital appreciation over time',
      'Real return erodes post-inflation',
    ],
    isUs: false,
  },
  {
    name: 'Industrial Shed (MIP)',
    yieldLabel: '16 – 20%',
    barWidth: 96,
    incomeType: '6–8% yield + 10–12% appreciation',
    taxBenefit: 'Full GST input credit',
    notes: [
      'Stable 5–10 year corporate lease agreements',
      '5–10% built-in annual rent escalation',
      'GST input credit benefit for industrial tenants',
      'Strong land appreciation in industrial corridors',
      'Directly supports local employment & production',
    ],
    isUs: true,
  },
];

/* ─── Structural Investment Reasons ─── */
const investReasons = [
  {
    num: '01',
    title: 'Job Creation',
    desc: 'Each leased industrial shed supports 10–50 local jobs. Your capital funds real production, not idle paper wealth.',
  },
  {
    num: '02',
    title: 'Make in India Momentum',
    desc: "Industrial leasing hit a record 37M sq.ft in 2025 — a 28% year-on-year surge across India's top 8 cities.",
  },
  {
    num: '03',
    title: 'Inflation-Indexed Income',
    desc: 'Built-in 5–10% annual rent escalation clauses make industrial leases one of the few assets that compound ahead of inflation.',
  },
  {
    num: '04',
    title: 'Tangible Land & Structure',
    desc: 'Unlike FDs or paper gold, you hold a physical, insurable, income-producing structure backed by appreciating industrial land.',
  },
  {
    num: '05',
    title: 'GST Input Credit',
    desc: 'Industrial lessees can claim full GST input credit on rent — a fiscal advantage unavailable in residential leasing.',
  },
  {
    num: '06',
    title: 'Multi-Year Lease Stability',
    desc: 'Industrial tenants typically commit to 5–10 year leases versus 11-month residential cycles, reducing vacancy friction.',
  },
];

const leadershipTeam = [
  { name: 'Amir Malaviya', role: 'Director', phone: '+91 98242 35642', tel: '+919824235642', image: '/images/amir.png' },
  { name: 'Nazim Kazani', role: 'Director', phone: '+91 63567 66767', tel: '+916356766767', image: '/images/nazim.png' },
  { name: 'Kaushar Kalyani', role: 'Director', phone: null, tel: null, image: null },
];

/* ─── Editorial Quotes ─── */
const bigQuotes = [
  {
    text: 'In a free country, freedom has to be defended; and for that, a nation must build modern industries — steel, power, and engineering.',
    author: 'Jamsetji Tata',
    role: 'Founder, Tata Group',
  },
  {
    text: 'Industrialization, driven by infrastructure and self-reliance, is the indispensable engine that transforms a developing country into an economic superpower.',
    author: 'Dr. A.P.J. Abdul Kalam',
    role: '11th President of India & Scientist',
  },
  {
    text: 'Between our ambition and our destiny lies one imperative: building world-class manufacturing infrastructure on the ground.',
    author: 'Dhirubhai Ambani',
    role: 'Founder, Reliance Industries',
  },
  {
    text: "When factories open their gates, they don't just produce goods — they build regional supply networks, elevate local communities, and create generational wealth.",
    author: 'Henry Ford',
    role: 'Founder, Ford Motor Company',
  },
  {
    text: 'No country is ever successful in the long term without a really strong and vibrant manufacturing base.',
    author: 'Alan Mulally',
    role: 'Former CEO, Ford Motor Company',
  },
  {
    text: 'The factory is the machine that builds the machine.',
    author: 'Elon Musk',
    role: 'CEO, Tesla & SpaceX',
  },
  {
    text: "Manufacturing is more than just putting parts together. It's coming up with ideas, testing principles and perfecting the engineering.",
    author: 'James Dyson',
    role: 'Founder, Dyson',
  },
];

export default function WhyChooseUsPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = getTokens(isDark);
  const { availability } = useProjectsAvailability();

  const p1 = availability['park-1'];
  const p2 = availability['park-2'];
  const p3 = availability['park-3'];

  const park1Sold = p1?.loaded && p1?.sold != null ? p1.sold : FALLBACK_ACTIVE_SALES.park1Sold;
  const park1Total = p1?.total || FALLBACK_ACTIVE_SALES.park1Total;
  const park1SoldSqYd = p1?.loaded && p1?.soldSqYd != null ? p1.soldSqYd : FALLBACK_ACTIVE_SALES.park1SoldSqYd;

  const park2Sold = p2?.loaded && p2?.sold != null ? p2.sold : FALLBACK_ACTIVE_SALES.park2Sold;
  const park2Total = p2?.total || FALLBACK_ACTIVE_SALES.park2Total;
  const park2SoldSqYd = p2?.loaded && p2?.soldSqYd != null ? p2.soldSqYd : FALLBACK_ACTIVE_SALES.park2SoldSqYd;

  const park3Sold = p3?.loaded && p3?.sold != null ? p3.sold : FALLBACK_ACTIVE_SALES.park3Sold;
  const park3Total = p3?.total || FALLBACK_ACTIVE_SALES.park3Total;
  const park3PlotsSold = p3?.loaded && p3?.plotsSold != null ? p3.plotsSold : FALLBACK_ACTIVE_SALES.park3PlotsSold;
  const park3PlotsTotal = p3?.plotsTotal || FALLBACK_ACTIVE_SALES.park3PlotsTotal;
  const park3ShedsSold = p3?.loaded && p3?.shedsSold != null ? p3.shedsSold : FALLBACK_ACTIVE_SALES.park3ShedsSold;
  const park3ShedsTotal = p3?.shedsTotal || FALLBACK_ACTIVE_SALES.park3ShedsTotal;
  const park3SoldSqYd = p3?.loaded && p3?.soldSqYd != null ? p3.soldSqYd : FALLBACK_ACTIVE_SALES.park3SoldSqYd;

  const activeSoldSqYd = park1SoldSqYd + park2SoldSqYd + park3SoldSqYd;
  const totalDeliveredSqYdK = Math.round((PRIOR_DELIVERED_SQYD + activeSoldSqYd) / 1000);
  const totalShedsBuiltAndSold = PRIOR_SHEDS_BUILT_SOLD + park1Sold + park3ShedsSold;
  const totalIndustrialPlotsSold = park2Sold + park3PlotsSold;
  const yearsSinceStart = Math.max(1, new Date().getFullYear() - COMPANY_START_YEAR);

  const stats = useMemo(() => [
    {
      index: '01',
      countEnd: totalDeliveredSqYdK,
      suffix: 'k+',
      label: 'Sq. Yards Delivered',
      note: `30k+ earlier + ${Math.round(activeSoldSqYd / 1000)}k+ active sold`,
    },
    {
      index: '02',
      countEnd: totalShedsBuiltAndSold,
      suffix: '+',
      label: 'Sheds Built & Sold',
      note: `${PRIOR_SHEDS_BUILT_SOLD} prior + ${park1Sold}/${park1Total} MIP 1 + ${park3ShedsSold}/${park3ShedsTotal} MIP 3`,
    },
    {
      index: '03',
      countEnd: totalIndustrialPlotsSold,
      suffix: '',
      label: 'Industrial Plots Sold',
      note: `MIP 2 (${park2Sold}/${park2Total}) + MIP 3 (${park3PlotsSold}/${park3PlotsTotal})`,
    },
    {
      index: '04',
      countEnd: 100,
      suffix: '%',
      label: 'Client Satisfaction',
      note: 'Clear NA title & timely handover',
    },
    {
      index: '05',
      countEnd: yearsSinceStart,
      suffix: '+',
      label: 'Years Since Founding',
      note: `Company started in ${COMPANY_START_YEAR}`,
    },
  ], [
    totalDeliveredSqYdK,
    activeSoldSqYd,
    totalShedsBuiltAndSold,
    park1Sold,
    park1Total,
    park3ShedsSold,
    park3ShedsTotal,
    totalIndustrialPlotsSold,
    park2Sold,
    park2Total,
    park3PlotsSold,
    park3PlotsTotal,
    yearsSinceStart,
  ]);

  const deliveredCampuses = useMemo(() => [
    {
      code: 'MIP 01 · READY SHEDS',
      name: 'Industrial Park 1',
      location: 'Moraiya, NH 47 · Ready Sheds',
      metric: `${park1Sold} / ${park1Total} Sheds Built & Sold`,
      area: `${Math.round(park1SoldSqYd).toLocaleString('en-IN')} sq.yd sold`,
      status: 'Active Sales & Leasing',
      to: '/metro-industrial-park',
    },
    {
      code: 'MIP 02 · INDUSTRIAL PLOTS',
      name: 'Industrial Park 2',
      location: 'Moraiya · Clear-Title NA Plots',
      metric: `${park2Sold} / ${park2Total} Industrial Plots Sold`,
      area: `${Math.round(park2SoldSqYd).toLocaleString('en-IN')} sq.yd sold`,
      status: 'Industrial Plots',
      to: '/metro-industrial-estate',
    },
    {
      code: 'MIP 03 · PLOTS & SHEDS',
      name: 'Industrial Park 3',
      location: 'Bavla – Rajoda Rd · 39 Plots + 38 Sheds',
      metric: `${park3Sold} / ${park3Total} Units Sold (${park3PlotsSold}P · ${park3ShedsSold}S)`,
      area: `${Math.round(park3SoldSqYd).toLocaleString('en-IN')} sq.yd sold`,
      status: 'Mixed Plots & Sheds',
      to: '/metro-industrial-park-3',
    },
  ], [park1Sold, park1Total, park1SoldSqYd, park2Sold, park2Total, park2SoldSqYd, park3Sold, park3Total, park3PlotsSold, park3ShedsSold, park3SoldSqYd]);

  const ledgerRef = useRef(null);
  const statsRef  = useRef(null);
  const ledgerInView = useInView(ledgerRef, { once: true, margin: '-60px' });
  const statsInView  = useInView(statsRef, { once: true, margin: '-60px' });
  const [activeQ, setActiveQ] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActiveQ((p) => (p + 1) % bigQuotes.length), 6500);
    return () => clearInterval(id);
  }, []);

  const prevQ = useCallback(() => setActiveQ((p) => (p - 1 + bigQuotes.length) % bigQuotes.length), []);
  const nextQ = useCallback(() => setActiveQ((p) => (p + 1) % bigQuotes.length), []);

  const pageSchemas = useMemo(() => [
    propertySchema,
    ...directorSchemas,
    createArticleSchema({
      headline: 'Why Choose Metro Developers & About Us | Industrial Real Estate in Ahmedabad',
      description:
        'Learn about Metro Enterprise & Metro Developers, founded in 2021 with 86+ industrial sheds built & sold and industrial plots across Moraiya, Changodar, and Bavla, direct director leadership, clear-title NA compliance, and 16–20% total annual returns.',
      path: '/why-choose-us',
      keywords: [
        'why choose metro developers',
        'about metro developers ahmedabad',
        'metro enterprise moraiya directors',
        'industrial sheds ROI ahmedabad',
        'clear title NA industrial plots gujarat',
      ],
    }),
    createBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Why Choose Us & About', path: '/why-choose-us' },
    ]),
  ], []);

  const whatsappMessage = encodeURIComponent(
    'Hello, I reviewed your Why Choose Us & About Us profile and would like details on available industrial sheds and NA plots at Metro Developers.'
  );

  return (
    <>
      <SEO
        title="Why Choose Us & About Metro Developers | Industrial Real Estate Ahmedabad"
        description="Meet Metro Enterprise — founded in 2021 across Moraiya, Changodar, Bavla & NH 64. 86+ industrial sheds built & sold, clear-title NA industrial plots sold, 100% clear titles, and 6–8% industrial rental yields."
        keywords="why choose metro developers, about metro developers, metro enterprise ahmedabad, industrial shed developers moraiya changodar, industrial plots bavla, industrial real estate roi gujarat"
        canonical="/why-choose-us"
        ogImage="/images/metro-industrial-park-site-map-moraiya-gujarat.jpg"
        ogImageAlt="Metro Developers Track Record & Why Choose Industrial Real Estate"
        schema={pageSchemas}
      />

      <div className={`min-h-screen ${t.bgPage} ${t.textMain} selection:bg-brand-red selection:text-white`}>
        {/* ════════ ARCHITECTURAL HERO HEADER ════════ */}
        <section
          style={{ paddingTop: 'calc(var(--navbar-height, 67px) + 0.75rem)' }}
          className={`border-b ${t.border} ${t.bgSurface}`}
        >
          <div className={`border-y ${t.border} ${t.bgPage}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
              <Link
                to="/"
                className={`inline-flex items-center gap-2 ${t.textMuted} hover:text-brand-red transition-colors`}
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Home</span>
              </Link>
              <span className={t.textMuted}>
                About Metro Enterprise · Moraiya · Changodar · Bavla · NH 64
              </span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10 sm:pb-14">
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            >
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-4 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">ABOUT &amp; EDGE</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>Developer Profile &amp; Capital Returns</span>
                </div>

                <h1 className={`text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.15] mb-4 ${t.textMain}`}>
                  Why Choose{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.16em] text-brand-red inline-block pr-1.5">
                    Metro
                  </span>{' '}
                  Developers.
                </h1>

                <p className={`text-sm sm:text-base max-w-2xl leading-relaxed ${t.textBody}`}>
                  Backed by <strong className={t.textMain}>Metro Enterprise</strong>, we build ready industrial sheds, clear-title NA plots, and highway logistics hubs along Ahmedabad&apos;s NH 47 &amp; NH 64 corridors — pairing direct developer accountability with <strong className={t.textMain}>6–8% net lease yields</strong>.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <Link
                  to="/calculator"
                  className="py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calculator size={14} aria-hidden="true" />
                    <span>Open ROI Calculator</span>
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/site-map"
                  className={`py-3.5 px-5 border ${t.border} ${t.bgPage} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-between gap-2 transition-colors`}
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={14} className="text-brand-red" aria-hidden="true" />
                    <span>Site Maps &amp; Availability</span>
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ════════ 01. ABOUT US — METRO ENTERPRISE STORY & PILLARS ════════ */}
        <section aria-label="About Metro Developers" className={`py-14 sm:py-24 border-b ${t.border} ${t.bgPage}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">01</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>About Us</span>
                </div>

                <h2 className={`text-3xl sm:text-5xl font-bold tracking-tight mb-5 ${t.textMain}`}>
                  Who{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.16em] text-brand-red inline-block">
                    We
                  </span>{' '}
                  Are.
                </h2>

                <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${t.textBody}`}>
                  <p>
                    <strong className={t.textMain}>Metro Developers</strong> (under{' '}
                    <strong className={t.textMain}>Metro Enterprise</strong>) specializes exclusively in purpose-built industrial infrastructure, factory sheds, commercial hubs, and clear-title NA plotting across Greater Ahmedabad&apos;s prime growth belts.
                  </p>
                  <p>
                    Founded in <strong className={t.textMain}>2021</strong>, we progressed from <strong className={t.textMain}>30,000+ sq.yd</strong> and <strong className={t.textMain}>43 earlier sheds</strong> into active campuses spanning <strong className={t.textMain}>Park 1</strong> (63 ready sheds), <strong className={t.textMain}>Park 2</strong> (23 industrial plots), <strong className={t.textMain}>Park 3</strong> (39 industrial plots &amp; 38 industrial sheds on Bavla–Rajoda Road), <strong className={t.textMain}>Metro Arcade</strong>, and our newest launch <strong className={t.textMain}>Metro Values Logistics Hub</strong> on NH 64.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className={`grid grid-cols-1 sm:grid-cols-2 border-t border-l ${t.border}`}>
                  {companyPillars.map((pillar) => (
                    <div
                      key={pillar.code}
                      className={`p-6 border-r border-b ${t.border} ${t.bgSurface}`}
                    >
                      <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-brand-red mb-3">
                        {pillar.code}
                      </div>
                      <div className={`text-2xl font-bold tracking-tight mb-1 ${t.textMain}`}>
                        {pillar.value}
                      </div>
                      <div className={`text-xs font-semibold mb-1 ${t.textMain}`}>
                        {pillar.label}
                      </div>
                      <div className={`text-xs ${t.textMuted}`}>
                        {pillar.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════ 02. WHY CHOOSE US — SIX DEVELOPER ADVANTAGES ════════ */}
        <section aria-label="Why Choose Metro Developers" className={`py-14 sm:py-24 border-b ${t.border} ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">02</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>Developer Advantage</span>
                </div>
                <h2 className={`text-3xl sm:text-5xl font-bold tracking-tight ${t.textMain}`}>
                  The{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.16em] text-brand-red inline-block pr-1.5">
                    Metro
                  </span>{' '}
                  Standard
                </h2>
              </div>
              <p className={`font-mono text-xs uppercase tracking-[0.14em] ${t.textMuted}`}>
                Engineered For Industrial Operators &amp; Investors
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l ${t.border}`}>
              {whyChoosePillars.map((item) => (
                <article
                  key={item.code}
                  className={`p-6 sm:p-7 border-r border-b ${t.border} ${t.bgPage} transition-colors ${
                    isDark ? 'hover:bg-[#17171B]' : 'hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-[10px] font-bold tracking-[0.16em] ${item.accentClass}`}>
                      {item.code}
                    </span>
                    <span className={`w-9 h-9 border ${t.border} ${t.bgSurface} flex items-center justify-center ${item.accentClass}`}>
                      {item.icon}
                    </span>
                  </div>
                  <h3 className={`text-lg font-bold tracking-tight mb-2 ${t.textMain}`}>
                    {item.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${t.textBody}`}>
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ════════ 03. DELIVERED ON GROUND + LIVE SALES LEDGER ════════ */}
        <section
          ref={statsRef}
          aria-label="Metro Developers Track Record and Delivered Projects"
          className={`py-14 sm:py-24 border-b ${t.bgPage} ${t.border}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">03</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>Track Record &amp; Live Sales</span>
                </div>
                <h2 className={`text-3xl sm:text-5xl font-bold tracking-tight ${t.textMain}`}>
                  Delivered on{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.12em] text-brand-red inline-block">
                    Ground
                  </span>
                </h2>
              </div>
              <p className={`font-mono text-xs uppercase tracking-[0.14em] ${t.textMuted}`}>
                Audited Execution · Founded 2021
              </p>
            </div>

            <div className={`grid grid-cols-2 lg:grid-cols-5 border-t border-l ${t.border} mb-10`}>
              {stats.map((stat, i) => (
                <Motion.div
                  key={stat.index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={statsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className={`p-5 sm:p-6 border-r border-b ${t.border} ${t.bgSurface} ${
                    i === stats.length - 1 ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className={`font-mono text-[11px] mb-4 ${t.textMuted}`}>
                    {stat.index}
                  </div>
                  <div
                    className={`text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight tabular-nums mb-2 ${t.textMain}`}
                    aria-label={`${stat.countEnd}${stat.suffix} ${stat.label}`}
                  >
                    {SafeCountUp ? (
                      <SafeCountUp
                        key={`${stat.index}-${stat.countEnd}`}
                        end={stat.countEnd}
                        suffix={stat.suffix}
                        duration={2.0}
                        enableScrollSpy
                        scrollSpyOnce
                      />
                    ) : (
                      `${stat.countEnd}${stat.suffix}`
                    )}
                  </div>
                  <div className={`text-xs sm:text-sm font-semibold tracking-tight ${t.textMain}`}>
                    {stat.label}
                  </div>
                  <div className={`text-xs mt-1 ${t.textMuted}`}>
                    {stat.note}
                  </div>
                </Motion.div>
              ))}
            </div>

            {/* Live Sold Breakdown by Development */}
            <div className={`grid grid-cols-1 md:grid-cols-3 border-t border-l ${t.border}`}>
              {deliveredCampuses.map((campus) => (
                <Link
                  key={campus.code}
                  to={campus.to}
                  className={`group p-6 border-r border-b ${t.border} ${t.bgSurface} hover:border-brand-red transition-colors flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] mb-3">
                      <span className="text-brand-red font-bold">{campus.code}</span>
                      <span className={`font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>{campus.status}</span>
                    </div>
                    <h3 className={`text-lg font-bold tracking-tight mb-1 group-hover:text-brand-red transition-colors ${t.textMain}`}>
                      {campus.name}
                    </h3>
                    <p className={`font-mono text-[11px] ${t.textMuted}`}>
                      {campus.location}
                    </p>
                  </div>
                  <div className={`pt-3 border-t ${t.border} flex items-center justify-between gap-2 font-mono text-xs`}>
                    <span className={`font-semibold ${t.textMain}`}>{campus.metric}</span>
                    <span className={t.textMuted}>{campus.area}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ════════ 04. ASSET CLASS LEDGER ════════ */}
        <section ref={ledgerRef} aria-label="Asset Class Returns Comparison" className={`py-14 sm:py-24 border-b ${t.border} ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">04</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>Asset Ledger</span>
                </div>
                <h2 className={`text-3xl sm:text-5xl font-bold tracking-tight ${t.textMain}`}>
                  Industrial Sheds{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.2em] text-brand-red inline-block">
                    vs.
                  </span>{' '}
                  Traditional Assets
                </h2>
              </div>
            </div>

            <div className={`border ${t.border} ${t.bgPage}`} role="list" aria-label="Investment comparison">
              <div className={`hidden lg:grid lg:grid-cols-12 gap-6 px-7 py-3.5 border-b ${t.border} font-mono text-[10px] tracking-[0.18em] uppercase ${t.textMuted}`}>
                <div className="col-span-3">Asset Class</div>
                <div className="col-span-3">Total Annual Return</div>
                <div className="col-span-2">Fiscal / Tax Profile</div>
                <div className="col-span-4">Structural Realities</div>
              </div>

              <div className={`divide-y ${t.divide}`}>
                {investments.map((inv, idx) => (
                  <Motion.div
                    key={inv.name}
                    role="listitem"
                    initial={{ opacity: 0, y: 18 }}
                    animate={ledgerInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                    className={`relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 px-5 sm:px-7 py-6 sm:py-7 transition-colors ${
                      inv.isUs
                        ? isDark
                          ? 'bg-[#171213]'
                          : 'bg-[#FBF6F5]'
                        : ''
                    }`}
                  >
                    {inv.isUs && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" aria-hidden="true" />
                    )}

                    <div className="lg:col-span-3 flex flex-col justify-center">
                      <div className="flex items-center gap-2.5">
                        <span className={`font-mono text-[10px] ${inv.isUs ? 'text-brand-red font-medium sm:font-semibold' : t.textMuted}`}>
                          0{idx + 1}
                        </span>
                        <h3 className={`text-base sm:text-lg font-medium sm:font-semibold tracking-tight font-sans ${t.textMain}`}>
                          {inv.name}
                        </h3>
                      </div>
                      {inv.isUs && (
                        <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-red font-medium sm:font-semibold">
                          Featured Asset Class
                        </span>
                      )}
                    </div>

                    <div className="lg:col-span-3 flex flex-col justify-center">
                      <div
                        className={`text-2xl sm:text-3xl font-semibold sm:font-bold tracking-tight tabular-nums ${
                          inv.isUs ? 'text-brand-red' : t.textMain
                        }`}
                        aria-label={`${inv.name} returns: ${inv.yieldLabel}`}
                      >
                        {inv.yieldLabel}
                      </div>
                      <div className={`w-full h-1.5 mt-2.5 mb-2 ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
                        <Motion.div
                          initial={{ width: 0 }}
                          animate={ledgerInView ? { width: `${inv.barWidth}%` } : { width: 0 }}
                          transition={{ duration: 0.9, delay: 0.2 + idx * 0.1, ease: EASE }}
                          className={`h-full ${inv.isUs ? 'bg-brand-red' : isDark ? 'bg-white/35' : 'bg-black/35'}`}
                        />
                      </div>
                      <span className={`font-mono text-[11px] ${t.textMuted}`}>{inv.incomeType}</span>
                    </div>

                    <div className="lg:col-span-2 flex flex-col justify-center">
                      <span className={`lg:hidden font-mono text-[10px] uppercase tracking-widest mb-1 ${t.textMuted}`}>
                        Fiscal Profile
                      </span>
                      <span className={`text-xs sm:text-sm font-medium sm:font-semibold ${inv.isUs ? t.textMain : t.textBody}`}>
                        {inv.taxBenefit}
                      </span>
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-center">
                      <ul className="space-y-1.5">
                        {inv.notes.map((line, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                            {inv.isUs ? (
                              <Check size={14} className="text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                            ) : (
                              <Minus size={14} className={`${t.textMuted} shrink-0 mt-0.5`} aria-hidden="true" />
                            )}
                            <span className={inv.isUs ? t.textMain : t.textBody}>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════ 05. SIX STRUCTURAL ADVANTAGES & QUOTES ════════ */}
        <section aria-label="Structural Advantages and Quotes" className={`py-14 sm:py-24 border-b ${t.bgPage} ${t.border}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-brand-red font-semibold">05</span>
                  <span className={`w-6 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                  <span className={t.textMuted}>Beyond Financial Returns</span>
                </div>
                <h2 className={`text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-sans ${t.textMain}`}>
                  Six{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.12em] text-brand-red inline-block">
                    Structural
                  </span>{' '}
                  Advantages
                </h2>
              </div>
              <p className={`font-mono text-xs ${t.textMuted}`}>
                37M SQ.FT LEASED IN INDIA (2025) · +28% YOY
              </p>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6 w-full overflow-x-clip scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {investReasons.map((r, i) => {
                const isEven = i % 2 === 0;
                return (
                  <Motion.div
                    key={r.num}
                    initial={{ opacity: 0, x: isEven ? -45 : 45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className={`w-[88%] sm:w-[70%] lg:w-[58%] max-w-xl p-5 sm:p-6 border ${t.border} ${t.bgSurface} ${
                      isEven ? 'self-start mr-auto ml-0' : 'self-end ml-auto mr-0'
                    } transition-colors ${
                      isDark ? 'hover:bg-[#17171B]' : 'hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-semibold text-brand-red tracking-widest">
                        {r.num}
                      </span>
                      <span className={`w-8 h-px ${isDark ? 'bg-white/15' : 'bg-black/15'}`} aria-hidden="true" />
                    </div>
                    <h3 className={`text-base sm:text-lg font-semibold tracking-tight mb-2 font-sans ${t.textMain}`}>
                      {r.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${t.textBody}`}>
                      {r.desc}
                    </p>
                  </Motion.div>
                );
              })}
            </div>

            <InvestmentComparisonTable className="mt-14 sm:mt-20" />

            {/* Leadership Desk Overview */}
            <div className="mt-14 sm:mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red block mb-1.5">
                    Leadership
                  </span>
                  <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${t.textMain}`}>
                    Direct{' '}
                    <span className="font-serif-editorial italic font-normal text-brand-red inline-block">
                      Directors
                    </span>{' '}
                    Desk
                  </h3>
                </div>
                <Link
                  to="/contact"
                  className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-red hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Full Office Directory</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-3 border-t border-l ${t.border}`}>
                {leadershipTeam.map((dir) => (
                  <div key={dir.name} className={`p-5 border-r border-b ${t.border} ${t.bgSurface} flex items-center gap-4`}>
                    <div className={`w-12 h-12 border ${t.border} ${t.bgPage} overflow-hidden flex items-center justify-center shrink-0`}>
                      {dir.image ? (
                        <img src={toFastImage(dir.image)} alt={dir.name} width={48} height={48} loading="lazy" className="w-full h-full object-contain" />
                      ) : (
                        <User size={20} className={t.textMuted} aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className={`text-sm font-bold truncate ${t.textMain}`}>{dir.name}</div>
                      <div className={`font-mono text-[10px] uppercase tracking-wider ${t.textMuted}`}>{dir.role} · Metro Enterprise</div>
                      {dir.tel ? (
                        <a href={`tel:${dir.tel}`} className="font-mono text-xs text-brand-red hover:underline mt-0.5 inline-block tabular-nums">
                          {dir.phone}
                        </a>
                      ) : (
                        <span className={`font-mono text-[11px] ${t.textMuted}`}>Available at Site Office</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rotating Industrialist Pull-Quotes */}
            <div
              className={`mt-14 sm:mt-20 border-y ${t.border} py-12 sm:py-16`}
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-9 min-h-[150px] sm:min-h-[130px] flex items-center">
                  <AnimatePresence mode="wait">
                    <Motion.blockquote
                      key={activeQ}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p
                        className={`text-2xl sm:text-4xl lg:text-[2.5rem] italic leading-[1.22] mb-5 ${t.textMain}`}
                        style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                      >
                        “{bigQuotes[activeQ].text}”
                      </p>
                      <footer className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em]">
                        <span className={`font-medium sm:font-semibold ${t.textMain}`}>{bigQuotes[activeQ].author}</span>
                        <span className="text-brand-red" aria-hidden="true">/</span>
                        <span className={t.textMuted}>{bigQuotes[activeQ].role}</span>
                      </footer>
                    </Motion.blockquote>
                  </AnimatePresence>
                </div>

                <div className="lg:col-span-3 flex items-center lg:justify-end gap-3">
                  <span className={`font-mono text-xs tabular-nums mr-2 ${t.textMuted}`}>
                    {String(activeQ + 1).padStart(2, '0')} / {String(bigQuotes.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={prevQ}
                    aria-label="Previous quote"
                    className={`w-10 h-10 border ${t.border} ${t.bgSurface} ${t.textMain} inline-flex items-center justify-center hover:border-brand-red hover:text-brand-red transition-colors`}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={nextQ}
                    aria-label="Next quote"
                    className={`w-10 h-10 border ${t.border} ${t.bgSurface} ${t.textMain} inline-flex items-center justify-center hover:border-brand-red hover:text-brand-red transition-colors`}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════ INVESTOR ACTION STRIP ════════ */}
        <section className={`py-14 sm:py-20 ${t.bgSurface}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className={`border ${t.border} ${t.bgPage} p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-red font-semibold mb-2">
                  Run Your Numbers
                </div>
                <h2 className={`text-2xl sm:text-4xl font-bold tracking-tight ${t.textMain}`}>
                  Ready to build or invest in{' '}
                  <span className="font-serif-editorial italic font-normal text-[1.16em] text-brand-red inline-block pr-1.5">
                    Ahmedabad
                  </span>
                  ?
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={`https://wa.me/919824235642?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 bg-brand-red hover:bg-red-700 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <FaWhatsapp size={15} aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href="tel:+919824235642"
                  className={`py-3.5 px-5 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors`}
                >
                  <Phone size={14} className="text-brand-red" aria-hidden="true" />
                  <span className="tabular-nums">+91 98242 35642</span>
                </a>
                <Link
                  to="/calculator"
                  className={`py-3.5 px-5 border ${t.border} ${t.bgSurface} ${t.textMain} hover:border-brand-red hover:text-brand-red text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors`}
                >
                  <Calculator size={14} className="text-brand-red" aria-hidden="true" />
                  <span>ROI Calculator</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
