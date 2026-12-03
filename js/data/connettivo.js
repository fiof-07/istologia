/* Sezione: Tessuto connettivo */
window.SEZIONI.push({
  id: "connettivo",
  titolo: "Tessuto connettivo",
  colore: "#e85d9a",
  emoji: "🧶",
  descrizione: "Matrice extracellulare, fibre e cellule: il tessuto che collega e sostiene.",
  intro: "Il connettivo collega i tessuti in senso <b>meccanico</b> e <b>funzionale</b>: è fatto di molta matrice extracellulare e di cellule rade.",
  blocchi: [
    { tipo: "titolo", testo: "Che cos'è" },
    { tipo: "testo", testo: "Il connettivo forma un <b>continuum</b> con epitelio, muscolo, vasi e nervi, e con le altre componenti del connettivo stesso." },
    { tipo: "testo", testo: "È composto da <b>molta matrice extracellulare</b> (ricca di vasi) e da <b>cellule rade</b>, separate fra loro." },

    { tipo: "titolo", testo: "Classificazione" },
    { tipo: "schema", radice: "Tessuto connettivo", rami: [
      { nome: "1. Embrionale", figli: [
        { nome: "Mucoso", dettaglio: "cordone ombelicale, polpa dei denti in sviluppo" }
      ] },
      { nome: "2. Adulto propriamente detto", figli: [
        { nome: "Lasso" },
        { nome: "Denso" }
      ] },
      { nome: "3. Specializzato", figli: [
        { nome: "Adiposo" },
        { nome: "Cartilagine" },
        { nome: "Osso" },
        { nome: "Midollo osseo" },
        { nome: "Sangue" }
      ] }
    ] },
    { tipo: "definizione", termine: "Connettivo embrionale (mucoso)", testo: "si trova nel <b>cordone ombelicale</b> e nella <b>polpa dei denti</b> in via di sviluppo." },

    { tipo: "titolo", testo: "Le due funzioni di connessione" },
    { tipo: "confronto", colonne: [
      { titolo: "🔩 Connessione meccanica", voci: [
        "Molte <b>fibre proteiche</b>",
        "Ancora i tessuti fra loro",
        "Protegge gli organi"
      ] },
      { titolo: "💧 Connessione funzionale", voci: [
        "Molta <b>sostanza fondamentale</b> idratata",
        "Permette il passaggio di sostanze e cellule"
      ] }
    ] },

    { tipo: "titolo", testo: "Membrana basale" },
    { tipo: "definizione", termine: "Membrana basale", testo: "separa il connettivo dall'epitelio. È formata da <b>lamina basale</b> + <b>lamina reticolare</b>." },
    { tipo: "schema", radice: "Membrana basale", rami: [
      { nome: "Lamina basale", figli: [
        { nome: "Lamina lucida" },
        { nome: "Lamina densa" }
      ] },
      { nome: "Lamina reticolare" }
    ] },

    { tipo: "titolo", testo: "Matrice extracellulare" },
    { tipo: "definizione", termine: "Matrice extracellulare", testo: "è formata da <b>sostanza fondamentale amorfa</b> e da <b>fibre</b> prodotte dai fibroblasti." },
    { tipo: "schema", radice: "Matrice extracellulare", rami: [
      { nome: "Sostanza fondamentale amorfa", dettaglio: "acido ialuronico, glicosaminoglicani" },
      { nome: "Fibre", dettaglio: "prodotte dai fibroblasti", figli: [
        { nome: "Collagene", dettaglio: "oltre 20 tipi" },
        { nome: "Elastiche", dettaglio: "elastina + fibrillina" },
        { nome: "Reticolari", dettaglio: "collagene di tipo III" }
      ] }
    ] },

    { tipo: "titolo", testo: "Le fibre" },
    { tipo: "confronto", colonne: [
      { titolo: "Collagene", voci: ["Oltre <b>20 tipi</b>", "I più importanti: tipo I, II, III e IV"] },
      { titolo: "Elastiche", voci: ["<b>Elastina</b> + <b>fibrillina</b>"] },
      { titolo: "Reticolari", voci: ["Fatte di <b>collagene di tipo III</b>"] }
    ] },
    { tipo: "tabella", intestazioni: ["Collagene", "Dove si trova"], righe: [
      ["Tipo I", "Derma, legamenti, osso"],
      ["Tipo II", "Cartilagine ialina ed elastica"],
      ["Tipo III", "Fibre reticolari"],
      ["Tipo IV", "Lamina basale"]
    ] },
    { tipo: "attenzione", testo: "Dove si trovano i collageni di <b>tipo I, II, III e IV</b> è una domanda frequente: impara la tabella qui sopra." },

    { tipo: "titolo", testo: "Formazione del collagene" },
    { tipo: "lista", voci: [
      "3 catene polipeptidiche si avvolgono a spirale formando una <b>tripla elica</b>.",
      "Una parte del processo avviene <b>dentro la cellula</b>, una parte <b>fuori</b>.",
      "La fibra nasce dalla <b>polimerizzazione</b> delle triple eliche."
    ] },
    { tipo: "illustrazione", id: "collagene", didascalia: "Formazione della fibra collagene: dalle 3 catene polipeptidiche alla tripla elica, fino alla polimerizzazione in fibra." },

    { tipo: "titolo", testo: "Le cellule del connettivo" },
    { tipo: "tabella", intestazioni: ["Cellula", "Caratteristiche", "Funzione"], righe: [
      ["Fibroblasti", "Le più abbondanti, a forma di fuso; attivi oppure a riposo (= <b>fibrociti</b>)", "Producono la matrice"],
      ["Mastociti", "Rotondi; risiedono nel connettivo, ma i precursori arrivano dal midollo tramite il sangue; granuli di <b>istamina</b> ed <b>eparina</b>; recettori per le <b>IgE</b>", "Funzione immunitaria; intervengono nelle reazioni allergiche"],
      ["Macrofagi", "Derivano dai <b>monociti</b> del sangue", "Fagocitano batteri e virus, li degradano e presentano in superficie gli antigeni"],
      ["Plasmacellule", "–", "Producono <b>anticorpi</b>"]
    ] },
    { tipo: "definizione", termine: "Fibrociti", testo: "fibroblasti a riposo." },
    { tipo: "ricorda", testo: "<b>Mastociti</b> → istamina, eparina, recettori IgE → allergie.<br><b>Macrofagi</b> → derivano dai monociti, fagocitano e presentano gli antigeni.<br><b>Plasmacellule</b> → anticorpi." },
    { tipo: "illustrazione", id: "cellule-connettivo", didascalia: "Le cellule del connettivo: fibroblasto, mastocita, macrofago e plasmacellula." },

    { tipo: "titolo", testo: "Connettivo propriamente detto" },
    { tipo: "testo", testo: "Si classifica in base alla <b>quantità di fibre</b>." },
    { tipo: "tabella", intestazioni: ["Tipo", "Caratteristiche", "Funzione"], righe: [
      ["Lasso", "Molta sostanza, poche fibre, molte cellule", "Risposta immunitaria"],
      ["Denso irregolare", "Fibre disposte a caso, poche cellule", "Protezione"],
      ["Denso regolare", "Fibre ordinate e parallele", "Movimento: tendini, legamenti"],
      ["Reticolare", "Simile al lasso, fibre di collagene III", "Sostegno"]
    ] },
    { tipo: "ricorda", testo: "Fibre <b>a caso</b> = denso <b>irregolare</b> (protezione); fibre <b>parallele</b> = denso <b>regolare</b> (tendini e legamenti)." }
  ],
  quiz: [
    { domanda: "Dove si trova il collagene di <b>tipo IV</b>?", opzioni: ["Nella lamina basale", "Nella cartilagine ialina ed elastica", "Nelle fibre reticolari", "Nel derma, nei legamenti e nell'osso"], corretta: 0, spiegazione: "Tipo I: derma, legamenti, osso · Tipo II: cartilagine ialina ed elastica · Tipo III: fibre reticolari · Tipo IV: lamina basale.", rif: "Le fibre" },
    { domanda: "Le fibre reticolari sono formate da:", opzioni: ["Collagene di tipo III", "Collagene di tipo I", "Elastina + fibrillina", "Collagene di tipo II"], corretta: 0, spiegazione: "Le fibre reticolari sono fatte di collagene di tipo III; elastina e fibrillina formano le fibre elastiche.", rif: "Le fibre" },
    { domanda: "Quale di questi <b>NON</b> è un connettivo specializzato?", opzioni: ["Il connettivo mucoso", "Il tessuto adiposo", "Il sangue", "Il midollo osseo"], corretta: 0, spiegazione: "Il connettivo mucoso è il connettivo <b>embrionale</b>. Gli specializzati sono adiposo, cartilagine, osso, midollo osseo e sangue.", rif: "Classificazione" },
    { domanda: "Dove si trova il connettivo embrionale (mucoso)?", opzioni: ["Nel cordone ombelicale e nella polpa dei denti in sviluppo", "Nel derma e nei legamenti", "Nei tendini", "Nella lamina basale"], corretta: 0, spiegazione: "Il connettivo mucoso si trova nel cordone ombelicale e nella polpa dei denti in via di sviluppo.", rif: "Classificazione" },
    { domanda: "Che cosa garantisce la <b>connessione funzionale</b> del connettivo?", opzioni: ["Molta sostanza fondamentale idratata, che permette il passaggio di sostanze e cellule", "Molte fibre proteiche che ancorano i tessuti fra loro", "La lamina densa della membrana basale", "I fibrociti a riposo"], corretta: 0, spiegazione: "Connessione <b>funzionale</b> = sostanza fondamentale idratata (passaggio di sostanze e cellule); connessione <b>meccanica</b> = fibre proteiche (ancoraggio e protezione).", rif: "Le due funzioni di connessione" },
    { domanda: "La membrana basale è formata da:", opzioni: ["Lamina basale + lamina reticolare", "Solo lamina lucida e lamina densa", "Sostanza fondamentale amorfa + fibre", "Lamina reticolare + fibre elastiche"], corretta: 0, spiegazione: "Membrana basale = lamina basale (lucida + densa) + lamina reticolare.", rif: "Membrana basale" },
    { domanda: "Quale cellula del connettivo ha granuli di istamina ed eparina e recettori per le IgE?", opzioni: ["Il mastocita", "Il macrofago", "La plasmacellula", "Il fibroblasto"], corretta: 0, spiegazione: "I mastociti hanno granuli di istamina ed eparina e recettori per le IgE: intervengono nelle reazioni allergiche.", rif: "Le cellule del connettivo" },
    { domanda: "Come si forma la fibra collagene?", opzioni: ["3 catene polipeptidiche formano una tripla elica, poi le triple eliche polimerizzano nella fibra", "Una sola catena si ripiega su sé stessa e forma direttamente la fibra", "La fibra si divide in triple eliche, che poi si separano in 3 catene", "Tutto avviene dentro la cellula e la fibra esce già formata"], corretta: 0, spiegazione: "3 catene → tripla elica → polimerizzazione in fibra. Una parte del processo avviene dentro la cellula, una parte fuori.", rif: "Formazione del collagene" },
    { domanda: "Tendini e legamenti sono connettivo:", opzioni: ["Denso regolare", "Denso irregolare", "Lasso", "Reticolare"], corretta: 0, spiegazione: "Nel denso regolare le fibre sono ordinate e parallele: serve al movimento (tendini, legamenti).", rif: "Connettivo propriamente detto" },
    { domanda: "I macrofagi del connettivo derivano da:", opzioni: ["I monociti del sangue", "I fibroblasti", "Le plasmacellule", "I mastociti"], corretta: 0, spiegazione: "I macrofagi derivano dai monociti del sangue; fagocitano batteri e virus e presentano gli antigeni.", rif: "Le cellule del connettivo" }
  ],
  flashcard: [
    { fronte: "Tessuto connettivo", retro: "Molta matrice extracellulare (ricca di vasi) e cellule rade; collega i tessuti in senso meccanico e funzionale." },
    { fronte: "Connettivo mucoso", retro: "Connettivo embrionale: cordone ombelicale e polpa dei denti in sviluppo." },
    { fronte: "Membrana basale", retro: "Separa connettivo ed epitelio: lamina basale (lucida + densa) + lamina reticolare." },
    { fronte: "Matrice extracellulare", retro: "Sostanza fondamentale amorfa (acido ialuronico, glicosaminoglicani) + fibre prodotte dai fibroblasti." },
    { fronte: "Collagene di tipo I, II, III, IV", retro: "I: derma, legamenti, osso · II: cartilagine ialina ed elastica · III: fibre reticolari · IV: lamina basale." },
    { fronte: "Fibre elastiche", retro: "Elastina + fibrillina." },
    { fronte: "Fibre reticolari", retro: "Fibre di collagene di tipo III." },
    { fronte: "Fibroblasti", retro: "Le cellule più abbondanti, a fuso: producono la matrice. A riposo si chiamano fibrociti." },
    { fronte: "Mastociti", retro: "Rotondi, granuli di istamina ed eparina, recettori IgE: funzione immunitaria, reazioni allergiche." },
    { fronte: "Macrofagi", retro: "Derivano dai monociti: fagocitano batteri e virus e presentano gli antigeni in superficie." },
    { fronte: "Plasmacellule", retro: "Producono anticorpi." },
    { fronte: "Connettivo denso regolare", retro: "Fibre ordinate e parallele: movimento (tendini, legamenti)." }
  ]
});
