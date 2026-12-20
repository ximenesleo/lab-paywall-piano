// Aplica as ações do motor na página. Catálogo fechado: só existem os containers e templates
// listados aqui (o equivalente ao runJs do Piano não existe de propósito).

import { aguardarElemento } from './dom.js'
import { acaoClique, acaoExibicao, montarRotulo } from './metricas.js'
import { renderizarBarreira } from './renderizadores/barreira.js'
import { renderizarBotaoAssine } from './renderizadores/botao-assine.js'

// Onde cada container do tiny fica na página. Referência: docs/mecanismo.md, "Containers que o site cria".
// "bloqueia": o container é uma barreira (esconde a matéria e avisa a publicidade).
export const CONTAINERS = {
  mobiliarioBotao: { pai: '#custom_subscribe_button', classe: 'poc-mobiliarioBotao' },
  barreiraJornada: { pai: 'body', classe: 'poc-barreiraJornada', bloqueia: true },
}

export const TEMPLATES = {
  botaoAssine: renderizarBotaoAssine,
  barreira: renderizarBarreira,
}

// Corpo da matéria no HTML do O Globo (fixture de 19/12/2026): parágrafos em #mc-article-body .content-text.
const SELETOR_PARAGRAFOS = '#mc-article-body .content-text'

/** Mesmo destino que o tiny monta no "navigate": rótulo em interno_campanha + url_retorno. */
export function montarDestino(urlOferta, rotulo, urlAtual) {
  const destino = new URL(urlOferta + encodeURIComponent(rotulo))
  destino.searchParams.set('url_retorno', urlAtual)
  return destino.href
}

/**
 * Sinais para a publicidade, como o tiny (198.91bf86d0.tiny.pretty.js:1508-1517, cópia de 18/12/2026):
 * com barreira, hasPaywall=true e "blockForAds"; sem barreira, hasPaywall=false e "clearForAds" com a origem.
 */
export function sinalizarPublicidade(doc, comBarreira, origem = 'decisao_poc') {
  const win = doc.defaultView
  win.hasPaywall = comBarreira
  doc.dispatchEvent(comBarreira ? new win.CustomEvent('blockForAds') : new win.CustomEvent('clearForAds', { detail: { origem } }))
}

/** Esconde a matéria a partir do 2º parágrafo e trava a rolagem. Só escondido no navegador, como hoje. */
export function bloquearConteudo(doc) {
  const paragrafos = [...doc.querySelectorAll(SELETOR_PARAGRAFOS)]
  for (const p of paragrafos.slice(1)) {
    p.setAttribute('data-poc-oculto', '')
    p.style.setProperty('display', 'none', 'important')
  }
  doc.documentElement.style.setProperty('overflow', 'hidden', 'important')
  return paragrafos.length
}

/**
 * @param {import('./motor.js').AcaoDecidida} acao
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
  box.dataset.experiencia = acao.experiencia ?? ''
  renderizar(box.attachShadow({ mode: 'open' }), {
    dispositivo: ctx.dispositivo,
    aoClicar() {
      metricas.registrar(acaoClique(acao.container, acao.tipoMobiliario), rotulo, acao)
      const destino = montarDestino(config().urlOferta, rotulo, ctx.url)
      log(`clique: ${config().navegar ? 'indo para' : 'navegação desligada,'} ${destino}`)
      if (config().navegar) setTimeout(() => navegar(destino), 300)
    },
  })
  pai.appendChild(box)

  if (container.bloqueia) {
    const n = bloquearConteudo(doc)
    log(`barreira: ${n ? `${n - 1} parágrafo(s) escondido(s)` : 'nenhum parágrafo de matéria encontrado'}; rolagem travada`)
    sinalizarPublicidade(doc, true)
  }

  metricas.registrar(acaoExibicao(acao.container, acao.tipoMobiliario), rotulo, acao)
  doc.dispatchEvent(
    new doc.defaultView.CustomEvent('mobiliario:display', { detail: { templateType: acao.container, origem: 'poc' } }),
  )
  return { ok: true }
}
