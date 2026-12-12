// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "9d5d7857716f"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-Dthpfnyt.js",
    "impronta": "sha256-ndN1YoK77cmWJXeGUUplI5+UhaO7vDnI7DH+lzuZKYI="
  },
  {
    "percorso": "assets/DomandaTest-DiUM9NDI.js",
    "impronta": "sha256-X6Q5K14YxCq7xkp3xo3KYgkRCUQ64WrEav3INKfmLyE="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-J5rmu3Q7.js",
    "impronta": "sha256-o3JODBMS/+uhQj/JyDQin1YBgGzzxVymZwpR992WCdQ="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BA92sBFb.js",
    "impronta": "sha256-QfVSnDt4BreEjpuHEu5iuf+WF8/myv4lI+aweaScA2I="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-CvbtB6Ec.js",
    "impronta": "sha256-cr2jffkvNF0pOLBzWUEkuM9zFeS6BpZ0G7Qe+bsayew="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-BfoiULXg.js",
    "impronta": "sha256-a6vKq+KAJQhvtKEQIwOC6D7zqu1BVxNAUUpfw89DtqQ="
  },
  {
    "percorso": "assets/categoria-3-BLN93xnt.js",
    "impronta": "sha256-bJ3i6dEVpDMu6/6uGk5X0z8eaFpf2w4GQZOpktGGmo4="
  },
  {
    "percorso": "assets/categoria-4-D63Xdobu.js",
    "impronta": "sha256-AhxvDnh97ptTrUxRK7R3+qKgcfTNRw1AaE6o8eW7cq8="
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
    "percorso": "assets/costruisci-TlXLTz1r.js",
    "impronta": "sha256-PJ4x2xgEPxpoTs9mIZ05zbKwhbNtGXolcN9og1ek7zs="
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
    "percorso": "assets/index-lLPCo2_n.js",
    "impronta": "sha256-LOvgP9yQEIL1JuExBVRe7UJRomLsI4RWpj8zjjLnC58="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-Lc4hdfzI.js",
    "impronta": "sha256-GiY5mF6JtcJCxFRVd5gpNqg5+k+7bbDucptGIfGIMy4="
  },
  {
    "percorso": "assets/pacchetto-CIWiIypt.js",
    "impronta": "sha256-72/tnGNAo3qDnjDpQctbyfBVhRB+N3BTD9ycLKhgbeg="
  },
  {
    "percorso": "assets/pacchetto-DNPgMofS.js",
    "impronta": "sha256-OhblZmxabv5uw/3tP8D/mhMTlHnmhpN/8ArCVXIdgU4="
  },
  {
    "percorso": "assets/pacchetto-DsqPei3G.js",
    "impronta": "sha256-q70nCYun2zTLFaMVkahB0lQfV6J20+qVxyfIsNVGaQg="
  },
  {
    "percorso": "assets/pacchetto-DwDCwJip.js",
    "impronta": "sha256-3t6Xvay5CooNhJkZCC7cpbVzZ4CttYd8/OMqbYJQqYo="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BngS8ii7.js",
    "impronta": "sha256-dlkop9iZJ/vI69CvYPoxuswhpdxSbNR1Zu2lD7t+14k="
  },
  {
    "percorso": "assets/schermate-CHmYCZvu.js",
    "impronta": "sha256-RXZMUjsEZgD8u/xgHnFx4NlGF0arT1AzNzqLXNfAPL0="
  },
  {
    "percorso": "assets/schermate-D2eO4Avo.js",
    "impronta": "sha256-TpfM8SpOZSLMAxeUKa+l/L9fAfdvk3jk9fvo+J9SSLg="
  },
  {
    "percorso": "assets/schermate-DRl12mIi.js",
    "impronta": "sha256-o4fnOrNkSiWKzGBEGR9cKXjhXX9/lYWzhZ1bOT9nIXw="
  },
  {
    "percorso": "assets/schermate-DYZf2V94.js",
    "impronta": "sha256-V7TJ2Anlj1olWeiBlWE3NGc+E7Y4BwfFV6bjojA1meM="
  },
  {
    "percorso": "assets/schermate-DhwTw5uJ.js",
    "impronta": "sha256-JA4dRdB9sl6SQeGPZT1OXn7EFVTWWsfKkqWEqDmpSOE="
  },
  {
    "percorso": "assets/schermate-PvXpbPiB.js",
    "impronta": "sha256-2X716g0NZ90raYerlULPvwrVHThRsHLQfSmqSWROcLg="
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
    "impronta": "sha256-NJkNRA5uLg0K/WRyjzLz/iocSmLVb6bsHw4wrNz3vYQ="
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
