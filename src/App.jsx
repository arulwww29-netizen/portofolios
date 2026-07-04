import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import CustomCursor from './components/CustomCursor';

import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const location = useLocation();
  useLenis();

  return (
    <div className="grain-overlay">
      <CustomCursor />
      <Navbar />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* ═══ Pre-Footer Marquee Divider ═══ */}
      <div className="pre-footer-marquee">
        <Marquee
          items={['TYPESCRIPT', 'PYTHON', 'DOCKER', 'POSTGRESQL', 'FIGMA', 'AWS', 'REACT', 'NODE.JS', 'NEXT.JS']}
          speed={25}
          separator="✦"
        />
      </div>

      <Footer />
    </div>
  );
}
