import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp, useCountUp } from '../hooks/useScrollAnimation';

function StatCell({ value, label }) {
  const numRef = useRef(null);
  useCountUp(numRef, value, 2);

  return (
    <div className="spec-cell">
      <div
        ref={numRef}
        className="mono gradient-text mb-1 text-[clamp(1.9rem,1.4rem+1.8vw,2.75rem)] font-bold leading-none"
      >
        {value}
      </div>
      <div className="text-sm leading-snug text-[var(--color-text-muted)]">{label}</div>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.about-anim', { stagger: 0.14 });

  const stats = Object.values(t.about.stats);

  return (
    <section id="about" style={{ background: 'var(--bg-card)' }}>
      <div className="shell" ref={sectionRef}>
        {/* Cabeçalho como banda própria, igual a Skills, Portfólio e
            Contato. Antes rótulo e título moravam dentro da coluna de
            texto: com `items-center` o bloco inteiro flutuava no meio da
            altura do grid, então esta era a única seção cujo título não
            começava na mesma linha do topo das outras. */}
        <div className="section-head max-w-2xl">
          <p className="about-anim section-label">{t.about.section_label}</p>
          <h2 className="about-anim headline">{t.about.headline}</h2>
        </div>

        <div className="split items-start lg:grid-cols-[1.1fr_0.9fr]">
          {/* Texto */}
          <div>
            {/* Barra lateral no primeiro parágrafo: cria entrada de leitura */}
            <p
              className="about-anim lead mb-[var(--stack-sm)] border-l-2 pl-5 text-[var(--color-text-soft)]"
              style={{ borderColor: 'var(--tint-line)' }}
            >
              {t.about.p1}
            </p>
            <p className="about-anim lead mb-[var(--stack-lg)]">{t.about.p2}</p>

            <a href="#services" className="about-anim btn-primary" id="about-cta">
              {t.about.cta}
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Números */}
          <div className="about-anim spec-grid">
            {stats.map((stat) => (
              <StatCell key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
