// Contexto da página e do usuário: a entrada do motor de decisão.
// Só usa fontes da própria página (variáveis inline do CMS) e cookies da Globo; nada do Piano nem do tiny.

/**
 * @typedef {object} Contexto
 * @property {string} url              origem + caminho, sem query
 * @property {string|null} tipoConteudo "Página" ou "materia" (window.tipoConteudoPiano, do CMS)
 * @property {boolean} conteudoExclusivo
 * @property {string|null} editoria
 * @property {boolean} logado          cookie GLOBO_ID presente (mesma fonte do tiny)
 * @property {boolean|null} autorizado confirmado pelo Barramento na etapa 2
 * @property {'desk'|'mobi'} dispositivo
 */

export function lerCookie(cookies, nome) {
  const m = cookies.match(new RegExp('(?:^|;\\s*)' + nome + '=([^;]*)'))
  return m ? m[1] : null
}

export function extrairGloboId(
  token,
  decodificarBase64 = globalThis.atob,
  DecodificarTexto = globalThis.TextDecoder,
) {
  if (!token) return null
  const payload = token.split('.')[1]
  if (payload === undefined) return token
  if (typeof decodificarBase64 !== 'function' || typeof DecodificarTexto !== 'function') {
    throw new Error('decodificador do token GLOBO_ID indisponível')
  }

  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
    const binary = decodificarBase64(padded)
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    const claims = JSON.parse(new DecodificarTexto('utf-8').decode(bytes))
    if (typeof claims.globoId !== 'string' || !claims.globoId) throw new Error('claim globoId ausente')
    return claims.globoId
  } catch {
    throw new Error('token GLOBO_ID inválido ou sem claim globoId')
  }
}

// Mesma regra do tiny: tela de toque e largura até 768 px.
export function ehMobile(win) {
  const toque = 'ontouchstart' in win || win.navigator.maxTouchPoints > 0
  return toque && win.matchMedia('(max-width: 768px)').matches
}

/**
 * Variáveis que o motor enxerga, com os nomes das custom variables do Piano (catálogo da publicação).
 * Só entra aqui o que a publicação pode citar; o resto do contexto é de uso interno (rótulo de GA, URL).
 * @param {Contexto} ctx
 */
export function variaveisDoContexto(ctx) {
  return {
    tipoConteudoPiano: ctx.tipoConteudo,
    conteudoExclusivo: ctx.conteudoExclusivo,
    nomeEditoriaPiano: ctx.editoria,
    dispositivo: ctx.dispositivo,
    logado: ctx.logado,
    autorizado: ctx.autorizado,
  }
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
    autorizado: null,
    dispositivo: ehMobile(win) ? 'mobi' : 'desk',
  }
}
