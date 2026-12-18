// Diagnóstico da POC: o Piano está mesmo bloqueado? E o painel de depuração na tela.

/**
 * O que vale é se o código rodou: o tiny cria window.__PAYWALL__ / window.Piano.construtor
 * e o SDK cria tp.experience / tp.api. Requisições bloqueadas pelo uBlock (preloads do HTML)
 * podem aparecer no Resource Timing, então as URLs são só informativas.
 */
export function detectarPiano(win) {
  const tp = win.tp
  const sdkGlobal = Boolean(tp && !Array.isArray(tp) && (tp.experience || tp.api))
  const tinyGlobal = Boolean(win.__PAYWALL__ || (win.Piano && win.Piano.construtor))
  const urls = win.performance
    .getEntriesByType('resource')
    .map((r) => r.name)
    .filter((u) => /tinypass\.com|piano\.io|paywall\/js\/[^/]*tiny/.test(u))
  return { sdkGlobal, tinyGlobal, ativo: sdkGlobal || tinyGlobal, urls }
}

export function textoPainel(estado, eventos, cfg) {
  const p = estado.piano
  const autorizacao = {
    pendente: 'aguardando',
    consultando: 'consultando Barramento',
    anonimo: 'anônimo',
    autorizado: 'autorizado',
    nao_autorizado: 'não autorizado',
    erro: 'não confirmada',
  }[estado.autorizacao.status]
  return [
    'POC botão (sem Piano)',
    `Piano/tiny: ${p.ativo ? 'ATIVO ⚠' + (p.tinyGlobal ? ' tiny' : '') + (p.sdkGlobal ? ' sdk' : '') : 'não executou ✓'}` +
      (p.urls.length ? ` (${p.urls.length} tentativa(s) de carga)` : ''),
    `autorização: ${autorizacao}`,
    `pageviews hoje: ${estado.medidor.views} (total ${estado.medidor.total})`,
    `contexto: ${estado.ctx.tipoConteudo || '?'} | ${estado.ctx.logado ? 'logado' : 'deslogado'} | ${estado.ctx.dispositivo}`,
    `decisão: ${estado.decisao.acoes.length ? 'exibir botão' : 'não exibir'} (${estado.decisao.motivo})`,
    estado.exibido ? 'botão exibido ✓' : '',
    estado.erro ? 'erro: ' + estado.erro : '',
    `GA: ${eventos.length} evento(s)${cfg.enviarGA ? '' : ' simulado(s)'}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function criarPainel(doc) {
  let el = null
  return {
    atualizar(texto, visivel) {
      if (!visivel) {
        el?.remove()
        el = null
        return
      }
      if (!el) {
        el = doc.createElement('div')
        el.className = 'poc-painel'
        el.style.cssText =
          'position:fixed;left:8px;bottom:8px;z-index:2147483647;background:#111;color:#eee;font:12px/1.4 monospace;padding:8px 10px;border-radius:6px;max-width:420px;opacity:.9;pointer-events:none;white-space:pre-wrap'
        doc.body.appendChild(el)
      }
      el.textContent = texto
    },
  }
}
