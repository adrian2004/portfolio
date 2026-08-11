import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { prefersReducedMotion } from './useScrollAnimation';

gsap.registerPlugin(ScrollToPlugin);

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const maxScroll = () =>
  Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

/** Altura do header + respiro, lida do mesmo token que o CSS usa. */
function anchorOffset() {
  const styles = getComputedStyle(document.documentElement);
  const rootFont = parseFloat(styles.fontSize) || 16;
  const navRem = parseFloat(styles.getPropertyValue('--nav-h')) || 4.5;
  return navRem * rootFont + 24;
}

/**
 * Rolagem suave da página inteira, com GSAP.
 *
 * Duas partes:
 *  - roda do mouse: em vez de saltar, a posição alvo é interpolada. Só em
 *    ponteiro fino — touch já tem inércia nativa e ficaria brigando.
 *  - âncoras (#secao): clique animado com easing, no lugar do salto do
 *    navegador. Cobre navbar, CTAs do hero, rodapé e "voltar ao topo".
 *
 * Usa scroll real da janela (não transform num wrapper), então sticky,
 * barra de rolagem, ScrollTrigger e teclado continuam funcionando.
 *
 * Nota: o ScrollSmoother do GSAP (o plugin oficial pra isso) é do clube
 * pago; este é o equivalente possível com o pacote livre — ScrollToPlugin
 * mais interpolação da roda.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    // Movimento reduzido encurta a transição em vez de desligá-la.
    const wheelDuration = reduced ? 0.5 : 0.9;
    const anchorDuration = reduced ? 0.7 : 1.15;

    let target = window.scrollY;

    const onWheel = (event) => {
      // Ctrl+roda é zoom do navegador; não é rolagem.
      if (event.ctrlKey) return;
      // Escotilha pra qualquer coisa que precise da rolagem nativa dela.
      if (event.target.closest?.('[data-scroll-native]')) return;

      event.preventDefault();

      // Passou pela escotilha com um modal aberto: a roda está fora do
      // painel, ou seja, sobre o véu. Ali ela não faz nada — sem isto a
      // página rolaria atrás do modal enquanto ele está na frente.
      if (document.querySelector('dialog[open]')) return;

      // deltaMode 1 = linhas, 2 = páginas. Sem isso, mouses que reportam
      // em linhas (comum no Windows) rolariam 1px por clique da roda.
      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;

      target = clamp(target + delta, 0, maxScroll());

      gsap.to(window, {
        scrollTo: { y: target, autoKill: false },
        duration: wheelDuration,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest?.('a[href^="#"]');
      // O skip-link fica de fora: ele precisa do salto nativo pra mover o
      // foco do teclado junto, que é a razão de existir dele.
      if (!link || link.classList.contains('skip-link')) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const section = document.querySelector(hash);
      if (!section) return;

      event.preventDefault();

      target = clamp(
        window.scrollY + section.getBoundingClientRect().top - anchorOffset(),
        0,
        maxScroll()
      );

      gsap.to(window, {
        scrollTo: { y: target, autoKill: true },
        duration: anchorDuration,
        ease: 'power2.inOut',
        overwrite: 'auto',
        // replaceState em vez de pushState: o botão voltar continua saindo
        // da página em vez de desfazer cada clique do menu.
        onComplete: () => window.history.replaceState(null, '', hash),
      });
    };

    // Teclado, arrasto da barra e toque não passam pela roda — quando o
    // scroll vem de fora, o alvo precisa reencontrar a posição real.
    const onScroll = () => {
      if (!gsap.isTweening(window)) target = window.scrollY;
    };

    const onResize = () => {
      target = clamp(window.scrollY, 0, maxScroll());
    };

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (finePointer) window.addEventListener('wheel', onWheel, { passive: false });

    document.addEventListener('click', onAnchorClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      if (finePointer) window.removeEventListener('wheel', onWheel);
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      gsap.killTweensOf(window);
    };
  }, []);
}
