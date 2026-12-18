# Piano → solução da casa

Levantamento de como o site usa o Piano hoje e POCs da solução interna que vai substituí-lo em todas as marcas.

**Comece por:** [`docs/status.md`](docs/status.md) (onde estamos) e [`docs/decisoes.md`](docs/decisoes.md) (o que já foi decidido).

- Como o site e o Piano conversam: [`docs/mecanismo.md`](docs/mecanismo.md)
- Como o Piano funciona: [`docs/piano.md`](docs/piano.md)
- Comportamento observado por cenário: [`docs/coletas/`](docs/coletas/)
- POC atual (botão "Assine" sem Piano): [`poc/README.md`](poc/README.md)

## Pastas do projeto

| Pasta | Conteúdo |
|---|---|
| [`.claude/`](.claude/) | Skills e instruções de trabalho do projeto. |
| [`.git/`](.git/) | Histórico e metadados do Git; não editar manualmente. |
| [`docs/`](docs/) | Status, decisões, mecanismo atual, etapas da POC e coletas por cenário. |
| [`evidencias/`](evidencias/) | Evidências revisadas, sem dados pessoais. |
| [`ferramentas/`](ferramentas/) | Coletor e scripts auxiliares, como o verificador do tiny. |
| [`fontes/`](fontes/) | Cópias datadas do tiny e somas de verificação, para consulta. |
| [`poc/`](poc/) | Código, testes e userscript gerado da solução experimental. |
| [`restrito/`](restrito/) | Riscos de segurança; conteúdo mantido fora do Git. |

## Preparação (uma vez)

Os testes usam o **Firefox** com duas extensões.

### Tampermonkey: roda os nossos scripts nas páginas

1. Instale pela loja do Firefox: https://addons.mozilla.org/firefox/addon/tampermonkey/ (autor: Jan Biniok).
2. **Adicionar um script:** clique no ícone do Tampermonkey → **Painel** → aba **+** (novo script). Apague o exemplo, cole o conteúdo do arquivo (`poc/poc-botao.user.js` ou `ferramentas/coletor.user.js`) e salve com `Ctrl+S`.
3. Faça isso para os dois scripts. Eles aparecem na lista do Painel.
4. **Ligar ou desligar um script:** no Painel, use a chave ao lado do nome. Também dá pelo ícone do Tampermonkey, com a página aberta: ele lista os scripts que valem para aquele site.
5. Depois de ligar ou desligar, **recarregue a página**.

### uBlock Origin: bloqueia o Piano para testar a POC

1. Instale pela loja do Firefox: https://addons.mozilla.org/firefox/addon/ublock-origin/ (autor: Raymond Hill). Existem cópias com nome parecido; confira o autor.
2. **Adicionar os filtros:** clique no ícone do uBlock → engrenagem (Painel de controle) → aba **Meus filtros**. Cole as linhas abaixo e clique em **Aplicar alterações**:
   ```
   ||static.infoglobo.com.br/paywall/js/tiny.js
   ||static.infoglobo.com.br/paywall/js/*.tiny.js
   ||tinypass.com^
   ||piano.io^
   ```
3. **Ligar ou desligar no site:** com o site aberto, clique no ícone do uBlock e no botão grande de ligar/desligar. Isso vale só para aquele site. Recarregue a página.
   - **Ligado:** o Piano fica bloqueado. É o modo da POC.
   - **Desligado:** o Piano carrega normalmente. É o modo da coleta.

Com o uBlock ligado, as listas padrão dele também bloqueiam os anúncios do site. Não atrapalha a POC do botão. Se um teste futuro envolver publicidade (`blockForAds`/`clearForAds`), desative essas listas em **Listas de filtros** e deixe só "Meus filtros".

### Console do navegador

`F12` → aba **Console**. Os comandos `pianoInv.*` (coletor) e `pocBotao.*` (POC) são digitados ali. Na primeira vez que você colar algo, o Firefox pede para digitar `permitir colagem`.

## Como usar

São duas atividades. Os dois scripts rodam no navegador pelo **Tampermonkey** (ou Violentmonkey). **Deixe ativo só um de cada vez.**

### Coletar o que o Piano decide hoje

1. No Tampermonkey, ative o `ferramentas/coletor.user.js` e desative a POC.
2. **Desligue o uBlock** no site, porque o Piano precisa carregar.
3. No console, dê nome ao cenário: `pianoInv.cenario('home deslogado desktop')`.
4. Navegue pelas páginas do cenário. Confira com `pianoInv.ver().length`.
5. Exporte com `pianoInv.baixar()`. O arquivo vai para Downloads.
6. No Claude Code: `/nova-coleta ~/Downloads/piano-....json`. Ele procura dado pessoal, resume e salva em `evidencias/` e `docs/coletas/`.

### Rodar a POC (solução da casa, sem Piano)

1. No Tampermonkey, ative o `poc/poc-botao.user.js` e desative o coletor.
2. **Ligue o uBlock** com os filtros que bloqueiam o tiny e o Piano (`poc/README.md`).
3. Abra o site. O painel preto no canto mostra a decisão. O botão aparece depois de 3 s.
4. No console: `pocBotao.estado()` e `pocBotao.config({...})` (detalhes em `poc/README.md`).

### Atualizar um script no Tampermonkey

Copie o conteúdo do arquivo para o script no Tampermonkey e salve. Para não copiar à mão, sirva a pasta com `python3 -m http.server 8765` e abra `http://localhost:8765/poc/poc-botao.user.js`: o Tampermonkey oferece instalar ou atualizar.

### Com o Claude Code

Abra esta pasta e peça "leia o status e vamos continuar". O `CLAUDE.md` já orienta o Claude. Use `/nova-coleta` para registrar uma coleta e `/fechar-sessao` ao terminar.


