import { BrowserRouter, Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import FeaturedPropertiesSection from './components/FeaturedPropertiesSection';
import ProductScreenshots from './components/ProductScreenshots';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import RentCollection from './components/RentCollection';
import TenantOnboarding from './components/TenantOnboarding';
import DemoDeck from './components/DemoDeck';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { WishlistProvider } from './context/WishlistContext';

// New Pages
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import PropertySearch from './pages/PropertySearch';
import PropertyDetails from './pages/PropertyDetails';
import ListYourProperty from './pages/ListYourProperty';
import Careers from './pages/Careers';
import LegalDocPage from './pages/LegalDocPage';
import LegalHubPage from './pages/LegalHubPage';
import ContactPage from './pages/ContactPage';
import DeleteAccountPage from './pages/DeleteAccountPage';
import BookDemoPage from './pages/BookDemoPage';

// Helper component to scroll to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 antialiased">
      <Navbar onBookDemo={() => navigate('/book-demo')} />
      <main>
        <Hero onBookDemo={() => navigate('/book-demo')} />
        <ProblemSection />
        <SolutionSection />
        <FeaturedPropertiesSection />
        <ProductScreenshots />
        <Pricing onBookDemo={() => navigate('/book-demo')} />
        <FAQ />
        <FinalCTA onBookDemo={() => navigate('/book-demo')} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WishlistProvider>
        <ScrollToTop />
        <Routes>
        {/* Main Landing */}
        <Route path="/" element={<Home />} />

        {/* Blog System */}
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        {/* PG Search App & Property Details */}
        <Route path="/find-properties" element={<PropertySearch />} />
        <Route path="/properties" element={<PropertySearch />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />

        {/* Property Onboarding Form */}
        <Route path="/list-your-property" element={<ListYourProperty />} />

        {/* Careers / Hiring */}
        <Route path="/careers" element={<Careers />} />
        <Route path="/hiring" element={<Careers />} />

        {/* Static & Legal */}
        <Route path="/demo" element={<DemoDeck />} />
        <Route path="/book-demo" element={<BookDemoPage />} />
        <Route path="/privacy-policy" element={<LegalHubPage type="privacy" />} />
        <Route path="/privacy-policy/owners" element={<LegalDocPage docKey="privacy-owners" />} />
        <Route path="/privacy-policy/tenants" element={<LegalDocPage docKey="privacy-tenants" />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/refund-policy" element={<LegalHubPage type="refund" />} />
        <Route path="/refund-policy/owners" element={<LegalDocPage docKey="refund-owners" />} />
        <Route path="/refund-policy/tenants" element={<LegalDocPage docKey="refund-tenants" />} />
        <Route path="/refund" element={<Navigate to="/refund-policy" replace />} />
        <Route path="/terms" element={<LegalHubPage type="terms" />} />
        <Route path="/terms/owners" element={<LegalDocPage docKey="terms-owners" />} />
        <Route path="/terms/tenants" element={<LegalDocPage docKey="terms-tenants" />} />
        <Route path="/terms-conditions" element={<Navigate to="/terms" replace />} />
        <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/delete-account" element={<DeleteAccountPage />} />

        {/* Dynamic Tenant & RentOk-Compatible Billing Routes */}
        <Route path="/rent-collection/:id" element={<RentCollection />} />
        <Route path="/pay/:id" element={<RentCollection />} />
        <Route path="/pay" element={<RentCollection />} />
        <Route path="/p2/:slug/pay" element={<RentCollection />} />
        <Route path="/onboarding/:id" element={<TenantOnboarding />} />
      </Routes>
      <FloatingWhatsApp />
      </WishlistProvider>
    </BrowserRouter>
  );
}

export default App;
