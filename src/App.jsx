import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Site() {
  const { t } = useLanguage();

  useSmoothScroll();

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
