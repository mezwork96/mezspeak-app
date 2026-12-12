// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "25701a11e4f5"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-OuVQ2b4n.js",
    "impronta": "sha256-cn/+axBCf5WW86VSFGbjukMmdY1b1EEH+t4/dwYS7Hg="
  },
  {
    "percorso": "assets/DomandaTest-dbfNMJZZ.js",
    "impronta": "sha256-vrZtpnBnSQDxicecZnRUbmTTKyfz34NZ6kL/I70xftg="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-CjTcSWAA.js",
    "impronta": "sha256-rujVafCFuTwyIfX14BgHiojft78St67/t0qN/8OY2OQ="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BXfdPnvI.js",
    "impronta": "sha256-pj9/uoSQ1Rlj/NfMEdV3iA1k+NQxhuluj5UJCIgvwc8="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BNChmMyb.js",
    "impronta": "sha256-WhV8DJcW/Jvb+Hcxsh3nPQGO7aViGCJX6yhUJoRhUNQ="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-4Zr5Xujr.js",
    "impronta": "sha256-AaqQJVwU6pJ3ZhpJVbyeb8xNKPMOvjVulmGHH8aD1qU="
  },
  {
    "percorso": "assets/categoria-3-CVEYackW.js",
    "impronta": "sha256-L+wA2cuvkcQ922YYpPy4QXpXF63jgXvxPKBkG4UmQdU="
  },
  {
    "percorso": "assets/categoria-4-8PvzFgYz.js",
    "impronta": "sha256-IdtuHhcZgBoQBoSANHZztS5el/WXFooGa+0JSNHzfT0="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-CUwEhrIX.js",
    "impronta": "sha256-4eU3HFdQrl2THlS8Y1Kstf28wXyhmtlq8NoJSupQrrs="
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
    "percorso": "assets/index-nyhVLlV5.js",
    "impronta": "sha256-7RXdyQuw4SE8xWJUiatv4y86I9J9FvvCez7IK3s5buE="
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
    "percorso": "assets/lezioni-de-b1-DPxmfiGX.js",
    "impronta": "sha256-LOvDIgF8cnqfVemT8fm62DBoS3yh+n3+fy2V3uvDmTw="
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
    "percorso": "assets/lezioni-en-b1-Dc6zO_mj.js",
    "impronta": "sha256-2pj/d/dt7dpXhgAEe9Xy5F9l6IvOMZWWuxD5a+VsbDc="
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
    "percorso": "assets/lezioni-es-b1-s-A0Tfk7.js",
    "impronta": "sha256-RwCc9OUxtONJWggGpsnaHk1Nv2lK1Ixju0CpQh3pXDs="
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
    "percorso": "assets/lezioni-ja-b1-B_XVPqJm.js",
    "impronta": "sha256-hYQQb7bPMLHARwyOml4lZRNnZYUUKasAZuuNJWBhf8E="
  },
  {
    "percorso": "assets/oggi-CdG4KF2N.js",
    "impronta": "sha256-M6+N1b0u9Y2wroqVK6D8iGsKyMGJeGAuNgWsEJnnRp4="
  },
  {
    "percorso": "assets/pacchetto-C9r71KOY.js",
    "impronta": "sha256-cReclFMcplNHKSD2Pt1VO6E8xhOwXRV0TJTud0e/6Ig="
  },
  {
    "percorso": "assets/pacchetto-CEH15yU8.js",
    "impronta": "sha256-l6F2A3pW8Sr9OCXFT9/MVBUjmWu69Qvf1BTioMEvQ6o="
  },
  {
    "percorso": "assets/pacchetto-ChcVAsbD.js",
    "impronta": "sha256-aPhV56wESUs1jynE/CW6C0aRFOXYgSkOzg4lMyO5Gl0="
  },
  {
    "percorso": "assets/pacchetto-DpaOi4To.js",
    "impronta": "sha256-qFO/CkvmKATflqSH7AJPxA5Oda1s9Yt9Om6dBN+dj98="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-3IrEEr_o.js",
    "impronta": "sha256-XEu41Dtwx3LBVI9kfdf6x7zdEFA5a742WS/4AAGqL6w="
  },
  {
    "percorso": "assets/schermate-Be3ffGSH.js",
    "impronta": "sha256-vLO1xcxiMh8FeyamIUmw+cDKIn9ERMxUV/l1J0oYjDo="
  },
  {
    "percorso": "assets/schermate-C5V-7Hp0.js",
    "impronta": "sha256-idJmmY5mH3BGbZkeUXq/b5l5cMZ+o3sW3Rb5+orDlPg="
  },
  {
    "percorso": "assets/schermate-CBkskLVd.js",
    "impronta": "sha256-z03usRBCmm6uNXd0AH5ZV+9rRsSozL3x1VezzU+KU9g="
  },
  {
    "percorso": "assets/schermate-CYEr6rDF.js",
    "impronta": "sha256-LAegBb0cSikK6xaPLikizpNP1pVAsby2jwRzZ+7W3Q8="
  },
  {
    "percorso": "assets/schermate-DR0iJajA.js",
    "impronta": "sha256-6vg50xFZ0T3SPaSh6sTHboMPtRAtKqnSFEmgbSgPYR8="
  },
  {
    "percorso": "assets/schermate-DTX4AYlx.js",
    "impronta": "sha256-tK3OD6kON2S/m0baPqWhGlNAwqLdEOGB2tRTEvPJVZs="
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
    "impronta": "sha256-rB4IPuOhjotmtINT6seFaISvuw7VuhTDaR9+7SJLqJ0="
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
