#!/usr/bin/env node
// Baixa o tiny.js (paywall) de cada marca, formata e compara com a última cópia em fontes/tiny/.
//
//   node ferramentas/baixar-tiny.mjs            # só verifica se mudou
//   node ferramentas/baixar-tiny.mjs --salvar   # salva em fontes/tiny/<hoje>/<marca> o que mudou
//
// O servidor escolhe o bundle pelo Referer/Origin (header x-brand-detected).
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://static.infoglobo.com.br/paywall/js/'
const MARCAS = {
  oglobo: 'https://oglobo.globo.com',
  valor: 'https://valor.globo.com',
  revistas: 'https://vogue.globo.com',
}
const IGNORAR = new Set(['sentry']) // chunk do Sentry, sem interesse para a análise
const salvar = process.argv.includes('--salvar')

const sha1 = (txt) => createHash('sha1').update(txt).digest('hex')

async function baixar(arquivo, origem) {
  const r = await fetch(BASE + arquivo, { headers: { Referer: origem + '/', Origin: origem } })
  if (!r.ok) throw new Error(`${arquivo}: HTTP ${r.status}`)
  return { texto: await r.text(), marca: r.headers.get('x-brand-detected') }
}

// r.u=e=>(({326:"sentry",792:"main",933:"auth"}[e]||e)+"."+{198:"91bf86d0",...}[e]+".tiny.js")
function chunks(entrada) {
  const m = entrada.match(/\(\(\{([^}]*)\}\[e\]\|\|e\)\+"\."\+\{([^}]*)\}\[e\]\+"\.tiny\.js"\)/)
  if (!m) throw new Error('mapa de chunks (r.u) não encontrado no tiny.js')
  const pares = (s) => Object.fromEntries([...s.matchAll(/(\d+):"([^"]+)"/g)].map((x) => [x[1], x[2]]))
  const nomes = pares(m[1])
  return Object.entries(pares(m[2]))
    .map(([id, hash]) => ({ nome: nomes[id] || id, arquivo: `${nomes[id] || id}.${hash}.tiny.js` }))
    .filter((c) => !IGNORAR.has(c.nome))
}

function ultimaCopia(marca) {
  const dir = join(RAIZ, 'fontes/tiny')
  if (!existsSync(dir)) return null
  const datas = readdirSync(dir).filter((d) => existsSync(join(dir, d, marca, 'SHA1SUMS'))).sort()
  if (!datas.length) return null
  const d = datas.at(-1)
  const somas = Object.fromEntries(readFileSync(join(dir, d, marca, 'SHA1SUMS'), 'utf8').trim().split('\n')
    .map((l) => l.trim().split(/\s+/)).map(([h, f]) => [f, h]))
  return { data: d, somas }
}

function formatar(codigo) {
  try {
    return execFileSync('npx', ['-y', 'prettier@3', '--parser', 'babel'], { input: codigo, maxBuffer: 64 << 20 }).toString()
  } catch (e) {
    console.warn('  prettier falhou, salvando sem formatar')
    return codigo
  }
}

const hoje = new Date().toISOString().slice(0, 10)
let mudou = false
for (const [marca, origem] of Object.entries(MARCAS)) {
  const entrada = await baixar('tiny.js', origem)
  if (entrada.marca !== marca) console.warn(`  aviso: ${origem} recebeu o bundle "${entrada.marca}"`)
  const arquivos = { 'tiny.js': entrada.texto }
  for (const c of chunks(entrada.texto)) arquivos[c.arquivo] = (await baixar(c.arquivo, origem)).texto
  const somas = Object.fromEntries(Object.entries(arquivos).map(([f, t]) => [f, sha1(t)]))

  const anterior = ultimaCopia(marca)
  const iguais = anterior && Object.keys(somas).length === Object.keys(anterior.somas).length &&
    Object.entries(somas).every(([f, h]) => anterior.somas[f] === h)
  console.log(`${marca}: ${Object.keys(arquivos).join(', ')}`)
  if (iguais) { console.log(`  igual à cópia de ${anterior.data}`); continue }
  mudou = true
  console.log(anterior ? `  MUDOU desde ${anterior.data}` : '  sem cópia anterior com SHA1SUMS')

  if (salvar) {
    const destino = join(RAIZ, 'fontes/tiny', hoje, marca)
    mkdirSync(destino, { recursive: true })
    for (const [f, t] of Object.entries(arquivos)) writeFileSync(join(destino, f.replace(/\.js$/, '.pretty.js')), formatar(t))
    writeFileSync(join(destino, 'SHA1SUMS'), Object.entries(somas).map(([f, h]) => `${h}  ${f}`).join('\n') + '\n')
    console.log(`  salvo em fontes/tiny/${hoje}/${marca}`)
  }
}
if (mudou && !salvar) console.log('\nHá mudanças. Rode com --salvar e compare com `diff -r` a cópia anterior.')
process.exitCode = mudou ? 1 : 0
