# Substituição do Piano por uma solução da casa

Engenharia reversa da integração atual com o Piano Composer (paywall, mobiliários, métricas) e POCs da solução interna que vai substituí-lo em todas as marcas (O Globo, Valor, Revistas).

## Antes de começar

1. Leia `docs/status.md` (o que foi feito e o próximo passo) e `docs/decisoes.md`.
2. Para entender o sistema atual, leia `docs/mecanismo.md` (site ↔ Piano) e `docs/piano.md` (Piano em si).
3. Ao fim do trabalho, atualize `docs/status.md` e, se houve decisão, `docs/decisoes.md`. O skill `/fechar-sessao` faz isso.

## Decisões que não se rediscutem

- **LTS (propensão) está fora do escopo.** Ignore segmentos e experiências de propensão.
- **O foco é o mecanismo, não as regras do painel.** As regras de cada experiência ficam de fora por enquanto.
- **A POC não pode depender de nada do Piano nem do tiny.** No teste, os dois ficam bloqueados no navegador.
- **Etapas pequenas:** cada etapa da POC reproduz uma funcionalidade (botão → autorização → rodapé → barreira…).

## Regras de trabalho

- **Não copie código do SDK do Piano** (`tinypass.min.js`). Descrever comportamento pode; copiar, não. O tiny (`fontes/tiny/`) é código da casa.
- **Sem dado pessoal em nada que for versionado:** e-mail, globoId, IDs de usuário, tokens, cookies. Revise todo JSON do coletor antes de salvar em `evidencias/` (use `/nova-coleta`).
- **Riscos de segurança ficam em `restrito/RISCOS.md`, fora do git.** Não descreva formas de contornar o paywall em documentos versionados; registre lá e cite só "ver restrito/RISCOS.md".
- **GA simulado por padrão nas POCs.** Nunca ligue o envio ao `dataLayer` de produção sem pedido explícito.
- **POC: edite só `poc/src/`.** O `poc/poc-botao.user.js` é gerado pelo build. Rode `npm test` depois de mudar algo: ele refaz o build e testa o arquivo gerado. Mantenha `src/motor.js` puro (sem DOM), porque ele vai para o servidor. Arquitetura e pontos de extensão: `poc/README.md`.
- Documentos em português, frases curtas, datas absolutas (dd/mm/aaaa).
- Referências ao tiny no formato `arquivo:linha` apontam para a cópia datada em `fontes/tiny/<data>/`. Diga qual data.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `docs/status.md` | Situação, próximo passo, perguntas em aberto |
| `docs/decisoes.md` | Decisões com data e motivo |
| `docs/mecanismo.md` | Como o site e o Piano se comunicam: custom variables e suas fontes, init, handlers, `postMessage`, métricas, outras marcas |
| `docs/piano.md` | Endpoints, formato do `execute`, tipos de evento, conta do O Globo |
| `docs/coletas/` | Observações por cenário (deslogado, logado, ex-assinante, autorizado…) |
| `docs/solucao.md` | Proposta de solução e restrições |
| `docs/arquitetura.md` | System design da solução da casa: admin, publicações, serviço de decisão, SDK, métricas |
| `docs/etapas/` | Especificação de cada etapa da POC |
| `evidencias/` | Respostas do Piano e registros do coletor, sem dado pessoal (ver `evidencias/README.md`) |
| `fontes/tiny/<data>/<marca>/` | Cópias formatadas do tiny.js + `SHA1SUMS` |
| `ferramentas/coletor.user.js` | Userscript que registra as decisões do Piano. No console: `pianoInv.cenario('...')`, `pianoInv.ver()`, `pianoInv.baixar()`, `pianoInv.limpar()`. A linha `[piano-inv]` pode não aparecer no console: confira com `pianoInv.ver().length` |
| `ferramentas/baixar-tiny.mjs` | Verifica se o tiny mudou; `--salvar` grava nova cópia datada |
| `poc/` | Userscripts da POC e testes (`poc/README.md`) |
| `restrito/` | Fora do git. Riscos de segurança |

## Comandos

```
cd poc && npm install && npm test          # gera poc/poc-botao.user.js e roda os testes da POC
cd poc && npm run build                    # só gera o userscript
node ferramentas/baixar-tiny.mjs           # o tiny mudou desde a última cópia? (exit 1 se mudou)
node ferramentas/baixar-tiny.mjs --salvar  # grava a nova cópia em fontes/tiny/<hoje>/
```

Baixar o tiny de uma marca à mão: o servidor escolhe o bundle pelo Referer (header `x-brand-detected`).

```
curl -H "Referer: https://oglobo.globo.com/" -H "Origin: https://oglobo.globo.com" https://static.infoglobo.com.br/paywall/js/tiny.js
```

## O que depende de uma pessoa

Testes no navegador, acesso ao painel do Piano e logins em contas reais. Quando o próximo passo exigir isso, prepare o que puder (snippet de console, instruções) e peça.
