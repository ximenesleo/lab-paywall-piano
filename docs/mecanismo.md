# Integração site ↔ Piano: o mecanismo

Atualizado em 18/12/2026, com base na análise estática do `tiny.js` do O Globo.

Este documento descreve **como** o site e o Piano se comunicam. As regras de cada experiência ficam no painel do Piano e estão fora do escopo daqui. A coleta por cenário está em `coletas/`, e o funcionamento geral do Piano em `piano.md`.

## Fonte analisada

- O site carrega `https://static.infoglobo.com.br/paywall/js/tiny.js`.
- O servidor **entrega um bundle por marca**, escolhido pelo `Origin`/`Referer`. A resposta traz o header `x-brand-detected` e `vary: Origin, Referer`. Sem referer do O Globo, vem o bundle das Revistas.
  - O Globo: `PaywallOglobo`. A entrada `tiny.js` carrega os chunks `main.8f679f9b`, `auth.0fcf4adf`, `198.91bf86d0` e `sentry`.
  - Revistas: `PaywallRevistas`. O núcleo é o mesmo e só a configuração muda.
- Há cópias formatadas em `fontes/tiny/2026-12-18/`. Os hashes do O Globo estão em `oglobo/SHA1SUMS`. As referências `arquivo:linha` abaixo apontam para essas cópias.
- O `auth` e o `198` são praticamente iguais entre as marcas. O `main` muda só na configuração de produtos.

Para baixar de novo:

```
curl -H "Referer: https://oglobo.globo.com/" -H "Origin: https://oglobo.globo.com" https://static.infoglobo.com.br/paywall/js/tiny.js
```

Os nomes dos chunks estão na função `r.u` do `tiny.js`.

## Sequência de inicialização

O site **não chama `init`**. Ele empilha comandos em `window.tp` e depois injeta `experience.tinypass.com/xbuilder/experience/load?aid=GTCopIDc5z`. O Piano faz o `init` e o `execute` sozinho.

1. **Entrada `tiny.js`:**
   - faz preload do SDK e preconnect em `buy.tinypass.com` e `buy.piano.io`;
   - dispara a busca do cluster na Audiência, com timeout de 1 s;
   - se houver sessão (cookie `GLOBO_ID` ou auth lib), faz prefetch do chunk `auth`;
   - carrega os chunks `198` e `main`.
2. **`main`:** inicia o Sentry (amostra de 1%). O `PaywallFactory` faz a init em três fases:
   - **Fase 1:** espera `glb.globoIdClientMap` (evento `globoid:client-ready`, até 8 s) e lê `_utp`, `GLOBO_ID`, `ACCESS_TOKEN`, `_ash` e `localStorage._skz`.
   - **Fase 2:**
     - cria os containers;
     - `getPianoConfig()`, que espera o Lakshmi se houver `giftId`;
     - empilha a config em `tp`;
     - registra o listener de `postMessage`;
     - envia as entidades do `utag_data`;
     - começa a segmentação e a detecção de adblock;
     - **aguarda a auth** (Barramento);
     - faz push no dataLayer de `informacoes_usuario_carregadas`.
   - **Fase 3:** espera o GloboID e a segmentação (no máximo 1 s) → define cluster e `exAssinante` → `GloboIdTrue` → injeta o `load` do Piano.
3. **Auth com o Piano** (só oglobo, blogs, kogut e blogAnalitico, que têm `pianoAuthSync`, e com usuário logado): `setEndpoint("https://buy.piano.io/api/v3")`, `setUseTinypassAccounts(false)`, `setUsePianoIdUserProvider(false)`, `setUsePianoIdLiteUserProvider(true)`, `setPianoIdUrl("https://id.piano.io/")` e `setExternalJWT(token)`.
   - O token vem do cookie `ACCESS_TOKEN`.
   - Sem esse cookie, há uma corrida entre `UserDataGloboId.access_token` (2 s) e `editoraGloboAuthenticationLib…getTokens` (4 s).
   - Acervo, rio-gastronomia, epoca e clube não enviam JWT.

Outras chamadas à API do Piano:
- `setAid("GTCopIDc5z")`, `setSandbox(false)`, `setDebug` (`?debug-piano=true`);
- `setPageURL(origin+pathname)`;
- `setZone(nomeProdutoPiano)`;
- `setTags(tipoConteudoPiano)`, que recebe uma string ("Página" ou "materia");
- `setContentAuthor(<entidade>)` nas matérias.

Não são usados `setContentSection`, `setContentType` nem `setCustomCookies`.

## Site → Piano: custom variables

"Antes" significa que o valor é empilhado antes do `load` do Piano e, portanto, já vai no primeiro `execute`.

| Variável | Origem do valor | Quando |
|---|---|---|
| `nomeProduto` | `window.nomeProdutoPiano`. Um script inline da página (CMS) a deriva da URL: oglobo, blogs, kogut, acervo, clube, rio-gastronomia, blogAnalitico… | antes |
| `nomeEditoriaPiano`, `nomeSubeditoriaPiano` | Inline: `editoriaPath` renderizado no servidor, dividido por `/` | antes |
| `conteudoExclusivo` | Inline: `utag_data.content_access_control == 2` | antes |
| `semPaywall` | Inline: flag do CMS | antes |
| `publicacaoFechada` | Calculada, mas é sempre `false` (lógica morta) | antes |
| `emailNewswall` | cookie `emailNewswall` | antes |
| `giftUrl` | **Lakshmi** `lakshmi.mybackstage.globo.com/validate_url`, só se houver `giftId` na URL | antes (aguardado) |
| `currentUrl`, `referrer` | `location` e `document.referrer`. Há um mecanismo de QA que os sobrescreve (ver `restrito/RISCOS.md`, item 2) | antes |
| `buscador` | Regex sobre o **User-Agent** | antes |
| `utm`, `campanha` | `utm_medium;utm_source` e `utm_campaign` da query (só se não for buscador) | antes |
| `logado`, `autorizado`, `motivo`, `motivoAutorizado`, `situacaoPagamento` | Módulo de auth: Barramento, VIP list e cache em cookie (ver abaixo) | antes (aguardado) |
| `brandTier="premium"`, `brandSpecific="oglobo-2025"`, `customizationTimestamp=Date.now()` | Fixos no hook `customizePianoConfig` do O Globo | antes |
| `temCluster` + **todas as chaves do JSON** do cluster (`cluster`, `tpuser`…; vazio vira "nao_encontrado") | **Cloud Function da Audiência** `function-basejon-og` (POST `{client_id: _ga}`) | assíncrono: no stub e de novo na fase 3 |
| `Cobertura_API_Sem="SemClientId"` | Quando não existe cookie `_ga` | stub |
| `cohort_*` (26 flags) | `localStorage._pdfps` (segmentos do **Permutive**), por substring. Mapa de IDs em `main:703-757`. Do O Globo: `cohort_AssinanteOg` 164619, `cohort_AssinanteOGImpresso` 178484, `cohort_og_cluster` 289968 | antes (depois da segmentação) |
| `exAssinante` | `_pdfps` contém `133578` ou `vqo58m166` (só o produto `oglobo`), **ou** `tpuser==="EX"` (cluster), **ou** `motivo` ∈ {cancelado, encerrado} | antes (fase 3) |
| `GloboIdTrue` | `window.glb.globoIdClientMap` existe | antes |
| `<entidade>=true` (ex.: `hardnews` e `radar`, a confirmar) | `utag_data.entidades` da matéria, dividido por `#` e normalizado. Também vai em `setContentAuthor` | assíncrono (polling de até 2 s) |

**Por que o `exAssinante` chega falso no 1º carregamento depois do login (hipótese principal):** depois do login, o Permutive atualiza os segmentos em `localStorage._pdfps` de forma assíncrona. O paywall já leu o valor antes disso, e o novo só aparece no carregamento seguinte. As `cohort_*` têm o mesmo atraso. Para confirmar, verifique se `_pdfps` ganha `133578` só depois do 1º carregamento.

### Fontes externas usadas para calcular as variáveis

| Fonte | Chamada e retorno | Variáveis | Cache |
|---|---|---|---|
| **Barramento** `api.infoglobo.com.br/relacionamento/v4/autorizacao-acesso/{produto}/solicitacao-autorizacao?motivo-autorizado=true` | POST `{usuarioId: globoId, codigoProduto: OG03}`, header `ig-consumidor: tiny-oglobo` → `autorizado`, `motivo`, `motivoAutorizado`, `codigoAssinatura`, `link.href`. O `globoId` vem do claim homônimo no JWT do cookie `GLOBO_ID` (cópia tiny de 18/12/2026: `fontes/tiny/2026-12-18/oglobo/tiny.pretty.js:200-213`). A claim pode ter formato de token; a POC a envia sem decodificação adicional. No Firefox, a v0.4.2 recebeu `autorizado=true` com esse fluxo | logado, autorizado, motivo, motivoAutorizado | cookie `_utp` (base64 de JSON, 1 dia, `.globo.com`). Não grava quando o motivo é indisponivel/contingencia |
| `link.href` do Barramento | GET → `situacaoPagamento` | situacaoPagamento | cookie `_ash` (1 dia; 6 min se inadimplente) |
| **VIP list** `vip-list.mybackstage.globo.com/vip?globoId=` | 202 `{isVip}` | autorizado=true, motivo=vip | `localStorage._skz` |
| **Lakshmi** `validate_url` | `{code:200}` | giftUrl | só na página |
| **Audiência** `us-central1-audiencia-371016.cloudfunctions.net/function-basejon-og` (Valor: `-ve`) | JSON do cluster, indexado pelo `_ga` | temCluster, chaves do cluster, exAssinante | nenhum |
| **Permutive** `localStorage._pdfps` | segmentos | cohort_*, exAssinante | gravado pelo SDK |
| `npttech.com/advertising.js` | falha na carga = adblock | parâmetro `adblocker` do execute | cookie `__adblocker` (2 dias) |

### Produtos do O Globo no tiny (`main:2348-2504`)

| Produto | código | JWT ao Piano | Formato GA |
|---|---|---|---|
| oglobo | 6907 / OG03 | sim | novo |
| blogs, kogut, blogAnalitico | 6907 / OG03 | sim | novo |
| acervo | 6907 / **OG04** | não | novo |
| rio-gastronomia | 6976 / OG03 | não | novo |
| epoca | 6612 | não | novo |
| oglobo-clube | 5415 | não | **antigo** |
| edigital-oglobo / edigital-extra | OG01 / EX01 | não | novo |

## Piano → site: aplicação da decisão e métricas

### Handlers registrados

| Handler | O que faz |
|---|---|
| `experienceExecute` | Procura na decisão uma barreira (`showTemplate`/`runJs` com `containerSelector=".barreiraJornada"` ou snippets com `paywall.show`, `mostrarBarreira`…). Se encontra, dispara o CustomEvent `blockForAds` e faz `window.hasPaywall=true`. Se não, dispara `clearForAds {origem:"decisao_piano"}`. Se o Piano falhar: `paywall:piano-failure` + `clearForAds("fail_open")` |
| `setResponseVariable` | `window.responseVariables.push(...)`. Depois, os templates são associados pelo `template` igual ao nome do container, e o site lê `acaoGa`/`rotuloGa` |
| `checkoutCustomEvent` | `JSON.parse(eventName)` → `[template, ação]` → evento de GA |
| `meterActive`, `meterExpired` | só log |

Não há handlers para `showTemplate`, `checkoutComplete`, `loginRequired` nem `customEvent`.

### Containers que o site cria (`198:141-193`)

- No `body`: `.barreiraJornada`, `.mobiliarioFooter`, `.mobiliarioNaoBarreira`, `.naoBarreiraOnboarding`, `.mobiliarioAdblock`, `.mobiliarioSlideBanner`, `.mobiliarioModalInformativo`.
- Dentro de `#custom_subscribe_button`: `.mobiliarioBotao`.

O template do Piano é renderizado em iframe (`cacheableShow.html`) dentro desses containers.

### `postMessage` entre o template (iframe) e a página (`198:661-705`)

- Mensagem no formato `{action, payload}`.
- Origem aceita por `isTrustedDomain`: sufixos `globo.com`, `globoi.com`, `tinypass.com`, `valorone.com.br`, `assineglobo.com.br`. **`event.source` não é validado.**
- Ações:
  - `navigate`: monta URL + label GA + `?url_retorno=` e só segue para domínio confiável, linktr.ee ou SFMC;
  - de layout: `jornada`, `mobiliarioFooter`, `mobiliarioBotao`, `mobiliarioChamadaDeCapa`, `naoBarreiraOnboarding`, `mobiliarioNaoBarreira`, `mobiliarioAdblock`, `mobiliarioSlideBanner`, `mobiliarioModalInformativo`;
  - `closeTemplate*`;
  - de conta: `removeCookieUTP`, `globoIdLogin`/`LoginComplete`, `globoIdLogout`/`LogoutComplete`, `provisionUserGloboId`.
- As ações de layout mostram o container, travam o scroll, animam o iframe e **disparam a métrica de exibição**.

### Métricas

- Formato do evento no dataLayer: `{event:"EventoGAPiano", eventoGACategoria:"Piano", eventoGAAcao, eventoGARotulo}`.
- **Ação** (formato novo, O Globo):
  - `Exibicao Barreira {Venda|Cadastro|CadVen|Recirculacao|Degustacao}`;
  - `Exibicao Mobiliario {Botao Topo|Footer|Chamada de Capa|Nao Barreira} <tipo>`;
  - `Adblock ativado`.
  - O `<tipo>` vem de `payload[0]` do `postMessage`.
- **Rótulo** (formato novo): `og_{hs|exc|por}_{log|desl}_{bar|btopo|footer|chcapa|conviteOnboarding|adblock|nb|blateral|modalinformativo}_{mobi|desk}_<rotuloGa>`. O `<rotuloGa>` vem do `setResponseVariable` da experiência, por exemplo `semcookie_dm_pd_jantiga` ou `exass_dm_rmkt_jantiga`.
- O clube usa o formato antigo: `og_{paywall|register|paywallexclusivo|loginexclusivo}_<rotulo>`.
- Outros eventos:
  - "Fechar Footer Venda/Recirculacao";
  - dataLayer `informacoes_usuario_carregadas`;
  - CustomEvents `mobiliario:display` e `paywall:barramento`;
  - spans e eventos no Sentry. O monitor anti-bypass detecta `piano_load_failure`, `barrier_removed`, `adblock_detected` e `bot_ua_mismatch_suspected` (5%), mas não bloqueia.
- Além disso, o `runJs` de experiências (por exemplo o Topo de Funil) faz push de `EventoGAPiano` direto no dataLayer.
- **OneSignal** (inline na página, não está no tiny): `sendTag("autorizado")` usa uma lib própria que chama o Barramento. `sendTag("ex-assinante")` lê `tp.customVariables.exAssinante` no `window.load`, o que gera uma corrida com o paywall.

### Chamadas de rede do Piano na página (observadas em 18/12, home, autorizado)

Lista obtida com `performance.getEntriesByType('resource')` na página principal. Ela não inclui o que acontece dentro do iframe do template.

| Tipo | Endpoint | Parâmetros (só nomes) | Papel |
|---|---|---|---|
| preload | `cdn.tinypass.com/api/tinypass.min.js` | — | SDK |
| preload | `experience.tinypass.com/xbuilder/experience/load` | aid | bootstrap da conta |
| XHR | `c2.piano.io/xbuilder/experience/execute` | aid (+ corpo POST) | decisão |
| XHR | `buy.tinypass.com/api/v3/anon/template/loadTemplateContext` | aid | contexto do template, 1 por template exibido |
| iframe | `buy.tinypass.com/checkout/template/cacheableShow.html` | aid, templateId, templateVariantId, offerId, experienceId, iframeId, displayMode, widget, isConsentManagerEnabled, url | renderização do template |
| **beacon** | **`c2.piano.io/api/v3/composer/logExecutionStats`** | aid, items, execution_stats_context, ts, source | **métricas do painel do Composer** (execução de experiências e módulos), via `sendBeacon` |
| script | `cdn.cxense.com/cx.cce.js`, `cdn.cxense.com/cx.js` | — | Cxense (Piano DMP), carregado pelo SDK |
| img | `comcluster.cxense.com/Repo/rep.gif` | ver, typ, rnd, sid, loc, ref, …, `cp_userState` | pageview do Cxense, com o parâmetro customizado `cp_userState` |
| script | `www.npttech.com/advertising.js` | — | teste de adblock do tiny |

**Dentro do iframe do template** (rodapé do Clube, 18/12):
- `template.bundle.1.0.css`;
- jQuery 1.12.4 + migrate e AngularJS **1.2.22** com plugins, carregados de `cdnjs.cloudflare.com` (CDN de terceiro, versões antigas);
- `loadTranslationMap` e os mapas de tradução pt_BR/en_US;
- um script `_sam/...` do tinypass;
- Google Fonts, ícones do icons8 e a imagem do criativo no S3 da Globo.

**Nenhuma chamada de clique ou conversão para o Piano sai de dentro do iframe.** As interações do template são enviadas à página por `postMessage`, e quem dispara a métrica de GA é o tiny. As métricas do painel do Composer vêm do `logExecutionStats`. A conversão da compra é enviada pelo próprio checkout (purchase-flow-front, via Cxense em `app/utils/ltsPiano.js`).

**Conteúdo do `logExecutionStats`** (18/12):
- `source="timer576"`: o beacon é enviado quando um gatilho do módulo dispara, neste caso o timer de 3 s.
- `items`: a lista dos módulos executados naquele disparo, no formato `{mId, eId, eV, eeId}`, com ID do módulo, ID da experiência, versão da experiência e ID da execução. No exemplo: `timerFSWELD40R1NX2182` → `showTemplate1Q277O722U092183` → `setResponseVariableWLX4ZH0367UC2184`, todos de `EXG8E6EYZ2JG` v27 e com o mesmo `eeId`.
- `execution_stats_context`: uma string opaca (não é JSON).

Ou seja, o painel do Composer conta **cada módulo executado por execução**. Esse é o modelo de métrica que o motor novo precisa reproduzir para manter os relatórios (exibições por experiência/módulo/versão).

Ponto a conferir: esse beacon veio de `EXG8E6EYZ2JG` (botão "Assine" do deslogado), embora a coleta autorizada da home não tivesse essa experiência. Pode ser outra carga da página, com a VPN ou a sessão em outro estado.

### Globais expostos

`window.Piano.construtor.initTp`, `window.Piano.components`, `window.__PAYWALL__`, `__PAYWALL_LOGGER__`, `responseVariables`, `hasPaywall`, `giftUrl`, `accessToken`, `AppMetrics`.

`window.Piano.components` é um Proxy que ignora qualquer chamada. **`BannersConsumer()`, chamado pelo `runJs` da experiência Edição Digital, não está implementado no tiny.** Ou ele está em outro script da página, ou a experiência chama algo que não existe. A confirmar.

## Outras marcas (tiny.js baixado em 18/12/2026)

O servidor do tiny entrega **três bundles**, conforme o `x-brand-detected`:

| Bundle | Domínios testados | `aid` do Piano | Site ID do Cxense |
|---|---|---|---|
| `oglobo` (`PaywallOglobo`) | oglobo, blogs, kogut e acervo (`*.oglobo.globo.com`) | `GTCopIDc5z` | 1152151660084636047 |
| `valor` (`PaywallValor`) | valor, valorinveste, pipelinevalor | `VnaP3rYVKc` (Valor, Valor One e Pipeline) e `HRtdszONpu` (Valor Investe) | 4756157261768221469 e 5856268472827211123 |
| `revistas` (`PaywallRevistas`), também o **padrão** para domínio desconhecido | vogue, marie claire, gq, galileu, pegn, monet, casa vogue, crescer, autoesporte, glamour, globo rural, quem, época negócios, **extra** | `VnaP3rYVKc`, **o mesmo do Valor** (ver abaixo) | o mesmo do Valor |

Cópias formatadas e hashes em `fontes/tiny/2026-12-18/valor/` e `revistas/`.

- **O núcleo é o mesmo nas três marcas.** Os chunks `198` e `auth` do Valor e das Revistas só diferem do O Globo nos nomes gerados pelo minificador. Então o `postMessage`, os containers, os handlers, as métricas e os riscos registrados em `restrito/RISCOS.md` valem para todas as marcas.
- **O `main` muda só na configuração:** produtos, prefixo de GA, hook `customizePianoConfig` e IDs do Permutive.

### Valor

- O bundle é multi-tenant. O tenant é escolhido pelo hostname: `valorinveste` → `HRtdszONpu`, e o resto → `VnaP3rYVKc`.
- O `customizePianoConfig` envia `tenant` (`valor`, `valor-investe` ou `pipelinevalor`) e `customizationTimestamp`. Não envia `brandTier` nem `brandSpecific`.
- Produtos (`main:2356-2455`): `valor` (6908 / `valordigital`), `valor-one` (7103), `valor-investe` (6981), `pipelinevalor` (7169), `edigital-valor`, `edigital-valor-revista` e `infografico-valor`. **Só `valor` e `infografico-valor` enviam o JWT ao Piano** (`pianoAuthSync`).
- Prefixo de GA: `ve`, com `vi` para o Valor Investe e `vo` para o Valor One. O formato do rótulo é o mesmo do O Globo (`ve_...`).
- Cluster da Audiência: `function-basejon-ve`.
- `exAssinante` pelo Permutive: IDs `vc36cxzob` e `133693` (produto `valor`). No bundle do Valor, os IDs do O Globo é que ficam descartados pelo operador vírgula. Ou seja, cada bundle só reconhece o ex-assinante da própria marca.
- Pequeno defeito sem efeito hoje: `pipelinevalor.globo.com` contém `valor.`, então cai no tenant `valor` em vez de `pipelinevalor`. O `aid` é o mesmo, e o hook de customização detecta o tenant certo.

### Revistas

- **O config das Revistas não define `pianoAid`.** O código cai no valor padrão, `VnaP3rYVKc`, que é o `aid` do Valor (`revistas/tiny.pretty.js:465`). Ou as revistas estão de propósito na mesma conta do Piano que o Valor, ou é um defeito de configuração. **Conferir no painel** se a conta `VnaP3rYVKc` tem experiências das revistas.
- O `customizePianoConfig` envia `magazine` e `customizationTimestamp`.
- Produtos: monet, auto-esporte, vogue, glamour, casa-vogue, marie-claire, globo-rural, gq, crescer, galileu, epoca-negocios, casa-e-jardim, quem-acontece, pegn e as versões `edigital-*`. **Nenhum produto envia o JWT ao Piano.** Todos usam `authFlowByAccessToken`.
- Prefixo de GA vazio.
- A página define `nomeProdutoPiano` a partir de um mapa inline `pianoName` (ex.: `marieclaire` → `marie-claire`).

### Extra

O Extra **só faz `preload`** do `tiny.js` e do `tinypass.min.js`. Não há tag `<script>` que os execute na home (verificado em 18/12). Como o domínio não é reconhecido, receberia o bundle das Revistas. Falta confirmar no navegador se o Piano roda no Extra por outro caminho.

## O que a solução interna precisa reproduzir

1. **Coleta de contexto (substitui site → Piano):**
   - as variáveis de página do CMS;
   - autorização (Barramento + VIP), com cache;
   - Permutive (cohorts, ex-assinante), cluster da Audiência, gift URL, UTM/buscador e adblock;
   - fazer isso no servidor sempre que possível, sem depender de cookie forjável.
2. **Motor de decisão:** recebe esse contexto + medidores e devolve uma lista de ações (template + container, response variables com `acaoGa`/`rotuloGa`, bloqueio de conteúdo). O catálogo de ações deve ser fechado, sem `runJs` arbitrário.
3. **Aplicação no site:**
   - os containers, o protocolo `postMessage` (que pode ser mantido, já é da casa) e os sinais para a publicidade (`blockForAds`/`clearForAds`);
   - as métricas no formato atual de `EventoGAPiano`, para não quebrar os relatórios.
4. **Medidores:** hoje são do Piano, por navegador. Vistos até agora: `contador_diario_novo_desconhecido`, `contador_barreira_paywall_novo`, `contador_barreira_paywall`, `contador_rmkt` e "1 pageview por dia".

## Riscos

Os riscos de segurança da integração atual ficam em `restrito/RISCOS.md`, **fora do git** (uso interno, a ser levado à segurança da informação). Não descreva formas de contornar o paywall nos documentos versionados.
