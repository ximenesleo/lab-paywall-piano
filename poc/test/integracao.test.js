// Integração: roda o userscript gerado (poc-botao.user.js) em jsdom sobre o HTML real da home do O Globo
// (sem os scripts da página). O "npm test" gera o arquivo antes (pretest).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM, VirtualConsole } from 'jsdom'

const __dirname = import.meta.dirname
const HOME = fs.readFileSync(path.join(__dirname, 'fixtures/oglobo-home-2026-12-18.html'), 'utf8')
// Matéria porosa (content_access_control 0), baixada sem cookies em 19/12/2026 e sem os <script>.
const MATERIA = fs.readFileSync(path.join(__dirname, 'fixtures/oglobo-materia-porosa-2026-12-19.html'), 'utf8')
const URL_MATERIA = 'https://oglobo.globo.com/brasil/noticia/2026/12/18/cnh-para-adolescentes-veja-ponto-a-ponto-o-que-muda.ghtml'
const SCRIPT = fs.readFileSync(path.join(__dirname, '../poc-botao.user.js'), 'utf8')
const esperar = (ms) => new Promise((r) => setTimeout(r, ms))
// O estado vem do realm do jsdom; o JSON do Node o traz para cá (deepStrictEqual compara protótipos).
const estadoDe = (w) => JSON.parse(JSON.stringify(w.pocBotao.estado()))

// Abre a página. "antes" roda antes do userscript (cookies, localStorage, config, listeners).
function abrir({ html = HOME, url = 'https://oglobo.globo.com/', globais = {}, mobile = false, antes, fetchBarramento } = {}) {
  const dom = new JSDOM(html, {
    url,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(), // silencia avisos de CSS do jsdom
  })
  const w = dom.window
  w.matchMedia = () => ({ matches: mobile })
  w.AbortController = globalThis.AbortController
  w.TextDecoder = globalThis.TextDecoder
  w.fetch =
    fetchBarramento ??
    (async () => ({
      ok: true,
      status: 200,
      json: async () => ({ autorizado: false, motivo: 'nao_autorizado' }),
    }))
  if (mobile) w.ontouchstart = null
  w.performance.getEntriesByType = () => []
  Object.assign(w, { tipoConteudoPiano: 'Página', conteudoExclusivo: false, nomeEditoriaPiano: '' }, globais)
  w.console.info = () => {}
  w.console.warn = () => {}
  if (antes) antes(w)
  w.eval(SCRIPT)
  return w
}

const semAtraso = (extra = {}) => (w) =>
  w.localStorage.setItem('poc_botao_config', JSON.stringify({ atrasoMs: 0, navegar: false, mostrarPainel: false, ...extra }))

test('home deslogado: exibe o botão no #custom_subscribe_button e gera a métrica do tiny', async () => {
  const w = abrir({ antes: semAtraso() })
  await esperar(50)
  const box = w.document.querySelector('#custom_subscribe_button .poc-mobiliarioBotao')
  assert.ok(box, 'botão inserido')
  assert.equal(box.shadowRoot.querySelector('button').textContent.replace(/\s+/g, ' ').trim(), 'Assine por R$1,90/mês')
  const [ev] = estadoDe(w).eventos
  assert.equal(ev.eventoGAAcao, 'Exibicao Mobiliario Botao Topo Venda')
  assert.equal(ev.eventoGARotulo, 'og_hs_desl_btopo_desk_semcookie_dm_pd_jantiga')
  assert.equal(ev.enviado, false, 'GA simulado por padrão')
  assert.equal(w.dataLayer, undefined, 'nada no dataLayer')
})

test('respeita o atraso padrão de 3 s', async () => {
  const w = abrir({ antes: (w) => w.localStorage.setItem('poc_botao_config', JSON.stringify({ mostrarPainel: false })) })
  await esperar(100)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
})

test('clique: métrica de clique com o mesmo rótulo da exibição', async () => {
  const w = abrir({ antes: semAtraso() })
  await esperar(50)
  w.document.querySelector('.poc-mobiliarioBotao').shadowRoot.querySelector('button').click()
  const eventos = estadoDe(w).eventos
  assert.equal(eventos[1].eventoGAAcao, 'Clique Mobiliario Botao Venda')
  assert.equal(eventos[1].eventoGARotulo, eventos[0].eventoGARotulo)
})

test('matéria exclusiva, logado, mobile: rótulo og_exc_log_btopo_mobi', async () => {
  const w = abrir({
    globais: { tipoConteudoPiano: 'materia', conteudoExclusivo: true },
    mobile: true,
    antes: (w) => { w.document.cookie = 'GLOBO_ID=x'; semAtraso()(w) },
  })
  await esperar(50)
  const [ev] = estadoDe(w).eventos
  assert.equal(ev.eventoGARotulo, 'og_exc_log_btopo_mobi_semcookie_dm_pd_jantiga')
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao').shadowRoot.querySelector('button').textContent, 'Assine')
})

test('autorizado: consulta o Barramento e não exibe nem registra o botão', async () => {
  let chamada
  const w = abrir({
    fetchBarramento: async (...args) => {
      chamada = args
      return { ok: true, status: 200, json: async () => ({ autorizado: true, motivo: 'autorizado' }) }
    },
    antes: (w) => {
      const payload = btoa(JSON.stringify({ globoId: 'id-teste' })).replace(/=/g, '')
      w.document.cookie = `GLOBO_ID=header.${payload}.signature`
      semAtraso()(w)
    },
  })
  await esperar(50)

  assert.equal(chamada[1].method, 'POST')
  assert.deepEqual(JSON.parse(chamada[1].body), { usuarioId: 'id-teste', codigoProduto: 'OG03' })
  assert.equal(estadoDe(w).autorizacao.status, 'autorizado')
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
  assert.equal(estadoDe(w).eventos.length, 0)
})

test('falha de rede transitória: repete uma vez e decide pela resposta do Barramento', async () => {
  let tentativas = 0
  const w = abrir({
    fetchBarramento: async () => {
      tentativas++
      if (tentativas === 1) throw new Error('NetworkError')
      return { ok: true, status: 200, json: async () => ({ autorizado: false, motivo: 'INEXISTENTE' }) }
    },
    antes: (w) => {
      w.document.cookie = 'GLOBO_ID=x'
      semAtraso({ mostrarPainel: true })(w)
    },
  })
  await esperar(650)

  assert.equal(tentativas, 2)
  assert.equal(estadoDe(w).autorizacao.status, 'nao_autorizado')
  assert.ok(w.document.querySelector('.poc-mobiliarioBotao'))
  assert.doesNotMatch(w.document.querySelector('.poc-painel').textContent, /erro:/)
})

test('Barramento indisponível: falha fechada e mostra erro no painel', async () => {
  let tentativas = 0
  const w = abrir({
    fetchBarramento: async () => {
      tentativas++
      throw new Error('offline')
    },
    antes: (w) => {
      w.document.cookie = 'GLOBO_ID=x'
      semAtraso({ mostrarPainel: true })(w)
    },
  })
  await esperar(650)

  assert.equal(tentativas, 2)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
  assert.equal(estadoDe(w).autorizacao.status, 'erro')
  assert.match(estadoDe(w).erro, /falha de rede após 2 tentativas: offline/)
  const painel = w.document.querySelector('.poc-painel')
  assert.match(painel.textContent, /autorização: não confirmada/)
  assert.match(painel.textContent, /erro: falha de rede após 2 tentativas: offline/)
})

// --- etapa 3: publicação, medidores e barreira do conteúdo poroso -----------------------------
const hojeLocal = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const comMedidores = (porosas, pageviews = porosas) => (w) =>
  w.localStorage.setItem(
    'poc_medidores_v1',
    JSON.stringify({
      porosas_diario: { dia: hojeLocal(), views: porosas, total: porosas },
      pageviews_diario: { dia: hojeLocal(), views: pageviews, total: pageviews },
    }),
  )
const ouvirPublicidade = (w) => {
  w.__sinais = []
  w.document.addEventListener('blockForAds', () => w.__sinais.push('blockForAds'))
  w.document.addEventListener('clearForAds', (e) => w.__sinais.push(`clearForAds:${e.detail.origem}`))
}
// Matéria porosa: "anteriores" é quantas matérias porosas já foram lidas hoje.
const abrirMateria = ({ anteriores = 0, antes, ...resto } = {}) =>
  abrir({
    html: MATERIA,
    url: URL_MATERIA,
    globais: { tipoConteudoPiano: 'materia', conteudoExclusivo: false, nomeEditoriaPiano: 'brasil' },
    ...resto,
    antes: (w) => {
      semAtraso()(w)
      comMedidores(anteriores)(w)
      ouvirPublicidade(w)
      antes?.(w)
    },
  })
const paragrafosVisiveis = (w) =>
  [...w.document.querySelectorAll('#mc-article-body .content-text')].filter((p) => p.style.display !== 'none').length

test('poroso anônimo: as 3 primeiras matérias do dia são livres, com botão e sem barreira', async () => {
  const w = abrirMateria({ anteriores: 2 }) // vira a 3ª
  await esperar(50)
  const e = estadoDe(w)
  assert.equal(e.medidores.porosas_diario, 3)
  assert.equal(w.document.querySelector('.poc-barreiraJornada'), null)
  assert.ok(w.document.querySelector('.poc-mobiliarioBotao'))
  assert.ok(paragrafosVisiveis(w) > 1)
  assert.deepEqual(w.__sinais, ['clearForAds:decisao_poc'])
  assert.equal(w.hasPaywall, false)
})

test('poroso anônimo: a 4ª matéria do dia mostra a barreira, esconde a matéria e não mostra o botão', async () => {
  const w = abrirMateria({ anteriores: 3 })
  await esperar(50)
  const e = estadoDe(w)
  assert.equal(e.medidores.porosas_diario, 4)

  const barreira = w.document.querySelector('body > .poc-barreiraJornada')
  assert.ok(barreira, 'barreira no body')
  assert.equal(barreira.dataset.experiencia, 'barreira-poroso')
  assert.match(barreira.shadowRoot.querySelector('h2').textContent, /3 matérias gratuitas/)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null, 'barreira para a avaliação: sem botão')

  assert.ok(w.document.querySelectorAll('#mc-article-body .content-text').length > 1, 'fixture tem parágrafos')
  assert.equal(paragrafosVisiveis(w), 1, 'só o 1º parágrafo fica visível')
  assert.equal(w.document.documentElement.style.overflow, 'hidden')
  assert.deepEqual(w.__sinais, ['blockForAds'])
  assert.equal(w.hasPaywall, true)

  assert.deepEqual(e.decisao.avaliacao.map((a) => [a.experiencia, a.situacao]), [
    ['assinante-sem-intervencao', 'nao_atendida'],
    ['barreira-poroso', 'atendida'],
    ['botao-assine', 'nao_avaliada'],
  ])
  const [ev] = e.eventos
  assert.equal(ev.eventoGAAcao, 'Exibicao Barreira Venda')
  assert.equal(ev.eventoGARotulo, 'og_por_desl_bar_desk_semcookie_dm_pd_jantiga')
  assert.equal(ev.execucao.experiencia, 'barreira-poroso')
  assert.equal(ev.execucao.versao, 1)
  assert.ok(ev.execucao.execucaoId)
  assert.equal(ev.enviado, false, 'GA simulado')
})

test('barreira: clique registra a métrica com o mesmo rótulo e monta o destino da oferta', async () => {
  const w = abrirMateria({ anteriores: 3 })
  await esperar(50)
  w.document.querySelector('.poc-barreiraJornada').shadowRoot.querySelector('button').click()
  const [exib, clique] = estadoDe(w).eventos
  assert.equal(clique.eventoGAAcao, 'Clique Barreira Venda')
  assert.equal(clique.eventoGARotulo, exib.eventoGARotulo)
})

test('home e matéria exclusiva não contam no medidor poroso', async () => {
  const home = abrir({ antes: (w) => { semAtraso()(w); comMedidores(3, 3)(w) } })
  await esperar(20)
  assert.deepEqual(estadoDe(home).medidores, { pageviews_diario: 4, porosas_diario: 3 })
  assert.equal(home.document.querySelector('.poc-barreiraJornada'), null)

  const exc = abrirMateria({ anteriores: 3, globais: { tipoConteudoPiano: 'materia', conteudoExclusivo: true } })
  await esperar(50)
  assert.equal(estadoDe(exc).medidores.porosas_diario, 3)
  assert.deepEqual(estadoDe(exc).contou, ['pageviews_diario'])
  assert.equal(exc.document.querySelector('.poc-barreiraJornada'), null)
})

test('assinante: na 4ª matéria porosa não vê barreira nem botão', async () => {
  const w = abrirMateria({
    anteriores: 3,
    fetchBarramento: async () => ({ ok: true, status: 200, json: async () => ({ autorizado: true, motivo: 'autorizado' }) }),
    antes: (w) => (w.document.cookie = 'GLOBO_ID=x'),
  })
  await esperar(50)
  const e = estadoDe(w)
  assert.equal(e.medidores.porosas_diario, 4, 'o medidor conta, mas a regra não se aplica')
  assert.equal(w.document.querySelector('.poc-barreiraJornada'), null)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
  assert.equal(paragrafosVisiveis(w) > 1, true)
  assert.deepEqual(e.decisao.avaliacao.map((a) => a.situacao), ['atendida', 'nao_avaliada', 'nao_avaliada'])
  assert.deepEqual(w.__sinais, ['clearForAds:decisao_poc'])
  assert.equal(e.eventos.length, 0)
})

test('logado não autorizado: mesma regra do anônimo', async () => {
  const w = abrirMateria({ anteriores: 3, antes: (w) => (w.document.cookie = 'GLOBO_ID=x') })
  await esperar(50)
  assert.ok(w.document.querySelector('.poc-barreiraJornada'))
  assert.equal(estadoDe(w).eventos[0].eventoGARotulo, 'og_por_log_bar_desk_semcookie_dm_pd_jantiga')
})

test('Barramento indisponível na 4ª matéria: não exibe a barreira e libera a publicidade (fail_open)', async () => {
  const w = abrirMateria({
    anteriores: 3,
    fetchBarramento: async () => { throw new Error('offline') },
    antes: (w) => (w.document.cookie = 'GLOBO_ID=x'),
  })
  await esperar(650)
  assert.equal(w.document.querySelector('.poc-barreiraJornada'), null)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
  assert.equal(paragrafosVisiveis(w) > 1, true)
  assert.deepEqual(w.__sinais, ['clearForAds:fail_open'])
})

test('publicação local: pocBotao.config({publicacao}) troca as regras sem rebuild', async () => {
  const base = abrir({ antes: semAtraso() })
  const pub = base.pocBotao.publicacao()
  pub.versao = 99
  pub.experiencias.find((x) => x.id === 'barreira-poroso').condicoes.find((c) => c.medidor).valor = 2
  const w = abrirMateria({ anteriores: 1, antes: (w) => semAtraso({ publicacao: pub })(w) })
  await esperar(50)
  assert.ok(w.document.querySelector('.poc-barreiraJornada'), 'barreira já na 2ª')
  assert.equal(estadoDe(w).publicacao.versao, 99)
  assert.equal(estadoDe(w).publicacao.propria, true)
})

test('publicação inválida: nada é exibido e o erro aparece no painel', async () => {
  const pub = structuredClone(abrir({ antes: semAtraso() }).pocBotao.publicacao())
  pub.experiencias[2].condicoes.push({ variavel: 'naoExiste', op: '=', valor: true })
  const w = abrirMateria({ anteriores: 5, antes: (w) => semAtraso({ publicacao: pub, mostrarPainel: true })(w) })
  await esperar(50)
  assert.equal(w.document.querySelector('.poc-barreiraJornada'), null)
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao'), null)
  assert.match(estadoDe(w).decisao.motivo, /variável fora do catálogo "naoExiste"/)
  assert.match(w.document.querySelector('.poc-painel').textContent, /erro: publicação inválida/)
})

test('medidor zera quando muda o dia', () => {
  const w = abrir({
    antes: (w) => {
      semAtraso()(w)
      w.localStorage.setItem('poc_medidores_v1', JSON.stringify({ pageviews_diario: { dia: '2000-01-01', views: 50, total: 50 } }))
    },
  })
  assert.equal(estadoDe(w).medidores.pageviews_diario, 1)
})
