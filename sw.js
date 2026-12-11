// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "332253928bf7"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-CFD_3nqP.js",
    "impronta": "sha256-P2PpO0M9wmpjV6XVmT+pUKdS2q0NehTcyKXUEPicat0="
  },
  {
    "percorso": "assets/DomandaTest-DDwMyvK-.js",
    "impronta": "sha256-fC9Uhz4LKmHLLBUyFWlCjlOxppRSam9XpM5cWQcGlWI="
  },
  {
    "percorso": "assets/Pulsante-BOBV-cIU.js",
    "impronta": "sha256-1+gRzyPiVvAU0he2GsaURKxBQdmETW+KyciiYOy4CSY="
  },
  {
    "percorso": "assets/RipassoItaliano-7fJVMJ_A.js",
    "impronta": "sha256-RODunBYgx6xR6b58CIFZDkrEaAa2O+06yWvrgR6anVI="
  },
  {
    "percorso": "assets/SchedaTest-hN0zs8R0.js",
    "impronta": "sha256-HWmR3/6UmE8sdt4wZZKjuPY3rDvB+GTnat24Lpgor+g="
  },
  {
    "percorso": "assets/ScopriSpagnolo-D2APFXP0.js",
    "impronta": "sha256-NTMuy8HfIlkNdfJe3CZZG1dfW4i3PMhDIErsK+C/TSc="
  },
  {
    "percorso": "assets/Selettore-Bieep45Y.js",
    "impronta": "sha256-mXsMxphYLMz98lzg9EgWA/Bg1nBkMTeJo/iUQ1ZR0Bc="
  },
  {
    "percorso": "assets/VerbiOggi-C5h1yc6y.js",
    "impronta": "sha256-X85sJatuX6ihp6qxHBvkh4AMBVMWW3AEXjPDD1hoGLM="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-C5IH0lGS.js",
    "impronta": "sha256-pNT1IQM4L+0mv0zxQk9QkPN3t7X5DHbB6/Tw+irQVjI="
  },
  {
    "percorso": "assets/categoria-3-CtkELdSi.js",
    "impronta": "sha256-2Wz+EefsOy9Z+JUAWW1MyQdHMJPnzk4aIzilYxYHATQ="
  },
  {
    "percorso": "assets/categoria-4-BiKAlb-e.js",
    "impronta": "sha256-o4ClW/eZQ+VkAfnU3GucJw1QaLOE6b1VchA5KgpN2zM="
  },
  {
    "percorso": "assets/categorie-XLI_SRGR.js",
    "impronta": "sha256-ReB8JPxaruRMUub9/pH2d5Wf8B+sxlZIThl+70d1sAU="
  },
  {
    "percorso": "assets/coniuga-italiano-BCVtGpSy.js",
    "impronta": "sha256-dXw5QrT1/H+uEoIacz+Pg9sLGCc5v4nYNwkME/Fz2hE="
  },
  {
    "percorso": "assets/costruisci-Bd6PHkVx.js",
    "impronta": "sha256-PxLBh+woPeT3SYfcrbDMECZqQHTTxRHVRFx5zr9iom0="
  },
  {
    "percorso": "assets/elenco-verbi-CzHNuKd7.js",
    "impronta": "sha256-ing647mOhMNEY4qP2ggdA46lpdMmXAtD+E/xbXfLuAc="
  },
  {
    "percorso": "assets/index-C8lYLIjI.js",
    "impronta": "sha256-eIgYB+YEX9hbG9ScVHs2YRD+w+3q6lACcEjb9S/AISw="
  },
  {
    "percorso": "assets/index-T6Z3aOLV.css",
    "impronta": "sha256-NJWcgcjXqg3r3IKdwCYUpnMiyRjUQ59WeLLLmfyJkc0="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-kYX1igfg.js",
    "impronta": "sha256-327FH3v0Ki1t+uk2ZHofQdy5fe+Zv7vja8jIo0AdLfw="
  },
  {
    "percorso": "assets/pacchetto-BuMcfdWR.js",
    "impronta": "sha256-FkqWBTun/vUf3DgNIk7gPRxgUEiYH3BBAKHkAJpsJw8="
  },
  {
    "percorso": "assets/pacchetto-D0fSbGCp.js",
    "impronta": "sha256-aUXW96HhPPnDZjzG1uG7ZP2Id8FPVi5G6UP6ICehoc0="
  },
  {
    "percorso": "assets/pacchetto-DPKTnHWF.js",
    "impronta": "sha256-Sg/HVO7E8qxWiPCfrV985gPc/AQjWKXPrCLQTSRwHS8="
  },
  {
    "percorso": "assets/pacchetto-kworIf3y.js",
    "impronta": "sha256-VmggSBsOBShmMklaqlQ/Ezqs4xE5B51zFTV/YiiC9AU="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-CSZSaFL5.js",
    "impronta": "sha256-5VPaW060BbG6kILhCmhMzqaE9dV4ML2mbCA41+hQaiA="
  },
  {
    "percorso": "assets/schermate-Cnx0i83g.js",
    "impronta": "sha256-16rv7K7GQM9L/qn3GXcaiTv4OVqtTNI1zWbtMRRhofQ="
  },
  {
    "percorso": "assets/schermate-CuBZ0Ab2.js",
    "impronta": "sha256-IfXqan8gYHuxqGIxveJeOIUDgcU0iFzt/at1JF5JJBI="
  },
  {
    "percorso": "assets/schermate-DcC_kW_G.js",
    "impronta": "sha256-JNT6C6fVpcF5DieBhZUyPwagwXnWk6YbNXR54q4yBBc="
  },
  {
    "percorso": "assets/schermate-Vt_4HjVp.js",
    "impronta": "sha256-VYY8xDv3dsicUp6+7nYzwN/89EqvbMUivskqWQk3ork="
  },
  {
    "percorso": "assets/schermate-bGlNVLQQ.js",
    "impronta": "sha256-VRxYZ9aPdJ+rOx61bu1qSvejFwawTEDVtFb/TbfDwBU="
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
    "impronta": "sha256-IvIS81B8txXBILiynEEdJf8w6AH6h0zdvDZHdFVJknQ="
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
