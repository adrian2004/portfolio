/**
 * Esquemas dos banners do portfólio — um desenho por projeto, resolvido pelo
 * `id` do translations.js. Antes os 8 cards tinham o mesmo banner (grade +
 * ícone), trocando só a cor; aqui cada um mostra a topologia do que foi feito.
 *
 * Convenções que mantêm os 8 parecendo do mesmo conjunto:
 * - Todos desenham no mesmo viewBox 240x96, então a espessura de traço e a
 *   escala são idênticas em qualquer card.
 * - Nenhuma cor literal: tudo sai do `rgb` do acento do projeto, variando só
 *   a opacidade (ver `tones`).
 * - Texto só em sigla técnica (WAL, ZBX, K8S, CIS, $). Rótulo em palavra
 *   precisaria entrar no translations.js e ser traduzido nos dois idiomas.
 */

const VIEW_BOX = '0 0 240 96';

const tones = (rgb) => ({
  strong: `rgba(${rgb},0.92)`,
  mid: `rgba(${rgb},0.5)`,
  dim: `rgba(${rgb},0.26)`,
  panel: `rgba(${rgb},0.09)`,
});

/* 9px no viewBox de 240 dá ~11px na tela: abaixo disso a sigla desaparece
   contra o fundo do banner. */
const LABEL = {
  fontFamily: 'var(--font-mono)',
  fontSize: 9,
  letterSpacing: 1.2,
};

/* Cilindro de banco: reaproveitado pelos dois projetos de PostgreSQL. */
function Cylinder({ cx, top, height, rx, ry, stroke, fill }) {
  const bottom = top + height;
  return (
    <g stroke={stroke} fill="none" strokeWidth="1.4">
      <path
        d={`M${cx - rx},${top} v${height} a${rx},${ry} 0 0 0 ${rx * 2},0 v-${height}`}
        fill={fill}
      />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={fill} />
      <path d={`M${cx - rx},${(top + bottom) / 2} a${rx},${ry} 0 0 0 ${rx * 2},0`} />
    </g>
  );
}

/* Primário → standby: o fluxo de WAL vai, e o arco tracejado de volta é a
   promoção do standby. */
function Replication({ rgb }) {
  const c = tones(rgb);
  return (
    <>
      <rect x="20" y="14" width="66" height="44" rx="10" fill={c.panel} stroke={c.mid} />
      <rect x="154" y="14" width="66" height="44" rx="10" fill={c.panel} stroke={c.dim} />
      <Cylinder cx={53} top={26} height={16} rx={13} ry={4.5} stroke={c.strong} fill="none" />
      <Cylinder cx={187} top={26} height={16} rx={13} ry={4.5} stroke={c.mid} fill="none" />

      <text x="120" y="24" fill={c.strong} textAnchor="middle" style={LABEL}>
        WAL
      </text>
      <line
        x1="92"
        y1="36"
        x2="142"
        y2="36"
        stroke={c.strong}
        strokeWidth="1.6"
        strokeDasharray="7 5"
      />
      <path d="M142 31 l8 5 -8 5 z" fill={c.strong} />

      <path
        d="M187 64 C187 80 53 80 53 66"
        stroke={c.dim}
        strokeWidth="1.4"
        strokeDasharray="4 4"
        fill="none"
      />
      <path d="M48 68 l5 -7 5 7 z" fill={c.dim} />
      <text x="120" y="92" fill={c.mid} textAnchor="middle" style={LABEL}>
        FAILOVER
      </text>
    </>
  );
}

/* Ativos → coletor → painel: a stack de monitoramento em três tempos. */
function Monitoring({ rgb }) {
  const c = tones(rgb);
  const assets = [22, 44, 66];
  return (
    <>
      {assets.map((y) => (
        <g key={y}>
          <rect x="12" y={y} width="16" height="13" rx="3" fill={c.panel} stroke={c.mid} />
          <path
            d={`M28 ${y + 6.5} C46 ${y + 6.5} 46 46 62 46`}
            stroke={c.dim}
            strokeWidth="1.2"
            fill="none"
          />
        </g>
      ))}
      <text x="20" y="92" fill={c.strong} textAnchor="middle" style={LABEL}>
        60+
      </text>

      <rect x="62" y="26" width="58" height="40" rx="9" fill={c.panel} stroke={c.strong} />
      <text x="91" y="49" fill={c.strong} textAnchor="middle" style={LABEL}>
        ZBX
      </text>

      <path d="M120 46 h14" stroke={c.dim} strokeWidth="1.2" />
      <rect x="134" y="20" width="94" height="56" rx="7" fill={c.panel} stroke={c.dim} />
      <line x1="142" y1="38" x2="220" y2="38" stroke={c.dim} strokeDasharray="3 4" />
      <polyline
        points="142,64 155,56 168,60 181,42 194,50 207,32 220,36"
        fill="none"
        stroke={c.strong}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="220" cy="36" r="2.6" fill={c.strong} />
    </>
  );
}

/* Agentes → correlação → alerta, da esquerda para a direita. A primeira
   versão espalhava agentes nos dois lados e as curvas se cruzavam no centro:
   virava um laço sem hierarquia, sem dizer para onde o evento vai. */
function Siem({ rgb }) {
  const c = tones(rgb);
  const agents = [18, 47, 76];
  return (
    <>
      {agents.map((y) => (
        <g key={y}>
          <circle cx="16" cy={y} r="3.6" fill={c.mid} />
          <path
            d={`M22 ${y} C56 ${y} 62 47 92 47`}
            stroke={c.dim}
            strokeWidth="1.3"
            fill="none"
          />
        </g>
      ))}

      {/* Núcleo de correlação: anéis de radar */}
      <circle cx="120" cy="47" r="24" fill={c.panel} stroke={c.mid} strokeWidth="1.3" />
      <circle cx="120" cy="47" r="14" fill="none" stroke={c.dim} strokeWidth="1.2" />
      <circle cx="120" cy="47" r="4" fill={c.strong} />
      <path
        d="M120 23 A24 24 0 0 1 144 47"
        stroke={c.strong}
        strokeWidth="1.9"
        fill="none"
        strokeLinecap="round"
      />

      {/* Saída: o evento correlacionado vira alerta */}
      <line
        x1="150"
        y1="47"
        x2="176"
        y2="47"
        stroke={c.strong}
        strokeWidth="1.6"
        strokeDasharray="6 4"
      />
      <path d="M176 42 l8 5 -8 5 z" fill={c.strong} />
      <path
        d="M206 30 l16 27 h-32 z"
        fill={`rgba(${rgb},0.14)`}
        stroke={c.strong}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="206" y1="40" x2="206" y2="48" stroke={c.strong} strokeWidth="1.6" />
      <circle cx="206" cy="52" r="1.5" fill={c.strong} />
    </>
  );
}

/* Banco blindado + ganho de desempenho: os dois lados do card. */
function PostgresTuning({ rgb }) {
  const c = tones(rgb);
  const bars = [
    { x: 140, h: 14 },
    { x: 158, h: 24 },
    { x: 176, h: 34 },
    { x: 194, h: 46 },
  ];
  return (
    <>
      <Cylinder cx={58} top={24} height={34} rx={24} ry={8} stroke={c.strong} fill={c.panel} />
      <path d={`M34 41 a24 8 0 0 0 48 0`} stroke={c.dim} strokeWidth="1.2" fill="none" />

      {/* Escudo encaixado na base do cilindro */}
      <path
        d="M78 56 l14 4.6 v8.4 c0 6.6 -5.6 11.6 -14 14 c-8.4 -2.4 -14 -7.4 -14 -14 v-8.4 z"
        fill={`rgba(${rgb},0.16)`}
        stroke={c.strong}
        strokeWidth="1.4"
      />
      <path
        d="M72 68.5 l4 4 7 -8"
        stroke={c.strong}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line x1="132" y1="72" x2="220" y2="72" stroke={c.dim} strokeWidth="1.2" />
      {bars.map((bar, index) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={72 - bar.h}
          width="12"
          height={bar.h}
          rx="3"
          fill={index === bars.length - 1 ? `rgba(${rgb},0.34)` : c.panel}
          stroke={index === bars.length - 1 ? c.strong : c.mid}
        />
      ))}
    </>
  );
}

/* Controles auditados um a um, com o último ainda em avaliação. */
function ComplianceAudit({ rgb }) {
  const c = tones(rgb);
  const rows = [
    { y: 24, width: 62, done: true },
    { y: 42, width: 48, done: true },
    { y: 60, width: 56, done: true },
    { y: 78, width: 38, done: false },
  ];
  return (
    <>
      <path
        d="M40 10 h96 l14 14 v62 a4 4 0 0 1 -4 4 h-102 a4 4 0 0 1 -4 -4 v-72 a4 4 0 0 1 4 -4 z"
        fill={c.panel}
        stroke={c.mid}
        strokeWidth="1.4"
      />
      <path d="M136 10 v14 h14" fill="none" stroke={c.mid} strokeWidth="1.4" />

      {rows.map((row) => (
        <g key={row.y}>
          <rect
            x="52"
            y={row.y - 8}
            width="11"
            height="11"
            rx="2.5"
            fill="none"
            stroke={row.done ? c.strong : c.dim}
            strokeDasharray={row.done ? undefined : '3 3'}
          />
          {row.done ? (
            <path
              d={`M54.5 ${row.y - 2.5} l3 3 l5.5 -6`}
              stroke={c.strong}
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          <line
            x1="70"
            y1={row.y - 2.5}
            x2={70 + row.width}
            y2={row.y - 2.5}
            stroke={row.done ? c.mid : c.dim}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Selo de conformidade */}
      <circle cx="198" cy="48" r="20" fill="none" stroke={c.dim} strokeDasharray="3 4" />
      <circle cx="198" cy="48" r="14" fill={c.panel} stroke={c.strong} strokeWidth="1.4" />
      <path
        d="M192 48 l4.5 4.5 l9 -10"
        stroke={c.strong}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

/* Pods dentro de nós, dentro do cluster. */
function Containers({ rgb }) {
  const c = tones(rgb);
  const nodes = [24, 130];
  return (
    <>
      <rect
        x="12"
        y="12"
        width="216"
        height="60"
        rx="11"
        fill="none"
        stroke={c.dim}
        strokeDasharray="5 5"
      />
      {nodes.map((nodeX) => (
        <g key={nodeX}>
          <rect
            x={nodeX}
            y="24"
            width="86"
            height="36"
            rx="7"
            fill={c.panel}
            stroke={c.mid}
            strokeWidth="1.3"
          />
          {[0, 1, 2].map((pod) => {
            const isLead = nodeX === 24 && pod === 0;
            return (
              <rect
                key={pod}
                x={nodeX + 9 + pod * 24}
                y="34"
                width="18"
                height="16"
                rx="3.5"
                fill={isLead ? `rgba(${rgb},0.32)` : 'none'}
                stroke={isLead ? c.strong : c.mid}
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      ))}
      <text x="120" y="90" fill={c.strong} textAnchor="middle" style={LABEL}>
        K8S
      </text>
    </>
  );
}

/* Pilha de servidores atrás do escudo do benchmark. */
function LinuxHardening({ rgb }) {
  const c = tones(rgb);
  const shelves = [16, 40, 64];
  return (
    <>
      {shelves.map((y) => (
        <g key={y}>
          <rect
            x="16"
            y={y}
            width="104"
            height="18"
            rx="4"
            fill={c.panel}
            stroke={c.mid}
            strokeWidth="1.3"
          />
          <circle cx="26" cy={y + 9} r="2.2" fill={c.strong} />
          <circle cx="34" cy={y + 9} r="2.2" fill={c.dim} />
          {[0, 1, 2].map((vent) => (
            <line
              key={vent}
              x1={92 + vent * 7}
              y1={y + 5}
              x2={92 + vent * 7}
              y2={y + 13}
              stroke={c.dim}
              strokeWidth="1.4"
            />
          ))}
        </g>
      ))}

      {/* Camadas do escudo: o fortalecimento em profundidade */}
      <path
        d="M178 12 l34 11 v20 c0 16 -13.6 28 -34 34 c-20.4 -6 -34 -18 -34 -34 v-20 z"
        fill={`rgba(${rgb},0.14)`}
        stroke={c.strong}
        strokeWidth="1.5"
      />
      <path
        d="M178 24 l22 7 v13 c0 10.4 -8.8 18.2 -22 22 c-13.2 -3.8 -22 -11.6 -22 -22 v-13 z"
        fill="none"
        stroke={c.dim}
        strokeWidth="1.2"
      />
      <text x="178" y="52" fill={c.strong} textAnchor="middle" style={LABEL}>
        CIS
      </text>
    </>
  );
}

/* Custo descendo enquanto a performance sobe — as duas linhas se cruzam. */
function CloudCost({ rgb }) {
  const c = tones(rgb);
  return (
    <>
      <line x1="26" y1="18" x2="26" y2="74" stroke={c.dim} strokeWidth="1.2" />
      <line x1="26" y1="74" x2="216" y2="74" stroke={c.dim} strokeWidth="1.2" />

      <path
        d="M34 26 C90 30 118 56 208 64"
        fill="none"
        stroke={c.strong}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="208" cy="64" r="2.8" fill={c.strong} />
      <text x="38" y="18" fill={c.strong} style={LABEL}>
        $
      </text>

      <path
        d="M34 62 C96 60 130 34 208 28"
        fill="none"
        stroke={c.mid}
        strokeWidth="1.5"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />

      {/* Nuvem na ponta da linha de performance */}
      <path
        d="M186 20 a7 7 0 0 1 13 -3 a6 6 0 0 1 6 6 a5 5 0 0 1 -5 5 h-13 a5.5 5.5 0 0 1 -1 -8 z"
        fill={c.panel}
        stroke={c.mid}
        strokeWidth="1.3"
      />
    </>
  );
}

const DIAGRAMS = {
  audit: ComplianceAudit,
  monitoring: Monitoring,
  siem: Siem,
  postgres: PostgresTuning,
  replication: Replication,
  containers: Containers,
  hardening: LinuxHardening,
  cloudcost: CloudCost,
};

/**
 * `meet` + xMidYMid: em cards estreitos o desenho encolhe inteiro e continua
 * centrado, em vez de ser cortado nas laterais como faria um `slice`.
 */
export default function ProjectDiagram({ id, rgb }) {
  const Diagram = DIAGRAMS[id];
  if (!Diagram) return null;

  return (
    <svg
      className="relative h-full w-full"
      viewBox={VIEW_BOX}
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Diagram rgb={rgb} />
    </svg>
  );
}
