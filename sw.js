// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "0f6beb98aa50"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-CSE5OEBD.js",
    "impronta": "sha256-xi2OyU4p4IL8stCKBW/yF3zuEVO1kjEGB6jOPmEavhk="
  },
  {
    "percorso": "assets/DomandaTest-BA5exN3Y.js",
    "impronta": "sha256-cULSh6iatkzyiLFKGb1/zXPsbbFo97Rj0Tg5LJHDryo="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-Bi3ZBlBy.js",
    "impronta": "sha256-yZKMqtak6CJKCuEXBgPjyHWWFuE8oI4Bnfs3XM+q5Eg="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-CedhiXFu.js",
    "impronta": "sha256-rKp/+nZr+KrJxEJNsDpXgBzgo29Vt0JL2zewmGw47S8="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BkwYqrgT.js",
    "impronta": "sha256-LlmfHHSvgY2lTBN0fHN0xMqwelHIrhwhFHSa+GKc2Ds="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-bWUnleRs.js",
    "impronta": "sha256-/5oQP9JorfZOUQO2OooKXn5hYsOJtSoD6+jkr1BRPgM="
  },
  {
    "percorso": "assets/categoria-3-DSiIqJaC.js",
    "impronta": "sha256-3HKbAnkTsPgJ0A8IzJni8UgfbJX43TM/kSAucar7JRI="
  },
  {
    "percorso": "assets/categoria-4-zzRqD9Rq.js",
    "impronta": "sha256-pVo10MJqrE1bwZ7xFCZ6OUH8SGmzHebji2ZvdfHiSFI="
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
    "percorso": "assets/costruisci-DAQYk3BQ.js",
    "impronta": "sha256-9mK5oClbAD+ejTc+7Y4ltP9p9ncUYgqaz/MXWmBN7V0="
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
    "percorso": "assets/index-DFxwjWTi.js",
    "impronta": "sha256-YkQF4Jx2+h8lMshMVCo8y7ghSh5GARSaKO+cHfFesVA="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-Bn7BMba5.js",
    "impronta": "sha256-xp/Rw5vU4//8VzGmciCoE8yVcaNAajqLyEla710RIec="
  },
  {
    "percorso": "assets/pacchetto-BT-G5ZOh.js",
    "impronta": "sha256-CAeVIJX5uQRPoxzh5I4dMauDGUg/5eaha/Qj2zaZQfc="
  },
  {
    "percorso": "assets/pacchetto-BqJXKlPm.js",
    "impronta": "sha256-SGwuZOvZfIkyzTM1biTxkO4I1eZoH0hZdnDFTRnVFqk="
  },
  {
    "percorso": "assets/pacchetto-C-L4qyAR.js",
    "impronta": "sha256-35+WTayhinkmtrzKxF3c5qkiefqpg3Sj2FrXySbCdgw="
  },
  {
    "percorso": "assets/pacchetto-CIrXPlE6.js",
    "impronta": "sha256-GzthWgcSQfkEXk56+mBoksdpbtNy6wVh68Vsu/scS3I="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B-53vfLp.js",
    "impronta": "sha256-w92rPt1Me+lEsJ0ww8KhT4SbVhZVWw6BTD5k0mD7sF8="
  },
  {
    "percorso": "assets/schermate-BSN-F1Sx.js",
    "impronta": "sha256-xTteE5KD9I31l6jP0iGr8j5p+rF6pwSS8o1rkR+sqco="
  },
  {
    "percorso": "assets/schermate-BYRC6mls.js",
    "impronta": "sha256-VsEDm4f9zX9M9c9Iuy377akiHV/H297ORf6LgwIY3FI="
  },
  {
    "percorso": "assets/schermate-CjhFWk6H.js",
    "impronta": "sha256-4ppfu+pgqHD6kkEEjP5Lp47JRPgIgzLr1NinERV7B6Q="
  },
  {
    "percorso": "assets/schermate-D0eZkaHZ.js",
    "impronta": "sha256-k9Jf5o8AOAZCRkpZGgfILrdgnX91Y4oPo7GF36x/wAM="
  },
  {
    "percorso": "assets/schermate-kTu2Y7TH.js",
    "impronta": "sha256-hLjnDKqSEH+grFdemhSTf0uew9bDA1QHcArx9sjE7xY="
  },
  {
    "percorso": "assets/schermate-oTg0RZIh.js",
    "impronta": "sha256-pGLMEcjiybIrV1EvBlBI56PqzNzFo2TIoQosjHNwOA8="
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
    "impronta": "sha256-8FMWcKK2WyIRV5Q/zcovJjx/gSg7PSTTM8XB3YKN7C8="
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
