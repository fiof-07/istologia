# Parziale di Istologia — sito di studio

Sito statico in italiano per ripassare il parziale di istologia.
Solo **HTML, CSS e JavaScript vanilla**: niente build, niente dipendenze, niente CDN, niente font esterni.

## Come avviarlo

**Opzione 1, la più semplice:** fai doppio clic su `index.html`. Il sito funziona anche aperto come `file://`.

**Opzione 2, con un piccolo server locale:**

```bash
python3 -m http.server 8000
```

Poi apri <http://localhost:8000> nel browser. Per fermare il server: `Ctrl + C`.

**Online e sul telefono, come app.** Il sito è pubblicato su <https://fiof-07.github.io/istologia/>. Per aggiungerlo alla schermata Home:
- iPhone (Safari): pulsante Condividi → "Aggiungi alla schermata Home";
- Android (Chrome): ⋮ → "Installa app" (oppure "Aggiungi a schermata Home").

Dopo la prima apertura funziona anche offline.

I progressi (quiz, flashcard, simulazioni) sono salvati nel browser (`localStorage`): ogni browser e ogni dispositivo ha i suoi. Se cambi browser o cancelli i dati di navigazione, riparti da zero.

## Struttura

```
index.html
css/style.css
js/app.js             router basato sull'hash e rendering delle pagine
js/componenti.js      trasforma i blocchi di contenuto in HTML
js/illustrazioni.js   window.ILLUSTRAZIONI = { id: "<svg>…</svg>" }
js/data/<id>.js       un file per argomento: window.SEZIONI.push({...})
js/pwa.js             manifest + service worker, solo via http(s) (con file:// non fa nulla)
manifest.webmanifest  dati dell'app installabile
sw.js                 service worker: elenca i file da tenere offline
assets/               favicon e icone dell'app
```

I dati si caricano con normali tag `<script>` (niente `fetch()` e niente moduli ES), così il sito funziona anche da `file://`.
**Per aggiungere un argomento** crea `js/data/<id>.js` e aggiungi il suo `<script>` in `index.html`, prima di `illustrazioni.js`. L'ordine dei tag è l'ordine delle sezioni. Aggiungi il file anche all'elenco `FILE` di `sw.js`.

**Dopo ogni modifica** ai file del sito aumenta `VERSIONE` in `sw.js` (per esempio `istologia-v2`), così chi ha installato l'app riceve la versione nuova.

## Rotte

| Indirizzo | Pagina |
|---|---|
| `#/home` | griglia degli argomenti e riquadro "I tuoi progressi" |
| `#/sezione/<id>` | appunti della sezione (`#/sezione/<id>/<ancora>` scorre fino a un titolo) |
| `#/quiz/<id>` | quiz della sezione (10 domande) |
| `#/ripasso` | simulazione d'esame (20 domande da tutti gli argomenti) |

## Schema dati di una sezione

```js
window.SEZIONI.push({
  id: "osseo",
  titolo: "Tessuto osseo",
  colore: "#c9a227",          // colore d'accento ("evidenziatore")
  emoji: "🏛️",
  descrizione: "…",           // facoltativa: testo breve della card in home (altrimenti usa intro)
  intro: "…",
  blocchi: [ /* vedi sotto */ ],
  quiz: [ { domanda: "…", opzioni: ["A", "B", "C", "D"], corretta: 0, spiegazione: "…", rif: "Le cellule dell'osso" } ],
  flashcard: [ { fronte: "…", retro: "…" } ]
});
```

`corretta` è l'indice (da 0) dell'opzione giusta: nei file dati la risposta giusta è sempre la prima (`corretta: 0`), tanto domande e opzioni vengono mescolate a ogni tentativo.
`rif` è il testo esatto di un blocco `titolo` della stessa sezione: serve al link "Rivedi l'argomento" sulle domande sbagliate.

### Tipi di blocco

| Blocco | Resa |
|---|---|
| `{tipo:"titolo", testo}` | titolo di paragrafo; compare anche nell'indice laterale |
| `{tipo:"testo", testo}` | paragrafo (accetta `<b>` ed `<em>`) |
| `{tipo:"lista", titolo?, voci:[…]}` | elenco puntato |
| `{tipo:"definizione", termine, testo}` | termine evidenziato come con un evidenziatore |
| `{tipo:"schema", radice, rami:[{nome, dettaglio?, figli?:[…]}]}` | mappa ad albero a frecce (diventa verticale sul telefono o se non entra in larghezza) |
| `{tipo:"confronto", colonne:[{titolo, voci:[…]}]}` | 2-3 colonne affiancate |
| `{tipo:"tabella", intestazioni:[…], righe:[[…]]}` | tabella (a schede sul telefono) |
| `{tipo:"ricorda", testo}` | box giallo "📌 Da ricordare" |
| `{tipo:"attenzione", testo}` | box arancione "⚠️ Attenzione all'esame" |
| `{tipo:"illustrazione", id, didascalia}` | SVG da `window.ILLUSTRAZIONI[id]`; se manca compare un riquadro segnaposto |

I testi sono inseriti come HTML: si possono usare `<b>`, `<em>`, `<br>` e simili.

## Illustrazioni

Le illustrazioni stanno in `js/illustrazioni.js`. Sono SVG disegnati in codice (niente immagini esterne) e funzionano offline.

- `window.ILLUSTRAZIONI[id]` contiene la stringa SVG; un blocco `{tipo:"illustrazione", id, didascalia}` la inserisce nella pagina.
- I colori usano variabili CSS (classi `.m-*` in `style.css`), quindi restano leggibili anche con il tema scuro.
- Le etichette compaiono una alla volta quando la figura entra nello schermo.
- Con un clic sulla figura, o sul pulsante "⤢ Ingrandisci", si apre una finestra ingrandita; si chiude con Esc o con un clic fuori.
- Parti interattive: sarcomero (Contrai / Rilassa), ossificazione (4 passi con Avanti / Indietro), potenziale d'azione (slider delle fasi).
- Parti animate: collagene, eritrocita, diapedesi, trasporto assonale, mielina, potenziale d'azione.

## Strumenti di ripasso

Ogni sezione ha **10 domande** e **12 flashcard**, scritte solo con i contenuti degli appunti.

- **Quiz** (`#/quiz/<id>`): una domanda alla volta con barra di avanzamento. Dopo ogni risposta c'è un feedback verde o rosso con la spiegazione. Alla fine compaiono il punteggio e l'elenco delle domande sbagliate, ognuna con la risposta giusta e il link "Rivedi l'argomento" al paragrafo degli appunti.
- **Flashcard**: il mazzo sta in fondo a ogni sezione (e nell'indice laterale). La carta si gira in 3D con un clic. "Lo so" la toglie dal mazzo; "Da ripassare" la rimette dopo 2 carte. Le carte da ripassare restano salvate e, alla visita successiva, sono le prime del mazzo.
- **Simulazione d'esame** (`#/ripasso`): 20 domande da tutti gli argomenti, almeno 2 per argomento più altre pescate a caso. Il timer di 20 minuti è facoltativo; allo scadere la prova viene consegnata da sola. Le risposte si scoprono solo alla consegna e fino ad allora si possono cambiare. Il riepilogo per argomento indica su cosa concentrarsi (sotto il 60%) e mostra le domande sbagliate.
- **Progressi** (home): ogni card e il riquadro "I tuoi progressi" mostrano il miglior punteggio nei quiz; il riquadro aggiunge le flashcard conosciute e l'ultima simulazione. Il pulsante "Azzera progressi" chiede una conferma (secondo clic) e cancella tutto tranne il tema.

Dati salvati nel `localStorage` (se il browser lo blocca, per esempio in navigazione privata, il sito funziona lo stesso ma non ricorda nulla):

| Chiave | Contenuto |
|---|---|
| `isto-quiz-<id>` | `{ migliore, totale, ultimo }` |
| `isto-flash-<id>` | `{ conosciute: [indici], ripassare: [indici] }` |
| `isto-sim` | ultima simulazione: `{ punti, totale, data, argomenti }` |
| `isto-tema` | `"chiaro"` o `"scuro"` |

## Altre funzioni

- Tema scuro con l'interruttore 🌙/☀️ (salvato nel `localStorage`).
- Animazioni leggere: comparsa dei blocchi durante lo scorrimento, card che si sollevano, schemi che si disegnano ramo per ramo, transizione fra le pagine.
- Se nel sistema è attiva l'opzione "riduci movimento" (`prefers-reduced-motion`), tutte le animazioni vengono disattivate.
