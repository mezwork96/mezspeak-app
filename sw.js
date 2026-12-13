// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "ab3d0ce84f25"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-BiMnA4ly.js",
    "impronta": "sha256-xLl/3WROn4iNrpzs34TCeuSlvfpLegAHJFTbHIQYqOo="
  },
  {
    "percorso": "assets/DomandaTest-BjcI5QyQ.js",
    "impronta": "sha256-/BoYxoT+CZakc/FxTiMbbRcIDdeUivG3ZPx2Uf5WhvQ="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-D5mrgggQ.js",
    "impronta": "sha256-iXrg2eDBezFEmN1gUGqfTXqVwxZG0BgQBWAzFyoPFUw="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-DTC2TjCG.js",
    "impronta": "sha256-9L8CY3OnUkub0QHhIvTKeJP/No7MYlokDToqxoospU0="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-C8sxmt2D.js",
    "impronta": "sha256-q6y/BHPpxyH4542TkxSSb7n/++2N6STMj/plU8CZ/TE="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-79_rfpt3.js",
    "impronta": "sha256-HIpgR3bu2HS+NN5ZZ5bZJ8nXarWpU2tEbzBZFNWJi/4="
  },
  {
    "percorso": "assets/categoria-3-ANxNb_TE.js",
    "impronta": "sha256-eNDr1oD/Iy4FhIVH+csBN1yzdmqDEnAPZKrjcJq93VE="
  },
  {
    "percorso": "assets/categoria-4-CZpeUHVe.js",
    "impronta": "sha256-ZN288TW+HL7PUHyv1V4uZj+HLPQKV8XuknvhhdnwzHc="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-Cg_zUdM3.js",
    "impronta": "sha256-TB+CWW9mOVCe90d+wClMLxdIu2lakEm0fHlnoAuESGA="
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
    "percorso": "assets/index-C7fu6d09.js",
    "impronta": "sha256-clioh1qvbdYpIZ9AjoLJf1fUEYphtsLicdTy/CP3b6Q="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-Bg1LBeRY.js",
    "impronta": "sha256-Kja6nwSFUpAdZtQHV22/gDSgUjoWbfLtedj76WCeopk="
  },
  {
    "percorso": "assets/lezioni-de-a1-gbXhVfGa.js",
    "impronta": "sha256-TB6ZJ9Jetnhi8d5EiGEb0QKHoGNBFZxGmzre/I+N1GI="
  },
  {
    "percorso": "assets/lezioni-de-a2-CTvHY5QR.js",
    "impronta": "sha256-M3sEblk3yzV9WqAM2IBY46mdHUgrcoIqefxN8tseVRM="
  },
  {
    "percorso": "assets/lezioni-de-b1-D3xVolIR.js",
    "impronta": "sha256-7caPKoxt4ive7SEMN/STKjzYLTfHW3IZCaUp6cdg/T4="
  },
  {
    "percorso": "assets/lezioni-de-b2-BrBhPazh.js",
    "impronta": "sha256-nY2FB3S8bIBpf4IJ5GDwTJ3gv6blW3YDKYh2i2Cb2xU="
  },
  {
    "percorso": "assets/lezioni-en-a1-DnLSkcY0.js",
    "impronta": "sha256-CCYJdjIUYX2okVROnjBo9tMYsr/u5W/Tc4isvJsUIDg="
  },
  {
    "percorso": "assets/lezioni-en-a2-BWOhya-6.js",
    "impronta": "sha256-d/pfAGjosBs+coSyGovugrrVQNBt0nuaEfBLBR5sXHo="
  },
  {
    "percorso": "assets/lezioni-en-b1-Dp0mK3sC.js",
    "impronta": "sha256-hB3AQqlxmi5ruJBRrUYNa4GRtyxyip7oAnGeax4fD5I="
  },
  {
    "percorso": "assets/lezioni-en-b2-CDsLE13_.js",
    "impronta": "sha256-ZHXnay+l/2Cf7l7qDB1hp9cW9feCFZcc5fl+0OkM+9M="
  },
  {
    "percorso": "assets/lezioni-es-a1-DB98KCBC.js",
    "impronta": "sha256-cnAv9OEjhxjMTCWpj82jB5xe2Ak2d6YzY8ocBvRZW1g="
  },
  {
    "percorso": "assets/lezioni-es-a2-zOchElDj.js",
    "impronta": "sha256-eLfHQ3F5OXgVjejerbMW8Q7SXAQIlTO4DHDU2lSp/Ag="
  },
  {
    "percorso": "assets/lezioni-es-b1-BqYgc8vs.js",
    "impronta": "sha256-rSkgujijWLG9WMV3XHmNO4TSyvffSJxWF9ayQTGBalA="
  },
  {
    "percorso": "assets/lezioni-es-b2-CTqN0VpI.js",
    "impronta": "sha256-PPY+SDtUeJv59F/stJNmL6uxYJI5wMoZXf2MfdyCuTE="
  },
  {
    "percorso": "assets/lezioni-ja-a1-BLWUSS-U.js",
    "impronta": "sha256-bEXGDarV4Pv8kP7UPUDV+7dD+A2lruHyQmwJb9MJZa8="
  },
  {
    "percorso": "assets/lezioni-ja-a2-wQzWVjSD.js",
    "impronta": "sha256-maPujkBrjGjt3KlfteNH3wOgjnsvxUBop8ez/zHZz2k="
  },
  {
    "percorso": "assets/lezioni-ja-b1-DIvu_FxD.js",
    "impronta": "sha256-C3ctZXRZcwy9lTCFtj4Km5sEFORvHu6Qe2p/54W5fUw="
  },
  {
    "percorso": "assets/lezioni-ja-b2-BdY19Zlp.js",
    "impronta": "sha256-56ln2+I8tGFRoqKMMr1Sd11otobOOa++0hukzkusOc0="
  },
  {
    "percorso": "assets/oggi-DRPD1Toc.js",
    "impronta": "sha256-+p+sPO5zbzjdW0NTK+vKGZidsBKoLXAIkSmsYnYVPzM="
  },
  {
    "percorso": "assets/pacchetto-BLhVemQw.js",
    "impronta": "sha256-uciHaPnKD7Y+/iiHo+GH4gDRabfc1MKAh5WUiF6FeEA="
  },
  {
    "percorso": "assets/pacchetto-ByBDTIZy.js",
    "impronta": "sha256-tZL/j59Pk4UGdA77yMbJ9rjn+46f8TBTafm3nV4rLbQ="
  },
  {
    "percorso": "assets/pacchetto-DSYCqRkq.js",
    "impronta": "sha256-bMObJ1+cGdLTF8xdwt4WNtkvWculzOv94k6hVOsbQMQ="
  },
  {
    "percorso": "assets/pacchetto-Dvjihs2A.js",
    "impronta": "sha256-jCItPxL2Q3hqVMdUL/uEPPUKM7PAntYJSromSm6EEtQ="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B7prboPr.js",
    "impronta": "sha256-0wmOZX2bxtO/q2JKVv7VaioDemYdfGoyKqCu0jIfn9U="
  },
  {
    "percorso": "assets/schermate-BR1briV1.js",
    "impronta": "sha256-/Cgr84hNJ83wkLNvAvgGYOAbAXagsjYFJCXqEx+pK9g="
  },
  {
    "percorso": "assets/schermate-CLVqlMxa.js",
    "impronta": "sha256-nfHkszmlay0P83uOoo7zFodJs5CObUzLn0ENRM1Ru04="
  },
  {
    "percorso": "assets/schermate-D5cH7eFJ.js",
    "impronta": "sha256-GKiu66OzOjJLgq+aHm7+8J6PENjZiQg4lh+PPU1VFVw="
  },
  {
    "percorso": "assets/schermate-DNNNtxHx.js",
    "impronta": "sha256-R94o0NpY1EuuyeXpWtKNLvMo0WZebkl7raqNGaQ2ros="
  },
  {
    "percorso": "assets/schermate-DfWi2SgG.js",
    "impronta": "sha256-8IZKz3vv1uKqmVIHIAjI+YsQzBeilkgbLelGPuKPTJA="
  },
  {
    "percorso": "assets/schermate-cbFL2izG.js",
    "impronta": "sha256-w4dJWAqoMwja9g/xbkl8UjVp+l81/F5P1fDjZ/Io/6M="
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
    "impronta": "sha256-MVwnrMdPDI9PDUq2ae8I22pki3dz6jKCJRHaaC/uycI="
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
