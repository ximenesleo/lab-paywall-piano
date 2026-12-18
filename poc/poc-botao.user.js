// ==UserScript==
// @name         POC Botão Assine (sem Piano)
// @description  Exibe o botão "Assine" do O Globo com motor, medidor e métricas próprios, sem depender do Piano nem do tiny
// @version      0.2
// @match        https://oglobo.globo.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==
(function () {
  'use strict'
  if (window.pocBotao) return

  // ---------------------------------------------------------------------------
  // Configuração. Pode ser alterada no console: pocBotao.config({ ... })
  // ---------------------------------------------------------------------------
  const CHAVE_CONFIG = 'poc_botao_config'
  const CHAVE_MEDIDOR = 'poc_medidor_v1'

  const PADRAO = {
    // Regra de exibição: o botão aparece quando a contagem do dia fica entre os limites.
    // 1 e null = sempre aparece.
    exibirAPartirDe: 1,
    exibirAte: null,
    atrasoMs: 3000, // timer observado na experiência EXG8E6EYZ2JG
    // Dados que hoje vêm do setResponseVariable do painel.
    rotuloGa: 'semcookie_dm_pd_jantiga',
    tipo: 'venda',
    urlOferta: 'https://ofertasglobo14.oglobo.globo.com/?campanha=sim&interno_origem=siteoglobo&interno_midia=display&interno_campanha=',
    // Segurança da POC: por padrão não envia nada ao GA de produção nem redireciona.
    enviarGA: false,
    navegar: true,
    mostrarPainel: true,
  }

  function lerJSON(chave, padrao) {
    try {
      const v = JSON.parse(localStorage.getItem(chave))
      return v && typeof v === 'object' ? v : padrao
    } catch (e) {
      return padrao
    }
  }

  let config = { ...PADRAO, ...lerJSON(CHAVE_CONFIG, {}) }

  // ---------------------------------------------------------------------------
  // Contexto: só fontes da própria página (CMS) e cookies da Globo
  // ---------------------------------------------------------------------------
  function lerCookie(nome) {
    const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + nome + '=([^;]*)'))
    return m ? m[1] : null
  }

  function ehMobile() {
    // mesma regra do tiny: tela de toque e largura até 768 px
    const toque = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    return toque && window.matchMedia('(max-width: 768px)').matches
  }

  function coletarContexto() {
    const tipoConteudo = window.tipoConteudoPiano // definido por script inline do CMS
    const exclusivo = window.conteudoExclusivo === true || window.conteudoExclusivo === 'true'
    return {
      url: location.origin + location.pathname,
      tipoConteudo: tipoConteudo ?? null,
      conteudoExclusivo: exclusivo,
      editoria: window.nomeEditoriaPiano ?? null,
      // Mesma fonte que o tiny usa para "logado". Autorização (Barramento) fica para a próxima etapa.
      logado: Boolean(lerCookie('GLOBO_ID')),
      dispositivo: ehMobile() ? 'mobi' : 'desk',
    }
  }

  // ---------------------------------------------------------------------------
  // Medidor próprio: contagem de pageviews por navegador, janela diária
  // ---------------------------------------------------------------------------
  function hoje() {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  function contarPageview() {
    const m = lerJSON(CHAVE_MEDIDOR, {})
    const dia = hoje()
    const novo = {
      dia,
      views: m.dia === dia ? (m.views || 0) + 1 : 1,
      total: (m.total || 0) + 1,
    }
    localStorage.setItem(CHAVE_MEDIDOR, JSON.stringify(novo))
    return novo
  }

  // ---------------------------------------------------------------------------
  // Motor de decisão: contexto + medidor -> lista de ações (catálogo fechado)
  // ---------------------------------------------------------------------------
  // eslint-disable-next-line no-unused-vars -- o contexto entra nas próximas regras (logado, tipo de conteúdo)
  function decidir(_ctx, medidor, cfg) {
    const motivos = []
    if (medidor.views < cfg.exibirAPartirDe) motivos.push(`views ${medidor.views} < ${cfg.exibirAPartirDe}`)
    if (cfg.exibirAte != null && medidor.views > cfg.exibirAte) motivos.push(`views ${medidor.views} > ${cfg.exibirAte}`)
    if (motivos.length) return { acoes: [], motivo: motivos.join('; ') }
    return {
      motivo: 'regra atendida',
      acoes: [
        {
          tipo: 'exibirTemplate',
          template: 'botaoAssine',
          container: 'mobiliarioBotao',
          atrasoMs: cfg.atrasoMs,
          respostas: { template: 'mobiliarioBotao', acaoGa: '', rotuloGa: cfg.rotuloGa },
          tipoMobiliario: cfg.tipo,
        },
      ],
    }
  }

  // ---------------------------------------------------------------------------
  // Métricas: mesmo formato do tiny (EventoGAPiano)
  // ---------------------------------------------------------------------------
  const TIPOS = { venda: 'Venda', cadastro: 'Cadastro', hibrida: 'CadVen', recirculacao: 'Recirculacao', degustacao: 'Degustacao' }
  const OBJETO = { mobiliarioBotao: 'btopo', mobiliarioFooter: 'footer', barreiraJornada: 'bar' }

  function rotulo(ctx, container, rotuloGa) {
    const conteudo = ctx.tipoConteudo === 'Página' ? 'hs' : ctx.conteudoExclusivo ? 'exc' : 'por'
    return ['og', conteudo, ctx.logado ? 'log' : 'desl', OBJETO[container], ctx.dispositivo, rotuloGa].filter(Boolean).join('_')
  }

  const eventos = []
  function enviarGA(acao, label) {
    const ev = { event: 'EventoGAPiano', eventoGACategoria: 'Piano', eventoGAAcao: acao, eventoGARotulo: label }
    eventos.push({ ...ev, enviado: config.enviarGA, em: new Date().toISOString() })
    if (config.enviarGA) (window.dataLayer = window.dataLayer || []).push(ev)
    console.info('[poc-botao] GA' + (config.enviarGA ? '' : ' (simulado)'), ev)
    atualizarPainel()
  }

  // ---------------------------------------------------------------------------
  // Aplicação: container, template próprio (Shadow DOM, sem iframe nem postMessage)
  // ---------------------------------------------------------------------------
  const CSS = `
    :host { all: initial; display: flex; align-items: center; height: max-content; z-index: 10; flex-shrink: 0; width: max-content; }
    button {
      font-family: 'Open Sans', Arial, sans-serif; font-weight: 600; color: #000;
      background: #FFC700; border: 1px solid #FFC700; border-radius: 5px; cursor: pointer;
      white-space: nowrap; line-height: 1;
      flex-shrink: 0; width: max-content; box-sizing: border-box;
      display: inline-flex; align-items: center; gap: 1px;
    }
    button.desk { font-size: 14px; height: 27px; min-width: 95px; padding: 0 17px; }
    button.mobi { font-size: 13px; height: 20px; padding: 0 8px; }
    .pequeno { font-size: 10px; font-weight: 400; }
  `

  function aguardar(seletor, limiteMs = 5000) {
    return new Promise((resolve) => {
      const el = document.querySelector(seletor)
      if (el) return resolve(el)
      const obs = new MutationObserver(() => {
        const achou = document.querySelector(seletor)
        if (achou) { obs.disconnect(); resolve(achou) }
      })
      obs.observe(document.documentElement, { childList: true, subtree: true })
      setTimeout(() => { obs.disconnect(); resolve(null) }, limiteMs)
    })
  }

  async function exibirBotao(acao, ctx) {
    const pai = await aguardar('#custom_subscribe_button')
    if (!pai) { estado.erro = 'container #custom_subscribe_button não encontrado'; atualizarPainel(); return }

    const box = document.createElement('div')
    box.className = 'poc-mobiliarioBotao'
    const raiz = box.attachShadow({ mode: 'open' })
    const label = rotulo(ctx, acao.container, acao.respostas.rotuloGa)
    const tipo = TIPOS[acao.tipoMobiliario] || 'Venda'

    raiz.innerHTML = `<style>${CSS}</style>` + (ctx.dispositivo === 'mobi'
      ? '<button class="mobi" type="button">Assine</button>'
      : '<button class="desk" type="button">Assine por <span class="pequeno">R$</span>1,90<span class="pequeno">/mês</span></button>')

    raiz.querySelector('button').addEventListener('click', () => {
      enviarGA(`Clique Mobiliario Botao ${tipo}`, label)
      // Mesmo comportamento do tiny: rótulo no interno_campanha e url_retorno com a página atual
      const destino = new URL(config.urlOferta + encodeURIComponent(label))
      destino.searchParams.set('url_retorno', ctx.url)
      console.info('[poc-botao] destino', destino.href)
      if (config.navegar) setTimeout(() => { location.href = destino.href }, 300)
    })

    pai.appendChild(box)
    estado.exibido = true
    enviarGA(`Exibicao Mobiliario Botao Topo ${tipo}`, label)
    document.dispatchEvent(new CustomEvent('mobiliario:display', { detail: { templateType: 'mobiliarioBotao', origem: 'poc' } }))
  }

  // ---------------------------------------------------------------------------
  // Diagnóstico: o Piano está mesmo bloqueado?
  // ---------------------------------------------------------------------------
  function pianoDetectado() {
    // O que vale é se o código rodou: o tiny cria window.__PAYWALL__ / window.Piano.construtor
    // e o SDK cria tp.experience / tp.api. Requisições bloqueadas pelo uBlock (preloads do HTML)
    // podem aparecer no Resource Timing, então as URLs são só informativas.
    const tp = window.tp
    const sdkGlobal = Boolean(tp && !Array.isArray(tp) && (tp.experience || tp.api))
    const tinyGlobal = Boolean(window.__PAYWALL__ || (window.Piano && window.Piano.construtor))
    const urls = performance.getEntriesByType('resource')
      .map((r) => r.name)
      .filter((u) => /tinypass\.com|piano\.io|paywall\/js\/[^/]*tiny/.test(u))
    return { sdkGlobal, tinyGlobal, ativo: sdkGlobal || tinyGlobal, urls }
  }

  // ---------------------------------------------------------------------------
  // Painel de depuração
  // ---------------------------------------------------------------------------
  let painel
  function atualizarPainel() {
    if (!config.mostrarPainel) { painel && painel.remove(); painel = null; return }
    if (!painel) {
      painel = document.createElement('div')
      painel.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;background:#111;color:#eee;font:12px/1.4 monospace;padding:8px 10px;border-radius:6px;max-width:420px;opacity:.9;pointer-events:none;white-space:pre-wrap'
      document.body.appendChild(painel)
    }
    const p = estado.piano
    painel.textContent = [
      'POC botão (sem Piano)',
      `Piano/tiny: ${p.ativo ? 'ATIVO ⚠' + (p.tinyGlobal ? ' tiny' : '') + (p.sdkGlobal ? ' sdk' : '') : 'não executou ✓'}` +
        (p.urls.length ? ` (${p.urls.length} tentativa(s) de carga)` : ''),
      `pageviews hoje: ${estado.medidor.views} (total ${estado.medidor.total})`,
      `contexto: ${estado.ctx.tipoConteudo || '?'} | ${estado.ctx.logado ? 'logado' : 'deslogado'} | ${estado.ctx.dispositivo}`,
      `decisão: ${estado.decisao.acoes.length ? 'exibir botão' : 'não exibir'} (${estado.decisao.motivo})`,
      estado.exibido ? 'botão exibido ✓' : '',
      estado.erro ? 'erro: ' + estado.erro : '',
      `GA: ${eventos.length} evento(s)${config.enviarGA ? '' : ' simulado(s)'}`,
    ].filter(Boolean).join('\n')
  }

  // ---------------------------------------------------------------------------
  // Execução
  // ---------------------------------------------------------------------------
  const ctx = coletarContexto()
  const medidor = contarPageview()
  const decisao = decidir(ctx, medidor, config)
  const estado = { ctx, medidor, decisao, piano: pianoDetectado(), exibido: false, erro: null }

  console.info('[poc-botao] contexto', ctx, 'medidor', medidor, 'decisão', decisao)
  if (estado.piano.ativo) console.warn('[poc-botao] Piano/tiny parece ativo nesta página', estado.piano)

  for (const acao of decisao.acoes) {
    if (acao.tipo === 'exibirTemplate' && acao.container === 'mobiliarioBotao') {
      setTimeout(() => exibirBotao(acao, ctx), acao.atrasoMs)
    }
  }
  atualizarPainel()
  // revalida a detecção do Piano depois que a página termina de carregar
  setTimeout(() => { estado.piano = pianoDetectado(); atualizarPainel() }, 6000)

  window.pocBotao = {
    estado: () => JSON.parse(JSON.stringify({ ...estado, eventos })),
    config(novo) {
      if (novo) {
        config = { ...config, ...novo }
        localStorage.setItem(CHAVE_CONFIG, JSON.stringify({ ...lerJSON(CHAVE_CONFIG, {}), ...novo }))
      }
      return { ...config }
    },
    resetConfig() { localStorage.removeItem(CHAVE_CONFIG); config = { ...PADRAO }; return config },
    zerarMedidor() { localStorage.removeItem(CHAVE_MEDIDOR); return 'medidor zerado; recarregue a página' },
  }
})()
