var __TINY_BUNDLE_SIZE_KB__ = 556.69,
  __TINY_ENTRY_SIZE_KB__ = 12.82;
!(function (e, t) {
  "object" == typeof exports && "object" == typeof module
    ? (module.exports = t())
    : "function" == typeof define && define.amd
      ? define([], t)
      : "object" == typeof exports
        ? (exports.PaywallValor = t())
        : (e.PaywallValor = t());
})(this, () =>
  (() => {
    "use strict";
    var e,
      t,
      o = {
        130: (e, t, o) => {
          o.d(t, { d: () => i, l: () => a });
          var n = o(346);
          let r = null;
          function a() {
            var e, t;
            const o =
                null === (e = n.Ay.getGloboID) || void 0 === e
                  ? void 0
                  : e.call(n.Ay),
              r =
                null === (t = n.Ay.getAccessTokenFromAuthenticationLib) ||
                void 0 === t
                  ? void 0
                  : t.call(n.Ay);
            return !(!o && !r);
          }
          function i() {
            return (
              r ||
                (r = o
                  .e(933)
                  .then(o.bind(o, 992))
                  .catch(
                    (e) => (
                      n.Ay.consoleError(
                        "[PAYWALL] auth chunk failed, retrying once:",
                        e,
                      ),
                      o.e(933).then(o.bind(o, 992))
                    ),
                  )),
              r
            );
          }
        },
        346: (e, t, o) => {
          o.d(t, { Ay: () => r });
          const n = "glb-tiny";
          class r {
            constructor() {
              if (this instanceof r)
                throw Error(
                  "[PAYWALL UTILS]",
                  "Helpers é uma classe estática, portanto não pode ser instanciada.",
                );
            }
            static isDevEnvironment() {
              return !1;
            }
            static shouldLog() {
              return this.isDevEnvironment() || !1;
            }
            static decodeJWT(e) {
              try {
                if (!e?.includes(".")) return null;
                const [, t] = e.split(".");
                if (!t) return null;
                const o = t.replace(/-/g, "+").replace(/_/g, "/"),
                  n = atob(o),
                  r = new Uint8Array(n.length);
                for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
                return JSON.parse(new TextDecoder("utf-8").decode(r));
              } catch (e) {
                return (
                  this.consoleError("Falha ao decodificar JWT:", e),
                  null
                );
              }
            }
            static setCookie(e, t, o = 1, n = 0) {
              const r = window.location.hostname.includes(".globoi.")
                  ? ".globoi.com"
                  : ".globo.com",
                a = new Date(
                  Date.now() + 1e3 * (24 * o * 60 * 60 + 60 * n),
                ).toUTCString();
              document.cookie = `${e}=${t};path=/;expires=${a};domain=${r}`;
            }
            static getCookie(e) {
              const t = `${e}=`;
              return (
                document.cookie
                  .split(";")
                  .map((e) => e.trim())
                  .find((e) => e.startsWith(t))
                  ?.substring(t.length) || ""
              );
            }
            static deleteCookie(e) {
              this.setCookie(e, "", -1);
            }
            static parseCookie(e) {
              return JSON.parse(decodeURI(atob(e)));
            }
            static encode(e) {
              return btoa(encodeURI(JSON.stringify(e)));
            }
            static getQuery(e) {
              return window?.location?.search
                ? new URLSearchParams(window.location.search).get(e)
                : "";
            }
            static consoleColor(e = "default") {
              let t = "#1e4c9a",
                o = "#fff";
              switch (e) {
                case "error":
                  t = "#f00";
                  break;
                case "warning":
                  ((t = "#ff0"), (o = "#000"));
                  break;
                case "ga":
                  ((t = "#06aa48"), (o = "#000"));
                  break;
                case "ga-error":
                  ((t = "#f00"), (o = "#fff"));
              }
              return {
                header: `background: ${t}; color: ${o}; font-weight:bold; font-size:14px; padding:2px; margin-right:5px;`,
                title: `background: ${t}; color: ${o}; font-weight:bold; font-size:14px; padding:2px;`,
              };
            }
            static console(e = "", t = "", o = "default") {
              if (this.shouldLog()) {
                switch (o) {
                  case "ga":
                    t = "log-ga-event";
                    break;
                  case "ga-error":
                    t = "log-ga-event-error";
                }
                console.log(
                  `%c %c${t} `,
                  this.consoleColor().header,
                  this.consoleColor(o).title,
                  e,
                );
              }
            }
            static consoleDebug(e = "", t = "", o = "", n = "", r = "") {
              this.shouldLog() &&
                console.debug("NOVO PAYWALL |", e, t, o, n, r);
            }
            static consoleError(e = "", t = "", o = "", n = "", r = "") {
              console.error("NOVO PAYWALL |", e, t, o, n, r);
            }
            static getUTP() {
              const e = "_utp";
              return this.getCookie(e) || this.getQuery(e);
            }
            static getGloboID() {
              const e = this.getCookie("GLOBO_ID");
              if (!e) return null;
              try {
                const t = e.split(".")[1];
                if (!t) return e;
                const o = t
                    .replace(/-/g, "+")
                    .replace(/_/g, "/")
                    .padEnd(t.length + ((4 - (t.length % 4)) % 4), "="),
                  n = JSON.parse(atob(o));
                return n.globoId ? n.globoId : null;
              } catch (t) {
                return e;
              }
            }
            static getAccessToken() {
              return this.getCookie("ACCESS_TOKEN");
            }
            static getAccessTokenFromAuthenticationLib() {
              return (
                window?.editoraGloboAuthenticationLib?.EdgGloboIdData?.[0]
                  ?.getTokens || null
              );
            }
            static async getLocalStorageAccessToken(e) {
              try {
                const t = localStorage.getItem(`globoid-tokens-${e}`);
                if (t) {
                  return JSON.parse(t).access_token;
                }
                return null;
              } catch (e) {
                return null;
              }
            }
            static setSessionStorage({ name: e = null, data: t = null }) {
              if (!e && !t) return null;
              const o = `${n}-${e}`,
                r = this.getSessionStorage(e);
              let a = {};
              ((a = r ? { ...r, ...t } : { ...t }),
                window?.sessionStorage?.setItem(o, JSON.stringify(a)));
            }
            static getSessionStorage(e) {
              const t = `${n}-${e}`;
              return window?.sessionStorage?.getItem(t)
                ? JSON.parse(window.sessionStorage.getItem(t))
                : null;
            }
            static hasPassedThirtyDays() {
              let e = new Date(),
                t = new Date(window.issued);
              return (e.getTime() - t.getTime()) / 864e5 >= 30;
            }
            static isTrustedDomain(e) {
              try {
                const t = new URL(e, window.location.origin);
                return [
                  "globo.com",
                  "globoi.com",
                  "tinypass.com",
                  "valorone.com.br",
                  "assineglobo.com.br",
                ].some((e) => t.hostname === e || t.hostname.endsWith(`.${e}`));
              } catch {
                return !1;
              }
            }
          }
        },
        388: (e, t, o) => {
          function n(e, t) {
            null != e &&
              e.setCustomVariable &&
              t &&
              "object" == typeof t &&
              (e.setCustomVariable("temCluster", Boolean(t.cluster)),
              t.cluster &&
                Object.entries(t).forEach((t) => {
                  let [o, n] = t;
                  e.setCustomVariable(
                    o,
                    (function (e) {
                      return e && "" !== e && null != e ? e : "nao_encontrado";
                    })(n),
                  );
                }));
          }
          async function r(e) {
            const { data: t } = await a(e);
            return t;
          }
          async function a(e) {
            let {
              piano: t,
              helpers: o,
              ga: r,
              segmentationConfig: a,
              timeoutMs: i,
            } = e;
            if (!a || "object" != typeof a)
              return (
                o.consoleError(
                  "[Segmentation] requestCluster: segmentationConfig é obrigatório (paywall-core brand segmentation config).",
                ),
                { data: null, reason: "gate" }
              );
            const s = Array.isArray(a.portals) ? a.portals : [];
            if (0 === s.length)
              return (
                o.consoleError(
                  "[Segmentation] requestCluster: segmentation.portals deve ser um array não-vazio.",
                ),
                { data: null, reason: "gate" }
              );
            const c =
                a.endpoints && "object" == typeof a.endpoints
                  ? a.endpoints
                  : {},
              l = c.baseJonValor || c.valor,
              u = c.baseJonDefault || c.default;
            if (!l || !u)
              return (
                o.consoleError(
                  "[Segmentation] requestCluster: endpoints.baseJonValor e endpoints.baseJonDefault são obrigatórios.",
                ),
                { data: null, reason: "gate" }
              );
            const d = { valor: l, default: u },
              p = window.nomeProdutoPiano;
            if (!s.includes(p)) return { data: null, reason: "gate" };
            const f = d[p] || d.default,
              g = (function () {
                const e = document.cookie.match(
                  /.*_ga=(GA\d\.\d\.)?([\w\d\-_.]+);?.*/,
                );
                return (null == e ? void 0 : e[2]) || null;
              })();
            if (!g)
              return (
                t.setCustomVariable("Cobertura_API_Sem", "SemClientId"),
                r.setEvents("pianoInit", "Cobertura_API_Sem", "SemClientId"),
                { data: null, reason: "gate" }
              );
            const m = new AbortController(),
              h = setTimeout(() => m.abort(), i);
            try {
              const e = await fetch(
                f,
                (function (e, t) {
                  return {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ client_id: e }),
                    signal: t,
                  };
                })(g, m.signal),
              );
              if (!e.ok) {
                const t = `[Segmentation] API respondeu com status: ${e.status}`;
                return (
                  r.setEvents("pianoInit", "Cobertura_API_Sem", t),
                  o.consoleError(t),
                  { data: null, reason: "error" }
                );
              }
              const a = await e.json();
              return (
                n(t, a),
                (null != a && a.cluster) ||
                  r.setEvents(
                    "pianoInit",
                    "Cobertura_API_Sem",
                    "Json sem cluster",
                  ),
                { data: a, reason: "ok" }
              );
            } catch (e) {
              const t = "AbortError" === (null == e ? void 0 : e.name),
                n = t
                  ? `[Segmentation] timeout (${i}ms) na Segmentation API`
                  : `[Segmentation] falha ao alcançar a Segmentation API: ${e}`;
              return (
                r.setEvents("pianoInit", "Cobertura_API_Sem", n),
                t || o.consoleError(n),
                { data: null, reason: "error" }
              );
            } finally {
              clearTimeout(h);
            }
          }
          o.d(t, { DZ: () => s, gP: () => r, tS: () => n, vR: () => c });
          let i = null;
          function s(e) {
            let {
              segmentationConfig: t,
              helpers: o,
              ga: n,
              timeoutMs: r = 1e3,
            } = e;
            if (i) return i.promise;
            const s = {
                setCustomVariable(e, t) {
                  ((window.tp = window.tp || []),
                    window.tp.push(["setCustomVariable", e, t]));
                },
              },
              c = performance.now(),
              l = { promise: null, fetchDurationMs: null, gated: !1 };
            return (
              (l.promise = a({
                piano: s,
                helpers: o,
                ga: n,
                segmentationConfig: t,
                timeoutMs: r,
              }).then((e) => {
                let { data: t, reason: o } = e;
                return (
                  (l.fetchDurationMs = performance.now() - c),
                  (l.gated = "gate" === o),
                  t
                );
              })),
              (i = l),
              l.promise
            );
          }
          function c() {
            return i;
          }
        },
        452: (e, t, o) => {
          (o.r(t), o.d(t, { valorBaseConfig: () => n }));
          const n = {
            name: "valor",
            displayName: "Valor Econômico",
            multiTenant: !0,
            tenants: [
              { id: "valor", hostnameMatch: "valor.", pianoAid: "VnaP3rYVKc" },
              {
                id: "valor-one",
                hostnameMatch: "valor-one",
                pianoAid: "VnaP3rYVKc",
              },
              {
                id: "valor-investe",
                hostnameMatch: "valorinveste",
                pianoAid: "HRtdszONpu",
              },
              {
                id: "pipelinevalor",
                hostnameMatch: "pipelinevalor",
                pianoAid: "VnaP3rYVKc",
              },
            ],
            defaultTenantId: "valor",
          };
        },
        753: (e, t, o) => {
          (o.d(t, { A: () => r }),
            Object.freeze({ oglobo: Object.freeze(["vqo58m166", "133578"]) }));
          const n = {
              brand: "valor",
              portals: [
                "oglobo",
                "blogs",
                "acervo",
                "kogut",
                "valor",
                "oglobo-clube",
              ],
              endpoints: {
                baseJonValor:
                  "https://us-central1-audiencia-371016.cloudfunctions.net/function-basejon-ve",
                baseJonDefault:
                  "https://us-central1-audiencia-371016.cloudfunctions.net/function-basejon-og",
              },
              exSubscriberPermutiveIdsByProduct: Object.freeze({
                valor: Object.freeze(["vc36cxzob", "133693"]),
              }),
            },
            r = Object.freeze(n);
        },
        787: (e, t, o) => {
          o.d(t, { A: () => r });
          var n = o(346);
          class r {
            constructor() {
              if (this instanceof r)
                throw Error(
                  "[PAYWALL UTILS] GA é uma classe estática, portanto não pode ser instanciada.",
                );
            }
            static setEvents(e, t, o, r = "Piano", a = "EventoGAPiano") {
              const i = `calledBy: ${e} | action: ${t} | label: ${o} | category: ${r} | event: ${a}`;
              ((window.dataLayer = window.dataLayer || []),
                n.Ay.console(i, "", "ga"),
                window.dataLayer.push({
                  event: a,
                  eventoGACategoria: r,
                  eventoGAAcao: t,
                  eventoGARotulo: o,
                }));
            }
          }
        },
        913: (e, t, o) => {
          function n(e) {
            const t = (function (e) {
                if (!e.multiTenant || !Array.isArray(e.tenants)) return null;
                const t =
                  "undefined" != typeof window ? window.location.hostname : "";
                return (
                  e.tenants.find((e) => t.includes(e.hostnameMatch)) ??
                  e.tenants.find((t) => t.id === e.defaultTenantId) ??
                  null
                );
              })(e),
              o = (null == t ? void 0 : t.pianoAid) || "VnaP3rYVKc",
              n = !1;
            return {
              tenant: t,
              pianoAid: o,
              isSandbox: n,
              pianoScriptUrl: (function (e) {
                if (e)
                  return `https://experience.tinypass.com/xbuilder/experience/load?aid=${e}`;
              })(o),
            };
          }
          function r(e) {
            if (!e || "undefined" == typeof document) return;
            const t = document.createElement("link");
            (t.setAttribute("rel", "preload"),
              t.setAttribute("as", "script"),
              t.setAttribute("href", e),
              document.head.appendChild(t));
          }
          function a(e) {
            if (!e || "undefined" == typeof document) return;
            const t = document.createElement("link");
            (t.setAttribute("rel", "preconnect"),
              t.setAttribute("href", e),
              document.head.appendChild(t));
          }
          o.d(t, { Ec: () => a, Qy: () => n, YP: () => r });
        },
      },
      n = {};
    function r(e) {
      var t = n[e];
      if (void 0 !== t) return t.exports;
      var a = (n[e] = { exports: {} });
      return (o[e](a, a.exports, r), a.exports);
    }
    ((r.m = o),
      (r.d = (e, t) => {
        for (var o in t)
          r.o(t, o) &&
            !r.o(e, o) &&
            Object.defineProperty(e, o, { enumerable: !0, get: t[o] });
      }),
      (r.f = {}),
      (r.e = (e) =>
        Promise.all(Object.keys(r.f).reduce((t, o) => (r.f[o](e, t), t), []))),
      (r.u = (e) =>
        (({ 326: "sentry", 792: "main", 933: "auth" })[e] || e) +
        "." +
        { 198: "92e7f08d", 326: "ea7f6865", 792: "86b6e05c", 933: "92ead37b" }[
          e
        ] +
        ".tiny.js"),
      (r.g = (function () {
        if ("object" == typeof globalThis) return globalThis;
        try {
          return this || new Function("return this")();
        } catch (e) {
          if ("object" == typeof window) return window;
        }
      })()),
      (r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (e = {}),
      (t = "PaywallValor:"),
      (r.l = (o, n, a, i) => {
        if (e[o]) e[o].push(n);
        else {
          var s, c;
          if (void 0 !== a)
            for (
              var l = document.getElementsByTagName("script"), u = 0;
              u < l.length;
              u++
            ) {
              var d = l[u];
              if (
                d.getAttribute("src") == o ||
                d.getAttribute("data-webpack") == t + a
              ) {
                s = d;
                break;
              }
            }
          (s ||
            ((c = !0),
            ((s = document.createElement("script")).charset = "utf-8"),
            r.nc && s.setAttribute("nonce", r.nc),
            s.setAttribute("data-webpack", t + a),
            (s.src = o)),
            (e[o] = [n]));
          var p = (t, n) => {
              ((s.onerror = s.onload = null), clearTimeout(f));
              var r = e[o];
              if (
                (delete e[o],
                s.parentNode && s.parentNode.removeChild(s),
                r && r.forEach((e) => e(n)),
                t)
              )
                return t(n);
            },
            f = setTimeout(
              p.bind(null, void 0, { type: "timeout", target: s }),
              12e4,
            );
          ((s.onerror = p.bind(null, s.onerror)),
            (s.onload = p.bind(null, s.onload)),
            c && document.head.appendChild(s));
        }
      }),
      (r.r = (e) => {
        ("undefined" != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
          Object.defineProperty(e, "__esModule", { value: !0 }));
      }),
      (() => {
        var e;
        r.g.importScripts && (e = r.g.location + "");
        var t = r.g.document;
        if (
          !e &&
          t &&
          (t.currentScript &&
            "SCRIPT" === t.currentScript.tagName.toUpperCase() &&
            (e = t.currentScript.src),
          !e)
        ) {
          var o = t.getElementsByTagName("script");
          if (o.length)
            for (var n = o.length - 1; n > -1 && (!e || !/^http(s?):/.test(e));)
              e = o[n--].src;
        }
        if (!e)
          throw new Error(
            "Automatic publicPath is not supported in this browser",
          );
        ((e = e
          .replace(/^blob:/, "")
          .replace(/#.*$/, "")
          .replace(/\?.*$/, "")
          .replace(/\/[^\/]+$/, "/")),
          (r.p = e));
      })(),
      (() => {
        var e = { 761: 0 };
        r.f.j = (t, o) => {
          var n = r.o(e, t) ? e[t] : void 0;
          if (0 !== n)
            if (n) o.push(n[2]);
            else {
              var a = new Promise((o, r) => (n = e[t] = [o, r]));
              o.push((n[2] = a));
              var i = r.p + r.u(t),
                s = new Error();
              r.l(
                i,
                (o) => {
                  if (r.o(e, t) && (0 !== (n = e[t]) && (e[t] = void 0), n)) {
                    var a = o && ("load" === o.type ? "missing" : o.type),
                      i = o && o.target && o.target.src;
                    ((s.message =
                      "Loading chunk " +
                      t +
                      " failed.\n(" +
                      a +
                      ": " +
                      i +
                      ")"),
                      (s.name = "ChunkLoadError"),
                      (s.type = a),
                      (s.request = i),
                      n[1](s));
                  }
                },
                "chunk-" + t,
                t,
              );
            }
        };
        var t = (t, o) => {
            var n,
              a,
              [i, s, c] = o,
              l = 0;
            if (i.some((t) => 0 !== e[t])) {
              for (n in s) r.o(s, n) && (r.m[n] = s[n]);
              c && c(r);
            }
            for (t && t(o); l < i.length; l++)
              ((a = i[l]), r.o(e, a) && e[a] && e[a][0](), (e[a] = 0));
          },
          o = (this.webpackChunkPaywallValor =
            this.webpackChunkPaywallValor || []);
        (o.forEach(t.bind(null, 0)), (o.push = t.bind(null, o.push.bind(o))));
      })());
    var a = {};
    r.d(a, { default: () => y });
    class i {
      constructor() {
        if (this instanceof i)
          throw Error(
            "[PAYWALL UTILS]",
            "AppMetrics é uma classe estática, portanto não pode ser instanciada.",
          );
      }
      static getStartTime() {
        return window.AppMetrics?.startTime;
      }
      static setStartTime() {
        window.AppMetrics = { startTime: performance.now() };
      }
      static elapsedSeconds(e = performance.now()) {
        const t = this.getStartTime();
        if ("number" == typeof t) return parseFloat(((e - t) / 1e3).toFixed(2));
      }
    }
    var s = r(346),
      c = r(787),
      l = r(130),
      u = r(913),
      d = r(388),
      p = r(452),
      f = r(753);
    i.setStartTime();
    const g = "valor",
      m = p[`${g}BaseConfig`];
    if (!m) throw new Error(`Failed to load base config for brand: ${g}`);
    const { pianoScriptUrl: h } = (0, u.Qy)(m);
    ((0, u.YP)(h || "https://buy.piano.io/api/v3"),
      (0, u.Ec)("https://buy.tinypass.com"),
      (0, u.Ec)("https://buy.piano.io"),
      (0, d.DZ)({ segmentationConfig: f.A, helpers: s.Ay, ga: c.A }),
      (0, l.l)() && (0, l.d)());
    const b = Promise.all([r.e(198), r.e(792)]).then(r.bind(r, 717));
    b.catch((e) => {
      console.error("[PAYWALL] Failed to load main chunk:", e);
    });
    const w = b.then((e) => e.default);
    w.catch(() => {});
    const y = w;
    return a.default;
  })(),
);
