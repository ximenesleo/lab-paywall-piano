// Ponto de entrada da POC no navegador: monta as peças e expõe window.pocBotao.
// Fluxo: publicação + contexto + medidores -> motor -> aplicador (templates, publicidade, métricas).

import { aplicarAcao, CONTAINERS, sinalizarPublicidade } from './aplicador.js'
import { consultarAutorizacao } from './autorizacao.js'
import { criarArmazenamento } from './armazenamento.js'
import { criarConfiguracao } from './configuracao.js'
import { coletarContexto, extrairGloboId, lerCookie, variaveisDoContexto } from './contexto.js'
import { criarPainel, detectarPiano, textoPainel } from './diagnostico.js'
import { criarLog } from './log.js'
import { criarMedidores } from './medidor.js'
import { criarMetricas } from './metricas.js'
import { decidir } from './motor.js'
import PUBLICACAO_EMBUTIDA from './publicacao.json' with { type: 'json' }

function novoExecucaoId(win) {
  return win.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function iniciar(win) {
  if (win.pocBotao) return win.pocBotao
  const doc = win.document
  const log = criarLog(win.console)
  const inicioMs = Date.now()

  const armazenamento = criarArmazenamento(win.localStorage)
  const configuracao = criarConfiguracao(armazenamento)
  const medidoresStore = criarMedidores(armazenamento)
  const painel = criarPainel(doc)
  const publicacao = configuracao.get().publicacao ?? PUBLICACAO_EMBUTIDA

  const ctx = coletarContexto(win)
  // Os medidores contam só com variáveis da página: a autorização ainda não chegou neste ponto.
  const medidores = medidoresStore.contar(publicacao.medidores, variaveisDoContexto(ctx))
  const estado = {
    ctx,
    publicacao: { marca: publicacao.marca, versao: publicacao.versao, propria: publicacao !== PUBLICACAO_EMBUTIDA },
    medidores: medidores.contagens,
    contou: medidores.contou,
    decisao: { acoes: [], avaliacao: [], motivo: 'aguardando autorização', erros: [], versao: publicacao.versao, execucaoId: null },
    autorizacao: { status: 'pendente', autorizado: null, motivo: '' },
    piano: detectarPiano(win),
    exibidos: [],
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
    const entrada = { variaveis: variaveisDoContexto(ctx), medidores: medidores.contagens }
    estado.decisao = decidir(publicacao, entrada, { execucaoId: novoExecucaoId(win) })
    const { acoes } = estado.decisao
    if (estado.decisao.erros.length) {
      estado.erro = `publicação inválida (${estado.decisao.erros.length} erro(s))`
      log.erro(estado.decisao.motivo)
    }
    log.info(
      `decisão v${publicacao.versao}: ${acoes.length ? acoes.map((a) => `${a.template} (${a.experiencia})`).join(', ') : 'nenhuma ação'} | ` +
        `${Object.entries(medidores.contagens).map(([id, n]) => `${id}=${n}`).join(' ')} | ` +
        `${ctx.logado ? 'logado' : 'deslogado'} | ${ctx.tipoConteudo ?? '?'}`,
      { entrada, decisao: estado.decisao, autorizacao: estado.autorizacao },
    )

    // Sem barreira na decisão, libera a publicidade já; com barreira, o aplicador avisa ao exibir.
    if (!acoes.some((a) => CONTAINERS[a.container]?.bloqueia)) sinalizarPublicidade(doc, false)

    const atrasoForcado = configuracao.get().atrasoMs
    for (const acao of acoes) {
      const atraso = atrasoForcado ?? acao.atrasoMs ?? 0
      const atrasoRestante = Math.max(0, atraso - (Date.now() - inicioMs))
      setTimeout(async () => {
        const r = await aplicarAcao(acao, {
          doc,
          ctx,
          config: configuracao.get,
          metricas,
          navegar: (url) => (win.location.href = url),
          log: log.info,
        })
        if (r.ok) estado.exibidos.push(acao.template)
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
      // Sem autorização confirmada, nada é exibido: nem barreira (o assinante nunca é bloqueado por erro)
      // nem mobiliário. A matéria fica aberta e a publicidade é liberada, como o fail_open do tiny.
      estado.autorizacao.status = 'erro'
      estado.erro = error instanceof Error ? error.message : 'falha desconhecida no Barramento'
      estado.decisao = { ...estado.decisao, motivo: 'autorização não confirmada; nada exibido' }
      sinalizarPublicidade(doc, false, 'fail_open')
      log.erro(`Barramento indisponível; nada exibido: ${estado.erro}`)
      atualizarPainel()
    }
  }

  // revalida a detecção do Piano depois que a página termina de carregar
  setTimeout(() => {
    estado.piano = detectarPiano(win)
    atualizarPainel()
  }, 6000)

  const zerarMedidores = () => {
    medidoresStore.zerar()
    return 'medidores zerados; recarregue a página'
  }
  win.pocBotao = {
    estado: () => JSON.parse(JSON.stringify({ ...estado, eventos: metricas.eventos })),
    publicacao: () => JSON.parse(JSON.stringify(publicacao)),
    config: (novo) => (novo ? configuracao.alterar(novo) : configuracao.get()),
    resetConfig: () => configuracao.restaurar(),
    zerarMedidores,
    zerarMedidor: zerarMedidores,
  }
  void resolverAutorizacao()
  return win.pocBotao
}

iniciar(window)
