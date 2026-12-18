// ==UserScript==
// @name         Inventário Piano
// @description  Registra localmente as decisões do Piano Composer, sem cookies, tokens ou dados do usuário
// @version      1.1
// @match        https://*.globo.com/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==
(function () {
  'use strict'
  if (window.pianoInv) return

  const CHAVE = '__piano_inventario'
  const CHAVE_CENARIO = CHAVE + '_cenario'
  const LIMITE = 100
  const SENSIVEL = /mail|cpf|cnpj|phone|fone|celular|token|jwt|cookie|senha|password|secret|session|sess[aã]o|user|usuario|glbid|globoid|(^|_)(uid|id|nome|name)$|first.?name|last.?name|sobrenome|endere[cç]o|birth|nascimento|tracking/i

  // Na dúvida, oculta: só passam valores curtos que não parecem identificadores.
  function limpar(valor, chave = '') {
    if (valor === null || valor === undefined || typeof valor === 'boolean') return valor
    if (SENSIVEL.test(chave)) return '[oculto]'
    if (Array.isArray(valor)) return valor.slice(0, 50).map((v) => limpar(v, chave))
    if (typeof valor === 'object') {
      return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, limpar(v, k)]))
    }
    if (typeof valor === 'number') return Math.abs(valor) < 100000 ? valor : '[número longo]'
    if (typeof valor !== 'string') return `[${typeof valor}]`
    if (/^https?:\/\//i.test(valor)) return limparUrl(valor)
    if (/@|\d{5,}/.test(valor) || valor.length > 80) return '[oculto]'
    return valor
  }

  function limparUrl(url) {
    try {
      const u = new URL(url, location.href)
      const nomes = [...new Set(u.searchParams.keys())]
      return u.origin + u.pathname + (nomes.length ? `?[${nomes.join(',')}]` : '')
    } catch (e) {
      return '[url inválida]'
    }
  }

  function json(texto) {
    try { return JSON.parse(texto) } catch (e) { return null }
  }

  // Parâmetros de ação são configuração da marca, exceto os campos tratados aqui.
  const CONFIG = ['templateId', 'templateVariantId', 'offerId', 'termId', 'formName', 'containerSelector',
    'displayMode', 'delayBy', 'showCloseButton', 'position', 'type', 'ruleList', 'suppress', 'snippet',
    'cookieName', 'expirationValue', 'expirationUnit', 'isSessionCookie']

  function lerParams(p = {}) {
    const saida = {}
    CONFIG.forEach((k) => { if (p[k] !== undefined && p[k] !== null) saida[k] = p[k] })
    if (p.responseVariables) saida.responseVariables = limpar(p.responseVariables)
    const outros = Object.keys(p).filter((k) => !(k in saida) && p[k] !== null)
    if (outros.length) saida.outrosCampos = outros
    return saida
  }

  // O nome do medidor é configuração da marca; o resto passa pelo filtro.
  function lerMedidor(m) {
    const saida = limpar(m)
    if (m && typeof m.name === 'string') saida.name = m.name
    return saida
  }

  // Dos acessos, só produto e validade (sem hora). Dos demais campos, só o nome.
  const PRODUTO = ['rid', 'resourceId', 'resource_id', 'resourceName', 'resource_name', 'termId', 'term_id']
  const VALIDADE = ['expireDate', 'expire_date', 'expires']

  function lerDia(v) {
    const n = Number(v)
    const d = new Date(n ? (n < 1e11 ? n * 1000 : n) : v)
    return v && !isNaN(d) ? d.toISOString().slice(0, 10) : null
  }

  function lerAcesso(a) {
    if (!a || typeof a !== 'object') return `[${typeof a}]`
    const saida = {}
    PRODUTO.forEach((k) => { if (['string', 'number'].includes(typeof a[k])) saida[k] = a[k] })
    VALIDADE.forEach((k) => { if (k in a) saida[k] = lerDia(a[k]) })
    const outros = Object.keys(a).filter((k) => !(k in saida))
    if (outros.length) saida.outrosCampos = outros
    return saida
  }

  // Os acessos são do usuário e se repetem em cada evento; no formato abreviado vêm uma vez só, em "al".
  function lerAcessos(resultado) {
    const doEvento = (resultado.events || [])
      .map((e) => (e.eventExecutionContext || {}).accessList)
      .find((l) => Array.isArray(l) && l.length)
    return (doEvento || resultado.al || []).map(lerAcesso)
  }

  // O formato abreviado pode omitir a lista de experiências; nesse caso, usa as citadas nos eventos.
  function lerExperiencias(resultado) {
    if (resultado.experiences) {
      return resultado.experiences.map((x) => ({ id: x.id, titulo: x.title, status: x.status }))
    }
    const ids = (resultado.events || []).map((e) => (e.context || {}).eid).filter((id) => id && id !== 'N/A')
    return [...new Set(ids)].map((id) => ({ id }))
  }

  // O Piano responde em dois formatos: nomes completos ou abreviados.
  function lerEvento(e) {
    const c = e.eventExecutionContext || e.context || {}
    const m = e.eventModuleParams || { moduleId: e.id, moduleName: e.name }
    return {
      tipo: e.eventType || e.type,
      experiencia: c.experienceId || c.eid,
      versao: c.experienceVersion || c.ev,
      modulo: m.moduleName,
      moduloId: m.moduleId,
      params: lerParams(e.eventParams || e.params || {}),
      gatilhos: e.eventConditions || e.conditions || [],
      medidorAtual: c.currentMeterName || c.cpm || null,
      medidores: (c.activeMeters || c.apms || []).map(lerMedidor),
      todosMedidores: (c.allMeters || c.pms || []).map(lerMedidor),
      testesAB: limpar(c.splitTests || c.abs || [])
    }
  }

  function globaisPiano() {
    const nomes = Object.keys(window).filter((k) => /piano$/i.test(k) || k === 'conteudoExclusivo')
    return Object.fromEntries(nomes
      .filter((k) => ['string', 'number', 'boolean'].includes(typeof window[k]))
      .map((k) => [k, limpar(window[k], k)]))
  }

  function montar(corpo, urlExecute, resposta, status) {
    const p = new URLSearchParams(typeof corpo === 'string' || corpo instanceof URLSearchParams ? corpo : '')
    const modelos = (resposta && resposta.models) || {}
    const resultado = modelos.result || {}
    return {
      cenario: localStorage.getItem(CHAVE_CENARIO) || 'não informado',
      quando: new Date().toISOString(),
      status,
      aid: p.get('aid') || new URL(urlExecute, location.href).searchParams.get('aid'),
      pagina: limparUrl(location.href),
      dispositivo: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      parametrosEnviados: [...new Set(p.keys())].sort(),
      tags: p.get('tags'),
      secao: p.get('content_section'),
      tipoConteudo: p.get('content_type'),
      variaveis: limpar(json(p.get('custom_variables')) || {}),
      globais: globaisPiano(),
      acessos: lerAcessos(resultado),
      experienciasAtivas: lerExperiencias(resultado),
      eventos: (resultado.events || []).map(lerEvento),
      qtdErros: ((resposta && resposta.errors) || []).length
    }
  }

  const ler = () => json(localStorage.getItem(CHAVE)) || []

  function guardar(registro) {
    const todos = ler().concat(registro).slice(-LIMITE)
    try {
      localStorage.setItem(CHAVE, JSON.stringify(todos))
      console.log(`[piano-inv] ${todos.length} registro(s) | ${registro.cenario} | ${registro.eventos.length} evento(s)`)
    } catch (e) {
      console.warn('[piano-inv] Armazenamento cheio: use pianoInv.baixar() e pianoInv.limpar()')
    }
  }

  const { open, send } = XMLHttpRequest.prototype
  const urls = new WeakMap()

  XMLHttpRequest.prototype.open = function (metodo, url) {
    urls.set(this, String(url))
    return open.apply(this, arguments)
  }

  XMLHttpRequest.prototype.send = function (corpo) {
    const url = urls.get(this) || ''
    if (/\/xbuilder\/experience\/execute/.test(url)) {
      this.addEventListener('load', () => {
        // Uma falha do coletor nunca pode afetar a página.
        try {
          const r = this.responseType === 'json' ? this.response : json(this.responseText)
          guardar(montar(corpo, url, r, this.status))
        } catch (e) {
          console.warn('[piano-inv] Falha ao registrar:', e)
        }
      })
    }
    return send.apply(this, arguments)
  }

  window.pianoInv = {
    cenario(nome) { localStorage.setItem(CHAVE_CENARIO, nome); return `Cenário: ${nome}` },
    ver: ler,
    resumo() {
      console.table(ler().flatMap((r) => r.eventos
        .filter((e) => !/^(userSegment|experienceExecute)/.test(e.tipo))
        .map((e) => ({
          cenario: r.cenario, pagina: r.pagina, experiencia: e.experiencia, tipo: e.tipo,
          template: e.params.templateId, container: e.params.containerSelector, medidor: e.medidorAtual
        }))))
    },
    baixar() {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([JSON.stringify(ler(), null, 2)], { type: 'application/json' }))
      a.download = `piano-${location.hostname}-${Date.now()}.json`
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    },
    limpar() { localStorage.removeItem(CHAVE); return 'Registros apagados' }
  }
})()
