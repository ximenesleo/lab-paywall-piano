// Medidores próprios: pageviews por navegador, com janela diária (data local).
// Cada medidor da publicação conta só os pageviews que atendem ao seu "conta".

import { avaliarCondicoes } from './motor.js'

export const CHAVE_MEDIDORES = 'poc_medidores_v1'

/**
 * @typedef {object} EstadoMedidor
 * @property {string} dia    AAAA-MM-DD da contagem atual
 * @property {number} views  pageviews contados no dia, incluindo o atual (se ele contou)
 * @property {number} total  pageviews contados desde a criação
 */

export function diaLocal(data) {
  const p = (n) => String(n).padStart(2, '0')
  return `${data.getFullYear()}-${p(data.getMonth() + 1)}-${p(data.getDate())}`
}

/** Soma um pageview. Função pura: recebe o estado anterior e a data. @returns {EstadoMedidor} */
export function somarPageview(anterior, data) {
  const dia = diaLocal(data)
  return {
    dia,
    views: anterior?.dia === dia ? (anterior.views || 0) + 1 : 1,
    total: (anterior?.total || 0) + 1,
  }
}

/** Contagem do dia: um estado de outro dia vale 0. */
export function viewsDoDia(estado, data) {
  return estado?.dia === diaLocal(data) ? estado.views || 0 : 0
}

/**
 * Conta o pageview atual em cada medidor cuja regra ele atende. Função pura.
 * @param {Record<string, {janela: string, conta: any[]}>} definicoes  medidores da publicação
 * @param {Record<string, EstadoMedidor>} anteriores
 * @param {Record<string, any>} variaveis  variáveis da página (o "conta" não usa medidores)
 * @returns {{estado: Record<string, EstadoMedidor>, contagens: Record<string, number>, contou: string[]}}
 */
export function contarMedidores(definicoes, anteriores, variaveis, data) {
  const estado = { ...(anteriores || {}) }
  const contagens = {}
  const contou = []
  for (const [id, def] of Object.entries(definicoes || {})) {
    if (avaliarCondicoes(def.conta, { variaveis }).length === 0) {
      estado[id] = somarPageview(estado[id], data)
      contou.push(id)
    }
    contagens[id] = viewsDoDia(estado[id], data)
  }
  return { estado, contagens, contou }
}

/** @param {ReturnType<import('./armazenamento.js').criarArmazenamento>} armazenamento */
export function criarMedidores(armazenamento, agora = () => new Date()) {
  return {
    contar(definicoes, variaveis) {
      const r = contarMedidores(definicoes, armazenamento.ler(CHAVE_MEDIDORES, {}), variaveis, agora())
      armazenamento.gravar(CHAVE_MEDIDORES, r.estado)
      return r
    },
    zerar() {
      armazenamento.remover(CHAVE_MEDIDORES)
    },
  }
}
