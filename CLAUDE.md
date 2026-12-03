# Parziale di Istologia — sito di studio

Sito statico per preparare il parziale di Istologia. Fonte dei contenuti: gli appunti della studentessa già corretti dal professore (sono già tutti dentro `js/data/`).

## Come si apre
- Doppio clic su `index.html` (protocollo `file://`), oppure
- `python3 -m http.server 8000` nella cartella del progetto → http://localhost:8000
- Online: https://fiof-07.github.io/istologia/ (installabile come app, funziona offline)

## Vincoli tecnici (non negoziabili)
- Solo HTML, CSS e JavaScript vanilla. Niente framework, npm, build, CDN o font esterni (stack di font di sistema).
- Niente `fetch` e niente moduli ES: gli script si caricano con `<script src>` classici, in ordine, da `index.html`.
- I dati stanno in `js/data/<id>.js` e si registrano con `window.SEZIONI.push({...})`.
- `localStorage` sempre dentro try/catch (chiavi `isto-quiz-<id>`, `isto-flash-<id>`, `isto-sim`, `isto-tema`).

## Struttura
```
index.html               barra in alto, <main id="contenuto">, script in ordine
css/style.css            stile "quaderno ordinato", tema scuro (data-tema="scuro"), illustrazioni, responsive
js/data/<id>.js          connettivo, adiposo, cartilagineo, osseo, osteogenesi, sangue, muscolare, nervoso
js/illustrazioni.js      window.ILLUSTRAZIONI[id] = stringa SVG + animazioni/controlli + finestra ingrandita
js/componenti.js         renderer dei blocchi (titolo, testo, lista, definizione, schema, confronto, tabella, ricorda, attenzione, illustrazione)
js/app.js                router a hash: #/home, #/sezione/<id>[/<ancora>], #/quiz/<id>, #/ripasso (simulazione d'esame)
js/pwa.js                manifest + service worker, solo via http(s)
manifest.webmanifest, sw.js, assets/   app installabile e icone
```
Schema di una sezione, tipi di blocco e formato di quiz/flashcard: vedi `README.md`.
Ogni domanda ha `rif` = testo esatto di un blocco `titolo` della stessa sezione (link "Rivedi l'argomento").
Per aggiungere un argomento: crea `js/data/<id>.js`, aggiungi il suo `<script>` in `index.html` prima di `js/illustrazioni.js` e aggiungilo all'elenco `FILE` di `sw.js`.
**Dopo ogni modifica ai file del sito aumenta `VERSIONE` in `sw.js`.**
Pubblicazione: repository GitHub `fiof-07/istologia` (GitHub Pages, ramo `main`, cartella radice; `.nojekyll` presente).

## Regole sui contenuti
1. **Solo i contenuti degli appunti.** Non aggiungere argomenti, termini o dettagli che non ci sono.
2. Quiz: 4 opzioni tutte diverse, una sola corretta, sempre con `spiegazione` coerente con gli appunti della stessa sezione.
3. Attenzione ai punti già controllati: tipi di collagene I–IV, troponina T/C/I, oligodendrociti (SNC, più assoni) / Schwann (SNP, un assone), "cellule satelliti" diverse nel muscolo e nel nervoso.
4. Italiano, frasi brevi, termini chiave in `<b>` (i testi dei dati sono HTML).
5. Illustrazioni: SVG inline disegnati in codice, colori tramite variabili CSS (leggibili in tema scuro), etichette in italiano.

## Verifica prima di chiudere un passo
Apri ogni sezione, il quiz di ogni sezione, la simulazione e la home: zero errori in console, nessun segnaposto di illustrazione.
Prova sia `file://` sia `python3 -m http.server`, larghezza 375px (nessuno scorrimento orizzontale), tema scuro e `prefers-reduced-motion`, pulsanti avanti/indietro del browser.
