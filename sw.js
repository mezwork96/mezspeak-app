// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "215a2c31f05e"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-BBZMBg_7.js",
    "impronta": "sha256-5RnuPYoVCr3DiL6U/OaRFebmZBUHiE63tcz2ukM/cvc="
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
    "percorso": "assets/ScopriSpagnolo-B4JaM_dc.js",
    "impronta": "sha256-4/FUOVDaEV3Kbx8e7bSb3tZg9MSKJg8hvAlDV0Kapaw="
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
    "percorso": "assets/categoria-2-snMdJtMh.js",
    "impronta": "sha256-dohthbU3NOHwXs4YHQ0F5NRbmpu8kXpsLNSRFIkIkn8="
  },
  {
    "percorso": "assets/categoria-3-D7M51XpP.js",
    "impronta": "sha256-zEgTsWT9Wi9Nmttkyv2ygTH3N0O7tvzCSTTPS+WycZ8="
  },
  {
    "percorso": "assets/categoria-4-bPsS0Ql8.js",
    "impronta": "sha256-wzA653JG/MNwGQwasLe4BqTwu8476xDKZVUjdpzNGHs="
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
    "percorso": "assets/costruisci-B5CzBkuO.js",
    "impronta": "sha256-8TsrUZx3yDfwssFcQqIs8Fzvc3HdTK1JBTIb+fvwuf8="
  },
  {
    "percorso": "assets/elenco-verbi-tedeschi-C9VrdvWF.js",
    "impronta": "sha256-JyLzc8Uob/9iqCo54saUELvNgUfjHJSvbu8EBCCZ/GQ="
  },
  {
    "percorso": "assets/index-B91Tecuf.js",
    "impronta": "sha256-iSQeH+ejxw9GRA3XLj0wy6e+jzRAK9/uyjQBK0UOHGI="
  },
  {
    "percorso": "assets/index-T6Z3aOLV.css",
    "impronta": "sha256-NJWcgcjXqg3r3IKdwCYUpnMiyRjUQ59WeLLLmfyJkc0="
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
    "percorso": "assets/oggi-BxU0BKsf.js",
    "impronta": "sha256-0d2GEUFrzUN5IeXxXxtvp6sARUC4QDnfh+R3dwkSnyM="
  },
  {
    "percorso": "assets/pacchetto-BLmjLW3b.js",
    "impronta": "sha256-DdXFd1/Eos3B0deN/WQLzsoZ+2bxFohK1lkyWL5tqmw="
  },
  {
    "percorso": "assets/pacchetto-BXvFWEBj.js",
    "impronta": "sha256-1HOF/n6NFmpfJXVHSHl3XBYeldV9j0fn358IS8YfkuQ="
  },
  {
    "percorso": "assets/pacchetto-BbOdP6iL.js",
    "impronta": "sha256-rvSWXGbFInnLsxRWzzL9bmRwLkwiLhsiUxL2/THpUVg="
  },
  {
    "percorso": "assets/pacchetto-vcPERQJl.js",
    "impronta": "sha256-BJsijPaI9Vk5p9dZnoKE2xS6h6Fc6LBgKqRiTs/9ZZo="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BumdXZme.js",
    "impronta": "sha256-V3578O5T//91DjzKU9xlbOxnpjzA+xcGNbAr/ubOBbc="
  },
  {
    "percorso": "assets/schermate-BwPAesXL.js",
    "impronta": "sha256-VKJvgkWh6vD0emjcPK7ac+n5OvuEq2UfnkqOvWvc/O4="
  },
  {
    "percorso": "assets/schermate-Cu2tbvOT.js",
    "impronta": "sha256-3q3Ln22QB5BHOzVldCFOlX9OaRPjjIce5ULrY4IMYT4="
  },
  {
    "percorso": "assets/schermate-DiiKFU8b.js",
    "impronta": "sha256-pg/S1Fjs5ANdn1yr1kqQjq50qPkqciluBcjc+S2h7NM="
  },
  {
    "percorso": "assets/schermate-dI3dr8kF.js",
    "impronta": "sha256-+9fb5WxhOU8aUIYJc67r0OqfP+bjjGkoEJbjJiUl9f0="
  },
  {
    "percorso": "assets/schermate-fdQnflT_.js",
    "impronta": "sha256-Bo6nKapNdNnjosDiQtkrNU78pgDYi+qIRHz0hMZv+xY="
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
    "impronta": "sha256-9AMEBfYSDSbYQD2TJTyujX12kJWH7n2fEDc+b6YgIr8="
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
