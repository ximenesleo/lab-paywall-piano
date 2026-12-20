# Solução da casa: proposta e restrições

## Relação com o purchase-flow-front

O front não carrega o Composer. Usa só o Cxense (`cx.cce.js`), em `app/utils/ltsPiano.js`, para enviar a conversão. O site ID do `o-globo` é o mesmo configurado no `load`. Sem o LTS, verificar se esse envio ainda tem outro uso antes de removê-lo.

## Pontos de atenção

- `runJs` executa na página qualquer JavaScript cadastrado no painel.
- O template analisado usa `postMessage` com destino `"*"` e não valida a origem do que recebe. Falta conferir se a página principal valida.
- Checar com o jurídico se o contrato restringe engenharia reversa ou produto concorrente. Não copiar código do SDK.

## Proposta de solução (ainda não validada)

Componentes: SDK web, motor de decisão, medidor, templates em CDN, painel, testes A/B e métricas. O mais difícil é o painel. O desenho completo, com diagramas e contratos, está em `arquitetura.md`.

Diretrizes sugeridas:
- Motor multimarca desde o início, com a marca como parâmetro
- Catálogo fechado de ações, sem equivalente ao `runJs`
- Login e assinatura validados no servidor

## Entrega do conteúdo protegido (proposta de 19/12/2026, ainda não validada)

### Problema

Hoje a matéria chega completa no HTML, e a barreira só a esconde no navegador. Isso vale para o Piano e para a POC (etapa 3). Qualquer proteção feita só no navegador pode ser contornada. Detalhes em `restrito/RISCOS.md`, item 6.

### Princípio

O servidor só entrega o texto completo depois de decidir. A decisão usa a autorização (Barramento) e o medidor, os dois avaliados no servidor. O navegador continua cuidando da exibição: barreira, mobiliários e métricas.

### Alternativas

| | A. Corte no servidor + corpo por API | B. Duas versões em cache na borda |
|---|---|---|
| Como funciona | O HTML sai com o lide e o 1º parágrafo. O corpo vem de uma API, que valida o token e o medidor antes de responder | O CMS gera a versão completa e a cortada. A borda (CDN) escolhe qual entregar a partir de um token assinado com o direito do leitor |
| Vantagem | Simples de entender. Não depende da CDN | Mantém o cache e uma requisição só |
| Custo | Uma requisição a mais por matéria. O corpo é montado no navegador | Exige lógica na borda e um token assinado. A emissão e a renovação do token precisam de um serviço |
| Quem muda | CMS (render cortado) + API nova | CMS (duas versões) + CDN |

### Pontos a resolver em qualquer alternativa

- **Buscadores:** o robô precisa receber o texto completo. A página já marca o conteúdo pago (`isAccessibleForFree` e `cssSelector`). O robô deve ser identificado no servidor, por DNS reverso, e não pelo User-Agent, como hoje.
- **Medidor do anônimo:** mesmo no servidor, ele depende de um cookie ou de um identificador do navegador. No conteúdo poroso, a perda é aceitável, porque o vazamento é proposital. No conteúdo exclusivo não há medidor: só o assinante recebe o texto.
- **Cache:** a versão cortada é igual para todos os anônimos e pode ficar em cache. O conteúdo completo depende do leitor.
- **Falha da autorização:** hoje a matéria fica aberta quando o Piano falha. Com o corte no servidor, falhar fechado significa bloquear o assinante, e falhar aberto significa entregar o texto. É preciso escolher por tipo de conteúdo.
- **Medição:** a decisão no servidor passa a ser a fonte das métricas de exibição da barreira (equivalente ao `logExecutionStats`).

### Ordem sugerida

1. **Conteúdo exclusivo:** sempre cortado, e só o assinante recebe o corpo. Não tem medidor e é o caso mais simples.
2. **Conteúdo poroso:** depende do medidor no servidor.

Isso é a etapa 5 da POC (`etapas/README.md`). Não dá para simular com userscript, porque o HTML completo já chegou quando o script roda.

### Perguntas para o time do CMS e da CDN

- O CMS consegue renderizar a matéria cortada, além da completa?
- A CDN atual permite lógica na borda (ler um cookie ou token e escolher a versão)?
- Já existe alguma API que entregue o corpo da matéria separado do HTML?
- Como o robô do Google é tratado hoje no cache e no CMS?

## Ordem sugerida do projeto

1. Inventário, começando pelo O Globo de ponta a ponta
2. Piloto com o botão "Assine"
3. Modo sombra: decidir em paralelo ao Piano, sem exibir
4. Medidor e paywall, por percentual de tráfego e com retorno rápido
