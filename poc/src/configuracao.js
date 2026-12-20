// Configuração local da POC (não é a publicação: as regras ficam em publicacao.json).
// Pode ser alterada no console com pocBotao.config({ ... }); vale a partir do próximo carregamento,
// porque a decisão é tomada quando a página abre.

export const CHAVE_CONFIG = 'poc_botao_config'

export const PADRAO = Object.freeze({
  // Substitui a publicação embutida (publicacao.json) por outra, para testar regras sem rebuild.
  // null = usa a embutida. Veja pocBotao.publicacao().
  publicacao: null,
  // Depuração: força o atraso de todas as ações. null = usa o atrasoMs de cada ação publicada.
  atrasoMs: null,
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
