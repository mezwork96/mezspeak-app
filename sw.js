// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "13057ce45c82"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DKubTuuf.js",
    "impronta": "sha256-jnYB585ME75s5sP2ZGQsKBN6U/2x4nb23ogRP1E6aKI="
  },
  {
    "percorso": "assets/Etichetta-DzZJ6nNo.js",
    "impronta": "sha256-2YMDxvYvUi3dIDhCh2fUDXzlUmgCFwPXdNWzRmtn1a4="
  },
  {
    "percorso": "assets/RipassoItaliano-BaxCJjW8.js",
    "impronta": "sha256-bpR+3QzqowFzbR8+IHUVSpclKMWX/zoMpgKe1gO2qFw="
  },
  {
    "percorso": "assets/SchedaTest-B1ql0KlQ.js",
    "impronta": "sha256-JmETsor5NG4UH/ZCC8eXXL7LwlZToSdlEeXPgL4Jv6E="
  },
  {
    "percorso": "assets/ScopriSpagnolo-DY3fwm_V.js",
    "impronta": "sha256-N7usRo3LsjNTVno0tZI+WidXOG0s963uSoTSJA4vnCg="
  },
  {
    "percorso": "assets/Selettore-Cwxf-N3B.js",
    "impronta": "sha256-F9TkKBWT/x8C9CKnRNcI+UH6fox44FfVEE6cVHjj0nM="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-B64uibQp.js",
    "impronta": "sha256-/BP3ZEzMzU0aFocW1/8jF5gS1Go9lchHnJsWfBDGV9E="
  },
  {
    "percorso": "assets/categoria-3-M3XWmOs9.js",
    "impronta": "sha256-Q3p33XbK5MVdEDQL7vB2L35mMPmxqp9Ov+08xWv5NWc="
  },
  {
    "percorso": "assets/categoria-4-D1UYRWj8.js",
    "impronta": "sha256-zkPZOE3CshYwxSYmsuV1/bc1GLcELdQTw+m3mnC3TYs="
  },
  {
    "percorso": "assets/categorie-XLI_SRGR.js",
    "impronta": "sha256-ReB8JPxaruRMUub9/pH2d5Wf8B+sxlZIThl+70d1sAU="
  },
  {
    "percorso": "assets/coniuga-italiano-BKF46A1E.js",
    "impronta": "sha256-jZPeAwJpnlS0mLkeWbBEtk4YfhGaI1PyvIgaOgIUPX8="
  },
  {
    "percorso": "assets/costruisci-Yt_-pTrN.js",
    "impronta": "sha256-CocQAkUpzywNQoenLVAiaXWlJlrqnHSUd5GZqxAjcQo="
  },
  {
    "percorso": "assets/elenco-verbi-tedeschi-DJwkyqLa.js",
    "impronta": "sha256-xSdrQmZi4+rXVI4VoSfOathD+oixr+iH9LqQSc+hpOM="
  },
  {
    "percorso": "assets/index-T6Z3aOLV.css",
    "impronta": "sha256-NJWcgcjXqg3r3IKdwCYUpnMiyRjUQ59WeLLLmfyJkc0="
  },
  {
    "percorso": "assets/index-TPWlSxy1.js",
    "impronta": "sha256-8g8RRHzNCt0GZXUQp7cnk7Op9fgT/hkIxpUYBvWapn4="
  },
  {
    "percorso": "assets/inglesi-nuovi-CNHck0GQ.js",
    "impronta": "sha256-Cwvjsp8JAqF/l/5qRkavBhBsjUaGzs9qYrzZe52sOCM="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-CvWZMm94.js",
    "impronta": "sha256-vfpbg4J6HaypJWo2mo7M1hBBvknyASoNXf4L6tQV3r8="
  },
  {
    "percorso": "assets/pacchetto-D6P5p5da.js",
    "impronta": "sha256-pcI6hKlt5nZBwqyuwcuBxz+d0A2J+MfrH1n7lcf/mXw="
  },
  {
    "percorso": "assets/pacchetto-DDB4QjkP.js",
    "impronta": "sha256-VjscjN+3ysOnYunpt5W6hKILFx/dvXE4T7eC3aQIQ9U="
  },
  {
    "percorso": "assets/pacchetto-EwHIwJH_.js",
    "impronta": "sha256-47IiGXo8DVzimMzj9m1w6QgWSLuftZF/5ygNLh22Q7U="
  },
  {
    "percorso": "assets/pacchetto-hOa46Tio.js",
    "impronta": "sha256-OqGRM/h2dkgY9NOAaX1+DNaSGLov3aaFP+u5E7AMja4="
  },
  {
    "percorso": "assets/schermate-Bke4gckX.js",
    "impronta": "sha256-s0OF5YYNqx7SplHg2scW+RBO6a/esTkN/9IUraCWXOk="
  },
  {
    "percorso": "assets/schermate-BmxYMQhG.js",
    "impronta": "sha256-uYgLozWh7ldnAXIFC2z2PCduW0ZsWyEzVFhptclkRGQ="
  },
  {
    "percorso": "assets/schermate-DqANfsFl.js",
    "impronta": "sha256-kUJL9PmgQ7LUddOYxDAB/3ps3yPmtYFIeEenG6pFsCQ="
  },
  {
    "percorso": "assets/schermate-KeLA5RmT.js",
    "impronta": "sha256-MY0AkUl7R9trMXJeEUEatWAS5rO7LZna9X8v2O1kNnY="
  },
  {
    "percorso": "assets/schermate-YeFpmm7I.js",
    "impronta": "sha256-NKC/BZt8TGFuJG0Tsw2nh2won+oQ78NHEKQhyw4nAUI="
  },
  {
    "percorso": "assets/schermate-l15HYK-V.js",
    "impronta": "sha256-ZXL9345ONGMUjU9mB843oo19ih4a/OxuQgKwjG3ww4c="
  },
  {
    "percorso": "assets/verbi-aggiunti-DCRxz5rp.js",
    "impronta": "sha256-BcYmlMA9BlXT8xuqAiSNajDfXJ51VrUJWymIX0lqQeU="
  },
  {
    "percorso": "assets/verbi-altri-CZL-YvoQ.js",
    "impronta": "sha256-0utGR7/aL+SKmnPdDS6+1UsK/WOlkHEZ3g/KF+8rKAc="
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
    "impronta": "sha256-WEHk5pIUaxcVmg+XXFIYlbnMr7rLBJ9fLjz4VMpfOTU="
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
