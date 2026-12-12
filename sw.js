// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "89ed01b377b8"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-kun-JYql.js",
    "impronta": "sha256-/x5aqk5UYABV0V3NUM1aSV1fPj6pVbmte96sR9WYWKg="
  },
  {
    "percorso": "assets/DomandaTest-B8GZpuJh.js",
    "impronta": "sha256-aydzjn58I2mMoCrciiSp9ZJULcmcEZlqnG9QwqYekqQ="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-BVrb1roE.js",
    "impronta": "sha256-OVfB21bbkVS2pLsx3jyKwrKoFGQgQpSU4tWardOuGRo="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-WgTR9ajL.js",
    "impronta": "sha256-szyGtnf03FWATZUu9K33CanQ0SZJiM5ykCBdOScvt24="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-DI_BucGv.js",
    "impronta": "sha256-tLtGD1f94QV56fBIfALciWKsX0i9B+aZrwr+PsPBFf0="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CUzi8vd7.js",
    "impronta": "sha256-myZl30oZsCRDKsVHql61tL6vVVrorLWkLkKawB7IHLQ="
  },
  {
    "percorso": "assets/categoria-3-Bpn2xRP1.js",
    "impronta": "sha256-pw5xlUTKZWYp7N1Vs8NZmtUd19bFRRkGEykqYs6tI9Q="
  },
  {
    "percorso": "assets/categoria-4-yN_ZYudc.js",
    "impronta": "sha256-EHJSLHFI3kg8s0xDKWASpbEz1B2VttHBUpr3Q1VqnZw="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-BV1F6k6a.js",
    "impronta": "sha256-G8/mq05EjsX7gJYnXNN90sPH+Y1+BrADuque6xKsYxg="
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
    "percorso": "assets/index-pB_Ah1LJ.js",
    "impronta": "sha256-/GAxjR3mODMI0Xqxqs7OoPf+660WA9EH0dtGzh0pVNE="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-CVbO2Ztw.js",
    "impronta": "sha256-8G/vyZJD0rhXP3D8wjvvwcuPuR3ED+G6GGQp4Y4qcho="
  },
  {
    "percorso": "assets/lezioni-de-a1-DudVGyY_.js",
    "impronta": "sha256-K/zLnieWTQr7+hbt+I5bmJQ8Ydmg27lQk4GuEV/h7PY="
  },
  {
    "percorso": "assets/lezioni-de-a2-CJY__T5B.js",
    "impronta": "sha256-9UYdHJ+1KI8eBrJiosmMnvPeLcCx86rHdk7T36O5ZVk="
  },
  {
    "percorso": "assets/lezioni-de-b1-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-en-a1-BlEOEBDZ.js",
    "impronta": "sha256-hD3n+hvCjUwIk31h6/4lWLyt5WJBybEBQ8IZ96gc3Fk="
  },
  {
    "percorso": "assets/lezioni-en-a2-BnU3JB7B.js",
    "impronta": "sha256-EqnvH+zcjBLuNKF8uf0eZ7EhD66+eSuOaMRtvVGz2V4="
  },
  {
    "percorso": "assets/lezioni-en-b1-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-es-a1-BlFpJeum.js",
    "impronta": "sha256-EnY6DNpILI2FDnB+RiA6iykV8X4uyDiSxg82Hyzh++4="
  },
  {
    "percorso": "assets/lezioni-es-a2-CWAydu3_.js",
    "impronta": "sha256-DWq7yqtq9caTtgxgxHerqI1ZXE/00NzntMJPZ5IfF+U="
  },
  {
    "percorso": "assets/lezioni-es-b1-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-ja-a1-CSwQMIsM.js",
    "impronta": "sha256-vVuX/dMEVWtdcIqhD2vjXFs0ZR8hrBmQfxJStMibuCY="
  },
  {
    "percorso": "assets/lezioni-ja-a2-ZfPJM_e5.js",
    "impronta": "sha256-MPzvL6auaBqP+Hc+5srEpE7e6ZpwkWtnl/dxEa6Br0o="
  },
  {
    "percorso": "assets/lezioni-ja-b1-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/oggi-CDYqAVMO.js",
    "impronta": "sha256-m5xnwI6zjatbRn5pAuWJpZK6HUS6eOyH6yhOQOIblUQ="
  },
  {
    "percorso": "assets/pacchetto-B2AVJam-.js",
    "impronta": "sha256-wAB6Gj4mClMueyCaz7YhJXVdlqRK519lXcX00+qe2i0="
  },
  {
    "percorso": "assets/pacchetto-Clcohe-b.js",
    "impronta": "sha256-dFsQoKLIk5EgwJhobrDIuhFxO/UoYuKBp3YX/ss19mw="
  },
  {
    "percorso": "assets/pacchetto-ontXdIhN.js",
    "impronta": "sha256-J17wYZgahidhwdZWrokNLsjyweyqaUlEKe8HewCZvgw="
  },
  {
    "percorso": "assets/pacchetto-piZa1gnw.js",
    "impronta": "sha256-sDcLWZ/M6EmfGHFHoO06U0PGrlOswBE386pZORYxExU="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-5DOYztOl.js",
    "impronta": "sha256-LI5AaXiM4CVzincqtGcoNTh4xkpM3GfSK7hgUhSI1Yw="
  },
  {
    "percorso": "assets/schermate-BFI2tBOa.js",
    "impronta": "sha256-NEocrf2T64vXmWe1X5xChWWgcoEy9/hvCxdnXjXKd4Y="
  },
  {
    "percorso": "assets/schermate-BGEBvQMn.js",
    "impronta": "sha256-a0Cn9QLu9p31SKxPzP8cur1G7tBmq207zBNCf7jzjv0="
  },
  {
    "percorso": "assets/schermate-CMXx4HLs.js",
    "impronta": "sha256-+1TPxXY5tSgHFZF0DgO7a9hNja+n4QyE4mwilFgOU1s="
  },
  {
    "percorso": "assets/schermate-DCX1x1oh.js",
    "impronta": "sha256-7JijNGGSNQCtj8921avQqYs47nMHmWaqv3cUMNAveoU="
  },
  {
    "percorso": "assets/schermate-DQCLcJsa.js",
    "impronta": "sha256-JnXCOw5aDCE0zr3Zg+uYjXI8Vm/+xdMAWT/8CR/8108="
  },
  {
    "percorso": "assets/schermate-cRADCFRj.js",
    "impronta": "sha256-x/MsVVwwyX0vqXXgl/tXA6+kl3V0OXjB796pmLqwZJc="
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
    "impronta": "sha256-yXRx7jlbrnhxfQauepYYNGuK5+6RWC2WFMfQJz9GEZ0="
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
