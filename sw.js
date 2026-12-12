// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "b6f975f6e21f"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-TNrjOpue.js",
    "impronta": "sha256-l7A9YvoaebaicmChA5vKoNGrR3xfjuiqjP+seFC8NKE="
  },
  {
    "percorso": "assets/DomandaTest-Bf-t6Ch8.js",
    "impronta": "sha256-zLcH/S5lip3MS7LibzH0PEmyR6LRrnYIs2S+CW9vwB4="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-BGLvILfy.js",
    "impronta": "sha256-ZFz1FV0dN6F2X0HhF+OKu/JE9Ixi4+eN5q2Pfe6xj1I="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BvapUVX4.js",
    "impronta": "sha256-20V2B4YeoQxknJdiN05F6KJnRIaOv97unJXd9+Eym2s="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-CekFU7tL.js",
    "impronta": "sha256-0KrDSiJF1iJcyBWpQUhtVvDz64mL8NbbtztVjpsu4z0="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-Bteb5_nn.js",
    "impronta": "sha256-LF9WBAzJtQ45E6k80UiefCIYNP4zQa20WvFu2FHeoSo="
  },
  {
    "percorso": "assets/categoria-3-BnsA2Sej.js",
    "impronta": "sha256-v6EsqVSz0q1H49SH6sj+BvNLnoVfPXoN6jotbaH9Og0="
  },
  {
    "percorso": "assets/categoria-4-BTgP76P1.js",
    "impronta": "sha256-mEhpqhFd2YIeNaPYACsaRBzjDVEgOE9+wvsvDHYBh3E="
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
    "percorso": "assets/costruisci-JK8X0H8o.js",
    "impronta": "sha256-VFc9pXHYljchCb0UXyLYWkxQ3CklVqiL0jlpACAQ7GM="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/index-BALU3yxN.js",
    "impronta": "sha256-I3lQsL4u7RBrUHebkYUEx1wUWvgwNgvjNuc0ZcZHBN0="
  },
  {
    "percorso": "assets/index-C-JrotZo.css",
    "impronta": "sha256-1PegKHo4iwlxPY6GRNF8427MO/cgMa2QC/DL/p4CmwU="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-Luw3xYHj.js",
    "impronta": "sha256-G6o7/CQs3Z1BcmqF+r+fv6tL9inRD/Pmrzh9iz2k4zM="
  },
  {
    "percorso": "assets/pacchetto-5r8dUY5j.js",
    "impronta": "sha256-KTna8J88TZzZmm8e+YbqOvBNnNAbTLw3ijHD1Wzp7nI="
  },
  {
    "percorso": "assets/pacchetto-Cj8u0DVx.js",
    "impronta": "sha256-sg0oXkd8H7pCUYKod9PXnciRPUt7HL7QeP5UhO9JX8w="
  },
  {
    "percorso": "assets/pacchetto-D5InJ-pd.js",
    "impronta": "sha256-+COME9PCXgHYW5Csx6p08UI40qg1xOP9yz3UsNh+Ul0="
  },
  {
    "percorso": "assets/pacchetto-DhniW688.js",
    "impronta": "sha256-2yDM9qdIeKphLAk8fAUvKviWU8CXyehlfM8ic+F0mIs="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BAmFtFtl.js",
    "impronta": "sha256-k9P1F54blarxALlWpRwF1ZOgTLHLtg/qwjKWY8zAlGw="
  },
  {
    "percorso": "assets/schermate-BByaELkM.js",
    "impronta": "sha256-Lh+Bl9rCOvEUXu9LaYeHpA16qMauR2qJh21QlCH0j6I="
  },
  {
    "percorso": "assets/schermate-BxSm27WM.js",
    "impronta": "sha256-S36AWXWVgh3sgCEso8vuOO8x51xmvQrx3hm4Ftu567c="
  },
  {
    "percorso": "assets/schermate-C6Y1Lh_r.js",
    "impronta": "sha256-Bo62N5LEGSI98GKK6HKn3DTDfg+9RkIp45+XLPRgMWk="
  },
  {
    "percorso": "assets/schermate-DItQTJCd.js",
    "impronta": "sha256-JmgPx2PuUiK5azGtlzSnptJWRll6EAd3aWnU+atFO68="
  },
  {
    "percorso": "assets/schermate-DZP3QRC4.js",
    "impronta": "sha256-9CUOOMSC5N3dhvXD0105gahqjpjA5V/u+WRtFxs8qF8="
  },
  {
    "percorso": "assets/schermate-cd78rUZb.js",
    "impronta": "sha256-+MAkdzMB9f7NzPlYiB7h0+VeT8awXECFhgGsYVTqtPQ="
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
    "impronta": "sha256-ex6/GajNoCF9VfKa9APQoa2NFxF1UsFs2Hd5H5Q2WFA="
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
