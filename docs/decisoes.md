# Decisões

Decisões já tomadas. Não reabrir sem falar com o responsável pelo projeto. Mais recente primeiro.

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
