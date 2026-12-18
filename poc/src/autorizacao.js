const ENDPOINT =
  'https://api.infoglobo.com.br/relacionamento/v4/autorizacao-acesso/6907/solicitacao-autorizacao?motivo-autorizado=true'
const TIMEOUT_MS = 15000
const RETRY_DELAY_MS = 500
const MAX_TENTATIVAS = 2

function descreverTimeout(ms) {
  const segundos = ms / 1000
  return Number.isInteger(segundos) ? `${segundos} s` : `${ms} ms`
}

function aguardar(ms, signal) {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve()
    const concluir = () => {
      clearTimeout(timer)
      signal.removeEventListener('abort', concluir)
      resolve()
    }
    const timer = setTimeout(concluir, ms)
    signal.addEventListener('abort', concluir, { once: true })
  })
}

function normalizarMotivo(motivo) {
  return motivo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

/**
 * @param {{globoId: string, fetch: typeof fetch, AbortController: typeof AbortController, timeoutMs?: number, aoRetentar?: () => void}} deps
 * @returns {Promise<{autorizado: boolean, motivo: string}>}
 */
export async function consultarAutorizacao({
  globoId,
  fetch: buscar,
  AbortController: CriarAbortController,
  timeoutMs = TIMEOUT_MS,
  aoRetentar,
}) {
  if (!globoId) throw new Error('GLOBO_ID ausente')
  if (typeof buscar !== 'function') throw new Error('fetch indisponível')
  if (typeof CriarAbortController !== 'function') throw new Error('AbortController indisponível')

  const controller = new CriarAbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let response
    const request = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'ig-consumidor': 'tiny-oglobo',
      },
      body: JSON.stringify({ usuarioId: globoId, codigoProduto: 'OG03' }),
      signal: controller.signal,
    }
    for (let tentativa = 1; tentativa <= MAX_TENTATIVAS; tentativa++) {
      try {
        response = await buscar(ENDPOINT, request)
        break
      } catch (error) {
        if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`)
        if (tentativa === MAX_TENTATIVAS) {
          const detalhe = typeof error?.message === 'string' ? error.message : 'erro de rede'
          throw new Error(`falha de rede após ${tentativa} tentativas: ${detalhe}`)
        }
        aoRetentar?.()
        await aguardar(RETRY_DELAY_MS, controller.signal)
        if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`)
      }
    }

    if (!response?.ok) throw new Error(`Barramento respondeu HTTP ${response?.status ?? 'desconhecido'}`)

    let dados
    try {
      dados = await response.json()
    } catch {
      if (controller.signal.aborted) throw new Error(`timeout após ${descreverTimeout(timeoutMs)}`)
      throw new Error('Barramento retornou JSON inválido')
    }

    const motivo = typeof dados?.motivo === 'string' ? dados.motivo : ''
    const motivoNormalizado = normalizarMotivo(motivo)
    if (motivoNormalizado === 'indisponivel' || motivoNormalizado === 'contingencia') {
      throw new Error(`Barramento em ${motivo}`)
    }

    const globoIdNaoAutenticado = motivoNormalizado === 'nao_autenticado_globo_id'
    if (typeof dados?.autorizado !== 'boolean' && !globoIdNaoAutenticado) {
      throw new Error('Barramento retornou autorização inválida')
    }

    return {
      autorizado: globoIdNaoAutenticado || dados.autorizado,
      motivo,
    }
  } finally {
    clearTimeout(timer)
  }
}
