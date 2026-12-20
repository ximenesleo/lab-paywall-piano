// Junta src/ num único userscript instalável no Tampermonkey: poc-botao.user.js.
// O arquivo gerado é versionado, para instalar sem precisar rodar o build.
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const { version } = JSON.parse(readFileSync(join(aqui, 'package.json'), 'utf8'))

const cabecalho = `// ==UserScript==
// @name         POC Botão Assine (sem Piano)
// @description  POC da solução da casa: experiências publicadas (botão "Assine", barreira do conteúdo poroso), motor, medidores e métricas próprios, sem depender do Piano nem do tiny
// @version      ${version}
// @match        https://oglobo.globo.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==
// ARQUIVO GERADO por poc/build.mjs a partir de poc/src/. Não edite aqui: edite src/ e rode "npm run build".
`

await build({
  entryPoints: [join(aqui, 'src/main.js')],
  outfile: join(aqui, 'poc-botao.user.js'),
  bundle: true,
  format: 'iife',
  target: 'firefox115',
  charset: 'utf8',
  legalComments: 'none',
  banner: { js: cabecalho },
  logLevel: 'warning',
})
console.log(`poc-botao.user.js gerado (v${version})`)
