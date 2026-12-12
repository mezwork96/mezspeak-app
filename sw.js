// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "c855afc12af3"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DDKKWCN-.js",
    "impronta": "sha256-Ub31tDOcDZyz4b+wqS+A4979xOy8VaPMb+LLu806Lis="
  },
  {
    "percorso": "assets/DomandaTest-C4J6lxjD.js",
    "impronta": "sha256-EoXm8STvx4fVb6h3yTuJltpolzBWJBrMUc7zMxiQxQc="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-Cg40DWNM.js",
    "impronta": "sha256-gTxWaZNBXApIkkPBbpxl8wXvPcx/b6Gaf8RcmuWQFKs="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-xnaWPEwn.js",
    "impronta": "sha256-uVGMyM70pAkxj+W+Ue9PfwXYJVuIomFuTatxDrZ6x4w="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-PoyITTNv.js",
    "impronta": "sha256-sSd+5IBDa6gjU/KtI9tNvL5gi1HoJ8nTiOqnYP9J5Ig="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-Beq0lan1.js",
    "impronta": "sha256-nbLS7pi3dUPoNUm1DO/O3EDoZ1vCqkr9P48xsDV0TmE="
  },
  {
    "percorso": "assets/categoria-3-CVyUj7Nt.js",
    "impronta": "sha256-KqYEftnyy1COvnfbFvVLHq0tM65MiN78pTWa0z7KtYU="
  },
  {
    "percorso": "assets/categoria-4-C-EjcEJU.js",
    "impronta": "sha256-zdyJ/l4mh9kP9LqmzXFzslLAA94MLL7c/39+ai9hjrE="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-D0204OUl.js",
    "impronta": "sha256-wPxRFSB1+12OeIA8miS0uCw1IACy6IIyuGN8BMKw3l0="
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
    "percorso": "assets/index-CzYTOrXn.js",
    "impronta": "sha256-qdmRzKYVjXn4fieXCWAji35I7Y3Dm/PeBbhVevoaCiw="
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
    "percorso": "assets/lezioni-de-b1-DQ4IeM_M.js",
    "impronta": "sha256-8GPHpu2Vlgu1Og28egEg0ZUt6U7y/3GbqUf6MWWPkFU="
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
    "percorso": "assets/lezioni-en-b1-Cu6vpwxZ.js",
    "impronta": "sha256-1QqgzjXuI+HckYJEEbZdy+szY9ayo2NkHi15+uU2ugw="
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
    "percorso": "assets/lezioni-es-b1-DRz6TsjQ.js",
    "impronta": "sha256-VP3UWQeT3Eh0qMtHXulwcQEIh9kQ2qjh+YpY/XsZuF4="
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
    "percorso": "assets/lezioni-ja-b1-D1SlLcdS.js",
    "impronta": "sha256-UFbiXerZMeZB6zUTNsLH8oJjAK2xL3BgxeI+c7YFBhY="
  },
  {
    "percorso": "assets/oggi-J11CV-n2.js",
    "impronta": "sha256-a4ZOIFpUgwhoEaASKHlksOnXENSN4kHvmPQF9CQHaZ4="
  },
  {
    "percorso": "assets/pacchetto-8KmA5VDe.js",
    "impronta": "sha256-r/VSvf7PPaeaLSz3KPw0x481ynMZPJjBq/aNEsVKE7s="
  },
  {
    "percorso": "assets/pacchetto-CqivzBqv.js",
    "impronta": "sha256-6va4cTMUQxdK03Dv8CX64MuK+diAgpzbUBi7YURjY64="
  },
  {
    "percorso": "assets/pacchetto-D4l8dzb2.js",
    "impronta": "sha256-+PsXuMisFxtHO8a2l48P6N+Rf/ug5atWqoDg8NmdA6E="
  },
  {
    "percorso": "assets/pacchetto-DcU2f7jJ.js",
    "impronta": "sha256-3eiiy5TPO6V7N0aeg/h8mO30FSxKt5AObxRSskAfV5g="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BAJsIc7y.js",
    "impronta": "sha256-PxTR27uB28iIYnpBi9HdcNsvYXv8Q09bPsoBgYO9gbk="
  },
  {
    "percorso": "assets/schermate-BPUwVzKd.js",
    "impronta": "sha256-viU4kU1ShzYVh57KZwGzmIye5hVj9ZhVr2pwM1cDxc0="
  },
  {
    "percorso": "assets/schermate-BUltR7SS.js",
    "impronta": "sha256-x6vPSbhlJBFTwu2VRlY06JakIBM3goEhF9fot/b9Pt4="
  },
  {
    "percorso": "assets/schermate-C3l83Idu.js",
    "impronta": "sha256-r9axS1t4RA+EHpH2fMujKwvHsel9ui34fgiE+r64jDE="
  },
  {
    "percorso": "assets/schermate-D8plECBH.js",
    "impronta": "sha256-BDNnL1LfVgFp8vizthci+58WFYdYkuAJB1bIQgnsTZY="
  },
  {
    "percorso": "assets/schermate-Dyw-TeAh.js",
    "impronta": "sha256-ONMwcsm7uYZuSeYYa9LapcbupITw9ZB/7A/QJl8pM7I="
  },
  {
    "percorso": "assets/schermate-z-et3uTG.js",
    "impronta": "sha256-49hqFDJSmVg6yLXHh0885xIAqqmkIHW5KZEzUpSwksA="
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
    "impronta": "sha256-dXWU9EPiv9CK6AlVBpcdX50cNdGuMtu7W+svNwnqvK0="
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
