// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "bdd89ca8af62"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-Zzpy54A3.js",
    "impronta": "sha256-lvlYEeL5BUImtJzw4BrpOwvZ0SjfN8k9RwhuHsXTh7g="
  },
  {
    "percorso": "assets/DomandaTest-Bf241qxH.js",
    "impronta": "sha256-abohGMxJ5+JhqznIQVcXtz6t49PYC1MoppyHGozass4="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-DGMFBe5N.js",
    "impronta": "sha256-OpPHAbLO2Sv+Tklk+ed5jdKmJHYOpNNUZ41vyTxyUBA="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-CqENN67L.js",
    "impronta": "sha256-EKftoKI+HqlC/zN5MRLPSMgTxPsghRFPRQZmJ10XRMU="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-BNP_t3jA.js",
    "impronta": "sha256-6w5gRQXaypq+8s6ZaaGUT5GkUubFvp8JMGSITpNhEAk="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-DBK6Mjz-.js",
    "impronta": "sha256-MVP84ZkbomQKZiuizFAVe4I6CKcdy+nrBM8bpL/Ymh0="
  },
  {
    "percorso": "assets/categoria-3-DZrYfAnn.js",
    "impronta": "sha256-Pz2w+xrAUNcFWeuIr5Hhr9gxDneDap/wY/REcFJUxls="
  },
  {
    "percorso": "assets/categoria-4-B5EA9yZa.js",
    "impronta": "sha256-Nm7X1xoFe3dbYW1uSQ0nHF5TqHUekvjK0e9clIumTdo="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-Cw9vOUsF.js",
    "impronta": "sha256-Os1wWBBuANQis1piKFY4qknY6z2FFXV/q+hPVSnBj70="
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
    "percorso": "assets/index-DFq1WZjn.js",
    "impronta": "sha256-iyeNWRHxYsCKJjN7kU1mbhHf8o8HbU1Gz54MOpg88P0="
  },
  {
    "percorso": "assets/kanji-WTvvbb2X.js",
    "impronta": "sha256-KadvlkcWcV6u6BPSs2TbZboBf8mJLUGDpC7JJMU8UE4="
  },
  {
    "percorso": "assets/lezioni-attrezzi-BW-1Vhig.js",
    "impronta": "sha256-QlUXPV96tOi9Z2CJ9Xv2bN/oEk70+IKx6Qyd+DC73rI="
  },
  {
    "percorso": "assets/lezioni-de-a1-CGJHkAWw.js",
    "impronta": "sha256-VUjyVltL2SUVXT9m1PigarJ14IQp6c+YzoHMAR6KAGc="
  },
  {
    "percorso": "assets/lezioni-de-a2-DinHA3BB.js",
    "impronta": "sha256-2oF1YcBb/aae9C0OxLqYAGB8o146dnhLPXgVg/FEz6s="
  },
  {
    "percorso": "assets/lezioni-de-b1-BmGijY0s.js",
    "impronta": "sha256-58HO01X7a1drS/DoR0r1MwM5cSrwoE7of0q4utZfyww="
  },
  {
    "percorso": "assets/lezioni-de-b2-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-en-a1-CDmbf3IV.js",
    "impronta": "sha256-GHmva90jZGlvGS74UEMVzD+B8Z3O0r9/uK5dZxEo3ow="
  },
  {
    "percorso": "assets/lezioni-en-a2-Dhy2jFrr.js",
    "impronta": "sha256-pEgkV992kp48GbsAIesOBUX/237ae+AzOZN/9y5bnIM="
  },
  {
    "percorso": "assets/lezioni-en-b1-Cm_DSdeP.js",
    "impronta": "sha256-fBbEfNFwQd4NtfB/A0gJ2vXheAaD/FsQgPghilxk898="
  },
  {
    "percorso": "assets/lezioni-en-b2-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-es-a1-BzaofzIC.js",
    "impronta": "sha256-NyQJPkPDeprzwx6GmGtYzATgBqlFXPeLeB4LIsFfWV4="
  },
  {
    "percorso": "assets/lezioni-es-a2-DMq4ih_O.js",
    "impronta": "sha256-wp1+wy5FEh6dYLHHjgiVs0yeI3fcJTBvmiiTMWEZvU4="
  },
  {
    "percorso": "assets/lezioni-es-b1-Ca4lxv2j.js",
    "impronta": "sha256-aDWE4R+/XFfetoJKAuoreIwsU71Ytp4xWdlGv/S3R/8="
  },
  {
    "percorso": "assets/lezioni-es-b2-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/lezioni-ja-a1-6_PyxbsP.js",
    "impronta": "sha256-806XFqPXoENfbxoZjg59CnUT6u9gzEOCADH7zNUq9u4="
  },
  {
    "percorso": "assets/lezioni-ja-a2-BMyJebCg.js",
    "impronta": "sha256-SnFcXVv+Fcl2F5zJFF6NzSw1pMKY8xjC5YFeG2GirV4="
  },
  {
    "percorso": "assets/lezioni-ja-b1-D51pDqcj.js",
    "impronta": "sha256-gmBuhH9Spaqqtt6SXe5nik6TOF8Xe0DPzBc6Pb0p8ek="
  },
  {
    "percorso": "assets/lezioni-ja-b2-C0_kcFME.js",
    "impronta": "sha256-pnJR3j76FBkF721Krw6UdxvpPo1KcGWvwBmHFICp65o="
  },
  {
    "percorso": "assets/oggi-CAT9N1GO.js",
    "impronta": "sha256-JdjwuNtsDSFzeulz27/yXd2nYHdGqmmqLDK9lS2HrCA="
  },
  {
    "percorso": "assets/pacchetto-BICKRGFy.js",
    "impronta": "sha256-I2fGWNCtzcbF8HERaSov2vGZdODnJxDJiziio4BYZP0="
  },
  {
    "percorso": "assets/pacchetto-CM4Gwg9j.js",
    "impronta": "sha256-kN4gIsYg0beBqg/1oOO2DIqcfU1QbMicnl1GiqQ0f9Q="
  },
  {
    "percorso": "assets/pacchetto-DUFPIpSG.js",
    "impronta": "sha256-m0Z2QUShvLXFd8X7TE1LzhQRKGqT64OUZpetw9AMOX4="
  },
  {
    "percorso": "assets/pacchetto-TJeB6AV0.js",
    "impronta": "sha256-FlqaaiOxGsXssySfhT7gHQ0gEEbltL6+KWmRsYULgV8="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-3LEqhpsc.js",
    "impronta": "sha256-vD73ctgxbPCp/pgE5QyAdFQXfT46CjiAYRM5RomlQYc="
  },
  {
    "percorso": "assets/schermate-BWgRmXZw.js",
    "impronta": "sha256-ls+YKUJgtmmvd6Jh+f2XVAzA8fg0ZvWHzGJ9o4n7pGs="
  },
  {
    "percorso": "assets/schermate-CQN527Rs.js",
    "impronta": "sha256-P+4JyZzKZrhgBf8uW3IIcvD7+NqhGMYyQyKf2y5jJxs="
  },
  {
    "percorso": "assets/schermate-CZQIEgQg.js",
    "impronta": "sha256-lSFjy9INIwX267f9Efuwtkj5T+6fv00A4xh8JkGp9oU="
  },
  {
    "percorso": "assets/schermate-CkQca1B9.js",
    "impronta": "sha256-L97j7Dm2nPxDaA855xkwFKhS2/hid8VIdDfdzPzQyAg="
  },
  {
    "percorso": "assets/schermate-DHQ0MhDu.js",
    "impronta": "sha256-40RQqKyvOMXfaoYih13CcxxismeMBfTdpLLw4vTzqIs="
  },
  {
    "percorso": "assets/schermate-ULSgd45i.js",
    "impronta": "sha256-jfyYgXX1HdL5Wq27HKG7MXO8voU3dQ8U2eKCjeT9Wpc="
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
    "impronta": "sha256-TU9IFNkL6fzelS5vP+2D+PjkEfR3tf3ka7SqkMDEAAU="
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
