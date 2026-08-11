/**
 * Eventos de janela que ligam seções distantes da página.
 *
 * O modal do portfólio precisa falar com o formulário de Contato, que está
 * a três seções dali. Um evento resolve sem envolver os componentes do
 * meio nem criar um contexto global só para carregar uma string.
 */

/** detail: { message: string } — texto a preencher na mensagem do contato. */
export const CONTACT_PREFILL = 'portfolio:contact-prefill';
