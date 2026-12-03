/* Sezione: Tessuto nervoso */
window.SEZIONI.push({
  id: "nervoso",
  titolo: "Tessuto nervoso",
  colore: "#5b6ee1",
  emoji: "🧠",
  descrizione: "Neuroni, glia, mielina, impulso nervoso e sinapsi.",
  intro: "Il tessuto nervoso riceve, conduce ed elabora gli stimoli e genera una risposta: permette di interagire col mondo esterno e regola le funzioni interne.",
  blocchi: [
    { tipo: "titolo", testo: "Che cos'è" },
    { tipo: "definizione", termine: "Tessuto nervoso", testo: "rete di cellule e fibre che <b>ricevono, conducono ed elaborano</b> gli stimoli dalle varie parti del corpo e <b>generano una risposta</b>. Permette all'individuo di interagire col mondo esterno e regola le funzioni interne." },
    { tipo: "schema", radice: "Tessuto nervoso", rami: [
      { nome: "1. Neurone", dettaglio: "eccitabilità e conducibilità: genera e trasmette l'impulso con segnali elettrochimici" },
      { nome: "2. Cellule della glia", dettaglio: "funzione trofica, strutturale e di supporto; mantengono l'omeostasi" },
      { nome: "3. Tessuto connettivo", dettaglio: "funzione di connessione" }
    ] },
    { tipo: "confronto", colonne: [
      { titolo: "Sostanza grigia", voci: ["<b>Corpi</b> dei neuroni", "Organizzati in nuclei e lamine"] },
      { titolo: "Sostanza bianca", voci: ["<b>Fibre</b>"] }
    ] },

    { tipo: "titolo", testo: "Struttura del neurone" },
    { tipo: "tabella", intestazioni: ["Parte", "Caratteristiche"], righe: [
      ["1. Corpo cellulare (soma)", "Nucleo, RER abbondante (= <b>zolle di Nissl</b>), molti Golgi, ribosomi liberi, mitocondri"],
      ["2. Assone (neurite)", "Conduce l'impulso"],
      ["3. Dendriti", "Ricevono ed elaborano gli stimoli"],
      ["4. Arborizzazione terminale", "La parte finale dell'assone"],
      ["5. Guaina mielinica", "Isolante lipidico, aumenta la velocità di conduzione"]
    ] },
    { tipo: "definizione", termine: "Zolle di Nissl", testo: "il RER abbondante del corpo cellulare del neurone." },
    { tipo: "illustrazione", id: "neurone", didascalia: "Il neurone: soma, dendriti, assone con guaina mielinica e arborizzazione terminale." },

    { tipo: "titolo", testo: "Assone" },
    { tipo: "definizione", termine: "Cono di emergenza", testo: "il punto da cui nasce l'assone, dove si genera il <b>potenziale d'azione</b>." },
    { tipo: "lista", voci: [
      "Ha rami collaterali",
      "Conduce l'impulso come <b>onda di depolarizzazione</b>",
      "<b>Senza ribosomi né RER</b>, molti mitocondri",
      "Finisce con vescicole sinaptiche (a contenuto elettrondenso)"
    ] },
    { tipo: "ricorda", testo: "<b>Assolemma</b> = membrana dell'assone; <b>assoplasma</b> = citoplasma dell'assone." },

    { tipo: "titolo", testo: "Trasporto assonale" },
    { tipo: "confronto", colonne: [
      { titolo: "Anterogrado → (dal corpo alle sinapsi)", voci: [
        "Flusso <b>rapido</b>: trasporta i neurotrasmettitori",
        "Flusso <b>lento</b> di tipo A e di tipo B: sostanze per la sopravvivenza della cellula",
        "Proteine: <b>chinesine</b>"
      ] },
      { titolo: "← Retrogrado (verso il corpo)", voci: [
        "Solo flusso <b>rapido</b>",
        "Riporta materiali da eliminare o riutilizzare",
        "Proteine: <b>dineine</b>"
      ] }
    ] },
    // da animare
    { tipo: "illustrazione", id: "trasporto-assonale", didascalia: "Trasporto assonale anterogrado (chinesine) e retrogrado (dineine) lungo l'assone." },
    { tipo: "attenzione", testo: "<b>Chinesine</b> → anterogrado (verso le sinapsi); <b>dineine</b> → retrogrado (verso il corpo). Il retrogrado è <b>solo rapido</b>." },

    { tipo: "titolo", testo: "Dendriti" },
    { tipo: "lista", voci: [
      "Ricevono ed elaborano gli stimoli",
      "Ampie ramificazioni",
      "Hanno tutte le componenti per la <b>sintesi proteica</b>",
      "Hanno le <b>spine dendritiche</b>",
      "Nei neuroni grandi c'è il <b>dendrite apicale</b>"
    ] },
    { tipo: "attenzione", testo: "L'<b>assone</b> non ha ribosomi né RER; i <b>dendriti</b> invece hanno tutte le componenti per la sintesi proteica." },

    { tipo: "titolo", testo: "Classificazione morfologica" },
    { tipo: "tabella", intestazioni: ["Neuroni", "Forma"], righe: [
      ["Unipolari", "Un solo prolungamento"],
      ["Pseudounipolari", "Un assone a forma di T, soma al centro"],
      ["Bipolari", "Soma al centro, assone da una parte e dendrite dall'altra"],
      ["Multipolari", "Un assone e tanti dendriti ad albero"],
      ["… Golgi I", "Multipolari con assone lungo"],
      ["… Golgi II", "Multipolari con assone corto"]
    ] },
    { tipo: "illustrazione", id: "tipi-neuroni", didascalia: "Neuroni unipolari, pseudounipolari, bipolari e multipolari." },

    { tipo: "titolo", testo: "Classificazione funzionale" },
    { tipo: "schema", radice: "Neuroni", rami: [
      { nome: "Sensoriali" },
      { nome: "Motori", figli: [
        { nome: "Somatomotori", dettaglio: "innervano i muscoli" },
        { nome: "Visceroeffettori", dettaglio: "muscolatura liscia e ghiandole" }
      ] },
      { nome: "Interneuroni" }
    ] },
    { tipo: "confronto", colonne: [
      { titolo: "Neuroni mielinici", voci: ["Con guaina mielinica"] },
      { titolo: "Neuroni amielinici", voci: ["Senza guaina mielinica", "Conduzione <b>più lenta</b>"] }
    ] },

    { tipo: "titolo", testo: "La glia" },
    { tipo: "testo", testo: "Le cellule della glia sono cellule di supporto, <b>\"non eccitabili\"</b>." },
    { tipo: "tabella", intestazioni: ["Cellula", "Caratteristiche e funzioni"], righe: [
      ["Ependimociti", "Cellule prismatiche; formano un epitelio semplice (<b>ependima</b>) che riveste le cavità del SNC (ventricoli, canale centrale); hanno ciglia che muovono il liquido cerebrospinale"],
      ["Astrociti", "I <b>più abbondanti</b>, a stella; producono la proteina <b>GFAP</b>; in caso di danno formano la cicatrice (<b>gliosi</b>); con i pedicelli partecipano alla <b>barriera ematoencefalica</b>; protoplasmatici o fibrosi"],
      ["Microglia", "Le <b>più piccole</b>; le <b>uniche con funzione immunitaria</b>, si attivano durante un'infezione"],
      ["Oligodendrociti", "Fanno la guaina mielinica nel <b>SNC</b>; possono mielinizzare <b>più assoni</b> contemporaneamente"],
      ["Cellule di Schwann", "Corrispettivo degli oligodendrociti nel <b>SNP</b>; mielinizzano <b>un solo assone</b> alla volta"],
      ["Cellule satelliti", "Corrispettivo degli astrociti nel <b>SNP</b>"]
    ] },
    { tipo: "definizione", termine: "Taniciti", testo: "ependimociti modificati." },
    { tipo: "definizione", termine: "Gliosi", testo: "cicatrice formata dagli astrociti in caso di danno." },
    { tipo: "tabella", intestazioni: ["Nel SNC", "Corrispettivo nel SNP"], righe: [
      ["Oligodendrociti (più assoni)", "Cellule di Schwann (un solo assone)"],
      ["Astrociti", "Cellule satelliti"]
    ] },
    { tipo: "illustrazione", id: "glia", didascalia: "Le cellule della glia: ependimociti, astrociti, microglia, oligodendrociti, cellule di Schwann e cellule satelliti." },
    { tipo: "attenzione", testo: "<b>Oligodendrocita</b> = SNC, <b>più assoni</b> insieme. <b>Cellula di Schwann</b> = SNP, <b>un solo assone</b>. La <b>microglia</b> è l'unica glia con funzione immunitaria." },

    { tipo: "titolo", testo: "Mielinizzazione" },
    { tipo: "testo", testo: "Le cellule gliali avvolgono più volte la loro membrana attorno all'assone: la mielina fa da <b>isolante elettrico</b>." },
    { tipo: "definizione", termine: "Nodi di Ranvier", testo: "gli spazi fra un segmento di mielina e l'altro." },
    { tipo: "definizione", termine: "Conduzione saltatoria", testo: "l'impulso \"salta\" da un nodo di Ranvier all'altro, così va <b>più veloce</b>." },
    // da animare
    { tipo: "illustrazione", id: "mielina", didascalia: "Guaina mielinica, nodi di Ranvier e conduzione saltatoria." },

    { tipo: "titolo", testo: "Nervi" },
    { tipo: "definizione", termine: "Nervi", testo: "fasci di fibre nervose del <b>SNP</b> rivestiti di connettivo." },
    { tipo: "tabella", intestazioni: ["Rivestimento", "Che cosa avvolge", "Posizione"], righe: [
      ["Epinevrio", "Tutto il nervo", "Il più esterno"],
      ["Perinevrio", "I singoli fasci", "Intermedio"],
      ["Endonevrio", "Il singolo assone", "Il più interno"]
    ] },
    { tipo: "ricorda", testo: "Stesso schema del muscolo: <b>epi-</b> = tutto (epimisio ↔ epinevrio), <b>peri-</b> = i fasci/fascicoli (perimisio ↔ perinevrio), <b>endo-</b> = la singola unità, fibra muscolare o assone (endomisio ↔ endonevrio)." },

    { tipo: "titolo", testo: "Conduzione dell'impulso nervoso" },
    { tipo: "testo", testo: "È la trasmissione di una scarica elettrica prodotta da un <b>gradiente elettrochimico</b> sulla superficie dell'assolemma." },
    { tipo: "definizione", termine: "Potenziale di riposo", testo: "<b>-70 mV</b>: a riposo l'interno è negativo e l'esterno positivo." },
    { tipo: "schema", radice: "Riposo: -70 mV", rami: [
      { nome: "Arriva un segnale", dettaglio: "si aprono i canali Na⁺ voltaggio-dipendenti", figli: [
        { nome: "Depolarizzazione", dettaglio: "il Na⁺ entra, il potenziale si inverte per un momento", figli: [
          { nome: "Potenziale d'azione", dettaglio: "si propaga lungo l'assone", figli: [
            { nome: "Ritorno a riposo", dettaglio: "il K⁺ esce" }
          ] }
        ] }
      ] }
    ] },
    // grafico animato
    { tipo: "illustrazione", id: "potenziale-azione", didascalia: "Andamento del potenziale di membrana: riposo, depolarizzazione, potenziale d'azione e ritorno a riposo." },
    { tipo: "attenzione", testo: "<b>Na⁺ entra</b> → depolarizzazione. <b>K⁺ esce</b> → ritorno al potenziale di riposo (-70 mV)." },

    { tipo: "titolo", testo: "Sinapsi" },
    { tipo: "definizione", termine: "Sinapsi", testo: "punto di contatto fra due cellule nervose, oppure fra una cellula nervosa e una non nervosa." },
    { tipo: "schema", radice: "Sinapsi", rami: [
      { nome: "Membrana presinaptica", dettaglio: "la terminazione dell'assone" },
      { nome: "Fessura sinaptica" },
      { nome: "Membrana postsinaptica" }
    ] },
    { tipo: "confronto", colonne: [
      { titolo: "Sinapsi elettrica", voci: ["L'impulso passa <b>a contatto</b>", "Grazie alle <b>gap junctions</b>"] },
      { titolo: "Sinapsi chimica", voci: ["La <b>più abbondante</b>", "Vescicole sinaptiche che rilasciano i <b>neurotrasmettitori</b>"] }
    ] },
    { tipo: "illustrazione", id: "sinapsi", didascalia: "Sinapsi chimica: membrana presinaptica con vescicole, fessura sinaptica e membrana postsinaptica." }
  ],
  quiz: [
    { domanda: "Qual è il potenziale di riposo della membrana?", opzioni: ["-70 mV", "+70 mV", "0 mV", "-7 mV"], corretta: 0, spiegazione: "A riposo il potenziale è -70 mV: interno negativo, esterno positivo.", rif: "Conduzione dell'impulso nervoso" },
    { domanda: "Quale confronto fra oligodendrociti e cellule di Schwann è corretto?", opzioni: ["Oligodendrociti: SNC, più assoni insieme · Schwann: SNP, un solo assone", "Oligodendrociti: SNP, un solo assone · Schwann: SNC, più assoni", "Entrambi nel SNC, ognuno un solo assone", "Oligodendrociti: SNC, un solo assone · Schwann: SNP, più assoni"], corretta: 0, spiegazione: "Gli oligodendrociti mielinizzano più assoni nel SNC; le cellule di Schwann, loro corrispettivo nel SNP, uno solo alla volta.", rif: "La glia" },
    { domanda: "Qual è l'unica cellula della glia con funzione immunitaria?", opzioni: ["La microglia", "Gli astrociti", "Gli ependimociti", "Gli oligodendrociti"], corretta: 0, spiegazione: "La microglia (le cellule gliali più piccole) è l'unica con funzione immunitaria: si attiva durante un'infezione.", rif: "La glia" },
    { domanda: "Il trasporto assonale <b>retrogrado</b>:", opzioni: ["Usa le dineine ed è solo rapido", "Usa le chinesine ed è rapido e lento", "Usa le dineine ed è solo lento", "Usa le chinesine ed è solo rapido"], corretta: 0, spiegazione: "Retrogrado (verso il corpo): dineine, solo flusso rapido. Anterogrado (verso le sinapsi): chinesine, flusso rapido e lento.", rif: "Trasporto assonale" },
    { domanda: "Che cosa sono le <b>zolle di Nissl</b>?", opzioni: ["Il RER abbondante del corpo cellulare", "Gli spazi fra un segmento di mielina e l'altro", "Le vescicole sinaptiche dell'assone", "Le spine dei dendriti"], corretta: 0, spiegazione: "Zolle di Nissl = RER abbondante del soma. Gli spazi fra i segmenti di mielina sono i nodi di Ranvier.", rif: "Struttura del neurone" },
    { domanda: "Che cosa <b>NON</b> si trova nell'assone?", opzioni: ["Ribosomi e RER", "Mitocondri", "Vescicole sinaptiche nella parte finale", "Rami collaterali"], corretta: 0, spiegazione: "L'assone è senza ribosomi né RER; i dendriti invece hanno tutte le componenti per la sintesi proteica.", rif: "Assone" },
    { domanda: "Che cosa provoca la <b>depolarizzazione</b>?", opzioni: ["Si aprono i canali Na⁺ voltaggio-dipendenti e il Na⁺ entra", "Il K⁺ entra nella cellula", "Il Na⁺ esce dalla cellula", "Il K⁺ esce dalla cellula"], corretta: 0, spiegazione: "Na⁺ entra → depolarizzazione; K⁺ esce → ritorno al potenziale di riposo.", rif: "Conduzione dell'impulso nervoso" },
    { domanda: "Che cosa avvolge il <b>perinevrio</b>?", opzioni: ["I singoli fasci", "Tutto il nervo", "Il singolo assone", "Le singole fibre muscolari"], corretta: 0, spiegazione: "Epinevrio → tutto il nervo; perinevrio → i fasci; endonevrio → il singolo assone.", rif: "Nervi" },
    { domanda: "Quale descrizione corrisponde agli <b>astrociti</b>?", opzioni: ["I più abbondanti, a stella, producono GFAP e partecipano alla barriera ematoencefalica", "I più piccoli, unici con funzione immunitaria", "Cellule prismatiche con ciglia che rivestono i ventricoli", "Fanno la mielina nel SNC"], corretta: 0, spiegazione: "Astrociti: i più abbondanti, GFAP, gliosi in caso di danno, pedicelli nella barriera ematoencefalica.", rif: "La glia" },
    { domanda: "Qual è il tipo di sinapsi più abbondante e come funziona?", opzioni: ["Chimica: vescicole sinaptiche rilasciano neurotrasmettitori", "Elettrica: l'impulso passa a contatto grazie alle gap junctions", "Elettrica: vescicole sinaptiche rilasciano neurotrasmettitori", "Chimica: l'impulso passa a contatto grazie alle gap junctions"], corretta: 0, spiegazione: "La sinapsi chimica è la più abbondante (neurotrasmettitori); nella elettrica l'impulso passa a contatto tramite gap junctions.", rif: "Sinapsi" }
  ],
  flashcard: [
    { fronte: "Zolle di Nissl", retro: "Il RER abbondante del corpo cellulare del neurone." },
    { fronte: "Cono di emergenza", retro: "Punto da cui nasce l'assone, dove si genera il potenziale d'azione." },
    { fronte: "Assolemma / assoplasma", retro: "Membrana dell'assone / citoplasma dell'assone." },
    { fronte: "Chinesine e dineine", retro: "Chinesine: trasporto anterogrado (verso le sinapsi). Dineine: retrogrado (verso il corpo), solo rapido." },
    { fronte: "Neurone pseudounipolare", retro: "Un assone a forma di T, con il soma al centro." },
    { fronte: "Golgi I / Golgi II", retro: "Neuroni multipolari con assone lungo (I) o corto (II)." },
    { fronte: "Astrociti", retro: "Glia più abbondante, a stella: GFAP, gliosi, barriera ematoencefalica. Nel SNP: cellule satelliti." },
    { fronte: "Microglia", retro: "Le cellule gliali più piccole, le uniche con funzione immunitaria." },
    { fronte: "Oligodendrociti / cellule di Schwann", retro: "Mielina nel SNC, più assoni insieme / mielina nel SNP, un solo assone." },
    { fronte: "Nodi di Ranvier", retro: "Spazi fra un segmento di mielina e l'altro: l'impulso vi \"salta\" (conduzione saltatoria, più veloce)." },
    { fronte: "Epinevrio, perinevrio, endonevrio", retro: "Epi: tutto il nervo · Peri: i fasci · Endo: il singolo assone." },
    { fronte: "Potenziale di riposo", retro: "-70 mV: interno negativo, esterno positivo. Na⁺ entra → depolarizzazione; K⁺ esce → ritorno a riposo." }
  ]
});
