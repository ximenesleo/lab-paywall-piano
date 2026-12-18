# Status

Última atualização: 18/12/2026

## Objetivo

Substituir o Piano por uma solução da casa, em **todas as marcas**. Não há prazo definido. Temos acesso ao painel do Piano. Decisões em `decisoes.md`.

## Feito

- Fluxo do SDK e do `execute` mapeado (O Globo): `piano.md`
- Mecanismo site ↔ Piano mapeado pelo código do tiny do O Globo: `mecanismo.md`
- tiny das três marcas (oglobo, valor, revistas) baixado e comparado: mesmo núcleo, configuração diferente (`mecanismo.md`, "Outras marcas")
- Coletor (`ferramentas/coletor.user.js`, v1.1) testado no Firefox
- Coletas do O Globo no desktop: deslogado (home, matéria, exclusiva, medidor, newsletter), logado ex-assinante (home, matéria) e autorizado por VPN (home): `coletas/oglobo.md`
- **POC etapa 1: botão "Assine" sem Piano** (`poc/`). Funcionou no Firefox em 18/12/2026 com o tiny e o Piano bloqueados. A versão 0.2 (correção do botão cortado e da detecção do Piano) ainda não foi conferida no navegador.

## Próximo passo

1. **Conferir a POC 0.2 no navegador** (`poc/README.md`).
2. **POC etapa 2 (candidata):** ocultar o botão para quem é autorizado, consultando o Barramento como o tiny faz (`mecanismo.md`, "Fontes externas"). Depois: rodapé, barreira com bloqueio, medidor no servidor.
3. **Confirmar três hipóteses no navegador:**
   - o `_pdfps` ganha `133578` só depois do 1º carregamento após o login (`exAssinante`);
   - `hardnews`/`radar` vêm de `utag_data.entidades`;
   - onde está implementado o `window.Piano.components.BannersConsumer`, se estiver.
4. **Métricas do painel:** entender o que o Composer mostra a partir do `logExecutionStats` e da conversão via Cxense (`ltsPiano.js` no purchase-flow-front). Conferir no painel quais relatórios são usados de fato.
5. **Outras marcas:**
   - no painel, ver se a conta `VnaP3rYVKc` tem experiências das revistas, além das do Valor;
   - no navegador, abrir o Extra e ver se há chamada ao `execute` e com qual `aid`;
   - uma coleta deslogada no Valor e numa revista, com o coletor.
6. **Riscos** (`restrito/RISCOS.md`): levar à segurança da informação.
7. **Coletas por cenário** (prioridade menor): mobile, assinante pago, logado que nunca assinou.

## Em aberto

- O conteúdo exclusivo é bloqueado no servidor ou só escondido no navegador? No O Globo, só escondido no navegador, tanto na matéria medida quanto na exclusiva (18/12). Falta conferir as outras marcas.
- Login e checkout são mesmo independentes do Piano em todas as marcas?
- Quais históricos o contrato permite exportar?
- `aid` das marcas: O Globo `GTCopIDc5z`; Valor, Valor One e Pipeline `VnaP3rYVKc`; Valor Investe `HRtdszONpu`; Revistas caem no padrão `VnaP3rYVKc` (o do Valor). Falta confirmar no painel se isso é intencional e como o Extra usa o Piano.
- Quais experiências ainda são necessárias?
- Quais experiências, em todas as marcas, usam segmentos LTS, e que regra entra no lugar?
- Checar com o jurídico se o contrato restringe engenharia reversa ou produto concorrente.
