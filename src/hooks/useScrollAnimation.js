import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** Leitura pontual — para guardas dentro de efeitos. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches;
}

/** Versão reativa — re-renderiza se o usuário mudar a preferência do sistema. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Revela os elementos que casam com `selector` ao entrar na viewport.
 *
 * Movimento reduzido encurta o deslocamento e a duração, mas continua
 * animando: antes o hook saía direto e, para quem tem "efeitos de
 * animação" desligados no sistema, o site inteiro aparecia sem transição
 * nenhuma. Some o deslize longo, fica o fade curto.
 */
export function useFadeInUp(selector, options = {}) {
  const containerRef = useRef(null);
  const { duration = 0.9, stagger = 0.12, start = 'top 85%', y = 32 } = options;

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const activeY = reduced ? y * 0.35 : y;
    const activeDuration = reduced ? duration * 0.7 : duration;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector,
        { opacity: 0, y: activeY },
        {
          opacity: 1,
          y: 0,
          duration: activeDuration,
          stagger,
          // power2 no lugar do power3: desacelera de forma mais uniforme,
          // o mesmo critério usado na dobra do nome.
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [selector, duration, stagger, start, y]);

  return containerRef;
}

/** Contador animado. Com movimento reduzido, conta mais rápido. */
export function useCountUp(ref, end, duration = 2) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const numericEnd = parseFloat(String(end).replace(/[^0-9.]/g, ''));
    const suffix = String(end).replace(/[0-9.]/g, '');

    if (!Number.isFinite(numericEnd)) return;

    const obj = { val: 0 };
    const decimals = Number.isInteger(numericEnd) ? 0 : 1;

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: numericEnd,
        duration: prefersReducedMotion() ? duration * 0.5 : duration,
        ease: 'power2.out',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        onUpdate: () => {
          node.textContent = obj.val.toFixed(decimals) + suffix;
        },
      });
    });

    return () => ctx.revert();
  }, [ref, end, duration]);
}

/**
 * Qual seção está cruzando o meio da viewport.
 * Só uma pode conter a linha do meio, então não há empate a resolver.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

/**
 * Barra de progresso da leitura.
 * Escreve o transform direto no nó em vez de guardar em state — senão o
 * header inteiro re-renderizaria a cada frame de scroll.
 */
export function useScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const node = barRef.current;
      if (!node) return;

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      node.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return barRef;
}
