// Integração: roda o userscript gerado (poc-botao.user.js) em jsdom sobre o HTML real da home do O Globo
// (sem os scripts da página). O "npm test" gera o arquivo antes (pretest).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM, VirtualConsole } from 'jsdom'

const __dirname = import.meta.dirname
const HTML = fs.readFileSync(path.join(__dirname, 'fixtures/oglobo-home-2026-12-18.html'), 'utf8')
const SCRIPT = fs.readFileSync(path.join(__dirname, '../poc-botao.user.js'), 'utf8')
const esperar = (ms) => new Promise((r) => setTimeout(r, ms))

// Abre a página. "antes" roda antes do userscript (cookies, localStorage, config).
function abrir({ globais = {}, mobile = false, antes } = {}) {
  const dom = new JSDOM(HTML, {
    url: 'https://oglobo.globo.com/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(), // silencia avisos de CSS do jsdom
  })
  const w = dom.window
  w.matchMedia = () => ({ matches: mobile })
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
  const [ev] = w.pocBotao.estado().eventos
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
  const eventos = w.pocBotao.estado().eventos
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
  const [ev] = w.pocBotao.estado().eventos
  assert.equal(ev.eventoGARotulo, 'og_exc_log_btopo_mobi_semcookie_dm_pd_jantiga')
  assert.equal(w.document.querySelector('.poc-mobiliarioBotao').shadowRoot.querySelector('button').textContent, 'Assine')
})

test('medidor diário: só exibe a partir do pageview configurado', async () => {
  const hoje = new Date()
  const dia = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`
  const com = (views) => abrir({ antes: (w) => { semAtraso({ exibirAPartirDe: 3 })(w); w.localStorage.setItem('poc_medidor_v1', JSON.stringify({ dia, views, total: views })) } })

  const segundo = com(1) // vira o 2º pageview
  await esperar(50)
  assert.equal(segundo.pocBotao.estado().medidor.views, 2)
  assert.equal(segundo.document.querySelector('.poc-mobiliarioBotao'), null)

  const terceiro = com(2)
  await esperar(50)
  assert.ok(terceiro.document.querySelector('.poc-mobiliarioBotao'))
})

test('medidor zera quando muda o dia', () => {
  const w = abrir({ antes: (w) => { semAtraso()(w); w.localStorage.setItem('poc_medidor_v1', JSON.stringify({ dia: '2000-01-01', views: 50, total: 50 })) } })
  const m = w.pocBotao.estado().medidor
  assert.equal(m.views, 1)
  assert.equal(m.total, 51)
})
