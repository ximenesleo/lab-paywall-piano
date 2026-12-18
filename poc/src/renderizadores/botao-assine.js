// Template próprio do botão "Assine" (substitui o OT3OH16KADTT do Piano).
// Renderiza em Shadow DOM: sem iframe e sem postMessage.

const CSS = `
  :host { all: initial; display: flex; align-items: center; height: max-content; z-index: 10; flex-shrink: 0; width: max-content; }
  button {
    font-family: 'Open Sans', Arial, sans-serif; font-weight: 600; color: #000;
    background: #FFC700; border: 1px solid #FFC700; border-radius: 5px; cursor: pointer;
    white-space: nowrap; line-height: 1;
    flex-shrink: 0; width: max-content; box-sizing: border-box;
    display: inline-flex; align-items: center; gap: 1px;
  }
  button.desk { font-size: 14px; height: 27px; min-width: 95px; padding: 0 17px; }
  button.mobi { font-size: 13px; height: 20px; padding: 0 8px; }
  .pequeno { font-size: 10px; font-weight: 400; }
`

/**
 * @param {ShadowRoot} raiz
 * @param {{dispositivo: 'desk'|'mobi', aoClicar: () => void}} props
 */
export function renderizarBotaoAssine(raiz, { dispositivo, aoClicar }) {
  raiz.innerHTML =
    `<style>${CSS}</style>` +
    (dispositivo === 'mobi'
      ? '<button class="mobi" type="button">Assine</button>'
      : '<button class="desk" type="button">Assine por <span class="pequeno">R$</span>1,90<span class="pequeno">/mês</span></button>')
  raiz.querySelector('button').addEventListener('click', aoClicar)
}
