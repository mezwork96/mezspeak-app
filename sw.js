// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "b4566312ff7e"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DzgmWzJw.js",
    "impronta": "sha256-5aselHO9goVbt77f5uCO7RlPXePYvrQG/deVsPxehwI="
  },
  {
    "percorso": "assets/DomandaTest-BF0qSk22.js",
    "impronta": "sha256-91+vYYEERDzbCMET0pIylu6kM2Bit5+mphow4CnT14w="
  },
  {
    "percorso": "assets/RipassoItaliano-CCGqeYo-.js",
    "impronta": "sha256-z7qNv84FlSwxTpxCk3ORAYCgXMG7ERkRyFvnq+XgjpE="
  },
  {
    "percorso": "assets/SchedaTest-DuXfB9sq.js",
    "impronta": "sha256-72NNuxBDqOafSz48wUkezAAMhLURekVlzTWkC1Juujw="
  },
  {
    "percorso": "assets/ScopriSpagnolo-DlZnrzLF.js",
    "impronta": "sha256-UTU0jP4fsRUuAV/5LvUodziVkyQw6MBjxEiDu3tsyD0="
  },
  {
    "percorso": "assets/Selettore-Cad9az27.js",
    "impronta": "sha256-vz7S1sYpg8pXwlpYY3WIOA9aJwQ6IQy36eum1jW/QJ0="
  },
  {
    "percorso": "assets/VerbiOggi-Crvw8NPc.js",
    "impronta": "sha256-W1CjVOFk1yiCpKLECNYgpTIoNmg0CLrA0V3/OD8kD5c="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-I9kq13Ln.js",
    "impronta": "sha256-0DvlJUWfXVp5VHT8Tcu0TyRSd9IdXm57l0vT1YezQzU="
  },
  {
    "percorso": "assets/categoria-3-BJvl-x9t.js",
    "impronta": "sha256-jKlYLX+EGrCYS2pPPeFMrVDqsOHV6DtkzLEeLhKVDbA="
  },
  {
    "percorso": "assets/categoria-4-B9dF8HRQ.js",
    "impronta": "sha256-niPa7Io3w7fSUCPRhPfaoPiR3LbxfGnGRIZqwUBeipA="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-8HBrJ0pk.js",
    "impronta": "sha256-r9PjApBMiXdLUsogH1OjaZV8H8AmhWV1QoAD8Ia2VYI="
  },
  {
    "percorso": "assets/de-CvguG-89.js",
    "impronta": "sha256-mUi/v8nBxMe4L7aE1cR+0gBphs5VYabzHe+LHvE2oM4="
  },
  {
    "percorso": "assets/de-D_pApNHY.js",
    "impronta": "sha256-rfHp+uJ1Ks4PQzt0qcsqMTNEr3EGxL9O4SCrmYw7fJY="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/en-3pCrqNCD.js",
    "impronta": "sha256-ixT2g3lwNHQ9D50HeCE7Sacn5BmcrZE77hoq7FZIgP4="
  },
  {
    "percorso": "assets/en-BnD80oiC.js",
    "impronta": "sha256-OeIRBk/qPvnAZbE4YJWd7MF2IHJ5V7sncmlUhQeNum4="
  },
  {
    "percorso": "assets/es-CDSJnjm8.js",
    "impronta": "sha256-UTgdYgYex+PTfzLOWdu1H2Nqx1brc4LEv/BNVjLcD/w="
  },
  {
    "percorso": "assets/es-CPPaqOsh.js",
    "impronta": "sha256-/jEDeSEfjEUMhSOTdKnXjYceVrWpXWVvUCvVJ1fonTs="
  },
  {
    "percorso": "assets/giapponese-BDrGj8Kx.js",
    "impronta": "sha256-Kzhe7cXC89dH1rFiIdK8IN+T3qEQkCHNwE9PnGwBDdY="
  },
  {
    "percorso": "assets/giorni-BVWRd_C6.js",
    "impronta": "sha256-VWJpYC7Xh3i69gArst2HKQytON9JZKppLOgZuDFiMfI="
  },
  {
    "percorso": "assets/index-CoKUJ2Hz.js",
    "impronta": "sha256-WMWpZoXq0mJMSN3kWFghDnoIteqKKLeU/e4DZXG5/RQ="
  },
  {
    "percorso": "assets/index-ljG2hpn3.css",
    "impronta": "sha256-kW2n7hnZ9rm+gBcJKoYcgs7d1QAv7hDoBy21IND97AU="
  },
  {
    "percorso": "assets/ja-CBl5pkMN.js",
    "impronta": "sha256-E0q7tWtenop5dZNYV9FbycqYN0KXot99Y2c54SPUqEs="
  },
  {
    "percorso": "assets/ja-NiKI9jqb.js",
    "impronta": "sha256-Yj9EHnZ5B4kEnd0F9K3fqX4IWToT+Xy9Ojq8Zi8Bx5s="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-DHb2dpK4.js",
    "impronta": "sha256-YVenm4SWjNVJE5A0amd+AJh3uz9zX4gl4efY2lyMzB8="
  },
  {
    "percorso": "assets/lezioni-de-a1-CXORbHBr.js",
    "impronta": "sha256-oWuBX6itsOF/nljSsiQ4D6lnTWGsfXp00dHHPTj93Pg="
  },
  {
    "percorso": "assets/lezioni-de-a2-C6RpdiUi.js",
    "impronta": "sha256-IysnZ+prq2nii0G+S/LFi8ieARAyAOCPL7mjALCS+tw="
  },
  {
    "percorso": "assets/lezioni-de-b1-CBWDyc0Z.js",
    "impronta": "sha256-/1SPQvt3zd5HDDvj5MdAbtqfqYEWaSDCKh4WiCYXQgs="
  },
  {
    "percorso": "assets/lezioni-de-b2-BSiVdZ5Q.js",
    "impronta": "sha256-hwQIaG5NodlGeBy69qJCbGcXI7VCRkVZ3s3grCaT8ds="
  },
  {
    "percorso": "assets/lezioni-de-c1-WzQlGLqB.js",
    "impronta": "sha256-mlZNisQ3BqAADOK9huly5eQi1CQbGKQ99tvzEVG8jm8="
  },
  {
    "percorso": "assets/lezioni-en-a1-g2pSrOU9.js",
    "impronta": "sha256-s+1drvJ8KYIZzBrScQxSCE2Wz2mPF2dB9b8jfosaOSY="
  },
  {
    "percorso": "assets/lezioni-en-a2-C8dZq3jC.js",
    "impronta": "sha256-m0O4QRZnTtDQ1WZyBrpzNj1rivkIuMGabXVbihhirQI="
  },
  {
    "percorso": "assets/lezioni-en-b1-ejDI02k-.js",
    "impronta": "sha256-MWCuoxTgRfeV11BetGJzzGmDm1s3bYbh5+1eJRb+Ibw="
  },
  {
    "percorso": "assets/lezioni-en-b2-BMEwH4GX.js",
    "impronta": "sha256-DJpY0cDF4DsB0DKpvRTmq0qEEqQ5qs1mrngi2mRxT+0="
  },
  {
    "percorso": "assets/lezioni-en-c1-Crh59rFr.js",
    "impronta": "sha256-9ntlRTSCZu9SRWsuov/zRrSkXvW5w3tzOI8/j8YNkXY="
  },
  {
    "percorso": "assets/lezioni-es-a1-DiUdoowS.js",
    "impronta": "sha256-FSZJVA5rfOHONJNSIvieIvGgC04qwHwGuyUZSwW40Kg="
  },
  {
    "percorso": "assets/lezioni-es-a2-B__RRe8X.js",
    "impronta": "sha256-34ShBfZEnJy3XZIQRTr/S/ILz/cjfVyCg1gDWL2H+jA="
  },
  {
    "percorso": "assets/lezioni-es-b1-CmeuYlQu.js",
    "impronta": "sha256-TwzyC7Ncq+MaT/ldBgH9L3s6nioZG/M+PP3x3sHnqaM="
  },
  {
    "percorso": "assets/lezioni-es-b2-DWCv6jnw.js",
    "impronta": "sha256-lCkvYFhzl89iEXFiEcw3ZRNdyxzbMU1+vfpiJRscnQM="
  },
  {
    "percorso": "assets/lezioni-es-c1-BmL-0mES.js",
    "impronta": "sha256-i0N6fabLH1s94iQ7XLUrZhX63J2wrQY3vTaen1jN1p4="
  },
  {
    "percorso": "assets/lezioni-ja-a1-qVGs14cA.js",
    "impronta": "sha256-LuGkjGlHhWSN7FQq5lYWzcoWqglrF9KZXRmNqXx1xYs="
  },
  {
    "percorso": "assets/lezioni-ja-a2-N9OYFzkY.js",
    "impronta": "sha256-sd4PiWSC4Pvp98PIHzoWZpfr0ALxRuaWB7H+OoyirnQ="
  },
  {
    "percorso": "assets/lezioni-ja-b1-CXaOqeVr.js",
    "impronta": "sha256-e4/rXq/R66dsNAQKOWKiay8AJ5YIu08uWu2o/1mSaRU="
  },
  {
    "percorso": "assets/lezioni-ja-b2-74zXdZqk.js",
    "impronta": "sha256-V/5bpb5VhJMaW9Qgr1153awmm2HufQ9G86s7EfZqkpU="
  },
  {
    "percorso": "assets/lezioni-ja-c1-DmctWGnJ.js",
    "impronta": "sha256-IxdVSpTIwZAi5tgKfuTQMUX3N52QG+hWqoKHUGfmKzQ="
  },
  {
    "percorso": "assets/oggi-DZe-QiUV.js",
    "impronta": "sha256-fP4RAGYH2Hqz33y5I6CXKbnjieFtE/dKYTwrkciXddM="
  },
  {
    "percorso": "assets/ordine-opzioni-g5oH2pb_.js",
    "impronta": "sha256-U1iRFKqMaCOJlNSNKOuprXQTGc1xkeDMPvsBOeL3Y3Y="
  },
  {
    "percorso": "assets/pacchetto-BjBZaEKz.js",
    "impronta": "sha256-OVAzW/LBjf3upa6md25iGv1Wr59JLcnCBuA9OK6ouNk="
  },
  {
    "percorso": "assets/pacchetto-CKydknTb.js",
    "impronta": "sha256-CzOUjcAehu4q17GR5JyC+RMDinVs8HFgSZeWQpeEZE4="
  },
  {
    "percorso": "assets/pacchetto-D4GJga4I.js",
    "impronta": "sha256-Z7HPnuEyyQXduLo5NGZXzeNyV2Zbj0cEp1KD4EV0dRY="
  },
  {
    "percorso": "assets/pacchetto-z6aqcHxw.js",
    "impronta": "sha256-4sTZIXlEsA5szjmdlDxzedjOo5Tgf8E1QM9kNOpCB/0="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BYAU0sB7.js",
    "impronta": "sha256-XeYJE1L+JQO6xcp8DONY1Ys8T1e5kCaKLogMzKsaMOc="
  },
  {
    "percorso": "assets/schermate-BrqAbzdf.js",
    "impronta": "sha256-HlY4pPp/EXuFj2z8wzm2/9FSeQju8GyqN7JTODJNKQA="
  },
  {
    "percorso": "assets/schermate-CmXxkDpf.js",
    "impronta": "sha256-yJgS9mBkUXeUkS54O31+Adk3VPSkUvC/qyYuSeg2eFU="
  },
  {
    "percorso": "assets/schermate-DD0JwGdh.js",
    "impronta": "sha256-j+Qbcvq70WU21ljYc9J4aDA8+xmh6GRqyEucUr7h04Q="
  },
  {
    "percorso": "assets/schermate-DEjPYNc5.js",
    "impronta": "sha256-leKr0hkfIxijPNKuM4pGRPSroXAImzxEpWCuKX/KIAg="
  },
  {
    "percorso": "assets/schermate-DFXgao3b.js",
    "impronta": "sha256-MWXFhlfYZ+Pjf/RFl1NlFumaLqfP+MY2zPESgQ8v6Q4="
  },
  {
    "percorso": "assets/schermate-Dg6YNK-N.js",
    "impronta": "sha256-jWOPMDory/ITBplXAE86LM0VkGvptktXL7XXEZFfkn8="
  },
  {
    "percorso": "assets/schermate-Dqhe5HiB.js",
    "impronta": "sha256-fMLRTn2Qh8B0u9h3PYNeDt7mL59A73Wo9xQLCJhXuWA="
  },
  {
    "percorso": "assets/schermate-KiaHOJ9j.js",
    "impronta": "sha256-SRde0vVnbJe1EW5QYkqgAl5U1Bva3BPiKIEL9cjcQpI="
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
    "impronta": "sha256-CbgQEE5AwH5Q2JMwc3EhLyxyB25SPDHR4glNsIv+En0="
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
