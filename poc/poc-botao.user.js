// ==UserScript==
// @name         POC Botão Assine (sem Piano)
// @description  POC da solução da casa: experiências publicadas (botão "Assine", barreira do conteúdo poroso), motor, medidores e métricas próprios, sem depender do Piano nem do tiny
// @version      0.5.0
// @match        https://oglobo.globo.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==
// ARQUIVO GERADO por poc/build.mjs a partir de poc/src/. Não edite aqui: edite src/ e rode "npm run build".

(() => {
  // src/dom.js
  function aguardarElemento(doc, seletor, limiteMs = 5e3) {
    return new Promise((resolve) => {
      const el = doc.querySelector(seletor);
      if (el) return resolve(el);
      const obs = new doc.defaultView.MutationObserver(() => {
        const achou = doc.querySelector(seletor);
        if (achou) {
          obs.disconnect();
          resolve(achou);
        }
      });
      obs.observe(doc.documentElement, { childList: true, subtree: true });
      setTimeout(() => {
        obs.disconnect();
        resolve(null);
      }, limiteMs);
    });
  }

  // src/metricas.js
  var TIPOS_MOBILIARIO = {
    venda: "Venda",
    cadastro: "Cadastro",
    hibrida: "CadVen",
    recirculacao: "Recirculacao",
    degustacao: "Degustacao"
  };
  var OBJETO_INTERVENCAO = {
    barreiraJornada: "bar",
    mobiliarioBotao: "btopo",
    mobiliarioFooter: "footer",
    mobiliarioChamadaDeCapa: "chcapa",
    naoBarreiraOnboarding: "conviteOnboarding",
    mobiliarioAdblock: "adblock",
    mobiliarioNaoBarreira: "nb",
    mobiliarioSlideBanner: "blateral",
    mobiliarioModalInformativo: "modalinformativo"
  };
  function montarRotulo(ctx, container, rotuloGa, prefixo = "og") {
    const conteudo = ctx.tipoConteudo === "Página" ? "hs" : ctx.conteudoExclusivo ? "exc" : "por";
    return [prefixo, conteudo, ctx.logado ? "log" : "desl", OBJETO_INTERVENCAO[container], ctx.dispositivo, rotuloGa].filter(Boolean).join("_");
  }
  var NOME_CONTAINER = {
    mobiliarioBotao: "Botao Topo",
    mobiliarioFooter: "Footer",
    mobiliarioChamadaDeCapa: "Chamada de Capa"
  };
  function acaoExibicao(container, tipoMobiliario) {
    const tipo = TIPOS_MOBILIARIO[tipoMobiliario] || "Venda";
    if (container === "barreiraJornada") return `Exibicao Barreira ${tipo}`;
    return `Exibicao Mobiliario ${NOME_CONTAINER[container]} ${tipo}`;
  }
  function acaoClique(container, tipoMobiliario) {
    const tipo = TIPOS_MOBILIARIO[tipoMobiliario] || "Venda";
    if (container === "barreiraJornada") return `Clique Barreira ${tipo}`;
    const nome = container === "mobiliarioBotao" ? "Botao" : NOME_CONTAINER[container];
    return `Clique Mobiliario ${nome} ${tipo}`;
  }
  function criarMetricas({ enviar, dataLayer, log = () => {
  }, aoRegistrar = () => {
  } }) {
    const eventos = [];
    return {
      eventos,
      /**
       * @param {string} acao   eventoGAAcao
       * @param {string} rotulo eventoGARotulo
       * @param {{experiencia?: string, versao?: number, execucaoId?: string|null}} [origem]
       *   dados da execução (base do equivalente ao logExecutionStats); ficam no registro, não vão ao GA
       */
      registrar(acao, rotulo, origem = {}) {
        const ev = { event: "EventoGAPiano", eventoGACategoria: "Piano", eventoGAAcao: acao, eventoGARotulo: rotulo };
        const enviado = enviar();
        const execucao = { experiencia: origem.experiencia ?? null, versao: origem.versao ?? null, execucaoId: origem.execucaoId ?? null };
        eventos.push({ ...ev, execucao, enviado, em: (/* @__PURE__ */ new Date()).toISOString() });
        if (enviado) dataLayer().push(ev);
        log(`GA ${enviado ? "enviado" : "simulado"}: ${acao}`, ev);
        aoRegistrar();
      }
    };
  }

  // src/renderizadores/barreira.js
  var CSS = `
  :host { all: initial; position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; }
  .fundo { position: fixed; inset: 0; background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,.95) 45%); pointer-events: none; }
  .painel {
    position: relative; box-sizing: border-box; margin: 0 auto; max-width: 720px;
    background: #fff; border-top: 4px solid #FFC700; box-shadow: 0 -4px 24px rgba(0,0,0,.15);
    font-family: 'Open Sans', Arial, sans-serif; color: #111; text-align: center; padding: 28px 24px 32px;
  }
  .mobi.painel { padding: 20px 16px 24px; }
  h2 { font-size: 22px; line-height: 1.3; margin: 0 0 8px; font-weight: 700; }
  .mobi h2 { font-size: 18px; }
  p { font-size: 15px; line-height: 1.4; margin: 0 0 18px; color: #333; }
  button {
    font: inherit; font-weight: 700; font-size: 16px; color: #000; background: #FFC700;
    border: 0; border-radius: 5px; padding: 12px 32px; cursor: pointer;
  }
`;
  function renderizarBarreira(raiz, { dispositivo, aoClicar }) {
    raiz.innerHTML = `<style>${CSS}</style><div class="fundo"></div><div class="painel ${dispositivo}" role="dialog" aria-modal="true" aria-labelledby="poc-barreira-titulo"><h2 id="poc-barreira-titulo">Você leu as 3 matérias gratuitas de hoje</h2><p>Assine O Globo para continuar lendo sem limites.</p><button type="button">Assine por R$1,90/mês</button></div>`;
    raiz.querySelector("button").addEventListener("click", aoClicar);
  }

  // src/renderizadores/botao-assine.js
  var CSS2 = `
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
`;
  function renderizarBotaoAssine(raiz, { dispositivo, aoClicar }) {
    raiz.innerHTML = `<style>${CSS2}</style>` + (dispositivo === "mobi" ? '<button class="mobi" type="button">Assine</button>' : '<button class="desk" type="button">Assine por <span class="pequeno">R$</span>1,90<span class="pequeno">/mês</span></button>');
    raiz.querySelector("button").addEventListener("click", aoClicar);
  }

  // src/aplicador.js
  var CONTAINERS = {
    mobiliarioBotao: { pai: "#custom_subscribe_button", classe: "poc-mobiliarioBotao" },
    barreiraJornada: { pai: "body", classe: "poc-barreiraJornada", bloqueia: true }
  };
  var TEMPLATES = {
    botaoAssine: renderizarBotaoAssine,
    barreira: renderizarBarreira
  };
  var SELETOR_PARAGRAFOS = "#mc-article-body .content-text";
  function montarDestino(urlOferta, rotulo, urlAtual) {
    const destino = new URL(urlOferta + encodeURIComponent(rotulo));
    destino.searchParams.set("url_retorno", urlAtual);
    return destino.href;
  }
  function sinalizarPublicidade(doc, comBarreira, origem = "decisao_poc") {
    const win = doc.defaultView;
    win.hasPaywall = comBarreira;
    doc.dispatchEvent(comBarreira ? new win.CustomEvent("blockForAds") : new win.CustomEvent("clearForAds", { detail: { origem } }));
  }
  function bloquearConteudo(doc) {
    const paragrafos = [...doc.querySelectorAll(SELETOR_PARAGRAFOS)];
    for (const p of paragrafos.slice(1)) {
      p.setAttribute("data-poc-oculto", "");
      p.style.setProperty("display", "none", "important");
    }
    doc.documentElement.style.setProperty("overflow", "hidden", "important");
    return paragrafos.length;
  }
  async function aplicarAcao(acao, { doc, ctx, config, metricas, navegar, log = () => {
  } }) {
    if (acao.tipo !== "exibirTemplate") return { ok: false, erro: `tipo de ação desconhecido: ${acao.tipo}` };
    const container = CONTAINERS[acao.container];
    const renderizar = TEMPLATES[acao.template];
    if (!container) return { ok: false, erro: `container desconhecido: ${acao.container}` };
    if (!renderizar) return { ok: false, erro: `template desconhecido: ${acao.template}` };
    const pai = await aguardarElemento(doc, container.pai);
    if (!pai) return { ok: false, erro: `container ${container.pai} não encontrado` };
    const rotulo = montarRotulo(ctx, acao.container, acao.respostas.rotuloGa);
    const box = doc.createElement("div");
    box.className = container.classe;
    box.dataset.experiencia = acao.experiencia ?? "";
    renderizar(box.attachShadow({ mode: "open" }), {
      dispositivo: ctx.dispositivo,
      aoClicar() {
        metricas.registrar(acaoClique(acao.container, acao.tipoMobiliario), rotulo, acao);
        const destino = montarDestino(config().urlOferta, rotulo, ctx.url);
        log(`clique: ${config().navegar ? "indo para" : "navegação desligada,"} ${destino}`);
        if (config().navegar) setTimeout(() => navegar(destino), 300);
      }
    });
    pai.appendChild(box);
    if (container.bloqueia) {
      const n = bloquearConteudo(doc);
      log(`barreira: ${n ? `${n - 1} parágrafo(s) escondido(s)` : "nenhum parágrafo de matéria encontrado"}; rolagem travada`);
      sinalizarPublicidade(doc, true);
    }
    metricas.registrar(acaoExibicao(acao.container, acao.tipoMobiliario), rotulo, acao);
    doc.dispatchEvent(
      new doc.defaultView.CustomEvent("mobiliario:display", { detail: { templateType: acao.container, origem: "poc" } })
    );
    return { ok: true };
  }

  // src/autorizacao.js
  var ENDPOINT = "https://api.infoglobo.com.br/relacionamento/v4/autorizacao-acesso/6907/solicitacao-autorizacao?motivo-autorizado=true";
  var TIMEOUT_MS = 15e3;
  var RETRY_DELAY_MS = 500;
  var MAX_TENTATIVAS = 2;
  function descreverTimeout(ms) {
    const segundos = ms / 1e3;
    return Number.isInteger(segundos) ? `${segundos} s` : `${ms} ms`;
  }
  function aguardar(ms, signal) {
    return new Promise((resolve) => {
      if (signal.aborted) return resolve();
      const concluir = () => {
        clearTimeout(timer);
        signal.removeEventListener("abort", concluir);
        resolve();
      };
      const timer = setTimeout(concluir, ms);
      signal.addEventListener("abort", concluir, { once: true });
    });
  }
  function normalizarMotivo(motivo) {
    return motivo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  async function consultarAutorizacao({
    globoId,
    fetch: buscar,
    AbortController: CriarAbortController,
    timeoutMs = TIMEOUT_MS,
    aoRetentar
  }) {
    if (!globoId) throw new Error("GLOBO_ID ausente");
    if (typeof buscar !== "function") throw new Error("fetch indisponível");
    if (typeof CriarAbortController !== "function") throw new Error("AbortController indisponível");
    const controller = new CriarAbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      let response;
      const request = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "ig-consumidor": "tiny-oglobo"
        },
        body: JSON.stringify({ usuarioId: globoId, codigoProduto: "OG03" }),
        signal: controller.signal
      };
      for (let tentativa = 1; tentativa <= MAX_TENTATIVAS; tentativa++) {
        try {
          response = await buscar(ENDPOINT, request);
          break;
        } catch (error) {
          if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`);
          if (tentativa === MAX_TENTATIVAS) {
            const detalhe = typeof error?.message === "string" ? error.message : "erro de rede";
            throw new Error(`falha de rede após ${tentativa} tentativas: ${detalhe}`);
          }
          aoRetentar?.();
          await aguardar(RETRY_DELAY_MS, controller.signal);
          if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`);
        }
      }
      if (!response?.ok) throw new Error(`Barramento respondeu HTTP ${response?.status ?? "desconhecido"}`);
      let dados;
      try {
        dados = await response.json();
      } catch {
        if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`);
        throw new Error("Barramento retornou JSON inválido");
      }
      const motivo = typeof dados?.motivo === "string" ? dados.motivo : "";
      const motivoNormalizado = normalizarMotivo(motivo);
      if (motivoNormalizado === "indisponivel" || motivoNormalizado === "contingencia") {
        throw new Error(`Barramento em ${motivo}`);
      }
      const globoIdNaoAutenticado = motivoNormalizado === "nao_autenticado_globo_id";
      if (typeof dados?.autorizado !== "boolean" && !globoIdNaoAutenticado) {
        throw new Error("Barramento retornou autorização inválida");
      }
      return {
        autorizado: globoIdNaoAutenticado || dados.autorizado,
        motivo
      };
    } finally {
      clearTimeout(timer);
    }
  }

  // src/armazenamento.js
  function criarArmazenamento(storage) {
    return {
      ler(chave, padrao) {
        try {
          const v = JSON.parse(storage.getItem(chave));
          return v && typeof v === "object" ? v : padrao;
        } catch {
          return padrao;
        }
      },
      gravar(chave, valor) {
        storage.setItem(chave, JSON.stringify(valor));
      },
      remover(chave) {
        storage.removeItem(chave);
      }
    };
  }

  // src/configuracao.js
  var CHAVE_CONFIG = "poc_botao_config";
  var PADRAO = Object.freeze({
    // Substitui a publicação embutida (publicacao.json) por outra, para testar regras sem rebuild.
    // null = usa a embutida. Veja pocBotao.publicacao().
    publicacao: null,
    // Depuração: força o atraso de todas as ações. null = usa o atrasoMs de cada ação publicada.
    atrasoMs: null,
    urlOferta: "https://ofertasglobo14.oglobo.globo.com/?campanha=sim&interno_origem=siteoglobo&interno_midia=display&interno_campanha=",
    // Segurança da POC: por padrão não envia nada ao GA de produção.
    enviarGA: false,
    navegar: true,
    mostrarPainel: true
  });
  function criarConfiguracao(armazenamento) {
    let atual = { ...PADRAO, ...armazenamento.ler(CHAVE_CONFIG, {}) };
    return {
      get: () => ({ ...atual }),
      alterar(novo) {
        atual = { ...atual, ...novo };
        armazenamento.gravar(CHAVE_CONFIG, { ...armazenamento.ler(CHAVE_CONFIG, {}), ...novo });
        return { ...atual };
      },
      restaurar() {
        armazenamento.remover(CHAVE_CONFIG);
        atual = { ...PADRAO };
        return { ...atual };
      }
    };
  }

  // src/contexto.js
  function lerCookie(cookies, nome) {
    const m = cookies.match(new RegExp("(?:^|;\\s*)" + nome + "=([^;]*)"));
    return m ? m[1] : null;
  }
  function extrairGloboId(token, decodificarBase64 = globalThis.atob, DecodificarTexto = globalThis.TextDecoder) {
    if (!token) return null;
    const payload = token.split(".")[1];
    if (payload === void 0) return token;
    if (typeof decodificarBase64 !== "function" || typeof DecodificarTexto !== "function") {
      throw new Error("decodificador do token GLOBO_ID indisponível");
    }
    try {
      const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=");
      const binary = decodificarBase64(padded);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      const claims = JSON.parse(new DecodificarTexto("utf-8").decode(bytes));
      if (typeof claims.globoId !== "string" || !claims.globoId) throw new Error("claim globoId ausente");
      return claims.globoId;
    } catch {
      throw new Error("token GLOBO_ID inválido ou sem claim globoId");
    }
  }
  function ehMobile(win) {
    const toque = "ontouchstart" in win || win.navigator.maxTouchPoints > 0;
    return toque && win.matchMedia("(max-width: 768px)").matches;
  }
  function variaveisDoContexto(ctx) {
    return {
      tipoConteudoPiano: ctx.tipoConteudo,
      conteudoExclusivo: ctx.conteudoExclusivo,
      nomeEditoriaPiano: ctx.editoria,
      dispositivo: ctx.dispositivo,
      logado: ctx.logado,
      autorizado: ctx.autorizado
    };
  }
  function coletarContexto(win) {
    const exclusivo = win.conteudoExclusivo === true || win.conteudoExclusivo === "true";
    return {
      url: win.location.origin + win.location.pathname,
      tipoConteudo: win.tipoConteudoPiano ?? null,
      conteudoExclusivo: exclusivo,
      editoria: win.nomeEditoriaPiano ?? null,
      logado: Boolean(lerCookie(win.document.cookie, "GLOBO_ID")),
      autorizado: null,
      dispositivo: ehMobile(win) ? "mobi" : "desk"
    };
  }

  // src/diagnostico.js
  function detectarPiano(win) {
    const tp = win.tp;
    const sdkGlobal = Boolean(tp && !Array.isArray(tp) && (tp.experience || tp.api));
    const tinyGlobal = Boolean(win.__PAYWALL__ || win.Piano && win.Piano.construtor);
    const urls = win.performance.getEntriesByType("resource").map((r) => r.name).filter((u) => /tinypass\.com|piano\.io|paywall\/js\/[^/]*tiny/.test(u));
    return { sdkGlobal, tinyGlobal, ativo: sdkGlobal || tinyGlobal, urls };
  }
  function textoPainel(estado, eventos, cfg) {
    const p = estado.piano;
    const autorizacao = {
      pendente: "aguardando",
      consultando: "consultando Barramento",
      anonimo: "anônimo",
      autorizado: "autorizado",
      nao_autorizado: "não autorizado",
      erro: "não confirmada"
    }[estado.autorizacao.status];
    const situacao = { atendida: "✓", nao_atendida: "✗", nao_avaliada: "–" };
    const experiencias = estado.decisao.avaliacao.map(
      (a) => `  ${situacao[a.situacao]} ${a.experiencia}${a.parou ? " (parar)" : ""}${a.situacao === "nao_atendida" ? ": " + a.motivos.join("; ") : ""}`
    );
    const ctx = estado.ctx;
    return [
      "POC editora (sem Piano)",
      `Piano/tiny: ${p.ativo ? "ATIVO ⚠" + (p.tinyGlobal ? " tiny" : "") + (p.sdkGlobal ? " sdk" : "") : "não executou ✓"}` + (p.urls.length ? ` (${p.urls.length} tentativa(s) de carga)` : ""),
      `publicação: ${estado.publicacao.marca} v${estado.publicacao.versao}${estado.publicacao.propria ? " (config local)" : ""}`,
      `autorização: ${autorizacao}`,
      `medidores hoje: ${Object.entries(estado.medidores).map(([id, n]) => `${id}=${n}${estado.contou.includes(id) ? "" : " (não contou)"}`).join(", ")}`,
      `contexto: ${ctx.tipoConteudo || "?"}${ctx.conteudoExclusivo ? " exclusivo" : ""} | ${ctx.logado ? "logado" : "deslogado"} | ${ctx.dispositivo}`,
      experiencias.length ? "experiências:\n" + experiencias.join("\n") : `decisão: ${estado.decisao.motivo}`,
      estado.exibidos.length ? `exibido: ${estado.exibidos.join(", ")} ✓` : "",
      estado.erro ? "erro: " + estado.erro : "",
      `GA: ${eventos.length} evento(s)${cfg.enviarGA ? "" : " simulado(s)"}`
    ].filter(Boolean).join("\n");
  }
  function criarPainel(doc) {
    let el = null;
    return {
      atualizar(texto, visivel) {
        if (!visivel) {
          el?.remove();
          el = null;
          return;
        }
        if (!el) {
          el = doc.createElement("div");
          el.className = "poc-painel";
          el.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:2147483647;background:#111;color:#eee;font:12px/1.4 monospace;padding:8px 10px;border-radius:6px;max-width:420px;opacity:.9;pointer-events:none;white-space:pre-wrap";
          doc.body.appendChild(el);
        }
        el.textContent = texto;
      }
    };
  }

  // src/log.js
  var ESTILO_ETIQUETA = "background:#6d28d9;color:#fff;font-weight:700;padding:1px 6px;border-radius:3px";
  var ESTILO_TIPO = {
    info: "color:#6d28d9;font-weight:600",
    ga: "color:#047857;font-weight:600",
    aviso: "color:#b45309;font-weight:600",
    erro: "color:#b91c1c;font-weight:600"
  };
  function criarLog(console, etiqueta = "POC editora") {
    const escrever = (metodo, tipo) => (titulo, ...detalhes) => {
      const args = [`%c${etiqueta}%c ${titulo}`, ESTILO_ETIQUETA, ESTILO_TIPO[tipo]];
      if (metodo === "info" && detalhes.length && console.groupCollapsed) {
        console.groupCollapsed(...args);
        for (const d of detalhes) console.log(d);
        console.groupEnd();
      } else {
        console[metodo](...args, ...detalhes);
      }
    };
    return {
      info: escrever("info", "info"),
      ga: escrever("info", "ga"),
      aviso: escrever("warn", "aviso"),
      erro: escrever("error", "erro")
    };
  }

  // src/motor.js
  var OPERADORES = {
    "=": (atual, valor) => atual === valor,
    "!=": (atual, valor) => atual !== valor,
    ">=": (atual, valor) => typeof atual === "number" && atual >= valor,
    "<=": (atual, valor) => typeof atual === "number" && atual <= valor,
    em: (atual, valor) => Array.isArray(valor) && valor.includes(atual)
  };
  var TIPOS = { texto: "string", booleano: "boolean", numero: "number" };
  function confereTipo(tipo, valor, op) {
    const esperado = TIPOS[tipo];
    if (!esperado) return false;
    if (op === "em") return Array.isArray(valor) && valor.every((v) => typeof v === esperado);
    return typeof valor === esperado;
  }
  function validarPublicacao(pub) {
    const erros = [];
    if (!pub || typeof pub !== "object") return ["publicação ausente"];
    const variaveis = pub.variaveis || {};
    const medidores = pub.medidores || {};
    const validarCondicao = (c, onde) => {
      if (!OPERADORES[c.op]) erros.push(`${onde}: operador desconhecido "${c.op}"`);
      if ("variavel" in c) {
        const def = variaveis[c.variavel];
        if (!def) erros.push(`${onde}: variável fora do catálogo "${c.variavel}"`);
        else if (OPERADORES[c.op] && !confereTipo(def.tipo, c.valor, c.op))
          erros.push(`${onde}: valor de "${c.variavel}" não é do tipo ${def.tipo}`);
      } else if ("medidor" in c) {
        if (!medidores[c.medidor]) erros.push(`${onde}: medidor desconhecido "${c.medidor}"`);
        else if (typeof c.valor !== "number") erros.push(`${onde}: valor do medidor "${c.medidor}" não é número`);
      } else {
        erros.push(`${onde}: condição sem "variavel" nem "medidor"`);
      }
    };
    for (const [id, m] of Object.entries(medidores)) {
      if (m.janela !== "dia") erros.push(`medidor ${id}: janela "${m.janela}" não suportada`);
      for (const c of m.conta || []) {
        if ("medidor" in c) erros.push(`medidor ${id}: a contagem não pode depender de outro medidor`);
        else validarCondicao(c, `medidor ${id}`);
      }
    }
    const ids = /* @__PURE__ */ new Set();
    for (const exp of pub.experiencias || []) {
      if (ids.has(exp.id)) erros.push(`experiência repetida "${exp.id}"`);
      ids.add(exp.id);
      for (const c of exp.condicoes || []) validarCondicao(c, `experiência ${exp.id}`);
    }
    return erros;
  }
  function avaliarCondicao(c, entrada) {
    const operador = OPERADORES[c.op];
    if (!operador) return `operador desconhecido: ${c.op}`;
    const nome = "medidor" in c ? `medidor ${c.medidor}` : c.variavel;
    const atual = "medidor" in c ? entrada.medidores?.[c.medidor] : entrada.variaveis?.[c.variavel];
    if (operador(atual, c.valor)) return null;
    return `${nome} ${JSON.stringify(atual ?? null)} não ${c.op} ${JSON.stringify(c.valor)}`;
  }
  function avaliarCondicoes(condicoes, entrada) {
    return (condicoes || []).map((c) => avaliarCondicao(c, entrada)).filter(Boolean);
  }
  function decidir(pub, entrada, { execucaoId = null } = {}) {
    const erros = validarPublicacao(pub);
    if (erros.length) {
      return { acoes: [], avaliacao: [], motivo: `publicação inválida: ${erros.join("; ")}`, erros, versao: pub?.versao ?? null, execucaoId };
    }
    const acoes = [];
    const avaliacao = [];
    let paradaPor = null;
    for (const exp of pub.experiencias) {
      if (paradaPor) {
        avaliacao.push({ experiencia: exp.id, situacao: "nao_avaliada", motivos: [`parada por ${paradaPor}`] });
        continue;
      }
      const motivos = avaliarCondicoes(exp.condicoes, entrada);
      const atendida = motivos.length === 0;
      avaliacao.push({ experiencia: exp.id, situacao: atendida ? "atendida" : "nao_atendida", motivos, parou: atendida && Boolean(exp.parar) });
      if (!atendida) continue;
      for (const acao of exp.acoes || []) acoes.push({ ...acao, experiencia: exp.id, versao: pub.versao, execucaoId });
      if (exp.parar) paradaPor = exp.id;
    }
    const motivo = avaliacao.map((a) => `${a.experiencia}: ${a.situacao === "atendida" ? "atendida" + (a.parou ? " (parar)" : "") : a.motivos.join("; ")}`).join(" | ");
    return { acoes, avaliacao, motivo, erros: [], versao: pub.versao, execucaoId };
  }

  // src/medidor.js
  var CHAVE_MEDIDORES = "poc_medidores_v1";
  function diaLocal(data) {
    const p = (n) => String(n).padStart(2, "0");
    return `${data.getFullYear()}-${p(data.getMonth() + 1)}-${p(data.getDate())}`;
  }
  function somarPageview(anterior, data) {
    const dia = diaLocal(data);
    return {
      dia,
      views: anterior?.dia === dia ? (anterior.views || 0) + 1 : 1,
      total: (anterior?.total || 0) + 1
    };
  }
  function viewsDoDia(estado, data) {
    return estado?.dia === diaLocal(data) ? estado.views || 0 : 0;
  }
  function contarMedidores(definicoes, anteriores, variaveis, data) {
    const estado = { ...anteriores || {} };
    const contagens = {};
    const contou = [];
    for (const [id, def] of Object.entries(definicoes || {})) {
      if (avaliarCondicoes(def.conta, { variaveis }).length === 0) {
        estado[id] = somarPageview(estado[id], data);
        contou.push(id);
      }
      contagens[id] = viewsDoDia(estado[id], data);
    }
    return { estado, contagens, contou };
  }
  function criarMedidores(armazenamento, agora = () => /* @__PURE__ */ new Date()) {
    return {
      contar(definicoes, variaveis) {
        const r = contarMedidores(definicoes, armazenamento.ler(CHAVE_MEDIDORES, {}), variaveis, agora());
        armazenamento.gravar(CHAVE_MEDIDORES, r.estado);
        return r;
      },
      zerar() {
        armazenamento.remover(CHAVE_MEDIDORES);
      }
    };
  }

  // src/publicacao.json
  var publicacao_default = {
    marca: "oglobo",
    versao: 1,
    variaveis: {
      tipoConteudoPiano: { tipo: "texto", fonte: "pagina" },
      conteudoExclusivo: { tipo: "booleano", fonte: "pagina" },
      nomeEditoriaPiano: { tipo: "texto", fonte: "pagina" },
      dispositivo: { tipo: "texto", fonte: "navegador" },
      logado: { tipo: "booleano", fonte: "cookie" },
      autorizado: { tipo: "booleano", fonte: "barramento" }
    },
    medidores: {
      pageviews_diario: { janela: "dia", conta: [] },
      porosas_diario: {
        janela: "dia",
        conta: [
          { variavel: "tipoConteudoPiano", op: "=", valor: "materia" },
          { variavel: "conteudoExclusivo", op: "=", valor: false }
        ]
      }
    },
    experiencias: [
      {
        id: "assinante-sem-intervencao",
        nome: "Assinante não vê barreira nem mobiliário",
        condicoes: [{ variavel: "autorizado", op: "=", valor: true }],
        acoes: [],
        parar: true
      },
      {
        id: "barreira-poroso",
        nome: "Conteúdo poroso: 3 matérias livres por dia, barreira a partir da 4ª",
        condicoes: [
          { variavel: "autorizado", op: "=", valor: false },
          { variavel: "tipoConteudoPiano", op: "=", valor: "materia" },
          { variavel: "conteudoExclusivo", op: "=", valor: false },
          { medidor: "porosas_diario", op: ">=", valor: 4 }
        ],
        acoes: [
          {
            tipo: "exibirTemplate",
            template: "barreira",
            container: "barreiraJornada",
            atrasoMs: 0,
            respostas: { template: "barreiraJornada", acaoGa: "", rotuloGa: "semcookie_dm_pd_jantiga" },
            tipoMobiliario: "venda"
          }
        ],
        parar: true
      },
      {
        id: "botao-assine",
        nome: "Botão Assine no topo para quem não é assinante",
        condicoes: [
          { variavel: "autorizado", op: "=", valor: false },
          { medidor: "pageviews_diario", op: ">=", valor: 1 }
        ],
        acoes: [
          {
            tipo: "exibirTemplate",
            template: "botaoAssine",
            container: "mobiliarioBotao",
            atrasoMs: 3e3,
            respostas: { template: "mobiliarioBotao", acaoGa: "", rotuloGa: "semcookie_dm_pd_jantiga" },
            tipoMobiliario: "venda"
          }
        ],
        parar: false
      }
    ]
  };

  // src/main.js
  function novoExecucaoId(win) {
    return win.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
  function iniciar(win) {
    if (win.pocBotao) return win.pocBotao;
    const doc = win.document;
    const log = criarLog(win.console);
    const inicioMs = Date.now();
    const armazenamento = criarArmazenamento(win.localStorage);
    const configuracao = criarConfiguracao(armazenamento);
    const medidoresStore = criarMedidores(armazenamento);
    const painel = criarPainel(doc);
    const publicacao = configuracao.get().publicacao ?? publicacao_default;
    const ctx = coletarContexto(win);
    const medidores = medidoresStore.contar(publicacao.medidores, variaveisDoContexto(ctx));
    const estado = {
      ctx,
      publicacao: { marca: publicacao.marca, versao: publicacao.versao, propria: publicacao !== publicacao_default },
      medidores: medidores.contagens,
      contou: medidores.contou,
      decisao: { acoes: [], avaliacao: [], motivo: "aguardando autorização", erros: [], versao: publicacao.versao, execucaoId: null },
      autorizacao: { status: "pendente", autorizado: null, motivo: "" },
      piano: detectarPiano(win),
      exibidos: [],
      erro: null
    };
    const atualizarPainel = () => painel.atualizar(textoPainel(estado, metricas.eventos, configuracao.get()), configuracao.get().mostrarPainel);
    const metricas = criarMetricas({
      enviar: () => configuracao.get().enviarGA,
      dataLayer: () => win.dataLayer = win.dataLayer || [],
      log: log.ga,
      aoRegistrar: atualizarPainel
    });
    if (estado.piano.ativo) log.aviso("Piano/tiny parece ativo nesta página", estado.piano);
    const aplicarDecisao = () => {
      const entrada = { variaveis: variaveisDoContexto(ctx), medidores: medidores.contagens };
      estado.decisao = decidir(publicacao, entrada, { execucaoId: novoExecucaoId(win) });
      const { acoes } = estado.decisao;
      if (estado.decisao.erros.length) {
        estado.erro = `publicação inválida (${estado.decisao.erros.length} erro(s))`;
        log.erro(estado.decisao.motivo);
      }
      log.info(
        `decisão v${publicacao.versao}: ${acoes.length ? acoes.map((a) => `${a.template} (${a.experiencia})`).join(", ") : "nenhuma ação"} | ${Object.entries(medidores.contagens).map(([id, n]) => `${id}=${n}`).join(" ")} | ${ctx.logado ? "logado" : "deslogado"} | ${ctx.tipoConteudo ?? "?"}`,
        { entrada, decisao: estado.decisao, autorizacao: estado.autorizacao }
      );
      if (!acoes.some((a) => CONTAINERS[a.container]?.bloqueia)) sinalizarPublicidade(doc, false);
      const atrasoForcado = configuracao.get().atrasoMs;
      for (const acao of acoes) {
        const atraso = atrasoForcado ?? acao.atrasoMs ?? 0;
        const atrasoRestante = Math.max(0, atraso - (Date.now() - inicioMs));
        setTimeout(async () => {
          const r = await aplicarAcao(acao, {
            doc,
            ctx,
            config: configuracao.get,
            metricas,
            navegar: (url) => win.location.href = url,
            log: log.info
          });
          if (r.ok) estado.exibidos.push(acao.template);
          else {
            estado.erro = r.erro;
            log.erro(`não aplicou ${acao.template}: ${r.erro}`);
          }
          atualizarPainel();
        }, atrasoRestante);
      }
      atualizarPainel();
    };
    atualizarPainel();
    const resolverAutorizacao = async () => {
      const tokenGloboId = lerCookie(doc.cookie, "GLOBO_ID");
      if (!tokenGloboId) {
        ctx.autorizado = false;
        estado.autorizacao = { status: "anonimo", autorizado: false, motivo: "" };
        aplicarDecisao();
        return;
      }
      estado.autorizacao.status = "consultando";
      atualizarPainel();
      try {
        const globoId = extrairGloboId(tokenGloboId, win.atob.bind(win), win.TextDecoder);
        const resultado = await consultarAutorizacao({
          globoId,
          fetch: typeof win.fetch === "function" ? win.fetch.bind(win) : null,
          AbortController: win.AbortController,
          aoRetentar: () => log.aviso("falha de rede na autorização; tentando novamente uma vez")
        });
        ctx.autorizado = resultado.autorizado;
        estado.autorizacao = {
          status: resultado.autorizado ? "autorizado" : "nao_autorizado",
          ...resultado
        };
        aplicarDecisao();
      } catch (error) {
        estado.autorizacao.status = "erro";
        estado.erro = error instanceof Error ? error.message : "falha desconhecida no Barramento";
        estado.decisao = { ...estado.decisao, motivo: "autorização não confirmada; nada exibido" };
        sinalizarPublicidade(doc, false, "fail_open");
        log.erro(`Barramento indisponível; nada exibido: ${estado.erro}`);
        atualizarPainel();
      }
    };
    setTimeout(() => {
      estado.piano = detectarPiano(win);
      atualizarPainel();
    }, 6e3);
    const zerarMedidores = () => {
      medidoresStore.zerar();
      return "medidores zerados; recarregue a página";
    };
    win.pocBotao = {
      estado: () => JSON.parse(JSON.stringify({ ...estado, eventos: metricas.eventos })),
      publicacao: () => JSON.parse(JSON.stringify(publicacao)),
      config: (novo) => novo ? configuracao.alterar(novo) : configuracao.get(),
      resetConfig: () => configuracao.restaurar(),
      zerarMedidores,
      zerarMedidor: zerarMedidores
    };
    void resolverAutorizacao();
    return win.pocBotao;
  }
  iniciar(window);
})();
