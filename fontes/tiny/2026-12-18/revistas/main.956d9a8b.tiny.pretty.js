"use strict";
(this.webpackChunkPaywallRevistas =
  this.webpackChunkPaywallRevistas || []).push([
  [792],
  {
    358: (e, t, o) => {
      function i(e, t) {
        e.push(t);
      }
      function a(e, t) {
        e.push(t);
      }
      function n(e, t, o) {
        return (
          !("string" != typeof e || !e.trim()) ||
          (i(o, `${t} must be a non-empty string`), !1)
        );
      }
      function r(e, t, o) {
        return (
          !(!e || "object" != typeof e || Array.isArray(e)) ||
          (i(o, `${t} must be a non-null object`), !1)
        );
      }
      (o.r(t), o.d(t, { default: () => et, startPaywall: () => Nt }));
      const s = Object.freeze(["login", "barramentoBaseUrl"]);
      function l(e) {
        if (!e || "object" != typeof e || Array.isArray(e)) return [...s];
        const t = [];
        for (const o of s) {
          const i = e[o];
          ("string" == typeof i && i.trim()) || t.push(o);
        }
        return t;
      }
      const c = Object.freeze([
        ...s,
        "barramentoAutorizacaoPath",
        "barramentoSolicitacaoPath",
      ]);
      function d(e, t) {
        let o =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: a = !1 } = o,
          s = { valid: !0, errors: [], warnings: [] };
        if (!r(e, "auth", s.errors)) return ((s.valid = !1), s);
        (n(e.brand, "auth.brand", s.errors),
          t &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== t &&
            i(
              s.errors,
              `auth.brand "${e.brand}" must match expected brand "${t}"`,
            ));
        const d = e.endpoints;
        if (null == d)
          a && i(s.errors, "auth.endpoints is required in strict mode");
        else if (r(d, "auth.endpoints", s.errors)) {
          const e = Object.keys(d).length > 0;
          if (a) for (const e of c) n(d[e], `auth.endpoints.${e}`, s.errors);
          else if (e) {
            const e = l(d);
            e.length > 0 &&
              i(
                s.errors,
                `auth.endpoints must define non-empty strings for: ${e.join(", ")} (PWL-203)`,
              );
          }
          for (const [e, t] of Object.entries(d))
            null == t ||
              ("string" == typeof t && t.trim()) ||
              i(
                s.errors,
                `auth.endpoints.${e} must be a non-empty string when provided`,
              );
        }
        return ((s.valid = 0 === s.errors.length), s);
      }
      const u = Object.freeze(["mobiliarioOldLabelRotuloOnly"]);
      function g(e, t) {
        let o =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: s = !1 } = o,
          l = { valid: !0, errors: [], warnings: [] };
        if (!r(e, "metrics", l.errors)) return ((l.valid = !1), l);
        (n(e.brand, "metrics.brand", l.errors),
          t &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== t &&
            i(
              l.errors,
              `metrics.brand "${e.brand}" must match expected brand "${t}"`,
            ),
          void 0 === e.gaPrefix || null === e.gaPrefix
            ? i(
                l.errors,
                "metrics.gaPrefix must be defined (string, may be empty before defaults merge)",
              )
            : "string" != typeof e.gaPrefix
              ? i(l.errors, "metrics.gaPrefix must be a string")
              : s &&
                !e.gaPrefix.trim() &&
                ((e.ga &&
                  "object" == typeof e.ga &&
                  !0 === e.ga.mobiliarioOldLabelRotuloOnly) ||
                  i(
                    l.errors,
                    "metrics.gaPrefix must be a non-empty string in strict mode",
                  )));
        const c = e.ga;
        if (null == c) i(l.errors, "metrics.ga must be defined (object)");
        else if (r(c, "metrics.ga", l.errors)) {
          for (const e of u)
            void 0 !== c[e] &&
              "boolean" != typeof c[e] &&
              i(l.errors, `metrics.ga.${e} must be a boolean when provided`);
          for (const [e, t] of Object.entries(c))
            u.includes(e) ||
              null == t ||
              a(
                l.warnings,
                `metrics.ga.${e} is not a documented GA flag (unknown key)`,
              );
        }
        const d = e.gaPrefixOverrides;
        if (null == d)
          i(l.errors, "metrics.gaPrefixOverrides must be defined (object)");
        else if (r(d, "metrics.gaPrefixOverrides", l.errors))
          for (const [e, t] of Object.entries(d))
            ("string" == typeof t && t.trim()) ||
              i(
                l.errors,
                `metrics.gaPrefixOverrides["${e}"] must be a non-empty string`,
              );
        const g = e.hostnameSlugFallbacks;
        return (
          null == g
            ? i(
                l.errors,
                "metrics.hostnameSlugFallbacks must be defined (array)",
              )
            : Array.isArray(g)
              ? g.forEach((e, t) => {
                  e && "object" == typeof e && !Array.isArray(e)
                    ? (n(
                        e.match,
                        `metrics.hostnameSlugFallbacks[${t}].match`,
                        l.errors,
                      ),
                      n(
                        e.slug,
                        `metrics.hostnameSlugFallbacks[${t}].slug`,
                        l.errors,
                      ))
                    : i(
                        l.errors,
                        `metrics.hostnameSlugFallbacks[${t}] must be a plain object`,
                      );
                })
              : i(l.errors, "metrics.hostnameSlugFallbacks must be an array"),
          (l.valid = 0 === l.errors.length),
          l
        );
      }
      const m = {
          adblockZIndex: "9999999",
          botaoWidthFallbackCss: "width: 70px",
          botaoWidthCssByBrand: {
            oglobo: "width: 185px",
            valor: "width: 160px",
            "valor-one": "width: 120px",
            "valor-investe": "width: 70px",
            revistas: "width: 70px",
            default: "width: 70px",
          },
          botaoZIndex: "10",
          mobiliarioBotaoLayoutCssRest: "height: max-content; display: flex;",
          barreiraJornadaZIndex: "9999999",
          footerZIndex: "99",
          naoBarreiraOnboardingWidth: "409px",
          naoBarreiraOnboardingZIndex: "99999",
          naoBarreiraOnboardingMobileHeight: "217px",
          slideBannerTop: "320px",
          slideBannerWidth: "260px",
          slideBannerZIndex: "9999999",
          modalInformativoZIndex: "9999999",
          naoBarreiraFullscreenZIndex: "9999999",
          mobiliarioFullscreenOverlayCssBase:
            "position: fixed; top: 0; left: 0; bottom: 0; width: 100%; height: 100%; display: flex; align-items: center;",
          adblockOverlayBackground: "rgba(0,0,0,0.63)",
          modalInformativoOverlayBackground: "rgba(0, 0, 0, 0.9)",
          naoBarreiraOverlayBackground: "rgba(0,0,0,0.63)",
          modalInformativoBodyOverflow: "hidden",
          mobiliarioFadeInDurationMs: 200,
          mobiliarioIframeSlideDurationMs: 300,
          mobiliarioIframeSlideFromYpx: 300,
          mobiliarioIframeSlideToTransform: "translateY(0px)",
          barreiraJornadaIframePosition: "absolute",
          barreiraJornadaIframeBottom: "0",
          scrollLockOverflow: "hidden",
          scrollLockTouchAction: "none",
        },
        p = Object.freeze(Object.keys(m)),
        b = Object.freeze([
          "adblockZIndex",
          "botaoWidthFallbackCss",
          "botaoWidthCssByBrand",
          "botaoZIndex",
          "mobiliarioFadeInDurationMs",
        ]),
        f = Object.freeze([
          "mobiliarioFadeInDurationMs",
          "mobiliarioIframeSlideDurationMs",
          "mobiliarioIframeSlideFromYpx",
        ]);
      function h(e, t) {
        let o =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: s = !1 } = o,
          l = { valid: !0, errors: [], warnings: [] };
        if (!r(e, "layout", l.errors)) return ((l.valid = !1), l);
        (n(e.brand, "layout.brand", l.errors),
          t &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== t &&
            i(
              l.errors,
              `layout.brand "${e.brand}" must match expected brand "${t}"`,
            ));
        const c = e.mobiliario;
        if (null == c)
          i(l.errors, "layout.mobiliario must be defined (object)");
        else if (r(c, "layout.mobiliario", l.errors)) {
          for (const e of Object.keys(c))
            p.includes(e) ||
              a(
                l.warnings,
                `layout.mobiliario.${e} is not a documented mobiliario key (unknown key)`,
              );
          if (s)
            for (const e of b) {
              null == c[e] &&
                i(
                  l.errors,
                  `layout.mobiliario.${e} is required in strict mode`,
                );
            }
          if (
            void 0 !== c.botaoWidthCssByBrand &&
            null !== c.botaoWidthCssByBrand &&
            r(
              c.botaoWidthCssByBrand,
              "layout.mobiliario.botaoWidthCssByBrand",
              l.errors,
            )
          )
            for (const [e, t] of Object.entries(c.botaoWidthCssByBrand))
              ("string" == typeof t && t.trim()) ||
                i(
                  l.errors,
                  `layout.mobiliario.botaoWidthCssByBrand["${e}"] must be a non-empty string`,
                );
          for (const e of f) {
            const t = c[e];
            null != t &&
              "number" != typeof t &&
              i(
                l.errors,
                `layout.mobiliario.${e} must be a number when provided`,
              );
          }
          for (const [e, t] of Object.entries(c))
            f.includes(e) ||
              "botaoWidthCssByBrand" === e ||
              (null != t &&
                "string" != typeof t &&
                "number" != typeof t &&
                i(
                  l.errors,
                  `layout.mobiliario.${e} must be a string or number when provided`,
                ));
        }
        return ((l.valid = 0 === l.errors.length), l);
      }
      const v = Object.freeze(["id"]),
        y = Object.freeze(["clientId"]),
        w = Object.freeze([
          "id_simple",
          "cod_prod",
          "clientIdQA",
          "urlLoginCallback",
          "urlLoginCallbackQA",
          "callbackUrl",
          "name",
        ]),
        _ = Object.freeze([
          "isOidcLogin",
          "is_gOIDC",
          "isNewGAAcao",
          "isNewGARotulo",
          "pianoAuthSync",
          "authFlowByAccessToken",
          "sendUtagEntities",
          "isNewLoginService",
          "initializeLib",
        ]),
        A = Object.freeze([...v, ...y, ...w, ..._, "productGroup"]);
      function C(e, t) {
        const o = (function (e, t) {
          let o =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const { strict: s = !1 } = o,
            l = { valid: !0, errors: [], warnings: [] };
          if (
            (null != t &&
              "string" != typeof t &&
              i(l.errors, "expected brand slug must be a string when provided"),
            !r(e, "products", l.errors))
          )
            return ((l.valid = !1), l);
          const c = Object.keys(e);
          0 === c.length &&
            i(l.errors, "products must define at least one product entry");
          for (const t of c) {
            if ("string" != typeof t || !t.trim()) {
              i(l.errors, "products keys must be non-empty slugs");
              continue;
            }
            const o = e[t],
              c = `products["${t}"]`;
            if (r(o, c, l.errors)) {
              for (const e of Object.keys(o))
                A.includes(e) ||
                  a(
                    l.warnings,
                    `${c}.${e} is not a documented ProductConfig key (unknown key)`,
                  );
              if (
                (n(o.id, `${c}.id`, l.errors),
                void 0 === o.clientId || null === o.clientId
                  ? a(l.warnings, `${c}.clientId is recommended (missing)`)
                  : "string" != typeof o.clientId
                    ? i(
                        l.errors,
                        `${c}.clientId must be a string when provided`,
                      )
                    : o.clientId.trim() ||
                      a(
                        l.warnings,
                        `${c}.clientId should be a non-empty string when provided`,
                      ),
                void 0 !== o.name && null !== o.name)
              )
                if ("string" != typeof o.name)
                  i(l.errors, `${c}.name must be a string when provided`);
                else {
                  const e = o.name.trim();
                  if (e && e !== t) {
                    const e = `${c}.name "${o.name}" must match map key "${t}"`;
                    s ? i(l.errors, e) : a(l.warnings, e);
                  }
                }
              for (const e of w) {
                if ("name" === e) continue;
                const t = o[e];
                null != t &&
                  "string" != typeof t &&
                  i(l.errors, `${c}.${e} must be a string when provided`);
              }
              void 0 !== o.productGroup &&
                null !== o.productGroup &&
                "string" != typeof o.productGroup &&
                i(l.errors, `${c}.productGroup must be a string when provided`);
              for (const e of _) {
                const t = o[e];
                null != t &&
                  "" !== t &&
                  "boolean" != typeof t &&
                  i(l.errors, `${c}.${e} must be a boolean when provided`);
              }
            }
          }
          return ((l.valid = 0 === l.errors.length), l);
        })(
          t,
          e,
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        );
        if (!o.valid)
          throw new Error(
            `ProductsMap validation failed: ${o.errors.join("; ")}`,
          );
        return o;
      }
      function k(e, t) {
        let o =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const a = { valid: !0, errors: [], warnings: [] };
        if (
          ((e && "string" == typeof e) ||
            i(a.errors, "expected brand slug must be a non-empty string"),
          !t || "object" != typeof t || Array.isArray(t))
        )
          return (
            (a.valid = !1),
            a.errors.unshift(
              "BrandDomainConfig validation failed: bundle must be a non-null object" +
                (a.errors.length ? `; ${a.errors.join("; ")}` : ""),
            ),
            a
          );
        (n(t.brand, "bundle.brand", a.errors),
          e &&
            "string" == typeof t.brand &&
            t.brand.trim() &&
            t.brand !== e &&
            i(
              a.errors,
              `bundle.brand "${t.brand}" must match expected brand "${e}"`,
            ));
        const s = [d(t.auth, e, o), g(t.metrics, e, o), h(t.layout, e, o)];
        void 0 !== t.segmentation &&
          null !== t.segmentation &&
          s.push(
            (function (e, t) {
              let o =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : {};
              const { strict: a = !1 } = o,
                s = { valid: !0, errors: [], warnings: [] };
              if (!r(e, "segmentation", s.errors)) return ((s.valid = !1), s);
              (n(e.brand, "segmentation.brand", s.errors),
                t &&
                  "string" == typeof e.brand &&
                  e.brand.trim() &&
                  e.brand !== t &&
                  i(
                    s.errors,
                    `segmentation.brand "${e.brand}" must match expected brand "${t}"`,
                  ));
              const l = e.portals;
              null == l
                ? a &&
                  i(s.errors, "segmentation.portals is required in strict mode")
                : Array.isArray(l)
                  ? a && 0 === l.length
                    ? i(
                        s.errors,
                        "segmentation.portals must be a non-empty array in strict mode",
                      )
                    : l.forEach((e, t) => {
                        ("string" == typeof e && e.trim()) ||
                          i(
                            s.errors,
                            `segmentation.portals[${t}] must be a non-empty string`,
                          );
                      })
                  : i(s.errors, "segmentation.portals must be an array");
              const c = e.endpoints;
              if (null != c) {
                if (r(c, "segmentation.endpoints", s.errors))
                  if (a)
                    (n(
                      c.baseJonDefault,
                      "segmentation.endpoints.baseJonDefault",
                      s.errors,
                    ),
                      n(
                        c.baseJonValor,
                        "segmentation.endpoints.baseJonValor",
                        s.errors,
                      ));
                  else
                    for (const [e, t] of Object.entries(c))
                      null == t ||
                        ("string" == typeof t && t.trim()) ||
                        i(
                          s.errors,
                          `segmentation.endpoints.${e} must be a non-empty string when provided`,
                        );
              } else
                a &&
                  i(
                    s.errors,
                    "segmentation.endpoints is required in strict mode",
                  );
              const d = e.exSubscriberPermutiveIdsByProduct;
              if (
                null != d &&
                r(d, "segmentation.exSubscriberPermutiveIdsByProduct", s.errors)
              )
                for (const [e, t] of Object.entries(d)) {
                  if ("string" != typeof e || !e.trim()) {
                    i(
                      s.errors,
                      "segmentation.exSubscriberPermutiveIdsByProduct keys must be non-empty strings",
                    );
                    break;
                  }
                  (Array.isArray(t) &&
                    !t.some((e) => "string" != typeof e || !e.trim())) ||
                    i(
                      s.errors,
                      `segmentation.exSubscriberPermutiveIdsByProduct["${e}"] must be a non-empty string array`,
                    );
                }
              return ((s.valid = 0 === s.errors.length), s);
            })(t.segmentation, e, o),
          );
        const l = (function () {
          for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++)
            t[o] = arguments[o];
          return t.reduce(
            (e, t) => {
              return (
                (o = e),
                (i = t).errors.length &&
                  (o.errors.push(...i.errors), (o.valid = !1)),
                i.warnings.length && o.warnings.push(...i.warnings),
                o
              );
              var o, i;
            },
            { valid: !0, errors: [], warnings: [] },
          );
        })(a, ...s);
        return ((l.valid = 0 === l.errors.length), l);
      }
      const I = new Set(["barramento_post_ms"]),
        L = new Set([
          "barramento_phase",
          "barramento_outcome",
          "barramento_motivo",
          "barramento_motivo_autorizado",
          "payment_outcome",
        ]),
        P = new Set(["user_case", "produto", "brand", "situacao_pagamento"]);
      function O(e, t) {
        return "measurement" === e
          ? I.has(t)
            ? "barramento"
            : "main"
          : L.has(t)
            ? "barramento"
            : P.has(t)
              ? "both"
              : "main";
      }
      let S = null,
        E = null,
        z = null,
        T = null,
        x = null,
        j = !1,
        D = null,
        B = null,
        F = null,
        N = !1;
      const M = [],
        R = { measurements: {}, tags: {} },
        $ = { measurements: {}, tags: {} },
        q = { end: () => {} },
        G = {
          setTag: () => {},
          setMeasurement: () => {},
          startSpan: (e, t) => ("function" == typeof t ? t(q) : null),
          startNewTrace: (e) => ("function" == typeof e ? e() : void 0),
          captureMessage: () => {},
          captureException: () => {},
          getClient: () => null,
          init: () => {},
          browserTracingIntegration: () => null,
          BrowserClient: function () {
            this.init = () => {};
          },
          makeFetchTransport: () => {},
          defaultStackParser: () => {},
          metrics: { distribution: () => {} },
        };
      function U(e) {
        if (E !== G)
          if (N && E)
            try {
              e(E);
            } catch {}
          else M.push(e);
      }
      function Q(e, t) {
        const o = {
          value: t,
          unit:
            arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : "millisecond",
        };
        "barramento" === O("measurement", e)
          ? ($.measurements[e] = o)
          : (R.measurements[e] = o);
      }
      function V(e, t) {
        const o = O("tag", e);
        if ("both" === o) return ((R.tags[e] = t), void ($.tags[e] = t));
        "barramento" !== o ? (R.tags[e] = t) : ($.tags[e] = t);
      }
      function W(e, t) {
        try {
          (Object.keys(t.measurements).length &&
            (e.measurements = { ...(e.measurements || {}), ...t.measurements }),
            Object.keys(t.tags).length &&
              (e.tags = { ...(e.tags || {}), ...t.tags }));
        } catch {}
        return e;
      }
      function Y(e) {
        if ("undefined" != typeof crypto && crypto.getRandomValues) {
          const t = new Uint8Array(e);
          return (
            crypto.getRandomValues(t),
            Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("")
          );
        }
        return Math.random()
          .toString(16)
          .slice(2)
          .padEnd(2 * e, "0")
          .slice(0, 2 * e);
      }
      function Z(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var o;
        if (
          !j &&
          z &&
          T &&
          ((o = $),
          Object.keys(o.measurements).length > 0 ||
            Object.keys(o.tags).length > 0)
        )
          try {
            let o = (function (e) {
              var t;
              const o =
                  (null == e || null === (t = e.contexts) || void 0 === t
                    ? void 0
                    : t.trace) || {},
                i = Date.now() / 1e3;
              return {
                type: "transaction",
                transaction: "Barramento_Pageload",
                contexts: {
                  trace: {
                    op: "barramento.pageload",
                    trace_id: o.trace_id || Y(16),
                    span_id: o.span_id || Y(8),
                    sampled: !0,
                  },
                },
                tags: {},
                measurements: {},
                timestamp: (null == e ? void 0 : e.timestamp) ?? i,
                start_timestamp: (null == e ? void 0 : e.start_timestamp) ?? i,
              };
            })(e);
            if ((W(o, $), x && ((o = x(o, t)), !o))) return;
            ("function" == typeof T.captureEvent
              ? T.captureEvent(o, t)
              : "function" == typeof z.captureEvent && z.captureEvent(o, t, T),
              (j = !0));
          } catch {}
      }
      function K() {
        return (
          D ||
          ((D = o
            .e(326)
            .then(o.bind(o, 598))
            .then((e) => ((S = e), e))
            .catch((e) => {
              throw (
                console.warn("[Paywall] Sentry failed to load:", e),
                (D = null),
                e
              );
            })),
          D)
        );
      }
      function J() {
        try {
          return {
            locale: navigator.language,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          };
        } catch {
          return;
        }
      }
      var H = o(388);
      const X = (e) => () => (localStorage.getItem("_pdfps") || []).includes(e),
        ee = X("146763"),
        te = X("178484"),
        oe = X("177927"),
        ie = X("163018"),
        ae = X("163016"),
        ne = X("163015"),
        re = X("164619"),
        se = X("142988"),
        le = X("142974"),
        ce = X("221228"),
        de = X("220821"),
        ue = X("127843"),
        ge = X("177087"),
        me = X("246480"),
        pe = X("246479"),
        be = X("128259"),
        fe = X("128733"),
        he = X("154252"),
        ve = X("131055"),
        ye = X("238421"),
        we = X("246180"),
        _e = X("283482"),
        Ae = X("283481"),
        Ce = X("283471"),
        ke = X("290366"),
        Ie = X("289968");
      function Le(e) {
        const t = {
          cohort_AssinanteGs: ee(),
          cohort_AssinanteOGImpresso: te(),
          cohort_AssinanteVd: oe(),
          cohort_AssinanteDd: ie(),
          cohort_AssinanteDdSemEntrega: ae(),
          cohort_AssinanteGd: ne(),
          cohort_AssinanteOg: re(),
          cohort_estado_mg: se(),
          cohort_estado_sp: le(),
          cohort_assinates_ve: ce(),
          cohort_interesse_vo: de(),
          cohort_genero_feminino: ue(),
          cohort_linkPresente: ge(),
          cohort_ve_assinante_pgto_outros: me(),
          cohort_ve_assinante_pgto_credito: pe(),
          cohort_eg_interesse_perfil_investidor: be(),
          cohort_eg_interesse_educacao_financeira: fe(),
          cohort_eg_interesse_investidor_terceirizado: he(),
          cohort_eg_interesse_mulheres_investidoras: ve(),
          cohort_ve_exassinante_impresso: ye(),
          cohort_vo_cadastrado: we(),
          cohort_gd_assinante_end_invalido: _e(),
          cohort_vd_assinante_end_invalido: Ae(),
          cohort_vo_assinante_end_invalido: Ce(),
          cohort_ve_cluster: ke(),
          cohort_og_cluster: Ie(),
        };
        if (t)
          for (const [o, i] of Object.entries(t)) e.setCustomVariable(o, i);
        return t;
      }
      var Pe = o(105);
      class Oe {
        static isEnabled(e) {
          return (
            {
              PARALLEL_INIT: !0,
              SEGMENTATION_IN_CORE: !0,
              STRUCTURED_LOGGING: !0,
              MONITORING_PAYWALL_CIRCUMVENTION: !0,
              DEBUG_MODE: !1,
            }[e] || !1
          );
        }
        static getAllFlags() {
          return {
            PARALLEL_INIT: this.isEnabled("PARALLEL_INIT"),
            SEGMENTATION_IN_CORE: this.isEnabled("SEGMENTATION_IN_CORE"),
            STRUCTURED_LOGGING: this.isEnabled("STRUCTURED_LOGGING"),
            MONITORING_PAYWALL_CIRCUMVENTION: this.isEnabled(
              "MONITORING_PAYWALL_CIRCUMVENTION",
            ),
            DEBUG_MODE: this.isEnabled("DEBUG_MODE"),
          };
        }
        static logActiveFlags() {
          this.getAllFlags();
        }
      }
      var Se = o(475);
      const Ee = Object.freeze([
        "piano_load_failure",
        "barrier_removed",
        "bot_ua_mismatch_suspected",
        "adblock_detected",
      ]);
      let ze = null,
        Te = null;
      const xe = new Set();
      function je(e, t) {
        console.warn(`[Paywall] MonitoringPaywallCircumvention: ${e}`, t ?? "");
      }
      function De() {
        var e;
        return (
          Oe.isEnabled("MONITORING_PAYWALL_CIRCUMVENTION") &&
          !0 === (null === (e = ze) || void 0 === e ? void 0 : e.enabled)
        );
      }
      function Be(e) {
        var t;
        return (
          Ee.includes(e) &&
          De() &&
          !0 ===
            (null === (t = ze.detectors[e]) || void 0 === t
              ? void 0
              : t.enabled)
        );
      }
      function Fe(e) {
        try {
          return e();
        } catch {
          return;
        }
      }
      function Ne(e) {
        const t = {
          ...{ ...R.tags },
          ...{ ...$.tags },
          detector: e,
          paywall_circumvention: !0,
          brand: "revistas",
          environment: "production",
          tipo_conteudo: Fe(() => Se.A.getTipoConteudoPiano()),
          conteudo_exclusivo: !!Fe(() => Se.A.isConteudoExclusivo()),
          buscador: !!Fe(() => Se.A.isOrigemBuscador()),
          "navigator.webdriver": Fe(() => !0 === navigator.webdriver),
        };
        return (
          Te &&
            ((t.autorizado = Te.autorizado),
            (t.logado = Te.logado),
            (t.motivo = Te.motivo ? String(Te.motivo).toLowerCase() : void 0)),
          t
        );
      }
      function Me(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        try {
          return (
            !!Be(e) &&
            !xe.has(e) &&
            (xe.add(e),
            (async function (e, t) {
              try {
                const o = await (F ||
                  ((F = K()
                    .then((e) => {
                      var t;
                      const o = new e.BrowserClient({
                          dsn: "https://1b31e6346058ab0b35bfd9cbeb19fa9f@sentry.globoi.com/1438",
                          transport: e.makeFetchTransport,
                          stackParser: e.defaultStackParser,
                          integrations: [
                            null === (t = e.httpContextIntegration) ||
                            void 0 === t
                              ? void 0
                              : t.call(e),
                          ].filter(Boolean),
                          sampleRate: 1,
                          tracesSampleRate: 0,
                          environment: "production",
                        }),
                        i = new e.Scope();
                      return (i.setClient(o), o.init(), i);
                    })
                    .catch(
                      (e) => (
                        console.warn(
                          "[Paywall] Sentry MonitoringPaywallCircumvention failed to load:",
                          e,
                        ),
                        (F = null),
                        null
                      ),
                    )),
                  F));
                return (
                  !!o &&
                  (o.captureEvent({
                    message: e,
                    level: "warning",
                    tags: t,
                    contexts: { culture: J() },
                    fingerprint: [e, t.etapa || t.alteracao || ""],
                  }),
                  !0)
                );
              } catch (e) {
                return (
                  console.warn(
                    "[Paywall] Sentry MonitoringPaywallCircumvention failed to send:",
                    e,
                  ),
                  !1
                );
              }
            })(
              e,
              (function (e) {
                const t = {};
                for (const [o, i] of Object.entries(e))
                  null != i && (t[o] = String(i));
                return t;
              })({ ...Ne(e), ...t }),
            ).catch((e) => je("falha no envio", e)),
            !0)
          );
        } catch (e) {
          return (je("falha ao reportar detector", e), !1);
        }
      }
      const Re = Object.freeze({ pianoIdUrl: "https://id.piano.io/" });
      var $e = o(947),
        qe = o(499),
        Ge = o(93),
        Ue = o(130),
        Qe = o(309),
        Ve = o(346),
        We = o(787),
        Ye = o(773),
        Ze = o(878);
      class Ke {
        constructor(e, t, o, i) {
          var a, n, r;
          if (
            ((this.brand = e),
            (this.config = t),
            (this.logger = o),
            (this.products = i),
            (this.productName = Se.A.getNomeProduto()),
            (this.currentProduct = i[this.productName]),
            !this.currentProduct)
          )
            throw new Error(
              `Product ${this.productName} not found for brand ${e}`,
            );
          ((this.globoId = new Qe.A(this.currentProduct)),
            V(
              "channel",
              this.productName.startsWith("edigital-")
                ? this.productName
                : "site",
            ),
            (this.customizations = t.customizations || {}),
            (this.paywallConfig =
              (null === (a = this.customizations.config) || void 0 === a
                ? void 0
                : a.paywall) || {}),
            (this.authConfig =
              (null === (n = this.customizations.config) || void 0 === n
                ? void 0
                : n.auth) || {}),
            (this.integrationConfig =
              (null === (r = this.customizations.config) || void 0 === r
                ? void 0
                : r.integration) || {}));
          const s = t.brandDomainConfig;
          if (!s || "object" != typeof s)
            throw new Error(
              `Paywall: brandDomainConfig is required for brand ${e}`,
            );
          ((this.brandDomainConfig = s),
            (this.userData = {
              product: {
                productName: this.productName,
                ...this.currentProduct,
              },
              utp: "",
              ash: "",
              skz: "",
              globoId: "",
              accessToken: "",
            }),
            (this.user = null),
            (this.piano = null),
            (this.pianoTemplate = null),
            (this.auth = null),
            (this.segmentationPromise = null),
            (this._userInfoEventDispatched = !1));
        }
        async initUsersModule() {
          performance.now();
          try {
            this.user = new $e.A(Ve.Ay);
            const e = this.user.getUserData();
            ((this.userData = {
              ...this.userData,
              utp: e.utp,
              globoId: e.globoId,
              accessToken: e.accessToken,
              ash: e.ash,
              skz: e.skz,
            }),
              performance.now(),
              performance.now());
          } catch (e) {
            throw (
              this.logger.error("Failed to initialize Users Module", {
                error: e,
              }),
              e
            );
          }
        }
        async initPianoModule() {
          performance.now();
          try {
            this.pianoTemplate = new Ge.A(
              this.globoId,
              this.brand,
              We.A,
              Ve.Ay,
              qe.A,
              this.brandDomainConfig.metrics ?? {},
              this.brandDomainConfig.layout ?? {},
            );
            const e = await this.getPianoConfig(),
              t = this.config.piano.scriptUrl || this.config.piano.endpoint;
            ((this.piano = new qe.A(
              t,
              e,
              Ve.Ay,
              Ye.A,
              this.brandDomainConfig.layout,
            )),
              this.pianoTemplate.init(),
              this.piano.init(),
              this._applyUtagEntitiesToPiano(),
              performance.now());
          } catch (e) {
            throw (
              this.logger.error("Failed to initialize Piano Module", {
                error: e,
              }),
              e
            );
          }
        }
        startSegmentation() {
          if (!Oe.isEnabled("SEGMENTATION_IN_CORE")) return null;
          if (!this.piano)
            return (
              this.logger.warn(
                "startSegmentation called before initPianoModule — skipping",
              ),
              null
            );
          const e = performance.now();
          return (
            (this.segmentationPromise = (async function (e) {
              let {
                piano: t,
                helpers: o,
                ga: i,
                segmentationConfig: a,
                timeoutMs: n = 1e3,
              } = e;
              const r = (0, H.vR)();
              let s = null;
              return (
                r
                  ? ((s = await r.promise),
                    r.gated &&
                      (s = await (0, H.gP)({
                        piano: t,
                        helpers: o,
                        ga: i,
                        segmentationConfig: a,
                        timeoutMs: n,
                      })))
                  : (s = await (0, H.gP)({
                      piano: t,
                      helpers: o,
                      ga: i,
                      segmentationConfig: a,
                      timeoutMs: n,
                    })),
                { clustersData: s, cohorts: Le(t) }
              );
            })({
              piano: this.piano,
              helpers: Ve.Ay,
              ga: We.A,
              segmentationConfig: Pe.A,
            })
              .then((t) => {
                var o;
                const i = performance.now();
                return (
                  (this.lastClustersData =
                    (null == t ? void 0 : t.clustersData) ?? null),
                  Q(
                    "segmentation_load",
                    (null === (o = (0, H.vR)()) || void 0 === o
                      ? void 0
                      : o.fetchDurationMs) ?? i - e,
                    "millisecond",
                  ),
                  t
                );
              })
              .catch(
                (e) => (
                  this.logger.error("Segmentation failed", { error: e }),
                  null
                ),
              )),
            this.segmentationPromise
          );
        }
        async waitForSegmentation() {
          if (!this.segmentationPromise) return null;
          const e = await Promise.race([
            this.segmentationPromise,
            new Promise((e) => setTimeout(() => e(null), 1e3)),
          ]);
          return (
            null != (null == e ? void 0 : e.clustersData) &&
              (this.lastClustersData = e.clustersData),
            e
          );
        }
        async applySegmentationContext() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : this.lastAccessData;
          return (this.applyClusterContext(), this.applyExSubscriberContext(e));
        }
        applyClusterContext() {
          var e;
          null !== (e = this.piano) &&
            void 0 !== e &&
            e.setCustomVariable &&
            (0, H.tS)(this.piano, this.lastClustersData);
        }
        async initGloboIdLib() {
          const e = performance.now();
          try {
            var t;
            const o =
                null === (t = this.userData) || void 0 === t
                  ? void 0
                  : t.product,
              i = !1,
              a = Boolean(null == o ? void 0 : o.initializeLib) || i;
            (performance.now(),
              await Qe.A.waitForGloboIdClientMap(o, this.piano),
              performance.now(),
              Q("globoid_clientmap_ready_at", performance.now(), "millisecond"),
              performance.now(),
              await Qe.A.initializeGloboIdClient(o, a),
              performance.now(),
              Q("user_module_load", performance.now() - e, "millisecond"));
          } catch (e) {
            return (
              V("globoid_wait_timeout", "true"),
              this.logger.error("Failed to initialize GloboId Lib", {
                errorMessage: null == e ? void 0 : e.message,
                errorName: null == e ? void 0 : e.name,
                error: e instanceof Error ? e.stack || e.message : e,
              }),
              null
            );
          }
        }
        async initAuthModule() {
          const e = performance.now();
          try {
            var t, o, i, a, n, r;
            let s;
            if ((0, Ue.l)()) {
              performance.now();
              const { default: e } = await (0, Ue.d)();
              ((this.auth = new e(
                this.userData,
                this.piano,
                Ve.Ay,
                We.A,
                this.brandDomainConfig.auth ?? {},
                {
                  endpoint: this.config.piano.endpoint,
                  pianoIdUrl: Re.pianoIdUrl,
                },
              )),
                (s = await this.auth.init()),
                performance.now());
            } else
              (this._applyAnonymousHygiene(),
                (s = {
                  logado: !1,
                  autorizado: !1,
                  motivo: "Not authenticated (OIDC)",
                }),
                this._pushUserContextToPiano(!1, s));
            const l = this._resolveUserCase(s);
            return (
              (this.lastAccessData = s),
              (function (e) {
                Te = e || null;
              })(s),
              V("user_case", l),
              V(
                "barramento_cached",
                !0 === (null === (t = s) || void 0 === t ? void 0 : t.fromCache)
                  ? "true"
                  : "false",
              ),
              V(
                "motivo_autorizado",
                null === (o = s) || void 0 === o ? void 0 : o.motivo,
              ),
              null !== (i = s) &&
                void 0 !== i &&
                i.motivo &&
                V("barramento_motivo", String(s.motivo).toLowerCase()),
              null !== (a = s) &&
                void 0 !== a &&
                a.motivoAutorizado &&
                V(
                  "barramento_motivo_autorizado",
                  String(s.motivoAutorizado).toLowerCase(),
                ),
              null !== (n = s) &&
                void 0 !== n &&
                n.situacaoPagamento &&
                V(
                  "situacao_pagamento",
                  String(s.situacaoPagamento).toLowerCase(),
                ),
              V(
                "produto",
                (null === (r = window) || void 0 === r
                  ? void 0
                  : r.nomeProdutoPiano) || this.productName,
              ),
              Q("islogged_load", performance.now() - e, "millisecond"),
              queueMicrotask(() =>
                (function (e) {
                  Z(
                    e,
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {},
                  );
                })(),
              ),
              s
            );
          } catch (e) {
            throw (
              this.logger.error("Failed to initialize Auth Module", {
                error: e,
              }),
              e
            );
          }
        }
        _applyAnonymousHygiene() {
          var e, t;
          (null === (e = Ve.Ay.deleteCookie) ||
            void 0 === e ||
            e.call(Ve.Ay, "_utp"),
            null === (t = Ve.Ay.deleteCookie) ||
              void 0 === t ||
              t.call(Ve.Ay, "_ash"));
          try {
            window.localStorage.getItem("_skz") &&
              window.localStorage.removeItem("_skz");
          } catch {}
          ((this.userData.utp = ""), (this.userData.ash = ""));
        }
        _pushUserContextToPiano(e, t) {
          const o = {
            logado: e,
            autorizado: t.autorizado,
            motivo: t.motivo,
            motivoAutorizado: t.motivoAutorizado,
            situacaoPagamento: t.situacaoPagamento,
          };
          Object.entries(o).forEach((e) => {
            let [t, o] = e;
            if (void 0 !== o) {
              var i, a;
              const e = "string" == typeof o ? o.toLowerCase() : o;
              null === (i = this.piano) ||
                void 0 === i ||
                null === (a = i.setCustomVariable) ||
                void 0 === a ||
                a.call(i, t, e);
            }
          });
        }
        async loadScriptPiano() {
          performance.now();
          try {
            const e = performance.now();
            await this.piano.loadScriptPiano();
            (Q("tiny_load", performance.now() - e, "millisecond"),
              performance.now());
          } catch (e) {
            throw (
              this.logger.error("Failed to load Piano Script", { error: e }),
              e
            );
          }
        }
        async getPianoConfig() {
          var e, t, o;
          const {
              cleanUrl: i,
              encodedHref: a,
              referrer: n,
            } = this.getEffectiveLocationData(),
            r = await Se.A.getGiftUrl(),
            s = {
              setCustomVariable: {
                emailNewswall: !!Se.A.isEmailNewswall(),
                nomePlano: Se.A.getNomePlano(),
                nomeProduto: Se.A.getNomeProduto(),
                nomeEditoriaPiano: Se.A.getNomeEditoria(),
                nomeSubeditoriaPiano: Se.A.getNomeSubeditoriaPiano(),
                semPaywall: Se.A.getSemPaywall(),
                giftUrl: r,
                conteudoExclusivo: !!Se.A.isConteudoExclusivo(),
                currentUrl: a,
                referrer: n,
                buscador: !!Se.A.isOrigemBuscador(),
                utm: "",
                campanha: "",
              },
              addHandler: {
                meterActive: Se.A.callbackMeter,
                meterExpired: Se.A.callbackMeterExpired,
                setResponseVariable:
                  null === (e = this.pianoTemplate) || void 0 === e
                    ? void 0
                    : e.callbackResponseVariable,
                checkoutCustomEvent:
                  null === (t = this.pianoTemplate) || void 0 === t
                    ? void 0
                    : t.callbackCheckoutCustomEvent.bind(this.pianoTemplate),
              },
              setTags: Se.A.getTipoConteudoPiano(),
              setAid: this.config.piano.aid,
              setSandbox: this.config.piano.sandbox,
              setDebug: Se.A.isDebug(),
              setPageURL: i,
              setZone: Se.A.getNomeProduto(),
            };
          if (!s.setCustomVariable.buscador) {
            const { utm: e, campanha: t } =
              Se.A.extraiParametrosCampanhaDaUrl();
            ((s.setCustomVariable.utm = e), (s.setCustomVariable.campanha = t));
          }
          return (
            Se.A.isConteudoExclusivo() ||
              (s.setCustomVariable.publicacaoFechada =
                !!Se.A.isPublicacaoFechada()),
            null !== (o = this.customizations.hooks) &&
            void 0 !== o &&
            o.customizePianoConfig
              ? this.customizations.hooks.customizePianoConfig(s)
              : s
          );
        }
        getEffectiveLocationData() {
          const { href: e, origin: t, pathname: o } = this.getSimulatedUrl(),
            i = this.getSimulatedReferrer();
          return {
            href: e,
            origin: t,
            pathname: o,
            cleanUrl: t + o,
            encodedHref: encodeURIComponent(e),
            referrer: i,
          };
        }
        getSimulatedUrl() {
          const e = this.getOverrideUrlRaw();
          if (e)
            try {
              return new URL(e);
            } catch (i) {
              var t, o;
              null === (t = this.logger) ||
                void 0 === t ||
                null === (o = t.warn) ||
                void 0 === o ||
                o.call(
                  t,
                  "Invalid __PAYWALL_OVERRIDE_URL provided, falling back to window.location",
                  { overrideRaw: e, error: i },
                );
            }
          return new URL(window.location.href);
        }
        getSimulatedReferrer() {
          return (
            window.__PAYWALL_OVERRIDE_REFERRER ||
            this.getQueryStringParam("paywallRef") ||
            this.getQueryStringParam("paywallReferrer") ||
            document.referrer
          );
        }
        getOverrideUrlRaw() {
          return (
            window.__PAYWALL_OVERRIDE_URL ||
            window.__PAYWALL_SIMULATED_URL ||
            this.getQueryStringParam("paywallUrl") ||
            this.getQueryStringParam("paywallOverrideUrl") ||
            null
          );
        }
        getQueryStringParam(e) {
          try {
            return new URLSearchParams(window.location.search).get(e);
          } catch {
            return null;
          }
        }
        _resolveUserCase(e) {
          return e
            ? e.autorizado
              ? "Assinante"
              : !1 === e.autorizado && !1 === e.logado
                ? "Não Assinante | Deslogado"
                : !1 === e.autorizado && e.logado
                  ? "Não Assinante | Logado"
                  : "unknown"
            : "unknown";
        }
        _isExSubscriber(e) {
          if (!e) return !1;
          const t = (function (e, t) {
              if (!Array.isArray(t) || 0 === t.length) return !1;
              const o = e || "";
              return t.some((e) => o.includes(e));
            })(
              localStorage.getItem("_pdfps") || "",
              (function (e, t) {
                const o =
                  null == e ? void 0 : e.exSubscriberPermutiveIdsByProduct;
                if (!o || "object" != typeof o || Array.isArray(o)) return [];
                const i = o[t];
                return Array.isArray(i)
                  ? i.filter((e) => "string" == typeof e && e.length > 0)
                  : [];
              })(Pe.A, this.productName),
            ),
            o = "EX" === this._getTpUserValue().toUpperCase(),
            i = (e.motivo || "").toLowerCase(),
            a = ["cancelado", "encerrado"].includes(i);
          return t || o || a;
        }
        _getTpUserValue() {
          var e, t, o, i;
          const a =
            null === (e = this.lastClustersData) || void 0 === e
              ? void 0
              : e.tpuser;
          if (null != a && "" !== a) return String(a);
          if (Array.isArray(window.tp))
            for (let e = window.tp.length - 1; e >= 0; e -= 1) {
              const t = window.tp[e];
              if (
                "setCustomVariable" === (null == t ? void 0 : t[0]) &&
                "tpuser" === t[1]
              )
                return null != t[2] ? String(t[2]) : "";
            }
          const n =
            null === (t = this.piano) ||
            void 0 === t ||
            null === (o = t.getCustomVariables) ||
            void 0 === o
              ? void 0
              : o.call(t);
          return null != (null == n ? void 0 : n.tpuser) && "" !== n.tpuser
            ? String(n.tpuser)
            : null !=
                  (null === (i = window.tp) ||
                  void 0 === i ||
                  null === (i = i.customVariables) ||
                  void 0 === i
                    ? void 0
                    : i.tpuser) && "" !== window.tp.customVariables.tpuser
              ? String(window.tp.customVariables.tpuser)
              : "";
        }
        _applyUtagEntitiesToPiano() {
          var e, t;
          null !== (e = this.piano) &&
            void 0 !== e &&
            e.setCustomVariable &&
            null !== (t = this.currentProduct) &&
            void 0 !== t &&
            t.sendUtagEntities &&
            (async function (e, t) {
              let o =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : "entidades";
              if (window.utag_data)
                try {
                  const t = await (function () {
                    let e =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : "entidades",
                      t =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : 2e3;
                    return new Promise((o) => {
                      const i = Date.now(),
                        a = () => {
                          var n;
                          const r =
                            null === (n = window.utag_data) || void 0 === n
                              ? void 0
                              : n[e];
                          return "string" == typeof r
                            ? o(r)
                            : Date.now() - i > t
                              ? o(null)
                              : void setTimeout(a, 100);
                        };
                      a();
                    });
                  })(o);
                  t &&
                    (function (e, t) {
                      e.split("#")
                        .map((e) => e.trim())
                        .filter(Boolean)
                        .map((e) =>
                          e
                            .normalize("NFD")
                            .replace(/[̀-ͯ]/g, "")
                            .replace(/[^a-zA-Z0-9]/g, "")
                            .toLowerCase(),
                        )
                        .forEach((e) => {
                          var o, i;
                          (t.setCustomVariable(e, !0),
                            null === (o = window.tp) ||
                              void 0 === o ||
                              null === (i = o.push) ||
                              void 0 === i ||
                              i.call(o, ["setContentAuthor", e]));
                        });
                    })(t, e);
                } catch (e) {
                  null == t ||
                    t.warn("sendEntitiesToPiano: error processing entities", e);
                }
            })(this.piano, this.logger);
        }
        async applyExSubscriberContext() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : this.lastAccessData;
          if (!e) return !1;
          const t = this._isExSubscriber(e);
          return (
            V("ex_subscriber", t ? "true" : "false"),
            this._applyExAssinanteCustomVariable(t),
            t
          );
        }
        _applyExAssinanteCustomVariable(e) {
          var t;
          null !== (t = this.piano) &&
            void 0 !== t &&
            t.setCustomVariable &&
            this.piano.setCustomVariable("exAssinante", e);
        }
        _dispatchUserInfoLoadedEvent() {
          this._userInfoEventDispatched ||
            ((window.dataLayer = window.dataLayer || []),
            window.dataLayer.push({ event: "informacoes_usuario_carregadas" }),
            (this._userInfoEventDispatched = !0));
        }
        async initSequential() {
          this.logger.info("Starting sequential initialization");
          const e = performance.now();
          try {
            var t;
            const o = this.initGloboIdLib();
            (await this.initUsersModule(),
              await this.initPianoModule(),
              this.startSegmentation(),
              (0, Ze.U)(),
              await this.initAuthModule(),
              this._dispatchUserInfoLoadedEvent(),
              await Promise.all([o, this.waitForSegmentation()]),
              await this.applySegmentationContext(),
              "undefined" != typeof window &&
                null !== (t = window.glb) &&
                void 0 !== t &&
                t.globoIdClientMap &&
                this.piano.setCustomVariable("GloboIdTrue", !0),
              await this.loadScriptPiano());
            const i = performance.now() - e;
            Q("script_total_load", i, "millisecond");
            try {
              const e =
                "undefined" != typeof __TINY_BUNDLE_SIZE_KB__
                  ? __TINY_BUNDLE_SIZE_KB__
                  : 0;
              e > 0 && Q("tiny_bundle_size_kb", e, "none");
              const t =
                "undefined" != typeof __TINY_ENTRY_SIZE_KB__
                  ? __TINY_ENTRY_SIZE_KB__
                  : 0;
              t > 0 && Q("tiny_entry_size_kb", t, "none");
            } catch {
              this.logger.warn("initSequential: failed to capture bundle size");
            }
            this.logger.info("Sequential initialization complete", {
              duration: i,
            });
          } catch (e) {
            throw (
              this.logger.error("Sequential initialization failed", {
                error: e,
              }),
              e
            );
          }
        }
      }
      class Je {
        constructor(e, t) {
          ((this.paywall = e),
            (this.logger = t),
            (this.startTime = performance.now()));
        }
        async init() {
          this.logger.info("ModuleOrchestrator: starting initialization");
          try {
            (await this.phase1_IndependentModules(),
              await this.phase2_DependentModules(),
              await this.phase3_FinalLoad());
            const e = performance.now() - this.startTime;
            Q("script_total_load", e, "millisecond");
            try {
              const e =
                "undefined" != typeof __TINY_BUNDLE_SIZE_KB__
                  ? __TINY_BUNDLE_SIZE_KB__
                  : 0;
              e > 0 &&
                (Q("tiny_bundle_size_kb", e, "none"),
                this.logger.info("ModuleOrchestrator: bundle size captured", {
                  sizeKb: e,
                }));
              const t =
                "undefined" != typeof __TINY_ENTRY_SIZE_KB__
                  ? __TINY_ENTRY_SIZE_KB__
                  : 0;
              t > 0 && Q("tiny_entry_size_kb", t, "none");
            } catch {
              this.logger.warn(
                "ModuleOrchestrator: failed to capture bundle size",
              );
            }
            (this.startTime,
              this.logger.info("ModuleOrchestrator: initialization complete", {
                duration: e,
              }));
          } catch (e) {
            throw (
              this.logger.error("ModuleOrchestrator: initialization failed", {
                error: e,
              }),
              e
            );
          }
        }
        async phase1_IndependentModules() {
          (performance.now(),
            (this.globoIdLibPromise = this.paywall.initGloboIdLib()),
            await this.paywall.initUsersModule(),
            performance.now());
        }
        async phase2_DependentModules() {
          (performance.now(),
            await this.paywall.initPianoModule(),
            this.paywall.startSegmentation(),
            (0, Ze.U)(),
            await this.paywall.initAuthModule(),
            this.paywall._dispatchUserInfoLoadedEvent(),
            performance.now());
        }
        async phase3_FinalLoad() {
          var e;
          (performance.now(),
            await Promise.all([
              this.globoIdLibPromise,
              this.paywall.waitForSegmentation(),
            ]),
            await this.paywall.applySegmentationContext(),
            "undefined" != typeof window &&
              null !== (e = window.glb) &&
              void 0 !== e &&
              e.globoIdClientMap &&
              this.paywall.piano.setCustomVariable("GloboIdTrue", !0),
            await this.paywall.loadScriptPiano(),
            performance.now());
        }
      }
      var He = o(829);
      class Xe {
        constructor(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ((this.brand = e),
            (this.env = "production"),
            (this.correlationId = t.correlationId || (0, He.A)()),
            (this.product = t.product || "unknown"),
            (this.enableDebug = "development" === this.env));
        }
        _format(e, t) {
          let o =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          return {
            timestamp: new Date().toISOString(),
            level: e,
            brand: this.brand,
            product: this.product,
            env: this.env,
            correlationId: this.correlationId,
            message: t,
            ...o,
          };
        }
        debug(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          this.enableDebug && this._format("DEBUG", e, t);
        }
        info(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const o = this._format("INFO", e, t);
          Ve.Ay.console("[PAYWALL]", JSON.stringify(o));
        }
        warn(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const o = this._format("WARN", e, t);
          Ve.Ay.consoleError("[PAYWALL]", JSON.stringify(o));
        }
        error(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const o = this._format("ERROR", e, t);
          Ve.Ay.consoleError("[PAYWALL]", JSON.stringify(o));
        }
        child() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new Xe(this.brand, {
            correlationId: this.correlationId,
            product: e.product || this.product,
            ...e,
          });
        }
      }
      class et {
        static async createAndInit(e, t) {
          const o = new Xe(e);
          try {
            var i;
            if (!t)
              throw new Error(
                `PaywallFactory: config is required for brand ${e}`,
              );
            if (!t.products)
              throw new Error(
                `PaywallFactory: products are required for brand ${e}`,
              );
            const a = !0;
            if (
              (C(e, t.products, { strict: a }).warnings.length,
              !t.brandDomainConfig || "object" != typeof t.brandDomainConfig)
            )
              throw new Error(
                `PaywallFactory: brandDomainConfig is required for brand ${e}`,
              );
            const n = (function (e) {
                if (!e || "object" != typeof e) return { valid: !1 };
                const t = e.auth || {},
                  o = e.metrics || {},
                  i = e.layout || {},
                  a = e.segmentation || {},
                  n = l(t.endpoints);
                return {
                  valid: !0,
                  bundleBrand: e.brand,
                  auth: {
                    fieldKeys: Object.keys(t).filter((e) => "endpoints" !== e),
                    endpointKeys:
                      t.endpoints && "object" == typeof t.endpoints
                        ? Object.keys(t.endpoints)
                        : [],
                    authEndpointsComplete: 0 === n.length,
                    missingAuthEndpointKeys: n,
                  },
                  metrics: {
                    fieldKeys: Object.keys(o).filter((e) => "ga" !== e),
                    gaPrefixSet:
                      "string" == typeof o.gaPrefix && o.gaPrefix.length > 0,
                    gaPrefixOverrideKeys:
                      o.gaPrefixOverrides &&
                      "object" == typeof o.gaPrefixOverrides
                        ? Object.keys(o.gaPrefixOverrides)
                        : [],
                    gaExtraKeys:
                      o.ga && "object" == typeof o.ga ? Object.keys(o.ga) : [],
                  },
                  layout: {
                    fieldKeys: Object.keys(i).filter((e) => "mobiliario" !== e),
                    mobiliarioKeys:
                      i.mobiliario && "object" == typeof i.mobiliario
                        ? Object.keys(i.mobiliario)
                        : [],
                  },
                  segmentation: {
                    present: Boolean(e.segmentation),
                    portalCount: Array.isArray(a.portals)
                      ? a.portals.length
                      : 0,
                    endpointKeys:
                      a.endpoints && "object" == typeof a.endpoints
                        ? Object.keys(a.endpoints)
                        : [],
                  },
                };
              })(t.brandDomainConfig),
              r = new Ke(e, t, o, t.products);
            if (
              ((o.product = r.productName),
              o.info("PaywallFactory: brand domain config ready", {
                brand: e,
                product: r.productName,
                domainBrand: t.brandDomainConfig.brand,
                domainSummary: n,
              }),
              Oe.isEnabled("PARALLEL_INIT"))
            ) {
              o.info("PaywallFactory: using parallel initialization");
              const e = new Je(r, o);
              await e.init();
            } else
              (o.info("PaywallFactory: using sequential initialization"),
                await r.initSequential());
            return (
              o.info("PaywallFactory: paywall initialized successfully"),
              null !== (i = t.customizations) &&
                void 0 !== i &&
                null !== (i = i.hooks) &&
                void 0 !== i &&
                i.onInit &&
                (await t.customizations.hooks.onInit(r)),
              "undefined" != typeof window &&
                ((window.__PAYWALL__ = r), (window.__PAYWALL_LOGGER__ = o)),
              r
            );
          } catch (e) {
            throw (
              o.error("PaywallFactory: failed to create paywall", { error: e }),
              e
            );
          }
        }
      }
      const tt = Object.freeze({
          oglobo: Object.freeze({
            gaPrefix: "og",
            gaPrefixOverrides: Object.freeze({
              acervo: "og",
              blogs: "og",
              kogut: "og",
              blogAnalitico: "og",
              "rio-gastronomia": "og",
              "oglobo-clube": "og",
            }),
          }),
          valor: Object.freeze({
            gaPrefix: "ve",
            gaPrefixOverrides: Object.freeze({
              "valor-one": "vo",
              "valor-investe": "vi",
              pipelinevalor: "ve",
            }),
          }),
          revistas: Object.freeze({
            gaPrefix: "",
            gaPrefixOverrides: Object.freeze({}),
          }),
        }),
        ot = Object.freeze({
          valor: Object.freeze([
            Object.freeze({ match: "valorinveste", slug: "valor-investe" }),
            Object.freeze({ match: "valorone", slug: "valor-one" }),
            Object.freeze({ match: "valor-one", slug: "valor-one" }),
            Object.freeze({ match: "pipelinevalor", slug: "pipelinevalor" }),
          ]),
          oglobo: Object.freeze([]),
          revistas: Object.freeze([]),
        });
      function it(e, t, o, i) {
        return "string" != typeof t || "" === t.trim()
          ? (i.push(o), e)
          : t.trim();
      }
      function at(e, t, o) {
        const i = tt[e] ?? null;
        if (!i) return { gaPrefix: t, gaPrefixOverrides: o, merged: !1 };
        const a = "" !== t ? t : i.gaPrefix,
          n = { ...(i.gaPrefixOverrides || {}), ...o },
          r =
            a !== t ||
            Object.keys(n).length !== Object.keys(o).length ||
            Object.entries(i.gaPrefixOverrides || {}).some((e) => {
              let [t, i] = e;
              return void 0 === o[t] && void 0 !== i;
            });
        return { gaPrefix: a, gaPrefixOverrides: r ? n : o, merged: r };
      }
      function nt(e, t) {
        const o = ot[e] ?? [];
        return o.length
          ? null == t || (Array.isArray(t) && 0 === t.length)
            ? { hostnameSlugFallbacks: [...o], merged: !0 }
            : { hostnameSlugFallbacks: t, merged: !1 }
          : { hostnameSlugFallbacks: t ?? [], merged: !1 };
      }
      function rt(e, t) {
        if (!t || "object" != typeof t || Array.isArray(t))
          throw new Error(
            "applyBrandDomainFallbacks: bundle must be a non-null object",
          );
        const o = [],
          i = it(e, t.brand, "brand", o),
          a = (function (e, t, o) {
            if (!t || "object" != typeof t || Array.isArray(t))
              return (o.push("auth"), { brand: e, endpoints: {} });
            let i = t.endpoints;
            if (null == i) (o.push("auth.endpoints"), (i = {}));
            else if ("object" != typeof i || Array.isArray(i))
              throw new Error(
                "BrandDomainConfig: auth.endpoints must be a plain object when provided",
              );
            const a = it(e, t.brand, "auth.brand", o);
            return i === t.endpoints && a === t.brand
              ? t
              : { ...t, brand: a, endpoints: i };
          })(e, t.auth, o),
          n = (function (e, t, o) {
            if (!t || "object" != typeof t || Array.isArray(t)) {
              o.push("metrics");
              const t = at(e, "", {});
              t.merged && o.push("metrics.gaPrefixDefaults");
              const i = nt(e, void 0);
              return (
                i.merged && o.push("metrics.hostnameSlugDefaults"),
                {
                  brand: e,
                  gaPrefix: t.gaPrefix,
                  ga: {},
                  gaPrefixOverrides: t.gaPrefixOverrides,
                  hostnameSlugFallbacks: i.hostnameSlugFallbacks,
                }
              );
            }
            let i = t.gaPrefix;
            if (null == i) (o.push("metrics.gaPrefix"), (i = ""));
            else if ("string" != typeof i)
              throw new Error(
                "BrandDomainConfig: metrics.gaPrefix must be a string when provided",
              );
            let a = t.ga;
            if (null == a) (o.push("metrics.ga"), (a = {}));
            else if ("object" != typeof a || Array.isArray(a))
              throw new Error(
                "BrandDomainConfig: metrics.ga must be a plain object when provided",
              );
            let n = t.gaPrefixOverrides;
            if (null == n) (o.push("metrics.gaPrefixOverrides"), (n = {}));
            else {
              if ("object" != typeof n || Array.isArray(n))
                throw new Error(
                  "BrandDomainConfig: metrics.gaPrefixOverrides must be a plain object when provided",
                );
              for (const [e, t] of Object.entries(n))
                if (null != t && "string" != typeof t)
                  throw new Error(
                    `BrandDomainConfig: metrics.gaPrefixOverrides["${e}"] must be a string when provided`,
                  );
            }
            const r = it(e, t.brand, "metrics.brand", o),
              s = at(e, i, n);
            (s.merged && o.push("metrics.gaPrefixDefaults"),
              (i = s.gaPrefix),
              (n = s.gaPrefixOverrides));
            let l = (function (e, t) {
              if (null == e)
                return (t.push("metrics.hostnameSlugFallbacks"), []);
              if (!Array.isArray(e))
                throw new Error(
                  "BrandDomainConfig: metrics.hostnameSlugFallbacks must be an array when provided",
                );
              for (let t = 0; t < e.length; t++) {
                const o = e[t];
                if (!o || "object" != typeof o || Array.isArray(o))
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${t}] must be a plain object`,
                  );
                if ("string" != typeof o.match || "" === o.match.trim())
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${t}].match must be a non-empty string`,
                  );
                if ("string" != typeof o.slug || "" === o.slug.trim())
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${t}].slug must be a non-empty string`,
                  );
              }
              return e;
            })(t.hostnameSlugFallbacks, o);
            const c = nt(e, l);
            return (
              c.merged && o.push("metrics.hostnameSlugDefaults"),
              (l = c.hostnameSlugFallbacks),
              i === t.gaPrefix &&
              a === t.ga &&
              n === t.gaPrefixOverrides &&
              l === t.hostnameSlugFallbacks &&
              r === t.brand
                ? t
                : {
                    ...t,
                    brand: r,
                    gaPrefix: i,
                    ga: a,
                    gaPrefixOverrides: n,
                    hostnameSlugFallbacks: l,
                  }
            );
          })(e, t.metrics, o),
          r = (function (e, t, o) {
            if (!t || "object" != typeof t || Array.isArray(t))
              return (o.push("layout"), { brand: e, mobiliario: {} });
            let i = t.mobiliario;
            if (null == i) (o.push("layout.mobiliario"), (i = {}));
            else if ("object" != typeof i || Array.isArray(i))
              throw new Error(
                "BrandDomainConfig: layout.mobiliario must be a plain object when provided",
              );
            const a = it(e, t.brand, "layout.brand", o);
            return i === t.mobiliario && a === t.brand
              ? t
              : { ...t, brand: a, mobiliario: i };
          })(e, t.layout, o);
        return i === t.brand &&
          a === t.auth &&
          n === t.metrics &&
          r === t.layout
          ? { bundle: t, paths: [] }
          : {
              bundle: {
                brand: i,
                auth: a,
                metrics: n,
                layout: r,
                ...(void 0 !== t.segmentation && null !== t.segmentation
                  ? { segmentation: t.segmentation }
                  : {}),
              },
              paths: o,
            };
      }
      function st(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : new WeakSet();
        if (null === e || "object" != typeof e) return e;
        if (t.has(e)) return e;
        (t.add(e), Object.freeze(e));
        for (const o of Reflect.ownKeys(e)) {
          const i = e[o];
          null !== i && "object" == typeof i && st(i, t);
        }
        return e;
      }
      const lt = new Map();
      class ct {
        constructor(e, t) {
          if (!e || "string" != typeof e)
            throw new Error("ConfigLoader: brand is required");
          if (!t || "object" != typeof t)
            throw new Error("ConfigLoader: brandDomainConfig is required");
          ((this.brand = e), (this._bundle = t));
        }
        load() {
          const e = lt.get(this.brand);
          if (e && e.inputRef === this._bundle) return e.output;
          const { bundle: t, paths: o } = rt(this.brand, this._bundle);
          (o.length > 0 &&
            (function (e) {
              return e.some((e) => !e.includes("."));
            })(o) &&
            Ve.Ay.console(
              "ConfigLoader",
              `fallbacks significativos em ${this.brand}: ${o.filter((e) => !e.includes(".")).join(", ")}`,
              "warning",
            ),
            o.length > 0 &&
              Ve.Ay.console(
                "ConfigLoader",
                `fallbacks aplicados (${o.length}) em ${this.brand}: ${o.join(", ")}`,
                "warning",
              ));
          const i = (function (e, t) {
            const o = k(
              e,
              t,
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : {},
            );
            if (!o.valid)
              throw new Error(
                `BrandDomainConfig validation failed: ${o.errors.join("; ")}`,
              );
            return o;
          })(this.brand, t, { strict: !0 });
          i.warnings.length > 0 &&
            Ve.Ay.console(
              "ConfigLoader",
              `avisos de schema em ${this.brand}: ${i.warnings.join("; ")}`,
              "warning",
            );
          const a = 0 === o.length ? this._bundle : t;
          return (
            st(a),
            (function (e) {
              if (!lt.has(e))
                for (; lt.size >= 10; ) {
                  const e = lt.keys().next().value;
                  if (void 0 === e) break;
                  lt.delete(e);
                }
            })(this.brand),
            lt.set(this.brand, { inputRef: this._bundle, output: a }),
            a
          );
        }
      }
      const dt = new Set([
        "GlobalHandlers",
        "BrowserApiErrors",
        "Breadcrumbs",
        "LinkedErrors",
        "Dedupe",
      ]);
      function ut(e) {
        const t =
          "undefined" != typeof window &&
          "string" == typeof window.__GIFT_DIAG__
            ? window.__GIFT_DIAG__
            : "";
        t && e.setTag("gift_diag", t);
      }
      const gt = [
        ["stub", /\/paywall\/js\/tiny\.js(\?|$)/],
        ["main", /\/main\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["vendors", /\/\d+\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["sentry", /\/sentry\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["auth", /\/auth\.[0-9a-f]+\.tiny\.js(\?|$)/],
      ];
      function mt(e) {
        return e
          ? 0 === e.transferSize && 0 === e.decodedBodySize
            ? "unknown"
            : 0 === e.transferSize && e.decodedBodySize > 0
              ? "cached"
              : e.transferSize > 0 && e.transferSize < e.encodedBodySize
                ? "revalidated"
                : "network"
          : "absent";
      }
      function pt(e) {
        return String(e ?? "").slice(0, 150);
      }
      function bt(e) {
        const t = String(e ?? "");
        return /googlebot/i.test(t)
          ? "googlebot"
          : /bingbot/i.test(t)
            ? "bingbot"
            : t;
      }
      function ft(e) {
        if (null == e || !e.isConnected) return !1;
        if ("hidden" === window.getComputedStyle(e).visibility) return !1;
        for (let t = e; t; t = t.parentElement) {
          const e = window.getComputedStyle(t);
          if ("none" === e.display || "0" === e.opacity) return !1;
        }
        const t = e.getBoundingClientRect();
        return t.width > 0 && t.height > 0;
      }
      function ht() {
        const e = document.querySelector(".barreiraJornada");
        return {
          barrier: e,
          iframe: (null == e ? void 0 : e.querySelector("iframe")) ?? null,
        };
      }
      function vt() {
        const { barrier: e, iframe: t } = ht();
        return e
          ? t
            ? ft(e) && ft(t)
              ? null
              : "oculto"
            : "iframe_removido"
          : "removido";
      }
      var yt = o(913),
        wt = o(547);
      const _t = Object.freeze({
          brand: "revistas",
          endpoints: {
            login: "https://login.globo.com/",
            barramentoBaseUrl: "https://api.infoglobo.com.br",
            barramentoAutorizacaoPath: "/relacionamento/v4/autorizacao-acesso",
            barramentoSolicitacaoPath:
              "/solicitacao-autorizacao?motivo-autorizado=true",
            vipListUrl: "https://vip-list.mybackstage.globo.com/vip",
            gcomFulfilledDataUrl:
              "https://login.globo.com/api/user/fulfilled-data",
          },
        }),
        At = Object.freeze({
          brand: "revistas",
          gaPrefix: "",
          gaPrefixOverrides: {},
          hostnameSlugFallbacks: [],
          ga: { mobiliarioOldLabelRotuloOnly: !0 },
        }),
        Ct = { brand: "revistas", mobiliario: { ...m } },
        kt = Object.freeze(Ct),
        It = Object.freeze({
          enabled: !1,
          detectors: {
            piano_load_failure: { enabled: !1 },
            barrier_removed: { enabled: !1 },
            bot_ua_mismatch_suspected: { enabled: !1, sampleRate: 1 },
            adblock_detected: { enabled: !1 },
          },
        }),
        Lt = Object.freeze({
          brand: "revistas",
          auth: _t,
          metrics: At,
          layout: kt,
          segmentation: Pe.A,
          monitoringPaywallCircumvention: It,
        }),
        Pt = {
          paywallCustomizations: {
            customTemplate: "premium",
            showNewsletter: !0,
            maxFreeArticles: 2,
            messages: {
              hardPaywall: "Conteúdo exclusivo para assinantes",
              softPaywall: "Limite de artigos atingido",
            },
          },
          authCustomizations: {
            authProviders: ["globoid", "google", "facebook"],
            loginTimeout: 7e3,
            enableSocialLogin: !0,
            loginFlow: "revistas-unified-flow",
          },
          integrationCustomizations: {
            features: {
              enableMagazineArchive: !0,
              enableDigitalEdition: !0,
              enableComments: !0,
            },
            enableLegacyAPI: !0,
            customAnalytics: "revistas-ga4-config",
          },
          onInit: async function (e) {
            ((e._customizationsApplied = !0),
              (e._brandName = "revistas"),
              (e._initTimestamp = Date.now()));
            const t = window.location.pathname;
            t.includes("/epoca/")
              ? (e._magazine = "epoca")
              : t.includes("/marie-claire/")
                ? (e._magazine = "marie-claire")
                : (e._magazine = "generic");
          },
          customizePianoConfig: function (e) {
            return {
              ...e,
              setCustomVariable: {
                ...e.setCustomVariable,
                magazine: this._magazine || "generic",
                customizationTimestamp: Date.now(),
              },
            };
          },
        },
        Ot = Object.freeze({
          monet: {
            id: "7075",
            name: "monet",
            cod_prod: "monet",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            productGroup: "",
            clientId: "revista-monet@apps.globoid",
            clientIdQA: "revista-monet-qa@apps.globoid",
            urlLoginCallback: "https://monet.globo.com/login-callback.ghtml",
            urlLoginCallbackQA: "https://monet.globoi.com/login-callback.ghtml",
          },
          "auto-esporte": {
            id: "6985",
            name: "auto-esporte",
            cod_prod: "auto-esporte",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            productGroup: "",
            clientId: "autoesporte@apps.globoid",
            clientIdQA: "autoesporte-qa@apps.globoid",
            urlLoginCallback:
              "https://autoesporte.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://autoesporte.globoi.com/login-callback.ghtml",
          },
          vogue: {
            id: "7061",
            name: "vogue",
            cod_prod: "vogue",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            productGroup: "",
            clientId: "revista-vogue@apps.globoid",
            clientIdQA: "revista-vogue-qa@apps.globoid",
            urlLoginCallback: "https://vogue.globo.com/login-callback.ghtml",
            urlLoginCallbackQA: "https://vogue.globoi.com/login-callback.ghtml",
          },
          glamour: {
            id: "7021",
            cod_prod: "glamour",
            isOidcLogin: !0,
            is_gOIDC: !0,
            authFlowByAccessToken: !0,
            productGroup: "",
            clientIdQA: "glamour.qa@apps.globoid",
            clientId: "glamour@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "casa-vogue": {
            id: "7069",
            cod_prod: "casa-vogue",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-casavogue-qa@apps.globoid",
            clientId: "revista-casavogue@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "marie-claire": {
            id: "7073",
            cod_prod: "marie-claire",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-marieclaire-qa@apps.globoid",
            clientId: "revista-marieclaire@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "globo-rural": {
            id: "7062",
            cod_prod: "globo-rural",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-globo-rural-qa@apps.globoid",
            clientId: "revista-globo-rural@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          gq: {
            id: "7071",
            cod_prod: "gq",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-gq-qa@apps.globoid",
            clientId: "revista-gq@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          crescer: {
            id: "7065",
            cod_prod: "crescer",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-crescer-qa@apps.globoid",
            clientId: "revista-crescer@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
            sendUtagEntities: !0,
          },
          galileu: {
            id: "7076",
            cod_prod: "galileu",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-galileu-qa@apps.globoid",
            clientId: "revista-galileu@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "epoca-negocios": {
            id: "7070",
            cod_prod: "epoca-negocios",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-epocanegocios-qa@apps.globoid",
            clientId: "revista-epocanegocios@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "casa-e-jardim": {
            id: "7072",
            cod_prod: "casa-jardim",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-casaejardim-qa@apps.globoid",
            clientId: "revista-casaejardim@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "quem-acontece": {
            id: "7077",
            cod_prod: "quem",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-quem-qa@apps.globoid",
            clientId: "revista-quem@apps.globoid",
            urlLoginCallback: "https://quem.globo.com/login-callback.ghtml",
            urlLoginCallbackQA: "https://quem.globoi.com/login-callback.ghtml",
          },
          pegn: {
            id: "7074",
            cod_prod: "pequenas-empresas",
            isOidcLogin: !0,
            authFlowByAccessToken: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-pegn-qa@apps.globoid",
            clientId: "revista-pegn@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "edigital-monet": {
            id: "6618",
            cod_prod: "monet",
            isOidcLogin: !1,
            initializeLib: !0,
            is_gOIDC: "",
            productGroup: "",
            clientIdQA: "",
            clientId: "",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "edigital-auto-esporte": {
            id: "6985",
            cod_prod: "auto-esporte",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "autoesporte-qa@apps.globoid",
            clientId: "autoesporte@apps.globoid",
            urlLoginCallback:
              "https://autoesporte.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://autoesporte.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-epoca": {
            id: "6612",
            cod_prod: "epoca",
            isOidcLogin: !1,
            initializeLib: !0,
            is_gOIDC: "",
            productGroup: "",
            clientIdQA: "",
            clientId: "",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "edigital-vogue": {
            id: "7061",
            cod_prod: "vogue",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-vogue-qa@apps.globoid",
            clientId: "revista-vogue@apps.globoid",
            urlLoginCallback:
              "https://vogue.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://vogue.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-glamour": {
            id: "7021",
            cod_prod: "glamour",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "glamour.qa@apps.globoid",
            clientId: "glamour@apps.globoid",
            urlLoginCallback:
              "https://glamour.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://glamour.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-casa-vogue": {
            id: "7069",
            cod_prod: "casa-vogue",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-casavogue-qa@apps.globoid",
            clientId: "revista-casavogue@apps.globoid",
            urlLoginCallback:
              "https://casavogue.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://casavogue.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-marie-claire": {
            id: "7073",
            cod_prod: "marie-claire",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-marieclaire-qa@apps.globoid",
            clientId: "revista-marieclaire@apps.globoid",
            urlLoginCallback:
              "https://marieclaire.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://marieclaire.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-globo-rural": {
            id: "7062",
            cod_prod: "globo-rural",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-globo-rural-qa@apps.globoid",
            clientId: "revista-globo-rural@apps.globoid",
            urlLoginCallback:
              "https://globorural.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://globorural.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-gq": {
            id: "7071",
            cod_prod: "gq",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-gq-qa@apps.globoid",
            clientId: "revista-gq@apps.globoid",
            urlLoginCallback:
              "https://gq.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://gq.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-crescer": {
            id: "7065",
            cod_prod: "crescer",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-crescer-qa@apps.globoid",
            clientId: "revista-crescer@apps.globoid",
            urlLoginCallback:
              "https://crescer.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://crescer.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-galileu": {
            id: "7076",
            cod_prod: "galileu",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-galileu-qa@apps.globoid",
            clientId: "revista-galileu@apps.globoid",
            urlLoginCallback:
              "https://revistagalileu.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://revistagalileu.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-epoca-negocios": {
            id: "7070",
            cod_prod: "epoca-negocios",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-epocanegocios-qa@apps.globoid",
            clientId: "revista-epocanegocios@apps.globoid",
            urlLoginCallback:
              "https://epocanegocios.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://epocanegocios.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-casa-e-jardim": {
            id: "7072",
            cod_prod: "casa-jardim",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-casaejardim-qa@apps.globoid",
            clientId: "revista-casaejardim@apps.globoid",
            urlLoginCallback:
              "https://casaejardim.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://casaejardim.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
          "edigital-quem-acontece": {
            id: "6697",
            cod_prod: "quem",
            isOidcLogin: !1,
            initializeLib: !0,
            is_gOIDC: "",
            productGroup: "",
            clientIdQA: "",
            clientId: "",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "edigital-pegn": {
            id: "7074",
            cod_prod: "pequenas-empresas",
            isOidcLogin: !0,
            initializeLib: !0,
            is_gOIDC: !0,
            productGroup: "",
            clientIdQA: "revista-pegn-qa@apps.globoid",
            clientId: "revista-pegn@apps.globoid",
            urlLoginCallback:
              "https://pegn.revistadigital.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://pegn.revistadigitalstg.globoi.com/login-callback.ghtml",
          },
        });
      (!(async function () {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const t = parseFloat("0.01"),
          o = Boolean((E || G).getClient());
        if (!o && Math.random() >= t) return;
        const i = (function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 0.15;
          const o = parseFloat("1"),
            i = Math.min(1, o / t),
            a = "production";
          return (t) => ({
            tracesSampleRate: i,
            environment: a,
            integrations: (e) => [
              ...e.filter((e) => !dt.has(e.name)),
              t.browserTracingIntegration(),
            ],
            sampleRate: 0,
            initialScope: { tags: { brand: "revistas", environment: a } },
            ...e,
          });
        })(e, t);
        (!o &&
          (await (async function (e) {
            return E && E !== G
              ? E
              : B ||
                  ((B = K()
                    .then((t) => {
                      const o = "function" == typeof e ? e(t) : e || {},
                        i = o.beforeSendTransaction;
                      return (
                        t.init({
                          dsn: "https://c4e051698bad2b9294aeaec83607859e@sentry.globoi.com/1325",
                          ...o,
                          beforeSendTransaction: (e, t) => (
                            W(e, R),
                            (function (e, t) {
                              Z(e, t);
                            })(e, t),
                            i ? i(e, t) : e
                          ),
                        }),
                        (E = t),
                        (N = !0),
                        (function (e) {
                          for (; M.length; ) {
                            const t = M.shift();
                            try {
                              t(e);
                            } catch {}
                          }
                        })(t),
                        t
                      );
                    })
                    .catch(
                      (e) => (
                        console.warn("[Paywall] Sentry failed to load:", e),
                        (E = G),
                        (B = null),
                        (M.length = 0),
                        G
                      ),
                    )),
                  B);
          })(i)),
          await (async function (e) {
            if (z) return z;
            try {
              const t = S || (await K()),
                o = "function" == typeof e ? e(t) : e || {},
                i = o.beforeSendTransaction;
              x = i || null;
              const {
                tracesSampleRate: a,
                environment: n,
                initialScope: r,
                sampleRate: s,
              } = o;
              return (
                (z = new t.BrowserClient({
                  dsn: "https://ad832e7fde9cc8a6b99b3ba81c5b0d33@sentry.globoi.com/1370",
                  transport: t.makeFetchTransport,
                  stackParser: t.defaultStackParser,
                  tracesSampleRate: a,
                  environment: n,
                  sampleRate: s ?? 0,
                  integrations: [],
                  initialScope: r,
                  beforeSendTransaction: (e, t) => (W(e, $), i ? i(e, t) : e),
                })),
                (T = new t.Scope()),
                T.setClient(z),
                z.init(),
                z
              );
            } catch (e) {
              return (
                console.warn("[Paywall] Sentry Barramento failed to load:", e),
                (z = null),
                null
              );
            }
          })(i),
          V("brand", "revistas"));
      })(),
        document.addEventListener("blockForAds", () => {
          const e = performance.now(),
            t =
              ("undefined" != typeof window && window.nomeProdutoPiano) ||
              "unknown",
            o =
              ("undefined" != typeof window && window.tipoConteudoPiano) ||
              "unknown";
          queueMicrotask(() => {
            U((i) => {
              i.startNewTrace(() => {
                i.startSpan(
                  {
                    name: "Paywall_Display_Event",
                    op: "paywall.display",
                    forceTransaction: !0,
                  },
                  () => {
                    (i.setMeasurement("paywall_display_load", e, "millisecond"),
                      i.setTag("step", "paywall-display"),
                      i.setTag("journey_label", t),
                      i.setTag("tipo_conteudo", o),
                      ut(i));
                  },
                );
              });
            });
          });
        }),
        document.addEventListener(
          "mobiliario:display",
          (e) => {
            var t;
            const o = performance.now(),
              i =
                (null === (t = e.detail) || void 0 === t
                  ? void 0
                  : t.templateType) || "unknown";
            queueMicrotask(() => {
              U((e) => {
                e.startNewTrace(() => {
                  e.startSpan(
                    {
                      name: "Mobiliario_Display_Event",
                      op: "mobiliario.display",
                      forceTransaction: !0,
                    },
                    () => {
                      (e.setMeasurement(
                        "mobiliario_display_load",
                        o,
                        "millisecond",
                      ),
                        e.setTag("step", "mobiliario-display"),
                        e.setTag("mobiliario_type", i));
                    },
                  );
                });
              });
            });
          },
          { once: !0 },
        ),
        document.addEventListener(
          "clearForAds",
          (e) => {
            var t;
            const o = performance.now(),
              i =
                (null == e || null === (t = e.detail) || void 0 === t
                  ? void 0
                  : t.origem) || "decisao_piano",
              a =
                ("undefined" != typeof window && window.nomeProdutoPiano) ||
                "unknown",
              n =
                ("undefined" != typeof window && window.tipoConteudoPiano) ||
                "unknown";
            queueMicrotask(() => {
              U((e) => {
                e.startNewTrace(() => {
                  e.startSpan(
                    {
                      name: "Paywall_Clear_Event",
                      op: "paywall.clear",
                      forceTransaction: !0,
                    },
                    () => {
                      (e.setMeasurement("paywall_clear_load", o, "millisecond"),
                        e.setTag("step", "paywall-clear"),
                        e.setTag("liberacao_origem", i),
                        e.setTag("journey_label", a),
                        e.setTag("tipo_conteudo", n),
                        ut(e));
                    },
                  );
                });
              });
            });
          },
          { once: !0 },
        ),
        (function () {
          if ("undefined" == typeof MutationObserver || !document.body) return;
          const e = /buy\.(tinypass\.com|piano\.io)/;
          new MutationObserver((t, o) => {
            for (const n of t)
              for (const t of n.addedNodes) {
                var i, a;
                if (1 !== t.nodeType) continue;
                const n =
                  "IFRAME" === t.tagName
                    ? t
                    : null === (i = t.querySelector) || void 0 === i
                      ? void 0
                      : i.call(t, "iframe");
                if (!n || !e.test(n.src || "")) continue;
                o.disconnect();
                const r = performance.now(),
                  s =
                    (null === (a = n.closest("[id]")) || void 0 === a
                      ? void 0
                      : a.id) || "unknown";
                return void n.addEventListener(
                  "load",
                  () => {
                    const e = performance.now() - r;
                    queueMicrotask(() => {
                      U((t) => {
                        t.startNewTrace(() => {
                          t.startSpan(
                            {
                              name: "Piano_Iframe_Event",
                              op: "piano.iframe",
                              forceTransaction: !0,
                            },
                            () => {
                              (t.setMeasurement(
                                "piano_iframe_injected_at",
                                r,
                                "millisecond",
                              ),
                                t.setMeasurement(
                                  "piano_iframe_load",
                                  e,
                                  "millisecond",
                                ),
                                t.setTag("step", "piano-iframe"),
                                t.setTag("mobiliario_host", s));
                            },
                          );
                        });
                      });
                    });
                  },
                  { once: !0 },
                );
              }
          }).observe(document.body, { childList: !0, subtree: !0 });
        })(),
        "undefined" != typeof document &&
          document.addEventListener("paywall:barramento", (e) => {
            const t = (null == e ? void 0 : e.detail) || {};
            queueMicrotask(() => {
              if ("barramento" === t.kind) {
                t.phase && V("barramento_phase", String(t.phase));
                const e = (function (e) {
                  return null != e && e.outcome
                    ? String(e.outcome)
                    : "barramento" !== (null == e ? void 0 : e.kind)
                      ? null
                      : (function (e) {
                          let t =
                            arguments.length > 1 && void 0 !== arguments[1]
                              ? arguments[1]
                              : {};
                          const {
                            httpStatus: o = null,
                            clientFallback: i = !1,
                          } = t;
                          if (i)
                            return o && 200 !== o
                              ? "http_error"
                              : "network_error";
                          const a = String(
                            (null == e ? void 0 : e.motivo) || "",
                          ).toLowerCase();
                          return "contingencia" === a
                            ? "contingencia"
                            : "indisponivel" === a
                              ? "indisponivel_api"
                              : !1 === (null == e ? void 0 : e.autorizado)
                                ? "denied"
                                : !0 === (null == e ? void 0 : e.autorizado)
                                  ? "ok"
                                  : "unknown";
                        })(
                          { autorizado: e.autorizado, motivo: e.motivo },
                          {
                            httpStatus: e.httpStatus ?? null,
                            clientFallback: !!e.clientFallback,
                          },
                        );
                })(t);
                return (
                  e && V("barramento_outcome", e),
                  t.motivo &&
                    V("barramento_motivo", String(t.motivo).toLowerCase()),
                  t.motivoAutorizado &&
                    V(
                      "barramento_motivo_autorizado",
                      String(t.motivoAutorizado).toLowerCase(),
                    ),
                  void (
                    "number" == typeof t.durationMs &&
                    Q("barramento_post_ms", t.durationMs, "millisecond")
                  )
                );
              }
              "payment" === t.kind &&
                (t.outcome && V("payment_outcome", String(t.outcome)),
                t.situacaoPagamento &&
                  V(
                    "situacao_pagamento",
                    String(t.situacaoPagamento).toLowerCase(),
                  ));
            });
          }),
        (function () {
          try {
            if (
              "undefined" == typeof performance ||
              !performance.getEntriesByType
            )
              return;
            const e = performance.getEntriesByType("resource"),
              t = {};
            let o = 0,
              i = !1;
            for (const [a, n] of gt) {
              const r = e.find((e) => n.test(e.name));
              ((t[a] = mt(r)),
                r &&
                  (r.transferSize > 0 || r.decodedBodySize > 0) &&
                  ((i = !0), (o += r.transferSize)));
            }
            (V(
              "main_cached",
              "cached" === t.main
                ? "true"
                : "unknown" === t.main || "absent" === t.main
                  ? "unknown"
                  : "false",
            ),
              V(
                "stub_304",
                "revalidated" === t.stub
                  ? "true"
                  : "unknown" === t.stub || "absent" === t.stub
                    ? "unknown"
                    : "false",
              ),
              i &&
                Q(
                  "assets_transfer_kb",
                  parseFloat((o / 1024).toFixed(2)),
                  "none",
                ));
          } catch {}
        })(),
        (function (e) {
          try {
            if ("undefined" == typeof document) return;
            if (
              ((function (e) {
                if ((xe.clear(), (ze = null), !e)) return;
                const { valid: t, errors: o } = (function (e) {
                  const t = { valid: !0, errors: [], warnings: [] };
                  if (!r(e, "monitoringPaywallCircumvention", t.errors))
                    return ((t.valid = !1), t);
                  if (
                    ("boolean" != typeof e.enabled &&
                      i(
                        t.errors,
                        "monitoringPaywallCircumvention.enabled must be a boolean",
                      ),
                    r(
                      e.detectors,
                      "monitoringPaywallCircumvention.detectors",
                      t.errors,
                    ))
                  )
                    for (const o of Ee) {
                      const a = `monitoringPaywallCircumvention.detectors.${o}`,
                        n = e.detectors[o];
                      if (!r(n, a, t.errors)) continue;
                      "boolean" != typeof n.enabled &&
                        i(t.errors, `${a}.enabled must be a boolean`);
                      const s = n.sampleRate;
                      void 0 !== s &&
                        ("number" != typeof s ||
                          !Number.isFinite(s) ||
                          s < 0 ||
                          s > 1) &&
                        i(
                          t.errors,
                          `${a}.sampleRate must be a number between 0 and 1`,
                        );
                    }
                  return ((t.valid = 0 === t.errors.length), t);
                })(e);
                t
                  ? (ze = e)
                  : je(
                      "config inválida, monitoringPaywallCircumvention desligada",
                      o.join("; "),
                    );
              })(e),
              !De())
            )
              return;
            (Be("piano_load_failure") &&
              document.addEventListener("paywall:piano-failure", (e) => {
                const { etapa: t, message: o } =
                  (null == e ? void 0 : e.detail) || {};
                ["script", "decisao"].includes(t)
                  ? (console.warn(
                      "[Paywall] MonitoringPaywallCircumvention: piano load failure",
                      { etapa: t, message: o },
                    ),
                    Me("piano_load_failure", {
                      etapa: t,
                      error_message: pt(o),
                    }))
                  : console.warn(
                      "[Paywall] MonitoringPaywallCircumvention: etapa inválida em paywall:piano-failure",
                    );
              }),
              Be("adblock_detected") &&
                document.addEventListener(
                  "blockForAds",
                  () => {
                    "true" === Ve.Ay.getCookie("__adblocker") &&
                      (console.warn(
                        "[Paywall] MonitoringPaywallCircumvention: adblock detected",
                      ),
                      Me("adblock_detected"));
                  },
                  { once: !0 },
                ),
              (function () {
                if (!Be("bot_ua_mismatch_suspected")) return;
                let e = null;
                document.addEventListener(
                  "clearForAds",
                  (t) => {
                    var o;
                    if (
                      "decisao_piano" ===
                        (null == t || null === (o = t.detail) || void 0 === o
                          ? void 0
                          : o.origem) &&
                      Se.A.isConteudoExclusivo() &&
                      Se.A.isOrigemBuscador()
                    ) {
                      if (null === e) {
                        const t =
                          (null === (i = ze) ||
                          void 0 === i ||
                          null === (i = i.detectors) ||
                          void 0 === i ||
                          null === (i = i.bot_ua_mismatch_suspected) ||
                          void 0 === i
                            ? void 0
                            : i.sampleRate) ?? 1;
                        e = t >= 1 || Math.random() < t;
                      }
                      var i;
                      e &&
                        (console.warn(
                          "[Paywall] MonitoringPaywallCircumvention: bot UA mismatch suspected",
                        ),
                        Me("bot_ua_mismatch_suspected", {
                          user_agent_raw: navigator.userAgent,
                          bot_family: bt(navigator.userAgent),
                        }));
                    }
                  },
                  { once: !0 },
                );
              })(),
              Be("barrier_removed") &&
                document.addEventListener(
                  "blockForAds",
                  () => {
                    !(function (e) {
                      const t = () => {
                        const { barrier: e, iframe: t } = ht();
                        return t ? { barrier: e, iframe: t } : null;
                      };
                      if (t()) return void e();
                      if (
                        "undefined" == typeof MutationObserver ||
                        !document.body
                      )
                        return;
                      const o = new MutationObserver(() => {
                          t() && (o.disconnect(), clearTimeout(i), e());
                        }),
                        i = setTimeout(() => o.disconnect(), 2e4);
                      o.observe(document.body, { childList: !0, subtree: !0 });
                    })(() => {
                      setTimeout(() => {
                        null === vt() &&
                          (function () {
                            let e = !1,
                              t = null;
                            const o = window.scrollY,
                              i = (t) => {
                                e ||
                                  ((e = !0),
                                  window.removeEventListener("scroll", a),
                                  clearInterval(n),
                                  console.warn(
                                    "[Paywall] MonitoringPaywallCircumvention: barrier removed",
                                    { alteracao: t },
                                  ),
                                  Me("barrier_removed", { alteracao: t }));
                              };
                            function a() {
                              Math.abs(window.scrollY - o) > 150 &&
                                null === vt() &&
                                i("scroll_livre");
                            }
                            const n = setInterval(() => {
                              const e = vt();
                              e
                                ? (t ?? (t = Date.now()),
                                  Date.now() - t >= 4e3 && i(e))
                                : (t = null);
                            }, 1e3);
                            window.addEventListener("scroll", a, {
                              passive: !0,
                            });
                          })();
                      }, 3e3);
                    });
                  },
                  { once: !0 },
                ));
          } catch (e) {
            console.warn(
              "[Paywall] MonitoringPaywallCircumvention: falha ao armar detectores",
              e,
            );
          }
        })(Lt.monitoringPaywallCircumvention));
      const St = "revistas";
      if (!St) throw new Error("BRAND environment variable is required");
      const Et =
          String(St)
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9_-]/g, "")
            .slice(0, 32) || "unknown",
        zt = wt[`${St}BaseConfig`];
      if (!zt) throw new Error(`Failed to load base config for brand: ${St}`);
      const Tt = new (class {
          constructor() {
            var e, t, o, i, a, n, r, s, l, c, d, u, g;
            let m =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {};
            ((this.config = {
              paywall: {
                templateType:
                  (null === (e = m.paywallCustomizations) || void 0 === e
                    ? void 0
                    : e.customTemplate) || "default",
                showNewsletter:
                  (null === (t = m.paywallCustomizations) || void 0 === t
                    ? void 0
                    : t.showNewsletter) || !1,
                maxFreeArticles:
                  (null === (o = m.paywallCustomizations) || void 0 === o
                    ? void 0
                    : o.maxFreeArticles) || 3,
                messages:
                  (null === (i = m.paywallCustomizations) || void 0 === i
                    ? void 0
                    : i.messages) || {},
              },
              auth: {
                providers: (null === (a = m.authCustomizations) || void 0 === a
                  ? void 0
                  : a.authProviders) || ["globoid"],
                loginTimeout:
                  (null === (n = m.authCustomizations) || void 0 === n
                    ? void 0
                    : n.loginTimeout) || 5e3,
                enableSocialLogin:
                  (null === (r = m.authCustomizations) || void 0 === r
                    ? void 0
                    : r.enableSocialLogin) || !1,
                loginFlow:
                  (null === (s = m.authCustomizations) || void 0 === s
                    ? void 0
                    : s.loginFlow) || "default",
              },
              integration: {
                features:
                  (null === (l = m.integrationCustomizations) || void 0 === l
                    ? void 0
                    : l.features) || {},
                enableLegacyAPI:
                  (null === (c = m.integrationCustomizations) || void 0 === c
                    ? void 0
                    : c.enableLegacyAPI) || !1,
                customAnalytics:
                  (null === (d = m.integrationCustomizations) || void 0 === d
                    ? void 0
                    : d.customAnalytics) || null,
              },
            }),
              (this.hooks = {
                onInit: m.onInit || (async () => {}),
                customizePianoConfig: m.customizePianoConfig || ((e) => e),
                onPaywallShow: m.onPaywallShow || (() => {}),
                onLoginSuccess:
                  (null === (u = m.authCustomizations) || void 0 === u
                    ? void 0
                    : u.onLoginSuccess) || (() => {}),
                onLoginError:
                  (null === (g = m.authCustomizations) || void 0 === g
                    ? void 0
                    : g.onLoginError) || (() => {}),
              }),
              (this.utils = m.utils || {}),
              (this._raw = m));
          }
          validate() {
            const e = [],
              t = ["default", "premium", "minimal"];
            t.includes(this.config.paywall.templateType) ||
              e.push(
                `Invalid templateType: "${this.config.paywall.templateType}". Valid: ${t.join(", ")}`,
              );
            const o = ["globoid", "google", "facebook"];
            return (
              this.config.auth.providers.forEach((t) => {
                o.includes(t) ||
                  e.push(
                    `Invalid auth provider: "${t}". Valid: ${o.join(", ")}`,
                  );
              }),
              ("number" != typeof this.config.paywall.maxFreeArticles ||
                this.config.paywall.maxFreeArticles < 0) &&
                e.push(
                  `maxFreeArticles must be a positive number, got: ${this.config.paywall.maxFreeArticles}`,
                ),
              ("number" != typeof this.config.auth.loginTimeout ||
                this.config.auth.loginTimeout < 1e3) &&
                e.push(
                  `loginTimeout must be >= 1000ms, got: ${this.config.auth.loginTimeout}`,
                ),
              Object.entries(this.hooks).forEach((t) => {
                let [o, i] = t;
                "function" != typeof i &&
                  e.push(`Hook "${o}" must be a function, got: ${typeof i}`);
              }),
              { valid: 0 === e.length, errors: e }
            );
          }
          getSummary() {
            return {
              paywall: {
                templateType: this.config.paywall.templateType,
                showNewsletter: this.config.paywall.showNewsletter,
                maxFreeArticles: this.config.paywall.maxFreeArticles,
                hasMessages:
                  Object.keys(this.config.paywall.messages).length > 0,
              },
              auth: {
                providers: this.config.auth.providers,
                enableSocialLogin: this.config.auth.enableSocialLogin,
              },
              hooks: {
                onInit: "function" == typeof this.hooks.onInit,
                customizePianoConfig:
                  "function" == typeof this.hooks.customizePianoConfig,
                onPaywallShow: "function" == typeof this.hooks.onPaywallShow,
              },
            };
          }
        })(Pt),
        xt = Tt.validate();
      xt.valid ||
        Ve.Ay.consoleError(`[${Et}] Invalid customizations:`, xt.errors);
      const {
          pianoAid: jt,
          isSandbox: Dt,
          pianoScriptUrl: Bt,
        } = (0, yt.Qy)(zt),
        Ft = new (class {
          constructor(e) {
            (this.validate(e), Object.assign(this, e));
          }
          validate(e) {
            const t = ["name", "displayName", "piano", "api", "urls"];
            for (const o of t)
              if (!e[o]) throw new Error(`BrandConfig: ${o} is required`);
            if (e.multiTenant && !e.tenants)
              throw new Error(
                "BrandConfig: tenants required when multiTenant = true",
              );
            if (!e.piano.aid)
              throw new Error("BrandConfig: piano.aid is required");
            if (!e.piano.scriptUrl)
              throw new Error("BrandConfig: piano.scriptUrl is required");
            if (!e.piano.endpoint)
              throw new Error("BrandConfig: piano.endpoint is required");
            if (!e.api.relacionamento)
              throw new Error("BrandConfig: api.relacionamento is required");
          }
          isMultiTenant() {
            return !0 === this.multiTenant;
          }
          isValidTenant(e) {
            return this.isMultiTenant()
              ? this.tenants.includes(e)
              : e === this.name;
          }
        })({
          ...zt,
          piano: {
            aid: jt,
            sandbox: Dt,
            endpoint: "https://buy.piano.io/api/v3",
            scriptUrl: Bt,
          },
          api: {
            relacionamento: "https://api.infoglobo.com.br/relacionamento/v3",
            relacionamentoV4: "https://api.infoglobo.com.br/relacionamento/v4",
          },
          urls: { dominioPaywall: "https://assinatura.revistas.globo.com/" },
          customizations: Tt,
        });
      async function Nt() {
        try {
          const e = new ct(St, Lt).load();
          return await et.createAndInit(St, {
            ...Ft,
            products: Ot,
            brandDomainConfig: e,
          });
        } catch (e) {
          throw (
            Ve.Ay.consoleError("[PAYWALL] Failed to start paywall:", e),
            e
          );
        }
      }
      Nt();
    },
  },
]);
