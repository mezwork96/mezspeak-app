// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "968911740716"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-dZHHaogR.js",
    "impronta": "sha256-1c6fHR0QeBYIkPCQMLZMD9Rc7pHH1443fZzQIxNsJRI="
  },
  {
    "percorso": "assets/DomandaTest-eL6VK5ep.js",
    "impronta": "sha256-TREzJ596PWyv63I4lyLJl0GOq8r6XC2War39ooRXkcs="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-1GFX5NEE.js",
    "impronta": "sha256-Dewdsds5/mfGNrEI0eLGtUbAm6R8Ti+mShTf8ufPXpM="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-M4270OsH.js",
    "impronta": "sha256-sW3GuqgZhyjW/JNpHLjsOH/7hnLxEc30Ir4eWxAG6sI="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/TestoMarcato-Dy5nrn45.js",
    "impronta": "sha256-iukHDrVeGOmvORmVOt0yCds2SRihIRF2nnnM0Mw4LpU="
  },
  {
    "percorso": "assets/VerbiOggi-BxjoaP8F.js",
    "impronta": "sha256-4mnlnj92SyZRYc9VoDzHQxYldgoMybBL/e6XciUmtDk="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CJ8IW5wn.js",
    "impronta": "sha256-CWmDvk7WDx9rVTQjgFWLVoa8UHUSGn5gL2TpXKkfXGI="
  },
  {
    "percorso": "assets/categoria-3-DGSxHiZK.js",
    "impronta": "sha256-rw3QJRsMgPJnNA0JncbFKuSzHGu1iMhYH9m7SuznaHs="
  },
  {
    "percorso": "assets/categoria-4-CSkNLFRB.js",
    "impronta": "sha256-GP1Rufh566PrICJeCEH6htDJoDNQ9TM0swWpJlGDX4E="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-C9z6NXx8.js",
    "impronta": "sha256-+jo2xy0LFz6PTP9zqi3PRu8BwtQLYKH6lb9kAq8YO6U="
  },
  {
    "percorso": "assets/de-BUwf2sI3.js",
    "impronta": "sha256-kJNEhRCZiBwwHuYBjk6DIPXsPH1YTYBczKb5V/QMl98="
  },
  {
    "percorso": "assets/de-Cu_KPbxd.js",
    "impronta": "sha256-3w7/ZQFp1Wlys6uRwgK+8RKLvx1rTmEziZa/B7w47iE="
  },
  {
    "percorso": "assets/de-yXcseZeK.js",
    "impronta": "sha256-kptM43AZTpGgltPSgn3AkIHWtjZVY9IICHFCuNzXGtk="
  },
  {
    "percorso": "assets/elenco-verbi-C8RxIQ_w.js",
    "impronta": "sha256-Y5U0mxw22B2mUJ3YKS2fDz1kZ4FmbIW5D9fvMpdh4PY="
  },
  {
    "percorso": "assets/en-BhmFkQDU.js",
    "impronta": "sha256-RRFEx5QIJ1ttTCMad/CTkHuermUAw8mxgowx/p77yIc="
  },
  {
    "percorso": "assets/en-D9dU-Q89.js",
    "impronta": "sha256-HKrOUo1fTVsqDSvG84vo5/JOno5JxY7G9y7S4WGdPgg="
  },
  {
    "percorso": "assets/en-DunAA4qb.js",
    "impronta": "sha256-hVw5cHFo1TSyGFqWs7wbbie/bITvGOFBCDt92FtGh6k="
  },
  {
    "percorso": "assets/es-BeZoCj8W.js",
    "impronta": "sha256-tBokelXb9XZChROb4iThziVhPOX0ma4jzfgJjg9ifDM="
  },
  {
    "percorso": "assets/es-CiJi1kW6.js",
    "impronta": "sha256-i11bW5ptOv6iVaCHDmnVFwqzg4T+XVjfObQqyXWAYWU="
  },
  {
    "percorso": "assets/es-DEANDWjW.js",
    "impronta": "sha256-YaNsbZEr/2F6G3kr/D08vFV9DPYaMF3BSwpZ4BZWITg="
  },
  {
    "percorso": "assets/giapponese-BkJCuiGQ.js",
    "impronta": "sha256-m8FQE1uPvvBdLfBbkrptQKsnWZ71OHghInUX+VONJgg="
  },
  {
    "percorso": "assets/giorni-D5RLqaJY.js",
    "impronta": "sha256-AY8J87lCUUKL+s+lZ9ytJOKLGJyUmiTpifgsT3iGcZw="
  },
  {
    "percorso": "assets/index-CKLUNprE.css",
    "impronta": "sha256-cammSF1wFOMpeGa7bjwFUoX5c+cut+UBXE/Ks0L54M0="
  },
  {
    "percorso": "assets/index-CgN_xvCV.js",
    "impronta": "sha256-rX3JGpIdwIglDr8aJmwOKMb4QliE1d4FxiYkPko1iS0="
  },
  {
    "percorso": "assets/ja-BpK76dhY.js",
    "impronta": "sha256-0GKtZVr3wpYXCmGnayQQD0bfX2TFyP1B/jHkswgzbvU="
  },
  {
    "percorso": "assets/ja-CADyldpj.js",
    "impronta": "sha256-dQBX4QPCkr6/hzq8CX5Fmg5wUDjj0+rZMsgcDbuLCJk="
  },
  {
    "percorso": "assets/ja-jFMyFMfw.js",
    "impronta": "sha256-TaLMlTe00yss0tl+CZkGrrUURuQXHJ+ra2RMdV52ZCE="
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
    "percorso": "assets/lezioni-ja-c1-BGQe9Kba.js",
    "impronta": "sha256-7Zz5y4cPSiQtRJ9osPdJHkBJec6dDWD3iX4eVZKMoJs="
  },
  {
    "percorso": "assets/oggi-xmkxdDDr.js",
    "impronta": "sha256-G+KlwmJk1ZMtOs2CYO+e9KxGjcbtu8nCC5XSvagYI28="
  },
  {
    "percorso": "assets/ordine-opzioni-g5oH2pb_.js",
    "impronta": "sha256-U1iRFKqMaCOJlNSNKOuprXQTGc1xkeDMPvsBOeL3Y3Y="
  },
  {
    "percorso": "assets/pacchetto-8VKSGO7z.js",
    "impronta": "sha256-nUWJknYmwUX4sIYCBRXDOKhTKgl5zOxe2UxJMxBTHMk="
  },
  {
    "percorso": "assets/pacchetto-Bq88sLcr.js",
    "impronta": "sha256-lOStvdxizN9yYdFF51umbkf/ikx9artyuKB7dMS0MKI="
  },
  {
    "percorso": "assets/pacchetto-DPOzyl1I.js",
    "impronta": "sha256-Afc1hnwmLB3se8US/y8lU/ge0PA9DAfnh4pHAGg6Jvk="
  },
  {
    "percorso": "assets/pacchetto-ReK8QZ22.js",
    "impronta": "sha256-konUSGp7sYQnJSXL9bsqtyP2OEFW+Pqii6GwHPmWf3s="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/risposte-scritte-CDHCQ-_r.js",
    "impronta": "sha256-PuKv7u/tvNsmISbCW5jKXaa8/P7hzcnXrVpUGn9THv4="
  },
  {
    "percorso": "assets/salvataggio-BsUFDWp4.js",
    "impronta": "sha256-bMhRhi7p9uVQpF6WkESy/RrBl95NIiCwZDz/Y2lHcno="
  },
  {
    "percorso": "assets/schermate-B42KLn8K.js",
    "impronta": "sha256-GljKZon87r7JrZvIv1d92l3y/bsOBzFWpJVqbhcLOpM="
  },
  {
    "percorso": "assets/schermate-CRyOS-sz.js",
    "impronta": "sha256-4pvfrEZonol+76DXU0/WBEa3mQybWXOCjtrY4QO1avA="
  },
  {
    "percorso": "assets/schermate-Cxe7siP-.js",
    "impronta": "sha256-bVxfXzn8GliPxZH7P/wAotL5g3wUIZcj3B6L4zeYwnc="
  },
  {
    "percorso": "assets/schermate-DdodDOq0.js",
    "impronta": "sha256-XeADf6da0LOXIABpk6nt4kfWfRW2s0cniprKC+1cVgs="
  },
  {
    "percorso": "assets/schermate-Dh82kDE7.js",
    "impronta": "sha256-u15XJptqMSbSjs5yHQV5cdk4x4tdSodNEFiRcectDzs="
  },
  {
    "percorso": "assets/schermate-Dijzp_kA.js",
    "impronta": "sha256-zR5QK6WMTEa3hUtFnW/6B/JOPeDnzVtpkWH/TGEu8NA="
  },
  {
    "percorso": "assets/schermate-Dw9Yentx.js",
    "impronta": "sha256-+AUSEVVPe2L+9YKskXZ6pCdaTgmHG3BZiTmnvlxcAUA="
  },
  {
    "percorso": "assets/schermate-Suwsq-Q5.js",
    "impronta": "sha256-sqb/h0/jVLCd3qGjmlF+UA1eTBd38/GoJHs98VpnlTs="
  },
  {
    "percorso": "assets/schermate-jCUUAryo.js",
    "impronta": "sha256-iaxmTgG33hq5aoYjPqH8ihN0mR/yOSr5mwpstq9IcZw="
  },
  {
    "percorso": "assets/schermate-uxlnhmD1.js",
    "impronta": "sha256-w44jXcsvyppZqAfCV+HGIl1n0o+FzcYGtVctDGz5fLc="
  },
  {
    "percorso": "assets/sessione-DPpFJp87.js",
    "impronta": "sha256-VF95xs5B6KZ0+fs2QS8I9FyMcjw2F8uDO1lVcMGM37A="
  },
  {
    "percorso": "assets/tedesco-confronto-Cc89neaM.js",
    "impronta": "sha256-g5WXGEQC2cUi2aXNMjuMJ4Ed+LiaNap8PDut3O8wEM8="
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
    "impronta": "sha256-t3NLb6M91lYUSmfcfigoKZCoPa0fQpdyUuqXuF7Rjgw="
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
