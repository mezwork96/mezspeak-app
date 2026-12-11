// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "73881a2f8f2a"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-mOTZv417.js",
    "impronta": "sha256-GZMB26l3X2EPbRENyE7AOUNBh+IYTjrO5AEvbFyj+OE="
  },
  {
    "percorso": "assets/DomandaTest-DG4h2m0S.js",
    "impronta": "sha256-1InutZ26hawf2lzUaUqkMAZvrP6D+CqGRyiKNnrT8NM="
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
    "percorso": "assets/ScopriSpagnolo-Gz3DBSoR.js",
    "impronta": "sha256-mV3rDcqvApRKyuDH4YF++KN2rnDsQZ8jEvXnOLgSCkM="
  },
  {
    "percorso": "assets/Selettore-Bieep45Y.js",
    "impronta": "sha256-mXsMxphYLMz98lzg9EgWA/Bg1nBkMTeJo/iUQ1ZR0Bc="
  },
  {
    "percorso": "assets/VerbiOggi-CLg2FAjt.js",
    "impronta": "sha256-qrLe0ueup4+ZMlLdAKOgXu7PyxzCGG27htQkqNXoS3s="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-BpnBNXuR.js",
    "impronta": "sha256-zhMPAKZxjMS07WD55g3UHnqkGbDtqMaewlUZPpK2nPs="
  },
  {
    "percorso": "assets/categoria-3-wkwfWc15.js",
    "impronta": "sha256-niwqzEQ0paW3qVkJcx4+xRjfNvuaGJdPGrd2KE61p40="
  },
  {
    "percorso": "assets/categoria-4-C-bamD-5.js",
    "impronta": "sha256-qNfRCPyOQ/oRwytlakx4mqb0ZK5UelZfL2oYpMV4mgs="
  },
  {
    "percorso": "assets/categorie-XLI_SRGR.js",
    "impronta": "sha256-ReB8JPxaruRMUub9/pH2d5Wf8B+sxlZIThl+70d1sAU="
  },
  {
    "percorso": "assets/coniuga-italiano-BXIk3tAm.js",
    "impronta": "sha256-yTnrbrydLkgSg4ZfcD5qVFF0X0GzfrsWBPNmFjIbth0="
  },
  {
    "percorso": "assets/costruisci-CKZ6T1Mi.js",
    "impronta": "sha256-D4F5eJ4HM6+PXTwLDTj08YDmf7N8/TpTdpqyWlbmdZ4="
  },
  {
    "percorso": "assets/elenco-verbi-Berg2SUR.js",
    "impronta": "sha256-mWhJTlB9ogQMzWLE0P8PL+oAq5YzqprEULPptYiCJd8="
  },
  {
    "percorso": "assets/index-Cq0s9MuS.js",
    "impronta": "sha256-4Pyh4p3leuxKhHnA5uuzOJEzfxORii/vPUjzerjcYuI="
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
    "percorso": "assets/oggi-Cr8BXEEH.js",
    "impronta": "sha256-th3yQPBqy8W5tMPxTnXTe0c6M1qF7eO7Knkh9F5ayXQ="
  },
  {
    "percorso": "assets/pacchetto-CAtL7Fts.js",
    "impronta": "sha256-u81ODIefQMYFkJhBoLodbS2ltSerjGOpzZycHQyxNPE="
  },
  {
    "percorso": "assets/pacchetto-D4OJ6mkt.js",
    "impronta": "sha256-Mnb5dfRMpQFnsDlIqYfVdZvtHix4/ifAIIVzblJhBS0="
  },
  {
    "percorso": "assets/pacchetto-DaSJdX6c.js",
    "impronta": "sha256-88wljbMAIOflxT1YCPmJvqmGO05TPIFEDHG+gXJbe6w="
  },
  {
    "percorso": "assets/pacchetto-glSRGbWf.js",
    "impronta": "sha256-jzYsVqAx14BhKr0mlEvlUogq3U0GCJWgTrb3L69Gvxg="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B-wcYvDJ.js",
    "impronta": "sha256-bfD7rbfzWYPR9ynjg0AFS7DBGNu10FCwY2zeXxpNLhM="
  },
  {
    "percorso": "assets/schermate-BpJGucLh.js",
    "impronta": "sha256-8lh7V3CW5dFvnDal64ftxNBMRx2s0aVKrtpOPXX21A8="
  },
  {
    "percorso": "assets/schermate-C8j7QygP.js",
    "impronta": "sha256-Fy8c7nHnJeba718gSdxyb4j4K3kwJ218AdDK8/R9yj0="
  },
  {
    "percorso": "assets/schermate-DWv9IaDB.js",
    "impronta": "sha256-xBQWJx7IU3iX8LF8SvRdLL8xShffWc64/BfKvpwFSHg="
  },
  {
    "percorso": "assets/schermate-gMf4oUIw.js",
    "impronta": "sha256-wQk6POnjXOI/GHE3y2k/WIXgGO3UZ5kBuPbdqqPN4l8="
  },
  {
    "percorso": "assets/schermate-xKryCOXu.js",
    "impronta": "sha256-10CtxQ10FDhFqdkRi5RrFtvsP+1uaCYcP4kuDmBKS4U="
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
    "impronta": "sha256-H0uLOFYL/5gR4LwzTaBKocPqIf3BxfLBo+ibtmw3ss8="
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
