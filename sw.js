// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "188f0cc50cb5"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-cYGcr39Y.js",
    "impronta": "sha256-aixQkIUtFz/W6usCbwxLuPk6upn7nUtNAMTK+QkLZSY="
  },
  {
    "percorso": "assets/DomandaTest-C2Q_ox9o.js",
    "impronta": "sha256-nOV9jZWLm/Ei9eYH6Bb5nWya6URWT+gw9CatoDjVGq0="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-CTb8Tot9.js",
    "impronta": "sha256-xaB+lVHlvY5x5ReYXENbmWRw/mfuwnCliyrxob82oTQ="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-BPCrZdCv.js",
    "impronta": "sha256-kM280Z5AJUKLyO5FMfusTPIINu6vxLW4vqsvvrz3/Aw="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-Cfcl4S2r.js",
    "impronta": "sha256-Z/CrReif9xD/BgQUWSOkO7Wpn1S/BydEAIEmXycfvHI="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-jOxxBx85.js",
    "impronta": "sha256-ib8UpF9BlAT5/HTCS7+UALSCuNfrrbrD6aBI3yOZgNE="
  },
  {
    "percorso": "assets/categoria-3-BANkES7e.js",
    "impronta": "sha256-KIEUGyxZevoq0FRPHpm2delrccmjR6eqGo6C4h7C0CY="
  },
  {
    "percorso": "assets/categoria-4-Ch8WLoe2.js",
    "impronta": "sha256-rBEBaSRp87mDSFTAfwUU774q6B+axTdc6zx+TuHrmc8="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-2WkQ-Efw.js",
    "impronta": "sha256-zwVcvKbN9iiCopUg4nzIpUPvRy+Fr3b+UvVwjHwJUdY="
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
    "percorso": "assets/index-t7HcoWSd.js",
    "impronta": "sha256-CdG6GCSPbIpUYtm6/tlXEeu/rRoyPuzYcBel0pao79I="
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
    "percorso": "assets/lezioni-de-c1-B1Ln7uU4.js",
    "impronta": "sha256-KHnoyVdIbt9kaVDzE5xPfkICJXBnSXOibIYp7kwKlBw="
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
    "percorso": "assets/lezioni-en-c1-bsUwKhT-.js",
    "impronta": "sha256-/ZCaaSQcjUANdqQz4+n6NjgQrWFg/jKwPuGUGKquAQA="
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
    "percorso": "assets/lezioni-es-c1-DxnxCUIg.js",
    "impronta": "sha256-vxyKumWNlZvjGE8Sv23gCQrjNmBi6WFTzxlmoiXaABM="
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
    "percorso": "assets/lezioni-ja-c1-DIg-WS2w.js",
    "impronta": "sha256-GM80gjqN/D6nIhJf8wYQ/vfVB7q+S9iqz2ThQ0VduMQ="
  },
  {
    "percorso": "assets/oggi-bMxbaq8U.js",
    "impronta": "sha256-z0H9qsfCJlqcr5ZPMmhZK5MiuGgQYZzvViZ9HTkavbQ="
  },
  {
    "percorso": "assets/pacchetto-BAAS_8aU.js",
    "impronta": "sha256-J0ZHsoaKHAC20tidypG5dOFTLLS5Rp5oB/yJW0i9ACA="
  },
  {
    "percorso": "assets/pacchetto-CQQjEXG9.js",
    "impronta": "sha256-DndIWqm0F7IPwp2De2n0zWcxZuPdooQGm9TdqzeyUOQ="
  },
  {
    "percorso": "assets/pacchetto-CTQKuFRm.js",
    "impronta": "sha256-mUQYpQS4zzOzBFLQN3FJvst8vmjHkoSyIzi8sp9VuA0="
  },
  {
    "percorso": "assets/pacchetto-Ccqd5G0e.js",
    "impronta": "sha256-FczmAHoTcnpz7JckO+djXomdV1/keBZQQ69DmTbOzzY="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BSGkqQFD.js",
    "impronta": "sha256-tMyg6QrXSVrFtWzGYDdCz6pcY9QNeoaMjC6w+XVJPBY="
  },
  {
    "percorso": "assets/schermate-BTxE-1HN.js",
    "impronta": "sha256-pi1rdmldL/veXJlfAVnb3GZ9VkboD1p0c1iqfYJk0Ho="
  },
  {
    "percorso": "assets/schermate-BWxab1vu.js",
    "impronta": "sha256-PvjlFza3vm1iFGCikhPR3eltJC8rGP4YZWtzT2+kJ0Y="
  },
  {
    "percorso": "assets/schermate-CjInlcud.js",
    "impronta": "sha256-vDycpqKgsKPfyNHVv5J4BQC8h9X0n5KzrlINJw4QVOY="
  },
  {
    "percorso": "assets/schermate-DQJisE9l.js",
    "impronta": "sha256-TM2SAaIvVKRpO9IxM7PEiZ1SikJuyDCnKaj36UW9IPs="
  },
  {
    "percorso": "assets/schermate-DkQp9-MH.js",
    "impronta": "sha256-TaUdypXRjHav4mO9RnWxMA56pxabgimh5CFwBXYjsDQ="
  },
  {
    "percorso": "assets/schermate-Dkr1FyNH.js",
    "impronta": "sha256-Td+2QdUSwlq6cxjwIvQqxTs6x72etbVNu0QVZ+SF+gk="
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
    "impronta": "sha256-rDz8YiCoqxB+D2E3hz0zBDNE7l/i5fbqB9WBX/wrlic="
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
