// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "f2223c3b80ca"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-ESD8Z0iX.js",
    "impronta": "sha256-/7lbk4KSB6+8G0WrsqD/ERpvG9f847ukZ1S0R/a1NhA="
  },
  {
    "percorso": "assets/DomandaTest-DkO0YGTw.js",
    "impronta": "sha256-0RWaEj4fVIWPOkPJ+AkrI3FIEZvOxA2Mq2dSA9omO2E="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-8_5dPbUX.js",
    "impronta": "sha256-tWxSAjuFsfCuLC9qCBtiM1HPiwN3sC1qWrrF1+cSvM0="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-AWdP2scZ.js",
    "impronta": "sha256-IqxcFdwrOHJfG6fdllVb8v5diipUFz0p+52OdGc8Sr4="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BElZqjzn.js",
    "impronta": "sha256-nIhAu5jHfbm1nAU/fhozRHzrNA9o/BLT1O5l5OUIR58="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-DpN3QFuY.js",
    "impronta": "sha256-NSwo5Kj50xfE1w/YEfyMplDahAvEFPqqnAUIbIBO4OY="
  },
  {
    "percorso": "assets/categoria-3-C7PpzE4T.js",
    "impronta": "sha256-nnTpN6fKczMvxM3X7/pKlW24tvJaFdgEQUYWb3f92N8="
  },
  {
    "percorso": "assets/categoria-4-Cirq5k06.js",
    "impronta": "sha256-hKgGufjhSrosx1Vwnxfe/RXqjzhRHtvgUL5Q9sinC1A="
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
    "percorso": "assets/costruisci-VMUfjSiT.js",
    "impronta": "sha256-RiWT0TkB1el1aMxJ3Ozshgu6P6KbDMOWpw56Sbp3DTA="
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
    "percorso": "assets/index-Czw0EYwM.js",
    "impronta": "sha256-kvRBOno54BlfU9qe/TFfpMlL0hEiZwpt7mVFyPbbY+w="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-DaYSJojU.js",
    "impronta": "sha256-P2uwNRP7Pe9C4BMBYXDS8D5ySs91LEl/vVlslizqbmU="
  },
  {
    "percorso": "assets/pacchetto-16huPNTX.js",
    "impronta": "sha256-9ts3jgdo3FURFxXJaWIlyI7dNlKWteQLsnedn6FTfws="
  },
  {
    "percorso": "assets/pacchetto-BML5bhDv.js",
    "impronta": "sha256-b4O4xrG6iaLmPMR8aCQ/E2IPFTZJAHdaSlXjitGyza8="
  },
  {
    "percorso": "assets/pacchetto-DLOfweXW.js",
    "impronta": "sha256-btGFlIZJW3bs1QwRUNSUqtf3kn8XY2yvtMmhW5UZ9No="
  },
  {
    "percorso": "assets/pacchetto-YEawAMHF.js",
    "impronta": "sha256-mAJKuNibYTzSzt+dq+kuRsyFZwVx4jX3XIvsoLDaJrA="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BQL-Q6Bv.js",
    "impronta": "sha256-RmiJ9hY9mh6lS8+MNhbjc3XAMZtMdFnRyUXkRGf5UnU="
  },
  {
    "percorso": "assets/schermate-BeCvXvEO.js",
    "impronta": "sha256-78FBgvVJh+DhYJfUAMPVX9dMIfxBH2kVonX4GnKUXfs="
  },
  {
    "percorso": "assets/schermate-COPWYzqz.js",
    "impronta": "sha256-OQ/DABvZfUkPSQIFJrebWSTjxCizNlp9ZrBPHoyPXLE="
  },
  {
    "percorso": "assets/schermate-CSvnxmw0.js",
    "impronta": "sha256-RQyWNUggKWHxM5Pey+vznqXiSddVSF0u7vyz75B84dQ="
  },
  {
    "percorso": "assets/schermate-CyBw7AQI.js",
    "impronta": "sha256-QnsUmtJkrnOA5ugxBA0/PP4+0O1l2Jd+8iWWyQlYAnE="
  },
  {
    "percorso": "assets/schermate-OaGagBEv.js",
    "impronta": "sha256-FfyVPCR1Dk4NO1kkCsNMYtyvX4vdCGVm4MgUWOYK9aQ="
  },
  {
    "percorso": "assets/schermate-okli3TMM.js",
    "impronta": "sha256-4LUsVZYoebVYAuTFo1H67DPvzf3xAGgm0r1jUOY3Nis="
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
    "impronta": "sha256-gkkXffdkn3JJvxN2kDCjwBH8siyUnWRYuPXc7aBS1+8="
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
