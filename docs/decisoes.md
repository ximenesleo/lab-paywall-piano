# Decisões

Decisões já tomadas. Não reabrir sem falar com o responsável pelo projeto. Mais recente primeiro.

## 19/12/2026: duas experiências validam o mecanismo

As experiências reais do painel não são relevantes para a POC, por enquanto. O objetivo é reproduzir o mecanismo: configuração publicada → variáveis → motor → ações → métricas. Duas experiências validam isso:

1. **Conteúdo poroso:** `tipoConteudoPiano = materia` e `conteudoExclusivo = false`. Os 3 primeiros pageviews porosos do dia são livres; do 4º em diante, aparece a **barreira**. O medidor conta só matérias porosas, com janela diária.
2. **Assinante** (autorizado pelo Barramento): não vê barreira nem mobiliário.

As regras passam a ser dados (JSON no formato do que o admin publicaria), com catálogo de variáveis, medidores e experiências em ordem. As custom variables mantêm os nomes do Piano. Especificação: `etapas/etapa-3-experiencias.md`. O LTS continua fora.

## 18/12/2026: tentar novamente uma vez após falha de rede

Após o `NetworkError` observado no primeiro pageview após autenticação, fazer uma nova tentativa após 500 ms, somente para falha de rede. O prazo total continua limitado a 15 s. Não repetir respostas HTTP de erro nem respostas válidas com `autorizado=false`; se a segunda tentativa falhar, manter fail-closed. Esta decisão substitui a decisão anterior de não fazer retry.

## 18/12/2026: usar Globo ID derivado do cookie, sem enviar access token

Manter a rota rápida do Barramento e extrair o claim `globoId` do token do cookie `GLOBO_ID` para o payload `usuarioId`. Não usar o access token armazenado pela GCOM nesta etapa, para evitar o atraso observado na barreira.

## 18/12/2026: timeout do Barramento de 15 s

Após o teste real ficar sem resposta até o limite inicial de 5 s, aumentar o timeout da POC para 15 s antes de abortar a chamada. Ao estourar o prazo, manter falha fechada e exibir erro.

## 18/12/2026: etapa 2 consulta só o Barramento e falha fechada

- A autorização da POC consulta o Barramento; a VIP list fica fora desta etapa.
- Sem cookie `GLOBO_ID`, a POC considera o visitante anônimo e exibe o botão sem consultar o serviço.
- Se a consulta falhar, expirar, retornar contingência ou resposta inválida, a POC não exibe o botão e mostra o erro no painel. Assim, não decide autorização sem confirmação.

## 18/12/2026: POC por etapas, sem dependência do Piano

Cada etapa da POC reproduz uma funcionalidade sem usar nada do Piano. No teste, o tiny e todas as requisições ao Piano ficam bloqueados (filtros em `poc/README.md`). As regras do painel ficam de fora por enquanto: a POC usa regras simples e configuráveis.

- Etapa 1: exibição do botão "Assine" com contador de pageviews (`poc/`). Funcionou no Firefox em 18/12.
- As próximas etapas estão em `status.md`.

## 18/12/2026: o foco é o mecanismo, não as regras

As regras de cada experiência são desenhadas no painel, e o Piano só as executa. O objetivo é entender **como** funciona a comunicação nos dois sentidos, para reproduzi-la internamente:

1. **Site → Piano:** como o script do site define as custom variables, as tags e os demais dados que alimentam as decisões, e de onde vem cada valor.
2. **Piano → site:** como a decisão volta e é aplicada (exibição do template certo, `runJs`, `setResponseVariable`) e como as métricas do painel e do GA são disparadas no site.

As coletas por cenário (`coletas/`) servem de evidência, mas não são a prioridade.

## 18/12/2026: organização do repositório

- Riscos de segurança ficam em `restrito/RISCOS.md`, fora do git, até a segurança da informação decidir para onde vão.
- As cópias formatadas do tiny são versionadas (`fontes/tiny/<data>/`), porque os documentos citam linhas delas e o tiny muda a cada deploy.

## 17/12/2026: sem propensão LTS

A nova solução não usará a propensão LTS. Experiências e segmentos baseados em LTS ("Alta/Baixa Propensão", "Medicao LTS") estão fora do escopo.
