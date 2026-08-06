import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion, usePrefersReducedMotion } from '../hooks/useScrollAnimation';
import { SOCIALS } from '../data/profile';
import { SOCIAL_ICONS } from './socialIcons';
import FoldText from './FoldText';
import Galaxy from './Galaxy';

// Stack em destaque — elemento de design, não conteúdo editável
const STACK = ['Linux', 'Oracle Cloud', 'Kubernetes', 'SIEM / SOC'];

// Ritmo da dobra do nome (segundos). O stagger também alimenta o delay
// acumulado entre as palavras, então mexer aqui mantém tudo em compasso.
const NAME_STAGGER = 0.1;
const NAME_DURATION = 1.6;

/* Arrays fora do componente de propósito: o Galaxy tem `focal` e `rotation`
   no array de dependências do efeito que cria o contexto WebGL. Literais
   inline seriam recriados a cada render (troca de idioma, por exemplo) e
   derrubariam/recriariam o contexto junto. */
const GALAXY_FOCAL = [0.5, 0.5];
const GALAXY_ROTATION = [1.0, 0.0];

/** Cantos em colchete — dá leitura de "painel técnico" à moldura da foto. */
function CornerBrackets() {
  const base =
    'pointer-events-none absolute h-7 w-7 border-[var(--color-glow)] opacity-70';
  return (
    <>
      <span className={`${base} -left-px -top-px rounded-tl-[26px] border-l-2 border-t-2`} />
      <span className={`${base} -right-px -top-px rounded-tr-[26px] border-r-2 border-t-2`} />
      <span className={`${base} -bottom-px -left-px rounded-bl-[26px] border-b-2 border-l-2`} />
      <span className={`${base} -bottom-px -right-px rounded-br-[26px] border-b-2 border-r-2`} />
    </>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const rootRef = useRef(null);

  /* Uma instância de FoldText por palavra — assim a quebra de linha no
     mobile só acontece entre palavras, nunca no meio de uma. O delay
     acumulado emenda as cascatas: o nome desdobra letra a letra, de
     ponta a ponta, como se fosse uma instância só. */
  const nameWords = useMemo(() => {
    let letters = 0;
    return t.hero.name.split(' ').map((word) => {
      const delay = letters * NAME_STAGGER;
      letters += word.length;
      return { word, delay };
    });
  }, [t.hero.name]);

  /* O Galaxy é um shader full-screen: só desenha enquanto o hero está na
     tela. Fora dela não há o que ver — e a GPU agradece. */
  const [galaxyPaused, setGalaxyPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  /* Movimento reduzido baixa a intensidade, mas NÃO congela o fundo: com
     `disableAnimation` o uTime do shader para em 0 e o campo vira uma
     imagem estática — quem tem "efeitos de animação" desligados no sistema
     nunca via a animação. O que fica de fora é a repulsão pelo mouse, que
     é a parte que mais incomoda quem pediu menos movimento. */
  const galaxyMotion = reduceMotion
    ? { starSpeed: 0.2, speed: 0.4, rotationSpeed: 0.02, twinkleIntensity: 0.18 }
    : { starSpeed: 0.6, speed: 1, rotationSpeed: 0.08, twinkleIntensity: 0.5 };

  useEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setGalaxyPaused(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    /* Movimento reduzido encolhe a amplitude do deslize; antes o efeito
       saía aqui e a entrada inteira do hero simplesmente não acontecia. */
    const amp = prefersReducedMotion() ? 0.35 : 1;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        '.hero-anim',
        { opacity: 0, y: 28 * amp },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.11 }
      )
        .fromTo(
          '.hero-visual',
          { opacity: 0, scale: 1 - 0.06 * amp, x: 40 * amp },
          { opacity: 1, scale: 1, x: 0, duration: 1.1 },
          '-=0.7'
        )
        .fromTo(
          '.hero-social',
          { opacity: 0, y: 12 * amp },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          '-=0.5'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Campo de estrelas em WebGL — o fundo do hero */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Galaxy
          focal={GALAXY_FOCAL}
          rotation={GALAXY_ROTATION}
          density={0.5}
          glowIntensity={0.12}
          /* O spread baixo joga todas as estrelas na mesma família: as de
             saturação natural mais baixa saem brancas/cinza-azuladas, as
             mais altas, azuis — nada de verde/amarelo/roxo. O 204 é o
             deslocamento que centra a faixa resultante (211°–229°) em
             ~218°, o matiz do --color-primary (#3b82f6). */
          hueShift={204}
          hueSpread={0.15}
          saturation={1}
          starSpeed={galaxyMotion.starSpeed}
          speed={galaxyMotion.speed}
          rotationSpeed={galaxyMotion.rotationSpeed}
          twinkleIntensity={galaxyMotion.twinkleIntensity}
          mouseInteraction={!reduceMotion}
          mouseRepulsion
          repulsionStrength={1.2}
          paused={galaxyPaused}
          trackWindowPointer
          transparent
          style={{ opacity: 0.7 }}
        />
      </div>

      {/* Grade mascarada + halo radial: profundidade sem competir com o texto */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 62% 45%, rgba(59,130,246,0.10) 0%, transparent 70%)',
        }}
      />
      {/* Fade para a próxima seção — corta o "corte seco" entre blocos */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-card))' }}
      />

      <div className="shell hero-pad relative z-10">
        <div className="split items-center lg:grid-cols-[1.05fr_0.95fr]">
          {/* ── Texto ── */}
          <div>
            <p className="hero-anim section-label">{t.hero.greeting}</p>

            {/* O nome não entra no stagger `.hero-anim`: quem faz a entrada dele
                é o FoldText (uma dobra 3D por letra, no load da página). */}
            <h1
              className="mb-[var(--stack-xs)] font-black"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-hero)',
                letterSpacing: '-0.045em',
                lineHeight: 0.95,
              }}
            >
              <span className="hero-name">
                {nameWords.map(({ word, delay }, index) => (
                  <FoldText
                    key={`${word}-${index}`}
                    text={word}
                    splitBy="char"
                    hinge="top"
                    trigger="mount"
                    duration={NAME_DURATION}
                    stagger={NAME_STAGGER}
                    delay={delay}
                    ease="power1.out"
                    perspective={800}
                    creaseShading={0.45}
                    fontSize="inherit"
                    fontWeight="inherit"
                    color="inherit"
                  />
                ))}
              </span>
            </h1>

            <p
              className="hero-anim mb-[var(--stack-sm)] font-semibold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-role)',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
              }}
            >
              <span className="text-[var(--color-text-soft)]">{t.hero.title}</span>{' '}
              <span className="text-[var(--color-primary)]">{t.hero.titleHighlight}</span>
            </p>

            <p className="hero-anim lead mb-[var(--stack-md)] max-w-lg">{t.hero.description}</p>

            <div className="hero-anim mb-[var(--stack-md)] flex flex-wrap gap-3">
              <a href="#about" className="btn-primary" id="hero-cta-about">
                {t.hero.cta_about}
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="btn-outline" id="hero-cta-contact">
                {t.hero.cta_contact}
              </a>
            </div>

            {/* Stack em mono — reforça o perfil técnico sem virar mais um card */}
            <ul className="hero-anim mb-[var(--stack-sm)] flex flex-wrap items-center gap-x-4 gap-y-2">
              {STACK.map((item, index) => (
                <li key={item} className="flex items-center gap-4">
                  {index > 0 && (
                    <span className="h-3 w-px bg-[var(--color-border-strong)]" aria-hidden="true" />
                  )}
                  <span className="mono text-xs uppercase tracking-[0.16em] text-[var(--color-text-dim)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              {SOCIALS.map(({ id, href, label }) => {
                const Icon = SOCIAL_ICONS[id];
                const external = href.startsWith('http');
                return (
                  <a
                    key={id}
                    href={href}
                    aria-label={label}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="hero-social flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-[var(--tint-1)] hover:text-[var(--color-primary)]"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Visual ── */}
          <div className="hero-visual flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[26rem]">
              {/* Halo */}
              <div
                className="animate-pulse-glow absolute -inset-8 rounded-[3rem] blur-2xl"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle at 50% 40%, rgba(59,130,246,0.28) 0%, transparent 68%)',
                }}
              />

              <div className="frame-gradient relative shadow-[var(--shadow-md)]">
                <div
                  className="relative overflow-hidden rounded-[25px]"
                  style={{ background: 'var(--bg-elevated)' }}
                >
                  <img
                    src="/photo.jpg"
                    alt="Foto profissional"
                    width="416"
                    height="500"
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[5/6] w-full object-cover"
                  />
                </div>

                <CornerBrackets />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="animate-float absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[var(--color-text-dim)] transition-colors hover:text-[var(--color-primary)] md:flex"
      >
        <span className="mono text-[0.65rem] uppercase tracking-[0.2em]">{t.hero.scroll}</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
