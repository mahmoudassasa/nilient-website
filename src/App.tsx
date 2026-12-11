import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Apps from './components/Apps';
import TechStack from './components/TechStack';
import About from './components/About';
import Contact from './components/Contact';
import Social from './components/Social';
import Footer from './components/Footer';
import RoutinaPage from './components/RoutinaPage';
import NotFound from './components/NotFound';

function Site() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1d] text-white selection:bg-teal-500/30 selection:text-teal-200">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Apps />
        <TechStack />
        <About />
        <Contact />
        <Social />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Site />} />
        <Route path="/ar" element={<Site />} />
        <Route path="/apps/routina" element={<RoutinaPage />} />
        <Route path="/ar/apps/routina" element={<RoutinaPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </LanguageProvider>
  );
}
