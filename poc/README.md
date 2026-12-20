# POC: o mecanismo do Piano com solução da casa

Reproduz no O Globo o mecanismo do Piano: **publicação → variáveis → medidores → motor → ações → métricas**. **Não usa nada do Piano nem do tiny.** É um userscript que roda só no seu navegador.

- Etapa 1: botão "Assine" no topo.
- Etapa 2: o botão some para quem o Barramento autoriza ([`etapa-2-autorizacao.md`](../docs/etapas/etapa-2-autorizacao.md)).
- Etapa 3: as regras viram dados publicados (`src/publicacao.json`). Há duas experiências novas: barreira do conteúdo poroso a partir da 4ª matéria do dia, e assinante sem intervenção ([`etapa-3-experiencias.md`](../docs/etapas/etapa-3-experiencias.md)).

## O que valida

| Funcionalidade | Como o Piano faz hoje | Como a POC faz |
|---|---|---|
| Lugar do botão | O tiny cria `.mobiliarioBotao` dentro de `#custom_subscribe_button`, que já vem no HTML. O Piano põe um iframe ali | Cria `.poc-mobiliarioBotao` no mesmo lugar. O botão usa Shadow DOM, sem iframe e sem `postMessage` |
| Quando aparece | Timer de 3 s no módulo da experiência `EXG8E6EYZ2JG` | `atrasoMs: 3000` |
| Regras | Experiências do painel do Piano | `src/publicacao.json`, no formato que o admin publicaria. Tem catálogo de variáveis (nomes das custom variables), medidores e experiências em ordem, com `parar` |
| Decisão | Composer, no `execute` | `decidir(publicacao, {variaveis, medidores})` em `src/motor.js`. Usa os operadores `=`, `!=`, `>=`, `<=` e `em`. A publicação é validada antes, e se for inválida nada é exibido |
| Medidores | Medidores do Piano, por navegador | Medidores próprios em `localStorage` (`poc_medidores_v1`), com janela diária. Cada um conta só os pageviews que atendem ao seu `conta`: `pageviews_diario` conta todos, `porosas_diario` só matéria não exclusiva |
| Barreira | Template em `.barreiraJornada` + "Run JS Esconder Materia" + `blockForAds` | Renderizador `barreira` no `body`. Esconde a matéria a partir do 2º parágrafo, trava a rolagem, dispara `blockForAds` e define `hasPaywall=true`. Sem barreira, dispara `clearForAds` |
| Assinante | Experiências não disparam para o autorizado | 1ª experiência da publicação: `autorizado = true`, sem ações, `parar` |
| Métrica de exibição | O tiny monta a partir do `rotuloGa` do `setResponseVariable` | Mesmo formato: `Exibicao Mobiliario Botao Topo Venda` ou `Exibicao Barreira Venda` / `og_{hs\|exc\|por}_{log\|desl}_{btopo\|bar}_{desk\|mobi}_<rotuloGa>`. O registro local também guarda experiência, versão e `execucaoId`, que não vão ao GA |
| Métrica de clique | `external-event` do template → `checkoutCustomEvent` | `Clique Mobiliario Botao Venda`, com o mesmo rótulo. Na barreira, `Clique Barreira Venda`, nome da POC: o template do Piano não foi analisado |
| Destino do clique | `navigate`: URL da oferta + rótulo em `interno_campanha` + `url_retorno` | Igual |

O contexto de conteúdo vem da própria página: `tipoConteudoPiano`, `conteudoExclusivo` e `nomeEditoriaPiano`, definidos por script inline do CMS. O "logado" vem do cookie `GLOBO_ID`. A autorização é consultada diretamente no Barramento. Se o Barramento falhar, nada é exibido, nem a barreira: a matéria fica aberta e a publicidade é liberada (`clearForAds` com origem `fail_open`).

## Como testar

1. Instale o `poc-botao.user.js` no Tampermonkey e desative o coletor (preparação no `README.md` da raiz).
2. Ligue o uBlock no site, com os filtros que bloqueiam o tiny e o Piano (também no `README.md` da raiz).
3. Abra `https://oglobo.globo.com/`. O painel de depuração, no canto inferior esquerdo, deve mostrar `Piano/tiny: não executou ✓` (as "tentativas de carga" são os pedidos bloqueados pelo uBlock e podem aparecer). Depois de 3 s, o botão amarelo aparece no topo.
4. Clique no botão. O console mostra os eventos de GA e o destino.
5. Barreira: rode `pocBotao.zerarMedidores()` e abra quatro matérias não exclusivas. A barreira aparece na 4ª. O roteiro completo está em [`etapa-3-experiencias.md`](../docs/etapas/etapa-3-experiencias.md).

**Atenção:** sem o tiny, o paywall do Piano não roda. Só a barreira da POC aparece, e só em matéria porosa a partir da 4ª do dia. A matéria exclusiva fica aberta, porque a regra dela está fora da etapa 3.

## Console

```js
pocBotao.estado()                         // contexto, medidores, decisão por experiência, eventos de GA
pocBotao.publicacao()                     // a publicação em uso (regras)
pocBotao.config({ atrasoMs: 0 })          // força o atraso de todas as ações (null = o da publicação)
pocBotao.config({ navegar: false })       // o clique não redireciona
pocBotao.config({ enviarGA: true })       // envia ao dataLayer de verdade (cuidado: GA de produção)
pocBotao.config({ mostrarPainel: false })
pocBotao.resetConfig()
pocBotao.zerarMedidores()
```

Para testar outra regra sem rebuild, troque a publicação:

```js
const p = pocBotao.publicacao()
p.versao = 2
p.experiencias.find((e) => e.id === 'barreira-poroso').condicoes.find((c) => c.medidor).valor = 2  // barreira na 2ª
pocBotao.config({ publicacao: p })        // pocBotao.config({ publicacao: null }) volta à embutida
```

As mudanças de config valem a partir do próximo carregamento.

**Log:** as mensagens da POC têm a etiqueta roxa **POC editora**. Digite `POC` no filtro do console para ver só elas. A linha "decisão" resume o que o motor decidiu. Clique nela para ver o contexto, o medidor e a avaliação de cada regra. Eventos de GA aparecem em verde, avisos em amarelo e erros em vermelho.

Por padrão, **os eventos de GA são só simulados** (aparecem no console e no `estado()`), para não sujar os relatórios de produção.

## Fora da POC até agora

- Autorização via VIP list e cache de autorização.
- Outros mobiliários (rodapé, newsletter) e as regras de conteúdo exclusivo.
- Publicação servida por URL (hoje está embutida no build ou vem do `config`).
- Medidor e decisão no servidor. O medidor daqui é do navegador, como o do Piano, e pode ser apagado pelo usuário. O conteúdo só fica escondido no navegador.
- Envio das métricas equivalentes ao `logExecutionStats` do Composer. Os dados (experiência, versão, `execucaoId`) já são registrados, mas não são enviados.

## Arquitetura

O código fica em `src/`, um módulo por responsabilidade. O `npm run build` junta tudo em `poc-botao.user.js`, que é o arquivo instalado no Tampermonkey. **Esse arquivo é gerado: não edite à mão.** Ele é versionado para poder ser instalado sem rodar o build.

```
publicacao.json ─────────────┐
contexto.js ── variáveis ────┤
medidor.js ─── contagens ────┼─> motor.js ──> aplicador.js ──> renderizadores/ (botao-assine, barreira)
autorizacao.js ─ autorizado ─┘   (decisão)     (página)   ├──> metricas.js (EventoGAPiano)
                                                          └──> blockForAds / clearForAds
```

| Módulo | Responsabilidade | Depende do navegador? |
|---|---|---|
| `src/publicacao.json` | **O que o admin publicaria:** catálogo de variáveis, medidores e experiências em ordem | não |
| `src/contexto.js` | Lê o contexto da página (CMS) e do usuário (cookie `GLOBO_ID`). `variaveisDoContexto` entrega ao motor as variáveis com os nomes do catálogo | sim (recebe `window`) |
| `src/autorizacao.js` | Consulta o Barramento quando há `GLOBO_ID`; falhas impedem a exibição | sim (usa `fetch`) |
| `src/medidor.js` | Um contador por medidor publicado, com janela diária | não (recebe o armazenamento e o relógio) |
| `src/motor.js` | **Decisão:** publicação + variáveis + medidores → ações. Valida a publicação, define os operadores e o formato das ações (`Acao`) | **não, é puro.** Pode ir para o servidor sem mudança |
| `src/aplicador.js` | Executa as ações: catálogo fechado de containers e templates, bloqueio da matéria, sinais para a publicidade, destino do clique | sim |
| `src/renderizadores/` | Templates próprios: botão e barreira | sim |
| `src/metricas.js` | Rótulo e ação de GA no formato do tiny; envio opcional ao `dataLayer` | não |
| `src/diagnostico.js` | Detecção do Piano e painel de depuração | sim |
| `src/configuracao.js`, `src/armazenamento.js` | Configuração e persistência (`localStorage`) | não |
| `src/main.js` | Monta as peças e expõe `window.pocBotao` | sim |

**Como estender:**
- **Regra nova sobre variável que já existe:** só muda `publicacao.json`, sem código.
- **Variável nova:** entra no catálogo `variaveis` da publicação e em `variaveisDoContexto` (ou numa fonte assíncrona, como a autorização). Se a publicação citar uma variável fora do catálogo, ela é recusada.
- **Medidor novo:** entra em `medidores` da publicação, com seu `conta`.
- **Mobiliário novo:** é um renderizador em `renderizadores/` mais uma entrada em `CONTAINERS` e `TEMPLATES` no `aplicador.js`.

## Testes

```
cd poc && npm install && npm test     # gera o poc-botao.user.js e roda tudo
npm run build                         # só gera o poc-botao.user.js
```

- `test/unidade.test.js`: módulos puros (motor e validação da publicação, medidores, métricas, destino, configuração) e consulta de autorização com `fetch` simulado.
- `test/integracao.test.js`: roda o userscript **gerado** em jsdom sobre o HTML real do O Globo, sem os scripts da página. Usa a home (`test/fixtures/oglobo-home-2026-12-18.html`) e uma matéria porosa (`oglobo-materia-porosa-2026-12-19.html`, baixada sem cookies). Cobre:
  - botão: exibição, atraso, clique e rótulos de GA;
  - medidores;
  - autorização simulada: autorizado, não autorizado e falha do Barramento;
  - barreira na 4ª matéria porosa;
  - assinante sem intervenção;
  - `fail_open`;
  - publicação local e publicação inválida.

## Versões

- v0.1 funcionou no Firefox em 18/12/2026 com o tiny e o Piano bloqueados.
- v0.2 corrigiu o botão cortado e a detecção do Piano. Não foi conferida no navegador.
- v0.3 separou o código em módulos, sem mudar o comportamento (mesmos testes de integração).
- v0.3.1 trouxe o log com etiqueta "POC editora" e foi conferida no Firefox em 18/12/2026, com tiny e Piano bloqueados: botão inteiro, painel indicando `Piano/tiny: não executou ✓` e métrica de exibição simulada.
- v0.4.0 adiciona a consulta ao Barramento para ocultar o botão de autorizados. Passou nos testes automatizados; falta conferir no navegador.
- v0.4.1 aumenta para 15 s o limite de espera da consulta ao Barramento, mantendo falha fechada. Falta conferir no navegador.
- v0.4.2 extrai o claim `globoId` do cookie JWT `GLOBO_ID` antes de chamar a rota rápida do Barramento. No Firefox, a POC ocultou o botão para `autorizado=true` e exibiu para `autorizado=false`. Essa versão apresentava `NetworkError` no primeiro pageview após autenticação; a v0.4.3 adiciona retry único e mantém a falha fechada se a repetição falhar.
- v0.4.3 tenta novamente uma vez, após 500 ms, quando a chamada falha por erro de rede. O limite total é 15 s; se a segunda tentativa falhar, a POC continua fail-closed. Não repete resposta HTTP de erro ou `autorizado=false`.
- v0.5.0 (etapa 3) traz as regras como dados (`src/publicacao.json`): catálogo de variáveis, medidores por regra e experiências em ordem com `parar`. Também traz a barreira do conteúdo poroso a partir da 4ª matéria do dia e o assinante sem intervenção. São 42 testes automatizados passando. Falta conferir no navegador.
