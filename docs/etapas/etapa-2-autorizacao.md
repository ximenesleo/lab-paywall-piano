# Etapa 2: ocultar botão para autorizado

## Objetivo

Ocultar o botão "Assine" quando o Barramento confirmar que o usuário está autorizado. A etapa continua independente do Piano e do tiny; a VIP list fica fora do escopo.

## Comportamento atual

No tiny do O Globo, a autorização é consultada por POST ao Barramento com `usuarioId` e `codigoProduto: OG03`; a aplicação usa o produto `6907` e o header `ig-consumidor: tiny-oglobo`. A resposta contém `autorizado` e `motivo`. O tiny também consulta uma VIP list, que não faz parte desta etapa.

Referências à cópia do tiny de 18/12/2026: `tiny.pretty.js:200-213` extrai o claim `globoId` do cookie; `auth.0fcf4adf.tiny.pretty.js:187-300` monta a chamada; `main.8f679f9b.tiny.pretty.js:2348-2355` define produto e código. Arquivos em `fontes/tiny/2026-12-18/oglobo/`.

## Comportamento da POC

- Sem cookie `GLOBO_ID`: considera visitante anônimo e exibe o botão sem chamar o Barramento.
- Com `GLOBO_ID`: extrai o claim `globoId` do JWT do cookie e consulta o Barramento antes de decidir.
- A POC mantém a rota rápida e envia o claim como `usuarioId`; não usa o access token armazenado pela GCOM.
- `autorizado=true`: não exibe o botão.
- `autorizado=false`: mantém a regra da etapa 1 e exibe o botão conforme o medidor.
- `motivo=nao_autenticado_globo_id`: segue o comportamento do tiny e trata como autorizado.
- Erro de rede, timeout de 15 s, status HTTP não bem-sucedido, resposta inválida ou contingência: não exibe o botão e apresenta o erro no painel e no console.
- A VIP list, o cache `_utp` e a consulta de `situacaoPagamento` não são implementados nesta etapa.

## Como testar

1. Rode `cd poc && npm test`; isso gera o userscript v0.4.3 e testa os fluxos simulados.
2. No Firefox, atualize o userscript no Tampermonkey. Mantenha o uBlock bloqueando tiny e Piano conforme `poc/README.md`.
3. Sem login, confirme no painel `autorização: anônimo` e que o botão aparece.
4. Com uma conta logada não autorizada, confirme `autorização: não autorizado` e que o botão aparece.
5. Com uma conta autorizada pela VPN, confirme `autorização: autorizado` e que o botão não aparece.
6. Com uma conta logada, para testar a falha adicione temporariamente `||api.infoglobo.com.br^` em **Meus filtros** do uBlock e recarregue. O botão deve ficar oculto e o painel deve mostrar o erro. Remova o filtro depois do teste.

## Diagnóstico de CORS

A consulta é cross-origin e usa JSON mais o header `ig-consumidor`, então o navegador pode enviar um preflight `OPTIONS` antes do `POST`.

- Limpe o filtro `poc` do Console para não ocultar mensagens do navegador; depois procure `api.infoglobo.com.br` na aba **Rede**.
- Na captura de 18/12/2026, `OPTIONS` retorna 200 e o `POST` responde com JSON; o header `Origin: https://oglobo.globo.com` é esperado.
- A resposta `OPTIONS` compartilhada em 18/12/2026 traz `Access-Control-Allow-Origin: *`, permite `POST` e permite `content-type` e `ig-consumidor`. Portanto, o preflight CORS parece permitido.
- Em um teste logado com a v0.4.1, o `POST` respondeu `autorizado=false`, `motivo=UserNotFound_GLOBID`; a POC havia enviado o valor bruto do cookie, que é um JWT, em vez do claim `globoId`. A v0.4.2 corrige a extração antes do envio.
- Em 18/12/2026, no Firefox com a v0.4.2, o Barramento respondeu `autorizado=true`; o painel da POC mudou para autorizado e o botão foi ocultado. O valor enviado em `usuarioId` tem formato de token; a POC envia a claim `globoId` como recebida, sem decodificá-la novamente. Nenhum token ou identificador foi registrado.
- Outra resposta do Barramento na v0.4.2 foi HTTP 200 com `autorizado=false`, `motivo=INEXISTENTE`; o painel mostrou "não autorizado" e a POC exibiu o botão.
- Também foi observado `NetworkError` no primeiro pageview após autenticação; em carregamentos seguintes o fluxo funciona. A v0.4.3 faz uma nova tentativa após 500 ms apenas para falha de rede. O prazo total é de 15 s; se a segunda tentativa falhar, a POC continua fail-closed.
- Ainda falta validar a nova tentativa no Firefox, visitante anônimo e falha após 15 s. Se o `POST` não responder no prazo total, a POC aborta a chamada e falha fechada.
- Se não houver `OPTIONS`, confira se a extensão ou a rede bloqueou a requisição antes de ela chegar à API.

O GA continua simulado. Não registre cookies, IDs ou respostas pessoais em evidências versionadas.
