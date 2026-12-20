// Métricas no mesmo formato do tiny (EventoGAPiano), para não quebrar os relatórios.
// Referência: fontes/tiny/2026-12-18/oglobo/198.91bf86d0.tiny.pretty.js:256-366.

export const TIPOS_MOBILIARIO = {
  venda: 'Venda',
  cadastro: 'Cadastro',
  hibrida: 'CadVen',
  recirculacao: 'Recirculacao',
  degustacao: 'Degustacao',
}

const OBJETO_INTERVENCAO = {
  barreiraJornada: 'bar',
  mobiliarioBotao: 'btopo',
  mobiliarioFooter: 'footer',
  mobiliarioChamadaDeCapa: 'chcapa',
  naoBarreiraOnboarding: 'conviteOnboarding',
  mobiliarioAdblock: 'adblock',
  mobiliarioNaoBarreira: 'nb',
  mobiliarioSlideBanner: 'blateral',
  mobiliarioModalInformativo: 'modalinformativo',
}

/** og_{hs|exc|por}_{log|desl}_<objeto>_{desk|mobi}_<rotuloGa> */
export function montarRotulo(ctx, container, rotuloGa, prefixo = 'og') {
  const conteudo = ctx.tipoConteudo === 'Página' ? 'hs' : ctx.conteudoExclusivo ? 'exc' : 'por'
  return [prefixo, conteudo, ctx.logado ? 'log' : 'desl', OBJETO_INTERVENCAO[container], ctx.dispositivo, rotuloGa]
    .filter(Boolean)
    .join('_')
}

const NOME_CONTAINER = {
  mobiliarioBotao: 'Botao Topo',
  mobiliarioFooter: 'Footer',
  mobiliarioChamadaDeCapa: 'Chamada de Capa',
}

// Mesmos nomes do getAcao do tiny (198.91bf86d0.tiny.pretty.js:342-365, cópia de 18/12/2026).
export function acaoExibicao(container, tipoMobiliario) {
  const tipo = TIPOS_MOBILIARIO[tipoMobiliario] || 'Venda'
  if (container === 'barreiraJornada') return `Exibicao Barreira ${tipo}`
  return `Exibicao Mobiliario ${NOME_CONTAINER[container]} ${tipo}`
}

// No template do Piano: external-event='["mobiliarioBotao", "Clique Mobiliario Botao Venda"]'.
// O clique da barreira vem do template do Piano, que não analisamos: "Clique Barreira" é nome da POC.
export function acaoClique(container, tipoMobiliario) {
  const tipo = TIPOS_MOBILIARIO[tipoMobiliario] || 'Venda'
  if (container === 'barreiraJornada') return `Clique Barreira ${tipo}`
  const nome = container === 'mobiliarioBotao' ? 'Botao' : NOME_CONTAINER[container]
  return `Clique Mobiliario ${nome} ${tipo}`
}

/**
 * @param {{enviar: () => boolean, dataLayer: () => any[], log?: (...a: any[]) => void, aoRegistrar?: () => void}} deps
 */
export function criarMetricas({ enviar, dataLayer, log = () => {}, aoRegistrar = () => {} }) {
  const eventos = []
  return {
    eventos,
    /**
     * @param {string} acao   eventoGAAcao
     * @param {string} rotulo eventoGARotulo
     * @param {{experiencia?: string, versao?: number, execucaoId?: string|null}} [origem]
     *   dados da execução (base do equivalente ao logExecutionStats); ficam no registro, não vão ao GA
     */
    registrar(acao, rotulo, origem = {}) {
      const ev = { event: 'EventoGAPiano', eventoGACategoria: 'Piano', eventoGAAcao: acao, eventoGARotulo: rotulo }
      const enviado = enviar()
      const execucao = { experiencia: origem.experiencia ?? null, versao: origem.versao ?? null, execucaoId: origem.execucaoId ?? null }
      eventos.push({ ...ev, execucao, enviado, em: new Date().toISOString() })
      if (enviado) dataLayer().push(ev)
      log(`GA ${enviado ? 'enviado' : 'simulado'}: ${acao}`, ev)
      aoRegistrar()
    },
  }
}
