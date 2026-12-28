import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { NavbarProvider } from './context/NavbarContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import ScrollToTop from './components/ScrollToTop';
import { initPwaAutoUpdater } from './utils/pwaUpdater';

const LazyMetroIndustrialPark = lazy(() => import('./components/Projects/MetroIndustrialPark'));
const LazyMetroIndustrialEstate = lazy(() => import('./pages/MetroIndustrialEstate'));
const LazyMetroIndustrialPark3 = lazy(() => import('./pages/MetroIndustrialPark3'));
const LazyMetroArcade = lazy(() => import('./components/Projects/MetroArcade'));
const LazyMetroValuesPage = lazy(() => import('./pages/MetroValuesPage'));
const LazyContactPage = lazy(() => import('./pages/ContactPage'));
const LazyCalculator = lazy(() => import('./pages/CalculatorPage'));
const LazyWhyChooseUsPage = lazy(() => import('./pages/WhyChooseUsPage'));
const LazySiteMapPage = lazy(() => import('./pages/SiteMapPage'));
const LazyLocalMarketPage = lazy(() => import('./pages/LocalMarketPage'));
const LazyInsightGuidePage = lazy(() => import('./pages/InsightGuidePage'));
const LazyNotFound = lazy(() => import('./pages/NotFound'));
const PWAInstallPrompt = lazy(() => import('./components/PWAInstallPrompt'));
const ChatBot = lazy(() => import('./components/Chatbot/ChatBot'));
const LeaseAlertNotifier = lazy(() => import('./components/Notifications/LeaseAlertNotifier'));

const CLIENT_PAGES = {
  HomePage,
  MetroIndustrialPark: LazyMetroIndustrialPark,
  MetroIndustrialEstate: LazyMetroIndustrialEstate,
  MetroIndustrialPark3: LazyMetroIndustrialPark3,
  MetroArcade: LazyMetroArcade,
  MetroValuesPage: LazyMetroValuesPage,
  ContactPage: LazyContactPage,
  Calculator: LazyCalculator,
  WhyChooseUsPage: LazyWhyChooseUsPage,
  SiteMapPage: LazySiteMapPage,
  LocalMarketPage: LazyLocalMarketPage,
  InsightGuidePage: LazyInsightGuidePage,
  NotFound: LazyNotFound,
};

const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center theme-bg-primary">
    <div className="w-8 h-8 rounded-full border-2 border-brand-red border-t-transparent animate-spin" />
  </div>
);

export function AppShell({ pages = CLIENT_PAGES }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [clientWidgetsReady, setClientWidgetsReady] = useState(false);

  useEffect(() => {
    setClientWidgetsReady(true);
    const cleanupUpdater = initPwaAutoUpdater();
    return cleanupUpdater;
  }, []);

  const {
    HomePage: HomeComp,
    MetroIndustrialPark,
    MetroIndustrialEstate,
    MetroIndustrialPark3,
    MetroArcade,
    MetroValuesPage,
    ContactPage,
    Calculator,
    WhyChooseUsPage,
    SiteMapPage,
    LocalMarketPage,
    InsightGuidePage,
    NotFound,
  } = pages;

  return (
    <div
      style={{ paddingTop: 'var(--app-top-padding, env(safe-area-inset-top, 0px))' }}
      className="flex flex-col min-h-screen theme-bg-primary overflow-x-clip"
    >
      <div
        aria-hidden="true"
        style={{ height: 'var(--app-top-padding, env(safe-area-inset-top, 0px))' }}
        className={`fixed top-0 inset-x-0 z-50 pointer-events-none ${
          isDark ? 'bg-[#0B0B0D]' : 'bg-[#FFFFFF]'
        }`}
      />
      {clientWidgetsReady && (
        <Suspense fallback={null}>
          <PWAInstallPrompt />
        </Suspense>
      )}
      <Navbar />
      <main className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* ── Core pages ── */}
                <Route path="/" element={<HomeComp />} />
                <Route path="/metro-industrial-park" element={<MetroIndustrialPark />} />
                <Route path="/metro-industrial-park/gallery" element={<MetroIndustrialPark />} />
                <Route path="/metro-industrial-park/gallery/:slideNum" element={<MetroIndustrialPark />} />
                <Route path="/metro-industrial-park/drawing/:drawingKey" element={<MetroIndustrialPark />} />
                <Route path="/metro-industrial-park-1" element={<Navigate to="/metro-industrial-park" replace />} />
                <Route path="/metro-industrial-estate" element={<MetroIndustrialEstate />} />
                <Route path="/metro-industrial-estate/gallery" element={<MetroIndustrialEstate />} />
                <Route path="/metro-industrial-estate/gallery/:slideNum" element={<MetroIndustrialEstate />} />
                <Route path="/metro-industrial-park-2" element={<Navigate to="/metro-industrial-estate" replace />} />
                <Route path="/metro-industrial-park-3" element={<MetroIndustrialPark3 />} />
                <Route path="/metro-industrial-park-3/gallery" element={<MetroIndustrialPark3 />} />
                <Route path="/metro-industrial-park-3/gallery/:slideNum" element={<MetroIndustrialPark3 />} />
                <Route path="/metro-arcade" element={<MetroArcade />} />
                <Route path="/metro-arcade/gallery" element={<MetroArcade />} />
                <Route path="/metro-arcade/gallery/:slideNum" element={<MetroArcade />} />
                <Route path="/metro-values" element={<MetroValuesPage />} />
                <Route path="/metro-values/gallery" element={<MetroValuesPage />} />
                <Route path="/metro-values/gallery/:slideNum" element={<MetroValuesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/calculator" element={<Calculator />} />
                <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
                <Route path="/why-invest" element={<Navigate to="/why-choose-us" replace />} />
                <Route path="/site-map" element={<SiteMapPage />} />
                <Route path="/site-map/drawing/:drawingKey" element={<SiteMapPage />} />

                {/* ── Dedicated Leasing Landing Pages (Heavy Leasing Push) ── */}
                <Route path="/industrial-shed-for-lease-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/factory-for-lease-in-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/factory-for-lease-in-gujarat" element={<LocalMarketPage />} />
                <Route path="/warehouse-for-lease-in-gujarat" element={<LocalMarketPage />} />
                <Route path="/industrial-shed-for-lease-in-gujarat" element={<LocalMarketPage />} />

                {/* ── Programmatic Directory Hierarchies (Google AI Recommendation) ── */}
                <Route path="/commercial/changodar/industrial-shed-for-lease" element={<LocalMarketPage />} />
                <Route path="/commercial/changodar/industrial-shed-for-sale" element={<LocalMarketPage />} />
                <Route path="/commercial/changodar/industrial-plots-for-sale" element={<LocalMarketPage />} />
                <Route path="/commercial/bavla/industrial-plots-for-sale" element={<LocalMarketPage />} />
                <Route path="/commercial/ahmedabad/warehouse-for-lease" element={<LocalMarketPage />} />
                <Route path="/commercial/ahmedabad/factory-space-for-rent" element={<LocalMarketPage />} />
                <Route path="/commercial/ahmedabad/industrial-plots-for-sale" element={<LocalMarketPage />} />

                {/* ── Local Market / SEO pages ── */}
                <Route path="/industrial-sheds-in-moraiya" element={<LocalMarketPage />} />
                <Route path="/industrial-sheds-in-changodar" element={<LocalMarketPage />} />
                <Route path="/warehouses-in-changodar" element={<LocalMarketPage />} />
                <Route path="/industrial-sheds-near-sarkhej-bavla-highway" element={<LocalMarketPage />} />
                <Route path="/industrial-sheds-in-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/investment-in-real-estate-in-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/industrial-shed-for-rent-changodar" element={<LocalMarketPage />} />
                <Route path="/industrial-shed-for-sale-changodar" element={<LocalMarketPage />} />
                <Route path="/godown-for-rent-changodar" element={<LocalMarketPage />} />
                <Route path="/industrial-park-near-sanand" element={<LocalMarketPage />} />

                {/* ── New SEO routes: Warehouse / Rent / Sale / Godown ── */}
                <Route path="/warehouse-for-rent-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/warehouse-for-sale-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/industrial-shed-for-rent-moraiya" element={<LocalMarketPage />} />
                <Route path="/industrial-shed-for-sale-moraiya" element={<LocalMarketPage />} />
                <Route path="/factory-shed-for-rent-changodar" element={<LocalMarketPage />} />

                {/* ── New SEO routes: Investment & Plotted Land ── */}
                <Route path="/industrial-property-investment-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/industrial-plots-in-bavla" element={<LocalMarketPage />} />
                <Route path="/industrial-land-for-sale-bavla" element={<LocalMarketPage />} />

                {/* ── Dedicated Location x Type Matrix (Bavla, Rajoda, Moraiya, Changodar, Ahmedabad) ── */}
                <Route path="/industrial-sheds-in-bavla" element={<LocalMarketPage />} />
                <Route path="/industrial-park-in-bavla" element={<LocalMarketPage />} />
                <Route path="/industrial-plots-in-rajoda" element={<LocalMarketPage />} />
                <Route path="/industrial-sheds-in-rajoda" element={<LocalMarketPage />} />
                <Route path="/industrial-park-in-rajoda" element={<LocalMarketPage />} />
                <Route path="/industrial-plots-in-moraiya" element={<LocalMarketPage />} />
                <Route path="/industrial-park-in-moraiya" element={<LocalMarketPage />} />
                <Route path="/industrial-plots-in-changodar" element={<LocalMarketPage />} />
                <Route path="/industrial-park-in-changodar" element={<LocalMarketPage />} />
                <Route path="/industrial-plots-in-ahmedabad" element={<LocalMarketPage />} />
                <Route path="/industrial-park-in-ahmedabad" element={<LocalMarketPage />} />

                {/* ── Consolidated 301 Permanent Redirects ── */}
                <Route path="/gidc-shed-for-rent-ahmedabad" element={<Navigate to="/industrial-shed-for-lease-ahmedabad" replace />} />
                <Route path="/industrial-shed-for-rent-gujarat" element={<Navigate to="/industrial-shed-for-lease-ahmedabad" replace />} />
                <Route path="/high-return-investment-gujarat" element={<Navigate to="/investment-in-real-estate-in-ahmedabad" replace />} />
                <Route path="/godown-for-rent-ahmedabad" element={<Navigate to="/warehouse-for-rent-ahmedabad" replace />} />
                <Route path="/industrial-land-for-sale-moraiya-changodar" element={<Navigate to="/metro-industrial-estate" replace />} />

                {/* ── Insight / Guide pages ── */}
                <Route path="/guides/gst-input-credit-industrial-tenants-gujarat" element={<InsightGuidePage />} />
                <Route path="/guides/warehousing-yield-cagr-gujarat" element={<InsightGuidePage />} />
                <Route path="/guides/industrial-property-due-diligence-ahmedabad" element={<InsightGuidePage />} />
                <Route path="/guides/how-to-find-perfect-industrial-shed-gujarat-ahmedabad" element={<InsightGuidePage />} />
                <Route path="/guides/best-industrial-park-manufacturing-ahmedabad" element={<InsightGuidePage />} />
                <Route path="/best-industrial-park-manufacturing-ahmedabad" element={<Navigate to="/guides/best-industrial-park-manufacturing-ahmedabad" replace />} />

                {/* ── Redirects for legacy / deprecated guide slugs ── */}
                <Route path="/guides/how-to-choose-industrial-shed-gujarat" element={<Navigate to="/guides/how-to-find-perfect-industrial-shed-gujarat-ahmedabad" replace />} />
                <Route path="/guides/industrial-investment-returns-gujarat-2026" element={<Navigate to="/guides/warehousing-yield-cagr-gujarat" replace />} />
                <Route path="/guides/rent-vs-buy-industrial-shed-ahmedabad" element={<Navigate to="/industrial-shed-for-lease-ahmedabad" replace />} />
                <Route path="/guides/gidc-vs-private-industrial-park-gujarat" element={<Navigate to="/guides/industrial-property-due-diligence-ahmedabad" replace />} />

                {/* ── 404 catch-all ── */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
      <Footer />

      {clientWidgetsReady && (
        <Suspense fallback={null}>
          <LeaseAlertNotifier />
          <ChatBot />
        </Suspense>
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NavbarProvider>
        <Router>
          <ScrollToTop />
          <AppShell />
        </Router>
      </NavbarProvider>
    </ThemeProvider>
  );
}

export default App;
