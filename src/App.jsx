import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ExperienceProvider } from './hooks/useCapabilities';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { LeafTransition } from './components/LeafTransition';
import { SeedLoader } from './components/SeedLoader';

// Route-level code splitting for faster initial load on mobile 4G
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const CampaignsPage = lazy(() => import('./pages/CampaignsPage'));
const CampaignDetailPage = lazy(() => import('./pages/CampaignDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const TransparencyPage = lazy(() => import('./pages/TransparencyPage'));
const DonatePage = lazy(() => import('./pages/DonatePage'));
const VolunteerFormsPage = lazy(() => import('./pages/VolunteerFormsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const DonorPortalPage = lazy(() => import('./pages/DonorPortalPage'));
const AdminMockPage = lazy(() => import('./pages/AdminMockPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isHome = location.pathname === '/';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={`flex-1 ${isHome ? '' : 'oorja-inner-bg'}`}>
        <Suspense fallback={<SeedLoader progress={72} />}>
          <AnimatePresence mode="wait">
            <LeafTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/work/:slug" element={<WorkPage />} />
                <Route path="/campaigns" element={<CampaignsPage />} />
                <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/transparency" element={<TransparencyPage />} />
                <Route path="/donate" element={<DonatePage />} />
                <Route path="/volunteer" element={<VolunteerFormsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/donor-portal" element={<DonorPortalPage />} />
                <Route path="/admin" element={<AdminMockPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </LeafTransition>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      {!isAdmin && <WhatsAppFloat />}
    </div>
  );
}

export default function App() {
  return (
    <ExperienceProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
      </BrowserRouter>
    </ExperienceProvider>
  );
}
