/* Sezione: Tessuto osseo */
window.SEZIONI.push({
  id: "osseo",
  titolo: "Tessuto osseo",
  colore: "#c9a227",
  emoji: "🏛️",
  descrizione: "Matrice mineralizzata, osteoblasti, osteociti e osteoclasti, osso spugnoso e compatto.",
  intro: "L'osso è un connettivo specializzato con matrice extracellulare <b>mineralizzata</b>, rimaneggiato di continuo per mantenere l'equilibrio del calcio.",
  blocchi: [
    { tipo: "titolo", testo: "Caratteristiche generali" },
    { tipo: "definizione", termine: "Tessuto osseo", testo: "connettivo specializzato fatto di cellule e di matrice extracellulare <b>mineralizzata</b>. Accoglie il <b>midollo osseo</b>." },
    { tipo: "confronto", colonne: [
      { titolo: "Periostio", voci: ["Riveste l'osso all'<b>esterno</b>", "Connettivo fibroso"] },
      { titolo: "Endostio", voci: ["Riveste l'osso all'<b>interno</b>"] }
    ] },

    { tipo: "titolo", testo: "La matrice ossea" },
    { tipo: "schema", radice: "Matrice ossea", rami: [
      { nome: "Componente organica", figli: [
        { nome: "Fibrillare", dettaglio: "collagene di tipo I: la parte robusta" },
        { nome: "Amorfa", dettaglio: "glicosaminoglicani, glicoproteine adesive, proteine vitamina K-dipendenti" }
      ] },
      { nome: "Componente inorganica", dettaglio: "sali di calcio precipitati: la parte mineralizzata e dura" }
    ] },
    { tipo: "ricorda", testo: "<b>Collagene di tipo I</b> → robustezza. <b>Sali di calcio</b> → durezza." },

    { tipo: "titolo", testo: "Le cellule dell'osso" },
    { tipo: "testo", testo: "Ci sono 4 tipi di cellule. Le prime tre sono <b>stadi evolutivi della stessa linea</b>; gli osteoclasti no." },
    { tipo: "schema", radice: "Cellule dell'osso", rami: [
      { nome: "Osteoprogenitrici", dettaglio: "stessa linea evolutiva", figli: [
        { nome: "Osteoblasti", figli: [
          { nome: "Osteociti", dettaglio: "forma finale" }
        ] }
      ] },
      { nome: "Osteoclasti", dettaglio: "linea diversa: progenitori macrofagi/monociti" }
    ] },
    { tipo: "tabella", intestazioni: ["Cellula", "Caratteristiche", "Funzione"], righe: [
      ["Osteoprogenitrici", "–", "Danno origine agli osteoblasti"],
      ["Osteoblasti", "Cubici, comunicano con giunzioni gap", "Sintetizzano la matrice"],
      ["Osteociti", "Forma finale: osteoblasti rimasti inglobati in una <b>lacuna</b>, con canalicoli", "–"],
      ["Osteoclasti", "Derivano da progenitori macrofagi/monociti", "Riassorbono la matrice con enzimi litici; liberano ioni calcio su richiesta"]
    ] },
    { tipo: "attenzione", testo: "Gli <b>osteoclasti</b> non appartengono alla linea osteoprogenitrici → osteoblasti → osteociti: derivano da progenitori <b>macrofagi/monociti</b>." },
    { tipo: "illustrazione", id: "cellule-osso", didascalia: "Osteoprogenitrice, osteoblasto, osteocita nella sua lacuna e osteoclasta." },

    { tipo: "titolo", testo: "Struttura: osso lamellare" },
    { tipo: "definizione", termine: "Tessuto osseo lamellare", testo: "la matrice è organizzata in <b>lamelle</b>, con fibre di collagene parallele." },
    { tipo: "confronto", colonne: [
      { titolo: "Osso spugnoso", voci: [
        "Lamelle sovrapposte che formano le <b>trabecole</b>",
        "Fra le trabecole ci sono le <b>cavità midollari</b> (midollo rosso e giallo), rivestite dall'endostio",
        "I vasi entrano dal periostio"
      ] },
      { titolo: "Osso compatto", voci: [
        "Lamelle concentriche cilindriche che formano gli <b>osteoni</b>",
        "Lamelle circonferenziali esterne e interne",
        "Canali di Havers e di Volkmann per il passaggio dei vasi"
      ] }
    ] },
    { tipo: "tabella", intestazioni: ["Canali", "Orientamento", "Funzione"], righe: [
      ["Di Havers", "Centrali (al centro dell'osteone)", "Passaggio dei vasi"],
      ["Di Volkmann", "Trasversali", "Passaggio dei vasi"]
    ] },
    { tipo: "illustrazione", id: "osteone", didascalia: "Osteone: lamelle concentriche attorno al canale di Havers e canali di Volkmann trasversali." },
    { tipo: "attenzione", testo: "<b>Havers</b> = canale <b>centrale</b> dell'osteone; <b>Volkmann</b> = canali <b>trasversali</b>." },

    { tipo: "titolo", testo: "Rimaneggiamento" },
    { tipo: "ricorda", testo: "L'osso è <b>rimaneggiato continuamente</b> per mantenere l'<b>equilibrio del calcio</b>." }
  ],
  quiz: [
    { domanda: "Il <b>periostio</b>:", opzioni: ["Riveste l'osso all'esterno ed è connettivo fibroso", "Riveste l'osso all'interno", "È il canale centrale dell'osteone", "È la cartilagine fra diafisi ed epifisi"], corretta: 0, spiegazione: "Periostio = rivestimento esterno (connettivo fibroso); endostio = rivestimento interno.", rif: "Caratteristiche generali" },
    { domanda: "Quale componente dà <b>robustezza</b> alla matrice ossea?", opzioni: ["Il collagene di tipo I", "I sali di calcio", "Il collagene di tipo II", "I glicosaminoglicani"], corretta: 0, spiegazione: "Collagene di tipo I → robustezza; sali di calcio → durezza.", rif: "La matrice ossea" },
    { domanda: "Quale cellula <b>NON</b> appartiene alla linea osteoprogenitrici → osteoblasti → osteociti?", opzioni: ["L'osteoclasto", "L'osteoblasto", "L'osteocita", "La cellula osteoprogenitrice"], corretta: 0, spiegazione: "Gli osteoclasti derivano da progenitori macrofagi/monociti, una linea diversa.", rif: "Le cellule dell'osso" },
    { domanda: "Qual è l'ordine corretto della linea evolutiva delle cellule dell'osso?", opzioni: ["Osteoprogenitrici → osteoblasti → osteociti", "Osteoblasti → osteoprogenitrici → osteociti", "Osteociti → osteoblasti → osteoclasti", "Osteoprogenitrici → osteoclasti → osteociti"], corretta: 0, spiegazione: "Le osteoprogenitrici danno origine agli osteoblasti, che diventano osteociti (forma finale).", rif: "Le cellule dell'osso" },
    { domanda: "Che cosa sono gli <b>osteociti</b>?", opzioni: ["Osteoblasti rimasti inglobati in una lacuna, con canalicoli", "Cellule che riassorbono la matrice con enzimi litici", "Cellule cubiche che sintetizzano la matrice", "Cellule derivate dai monociti"], corretta: 0, spiegazione: "Gli osteociti sono la forma finale: osteoblasti inglobati in una lacuna, con canalicoli.", rif: "Le cellule dell'osso" },
    { domanda: "Che cosa fanno gli <b>osteoclasti</b>?", opzioni: ["Riassorbono la matrice con enzimi litici e liberano calcio su richiesta", "Sintetizzano la matrice", "Danno origine agli osteoblasti", "Rivestono l'osso all'esterno"], corretta: 0, spiegazione: "Gli osteoclasti riassorbono la matrice e liberano ioni calcio; la sintesi è compito degli osteoblasti.", rif: "Le cellule dell'osso" },
    { domanda: "I canali di <b>Volkmann</b> sono:", opzioni: ["Trasversali", "Al centro dell'osteone", "Le cavità fra le trabecole", "I canalicoli degli osteociti"], corretta: 0, spiegazione: "Havers = canale centrale dell'osteone; Volkmann = canali trasversali. Entrambi servono al passaggio dei vasi.", rif: "Struttura: osso lamellare" },
    { domanda: "Gli <b>osteoni</b> sono tipici:", opzioni: ["Dell'osso compatto", "Dell'osso spugnoso", "Della cartilagine ialina", "Dell'endostio"], corretta: 0, spiegazione: "Nell'osso compatto le lamelle concentriche cilindriche formano gli osteoni; lo spugnoso ha le trabecole.", rif: "Struttura: osso lamellare" },
    { domanda: "Che cosa c'è fra le trabecole dell'osso spugnoso?", opzioni: ["Le cavità midollari (midollo rosso e giallo), rivestite dall'endostio", "I canali di Havers", "Le lamelle circonferenziali esterne", "I nidi di condrociti"], corretta: 0, spiegazione: "Fra le trabecole ci sono le cavità midollari, con midollo rosso e giallo, rivestite dall'endostio.", rif: "Struttura: osso lamellare" },
    { domanda: "Perché l'osso viene rimaneggiato continuamente?", opzioni: ["Per mantenere l'equilibrio del calcio", "Per crescere in lunghezza per tutta la vita", "Per produrre collagene di tipo II", "Per trasformarsi in cartilagine"], corretta: 0, spiegazione: "Il rimaneggiamento continuo mantiene l'equilibrio del calcio.", rif: "Rimaneggiamento" }
  ],
  flashcard: [
    { fronte: "Tessuto osseo", retro: "Connettivo specializzato con matrice extracellulare mineralizzata; accoglie il midollo osseo." },
    { fronte: "Periostio", retro: "Riveste l'osso all'esterno; connettivo fibroso." },
    { fronte: "Endostio", retro: "Riveste l'osso all'interno." },
    { fronte: "Componente organica fibrillare", retro: "Collagene di tipo I: dà robustezza." },
    { fronte: "Componente inorganica", retro: "Sali di calcio precipitati: la parte mineralizzata e dura." },
    { fronte: "Osteoblasti", retro: "Cubici, comunicano con giunzioni gap: sintetizzano la matrice." },
    { fronte: "Osteociti", retro: "Forma finale: osteoblasti inglobati in una lacuna, con canalicoli." },
    { fronte: "Osteoclasti", retro: "Da progenitori macrofagi/monociti: riassorbono la matrice con enzimi litici, liberano calcio." },
    { fronte: "Osso spugnoso", retro: "Lamelle sovrapposte in trabecole; fra queste le cavità midollari, rivestite dall'endostio." },
    { fronte: "Osso compatto", retro: "Lamelle concentriche cilindriche (osteoni) + lamelle circonferenziali esterne e interne." },
    { fronte: "Canale di Havers", retro: "Canale centrale dell'osteone, per il passaggio dei vasi." },
    { fronte: "Canali di Volkmann", retro: "Canali trasversali, per il passaggio dei vasi." }
  ]
});
