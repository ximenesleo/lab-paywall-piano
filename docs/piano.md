# Como o Piano funciona

O que se sabe do Piano Composer em geral e da conta do O Globo. Como o **site** conversa com o Piano está em `mecanismo.md`.


```
load?aid -> tinypass.min.js -> POST execute -> lista de eventos -> SDK executa cada um
                                                   showTemplate -> iframe cacheableShow.html -> loadTranslationMap
```

| Endpoint | Papel |
|---|---|
| `experience.tinypass.com/xbuilder/experience/load` | Bootstrap da conta: `aid`, site ID do Cxense, callbacks; carrega o SDK e chama `tp.experience.init()` |
| `c2.piano.io/xbuilder/experience/execute` | Decisão. Exige POST com `protocol_version=1`; GET só com `aid` retorna 400 (`protocol version mismatch`) |
| `buy.tinypass.com/checkout/template/cacheableShow.html` | Template em iframe (AngularJS 1.2). `fakeOfferId` indica template sem oferta |
| `buy.tinypass.com/showtemplate/general/loadTranslationMap` | Traduções |

**Entrada do `execute`:** URL, tags, título, descrição e tipo da página; `custom_variables` (`tp.customVariables`); cookies `xbc` e `__tbc`; browser ID; segmentos; consentimento; dados do usuário logado, se houver.

**Saída:** lista de eventos com `eventType`, `eventParams`, `eventConditions` (gatilhos) e `eventExecutionContext` (experiência, medidores, segmentos, testes A/B). O SDK também aceita um formato abreviado (`type`, `params`, `conditions`, `context`).

**Tipos de evento no SDK:** `applyCss`, `continueExecution`, `continueExecutionCompleted`, `creditRedeemed`, `experienceExecute`, `experienceExecutionFailed`, `log`, `meterActive`, `meterExpired`, `nonSite`, `runJs`, `setCookie`, `setResponseVariable`, `showForm`, `showLogin`, `showNewscycleOffer`, `showNewsletterSignup`, `showOffer`, `showPushSignUp`, `showRecommendations`, `showTemplate`, `showZuoraOffer`, `userSegmentTrue`, `userSegmentFalse`.

**Gatilhos tratados no SDK:** clique/interação, scroll, timer, inatividade, saída da página.

Os dados do usuário chegam ao template depois, por `postMessage`, o que permite manter o HTML em cache.

## Conta do O Globo

- `aid`: `GTCopIDc5z`
- Site ID do Cxense: `1152151660084636047`

Experiências `LIVE` retornadas em 17/12/2026, para a home e usuário anônimo:

| ID | Título | Gerou eventos? |
|---|---|---|
| EXLVNC5FKGHU | O Globo - Ebook | Não |
| EXYPDICO2MO6 | O Globo - Copa 2026 | Não |
| EXDE2XAMFW6E | Medicao LTS | Sim: segmentação. Fora do escopo (LTS) |
| EXBNBAUNSLS0 | O Globo - ENEM | Não |
| EXNVOIK9Q7HL | Topo de Funil | Sim: `runJs` envia `EventoGAPiano` ao `dataLayer` |
| EX8D7KOIVHQ9 | O Globo - newsletter event click | Sim: templates `OTG5L8X9ASFC` e `OTF0CHW3WJT7` em `.mobiliarioNaoBarreira`, ao clicar |

A experiência `EXG8E6EYZ2JG` (botão "Assine por R$ 1,90/mês", template `OT3OH16KADTT`) não apareceu nessa chamada. Na coleta de 18/12 ela aparece (ver abaixo).


O SDK não é guardado neste repositório (não copiar código dele). Está público em `https://cdn.tinypass.com/api/tinypass.min.js`.
