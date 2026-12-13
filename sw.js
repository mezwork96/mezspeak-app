// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "a79de5bfa474"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-CZMQKMlI.js",
    "impronta": "sha256-6i4iF13RIw4xaeKeLUXQmCEZQXRQEU2j9K0DwtyPTN0="
  },
  {
    "percorso": "assets/DomandaTest-C2Szw6Pg.js",
    "impronta": "sha256-aFBzUAxRRRsMcCMg0h4PMrJ+XNZhw3/0I7ASs7vI73Q="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-DZWeffS4.js",
    "impronta": "sha256-qGRRWpj6wfAEyakk9k9RPOvUsMjOPzk9ok20F2PcvsU="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-Df2uXWp-.js",
    "impronta": "sha256-yZMrAGQRJ8K8Ao3PQFYGK3DEsIH6aLqkneEa12MhKYo="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-DgMJzFIP.js",
    "impronta": "sha256-NUwNLNMgukEejFX65tFe/iPiIRoXIrvOYWFcG4+Pdeo="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-rK-VE_sH.js",
    "impronta": "sha256-QGP/pLpzKzrVxyt3V32TcfQyeUcecR2rIMZeoBqQI9Y="
  },
  {
    "percorso": "assets/categoria-3-1EPQWecv.js",
    "impronta": "sha256-hApuHvbfDNDBvWX+9ry32Y4KU4cb9/ijVkNcwZYbuCU="
  },
  {
    "percorso": "assets/categoria-4-ppL-r4h6.js",
    "impronta": "sha256-3bBqOp6sCfR84MRGwTCrN7erN6xLNGPD09z+KMz6VoI="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-CzEzek9R.js",
    "impronta": "sha256-Rok24z7VIS6LALgshrCOvvf7dyoGqoJNu3hlRU96Eqg="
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
    "percorso": "assets/index-CbTr1S0S.js",
    "impronta": "sha256-jUB9AYnDYBGqjy0kcS5y5a/kN/54yoXav30UVSWObAM="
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
    "percorso": "assets/lezioni-en-c1-D3Dj91Ys.js",
    "impronta": "sha256-b51hobNES3s+cfthlgYbSXC2jvtmk9cCHKwa/jKfaFo="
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
    "percorso": "assets/lezioni-ja-b2-Bii4dGiU.js",
    "impronta": "sha256-cH9EygRxlwddt7sF9ZFoL0/xu6W6Kg6/z7JZoRQ7zZw="
  },
  {
    "percorso": "assets/oggi-DTOAOPmQ.js",
    "impronta": "sha256-0Egwolv5HhvUBHXqREOodhKWvIBTMWlMpq/rySmXz7Y="
  },
  {
    "percorso": "assets/pacchetto-BNQd6NPK.js",
    "impronta": "sha256-X3/Kirtku2UlnhtUVyEKhHJKjry0h8RuwYw3RlN7smI="
  },
  {
    "percorso": "assets/pacchetto-CzvOumCz.js",
    "impronta": "sha256-V8fhm4m3qxxQE96jaJtOhOGVnEYVcD5qphMSPcVM/wo="
  },
  {
    "percorso": "assets/pacchetto-DxndJ6oS.js",
    "impronta": "sha256-blfBbqjv7PvTwa62E5J12n1wx4FotaIpCi/IVs++/MY="
  },
  {
    "percorso": "assets/pacchetto-QGug2dBv.js",
    "impronta": "sha256-buCk5BooOnChnx97lM9aLZYmtIHLT3iqSUUSJoFCnp8="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-0Xc_j2cf.js",
    "impronta": "sha256-NQlsMkLyPPPQZAp9ZuCTDQvCdNMzKFrKNQDr71SRcKo="
  },
  {
    "percorso": "assets/schermate-1hRlyv2Q.js",
    "impronta": "sha256-brMKGsL/lK+NGjXhBAwf2VeAY4RwZKmLbk1tVcoAgDE="
  },
  {
    "percorso": "assets/schermate-B9vbNxss.js",
    "impronta": "sha256-tlaca7nnrb3YQ0+dOcMM8vCnZQMf1tVThBJJcAQDASk="
  },
  {
    "percorso": "assets/schermate-CHWTjn7d.js",
    "impronta": "sha256-/172GqiBdID/6//BwX4iAhTt50W0YsP7QYYMQ4eZP+M="
  },
  {
    "percorso": "assets/schermate-D3gCZlEV.js",
    "impronta": "sha256-zzDpCodUvzjdMVY6ZlWB1nXEkywiJu+Ex+0OxrydZrs="
  },
  {
    "percorso": "assets/schermate-DZM3uM2F.js",
    "impronta": "sha256-5VhXVgxwk+NZGZelWyScncYK/NnLPPW8A/AXS17nDUY="
  },
  {
    "percorso": "assets/schermate-sbffFug1.js",
    "impronta": "sha256-mX0iwp4crbobodCVubd3jnKyNw1qlPGXNbug16zvUII="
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
    "impronta": "sha256-bWqJfZu5E7u+q7N7Wa90WsgZO3gNx7NtXNyBb2imZQQ="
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
