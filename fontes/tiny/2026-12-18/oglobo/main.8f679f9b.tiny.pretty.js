"use strict";
(this.webpackChunkPaywallOglobo = this.webpackChunkPaywallOglobo || []).push([
  [792],
  {
    578: (e, o, t) => {
      function n(e, o) {
        e.push(o);
      }
      function i(e, o) {
        e.push(o);
      }
      function r(e, o, t) {
        return (
          !("string" != typeof e || !e.trim()) ||
          (n(t, `${o} must be a non-empty string`), !1)
        );
      }
      function a(e, o, t) {
        return (
          !(!e || "object" != typeof e || Array.isArray(e)) ||
          (n(t, `${o} must be a non-null object`), !1)
        );
      }
      (t.r(o), t.d(o, { default: () => eo, startPaywall: () => Mo }));
      const s = Object.freeze(["login", "barramentoBaseUrl"]);
      function l(e) {
        if (!e || "object" != typeof e || Array.isArray(e)) return [...s];
        const o = [];
        for (const t of s) {
          const n = e[t];
          ("string" == typeof n && n.trim()) || o.push(t);
        }
        return o;
      }
      const c = Object.freeze([
        ...s,
        "barramentoAutorizacaoPath",
        "barramentoSolicitacaoPath",
      ]);
      function d(e, o) {
        let t =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: i = !1 } = t,
          s = { valid: !0, errors: [], warnings: [] };
        if (!a(e, "auth", s.errors)) return ((s.valid = !1), s);
        (r(e.brand, "auth.brand", s.errors),
          o &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== o &&
            n(
              s.errors,
              `auth.brand "${e.brand}" must match expected brand "${o}"`,
            ));
        const d = e.endpoints;
        if (null == d)
          i && n(s.errors, "auth.endpoints is required in strict mode");
        else if (a(d, "auth.endpoints", s.errors)) {
          const e = Object.keys(d).length > 0;
          if (i) for (const e of c) r(d[e], `auth.endpoints.${e}`, s.errors);
          else if (e) {
            const e = l(d);
            e.length > 0 &&
              n(
                s.errors,
                `auth.endpoints must define non-empty strings for: ${e.join(", ")} (PWL-203)`,
              );
          }
          for (const [e, o] of Object.entries(d))
            null == o ||
              ("string" == typeof o && o.trim()) ||
              n(
                s.errors,
                `auth.endpoints.${e} must be a non-empty string when provided`,
              );
        }
        return ((s.valid = 0 === s.errors.length), s);
      }
      const u = Object.freeze(["mobiliarioOldLabelRotuloOnly"]);
      function m(e, o) {
        let t =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: s = !1 } = t,
          l = { valid: !0, errors: [], warnings: [] };
        if (!a(e, "metrics", l.errors)) return ((l.valid = !1), l);
        (r(e.brand, "metrics.brand", l.errors),
          o &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== o &&
            n(
              l.errors,
              `metrics.brand "${e.brand}" must match expected brand "${o}"`,
            ),
          void 0 === e.gaPrefix || null === e.gaPrefix
            ? n(
                l.errors,
                "metrics.gaPrefix must be defined (string, may be empty before defaults merge)",
              )
            : "string" != typeof e.gaPrefix
              ? n(l.errors, "metrics.gaPrefix must be a string")
              : s &&
                !e.gaPrefix.trim() &&
                ((e.ga &&
                  "object" == typeof e.ga &&
                  !0 === e.ga.mobiliarioOldLabelRotuloOnly) ||
                  n(
                    l.errors,
                    "metrics.gaPrefix must be a non-empty string in strict mode",
                  )));
        const c = e.ga;
        if (null == c) n(l.errors, "metrics.ga must be defined (object)");
        else if (a(c, "metrics.ga", l.errors)) {
          for (const e of u)
            void 0 !== c[e] &&
              "boolean" != typeof c[e] &&
              n(l.errors, `metrics.ga.${e} must be a boolean when provided`);
          for (const [e, o] of Object.entries(c))
            u.includes(e) ||
              null == o ||
              i(
                l.warnings,
                `metrics.ga.${e} is not a documented GA flag (unknown key)`,
              );
        }
        const d = e.gaPrefixOverrides;
        if (null == d)
          n(l.errors, "metrics.gaPrefixOverrides must be defined (object)");
        else if (a(d, "metrics.gaPrefixOverrides", l.errors))
          for (const [e, o] of Object.entries(d))
            ("string" == typeof o && o.trim()) ||
              n(
                l.errors,
                `metrics.gaPrefixOverrides["${e}"] must be a non-empty string`,
              );
        const m = e.hostnameSlugFallbacks;
        return (
          null == m
            ? n(
                l.errors,
                "metrics.hostnameSlugFallbacks must be defined (array)",
              )
            : Array.isArray(m)
              ? m.forEach((e, o) => {
                  e && "object" == typeof e && !Array.isArray(e)
                    ? (r(
                        e.match,
                        `metrics.hostnameSlugFallbacks[${o}].match`,
                        l.errors,
                      ),
                      r(
                        e.slug,
                        `metrics.hostnameSlugFallbacks[${o}].slug`,
                        l.errors,
                      ))
                    : n(
                        l.errors,
                        `metrics.hostnameSlugFallbacks[${o}] must be a plain object`,
                      );
                })
              : n(l.errors, "metrics.hostnameSlugFallbacks must be an array"),
          (l.valid = 0 === l.errors.length),
          l
        );
      }
      const g = {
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
        p = Object.freeze(Object.keys(g)),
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
      function h(e, o) {
        let t =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const { strict: s = !1 } = t,
          l = { valid: !0, errors: [], warnings: [] };
        if (!a(e, "layout", l.errors)) return ((l.valid = !1), l);
        (r(e.brand, "layout.brand", l.errors),
          o &&
            "string" == typeof e.brand &&
            e.brand.trim() &&
            e.brand !== o &&
            n(
              l.errors,
              `layout.brand "${e.brand}" must match expected brand "${o}"`,
            ));
        const c = e.mobiliario;
        if (null == c)
          n(l.errors, "layout.mobiliario must be defined (object)");
        else if (a(c, "layout.mobiliario", l.errors)) {
          for (const e of Object.keys(c))
            p.includes(e) ||
              i(
                l.warnings,
                `layout.mobiliario.${e} is not a documented mobiliario key (unknown key)`,
              );
          if (s)
            for (const e of b) {
              null == c[e] &&
                n(
                  l.errors,
                  `layout.mobiliario.${e} is required in strict mode`,
                );
            }
          if (
            void 0 !== c.botaoWidthCssByBrand &&
            null !== c.botaoWidthCssByBrand &&
            a(
              c.botaoWidthCssByBrand,
              "layout.mobiliario.botaoWidthCssByBrand",
              l.errors,
            )
          )
            for (const [e, o] of Object.entries(c.botaoWidthCssByBrand))
              ("string" == typeof o && o.trim()) ||
                n(
                  l.errors,
                  `layout.mobiliario.botaoWidthCssByBrand["${e}"] must be a non-empty string`,
                );
          for (const e of f) {
            const o = c[e];
            null != o &&
              "number" != typeof o &&
              n(
                l.errors,
                `layout.mobiliario.${e} must be a number when provided`,
              );
          }
          for (const [e, o] of Object.entries(c))
            f.includes(e) ||
              "botaoWidthCssByBrand" === e ||
              (null != o &&
                "string" != typeof o &&
                "number" != typeof o &&
                n(
                  l.errors,
                  `layout.mobiliario.${e} must be a string or number when provided`,
                ));
        }
        return ((l.valid = 0 === l.errors.length), l);
      }
      const y = Object.freeze(["id"]),
        w = Object.freeze(["clientId"]),
        v = Object.freeze([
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
        A = Object.freeze([...y, ...w, ...v, ..._, "productGroup"]);
      function C(e, o) {
        const t = (function (e, o) {
          let t =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const { strict: s = !1 } = t,
            l = { valid: !0, errors: [], warnings: [] };
          if (
            (null != o &&
              "string" != typeof o &&
              n(l.errors, "expected brand slug must be a string when provided"),
            !a(e, "products", l.errors))
          )
            return ((l.valid = !1), l);
          const c = Object.keys(e);
          0 === c.length &&
            n(l.errors, "products must define at least one product entry");
          for (const o of c) {
            if ("string" != typeof o || !o.trim()) {
              n(l.errors, "products keys must be non-empty slugs");
              continue;
            }
            const t = e[o],
              c = `products["${o}"]`;
            if (a(t, c, l.errors)) {
              for (const e of Object.keys(t))
                A.includes(e) ||
                  i(
                    l.warnings,
                    `${c}.${e} is not a documented ProductConfig key (unknown key)`,
                  );
              if (
                (r(t.id, `${c}.id`, l.errors),
                void 0 === t.clientId || null === t.clientId
                  ? i(l.warnings, `${c}.clientId is recommended (missing)`)
                  : "string" != typeof t.clientId
                    ? n(
                        l.errors,
                        `${c}.clientId must be a string when provided`,
                      )
                    : t.clientId.trim() ||
                      i(
                        l.warnings,
                        `${c}.clientId should be a non-empty string when provided`,
                      ),
                void 0 !== t.name && null !== t.name)
              )
                if ("string" != typeof t.name)
                  n(l.errors, `${c}.name must be a string when provided`);
                else {
                  const e = t.name.trim();
                  if (e && e !== o) {
                    const e = `${c}.name "${t.name}" must match map key "${o}"`;
                    s ? n(l.errors, e) : i(l.warnings, e);
                  }
                }
              for (const e of v) {
                if ("name" === e) continue;
                const o = t[e];
                null != o &&
                  "string" != typeof o &&
                  n(l.errors, `${c}.${e} must be a string when provided`);
              }
              void 0 !== t.productGroup &&
                null !== t.productGroup &&
                "string" != typeof t.productGroup &&
                n(l.errors, `${c}.productGroup must be a string when provided`);
              for (const e of _) {
                const o = t[e];
                null != o &&
                  "" !== o &&
                  "boolean" != typeof o &&
                  n(l.errors, `${c}.${e} must be a boolean when provided`);
              }
            }
          }
          return ((l.valid = 0 === l.errors.length), l);
        })(
          o,
          e,
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        );
        if (!t.valid)
          throw new Error(
            `ProductsMap validation failed: ${t.errors.join("; ")}`,
          );
        return t;
      }
      function P(e, o) {
        let t =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const i = { valid: !0, errors: [], warnings: [] };
        if (
          ((e && "string" == typeof e) ||
            n(i.errors, "expected brand slug must be a non-empty string"),
          !o || "object" != typeof o || Array.isArray(o))
        )
          return (
            (i.valid = !1),
            i.errors.unshift(
              "BrandDomainConfig validation failed: bundle must be a non-null object" +
                (i.errors.length ? `; ${i.errors.join("; ")}` : ""),
            ),
            i
          );
        (r(o.brand, "bundle.brand", i.errors),
          e &&
            "string" == typeof o.brand &&
            o.brand.trim() &&
            o.brand !== e &&
            n(
              i.errors,
              `bundle.brand "${o.brand}" must match expected brand "${e}"`,
            ));
        const s = [d(o.auth, e, t), m(o.metrics, e, t), h(o.layout, e, t)];
        void 0 !== o.segmentation &&
          null !== o.segmentation &&
          s.push(
            (function (e, o) {
              let t =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : {};
              const { strict: i = !1 } = t,
                s = { valid: !0, errors: [], warnings: [] };
              if (!a(e, "segmentation", s.errors)) return ((s.valid = !1), s);
              (r(e.brand, "segmentation.brand", s.errors),
                o &&
                  "string" == typeof e.brand &&
                  e.brand.trim() &&
                  e.brand !== o &&
                  n(
                    s.errors,
                    `segmentation.brand "${e.brand}" must match expected brand "${o}"`,
                  ));
              const l = e.portals;
              null == l
                ? i &&
                  n(s.errors, "segmentation.portals is required in strict mode")
                : Array.isArray(l)
                  ? i && 0 === l.length
                    ? n(
                        s.errors,
                        "segmentation.portals must be a non-empty array in strict mode",
                      )
                    : l.forEach((e, o) => {
                        ("string" == typeof e && e.trim()) ||
                          n(
                            s.errors,
                            `segmentation.portals[${o}] must be a non-empty string`,
                          );
                      })
                  : n(s.errors, "segmentation.portals must be an array");
              const c = e.endpoints;
              if (null != c) {
                if (a(c, "segmentation.endpoints", s.errors))
                  if (i)
                    (r(
                      c.baseJonDefault,
                      "segmentation.endpoints.baseJonDefault",
                      s.errors,
                    ),
                      r(
                        c.baseJonValor,
                        "segmentation.endpoints.baseJonValor",
                        s.errors,
                      ));
                  else
                    for (const [e, o] of Object.entries(c))
                      null == o ||
                        ("string" == typeof o && o.trim()) ||
                        n(
                          s.errors,
                          `segmentation.endpoints.${e} must be a non-empty string when provided`,
                        );
              } else
                i &&
                  n(
                    s.errors,
                    "segmentation.endpoints is required in strict mode",
                  );
              const d = e.exSubscriberPermutiveIdsByProduct;
              if (
                null != d &&
                a(d, "segmentation.exSubscriberPermutiveIdsByProduct", s.errors)
              )
                for (const [e, o] of Object.entries(d)) {
                  if ("string" != typeof e || !e.trim()) {
                    n(
                      s.errors,
                      "segmentation.exSubscriberPermutiveIdsByProduct keys must be non-empty strings",
                    );
                    break;
                  }
                  (Array.isArray(o) &&
                    !o.some((e) => "string" != typeof e || !e.trim())) ||
                    n(
                      s.errors,
                      `segmentation.exSubscriberPermutiveIdsByProduct["${e}"] must be a non-empty string array`,
                    );
                }
              return ((s.valid = 0 === s.errors.length), s);
            })(o.segmentation, e, t),
          );
        const l = (function () {
          for (var e = arguments.length, o = new Array(e), t = 0; t < e; t++)
            o[t] = arguments[t];
          return o.reduce(
            (e, o) => {
              return (
                (t = e),
                (n = o).errors.length &&
                  (t.errors.push(...n.errors), (t.valid = !1)),
                n.warnings.length && t.warnings.push(...n.warnings),
                t
              );
              var t, n;
            },
            { valid: !0, errors: [], warnings: [] },
          );
        })(i, ...s);
        return ((l.valid = 0 === l.errors.length), l);
      }
      const k = new Set(["barramento_post_ms"]),
        S = new Set([
          "barramento_phase",
          "barramento_outcome",
          "barramento_motivo",
          "barramento_motivo_autorizado",
          "payment_outcome",
        ]),
        I = new Set(["user_case", "produto", "brand", "situacao_pagamento"]);
      function O(e, o) {
        return "measurement" === e
          ? k.has(o)
            ? "barramento"
            : "main"
          : S.has(o)
            ? "barramento"
            : I.has(o)
              ? "both"
              : "main";
      }
      let E = null,
        L = null,
        x = null,
        z = null,
        T = null,
        j = !1,
        N = null,
        D = null,
        B = null,
        F = !1;
      const M = [],
        R = { measurements: {}, tags: {} },
        $ = { measurements: {}, tags: {} },
        G = { end: () => {} },
        U = {
          setTag: () => {},
          setMeasurement: () => {},
          startSpan: (e, o) => ("function" == typeof o ? o(G) : null),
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
      function V(e) {
        if (L !== U)
          if (F && L)
            try {
              e(L);
            } catch {}
          else M.push(e);
      }
      function q(e, o) {
        const t = {
          value: o,
          unit:
            arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : "millisecond",
        };
        "barramento" === O("measurement", e)
          ? ($.measurements[e] = t)
          : (R.measurements[e] = t);
      }
      function W(e, o) {
        const t = O("tag", e);
        if ("both" === t) return ((R.tags[e] = o), void ($.tags[e] = o));
        "barramento" !== t ? (R.tags[e] = o) : ($.tags[e] = o);
      }
      function Y(e, o) {
        try {
          (Object.keys(o.measurements).length &&
            (e.measurements = { ...(e.measurements || {}), ...o.measurements }),
            Object.keys(o.tags).length &&
              (e.tags = { ...(e.tags || {}), ...o.tags }));
        } catch {}
        return e;
      }
      function Q(e) {
        if ("undefined" != typeof crypto && crypto.getRandomValues) {
          const o = new Uint8Array(e);
          return (
            crypto.getRandomValues(o),
            Array.from(o, (e) => e.toString(16).padStart(2, "0")).join("")
          );
        }
        return Math.random()
          .toString(16)
          .slice(2)
          .padEnd(2 * e, "0")
          .slice(0, 2 * e);
      }
      function Z(e) {
        let o =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var t;
        if (
          !j &&
          x &&
          z &&
          ((t = $),
          Object.keys(t.measurements).length > 0 ||
            Object.keys(t.tags).length > 0)
        )
          try {
            let t = (function (e) {
              var o;
              const t =
                  (null == e || null === (o = e.contexts) || void 0 === o
                    ? void 0
                    : o.trace) || {},
                n = Date.now() / 1e3;
              return {
                type: "transaction",
                transaction: "Barramento_Pageload",
                contexts: {
                  trace: {
                    op: "barramento.pageload",
                    trace_id: t.trace_id || Q(16),
                    span_id: t.span_id || Q(8),
                    sampled: !0,
                  },
                },
                tags: {},
                measurements: {},
                timestamp: (null == e ? void 0 : e.timestamp) ?? n,
                start_timestamp: (null == e ? void 0 : e.start_timestamp) ?? n,
              };
            })(e);
            if ((Y(t, $), T && ((t = T(t, o)), !t))) return;
            ("function" == typeof z.captureEvent
              ? z.captureEvent(t, o)
              : "function" == typeof x.captureEvent && x.captureEvent(t, o, z),
              (j = !0));
          } catch {}
      }
      function K() {
        return (
          N ||
          ((N = t
            .e(326)
            .then(t.bind(t, 598))
            .then((e) => ((E = e), e))
            .catch((e) => {
              throw (
                console.warn("[Paywall] Sentry failed to load:", e),
                (N = null),
                e
              );
            })),
          N)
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
      var H = t(388);
      const X = (e) => () => (localStorage.getItem("_pdfps") || []).includes(e),
        ee = X("146763"),
        oe = X("178484"),
        te = X("177927"),
        ne = X("163018"),
        ie = X("163016"),
        re = X("163015"),
        ae = X("164619"),
        se = X("142988"),
        le = X("142974"),
        ce = X("221228"),
        de = X("220821"),
        ue = X("127843"),
        me = X("177087"),
        ge = X("246480"),
        pe = X("246479"),
        be = X("128259"),
        fe = X("128733"),
        he = X("154252"),
        ye = X("131055"),
        we = X("238421"),
        ve = X("246180"),
        _e = X("283482"),
        Ae = X("283481"),
        Ce = X("283471"),
        Pe = X("290366"),
        ke = X("289968");
      function Se(e) {
        const o = {
          cohort_AssinanteGs: ee(),
          cohort_AssinanteOGImpresso: oe(),
          cohort_AssinanteVd: te(),
          cohort_AssinanteDd: ne(),
          cohort_AssinanteDdSemEntrega: ie(),
          cohort_AssinanteGd: re(),
          cohort_AssinanteOg: ae(),
          cohort_estado_mg: se(),
          cohort_estado_sp: le(),
          cohort_assinates_ve: ce(),
          cohort_interesse_vo: de(),
          cohort_genero_feminino: ue(),
          cohort_linkPresente: me(),
          cohort_ve_assinante_pgto_outros: ge(),
          cohort_ve_assinante_pgto_credito: pe(),
          cohort_eg_interesse_perfil_investidor: be(),
          cohort_eg_interesse_educacao_financeira: fe(),
          cohort_eg_interesse_investidor_terceirizado: he(),
          cohort_eg_interesse_mulheres_investidoras: ye(),
          cohort_ve_exassinante_impresso: we(),
          cohort_vo_cadastrado: ve(),
          cohort_gd_assinante_end_invalido: _e(),
          cohort_vd_assinante_end_invalido: Ae(),
          cohort_vo_assinante_end_invalido: Ce(),
          cohort_ve_cluster: Pe(),
          cohort_og_cluster: ke(),
        };
        if (o)
          for (const [t, n] of Object.entries(o)) e.setCustomVariable(t, n);
        return o;
      }
      var Ie = t(147);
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
      var Ee = t(475);
      const Le = Object.freeze([
        "piano_load_failure",
        "barrier_removed",
        "bot_ua_mismatch_suspected",
        "adblock_detected",
      ]);
      let xe = null,
        ze = null;
      const Te = new Set();
      function je(e, o) {
        console.warn(`[Paywall] MonitoringPaywallCircumvention: ${e}`, o ?? "");
      }
      function Ne() {
        var e;
        return (
          Oe.isEnabled("MONITORING_PAYWALL_CIRCUMVENTION") &&
          !0 === (null === (e = xe) || void 0 === e ? void 0 : e.enabled)
        );
      }
      function De(e) {
        var o;
        return (
          Le.includes(e) &&
          Ne() &&
          !0 ===
            (null === (o = xe.detectors[e]) || void 0 === o
              ? void 0
              : o.enabled)
        );
      }
      function Be(e) {
        try {
          return e();
        } catch {
          return;
        }
      }
      function Fe(e) {
        const o = {
          ...{ ...R.tags },
          ...{ ...$.tags },
          detector: e,
          paywall_circumvention: !0,
          brand: "oglobo",
          environment: "production",
          tipo_conteudo: Be(() => Ee.A.getTipoConteudoPiano()),
          conteudo_exclusivo: !!Be(() => Ee.A.isConteudoExclusivo()),
          buscador: !!Be(() => Ee.A.isOrigemBuscador()),
          "navigator.webdriver": Be(() => !0 === navigator.webdriver),
        };
        return (
          ze &&
            ((o.autorizado = ze.autorizado),
            (o.logado = ze.logado),
            (o.motivo = ze.motivo ? String(ze.motivo).toLowerCase() : void 0)),
          o
        );
      }
      function Me(e) {
        let o =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        try {
          return (
            !!De(e) &&
            !Te.has(e) &&
            (Te.add(e),
            (async function (e, o) {
              try {
                const t = await (B ||
                  ((B = K()
                    .then((e) => {
                      var o;
                      const t = new e.BrowserClient({
                          dsn: "https://1b31e6346058ab0b35bfd9cbeb19fa9f@sentry.globoi.com/1438",
                          transport: e.makeFetchTransport,
                          stackParser: e.defaultStackParser,
                          integrations: [
                            null === (o = e.httpContextIntegration) ||
                            void 0 === o
                              ? void 0
                              : o.call(e),
                          ].filter(Boolean),
                          sampleRate: 1,
                          tracesSampleRate: 0,
                          environment: "production",
                        }),
                        n = new e.Scope();
                      return (n.setClient(t), t.init(), n);
                    })
                    .catch(
                      (e) => (
                        console.warn(
                          "[Paywall] Sentry MonitoringPaywallCircumvention failed to load:",
                          e,
                        ),
                        (B = null),
                        null
                      ),
                    )),
                  B));
                return (
                  !!t &&
                  (t.captureEvent({
                    message: e,
                    level: "warning",
                    tags: o,
                    contexts: { culture: J() },
                    fingerprint: [e, o.etapa || o.alteracao || ""],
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
                const o = {};
                for (const [t, n] of Object.entries(e))
                  null != n && (o[t] = String(n));
                return o;
              })({ ...Fe(e), ...o }),
            ).catch((e) => je("falha no envio", e)),
            !0)
          );
        } catch (e) {
          return (je("falha ao reportar detector", e), !1);
        }
      }
      const Re = Object.freeze({ pianoIdUrl: "https://id.piano.io/" });
      var $e = t(947),
        Ge = t(499),
        Ue = t(93),
        Ve = t(130),
        qe = t(309),
        We = t(346),
        Ye = t(787),
        Qe = t(773),
        Ze = t(878);
      class Ke {
        constructor(e, o, t, n) {
          var i, r, a;
          if (
            ((this.brand = e),
            (this.config = o),
            (this.logger = t),
            (this.products = n),
            (this.productName = Ee.A.getNomeProduto()),
            (this.currentProduct = n[this.productName]),
            !this.currentProduct)
          )
            throw new Error(
              `Product ${this.productName} not found for brand ${e}`,
            );
          ((this.globoId = new qe.A(this.currentProduct)),
            W(
              "channel",
              this.productName.startsWith("edigital-")
                ? this.productName
                : "site",
            ),
            (this.customizations = o.customizations || {}),
            (this.paywallConfig =
              (null === (i = this.customizations.config) || void 0 === i
                ? void 0
                : i.paywall) || {}),
            (this.authConfig =
              (null === (r = this.customizations.config) || void 0 === r
                ? void 0
                : r.auth) || {}),
            (this.integrationConfig =
              (null === (a = this.customizations.config) || void 0 === a
                ? void 0
                : a.integration) || {}));
          const s = o.brandDomainConfig;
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
            this.user = new $e.A(We.Ay);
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
            this.pianoTemplate = new Ue.A(
              this.globoId,
              this.brand,
              Ye.A,
              We.Ay,
              Ge.A,
              this.brandDomainConfig.metrics ?? {},
              this.brandDomainConfig.layout ?? {},
            );
            const e = await this.getPianoConfig(),
              o = this.config.piano.scriptUrl || this.config.piano.endpoint;
            ((this.piano = new Ge.A(
              o,
              e,
              We.Ay,
              Qe.A,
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
                piano: o,
                helpers: t,
                ga: n,
                segmentationConfig: i,
                timeoutMs: r = 1e3,
              } = e;
              const a = (0, H.vR)();
              let s = null;
              return (
                a
                  ? ((s = await a.promise),
                    a.gated &&
                      (s = await (0, H.gP)({
                        piano: o,
                        helpers: t,
                        ga: n,
                        segmentationConfig: i,
                        timeoutMs: r,
                      })))
                  : (s = await (0, H.gP)({
                      piano: o,
                      helpers: t,
                      ga: n,
                      segmentationConfig: i,
                      timeoutMs: r,
                    })),
                { clustersData: s, cohorts: Se(o) }
              );
            })({
              piano: this.piano,
              helpers: We.Ay,
              ga: Ye.A,
              segmentationConfig: Ie.A,
            })
              .then((o) => {
                var t;
                const n = performance.now();
                return (
                  (this.lastClustersData =
                    (null == o ? void 0 : o.clustersData) ?? null),
                  q(
                    "segmentation_load",
                    (null === (t = (0, H.vR)()) || void 0 === t
                      ? void 0
                      : t.fetchDurationMs) ?? n - e,
                    "millisecond",
                  ),
                  o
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
            var o;
            const t =
                null === (o = this.userData) || void 0 === o
                  ? void 0
                  : o.product,
              n = !1,
              i = Boolean(null == t ? void 0 : t.initializeLib) || n;
            (performance.now(),
              await qe.A.waitForGloboIdClientMap(t, this.piano),
              performance.now(),
              q("globoid_clientmap_ready_at", performance.now(), "millisecond"),
              performance.now(),
              await qe.A.initializeGloboIdClient(t, i),
              performance.now(),
              q("user_module_load", performance.now() - e, "millisecond"));
          } catch (e) {
            return (
              W("globoid_wait_timeout", "true"),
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
            var o, t, n, i, r, a;
            let s;
            if ((0, Ve.l)()) {
              performance.now();
              const { default: e } = await (0, Ve.d)();
              ((this.auth = new e(
                this.userData,
                this.piano,
                We.Ay,
                Ye.A,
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
                ze = e || null;
              })(s),
              W("user_case", l),
              W(
                "barramento_cached",
                !0 === (null === (o = s) || void 0 === o ? void 0 : o.fromCache)
                  ? "true"
                  : "false",
              ),
              W(
                "motivo_autorizado",
                null === (t = s) || void 0 === t ? void 0 : t.motivo,
              ),
              null !== (n = s) &&
                void 0 !== n &&
                n.motivo &&
                W("barramento_motivo", String(s.motivo).toLowerCase()),
              null !== (i = s) &&
                void 0 !== i &&
                i.motivoAutorizado &&
                W(
                  "barramento_motivo_autorizado",
                  String(s.motivoAutorizado).toLowerCase(),
                ),
              null !== (r = s) &&
                void 0 !== r &&
                r.situacaoPagamento &&
                W(
                  "situacao_pagamento",
                  String(s.situacaoPagamento).toLowerCase(),
                ),
              W(
                "produto",
                (null === (a = window) || void 0 === a
                  ? void 0
                  : a.nomeProdutoPiano) || this.productName,
              ),
              q("islogged_load", performance.now() - e, "millisecond"),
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
          var e, o;
          (null === (e = We.Ay.deleteCookie) ||
            void 0 === e ||
            e.call(We.Ay, "_utp"),
            null === (o = We.Ay.deleteCookie) ||
              void 0 === o ||
              o.call(We.Ay, "_ash"));
          try {
            window.localStorage.getItem("_skz") &&
              window.localStorage.removeItem("_skz");
          } catch {}
          ((this.userData.utp = ""), (this.userData.ash = ""));
        }
        _pushUserContextToPiano(e, o) {
          const t = {
            logado: e,
            autorizado: o.autorizado,
            motivo: o.motivo,
            motivoAutorizado: o.motivoAutorizado,
            situacaoPagamento: o.situacaoPagamento,
          };
          Object.entries(t).forEach((e) => {
            let [o, t] = e;
            if (void 0 !== t) {
              var n, i;
              const e = "string" == typeof t ? t.toLowerCase() : t;
              null === (n = this.piano) ||
                void 0 === n ||
                null === (i = n.setCustomVariable) ||
                void 0 === i ||
                i.call(n, o, e);
            }
          });
        }
        async loadScriptPiano() {
          performance.now();
          try {
            const e = performance.now();
            await this.piano.loadScriptPiano();
            (q("tiny_load", performance.now() - e, "millisecond"),
              performance.now());
          } catch (e) {
            throw (
              this.logger.error("Failed to load Piano Script", { error: e }),
              e
            );
          }
        }
        async getPianoConfig() {
          var e, o, t;
          const {
              cleanUrl: n,
              encodedHref: i,
              referrer: r,
            } = this.getEffectiveLocationData(),
            a = await Ee.A.getGiftUrl(),
            s = {
              setCustomVariable: {
                emailNewswall: !!Ee.A.isEmailNewswall(),
                nomePlano: Ee.A.getNomePlano(),
                nomeProduto: Ee.A.getNomeProduto(),
                nomeEditoriaPiano: Ee.A.getNomeEditoria(),
                nomeSubeditoriaPiano: Ee.A.getNomeSubeditoriaPiano(),
                semPaywall: Ee.A.getSemPaywall(),
                giftUrl: a,
                conteudoExclusivo: !!Ee.A.isConteudoExclusivo(),
                currentUrl: i,
                referrer: r,
                buscador: !!Ee.A.isOrigemBuscador(),
                utm: "",
                campanha: "",
              },
              addHandler: {
                meterActive: Ee.A.callbackMeter,
                meterExpired: Ee.A.callbackMeterExpired,
                setResponseVariable:
                  null === (e = this.pianoTemplate) || void 0 === e
                    ? void 0
                    : e.callbackResponseVariable,
                checkoutCustomEvent:
                  null === (o = this.pianoTemplate) || void 0 === o
                    ? void 0
                    : o.callbackCheckoutCustomEvent.bind(this.pianoTemplate),
              },
              setTags: Ee.A.getTipoConteudoPiano(),
              setAid: this.config.piano.aid,
              setSandbox: this.config.piano.sandbox,
              setDebug: Ee.A.isDebug(),
              setPageURL: n,
              setZone: Ee.A.getNomeProduto(),
            };
          if (!s.setCustomVariable.buscador) {
            const { utm: e, campanha: o } =
              Ee.A.extraiParametrosCampanhaDaUrl();
            ((s.setCustomVariable.utm = e), (s.setCustomVariable.campanha = o));
          }
          return (
            Ee.A.isConteudoExclusivo() ||
              (s.setCustomVariable.publicacaoFechada =
                !!Ee.A.isPublicacaoFechada()),
            null !== (t = this.customizations.hooks) &&
            void 0 !== t &&
            t.customizePianoConfig
              ? this.customizations.hooks.customizePianoConfig(s)
              : s
          );
        }
        getEffectiveLocationData() {
          const { href: e, origin: o, pathname: t } = this.getSimulatedUrl(),
            n = this.getSimulatedReferrer();
          return {
            href: e,
            origin: o,
            pathname: t,
            cleanUrl: o + t,
            encodedHref: encodeURIComponent(e),
            referrer: n,
          };
        }
        getSimulatedUrl() {
          const e = this.getOverrideUrlRaw();
          if (e)
            try {
              return new URL(e);
            } catch (n) {
              var o, t;
              null === (o = this.logger) ||
                void 0 === o ||
                null === (t = o.warn) ||
                void 0 === t ||
                t.call(
                  o,
                  "Invalid __PAYWALL_OVERRIDE_URL provided, falling back to window.location",
                  { overrideRaw: e, error: n },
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
          const o = (function (e, o) {
              if (!Array.isArray(o) || 0 === o.length) return !1;
              const t = e || "";
              return o.some((e) => t.includes(e));
            })(
              localStorage.getItem("_pdfps") || "",
              (function (e, o) {
                const t =
                  null == e ? void 0 : e.exSubscriberPermutiveIdsByProduct;
                if (!t || "object" != typeof t || Array.isArray(t)) return [];
                const n = t[o];
                return Array.isArray(n)
                  ? n.filter((e) => "string" == typeof e && e.length > 0)
                  : [];
              })(Ie.A, this.productName),
            ),
            t = "EX" === this._getTpUserValue().toUpperCase(),
            n = (e.motivo || "").toLowerCase(),
            i = ["cancelado", "encerrado"].includes(n);
          return o || t || i;
        }
        _getTpUserValue() {
          var e, o, t, n;
          const i =
            null === (e = this.lastClustersData) || void 0 === e
              ? void 0
              : e.tpuser;
          if (null != i && "" !== i) return String(i);
          if (Array.isArray(window.tp))
            for (let e = window.tp.length - 1; e >= 0; e -= 1) {
              const o = window.tp[e];
              if (
                "setCustomVariable" === (null == o ? void 0 : o[0]) &&
                "tpuser" === o[1]
              )
                return null != o[2] ? String(o[2]) : "";
            }
          const r =
            null === (o = this.piano) ||
            void 0 === o ||
            null === (t = o.getCustomVariables) ||
            void 0 === t
              ? void 0
              : t.call(o);
          return null != (null == r ? void 0 : r.tpuser) && "" !== r.tpuser
            ? String(r.tpuser)
            : null !=
                  (null === (n = window.tp) ||
                  void 0 === n ||
                  null === (n = n.customVariables) ||
                  void 0 === n
                    ? void 0
                    : n.tpuser) && "" !== window.tp.customVariables.tpuser
              ? String(window.tp.customVariables.tpuser)
              : "";
        }
        _applyUtagEntitiesToPiano() {
          var e, o;
          null !== (e = this.piano) &&
            void 0 !== e &&
            e.setCustomVariable &&
            null !== (o = this.currentProduct) &&
            void 0 !== o &&
            o.sendUtagEntities &&
            (async function (e, o) {
              let t =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : "entidades";
              if (window.utag_data)
                try {
                  const o = await (function () {
                    let e =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : "entidades",
                      o =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : 2e3;
                    return new Promise((t) => {
                      const n = Date.now(),
                        i = () => {
                          var r;
                          const a =
                            null === (r = window.utag_data) || void 0 === r
                              ? void 0
                              : r[e];
                          return "string" == typeof a
                            ? t(a)
                            : Date.now() - n > o
                              ? t(null)
                              : void setTimeout(i, 100);
                        };
                      i();
                    });
                  })(t);
                  o &&
                    (function (e, o) {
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
                          var t, n;
                          (o.setCustomVariable(e, !0),
                            null === (t = window.tp) ||
                              void 0 === t ||
                              null === (n = t.push) ||
                              void 0 === n ||
                              n.call(t, ["setContentAuthor", e]));
                        });
                    })(o, e);
                } catch (e) {
                  null == o ||
                    o.warn("sendEntitiesToPiano: error processing entities", e);
                }
            })(this.piano, this.logger);
        }
        async applyExSubscriberContext() {
          let e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : this.lastAccessData;
          if (!e) return !1;
          const o = this._isExSubscriber(e);
          return (
            W("ex_subscriber", o ? "true" : "false"),
            this._applyExAssinanteCustomVariable(o),
            o
          );
        }
        _applyExAssinanteCustomVariable(e) {
          var o;
          null !== (o = this.piano) &&
            void 0 !== o &&
            o.setCustomVariable &&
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
            var o;
            const t = this.initGloboIdLib();
            (await this.initUsersModule(),
              await this.initPianoModule(),
              this.startSegmentation(),
              (0, Ze.U)(),
              await this.initAuthModule(),
              this._dispatchUserInfoLoadedEvent(),
              await Promise.all([t, this.waitForSegmentation()]),
              await this.applySegmentationContext(),
              "undefined" != typeof window &&
                null !== (o = window.glb) &&
                void 0 !== o &&
                o.globoIdClientMap &&
                this.piano.setCustomVariable("GloboIdTrue", !0),
              await this.loadScriptPiano());
            const n = performance.now() - e;
            q("script_total_load", n, "millisecond");
            try {
              const e =
                "undefined" != typeof __TINY_BUNDLE_SIZE_KB__
                  ? __TINY_BUNDLE_SIZE_KB__
                  : 0;
              e > 0 && q("tiny_bundle_size_kb", e, "none");
              const o =
                "undefined" != typeof __TINY_ENTRY_SIZE_KB__
                  ? __TINY_ENTRY_SIZE_KB__
                  : 0;
              o > 0 && q("tiny_entry_size_kb", o, "none");
            } catch {
              this.logger.warn("initSequential: failed to capture bundle size");
            }
            this.logger.info("Sequential initialization complete", {
              duration: n,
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
        constructor(e, o) {
          ((this.paywall = e),
            (this.logger = o),
            (this.startTime = performance.now()));
        }
        async init() {
          this.logger.info("ModuleOrchestrator: starting initialization");
          try {
            (await this.phase1_IndependentModules(),
              await this.phase2_DependentModules(),
              await this.phase3_FinalLoad());
            const e = performance.now() - this.startTime;
            q("script_total_load", e, "millisecond");
            try {
              const e =
                "undefined" != typeof __TINY_BUNDLE_SIZE_KB__
                  ? __TINY_BUNDLE_SIZE_KB__
                  : 0;
              e > 0 &&
                (q("tiny_bundle_size_kb", e, "none"),
                this.logger.info("ModuleOrchestrator: bundle size captured", {
                  sizeKb: e,
                }));
              const o =
                "undefined" != typeof __TINY_ENTRY_SIZE_KB__
                  ? __TINY_ENTRY_SIZE_KB__
                  : 0;
              o > 0 && q("tiny_entry_size_kb", o, "none");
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
      var He = t(829);
      class Xe {
        constructor(e) {
          let o =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ((this.brand = e),
            (this.env = "production"),
            (this.correlationId = o.correlationId || (0, He.A)()),
            (this.product = o.product || "unknown"),
            (this.enableDebug = "development" === this.env));
        }
        _format(e, o) {
          let t =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          return {
            timestamp: new Date().toISOString(),
            level: e,
            brand: this.brand,
            product: this.product,
            env: this.env,
            correlationId: this.correlationId,
            message: o,
            ...t,
          };
        }
        debug(e) {
          let o =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          this.enableDebug && this._format("DEBUG", e, o);
        }
        info(e) {
          let o =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const t = this._format("INFO", e, o);
          We.Ay.console("[PAYWALL]", JSON.stringify(t));
        }
        warn(e) {
          let o =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const t = this._format("WARN", e, o);
          We.Ay.consoleError("[PAYWALL]", JSON.stringify(t));
        }
        error(e) {
          let o =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const t = this._format("ERROR", e, o);
          We.Ay.consoleError("[PAYWALL]", JSON.stringify(t));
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
      class eo {
        static async createAndInit(e, o) {
          const t = new Xe(e);
          try {
            var n;
            if (!o)
              throw new Error(
                `PaywallFactory: config is required for brand ${e}`,
              );
            if (!o.products)
              throw new Error(
                `PaywallFactory: products are required for brand ${e}`,
              );
            const i = !0;
            if (
              (C(e, o.products, { strict: i }).warnings.length,
              !o.brandDomainConfig || "object" != typeof o.brandDomainConfig)
            )
              throw new Error(
                `PaywallFactory: brandDomainConfig is required for brand ${e}`,
              );
            const r = (function (e) {
                if (!e || "object" != typeof e) return { valid: !1 };
                const o = e.auth || {},
                  t = e.metrics || {},
                  n = e.layout || {},
                  i = e.segmentation || {},
                  r = l(o.endpoints);
                return {
                  valid: !0,
                  bundleBrand: e.brand,
                  auth: {
                    fieldKeys: Object.keys(o).filter((e) => "endpoints" !== e),
                    endpointKeys:
                      o.endpoints && "object" == typeof o.endpoints
                        ? Object.keys(o.endpoints)
                        : [],
                    authEndpointsComplete: 0 === r.length,
                    missingAuthEndpointKeys: r,
                  },
                  metrics: {
                    fieldKeys: Object.keys(t).filter((e) => "ga" !== e),
                    gaPrefixSet:
                      "string" == typeof t.gaPrefix && t.gaPrefix.length > 0,
                    gaPrefixOverrideKeys:
                      t.gaPrefixOverrides &&
                      "object" == typeof t.gaPrefixOverrides
                        ? Object.keys(t.gaPrefixOverrides)
                        : [],
                    gaExtraKeys:
                      t.ga && "object" == typeof t.ga ? Object.keys(t.ga) : [],
                  },
                  layout: {
                    fieldKeys: Object.keys(n).filter((e) => "mobiliario" !== e),
                    mobiliarioKeys:
                      n.mobiliario && "object" == typeof n.mobiliario
                        ? Object.keys(n.mobiliario)
                        : [],
                  },
                  segmentation: {
                    present: Boolean(e.segmentation),
                    portalCount: Array.isArray(i.portals)
                      ? i.portals.length
                      : 0,
                    endpointKeys:
                      i.endpoints && "object" == typeof i.endpoints
                        ? Object.keys(i.endpoints)
                        : [],
                  },
                };
              })(o.brandDomainConfig),
              a = new Ke(e, o, t, o.products);
            if (
              ((t.product = a.productName),
              t.info("PaywallFactory: brand domain config ready", {
                brand: e,
                product: a.productName,
                domainBrand: o.brandDomainConfig.brand,
                domainSummary: r,
              }),
              Oe.isEnabled("PARALLEL_INIT"))
            ) {
              t.info("PaywallFactory: using parallel initialization");
              const e = new Je(a, t);
              await e.init();
            } else
              (t.info("PaywallFactory: using sequential initialization"),
                await a.initSequential());
            return (
              t.info("PaywallFactory: paywall initialized successfully"),
              null !== (n = o.customizations) &&
                void 0 !== n &&
                null !== (n = n.hooks) &&
                void 0 !== n &&
                n.onInit &&
                (await o.customizations.hooks.onInit(a)),
              "undefined" != typeof window &&
                ((window.__PAYWALL__ = a), (window.__PAYWALL_LOGGER__ = t)),
              a
            );
          } catch (e) {
            throw (
              t.error("PaywallFactory: failed to create paywall", { error: e }),
              e
            );
          }
        }
      }
      const oo = Object.freeze({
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
        to = Object.freeze({
          valor: Object.freeze([
            Object.freeze({ match: "valorinveste", slug: "valor-investe" }),
            Object.freeze({ match: "valorone", slug: "valor-one" }),
            Object.freeze({ match: "valor-one", slug: "valor-one" }),
            Object.freeze({ match: "pipelinevalor", slug: "pipelinevalor" }),
          ]),
          oglobo: Object.freeze([]),
          revistas: Object.freeze([]),
        });
      function no(e, o, t, n) {
        return "string" != typeof o || "" === o.trim()
          ? (n.push(t), e)
          : o.trim();
      }
      function io(e, o, t) {
        const n = oo[e] ?? null;
        if (!n) return { gaPrefix: o, gaPrefixOverrides: t, merged: !1 };
        const i = "" !== o ? o : n.gaPrefix,
          r = { ...(n.gaPrefixOverrides || {}), ...t },
          a =
            i !== o ||
            Object.keys(r).length !== Object.keys(t).length ||
            Object.entries(n.gaPrefixOverrides || {}).some((e) => {
              let [o, n] = e;
              return void 0 === t[o] && void 0 !== n;
            });
        return { gaPrefix: i, gaPrefixOverrides: a ? r : t, merged: a };
      }
      function ro(e, o) {
        const t = to[e] ?? [];
        return t.length
          ? null == o || (Array.isArray(o) && 0 === o.length)
            ? { hostnameSlugFallbacks: [...t], merged: !0 }
            : { hostnameSlugFallbacks: o, merged: !1 }
          : { hostnameSlugFallbacks: o ?? [], merged: !1 };
      }
      function ao(e, o) {
        if (!o || "object" != typeof o || Array.isArray(o))
          throw new Error(
            "applyBrandDomainFallbacks: bundle must be a non-null object",
          );
        const t = [],
          n = no(e, o.brand, "brand", t),
          i = (function (e, o, t) {
            if (!o || "object" != typeof o || Array.isArray(o))
              return (t.push("auth"), { brand: e, endpoints: {} });
            let n = o.endpoints;
            if (null == n) (t.push("auth.endpoints"), (n = {}));
            else if ("object" != typeof n || Array.isArray(n))
              throw new Error(
                "BrandDomainConfig: auth.endpoints must be a plain object when provided",
              );
            const i = no(e, o.brand, "auth.brand", t);
            return n === o.endpoints && i === o.brand
              ? o
              : { ...o, brand: i, endpoints: n };
          })(e, o.auth, t),
          r = (function (e, o, t) {
            if (!o || "object" != typeof o || Array.isArray(o)) {
              t.push("metrics");
              const o = io(e, "", {});
              o.merged && t.push("metrics.gaPrefixDefaults");
              const n = ro(e, void 0);
              return (
                n.merged && t.push("metrics.hostnameSlugDefaults"),
                {
                  brand: e,
                  gaPrefix: o.gaPrefix,
                  ga: {},
                  gaPrefixOverrides: o.gaPrefixOverrides,
                  hostnameSlugFallbacks: n.hostnameSlugFallbacks,
                }
              );
            }
            let n = o.gaPrefix;
            if (null == n) (t.push("metrics.gaPrefix"), (n = ""));
            else if ("string" != typeof n)
              throw new Error(
                "BrandDomainConfig: metrics.gaPrefix must be a string when provided",
              );
            let i = o.ga;
            if (null == i) (t.push("metrics.ga"), (i = {}));
            else if ("object" != typeof i || Array.isArray(i))
              throw new Error(
                "BrandDomainConfig: metrics.ga must be a plain object when provided",
              );
            let r = o.gaPrefixOverrides;
            if (null == r) (t.push("metrics.gaPrefixOverrides"), (r = {}));
            else {
              if ("object" != typeof r || Array.isArray(r))
                throw new Error(
                  "BrandDomainConfig: metrics.gaPrefixOverrides must be a plain object when provided",
                );
              for (const [e, o] of Object.entries(r))
                if (null != o && "string" != typeof o)
                  throw new Error(
                    `BrandDomainConfig: metrics.gaPrefixOverrides["${e}"] must be a string when provided`,
                  );
            }
            const a = no(e, o.brand, "metrics.brand", t),
              s = io(e, n, r);
            (s.merged && t.push("metrics.gaPrefixDefaults"),
              (n = s.gaPrefix),
              (r = s.gaPrefixOverrides));
            let l = (function (e, o) {
              if (null == e)
                return (o.push("metrics.hostnameSlugFallbacks"), []);
              if (!Array.isArray(e))
                throw new Error(
                  "BrandDomainConfig: metrics.hostnameSlugFallbacks must be an array when provided",
                );
              for (let o = 0; o < e.length; o++) {
                const t = e[o];
                if (!t || "object" != typeof t || Array.isArray(t))
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${o}] must be a plain object`,
                  );
                if ("string" != typeof t.match || "" === t.match.trim())
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${o}].match must be a non-empty string`,
                  );
                if ("string" != typeof t.slug || "" === t.slug.trim())
                  throw new Error(
                    `BrandDomainConfig: metrics.hostnameSlugFallbacks[${o}].slug must be a non-empty string`,
                  );
              }
              return e;
            })(o.hostnameSlugFallbacks, t);
            const c = ro(e, l);
            return (
              c.merged && t.push("metrics.hostnameSlugDefaults"),
              (l = c.hostnameSlugFallbacks),
              n === o.gaPrefix &&
              i === o.ga &&
              r === o.gaPrefixOverrides &&
              l === o.hostnameSlugFallbacks &&
              a === o.brand
                ? o
                : {
                    ...o,
                    brand: a,
                    gaPrefix: n,
                    ga: i,
                    gaPrefixOverrides: r,
                    hostnameSlugFallbacks: l,
                  }
            );
          })(e, o.metrics, t),
          a = (function (e, o, t) {
            if (!o || "object" != typeof o || Array.isArray(o))
              return (t.push("layout"), { brand: e, mobiliario: {} });
            let n = o.mobiliario;
            if (null == n) (t.push("layout.mobiliario"), (n = {}));
            else if ("object" != typeof n || Array.isArray(n))
              throw new Error(
                "BrandDomainConfig: layout.mobiliario must be a plain object when provided",
              );
            const i = no(e, o.brand, "layout.brand", t);
            return n === o.mobiliario && i === o.brand
              ? o
              : { ...o, brand: i, mobiliario: n };
          })(e, o.layout, t);
        return n === o.brand &&
          i === o.auth &&
          r === o.metrics &&
          a === o.layout
          ? { bundle: o, paths: [] }
          : {
              bundle: {
                brand: n,
                auth: i,
                metrics: r,
                layout: a,
                ...(void 0 !== o.segmentation && null !== o.segmentation
                  ? { segmentation: o.segmentation }
                  : {}),
              },
              paths: t,
            };
      }
      function so(e) {
        let o =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : new WeakSet();
        if (null === e || "object" != typeof e) return e;
        if (o.has(e)) return e;
        (o.add(e), Object.freeze(e));
        for (const t of Reflect.ownKeys(e)) {
          const n = e[t];
          null !== n && "object" == typeof n && so(n, o);
        }
        return e;
      }
      const lo = new Map();
      class co {
        constructor(e, o) {
          if (!e || "string" != typeof e)
            throw new Error("ConfigLoader: brand is required");
          if (!o || "object" != typeof o)
            throw new Error("ConfigLoader: brandDomainConfig is required");
          ((this.brand = e), (this._bundle = o));
        }
        load() {
          const e = lo.get(this.brand);
          if (e && e.inputRef === this._bundle) return e.output;
          const { bundle: o, paths: t } = ao(this.brand, this._bundle);
          (t.length > 0 &&
            (function (e) {
              return e.some((e) => !e.includes("."));
            })(t) &&
            We.Ay.console(
              "ConfigLoader",
              `fallbacks significativos em ${this.brand}: ${t.filter((e) => !e.includes(".")).join(", ")}`,
              "warning",
            ),
            t.length > 0 &&
              We.Ay.console(
                "ConfigLoader",
                `fallbacks aplicados (${t.length}) em ${this.brand}: ${t.join(", ")}`,
                "warning",
              ));
          const n = (function (e, o) {
            const t = P(
              e,
              o,
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : {},
            );
            if (!t.valid)
              throw new Error(
                `BrandDomainConfig validation failed: ${t.errors.join("; ")}`,
              );
            return t;
          })(this.brand, o, { strict: !0 });
          n.warnings.length > 0 &&
            We.Ay.console(
              "ConfigLoader",
              `avisos de schema em ${this.brand}: ${n.warnings.join("; ")}`,
              "warning",
            );
          const i = 0 === t.length ? this._bundle : o;
          return (
            so(i),
            (function (e) {
              if (!lo.has(e))
                for (; lo.size >= 10; ) {
                  const e = lo.keys().next().value;
                  if (void 0 === e) break;
                  lo.delete(e);
                }
            })(this.brand),
            lo.set(this.brand, { inputRef: this._bundle, output: i }),
            i
          );
        }
      }
      const uo = new Set([
        "GlobalHandlers",
        "BrowserApiErrors",
        "Breadcrumbs",
        "LinkedErrors",
        "Dedupe",
      ]);
      function mo(e) {
        const o =
          "undefined" != typeof window &&
          "string" == typeof window.__GIFT_DIAG__
            ? window.__GIFT_DIAG__
            : "";
        o && e.setTag("gift_diag", o);
      }
      const go = [
        ["stub", /\/paywall\/js\/tiny\.js(\?|$)/],
        ["main", /\/main\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["vendors", /\/\d+\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["sentry", /\/sentry\.[0-9a-f]+\.tiny\.js(\?|$)/],
        ["auth", /\/auth\.[0-9a-f]+\.tiny\.js(\?|$)/],
      ];
      function po(e) {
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
      function bo(e) {
        return String(e ?? "").slice(0, 150);
      }
      function fo(e) {
        const o = String(e ?? "");
        return /googlebot/i.test(o)
          ? "googlebot"
          : /bingbot/i.test(o)
            ? "bingbot"
            : o;
      }
      function ho(e) {
        if (null == e || !e.isConnected) return !1;
        if ("hidden" === window.getComputedStyle(e).visibility) return !1;
        for (let o = e; o; o = o.parentElement) {
          const e = window.getComputedStyle(o);
          if ("none" === e.display || "0" === e.opacity) return !1;
        }
        const o = e.getBoundingClientRect();
        return o.width > 0 && o.height > 0;
      }
      function yo() {
        const e = document.querySelector(".barreiraJornada");
        return {
          barrier: e,
          iframe: (null == e ? void 0 : e.querySelector("iframe")) ?? null,
        };
      }
      function wo() {
        const { barrier: e, iframe: o } = yo();
        return e
          ? o
            ? ho(e) && ho(o)
              ? null
              : "oculto"
            : "iframe_removido"
          : "removido";
      }
      var vo = t(913),
        _o = t(238);
      const Ao = Object.freeze({
          brand: "oglobo",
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
        Co = Object.freeze({
          brand: "oglobo",
          gaPrefix: "og",
          gaPrefixOverrides: {
            acervo: "og",
            blogs: "og",
            kogut: "og",
            blogAnalitico: "og",
            "rio-gastronomia": "og",
            "oglobo-clube": "og",
          },
          hostnameSlugFallbacks: [],
          ga: {},
        }),
        Po = { brand: "oglobo", mobiliario: { ...g } },
        ko = Object.freeze(Po),
        So = Object.freeze({
          enabled: !0,
          detectors: {
            piano_load_failure: { enabled: !0 },
            barrier_removed: { enabled: !0 },
            bot_ua_mismatch_suspected: { enabled: !0, sampleRate: 0.05 },
            adblock_detected: { enabled: !0 },
          },
        }),
        Io = Object.freeze({
          brand: "oglobo",
          auth: Ao,
          metrics: Co,
          layout: ko,
          segmentation: Ie.A,
          monitoringPaywallCircumvention: So,
        }),
        Oo = {
          paywallCustomizations: {
            customTemplate: "premium",
            showNewsletter: !0,
            maxFreeArticles: 5,
            messages: {
              hardPaywall: "Conteúdo exclusivo para assinantes do O Globo",
              softPaywall: "Você atingiu o limite de artigos gratuitos",
            },
          },
          authCustomizations: {
            authProviders: ["globoid", "google"],
            loginTimeout: 8e3,
            enableSocialLogin: !0,
            loginFlow: "oglobo-oidc-flow",
          },
          integrationCustomizations: {
            features: {
              enableComments: !0,
              enableSharing: !0,
              enablePrint: !1,
            },
            enableLegacyAPI: !1,
            customAnalytics: "oglobo-ga4-config",
          },
          onInit: async function (e) {
            ((e._customizationsApplied = !0),
              (e._brandName = "oglobo"),
              (e._initTimestamp = Date.now()),
              window.location.href.includes("cultura") &&
                ((e._variant = "cultura"),
                (e._variantConfig = {
                  templateType: "premium",
                  showNewsletter: !1,
                }),
                "undefined" != typeof document &&
                  (document.body.dataset.paywallVariant = "cultura")));
          },
          customizePianoConfig: function (e) {
            return {
              ...e,
              setCustomVariable: {
                ...e.setCustomVariable,
                brandTier: "premium",
                brandSpecific: "oglobo-2025",
                customizationTimestamp: Date.now(),
              },
            };
          },
        },
        Eo = Object.freeze({
          oglobo: {
            id: "6907",
            name: "oglobo",
            id_simple: "7126",
            cod_prod: "OG03",
            isOidcLogin: !0,
            is_gOIDC: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "oglobo",
            pianoAuthSync: !0,
            authFlowByAccessToken: !1,
            sendUtagEntities: !0,
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          "rio-gastronomia": {
            id: "6976",
            name: "rio-gastronomia",
            cod_prod: "OG03",
            isOidcLogin: !0,
            is_gOIDC: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "",
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          blogs: {
            id: "6907",
            name: "blogs",
            id_simple: "7040",
            cod_prod: "OG03",
            isOidcLogin: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "oglobo",
            pianoAuthSync: !0,
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          kogut: {
            id: "6907",
            name: "kogut",
            id_simple: "7040",
            cod_prod: "OG03",
            isOidcLogin: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "oglobo",
            pianoAuthSync: !0,
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          blogAnalitico: {
            id: "6907",
            name: "blogAnalitico",
            id_simple: "7040",
            cod_prod: "OG03",
            isOidcLogin: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "oglobo",
            pianoAuthSync: !0,
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          acervo: {
            id: "6907",
            name: "acervo",
            id_simple: "7040",
            cod_prod: "OG04",
            isOidcLogin: !0,
            is_gOIDC: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "",
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          epoca: {
            id: "6612",
            name: "epoca",
            cod_prod: "epoca",
            isOidcLogin: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "",
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback: "https://oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://oglobo.globoi.com/login-callback.ghtml",
          },
          "oglobo-clube": {
            id: "5415",
            cod_prod: "oglobo-clube",
            isOidcLogin: !0,
            is_gOIDC: "",
            productGroup: "",
            clientIdQA: "oglobo-qa@apps.globoid",
            clientId: "oglobo@apps.globoid",
            urlLoginCallback: "",
            urlLoginCallbackQA: "",
          },
          "edigital-oglobo": {
            id: "6907",
            name: "edigital-oglobo",
            cod_prod: "OG01",
            isOidcLogin: !0,
            initializeLib: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "",
            clientId: "oglobo@apps.globoid",
            clientIdQA: "oglobo-qa@apps.globoid",
            urlLoginCallback:
              "https://jornaldigital.oglobo.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://jornaldigitalglobostg.globoi.com/login-callback.ghtml",
          },
          "edigital-extra": {
            id: "4425",
            name: "edigital-extra",
            cod_prod: "EX01",
            isOidcLogin: !0,
            initializeLib: !0,
            isNewGAAcao: !0,
            isNewGARotulo: !0,
            productGroup: "",
            clientId: "extra@apps.globoid",
            clientIdQA: "extra-qa@apps.globoid",
            urlLoginCallback:
              "https://jornaldigital.extra.globo.com/login-callback.ghtml",
            urlLoginCallbackQA:
              "https://jornaldigitalextrastg.globoi.com/login-callback.ghtml",
          },
        });
      (!(async function () {
        let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const o = parseFloat("0.01"),
          t = Boolean((L || U).getClient());
        if (!t && Math.random() >= o) return;
        const n = (function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            o =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 0.15;
          const t = parseFloat("1"),
            n = Math.min(1, t / o),
            i = "production";
          return (o) => ({
            tracesSampleRate: n,
            environment: i,
            integrations: (e) => [
              ...e.filter((e) => !uo.has(e.name)),
              o.browserTracingIntegration(),
            ],
            sampleRate: 0,
            initialScope: { tags: { brand: "oglobo", environment: i } },
            ...e,
          });
        })(e, o);
        (!t &&
          (await (async function (e) {
            return L && L !== U
              ? L
              : D ||
                  ((D = K()
                    .then((o) => {
                      const t = "function" == typeof e ? e(o) : e || {},
                        n = t.beforeSendTransaction;
                      return (
                        o.init({
                          dsn: "https://c4e051698bad2b9294aeaec83607859e@sentry.globoi.com/1325",
                          ...t,
                          beforeSendTransaction: (e, o) => (
                            Y(e, R),
                            (function (e, o) {
                              Z(e, o);
                            })(e, o),
                            n ? n(e, o) : e
                          ),
                        }),
                        (L = o),
                        (F = !0),
                        (function (e) {
                          for (; M.length; ) {
                            const o = M.shift();
                            try {
                              o(e);
                            } catch {}
                          }
                        })(o),
                        o
                      );
                    })
                    .catch(
                      (e) => (
                        console.warn("[Paywall] Sentry failed to load:", e),
                        (L = U),
                        (D = null),
                        (M.length = 0),
                        U
                      ),
                    )),
                  D);
          })(n)),
          await (async function (e) {
            if (x) return x;
            try {
              const o = E || (await K()),
                t = "function" == typeof e ? e(o) : e || {},
                n = t.beforeSendTransaction;
              T = n || null;
              const {
                tracesSampleRate: i,
                environment: r,
                initialScope: a,
                sampleRate: s,
              } = t;
              return (
                (x = new o.BrowserClient({
                  dsn: "https://ad832e7fde9cc8a6b99b3ba81c5b0d33@sentry.globoi.com/1370",
                  transport: o.makeFetchTransport,
                  stackParser: o.defaultStackParser,
                  tracesSampleRate: i,
                  environment: r,
                  sampleRate: s ?? 0,
                  integrations: [],
                  initialScope: a,
                  beforeSendTransaction: (e, o) => (Y(e, $), n ? n(e, o) : e),
                })),
                (z = new o.Scope()),
                z.setClient(x),
                x.init(),
                x
              );
            } catch (e) {
              return (
                console.warn("[Paywall] Sentry Barramento failed to load:", e),
                (x = null),
                null
              );
            }
          })(n),
          W("brand", "oglobo"));
      })(),
        document.addEventListener("blockForAds", () => {
          const e = performance.now(),
            o =
              ("undefined" != typeof window && window.nomeProdutoPiano) ||
              "unknown",
            t =
              ("undefined" != typeof window && window.tipoConteudoPiano) ||
              "unknown";
          queueMicrotask(() => {
            V((n) => {
              n.startNewTrace(() => {
                n.startSpan(
                  {
                    name: "Paywall_Display_Event",
                    op: "paywall.display",
                    forceTransaction: !0,
                  },
                  () => {
                    (n.setMeasurement("paywall_display_load", e, "millisecond"),
                      n.setTag("step", "paywall-display"),
                      n.setTag("journey_label", o),
                      n.setTag("tipo_conteudo", t),
                      mo(n));
                  },
                );
              });
            });
          });
        }),
        document.addEventListener(
          "mobiliario:display",
          (e) => {
            var o;
            const t = performance.now(),
              n =
                (null === (o = e.detail) || void 0 === o
                  ? void 0
                  : o.templateType) || "unknown";
            queueMicrotask(() => {
              V((e) => {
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
                        t,
                        "millisecond",
                      ),
                        e.setTag("step", "mobiliario-display"),
                        e.setTag("mobiliario_type", n));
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
            var o;
            const t = performance.now(),
              n =
                (null == e || null === (o = e.detail) || void 0 === o
                  ? void 0
                  : o.origem) || "decisao_piano",
              i =
                ("undefined" != typeof window && window.nomeProdutoPiano) ||
                "unknown",
              r =
                ("undefined" != typeof window && window.tipoConteudoPiano) ||
                "unknown";
            queueMicrotask(() => {
              V((e) => {
                e.startNewTrace(() => {
                  e.startSpan(
                    {
                      name: "Paywall_Clear_Event",
                      op: "paywall.clear",
                      forceTransaction: !0,
                    },
                    () => {
                      (e.setMeasurement("paywall_clear_load", t, "millisecond"),
                        e.setTag("step", "paywall-clear"),
                        e.setTag("liberacao_origem", n),
                        e.setTag("journey_label", i),
                        e.setTag("tipo_conteudo", r),
                        mo(e));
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
          new MutationObserver((o, t) => {
            for (const r of o)
              for (const o of r.addedNodes) {
                var n, i;
                if (1 !== o.nodeType) continue;
                const r =
                  "IFRAME" === o.tagName
                    ? o
                    : null === (n = o.querySelector) || void 0 === n
                      ? void 0
                      : n.call(o, "iframe");
                if (!r || !e.test(r.src || "")) continue;
                t.disconnect();
                const a = performance.now(),
                  s =
                    (null === (i = r.closest("[id]")) || void 0 === i
                      ? void 0
                      : i.id) || "unknown";
                return void r.addEventListener(
                  "load",
                  () => {
                    const e = performance.now() - a;
                    queueMicrotask(() => {
                      V((o) => {
                        o.startNewTrace(() => {
                          o.startSpan(
                            {
                              name: "Piano_Iframe_Event",
                              op: "piano.iframe",
                              forceTransaction: !0,
                            },
                            () => {
                              (o.setMeasurement(
                                "piano_iframe_injected_at",
                                a,
                                "millisecond",
                              ),
                                o.setMeasurement(
                                  "piano_iframe_load",
                                  e,
                                  "millisecond",
                                ),
                                o.setTag("step", "piano-iframe"),
                                o.setTag("mobiliario_host", s));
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
            const o = (null == e ? void 0 : e.detail) || {};
            queueMicrotask(() => {
              if ("barramento" === o.kind) {
                o.phase && W("barramento_phase", String(o.phase));
                const e = (function (e) {
                  return null != e && e.outcome
                    ? String(e.outcome)
                    : "barramento" !== (null == e ? void 0 : e.kind)
                      ? null
                      : (function (e) {
                          let o =
                            arguments.length > 1 && void 0 !== arguments[1]
                              ? arguments[1]
                              : {};
                          const {
                            httpStatus: t = null,
                            clientFallback: n = !1,
                          } = o;
                          if (n)
                            return t && 200 !== t
                              ? "http_error"
                              : "network_error";
                          const i = String(
                            (null == e ? void 0 : e.motivo) || "",
                          ).toLowerCase();
                          return "contingencia" === i
                            ? "contingencia"
                            : "indisponivel" === i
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
                })(o);
                return (
                  e && W("barramento_outcome", e),
                  o.motivo &&
                    W("barramento_motivo", String(o.motivo).toLowerCase()),
                  o.motivoAutorizado &&
                    W(
                      "barramento_motivo_autorizado",
                      String(o.motivoAutorizado).toLowerCase(),
                    ),
                  void (
                    "number" == typeof o.durationMs &&
                    q("barramento_post_ms", o.durationMs, "millisecond")
                  )
                );
              }
              "payment" === o.kind &&
                (o.outcome && W("payment_outcome", String(o.outcome)),
                o.situacaoPagamento &&
                  W(
                    "situacao_pagamento",
                    String(o.situacaoPagamento).toLowerCase(),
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
              o = {};
            let t = 0,
              n = !1;
            for (const [i, r] of go) {
              const a = e.find((e) => r.test(e.name));
              ((o[i] = po(a)),
                a &&
                  (a.transferSize > 0 || a.decodedBodySize > 0) &&
                  ((n = !0), (t += a.transferSize)));
            }
            (W(
              "main_cached",
              "cached" === o.main
                ? "true"
                : "unknown" === o.main || "absent" === o.main
                  ? "unknown"
                  : "false",
            ),
              W(
                "stub_304",
                "revalidated" === o.stub
                  ? "true"
                  : "unknown" === o.stub || "absent" === o.stub
                    ? "unknown"
                    : "false",
              ),
              n &&
                q(
                  "assets_transfer_kb",
                  parseFloat((t / 1024).toFixed(2)),
                  "none",
                ));
          } catch {}
        })(),
        (function (e) {
          try {
            if ("undefined" == typeof document) return;
            if (
              ((function (e) {
                if ((Te.clear(), (xe = null), !e)) return;
                const { valid: o, errors: t } = (function (e) {
                  const o = { valid: !0, errors: [], warnings: [] };
                  if (!a(e, "monitoringPaywallCircumvention", o.errors))
                    return ((o.valid = !1), o);
                  if (
                    ("boolean" != typeof e.enabled &&
                      n(
                        o.errors,
                        "monitoringPaywallCircumvention.enabled must be a boolean",
                      ),
                    a(
                      e.detectors,
                      "monitoringPaywallCircumvention.detectors",
                      o.errors,
                    ))
                  )
                    for (const t of Le) {
                      const i = `monitoringPaywallCircumvention.detectors.${t}`,
                        r = e.detectors[t];
                      if (!a(r, i, o.errors)) continue;
                      "boolean" != typeof r.enabled &&
                        n(o.errors, `${i}.enabled must be a boolean`);
                      const s = r.sampleRate;
                      void 0 !== s &&
                        ("number" != typeof s ||
                          !Number.isFinite(s) ||
                          s < 0 ||
                          s > 1) &&
                        n(
                          o.errors,
                          `${i}.sampleRate must be a number between 0 and 1`,
                        );
                    }
                  return ((o.valid = 0 === o.errors.length), o);
                })(e);
                o
                  ? (xe = e)
                  : je(
                      "config inválida, monitoringPaywallCircumvention desligada",
                      t.join("; "),
                    );
              })(e),
              !Ne())
            )
              return;
            (De("piano_load_failure") &&
              document.addEventListener("paywall:piano-failure", (e) => {
                const { etapa: o, message: t } =
                  (null == e ? void 0 : e.detail) || {};
                ["script", "decisao"].includes(o)
                  ? (console.warn(
                      "[Paywall] MonitoringPaywallCircumvention: piano load failure",
                      { etapa: o, message: t },
                    ),
                    Me("piano_load_failure", {
                      etapa: o,
                      error_message: bo(t),
                    }))
                  : console.warn(
                      "[Paywall] MonitoringPaywallCircumvention: etapa inválida em paywall:piano-failure",
                    );
              }),
              De("adblock_detected") &&
                document.addEventListener(
                  "blockForAds",
                  () => {
                    "true" === We.Ay.getCookie("__adblocker") &&
                      (console.warn(
                        "[Paywall] MonitoringPaywallCircumvention: adblock detected",
                      ),
                      Me("adblock_detected"));
                  },
                  { once: !0 },
                ),
              (function () {
                if (!De("bot_ua_mismatch_suspected")) return;
                let e = null;
                document.addEventListener(
                  "clearForAds",
                  (o) => {
                    var t;
                    if (
                      "decisao_piano" ===
                        (null == o || null === (t = o.detail) || void 0 === t
                          ? void 0
                          : t.origem) &&
                      Ee.A.isConteudoExclusivo() &&
                      Ee.A.isOrigemBuscador()
                    ) {
                      if (null === e) {
                        const o =
                          (null === (n = xe) ||
                          void 0 === n ||
                          null === (n = n.detectors) ||
                          void 0 === n ||
                          null === (n = n.bot_ua_mismatch_suspected) ||
                          void 0 === n
                            ? void 0
                            : n.sampleRate) ?? 1;
                        e = o >= 1 || Math.random() < o;
                      }
                      var n;
                      e &&
                        (console.warn(
                          "[Paywall] MonitoringPaywallCircumvention: bot UA mismatch suspected",
                        ),
                        Me("bot_ua_mismatch_suspected", {
                          user_agent_raw: navigator.userAgent,
                          bot_family: fo(navigator.userAgent),
                        }));
                    }
                  },
                  { once: !0 },
                );
              })(),
              De("barrier_removed") &&
                document.addEventListener(
                  "blockForAds",
                  () => {
                    !(function (e) {
                      const o = () => {
                        const { barrier: e, iframe: o } = yo();
                        return o ? { barrier: e, iframe: o } : null;
                      };
                      if (o()) return void e();
                      if (
                        "undefined" == typeof MutationObserver ||
                        !document.body
                      )
                        return;
                      const t = new MutationObserver(() => {
                          o() && (t.disconnect(), clearTimeout(n), e());
                        }),
                        n = setTimeout(() => t.disconnect(), 2e4);
                      t.observe(document.body, { childList: !0, subtree: !0 });
                    })(() => {
                      setTimeout(() => {
                        null === wo() &&
                          (function () {
                            let e = !1,
                              o = null;
                            const t = window.scrollY,
                              n = (o) => {
                                e ||
                                  ((e = !0),
                                  window.removeEventListener("scroll", i),
                                  clearInterval(r),
                                  console.warn(
                                    "[Paywall] MonitoringPaywallCircumvention: barrier removed",
                                    { alteracao: o },
                                  ),
                                  Me("barrier_removed", { alteracao: o }));
                              };
                            function i() {
                              Math.abs(window.scrollY - t) > 150 &&
                                null === wo() &&
                                n("scroll_livre");
                            }
                            const r = setInterval(() => {
                              const e = wo();
                              e
                                ? (o ?? (o = Date.now()),
                                  Date.now() - o >= 4e3 && n(e))
                                : (o = null);
                            }, 1e3);
                            window.addEventListener("scroll", i, {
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
        })(Io.monitoringPaywallCircumvention));
      const Lo = "oglobo";
      if (!Lo) throw new Error("BRAND environment variable is required");
      const xo =
          String(Lo)
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9_-]/g, "")
            .slice(0, 32) || "unknown",
        zo = _o[`${Lo}BaseConfig`];
      if (!zo) throw new Error(`Failed to load base config for brand: ${Lo}`);
      const To = new (class {
          constructor() {
            var e, o, t, n, i, r, a, s, l, c, d, u, m;
            let g =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {};
            ((this.config = {
              paywall: {
                templateType:
                  (null === (e = g.paywallCustomizations) || void 0 === e
                    ? void 0
                    : e.customTemplate) || "default",
                showNewsletter:
                  (null === (o = g.paywallCustomizations) || void 0 === o
                    ? void 0
                    : o.showNewsletter) || !1,
                maxFreeArticles:
                  (null === (t = g.paywallCustomizations) || void 0 === t
                    ? void 0
                    : t.maxFreeArticles) || 3,
                messages:
                  (null === (n = g.paywallCustomizations) || void 0 === n
                    ? void 0
                    : n.messages) || {},
              },
              auth: {
                providers: (null === (i = g.authCustomizations) || void 0 === i
                  ? void 0
                  : i.authProviders) || ["globoid"],
                loginTimeout:
                  (null === (r = g.authCustomizations) || void 0 === r
                    ? void 0
                    : r.loginTimeout) || 5e3,
                enableSocialLogin:
                  (null === (a = g.authCustomizations) || void 0 === a
                    ? void 0
                    : a.enableSocialLogin) || !1,
                loginFlow:
                  (null === (s = g.authCustomizations) || void 0 === s
                    ? void 0
                    : s.loginFlow) || "default",
              },
              integration: {
                features:
                  (null === (l = g.integrationCustomizations) || void 0 === l
                    ? void 0
                    : l.features) || {},
                enableLegacyAPI:
                  (null === (c = g.integrationCustomizations) || void 0 === c
                    ? void 0
                    : c.enableLegacyAPI) || !1,
                customAnalytics:
                  (null === (d = g.integrationCustomizations) || void 0 === d
                    ? void 0
                    : d.customAnalytics) || null,
              },
            }),
              (this.hooks = {
                onInit: g.onInit || (async () => {}),
                customizePianoConfig: g.customizePianoConfig || ((e) => e),
                onPaywallShow: g.onPaywallShow || (() => {}),
                onLoginSuccess:
                  (null === (u = g.authCustomizations) || void 0 === u
                    ? void 0
                    : u.onLoginSuccess) || (() => {}),
                onLoginError:
                  (null === (m = g.authCustomizations) || void 0 === m
                    ? void 0
                    : m.onLoginError) || (() => {}),
              }),
              (this.utils = g.utils || {}),
              (this._raw = g));
          }
          validate() {
            const e = [],
              o = ["default", "premium", "minimal"];
            o.includes(this.config.paywall.templateType) ||
              e.push(
                `Invalid templateType: "${this.config.paywall.templateType}". Valid: ${o.join(", ")}`,
              );
            const t = ["globoid", "google", "facebook"];
            return (
              this.config.auth.providers.forEach((o) => {
                t.includes(o) ||
                  e.push(
                    `Invalid auth provider: "${o}". Valid: ${t.join(", ")}`,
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
              Object.entries(this.hooks).forEach((o) => {
                let [t, n] = o;
                "function" != typeof n &&
                  e.push(`Hook "${t}" must be a function, got: ${typeof n}`);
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
        })(Oo),
        jo = To.validate();
      jo.valid ||
        We.Ay.consoleError(`[${xo}] Invalid customizations:`, jo.errors);
      const {
          pianoAid: No,
          isSandbox: Do,
          pianoScriptUrl: Bo,
        } = (0, vo.Qy)(zo),
        Fo = new (class {
          constructor(e) {
            (this.validate(e), Object.assign(this, e));
          }
          validate(e) {
            const o = ["name", "displayName", "piano", "api", "urls"];
            for (const t of o)
              if (!e[t]) throw new Error(`BrandConfig: ${t} is required`);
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
          ...zo,
          piano: {
            aid: No,
            sandbox: Do,
            endpoint: "https://buy.piano.io/api/v3",
            scriptUrl: Bo,
          },
          api: {
            relacionamento: "https://api.infoglobo.com.br/relacionamento/v3",
            relacionamentoV4: "https://api.infoglobo.com.br/relacionamento/v4",
          },
          urls: { dominioPaywall: "https://assinatura.oglobo.globo.com/" },
          customizations: To,
        });
      async function Mo() {
        try {
          const e = new co(Lo, Io).load();
          return await eo.createAndInit(Lo, {
            ...Fo,
            products: Eo,
            brandDomainConfig: e,
          });
        } catch (e) {
          throw (
            We.Ay.consoleError("[PAYWALL] Failed to start paywall:", e),
            e
          );
        }
      }
      Mo();
    },
  },
]);
