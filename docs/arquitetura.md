# Arquitetura da solução da casa (system design)

Versão de 19/12/2026. É uma proposta, ainda não validada com os times de plataforma, CMS e dados. Ela parte do que a POC já demonstrou (etapas 1 a 3, `poc/README.md`) e de `solucao.md`.

## Objetivo

Substituir o Piano Composer e o tiny em todas as marcas, mantendo o mecanismo:

1. Alguém cria a experiência num **admin**.
2. O admin **publica** as regras.
3. A cada pageview, o **site** coleta o contexto, um **motor** decide, e o site aplica a decisão: barreira, mobiliários, sinais para a publicidade.
4. **Métricas** voltam para o GA e para os relatórios do admin.

Fora do escopo: propensão (LTS) e as regras de cada experiência do painel atual.

## Componentes

```mermaid
flowchart LR
  subgraph Redacao["Produto / Marketing"]
    Pessoa["Pessoa no admin"]
  end

  subgraph Admin["Admin"]
    UI["Interface do admin<br/>experiências, mobiliários, medidores"]
    Val["Validação<br/>(mesmas regras do motor)"]
    Pub[("Publicações<br/>versionadas por marca")]
  end

  subgraph Servidor["Plataforma de decisão"]
    Dec["Serviço de decisão<br/>POST /decidir"]
    Motor["Motor<br/>(motor.js)"]
    Med[("Medidores")]
    Col["Coletores do servidor<br/>Barramento, VIP, Audiência, Lakshmi"]
    Ev["Coletor de eventos"]
  end

  subgraph Navegador["Site (navegador)"]
    SDK["SDK web<br/>substitui tiny + Piano"]
    Tpl["Templates<br/>(CDN)"]
  end

  DW[("Base de dados<br/>analítica")]
  GA["GA / dataLayer"]

  Pessoa --> UI --> Val --> Pub
  Pub -- "versão ativa (cache)" --> Dec
  SDK -- "contexto da página + ids" --> Dec
  Dec --> Col
  Dec <--> Med
  Dec --> Motor
  Dec -- "ações + execucaoId" --> SDK
  SDK --> Tpl
  SDK -- "EventoGAPiano" --> GA
  SDK -- "exibição / clique" --> Ev
  Dec -- "execução" --> Ev
  Ev --> DW --> UI
```

| Componente | Papel | Substitui | Na POC hoje |
|---|---|---|---|
| **Admin** | Cria e edita experiências, mobiliários e medidores. Valida, versiona e publica. Mostra relatórios | Painel do Composer | Não existe. A publicação é editada à mão |
| **Publicações** | JSON imutável por marca e versão: catálogo de variáveis, medidores e experiências em ordem | Configuração das experiências no Piano | [`poc/src/publicacao.json`](../poc/src/publicacao.json), embutido no build |
| **Serviço de decisão** | Recebe o contexto, completa com os coletores do servidor, roda o motor e devolve as ações | `execute` do Piano | O motor roda no navegador, dentro do userscript |
| **Motor** | Função pura: publicação + variáveis + medidores → ações | Composer | [`poc/src/motor.js`](../poc/src/motor.js), pronto para ir ao servidor |
| **Medidores** | Contagem por leitor, por medidor e por janela | Medidores do Piano | `localStorage`, [`poc/src/medidor.js`](../poc/src/medidor.js) |
| **Coletores do servidor** | Autorização (Barramento + VIP), cluster da Audiência, gift URL | Módulo de auth do tiny + custom variables | Só o Barramento, chamado pelo navegador |
| **SDK web** | Coleta o contexto da página, chama a decisão, cria containers, renderiza templates, envia métricas e sinais de publicidade | tiny + `tinypass.min.js` | O userscript inteiro |
| **Templates** | Mobiliários e barreira, de um catálogo fechado. O admin muda textos, imagens e ofertas, mas não código | Templates do Piano (iframe) | [`poc/src/renderizadores/`](../poc/src/renderizadores/) |
| **Coletor de eventos** | Recebe a execução de cada decisão e as exibições e cliques | `logExecutionStats` | Só registra no console e no `estado()` |

## A publicação: do admin até a decisão

O arquivo de regras da POC é exatamente o que o admin produziria. O admin não fala com o site: ele grava uma nova versão, e o serviço de decisão passa a usá-la.

```mermaid
sequenceDiagram
  actor P as Pessoa
  participant A as Admin
  participant R as Publicações
  participant D as Serviço de decisão

  P->>A: edita a experiência
  A->>A: valida (catálogo, operadores, tipos)
  A-->>P: erros, se houver
  P->>A: pré-visualiza e publica
  A->>R: grava oglobo v28 (imutável) e marca como ativa
  R-->>D: avisa a nova versão (ou D consulta periodicamente)
  D->>D: troca o cache para v28
  Note over D: decisões novas usam v28<br/>e registram a versão usada
  P->>A: voltar para v27
  A->>R: marca v27 como ativa
```

Regras:

- **Cada publicação é imutável e tem versão.** Voltar atrás é ativar a versão anterior.
- **A validação é a mesma do motor** (`validarPublicacao`). Uma publicação que o motor recusaria não pode ser publicada.
- **O catálogo de variáveis é parte da publicação.** O admin só oferece as variáveis que o SDK e os coletores do servidor sabem preencher. Uma variável nova exige código antes de aparecer no admin.
- **Uma publicação por marca.** O motor e o SDK são os mesmos; a marca é um parâmetro.
- **As regras não vão para o navegador.** O SDK recebe só as ações decididas.

### Formato (o da POC)

```json
{
  "marca": "oglobo",
  "versao": 1,
  "variaveis": { "conteudoExclusivo": { "tipo": "booleano", "fonte": "pagina" } },
  "medidores": { "porosas_diario": { "janela": "dia", "conta": [ { "variavel": "...", "op": "=", "valor": "..." } ] } },
  "experiencias": [
    { "id": "...", "condicoes": [ ... ], "acoes": [ { "tipo": "exibirTemplate", "template": "barreira", "container": "barreiraJornada", "respostas": { "rotuloGa": "..." } } ], "parar": true }
  ]
}
```

Para o admin, ainda faltam três itens no formato:
- um bloco de templates com os parâmetros editáveis (texto, imagem, oferta), referenciado pelas ações;
- outras janelas de medidor, além do dia;
- testes A/B, com divisão do tráfego por variante.

## Um pageview

```mermaid
sequenceDiagram
  participant S as SDK (navegador)
  participant D as Serviço de decisão
  participant B as Barramento / VIP
  participant M as Medidores
  participant E as Coletor de eventos

  S->>S: lê o contexto da página (CMS) e os ids (cookie GLOBO_ID, id do navegador)
  S->>D: POST /decidir {marca, url, variáveis da página, ids}
  par coletores do servidor
    D->>B: autorização
  and
    D->>M: conta o pageview nos medidores cujo "conta" ele atende
  end
  D->>D: motor (publicação ativa, variáveis, medidores)
  D->>E: execução {execucaoId, versão, experiências avaliadas}
  D-->>S: {execucaoId, versao, acoes[]}
  S->>S: aplica as ações (containers, templates, blockForAds/clearForAds)
  S->>E: exibição / clique {execucaoId, experiência}
  S->>S: EventoGAPiano no dataLayer
```

### Contratos

**`POST /decidir`**, pedido:

```json
{
  "marca": "oglobo",
  "url": "https://oglobo.globo.com/brasil/noticia/...",
  "pagina": { "tipoConteudoPiano": "materia", "conteudoExclusivo": false, "nomeEditoriaPiano": "brasil" },
  "dispositivo": "desk"
}
```

Os identificadores (sessão Globo ID e id do navegador) vão em cookies ou headers, nunca no corpo. O servidor não confia em nenhuma variável de usuário vinda do navegador: `logado`, `autorizado` e as contagens são calculados por ele.

**Resposta:**

```json
{
  "execucaoId": "…",
  "versao": 28,
  "acoes": [
    { "tipo": "exibirTemplate", "template": "barreira", "container": "barreiraJornada", "atrasoMs": 0,
      "respostas": { "acaoGa": "", "rotuloGa": "semcookie_dm_pd_jantiga" }, "tipoMobiliario": "venda",
      "experiencia": "barreira-poroso" }
  ]
}
```

**Evento** (no coletor de eventos):

```json
{ "execucaoId": "…", "marca": "oglobo", "versao": 28, "experiencia": "barreira-poroso", "evento": "exibicao", "em": "2026-12-19T10:00:00Z" }
```

Com a execução registrada pelo servidor e os eventos do navegador, os relatórios do admin contam execuções, exibições e cliques por experiência e versão. É o modelo do `logExecutionStats` (`mecanismo.md`, "Conteúdo do `logExecutionStats`"). O GA continua recebendo `EventoGAPiano` no formato atual.

## Onde cada variável é calculada

| Variável | Onde | Fonte |
|---|---|---|
| `tipoConteudoPiano`, `conteudoExclusivo`, `nomeEditoriaPiano`, `nomeProduto`, `semPaywall`, entidades | navegador → pedido | Inline do CMS. No futuro, o servidor pode obtê-las da própria URL, pelo CMS |
| `dispositivo`, `utm`, `referrer`, `buscador` | navegador → pedido | URL e tela |
| `cohort_*` (Permutive) | navegador → pedido | `localStorage._pdfps` |
| `logado`, `autorizado`, `motivo`, `situacaoPagamento` | **servidor** | Barramento + VIP, a partir da sessão |
| cluster, `exAssinante` | **servidor** | Audiência e Barramento |
| `giftUrl` | **servidor** | Lakshmi |
| medidores | **servidor** | Base de medidores |

## Falhas

| Falha | Comportamento |
|---|---|
| Serviço de decisão fora ou lento | O SDK não exibe nada e libera a publicidade (`clearForAds` com origem `fail_open`). Igual ao que acontece hoje quando o Piano falha |
| Barramento fora | A decisão não exibe barreira nem mobiliário (decisão de 18/12/2026) |
| Publicação inválida | Não pode ser publicada. Se chegar ao motor mesmo assim, nada é exibido, e o erro aparece |
| Template ou container desconhecido | A ação é ignorada e registrada como erro (catálogo fechado) |

## Entrega do conteúdo

Com o desenho acima, a barreira continua só no navegador, como no Piano. Para o texto não chegar a quem não tem direito, o serviço de decisão também precisa governar a entrega da matéria. A proposta e as perguntas para o CMS e a CDN estão em `solucao.md`, na seção "Entrega do conteúdo protegido".

## Da POC ao alvo

| Etapa | O que prova |
|---|---|
| 1 a 3 (feitas) | Mecanismo completo no navegador: publicação → variáveis → medidores → motor → ações → métricas |
| 4 | Publicação servida por URL (o admin publicando) e envio dos eventos de execução |
| 5 | Decisão e medidor no servidor, com a mesma publicação e o mesmo motor |
| Depois | Admin mínimo: editar a publicação, validar, publicar e voltar uma versão |

## Em aberto

- Onde a plataforma roda e qual time é dono dela.
- Orçamento de latência do `/decidir`. Hoje o Piano decide depois de esperar a autorização e o cluster; falta medir quanto isso leva.
- Base dos medidores (chave por navegador e por Globo ID) e por quanto tempo guardar.
- Se o SDK chama o `/decidir` direto ou se o CMS ou a borda já decide ao servir a página (ver "Entrega do conteúdo").
- Testes A/B: como dividir o tráfego e onde guardar a variante do leitor.
