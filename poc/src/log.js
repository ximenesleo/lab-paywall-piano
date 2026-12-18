// Log da POC no console, com etiqueta colorida para não confundir com o log do site.
// Filtre o console por "POC" para ver só o que é daqui.

const ESTILO_ETIQUETA = 'background:#6d28d9;color:#fff;font-weight:700;padding:1px 6px;border-radius:3px'
const ESTILO_TIPO = {
  info: 'color:#6d28d9;font-weight:600',
  ga: 'color:#047857;font-weight:600',
  aviso: 'color:#b45309;font-weight:600',
  erro: 'color:#b91c1c;font-weight:600',
}

/** @param {Console} console */
export function criarLog(console, etiqueta = 'POC editora') {
  const escrever = (metodo, tipo) => (titulo, ...detalhes) => {
    const args = [`%c${etiqueta}%c ${titulo}`, ESTILO_ETIQUETA, ESTILO_TIPO[tipo]]
    // info e GA: detalhes num grupo fechado. Aviso e erro: nível real (warn/error), para o filtro do console.
    if (metodo === 'info' && detalhes.length && console.groupCollapsed) {
      console.groupCollapsed(...args)
      for (const d of detalhes) console.log(d)
      console.groupEnd()
    } else {
      console[metodo](...args, ...detalhes)
    }
  }
  return {
    info: escrever('info', 'info'),
    ga: escrever('info', 'ga'),
    aviso: escrever('warn', 'aviso'),
    erro: escrever('error', 'erro'),
  }
}
