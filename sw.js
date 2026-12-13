// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "69c167abd559"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-7SkjMUbU.js",
    "impronta": "sha256-pUWJu2NMeQyFo3Y/hsEF1HaUZ/jfVmNIwx5toYfpFUA="
  },
  {
    "percorso": "assets/DomandaTest-Y5fI19ju.js",
    "impronta": "sha256-05yi7qheBMLaPn1D8pyzzQfB9LsU0JO6J3pC2B09llQ="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-BlvdyYCO.js",
    "impronta": "sha256-AGsEXLCfK4hunmVb32SqHSTd64JDLo4KiTmGaLeNsIc="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-Blh3NPgj.js",
    "impronta": "sha256-8wWtm7Edsldal9QE3gsCfqmuJ/8XqI9AQ56Ih+apsaQ="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-K2Y0u6_h.js",
    "impronta": "sha256-Ah0j1Rg6qmDuxGC5Scjg1hRBvOODzcSsHa6n1RstJ+w="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-DyiUmJYV.js",
    "impronta": "sha256-6oVS6U2sNVCs0k8wqeiOk4ZDdEhiRWs9j3YDVZTOYKA="
  },
  {
    "percorso": "assets/categoria-3-6shoqC_u.js",
    "impronta": "sha256-GcBWREltrTR0ZJemIB9To5hLCl1my0jAb9XeOOOqdKY="
  },
  {
    "percorso": "assets/categoria-4-CzXzcwG3.js",
    "impronta": "sha256-n1cY7mBts32/ppg5Cepcg2s1lLaXLRSKkDStgI2P3fA="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-DWEevCEh.js",
    "impronta": "sha256-21SpuSek0cfkOHZdLUAauk3tHZqf0loBvag4LpxYu9E="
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
    "percorso": "assets/index-DI5-0p-z.js",
    "impronta": "sha256-S+Rwpi6ZWY3tDOVFl1J7taBv1DvjNE4e3Au7YHBD/KY="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-DuE_uX_P.js",
    "impronta": "sha256-1qK6EHJTaxO6zcR3ymCP8nm5c69jX8Ju1xmue/W0sak="
  },
  {
    "percorso": "assets/lezioni-de-a1-BcbblnIr.js",
    "impronta": "sha256-v7WHDQ/zqQZHePw2A8W/+I04uUw+5tZOuzFhNyNpWuM="
  },
  {
    "percorso": "assets/lezioni-de-a2-BnYVTmjT.js",
    "impronta": "sha256-Qp0IdY/oRTujehSgQ/HGE0hXEKqfUJO+c1CIAu4tjwc="
  },
  {
    "percorso": "assets/lezioni-de-b1-DIUfTQXO.js",
    "impronta": "sha256-iSUklW6Z0tsVixHTi+0kz1CAgjQ9LuCc5t5bagHs3Hw="
  },
  {
    "percorso": "assets/lezioni-de-b2-BSVXtvBC.js",
    "impronta": "sha256-Hj08KG/yrxBy759I6C0UXsE4pcyCi3FKeAvrppFncFc="
  },
  {
    "percorso": "assets/lezioni-en-a1-DOsX3898.js",
    "impronta": "sha256-l7nmraP7QMVY4c8YyroUeriWxrBrgK+LJxCyqLj7bc8="
  },
  {
    "percorso": "assets/lezioni-en-a2-Bj76I5-y.js",
    "impronta": "sha256-NMIC4uP6+kdXNWxVKT1czsd46OsFNtiOES39rD4GGpA="
  },
  {
    "percorso": "assets/lezioni-en-b1-CbU8qxdw.js",
    "impronta": "sha256-pWWssfjnDWSe8Vo5s2DeXH3OGisdRgBnq+UVi/ygNVA="
  },
  {
    "percorso": "assets/lezioni-en-b2-Fp_GdnPB.js",
    "impronta": "sha256-1ONRMrZ4MzVXbTypaWGkL/Hu+09tw1TdWFgj1r2qMrI="
  },
  {
    "percorso": "assets/lezioni-es-a1-D_cjiih_.js",
    "impronta": "sha256-N0+RY5m75jNJsAfX71MVSqI+ug0F84ZMtpDAOkA3Fzk="
  },
  {
    "percorso": "assets/lezioni-es-a2-BYm1XqvL.js",
    "impronta": "sha256-HX5XCFZvxCZTJcvgnXsOL/tiFH0zfPD3GP8fLJqAK7E="
  },
  {
    "percorso": "assets/lezioni-es-b1-Dix-wnOl.js",
    "impronta": "sha256-bvNIm5zY8AaIH2cCA34fZFtVRzQfWxl8iPF9r3E8/ws="
  },
  {
    "percorso": "assets/lezioni-es-b2-DW4BVOlf.js",
    "impronta": "sha256-n5prIjkeFGTt9VmdYUA1k8hJHUtzfVZBgKPPrJCPd6M="
  },
  {
    "percorso": "assets/lezioni-ja-a1-BV_BRQ0C.js",
    "impronta": "sha256-Q4087tWW82kePdunp19Dn9ObmZOw0FmkhLoqMcG1Tzg="
  },
  {
    "percorso": "assets/lezioni-ja-a2-CVE22iDz.js",
    "impronta": "sha256-5Ea/vsp35buxN3oEi43DTFySh06v26titnUTgc58noA="
  },
  {
    "percorso": "assets/lezioni-ja-b1-3vW0deJ4.js",
    "impronta": "sha256-ya7XmqrTe2lqglt5cEvuczUXh4B5TtMmZk2aZ3EAC/c="
  },
  {
    "percorso": "assets/lezioni-ja-b2-Bx8395jb.js",
    "impronta": "sha256-nj551FiNPkQ/Tu8vr/T7WItVtHXZ91tH2fYxWBMUc0w="
  },
  {
    "percorso": "assets/oggi-aqwTCdQN.js",
    "impronta": "sha256-EQHQMpEndurwJlMKV0U4yC32Rh8darLI20p/VFYlPJU="
  },
  {
    "percorso": "assets/pacchetto-C9zWhAb0.js",
    "impronta": "sha256-A/Xz1l//cnRnvvragBExQcYahp9YmMRT1F4dBJ5pruM="
  },
  {
    "percorso": "assets/pacchetto-CF-UvGuM.js",
    "impronta": "sha256-BxzPVfn/A6t2lgVjqM8aKvrYHAQ52dwHbAh2+GbnzYo="
  },
  {
    "percorso": "assets/pacchetto-DqIJ5GPQ.js",
    "impronta": "sha256-nu1SIWZ3QVXuT/n9FjU5hHML7J4WRc4OOUtiDO1ZKLo="
  },
  {
    "percorso": "assets/pacchetto-kVWb5O0i.js",
    "impronta": "sha256-DCgIWGlh5AnYrnvYkIy0dxrMzrbSCm/Ugf1cBBRH+A8="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BrARAFm3.js",
    "impronta": "sha256-1Ax5TPaxRHhozwEajoC9ILGi5Mxs4moXFkj2lbBdaO8="
  },
  {
    "percorso": "assets/schermate-C3TeUn5S.js",
    "impronta": "sha256-SwW5C6SvtQeBXHWCLSUOQ2fUWF3UDc5ysOQWvN1PTzA="
  },
  {
    "percorso": "assets/schermate-CmCYog5x.js",
    "impronta": "sha256-1tUNnoKU/6e1gLbqzjcjmk5+lg7t0inxGWrkKdl2lgM="
  },
  {
    "percorso": "assets/schermate-DWmSw7PP.js",
    "impronta": "sha256-/8fq7HVdOK2sSXH0b6/YzK3Cbmlik68tNjrtydJpG+M="
  },
  {
    "percorso": "assets/schermate-IW4rhMi4.js",
    "impronta": "sha256-44rjN8PAw4s5VvPzacz8aRCwGCKuLdueBYu7b/B1M/Y="
  },
  {
    "percorso": "assets/schermate-qIuwAcij.js",
    "impronta": "sha256-+dyqjBCuyl0X1KiWfbErlcU+7T4cRKEm6HwSyPJt9eI="
  },
  {
    "percorso": "assets/schermate-vxxsKK_6.js",
    "impronta": "sha256-3BzxgqYDLDAb7Im4EmhzYtayLzJD/Lp7kDVm7KfBv9g="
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
    "impronta": "sha256-/a/3RTkd3RhnfDA1z1zQ21mtDDrKQtUEku76bb73jSY="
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
