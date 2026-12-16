import React, { useState, useEffect } from 'react';
import { trackPageView } from './analytics';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { SiteSurveyModal } from './components/SiteSurveyModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import { CallCtaBand } from './components/CallCtaBand';
import { Home } from './pages/Home';
import { SolutionsPage } from './pages/SolutionsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { EngineeringPage } from './pages/EngineeringPage';
import { ProcessPage } from './pages/ProcessPage';
import { LocationsPage } from './pages/LocationsPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { AiAssistant } from './components/AiAssistant';
import { DownloadAppModal } from './components/DownloadAppModal';
import { Phone, MessageCircle } from 'lucide-react';
import { company } from './data/siteData';
import { CityPage } from './pages/CityPage';
import { ServiceCityPage } from './pages/ServiceCityPage';
import { TopicPage } from './pages/TopicPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { routes, findRoute, pathForPage, legacyHashMap, normalizePath, type RouteDef, type PageId } from './seo/routes';
import { applyHead } from './seo/applyHead';

const homeRoute = routes[0];
const resolveRoute = (path: string): RouteDef => findRoute(path) ?? homeRoute;

function AppContent({ initialPath }: { initialPath: string }) {
  const [route, setRoute] = useState<RouteDef>(() => resolveRoute(initialPath));
  const [surveyModalOpen, setSurveyModalOpen] = useState<boolean>(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState<boolean>(false);
  const activePage: string = route.page === 'city' || route.page === 'serviceCity' ? 'locations' : route.page === 'topic' ? 'solutions' : route.page;

  // Real URL routing (History API) + backwards-compatible old #hash links
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash === 'app') {
      setDownloadModalOpen(true);
    } else if (normalizePath(window.location.pathname) === '/' && legacyHashMap[hash]) {
      const target = resolveRoute(legacyHashMap[hash]);
      window.history.replaceState({}, '', target.path);
      setRoute(target);
    }

    const onPop = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Keep <title>, meta description, canonical, OG and JSON-LD in sync on client navigation
  useEffect(() => {
    applyHead(route);
  }, [route]);

  /** Accepts a page id ('solutions') or a path ('/car-parking-shades-lahore') */
  const handlePageChange = (target: string) => {
    const path = target.startsWith('/') ? target : pathForPage(target as PageId);
    const next = resolveRoute(path);
    if (next.path !== route.path) {
      window.history.pushState({}, '', next.path);
      setTimeout(() => trackPageView(next.path), 300);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const BANNER_BY_CITY: Record<string, string> = {
    karachi: 'Karachi: planned at our Lahore workshop, installed at your site. Survey and written quotation are free.',
    rawalpindi: 'Rawalpindi: served from our Islamabad workshop at G-12/4. Survey and written quotation are free.',
    multan: 'Multan: send parking photos on WhatsApp, the survey team travels from Lahore. Survey is free.',
    faisalabad: 'Faisalabad: factory, office and home sheds planned from Lahore. Survey and written quotation are free.',
    peshawar: 'Peshawar: survey crew travels from our Islamabad or Lahore workshop. Survey is free.',
    sialkot: 'Sialkot: plan from WhatsApp photos, survey by our Lahore team. Survey and quotation are free.',
  };
  const bannerLine = (r: { page: string; cityKey?: string; topicKey?: string }) => {
    const key = r.page === 'city' ? r.cityKey : r.page === 'topic' ? r.topicKey?.replace('car-parking-shades-', '') : undefined;
    return (key && BANNER_BY_CITY[key]) || 'Free site survey and written quotation. Call or WhatsApp 0302 4001063, open 24 hours.';
  };

  // Render Page Content
  const renderContent = () => {
    switch (route.page) {
      case 'city':
        return (
          <CityPage
            cityKey={route.cityKey ?? 'lahore'}
            setActivePage={handlePageChange}
            openSurveyModal={() => setSurveyModalOpen(true)}
          />
        );
      case 'topic':
        return (
          <TopicPage
            topicKey={route.topicKey ?? ''}
            setActivePage={handlePageChange}
            openSurveyModal={() => setSurveyModalOpen(true)}
          />
        );
      case 'serviceCity':
        return (
          <ServiceCityPage
            serviceKey={route.serviceKey ?? 'tensile-structures'}
            cityKey={route.cityKey ?? 'lahore'}
            setActivePage={handlePageChange}
            openSurveyModal={() => setSurveyModalOpen(true)}
          />
        );
      case 'solutions':
        return <SolutionsPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'projects':
        return <ProjectsPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'engineering':
        return <EngineeringPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'process':
        return <ProcessPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'locations':
        return <LocationsPage setActivePage={handlePageChange} openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'about':
        return <AboutPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'faq':
        return <FaqPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'calculator':
        return <CalculatorPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'contact':
        return <ContactPage openSurveyModal={() => setSurveyModalOpen(true)} />;
      case 'home':
      default:
        return <Home setActivePage={handlePageChange} openSurveyModal={() => setSurveyModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-850 dark:text-slate-100 flex flex-col bg-architectural-grid transition-colors duration-300 pb-16 md:pb-0">
      {/* Top Notification Announcement Bar */}
      <div className="bg-slate-100 dark:bg-navy-900/90 border-b border-slate-200 dark:border-gold-500/20 py-2 px-4 text-center text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 z-50 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="px-2 py-0.5 rounded bg-gold-500/20 text-gold-700 dark:text-gold-400 font-bold text-[10px] uppercase">
              Free Site Survey
            </span>
            <span className="truncate">
              {route.page === 'city' && route.cityKey === 'lahore'
                ? 'Lahore workshop on Ferozepur Road. Survey and written quotation are free.'
                : route.page === 'city' && route.cityKey === 'islamabad'
                ? 'Islamabad workshop at G-12/4, near Suzuki Stop. Survey and written quotation are free.'
                : bannerLine(route)}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 font-medium">
            <a href={`tel:${company.phone}`} className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3 text-gold-600 dark:text-gold-400" />
              {company.phoneFormatted}
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors flex items-center gap-1 font-bold"
            >
              <MessageCircle className="w-3 h-3" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={handlePageChange}
        openSurveyModal={() => setSurveyModalOpen(true)}
        openDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderContent()}
      </main>

      {/* Hard call-to-action on every page (except the contact page, which is itself the CTA) */}
      {route.page !== 'contact' && (
        <CallCtaBand topic={route.label} openSurveyModal={() => setSurveyModalOpen(true)} />
      )}

      {/* Footer */}
      <Footer
        setActivePage={handlePageChange}
        openSurveyModal={() => setSurveyModalOpen(true)}
      />

      {/* Mobile Ergonomic Bottom Bar */}
      <MobileBottomBar
        activePage={activePage}
        setActivePage={handlePageChange}
        openSurveyModal={() => setSurveyModalOpen(true)}
        openDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <WhatsAppFloat />

      {/* Floating Tensile AI Architectural Consultant Assistant */}
      <AiAssistant openSurveyModal={() => setSurveyModalOpen(true)} />

      {/* Modal for Free Site Survey Booking */}
      <SiteSurveyModal
        isOpen={surveyModalOpen}
        onClose={() => setSurveyModalOpen(false)}
      />

      {/* Modal for Mobile App Installation (PWA 1-Tap) */}
      <DownloadAppModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        openSurveyModal={() => setSurveyModalOpen(true)}
      />
    </div>
  );
}

export function App({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <ThemeProvider>
      <AppContent initialPath={initialPath} />
    </ThemeProvider>
  );
}

export default App;
