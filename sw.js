// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "7b1f0215de64"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-CKz5eG97.js",
    "impronta": "sha256-VWIyGNMzdwdPhzitHBi2XUwJ9Xnz8iMRucuMuf04MH8="
  },
  {
    "percorso": "assets/DomandaTest-DpDpki6P.js",
    "impronta": "sha256-fkPmkpJ2l21vLdcyq7xJK680v8Is8Ahr74wCivVsym8="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-z3D0rQTL.js",
    "impronta": "sha256-iuJegKm3kAU+0IwfugYzTB2zTaq5d78NMUz4oaLngk0="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-CFjXWAwL.js",
    "impronta": "sha256-tT9JvpJbV9fV8ufPV7VqVwFtU72rdkVAqzvgwz1slZk="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BufcALXS.js",
    "impronta": "sha256-Xhhf+5hD2mo2o5qFMiL5GFKTlnn4YcjqZTD9wFKHPUk="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-DP06YpNe.js",
    "impronta": "sha256-7Pr4OV2ZC9gcVqf5s0akA87kxovnYUSXzNBRSH0ehXA="
  },
  {
    "percorso": "assets/categoria-3-lP5X7BrH.js",
    "impronta": "sha256-+AE0XrpoknqPDWD9Sj6qhqrapWsI3aqD8W9TaUSa0tg="
  },
  {
    "percorso": "assets/categoria-4-CDiUoGQI.js",
    "impronta": "sha256-gGTbEBVpmvxuOa5uwJdecmBzRI65QTmkfwz/G33C38E="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-D6L26cl7.js",
    "impronta": "sha256-hS6wssiXqKjTUvBfZvOU4xnPYk3SIOh4pi7DmNk4KQk="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/index-C-JrotZo.css",
    "impronta": "sha256-1PegKHo4iwlxPY6GRNF8427MO/cgMa2QC/DL/p4CmwU="
  },
  {
    "percorso": "assets/index-Gmb1QFRY.js",
    "impronta": "sha256-El6ZNPH+O4zXcGDIu7TwN75y1xhcEL+AU9sDJOeKE3o="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-D27alEVJ.js",
    "impronta": "sha256-Gp58tzmvpkMnas6rpzXmMk9JN/CZPjZVHTydo/KFCEY="
  },
  {
    "percorso": "assets/lezioni-de-a1-C3WzqClK.js",
    "impronta": "sha256-5hFW7iM6TeTYlRxQ8xd4MrRilQJSndnulx8L6KEVKcM="
  },
  {
    "percorso": "assets/lezioni-de-a2-2YzMJmmr.js",
    "impronta": "sha256-Ml42AB/XLmTpNvqNB0UmF8gvwg+/4aoYDiRlybX5UXo="
  },
  {
    "percorso": "assets/lezioni-de-b1-VKvkaDMw.js",
    "impronta": "sha256-UfCW58ryhxKA0c2wgLY6jmUDFbs1uNoSMW93S/o9YxY="
  },
  {
    "percorso": "assets/lezioni-en-a1-Ddl78PoH.js",
    "impronta": "sha256-Zi7D8iT7BnEo9cub8NG0C1YvS8EpZUr6AhDK4jXtjgE="
  },
  {
    "percorso": "assets/lezioni-en-a2-CiyA0zK7.js",
    "impronta": "sha256-R89jiVFsF0xyp7E1puoWPL8l6Rtsi7hgCOEDk92IL1g="
  },
  {
    "percorso": "assets/lezioni-en-b1-Bjfq8PbI.js",
    "impronta": "sha256-KC/pta1vWf9G5OMuOB7++f92u9b7aA0t17H30t0ZC9g="
  },
  {
    "percorso": "assets/lezioni-es-a1-BmJ7lvMS.js",
    "impronta": "sha256-sn/Nmxq/+QsgZe0sUHubfybexoRyT46Ba2w9LwlPfc8="
  },
  {
    "percorso": "assets/lezioni-es-a2-Chffr1hU.js",
    "impronta": "sha256-cmqGfmJgbi6IElr5iPJXNKW1oTfuKoO+bZ8Wk+A5Zf8="
  },
  {
    "percorso": "assets/lezioni-es-b1-vUen0e6K.js",
    "impronta": "sha256-8wRaJ6+OgZfSPDB7G79v0X6gdQao4lSSLIPvSixMujA="
  },
  {
    "percorso": "assets/lezioni-ja-a1-2_dV5lGg.js",
    "impronta": "sha256-COK/Cg6ufcN7kQwqOtV1wd1L5cfhRemXXpK78MkjC6o="
  },
  {
    "percorso": "assets/lezioni-ja-a2-BmhPwt5k.js",
    "impronta": "sha256-9pZUvMB7qs04Px8+KdBtxc1/FaDbpnTrSqvZiJbJZTU="
  },
  {
    "percorso": "assets/lezioni-ja-b1-B27FlfAi.js",
    "impronta": "sha256-XybxxSuk6lmeuqgG59jpW+AiDZ03Y4Km54rOkV/jg4A="
  },
  {
    "percorso": "assets/oggi-CiEjwM71.js",
    "impronta": "sha256-wOvCNpYcqrT0K08a3/tAskeVJJEgQi6ZBVT9LPCAMz8="
  },
  {
    "percorso": "assets/pacchetto-5e-P_kD1.js",
    "impronta": "sha256-NwVCNmHTz/BLWsH+J96cFoeU1Y7UQGdvs9cf0IyIJxs="
  },
  {
    "percorso": "assets/pacchetto-C84iQtOl.js",
    "impronta": "sha256-RpYjXzsFKbdMMmNZn3uXPJeINAAkTxXsiJOe/iGWsQs="
  },
  {
    "percorso": "assets/pacchetto-DvUZK5a1.js",
    "impronta": "sha256-wpJpT00I4wQudZ63z02Spdupo4cTRz6QbNede95bLwE="
  },
  {
    "percorso": "assets/pacchetto-n4ZCzLvQ.js",
    "impronta": "sha256-ha8pcZiv6x2k2XD69rXDp+pM1ifZEwKLSopT1Q/nOjk="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-7K7BrhFw.js",
    "impronta": "sha256-LRYpoo2hU8wVmoO96nKD9TK8ivc4SqVuxymH8DrSLbA="
  },
  {
    "percorso": "assets/schermate-B9CQItKB.js",
    "impronta": "sha256-HRfkveAT4AMTKR940a09lyuT6QDow5kwhTTT+C88NYY="
  },
  {
    "percorso": "assets/schermate-Bm6VuRnc.js",
    "impronta": "sha256-H6hofnJfRupnkjAOcXHLRuDNxKmxyKiBAYjpquD29HI="
  },
  {
    "percorso": "assets/schermate-Dq6sZBxe.js",
    "impronta": "sha256-pdhqKyGc94EXcdRg+LAMHgRuBUgMS5QpHoZanp68w7g="
  },
  {
    "percorso": "assets/schermate-Qcyypoyh.js",
    "impronta": "sha256-f+SRto6djOQo1ppxQw6CPWEfV2Ih8Zz3t7XavLrIeqg="
  },
  {
    "percorso": "assets/schermate-d-qWiGu_.js",
    "impronta": "sha256-mNFFafSdW4XZmz1ZL76pGXvBEc8+h4FUS6cIldRBZO8="
  },
  {
    "percorso": "assets/schermate-fUMuJ78N.js",
    "impronta": "sha256-o2TqRN3tDx50gk8WYj0Z6+0GTON+JuVgXpxOjfifZX8="
  },
  {
    "percorso": "dati/LICENZA-kanji-KANJIDIC2.txt",
    "impronta": "sha256-iKiXQQSwYF88si/qpU8oe1aG/FqFy1On5dZMDClmHjk="
  },
  {
    "percorso": "icone/LICENZA-bandiere-flag-icons.txt",
    "impronta": "sha256-jxGV1Vov0xWgfYEjKEcMqboqu3jI0xf/GWGdUSXgDOo="
  },
  {
    "percorso": "icone/apple-touch-icon.png",
    "impronta": "sha256-wa1WivyT33RkveBCW1JTODfRZSUhcWLBjsabgj6GUos="
  },
  {
    "percorso": "icone/favicon-64.png",
    "impronta": "sha256-AH5W9a2NxLEQgTa3Vkc/Njq/rbkV18JVWKAZQ5J9NUk="
  },
  {
    "percorso": "icone/icona-192.png",
    "impronta": "sha256-m6ymgkhbRNreU08wyR1ZnfzvpWZNu3ofbEoq/vEZ5bg="
  },
  {
    "percorso": "icone/icona-512.png",
    "impronta": "sha256-GoJIB5Lww4G/rMLfImtgamLum9xvkyYkYVPqyODbxng="
  },
  {
    "percorso": "index.html",
    "impronta": "sha256-fpdMEK1urO+OjJzsIrZHQw46W3JhoYWqO8v/Nc2GLjQ="
  },
  {
    "percorso": "manifest.webmanifest",
    "impronta": "sha256-udxo7+Npwd19+L1mqOZha/db/pmyp0NvDRiEuRq248g="
  }
]

const AMBITO = self.registration.scope
const PREFISSO = `mezspeak-cache|${AMBITO}|`
const NOME_CACHE = PREFISSO + VERSIONE
const PAGINA = new URL('index.html', AMBITO).href
/** indirizzo -> impronta di tutti i file dell'app */
const IMPRONTE = new Map(
  FILE.map(({ percorso, impronta }) => [new URL(percorso, AMBITO).href, impronta]),
)
/** senza questi la schermata resta bianca */
const INDISPENSABILI = [...IMPRONTE.keys()].filter(
  (url) => url === PAGINA || url.startsWith(new URL('assets/', AMBITO).href),
)

/** Sempre dal server (non dalla memoria HTTP) e accettato solo se è proprio quel file */
const verificata = (url) => new Request(url, { cache: 'reload', integrity: IMPRONTE.get(url) })

/** La risposta conservata, o undefined. Non crea cache vuote. */
const dallaCopia = (url) => caches.match(url, { cacheName: NOME_CACHE, ignoreVary: true })

async function mancanti(indirizzi) {
  const copie = await Promise.all(indirizzi.map(dallaCopia))
  return indirizzi.filter((_, i) => !copie[i])
}

// Si scarica tutto o niente. L'impronta rifiuta i file vecchi o a metà (per esempio mentre
// si sta pubblicando): in quel caso resta la versione di prima e si riprova più tardi.
// Niente skipWaiting qui: la versione nuova aspetta, così non interrompe una lezione.
// Con lo stesso nome la cache può già esistere ed essere in uso (si ripubblica la versione
// di prima): allora si aggiunge solo quello che manca e non si cancella mai niente.
async function scarica() {
  const esisteva = await caches.has(NOME_CACHE)
  const cache = await caches.open(NOME_CACHE)
  try {
    const daScaricare = await mancanti([...IMPRONTE.keys()])
    await cache.addAll(daScaricare.map(verificata))
  } catch (errore) {
    if (!esisteva) await caches.delete(NOME_CACHE)
    throw errore
  }
}

self.addEventListener('install', (evento) => {
  evento.waitUntil(scarica())
})

async function pulisci() {
  // se ce n'è una ancora più nuova in arrivo, la sua cache non va toccata
  const inArrivo = () => Boolean(self.registration.installing || self.registration.waiting)
  if (inArrivo()) return
  const nomi = await caches.keys()
  for (const nome of nomi) {
    if (!nome.startsWith(PREFISSO) || nome === NOME_CACHE) continue
    // si ricontrolla ogni volta: può essere arrivata nel frattempo
    if (inArrivo()) return
    await caches.delete(nome)
  }
}

self.addEventListener('activate', (evento) => {
  evento.waitUntil(pulisci().then(() => self.clients.claim()))
})

self.addEventListener('message', (evento) => {
  if (evento.data?.tipo === 'salta-attesa') self.skipWaiting()
})

/**
 * Riscarica un file dell'elenco che non c'è più e lo rimette nella copia.
 * undefined = non si può (senza internet, o sul server ormai c'è un'altra versione).
 */
async function recupera(url) {
  let risposta
  try {
    risposta = await fetch(verificata(url))
  } catch {
    return undefined
  }
  if (!risposta.ok) return undefined
  try {
    const cache = await caches.open(NOME_CACHE)
    await cache.put(url, risposta.clone())
  } catch {
    // memoria piena: intanto il file si usa lo stesso
  }
  return risposta
}

/** Se il telefono ha buttato via la copia (tutta o in parte), la si ricostruisce */
async function ripara() {
  await Promise.all((await mancanti([...IMPRONTE.keys()])).map(recupera))
}

async function apriPagina() {
  const rotti = await mancanti(INDISPENSABILI)
  const recuperati = await Promise.all(rotti.map(recupera))
  if (recuperati.every(Boolean)) {
    const copia = await dallaCopia(PAGINA)
    if (copia) return copia
  }
  // La copia non si può completare: serve la pagina di adesso, chiesta al server. Quella
  // nella memoria HTTP potrebbe puntare a file che non esistono più (schermata bianca).
  try {
    const fresca = await fetch(PAGINA, { cache: 'no-cache' })
    if (fresca.ok) return fresca
  } catch {
    // senza internet: si prova con quello che c'è
  }
  return (await dallaCopia(PAGINA)) ?? Response.error()
}

async function rispondi(richiesta) {
  const url = new URL(richiesta.url)
  url.search = ''
  url.hash = ''
  const indirizzo = url.href === AMBITO ? PAGINA : url.href

  if (indirizzo === PAGINA) return apriPagina()

  if (IMPRONTE.has(indirizzo)) {
    return (await dallaCopia(indirizzo)) ?? (await recupera(indirizzo)) ?? fetch(richiesta)
  }

  try {
    return await fetch(richiesta)
  } catch (errore) {
    if (richiesta.mode === 'navigate') return apriPagina()
    throw errore
  }
}

self.addEventListener('fetch', (evento) => {
  const { request } = evento
  if (request.method !== 'GET' || !request.url.startsWith(AMBITO)) return
  const risposta = rispondi(request)
  evento.respondWith(risposta)
  // a ogni apertura, senza far aspettare, si controlla che la copia sia ancora intera
  if (request.mode === 'navigate') {
    evento.waitUntil(risposta.then(ripara).catch(() => {}))
  }
})
