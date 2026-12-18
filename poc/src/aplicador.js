// Aplica as ações do motor na página. Catálogo fechado: só existem os containers e templates
// listados aqui (o equivalente ao runJs do Piano não existe de propósito).

import { aguardarElemento } from './dom.js'
import { acaoClique, acaoExibicao, montarRotulo } from './metricas.js'
import { renderizarBotaoAssine } from './renderizadores/botao-assine.js'

// Onde cada container do tiny fica na página. Referência: docs/mecanismo.md, "Containers que o site cria".
export const CONTAINERS = {
  mobiliarioBotao: { pai: '#custom_subscribe_button', classe: 'poc-mobiliarioBotao' },
}

export const TEMPLATES = {
  botaoAssine: renderizarBotaoAssine,
}

/** Mesmo destino que o tiny monta no "navigate": rótulo em interno_campanha + url_retorno. */
export function montarDestino(urlOferta, rotulo, urlAtual) {
  const destino = new URL(urlOferta + encodeURIComponent(rotulo))
  destino.searchParams.set('url_retorno', urlAtual)
  return destino.href
}

/**
 * @param {import('./motor.js').Acao} acao
 * @param {{doc: Document, ctx: import('./contexto.js').Contexto, config: () => object,
 *          metricas: ReturnType<import('./metricas.js').criarMetricas>, navegar: (url: string) => void,
 *          log?: (...a: any[]) => void}} deps
 * @returns {Promise<{ok: boolean, erro?: string}>}
 */
export async function aplicarAcao(acao, { doc, ctx, config, metricas, navegar, log = () => {} }) {
  if (acao.tipo !== 'exibirTemplate') return { ok: false, erro: `tipo de ação desconhecido: ${acao.tipo}` }
  const container = CONTAINERS[acao.container]
  const renderizar = TEMPLATES[acao.template]
  if (!container) return { ok: false, erro: `container desconhecido: ${acao.container}` }
  if (!renderizar) return { ok: false, erro: `template desconhecido: ${acao.template}` }

  const pai = await aguardarElemento(doc, container.pai)
  if (!pai) return { ok: false, erro: `container ${container.pai} não encontrado` }

  const rotulo = montarRotulo(ctx, acao.container, acao.respostas.rotuloGa)
  const box = doc.createElement('div')
  box.className = container.classe
  renderizar(box.attachShadow({ mode: 'open' }), {
    dispositivo: ctx.dispositivo,
    aoClicar() {
      metricas.registrar(acaoClique(acao.container, acao.tipoMobiliario), rotulo)
      const destino = montarDestino(config().urlOferta, rotulo, ctx.url)
      log(`clique: ${config().navegar ? 'indo para' : 'navegação desligada,'} ${destino}`)
      if (config().navegar) setTimeout(() => navegar(destino), 300)
    },
  })
  pai.appendChild(box)

  metricas.registrar(acaoExibicao(acao.container, acao.tipoMobiliario), rotulo)
  doc.dispatchEvent(
    new doc.defaultView.CustomEvent('mobiliario:display', { detail: { templateType: acao.container, origem: 'poc' } }),
  )
  return { ok: true }
}
