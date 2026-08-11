import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp } from '../hooks/useScrollAnimation';
import ProjectDiagram from './projectDiagrams';

// Acento por projeto (chaveado pelo id, não pela posição: reordenar a lista
// no translations.js não embaralha as cores). rgb em triplet para montar
// rgba() sem cadeia de ternários.
const ACCENTS = {
  audit: { rgb: '245,158,11' },
  monitoring: { rgb: '52,211,153' },
  siem: { rgb: '34,211,238' },
  postgres: { rgb: '96,165,250' },
  /* Ciano-esverdeado: separa da carta de PostgreSQL logo acima na grade sem
     sair da paleta. */
  replication: { rgb: '45,212,191' },
  containers: { rgb: '59,130,246' },
  hardening: { rgb: '139,92,246' },
  cloudcost: { rgb: '56,189,248' },
};

const FALLBACK_ACCENT = { rgb: '59,130,246' };

function ProjectThumbnail({ id }) {
  const { rgb } = ACCENTS[id] || FALLBACK_ACCENT;

  return (
    <div
      className="relative flex h-32 items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 100% at 50% 0%, rgba(${rgb},0.16) 0%, var(--bg-inset) 68%)`,
      }}
      aria-hidden="true"
    >
      {/* Grade técnica de fundo */}
      <svg className="absolute inset-0 h-full w-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${id}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M 22 0 L 0 0 0 22" fill="none" stroke={`rgb(${rgb})`} strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
      </svg>

      {/* O esquema no lugar do chip de ícone: os dois juntos diriam a mesma
          coisa duas vezes, e o desenho é o que diferencia um card do outro. */}
      <div className="relative flex h-full w-full items-center justify-center p-4">
        <ProjectDiagram id={id} rgb={rgb} />
      </div>

      {/* Fio de acento na base do thumbnail */}
      <span
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${rgb},0.6), transparent)` }}
      />
    </div>
  );
}

export default function Portfolio() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.portfolio-anim', { stagger: 0.09 });

  return (
    <section id="portfolio" style={{ background: 'var(--bg-primary)' }}>
      <div className="shell" ref={sectionRef}>
        <div className="section-head is-row">
          <div className="max-w-2xl">
            <p className="portfolio-anim section-label">{t.portfolio.section_label}</p>
            <h2 className="portfolio-anim headline">{t.portfolio.headline}</h2>
          </div>
          <p className="portfolio-anim mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-dim)]">
            {String(t.portfolio.projects.length).padStart(2, '0')} {t.portfolio.counter}
          </p>
        </div>

        <div className="grid-cards">
          {t.portfolio.projects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="portfolio-anim card flex flex-col overflow-hidden"
            >
              <ProjectThumbnail id={project.id} />

              {/* Padding menor que o --card-pad cheio: com a coluna mais
                  estreita, a moldura inteira comeria a linha de texto. */}
              <div className="flex flex-1 flex-col p-[calc(var(--card-pad)*0.85)]">
                <h3
                  className="mb-[var(--stack-xs)] font-bold"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-h3)',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
