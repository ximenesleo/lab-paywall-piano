# Status

Última atualização: 19/12/2026

## Objetivo

Substituir o Piano por uma solução da casa, em **todas as marcas**. Não há prazo definido. Temos acesso ao painel do Piano. Decisões em `decisoes.md`.

## Feito

- Fluxo do SDK e do `execute` mapeado (O Globo): `piano.md`
- Mecanismo site ↔ Piano mapeado pelo código do tiny do O Globo: `mecanismo.md`
- tiny das três marcas (oglobo, valor, revistas) baixado e comparado: mesmo núcleo, configuração diferente (`mecanismo.md`, "Outras marcas")
- Coletor (`ferramentas/coletor.user.js`, v1.1) testado no Firefox
- Coletas do O Globo no desktop: deslogado (home, matéria, exclusiva, medidor, newsletter), logado ex-assinante (home, matéria) e autorizado por VPN (home): `coletas/oglobo.md`
- **POC etapa 1: botão "Assine" sem Piano** (`poc/`). A v0.1 e a v0.3.1 foram conferidas no Firefox em 18/12/2026 com tiny e Piano bloqueados. Na v0.3.1, o botão apareceu inteiro, o painel indicou `Piano/tiny: não executou ✓` e o log mostrou a métrica de exibição simulada com a etiqueta "POC editora". São 19 testes automatizados passando.
- **POC etapa 2: ocultação do botão para autorizado** (`poc/`, v0.4.3): consulta à rota rápida do Barramento; extrai o claim `globoId` do cookie JWT `GLOBO_ID` para o payload `usuarioId`, sem decodificar novamente o valor da claim. Após uma falha de rede, tenta uma vez após 500 ms; o limite total continua em 15 s e a falha final permanece fechada. 28 testes automatizados passando. No Firefox em 18/12/2026, `autorizado=true` atualizou o painel e ocultou o botão; `autorizado=false`, `motivo=INEXISTENTE`, atualizou o painel para não autorizado e exibiu o botão. Ainda falta conferir visitante anônimo, timeout e a nova tentativa no primeiro pageview após autenticação.
- **POC etapa 3: experiências publicadas** (`poc/`, v0.5.0, 19/12/2026). As regras viraram dados (`poc/src/publicacao.json`): catálogo de variáveis com os nomes das custom variables, medidores por regra e experiências em ordem com `parar`. O motor usa operadores genéricos e valida a publicação. As experiências validadoras são a barreira do conteúdo poroso a partir da 4ª matéria do dia e o assinante sem intervenção. São 42 testes automatizados passando, com fixture de matéria porosa. Falta conferir no Firefox.
- Repositório organizado para o time (`CLAUDE.md`, `docs/`, skills `/nova-coleta` e `/fechar-sessao`) e versionado com git local.

## Próximo passo

1. **Testar a POC v0.5.0 no Firefox** (roteiro em `docs/etapas/etapa-3-experiencias.md`): 4 matérias porosas deslogado (barreira na 4ª, sem botão), home e exclusiva sem contar no medidor, assinante sem barreira nem botão.
   - Em 19/12/2026, no Firefox, a barreira apareceu, e apagar o elemento pelo console não devolveu o texto. Mas o modo leitura mostrou a matéria inteira: é a mesma limitação do Piano (`restrito/RISCOS.md`, item 6).
   - **Entrega do conteúdo no servidor:** a proposta está em `docs/solucao.md` (19/12/2026). Levar as perguntas da seção "Perguntas para o time do CMS e da CDN".
2. **Testar a POC etapa 2 no Firefox** (`docs/etapas/etapa-2-autorizacao.md`): confirmar a recuperação no primeiro pageview após autenticação, testar visitante anônimo e falha após 15 s. Os cenários autorizado e não autorizado já foram confirmados em carregamentos que completaram a chamada.
3. Se o `POST` voltar a não responder, diagnosticar status/headers no Firefox e acionar o time dono da API.
4. **POC etapa 4 (candidata):** servir a publicação por URL, para simular o admin publicando, e enviar as métricas de execução a um endpoint próprio. Depois, rodapé; e medidor e decisão no servidor.
5. **Confirmar três hipóteses no navegador:**
   - o `_pdfps` ganha `133578` só depois do 1º carregamento após o login (`exAssinante`);
   - `hardnews`/`radar` vêm de `utag_data.entidades`;
   - onde está implementado o `window.Piano.components.BannersConsumer`, se estiver.
6. **Métricas do painel:** entender o que o Composer mostra a partir do `logExecutionStats` e da conversão via Cxense (`ltsPiano.js` no purchase-flow-front). Conferir no painel quais relatórios são usados de fato.
7. **Outras marcas:**
   - no painel, ver se a conta `VnaP3rYVKc` tem experiências das revistas, além das do Valor;
   - no navegador, abrir o Extra e ver se há chamada ao `execute` e com qual `aid`;
   - uma coleta deslogada no Valor e numa revista, com o coletor.
8. **Riscos** (`restrito/RISCOS.md`): levar à segurança da informação.
9. **Coletas por cenário** (prioridade menor): mobile, assinante pago, logado que nunca assinou.

## Em aberto

- O conteúdo exclusivo é bloqueado no servidor ou só escondido no navegador? No O Globo, só escondido no navegador, tanto na matéria medida quanto na exclusiva (18/12). Falta conferir as outras marcas.
- Entrega no servidor: corte + API ou duas versões na borda? Depende das respostas do time do CMS e da CDN (`docs/solucao.md`).
- Login e checkout são mesmo independentes do Piano em todas as marcas?
- Quais históricos o contrato permite exportar?
- `aid` das marcas: O Globo `GTCopIDc5z`; Valor, Valor One e Pipeline `VnaP3rYVKc`; Valor Investe `HRtdszONpu`; Revistas caem no padrão `VnaP3rYVKc` (o do Valor). Falta confirmar no painel se isso é intencional e como o Extra usa o Piano.
- Quais experiências ainda são necessárias?
- Quais experiências, em todas as marcas, usam segmentos LTS, e que regra entra no lugar?
- Checar com o jurídico se o contrato restringe engenharia reversa ou produto concorrente.
