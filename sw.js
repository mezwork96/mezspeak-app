// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "a5b8c13f1583"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-ubiIKm1S.js",
    "impronta": "sha256-qZYnKIIsvYdefdSMU5YI4uE81v+4ItBk2Z2Negh96i4="
  },
  {
    "percorso": "assets/DomandaTest-CHRMGaET.js",
    "impronta": "sha256-0w3CpXumLVIO1xmpcq7XriWxeiiQl/zFSYtRqjJIbRA="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-CqetXttI.js",
    "impronta": "sha256-nf7L0oJArx4y5Ak9oGF3eVA7n4+Gu+jX8rRNfkGBMYE="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-YVm8EjXE.js",
    "impronta": "sha256-u75/CBT9vgKrvYAHy0qvRsP3vDuAojB6cIxtiY8vpyE="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-DqQJwmaW.js",
    "impronta": "sha256-8ly7/0C5aYpQzyHvQRnMjEqOK4BMhf0A0mbNvgjcHbk="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CanXNtg7.js",
    "impronta": "sha256-3umXEaV4pVc/z7SN9keF1l0RG8vUE670B2FnruH+qrY="
  },
  {
    "percorso": "assets/categoria-3-DxVFEEvR.js",
    "impronta": "sha256-kZUYULjM5o6UJEALYPtiaH3Y9MhJjtuT3O9j/h++Szc="
  },
  {
    "percorso": "assets/categoria-4-DLWnf6NP.js",
    "impronta": "sha256-dxqpWutckxbz1nsxzJYIjZh6oIKMXP00qwF8g+GmAkk="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-_JRG2SI-.js",
    "impronta": "sha256-aE1dkFGjPdbIU9w/oc+mrek9w+Z93he4h8idur83QXo="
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
    "percorso": "assets/index-Cx1CDJcW.js",
    "impronta": "sha256-zHMHcvSKja42g0FJJA+3VWUiOEMPknVsOWDCvUZvIWg="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-DODxBGz7.js",
    "impronta": "sha256-gNJbsF95Sho0eBha0lT5qIddAMgJ7zkWQmMMwxxaSGo="
  },
  {
    "percorso": "assets/lezioni-de-a1-Dbnt3edf.js",
    "impronta": "sha256-WziQLgQ5v+VH3YMtp3aM1b+9CTeudxuYv/CohhS5V/w="
  },
  {
    "percorso": "assets/lezioni-de-a2-CW6pa_Fx.js",
    "impronta": "sha256-lsLD2LjpLlCKQG/+lKBJ3hzMgpA33v5nEh0ea59eliw="
  },
  {
    "percorso": "assets/lezioni-de-b1-D3TeqEP-.js",
    "impronta": "sha256-+yYU2hqHB4FSaTTUqP9o4xkwSY5+TknIsLVbNWjMgTc="
  },
  {
    "percorso": "assets/lezioni-de-b2-B1VT8MPa.js",
    "impronta": "sha256-vVUb8bxQhRAaEje3hoPoMgPZHHao2Sv3NguPQrmFwAU="
  },
  {
    "percorso": "assets/lezioni-de-c1-tQ-ZBRDJ.js",
    "impronta": "sha256-jJNwLccdmr40ERshlwA6lNVrDIx/WpjrYY/YT0kKNmI="
  },
  {
    "percorso": "assets/lezioni-en-a1-D-VWLd0P.js",
    "impronta": "sha256-N8ga3oYf14e5uCyvvQcd+uMnORuaZvr3lYqd/HT1PvQ="
  },
  {
    "percorso": "assets/lezioni-en-a2-ChmNNjS1.js",
    "impronta": "sha256-5XvMx6r7Kvn79+63YTFa1XItMnYLqEv5duQeUn6xn28="
  },
  {
    "percorso": "assets/lezioni-en-b1-BVMBKsKa.js",
    "impronta": "sha256-Qlqm8Zxp0cppRQ47dia0QpMZgWaK7PRkk701ib6+JZ4="
  },
  {
    "percorso": "assets/lezioni-en-b2-uVuTbayQ.js",
    "impronta": "sha256-DUs1pPatd9zTmqNjKW7WiuIBo9BvaY0+tICXLBKPDX4="
  },
  {
    "percorso": "assets/lezioni-en-c1-B2TfoNHJ.js",
    "impronta": "sha256-pWJVp6VPBJoyXw/zix8o0h73+fwv4lhvS+nn1X+VfEg="
  },
  {
    "percorso": "assets/lezioni-es-a1-7y5Kazn7.js",
    "impronta": "sha256-AQmo0Tvns0F3MbkiyyM52fEvGwOibebX8V5VRPTtvDE="
  },
  {
    "percorso": "assets/lezioni-es-a2-CNM02kGR.js",
    "impronta": "sha256-Z+2ruP1G3JSn+6jJmoFEwmX/PzJDaQ9jjLNpmzCXK0g="
  },
  {
    "percorso": "assets/lezioni-es-b1-DL9cwzVO.js",
    "impronta": "sha256-hz8PqDT4iw/0tQQeONrMdU75aWdhS4fcjmfFb1YRu3Y="
  },
  {
    "percorso": "assets/lezioni-es-b2-dqoCYbdJ.js",
    "impronta": "sha256-9sURGUvQ+x94njPiM6AHoi+H/isKWTIfBqFm48aCTYs="
  },
  {
    "percorso": "assets/lezioni-es-c1-Dsh9iGIX.js",
    "impronta": "sha256-3VvkzanrW3YFlaCYReRb5txfMlrANY5OOQSimTJstIc="
  },
  {
    "percorso": "assets/lezioni-ja-a1-CMxw6xpT.js",
    "impronta": "sha256-KccAzE/TcvCfke9JBJloVJFaENemSTx5/bYQL1D0YNc="
  },
  {
    "percorso": "assets/lezioni-ja-a2-DbGyk_P7.js",
    "impronta": "sha256-VYduIqNXC27bLafKKknaGfa3KhFmSuZCf4n0fSjLSRs="
  },
  {
    "percorso": "assets/lezioni-ja-b1-CsSBTn-u.js",
    "impronta": "sha256-JDTWy0Cc90KBvUScETiJk09MTtCpf5Cg1cq2dGEXMtM="
  },
  {
    "percorso": "assets/lezioni-ja-b2-Bf1KdHO3.js",
    "impronta": "sha256-ISpT0Xej2mMnUDNJaEeMwDL1pJz8jvrYqxXZ87fToe4="
  },
  {
    "percorso": "assets/lezioni-ja-c1-BRA2MHB3.js",
    "impronta": "sha256-MYNs04WHEBdVVvSMDDc16e5/GZZA8/myQ5mV8KrTKJM="
  },
  {
    "percorso": "assets/oggi-DNs_M0Kq.js",
    "impronta": "sha256-ph2OFiU4bLciQko7e9nzBejqiZbx/vJfc3k/ytPA8oM="
  },
  {
    "percorso": "assets/pacchetto-B8F04vfE.js",
    "impronta": "sha256-r6Dp0+c+2p2J5Vkfxquzgirm+yrdGxmFxYVF3hq9DEc="
  },
  {
    "percorso": "assets/pacchetto-CiXUeSKD.js",
    "impronta": "sha256-HPaLeumcH+SXfK1zr0OWiuw4SPCLokX3HOyRFdBmh1E="
  },
  {
    "percorso": "assets/pacchetto-CzrWRLUh.js",
    "impronta": "sha256-Cij5/fs7GMUptDFY85HvMeT1vD64lYJhcwkyuNg3LPM="
  },
  {
    "percorso": "assets/pacchetto-D4K0vwMp.js",
    "impronta": "sha256-qDmGJ0PQxrQcqhuIeCOe53cdrs30yeCll3lTUn1aZ7s="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B4hioJ0e.js",
    "impronta": "sha256-J+jZfNNbEib2+7nx6eu/DGVuDz7rRNcF0aDgpWXCQK4="
  },
  {
    "percorso": "assets/schermate-Bhee7rzZ.js",
    "impronta": "sha256-9Yi3hsOAY0oQ9jfx48XnUA1RLPMOYDXm1uG/FcEAQQg="
  },
  {
    "percorso": "assets/schermate-CplrV156.js",
    "impronta": "sha256-IPiJ1L8GaZUDpUF0R0r4kvQj7BAbxjUpSUr+Tj5EXpM="
  },
  {
    "percorso": "assets/schermate-Dt_Erh31.js",
    "impronta": "sha256-81l7wjeznxpacQbELtRiUJjd6wmD/25RxAQvqWtgNhk="
  },
  {
    "percorso": "assets/schermate-JhVnDKue.js",
    "impronta": "sha256-CwSMbSHxnbczIybWkz72F+y3F50uhfWqxZKQA1XXcMk="
  },
  {
    "percorso": "assets/schermate-rzLr7UOi.js",
    "impronta": "sha256-wOVoBwgIG7vBc/F/Q6ZuUsf0I2BhJ9ZL/tfD5s4CJbs="
  },
  {
    "percorso": "assets/schermate-sr4K6mQE.js",
    "impronta": "sha256-oLsOINXIv//ZDMHml2H3xBAVRXwDerPCd5ZIv4BasQk="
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
    "impronta": "sha256-XvxA/vsPuvkTuMWNO//bqHhyttCq5EDYj/WUUEUYKXM="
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
