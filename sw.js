// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "a506f6364485"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-C5lBEF_W.js",
    "impronta": "sha256-yBDGc5529mZmcaGU9d+1RJAWr67RKxFWFk53kOuwmCo="
  },
  {
    "percorso": "assets/DomandaTest-BRSOcP4v.js",
    "impronta": "sha256-I1Np/vlpu0jf/64Rm0xTwSxu1FvxrdrZOK8p0KcYzA0="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-ByF4li_6.js",
    "impronta": "sha256-mSC2VguzD7nnoZlqIwq5JLb0cgKPa4qxvG/BJDTK4s0="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-LNra-2kd.js",
    "impronta": "sha256-4DdwHjRxwbAW7rSqx3wL1tpBpNLNVPXNfJxHg2jZ5QE="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BWKPmwDE.js",
    "impronta": "sha256-MIQvqfJQiMol3NYtP9fpBDDjDoQkxdeWlNNjnucFwOM="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CBx8Q73J.js",
    "impronta": "sha256-1fODjHIAx2BImpTqIl84+mdIbg1/CUs6F64mSJxl7fo="
  },
  {
    "percorso": "assets/categoria-3-B78MnUP2.js",
    "impronta": "sha256-PNaBkNKVQqeZKKtqGHLQAjCswsjcEByxBT/jcI4XBfI="
  },
  {
    "percorso": "assets/categoria-4-DYgEfI3m.js",
    "impronta": "sha256-0PU967GaCSQWUDvnfzGGVMPuf/r4HL2o8CRWBSDgzHs="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-D6LmMa2o.js",
    "impronta": "sha256-Rmjtsjz3e5vNYDAWdtpYMioF7GZwbrovWRnw6F+uzto="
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
    "percorso": "assets/index-CWfFidIt.js",
    "impronta": "sha256-KDQaj96koZtaSnpYZtujnjM7WkKNdVqg7aoOByxBJUs="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-DDNz_EYJ.js",
    "impronta": "sha256-jkxH6p3i6QRyjO62dZYQB+d9B/RwkPJyNU4pGdpzVC0="
  },
  {
    "percorso": "assets/lezioni-de-a1-h6lN51Wq.js",
    "impronta": "sha256-oBVHYi5MjB0Qymnuguz1OH465QXL/hPFjgFlXd7oHI0="
  },
  {
    "percorso": "assets/lezioni-de-a2-BYSlhwkU.js",
    "impronta": "sha256-nYtOUfjhfZ3fCj66b+haMRYEhQNisE4UP70shsGyCuQ="
  },
  {
    "percorso": "assets/lezioni-de-b1-Bw2ZTZkJ.js",
    "impronta": "sha256-o3F4sF6Xx49xrPUwz7k26P1+Kns5+xtCwhaIXvaC+h8="
  },
  {
    "percorso": "assets/lezioni-de-b2-BqVlsoTQ.js",
    "impronta": "sha256-k+TiT+ZP6gxv/Ng2atgaRuLnKnpqoFFKZn1xE0j2pQI="
  },
  {
    "percorso": "assets/lezioni-en-a1-CboxcyQo.js",
    "impronta": "sha256-AiDVxweOd+IrdRoIgaYiPWTsPHxq8Lmfnbx1W4FYzNg="
  },
  {
    "percorso": "assets/lezioni-en-a2-Cplyacdt.js",
    "impronta": "sha256-qT4JL67KRGHaO9mmlngKaw3DBFKGmzPykkEc1d8MTa8="
  },
  {
    "percorso": "assets/lezioni-en-b1-CTipjMI1.js",
    "impronta": "sha256-lzprZKkX1KAV8kszvs9ZDzcueSScd18BUeHn/asZGwU="
  },
  {
    "percorso": "assets/lezioni-en-b2-RoQGtO9v.js",
    "impronta": "sha256-RfST5b6WYCshU5x0MCvwYq95XFSF48SxlA9FSY5Fe80="
  },
  {
    "percorso": "assets/lezioni-es-a1-2bl2l_s4.js",
    "impronta": "sha256-sTDdWMOC8YWnLKg2/pgTeptuUYAT42ng+3nX/Y0/nW4="
  },
  {
    "percorso": "assets/lezioni-es-a2-BS9iOAOa.js",
    "impronta": "sha256-uH5e0Sh3kwOdQllQcq5VkAIaPWSSr5otkLRN9xTOVWA="
  },
  {
    "percorso": "assets/lezioni-es-b1-RTbQ5hCe.js",
    "impronta": "sha256-/PDWAtI8PIeF+WDNi6MQZkLY9Z12gPerfbSDninWO2o="
  },
  {
    "percorso": "assets/lezioni-es-b2-DSm4tBdg.js",
    "impronta": "sha256-Fm0sWzsPuFkz5oMLjmgQ7ok6wh+DbwC3V19ySpCP63U="
  },
  {
    "percorso": "assets/lezioni-ja-a1-SpfnG3-s.js",
    "impronta": "sha256-+WJiz+jUj/utTV1TziIqzr+WPG2kyuuTA3S3ytq0bGc="
  },
  {
    "percorso": "assets/lezioni-ja-a2-B8HoPkAV.js",
    "impronta": "sha256-bgCj04Zr8SCRlfSbn7rnH4LW5cTXM9NxbLTylzjgviU="
  },
  {
    "percorso": "assets/lezioni-ja-b1--ssh4ISK.js",
    "impronta": "sha256-M0FQkKREiFqbTYYLcQHimo1Uu7QOghzzlEou2kWPHdM="
  },
  {
    "percorso": "assets/lezioni-ja-b2-B7OwB7-Z.js",
    "impronta": "sha256-L2GVaMDeRZT0h0wcKdQZSTntEuYyqjKPz1bp6/SI3Jk="
  },
  {
    "percorso": "assets/oggi-ciWgmT7o.js",
    "impronta": "sha256-tvEEO2XapJGi0O6hvHNyuGbVrnVWMoMJTcM4vOERdXg="
  },
  {
    "percorso": "assets/pacchetto--pTqqqND.js",
    "impronta": "sha256-6HwRIuBO/AEJwh/NmBxqFY+5QpHD0DCHX1ZeMXvV9Oo="
  },
  {
    "percorso": "assets/pacchetto-Blt3-3Az.js",
    "impronta": "sha256-xG2HEQ9J2tSKkp7DHf429tSqPUsc1imaVs1trtYDvto="
  },
  {
    "percorso": "assets/pacchetto-CjzWY8TW.js",
    "impronta": "sha256-6uHCq4wL6g27Avw5lfgVvS6B76uhSswPiqubwcTTflU="
  },
  {
    "percorso": "assets/pacchetto-DZ5mN1qS.js",
    "impronta": "sha256-xoe6NuaruFh+yAUF6ct8Qx/rtpQdrJ0zofShptAE5Zk="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-C4vHPpk_.js",
    "impronta": "sha256-9hnCNk1fPuJzNFE8R5eaUP42c91KXqTYhFlVoKyjvXE="
  },
  {
    "percorso": "assets/schermate-CmsnFH6v.js",
    "impronta": "sha256-3lhFvHg9aetstrAruyWBIZtch2kLOKfBGvG21FsRHHM="
  },
  {
    "percorso": "assets/schermate-Ctm4bIky.js",
    "impronta": "sha256-XdELhQl4AkQUuURU/0XgYJlMYpV3QTFDn4fla5xmAt8="
  },
  {
    "percorso": "assets/schermate-DAQKV8EY.js",
    "impronta": "sha256-a1wQiyA/lcE5U1KQCFHZZbALjhdgso0ng5+XGQC8P4Q="
  },
  {
    "percorso": "assets/schermate-DT3qfw46.js",
    "impronta": "sha256-v/bxwQj1B3rx4aSuVq4K2Eyq9G3S0LGOO7xzOQB7jPU="
  },
  {
    "percorso": "assets/schermate-Dy2lGVeX.js",
    "impronta": "sha256-8lJkzxdXF1hya9F9HMv0pLziWL7DDFIdhfrb80T3cd4="
  },
  {
    "percorso": "assets/schermate-snC-Fove.js",
    "impronta": "sha256-ae1Uwm/IuoddeGScTHBBEV1bWZX2QoxHAujnn9JiBig="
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
    "impronta": "sha256-q9jIQLUaj+WbjKIehpa68oGBUc3iTdYRWxGpSRKv24g="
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
