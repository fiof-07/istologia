/* Sezione: Osteogenesi */
window.SEZIONI.push({
  id: "osteogenesi",
  titolo: "Osteogenesi",
  colore: "#8ab17d",
  emoji: "🌱",
  descrizione: "Ossificazione diretta (intramembranosa), mantellare e indiretta; crescita dell'osso.",
  intro: "L'osteogenesi è la formazione dell'osso. Avviene per ossificazione <b>diretta</b> o <b>indiretta</b>, e in entrambi i casi termina con un <b>osso lamellare</b>.",
  blocchi: [
    { tipo: "titolo", testo: "Che cos'è" },
    { tipo: "definizione", termine: "Osteogenesi", testo: "formazione dell'osso." },
    { tipo: "schema", radice: "Osteogenesi", rami: [
      { nome: "Diretta (intramembranosa)", dettaglio: "ossa piatte", figli: [
        { nome: "Mantellare", dettaglio: "splancnocranio" }
      ] },
      { nome: "Indiretta", dettaglio: "ossa brevi e lunghe" }
    ] },
    { tipo: "ricorda", testo: "Entrambe le ossificazioni terminano con la formazione di un <b>osso lamellare</b>." },

    { tipo: "titolo", testo: "Ossificazione diretta (intramembranosa)" },
    { tipo: "testo", testo: "Riguarda le <b>ossa piatte</b>. <b>Non c'è cartilagine</b>: si forma direttamente tessuto osseo." },
    { tipo: "schema", radice: "Cellule mesenchimali", rami: [
      { nome: "Osteoblasti", dettaglio: "si differenziano e producono matrice", figli: [
        { nome: "Mineralizzazione", dettaglio: "la matrice si mineralizza", figli: [
          { nome: "Osteociti + spicole", dettaglio: "gli osteoblasti diventano osteociti" }
        ] }
      ] }
    ] },

    { tipo: "titolo", testo: "Ossificazione mantellare" },
    { tipo: "definizione", termine: "Ossificazione mantellare", testo: "particolare ossificazione intramembranosa dello <b>splancnocranio</b>: parte dal mesenchima, ma ha bisogno di un <b>abbozzo cartilagineo come guida</b>." },
    { tipo: "attenzione", testo: "La mantellare è un tipo di ossificazione <b>diretta</b>, anche se usa un abbozzo cartilagineo: la cartilagine fa solo da <b>guida</b>." },

    { tipo: "titolo", testo: "Ossificazione indiretta" },
    { tipo: "testo", testo: "Riguarda le <b>ossa brevi e lunghe</b>. L'abbozzo mesenchimale matura in <b>cartilagine</b>, che poi viene <b>sostituita da osso</b>." },
    { tipo: "testo", testo: "<b>Linea del tempo delle fasi:</b>" },
    { tipo: "schema", radice: "Abbozzo cartilagineo", rami: [
      { nome: "1. Maturazione", figli: [
        { nome: "2. Calcificazione", figli: [
          { nome: "3. Degenerazione", figli: [
            { nome: "4. Sostituzione", dettaglio: "osso" }
          ] }
        ] }
      ] }
    ] },
    { tipo: "illustrazione", id: "ossificazione", didascalia: "Ossificazione indiretta: maturazione, calcificazione, degenerazione e sostituzione della cartilagine con osso." },

    { tipo: "titolo", testo: "Ossificazione della diafisi" },
    { tipo: "schema", radice: "Diafisi", rami: [
      { nome: "1. Pericondrale", dettaglio: "diretta: si ossifica il pericondrio, si crea un manicotto e arrivano i vasi", figli: [
        { nome: "2. Endocondrale", dettaglio: "all'interno" }
      ] }
    ] },
    { tipo: "ricorda", testo: "Nella diafisi prima avviene l'ossificazione <b>pericondrale</b> (all'esterno), poi quella <b>endocondrale</b> (all'interno)." },

    { tipo: "titolo", testo: "Confronto diretta / indiretta" },
    { tipo: "confronto", colonne: [
      { titolo: "Diretta (intramembranosa)", voci: [
        "Ossa <b>piatte</b>",
        "Niente cartilagine",
        "Cellule mesenchimali → osteoblasti → matrice → mineralizzazione → osteociti e spicole",
        "Variante: ossificazione <b>mantellare</b> (splancnocranio)"
      ] },
      { titolo: "Indiretta", voci: [
        "Ossa <b>brevi e lunghe</b>",
        "Passa per un abbozzo di <b>cartilagine</b>",
        "Maturazione → calcificazione → degenerazione → sostituzione",
        "Diafisi: prima pericondrale, poi endocondrale"
      ] }
    ] },

    { tipo: "titolo", testo: "Crescita dell'osso" },
    { tipo: "tabella", intestazioni: ["Crescita", "Fino a quando", "Grazie a"], righe: [
      ["In lunghezza", "Finché la metafisi non si ossifica", "Cartilagine metafisaria"],
      ["In diametro", "Per tutta la vita", "Periostio"]
    ] },
    { tipo: "attenzione", testo: "In <b>lunghezza</b> l'osso cresce solo finché la metafisi non si ossifica; in <b>diametro</b> per tutta la vita, grazie al periostio." }
  ],
  quiz: [
    { domanda: "L'ossificazione <b>diretta</b> (intramembranosa) riguarda:", opzioni: ["Le ossa piatte", "Le ossa brevi e lunghe", "Solo le epifisi", "Le cartilagini articolari"], corretta: 0, spiegazione: "Diretta → ossa piatte; indiretta → ossa brevi e lunghe.", rif: "Ossificazione diretta (intramembranosa)" },
    { domanda: "Qual è l'ordine corretto delle fasi dell'ossificazione <b>indiretta</b>?", opzioni: ["Maturazione → calcificazione → degenerazione → sostituzione", "Calcificazione → maturazione → sostituzione → degenerazione", "Degenerazione → maturazione → calcificazione → sostituzione", "Maturazione → degenerazione → sostituzione → calcificazione"], corretta: 0, spiegazione: "L'abbozzo cartilagineo matura, si calcifica, degenera e viene sostituito da osso.", rif: "Ossificazione indiretta" },
    { domanda: "L'ossificazione <b>mantellare</b> è:", opzioni: ["Un'ossificazione diretta dello splancnocranio che usa un abbozzo cartilagineo come guida", "Un'ossificazione indiretta delle ossa lunghe", "L'ossificazione che avviene all'interno della diafisi", "Un'ossificazione diretta delle ossa piatte senza alcuna cartilagine"], corretta: 0, spiegazione: "La mantellare parte dal mesenchima (è diretta), ma ha bisogno di un abbozzo cartilagineo come guida; riguarda lo splancnocranio.", rif: "Ossificazione mantellare" },
    { domanda: "Nella diafisi, in che ordine avvengono le ossificazioni?", opzioni: ["Prima pericondrale, poi endocondrale", "Prima endocondrale, poi pericondrale", "Prima mantellare, poi pericondrale", "Solo endocondrale"], corretta: 0, spiegazione: "Prima l'ossificazione pericondrale (all'esterno, manicotto), poi quella endocondrale (all'interno).", rif: "Ossificazione della diafisi" },
    { domanda: "Nell'ossificazione diretta, che cosa succede alle cellule mesenchimali?", opzioni: ["Si differenziano in osteoblasti che producono matrice", "Diventano condrociti che formano cartilagine", "Diventano osteoclasti che riassorbono la cartilagine", "Formano il pericondrio, che poi si calcifica"], corretta: 0, spiegazione: "Cellule mesenchimali → osteoblasti → matrice → mineralizzazione → osteociti e spicole. Non c'è cartilagine.", rif: "Ossificazione diretta (intramembranosa)" },
    { domanda: "Fino a quando l'osso cresce in <b>diametro</b>?", opzioni: ["Per tutta la vita, grazie al periostio", "Finché la metafisi non si ossifica", "Solo durante la vita fetale", "Fino alla fine dell'ossificazione mantellare"], corretta: 0, spiegazione: "Diametro → per tutta la vita (periostio). Lunghezza → finché la metafisi non si ossifica (cartilagine metafisaria).", rif: "Crescita dell'osso" },
    { domanda: "Grazie a che cosa l'osso cresce in <b>lunghezza</b>?", opzioni: ["Alla cartilagine metafisaria", "Al periostio", "All'endostio", "Agli osteoclasti"], corretta: 0, spiegazione: "La crescita in lunghezza dipende dalla cartilagine metafisaria e termina quando la metafisi si ossifica.", rif: "Crescita dell'osso" },
    { domanda: "Quale affermazione è <b>FALSA</b>?", opzioni: ["Nell'ossificazione indiretta non c'è cartilagine", "Entrambe le ossificazioni terminano con un osso lamellare", "La mantellare è un tipo di ossificazione diretta", "L'indiretta riguarda ossa brevi e lunghe"], corretta: 0, spiegazione: "È la diretta a non avere cartilagine; l'indiretta passa proprio per un abbozzo cartilagineo.", rif: "Confronto diretta / indiretta" },
    { domanda: "Che cosa accade nell'ossificazione <b>pericondrale</b>?", opzioni: ["Il pericondrio si ossifica, si crea un manicotto e arrivano i vasi", "La cartilagine all'interno della diafisi degenera", "I condrociti maturi si dividono", "Si ossifica la cartilagine metafisaria"], corretta: 0, spiegazione: "La pericondrale è un'ossificazione diretta: si ossifica il pericondrio, si crea un manicotto e arrivano i vasi.", rif: "Ossificazione della diafisi" },
    { domanda: "Con che cosa terminano entrambe le ossificazioni?", opzioni: ["Con la formazione di un osso lamellare", "Con la formazione di cartilagine ialina", "Con la formazione delle sole spicole", "Con la formazione della cartilagine metafisaria"], corretta: 0, spiegazione: "Sia la diretta sia l'indiretta terminano con un osso lamellare.", rif: "Che cos'è" }
  ],
  flashcard: [
    { fronte: "Osteogenesi", retro: "Formazione dell'osso: per ossificazione diretta o indiretta." },
    { fronte: "Ossificazione diretta (intramembranosa)", retro: "Ossa piatte, senza cartilagine: cellule mesenchimali → osteoblasti → matrice → mineralizzazione → osteociti e spicole." },
    { fronte: "Ossificazione mantellare", retro: "Ossificazione diretta dello splancnocranio che usa un abbozzo cartilagineo come guida." },
    { fronte: "Ossificazione indiretta", retro: "Ossa brevi e lunghe: l'abbozzo mesenchimale diventa cartilagine, poi sostituita da osso." },
    { fronte: "Fasi dell'ossificazione indiretta", retro: "1. Maturazione · 2. Calcificazione · 3. Degenerazione · 4. Sostituzione con osso." },
    { fronte: "Ossificazione pericondrale", retro: "Diretta: si ossifica il pericondrio, si crea un manicotto e arrivano i vasi. Nella diafisi viene prima." },
    { fronte: "Ossificazione endocondrale", retro: "Avviene all'interno della diafisi, dopo la pericondrale." },
    { fronte: "Spicole", retro: "Si formano nell'ossificazione diretta, dopo la mineralizzazione, insieme agli osteociti." },
    { fronte: "Crescita in lunghezza", retro: "Grazie alla cartilagine metafisaria, finché la metafisi non si ossifica." },
    { fronte: "Crescita in diametro", retro: "Per tutta la vita, grazie al periostio." },
    { fronte: "Prodotto finale dell'osteogenesi", retro: "Un osso lamellare (sia nella diretta sia nell'indiretta)." },
    { fronte: "Diretta o indiretta: ossa piatte?", retro: "Diretta (intramembranosa)." }
  ]
});
