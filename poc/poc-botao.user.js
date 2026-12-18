// ==UserScript==
// @name         POC Botão Assine (sem Piano)
// @description  Exibe o botão "Assine" do O Globo com motor, medidor e métricas próprios, sem depender do Piano nem do tiny
// @version      0.4.3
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
    return `Exibicao Mobiliario ${NOME_CONTAINER[container]} ${TIPOS_MOBILIARIO[tipoMobiliario] || "Venda"}`;
  }
  function acaoClique(container, tipoMobiliario) {
    const nome = container === "mobiliarioBotao" ? "Botao" : NOME_CONTAINER[container];
    return `Clique Mobiliario ${nome} ${TIPOS_MOBILIARIO[tipoMobiliario] || "Venda"}`;
  }
  function criarMetricas({ enviar, dataLayer, log = () => {
  }, aoRegistrar = () => {
  } }) {
    const eventos = [];
    return {
      eventos,
      registrar(acao, rotulo) {
        const ev = { event: "EventoGAPiano", eventoGACategoria: "Piano", eventoGAAcao: acao, eventoGARotulo: rotulo };
        const enviado = enviar();
        eventos.push({ ...ev, enviado, em: (/* @__PURE__ */ new Date()).toISOString() });
        if (enviado) dataLayer().push(ev);
        log(`GA ${enviado ? "enviado" : "simulado"}: ${acao}`, ev);
        aoRegistrar();
      }
    };
  }

  // src/renderizadores/botao-assine.js
  var CSS = `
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
    raiz.innerHTML = `<style>${CSS}</style>` + (dispositivo === "mobi" ? '<button class="mobi" type="button">Assine</button>' : '<button class="desk" type="button">Assine por <span class="pequeno">R$</span>1,90<span class="pequeno">/mês</span></button>');
    raiz.querySelector("button").addEventListener("click", aoClicar);
  }

  // src/aplicador.js
  var CONTAINERS = {
    mobiliarioBotao: { pai: "#custom_subscribe_button", classe: "poc-mobiliarioBotao" }
  };
  var TEMPLATES = {
    botaoAssine: renderizarBotaoAssine
  };
  function montarDestino(urlOferta, rotulo, urlAtual) {
    const destino = new URL(urlOferta + encodeURIComponent(rotulo));
    destino.searchParams.set("url_retorno", urlAtual);
    return destino.href;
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
    renderizar(box.attachShadow({ mode: "open" }), {
      dispositivo: ctx.dispositivo,
      aoClicar() {
        metricas.registrar(acaoClique(acao.container, acao.tipoMobiliario), rotulo);
        const destino = montarDestino(config().urlOferta, rotulo, ctx.url);
        log(`clique: ${config().navegar ? "indo para" : "navegação desligada,"} ${destino}`);
        if (config().navegar) setTimeout(() => navegar(destino), 300);
      }
    });
    pai.appendChild(box);
    metricas.registrar(acaoExibicao(acao.container, acao.tipoMobiliario), rotulo);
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
    // Regra de exibição: o botão aparece quando a contagem do dia fica entre os limites.
    // 1 e null = sempre aparece.
    exibirAPartirDe: 1,
    exibirAte: null,
    atrasoMs: 3e3,
    // timer observado na experiência EXG8E6EYZ2JG
    // Dados que hoje vêm do setResponseVariable do painel do Piano.
    rotuloGa: "semcookie_dm_pd_jantiga",
    tipo: "venda",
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
    return [
      "POC botão (sem Piano)",
      `Piano/tiny: ${p.ativo ? "ATIVO ⚠" + (p.tinyGlobal ? " tiny" : "") + (p.sdkGlobal ? " sdk" : "") : "não executou ✓"}` + (p.urls.length ? ` (${p.urls.length} tentativa(s) de carga)` : ""),
      `autorização: ${autorizacao}`,
      `pageviews hoje: ${estado.medidor.views} (total ${estado.medidor.total})`,
      `contexto: ${estado.ctx.tipoConteudo || "?"} | ${estado.ctx.logado ? "logado" : "deslogado"} | ${estado.ctx.dispositivo}`,
      `decisão: ${estado.decisao.acoes.length ? "exibir botão" : "não exibir"} (${estado.decisao.motivo})`,
      estado.exibido ? "botão exibido ✓" : "",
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

  // src/medidor.js
  var CHAVE_MEDIDOR = "poc_medidor_v1";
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
  function criarMedidor(armazenamento, agora = () => /* @__PURE__ */ new Date()) {
    return {
      contarPageview() {
        const novo = somarPageview(armazenamento.ler(CHAVE_MEDIDOR, null), agora());
        armazenamento.gravar(CHAVE_MEDIDOR, novo);
        return novo;
      },
      zerar() {
        armazenamento.remover(CHAVE_MEDIDOR);
      }
    };
  }

  // src/motor.js
  var CONDICOES = {
    autorizado: (v, ctx) => ctx.autorizado === v ? null : `autorizado ${ctx.autorizado} != ${v}`,
    viewsMin: (v, _ctx, med) => med.views >= v ? null : `views ${med.views} < ${v}`,
    viewsMax: (v, _ctx, med) => v == null || med.views <= v ? null : `views ${med.views} > ${v}`
  };
  function decidir(contexto, medidor, regras) {
    const avaliacao = regras.map((regra) => {
      const motivos = Object.entries(regra.condicoes).map(([nome, valor]) => {
        const condicao = CONDICOES[nome];
        if (!condicao) return `condição desconhecida: ${nome}`;
        return condicao(valor, contexto, medidor);
      }).filter(Boolean);
      return { regra: regra.id, atendida: motivos.length === 0, motivos };
    });
    const acoes = regras.filter((_, i) => avaliacao[i].atendida).map((r) => r.acao);
    const motivo = avaliacao.map((a) => `${a.regra}: ${a.atendida ? "regra atendida" : a.motivos.join("; ")}`).join(" | ");
    return { acoes, avaliacao, motivo };
  }
  function regrasDaConfiguracao(cfg) {
    return [
      {
        id: "botao-assine",
        condicoes: { autorizado: false, viewsMin: cfg.exibirAPartirDe, viewsMax: cfg.exibirAte },
        acao: {
          tipo: "exibirTemplate",
          template: "botaoAssine",
          container: "mobiliarioBotao",
          atrasoMs: cfg.atrasoMs,
          respostas: { template: "mobiliarioBotao", acaoGa: "", rotuloGa: cfg.rotuloGa },
          tipoMobiliario: cfg.tipo
        }
      }
    ];
  }

  // src/main.js
  function iniciar(win) {
    if (win.pocBotao) return win.pocBotao;
    const doc = win.document;
    const log = criarLog(win.console);
    const inicioMs = Date.now();
    const armazenamento = criarArmazenamento(win.localStorage);
    const configuracao = criarConfiguracao(armazenamento);
    const medidorStore = criarMedidor(armazenamento);
    const painel = criarPainel(doc);
    const ctx = coletarContexto(win);
    const medidor = medidorStore.contarPageview();
    const estado = {
      ctx,
      medidor,
      decisao: { acoes: [], avaliacao: [], motivo: "aguardando autorização" },
      autorizacao: { status: "pendente", autorizado: null, motivo: "" },
      piano: detectarPiano(win),
      exibido: false,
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
      estado.decisao = decidir(ctx, medidor, regrasDaConfiguracao(configuracao.get()));
      log.info(
        `decisão: ${estado.decisao.acoes.length ? estado.decisao.acoes.map((a) => a.template).join(", ") : "nenhuma ação"} | pageview ${medidor.views} do dia | ${ctx.logado ? "logado" : "deslogado"} | ${ctx.tipoConteudo ?? "?"}`,
        { contexto: ctx, medidor, decisao: estado.decisao, autorizacao: estado.autorizacao }
      );
      for (const acao of estado.decisao.acoes) {
        const atrasoRestante = Math.max(0, acao.atrasoMs - (Date.now() - inicioMs));
        setTimeout(async () => {
          const r = await aplicarAcao(acao, {
            doc,
            ctx,
            config: configuracao.get,
            metricas,
            navegar: (url) => win.location.href = url,
            log: log.info
          });
          if (r.ok) estado.exibido = true;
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
        estado.decisao = { acoes: [], avaliacao: [], motivo: "autorização não confirmada; botão omitido" };
        log.erro(`Barramento indisponível; botão omitido: ${estado.erro}`);
        atualizarPainel();
      }
    };
    setTimeout(() => {
      estado.piano = detectarPiano(win);
      atualizarPainel();
    }, 6e3);
    win.pocBotao = {
      estado: () => JSON.parse(JSON.stringify({ ...estado, eventos: metricas.eventos })),
      config: (novo) => novo ? configuracao.alterar(novo) : configuracao.get(),
      resetConfig: () => configuracao.restaurar(),
      zerarMedidor() {
        medidorStore.zerar();
        return "medidor zerado; recarregue a página";
      }
    };
    void resolverAutorizacao();
    return win.pocBotao;
  }
  iniciar(window);
})();
