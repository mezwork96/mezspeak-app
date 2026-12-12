// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "dcd1cc851934"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-De9xyfXy.js",
    "impronta": "sha256-BuKGTa8H/s07CHu1rYsy9lrWGXJJWjG0HvofBJk9KRA="
  },
  {
    "percorso": "assets/DomandaTest-BKzT51wN.js",
    "impronta": "sha256-jusrHNKgjByhY/IuNoVbtix3wNWYN9hq6UkfLhHzCWs="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-BFc4Lx9L.js",
    "impronta": "sha256-R5rd3xQzF+ABjg1jUo2QyXygmX9823A169/7TVQfUMI="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-VNjuU_Ec.js",
    "impronta": "sha256-dLFtpVzKwKPIJVMwnjHMXyOqKHsOV9W1X1SgALI3sXs="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-Dlb34N7F.js",
    "impronta": "sha256-grx1QnXGO7siMX+fAiTb/wuHPptBp+iqOvJ6YTdghdA="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CB6AvlAt.js",
    "impronta": "sha256-CBKfQfpYanCdb5JZU9Gpn0BuQiqXoFhMMpBGpXN1a6I="
  },
  {
    "percorso": "assets/categoria-3-DxCPoeB9.js",
    "impronta": "sha256-2PNWLS4tJVwG5DFTAyPIoBB/lTW3JRAP5Us/GNKdPns="
  },
  {
    "percorso": "assets/categoria-4-D_nQpJBb.js",
    "impronta": "sha256-+0whCvinkfpMxydbjWMXfjvJkbkFm45yU9zl2JKFrVA="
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
    "percorso": "assets/costruisci-B0T4PMCk.js",
    "impronta": "sha256-VoWeeNK/9DvIrKemxLTmuWIrulouvMXlPImJoKmtJfA="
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
    "percorso": "assets/index-CWk73ZuI.js",
    "impronta": "sha256-T0yVB5d7d/3XjVl6Ioa2Vr6M3qH7JNPqRXHJ7IL45tg="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/oggi-CWcOv9OM.js",
    "impronta": "sha256-Cq4D8/46GuWQcdDio0bxfSBGv2+NOX8qYGxUrV6r4VU="
  },
  {
    "percorso": "assets/pacchetto-BF_XdDhW.js",
    "impronta": "sha256-rtwfcPEfsbVI3ML9bDBG8bpQ8F4EsCy+6Q7bk+9Q3bs="
  },
  {
    "percorso": "assets/pacchetto-CD2znUAb.js",
    "impronta": "sha256-7Xh2fW25AjhsXavC/ifbKCLN8bbS7JpZ8WfAxdsm3C8="
  },
  {
    "percorso": "assets/pacchetto-CQrZjKCx.js",
    "impronta": "sha256-PV7KgVcsc3z+hvkLmzvgk7AWftz2Y7+v9Eqj0O77eL8="
  },
  {
    "percorso": "assets/pacchetto-DMJZLFYJ.js",
    "impronta": "sha256-gbYF5VooLCs9FKOlCcTj02RGWXDJNTsb1+Va0haB/4s="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-B0-4PrdW.js",
    "impronta": "sha256-nhSkQttGwI6wScBpbmAQvMef6eyrKP/+L+aUMf5Bj3g="
  },
  {
    "percorso": "assets/schermate-BN3_KTOq.js",
    "impronta": "sha256-k9TcnkkCBcF6vpYIOjDVpKz1Z6dmOUetYPcjKzQkQ7E="
  },
  {
    "percorso": "assets/schermate-BaTTlYL8.js",
    "impronta": "sha256-XVTO0WI07EWBykAcNalM09iFF0jAtZOcdjyblcSI77s="
  },
  {
    "percorso": "assets/schermate-CQt0I1QM.js",
    "impronta": "sha256-6BhW1Vp1JORYBL4FiUsloyN6islrEjPoDnACGNAuYkM="
  },
  {
    "percorso": "assets/schermate-DLctrY9u.js",
    "impronta": "sha256-qcHPS4wDn5+JhqAbtNEMFw75+lBTchyhKkyIkSfLU20="
  },
  {
    "percorso": "assets/schermate-DVMoiBIq.js",
    "impronta": "sha256-//zG0056jTQUAIU6MEDhoGhj1+zT9fLxY8g9Vfh6/ak="
  },
  {
    "percorso": "assets/schermate-aDVn30VX.js",
    "impronta": "sha256-jm1SkaqQi6At0I4C1CtsSGNeSQvkV1iFa6XKwZ7bOE4="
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
    "impronta": "sha256-U40oG2vDU3rJE7L4eRVpzxJtK8odCcG0lAkqhyrnZ0o="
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
