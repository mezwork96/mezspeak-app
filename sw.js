// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "3ebd9d12f17f"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DpaNzhiB.js",
    "impronta": "sha256-PAISeYcPvYl1hoHDVSvoItlmVorp/KZkxPchBaDAdoI="
  },
  {
    "percorso": "assets/DomandaTest-D8pbJV1x.js",
    "impronta": "sha256-dG5WR+AMTmj4vDwNdCRoyZvYXShykpeF8wsXnWBPxco="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-CjXkrzOQ.js",
    "impronta": "sha256-/nVn4FpktFhGAG5JcWAp9RfRMzoFqGCisxY0UoUNMQg="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-Ul0CCInQ.js",
    "impronta": "sha256-+pFFjEDOJHfcmxvkfNW1GZHY9rh2mdzc8dcRbsBVDV8="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-B8ne49AE.js",
    "impronta": "sha256-bhCkKmWds1H9Uy3sDVAM/A/dZrUqYxMVYY+S+N5xuE4="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-BLfz7nJ0.js",
    "impronta": "sha256-bZONFnkCTI6EZzecMatvwmcOVB/PW8vx/dOxoEFAogA="
  },
  {
    "percorso": "assets/categoria-3-CWhHVhf2.js",
    "impronta": "sha256-NdqcM6tVHR6z+19S2VsWPary6d6refYlg5mNVM9LGn8="
  },
  {
    "percorso": "assets/categoria-4-CB7U5ozp.js",
    "impronta": "sha256-An4yqLLIspH7n200pywKaNpF5xlGPCPn80n2SEzubAM="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-BYiwoQF2.js",
    "impronta": "sha256-CRO/GXEcSiJNbcw5grTXLjqUI0iqjyPQQj/Oxaj3+Og="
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
    "percorso": "assets/index-DHxLcMU6.js",
    "impronta": "sha256-dQk997m/yT0QRrk30bHR+1BimulOkizSbw3qAanmDqQ="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-C417sZlV.js",
    "impronta": "sha256-OvNspzuBjyqaO+6aGsdynHuH5i+s3axbpO+rH7uOXW8="
  },
  {
    "percorso": "assets/lezioni-de-a1-XiE9kJHZ.js",
    "impronta": "sha256-s6nCIJkbHrd2wWMzDnfCK7FilsM/Auokf+ZAu1k7EaU="
  },
  {
    "percorso": "assets/lezioni-de-a2-HzW4UI5I.js",
    "impronta": "sha256-2minRPl/BRqFHUdfVcTXtMj8FlREt8Vp9gbAq8yre0c="
  },
  {
    "percorso": "assets/lezioni-de-b1-CedaF0Zx.js",
    "impronta": "sha256-RA7izxBhRC2qGDD+p/3pQFnr9fOKUOLWOBcyk838iKM="
  },
  {
    "percorso": "assets/lezioni-en-a1-DoDx3JV4.js",
    "impronta": "sha256-3XWDNBUIoqbsBtBhiKduO/JtzZtdT5Zjwlm7VAXd9gU="
  },
  {
    "percorso": "assets/lezioni-en-a2-31CAPhJ9.js",
    "impronta": "sha256-m3llbpxN49X0COEyycUonD4sOUx/R7eVghKW/pewHJo="
  },
  {
    "percorso": "assets/lezioni-en-b1-MbbZuhl6.js",
    "impronta": "sha256-jMW9F6GW/+MM5eGVyc2Q2509itVyWhRsFvmCCUyAmDs="
  },
  {
    "percorso": "assets/lezioni-es-a1-DwLxq57P.js",
    "impronta": "sha256-Sn5NQ+10yFsZ6AC9jbQrD6C6gzOHQ8y/cb9tbCdWos4="
  },
  {
    "percorso": "assets/lezioni-es-a2-0LGI-h1N.js",
    "impronta": "sha256-rrk9Igggw49AhcE2bea8lRNBjoH5IFR27N+ITMpihaY="
  },
  {
    "percorso": "assets/lezioni-es-b1-DOh-aNIM.js",
    "impronta": "sha256-+q4Hb7T8i2HVLOqhSQLKbJ+1aTHVbxBGqUP/y8xAErU="
  },
  {
    "percorso": "assets/lezioni-ja-a1-CCxD4n3q.js",
    "impronta": "sha256-Biiu5KfXFVynCR/y1TxN4JQ5MUPHzs0/L50aFlMqeWU="
  },
  {
    "percorso": "assets/lezioni-ja-a2-Cg36MO0o.js",
    "impronta": "sha256-p8XDYqntQjK//1gv4q1ZGH9UtKjTNs0AOUjOkPz7ufA="
  },
  {
    "percorso": "assets/lezioni-ja-b1-CZygIvTs.js",
    "impronta": "sha256-QpMvBWeA09Hi/W8reDWaUMlmkiEwajH/xDxgP0rj0ic="
  },
  {
    "percorso": "assets/oggi-CzOAYqyk.js",
    "impronta": "sha256-WRMiE5l7k8R/2SPtTbco9hVnG+azWCPDgAG0lJvm8Ow="
  },
  {
    "percorso": "assets/pacchetto-BOPaC_Fr.js",
    "impronta": "sha256-3Yo3OTEwRNsGxo5D6e6p3oqvAZJv1d/af5SplIREZk4="
  },
  {
    "percorso": "assets/pacchetto-BOtUGGkE.js",
    "impronta": "sha256-AQ9wSj19mM0kAWKxM8l+XMX7BQCL5yC60zKIN2qzvvo="
  },
  {
    "percorso": "assets/pacchetto-C1tqlMlQ.js",
    "impronta": "sha256-tH9TEYoan+K06I3KMBsSkFExU5gG/FaN7oSodKjgyRw="
  },
  {
    "percorso": "assets/pacchetto-UcB4us6c.js",
    "impronta": "sha256-ihyp2xKbHxD/kK5hZk88/P9lyRqgdofoOlHR+q7IBX4="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BrdQfOUn.js",
    "impronta": "sha256-TxZG6HKN6x9O5rdsbz11ZWVs/HVpmjioM5qdqpCm6Zc="
  },
  {
    "percorso": "assets/schermate-Bzp_9Wix.js",
    "impronta": "sha256-F2jE92LRP1jWnTy4ToLHskuN9FUnWJjv2XH9/WimJ7A="
  },
  {
    "percorso": "assets/schermate-CJPQWPYx.js",
    "impronta": "sha256-JpL1V7ib0hoFQsk6YpPFeTtyqBA8Eb/SjO12KoqGuoE="
  },
  {
    "percorso": "assets/schermate-Cnel9Pt3.js",
    "impronta": "sha256-6g+wL87RT+F+Rn9momuksJ/KNw4BxXh+G1QWKQvzrOw="
  },
  {
    "percorso": "assets/schermate-D3sC2gcq.js",
    "impronta": "sha256-PeMPsuyt1lV0Gi+ktpbdY+QtECYM59BaIgi/hdHLuxo="
  },
  {
    "percorso": "assets/schermate-DDGLFwim.js",
    "impronta": "sha256-AP7+ZJ8456C4+rl+SMTEWHlMnwUAR8nmOmEgDwzdbFc="
  },
  {
    "percorso": "assets/schermate-DGHpPr4Q.js",
    "impronta": "sha256-K7cyBljbEW/iMqvQEHh32hgWnY72P3xcT9iMOq4sYhc="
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
    "impronta": "sha256-5q9jSaBIvDZtuRhirO2lZbrkOvC9DfJSYdQ11EKI37I="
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
