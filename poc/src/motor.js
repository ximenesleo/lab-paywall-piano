// Motor de decisão: contexto + medidor + regras -> lista de ações.
// Função pura, sem DOM: é a parte que pode ir para o servidor sem mudança.

/**
 * Ação devolvida pelo motor. O catálogo é fechado: o aplicador só conhece os tipos que tem.
 * @typedef {object} Acao
 * @property {'exibirTemplate'} tipo
 * @property {string} template          renderizador a usar (ex.: "botaoAssine")
 * @property {string} container         container do site (ex.: "mobiliarioBotao")
 * @property {number} atrasoMs          gatilho por tempo (0 = imediato)
 * @property {{template: string, acaoGa: string, rotuloGa: string}} respostas  equivalente ao setResponseVariable
 * @property {string} tipoMobiliario    "venda", "cadastro"… (vira "Venda", "Cadastro" na métrica)
 *
 * @typedef {object} Regra
 * @property {string} id
 * @property {Record<string, any>} condicoes   chaves de CONDICOES; todas precisam ser verdadeiras
 * @property {Acao} acao
 *
 * @typedef {object} Decisao
 * @property {Acao[]} acoes
 * @property {{regra: string, atendida: boolean, motivos: string[]}[]} avaliacao
 * @property {string} motivo   resumo legível
 */

// Catálogo de condições. Cada uma devolve null se passou, ou o motivo de ter falhado.
// Uma condição nova (ex.: autorizado) entra aqui, sem mudar o resto do motor.
export const CONDICOES = {
  autorizado: (v, ctx) => (ctx.autorizado === v ? null : `autorizado ${ctx.autorizado} != ${v}`),
  viewsMin: (v, _ctx, med) => (med.views >= v ? null : `views ${med.views} < ${v}`),
  viewsMax: (v, _ctx, med) => (v == null || med.views <= v ? null : `views ${med.views} > ${v}`),
}

/** @returns {Decisao} */
export function decidir(contexto, medidor, regras) {
  const avaliacao = regras.map((regra) => {
    const motivos = Object.entries(regra.condicoes)
      .map(([nome, valor]) => {
        const condicao = CONDICOES[nome]
        if (!condicao) return `condição desconhecida: ${nome}`
        return condicao(valor, contexto, medidor)
      })
      .filter(Boolean)
    return { regra: regra.id, atendida: motivos.length === 0, motivos }
  })
  const acoes = regras.filter((_, i) => avaliacao[i].atendida).map((r) => r.acao)
  const motivo = avaliacao
    .map((a) => `${a.regra}: ${a.atendida ? 'regra atendida' : a.motivos.join('; ')}`)
    .join(' | ')
  return { acoes, avaliacao, motivo }
}

/** Monta as regras a partir da configuração. Na solução real, viriam de um serviço/painel. @returns {Regra[]} */
export function regrasDaConfiguracao(cfg) {
  return [
    {
      id: 'botao-assine',
      condicoes: { autorizado: false, viewsMin: cfg.exibirAPartirDe, viewsMax: cfg.exibirAte },
      acao: {
        tipo: 'exibirTemplate',
        template: 'botaoAssine',
        container: 'mobiliarioBotao',
        atrasoMs: cfg.atrasoMs,
        respostas: { template: 'mobiliarioBotao', acaoGa: '', rotuloGa: cfg.rotuloGa },
        tipoMobiliario: cfg.tipo,
      },
    },
  ]
}
