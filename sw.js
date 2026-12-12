// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "903ab56c9a92"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-N08_kvxz.js",
    "impronta": "sha256-iL/zvnXeidRmFm63m/Lbr7+V5qpx5aBaJWOYiUXzn3s="
  },
  {
    "percorso": "assets/DomandaTest-d_xtgrnZ.js",
    "impronta": "sha256-+nNkH5A1O4pJfbvCf4eWcQXKT1+cqfmgXSwO2B2nEWw="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-r8NF41dg.js",
    "impronta": "sha256-Ok6fNjOXd7KSSwpcObRgcIdOG42hmt6EDUVbLhWX6Ik="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-D8VvwwkG.js",
    "impronta": "sha256-Qr8KeWooCKlTxERYkhX2WFHOWSwasdaGve0MqClJAzs="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-D8W_5giE.js",
    "impronta": "sha256-PHcaZxhQXxgtTMYtltOlSyYRSxhhyrsXN6TgvTLIhU4="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-BpRPzpVy.js",
    "impronta": "sha256-psuYA1XU2Vu4QUlVR5D6hj72pm31Ijs2jyVBSsQuOn0="
  },
  {
    "percorso": "assets/categoria-3-CFnn4pd2.js",
    "impronta": "sha256-2ljCYdc0PxGyEw2k1TxyQotpreLQOK3PZ6Nq2ZveQbs="
  },
  {
    "percorso": "assets/categoria-4-zxTtaGPN.js",
    "impronta": "sha256-OGQo4ruc169og/norkh+B/u3OZ4JpOfRnGvKvxUD3KI="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-DTeKFCn9.js",
    "impronta": "sha256-+XGnoKHWe9xUdsZqtSTIdTQYfv5koQ06LbTZXsDDC1U="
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
    "percorso": "assets/index-DzOOorHc.js",
    "impronta": "sha256-928hnyGJ//KDYAe4tWoYcr07dnRurMhIXJbrRpaosao="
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
    "percorso": "assets/lezioni-de-b1-bF8-DAsp.js",
    "impronta": "sha256-83Ink4BKb7azJ8KLB4xXlPLCfuC8e28ztfmUrRNk2so="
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
    "percorso": "assets/lezioni-en-b1-D2gVUcx2.js",
    "impronta": "sha256-gDuoreonyTt1VlAwrXBlQKj1hGH2VMpIjMiaL5T/oY0="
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
    "percorso": "assets/lezioni-es-b1-CQn_bA1z.js",
    "impronta": "sha256-aBOSr3JBDr2Z6yVbnWHyNy6o/8JLoOtsvBQcarmjPu8="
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
    "percorso": "assets/lezioni-ja-b1-4G2PAoeg.js",
    "impronta": "sha256-I0jdHl2us2h1vrgJN7ouenOOvSrGJGRg0QXZ/uP3yRs="
  },
  {
    "percorso": "assets/oggi-CPOW2ZlM.js",
    "impronta": "sha256-Zg+TShnTA3yGo3rQINfd1Ls0IWOUuDkzbMXXqc4vZDo="
  },
  {
    "percorso": "assets/pacchetto-BoDzYVug.js",
    "impronta": "sha256-n059Wxaa/qQ0L5mvI9gdbHU3k3z5Vx4q9726kyBfh/I="
  },
  {
    "percorso": "assets/pacchetto-BsTEbPsQ.js",
    "impronta": "sha256-uEb70wMSehq507wSNkfc6UAwk9MAdvWj8ggtqRDL/bM="
  },
  {
    "percorso": "assets/pacchetto-CX9jAbjg.js",
    "impronta": "sha256-0h+8Pto1fN6ot7+30au21lbHwvMZl8dgpLqxFTZxKlo="
  },
  {
    "percorso": "assets/pacchetto-Dq7IZeta.js",
    "impronta": "sha256-DeMPIctVkA7wF48Cm/KNWKQyt4m2yyydvA5xVU+XNbE="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B-K0iZ2J.js",
    "impronta": "sha256-rhk76FDaIqRwn7Hq4RzNB5kXvIKEcBumz+kk2Vp/u3g="
  },
  {
    "percorso": "assets/schermate-DL4GzV-b.js",
    "impronta": "sha256-l4FHjSA5oEw+8NkEnRcIF5whL/iWODQYvMVc0Xfwwa8="
  },
  {
    "percorso": "assets/schermate-DQA6I1Sk.js",
    "impronta": "sha256-mQp0XbY/99on8oZTwkrMI6FX6dj/MP9abNdNwGs3zWI="
  },
  {
    "percorso": "assets/schermate-DiL2VyXP.js",
    "impronta": "sha256-+YVF6PQrkEpVeBl5wTmLwI7PCfJYQI9bIEX6gKz60sw="
  },
  {
    "percorso": "assets/schermate-DmJ1LfFs.js",
    "impronta": "sha256-mwz2irBj+8MbDlBcpQnpgvmctDoXbYNHxEmJNTvV1Iw="
  },
  {
    "percorso": "assets/schermate-DxWQuT89.js",
    "impronta": "sha256-vQEM87+pGP4j/nbCXq4qEwtt7RYbkl1aRybLL4SuMRM="
  },
  {
    "percorso": "assets/schermate-sn5xzsJS.js",
    "impronta": "sha256-tVKwLv/LlOwEz6HKQuSZQ4Tue5NVF5RN8hm3NghS+N0="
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
    "impronta": "sha256-iEdPsWGvLmCq1OagKal0Kh/NWqk/8hD3SYJnLBBx4AQ="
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
