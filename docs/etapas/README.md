# Etapas da POC

Cada etapa reproduz uma funcionalidade sem nada do Piano (ver `../decisoes.md`). Uma etapa termina quando funciona no navegador com o tiny e o Piano bloqueados e tem testes em `poc/test/`.

| # | Etapa | Situação | Onde |
|---|---|---|---|
| 1 | Botão "Assine" no topo, com contador diário de pageviews e métricas no formato do tiny | v0.3.1 conferida no Firefox (18/12/2026), com botão inteiro e tiny/Piano bloqueados; 19 testes automatizados passando | `poc/README.md`, `poc/poc-botao.user.js` |
| 2 | Ocultar o botão para quem é autorizado (Barramento) | v0.4.3: retry único após falha de rede, 28 testes automatizados; Firefox confirmou os resultados autorizado e não autorizado; validar retry no navegador, visitante anônimo e timeout | `etapa-2-autorizacao.md` |
| 3 | Experiências publicadas (regras como dados) + barreira do conteúdo poroso + assinante sem intervenção | v0.5.0 implementada (19/12/2026), 42 testes automatizados; falta conferir no Firefox | `etapa-3-experiencias.md` |
| 4 | Configuração servida por URL (simula a publicação do admin) e rodapé (`.mobiliarioFooter`) | candidata | — |
| 5 | Medidor e decisão no servidor, com bloqueio de conteúdo | candidata | — |

Para cada etapa nova, crie aqui `etapa-<n>-<nome>.md` com: o que o Piano/tiny faz hoje (com referência a `mecanismo.md`), o que a POC vai fazer, o que fica de fora e como testar.
