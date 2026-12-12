// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "6d81b3323da6"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DKcpVZrU.js",
    "impronta": "sha256-/eBV+y2kvw1a65GQgMXldzpEL4JWJPaXvGSh26/1/p8="
  },
  {
    "percorso": "assets/DomandaTest-DdV_gmOK.js",
    "impronta": "sha256-hgBJBNl5UVl1A0ULa2Obsm2OCG51Z7p8LSpjEiY2og4="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-Cl-CnLK7.js",
    "impronta": "sha256-gaIUvQe9qlyBvHoK0nDw+g4Ip26OXwaGvy/ghMx+mNI="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-B19vU1xU.js",
    "impronta": "sha256-3R9E10j52KgLHQkuOIEaqdOuK/kXuLhYK3vXYQXnPM0="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BAJFGPeY.js",
    "impronta": "sha256-Xy+Rwrn/ci0KZO07svsOrwP9nU2fjC9xKG8gGtuqBM8="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-D3SWncko.js",
    "impronta": "sha256-ZbrT/pyK3XShTBG/WL2aG5Q6B2jiJmCr4j3lkf93UoI="
  },
  {
    "percorso": "assets/categoria-3-aokolbB7.js",
    "impronta": "sha256-mCWEikRMuZQK1V/fiAPeSXpUWoUNBP/HJ/T1rZi/jTM="
  },
  {
    "percorso": "assets/categoria-4-ioGqyfUt.js",
    "impronta": "sha256-de5UvTURonMCPOn0Pc+LMmRgHhy/0sKMlDjmtqWNpFE="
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
    "percorso": "assets/costruisci-CcPT2EXO.js",
    "impronta": "sha256-onxB7xF1ph7Q4GK4cPun1yYJCxxlsfiCjh06DGUd02M="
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
    "percorso": "assets/index-Cyfaxjf6.js",
    "impronta": "sha256-bGNpaLfb7Q2dy9jfonq8dsdnyJlpf4ISXnHlpYsM40w="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-E2K5ObXZ.js",
    "impronta": "sha256-Ind8Vve4x5DIsrYAOmyN+jGeVYS43a0myXTLmV7ALeE="
  },
  {
    "percorso": "assets/pacchetto-BWd0J78r.js",
    "impronta": "sha256-YhhkSbc4I2hpQxWWKhkrjSBPEGPHv6kx2e9JNLWBlFI="
  },
  {
    "percorso": "assets/pacchetto-BXwbiLRe.js",
    "impronta": "sha256-wcezHxIjVxlmXG392Lpz+l9izll2EC0Yt5Ldim7KKyM="
  },
  {
    "percorso": "assets/pacchetto-CE18IyqK.js",
    "impronta": "sha256-u1ZVm8GxLKYWj9tZaDygciALO9RNpcagI5eLELViKYM="
  },
  {
    "percorso": "assets/pacchetto-DzuEjVCo.js",
    "impronta": "sha256-U5ckjjXZN6zL88dAjsa2kmsON8azZayk1Q50d6Iteos="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BFW-XZ-L.js",
    "impronta": "sha256-A16Z6vVna1J/BZS2H0Fn7xdHLb3deGO2uacvZdQwJlc="
  },
  {
    "percorso": "assets/schermate-C7TEMDHV.js",
    "impronta": "sha256-0G5UY3DLcvmG4a4JZqfeMM7Ns92T7xJmFOhVTnkG2po="
  },
  {
    "percorso": "assets/schermate-CJGtT78h.js",
    "impronta": "sha256-yxGkOrQPABk9rlavZGBrenihRX2t6q+W3NpSvMP2p/g="
  },
  {
    "percorso": "assets/schermate-D0dMLFc8.js",
    "impronta": "sha256-u31jMcr+ylR2f8ARHh2Pa0XJldoo453fJ+KvntW5sMA="
  },
  {
    "percorso": "assets/schermate-Dt3owkCs.js",
    "impronta": "sha256-tGp6EJNmwLaXmjg3flqZKZANpxsURnr8GNNXl1a4GDQ="
  },
  {
    "percorso": "assets/schermate-OJSVWq2b.js",
    "impronta": "sha256-MSuDb4Zx3XsXMGcR0/eSVC+cpZQaeu81O+GrXllXWjY="
  },
  {
    "percorso": "assets/schermate-RfcVN7I7.js",
    "impronta": "sha256-E2Zo8I7Txn48OzDJcXJNnCZ5TB4ZAIOnZkdi69iOgwg="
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
    "impronta": "sha256-YPN8DFyDVFa5MeI9r1SZAX7FWeOjyMEgEtLr2hxGS/g="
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
