// src/components/Footer/Footer.jsx
import { MapPin, Phone, Mail, Plus, Minus, ArrowUp, ArrowUpRight } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

// ── FAQ data — numbers aligned with schemas.js ─────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'What sizes are available?',
    a: 'Units range from 4,000 to 50,000 sq.ft across 63 sheds in a 54,000 sq.yard park.',
  },
  {
    q: 'What is the expected ROI?',
    a: 'Rental yield is 6–8%, yearly appreciation can add up to 10–12%, and the combined potential is 16–20% for industrial sheds at Metro Industrial Park.',
  },
  {
    q: 'Why is industrial property a better investment than residential?',
    a: 'Industrial properties deliver 6–8% net rental yields (nearly 3x higher than 2–3% residential yields) and 10–15% annual capital appreciation along the NH 47 corridor, totaling 16–23% annualized returns. Corporate leases run for 5–10 years under triple-net terms where tenants bear maintenance, eliminating the recurring repairs and vacancies typical in residential flats.',
  },
  {
    q: 'How long does possession take?',
    a: 'Possession is available within 90 days of booking.',
  },
  {
    q: 'Is RCC construction available?',
    a: 'Available on request with additional charges.',
  },
  {
    q: 'What amenities are included?',
    a: '24×7 water, CCTV, security guards, weigh bridge, and 60 ft heavy RCC internal roads.',
  },
  {
    q: 'Are clear-title industrial plots available for sale?',
    a: 'Yes. At Industrial Park 2 (opp. Industrial Park 1), we offer clear-title industrial plots with developer infrastructure: Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
  },
  {
    q: 'Where is Metro Industrial Park 3 and what are its features?',
    a: 'Industrial Park 3 is located on Bavla – Rajoda Road, Ahmedabad. It features 39 industrial plots and 38 industrial sheds (#24–#47 & #59–#72) with bookings open, Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
  },
  {
    q: 'Where is the park located?',
    a: 'Moraiya, Changodar — near NH 47 (Sarkhej Bavla Highway), opposite Suvas Industrial Estate, behind Siya Logistics Park.',
  },
  {
    q: 'What is the pricing?',
    a: 'Contact us at +91 98242 35642 or WhatsApp for current sale and lease pricing.',
  },
];

// ── Quick links ────────────────────────────────────────────────────────────────
const QUICK_LINKS = [
  { to: '/',                        label: 'Home'                     },
  { to: '/site-map',                label: 'Site Maps & Availability' },
  { to: '/metro-industrial-park',   label: 'Industrial Park 1'        },
  { to: '/metro-industrial-estate', label: 'Industrial Park 2'        },
  { to: '/metro-industrial-park-3', label: 'Industrial Park 3'        },
  { to: '/metro-arcade',            label: 'Metro Arcade'             },
  { to: '/metro-values',            label: 'Metro Values'             },
  { to: '/why-choose-us',           label: 'Why Choose Us'            },
  { to: '/calculator',              label: 'ROI Calculator'         },
  { to: '/contact',                 label: 'Contact Us'             },
  {
    href: 'https://g.page/r/CfbFhZSjMaH1EBI/review',
    label: 'Write a Review',
    external: true,
  },
];

// ── Accessible Searchable FAQ Row (native <details>/<summary>) ────────────────
const FaqRow = ({ item, index, isDark }) => {
  const bgSurface = isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]';
  const border    = isDark ? 'border-white/[0.12]' : 'border-gray-300';
  const textMain  = isDark ? 'text-[#F5F4F0]' : 'text-[#121214]';
  const textBody  = isDark ? 'text-gray-300' : 'text-gray-700';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-600';

  return (
    <details className={`group/row border-r border-b ${border} ${bgSurface}`}>
      <summary
        className={`w-full flex items-start justify-between gap-4 px-5 py-4 text-left list-none cursor-pointer [&::-webkit-details-marker]:hidden transition-colors ${
          isDark ? 'hover:bg-[#17171B]' : 'hover:bg-[#FAF9F6]'
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="font-mono text-[10px] font-semibold text-brand-red pt-0.5 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={`text-xs sm:text-[13px] font-bold leading-snug ${textMain} group-open/row:text-brand-red`}>
            {item.q}
          </span>
        </div>
        <span
          aria-hidden="true"
          className={`w-6 h-6 border ${border} flex items-center justify-center shrink-0 transition-colors ${textMuted} group-open/row:border-brand-red group-open/row:text-brand-red`}
        >
          <Plus size={12} className="group-open/row:hidden" />
          <Minus size={12} className="hidden group-open/row:block" />
        </span>
      </summary>

      <p className={`px-5 pb-4 pl-11 text-xs leading-relaxed ${textBody}`}>
        {item.a}
      </p>
    </details>
  );
};

// ── Main Footer ────────────────────────────────────────────────────────────────
const Footer = () => {
  const { theme } = useTheme();
  const isDark      = theme === 'dark';
  const currentYear = new Date().getFullYear();

  const mapsUrl   = 'https://maps.app.goo.gl/6fBawQdYxcmUw3WE6';
  const mapsQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(mapsUrl)}`;

  const bgPage    = isDark ? 'bg-[#0B0B0D]' : 'bg-[#F8F9FA]';
  const bgSurface = isDark ? 'bg-[#121215]' : 'bg-[#FFFFFF]';
  const border    = isDark ? 'border-white/[0.14]' : 'border-gray-300';
  const divide    = isDark ? 'divide-white/[0.14]' : 'divide-gray-200';
  const textMain   = isDark ? 'text-white' : 'text-gray-950';
  const textBody   = isDark ? 'text-gray-200' : 'text-gray-800';
  const textMuted  = isDark ? 'text-gray-400' : 'text-gray-600';
  const textAccent = isDark ? 'text-red-400' : 'text-red-700';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t ${border} ${bgPage} ${textMain}`}
    >
      {/* ── Collapsible Searchable FAQ Index Bar (native <details>/<summary>) ── */}
      <div className={`border-b ${border} ${bgSurface}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <details className="group/outer">
            <summary className="w-full flex items-center justify-between py-4 sm:py-5 text-left list-none cursor-pointer [&::-webkit-details-marker]:hidden group">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${textAccent}`}>
                  FAQ
                </span>
                <span className={`w-5 h-px ${isDark ? 'bg-white/25' : 'bg-black/25'}`} aria-hidden="true" />
                <span className={`text-sm sm:text-base font-bold tracking-tight group-hover:text-brand-red transition-colors ${textMain}`}>
                  Frequently Asked Questions
                </span>
                <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${border} ${bgPage} ${textMuted}`}>
                  {FAQ_ITEMS.length} Topics
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`w-8 h-8 border ${border} flex items-center justify-center shrink-0 transition-colors ${bgPage} ${textMain} group-hover:border-brand-red group-hover:text-brand-red group-open/outer:bg-brand-red group-open/outer:border-brand-red group-open/outer:text-white`}
              >
                <Plus size={14} className="group-open/outer:hidden" />
                <Minus size={14} className="hidden group-open/outer:block" />
              </span>
            </summary>

            <div id="footer-faq-panel" className={`pb-8 grid grid-cols-1 md:grid-cols-2 border-t border-l ${border}`}>
              {FAQ_ITEMS.map((item, i) => (
                <FaqRow key={i} item={item} index={i} isDark={isDark} />
              ))}
            </div>
          </details>
        </div>
      </div>

      {/* ── Main 12-Col Border-Collapsed Footer Ledger ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${divide}`}>

          {/* Col 1 (3 cols) — Brand, Socials & Google Rating */}
          <div className="lg:col-span-3 py-10 lg:pr-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 border ${isDark ? 'border-white/20' : border} ${bgSurface} flex items-center justify-center p-1.5 flex-shrink-0`}>
                  <img
                    src={isDark ? '/MDLogo-dark.png' : '/MDLogo.png'}
                    alt="Metro Developers logo"
                    width={36}
                    height={36}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <span className={`block text-base font-bold tracking-tight ${textMain}`}>
                    Metro Developers
                  </span>
                  <span className={`block font-mono text-[10px] uppercase tracking-[0.12em] ${textMuted}`}>
                    Ahmedabad · Gujarat
                  </span>
                </div>
              </div>

              <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 ${textBody}`}>
                Industrial &amp; warehousing parks across Moraiya, Changodar, and Bavla. Ready sheds and clear-title NA plots built for manufacturing scale.
              </p>

              {/* Sharp Square Social Buttons */}
              <div className="flex items-center gap-2">
                {[
                  { href: 'https://wa.me/919824235642',                     icon: <FaWhatsapp size={15} />,  label: 'WhatsApp'  },
                  { href: 'https://www.instagram.com/metro.industrialpark/',icon: <FaInstagram size={15} />, label: 'Instagram' },
                  { href: 'https://www.facebook.com/metroindustrialpark1',  icon: <FaFacebook size={15} />,  label: 'Facebook'  },
                ].map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`w-9 h-9 border ${border} ${bgSurface} ${textMain} hover:bg-brand-red hover:border-brand-red hover:text-white flex items-center justify-center transition-colors`}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Google Business Authority Block */}
            <a
              href="https://g.page/r/CfbFhZSjMaH1EBI/review"
              target="_blank"
              rel="noopener noreferrer"
              title="Google Business Profile Reviews for Metro Industrial Park"
              className={`block border ${border} ${bgSurface} hover:border-brand-red p-3.5 transition-colors group`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`${isDark ? 'text-amber-400' : 'text-amber-700'} text-xs tracking-widest`} aria-hidden="true">★★★★★</span>
                <ArrowUpRight size={13} className={`${textMuted} group-hover:text-brand-red transition-colors`} aria-hidden="true" />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className={`text-xs font-bold ${textMain}`}>5.0 on Google</span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${textMuted}`}>Write Review</span>
              </div>
            </a>
          </div>

          {/* Col 2 (5 cols) — Directory / Quick Links in 2 Sub-Columns */}
          <nav aria-label="Footer quick links" className="lg:col-span-5 py-10 lg:px-8">
            <div className="flex items-center gap-2.5 mb-5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className={`${textAccent} font-semibold`}>01</span>
              <span className={textMuted}>Directory</span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {QUICK_LINKS.map(({ to, href, label, external }) => (
                <li key={label}>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-xs font-medium ${textBody} hover:text-brand-red transition-colors`}
                    >
                      <span>{label}</span>
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={to}
                      className={`text-xs font-medium ${textBody} hover:text-brand-red transition-colors`}
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 (4 cols) — Site Office Contact & QR */}
          <div className="lg:col-span-4 py-10 lg:pl-8">
            <div className="flex items-center gap-2.5 mb-5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className={`${textAccent} font-semibold`}>02</span>
              <span className={textMuted}>Site Office</span>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="text-brand-red flex-shrink-0 mt-0.5" size={14} aria-hidden="true" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-xs leading-relaxed ${textBody} hover:text-brand-red transition-colors`}
                >
                  Opp. Suvas Industrial Estate, Behind Siya Industrial Park, Moraiya, Changodar, Ahmedabad – 382213, Gujarat
                </a>
              </li>

              {[
                { href: 'tel:+919824235642', label: '+91 98242 35642' },
                { href: 'tel:+916356776767', label: '+91 63567 76767' },
                { href: 'tel:+916356766767', label: '+91 63567 66767' },
              ].map(({ href, label }) => (
                <li key={href} className="flex items-center gap-2.5">
                  <Phone className="text-brand-red flex-shrink-0" size={13} aria-hidden="true" />
                  <a href={href} className={`font-mono text-xs tabular-nums ${textMain} hover:text-brand-red transition-colors`}>
                    {label}
                  </a>
                </li>
              ))}

              <li className="flex items-center gap-2.5">
                <Mail className="text-brand-red flex-shrink-0" size={13} aria-hidden="true" />
                <a
                  href="mailto:metrodevelopers26@gmail.com"
                  className={`text-xs break-all ${textBody} hover:text-brand-red transition-colors`}
                >
                  metrodevelopers26@gmail.com
                </a>
              </li>
            </ul>

            {/* Desktop Maps QR Block */}
            <div className={`hidden lg:flex mt-6 items-center gap-3.5 border ${border} ${bgSurface} p-3`}>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block flex-shrink-0 bg-white p-1 border border-black/10"
                aria-label="Open Metro Industrial Park in Google Maps"
              >
                <img
                  src={mapsQrUrl}
                  alt="Scan QR code to open Metro Industrial Park in Google Maps"
                  width={84}
                  height={84}
                  loading="lazy"
                  className="w-[84px] h-[84px] block"
                />
              </a>
              <div>
                <p className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${textAccent} mb-1`}>
                  Scan for Location
                </p>
                <p className={`text-[11px] leading-relaxed ${textBody}`}>
                  Open Metro Industrial Park directly in Google Maps on your phone.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Active Leasing Directory (Internal SEO Links, Zero Abbreviations) ── */}
      <div className={`border-t ${border} ${bgPage}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-mono">
            <span className={`${textAccent} font-bold uppercase tracking-[0.14em] mr-1`}>
              Active Leasing · Shed 1 to Shed 11 · Possession in 1 Month
            </span>
            <Link to="/industrial-shed-for-lease-ahmedabad" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Industrial Shed for Lease in Ahmedabad
            </Link>
            <Link to="/factory-for-lease-in-ahmedabad" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Factory for Lease in Ahmedabad
            </Link>
            <Link to="/factory-for-lease-in-gujarat" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Factory for Lease in Gujarat
            </Link>
            <Link to="/warehouse-for-lease-in-gujarat" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Warehouse for Lease in Gujarat
            </Link>
            <Link to="/industrial-shed-for-lease-in-gujarat" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Industrial Shed for Lease in Gujarat
            </Link>
            <Link to="/warehouse-for-rent-ahmedabad" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Warehouse for Rent in Ahmedabad
            </Link>
            <Link to="/guides/best-industrial-park-manufacturing-ahmedabad" className={`${textBody} hover:text-brand-red underline underline-offset-4 decoration-dotted`}>
              Best Industrial Park for Manufacturing Units in Ahmedabad
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Copyright Bar ── */}
      <div className={`border-t ${border} ${bgSurface}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px]">
          <p className={textMuted}>
            © {currentYear} Metro Developers. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={scrollToTop}
              className={`inline-flex items-center gap-1.5 uppercase tracking-wider ${textMuted} hover:text-brand-red transition-colors`}
            >
              <ArrowUp size={12} aria-hidden="true" />
              <span>Top</span>
            </button>

            <span className={textMuted}>
              Developed by{' '}
              <a
                href="https://www.instagram.com/ayanmalaviya"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textAccent} font-semibold hover:underline underline-offset-2`}
              >
                Ayan Malaviya
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;