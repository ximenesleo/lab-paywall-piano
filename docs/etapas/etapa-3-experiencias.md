# Etapa 3: experiências publicadas e barreira do conteúdo poroso

**Situação (19/12/2026):** implementada na v0.5.0, com 42 testes automatizados passando. Falta conferir no Firefox.

## Objetivo

Reproduzir o mecanismo do Piano de ponta a ponta: **configuração publicada → variáveis de contexto → motor → ações → métricas**. As regras deixam de estar no código e passam a ser dados, como sairiam do admin.

Duas experiências validam o mecanismo (decisão de 19/12/2026):

1. **Conteúdo poroso:** em matéria não exclusiva, os 3 primeiros pageviews porosos do dia são livres. Do 4º em diante, a barreira aparece.
2. **Assinante:** quem é autorizado não vê barreira nem mobiliário.

O botão "Assine" das etapas 1 e 2 continua, agora também descrito como experiência.

## Como o Piano faz hoje

- O site envia custom variables. As experiências do painel as comparam por nome (`mecanismo.md`, "Site → Piano").
- As experiências rodam em ordem. Um módulo pode encerrar a avaliação das seguintes.
- A barreira é um template em `.barreiraJornada`. O tiny dispara `blockForAds` e marca `window.hasPaywall=true` (`mecanismo.md`, "Handlers registrados").
- Com a barreira, o botão e o rodapé não aparecem (`coletas/oglobo.md`, "Segunda matéria, com barreira").
- A métrica é `Exibicao Barreira Venda`, com rótulo `og_por_{log|desl}_bar_{desk|mobi}_<rotuloGa>`.

## O que a POC vai fazer

### Configuração publicada

`poc/src/publicacao.json`, versionado, que faz o papel do que o admin publica. Ele tem três partes:

- **catálogo de variáveis:** nome, tipo e fonte. O motor recusa uma condição que cite variável fora do catálogo;
- **medidores:** cada um diz o que conta e qual é a janela;
- **experiências, em ordem:** condições, ações e `parar`, que encerra a avaliação das seguintes.

```json
{
  "versao": 1,
  "variaveis": {
    "tipoConteudoPiano": { "tipo": "texto", "fonte": "pagina" },
    "conteudoExclusivo": { "tipo": "booleano", "fonte": "pagina" },
    "autorizado": { "tipo": "booleano", "fonte": "barramento" }
  },
  "medidores": {
    "porosas_diario": {
      "janela": "dia",
      "conta": [
        { "variavel": "tipoConteudoPiano", "op": "=", "valor": "materia" },
        { "variavel": "conteudoExclusivo", "op": "=", "valor": false }
      ]
    }
  },
  "experiencias": [
    {
      "id": "assinante-sem-intervencao",
      "condicoes": [{ "variavel": "autorizado", "op": "=", "valor": true }],
      "acoes": [],
      "parar": true
    },
    {
      "id": "barreira-poroso",
      "condicoes": [
        { "variavel": "tipoConteudoPiano", "op": "=", "valor": "materia" },
        { "variavel": "conteudoExclusivo", "op": "=", "valor": false },
        { "medidor": "porosas_diario", "op": ">=", "valor": 4 }
      ],
      "acoes": [{ "tipo": "exibirTemplate", "template": "barreira", "container": "barreiraJornada",
                  "respostas": { "rotuloGa": "semcookie_dm_pd_jantiga" }, "tipoMobiliario": "venda" }],
      "parar": true
    },
    { "id": "botao-assine", "...": "regra das etapas 1 e 2" }
  ]
}
```

### Motor (`motor.js`, continua puro)

- **Operadores genéricos:** `=`, `!=`, `>=`, `<=`, `em`. Qualquer variável do catálogo pode ser usada sem mudar código.
- **Avaliação em ordem e `parar`:** como a 1ª experiência para o assinante, nada depois dela roda para ele.
- **Resultado:** cada ação sai com `experiencia`, `versao` e um `execucaoId`. É a base da métrica equivalente ao `logExecutionStats`.
- **Validação da publicação**, como o admin faria antes de publicar. São erros: variável fora do catálogo, operador ou medidor desconhecido e valor com tipo diferente do catálogo. Com erro, nada é exibido.
- **Para testar outra regra sem rebuild:** `pocBotao.config({ publicacao })` (ver `poc/README.md`).

### Medidor

- A contagem é por medidor (`porosas_diario`), no `localStorage` e com janela diária.
- Só conta o pageview que atende ao `conta` do medidor.
- O pageview atual já entra na contagem. Por isso a condição é `>= 4`.
- Como no Piano, a mesma URL aberta de novo conta outra vez.

### Barreira

- Novo container `barreiraJornada` e renderizador `barreira`, no catálogo fechado do aplicador.
- A barreira cobre o corpo da matéria e trava a rolagem.
- Esconde a matéria a partir do 2º parágrafo (`#mc-article-body .content-text`).
- Dispara o CustomEvent `blockForAds` em `document` e marca `window.hasPaywall=true`. Sem barreira, dispara `clearForAds`, como o tiny (`198.91bf86d0.tiny.pretty.js:1508-1517`, cópia de 18/12/2026).
- Registra a métrica `Exibicao Barreira Venda`. O clique registra `Clique Barreira Venda` e leva à oferta, com o mesmo destino do botão. O nome do clique é da POC, porque o template do Piano não foi analisado.
- O conteúdo continua só escondido no navegador, como hoje. O bloqueio no servidor é a etapa 5.

### Falha da autorização

A barreira **não aparece** se o Barramento falhar ou expirar. Isso mantém a decisão de 18/12/2026: não decidir sem confirmação da autorização. Assim, o assinante nunca é bloqueado por erro. O efeito colateral é que a matéria fica aberta, igual ao `fail_open` do tiny quando o Piano falha.

## Fora desta etapa

- O admin em si. O JSON é editado à mão.
- O carregamento da configuração por URL e o cache. Uma etapa seguinte pode servir o JSON de um endereço, para simular a publicação.
- O medidor e a decisão no servidor (etapa 5).
- VIP list, LTS e regras de conteúdo exclusivo.
- O endpoint próprio de métricas. Nesta etapa, os dados da execução só aparecem no console e no `estado()`.

## Como testar

Automatizado:
- **unidade:** operadores, `parar`, medidor por filtro e janela, e variável fora do catálogo;
- **integração:** sobre a fixture `test/fixtures/oglobo-materia-porosa-2026-12-19.html`. É uma matéria de 18/12/2026 com `content_access_control` 0, baixada com `curl` sem cookies, e da qual foram retirados os `<script>`.

No Firefox, com o tiny e o Piano bloqueados:

1. Atualize o userscript para a v0.5.0. Deslogado, rode `pocBotao.zerarMedidores()`. Abra quatro matérias não exclusivas. Nas três primeiras não há barreira. Na 4ª, a barreira aparece e o botão, não.
2. Abra a home e uma matéria exclusiva. Não aparece barreira, e o medidor poroso não muda.
3. Logado e autorizado, repita o passo 1. Não aparece barreira nem botão. O painel mostra a experiência `assinante-sem-intervencao` e `parar`.
4. Logado e não autorizado, repita o passo 1. Deve se comportar como o deslogado.

O GA continua simulado.
