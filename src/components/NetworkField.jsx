import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

// NÃO ESTÁ EM USO: era o fundo do hero antes do Galaxy (WebGL). Fica aqui
// só para não se perder — o projeto não tem git. Pode apagar sem medo.

/**
 * Malha de nós conectados atrás do hero.
 * Cuidados de performance/acessibilidade:
 *  - escala por devicePixelRatio (não fica borrado em tela retina)
 *  - densidade proporcional à área (mobile não paga o custo do desktop)
 *  - pausa quando sai da viewport ou a aba fica em background
 *  - com prefers-reduced-motion desenha um único frame estático
 */
export default function NetworkField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let linkDistance = 130;
    let nodes = [];
    let frame = 0;
    let running = false;
    let visible = true;

    const pointer = { x: -9999, y: -9999, active: false };

    const seed = () => {
      // ~1 nó a cada 22k px² — mantém a densidade visual constante
      const count = Math.max(24, Math.min(72, Math.round((width * height) / 22000)));
      linkDistance = Math.min(150, Math.max(95, width / 9));

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.6 + 0.9,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seed();
      if (reduced) render(false);
    };

    function render(advance = true) {
      ctx.clearRect(0, 0, width, height);

      for (const node of nodes) {
        if (advance) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96,165,250,0.55)';
        ctx.fill();
      }

      const maxSq = linkDistance * linkDistance;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= maxSq) continue;

          const strength = 1 - Math.sqrt(distSq) / linkDistance;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${0.16 * strength})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Nós próximos do cursor se ligam a ele — a malha "reage"
      if (pointer.active) {
        const reach = linkDistance * 1.5;
        const reachSq = reach * reach;

        for (const node of nodes) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= reachSq) continue;

          const strength = 1 - Math.sqrt(distSq) / reach;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(34,211,238,${0.28 * strength})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    const loop = () => {
      render(true);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) start();
        else stop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    if (!reduced && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ opacity: 0.7 }}
    />
  );
}
