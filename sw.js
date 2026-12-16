// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "6c95e27e6cd8"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-B0qffUuu.js",
    "impronta": "sha256-QjFtC2QP+KjjO6eCZlkyH4DqLSsxe2sJaNL6a1V6LkA="
  },
  {
    "percorso": "assets/DomandaTest-D0n27ALV.js",
    "impronta": "sha256-yZOvxGI5lssl+8nICcU708N3S0uK8qZbU+xIFB3+ekY="
  },
  {
    "percorso": "assets/RipassoItaliano-JGt7GmIg.js",
    "impronta": "sha256-VWxT2fM/903kBTWiBc6Oh/JfqB4vUEVc1C93vxjrgzc="
  },
  {
    "percorso": "assets/SchedaTest-DPvYhhx9.js",
    "impronta": "sha256-g487NXnK8Pbo4GvZ3uXEMPJ2a0lq7wVvF5bJLegAXOA="
  },
  {
    "percorso": "assets/ScopriSpagnolo-CrHIiPvB.js",
    "impronta": "sha256-1LDLK+tMhFqVGqaT7/3bgY7jjH7C8oMAUq7zqVZiW08="
  },
  {
    "percorso": "assets/Selettore-Bgn9-gTd.js",
    "impronta": "sha256-RqKAV1QalGsTa7k9MVSLL/Qtr7EWrtpmGdoXij7z/8A="
  },
  {
    "percorso": "assets/VerbiOggi-DGPnTZ96.js",
    "impronta": "sha256-2WP3OJkykNo5LJAB0CGRch5C3ghbq3SmFwq/Zuyixe4="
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
    "percorso": "assets/de-CHNkc4GM.js",
    "impronta": "sha256-/gxdZg8dEUGjZPDfXEca+9PQTH2au8JRODj+Cf9azhY="
  },
  {
    "percorso": "assets/de-DiFrAb4L.js",
    "impronta": "sha256-hgtERpPR/YZcf9OUGbcTwS32PlvGDBjW5LfaWljJnmc="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/en-C5daGpHV.js",
    "impronta": "sha256-ISb0sgpFXzcurns7Cn4gNNWlh2oLVsRbyn9XuZyeMR0="
  },
  {
    "percorso": "assets/en-CMghGRcq.js",
    "impronta": "sha256-MmR5dlPhF9fD1bofsIooagzK4mdpIGAvDuzjHMyOeQI="
  },
  {
    "percorso": "assets/es-BOEzlIwf.js",
    "impronta": "sha256-j7cL6XGtqeBQGkODPnOxd+ndAyYSjK/ruEMBclwpNSQ="
  },
  {
    "percorso": "assets/es-Dk9ruLQ0.js",
    "impronta": "sha256-p86eg3ssTqwWhke2QFw9C+sNco6xwCTL1pArlDRN2eI="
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
    "percorso": "assets/index-BjhiyCkV.js",
    "impronta": "sha256-mjMZMFnVN3O1PQ5+NyhF2JNJR7/xdA9mg10gQxT5xtI="
  },
  {
    "percorso": "assets/index-ljG2hpn3.css",
    "impronta": "sha256-kW2n7hnZ9rm+gBcJKoYcgs7d1QAv7hDoBy21IND97AU="
  },
  {
    "percorso": "assets/ja-BkIGbrRM.js",
    "impronta": "sha256-7tV2YyKzbWUtrnMfiPR8ixuHHQ1//xAibgbpxv/4IBU="
  },
  {
    "percorso": "assets/ja-D1wDLmqV.js",
    "impronta": "sha256-HUBvcBkgSjDQpBMZCGxNG3N67tfqJtA2arHfZZ/UBRM="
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
    "percorso": "assets/oggi-BYGNfLyj.js",
    "impronta": "sha256-cX8hygLth1q6P0e4Gl206X9sVevtddq0nVy6CrKvOto="
  },
  {
    "percorso": "assets/pacchetto-Bn99X69Z.js",
    "impronta": "sha256-IYS/+sUJDRNnNWrOZ27kwldkoEV2dcZWbQcRKHmkB/Q="
  },
  {
    "percorso": "assets/pacchetto-BwgSged_.js",
    "impronta": "sha256-j+K6Z97pc7XKfZIkDA4VQiw90AhgLzRIETGaFbnRDLo="
  },
  {
    "percorso": "assets/pacchetto-DdFPHk0-.js",
    "impronta": "sha256-K1U010ezfXbHokT0zC0iW8bEgwtCSQrZ41m1cC4axjQ="
  },
  {
    "percorso": "assets/pacchetto-DqxCiDsW.js",
    "impronta": "sha256-07vGr6R1XvzfOZWdtG4suEUPPKQ8OzC6FoejasxMhok="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-CjcHtsGq.js",
    "impronta": "sha256-wtaEgmlzznl3dinOuKdKvYtfpfBVbFqnBNAIu7ElIfA="
  },
  {
    "percorso": "assets/schermate-CnuDLho3.js",
    "impronta": "sha256-K+K+eFW/gA0vscscXfrqEQ8OVh1Gwfhb4T0K9FyoAGc="
  },
  {
    "percorso": "assets/schermate-Cpne2eQ4.js",
    "impronta": "sha256-WRVsJFxMFbOEpQhX+xqDhXzbr0WklkkZMpmT/NKKYJY="
  },
  {
    "percorso": "assets/schermate-DLs6jFHZ.js",
    "impronta": "sha256-a8YF52WpZxB5AcWTw9LS2aDTBFBaQbqR64x9b3VUFRk="
  },
  {
    "percorso": "assets/schermate-DniUNnst.js",
    "impronta": "sha256-7l2T2fcwbwGni0XGdULvbki2hckMe9FbthwiohKISQA="
  },
  {
    "percorso": "assets/schermate-DvQpOb7o.js",
    "impronta": "sha256-VSWPOy8vzCVb/BDjOxUjims2tOuewE2gJGqwASZsZl8="
  },
  {
    "percorso": "assets/schermate-GYqL9UDo.js",
    "impronta": "sha256-95XytrowjVMbZgBqT2V5p1p4HhhitrSUIR6SYmwsHv8="
  },
  {
    "percorso": "assets/schermate-MYj_fqp3.js",
    "impronta": "sha256-E3pBn9Wz3M0p/2zvarzO1PFCLFJfdFgh4/cKLVfDri4="
  },
  {
    "percorso": "assets/schermate-sug4yqWZ.js",
    "impronta": "sha256-WdiO4J5amDPeECHHfgz2CATX8Oq8ILPfFv39YRmVFBU="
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
    "impronta": "sha256-YlIPCaWa4k58LnJvtiVBXioTMv+mBmRmUDFLkSXQ50Q="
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
