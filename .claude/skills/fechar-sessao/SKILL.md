---
name: fechar-sessao
description: Atualiza docs/status.md e docs/decisoes.md com o que foi feito na sessão, para a próxima pessoa (ou o próximo Claude) continuar de onde parou. Use ao terminar um bloco de trabalho ou quando pedirem para "registrar", "atualizar o histórico" ou "fechar".
---

# Fechar a sessão

1. Releia `docs/status.md` e `docs/decisoes.md`.
2. Liste o que mudou nesta sessão: arquivos criados ou alterados, testes rodados e resultado, o que foi testado no navegador e o que **não** foi.
3. Atualize `docs/status.md`:
   - "Última atualização" com a data de hoje (dd/mm/aaaa);
   - mova para "Feito" o que terminou, dizendo como foi verificado (teste automatizado, navegador, só revisão);
   - reescreva "Próximo passo" em ordem de prioridade, marcando o que depende de uma pessoa (navegador, painel, login);
   - em "Em aberto", responda ou acrescente perguntas.
4. Se o usuário tomou uma decisão (escopo, abordagem, o que fica de fora), acrescente no topo de `docs/decisoes.md`, com data e motivo. Opinião sua não é decisão.
5. Se mudou como algo funciona, atualize `docs/mecanismo.md` ou `docs/piano.md`. Não duplique: o status aponta para eles.
6. Riscos de segurança vão em `restrito/RISCOS.md`, nunca nos documentos versionados.
7. Rode `git status` e mostre ao usuário o que mudou. **Não faça commit sem pedido.**
