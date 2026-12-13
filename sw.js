// Il service worker di MezSpeak: conserva una copia dell'app per usarla senza internet.
// Questo è il modello: durante la build, pwa/plugin.ts riempie VERSIONE e FILE e crea sw.js.
//
// ATTENZIONE: lo stesso indirizzo può ospitare altre app. Qui si toccano solo le richieste
// dentro la cartella di MezSpeak e solo le cache con il suo prefisso.

const VERSIONE = "90719f0a2baa"
/** @type {{ percorso: string, impronta: string }[]} */
const FILE = [
  {
    "percorso": "assets/AvvisoVoce-vai8yJzy.js",
    "impronta": "sha256-LPwVNrTmllqiafZ2pmNvn3TQkv6Uam53EDSYC/yFeH0="
  },
  {
    "percorso": "assets/DomandaTest-CaM6NhNB.js",
    "impronta": "sha256-SoO4CcOPuHUyqu82Ref5sM7QPD2uzrX00L05fEWDOas="
  },
  {
    "percorso": "assets/Pulsante-ClFkgPlg.js",
    "impronta": "sha256-DzWv3UVlnpeg3bPny0L5Ts+xAzUKvSahqfRcZKDcWIA="
  },
  {
    "percorso": "assets/RipassoItaliano-B6-f30mM.js",
    "impronta": "sha256-XYiDQ+4tRvX4rGI7gqourQApB+dL9C2aIn57x2n7xWc="
  },
  {
    "percorso": "assets/SchedaTest-CWYeLtAA.js",
    "impronta": "sha256-jQ9uwozb11XWEYnktXrOotn+levvHOSwOWkqtGWWfuk="
  },
  {
    "percorso": "assets/ScopriSpagnolo-B30RVZ2t.js",
    "impronta": "sha256-DOZffK9pa5z1ekjJX7gL1uDBmFA1CusuqiuBmPGVt+E="
  },
  {
    "percorso": "assets/Selettore-gLXrn1fy.js",
    "impronta": "sha256-ef4/EKimgPMZxoRr5q+DenT77KMACAB8jTo6mKhqjIk="
  },
  {
    "percorso": "assets/VerbiOggi-Bs2WmTNl.js",
    "impronta": "sha256-qo1JjPnQiS7ThylTBnnQ8J5XCWVTpU6lPtlvaHF/jl0="
  },
  {
    "percorso": "assets/blocco-05-BkhuOHdU.js",
    "impronta": "sha256-BzPlvgEWVHqMUV/+VbyxZYacXtTg9IkHs5Pxxzh52hg="
  },
  {
    "percorso": "assets/categoria-2-CqLNLqNp.js",
    "impronta": "sha256-7e4E/7qKZbs1w7hi31ss82vDxhu2swKMU5qfM/f/7ho="
  },
  {
    "percorso": "assets/categoria-3-CZQ9z7BC.js",
    "impronta": "sha256-mMNUglEsk8OONmtZe+v9ic+xnHCep7L8mjj3/h6CXC8="
  },
  {
    "percorso": "assets/categoria-4-DEvOgbKo.js",
    "impronta": "sha256-jt5iVmBl2fzOpzEKOruWhaUkP0qmysgVqwdRQkkQCrs="
  },
  {
    "percorso": "assets/coniuga-italiano-BH_4VMrL.js",
    "impronta": "sha256-P1CzuPKXUzqwxxYZaGVjjkdPkv6tysmvhuGx1xmsPRQ="
  },
  {
    "percorso": "assets/costruisci-C36F6EBQ.js",
    "impronta": "sha256-y65YsaOdFwZtfe0jk8JG1rd3TIEcKvPudx1QprKw9B8="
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
    "percorso": "assets/index-DXzjFX8d.js",
    "impronta": "sha256-IyNz6xnAadaBspVyz0/ygPDGB1fre9Q9HrSJCjgrlWI="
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
    "percorso": "assets/lezioni-de-c1-CDb0ClI2.js",
    "impronta": "sha256-1xgWEWPLmjtgWbaIdzCjbURxu/HCzA4wYq7+wnhpxhY="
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
    "percorso": "assets/lezioni-en-c1-DVEGes8C.js",
    "impronta": "sha256-Q9ne9S1fEshyMckMH8kxpkFWK5V5c94eRFy2n85Tl+w="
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
    "percorso": "assets/lezioni-es-c1-adJ8a4Hy.js",
    "impronta": "sha256-AuH/IqreDKJe/+t9tugNfp4n1jxkQfjbhj5vllkMYrc="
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
    "percorso": "assets/lezioni-ja-c1-8E9GSVa9.js",
    "impronta": "sha256-sKx/KrRSdTxCFxjylinex65bU+3QUC8p3xJfxaYEEws="
  },
  {
    "percorso": "assets/oggi-xBG3LPMR.js",
    "impronta": "sha256-S1+rruvwTr/FhtHDk6pIvvak70m4QyMY74KZDHVbM58="
  },
  {
    "percorso": "assets/pacchetto-CNNl9K1S.js",
    "impronta": "sha256-PpSHIRNXsGLLSXA78sLxOrbHndpSbWqhwrhf6oBZDM0="
  },
  {
    "percorso": "assets/pacchetto-DUN2w3b2.js",
    "impronta": "sha256-hB1Z72aD8zxgl9o1QCkAHs0dDd+R4oavTdge+2oajZ4="
  },
  {
    "percorso": "assets/pacchetto-bc9iJ0A1.js",
    "impronta": "sha256-gVrKPxpizVnhT69EavYMxPpEnWcoH/yT3vonSxG9aJk="
  },
  {
    "percorso": "assets/pacchetto-zKi_cRuP.js",
    "impronta": "sha256-/9ruHL2bI6239WOu7gPi4Z4Rs5zuUVjOCXvDFj5ss2A="
  },
  {
    "percorso": "assets/ricerca-italiano-CPsqzasq.js",
    "impronta": "sha256-p5Z4fvaHqaWpiFMky73ZGplipdW9GGonuHqVwlrUFeM="
  },
  {
    "percorso": "assets/schermate-BeqXAMhB.js",
    "impronta": "sha256-xTlkmj2efTQgHJAPEZ4ybyNfJOnNS9Mlwqsc60hc8oo="
  },
  {
    "percorso": "assets/schermate-BhFUMeGp.js",
    "impronta": "sha256-OqOau6yHRK9X05qibZkuvOuO5+ItiS50Uu5gnzqMMlk="
  },
  {
    "percorso": "assets/schermate-CEnLHAbx.js",
    "impronta": "sha256-zB4lIhvxKOgRgRgScDJT8OfjKW4Tkax6ndJfA2WTKNg="
  },
  {
    "percorso": "assets/schermate-DVr53Fnp.js",
    "impronta": "sha256-9X/PjeeYidBriq+XOwAYR2tQA1RtkTeu7CyQ55ktMLc="
  },
  {
    "percorso": "assets/schermate-GDMNhv4L.js",
    "impronta": "sha256-eseiOar7tA8xJ3z3Ax562a+48x2QFd9MqZJMgyvRYYw="
  },
  {
    "percorso": "assets/schermate-hzxtQeZs.js",
    "impronta": "sha256-fW89qOydzbJTCtYkd/s0jSqk8PCCpoyadLwtrFM/3fs="
  },
  {
    "percorso": "assets/schermate-ygmdaPON.js",
    "impronta": "sha256-Cn4XXgwsY/2TWIy+QrckeK2P0Drq5h7wrcKceZyrTe8="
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
    "impronta": "sha256-tLOMVMkB+PufOjPQ1pNkZUxCxZmPrvJLpzKK0D3HMHk="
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
