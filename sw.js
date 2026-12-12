// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "7649b9d5f6e5"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-Dtned1zv.js",
    "impronta": "sha256-cYpNK/YPKEOSAwuljvx9Fl1637bJBOdXKeC4m2WYv4Y="
  },
  {
    "percorso": "assets/DomandaTest-LMRTa00J.js",
    "impronta": "sha256-e6rjEvRVGPvievBw4CGFH6+uYWDIi2XHThQElQgJVbM="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-KoC0yy_f.js",
    "impronta": "sha256-WEdYf7BBIfSTVZU1nhZrz45DFJfWg50f1bZ3FNJo+l8="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-ASUFo6l6.js",
    "impronta": "sha256-70axbg3AveUhiAMuWUFthmZpb+fXUqyrtlvzE7UmqGk="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-JY_X8oHc.js",
    "impronta": "sha256-V3Ga0Oi0D8H1rsZKhkcfqPgzu8jvrmdI7QKN60Ow4rU="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-Ujl9i6p-.js",
    "impronta": "sha256-sDc5+b4JGSj1JHkWLGSb2fsuKtj5duV/CK7u9DTR8YM="
  },
  {
    "percorso": "assets/categoria-3-BSOhAl7U.js",
    "impronta": "sha256-3o+an31E/qUoNe9O2XNxwLC4cnHj75/oHB+iOJQxfVY="
  },
  {
    "percorso": "assets/categoria-4-Dc-i2IVa.js",
    "impronta": "sha256-SEy6QHV6fATDaHYGEpIgnCh/RjxknxCZqbBeyNMnKFI="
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
    "percorso": "assets/costruisci-xDtzRIyA.js",
    "impronta": "sha256-xOQ1AYJBo+qq7CjE+jxTtpH57VjGFbaNmYr5HxNB08k="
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
    "percorso": "assets/index-DtTqzSaD.js",
    "impronta": "sha256-Cz1g38dioGwNTVh5zPzHO4/g49KIA5dM1dbWrdy7nrg="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-B_l4VZuR.js",
    "impronta": "sha256-EB1HYLL8Mi8+zZvTwekDrro0uGPz+NSTgsYjXwKKtRI="
  },
  {
    "percorso": "assets/pacchetto-BkZ_MbV4.js",
    "impronta": "sha256-DAKSVkEjj6G8eQmg22wQahihQDVL03n1actRrpPjQTU="
  },
  {
    "percorso": "assets/pacchetto-COj-kkOV.js",
    "impronta": "sha256-XWjEx/3zodNQvEkMqUb+KWt3Xg3hOfWX7VaDtkBAenA="
  },
  {
    "percorso": "assets/pacchetto-CX5_i83q.js",
    "impronta": "sha256-7b0E5m0Ab6N2sb+nlOtWvTKk5J9M56T0BFrB4p0b4b0="
  },
  {
    "percorso": "assets/pacchetto-CnQwl0_P.js",
    "impronta": "sha256-74zcUPaOov4FPc64XjeGpH9jauxp91lqAYmgGYD9sFg="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-3HwqgNzP.js",
    "impronta": "sha256-AhYyRxNR/mJHBVeiXcv7EvN8/WIGviFuUOllUiMZowQ="
  },
  {
    "percorso": "assets/schermate-C_Oph8Lg.js",
    "impronta": "sha256-jdxbE5jWDpCXQUZ6UeCHloYkq/f4UdgY7mgvf7yvz14="
  },
  {
    "percorso": "assets/schermate-D-R4J3k6.js",
    "impronta": "sha256-V3BX6ByJggapmb/cbOZmEJblOh7voCAVo2ZcrC5fcQM="
  },
  {
    "percorso": "assets/schermate-D7A2hpcw.js",
    "impronta": "sha256-FMwbLK7i0QkHOI3w4QQPL7oUeLYFSArpjJKEEV6SSL8="
  },
  {
    "percorso": "assets/schermate-DPO6_e2z.js",
    "impronta": "sha256-CMTjPKc3DyHEQO/TudmtN68f6QqFb+Ll667leehvGnY="
  },
  {
    "percorso": "assets/schermate-DT51kFod.js",
    "impronta": "sha256-KJhBuIdodPYvI9vI0nfu1usqEIs6VSkZMfpN7MQCu7g="
  },
  {
    "percorso": "assets/schermate-vwz7AN7R.js",
    "impronta": "sha256-cbwPO+0qV3J6bE88/K884CPYtujjpl91FcJfhGWhQN4="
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
    "impronta": "sha256-A2pvdkzsjQyGKTACv5saCLlsI52TD/kIbYfYF2w9VOw="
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
