// Configuração da POC. Pode ser alterada no console com pocBotao.config({ ... });
// vale a partir do próximo carregamento, porque a decisão é tomada quando a página abre.

export const CHAVE_CONFIG = 'poc_botao_config'

export const PADRAO = Object.freeze({
  // Regra de exibição: o botão aparece quando a contagem do dia fica entre os limites.
  // 1 e null = sempre aparece.
  exibirAPartirDe: 1,
  exibirAte: null,
  atrasoMs: 3000, // timer observado na experiência EXG8E6EYZ2JG
  // Dados que hoje vêm do setResponseVariable do painel do Piano.
  rotuloGa: 'semcookie_dm_pd_jantiga',
  tipo: 'venda',
  urlOferta:
    'https://ofertasglobo14.oglobo.globo.com/?campanha=sim&interno_origem=siteoglobo&interno_midia=display&interno_campanha=',
  // Segurança da POC: por padrão não envia nada ao GA de produção.
  enviarGA: false,
  navegar: true,
  mostrarPainel: true,
})

/** @param {ReturnType<import('./armazenamento.js').criarArmazenamento>} armazenamento */
export function criarConfiguracao(armazenamento) {
  let atual = { ...PADRAO, ...armazenamento.ler(CHAVE_CONFIG, {}) }
  return {
    get: () => ({ ...atual }),
    alterar(novo) {
      atual = { ...atual, ...novo }
      armazenamento.gravar(CHAVE_CONFIG, { ...armazenamento.ler(CHAVE_CONFIG, {}), ...novo })
      return { ...atual }
    },
    restaurar() {
      armazenamento.remover(CHAVE_CONFIG)
      atual = { ...PADRAO }
      return { ...atual }
    },
  }
}
