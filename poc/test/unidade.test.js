// Testes de unidade dos módulos puros (sem DOM).
import { test } from 'node:test'
import assert from 'node:assert/strict'

import { criarArmazenamento } from '../src/armazenamento.js'
import { consultarAutorizacao } from '../src/autorizacao.js'
import { criarConfiguracao, PADRAO } from '../src/configuracao.js'
import { extrairGloboId, lerCookie } from '../src/contexto.js'
import { criarMedidor, diaLocal, somarPageview } from '../src/medidor.js'
import { acaoClique, acaoExibicao, criarMetricas, montarRotulo } from '../src/metricas.js'
import { decidir, regrasDaConfiguracao } from '../src/motor.js'
import { montarDestino } from '../src/aplicador.js'

function storageFalso() {
  const m = new Map()
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }
}

const ctxHome = {
  url: 'https://oglobo.globo.com/',
  tipoConteudo: 'Página',
  conteudoExclusivo: false,
  editoria: '',
  logado: false,
  autorizado: false,
  dispositivo: 'desk',
}

test('autorização: consulta o Barramento com produto O Globo', async () => {
  let chamada
  const resultado = await consultarAutorizacao({
    globoId: 'x',
    AbortController,
    fetch: async (...args) => {
      chamada = args
      return { ok: true, status: 200, json: async () => ({ autorizado: false, motivo: 'nao_autorizado' }) }
    },
  })

  assert.equal(chamada[0], 'https://api.infoglobo.com.br/relacionamento/v4/autorizacao-acesso/6907/solicitacao-autorizacao?motivo-autorizado=true')
  assert.equal(chamada[1].method, 'POST')
  assert.equal(chamada[1].headers['ig-consumidor'], 'tiny-oglobo')
  assert.deepEqual(JSON.parse(chamada[1].body), { usuarioId: 'x', codigoProduto: 'OG03' })
  assert.deepEqual(resultado, { autorizado: false, motivo: 'nao_autorizado' })
})

test('autorização: repete uma vez falha de rede, mas não repete HTTP de erro', async () => {
  let tentativas = 0
  let avisos = 0
  const resultado = await consultarAutorizacao({
    globoId: 'x',
    AbortController,
    aoRetentar: () => avisos++,
    fetch: async () => {
      tentativas++
      if (tentativas === 1) throw new Error('NetworkError')
      return { ok: true, status: 200, json: async () => ({ autorizado: false, motivo: 'INEXISTENTE' }) }
    },
  })

  assert.equal(tentativas, 2)
  assert.equal(avisos, 1)
  assert.deepEqual(resultado, { autorizado: false, motivo: 'INEXISTENTE' })

  let tentativasHttp = 0
  await assert.rejects(
    consultarAutorizacao({
      globoId: 'x',
      AbortController,
      fetch: async () => {
        tentativasHttp++
        return { ok: false, status: 503 }
      },
    }),
    /HTTP 503/,
  )
  assert.equal(tentativasHttp, 1)
})

test('autorização: segue a regra do tiny para Globo ID não autenticado', async () => {
  const resultado = await consultarAutorizacao({
    globoId: 'x',
    AbortController,
    fetch: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ autorizado: false, motivo: 'nao_autenticado_globo_id' }),
    }),
  })
  assert.equal(resultado.autorizado, true)
})

test('autorização: contingência e timeout são erros explícitos', async () => {
  await assert.rejects(
    consultarAutorizacao({
      globoId: 'x',
      AbortController,
      fetch: async () => ({
        ok: true,
        status: 200,
        json: async () => ({ autorizado: true, motivo: 'contingencia' }),
      }),
    }),
    /Barramento em contingencia/,
  )

  await assert.rejects(
    consultarAutorizacao({
      globoId: 'x',
      AbortController,
      timeoutMs: 1,
      fetch: (_url, { signal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true })
        }),
    }),
    /timeout após 1 ms/,
  )

  let tentativas = 0
  await assert.rejects(
    consultarAutorizacao({
      globoId: 'x',
      AbortController,
      timeoutMs: 1,
      fetch: async () => {
        tentativas++
        throw new Error('offline')
      },
    }),
    /timeout após 1 ms/,
  )
  assert.equal(tentativas, 1, 'o prazo total impede a tentativa adicional')
})

// --- medidor --------------------------------------------------------------
test('medidor: soma no mesmo dia e zera no dia seguinte, mantendo o total', () => {
  const d1 = new Date(2026, 11, 18, 10)
  const d2 = new Date(2026, 11, 19, 0, 1)
  let m = somarPageview(null, d1)
  assert.deepEqual(m, { dia: '2026-12-18', views: 1, total: 1 })
  m = somarPageview(m, d1)
  assert.deepEqual(m, { dia: '2026-12-18', views: 2, total: 2 })
  m = somarPageview(m, d2)
  assert.deepEqual(m, { dia: '2026-12-19', views: 1, total: 3 })
})

test('medidor: usa a data local, não UTC', () => {
  assert.equal(diaLocal(new Date(2026, 0, 5, 23, 30)), '2026-01-05')
})

test('medidor: persiste no armazenamento e zera', () => {
  const arm = criarArmazenamento(storageFalso())
  const med = criarMedidor(arm, () => new Date(2026, 11, 18))
  med.contarPageview()
  assert.equal(med.contarPageview().views, 2)
  med.zerar()
  assert.equal(med.contarPageview().views, 1)
})

// --- motor ----------------------------------------------------------------
test('motor: com a configuração padrão, exibe o botão sempre', () => {
  const d = decidir(ctxHome, { views: 1 }, regrasDaConfiguracao(PADRAO))
  assert.equal(d.acoes.length, 1)
  assert.equal(d.acoes[0].container, 'mobiliarioBotao')
  assert.equal(d.acoes[0].atrasoMs, 3000)
  assert.equal(d.avaliacao[0].atendida, true)
})

test('motor: respeita viewsMin e viewsMax e explica o motivo', () => {
  const regras = regrasDaConfiguracao({ ...PADRAO, exibirAPartirDe: 3, exibirAte: 5 })
  assert.equal(decidir(ctxHome, { views: 2 }, regras).acoes.length, 0)
  assert.match(decidir(ctxHome, { views: 2 }, regras).motivo, /views 2 < 3/)
  assert.equal(decidir(ctxHome, { views: 3 }, regras).acoes.length, 1)
  assert.equal(decidir(ctxHome, { views: 5 }, regras).acoes.length, 1)
  assert.match(decidir(ctxHome, { views: 6 }, regras).motivo, /views 6 > 5/)
})

test('motor: só exibe o botão quando a autorização está confirmada como falsa', () => {
  const regras = regrasDaConfiguracao(PADRAO)
  assert.equal(decidir({ ...ctxHome, autorizado: true }, { views: 1 }, regras).acoes.length, 0)
  assert.equal(decidir({ ...ctxHome, autorizado: false }, { views: 1 }, regras).acoes.length, 1)
  assert.equal(decidir({ ...ctxHome, autorizado: null }, { views: 1 }, regras).acoes.length, 0)
})

test('motor: condição desconhecida não passa (falha fechada)', () => {
  const regras = [{ id: 'x', condicoes: { naoExiste: true }, acao: {} }]
  const d = decidir(ctxHome, { views: 1 }, regras)
  assert.equal(d.acoes.length, 0)
  assert.match(d.motivo, /condição desconhecida: naoExiste/)
})

// --- métricas -------------------------------------------------------------
test('métricas: rótulo no formato do tiny', () => {
  assert.equal(montarRotulo(ctxHome, 'mobiliarioBotao', 'semcookie_dm_pd_jantiga'), 'og_hs_desl_btopo_desk_semcookie_dm_pd_jantiga')
  const exc = { ...ctxHome, tipoConteudo: 'materia', conteudoExclusivo: true, logado: true, dispositivo: 'mobi' }
  assert.equal(montarRotulo(exc, 'mobiliarioBotao', 'r'), 'og_exc_log_btopo_mobi_r')
  const por = { ...ctxHome, tipoConteudo: 'materia' }
  assert.equal(montarRotulo(por, 'mobiliarioFooter', 'r'), 'og_por_desl_footer_desk_r')
})

test('métricas: nomes de ação de exibição e clique', () => {
  assert.equal(acaoExibicao('mobiliarioBotao', 'venda'), 'Exibicao Mobiliario Botao Topo Venda')
  assert.equal(acaoExibicao('mobiliarioBotao', 'hibrida'), 'Exibicao Mobiliario Botao Topo CadVen')
  assert.equal(acaoClique('mobiliarioBotao', 'venda'), 'Clique Mobiliario Botao Venda')
})

test('métricas: só envia ao dataLayer quando habilitado', () => {
  const dl = []
  let enviar = false
  const m = criarMetricas({ enviar: () => enviar, dataLayer: () => dl })
  m.registrar('A', 'r')
  assert.equal(dl.length, 0)
  assert.equal(m.eventos[0].enviado, false)
  enviar = true
  m.registrar('B', 'r')
  assert.deepEqual(dl, [{ event: 'EventoGAPiano', eventoGACategoria: 'Piano', eventoGAAcao: 'B', eventoGARotulo: 'r' }])
})

// --- aplicador, configuração, contexto ------------------------------------
test('aplicador: destino com rótulo em interno_campanha e url_retorno', () => {
  const url = new URL(montarDestino(PADRAO.urlOferta, 'og_hs_desl_btopo_desk_x', 'https://oglobo.globo.com/'))
  assert.equal(url.searchParams.get('interno_campanha'), 'og_hs_desl_btopo_desk_x')
  assert.equal(url.searchParams.get('url_retorno'), 'https://oglobo.globo.com/')
  assert.equal(url.hostname, 'ofertasglobo14.oglobo.globo.com')
})

test('configuração: alterar persiste e restaurar volta ao padrão', () => {
  const storage = storageFalso()
  const c = criarConfiguracao(criarArmazenamento(storage))
  c.alterar({ exibirAPartirDe: 4 })
  assert.equal(criarConfiguracao(criarArmazenamento(storage)).get().exibirAPartirDe, 4)
  c.restaurar()
  assert.equal(criarConfiguracao(criarArmazenamento(storage)).get().exibirAPartirDe, 1)
})

test('contexto: lê cookie pelo nome exato', () => {
  assert.equal(lerCookie('a=1; GLOBO_ID=abc; b=2', 'GLOBO_ID'), 'abc')
  assert.equal(lerCookie('XGLOBO_ID=abc', 'GLOBO_ID'), null)
})

test('contexto: extrai globoId do payload JWT do cookie', () => {
  const payload = btoa(JSON.stringify({ globoId: 'id-teste' })).replace(/=/g, '')
  assert.equal(extrairGloboId(`header.${payload}.signature`), 'id-teste')
  assert.equal(extrairGloboId('id-teste'), 'id-teste')
  assert.throws(() => extrairGloboId('header.e30.signature'), /sem claim globoId/)
  assert.throws(() => extrairGloboId('header.!!.signature'), /sem claim globoId/)
})

// --- log ------------------------------------------------------------------
import { criarLog } from '../src/log.js'

test('log: etiqueta "POC editora" com estilo; info agrupa detalhes, aviso usa warn', () => {
  const chamadas = []
  const fake = {
    info: (...a) => chamadas.push(['info', ...a]),
    warn: (...a) => chamadas.push(['warn', ...a]),
    error: (...a) => chamadas.push(['error', ...a]),
    log: (...a) => chamadas.push(['log', ...a]),
    groupCollapsed: (...a) => chamadas.push(['group', ...a]),
    groupEnd: () => chamadas.push(['groupEnd']),
  }
  const log = criarLog(fake)
  log.info('decisão: botaoAssine', { a: 1 })
  assert.equal(chamadas[0][0], 'group')
  assert.equal(chamadas[0][1], '%cPOC editora%c decisão: botaoAssine')
  assert.match(chamadas[0][2], /background:#6d28d9/)
  assert.deepEqual(chamadas[1], ['log', { a: 1 }])
  assert.deepEqual(chamadas[2], ['groupEnd'])
  log.aviso('Piano ativo', { x: 1 })
  assert.equal(chamadas[3][0], 'warn')
  assert.deepEqual(chamadas[3].at(-1), { x: 1 })
})
