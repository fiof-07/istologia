/* Sezione: Tessuto adiposo */
window.SEZIONI.push({
  id: "adiposo",
  titolo: "Tessuto adiposo",
  colore: "#f2c14e",
  emoji: "🫧",
  descrizione: "Adiposo bianco (uniloculare) e bruno (multiloculare): riserva energetica e termogenesi.",
  intro: "Il tessuto adiposo è un connettivo specializzato con <b>scarsa matrice extracellulare</b>, che si classifica in base al tipo di <b>adipociti</b>.",
  blocchi: [
    { tipo: "titolo", testo: "Caratteristiche generali" },
    { tipo: "definizione", termine: "Tessuto adiposo", testo: "connettivo specializzato con scarsa matrice extracellulare; si classifica in base agli adipociti." },
    { tipo: "schema", radice: "Tessuto adiposo", rami: [
      { nome: "Bianco", dettaglio: "uniloculare: 1 goccia lipidica" },
      { nome: "Bruno", dettaglio: "multiloculare: tante gocce lipidiche" }
    ] },

    { tipo: "titolo", testo: "Adiposo bianco (uniloculare)" },
    { tipo: "definizione", termine: "Adipocita uniloculare", testo: "cellula ad <b>\"anello con castone\"</b>, con <b>1 sola goccia lipidica</b> e <b>nucleo eccentrico</b>." },
    { tipo: "lista", titolo: "Funzione", voci: [
      "Accumulo e mobilizzazione dei lipidi",
      "Riserva energetica"
    ] },
    { tipo: "lista", titolo: "Dove si trova", voci: [
      "Sotto la pelle",
      "Attorno ai reni",
      "Nelle ossa (nell'adulto)"
    ] },
    { tipo: "ricorda", testo: "\"Anello con castone\": la grande goccia lipidica occupa la cellula e spinge il nucleo di lato (<b>nucleo eccentrico</b>)." },

    { tipo: "titolo", testo: "Adiposo bruno (multiloculare)" },
    { tipo: "definizione", termine: "Adipocita multiloculare", testo: "cellula con <b>tante piccole gocce lipidiche</b>, <b>nucleo centrale</b> e <b>tanti mitocondri</b>." },
    { tipo: "lista", titolo: "Funzione", voci: [
      "Produzione di calore nel neonato (<b>termogenesi</b>)",
      "Dissipazione di energia"
    ] },
    { tipo: "lista", titolo: "Dove si trova", voci: [
      "Poco presente nell'adulto: ascelle, mediastino"
    ] },

    { tipo: "titolo", testo: "Confronto bianco / bruno" },
    { tipo: "confronto", colonne: [
      { titolo: "⚪ Bianco · uniloculare", voci: [
        "1 sola goccia lipidica",
        "Nucleo <b>eccentrico</b> (\"anello con castone\")",
        "Accumulo e mobilizzazione dei lipidi, riserva energetica",
        "Sotto la pelle, attorno ai reni, nelle ossa (adulto)"
      ] },
      { titolo: "🟤 Bruno · multiloculare", voci: [
        "Tante piccole gocce lipidiche",
        "Nucleo <b>centrale</b>, tanti mitocondri",
        "Termogenesi nel neonato, dissipazione di energia",
        "Poco presente nell'adulto: ascelle, mediastino"
      ] }
    ] },
    { tipo: "illustrazione", id: "adipociti", didascalia: "Adipocita uniloculare (bianco) a confronto con adipocita multiloculare (bruno)." },
    { tipo: "attenzione", testo: "Non confondere i termini: <b>uni</b>loculare = <b>una</b> goccia = <b>bianco</b>; <b>multi</b>loculare = <b>tante</b> gocce = <b>bruno</b>." }
  ],
  quiz: [
    { domanda: "L'adipocita ad <b>\"anello con castone\"</b> è:", opzioni: ["L'adipocita uniloculare (bianco)", "L'adipocita multiloculare (bruno)", "Un adipocita con tante gocce e nucleo centrale", "Un adipocita ricco di mitocondri"], corretta: 0, spiegazione: "Nell'uniloculare una sola grande goccia lipidica spinge il nucleo di lato: \"anello con castone\".", rif: "Adiposo bianco (uniloculare)" },
    { domanda: "Come è fatto l'adipocita <b>bruno</b>?", opzioni: ["Tante piccole gocce lipidiche, nucleo centrale, tanti mitocondri", "Una sola goccia lipidica e nucleo eccentrico", "Tante gocce lipidiche e nucleo eccentrico", "Una sola goccia lipidica e nucleo centrale"], corretta: 0, spiegazione: "Bruno = multiloculare: tante piccole gocce, nucleo centrale, tanti mitocondri.", rif: "Adiposo bruno (multiloculare)" },
    { domanda: "Qual è la funzione tipica dell'adiposo <b>bruno</b>?", opzioni: ["Produrre calore nel neonato (termogenesi)", "Accumulo e mobilizzazione dei lipidi", "Riserva energetica", "Produrre la matrice extracellulare"], corretta: 0, spiegazione: "Il bruno serve alla termogenesi nel neonato e dissipa energia; accumulo e riserva energetica sono funzioni del bianco.", rif: "Adiposo bruno (multiloculare)" },
    { domanda: "Quale di queste <b>NON</b> è una sede dell'adiposo <b>bianco</b>?", opzioni: ["Il mediastino", "Sotto la pelle", "Attorno ai reni", "Nelle ossa dell'adulto"], corretta: 0, spiegazione: "Il mediastino (come le ascelle) è una sede dell'adiposo bruno nell'adulto.", rif: "Confronto bianco / bruno" },
    { domanda: "Nell'adulto l'adiposo bruno è:", opzioni: ["Poco presente: ascelle e mediastino", "Abbondante sotto la pelle", "Il principale tessuto adiposo delle ossa", "Concentrato attorno ai reni"], corretta: 0, spiegazione: "Nell'adulto il bruno è poco presente (ascelle, mediastino); sottocute, reni e ossa sono sedi del bianco.", rif: "Adiposo bruno (multiloculare)" },
    { domanda: "Com'è la matrice extracellulare del tessuto adiposo?", opzioni: ["Scarsa", "Abbondante e mineralizzata", "Liquida", "Ricca di collagene di tipo II"], corretta: 0, spiegazione: "L'adiposo è un connettivo specializzato con scarsa matrice extracellulare.", rif: "Caratteristiche generali" },
    { domanda: "In base a che cosa si classifica il tessuto adiposo?", opzioni: ["Al tipo di adipociti", "Alla quantità di fibre", "Alla presenza di vasi", "Al tipo di collagene"], corretta: 0, spiegazione: "Si classifica in base agli adipociti: uniloculari (bianco) o multiloculari (bruno).", rif: "Caratteristiche generali" },
    { domanda: "\"Multiloculare\" significa che l'adipocita ha:", opzioni: ["Tante gocce lipidiche", "Tanti nuclei", "Tanti prolungamenti", "Una sola goccia molto grande"], corretta: 0, spiegazione: "Il termine si riferisce alle gocce lipidiche: multi = tante gocce (bruno), uni = una goccia (bianco).", rif: "Caratteristiche generali" },
    { domanda: "Perché nell'adipocita bianco il nucleo è <b>eccentrico</b>?", opzioni: ["La grande goccia lipidica occupa la cellula e lo spinge di lato", "Perché i mitocondri lo spingono verso la membrana", "Perché la cellula ha due nuclei", "Perché la cellula è a forma di fuso"], corretta: 0, spiegazione: "L'unica grande goccia lipidica occupa quasi tutta la cellula: il nucleo resta schiacciato di lato.", rif: "Adiposo bianco (uniloculare)" },
    { domanda: "Quale associazione è corretta?", opzioni: ["Bianco · uniloculare · riserva energetica", "Bianco · multiloculare · termogenesi", "Bruno · uniloculare · dissipazione di energia", "Bruno · nucleo eccentrico · sottocute"], corretta: 0, spiegazione: "Bianco = uniloculare, riserva energetica. Bruno = multiloculare, nucleo centrale, termogenesi.", rif: "Confronto bianco / bruno" }
  ],
  flashcard: [
    { fronte: "Tessuto adiposo", retro: "Connettivo specializzato con scarsa matrice extracellulare, classificato in base agli adipociti." },
    { fronte: "Adipocita uniloculare", retro: "Adiposo bianco: 1 sola goccia lipidica, nucleo eccentrico (\"anello con castone\")." },
    { fronte: "Adipocita multiloculare", retro: "Adiposo bruno: tante piccole gocce lipidiche, nucleo centrale, tanti mitocondri." },
    { fronte: "\"Anello con castone\"", retro: "Aspetto dell'adipocita bianco: la grande goccia spinge il nucleo di lato." },
    { fronte: "Funzioni dell'adiposo bianco", retro: "Accumulo e mobilizzazione dei lipidi; riserva energetica." },
    { fronte: "Funzioni dell'adiposo bruno", retro: "Produzione di calore nel neonato (termogenesi); dissipazione di energia." },
    { fronte: "Termogenesi", retro: "Produzione di calore: funzione dell'adiposo bruno nel neonato." },
    { fronte: "Dove si trova l'adiposo bianco", retro: "Sotto la pelle, attorno ai reni, nelle ossa (nell'adulto)." },
    { fronte: "Dove si trova l'adiposo bruno", retro: "Poco presente nell'adulto: ascelle, mediastino." },
    { fronte: "Nucleo eccentrico", retro: "Tipico dell'adipocita uniloculare (bianco)." },
    { fronte: "Nucleo centrale e tanti mitocondri", retro: "Tipici dell'adipocita multiloculare (bruno)." },
    { fronte: "Uniloculare / multiloculare", retro: "Uni = una goccia = bianco. Multi = tante gocce = bruno." }
  ]
});
