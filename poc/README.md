# POC 1: botão "Assine" sem Piano

Etapa 1 da solução da casa. Exibe o botão "Assine" no topo do O Globo, com decisão, medidor e métricas próprios. **Não usa nada do Piano nem do tiny.** É um userscript que roda só no seu navegador.

## O que valida

| Funcionalidade | Como o Piano faz hoje | Como a POC faz |
|---|---|---|
| Lugar do botão | O tiny cria `.mobiliarioBotao` dentro de `#custom_subscribe_button`, que já vem no HTML. O Piano põe um iframe ali | Cria `.poc-mobiliarioBotao` no mesmo lugar. O botão usa Shadow DOM, sem iframe e sem `postMessage` |
| Quando aparece | Timer de 3 s no módulo da experiência `EXG8E6EYZ2JG` | `atrasoMs: 3000` |
| Decisão | Painel do Piano | `decidir(contexto, medidor, regras)` em `src/motor.js`: regras como dados, lista de ações de um catálogo fechado |
| Contador de pageviews | Medidores do Piano, por navegador | Medidor próprio em `localStorage` (`poc_medidor_v1`), por navegador, com janela diária. A regra usa `exibirAPartirDe` e `exibirAte` |
| Métrica de exibição | O tiny monta a partir do `rotuloGa` do `setResponseVariable` | Mesmo formato: `Exibicao Mobiliario Botao Topo Venda` / `og_{hs\|exc\|por}_{log\|desl}_btopo_{desk\|mobi}_<rotuloGa>` |
| Métrica de clique | `external-event` do template → `checkoutCustomEvent` | `Clique Mobiliario Botao Venda`, com o mesmo rótulo |
| Destino do clique | `navigate`: URL da oferta + rótulo em `interno_campanha` + `url_retorno` | Igual |

O contexto vem só da própria página: `tipoConteudoPiano`, `conteudoExclusivo` e `nomeEditoriaPiano`, definidos por script inline do CMS. O "logado" vem do cookie `GLOBO_ID`, a mesma fonte que o tiny usa.

## Como testar

1. Instale o `poc-botao.user.js` no Tampermonkey e desative o coletor (preparação no `README.md` da raiz).
2. Ligue o uBlock no site, com os filtros que bloqueiam o tiny e o Piano (também no `README.md` da raiz).
3. Abra `https://oglobo.globo.com/`. O painel de depuração, no canto inferior esquerdo, deve mostrar `Piano/tiny: não executou ✓` (as "tentativas de carga" são os pedidos bloqueados pelo uBlock e podem aparecer). Depois de 3 s, o botão amarelo aparece no topo.
4. Clique no botão. O console mostra os eventos de GA e o destino.

**Atenção:** sem o tiny, o paywall não roda, então as matérias ficam abertas. É o comportamento esperado do bloqueio, não da POC.

## Console

```js
pocBotao.estado()                         // contexto, medidor, decisão, eventos de GA
pocBotao.config({ exibirAPartirDe: 3 })   // só exibe a partir do 3º pageview do dia
pocBotao.config({ exibirAte: 5 })         // deixa de exibir depois do 5º
pocBotao.config({ navegar: false })       // o clique não redireciona
pocBotao.config({ enviarGA: true })       // envia ao dataLayer de verdade (cuidado: GA de produção)
pocBotao.config({ mostrarPainel: false })
pocBotao.resetConfig()
pocBotao.zerarMedidor()
```

As mudanças de config valem a partir do próximo carregamento.

**Log:** as mensagens da POC têm a etiqueta roxa **POC casa**. Digite `POC` no filtro do console para ver só elas. A linha "decisão" resume o que o motor decidiu. Clique nela para ver o contexto, o medidor e a avaliação de cada regra. Eventos de GA aparecem em verde, avisos em amarelo e erros em vermelho.

Por padrão, **os eventos de GA são só simulados** (aparecem no console e no `estado()`), para não sujar os relatórios de produção.

## Fora desta etapa

- Autorização (Barramento): hoje o botão aparece até para assinante. O Piano não exibe o botão para o autorizado.
- Outros mobiliários (rodapé, newsletter), barreira e bloqueio de conteúdo.
- Medidor no servidor. O daqui é do navegador, como o do Piano, e pode ser apagado pelo usuário.
- Métricas equivalentes ao `logExecutionStats` do Composer.

## Arquitetura

O código fica em `src/`, um módulo por responsabilidade. O `npm run build` junta tudo em `poc-botao.user.js`, que é o arquivo instalado no Tampermonkey. **Esse arquivo é gerado: não edite à mão.** Ele é versionado para poder ser instalado sem rodar o build.

```
contexto.js ─┐
             ├─> motor.js ──> aplicador.js ──> renderizadores/botao-assine.js
medidor.js ──┘   (decisão)     (página)  └──> metricas.js (EventoGAPiano)
```

| Módulo | Responsabilidade | Depende do navegador? |
|---|---|---|
| `src/contexto.js` | Lê o contexto da página (CMS) e do usuário (cookie `GLOBO_ID`) | sim (recebe `window`) |
| `src/medidor.js` | Contagem de pageviews com janela diária | não (recebe o armazenamento e o relógio) |
| `src/motor.js` | **Decisão:** regras + contexto + medidor → ações. Define o formato das ações (`Acao`) e o catálogo de condições | **não, é puro.** Pode ir para o servidor sem mudança |
| `src/aplicador.js` | Executa as ações: catálogo fechado de containers e templates, destino do clique | sim |
| `src/renderizadores/` | Templates próprios (hoje, só o botão) | sim |
| `src/metricas.js` | Rótulo e ação de GA no formato do tiny; envio opcional ao `dataLayer` | não |
| `src/diagnostico.js` | Detecção do Piano e painel de depuração | sim |
| `src/configuracao.js`, `src/armazenamento.js` | Configuração e persistência (`localStorage`) | não |
| `src/main.js` | Monta as peças e expõe `window.pocBotao` | sim |

**Como estender** (por exemplo, na etapa 2, autorização):
- uma informação nova sobre o usuário entra em `contexto.js`, ou numa nova fonte assíncrona;
- uma condição nova (ex.: `autorizado: false`) entra no catálogo `CONDICOES` de `motor.js`;
- um mobiliário novo é um renderizador em `renderizadores/` mais uma entrada em `CONTAINERS` e `TEMPLATES` no `aplicador.js`.

## Testes

```
cd poc && npm install && npm test     # gera o poc-botao.user.js e roda tudo
npm run build                         # só gera o poc-botao.user.js
```

- `test/unidade.test.js`: módulos puros (motor, medidor, métricas, destino, configuração).
- `test/integracao.test.js`: roda o userscript **gerado** em jsdom sobre o HTML real da home (`test/fixtures/oglobo-home-2026-12-18.html`, sem os scripts da página). Cobre a exibição, o atraso, o clique, os rótulos de GA (home, exclusiva, logado, mobile) e o medidor diário.

## Versões

- v0.1 funcionou no Firefox em 18/12/2026 com o tiny e o Piano bloqueados.
- v0.2 corrigiu o botão cortado e a detecção do Piano. Não foi conferida no navegador.
- v0.3 separou o código em módulos, sem mudar o comportamento (mesmos testes de integração).
- v0.3.1 trouxe o log com etiqueta "POC casa". As v0.3 e v0.3.1 não foram conferidas no navegador.
