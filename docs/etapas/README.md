# Etapas da POC

Cada etapa reproduz uma funcionalidade sem nada do Piano (ver `../decisoes.md`). Uma etapa termina quando funciona no navegador com o tiny e o Piano bloqueados e tem testes em `poc/test/`.

| # | Etapa | Situação | Onde |
|---|---|---|---|
| 1 | Botão "Assine" no topo, com contador diário de pageviews e métricas no formato do tiny | v0.1 funcionou no Firefox (18/12/2026); v0.3 (modular) a conferir | `poc/README.md`, `poc/poc-botao.user.js` |
| 2 | Ocultar o botão para quem é autorizado (Barramento) | candidata | — |
| 3 | Rodapé (`.mobiliarioFooter`) | candidata | — |
| 4 | Barreira com bloqueio de conteúdo | candidata | — |
| 5 | Medidor no servidor | candidata | — |

Para cada etapa nova, crie aqui `etapa-<n>-<nome>.md` com: o que o Piano/tiny faz hoje (com referência a `mecanismo.md`), o que a POC vai fazer, o que fica de fora e como testar.
