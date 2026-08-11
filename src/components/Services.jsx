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

/* Entrada: chega girando e assenta devagar. A cauda longa do power3.out é o
   que faz a letra parar em vez de travar no lugar. */
const CAROUSEL_TRANSITION = {
  type: 'tween',
  duration: 0.62,
  delay: 0,
  ease: 'power3.out',
  staggerChildren: 0.028,
};

/* Saída: acelerando (power2.in), e mais curta que a entrada. As duas se
   cruzam (ver `overlap`), então esta curva precisa tirar a palavra de cena
   enquanto a próxima já está subindo. */
const CAROUSEL_EXIT_TRANSITION = {
  type: 'tween',
  duration: 0.44,
  ease: 'power2.in',
  staggerChildren: 0.028,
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

        {/* A seção inteira é o carrossel: o texto fixo é o prefixo e a palavra
            rotaciona pelas frentes de trabalho, na mesma linha e em azul —
            sem fundo. `reserveWidth` fixa o espaço da maior palavra: sem
            isso a caixa animava de largura a cada troca e as palavras longas
            pulavam de linha, mudando a altura da seção a cada 2s.
            O nowrap do conteúdo fica no index.css (.services-rotator). */}
        <h2 className="service-anim services-rotator">
          <TextCarousel
            prefix={t.services.headline}
            texts={t.services.rotator}
            font={CAROUSEL_FONT}
            transition={CAROUSEL_TRANSITION}
            exitTransition={CAROUSEL_EXIT_TRANSITION}
            /* A entrada começa com 45% da saída cumprida: as duas palavras
               se cruzam dentro do recorte em vez de esperar uma pela
               outra — é isso que emenda o movimento. */
            overlap={0.45}
            travel={100}
            /* Giro de tambor: a que entra vem de -70° e a que sai continua
               até +70°, no mesmo sentido. */
            spin={70}
            perspective={620}
            /* Antes eram 2s para ~1,7s de animação — a palavra nunca
               chegava a ficar parada. Agora sobra mais de 2s de descanso. */
            intervalMs={3200}
            color="#60a5fa"
            prefixColor="var(--color-text)"
            badgeBackground="transparent"
            badgeRadius={0}
            badgePaddingX={0}
            /* Respiro vertical: o overflow: hidden do slot corta a barriga
               do "g" e do "Q" (Postgre, SQL) sem esta folga. */
            badgePaddingY={8}
            gap={16}
            reserveWidth
            splitBy="characters"
            staggerFrom="first"
          />
        </h2>
      </div>
    </section>
  );
}
