// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "306eb4beadc3"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DK3_CPmB.js",
    "impronta": "sha256-pXpzMz8vlSELlV3Zohlh3Z51QbVxwOM00p6TPtQWKaQ="
  },
  {
    "percorso": "assets/DomandaTest-Caq8FUem.js",
    "impronta": "sha256-KQja9ZjHWqoNzRT3ZLV3R44QXF6c8J8Uzml6fdLzA+8="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-D3ZR9xYF.js",
    "impronta": "sha256-tQ7xkX64qncuQ4FftZV+FIzyXDcKFJ+/jqPHeHHtyio="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-B3IZb0EG.js",
    "impronta": "sha256-UTLG3bD7jQRy0nmAupOH06RnfzADojvTFNcYchejgQQ="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-C_oeisG9.js",
    "impronta": "sha256-rr7eVNtH3wbF+YYiAIaHhZVz6yZ2+VuvwaaKutnVqS8="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-B9PSCCTu.js",
    "impronta": "sha256-A0apq9RbOfyemdbynAekZmfPS/69mJW5aRcPBibhGsk="
  },
  {
    "percorso": "assets/categoria-3-C0Nqx9-8.js",
    "impronta": "sha256-x2ggM0cP7U+n4wgi4GSh0K8gnKVDOLLfAdVFC2EgjO0="
  },
  {
    "percorso": "assets/categoria-4-FlyLpWPe.js",
    "impronta": "sha256-alsJYPcU7sPBw9Zkj7v3ZpSGB/DW8axfSdUXKTjouVE="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-Ck4OFhdd.js",
    "impronta": "sha256-L4tZOgRU0tis0D8px5OBqVBpVRTWmuMgXWcXH3WcM8Y="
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
    "percorso": "assets/index-DvIncIs2.js",
    "impronta": "sha256-L/Ik07RqKHJzIEGPnPffQlg992bg07JonVF+TBMhqfY="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-DHrM46_w.js",
    "impronta": "sha256-xF3AJR3aZHHag0lmcTZpC+qUeYA+UtA/u9FAeYcRGSg="
  },
  {
    "percorso": "assets/lezioni-de-a1-Bsu-UfYT.js",
    "impronta": "sha256-JaIwauh4ll/cuLervhbOYABafn8YETklAWjgwArVH+s="
  },
  {
    "percorso": "assets/lezioni-de-a2-BrIDIZ1T.js",
    "impronta": "sha256-ho3GCEvIN13DrCa2r46VWJjb2ycLZ+/FC/H+fUqszME="
  },
  {
    "percorso": "assets/lezioni-de-b1-OWUlXXVe.js",
    "impronta": "sha256-z6hY9QOzS+DKuCkprMsHesZg5ct0vjYH7bQYKmmJgfM="
  },
  {
    "percorso": "assets/lezioni-en-a1-D---1iiH.js",
    "impronta": "sha256-rKBpBgsOfNZddeyLr6ekOkxU3/Kd483+aOMB7nPMQ8E="
  },
  {
    "percorso": "assets/lezioni-en-a2-ijEXXtlL.js",
    "impronta": "sha256-5KmyyTOtqXM647DmAnGBdSEbWTRC5f6T5Ky7f0FYmq4="
  },
  {
    "percorso": "assets/lezioni-en-b1-B3JL77as.js",
    "impronta": "sha256-Dhzsm3fY0S9i6k0a430cbXLM+MWdfDon8p9B5jX1Huk="
  },
  {
    "percorso": "assets/lezioni-es-a1-C363kzpl.js",
    "impronta": "sha256-Hf8cRsTIen46FxLaoOR9B2QwjNolOD/bOkck/eplMmk="
  },
  {
    "percorso": "assets/lezioni-es-a2-BXSovcLx.js",
    "impronta": "sha256-jWKjXI9KVUEYnNz19BE7wjEgQGWqyacLzauFJQ+Pe2U="
  },
  {
    "percorso": "assets/lezioni-es-b1-ZvRKqYam.js",
    "impronta": "sha256-2psc1tHD3yJZnhnTSKqXkVVHRgdugnU6IXSr9CqEA6Q="
  },
  {
    "percorso": "assets/lezioni-ja-a1-QwAqRUV0.js",
    "impronta": "sha256-0LEIqDwJPcZE/EjQLiSj5a5uhFhlxhFXrgURfOyfPMo="
  },
  {
    "percorso": "assets/lezioni-ja-a2-M4e2n7Tb.js",
    "impronta": "sha256-+xu/A0dapUhvIUrhhlJvpUwq4Iw9pUOIZNn5yEPAKcs="
  },
  {
    "percorso": "assets/lezioni-ja-b1-txn9ppPV.js",
    "impronta": "sha256-A6qswSfCHuhBqzgme27+kkqNOuTwD6GfDazP0b4wU6M="
  },
  {
    "percorso": "assets/oggi-C02Z-QoO.js",
    "impronta": "sha256-m0F3y813b2HTG8k8E1hAIhtntVCtjqYc6QZGG7Unbvw="
  },
  {
    "percorso": "assets/pacchetto-B9YJYIoi.js",
    "impronta": "sha256-6/qN6PxrZguaUUHVEg0uSZjKzrmXtebZs3anU5lcpXg="
  },
  {
    "percorso": "assets/pacchetto-CKtsvEVK.js",
    "impronta": "sha256-OfeUikKG3yCLnpnr9mo7d2oW5gPmpHi2hZ+jh2UFOvY="
  },
  {
    "percorso": "assets/pacchetto-DITEFJBH.js",
    "impronta": "sha256-r7GtLHhJNuXoqWoj4F3YZg0W3eiujkGwYwwj11KoX2Y="
  },
  {
    "percorso": "assets/pacchetto-DUFv-v5k.js",
    "impronta": "sha256-UeASIM5ZjG1I1aYYbck84Lr3GF5ePjs/tLdgMCw/s00="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-7uhaTCTw.js",
    "impronta": "sha256-VQbsKa0wBYuBojcdXafhz1fjGpupX/0MuVB2+wTlznU="
  },
  {
    "percorso": "assets/schermate-B2RD88WV.js",
    "impronta": "sha256-sli4R+9Tkfxizl/6qCWVjJebgdxxlgSwFHJD4bfJnWA="
  },
  {
    "percorso": "assets/schermate-BChOsMhZ.js",
    "impronta": "sha256-UxI4xy1dVUZ6jyeFWymUaWXfG/hkQVZ6TAfdhpURjE8="
  },
  {
    "percorso": "assets/schermate-BWl25x2w.js",
    "impronta": "sha256-F3qEYzx402rEeesZuRM5W+27UQI0HSpwA3zYiVowoHA="
  },
  {
    "percorso": "assets/schermate-CD-0x4SK.js",
    "impronta": "sha256-7pn0Gw8BsEoF/6MfdPlTEdLqTjhwwioM3h4D1wPaUhQ="
  },
  {
    "percorso": "assets/schermate-CvEYSkQH.js",
    "impronta": "sha256-cvdR0bo1cLz/fwBAC+WjPIT1hZEH+tFxaMAN/xXMwdk="
  },
  {
    "percorso": "assets/schermate-xQLcyUmj.js",
    "impronta": "sha256-YBvE2HoW8ZqrdVkFFtbGZpegtBCaUxWPwP+J+r62UXE="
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
    "impronta": "sha256-Je4TbiN5JM/n1pEAdpNl4v3zzpKQCS/C81+LGYwpQlw="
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
