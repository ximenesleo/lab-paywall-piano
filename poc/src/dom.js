// Utilitários de DOM.

/** Espera um elemento aparecer na página. Resolve null se não aparecer no prazo. */
export function aguardarElemento(doc, seletor, limiteMs = 5000) {
  return new Promise((resolve) => {
    const el = doc.querySelector(seletor)
    if (el) return resolve(el)
    const obs = new doc.defaultView.MutationObserver(() => {
      const achou = doc.querySelector(seletor)
      if (achou) {
        obs.disconnect()
        resolve(achou)
      }
    })
    obs.observe(doc.documentElement, { childList: true, subtree: true })
    setTimeout(() => {
      obs.disconnect()
      resolve(null)
    }, limiteMs)
  })
}
