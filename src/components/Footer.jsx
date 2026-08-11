import { ArrowUp, Mail, SquareTerminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT, FULL_NAME, NAME, SECTIONS, SOCIALS } from '../data/profile';
import { SOCIAL_ICONS } from './socialIcons';

export default function Footer() {
  const { t } = useLanguage();
  const email = CONTACT.email;

  return (
    <footer
      className="relative"
      style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--color-border)' }}
    >
      {/* Fio de luz no topo do rodapé */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--tint-line) 30%, var(--tint-line) 70%, transparent)',
        }}
      />

      {/* Topo generoso (é a transição vindo do Contato) e base curta — a
          página acaba ali, não precisa de 5rem de vazio depois do © */}
      <div className="shell pb-[var(--stack-md)] pt-[clamp(3.5rem,2.75rem+2.5vw,5rem)]">
        <div className="grid gap-[var(--split-gap)] md:grid-cols-[1.4fr_1.1fr_1.15fr]">
          {/* ── Marca ── */}
          <div>
            <a href="#home" className="mb-[var(--stack-xs)] inline-flex items-center gap-2">
              <SquareTerminal
                size={22}
                strokeWidth={2.25}
                aria-hidden="true"
                className="text-[var(--color-primary)]"
              />
              <span
                className="text-[1.05rem] font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {NAME.first}
                <span className="text-[var(--color-primary)]">{NAME.last}</span>
              </span>
            </a>

            {/* Texto próprio do rodapé — antes repetia o parágrafo do hero,
                a mesma frase duas vezes na mesma página. */}
            <p className="mb-[var(--stack-sm)] max-w-xs text-sm leading-relaxed text-[var(--color-text-muted)]">
              {t.footer.tagline}
            </p>

            <span className="badge-live">
              <span className="dot" />
              <span className="text-[var(--color-text)]">{t.hero.available}</span>
            </span>
          </div>

          {/* ── Navegação ── */}
          <div>
            <h2 className="mono mb-[var(--stack-xs)] text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-dim)]">
              {t.footer.nav_title}
            </h2>
            {/* Duas colunas de três: seis links empilhados viravam uma
                coluna comprida e desalinhada com os outros blocos. */}
            <nav
              className="grid grid-flow-col grid-rows-3 justify-start gap-x-10 gap-y-3"
              aria-label={t.footer.nav_title}
            >
              {SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="w-fit text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-glow)]"
                >
                  {t.nav[id]}
                </a>
              ))}
            </nav>
          </div>

          {/* ── Contato ── */}
          <div>
            <h2 className="mono mb-[var(--stack-xs)] text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-dim)]">
              {t.footer.contact_title}
            </h2>

            {/* O rodapé é onde a pessoa decide falar com você — o email
                fica clicável aqui, sem obrigar a voltar ao formulário. */}
            <a
              href={`mailto:${email}`}
              className="group mb-[var(--stack-sm)] inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--color-text)] transition-colors hover:text-[var(--color-glow)]"
            >
              <Mail
                size={16}
                className="text-[var(--color-primary)] transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              {email}
            </a>

            <p className="mono mb-[var(--stack-xs)] text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-text-dim)]">
              {t.hero.location}
            </p>

            <ul className="flex gap-2.5" aria-label={t.footer.social_title}>
              {SOCIALS.map(({ id, href, label }) => {
                const Icon = SOCIAL_ICONS[id];
                const external = href.startsWith('http');
                return (
                  <li key={id}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-[var(--tint-1)] hover:text-[var(--color-primary)]"
                    >
                      <Icon size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ── Barra inferior ── */}
        <div className="mt-[var(--stack-md)] flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-[var(--stack-sm)] sm:flex-row">
          <p className="mono text-[0.7rem] text-[var(--color-text-dim)]">
            © {new Date().getFullYear()} {FULL_NAME} — {t.footer.rights}
          </p>

          <a href="#home" className="link-arrow text-[0.7rem]">
            {t.footer.back_to_top}
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
