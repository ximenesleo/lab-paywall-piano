// Testes de unidade dos módulos puros (sem DOM).
import { test } from 'node:test'
import assert from 'node:assert/strict'

import { criarArmazenamento } from '../src/armazenamento.js'
import { consultarAutorizacao } from '../src/autorizacao.js'
import { criarConfiguracao, PADRAO } from '../src/configuracao.js'
import { extrairGloboId, lerCookie } from '../src/contexto.js'
import { contarMedidores, criarMedidores, diaLocal, somarPageview } from '../src/medidor.js'
import { acaoClique, acaoExibicao, criarMetricas, montarRotulo } from '../src/metricas.js'
import { avaliarCondicao, decidir, validarPublicacao } from '../src/motor.js'
import PUBLICACAO from '../src/publicacao.json' with { type: 'json' }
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

test('medidores: cada um conta só o pageview que atende ao seu "conta"', () => {
  const defs = PUBLICACAO.medidores
  const d = new Date(2026, 11, 19, 10)
  const materia = { tipoConteudoPiano: 'materia', conteudoExclusivo: false }
  let r = contarMedidores(defs, {}, materia, d)
  assert.deepEqual(r.contagens, { pageviews_diario: 1, porosas_diario: 1 })
  assert.deepEqual(r.contou, ['pageviews_diario', 'porosas_diario'])

  r = contarMedidores(defs, r.estado, { tipoConteudoPiano: 'Página', conteudoExclusivo: false }, d)
  assert.deepEqual(r.contagens, { pageviews_diario: 2, porosas_diario: 1 }, 'home não conta como porosa')
  r = contarMedidores(defs, r.estado, { tipoConteudoPiano: 'materia', conteudoExclusivo: true }, d)
  assert.deepEqual(r.contagens, { pageviews_diario: 3, porosas_diario: 1 }, 'exclusiva não conta como porosa')
  r = contarMedidores(defs, r.estado, materia, d)
  assert.equal(r.contagens.porosas_diario, 2)
})

test('medidores: contagem de outro dia vale 0, mesmo sem contar hoje', () => {
  const ontem = { porosas_diario: { dia: '2026-12-18', views: 9, total: 9 } }
  const r = contarMedidores(PUBLICACAO.medidores, ontem, { tipoConteudoPiano: 'Página' }, new Date(2026, 11, 19))
  assert.equal(r.contagens.porosas_diario, 0)
  assert.deepEqual(r.estado.porosas_diario, ontem.porosas_diario, 'estado não muda se não contou')
})

test('medidores: persistem no armazenamento e zeram', () => {
  const arm = criarArmazenamento(storageFalso())
  const med = criarMedidores(arm, () => new Date(2026, 11, 18))
  med.contar(PUBLICACAO.medidores, {})
  assert.equal(med.contar(PUBLICACAO.medidores, {}).contagens.pageviews_diario, 2)
  med.zerar()
  assert.equal(med.contar(PUBLICACAO.medidores, {}).contagens.pageviews_diario, 1)
})

// --- motor ----------------------------------------------------------------
const varsAnonimo = { tipoConteudoPiano: 'materia', conteudoExclusivo: false, logado: false, autorizado: false, dispositivo: 'desk', nomeEditoriaPiano: 'brasil' }
const med = (porosas, pageviews = porosas) => ({ porosas_diario: porosas, pageviews_diario: pageviews })
const templates = (d) => d.acoes.map((a) => a.template)

test('motor: a publicação embutida é válida', () => {
  assert.deepEqual(validarPublicacao(PUBLICACAO), [])
})

test('motor: poroso anônimo tem 3 matérias livres; da 4ª em diante, barreira e nada depois', () => {
  for (const n of [1, 2, 3]) assert.deepEqual(templates(decidir(PUBLICACAO, { variaveis: varsAnonimo, medidores: med(n) })), ['botaoAssine'], `pageview ${n}`)
  for (const n of [4, 10]) {
    const d = decidir(PUBLICACAO, { variaveis: varsAnonimo, medidores: med(n) })
    assert.deepEqual(templates(d), ['barreira'], `pageview ${n}`)
    assert.deepEqual(d.avaliacao.map((a) => a.situacao), ['nao_atendida', 'atendida', 'nao_avaliada'])
    assert.match(d.motivo, /botao-assine: parada por barreira-poroso/)
  }
})

test('motor: matéria exclusiva e home não têm barreira de poroso', () => {
  const exc = decidir(PUBLICACAO, { variaveis: { ...varsAnonimo, conteudoExclusivo: true }, medidores: med(9) })
  assert.deepEqual(templates(exc), ['botaoAssine'])
  const home = decidir(PUBLICACAO, { variaveis: { ...varsAnonimo, tipoConteudoPiano: 'Página' }, medidores: med(9) })
  assert.deepEqual(templates(home), ['botaoAssine'])
})

test('motor: assinante não vê barreira nem mobiliário (para na 1ª experiência)', () => {
  const d = decidir(PUBLICACAO, { variaveis: { ...varsAnonimo, logado: true, autorizado: true }, medidores: med(20) })
  assert.deepEqual(d.acoes, [])
  assert.deepEqual(d.avaliacao.map((a) => a.situacao), ['atendida', 'nao_avaliada', 'nao_avaliada'])
  assert.equal(d.avaliacao[0].parou, true)
})

test('motor: autorização desconhecida (null) não exibe nada', () => {
  const d = decidir(PUBLICACAO, { variaveis: { ...varsAnonimo, autorizado: null }, medidores: med(9) })
  assert.deepEqual(d.acoes, [])
})

test('motor: ações saem com experiência, versão e execucaoId', () => {
  const d = decidir(PUBLICACAO, { variaveis: varsAnonimo, medidores: med(4) }, { execucaoId: 'ex-1' })
  assert.equal(d.acoes[0].experiencia, 'barreira-poroso')
  assert.equal(d.acoes[0].versao, PUBLICACAO.versao)
  assert.equal(d.acoes[0].execucaoId, 'ex-1')
  assert.equal(d.acoes[0].container, 'barreiraJornada')
})

test('motor: operadores genéricos', () => {
  const e = { variaveis: { a: 'x', n: 3, b: null }, medidores: { m: 2 } }
  assert.equal(avaliarCondicao({ variavel: 'a', op: '=', valor: 'x' }, e), null)
  assert.equal(avaliarCondicao({ variavel: 'a', op: '!=', valor: 'y' }, e), null)
  assert.equal(avaliarCondicao({ variavel: 'n', op: '>=', valor: 3 }, e), null)
  assert.equal(avaliarCondicao({ variavel: 'n', op: '<=', valor: 3 }, e), null)
  assert.equal(avaliarCondicao({ variavel: 'a', op: 'em', valor: ['x', 'z'] }, e), null)
  assert.equal(avaliarCondicao({ medidor: 'm', op: '>=', valor: 2 }, e), null)
  assert.match(avaliarCondicao({ medidor: 'm', op: '>=', valor: 3 }, e), /medidor m 2 não >= 3/)
  assert.match(avaliarCondicao({ variavel: 'b', op: '>=', valor: 0 }, e), /b null não >= 0/)
  assert.match(avaliarCondicao({ variavel: 'b', op: '=', valor: false }, e), /não =/, 'null não é false')
})

test('motor: publicação inválida não exibe nada e explica os erros', () => {
  const pub = structuredClone(PUBLICACAO)
  pub.experiencias[1].condicoes.push({ variavel: 'naoExiste', op: '=', valor: true })
  pub.experiencias[2].condicoes.push({ variavel: 'autorizado', op: '=', valor: 'sim' })
  pub.experiencias[2].condicoes.push({ medidor: 'mensal', op: '>=', valor: 1 })
  pub.experiencias[0].condicoes.push({ variavel: 'logado', op: '~', valor: true })
  const erros = validarPublicacao(pub)
  assert.equal(erros.length, 4)
  assert.ok(erros.some((e) => /variável fora do catálogo "naoExiste"/.test(e)))
  assert.ok(erros.some((e) => /"autorizado" não é do tipo booleano/.test(e)))
  assert.ok(erros.some((e) => /medidor desconhecido "mensal"/.test(e)))
  assert.ok(erros.some((e) => /operador desconhecido "~"/.test(e)))
  const d = decidir(pub, { variaveis: varsAnonimo, medidores: med(9) })
  assert.deepEqual(d.acoes, [])
  assert.match(d.motivo, /publicação inválida/)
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
  assert.equal(acaoExibicao('barreiraJornada', 'venda'), 'Exibicao Barreira Venda')
  assert.equal(acaoClique('barreiraJornada', 'venda'), 'Clique Barreira Venda')
  const por = { ...ctxHome, tipoConteudo: 'materia' }
  assert.equal(montarRotulo(por, 'barreiraJornada', 'semcookie_dm_pd_jantiga'), 'og_por_desl_bar_desk_semcookie_dm_pd_jantiga')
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
  c.alterar({ atrasoMs: 0 })
  assert.equal(criarConfiguracao(criarArmazenamento(storage)).get().atrasoMs, 0)
  c.restaurar()
  assert.equal(criarConfiguracao(criarArmazenamento(storage)).get().atrasoMs, PADRAO.atrasoMs)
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
