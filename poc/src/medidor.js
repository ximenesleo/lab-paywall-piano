// Medidor próprio: pageviews por navegador, com janela diária (data local).

export const CHAVE_MEDIDOR = 'poc_medidor_v1'

/**
 * @typedef {object} Medidor
 * @property {string} dia    AAAA-MM-DD da contagem atual
 * @property {number} views  pageviews no dia, incluindo o atual
 * @property {number} total  pageviews desde a criação
 */

export function diaLocal(data) {
  const p = (n) => String(n).padStart(2, '0')
  return `${data.getFullYear()}-${p(data.getMonth() + 1)}-${p(data.getDate())}`
}

/** Soma um pageview. Função pura: recebe o estado anterior e a data. @returns {Medidor} */
export function somarPageview(anterior, data) {
  const dia = diaLocal(data)
  return {
    dia,
    views: anterior?.dia === dia ? (anterior.views || 0) + 1 : 1,
    total: (anterior?.total || 0) + 1,
  }
}

export function criarMedidor(armazenamento, agora = () => new Date()) {
  return {
    contarPageview() {
      const novo = somarPageview(armazenamento.ler(CHAVE_MEDIDOR, null), agora())
      armazenamento.gravar(CHAVE_MEDIDOR, novo)
      return novo
    },
    zerar() {
      armazenamento.remover(CHAVE_MEDIDOR)
    },
  }
}
