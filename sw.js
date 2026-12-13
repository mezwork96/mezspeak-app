// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "e41b2dbf54aa"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-DigCfY0C.js",
    "impronta": "sha256-QvBRC7fl54gcWecFASHGMJoCI1WPHcdvOVnErLyFuX8="
  },
  {
    "percorso": "assets/DomandaTest-DqRQTo7E.js",
    "impronta": "sha256-vDRBHlPmowoMqTsE49hqzwp0q3zIsfkLeH0BoGPcY/Q="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-Cukc-zf9.js",
    "impronta": "sha256-S2DRbkRsh7MoSMVMql1CiVnXgLbhIn6UfAj8H6Uxo6U="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-DQwpx1Ez.js",
    "impronta": "sha256-KmJ4GKlBqr17mpCF6NZ8rOU8pIqzP/mRuE/I6gj92QQ="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-DwuXrK4_.js",
    "impronta": "sha256-xqkRSl0VPyxVW/FOacVPey9KgpIIqrqN9FtpAZfvLT0="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CMX8CRWk.js",
    "impronta": "sha256-zS8BmCcBWxljjuMw2rmEI+bd24gtNMEAwgP4ye5w4P4="
  },
  {
    "percorso": "assets/categoria-3-CL7ugtat.js",
    "impronta": "sha256-guHEupmYKpu8nfzXOhvgfyYEJPrw0MQcfE4v3ebW1cE="
  },
  {
    "percorso": "assets/categoria-4-CQXYV7qs.js",
    "impronta": "sha256-KjsVozMIifHARknbln73GQtAxwoBepWxgZ+2McjjNK0="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-lECeq0HA.js",
    "impronta": "sha256-6CZl7s1hhDdo1YNvU9dlNkSSsxnMvnWVhplP3nnC7O0="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/index-Bhg6QAEv.js",
    "impronta": "sha256-2xsI3vTfCHZLoy9lrhcgMugx29f8IPP5leAgFki4VcY="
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
    "percorso": "assets/lezioni-de-c1-BD6umzmj.js",
    "impronta": "sha256-vQUvDdT6ZqJX1BOhy8PDYZr36TiaTUO3XyCQp1vs8PU="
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
    "percorso": "assets/lezioni-en-c1-dPiestjn.js",
    "impronta": "sha256-jbXbrgG0AbYY6hBnH3sFBLlPM70CJzYeYObClJ38Gic="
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
    "percorso": "assets/lezioni-es-c1-ai89Minh.js",
    "impronta": "sha256-bfClUyqeQ8CEyWzvjwUEMyqbqfzhxywy3Dt2SN08+V4="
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
    "percorso": "assets/lezioni-ja-c1-7dLqjhAr.js",
    "impronta": "sha256-KAnj844UEPPWGRYU9bv8Avq4TYWc9QyC5klpmE/U5u0="
  },
  {
    "percorso": "assets/oggi-X6rTFvup.js",
    "impronta": "sha256-YPOgJnlOtt250+EKsH2+/+/99ltPMfvOJ0OA/n51FI0="
  },
  {
    "percorso": "assets/pacchetto-B-N6o5Xi.js",
    "impronta": "sha256-CnbhBcD7Ix3LFhmAAilZJowbJjW4WrX3w13pn9fXogk="
  },
  {
    "percorso": "assets/pacchetto-CuJSw_xO.js",
    "impronta": "sha256-QnBkOxOxIWRNEul1C3pJQV0EM8C3lTY2/0pbApWZzPM="
  },
  {
    "percorso": "assets/pacchetto-DJAFAYRb.js",
    "impronta": "sha256-BF+0zmCMaM/SGEiUEHhnpw0LAztvIBGPwnEKCBLVo6A="
  },
  {
    "percorso": "assets/pacchetto-ibN5rjEM.js",
    "impronta": "sha256-0ttxFjxEm+KYNbHZnXIaBZO99+KGHFK4WKIjEzbTN3s="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B3WCGb61.js",
    "impronta": "sha256-mKE7go93dOwgL12zvzqehI01wRxV5T7KGLJ4d1uFg30="
  },
  {
    "percorso": "assets/schermate-CGkvCq8h.js",
    "impronta": "sha256-QVvUKqn8L9SvAP/RVR1YQ3rZQDZ3IgRkk6HLuOC7L+s="
  },
  {
    "percorso": "assets/schermate-CJylz_Xo.js",
    "impronta": "sha256-4GUNTaxJ5ehDxmd/cJ8gkyGtCKpH3OBbauR4lV7F3z4="
  },
  {
    "percorso": "assets/schermate-CRbI-LN3.js",
    "impronta": "sha256-4+l2e0SW+Z7ulhvVin7VfR/uyXeAkBj0vUvuOOEf1Eg="
  },
  {
    "percorso": "assets/schermate-Y0zEFFlH.js",
    "impronta": "sha256-3GASjhwDjr/BkrrS/V8vFihLarupCxrFtuRMHSE4uEg="
  },
  {
    "percorso": "assets/schermate-mckYbqei.js",
    "impronta": "sha256-asHVPWgRktLQVkc6C2unD0uQsIALTS23q5ibPHwcS/E="
  },
  {
    "percorso": "assets/schermate-xNDskh_l.js",
    "impronta": "sha256-MQXeQxMlCSgJNYorXolNMEJCbLqh235liWDS9MPpgN0="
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
    "impronta": "sha256-+GBUuywq+XMrqnU+3PheYtK9JQfgDtwzL+jdm6N8b90="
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
