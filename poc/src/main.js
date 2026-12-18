// Ponto de entrada da POC no navegador: monta as peças e expõe window.pocBotao.
// Fluxo: contexto + medidor -> motor -> aplicador (template + métricas).

import { aplicarAcao } from './aplicador.js'
import { consultarAutorizacao } from './autorizacao.js'
import { criarArmazenamento } from './armazenamento.js'
import { criarConfiguracao } from './configuracao.js'
import { coletarContexto, extrairGloboId, lerCookie } from './contexto.js'
import { criarPainel, detectarPiano, textoPainel } from './diagnostico.js'
import { criarLog } from './log.js'
import { criarMedidor } from './medidor.js'
import { criarMetricas } from './metricas.js'
import { decidir, regrasDaConfiguracao } from './motor.js'

export function iniciar(win) {
  if (win.pocBotao) return win.pocBotao
  const doc = win.document
  const log = criarLog(win.console)
  const inicioMs = Date.now()

  const armazenamento = criarArmazenamento(win.localStorage)
  const configuracao = criarConfiguracao(armazenamento)
  const medidorStore = criarMedidor(armazenamento)
  const painel = criarPainel(doc)

  const ctx = coletarContexto(win)
  const medidor = medidorStore.contarPageview()
  const estado = {
    ctx,
    medidor,
    decisao: { acoes: [], avaliacao: [], motivo: 'aguardando autorização' },
    autorizacao: { status: 'pendente', autorizado: null, motivo: '' },
    piano: detectarPiano(win),
    exibido: false,
    erro: null,
  }

  const atualizarPainel = () =>
    painel.atualizar(textoPainel(estado, metricas.eventos, configuracao.get()), configuracao.get().mostrarPainel)

  const metricas = criarMetricas({
    enviar: () => configuracao.get().enviarGA,
    dataLayer: () => (win.dataLayer = win.dataLayer || []),
    log: log.ga,
    aoRegistrar: atualizarPainel,
  })

  if (estado.piano.ativo) log.aviso('Piano/tiny parece ativo nesta página', estado.piano)

  const aplicarDecisao = () => {
    estado.decisao = decidir(ctx, medidor, regrasDaConfiguracao(configuracao.get()))
    log.info(
      `decisão: ${estado.decisao.acoes.length ? estado.decisao.acoes.map((a) => a.template).join(', ') : 'nenhuma ação'} | ` +
        `pageview ${medidor.views} do dia | ${ctx.logado ? 'logado' : 'deslogado'} | ${ctx.tipoConteudo ?? '?'}`,
      { contexto: ctx, medidor, decisao: estado.decisao, autorizacao: estado.autorizacao },
    )

    for (const acao of estado.decisao.acoes) {
      const atrasoRestante = Math.max(0, acao.atrasoMs - (Date.now() - inicioMs))
      setTimeout(async () => {
        const r = await aplicarAcao(acao, {
          doc,
          ctx,
          config: configuracao.get,
          metricas,
          navegar: (url) => (win.location.href = url),
          log: log.info,
        })
        if (r.ok) estado.exibido = true
        else {
          estado.erro = r.erro
          log.erro(`não aplicou ${acao.template}: ${r.erro}`)
        }
        atualizarPainel()
      }, atrasoRestante)
    }
    atualizarPainel()
  }

  atualizarPainel()

  const resolverAutorizacao = async () => {
    const tokenGloboId = lerCookie(doc.cookie, 'GLOBO_ID')
    if (!tokenGloboId) {
      ctx.autorizado = false
      estado.autorizacao = { status: 'anonimo', autorizado: false, motivo: '' }
      aplicarDecisao()
      return
    }

    estado.autorizacao.status = 'consultando'
    atualizarPainel()
    try {
      const globoId = extrairGloboId(tokenGloboId, win.atob.bind(win), win.TextDecoder)
      const resultado = await consultarAutorizacao({
        globoId,
        fetch: typeof win.fetch === 'function' ? win.fetch.bind(win) : null,
        AbortController: win.AbortController,
        aoRetentar: () => log.aviso('falha de rede na autorização; tentando novamente uma vez'),
      })
      ctx.autorizado = resultado.autorizado
      estado.autorizacao = {
        status: resultado.autorizado ? 'autorizado' : 'nao_autorizado',
        ...resultado,
      }
      aplicarDecisao()
    } catch (error) {
      estado.autorizacao.status = 'erro'
      estado.erro = error instanceof Error ? error.message : 'falha desconhecida no Barramento'
      estado.decisao = { acoes: [], avaliacao: [], motivo: 'autorização não confirmada; botão omitido' }
      log.erro(`Barramento indisponível; botão omitido: ${estado.erro}`)
      atualizarPainel()
    }
  }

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
  void resolverAutorizacao()
  return win.pocBotao
}

iniciar(window)
