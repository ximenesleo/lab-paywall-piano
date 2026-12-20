// Template próprio da barreira (substitui o OTWQSL122J5D do Piano, renderizado em .barreiraJornada).
// Renderiza em Shadow DOM: sem iframe e sem postMessage. Painel fixo na parte de baixo da tela.

const CSS = `
  :host { all: initial; position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; }
  .fundo { position: fixed; inset: 0; background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,.95) 45%); pointer-events: none; }
  .painel {
    position: relative; box-sizing: border-box; margin: 0 auto; max-width: 720px;
    background: #fff; border-top: 4px solid #FFC700; box-shadow: 0 -4px 24px rgba(0,0,0,.15);
    font-family: 'Open Sans', Arial, sans-serif; color: #111; text-align: center; padding: 28px 24px 32px;
  }
  .mobi.painel { padding: 20px 16px 24px; }
  h2 { font-size: 22px; line-height: 1.3; margin: 0 0 8px; font-weight: 700; }
  .mobi h2 { font-size: 18px; }
  p { font-size: 15px; line-height: 1.4; margin: 0 0 18px; color: #333; }
  button {
    font: inherit; font-weight: 700; font-size: 16px; color: #000; background: #FFC700;
    border: 0; border-radius: 5px; padding: 12px 32px; cursor: pointer;
  }
`

/**
 * @param {ShadowRoot} raiz
 * @param {{dispositivo: 'desk'|'mobi', aoClicar: () => void}} props
 */
export function renderizarBarreira(raiz, { dispositivo, aoClicar }) {
  raiz.innerHTML =
    `<style>${CSS}</style>` +
    '<div class="fundo"></div>' +
    `<div class="painel ${dispositivo}" role="dialog" aria-modal="true" aria-labelledby="poc-barreira-titulo">` +
    '<h2 id="poc-barreira-titulo">Você leu as 3 matérias gratuitas de hoje</h2>' +
    '<p>Assine O Globo para continuar lendo sem limites.</p>' +
    '<button type="button">Assine por R$1,90/mês</button>' +
    '</div>'
  raiz.querySelector('button').addEventListener('click', aoClicar)
}
