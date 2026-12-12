// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "8d82a956d903"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-lB-yjUus.js",
    "impronta": "sha256-TDBuWr9vDe/jI/nf/7HGXzQc1MhtD2b1E8LrUZfNUw8="
  },
  {
    "percorso": "assets/DomandaTest-1yJLf-Ja.js",
    "impronta": "sha256-4JwMwNoquxoEjnz61bxUbnLiS9cSdm6WddETHvNzZbA="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-DDIZs8Q7.js",
    "impronta": "sha256-90vUXPQL3Do9XZHo/wdAsIe/fcLZBc60dJGrRCP0oio="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BoZJfzC0.js",
    "impronta": "sha256-K72SjaqYgqnThdQpLIkN7cYe7/EQ02+ks6KsFP+wEs8="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-DMB6CJtJ.js",
    "impronta": "sha256-Zqr3OQft6B7n0ZB8Ed3z273gyq6SJ4IE66bdv1QVBbg="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-BZJ2YajP.js",
    "impronta": "sha256-QE5a6MSzKnFwyRrnZAb0/4MJ00m4yAFLpemirMV5iuA="
  },
  {
    "percorso": "assets/categoria-3-DtI4vttJ.js",
    "impronta": "sha256-OsK+FuZr8/+DV0/vX3bQFc3nUOl8f4JX0G1YHgAMlk4="
  },
  {
    "percorso": "assets/categoria-4-DwsZb37S.js",
    "impronta": "sha256-6WTHkfF4hnJjO8aWBhkiFGUmjO66cAePoBVK4csVDIg="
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
    "percorso": "assets/costruisci-BABHIoKS.js",
    "impronta": "sha256-bm7Qj/0fx4C8/IDwClthTJjgK5HJg7N8Dt0RTJ4FTGA="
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
    "percorso": "assets/index-CWwbG-wq.js",
    "impronta": "sha256-UX/8DGZayk6MrAYKlCoUaXae0JuIbI57MDF4Z/1bHHQ="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-BE2fzaHG.js",
    "impronta": "sha256-2qsIsZo6h+j5ugI+M3MiZ4xQcww9n9Eu4un+QVkHdUQ="
  },
  {
    "percorso": "assets/pacchetto-BM1IgAau.js",
    "impronta": "sha256-wWiGN3kpkow1Nvpm6x42qQCdjeQJOcrZ2CvwzQSGqI4="
  },
  {
    "percorso": "assets/pacchetto-CT5yWmWZ.js",
    "impronta": "sha256-0ZOh+HLVdakKuzJCGacwQx4d7q0GEvJtu3qJRhPsKHk="
  },
  {
    "percorso": "assets/pacchetto-Cp-LHVoc.js",
    "impronta": "sha256-Kj3xCL1K9xd2yMwe3y/HADDuNo+p3xB8snbk/LPyA2M="
  },
  {
    "percorso": "assets/pacchetto-DSXSjepm.js",
    "impronta": "sha256-6MQegDCgh2Lxl2s5CDwUoVmutdEJG7wp8S4crLxpgcM="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B-SJ7Yh_.js",
    "impronta": "sha256-cFHrxxZ+R3MBGLPOdrnJJUVgZNRdTMXlDtwPrsHQ7vI="
  },
  {
    "percorso": "assets/schermate-BFu3VxUI.js",
    "impronta": "sha256-ViwutpCnO1maHfd2pYdS8c8nSIHCbxrtW2tOfPsko5Q="
  },
  {
    "percorso": "assets/schermate-BjyuwzMp.js",
    "impronta": "sha256-yjVQIZIGnAPmddyUtMwj14jkaHHFxfIJnFTv3aCIRKA="
  },
  {
    "percorso": "assets/schermate-CRPj0Zzp.js",
    "impronta": "sha256-1JjxV9wKSS5aMSKcNG/Kv4tSpSsNKQlYDyuv1rdWFTk="
  },
  {
    "percorso": "assets/schermate-Cl_fO4qc.js",
    "impronta": "sha256-O8YG0vWArrPgjtGBsM49YSfMrGXVH6uQ1YP9wYeGFUk="
  },
  {
    "percorso": "assets/schermate-vzWROGgX.js",
    "impronta": "sha256-QIL0S6vrWd2QWNWF+CuMHaE8awbrImry5U3oONWYdM4="
  },
  {
    "percorso": "assets/schermate-xb7X7ifB.js",
    "impronta": "sha256-A3sSOqiO54HqocHCrRi+uQmRZ/ZuKr75FpPKlXSCVP8="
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
    "impronta": "sha256-AvviR4BEpkSnHZSFQLCP977nY3PpqJmcylPnx04qgkQ="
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
