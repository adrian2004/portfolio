import { useLanguage } from '../context/LanguageContext';
import { useFadeInUp } from '../hooks/useScrollAnimation';
import TextCarousel from './TextCarousel';

/* Fora do componente de propósito: `font` e `transition` entram no array de
   dependências dos efeitos do TextCarousel. Literais inline seriam objetos
   novos a cada render e reiniciariam o intervalo de rotação. */
const CAROUSEL_FONT = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-h2)',
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.05,
  textAlign: 'left',
};

const CAROUSEL_TRANSITION = {
  type: 'tween',
  duration: 0.5,
  delay: 0,
  ease: 'easeOut',
  staggerChildren: 0.03,
};

export default function Services() {
  const { t } = useLanguage();
  const sectionRef = useFadeInUp('.service-anim', { stagger: 0.14 });

  return (
    <section id="services" style={{ background: 'var(--bg-card)' }}>
      {/* Sem `max-w-4xl`: aquele limite estreitava o shell para 56rem e o
          `margin-inline: auto` centralizava o bloco, então esta era a única
          seção cujo texto começava recuado em relação às outras. */}
      <div className="shell" ref={sectionRef}>
        <p className="service-anim section-label">{t.services.section_label}</p>

        {/* A seção inteira é o carrossel: o texto fixo é o prefixo e o badge
            rotaciona pelas frentes de trabalho. O degradê do badge e o
            nowrap do conteúdo ficam no index.css (.services-rotator) — o
            componente escreve tudo em style inline. */}
        <h2 className="service-anim services-rotator">
          <TextCarousel
            prefix={t.services.headline}
            texts={t.services.rotator}
            font={CAROUSEL_FONT}
            transition={CAROUSEL_TRANSITION}
            color="var(--bg-primary)"
            prefixColor="var(--color-text)"
            badgeBackground="transparent"
            badgeRadius={14}
            badgePaddingX={20}
            badgePaddingY={6}
            gap={14}
            splitBy="characters"
            staggerFrom="first"
          />
        </h2>
      </div>
    </section>
  );
}
