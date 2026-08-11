import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_PREFILL } from '../data/events';
import { accentRgb } from '../data/projectAccents';
import ProjectBanner from './ProjectBanner';

/* Ordem fixa dos blocos do corpo. A chave é a mesma no projeto e no rótulo,
   então acrescentar um bloco novo é acrescentar uma linha aqui. */
const DETAIL_BLOCKS = ['context', 'actions', 'result'];

/**
 * Detalhe do projeto em <dialog> nativo.
 *
 * O elemento nativo entrega foco preso, Esc, fundo inerte e devolução do
 * foco ao card de origem sem uma linha de JS — daí não haver biblioteca de
 * modal aqui. O que sobra para o componente é sincronizar `open` com
 * showModal()/close() e as setas de navegação.
 */
export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const open = Boolean(project);

  /* O painel demora ~0,3s para sair. Sem guardar o último projeto, o corpo
     esvaziaria no primeiro frame do fade e a saída seria uma caixa vazia. */
  const [shown, setShown] = useState(project);
  useEffect(() => {
    if (project) setShown(project);
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleKeyDown = (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') onPrev();
    if (event.key === 'ArrowRight') onNext();
  };

  /* Clique no véu: com padding zero e um único filho, o que sobra do
     <dialog> como alvo de clique é exatamente a área de fora do painel. */
  const handleClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  const handleContact = () => {
    window.dispatchEvent(
      new CustomEvent(CONTACT_PREFILL, {
        detail: { message: t.portfolio.modal.cta_message.replace('{project}', shown.title) },
      })
    );
    onClose();
    // Sem preventDefault: o href="#contact" segue para a rolagem suave.
  };

  const rgb = shown ? accentRgb(shown.id) : '59,130,246';

  return (
    /* `data-scroll-native` é a escotilha do useSmoothScroll: sem ela a roda
       do mouse sobre o modal rolaria a página atrás dele. */
    <dialog
      ref={dialogRef}
      className="project-modal"
      data-scroll-native
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {shown && (
        <>
          <div className="relative flex-shrink-0">
            <ProjectBanner
              id={shown.id}
              scope="modal"
              className="h-[clamp(8.5rem,6.5rem+7vw,12rem)]"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label={t.portfolio.modal.close}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--bg-elevated)] text-[var(--color-text-muted)] transition-colors duration-300 hover:border-[var(--tint-line)] hover:text-[var(--color-text)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Padding um pouco maior que o de card, como no formulário de
              Contato: a moldura de um card é apertada demais para um painel
              que ocupa a tela inteira. */}
          <div className="flex-1 overflow-y-auto p-[calc(var(--card-pad)*1.15)]">
            <h2
              id="project-modal-title"
              className="mb-[var(--stack-lg)] font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h3)',
                letterSpacing: '-0.015em',
              }}
            >
              {shown.title}
            </h2>

            {/* O respiro entre blocos vem do `gap`, não de margem em cada
                section: com margem, o último bloco somava a dele à distância
                até as tags e só aquele intervalo ficava maior. */}
            <div className="flex flex-col gap-[var(--stack-md)]">
              {DETAIL_BLOCKS.filter((block) => shown.detail?.[block]).map((block) => (
                <section key={block}>
                  {/* Losango + mono: mesma marcação das frentes de trabalho
                      em Skills, para os rótulos lerem como legenda e não
                      como título de seção. */}
                  <h3
                    className="mono mb-[var(--stack-xs)] flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: `rgb(${rgb})` }}
                  >
                    <span
                      className="h-1.5 w-1.5 rotate-45"
                      style={{ background: `rgb(${rgb})` }}
                      aria-hidden="true"
                    />
                    {t.portfolio.modal.labels[block]}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
                    {shown.detail[block]}
                  </p>
                </section>
              ))}
            </div>

            {/* Mais afastadas que os blocos entre si: as tags não são mais um
                bloco de texto, são o rodapé da leitura. */}
            <ul className="mt-[var(--stack-lg)] flex flex-wrap gap-2">
              {shown.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Mesmo recuo lateral do corpo, para os controles nascerem na
              coluna do texto. O padding vertical é menor: a barra é uma
              faixa de controle, não um bloco de conteúdo. */}
          <div className="flex flex-shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] px-[calc(var(--card-pad)*1.15)] py-[calc(var(--card-pad)*0.6)]">
            {/* -ml compensa o padding do primeiro botão: sem isso "Anterior"
                nasce recuado em relação ao texto logo acima. */}
            <div className="-ml-2.5 flex items-center gap-1">
              <button
                type="button"
                onClick={onPrev}
                className="flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-semibold text-[var(--color-text-muted)] transition-colors duration-300 hover:text-[var(--color-glow)]"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                {t.portfolio.modal.prev}
              </button>
              <button
                type="button"
                onClick={onNext}
                className="flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-semibold text-[var(--color-text-muted)] transition-colors duration-300 hover:text-[var(--color-glow)]"
              >
                {t.portfolio.modal.next}
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Largura cheia quando a barra quebra em duas linhas: solto à
                esquerda embaixo das setas, o botão pareceria desalinhado. */}
            <a href="#contact" className="btn-primary max-sm:w-full" onClick={handleContact}>
              {t.portfolio.modal.cta}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </>
      )}
    </dialog>
  );
}
