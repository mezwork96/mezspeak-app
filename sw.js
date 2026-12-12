// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "42bdaa1465fe"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-Cbe5P8B_.js",
    "impronta": "sha256-Z+pdR6hCGPXYk5meuf+GH5f07pb6JHtJ5d0clIG3xYU="
  },
  {
    "percorso": "assets/DomandaTest-yH8FZ0st.js",
    "impronta": "sha256-UCHo+42NYGq0AP5XwPlvFKhtUi5tnz//3w0Z5drxdOw="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-RVr6uviV.js",
    "impronta": "sha256-jTMfMUZDEUSM2CzomIq/s45sXQcAjWmUJZXzuewGW4A="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BDnpQCtB.js",
    "impronta": "sha256-/N8tcqPK6nnXgKmR97ittARtJkt6fOcLAyvd07pg+ck="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BUR8quSO.js",
    "impronta": "sha256-Or1ltoibgH7Lbd7UZxFOq40LYQv6RzOiGSh9EMsLpSo="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-DnXiG-4n.js",
    "impronta": "sha256-Pp4j2BZW/m0L1CcMfpRfYUzPpCsG/co1dRDSYZRDSL0="
  },
  {
    "percorso": "assets/categoria-3-DaLIt9Kv.js",
    "impronta": "sha256-O5ujXGkvjeb7dBQbUwh0nUjgI+BpIAUklApCvr5MvV4="
  },
  {
    "percorso": "assets/categoria-4-kFV19fJz.js",
    "impronta": "sha256-mQzmYk8l6oBpy/dhLxLuk2wOMx31XYLVxBBw6oVfhS4="
  },
  {
    "percorso": "assets/categorie-XLI_SRGR.js",
    "impronta": "sha256-ReB8JPxaruRMUub9/pH2d5Wf8B+sxlZIThl+70d1sAU="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-Cn0yEEM0.js",
    "impronta": "sha256-VWnORG8yKz8JqYS8kOTcdO13+WTkSoYeDL32rKLOhFs="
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
    "percorso": "assets/index-Cx9p7eSX.js",
    "impronta": "sha256-2yVKMnufff34uwbmt8F5DI6ggPA6PC0wO+Fgv0/oalE="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-BmLGJSR6.js",
    "impronta": "sha256-zQF3oIcByjVtcHq3o0FymeQ2pWJ2wk6y6a3Xsari3WY="
  },
  {
    "percorso": "assets/pacchetto-8V3MAuzP.js",
    "impronta": "sha256-lYwoyG0PfFtxvbaIKn9fdSqbLUJWRreuHw/9QqvzpDU="
  },
  {
    "percorso": "assets/pacchetto-CONsP9QO.js",
    "impronta": "sha256-Dh7q7zE87mVUbO5ClApSqwiNrEDjP8XAanoROf359+E="
  },
  {
    "percorso": "assets/pacchetto-Ca-j-lVo.js",
    "impronta": "sha256-XUfkBLDKRPddLN09V4hKLLIbL+U1bWKfIFdVuWJV7gE="
  },
  {
    "percorso": "assets/pacchetto-TI2YjlLL.js",
    "impronta": "sha256-0OawaVrMr9BGILtjdLZro50lwsNJR8ZcIm9Fu1Mn3OU="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B2jU2aCn.js",
    "impronta": "sha256-Yu67BKCg1ouGh1p0L53cTmSiEErV0OmLJ7Rh4IZrJ8A="
  },
  {
    "percorso": "assets/schermate-B4I0TuVr.js",
    "impronta": "sha256-bTNrkfX61qfO6uQ7bAMUZlYjoz+WyQH6RCDDJTGMsEA="
  },
  {
    "percorso": "assets/schermate-C5tvZqMS.js",
    "impronta": "sha256-OFfHCpqwuye/ezK0RCDyDFVwO9yjl3ZudSFZ5hfM8bs="
  },
  {
    "percorso": "assets/schermate-CUwjyvOq.js",
    "impronta": "sha256-JJ9vEWkuwXxjqJXbulz1WV7wOF2CWMP4rr2TTTTxb2M="
  },
  {
    "percorso": "assets/schermate-CWqh1hzf.js",
    "impronta": "sha256-TmEOxUB3rYYWWE9+Jkk8eMUl+getzUcSbjRnwsCk0No="
  },
  {
    "percorso": "assets/schermate-CgAb78GD.js",
    "impronta": "sha256-h2hPaicd1c9QAAGZoUDZUxJmr2LUXInl5gct2nI8PaI="
  },
  {
    "percorso": "assets/schermate-X_G63T0j.js",
    "impronta": "sha256-dpDpPwPH4aVpw6t8P3w2FF4gD4NEg5fGx2ie7MTo1Tg="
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
    "impronta": "sha256-Fl8baA/T4vPbzLuVRqnOjdIIFjbK257LRwTbaPfadGI="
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
