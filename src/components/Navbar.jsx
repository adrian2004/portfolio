import { useState, useEffect } from 'react';
import { Menu, SquareTerminal, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useActiveSection, useScrollProgressBar } from '../hooks/useScrollAnimation';
import { NAME, SECTIONS } from '../data/profile';

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(SECTIONS);
  const progressRef = useScrollProgressBar();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu mobile: trava o scroll do body e fecha no Esc
  useEffect(() => {
    if (!mobileOpen) {
      document.body.removeAttribute('data-scroll-locked');
      return;
    }

    document.body.setAttribute('data-scroll-locked', 'true');
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.removeAttribute('data-scroll-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navLinks = SECTIONS.map((id) => ({ id, href: `#${id}`, label: t.nav[id] }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      {/* Barra de progresso da leitura */}
      <div
        ref={progressRef}
        className="absolute inset-x-0 top-0 h-0.5 origin-left"
        aria-hidden="true"
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
          opacity: scrolled ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      <div
        className="shell flex items-center justify-between"
        style={{ height: 'var(--nav-h)' }}
      >
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2">
          <SquareTerminal
            size={24}
            strokeWidth={2.25}
            aria-hidden="true"
            className="text-[var(--color-primary)] transition-transform duration-300 group-hover:-translate-y-px"
          />
          <span
            className="text-[1.05rem] font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {NAME.first}
            <span className="text-[var(--color-primary)]">{NAME.last}</span>
          </span>
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-1 md:flex" aria-label={t.nav.aria}>
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--color-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-0.5 h-px origin-center transition-transform duration-300"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Idioma — controle segmentado, com estado legível por leitor de tela */}
          <button
            type="button"
            onClick={toggleLang}
            id="lang-toggle"
            aria-label={t.nav.lang_aria}
            className="mono flex items-center gap-1 rounded-full border border-[var(--color-border)] p-1 text-[0.7rem] font-semibold transition-colors duration-200 hover:border-[var(--color-border-strong)]"
          >
            {['pt-br', 'en'].map((code) => (
              <span
                key={code}
                className={`rounded-full px-2 py-0.5 transition-colors duration-200 ${
                  lang === code
                    ? 'bg-[var(--tint-2)] text-[var(--color-glow)]'
                    : 'text-[var(--color-text-dim)]'
                }`}
              >
                {code === 'pt-br' ? 'PT' : 'EN'}
              </span>
            ))}
          </button>

          {/* Hambúrguer */}
          <button
            type="button"
            id="mobile-menu-btn"
            aria-label={mobileOpen ? t.nav.menu_close : t.nav.menu_open}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="rounded-lg p-2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-nav"
        hidden={!mobileOpen}
        className="glass border-t border-[var(--color-border)] md:hidden"
      >
        <nav className="shell flex flex-col py-3" aria-label={t.nav.aria}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              aria-current={active === link.id ? 'true' : undefined}
              className={`flex items-center gap-3 rounded-lg px-2 py-3 text-sm font-medium transition-colors ${
                active === link.id
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full transition-colors ${
                  active === link.id ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border-strong)]'
                }`}
              />
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
