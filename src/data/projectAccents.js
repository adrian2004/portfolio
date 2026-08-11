/**
 * Cor de acento de cada projeto do portfólio, usada pelo banner do card e
 * pelo modal de detalhe.
 *
 * Chaveada pelo `id` e não pela posição: reordenar a lista no
 * translations.js não embaralha as cores. Em triplet rgb para montar
 * rgba() sem cadeia de ternários.
 */
export const ACCENTS = {
  audit: { rgb: '245,158,11' },
  monitoring: { rgb: '52,211,153' },
  siem: { rgb: '34,211,238' },
  postgres: { rgb: '96,165,250' },
  /* Ciano-esverdeado: separa da carta de PostgreSQL logo acima na grade sem
     sair da paleta. */
  replication: { rgb: '45,212,191' },
  containers: { rgb: '59,130,246' },
  hardening: { rgb: '139,92,246' },
  cloudcost: { rgb: '56,189,248' },
};

const FALLBACK_ACCENT = { rgb: '59,130,246' };

export const accentRgb = (id) => (ACCENTS[id] || FALLBACK_ACCENT).rgb;
