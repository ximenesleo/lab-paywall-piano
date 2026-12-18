# POC 1: botão "Assine" sem Piano

Etapa 1 da solução da casa. Exibe o botão "Assine" no topo do O Globo, com decisão, medidor e métricas próprios. **Não usa nada do Piano nem do tiny.** É um userscript que roda só no seu navegador.

## O que valida

| Funcionalidade | Como o Piano faz hoje | Como a POC faz |
|---|---|---|
| Lugar do botão | O tiny cria `.mobiliarioBotao` dentro de `#custom_subscribe_button`, que já vem no HTML. O Piano põe um iframe ali | Cria `.poc-mobiliarioBotao` no mesmo lugar. O botão usa Shadow DOM, sem iframe e sem `postMessage` |
| Quando aparece | Timer de 3 s no módulo da experiência `EXG8E6EYZ2JG` | `atrasoMs: 3000` |
| Decisão | Painel do Piano | Função `decidir(contexto, medidor, config)` que devolve uma lista de ações de um catálogo fechado |
| Contador de pageviews | Medidores do Piano, por navegador | Medidor próprio em `localStorage` (`poc_medidor_v1`), por navegador, com janela diária. A regra usa `exibirAPartirDe` e `exibirAte` |
| Métrica de exibição | O tiny monta a partir do `rotuloGa` do `setResponseVariable` | Mesmo formato: `Exibicao Mobiliario Botao Topo Venda` / `og_{hs\|exc\|por}_{log\|desl}_btopo_{desk\|mobi}_<rotuloGa>` |
| Métrica de clique | `external-event` do template → `checkoutCustomEvent` | `Clique Mobiliario Botao Venda`, com o mesmo rótulo |
| Destino do clique | `navigate`: URL da oferta + rótulo em `interno_campanha` + `url_retorno` | Igual |

O contexto vem só da própria página: `tipoConteudoPiano`, `conteudoExclusivo` e `nomeEditoriaPiano`, definidos por script inline do CMS. O "logado" vem do cookie `GLOBO_ID`, a mesma fonte que o tiny usa.

## Como testar

1. Instale o `poc-botao.user.js` no Violentmonkey ou no Tampermonkey. Pode deixar o coletor ligado, mas ele não terá o que coletar.
2. Bloqueie o tiny e o Piano. No uBlock Origin, em "Meus filtros":
   ```
   ||static.infoglobo.com.br/paywall/js/tiny.js
   ||static.infoglobo.com.br/paywall/js/*.tiny.js
   ||tinypass.com^
   ||piano.io^
   ```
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

Por padrão, **os eventos de GA são só simulados** (aparecem no console e no `estado()`), para não sujar os relatórios de produção.

## Fora desta etapa

- Autorização (Barramento): hoje o botão aparece até para assinante. O Piano não exibe o botão para o autorizado.
- Outros mobiliários (rodapé, newsletter), barreira e bloqueio de conteúdo.
- Medidor no servidor. O daqui é do navegador, como o do Piano, e pode ser apagado pelo usuário.
- Métricas equivalentes ao `logExecutionStats` do Composer.

## Testes

```
cd poc && npm install && npm test
```

Os testes rodam o userscript em jsdom sobre o HTML real da home (`test/fixtures/oglobo-home-2026-12-18.html`, sem os scripts da página). Cobrem a exibição, o atraso, o clique, os rótulos de GA (home, exclusiva, logado, mobile) e o medidor diário.

A v0.1 funcionou no Firefox em 18/12/2026 com o tiny e o Piano bloqueados. A v0.2 (botão sem corte, detecção do Piano pelos globais) ainda não foi conferida no navegador.
