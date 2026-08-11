import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp } from '../hooks/useScrollAnimation';
import ProjectBanner from './ProjectBanner';
import ProjectModal from './ProjectModal';

/* Prefixo do id do card, e também do hash de link direto. Um lugar só para
   as duas coisas não saírem de sincronia. */
const CARD_ID = (id) => `project-${id}`;

export default function Portfolio() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.portfolio-anim', { stagger: 0.09 });
  const projects = t.portfolio.projects;

  /* O estado é o id, não o índice: trocar de idioma remonta a lista e um
     índice guardado poderia apontar para outro projeto. */
  const [openId, setOpenId] = useState(null);
  const openProject = projects.find((project) => project.id === openId) || null;

  /* replaceState em vez de pushState, o mesmo critério do useSmoothScroll: o
     botão voltar continua saindo da página em vez de desfazer cada modal
     aberto. */
  const syncHash = useCallback((hash) => {
    window.history.replaceState(null, '', hash);
  }, []);

  const open = useCallback(
    (id) => {
      setOpenId(id);
      syncHash(`#${CARD_ID(id)}`);
    },
    [syncHash]
  );

  const close = useCallback(() => {
    setOpenId(null);
    syncHash('#portfolio');
  }, [syncHash]);

  /* Navegação circular: do último volta ao primeiro. Oito projetos numa
     grade fechada — parar na ponta só daria um botão morto. */
  const step = useCallback(
    (delta) => {
      const index = projects.findIndex((project) => project.id === openId);
      if (index === -1) return;

      open(projects[(index + delta + projects.length) % projects.length].id);
    },
    [projects, openId, open]
  );

  /* Link direto: chegar em /#project-siem abre o modal daquele projeto. O
     salto nativo do navegador já levou a página até o card.
     Só na montagem — depois disso quem escreve o hash é o próprio modal. */
  useEffect(() => {
    const prefix = `#${CARD_ID('')}`;
    const { hash } = window.location;
    if (hash.startsWith(prefix)) setOpenId(hash.slice(prefix.length));
  }, []);

  return (
    <section id="portfolio" style={{ background: 'var(--bg-primary)' }}>
      <div className="shell" ref={sectionRef}>
        <div className="section-head is-row">
          <div className="max-w-2xl">
            <p className="portfolio-anim section-label">{t.portfolio.section_label}</p>
            <h2 className="portfolio-anim headline">{t.portfolio.headline}</h2>
          </div>
          <p className="portfolio-anim mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-dim)]">
            {String(projects.length).padStart(2, '0')} {t.portfolio.counter}
          </p>
        </div>

        <div className="grid-cards">
          {projects.map((project) => (
            <article
              key={project.id}
              id={CARD_ID(project.id)}
              className="portfolio-anim card group relative flex flex-col overflow-hidden"
            >
              <ProjectBanner id={project.id} />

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
                  <button
                    type="button"
                    className="card-hit text-left"
                    onClick={() => open(project.id)}
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {project.description}
                </p>

                {/* O card não parecia clicável — esta linha é o convite.
                    `mt-auto` a mantém rente à base mesmo com descrições de
                    alturas diferentes na mesma fileira. Reage ao hover do
                    card inteiro, não ao dela: quem é clicável é o card. */}
                <span className="link-arrow mono mt-auto pt-[var(--stack-sm)] text-[0.7rem] uppercase tracking-[0.16em] group-hover:text-[var(--color-glow)] group-hover:[&_svg]:translate-x-0.5">
                  {t.portfolio.modal.open}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={openProject}
        onClose={close}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </section>
  );
}
