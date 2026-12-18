// Contexto da página e do usuário: a entrada do motor de decisão.
// Só usa fontes da própria página (variáveis inline do CMS) e cookies da Globo; nada do Piano nem do tiny.

/**
 * @typedef {object} Contexto
 * @property {string} url              origem + caminho, sem query
 * @property {string|null} tipoConteudo "Página" ou "materia" (window.tipoConteudoPiano, do CMS)
 * @property {boolean} conteudoExclusivo
 * @property {string|null} editoria
 * @property {boolean} logado          cookie GLOBO_ID presente (mesma fonte do tiny)
 * @property {'desk'|'mobi'} dispositivo
 */

export function lerCookie(cookies, nome) {
  const m = cookies.match(new RegExp('(?:^|;\\s*)' + nome + '=([^;]*)'))
  return m ? m[1] : null
}

// Mesma regra do tiny: tela de toque e largura até 768 px.
export function ehMobile(win) {
  const toque = 'ontouchstart' in win || win.navigator.maxTouchPoints > 0
  return toque && win.matchMedia('(max-width: 768px)').matches
}

/** @returns {Contexto} */
export function coletarContexto(win) {
  const exclusivo = win.conteudoExclusivo === true || win.conteudoExclusivo === 'true'
  return {
    url: win.location.origin + win.location.pathname,
    tipoConteudo: win.tipoConteudoPiano ?? null,
    conteudoExclusivo: exclusivo,
    editoria: win.nomeEditoriaPiano ?? null,
    logado: Boolean(lerCookie(win.document.cookie, 'GLOBO_ID')),
    dispositivo: ehMobile(win) ? 'mobi' : 'desk',
  }
}
