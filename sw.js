// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "158abc0b1e12"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce--XalSLR0.js",
    "impronta": "sha256-82XAyVpN1WREoZu5rKE0kXGIv+6JFqZQ7M/JoDIsCgM="
  },
  {
    "percorso": "assets/Etichetta-DzZJ6nNo.js",
    "impronta": "sha256-2YMDxvYvUi3dIDhCh2fUDXzlUmgCFwPXdNWzRmtn1a4="
  },
  {
    "percorso": "assets/SchedaTest-B1ql0KlQ.js",
    "impronta": "sha256-JmETsor5NG4UH/ZCC8eXXL7LwlZToSdlEeXPgL4Jv6E="
  },
  {
    "percorso": "assets/ScopriSpagnolo-DlS1eQdD.js",
    "impronta": "sha256-DZUmJDPQzO5T+oNRclLTQVxz72fC22OL6I1bJRVyluw="
  },
  {
    "percorso": "assets/Selettore-DFEpyBhE.js",
    "impronta": "sha256-LnZbg83xYzLbOhmB2kQWpEH9FyAJdPEjg/7W/zxvORY="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CEPAGv1w.js",
    "impronta": "sha256-fZBRJLdN96IYyXZR6O2uCT/JImTtKoi5pecrA68pnaI="
  },
  {
    "percorso": "assets/categoria-3-CU2nPmj1.js",
    "impronta": "sha256-PKNvPhIt0G9b++ozv5BY9vZIVBhmFgD6Lx3jxfhgr9I="
  },
  {
    "percorso": "assets/categoria-4-DyBzmT5A.js",
    "impronta": "sha256-cCi8YNieQY2WcnWrpSg05zajVuOesYNme8A8cNKnfks="
  },
  {
    "percorso": "assets/categorie-XLI_SRGR.js",
    "impronta": "sha256-ReB8JPxaruRMUub9/pH2d5Wf8B+sxlZIThl+70d1sAU="
  },
  {
    "percorso": "assets/coniuga-italiano-nm0i7Twv.js",
    "impronta": "sha256-V7q8pmssRNgGoaR7CR1qv7is06kV9tzMLq3ZjqMSBT0="
  },
  {
    "percorso": "assets/costruisci-Dt0K5Hzf.js",
    "impronta": "sha256-zWl1pUGFMyLMdUvI369IwmGJYFeCsi3USy1Fxe+yQRw="
  },
  {
    "percorso": "assets/elenco-verbi-tedeschi-BX5PpCbZ.js",
    "impronta": "sha256-MQbIR6DI6pfidxK/+uQS0JDNCf4PxJd2CdTlQHPZpqU="
  },
  {
    "percorso": "assets/index-DrZqqI2u.css",
    "impronta": "sha256-SISDFYm3YQOQ+/dqUiQ6+en7UzvzjgRWNZC9GRvRdYU="
  },
  {
    "percorso": "assets/index-OVVDndh0.js",
    "impronta": "sha256-/4KDM0hoccNMHCmKawU0khupbYmhmklBq1X0T72QR8U="
  },
  {
    "percorso": "assets/inglesi-altri-DHRGhvBk.js",
    "impronta": "sha256-YIRaDcubkXDl8aRob64Fc8qF2MDp1Gl7kCwNaQWOHoA="
  },
  {
    "percorso": "assets/oggi-Dwa-CtCN.js",
    "impronta": "sha256-f9IAzo4GVGYIf1Jj0nePGUhGJE7zpdIsV1J292PeuBg="
  },
  {
    "percorso": "assets/pacchetto-CwquNH3h.js",
    "impronta": "sha256-IXBktJctmROzh/Ab8OiISwP43EnarYCYu0oeksL78C8="
  },
  {
    "percorso": "assets/pacchetto-CyIQQHzH.js",
    "impronta": "sha256-UwMj7iAGrOYR+tzi2vZjXxQ0XFuxGVOC/UdWgUMFtnw="
  },
  {
    "percorso": "assets/pacchetto-Dw6BYEXt.js",
    "impronta": "sha256-9QNEoSt1ALZy/OohIaRxa6kTx+ovki/XyGCqbax0uUQ="
  },
  {
    "percorso": "assets/pacchetto-iGEcRgV-.js",
    "impronta": "sha256-41RAI6Niy3hPQR8N8qGHoX2AyHk3PMk/TO6t9GIiuhE="
  },
  {
    "percorso": "assets/schermate-B5QtOw2E.js",
    "impronta": "sha256-Ot5uwWLGrqMyB+88BchzGsmaSflClB/WLT0S0JDMwj8="
  },
  {
    "percorso": "assets/schermate-C15G4ljj.js",
    "impronta": "sha256-oEUgzTdOCF+NgO1Dj6i9URd5wuTGS8kIm2wPjsrcYpg="
  },
  {
    "percorso": "assets/schermate-DHtBZgeP.js",
    "impronta": "sha256-p9K5AMEqosFzqb2Vqz+d3Ukn/nsh8Vd2TJSOQJJTasg="
  },
  {
    "percorso": "assets/schermate-DVXQphSu.js",
    "impronta": "sha256-Pla0xJ2zYufwitqBqp5c0J8+gCn09AoCaMXmQ8cGG6o="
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
    "impronta": "sha256-MQ0iyQnUTsaUpb1gNri1fpiXG2HweFQP2PUfYgRmoPo="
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
