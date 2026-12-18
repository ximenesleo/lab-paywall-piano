# Evidências

Respostas do Piano e registros do coletor (`ferramentas/coletor.user.js`). **Nenhum arquivo pode ter dado pessoal**: e-mail, globoId, IDs de usuário, tokens, cookies. Revise o JSON antes de commitar (o skill `/nova-coleta` faz essa verificação).

Nomes no formato `<marca>-<cenário>-<dispositivo>.json`.

| Arquivo | Conteúdo |
|---|---|
| `oglobo-load.js` | Resposta do `load` (bootstrap da conta) |
| `oglobo-execute-anonimo.json` | Resposta do `execute`, sem identificadores (17/12) |
| `oglobo-template-OT3OH16KADTT.html` | Template do botão "Assine" servido pelo Piano |
| `oglobo-home-deslogado-desktop.json` | 14 registros: home, deslogado, desktop (17 e 18/12) |
| `oglobo-materias-deslogado-desktop.json` | 9 registros: matéria aberta, exclusivas e passagens pela home, deslogado, desktop (18/12) |
| `oglobo-medidor-deslogado-desktop.json` | 2 registros: home e matéria comum com medidor estourado, deslogado, desktop (18/12) |
| `oglobo-newsletter-deslogado-desktop.json` | 1 registro: página de newsletters, deslogado, desktop (18/12) |
| `oglobo-logado-exassinante-desktop.json` | 6 registros: login, home e matéria; conta ex-assinante, desktop (18/12). Sem e-mail nem ID; o único `[oculto]` é um `currentUrl` da volta do login |

A interpretação de cada coleta está em `docs/coletas/`.
