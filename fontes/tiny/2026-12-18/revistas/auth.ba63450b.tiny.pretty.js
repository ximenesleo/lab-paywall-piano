"use strict";
(this.webpackChunkPaywallRevistas =
  this.webpackChunkPaywallRevistas || []).push([
  [933],
  {
    138: (o, t, e) => {
      function i({ readCache: o, events: t, timeoutMs: e, label: i = "" }) {
        const n = o();
        return void 0 !== n
          ? Promise.resolve(n)
          : new Promise((i) => {
              let n = !1;
              const a = () => {
                  (t.forEach((o) => document.removeEventListener(o, s)),
                    clearTimeout(r));
                },
                s = () => {
                  n || ((n = !0), a(), i(o() ?? null));
                };
              t.forEach((o) => document.addEventListener(o, s));
              const r = setTimeout(() => {
                n || ((n = !0), a(), i(o() ?? null));
              }, e);
            });
      }
      e.d(t, { p: () => i });
    },
    992: (o, t, e) => {
      function i(o) {
        if ("undefined" != typeof document)
          try {
            document.dispatchEvent(
              new CustomEvent("paywall:barramento", { detail: o }),
            );
          } catch {}
      }
      (e.r(t), e.d(t, { default: () => z }));
      let n = null,
        a = null,
        s = null,
        r = null;
      function c(o) {
        r = o || null;
      }
      function u() {
        return { Helpers: h(), GA: m(), piano: p() };
      }
      function d(o) {
        n = o;
      }
      function h() {
        if (!n)
          throw new Error(
            "[PAYWALL AUTH MODULE] Helpers ainda não foi configurado.",
          );
        return n;
      }
      function l(o) {
        a = o;
      }
      function p() {
        if (!a)
          throw new Error(
            "[PAYWALL AUTH MODULE] Piano ainda não foi configurado.",
          );
        return a;
      }
      function f(o) {
        s = o;
      }
      function m() {
        if (!s)
          throw new Error(
            "[PAYWALL AUTH MODULE] GA ainda não foi configurado.",
          );
        return s;
      }
      function g() {
        const { Helpers: o } = u();
        (o.deleteCookie("_utp"), o.deleteCookie("_ash"));
      }
      async function k(o, t = {}) {
        const { phase: e = "initial" } = t,
          { Helpers: n } = u();
        if (!o)
          return (
            i({
              kind: "payment",
              phase: e,
              outcome: "skipped_no_link",
              durationMs: 0,
            }),
            null
          );
        const a = "undefined" != typeof performance ? performance.now() : 0;
        try {
          const t = await fetch(o, {
              method: "GET",
              headers: { Accept: "application/json" },
            }),
            n = Math.round(
              ("undefined" != typeof performance ? performance.now() : 0) - a,
            );
          if (t.ok) {
            const o = await t.json();
            return (
              i({
                kind: "payment",
                phase: e,
                outcome: o?.situacaoPagamento ? "ok" : "fetch_failed",
                durationMs: n,
                httpStatus: t.status,
                ...(o?.situacaoPagamento
                  ? {
                      situacaoPagamento: String(
                        o.situacaoPagamento,
                      ).toLowerCase(),
                    }
                  : {}),
              }),
              o
            );
          }
          return (
            i({
              kind: "payment",
              phase: e,
              outcome: "fetch_failed",
              durationMs: n,
              httpStatus: t.status,
            }),
            null
          );
        } catch (o) {
          const t = Math.round(
            ("undefined" != typeof performance ? performance.now() : 0) - a,
          );
          return (
            n.consoleError("[AuthFlow] Erro ao buscar status de pagamento", o),
            i({
              kind: "payment",
              phase: e,
              outcome: "fetch_failed",
              durationMs: t,
              httpStatus: null,
            }),
            null
          );
        }
      }
      function A(o) {
        return "inadimplente" === o
          ? { days: 0, minutes: 6 }
          : { days: 1, minutes: !1 };
      }
      function _(o, t) {
        const e = String(o).trim();
        return e ? (e.startsWith("/") ? e : `/${e}`).replace(/\/$/, "") : t;
      }
      const w = class {
        constructor(o, t, e) {
          ((this.product = o),
            (this.helpers = t),
            (this.authDomainConfig = e ?? null),
            d(t),
            (this.accessDataEncoded = ""),
            (this.accessData = {}),
            (this.productName = (function (o) {
              const t =
                "string" == typeof o?.productGroup ? o.productGroup.trim() : "";
              if (t) return t;
              if ("undefined" != typeof window) {
                const o =
                  "string" == typeof window.nomeProdutoPiano
                    ? window.nomeProdutoPiano.trim()
                    : "";
                if (o) return o;
              }
              return "";
            })(o)),
            this.productName,
            (this.initialHeaders = {
              "Content-Type": "application/json",
              Accept: "application/json",
              "ig-consumidor": `tiny-${this.productName}`,
            }));
        }
        async get({
          token: o,
          product: t = {},
          isAuthorizationGloboID: e = !1,
          phase: n = "initial",
        }) {
          const a = Object.keys(t).length;
          if (!o || !a)
            return (
              this.helpers.consoleError(
                "[AccessAuthorization] token ou produto inválido",
              ),
              void i({
                kind: "barramento",
                phase: n,
                outcome: "invalid_request",
                durationMs: 0,
              })
            );
          const s = e ? { usuarioId: o } : { "token-acesso": o };
          s.codigoProduto = t.cod_prod;
          const r = this._buildSolicitacaoAutorizacaoUrl(t);
          if (r) return this._postSolicitacaoAutorizacao(r, s, o, n);
          i({
            kind: "barramento",
            phase: n,
            outcome: "config_missing",
            durationMs: 0,
          });
        }
        async getSubscriptionLink(o = "", t = "", e = {}, n = "ash_refresh") {
          const a = Object.keys(e).length;
          if ((!o && !t) || !a)
            return (
              this.helpers.consoleError(
                "[AccessAuthorization] getSubscriptionLink: token/globoId ou produto inválido",
              ),
              void i({
                kind: "barramento",
                phase: n,
                outcome: "invalid_request",
                durationMs: 0,
              })
            );
          const s = o ? { usuarioId: o } : { "token-acesso": t };
          s.codigoProduto = e.cod_prod;
          const r = this._buildSolicitacaoAutorizacaoUrl(e);
          if (r) return this._postSolicitacaoAutorizacao(r, s, o || t, n);
          i({
            kind: "barramento",
            phase: n,
            outcome: "config_missing",
            durationMs: 0,
          });
        }
        _buildSolicitacaoAutorizacaoUrl(o) {
          const t = (function (o) {
            return (
              (o?.endpoints && "object" == typeof o.endpoints
                ? o.endpoints.barramentoBaseUrl
                : void 0) || "https://api.infoglobo.com.br"
            );
          })(this.authDomainConfig);
          if (!t)
            return (
              this.helpers.consoleError(
                "[AccessAuthorization] endpoints.barramentoBaseUrl (ou API_INFOGLOBO) é obrigatório para o Barramento",
              ),
              null
            );
          const e = t.replace(/\/$/, ""),
            i = (function (o) {
              return _(
                (o?.endpoints && "object" == typeof o.endpoints
                  ? o.endpoints.barramentoAutorizacaoPath
                  : void 0) || "/relacionamento/v4/autorizacao-acesso",
                "/relacionamento/v4/autorizacao-acesso",
              );
            })(this.authDomainConfig),
            n = (function (o) {
              return _(
                (o?.endpoints && "object" == typeof o.endpoints
                  ? o.endpoints.barramentoSolicitacaoPath
                  : void 0) ||
                  "/solicitacao-autorizacao?motivo-autorizado=true",
                "/solicitacao-autorizacao?motivo-autorizado=true",
              );
            })(this.authDomainConfig);
          return `${e}${i}/${o.id}${n}`;
        }
        async _postSolicitacaoAutorizacao(o, t, e, n = "initial") {
          const a = e ?? t.usuarioId ?? t["token-acesso"];
          let s = {},
            r = null,
            c = !1;
          const u = "undefined" != typeof performance ? performance.now() : 0;
          try {
            const e = await this._request({ url: o, data: JSON.stringify(t) });
            if (((r = e.status), 200 !== e.status)) throw e;
            s = await e.json();
          } catch (o) {
            ((c = !0),
              (r = o?.status ?? r),
              this.helpers.consoleError(
                "[AccessAuthorization] Erro ao obter dados de autorização do Barramento, retornando motivo=indisponível",
                o,
              ),
              (s = {
                autorizado: !0,
                motivo: "indisponivel",
                logado: !0,
                temTermo: " ",
              }));
          }
          const d = this._getUserData(s, a);
          return (
            i({
              kind: "barramento",
              phase: n,
              durationMs: Math.round(
                ("undefined" != typeof performance ? performance.now() : 0) - u,
              ),
              httpStatus: r,
              clientFallback: c,
              autorizado: d.autorizado,
              motivo: d.motivo,
              motivoAutorizado: d.motivoAutorizado,
              linkPresent: !!d.link?.href,
            }),
            d
          );
        }
        _request({ url: o = "", data: t = null, headers: e = {} }) {
          const i = {
            method: "POST",
            headers: { ...this.initialHeaders, ...e },
            body: t,
          };
          return fetch(o, i);
        }
        get data() {
          return this.accessData;
        }
        get encoded() {
          return this.accessDataEncoded;
        }
        _getUserData(o, t) {
          const e = this._formatResponse(o, t);
          return (
            (this.accessData = e),
            (this.accessDataEncoded = this.helpers.encode(e)),
            e
          );
        }
        _formatResponse(o, t) {
          const e = o,
            i = e?.motivo || "",
            n =
              "string" == typeof i &&
              "nao_autenticado_globo_id" === i.toLowerCase();
          let a = !!e?.autorizado;
          return (
            n && (a = !0),
            {
              token: t,
              autorizado: a,
              motivo: i,
              temTermoDeUso: "ACEITE_TERMO_USO_GLOBOID" !== i,
              motivoAutorizado: e?.motivoAutorizado || "",
              codigoAssinatura: e?.codigoAssinatura || "",
              link: e?.link || {},
            }
          );
        }
      };
      var b = e(138);
      const v = "_skz";
      function y(o) {
        const { Helpers: t } = u(),
          e = !!Boolean(o);
        window.localStorage.setItem(v, e);
      }
      function C() {
        if (window.localStorage.getItem(v)) {
          const { Helpers: o } = u();
          window.localStorage.removeItem(v);
        }
      }
      async function D(o) {
        const { Helpers: t } = u(),
          e = !!localStorage.getItem(v),
          i = !!o.globoId,
          n = !!o.accessToken,
          a = !!o.utp,
          s = i || n;
        if (e && !s) return (localStorage.removeItem(v), !1);
        if (s && a) return !1;
        if (e) return (y(!0), !0);
        if (s) {
          const t = await (async function (o) {
            const { Helpers: t } = u(),
              e = (function () {
                const o = r?.endpoints?.vipListUrl;
                return "string" == typeof o && o.trim() ? o.trim() : null;
              })();
            if (!e) return !1;
            const i = `${e.replace(/\?$/, "")}?globoId=${o}`;
            try {
              const o = await fetch(i, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
              });
              if (202 === o.status) {
                const t = await o.json();
                if (t?.isVip) return (y(t?.isVip), !0);
              }
            } catch (o) {
              t.consoleError("[VIP] Erro ao requisitar VIP List:", o);
            }
            return !1;
          })(o.globoId);
          return t;
        }
        return !1;
      }
      window.localStorage.getItem(v);
      const I = Object.freeze(["login", "barramentoBaseUrl"]);
      class z {
        constructor(o, t, e, i, n, a) {
          ((window.tp = window.tp || []),
            (this.userData = o),
            (this.piano = t),
            (this.helpers = e),
            (this.ga = i),
            (this.authDomainConfig = (function (o, t = {}) {
              const { requirePresent: e = !0 } = t;
              if (null == o) {
                if (e)
                  throw new Error("AuthModule: authDomainConfig is required");
                return null;
              }
              if ("object" != typeof o || Array.isArray(o))
                throw new Error(
                  "AuthModule: authDomainConfig must be a plain object",
                );
              if ("string" != typeof o.brand || !o.brand.trim())
                throw new Error(
                  "AuthModule: authDomainConfig.brand is required",
                );
              const i = (function (o) {
                if (!o || "object" != typeof o || Array.isArray(o))
                  return [...I];
                const t = [];
                for (const e of I) {
                  const i = o[e];
                  ("string" == typeof i && i.trim()) || t.push(e);
                }
                return t;
              })(o.endpoints);
              if (i.length > 0)
                throw new Error(
                  `AuthModule: authDomainConfig.endpoints missing or empty: ${i.join(", ")}`,
                );
              return o;
            })(n)),
            (this.pianoAuthConfig = a ?? null),
            c(this.authDomainConfig),
            l(t),
            d(e),
            f(i),
            (this._authLibConfirmedLoggedOut = !1));
        }
        async init() {
          if (!this._isLoggedOIDC()) {
            (g(), C(), (this.userData.utp = ""), (this.userData.ash = ""));
            const o = {
              logado: !1,
              autorizado: !1,
              motivo: "Not authenticated (OIDC)",
            };
            return (this._setUserContext(!1, o), o);
          }
          if ((await this._initAuthSync(), this._authLibConfirmedLoggedOut)) {
            (g(), C(), (this.userData.utp = ""), (this.userData.ash = ""));
            const o = {
              logado: !1,
              autorizado: !1,
              motivo: "Not authenticated (authlib)",
            };
            return (this._setUserContext(!1, o), o);
          }
          if (await D(this.userData)) {
            const o = { logado: !0, autorizado: !0, motivo: "vip" };
            return (this._setUserContext(!0, o), o);
          }
          const o = this._checkIsLogged();
          if (o && this.userData?.utp) {
            if (!this._checkIsProductChange())
              return this._handleExistingCookies();
            g();
          }
          if (!o) {
            g();
            const o = {
              logado: !1,
              autorizado: !1,
              motivo: "Not authenticated",
            };
            return (this._setUserContext(!1, o), o);
          }
          let t = await this._checkIsAuthorized();
          if (!t || "boolean" != typeof t.autorizado) {
            (g(),
              (this.userData.utp = ""),
              (this.userData.ash = ""),
              i({
                kind: "barramento",
                phase: "initial",
                outcome: "invalid_verdict",
                durationMs: 0,
                motivo: "invalid_session",
              }));
            const o = { logado: !1, autorizado: !1, motivo: "invalid_session" };
            return (this._setUserContext(!1, o), o);
          }
          if ((t.autorizado || this._setUserContext(o, t), t.autorizado)) {
            const { situacaoPagamento: e } =
              await this._handleAuthorizedAccess(t);
            ((t = { ...t, situacaoPagamento: e }), this._setUserContext(o, t));
          }
          return { logado: o, ...t, fromCache: !1 };
        }
        async _initAuthSync() {
          const o = this.userData?.product,
            t = !!o?.pianoAuthSync;
          if (!t && !o?.authFlowByAccessToken) return;
          const e = await this._resolveAuthToken();
          t && this._configurePianoAuthSync(e);
        }
        async _resolveAuthToken() {
          let o = this.userData.accessToken;
          return (
            o || (o = await this._raceForAccessToken()),
            (this.userData.accessTokenFromAuthLib = o || ""),
            o
          );
        }
        _configurePianoAuthSync(o) {
          const t =
            "string" == typeof this.pianoAuthConfig?.endpoint
              ? this.pianoAuthConfig.endpoint.trim()
              : "";
          (t && window.tp.push(["setEndpoint", t]),
            window.tp.push(["setUseTinypassAccounts", !1]),
            window.tp.push(["setUsePianoIdUserProvider", !1]),
            window.tp.push(["setUsePianoIdLiteUserProvider", !0]));
          const e =
            "string" == typeof this.pianoAuthConfig?.pianoIdUrl
              ? this.pianoAuthConfig.pianoIdUrl.trim()
              : "";
          (e && window.tp.push(["setPianoIdUrl", e]),
            o && window.tp.push(["setExternalJWT", o]));
        }
        async _waitForAccessToken(o = 2e3) {
          return (0, b.p)({
            readCache: () => this._readAccessTokenFromCookie() ?? void 0,
            events: ["globoid:user-data-ready", "globoid:logged-out"],
            timeoutMs: o,
          });
        }
        _readAccessTokenFromCookie() {
          const o = this.helpers.getCookie("UserDataGloboId");
          if (!o) return null;
          try {
            const t = JSON.parse(decodeURIComponent(o));
            if (t.logado && t.access_token) return t.access_token;
          } catch {}
          return null;
        }
        async _raceForAccessToken() {
          const o = this._readAccessTokenFromCookie();
          if (o) return o;
          const t = this._waitForAccessToken().then((o) => ({
              source: "cookie",
              token: o,
            })),
            e = this._waitForAuthLibAccessToken().then((o) => ({
              source: "authlib",
              token: o,
            })),
            i = await Promise.race([t, e]);
          return i.token
            ? i.token
            : this._authLibConfirmedLoggedOut
              ? null
              : (await ("cookie" === i.source ? e : t)).token;
        }
        async _waitForAuthLibAccessToken(o = 4e3) {
          return (0, b.p)({
            readCache: () => this._readAuthLibToken(),
            events: [
              "globoid:logged-out",
              "globoid:user-data-ready",
              "globoid:user-data-incomplete",
              "globoid:user-data-unavailable",
            ],
            timeoutMs: o,
          });
        }
        _readAuthLibToken() {
          const o = window?.editoraGloboAuthenticationLib?.EdgGloboIdData?.[0];
          return o?.getTokens
            ? o.getTokens
            : !1 === o?.isLogged
              ? ((this._authLibConfirmedLoggedOut = !0), null)
              : void 0;
        }
        _checkIsProductChange() {
          const o = this.userData?.utp,
            t = this.helpers.parseCookie(o) || {},
            { produto: e, codProduto: i, globoId: n, access_token: a } = t,
            {
              productName: s,
              cod_prod: r,
              authFlowByAccessToken: c,
            } = this.userData.product || {};
          if (e !== s || i !== r) return !0;
          if (c) {
            const o =
              this.userData.accessTokenFromAuthLib || this.userData.accessToken;
            if (a && a !== o) return !0;
          } else if (n && n !== this.userData.globoId) return !0;
          return !1;
        }
        _checkIsLogged() {
          return !(
            !this.userData.globoId &&
            !this.userData.accessTokenFromAuthLib &&
            !this.userData.accessToken
          );
        }
        _isLoggedOIDC() {
          const o = this.helpers.getGloboID?.(),
            t = this.helpers.getAccessTokenFromAuthenticationLib?.();
          return !(!o && !t);
        }
        async _checkIsAuthorized() {
          const o = await this._fetchAccessData(),
            t = this._checkIfIsMotivoIndisponivel(o?.motivo);
          return (
            o &&
              "boolean" == typeof o.autorizado &&
              !t &&
              this._createCookieUtp(o),
            o
          );
        }
        async _fetchAccessData(o = "initial") {
          const t = new w(
              this.userData.product,
              this.helpers,
              this.authDomainConfig,
            ),
            {
              token: e,
              isAuthorizationGloboID: i,
              flow: n,
            } = (function (o = {}) {
              if (!o?.product?.authFlowByAccessToken)
                return {
                  token: o.globoId,
                  isAuthorizationGloboID: !0,
                  flow: "globoId",
                };
              const t = o.accessTokenFromAuthLib || o.accessToken || "";
              return t
                ? { token: t, isAuthorizationGloboID: !1, flow: "accessToken" }
                : o.globoId
                  ? {
                      token: o.globoId,
                      isAuthorizationGloboID: !0,
                      flow: "globoIdFallback",
                    }
                  : {
                      token: void 0,
                      isAuthorizationGloboID: !1,
                      flow: "unresolved",
                    };
            })(this.userData);
          return (
            this._logBarramentoAuthCredential(n, o),
            await t.get({
              token: e,
              product: this.userData.product,
              isAuthorizationGloboID: i,
              phase: o,
            }),
            t.data
          );
        }
        _logBarramentoAuthCredential(o, t = "initial") {
          this.userData?.product?.productName || this.userData;
        }
        _removeLinkFromUtp(o) {
          const { link: t, ...e } = o;
          this.helpers.setCookie("_utp", this.helpers.encode(e), 1);
        }
        async _handleExistingCookies() {
          let o = {};
          try {
            const t = atob(this.userData.utp),
              e = this.helpers.getCookie("_ash"),
              i = JSON.parse(decodeURIComponent(t));
            let n = {};
            if (e)
              try {
                const o = atob(e);
                n = JSON.parse(decodeURIComponent(o));
              } catch (o) {
                this.helpers.consoleError(
                  "AUTH MODULE | Failed to decode _ash cookie:",
                  o,
                );
              }
            else if (i?.autorizado && i?.link?.href)
              try {
                const o = await this._fetchAccessData("ash_refresh");
                if (this._checkIfIsMotivoIndisponivel(o?.motivo));
                else if (o?.link?.href) {
                  const t = await k(o.link.href, { phase: "ash_refresh" });
                  if (t?.situacaoPagamento) {
                    const o = t.situacaoPagamento.toLowerCase(),
                      { days: e, minutes: i } = A(o);
                    (this.helpers.setCookie(
                      "_ash",
                      this.helpers.encode(t),
                      e,
                      i,
                    ),
                      (n = { situacaoPagamento: o, codigo: t.codigo }));
                  } else this._removeLinkFromUtp(i);
                } else this._removeLinkFromUtp(i);
              } catch (o) {
                this.helpers.consoleError(
                  "AUTH MODULE | Falha no refresh de _ash:",
                  o,
                );
              }
            ((o = { ...i, ...n, fromCache: !0 }), this._setUserContext(!0, o));
          } catch (o) {
            (this.helpers.consoleError(
              "AUTH MODULE | Failed to decode UTP cookie:",
              o,
            ),
              g());
          } finally {
            return o;
          }
        }
        async _createCookieUtp(o) {
          const t = (function (o, t) {
            const e = t.product,
              i = {
                id: t.id,
                autorizado: o.autorizado,
                motivo: o.motivo?.toLowerCase() || "",
                logado: !0,
                temTermoDeUso: o.temTermoDeUso || !1,
                motivoAutorizado: o.motivoAutorizado || !1,
                codigoAssinatura: !!o.codigoAssinatura?.length,
                produto: e?.productName,
                codProduto: e?.cod_prod,
              };
            return (
              "string" == typeof o.motivoAutorizado &&
                "assinante" === o.motivoAutorizado.toLowerCase() &&
                o.link?.href &&
                (i.link = o.link),
              e?.authFlowByAccessToken &&
              (t.accessTokenFromAuthLib || t.accessToken)
                ? (i.access_token = t.accessTokenFromAuthLib || t.accessToken)
                : t.globoId
                  ? ((i.uuid = t.globoId), (i.globoId = t.globoId))
                  : t.accessToken && (i.access_token = t.accessToken),
              i
            );
          })(o, this.userData);
          return (this.helpers.setCookie("_utp", this.helpers.encode(t), 1), t);
        }
        async _setUserContext(o, t) {
          if (void 0 === o || null == t)
            return this.helpers.consoleError(
              "AUTH MODULE | _setUserContext() - isLogged or accessData is missing",
            );
          const e = {
            logado: o,
            autorizado: t.autorizado,
            motivo: t.motivo,
            motivoAutorizado: t.motivoAutorizado,
            situacaoPagamento: t.situacaoPagamento,
          };
          Object.entries(e).forEach(([o, t]) => {
            if (void 0 !== t) {
              const e = "string" == typeof t ? t.toLowerCase() : t;
              this.piano.setCustomVariable(o, e);
            }
          });
        }
        async _handleAuthorizedAccess(o) {
          if (!this._checkIfIsMotivoAutorizadoAssinante(o.motivoAutorizado))
            return (
              i({
                kind: "payment",
                phase: "initial",
                outcome: "skipped",
                durationMs: 0,
              }),
              {}
            );
          if (!o?.link?.href)
            return (
              i({
                kind: "payment",
                phase: "initial",
                outcome: "skipped_no_link",
                durationMs: 0,
              }),
              {}
            );
          const t = await k(o.link.href, { phase: "initial" });
          if (!t) return (this._removeLinkFromUtpFromAccessData(o), {});
          const e = this.helpers.encode(t);
          if (!t.situacaoPagamento) return {};
          const n = t.situacaoPagamento.toLowerCase(),
            a = t.codigo,
            { days: s, minutes: r } = A(n);
          return (
            this.helpers.setCookie("_ash", e, s, r),
            { situacaoPagamento: n, codigo: a }
          );
        }
        _removeLinkFromUtpFromAccessData(o) {
          this._createCookieUtp({ ...o, link: void 0 });
        }
        _checkIfIsMotivoAutorizadoAssinante(o) {
          return o && "assinante" === o.toLowerCase();
        }
        _checkIfIsMotivoIndisponivel(o) {
          return (
            o && ["indisponivel", "contingencia"].includes(o.toLowerCase())
          );
        }
      }
    },
  },
]);
