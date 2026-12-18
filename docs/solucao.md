# Solução da casa: proposta e restrições

## Relação com o purchase-flow-front

O front não carrega o Composer. Usa só o Cxense (`cx.cce.js`), em `app/utils/ltsPiano.js`, para enviar a conversão. O site ID do `o-globo` é o mesmo configurado no `load`. Sem o LTS, verificar se esse envio ainda tem outro uso antes de removê-lo.

## Pontos de atenção

- `runJs` executa na página qualquer JavaScript cadastrado no painel.
- O template analisado usa `postMessage` com destino `"*"` e não valida a origem do que recebe. Falta conferir se a página principal valida.
- Checar com o jurídico se o contrato restringe engenharia reversa ou produto concorrente. Não copiar código do SDK.

## Proposta de solução (ainda não validada)

Componentes: SDK web, motor de decisão, medidor, templates em CDN, painel, testes A/B e métricas. O mais difícil é o painel.

Diretrizes sugeridas:
- Motor multimarca desde o início, com a marca como parâmetro
- Catálogo fechado de ações, sem equivalente ao `runJs`
- Login e assinatura validados no servidor

Ordem sugerida:
1. Inventário, começando pelo O Globo de ponta a ponta
2. Piloto com o botão "Assine"
3. Modo sombra: decidir em paralelo ao Piano, sem exibir
4. Medidor e paywall, por percentual de tráfego e com retorno rápido
