import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { CaseStudies } from './pages/CaseStudies';
import { CaseStudyDetail } from './pages/CaseStudyDetail';
import { ConfidentialPortfolio } from './pages/ConfidentialPortfolio';
import { Contact } from './pages/Contact';
import { Experience } from './pages/Experience';
import { ForExecutives } from './pages/ForExecutives';
import { Framework } from './pages/Framework';
import { Home } from './pages/Home';
import { IndustryLanding } from './pages/IndustryLanding';
import { ResearchOpsAssessment } from './pages/ResearchOpsAssessment';
import { Services } from './pages/Services';
import { Writing } from './pages/Writing';

function ScrollAndMeta() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <Layout>
      <ScrollAndMeta />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
        <Route path="/framework" element={<Framework />} />
        <Route path="/for-executives" element={<ForExecutives />} />
        <Route path="/confidential-portfolio" element={<ConfidentialPortfolio />} />
        <Route path="/researchops-assessment" element={<ResearchOpsAssessment />} />
        <Route path="/solutions/:slug" element={<IndustryLanding />} />
        <Route path="/services" element={<Services />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/writing/:slug" element={<Writing />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}
