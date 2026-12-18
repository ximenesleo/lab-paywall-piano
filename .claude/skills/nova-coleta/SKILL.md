---
name: nova-coleta
description: Registra uma exportação do coletor do Piano (JSON de pianoInv.baixar()). Verifica dados pessoais, resume as decisões, salva em evidencias/ e atualiza docs/coletas/. Use quando alguém trouxer um arquivo piano-*.json ou pedir para registrar uma coleta.
---

# Registrar uma coleta

Entrada: o caminho de um JSON exportado com `pianoInv.baixar()` (nome `piano-<host>-<timestamp>.json`) e, se o usuário disser, o cenário (marca, página, perfil do usuário, dispositivo). Se o cenário não vier, use o campo `cenario` dos registros. Se ele também estiver vazio, pergunte.

## 1. Dados pessoais (obrigatório, antes de qualquer outra coisa)

Procure no arquivo inteiro:
- e-mails (`@`), CPF, telefone;
- `globoId`, `uid`, `userId`, `glbid`, `UTP`, `ACCESS_TOKEN`, JWT (`eyJ`), cookies;
- números longos (10+ dígitos) que não sejam IDs de módulo do Piano (`...UC2184`) nem site IDs do Cxense já conhecidos (`docs/piano.md`);
- URLs com parâmetros que identifiquem a pessoa.

Se achar algo, **pare**: mostre os trechos (mascarados) e pergunte antes de seguir. Não salve o arquivo em `evidencias/` com dado pessoal. Uma cópia sem revisão pode ficar como `*.bruto.json`, que o `.gitignore` ignora.

## 2. Resumo

Para cada carregamento de página, liste:
- a página (`tags`, `content_type`, `tipoConteudoPiano`, `conteudoExclusivo`);
- as `custom_variables` relevantes (`logado`, `autorizado`, `motivo`, `exAssinante`…);
- as experiências que geraram eventos: tipo, template, container, gatilho, `setResponseVariable` (`template`, `acaoGa`, `rotuloGa`);
- os medidores (nome, `views`, `maxViews`, ativo ou expirado).

Compare com o que já está em `docs/coletas/<marca>.md` e destaque **só o que é novo ou diferente**. Ignore LTS (fora do escopo).

## 3. Salvar

- Salve o JSON em `evidencias/<marca>-<cenário>-<dispositivo>.json` (ex.: `valor-home-deslogado-desktop.json`). Se já existir, pergunte se é para juntar ou criar outro.
- Acrescente a linha na tabela de `evidencias/README.md`.
- Acrescente uma seção `## <Cenário> (dd/mm/aaaa)` em `docs/coletas/<marca>.md`, com frases curtas e só os achados novos.
- Se a coleta responder a algo de `docs/status.md` ("Em aberto" ou "Próximo passo"), atualize lá também.
- Se revelar algo que permite contornar o paywall, registre em `restrito/RISCOS.md`, nunca nos documentos versionados.
