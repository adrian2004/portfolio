// Text Carousel — Originkit
// Originkit — defaults rewritten to match preview.
"use client";

import * as React from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

type FontStyle = React.CSSProperties;

type TransitionValue = {
  type?: string;
  duration?: number;
  delay?: number;
  ease?: string | number[];
  staggerChildren?: number;
};

type StaggerFrom = "first" | "last" | "center" | "random";
type SplitBy = "characters" | "words" | "lines";

type WordPart = {
  characters: string[];
  needsSpace: boolean;
};

type Props = {
  prefix?: string;
  texts?: string[];
  font?: FontStyle;
  color?: string;
  prefixColor?: string;
  badgeBackground?: string;
  badgePaddingX?: number;
  badgePaddingY?: number;
  badgeRadius?: number;
  gap?: number;

  /* Em vez de animar a largura a cada troca, reserva de uma vez a largura
     da maior palavra da lista. A caixa para de respirar e a contagem de
     linhas do bloco nunca muda — só as letras se movem. */
  reserveWidth?: boolean;

  splitBy?: SplitBy;
  staggerFrom?: StaggerFrom;

  auto?: boolean;

  transition?: TransitionValue;

  /* A saída pede tempo e curva próprios: com o mesmo easeOut da entrada, a
     palavra desacelera justamente na hora de ir embora. Sem isto, cai no
     `transition`. */
  exitTransition?: TransitionValue;

  /* Fração da saída já cumprida quando a entrada começa. 0 = uma depois da
     outra (a troca vira duas animações emendadas); ~0.5 = a nova palavra
     sobe enquanto a antiga ainda está subindo, e o giro lê como um
     movimento só. */
  overlap?: number;

  /* Curso de cada letra, em % da própria altura. */
  travel?: number;

  /* Graus de rotação em X no ponto mais distante. A letra que sai continua
     girando no mesmo sentido em que a que entra vem girando, então as duas
     leem como a face de um tambor passando. 0 = só translação. */
  spin?: number;

  /* Perspectiva do giro, em px. Menor = mais dramático. */
  perspective?: number;

  intervalMs?: number;
};

const mapEase = (ease: TransitionValue["ease"]): string => {
  if (typeof ease !== "string") return "power2.out";

  const easeMap: Record<string, string> = {
    linear: "none",
    easeIn: "power2.in",
    easeOut: "power2.out",
    easeInOut: "power2.inOut",
    circIn: "circ.in",
    circOut: "circ.out",
    circInOut: "circ.inOut",
    backIn: "back.in",
    backOut: "back.out(1.7)",
    backInOut: "back.inOut",
    anticipate: "back.out(1.7)",
  };

  return easeMap[ease] ?? ease;
};

const mapStaggerFrom = (
  staggerFrom: StaggerFrom
): "start" | "end" | "center" | "random" => {
  if (staggerFrom === "first") return "start";
  if (staggerFrom === "last") return "end";
  return staggerFrom;
};

const splitIntoCharacters = (text: string): string[] => {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
};

const buildElements = (text: string, splitBy: SplitBy): WordPart[] => {
  if (splitBy === "characters") {
    const words = text.split(" ");
    return words.map((word, i) => ({
      characters: splitIntoCharacters(word),
      needsSpace: i !== words.length - 1,
    }));
  }

  if (splitBy === "words") {
    return text.split(" ").map((word, i, arr) => ({
      characters: [word],
      needsSpace: i !== arr.length - 1,
    }));
  }

  return text.split("\n").map((line, i, arr) => ({
    characters: [line],
    needsSpace: i !== arr.length - 1,
  }));
};

/* As letras de uma palavra, já divididas. Serve tanto para a camada que
   entra quanto para a que sai — a única diferença é o prefixo da key. */
function Letters({
  elements,
  keyPrefix,
}: {
  elements: WordPart[];
  keyPrefix: string;
}) {
  return (
    <>
      {elements.map((wordObj, wordIndex) => (
        <span key={`${keyPrefix}-${wordIndex}`} style={{ display: "inline-flex" }}>
          {wordObj.characters.map((char, charIndex) => (
            <span
              key={`${keyPrefix}-${wordIndex}-${charIndex}`}
              className="char"
              style={{
                display: "inline-block",
                willChange: "transform, opacity",
              }}
            >
              {char === " " ? " " : char}
            </span>
          ))}
          {wordObj.needsSpace ? (
            <span style={{ whiteSpace: "pre" }}> </span>
          ) : null}
        </span>
      ))}
    </>
  );
}

export default function RotatingText({
  prefix = "Text",
  texts = ["components!", "interfaces!", "experiences!"],
  font = {
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: "120px",
    fontWeight: 600,
    letterSpacing: "0em",
    lineHeight: "1.1em",
    textAlign: "left",
  },
  color = "#ffffff",
  prefixColor = "#E8E8E8",
  badgeBackground = "#F9731A",
  badgePaddingX = 16,
  badgePaddingY = 4,
  badgeRadius = 12,
  gap = 12,
  reserveWidth = false,

  splitBy = "characters",
  staggerFrom = "first",

  auto = true,

  transition = {
    type: "tween",
    duration: 0.45,
    delay: 0,
    ease: "easeOut",
    staggerChildren: 0.03,
  },
  exitTransition,
  overlap = 0,
  travel = 120,
  spin = 0,
  perspective = 600,
  intervalMs = 2000,
}: Props) {
  /* Memoizado porque entra no array de dependências dos efeitos: um array
     novo a cada render remontaria o ResizeObserver da largura reservada. */
  const safeTexts = useMemo(
    () =>
      texts && texts.length > 0
        ? texts
        : ["components", "animation", "carousel"],
    [texts]
  );

  /* As duas palavras vivem no mesmo estado, e é isso que permite o giro:
     elas entram no DOM no mesmo render, então uma única timeline move as
     duas ao mesmo tempo. Antes a saída rodava sozinha e só no seu
     onComplete o texto era trocado — a entrada começava do zero depois de
     a saída ter acabado, e a emenda aparecia. */
  const [slots, setSlots] = useState<{ current: number; exiting: number | null }>(
    { current: 0, exiting: null }
  );
  const { current: currentTextIndex, exiting: exitingTextIndex } = slots;

  const contentRef = useRef<HTMLSpanElement>(null);
  const exitingRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const isAnimating = useRef(false);
  const isFirstRender = useRef(true);
  const hasSizedBadge = useRef(false);

  const elements = useMemo(
    () => buildElements(safeTexts[currentTextIndex] ?? "", splitBy),
    [safeTexts, currentTextIndex, splitBy]
  );

  const exitingElements = useMemo(
    () =>
      exitingTextIndex === null
        ? null
        : buildElements(safeTexts[exitingTextIndex] ?? "", splitBy),
    [safeTexts, exitingTextIndex, splitBy]
  );

  useEffect(() => {
    if (currentTextIndex > safeTexts.length - 1) {
      setSlots({ current: 0, exiting: null });
    }
  }, [safeTexts.length, currentTextIndex]);

  /* O intervalo só troca o estado. Quem anima é o layout effect abaixo,
     depois de as duas palavras estarem no DOM. */
  useEffect(() => {
    if (!auto || safeTexts.length <= 1) return;

    const intervalId = window.setInterval(() => {
      if (isAnimating.current) return;

      setSlots(({ current }) => ({
        current: current >= safeTexts.length - 1 ? 0 : current + 1,
        exiting: current,
      }));
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [auto, safeTexts.length, intervalMs]);

  /* Dependências de propósito sem `exitingTextIndex`: o onComplete zera a
     camada de saída, e se ela estivesse aqui o efeito rodaria de novo e
     reanimaria a palavra que já assentou. A camada é lida pela ref. */
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const enterChars = content.querySelectorAll<HTMLElement>(".char");
    if (enterChars.length === 0) {
      /* Sem letras não há animação, mas a camada nasce invisível (ver o
         `opacity: 0` no JSX): sem revelar aqui, o texto nunca apareceria. */
      gsap.set(content, { opacity: 1 });
      isAnimating.current = false;
      return;
    }

    const exitChars =
      exitingRef.current?.querySelectorAll<HTMLElement>(".char") ?? null;

    gsap.killTweensOf(enterChars);
    if (exitChars) gsap.killTweensOf(exitChars);

    /* Estado inicial das letras que entram. A camada em volta já nasce com
       opacity: 0 pelo JSX, então este `set` não corre contra a pintura: mesmo
       que o navegador pinte o commit antes deste efeito rodar, não há nada
       visível para piscar. Depender só do timing do layout effect foi o que
       falhou no build de produção. */
    gsap.set(enterChars, {
      yPercent: travel,
      rotationX: -spin,
      transformPerspective: perspective,
      opacity: 0,
    });
    gsap.set(content, { opacity: 1 });

    const enterDuration = transition.duration ?? 0.45;
    const enterStagger = transition.staggerChildren ?? 0.03;
    const enterEase = mapEase(transition.ease);

    const exit = exitTransition ?? transition;
    const exitDuration = exit.duration ?? enterDuration;
    const exitStagger = exit.staggerChildren ?? enterStagger;
    const exitEase = mapEase(exit.ease ?? transition.ease);

    const delay = isFirstRender.current ? (transition.delay ?? 0) : 0;
    isFirstRender.current = false;
    isAnimating.current = true;

    const timeline = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
        /* Zera o transform da palavra que assentou. Deixar a matriz 3D
           (mesmo em rotationX: 0) mantém a letra em camada própria, fora do
           antialias de subpixel, e o texto parado fica mais mole que o
           prefixo ao lado. */
        gsap.set(enterChars, { clearProps: "transform" });
        /* Solta a camada que saiu: fora do fluxo ela não ocupa espaço, mas
           continua no DOM e nas buscas por `.char`. */
        setSlots((slot) =>
          slot.exiting === null ? slot : { ...slot, exiting: null }
        );
      },
    });

    if (exitChars && exitChars.length > 0) {
      timeline.to(
        exitChars,
        {
          yPercent: -travel,
          /* Sai girando para o mesmo lado de onde a outra vem: a que entra
             vai de -spin a 0, a que sai vai de 0 a +spin. Somadas, é uma
             volta só, contínua, atravessando o recorte. */
          rotationX: spin,
          transformPerspective: perspective,
          opacity: 0,
          duration: exitDuration,
          ease: exitEase,
          stagger: { each: exitStagger, from: mapStaggerFrom(staggerFrom) },
        },
        0
      );
    }

    /* `to`, não `fromTo`: o estado inicial já foi aplicado pelo gsap.set
       acima e um tween `to` lê o ponto de partida do alvo só quando começa
       de fato — é o que mantém a letra escondida até a sua vez. */
    timeline.to(
      enterChars,
      {
        yPercent: 0,
        rotationX: 0,
        transformPerspective: perspective,
        opacity: 1,
        duration: enterDuration,
        ease: enterEase,
        stagger: { each: enterStagger, from: mapStaggerFrom(staggerFrom) },
      },
      /* Aqui está o giro: a entrada não espera a saída acabar, ela entra no
         meio dela. Com as duas letras cruzando dentro do recorte, o olho lê
         uma volta contínua em vez de duas animações emendadas. */
      delay + (exitChars ? exitDuration * overlap : 0)
    );

    return () => {
      timeline.kill();
    };
  }, [
    currentTextIndex,
    elements,
    staggerFrom,
    transition,
    exitTransition,
    overlap,
    travel,
    spin,
    perspective,
  ]);

  /* Largura reservada: mede todas as palavras de uma vez (o medidor está no
     DOM, escondido, herdando a mesma fonte) e fixa a maior. */
  useLayoutEffect(() => {
    if (!reserveWidth) return;

    const badge = badgeRef.current;
    const measure = measureRef.current;
    if (!badge || !measure) return;

    const apply = () => {
      const widths = Array.from(measure.children, (child) =>
        Math.ceil((child as HTMLElement).getBoundingClientRect().width)
      );
      if (widths.length === 0) return;
      /* +1px de folga: o slot recorta (overflow: hidden) e o antialias da
         última letra raspa a borda quando a medida fecha exata. */
      gsap.set(badge, { width: Math.max(...widths) + badgePaddingX * 2 + 1 });
    };

    apply();

    /* Observa cada palavra, não o medidor: o font-size do consumidor é
       clamp()/vw, então a medida precisa acompanhar o resize da janela. */
    const observer = new ResizeObserver(apply);
    Array.from(measure.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [reserveWidth, badgePaddingX, safeTexts]);

  useLayoutEffect(() => {
    if (reserveWidth) return;

    const badge = badgeRef.current;
    const content = contentRef.current;
    if (!badge || !content) return;

    const nextWidth = content.scrollWidth + badgePaddingX * 2;
    const duration = transition.duration ?? 0.45;
    const ease = mapEase(transition.ease);

    gsap.killTweensOf(badge);

    if (!hasSizedBadge.current) {
      hasSizedBadge.current = true;
      gsap.set(badge, { width: nextWidth });
      return;
    }

    gsap.to(badge, {
      width: nextWidth,
      duration,
      ease,
    });
  }, [currentTextIndex, elements, badgePaddingX, transition, reserveWidth]);

  const textAlign =
    (font.textAlign as React.CSSProperties["textAlign"]) ?? "left";
  const justifyContent =
    textAlign === "center"
      ? "center"
      : textAlign === "right" || textAlign === "end"
        ? "flex-end"
        : "flex-start";

  return (
    <span
      style={{
        ...font,
        display: "flex",
        width: "100%",
        alignItems: "center",
        justifyContent,
        flexWrap: "wrap",
        gap,
        textAlign,
        position: "relative",
      }}
    >
      {prefix ? (
        <span style={{ color: prefixColor, whiteSpace: "pre" }}>
          {prefix}
        </span>
      ) : null}

      <span
        ref={badgeRef}
        style={{
          display: "inline-flex",
          alignItems: "center",
          /* Com largura reservada a caixa é mais larga que a palavra: centrar
             faria cada troca deslocar o texto na horizontal. */
          justifyContent: reserveWidth ? "flex-start" : "center",
          position: "relative",
          overflow: "hidden",
          verticalAlign: "bottom",
          backgroundColor: badgeBackground,
          color,
          borderRadius: badgeRadius,
          paddingTop: badgePaddingY,
          paddingBottom: badgePaddingY,
          paddingLeft: badgePaddingX,
          paddingRight: badgePaddingX,
          boxSizing: "border-box",
          /* A largura vem do GSAP; sem isto o flex encolheria a caixa
             quando a palavra fosse maior que a linha, em vez de quebrar. */
          flexShrink: 0,
          maxWidth: "100%",
        }}
      >
        <span
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            borderWidth: 0,
          }}
        >
          {prefix ? `${prefix} ` : ""}
          {safeTexts[currentTextIndex]}
        </span>

        {/* Camada que sai: fora do fluxo, sobreposta à que entra. É o que
            mantém a altura da caixa estável durante o cruzamento — se as
            duas estivessem no fluxo, o slot dobraria de altura. */}
        {exitingElements ? (
          <span
            ref={exitingRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: badgePaddingX,
              top: badgePaddingY,
              display: "inline-flex",
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            <Letters
              elements={exitingElements}
              keyPrefix={`exit-${exitingTextIndex}`}
            />
          </span>
        ) : null}

        {/* `key` por palavra de propósito: força um nó novo a cada troca, e com
            isso o React reaplica o `opacity: 0` abaixo na criação do elemento.
            Sem a key o React reusaria o span, veria a mesma prop de estilo e
            não escreveria nada — o elemento ficaria com o opacity: 1 que o
            GSAP deixou no ciclo anterior, e a proteção não existiria.

            Medido no build de produção: a palavra que entra chega a ser
            pintada em repouso e opaca por 1-2 quadros antes deste efeito
            rodar, sobreposta à que está saindo. Nascendo invisível, esse
            quadro não mostra nada em vez de mostrar as duas palavras. */}
        <span
          key={currentTextIndex}
          ref={contentRef}
          aria-hidden="true"
          style={{
            display: "inline-flex",
            flexWrap: splitBy === "lines" ? "nowrap" : "wrap",
            flexDirection: splitBy === "lines" ? "column" : "row",
            whiteSpace: "nowrap",
            position: "relative",
            opacity: 0,
          }}
        >
          <Letters elements={elements} keyPrefix={`${currentTextIndex}`} />
        </span>
      </span>

      {/* Medidor: fora do fluxo e invisível, existe só para o layout effect
          ler a largura de cada palavra na fonte real. Fica fora do slot de
          propósito (dentro, seu bloco contêiner seria justamente a caixa
          cuja largura ele define) e por último de propósito, para não virar
          o :first-child que a folha de estilo usa para achar o prefixo. */}
      {reserveWidth ? (
        <span
          ref={measureRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            visibility: "hidden",
            pointerEvents: "none",
          }}
        >
          {safeTexts.map((text, index) => (
            <span
              key={`measure-${index}`}
              style={{
                display: "block",
                width: "max-content",
                whiteSpace: "nowrap",
              }}
            >
              {text}
            </span>
          ))}
        </span>
      ) : null}
    </span>
  );
}
