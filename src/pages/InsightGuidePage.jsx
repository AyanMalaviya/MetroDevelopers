import { Link, useLocation } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Calculator, FileText, Factory, ExternalLink, MapPin } from 'lucide-react';
import SEO from '../components/SEO/SEO';
import { useTheme } from '../context/ThemeContext';
import { GUIDE_PAGES } from '../data/seoRoutes';
import { createArticleSchema, createBreadcrumbSchema, propertySchema } from '../utils/schemas';
import NotFound from './NotFound';

const EASE = [0.16, 1, 0.3, 1];

const CORE_PROJECT_LINKS = [
  { path: '/metro-industrial-park', label: 'Metro Industrial Park 1 — Ready Sheds' },
  { path: '/site-map?tab=park&view=map&dim=2d&highlight=1-11', label: 'Shed 1 to Shed 11 Lease Map (1 Month)' },
  { path: '/metro-industrial-estate', label: 'Metro Industrial Park 2 — Clear Plots' },
  { path: '/metro-industrial-park-3', label: 'Metro Industrial Park 3 — Bavla Campus' },
];

const InsightGuidePage = () => {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const page = GUIDE_PAGES.find((entry) => entry.path === pathname);

  if (!page) {
    return <NotFound />;
  }

  const articleSchema = createArticleSchema({
    headline: page.title,
    description: page.description,
    path: page.path,
    keywords: page.keywords.split(',').map((item) => item.trim()),
    image: page.image,
    datePublished: page.datePublished,
    dateModified: page.dateModified,
    citations: page.sources || [],
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: page.breadcrumb, path: page.path },
  ]);

  const structuredData = [propertySchema, articleSchema, breadcrumbSchema];
  if (page.faqs?.length) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    });
  }

  const renderTable = (table) => (
    <div
      className={`overflow-x-auto rounded-2xl border ${
        isDark ? 'border-gray-800 bg-gray-950/60' : 'border-gray-200 bg-gray-50/70'
      }`}
    >
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        {table.caption && (
          <caption className={`sr-only`}>{table.caption}</caption>
        )}
        <thead>
          <tr
            className={`border-b font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] ${
              isDark ? 'border-gray-800 bg-gray-900/90 text-gray-300' : 'border-gray-200 bg-gray-100 text-gray-700'
            }`}
          >
            {table.headers.map((header) => (
              <th key={header} scope="col" className="py-3 px-4 font-bold whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={`divide-y ${isDark ? 'divide-gray-800' : 'divide-gray-200'}`}>
          {table.rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={
                isDark ? 'hover:bg-gray-900/60 transition-colors' : 'hover:bg-white transition-colors'
              }
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`py-3 px-4 leading-relaxed align-top ${
                    cellIdx === 0
                      ? 'font-semibold theme-text-primary'
                      : isDark
                        ? 'text-gray-300'
                        : 'text-gray-700'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <SEO
        title={page.title}
        description={page.description}
        keywords={page.keywords}
        canonical={page.path}
        ogImage={page.image}
        ogImageAlt={page.ogImageAlt}
        structuredData={structuredData}
      />

      <div
        style={{ paddingTop: 'calc(var(--navbar-height, 67px) + 1.5rem)' }}
        className={`relative overflow-hidden min-h-screen pb-16 ${
          isDark
            ? 'bg-gradient-to-b from-black via-gray-950 to-black'
            : 'bg-gradient-to-b from-white via-gray-50 to-white'
        }`}
      >
        <main className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <section
            className={`rounded-3xl border p-7 sm:p-10 ${
              isDark ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white shadow-xl shadow-gray-200/60'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-brand-red">
                <FileText size={12} aria-hidden="true" />
                {page.badge || 'Industrial guide'}
              </div>
              {page.factsChecked && (
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    isDark
                      ? 'border-gray-700 bg-gray-900 text-gray-300'
                      : 'border-gray-200 bg-gray-50 text-gray-700'
                  }`}
                >
                  {page.factsChecked}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight theme-text-primary">
              {page.heading}
            </h1>

            <p className={`mt-4 text-sm sm:text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {page.intro}
            </p>

            {page.comparisonTable && (
              <div className="mt-6">
                {page.comparisonTable.heading && (
                  <h2 className="text-lg sm:text-xl font-bold theme-text-primary mb-3">
                    {page.comparisonTable.heading}
                  </h2>
                )}
                {renderTable(page.comparisonTable)}
              </div>
            )}
          </section>

          <section className="mt-8 flex flex-col gap-6 sm:gap-8 w-full overflow-x-clip scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {page.sections.map((section, i) => {
              const hasTable = Boolean(section.table);
              const isEven = i % 2 === 0;
              return (
                <Motion.article
                  key={section.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className={`rounded-2xl border p-5 sm:p-7 ${
                    hasTable
                      ? 'w-full'
                      : `w-full sm:w-[82%] lg:w-[74%] max-w-3xl ${isEven ? 'self-start mr-auto ml-0' : 'self-end ml-auto mr-0'}`
                  } ${
                    isDark ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white shadow-sm'
                  }`}
                >
                  <h2 className="text-xl sm:text-2xl font-bold theme-text-primary">{section.title}</h2>

                  <div className={`mt-4 space-y-3 text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {section.table && (
                    <div className="mt-5">
                      {section.table.heading && (
                        <h3 className="text-sm sm:text-base font-bold theme-text-primary mb-2.5">
                          {section.table.heading}
                        </h3>
                      )}
                      {renderTable(section.table)}
                    </div>
                  )}

                  {section.points?.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                      {section.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                          <span className={`text-sm leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.link && (
                    <div className="mt-5">
                      {/^https?:\/\//i.test(section.link.url) ? (
                        <a
                          href={section.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-red hover:underline underline-offset-4"
                        >
                          <span>{section.link.label}</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={section.link.url}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-red hover:underline underline-offset-4"
                        >
                          <MapPin size={13} aria-hidden="true" />
                          <span>{section.link.label}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  )}
                </Motion.article>
              );
            })}
          </section>

          {page.faqs?.length > 0 && (
            <section
              className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
                isDark ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white shadow-sm'
              }`}
            >
              <h2 className="text-xl sm:text-2xl font-bold theme-text-primary">
                Frequently Asked Questions
              </h2>
              <div className={`mt-5 divide-y ${isDark ? 'divide-gray-800' : 'divide-gray-200'}`}>
                {page.faqs.map((faq) => (
                  <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-sm sm:text-base font-bold theme-text-primary">
                      {faq.q}
                    </h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {page.sources?.length > 0 && (
            <section
              className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
                isDark ? 'border-gray-800 bg-gray-950/60' : 'border-gray-200 bg-white shadow-sm'
              }`}
            >
              <h2 className="text-lg sm:text-xl font-bold theme-text-primary">
                Sources and References
              </h2>
              <p className={`mt-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {page.factsChecked || 'External figures checked against published sources.'}
              </p>
              <ul className="mt-4 space-y-2.5">
                {page.sources.map((src) => (
                  <li key={src.url} className="flex items-start gap-2 text-xs sm:text-sm">
                    <ExternalLink size={13} className="text-brand-red mt-1 shrink-0" aria-hidden="true" />
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`hover:text-brand-red underline underline-offset-4 decoration-dotted ${
                        isDark ? 'text-gray-200' : 'text-gray-800'
                      }`}
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <article
              className={`rounded-2xl border p-6 ${
                isDark ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white shadow-sm'
              }`}
            >
              <h2 className="text-xl font-bold theme-text-primary">
                Move from research to{' '}
                <span className="font-serif-display italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-rose-500 to-amber-400 inline-block">
                  action
                </span>
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Compare available sheds, check the live site map, or estimate ownership versus leasing returns before booking a site visit.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/calculator"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-red-700 whitespace-nowrap"
                >
                  <Calculator size={15} aria-hidden="true" />
                  Return Calculator
                </Link>
                <Link
                  to="/industrial-shed-for-lease-ahmedabad"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    isDark
                      ? 'border-gray-700 text-gray-200 hover:border-brand-red hover:text-brand-red'
                      : 'border-gray-200 text-gray-700 hover:border-brand-red hover:text-brand-red'
                  }`}
                >
                  <Factory size={15} aria-hidden="true" />
                  Explore Lease Sheds
                </Link>
              </div>
            </article>

            <article
              className={`rounded-2xl border p-6 ${
                isDark ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white shadow-sm'
              }`}
            >
              <h2 className="text-xl font-bold theme-text-primary">
                Industrial{' '}
                <span className="font-serif-editorial italic text-brand-red inline-block">
                  projects
                </span>
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Explore available sheds and plots across Moraiya, Changodar, and Bavla.
              </p>

              <div className="mt-4 space-y-3">
                {CORE_PROJECT_LINKS.map((projectLink) => (
                  <Link
                    key={projectLink.path}
                    to={projectLink.path}
                    className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      isDark
                        ? 'border-gray-700 bg-gray-800/70 text-gray-100 hover:border-brand-red'
                        : 'border-gray-200 bg-gray-50 text-gray-800 hover:border-brand-red'
                    }`}
                  >
                    {projectLink.label}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </article>
          </section>
        </main>
      </div>
    </>
  );
};

export default InsightGuidePage;
