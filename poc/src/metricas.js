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

export function acaoExibicao(container, tipoMobiliario) {
  return `Exibicao Mobiliario ${NOME_CONTAINER[container]} ${TIPOS_MOBILIARIO[tipoMobiliario] || 'Venda'}`
}

// No template do Piano: external-event='["mobiliarioBotao", "Clique Mobiliario Botao Venda"]'
export function acaoClique(container, tipoMobiliario) {
  const nome = container === 'mobiliarioBotao' ? 'Botao' : NOME_CONTAINER[container]
  return `Clique Mobiliario ${nome} ${TIPOS_MOBILIARIO[tipoMobiliario] || 'Venda'}`
}

/**
 * @param {{enviar: () => boolean, dataLayer: () => any[], log?: (...a: any[]) => void, aoRegistrar?: () => void}} deps
 */
export function criarMetricas({ enviar, dataLayer, log = () => {}, aoRegistrar = () => {} }) {
  const eventos = []
  return {
    eventos,
    registrar(acao, rotulo) {
      const ev = { event: 'EventoGAPiano', eventoGACategoria: 'Piano', eventoGAAcao: acao, eventoGARotulo: rotulo }
      const enviado = enviar()
      eventos.push({ ...ev, enviado, em: new Date().toISOString() })
      if (enviado) dataLayer().push(ev)
      log(`GA ${enviado ? 'enviado' : 'simulado'}: ${acao}`, ev)
      aoRegistrar()
    },
  }
}
