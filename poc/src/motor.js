// Motor de decisão: publicação (o que o admin publica) + variáveis + medidores -> lista de ações.
// Função pura, sem DOM: é a parte que pode ir para o servidor sem mudança.

/**
 * Ação devolvida pelo motor. O catálogo é fechado: o aplicador só conhece os tipos que tem.
 * @typedef {object} Acao
 * @property {'exibirTemplate'} tipo
 * @property {string} template          renderizador a usar (ex.: "botaoAssine", "barreira")
 * @property {string} container         container do site (ex.: "mobiliarioBotao", "barreiraJornada")
 * @property {number} [atrasoMs]        gatilho por tempo (0 ou ausente = imediato)
 * @property {{template: string, acaoGa: string, rotuloGa: string}} respostas  equivalente ao setResponseVariable
 * @property {string} tipoMobiliario    "venda", "cadastro"… (vira "Venda", "Cadastro" na métrica)
 *
 * @typedef {{variavel: string, op: string, valor: any} | {medidor: string, op: string, valor: any}} Condicao
 *
 * @typedef {object} Experiencia
 * @property {string} id
 * @property {string} [nome]
 * @property {Condicao[]} condicoes   todas precisam ser verdadeiras
 * @property {Acao[]} acoes
 * @property {boolean} [parar]        se a experiência for atendida, as seguintes não são avaliadas
 *
 * @typedef {object} Publicacao
 * @property {string} marca
 * @property {number} versao
 * @property {Record<string, {tipo: 'texto'|'booleano'|'numero', fonte: string}>} variaveis  catálogo
 * @property {Record<string, {janela: 'dia', conta: Condicao[]}>} medidores
 * @property {Experiencia[]} experiencias   avaliadas em ordem
 *
 * @typedef {object} Entrada
 * @property {Record<string, any>} variaveis       valores por nome do catálogo
 * @property {Record<string, number>} medidores    contagem atual por medidor (inclui o pageview atual)
 *
 * @typedef {Acao & {experiencia: string, versao: number, execucaoId: string}} AcaoDecidida
 *
 * @typedef {object} Decisao
 * @property {AcaoDecidida[]} acoes
 * @property {{experiencia: string, situacao: 'atendida'|'nao_atendida'|'nao_avaliada', motivos: string[], parou?: boolean}[]} avaliacao
 * @property {string} motivo   resumo legível
 * @property {string[]} erros  problemas da publicação (se houver, nada é exibido)
 * @property {number|null} versao
 * @property {string|null} execucaoId
 */

// Operadores genéricos. Cada um recebe o valor atual e o da condição.
// null/undefined nunca atende (falha fechada), exceto em "!=".
export const OPERADORES = {
  '=': (atual, valor) => atual === valor,
  '!=': (atual, valor) => atual !== valor,
  '>=': (atual, valor) => typeof atual === 'number' && atual >= valor,
  '<=': (atual, valor) => typeof atual === 'number' && atual <= valor,
  em: (atual, valor) => Array.isArray(valor) && valor.includes(atual),
}

const TIPOS = { texto: 'string', booleano: 'boolean', numero: 'number' }

function confereTipo(tipo, valor, op) {
  const esperado = TIPOS[tipo]
  if (!esperado) return false
  if (op === 'em') return Array.isArray(valor) && valor.every((v) => typeof v === esperado)
  return typeof valor === esperado
}

/**
 * Valida a publicação como o admin faria antes de publicar: variáveis fora do catálogo,
 * operadores e medidores desconhecidos, tipos errados. @returns {string[]} erros
 */
export function validarPublicacao(pub) {
  const erros = []
  if (!pub || typeof pub !== 'object') return ['publicação ausente']
  const variaveis = pub.variaveis || {}
  const medidores = pub.medidores || {}

  const validarCondicao = (c, onde) => {
    if (!OPERADORES[c.op]) erros.push(`${onde}: operador desconhecido "${c.op}"`)
    if ('variavel' in c) {
      const def = variaveis[c.variavel]
      if (!def) erros.push(`${onde}: variável fora do catálogo "${c.variavel}"`)
      else if (OPERADORES[c.op] && !confereTipo(def.tipo, c.valor, c.op))
        erros.push(`${onde}: valor de "${c.variavel}" não é do tipo ${def.tipo}`)
    } else if ('medidor' in c) {
      if (!medidores[c.medidor]) erros.push(`${onde}: medidor desconhecido "${c.medidor}"`)
      else if (typeof c.valor !== 'number') erros.push(`${onde}: valor do medidor "${c.medidor}" não é número`)
    } else {
      erros.push(`${onde}: condição sem "variavel" nem "medidor"`)
    }
  }

  for (const [id, m] of Object.entries(medidores)) {
    if (m.janela !== 'dia') erros.push(`medidor ${id}: janela "${m.janela}" não suportada`)
    for (const c of m.conta || []) {
      if ('medidor' in c) erros.push(`medidor ${id}: a contagem não pode depender de outro medidor`)
      else validarCondicao(c, `medidor ${id}`)
    }
  }

  const ids = new Set()
  for (const exp of pub.experiencias || []) {
    if (ids.has(exp.id)) erros.push(`experiência repetida "${exp.id}"`)
    ids.add(exp.id)
    for (const c of exp.condicoes || []) validarCondicao(c, `experiência ${exp.id}`)
  }
  return erros
}

/** Avalia uma condição. @returns {string|null} null se passou, ou o motivo de ter falhado */
export function avaliarCondicao(c, entrada) {
  const operador = OPERADORES[c.op]
  if (!operador) return `operador desconhecido: ${c.op}`
  const nome = 'medidor' in c ? `medidor ${c.medidor}` : c.variavel
  const atual = 'medidor' in c ? entrada.medidores?.[c.medidor] : entrada.variaveis?.[c.variavel]
  if (operador(atual, c.valor)) return null
  return `${nome} ${JSON.stringify(atual ?? null)} não ${c.op} ${JSON.stringify(c.valor)}`
}

/** @returns {string[]} motivos de falha (vazio = todas passaram) */
export function avaliarCondicoes(condicoes, entrada) {
  return (condicoes || []).map((c) => avaliarCondicao(c, entrada)).filter(Boolean)
}

/**
 * @param {Publicacao} pub
 * @param {Entrada} entrada
 * @param {{execucaoId?: string}} [opcoes]
 * @returns {Decisao}
 */
export function decidir(pub, entrada, { execucaoId = null } = {}) {
  const erros = validarPublicacao(pub)
  if (erros.length) {
    return { acoes: [], avaliacao: [], motivo: `publicação inválida: ${erros.join('; ')}`, erros, versao: pub?.versao ?? null, execucaoId }
  }

  const acoes = []
  const avaliacao = []
  let paradaPor = null
  for (const exp of pub.experiencias) {
    if (paradaPor) {
      avaliacao.push({ experiencia: exp.id, situacao: 'nao_avaliada', motivos: [`parada por ${paradaPor}`] })
      continue
    }
    const motivos = avaliarCondicoes(exp.condicoes, entrada)
    const atendida = motivos.length === 0
    avaliacao.push({ experiencia: exp.id, situacao: atendida ? 'atendida' : 'nao_atendida', motivos, parou: atendida && Boolean(exp.parar) })
    if (!atendida) continue
    for (const acao of exp.acoes || []) acoes.push({ ...acao, experiencia: exp.id, versao: pub.versao, execucaoId })
    if (exp.parar) paradaPor = exp.id
  }

  const motivo = avaliacao
    .map((a) => `${a.experiencia}: ${a.situacao === 'atendida' ? 'atendida' + (a.parou ? ' (parar)' : '') : a.motivos.join('; ')}`)
    .join(' | ')
  return { acoes, avaliacao, motivo, erros: [], versao: pub.versao, execucaoId }
}
