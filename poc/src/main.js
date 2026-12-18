// Ponto de entrada da POC no navegador: monta as peças e expõe window.pocBotao.
// Fluxo: contexto + medidor -> motor -> aplicador (template + métricas).

import { aplicarAcao } from './aplicador.js'
import { criarArmazenamento } from './armazenamento.js'
import { criarConfiguracao } from './configuracao.js'
import { coletarContexto } from './contexto.js'
import { criarPainel, detectarPiano, textoPainel } from './diagnostico.js'
import { criarMedidor } from './medidor.js'
import { criarMetricas } from './metricas.js'
import { decidir, regrasDaConfiguracao } from './motor.js'

export function iniciar(win) {
  if (win.pocBotao) return win.pocBotao
  const doc = win.document
  const log = (...a) => win.console.info(...a)

  const armazenamento = criarArmazenamento(win.localStorage)
  const configuracao = criarConfiguracao(armazenamento)
  const medidorStore = criarMedidor(armazenamento)
  const painel = criarPainel(doc)

  const ctx = coletarContexto(win)
  const medidor = medidorStore.contarPageview()
  const decisao = decidir(ctx, medidor, regrasDaConfiguracao(configuracao.get()))
  const estado = { ctx, medidor, decisao, piano: detectarPiano(win), exibido: false, erro: null }

  const atualizarPainel = () =>
    painel.atualizar(textoPainel(estado, metricas.eventos, configuracao.get()), configuracao.get().mostrarPainel)

  const metricas = criarMetricas({
    enviar: () => configuracao.get().enviarGA,
    dataLayer: () => (win.dataLayer = win.dataLayer || []),
    log,
    aoRegistrar: atualizarPainel,
  })

  log('[poc-botao] contexto', ctx, 'medidor', medidor, 'decisão', decisao)
  if (estado.piano.ativo) win.console.warn('[poc-botao] Piano/tiny parece ativo nesta página', estado.piano)

  for (const acao of decisao.acoes) {
    setTimeout(async () => {
      const r = await aplicarAcao(acao, {
        doc,
        ctx,
        config: configuracao.get,
        metricas,
        navegar: (url) => (win.location.href = url),
        log,
      })
      if (r.ok) estado.exibido = true
      else estado.erro = r.erro
      atualizarPainel()
    }, acao.atrasoMs)
  }
  atualizarPainel()
  // revalida a detecção do Piano depois que a página termina de carregar
  setTimeout(() => {
    estado.piano = detectarPiano(win)
    atualizarPainel()
  }, 6000)

  win.pocBotao = {
    estado: () => JSON.parse(JSON.stringify({ ...estado, eventos: metricas.eventos })),
    config: (novo) => (novo ? configuracao.alterar(novo) : configuracao.get()),
    resetConfig: () => configuracao.restaurar(),
    zerarMedidor() {
      medidorStore.zerar()
      return 'medidor zerado; recarregue a página'
    },
  }
  return win.pocBotao
}

iniciar(window)
