// Leitura e escrita de JSON sobre um Storage (localStorage no navegador, um Map nos testes).

/** @param {Storage} storage */
export function criarArmazenamento(storage) {
  return {
    ler(chave, padrao) {
      try {
        const v = JSON.parse(storage.getItem(chave))
        return v && typeof v === 'object' ? v : padrao
      } catch {
        return padrao
      }
    },
    gravar(chave, valor) {
      storage.setItem(chave, JSON.stringify(valor))
    },
    remover(chave) {
      storage.removeItem(chave)
    },
  }
}
