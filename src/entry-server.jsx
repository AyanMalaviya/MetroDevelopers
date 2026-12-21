import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { NavbarProvider } from './context/NavbarContext';
import { AppShell } from './App.jsx';

import HomePage from './pages/HomePage';
import MetroIndustrialPark from './components/Projects/MetroIndustrialPark';
import MetroIndustrialEstate from './pages/MetroIndustrialEstate';
import MetroIndustrialPark3 from './pages/MetroIndustrialPark3';
import MetroArcade from './components/Projects/MetroArcade';
import MetroValuesPage from './pages/MetroValuesPage';
import ContactPage from './pages/ContactPage';
import Calculator from './pages/CalculatorPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';
import SiteMapPage from './pages/SiteMapPage';
import LocalMarketPage from './pages/LocalMarketPage';
import InsightGuidePage from './pages/InsightGuidePage';
import NotFound from './pages/NotFound';

const EAGER_PAGES = {
  HomePage,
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
};

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <ThemeProvider>
        <NavbarProvider>
          <StaticRouter location={url}>
            <AppShell pages={EAGER_PAGES} />
          </StaticRouter>
        </NavbarProvider>
      </ThemeProvider>
    </HelmetProvider>,
  );

  return { html };
}
