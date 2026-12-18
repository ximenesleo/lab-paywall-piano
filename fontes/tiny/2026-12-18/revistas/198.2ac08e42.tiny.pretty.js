"use strict";
(this.webpackChunkPaywallRevistas =
  this.webpackChunkPaywallRevistas || []).push([
  [198],
  {
    93: (e, o, t) => {
      t.d(o, { A: () => _ });
      let i = null,
        a = null,
        r = null,
        n = null,
        s = null,
        l = null;
      function c(e) {
        s = e || null;
      }
      function d() {
        return s;
      }
      function u(e) {
        l = e || null;
      }
      function m() {
        return l;
      }
      function b() {
        return { Helpers: g(), GA: w(), GloboId: f(), Piano: y() };
      }
      function p(e) {
        i = e;
      }
      function g() {
        if (!i)
          throw new Error(
            "[PAYWALL PIANO TEMPLATE] Helpers ainda não foi configurado.",
          );
        return i;
      }
      function h(e) {
        a = e;
      }
      function w() {
        if (!a)
          throw new Error(
            "[PAYWALL PIANO TEMPLATE] GA ainda não foi configurado.",
          );
        return a;
      }
      function f() {
        if (!r)
          throw new Error(
            "[PAYWALL PIANO TEMPLATE] GloboId ainda não foi configurado.",
          );
        return r;
      }
      function y() {
        if (!n)
          throw new Error(
            "[PAYWALL PIANO TEMPLATE] Piano ainda não foi configurado.",
          );
        return n;
      }
      const v = () => n.getCustomVariables(),
        A = (e = "") => {
          const o = (window.responseVariables || []).find(
            (o) => o.template === e,
          );
          return o
            ? { ...o, rotuloGa: o.rotuloGa || void 0 }
            : {
                acaoGa: "Not found key TEMPLATE in Set response variable",
                rotuloGa: "Not found key TEMPLATE in Set response variable",
                template: e,
              };
        },
        E = () => {
          throw new Error("[PAYWALL PIANO TEMPLATE] Missing parameter");
        },
        P = () => {
          const e = "ontouchstart" in window || navigator.maxTouchPoints > 0,
            o = window.matchMedia("(max-width: 768px)").matches;
          return e && o;
        };
      let x = "";
      function C(e, o) {
        if (!e || "string" != typeof e || !Array.isArray(o)) return "";
        for (const t of o)
          if (
            t &&
            "object" == typeof t &&
            "string" == typeof t.match &&
            t.match &&
            "string" == typeof t.slug &&
            t.slug &&
            e.includes(t.match)
          )
            return t.slug;
        return "";
      }
      function I() {
        const e = d(),
          o =
            e && Array.isArray(e.hostnameSlugFallbacks)
              ? e.hostnameSlugFallbacks
              : [];
        if ("undefined" != typeof window) {
          const e =
            "string" == typeof window.nomeProdutoPiano
              ? window.nomeProdutoPiano.trim()
              : "";
          if (e) return e;
          const t = C(window.location?.hostname || "", o);
          if (t) return t;
        }
        const t = e && "string" == typeof e.brand ? e.brand.trim() : "";
        if (t) return t;
        const i = m();
        return (i && "string" == typeof i.brand ? i.brand.trim() : "") || x;
      }
      function T(e, o) {
        if (void 0 === e) throw new Error(`PianoTemplate: ${o} is required`);
        if (null === e || "object" != typeof e || Array.isArray(e))
          throw new Error(`PianoTemplate: ${o} must be a plain object`);
        return e;
      }
      function L(e, o) {
        if (void 0 !== e && ("string" != typeof e || !e.trim()))
          throw new Error(
            `PianoTemplate: ${o}.brand must be a non-empty string when provided`,
          );
      }
      function k() {
        return m()?.mobiliario || {};
      }
      class M {
        constructor() {
          throw Error(
            "[PAYWALL PIANO TEMPLATE] Mobiliario é uma classe estática, portanto não pode ser instanciada.",
          );
        }
        static barreiraJornadaFactory() {
          const e = k(),
            o = document.createElement("div");
          (o.classList.add("barreiraJornada"),
            (o.style.cssText = `\n        position: fixed;\n        top: 0;\n        left: 0;\n        bottom: 0;\n        width: 100%;\n        height: calc(100vh - (100vh - 100%));\n        display: flex;\n        visibility: hidden;\n        align-items: flex-end;\n        z-index: ${e.barreiraJornadaZIndex ?? "9999999"};\n        background: rgb(0,0,0,0.63);\n    `),
            document.body.appendChild(o));
        }
        static mobiliarioFooterFactory() {
          const e = k(),
            o = document.createElement("div");
          (o.classList.add("mobiliarioFooter"),
            (o.style.cssText = `\n        position: fixed;\n        left: 0;\n        bottom: 0;\n        width: 100%;\n        height: max-content;\n        display: flex;\n        visibility: hidden;\n        align-items: flex-end;\n        z-index: ${e.footerZIndex ?? "99"};\n    `),
            document.body.appendChild(o));
        }
        static mobiliarioBotaoFactory() {
          const e = document.createElement("div");
          e.classList.add("mobiliarioBotao");
          const o = document.getElementById("custom_subscribe_button");
          o && o.appendChild(e);
        }
        static naoBarreiraOnboardingFactory() {
          const e = k(),
            o = document.createElement("div");
          (o.classList.add("naoBarreiraOnboarding"),
            (o.style.cssText = `\n            position: fixed;\n            right: 0;\n            bottom: 0;\n            width: ${e.naoBarreiraOnboardingWidth ?? "409px"};\n            height: max-content;\n            visibility: hidden;\n            z-index: ${e.naoBarreiraOnboardingZIndex ?? "99999"};\n        `));
          var t = document.createElement("style");
          document.body.appendChild(o);
          const i = e.naoBarreiraOnboardingZIndex ?? "99999",
            a = e.naoBarreiraOnboardingMobileHeight ?? "217px";
          ((t.textContent = `\n            @media (max-width: 708px) {       \n                .naoBarreiraOnboarding{\n                    width: 100% !important;\n                    height: ${a} !important;\n                    display: flex;\n                    align-items: center;\n                    justify-content: center;\n                    z-index: ${i};\n                }\n            }\n            `),
            document.head.appendChild(t));
        }
        static mobiliarioAdblockFactory() {
          const e = document.createElement("div");
          (e.classList.add("mobiliarioAdblock"), document.body.appendChild(e));
        }
        static mobiliarioNaoBarreiraFactory() {
          const e = document.createElement("div");
          (e.classList.add("mobiliarioNaoBarreira"),
            document.body.appendChild(e));
        }
        static mobiliarioSlideBannerFactory() {
          const e = k(),
            o = document.createElement("div");
          (o.classList.add("mobiliarioSlideBanner"),
            (o.style.cssText = `\n        position: fixed;\n        right:0;\n        top: ${e.slideBannerTop ?? "320px"};\n        width: ${e.slideBannerWidth ?? "260px"};\n        height: auto;\n        display: flex;\n        align-items: center;\n        z-index: ${e.slideBannerZIndex ?? "9999999"};\n        `),
            document.body.appendChild(o));
        }
        static mobiliarioModalInformativoFactory() {
          const e = document.createElement("div");
          (e.classList.add("mobiliarioModalInformativo"),
            document.body.appendChild(e));
        }
      }
      let S = null;
      class B {
        constructor() {
          throw Error(
            "[PAYWALL PIANO TEMPLATE] MobiliarioMetric é uma classe estática, portanto não pode ser instanciada.",
          );
        }
        static getPrefix() {
          const e = d();
          if (!e || "object" != typeof e) return "";
          const o = I();
          if (!o) return "";
          const t = Array.isArray(e.hostnameSlugFallbacks)
              ? e.hostnameSlugFallbacks
              : [],
            i = e.gaPrefixOverrides,
            a = i && "object" == typeof i && !Array.isArray(i) ? i : null;
          if (a) {
            let e = o,
              i = "resolveProductSlug";
            if ("undefined" != typeof window)
              if (
                window.nomeProdutoPiano &&
                Object.prototype.hasOwnProperty.call(a, window.nomeProdutoPiano)
              )
                ((e = window.nomeProdutoPiano),
                  (i = "window.nomeProdutoPiano"));
              else if (window.location?.hostname) {
                const o = C(window.location.hostname, t);
                o &&
                  Object.prototype.hasOwnProperty.call(a, o) &&
                  ((e = o), (i = `hostname (${o})`));
              }
            if (Object.prototype.hasOwnProperty.call(a, e)) {
              const o = a[e],
                t = "string" == typeof o ? o : null == o ? "" : String(o);
              try {
                const { Helpers: e } = b();
              } catch (o) {
                console.debug(
                  "[PAYWALL PIANO TEMPLATE]",
                  `[Prefix Resolution] Matched by: ${i} | Resolved Slug: ${e} | Final Prefix: ${t}`,
                );
              }
              return t;
            }
          }
          const r = "string" == typeof e.brand ? e.brand.trim() : "";
          if (r && o === r) {
            const t = "string" == typeof e.gaPrefix ? e.gaPrefix : "";
            try {
              const { Helpers: e } = b();
            } catch (e) {
              console.debug(
                "[PAYWALL PIANO TEMPLATE]",
                `[Prefix Resolution] Matched by: domainBrand | Resolved Slug: ${o} | Final Prefix: ${t}`,
              );
            }
            return t;
          }
          return "";
        }
        static getContentType() {
          return "Página" === window.tipoConteudoPiano
            ? "hs"
            : window.conteudoExclusivo
              ? "exc"
              : "por";
        }
        static getUserStatus() {
          const { logado: e } = v();
          return e ? "log" : "desl";
        }
        static getDeviceType() {
          return P() ? "mobi" : "desk";
        }
        static getObjectOfIntervention(e) {
          return (
            {
              barreiraJornada: "bar",
              mobiliarioBotao: "btopo",
              mobiliarioFooter: "footer",
              mobiliarioChamadaDeCapa: "chcapa",
              naoBarreiraOnboarding: "conviteOnboarding",
              mobiliarioAdblock: "adblock",
              mobiliarioNaoBarreira: "nb",
              mobiliarioSlideBanner: "blateral",
              mobiliarioModalInformativo: "modalinformativo",
            }[e] ?? ""
          );
        }
        static getRotulo(e, o) {
          const t = {
            prefix: B.getPrefix(),
            contentType: B.getContentType(),
            userStatus: B.getUserStatus(),
            objectOfIntervention: B.getObjectOfIntervention(e),
            deviceType: B.getDeviceType(),
            rotuloGa: o,
          };
          return Object.values(t).filter(Boolean).join("_");
        }
        static checkIfProductIsNewFormatGA() {
          const { GloboId: e } = b(),
            { isNewGAAcao: o, isNewGARotulo: t } = e.getProducts();
          return { isNewGAAcao: o, isNewGARotulo: t };
        }
        static getDinamicLabelMobiliarioOld(e, o) {
          const t = d();
          if (
            t &&
            "object" == typeof t.ga &&
            null !== t.ga &&
            !0 === t.ga.mobiliarioOldLabelRotuloOnly
          )
            return `${o}`;
          const i = {
            mobiliarioBotao: P() ? "botao_mobi" : "botao_topo",
            mobiliarioFooter: "footer",
            mobiliarioChamadaDeCapa: "chamadadecapa",
            naoBarreiraOnboarding: "conviteOnboarding",
            mobiliarioAdblock: "adblock",
            mobiliarioNaoBarreira: "naobarreira",
            mobiliarioSlideBanner: "slidebanner",
            mobiliarioModalInformativo: "modalinformativo",
          };
          return `${B.getPrefix()}_${i[e]}_${o}`;
        }
        static getDinamicLabelMobiliario(e, o) {
          const { isNewGARotulo: t } = B.checkIfProductIsNewFormatGA();
          return t ? B.getRotulo(e, o) : B.getDinamicLabelMobiliarioOld(e, o);
        }
        static getMobiliarioType(e) {
          return {
            venda: "Venda",
            cadastro: "Cadastro",
            hibrida: "CadVen",
            recirculacao: "Recirculacao",
            degustacao: "Degustacao",
          }[e[0] || "venda"];
        }
        static getAcaoGAOld(e, o) {
          const { logado: t } = v();
          return "barreiraJornada" === e
            ? t
              ? "Barreira"
              : "Exibicao Register"
            : o;
        }
        static getAcao(e, o, t) {
          const { isNewGAAcao: i } = B.checkIfProductIsNewFormatGA(),
            a = B.getMobiliarioType(t);
          if (!i) return B.getAcaoGAOld(e, o);
          switch (e) {
            case "barreiraJornada":
              return `Exibicao Barreira ${a}`;
            case "mobiliarioBotao":
              return `Exibicao Mobiliario Botao Topo ${a}`;
            case "mobiliarioFooter":
              return `Exibicao Mobiliario Footer ${a}`;
            case "mobiliarioChamadaDeCapa":
              return `Exibicao Mobiliario Chamada de Capa ${a}`;
            case "mobiliarioNaoBarreira":
            case "naoBarreiraOnboarding":
              return `Exibicao Mobiliario Nao Barreira ${a}`;
            case "mobiliarioSlideBanner":
              return "Exibicao Mobiliario Botao Lateral Pesquisa";
            case "mobiliarioAdblock":
              return "Adblock ativado";
            default:
              return o;
          }
        }
        static dispatchViewMetricMobiliario(e, o = []) {
          const { Helpers: t, GA: i } = b(),
            { acaoGa: a, rotuloGa: r } = A(e),
            n = void 0 === r ? void 0 : this.getDinamicLabelMobiliario(e, r),
            s = this.getAcao(e, a, o);
          (i.setEvents("", s, n),
            (window.hasPaywall = !0),
            "mobiliarioFooter" === e &&
              (S = { label: n, type: o[0] || "venda" }),
            document.dispatchEvent(
              new CustomEvent("mobiliario:display", {
                detail: { templateType: e },
              }),
            ));
        }
        static dispatchCloseMetricFooter(e = []) {
          if (!S) return;
          const { label: o, type: t } = S;
          S = null;
          const i = {
            venda: "Fechar Footer Venda",
            recirculacao: "Fechar Footer Recirculacao",
          }[e?.[0] || t];
          if (i) {
            const { GA: e } = b();
            e.setEvents("", i, o);
          }
        }
        static getDinamicLabelJornadaOld(e, o) {
          const { logado: t } = v(),
            i = window.conteudoExclusivo ? "exclusivo" : "poroso",
            a = {
              poroso: t ? "paywall" : "register",
              exclusivo: t ? "paywallexclusivo" : "loginexclusivo",
            };
          return `${B.getPrefix()}_${a[i]}_${o}`;
        }
        static getDinamicLabelJornada(e, o) {
          const { isNewGARotulo: t } = B.checkIfProductIsNewFormatGA();
          return t ? B.getRotulo(e, o) : B.getDinamicLabelJornadaOld(e, o);
        }
        static dispatchViewMetricJornada(e, o = []) {
          const { Helpers: t, GA: i } = b(),
            { acaoGa: a, rotuloGa: r } = A(e),
            n = void 0 === r ? void 0 : this.getDinamicLabelJornada(e, r),
            s = this.getAcao(e, a, o);
          (i.setEvents("", s, n), (window.hasPaywall = !0));
        }
      }
      function D() {
        return m()?.mobiliario || {};
      }
      function U(e, o, t) {
        return `${"string" == typeof e.mobiliarioFullscreenOverlayCssBase && e.mobiliarioFullscreenOverlayCssBase.trim() ? e.mobiliarioFullscreenOverlayCssBase.trim() : "position: fixed; top: 0; left: 0; bottom: 0; width: 100%; height: 100%; display: flex; align-items: center;"} z-index: ${o}; background: ${t};`;
      }
      class F {
        constructor() {
          throw Error(
            "[PAYWALL PIANO TEMPLATE] MobiliarioLayout é uma classe estática, portanto não pode ser instanciada.",
          );
        }
        static barreiraJornadaLayout(e) {
          B.dispatchViewMetricJornada("barreiraJornada", e);
          const o = D(),
            t = o.scrollLockOverflow ?? "hidden",
            i = o.scrollLockTouchAction ?? "none",
            a = document.querySelector("html");
          a && ((a.style.overflow = t), (a.style.touchAction = i));
          const r = document.querySelector("body");
          r && ((r.style.overflow = t), (r.style.touchAction = i));
          const n = document.querySelector(".paywall__site-container");
          n && (n.style.overflow = t);
          const s = Number(o.mobiliarioFadeInDurationMs) || 700,
            l = Number(o.mobiliarioIframeSlideDurationMs) || 1e3,
            c = Number(o.mobiliarioIframeSlideFromYpx),
            d = Number.isFinite(c) ? c : 300,
            u =
              "string" == typeof o.mobiliarioIframeSlideToTransform
                ? o.mobiliarioIframeSlideToTransform
                : "translateY(0px)",
            m = document.querySelector(".barreiraJornada");
          m &&
            ((m.style.visibility = "visible"),
            m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: s }));
          const b = m?.querySelector("iframe");
          b &&
            ((b.style.position = o.barreiraJornadaIframePosition ?? "absolute"),
            (b.style.bottom = o.barreiraJornadaIframeBottom ?? "0"),
            b.animate([{ transform: `translateY(${d}px)` }, { transform: u }], {
              duration: l,
            }));
        }
        static adblockLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioAdblock", e);
          const o = D(),
            t = o.adblockOverlayBackground ?? "rgba(0,0,0,0.63)";
          document.querySelector(".mobiliarioAdblock").style.cssText = U(
            o,
            "2147483647",
            t,
          );
        }
        static botaoLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioBotao", e);
          const o = D(),
            t = o.botaoWidthCssByBrand,
            i = t && "object" == typeof t && !Array.isArray(t) ? t : {},
            a =
              "string" == typeof o.botaoWidthFallbackCss
                ? o.botaoWidthFallbackCss
                : "width: 70px",
            r = I(),
            n = (r && i[r]) || i.default || a,
            s =
              "string" == typeof o.mobiliarioBotaoLayoutCssRest
                ? o.mobiliarioBotaoLayoutCssRest
                : "height: max-content; display: flex;";
          document.querySelector(".mobiliarioBotao").style.cssText =
            `   \n        ${n};\n        ${s}\n        z-index: ${o.botaoZIndex ?? "10"};    \n    `;
        }
        static chamadaDeCapaLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioChamadaDeCapa", e);
        }
        static footerLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioFooter", e);
          const o = D(),
            t = Number(o.mobiliarioFadeInDurationMs) || 700,
            i = Number(o.mobiliarioIframeSlideDurationMs) || 1e3,
            a = Number(o.mobiliarioIframeSlideFromYpx),
            r = Number.isFinite(a) ? a : 300,
            n =
              "string" == typeof o.mobiliarioIframeSlideToTransform
                ? o.mobiliarioIframeSlideToTransform
                : "translateY(0px)",
            s = document.querySelector(".mobiliarioFooter");
          s &&
            ((s.style.visibility = "visible"),
            s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: t }));
          const l = s?.querySelector("iframe");
          l &&
            l.animate([{ transform: `translateY(${r}px)` }, { transform: n }], {
              duration: i,
            });
        }
        static mobiliarioModalInformativoLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioModalInformativo", e);
          const o = D(),
            t = o.modalInformativoZIndex ?? "9999999",
            i = o.modalInformativoOverlayBackground ?? "rgba(0, 0, 0, 0.9)";
          ((document.body.style.overflow =
            o.modalInformativoBodyOverflow ?? "hidden"),
            (document.querySelector(
              ".mobiliarioModalInformativo",
            ).style.cssText = U(o, t, i)));
        }
        static naoBarreiraLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioNaoBarreira", e);
          const o = D(),
            t = o.naoBarreiraFullscreenZIndex ?? "9999999",
            i = o.naoBarreiraOverlayBackground ?? "rgba(0,0,0,0.63)";
          document.querySelector(".mobiliarioNaoBarreira").style.cssText = U(
            o,
            t,
            i,
          );
        }
        static naoBarreiraOnboardingLayout(e) {
          B.dispatchViewMetricMobiliario("naoBarreiraOnboarding", e);
          const o = D(),
            t = Number(o.mobiliarioFadeInDurationMs) || 700,
            i = Number(o.mobiliarioIframeSlideDurationMs) || 1e3,
            a = Number(o.mobiliarioIframeSlideFromYpx),
            r = Number.isFinite(a) ? a : 300,
            n =
              "string" == typeof o.mobiliarioIframeSlideToTransform
                ? o.mobiliarioIframeSlideToTransform
                : "translateY(0px)",
            s = document.querySelector(".naoBarreiraOnboarding");
          s &&
            ((s.style.visibility = "visible"),
            s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: t }));
          const l = s?.querySelector("iframe");
          l &&
            l.animate([{ transform: `translateY(${r}px)` }, { transform: n }], {
              duration: i,
            });
        }
        static mobiliarioSlideBannerLayout(e) {
          B.dispatchViewMetricMobiliario("mobiliarioSlideBanner", e);
        }
      }
      const O = ["linktr.ee"],
        G = ["mchyb-7yzb-g12z8ttz9nhyzyck1.pub.sfmc-content.com"];
      class N {
        constructor() {
          throw Error(
            "[PAYWALL PIANO TEMPLATE] TemplateActions é uma classe estática, portanto não pode ser instanciada.",
          );
        }
        static isTrustedRedirectUrl(e) {
          const { Helpers: o } = b();
          if (o.isTrustedDomain(e)) return !0;
          try {
            const o = new URL(e, window.location.origin);
            return (
              G.includes(o.hostname) ||
              O.some((e) => o.hostname === e || o.hostname.endsWith(`.${e}`))
            );
          } catch {
            return !1;
          }
        }
        static safeRedirect(e, o) {
          const { Helpers: t } = b();
          N.isTrustedRedirectUrl(e) &&
            t.isTrustedDomain(o) &&
            (window.location.href = e);
        }
        static navigate(e) {
          if (void 0 !== e) {
            const [o, t] = e,
              { currentUrl: i } = v(),
              { rotuloGa: a } = A(o);
            let r = "";
            const n = {
              barreiraJornada: B.getDinamicLabelJornada,
              mobiliarioBotao: B.getDinamicLabelMobiliario,
              mobiliarioFooter: B.getDinamicLabelMobiliario,
              mobiliarioChamadaDeCapa: B.getDinamicLabelMobiliario,
              mobiliarioAdblock: B.getDinamicLabelMobiliario,
              mobiliarioNaoBarreira: B.getDinamicLabelMobiliario,
            }[o];
            n && (r = n(o, a));
            const s =
                t?.includes("interno_campanha=") ||
                t?.includes("utm_campanha=") ||
                t?.includes("utm_campaign=")
                  ? t + r
                  : t,
              l = t?.includes("login")
                ? "?url="
                : s?.includes("?")
                  ? "&url_retorno="
                  : "?url_retorno=",
              c = s + l + i;
            setTimeout(() => {
              N.safeRedirect(c, i);
            }, 1e3);
          }
        }
        static closeTemplateOnboarding() {
          document
            .querySelector("body > div.naoBarreiraOnboarding")
            ?.remove?.();
        }
        static closeTemplateNaoBarreira() {
          (document
            .querySelector("body > div.mobiliarioNaoBarreira")
            ?.remove?.(),
            setTimeout(() => {
              const e = document.createElement("div");
              (e.classList.add("mobiliarioNaoBarreira"),
                document.body.appendChild(e));
            }, 500));
        }
        static closeTemplateMobiliarioFooter(e) {
          (document.querySelector("body > div.mobiliarioFooter")?.remove?.(),
            B.dispatchCloseMetricFooter(e));
        }
        static deleteCookieUTP() {
          const { Helpers: e } = b();
          (e.deleteCookie("_utp"),
            e.deleteCookie("_ash"),
            e.deleteCookie("ACCESS_TOKEN"),
            e.deleteCookie("token"));
        }
        static globoIdLogin() {
          const { GloboId: e } = b();
          e.globoIdLogin();
        }
        static globoIdLogout() {
          const { GloboId: e } = b();
          (N.deleteCookieUTP(), e.globoIdLogout());
        }
        static eventLogout(e = {}) {
          const { Helpers: o } = b();
          N.deleteCookieUTP();
        }
        static provisionUserGloboId() {
          const { GloboId: e } = b();
          e.provisionUserGloboId() && N.closeTemplateNaoBarreira();
        }
      }
      class $ {
        constructor() {}
        init() {
          (this.dispatchActionList(), this.registerLogoutListener());
        }
        registerLogoutListener() {
          window.addEventListener("tiny-event-logout", (e) => {
            N.eventLogout(e?.detail || {});
          });
        }
        dispatchActionList() {
          const { Helpers: e } = b(),
            o = {
              navigate: N.navigate,
              removeCookieUTP: N.deleteCookieUTP,
              jornada: F.barreiraJornadaLayout,
              mobiliarioFooter: F.footerLayout,
              mobiliarioBotao: F.botaoLayout,
              mobiliarioChamadaDeCapa: F.chamadaDeCapaLayout,
              naoBarreiraOnboarding: F.naoBarreiraOnboardingLayout,
              mobiliarioNaoBarreira: F.naoBarreiraLayout,
              mobiliarioAdblock: F.adblockLayout,
              mobiliarioSlideBanner: F.mobiliarioSlideBannerLayout,
              mobiliarioModalInformativo: F.mobiliarioModalInformativoLayout,
              closeTemplateNaoBarreira: N.closeTemplateNaoBarreira,
              closeTemplateOnboarding: N.closeTemplateOnboarding,
              closeTemplateMobiliarioFooter: N.closeTemplateMobiliarioFooter,
              globoIdLogin: N.globoIdLogin,
              globoIdLoginComplete: N.globoIdLogin,
              globoIdLogout: N.globoIdLogout,
              globoIdLogoutComplete: N.globoIdLogout,
              provisionUserGloboId: N.provisionUserGloboId,
            };
          window.addEventListener(
            "message",
            (t) => {
              if (!e.isTrustedDomain(t.origin)) return;
              const { action: i, payload: a } = t.data || {},
                r = o[i];
              r && r(a);
            },
            !1,
          );
        }
      }
      class _ {
        constructor(e = E(), o, t = E(), i = E(), a = E(), s, l) {
          ((window.dataLayer = window.dataLayer || []),
            (window.responseVariables = window.responseVariables || []),
            (this.globoId = e),
            (this.brand = "string" == typeof o ? o.trim() : ""),
            (this.ga = t),
            (this.helpers = i),
            (this.piano = a),
            (this.metricsDomainConfig = (function (e) {
              const o = T(e, "metricsDomainConfig");
              if (
                (L(o.brand, "metricsDomainConfig"),
                void 0 !== o.gaPrefix && "string" != typeof o.gaPrefix)
              )
                throw new Error(
                  "PianoTemplate: metricsDomainConfig.gaPrefix must be a string when provided",
                );
              if (
                ((function (e) {
                  if (
                    void 0 !== e &&
                    ("object" != typeof e || null === e || Array.isArray(e))
                  )
                    throw new Error(
                      "PianoTemplate: metricsDomainConfig.gaPrefixOverrides must be a plain object when provided",
                    );
                })(o.gaPrefixOverrides),
                (function (e, o) {
                  if (void 0 !== e) {
                    if (!Array.isArray(e))
                      throw new Error(
                        `PianoTemplate: ${o}.hostnameSlugFallbacks must be an array when provided`,
                      );
                    for (let t = 0; t < e.length; t++) {
                      const i = e[t];
                      if (!i || "object" != typeof i || Array.isArray(i))
                        throw new Error(
                          `PianoTemplate: ${o}.hostnameSlugFallbacks[${t}] must be a plain object`,
                        );
                      if ("string" != typeof i.match || !i.match.trim())
                        throw new Error(
                          `PianoTemplate: ${o}.hostnameSlugFallbacks[${t}].match must be a non-empty string`,
                        );
                      if ("string" != typeof i.slug || !i.slug.trim())
                        throw new Error(
                          `PianoTemplate: ${o}.hostnameSlugFallbacks[${t}].slug must be a non-empty string`,
                        );
                    }
                  }
                })(o.hostnameSlugFallbacks, "metricsDomainConfig"),
                void 0 !== o.ga &&
                  ("object" != typeof o.ga ||
                    null === o.ga ||
                    Array.isArray(o.ga)))
              )
                throw new Error(
                  "PianoTemplate: metricsDomainConfig.ga must be a plain object when provided",
                );
              return o;
            })(s)),
            (this.layoutDomainConfig = (function (e) {
              const o = T(e, "layoutDomainConfig");
              if (
                (L(o.brand, "layoutDomainConfig"),
                void 0 !== o.mobiliario &&
                  ("object" != typeof o.mobiliario ||
                    null === o.mobiliario ||
                    Array.isArray(o.mobiliario)))
              )
                throw new Error(
                  "PianoTemplate: layoutDomainConfig.mobiliario must be a plain object when provided",
                );
              return o;
            })(l)),
            c(this.metricsDomainConfig),
            u(this.layoutDomainConfig),
            (function (e) {
              x = "string" == typeof e ? e.trim() : "";
            })(this.brand),
            h(t),
            p(i),
            (r = e),
            (function (e) {
              n = e;
            })(a),
            this.createDivs());
        }
        init() {
          (!(function () {
            const e = d();
            if (!e || "object" != typeof e)
              throw new Error(
                "PianoTemplate: metrics domain config is not set (initialize PianoTemplate first)",
              );
            const o = m();
            if (!o || "object" != typeof o)
              throw new Error(
                "PianoTemplate: layout domain config is not set (initialize PianoTemplate first)",
              );
            if (!I())
              throw new Error(
                "PianoTemplate: product slug could not be resolved at init (check metrics/layout config or runtime context)",
              );
          })(),
            this.templateConfig());
        }
        createDivs() {
          (M.barreiraJornadaFactory(),
            M.naoBarreiraOnboardingFactory(),
            M.mobiliarioAdblockFactory(),
            M.mobiliarioBotaoFactory(),
            M.mobiliarioFooterFactory(),
            M.mobiliarioModalInformativoFactory(),
            M.mobiliarioNaoBarreiraFactory(),
            M.mobiliarioSlideBannerFactory());
        }
        templateConfig() {
          ((this.template = new $()), this.template.init());
        }
        callbackResponseVariable(e) {
          window.responseVariables.push(e.responseVariables);
        }
        callbackCheckoutCustomEvent(e = {}) {
          const o = e.eventName ?? e.customEventName ?? null;
          if (!o || "string" != typeof o) return { actionGa: "", label: "" };
          const [t, i] = JSON.parse(o),
            a = "string" == typeof i ? i.trim() : i,
            { rotuloGa: r } = A(t);
          let n = "";
          const s = {
            barreiraJornada: B.getDinamicLabelJornada,
            mobiliarioBotao: B.getDinamicLabelMobiliario,
            mobiliarioFooter: B.getDinamicLabelMobiliario,
            mobiliarioChamadaDeCapa: B.getDinamicLabelMobiliario,
            naoBarreiraOnboarding: B.getDinamicLabelMobiliario,
            mobiliarioAdblock: B.getDinamicLabelMobiliario,
            mobiliarioNaoBarreira: B.getDinamicLabelMobiliario,
            mobiliarioSlideBanner: B.getDinamicLabelMobiliario,
            mobiliarioModalInformativo: B.getDinamicLabelMobiliario,
          }[t];
          return (
            s &&
              ((n = void 0 === r ? void 0 : s(t, r)),
              this.ga.setEvents("", a, n)),
            { actionGa: a, label: n }
          );
        }
      }
    },
    138: (e, o, t) => {
      function i({ readCache: e, events: o, timeoutMs: t, label: i = "" }) {
        const a = e();
        return void 0 !== a
          ? Promise.resolve(a)
          : new Promise((i) => {
              let a = !1;
              const r = () => {
                  (o.forEach((e) => document.removeEventListener(e, n)),
                    clearTimeout(s));
                },
                n = () => {
                  a || ((a = !0), r(), i(e() ?? null));
                };
              o.forEach((e) => document.addEventListener(e, n));
              const s = setTimeout(() => {
                a || ((a = !0), r(), i(e() ?? null));
              }, t);
            });
      }
      t.d(o, { p: () => i });
    },
    309: (e, o, t) => {
      t.d(o, { A: () => r });
      var i = t(346),
        a = t(138);
      class r {
        constructor(e) {
          this.products = e;
        }
        static logErrorAndThrow(e) {
          throw (i.Ay.consoleError(e), new Error(e));
        }
        static delay(e) {
          return new Promise((o) => setTimeout(o, e));
        }
        getClientId() {
          const { clientId: e, clientIdQA: o } = this.getProducts();
          return e;
        }
        getProducts() {
          return this.products;
        }
        async getAccessToken() {
          if (!window?.glb?.globoIdClientMap)
            return (
              i.Ay.consoleError("globoIdClientMap not found on window.glb"),
              null
            );
          const e = this.getClientId(),
            o = window.glb.globoIdClientMap.getGloboIdClient(e);
          return (
            (o.stageQueueMap.applicationUsageStageQueue =
              o.stageQueueMap.applicationUsageStageQueue || []),
            new Promise(async (t) => {
              o.stageQueueMap.applicationUsageStageQueue.push(async (o) => {
                let a = null;
                if (await o.isLogged()) {
                  const e = await o.getUpdatedTokens();
                  ((a = e?.access_token), (window.accessToken = a));
                } else a = await i.Ay.getLocalStorageAccessToken(e);
                t(a);
              });
            })
          );
        }
        async globoIdLogin() {
          const e = this.getClientId(),
            o = window.glb?.globoIdClientMap?.getGloboIdClient(e);
          o &&
            ((o.stageQueueMap.applicationUsageStageQueue =
              o.stageQueueMap.applicationUsageStageQueue || []),
            o.stageQueueMap.applicationUsageStageQueue.push(async (e) => {
              await e.loginCustomSettings({ storeState: !0 });
            }));
        }
        async globoIdLogout() {
          const e = this.getClientId(),
            o = window.glb?.globoIdClientMap?.getGloboIdClient(e);
          o &&
            ((o.stageQueueMap.applicationUsageStageQueue =
              o.stageQueueMap.applicationUsageStageQueue || []),
            o.stageQueueMap.applicationUsageStageQueue.push(async (e) => {
              await e.logout();
            }));
        }
        async provisionUserGloboId() {
          const e = i.Ay.getGloboID(),
            { id: o } = this.getProducts();
          try {
            const t = await fetch(void 0, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                query:
                  "\n      query ProvisionUser($globoId: String!, $serviceId: Int!) {\n        provisionTheUserGloboId(globoId: $globoId, serviceId: $serviceId)\n      }",
                variables: { globoId: e, serviceId: o },
              }),
            });
            if (!t.ok)
              return (i.Ay.consoleError(`HTTP error: ${t.status}`), !1);
            const { data: a, errors: r } = await t.json();
            if (r?.length) return (i.Ay.consoleError("GraphQL errors:", r), !1);
            const n = a?.provisionTheUserGloboId;
            if (!n)
              return (i.Ay.consoleError("Invalid response structure:", a), !1);
            const { provisioning: s, originRegister: l } = n;
            return (
              (201 === s?.status && 200 === l?.status) ||
              (409 === l?.status ||
                i.Ay.consoleError("Unexpected provisioning response:", n),
              !1)
            );
          } catch (e) {
            return (i.Ay.consoleError("Provisioning request failed:", e), !1);
          }
        }
        static async waitForGloboIdClientMap(e, o, t = 8e3) {
          return e?.isOidcLogin
            ? !0 ===
                (await (0, a.p)({
                  readCache: () => {
                    if (window?.glb?.globoIdClientMap) return !0;
                  },
                  events: ["globoid:client-ready", "globoid:client-error"],
                  timeoutMs: t,
                })) || window?.glb?.globoIdClientMap
              ? void o?.setCustomVariable("GloboIdTrue", !0)
              : r.logErrorAndThrow("Timeout waiting for GloboIdClientMap")
            : r.logErrorAndThrow("OIDC login not enabled for current product");
        }
        static async initializeGloboIdClient(e, o) {
          if (!o) return;
          const t = e?.is_gOIDC,
            i = t ? "https://goidc.globo.com/auth" : void 0;
          let a, n;
          if (((a = e?.urlLoginCallback), (n = e?.clientId), !n))
            return r.logErrorAndThrow("Client ID not available.");
          const s = {
            clientId: n,
            resource: n,
            tokenStorageType: "local",
            legacyCompatible: "true",
            url: i,
            redirectUri: a,
            silentCheckSsoRedirectUri: a,
            logoutUrl: "https://authx.globoid.globo.com",
            scope: "openid profile",
          };
          if ((await r.delay(500), !window?.glb?.globoIdClientMap))
            return r.logErrorAndThrow(
              "globoIdClientMap is not available on window.glb",
            );
          window.glb.globoIdClientMap.initNewGloboIdClient(s);
        }
      }
    },
    475: (e, o, t) => {
      t.d(o, { A: () => n });
      var i,
        a = t(346),
        r = /bot|crawl|http|lighthouse|scan|search|spider/i;
      class n {
        constructor() {
          if (this instanceof n)
            throw Error(
              "[PAYWALL UTILS]",
              "PianoUtils é uma classe estática, portanto não pode ser instanciada.",
            );
        }
        static get variables() {
          return {
            ambientesAceitos: "int,qlt,prd",
            cookieAmbiente: "ambientePiano",
            util: {
              IP: "127.0.0.1",
              AMBIENTE: "ambiente-desejado",
              DEBUG: "debug-piano",
            },
          };
        }
        static isConteudoExclusivo() {
          return !!window.conteudoExclusivo;
        }
        static getAmbientePiano() {
          const e = this.getValorParametroNaUrl(this.variables.util.AMBIENTE),
            o = this.variables.ambientesAceitos,
            t = this.variables.cookieAmbiente;
          if (o.includes(e)) return (a.Ay.setCookie(t, e, 1), e);
          "false" === e && a.Ay.deleteCookie(t);
          return (
            a.Ay.getCookie(t) ||
            (o.includes(window.ambienteUtilizadoPiano)
              ? window.ambienteUtilizadoPiano
              : "prd")
          );
        }
        static getValorParametroNaUrl(e) {
          return (
            new URLSearchParams(window.location.search).get(e) ??
            "sem parametro"
          );
        }
        static getTipoConteudoPiano() {
          return window.tipoConteudoPiano;
        }
        static getNomeProduto() {
          return window.nomeProdutoPiano;
        }
        static getNomeEditoria() {
          return window.nomeEditoriaPiano;
        }
        static getNomePlano() {
          return window.nomePlano;
        }
        static getGiftValidateUrl() {
          if ("undefined" != typeof window && window.LAKSHMI_VALIDATE_URL)
            return String(window.LAKSHMI_VALIDATE_URL);
          try {
            return "https://lakshmi.mybackstage.globo.com/validate_url";
          } catch (e) {
            return "";
          }
        }
        static buildGiftResourceUrl(e) {
          const o = e.indexOf("utm_source"),
            t = o > 0 ? e.substring(0, o - 1) : e,
            i = new URL(t),
            a = i.searchParams.get("giftId");
          return a
            ? (i.searchParams.set("giftId", a.replace(/%2/g, "")), i.toString())
            : null;
        }
        static setGiftDiag(e, o, t = "-", i = "-") {
          "undefined" != typeof window &&
            (window.__GIFT_DIAG__ = `${e}|${o}|${t}|${i}`);
        }
        static clearGiftDiag() {
          "undefined" != typeof window && delete window.__GIFT_DIAG__;
        }
        static async getGiftUrl() {
          try {
            if ("boolean" == typeof window.giftUrl)
              return (
                n.setGiftDiag(window.giftUrl ? "valido" : "invalido", "cache"),
                window.giftUrl
              );
            const e = n.buildGiftResourceUrl(window.location.href);
            if (!e) return (n.clearGiftDiag(), !1);
            const o = n.getGiftValidateUrl();
            if (!o)
              return (
                a.Ay.consoleError(
                  "LAKSHMI_VALIDATE_URL/GIFT_URL não configurados — presente não validado",
                  "getGiftUrl",
                ),
                (window.giftUrl = !1),
                n.setGiftDiag("invalido", "no_ep"),
                !1
              );
            const t = `${o}?resource_url=${e}`,
              i = {
                "Content-Type": "application/json",
                Accept: "application/json",
                "ig-consumidor": `tiny-${window.nomeProdutoPiano}`,
              },
              r = await fetch(t, { headers: i }),
              s =
                "number" == typeof r.status
                  ? String(r.status)
                  : r.ok
                    ? "200"
                    : "-";
            let l = r.ok,
              c = "-";
            if (l && "function" == typeof r.json)
              try {
                const e = await r.json();
                e &&
                  "number" == typeof e.code &&
                  ((c = String(e.code)), (l = 200 === e.code));
              } catch (e) {}
            return (
              (window.giftUrl = l),
              n.setGiftDiag(l ? "valido" : "invalido", "lakshmi", s, c),
              l
            );
          } catch (e) {
            return (
              a.Ay.consoleError(e, "getGiftUrl"),
              (window.giftUrl = !1),
              n.setGiftDiag("invalido", "lakshmi"),
              !1
            );
          }
        }
        static getNomeSubeditoriaPiano() {
          return window.nomeSubeditoriaPiano;
        }
        static getSemPaywall() {
          return window.semPaywall;
        }
        static extraiParametrosCampanhaDaUrl() {
          const e = window.location.search,
            o = ["utm_medium", "utm_source"],
            t = [];
          let i = "";
          for (let i = 0; i < o.length; i++) {
            const a = o[i];
            if (-1 !== e.indexOf(`${a}=`)) {
              const o = new RegExp(`[?(&)]${a}=([^&#]*)`),
                i = e.match(o)[1];
              i && t.push(i);
            }
          }
          if (-1 !== e.indexOf("utm_campaign=")) {
            const o = new RegExp("utm_campaign=(\\w+)");
            i = e.match(o)[1];
          }
          return { utm: t.join(";"), campanha: i };
        }
        static isOrigemBuscador() {
          return (
            (e = navigator.userAgent),
            Boolean(e) &&
              (function () {
                if (i instanceof RegExp) return i;
                try {
                  i = new RegExp(
                    " daum[ /]| deusu/|(?:^|[^g])news(?!sapphire)|(?<! (?:channel/|google/))google(?!(app|/google| pixel))|(?<! cu)bots?(?:\\b|_)|(?<!(?:lib))http|(?<!cam)scan|24x7|@[a-z][\\w-]+\\.|\\(\\)|\\.com\\b|\\b\\w+\\.ai|\\bmanus-user/|\\bort/|\\bperl\\b|\\bsecurityheaders\\b|\\btime/|\\||^[\\w \\.\\-\\(?:\\):%]+(?:/v?\\d+(?:\\.\\d+)?(?:\\.\\d{1,10})*?)?(?:,|$)|^[^ ]{50,}$|^\\d+\\b|^\\W|^\\w*search\\b|^\\w+/[\\w\\(\\)]*$|^\\w+/\\d\\.\\d\\s\\([\\w@]+\\)$|^active|^ad muncher|^amaya|^apache/|^avsdevicesdk/|^azure|^biglotron|^bot|^bw/|^clamav[ /]|^client/|^cobweb/|^custom|^ddg[_-]android|^discourse|^dispatch/\\d|^downcast/|^duckduckgo|^email|^facebook|^getright/|^gozilla/|^hobbit|^hotzonu|^hwcdn/|^igetter/|^jeode/|^jetty/|^jigsaw|^microsoft bits|^movabletype|^mozilla/\\d\\.\\d\\s[\\w\\.-]+$|^mozilla/\\d\\.\\d\\s\\((?:compatible;)?(?:\\s?[\\w\\d-.]+\\/\\d+\\.\\d+)?\\)$|^navermailapp|^netsurf|^offline|^openai/|^owler|^php|^postman|^python|^rank|^read|^reed|^rest|^rss|^snapchat|^space bison|^svn|^swcd |^taringa|^thumbor/|^track|^w3c|^webbandit/|^webcopier|^wget|^whatsapp|^wordpress|^xenu link sleuth|^yahoo|^yandex|^zdm/\\d|^zoom marketplace/|advisor|agent\\b|analyzer|archive|ask jeeves/teoma|audit|bit\\.ly/|bluecoat drtr|browsex|burpcollaborator|capture|catch|check\\b|checker|chrome-lighthouse|chromeframe|classifier|cloudflare|convertify|crawl|cypress/|dareboost|datanyze|dejaclick|detect|dmbrowser|download|exaleadcloudview|feed|fetcher|firephp|functionize|grab|headless|httrack|hubspot marketing grader|ibisbrowser|infrawatch|insight|inspect|iplabel|java(?!;)|library|linkcheck|mail\\.ru/|manager|measure|monitor\\b|neustar wpm|node\\b|nutch|offbyone|onetrust|optimize|pageburst|pagespeed|parser|phantomjs|pingdom|powermarks|preview|proxy|ptst[ /]\\d|retriever|rexx;|rigor|rss\\b|scrape|server|sogou|sparkler/|speedcurve|spider|splash|statuscake|supercleaner|synapse|synthetic|tools|torrent|transcoder|url|validator|virtuoso|wappalyzer|webglance|webkit2png|whatcms/|xtate/",
                    "i",
                  );
                } catch (e) {
                  i = r;
                }
                return i;
              })().test(e)
          );
          var e;
        }
        static isDebug() {
          const e = this.variables.util.DEBUG,
            o = this.getValorParametroNaUrl(e);
          return "true" === o
            ? (a.Ay.setCookie(e, o, 1), !0)
            : "false" === o
              ? (a.Ay.setCookie(e, "", -1), !1)
              : !!a.Ay.getCookie(this.variables.util.DEBUG);
        }
        static isPublicacaoFechada() {
          return (
            this.isConteudoExclusivo() &&
            "materia" == this.getTipoConteudoPiano() &&
            a.Ay.hasPassedThirtyDays()
          );
        }
        static callbackMeter(e) {
          a.Ay.console(e, "callbackMeter");
        }
        static callbackMeterExpired(e) {
          a.Ay.console(e, "callbackMeterExpired");
        }
        static isEmailNewswall() {
          return "true" === a.Ay.getCookie("emailNewswall");
        }
      }
    },
    499: (e, o, t) => {
      t.d(o, { A: () => p });
      class i {
        static getExperiencesFromExecutionPayload(e) {
          const o = e?.result?.events;
          return Array.isArray(o) ? o : null;
        }
        static async checkExperiences(e = 1e3, o = 5) {
          for (let t = 0; t < e; t++) {
            const e = i.getLatestExperiences();
            if (e) return (e.length && i.listExperiences(e), e);
            await i.delay(o);
          }
          return !1;
        }
        static getLatestExperiences() {
          return window.tp?.experience?._getLastExecutionResult()?.result
            ?.events;
        }
        static delay(e) {
          return new Promise((o) => setTimeout(o, e));
        }
        static listExperiences(e = []) {
          if (!e.length) return;
          console.groupCollapsed("Piano Experiences Called");
          let o = null;
          (e.forEach((e, t) => {
            const {
              eventExecutionContext: { experienceId: i },
              eventModuleParams: { moduleName: a, moduleId: r },
              eventType: n,
            } = e;
            ((0 === t || o !== i) &&
              (null !== o && console.groupEnd(), console.group(i)),
              (o = i));
          }),
            console.groupEnd(),
            console.groupEnd());
        }
        static experiencesHaveBarrier(e = []) {
          const o = [
              "paywall.show",
              "paywall.analytic",
              "paywall.naoBarreiraGcom",
              "paywall.barreiraBarbeira",
              "mostrarBarreira",
            ],
            t = e.some((e) => {
              if (!["runJs", "showTemplate"].includes(e?.eventType)) return !1;
              const t = e?.eventParams?.snippet ?? "",
                i = e?.eventParams?.containerSelector;
              return o.some((e) => t.includes(e)) || ".barreiraJornada" === i;
            });
          return Promise.resolve(t);
        }
      }
      const a = i;
      let r = null,
        n = null,
        s = null;
      function l(e) {
        s = e || null;
      }
      function c(e) {
        r = e;
      }
      function d(e) {
        n = e;
      }
      const u = () => {
        throw new Error("[PAYWALL PIANO MODULE] Missing parameter");
      };
      function m(e, o) {
        if (void 0 === e) throw new Error(`Piano: ${o} is required`);
        if (null === e || "object" != typeof e || Array.isArray(e))
          throw new Error(`Piano: ${o} must be a plain object`);
        return e;
      }
      class b {
        constructor(e = u(), o = u(), t = u(), i = u(), a) {
          (i.resetHasPaywallPending(),
            (window.tp = window.tp || []),
            (this.latestExperienceExecutionPayload = null),
            (this.experienceExecutionWaiters = []),
            (this.experienceExecuteHandlerRegistered = !1),
            (window.Piano = window.Piano || {}),
            (window.Piano.construtor = window.Piano.construtor || {
              async initTp() {
                window.tp &&
                  (window.tipoConteudoPiano &&
                    window.tp.push(["setTags", [window.tipoConteudoPiano]]),
                  window.conteudoExclusivo &&
                    window.tp.push([
                      "setCustomVariable",
                      "conteudoExclusivo",
                      !0,
                    ]));
              },
            }),
            (window.Piano.components =
              window.Piano.components ||
              new Proxy(
                {},
                {
                  get: (e, o) =>
                    o in e
                      ? e[o]
                      : function (...e) {
                          console.warn(
                            `[Paywall Piano] Chamada para window.Piano.components.${String(o)} ignorada`,
                            e,
                          );
                        },
                },
              )),
            (this.scriptUrl = e),
            (this.config = (function (e) {
              const o = m(e, "config");
              if (
                void 0 !== o.setCustomVariable &&
                ("object" != typeof o.setCustomVariable ||
                  null === o.setCustomVariable ||
                  Array.isArray(o.setCustomVariable))
              )
                throw new Error(
                  "Piano: config.setCustomVariable must be a plain object when provided",
                );
              if (
                void 0 !== o.addHandler &&
                ("object" != typeof o.addHandler ||
                  null === o.addHandler ||
                  Array.isArray(o.addHandler))
              )
                throw new Error(
                  "Piano: config.addHandler must be a plain object when provided",
                );
              return o;
            })(o)),
            (this.helpers = t),
            (this.advertising = i),
            (this.layoutDomainConfig =
              void 0 === a
                ? null
                : (function (e) {
                    const o = m(e, "layoutDomainConfig");
                    if (
                      ((function (e) {
                        if (void 0 !== e && ("string" != typeof e || !e.trim()))
                          throw new Error(
                            "Piano: layoutDomainConfig.brand must be a non-empty string when provided",
                          );
                      })(o.brand),
                      void 0 !== o.mobiliario &&
                        ("object" != typeof o.mobiliario ||
                          null === o.mobiliario ||
                          Array.isArray(o.mobiliario)))
                    )
                      throw new Error(
                        "Piano: layoutDomainConfig.mobiliario must be a plain object when provided",
                      );
                    return o;
                  })(a)),
            l(this.layoutDomainConfig),
            c(t),
            d(i));
        }
        init() {
          this.setConfigVariables();
        }
        setCustomVariable(e, o) {
          window.tp.push(["setCustomVariable", e, o]);
        }
        setCustomHandler(e, o) {
          window.tp.push(["addHandler", e, o]);
        }
        setCustom(e, o) {
          window.tp.push([e, o]);
        }
        registerExperienceExecuteHandler() {
          this.experienceExecuteHandlerRegistered ||
            (this.setCustomHandler(
              "experienceExecute",
              this.handleExperienceExecute.bind(this),
            ),
            (this.experienceExecuteHandlerRegistered = !0));
        }
        handleExperienceExecute(e) {
          ((this.latestExperienceExecutionPayload = e),
            this.experienceExecutionWaiters.forEach((o) => o(e)),
            (this.experienceExecutionWaiters = []));
        }
        waitForExperienceExecute() {
          return this.latestExperienceExecutionPayload
            ? Promise.resolve(this.latestExperienceExecutionPayload)
            : new Promise((e) => {
                this.experienceExecutionWaiters.push(e);
              });
        }
        setConfigVariables() {
          const e = {
            setCustomVariable: this.setCustomVariable.bind(this),
            addHandler: this.setCustomHandler.bind(this),
          };
          for (const [o, t] of Object.entries(this.config))
            if (e[o] && "object" == typeof t && null !== t)
              for (const [i, a] of Object.entries(t)) e[o](i, a);
            else this.setCustom(o, t);
        }
        async loadScriptPiano() {
          let e = "script";
          try {
            (this.registerExperienceExecuteHandler(),
              await this.loadScript(),
              (e = "decisao"),
              await this.activeAfterPianoLoad());
          } catch (o) {
            throw (
              this.helpers.consoleError(
                `Error loading Piano experiences: ${o}`,
              ),
              this.emitPianoFailure(e),
              this.advertising.triggerAdvertising("fail_open"),
              o
            );
          }
        }
        emitPianoFailure(e) {
          try {
            const o =
              "script" === e
                ? "Failed to load Piano script"
                : "Failed to process Piano decision";
            document.dispatchEvent(
              new CustomEvent("paywall:piano-failure", {
                detail: { etapa: e, message: o },
              }),
            );
          } catch {}
        }
        async loadScript() {
          return new Promise((e, o) => {
            const t = document.createElement("script");
            ((t.type = "text/javascript"),
              (t.async = !0),
              (t.src = this.scriptUrl),
              (t.onload = e),
              (t.onerror = () =>
                o(new Error(`Failed to load script: ${this.scriptUrl}`))),
              document.head.appendChild(t));
          });
        }
        async activeAfterPianoLoad() {
          const e = await this.waitForExperienceExecute(),
            o = a.getExperiencesFromExecutionPayload(e);
          (await a.experiencesHaveBarrier(o))
            ? this.advertising.triggerPaywallOpened()
            : this.advertising.triggerAdvertising();
        }
        getCustomVariables() {
          return b.getCustomVariables();
        }
        static getCustomVariables() {
          if (window.tp?.customVariables) return window.tp.customVariables;
          const e = {};
          for (let o of window.tp) {
            const [t, i, a] = o;
            "setCustomVariable" === t && (e[i] = a);
          }
          return e;
        }
      }
      const p = b;
    },
    773: (e, o, t) => {
      function i(e) {
        "undefined" != typeof window &&
          (window.hasPaywall = !0 === e || (!1 !== e && null));
      }
      t.d(o, { A: () => a });
      class a {
        constructor() {
          throw Error(
            "[PAYWALL UTILS]",
            "Advertising é uma classe estática, portanto não pode ser instanciada.",
          );
        }
        static triggerAdvertising(e = "decisao_piano") {
          i(!1);
          const o = new CustomEvent("clearForAds", { detail: { origem: e } });
          document.dispatchEvent(o);
        }
        static triggerPaywallOpened() {
          i(!0);
          const e = new CustomEvent("blockForAds");
          document.dispatchEvent(e);
        }
        static resetHasPaywallPending() {
          i(null);
        }
      }
    },
    829: (e, o, t) => {
      t.d(o, { A: () => l });
      const i = {
        randomUUID:
          "undefined" != typeof crypto &&
          crypto.randomUUID &&
          crypto.randomUUID.bind(crypto),
      };
      let a;
      const r = new Uint8Array(16);
      function n() {
        if (
          !a &&
          ((a =
            "undefined" != typeof crypto &&
            crypto.getRandomValues &&
            crypto.getRandomValues.bind(crypto)),
          !a)
        )
          throw new Error(
            "crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported",
          );
        return a(r);
      }
      const s = [];
      for (let e = 0; e < 256; ++e) s.push((e + 256).toString(16).slice(1));
      const l = function (e, o, t) {
        if (i.randomUUID && !o && !e) return i.randomUUID();
        const a = (e = e || {}).random || (e.rng || n)();
        if (((a[6] = (15 & a[6]) | 64), (a[8] = (63 & a[8]) | 128), o)) {
          t = t || 0;
          for (let e = 0; e < 16; ++e) o[t + e] = a[e];
          return o;
        }
        return (function (e, o = 0) {
          return (
            s[e[o + 0]] +
            s[e[o + 1]] +
            s[e[o + 2]] +
            s[e[o + 3]] +
            "-" +
            s[e[o + 4]] +
            s[e[o + 5]] +
            "-" +
            s[e[o + 6]] +
            s[e[o + 7]] +
            "-" +
            s[e[o + 8]] +
            s[e[o + 9]] +
            "-" +
            s[e[o + 10]] +
            s[e[o + 11]] +
            s[e[o + 12]] +
            s[e[o + 13]] +
            s[e[o + 14]] +
            s[e[o + 15]]
          );
        })(a);
      };
    },
    878: (e, o, t) => {
      t.d(o, { U: () => i });
      const i = () => {
        try {
          document.cookie =
            "__adblocker=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
          const e = (e) => {
              const o = new Date();
              (o.setTime(o.getTime() + 1728e5),
                (document.cookie = `__adblocker=${e ? "true" : "false"}; expires=${o.toUTCString()}; path=/`));
            },
            o = document.createElement("script");
          (o.setAttribute("async", !0),
            o.setAttribute("src", "https://www.npttech.com/advertising.js"),
            (o.onerror = () => e(!0)),
            document.getElementsByTagName("head")[0].appendChild(o));
        } catch (e) {
          console.warn("[AdblockDetection] Falha silenciosa na detecção:", e);
        }
      };
    },
    947: (e, o, t) => {
      t.d(o, { A: () => a });
      const i = [
        "getUTP",
        "getGloboID",
        "getAccessToken",
        "getCookie",
        "getSessionStorage",
        "setSessionStorage",
      ];
      class a {
        constructor(e) {
          ((this.ACCESS_TOKEN = "ACCESS_TOKEN"),
            (this.helpers = (function (e) {
              if (null == e) throw new Error("User: helpers is required");
              const o = "function" == typeof e,
                t = "object" == typeof e && !Array.isArray(e);
              if (!o && !t)
                throw new Error(
                  "User: helpers must be the Helpers module or a plain object with required methods",
                );
              for (const o of i)
                if ("function" != typeof e[o])
                  throw new Error(`User: helpers.${o} must be a function`);
              return e;
            })(e)),
            (this.Userdata = {
              utp: "",
              ash: "",
              skz: "",
              globoId: "",
              accessToken: "",
            }));
        }
        getUserData() {
          return (
            (this.Userdata.utp = this.helpers.getUTP()),
            (this.Userdata.globoId = this.helpers.getGloboID()),
            (this.Userdata.accessToken = this.helpers.getAccessToken()),
            (this.Userdata.ash = this.helpers.getCookie("_ash")),
            (this.Userdata.skz = window.localStorage.getItem("_skz")),
            this.setAccessToken(),
            this.Userdata
          );
        }
        setAccessToken() {
          this.helpers.getSessionStorage(this.ACCESS_TOKEN) ||
            this.helpers.getCookie("_pc_access_token") ||
            this.helpers.setSessionStorage("_pc_access_token", !0, 30);
        }
      }
    },
  },
]);
