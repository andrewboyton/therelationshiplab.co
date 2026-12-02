import React, { Suspense, lazy } from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import RModelPage from './pages/RModelPage';
import SelfPage from './pages/SelfPage';
import OtherPage from './pages/OtherPage';
import RelationshipPage from './pages/RelationshipPage';
import ReciprocalElementsPage from './pages/ReciprocalElementsPage';
import ServicesPage from './pages/ServicesPage';
import IndividualsPage from './pages/IndividualsPage';
import CouplesPage from './pages/CouplesPage';
import ProfessionalsPage from './pages/ProfessionalsPage';
import OrganisationsPage from './pages/OrganisationsPage';
import ResearchPage from './pages/ResearchPage';
import InsightsPage from './pages/InsightsPage';
import AboutPage from './pages/AboutPage';
import GemmaNicePage from './pages/GemmaNicePage';
import AndrewBoytonPage from './pages/AndrewBoytonPage';
import AccreditationPage from './pages/AccreditationPage';
import BookPage from './pages/BookPage';
import ContactPage from './pages/ContactPage';
import SitemapPage from './pages/SitemapPage';
import NotFoundPage from './pages/NotFoundPage';

// The Assessment is the only heavily interactive page — code-split it so its
// scoring/UI logic doesn't ship on pages that don't need it.
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'));

function PageFallback() {
    return (
        <div className="flex min-h-[60dvh] items-center justify-center bg-brand-paper">
            <div className="h-8 w-8 animate-pulse rounded-full border-2 border-brand-pink border-t-transparent" />
        </div>
    );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/r-model" element={<RModelPage />} />
                <Route path="/r-model/self" element={<SelfPage />} />
                <Route path="/r-model/other" element={<OtherPage />} />
                <Route path="/r-model/relationship" element={<RelationshipPage />} />
                <Route path="/r-model/reciprocal-elements" element={<ReciprocalElementsPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/individuals" element={<IndividualsPage />} />
                <Route path="/services/couples" element={<CouplesPage />} />
                <Route path="/services/professionals" element={<ProfessionalsPage />} />
                <Route path="/services/organisations" element={<OrganisationsPage />} />
                <Route
                    path="/assessment"
                    element={
                        <Suspense fallback={<PageFallback />}>
                            <AssessmentPage />
                        </Suspense>
                    }
                />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/gemma-nice" element={<GemmaNicePage />} />
                <Route path="/about/andrew-boyton" element={<AndrewBoytonPage />} />
                <Route path="/accreditation" element={<AccreditationPage />} />
                <Route path="/book" element={<BookPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/sitemap" element={<SitemapPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Router>
    );
}

export default App;
