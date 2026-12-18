# Coletas por cenário: O Globo

Observações feitas com o coletor (`ferramentas/coletor.user.js`). Os registros brutos estão em `evidencias/`. São evidência do comportamento do Piano; as regras do painel estão fora do escopo por enquanto.


Variáveis globais lidas pelo `runJs`: `tipoConteudoPiano`, `conteudoExclusivo`, `nomeEditoriaPiano`, `nomeSubeditoriaPiano`. Em `tp.customVariables`: `logado`, `referrer`.

## Home, deslogado, desktop (17 e 18/12/2026)

10 carregamentos com o mesmo resultado. O `execute` devolve **15 experiências `LIVE`**, mais que as 6 da análise manual. A `EXG8E6EYZ2JG` aparece, então a hipótese das variáveis faltando não se confirma.

| ID | Título | O que fez para o anônimo |
|---|---|---|
| EXM4CPLRQH3R | Edição Digital | Segmento "Deslogado" deu verdadeiro. Um `runJs` define `window.glbBannersConsumer` (banner `banner-service-edicaodigital`) e chama `window.Piano.components.BannersConsumer()`, um componente do próprio site |
| EXLVNC5FKGHU | O Globo - Ebook | Segmento deu falso |
| EXDE2XAMFW6E | Medicao LTS | Segmento deu verdadeiro e houve um `nonSite`. Fora do escopo (LTS) |
| EXNVOIK9Q7HL | Topo de Funil | Segmento "Alta Propensão" deu verdadeiro (no dia 17 tinha sido "Baixa Propensão"). Um `runJs` envia `EventoGAPiano` com o rótulo fixo `semcookie_alta`, então o rótulo depende do segmento LTS |
| EX8D7KOIVHQ9 | newsletter event click | Templates `OTG5L8X9ASFC` e `OTF0CHW3WJT7` em `.mobiliarioNaoBarreira`, exibidos ao clicar. Também um `setResponseVariable` com `template`, `acaoGa` e `rotuloGa` |
| EXUY6TIE3AE9 | 2026 NAO BARREIRA - ASSINANTE | Segmento deu falso e houve um `nonSite` |
| EXG8E6EYZ2JG | Mobiliários - Lago, Recorrente (90 Dias), Novo/Desconhecido | Botão "Assine" (`OT3OH16KADTT`, variante `OTVWKFKEB7ODA`) em `.mobiliarioBotao`, depois de 3 s. Rodapé (`OTUE3JOGQGXM`, variante `OTVESVXWGNBTV`) em `.mobiliarioFooter`. Medidor `contador_diario_novo_desconhecido` com `maxViews` 1, já expirado (`meterExpired`) |
| EXRFLF14LCJU, EXYPDICO2MO6, EXGR149BQ62E, EXBR52IGRFJZ, EXBNBAUNSLS0, EXLX5NTU0AXH, EXRBEPJ0JXBJ, EXAZC2CV8QBG | Onboarding, Copa, Clube Botão, AdBlock, ENEM, TikTok, Clube Footer, Ex-assinante | Não geraram eventos para o anônimo |

Sinais lidos em `custom_variables` (entrada do motor): `logado`, `autorizado`, `motivo`, `exAssinante`, `GloboIdTrue`, `semPaywall`, `publicacaoFechada`, `conteudoExclusivo`, `giftUrl`, `emailNewswall`, `buscador`, `utm`, `campanha`, `brandTier`, `brandSpecific`, `temCluster`, o `referrer` e cerca de 20 flags `cohort_*` (assinante por produto, estado, interesse, endereço inválido, cluster).

O `setResponseVariable` é como as experiências passam ao site o template e os dados de GA (`acaoGa`, `rotuloGa`). O motor novo precisa de um equivalente.

## Matéria aberta, deslogado, desktop (18/12/2026)

Matéria de economia: `tags=materia`, `content_type=article`, `tipoConteudoPiano=materia`, `nomeEditoriaPiano=economia`, `conteudoExclusivo=false`.

- O medidor muda de nome: na matéria é `contador_barreira_paywall_novo`, com `maxViews` 1. Na primeira matéria ele fica `meterActive`, com `views` 1 e `viewsLeft` 0. Na home era `contador_diario_novo_desconhecido`.
- Os mobiliários vêm de outra experiência, `EXKO2Z3HI4Z0`, que não aparece na home. Ela usa os mesmos templates: botão `OT3OH16KADTT` em `.mobiliarioBotao` e rodapé `OTUE3JOGQGXM` em `.mobiliarioFooter`.
- Também disparam o `nonSite` da Medicao LTS, o `runJs` do Topo de Funil, os templates de newsletter (`EX8D7KOIVHQ9`) e o `nonSite` de `EXUY6TIE3AE9`.
- A Edição Digital (banner) não dispara na matéria.

## Segunda matéria, com barreira (18/12/2026)

A barreira apareceu na tela.

- Quem a exibe é a experiência `EXFZU58HFDKH`: template `OTWQSL122J5D` em `.barreiraJornada`, `inline`, sem gatilho. A experiência também dispara um `setResponseVariable` e um `runJs`.
- Entra outro medidor, `contador_rmkt`, com `maxViews` 2. Ele estava em `views` 1 e `viewsLeft` 1, ainda `meterActive`. Ou seja, a barreira aparece com esse medidor ativo, e a regra exata ainda está em aberto: falta ver o `runJs` e o painel.
- O mobiliário de `EXKO2Z3HI4Z0` (botão e rodapé) não aparece com a barreira.
- O `setResponseVariable` envia `template=barreiraJornada` e `rotuloGa=semcookie_dm_pd_jantiga`.
- O `runJs` ("Run JS Esconder Materia") remove do DOM a imagem principal, o subtítulo, o player de áudio, os anúncios, o "leia mais" e os parágrafos da matéria. No lugar do primeiro parágrafo, insere um aviso "Conteúdo exclusivo para assinantes" com link para `https://assine.oglobo.globo.com/`, montado com HTML e CSS dentro do próprio snippet. Ele também tira as classes `paywall` e `cropped`.
- **O paywall é só no navegador.** Baixamos o HTML da matéria sem cookies (`curl`, 18/12): ele traz o texto completo (39 blocos `mc-column content-text`, cerca de 11,7 mil caracteres). O texto é escondido no navegador (ver `restrito/RISCOS.md`, item 6). Isso responde, para matérias medidas do O Globo, a pergunta em aberto sobre bloqueio no servidor. Falta conferir a matéria exclusiva.

## Matéria exclusiva, deslogado, desktop (18/12/2026)

- Post de blog sem exclusividade (Lauro Jardim): o medidor é outro, `contador_barreira_paywall` (sem `_novo`), com `maxViews` 1 e `meterActive`. A experiência é `EXO7S1EOUGHA` ("Contador Barreiras Poroso") e só gera um `nonSite`. Não houve barreira.
- Coluna exclusiva (`conteudoExclusivo=true`, Marcelo Ninio): `EXFZU58HFDKH` com o medidor `contador_rmkt`, que tem `maxViews` 2.
  - Na 1ª visita o medidor ficou `meterActive`, e o módulo "Pywll Excl Gabigol" mostrou a barreira `OTWQSL122J5D` em `.barreiraJornada`.
  - Na 2ª visita o medidor ficou `meterExpired`, e o módulo "Barreira RMKT EXC Gabigol" mostrou o mesmo template.
  - Nas duas, o "Run JS Esconder Materia" apagou a matéria.
  - A barreira aparece com o medidor ativo ou expirado. Nesse caso, quem decide é o conteúdo ser exclusivo, e não o medidor.
- **A coluna exclusiva também chega completa no HTML.** Baixamos sem cookies em 18/12: 9 blocos, cerca de 4,4 mil caracteres, e o último parágrafo termina a frase. Não há marcação `cropped`. Então o conteúdo exclusivo também é só escondido no navegador.
- A "segunda matéria" com barreira, da coleta anterior (OMC/tarifaço), **era exclusiva** (`conteudoExclusivo=true`). Então todas as barreiras vistas até agora foram de conteúdo exclusivo. Ainda não vimos uma barreira por medidor estourado em matéria comum.

## Matéria comum com medidor estourado, deslogado, desktop (18/12/2026)

Usamos a mesma matéria de economia da primeira coleta, aberta de novo (`conteudoExclusivo=false`). A barreira apareceu.

- `contador_barreira_paywall_novo` ficou com `totalViews` 2. Isso indica que a mesma URL conta de novo: o medidor não deduplica por matéria.
- A experiência `EXKO2Z3HI4Z0` (a mesma dos mobiliários na primeira visita) mudou de comportamento:
  - o módulo "Contador Barreiras Poroso" ficou `meterExpired`;
  - o módulo "Contador Rmkt" ficou `meterActive`;
  - o módulo `og_loginporoso_semcookie` mostrou a barreira `OTWQSL122J5D` em `.barreiraJornada`;
  - o `setResponseVariable` e o "Run JS Esconder Materia" também dispararam.
- A barreira de medidor e a de conteúdo exclusivo usam **o mesmo template e o mesmo `runJs`**, mas vêm de experiências diferentes: `EXKO2Z3HI4Z0` na matéria comum, `EXFZU58HFDKH` na exclusiva.
- **Regra observada para o anônimo:** 1 matéria comum grátis; da 2ª em diante, barreira. Conteúdo exclusivo sempre tem barreira.

## Página de newsletters, deslogado, desktop (18/12/2026)

`https://oglobo.globo.com/newsletter/` redireciona para `/newsletter/cardapio/`. Para o Piano, é uma página como a home: `tags=Página`, `content_type=website`, `nomeEditoriaPiano=newsletter`. As decisões são as mesmas da home, inclusive o banner da Edição Digital, os mobiliários de `EXG8E6EYZ2JG` e o medidor diário estourado. O `runJs` do Topo de Funil acrescenta `_nl` ao rótulo.

Ao clicar em "inscrever", um usuário deslogado recebe um **pedido de login**. Esse pedido vem da experiência `EX8D7KOIVHQ9`, que já chega na resposta do `execute` e só é exibida no clique:

| Botão clicado | Template | `rotuloGa` | O que aparece |
|---|---|---|---|
| `.news_exclusive`, `.paywall-news-exclusive` | `OTG5L8X9ASFC` | `newsletter_ven_desl_jantiga` | Newsletter exclusiva: convite para assinar |
| `.carousel-preview__button-subscribe`, `.carousel-news__card-subscribe--default`, `.paywall-news-default` | `OTF0CHW3WJT7` | `newsletter_cad_desl_jantiga` | Newsletter comum: pedido de login |

Confirmado na tela em 18/12: na newsletter comum aparece um pedido de login; na exclusiva, um convite para assinar.

## Home, logado sem assinatura, desktop (18/12/2026)

Usamos a conta pessoal do usuário, que não tem assinatura. Antes de compartilhar, conferimos que o registro não tinha dado pessoal. Os únicos números longos eram IDs de módulo.

- `custom_variables`: `logado=true`, `GloboIdTrue=true`, `autorizado=false`, `motivo=inexistente` (deslogado era `not authenticated (oidc)`). `acessos` veio vazio.
- Edição Digital (`EXM4CPLRQH3R`): o segmento "Logado Não Assinante" deu verdadeiro e o banner é o mesmo.
- Newsletter (`EX8D7KOIVHQ9`): o segmento "Logado não autorizado" deu verdadeiro. Agora só chega o template da newsletter exclusiva (`OTG5L8X9ASFC`, venda). O pedido de login da newsletter comum (`OTF0CHW3WJT7`) não é enviado.
- Mobiliários (`EXG8E6EYZ2JG`): o logado recebe os mesmos módulos **"Botão Assine Deslogado Gabigol Desk"** e **"Footer Deslogado Gabigol"**. Apesar do nome "Deslogado", eles também valem para o logado sem assinatura.
- Topo de Funil: continua "Alta Propensão". O rótulo passa a ter `log` no lugar de `desl`.
- **O medidor parece ser do navegador, não da conta.** `contador_diario_novo_desconhecido` continuou somando (`totalViews` 50) depois do login, e o segmento continua "Novo/Desconhecido".

## Matéria comum, logado sem assinatura, desktop (18/12/2026)

Matéria de cultura, `conteudoExclusivo=false`. A barreira pediu assinatura.

- **A conta usada é de ex-assinante.** Os segmentos "Ex-assinante" (Topo de Funil) e "ex assinantes" (`EXAZC2CV8QBG`) deram verdadeiros. O site também manda `exAssinante=true`, **mas só a partir do 2º carregamento depois do login**: no 1º, a variável veio falsa e o Piano tratou a conta como logado comum. Parece uma consulta assíncrona que fica em cache depois. Na prática, este cenário é "logado ex-assinante", e ainda falta um "logado que nunca assinou".
- Variáveis que só aparecem quando logado ou na matéria: `motivoAutorizado` (vazio no 1º carregamento, `false` depois), `hardnews` e `radar` (verdadeiras na matéria de cultura; parecem marcações do conteúdo).
- A barreira vem de outra experiência, `EXAZC2CV8QBG` ("Ex-assinante - Experiência Única"), com o medidor `contador_rmkt` `meterExpired` (`totalViews` 4). Ela usa **outro template, `OTHPQNWSO95A`** (variante `OTV4W2TQ7BLA9`), também em `.barreiraJornada`, e `rotuloGa=exass_dm_rmkt_jantiga`. O "Run JS Esconder Materia" é **idêntico** ao do anônimo (mesmo hash). Esse snippet escreve "Conteúdo exclusivo para assinantes" mesmo quando a matéria não é exclusiva.
- O segmento "Demais ex assinantes" deu falso. Há, portanto, pelo menos duas subdivisões de ex-assinante.
- `EXKO2Z3HI4Z0`, a barreira de medidor do anônimo, não disparou.

## Home, autorizado como funcionário (VPN), desktop (18/12/2026)

A mesma conta pessoal, conectada à VPN da empresa. `custom_variables`: `logado=true`, `autorizado=true`, `motivo=autorizado`, `motivoAutorizado=funcionario`, `exAssinante=true`.

- **A liberação vem do site, não do Piano.** `acessos` (a lista de acessos do Piano) veio vazia. Quem decide é o `autorizado`/`motivoAutorizado` que o site envia. Isso também mostra que existe liberação sem assinatura (funcionário pela rede). O motor novo precisa receber o "autorizado + motivo" da fonte do site.
- Edição Digital (`EXM4CPLRQH3R`): o segmento "Logado Assinante" deu verdadeiro e o banner é o mesmo.
- Ebook (`EXLVNC5FKGHU`), NAO BARREIRA (`EXUY6TIE3AE9`) e newsletter (`EX8D7KOIVHQ9`, segmento "Logado autorizado") geram só `nonSite`. Não há mais template de newsletter: o autorizado se inscreve direto.
- Clube Botão (`EXGR149BQ62E`, segmento "Autorizado"): o template **`OT8H1OWLHPXX`** ("Botao Clube desk") em `.mobiliarioBotao`, no lugar do botão "Assine".
- Clube Footer (`EXRBEPJ0JXBJ`): o template **`OTPCU9GFTCA7`** ("footer cube desk") em `.mobiliarioFooter`. Tem um medidor de frequência, **"1 pageview por dia"** (`maxViews` 1, `meterActive`), e os segmentos "Home (Pages)" e "Matérias (Multicontent)".
- **Não disparam para o autorizado:** Topo de Funil (`EXNVOIK9Q7HL`), os mobiliários de venda (`EXG8E6EYZ2JG`) e as barreiras.

**Medidores vistos até agora:** `contador_diario_novo_desconhecido` (home), `contador_barreira_paywall_novo` (matéria, visitante novo), `contador_barreira_paywall` (matéria), `contador_rmkt` (exclusiva / remarketing). O `totalViews` acumula entre as visitas.
