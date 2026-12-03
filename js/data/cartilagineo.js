/* Sezione: Tessuto cartilagineo */
window.SEZIONI.push({
  id: "cartilagineo",
  titolo: "Tessuto cartilagineo",
  colore: "#9bc53d",
  emoji: "🦴",
  descrizione: "Condrociti, matrice e pericondrio: cartilagine ialina, elastica e fibrosa.",
  intro: "La cartilagine è un connettivo specializzato di <b>sostegno</b>, <b>non vascolarizzato</b>: forma il primo abbozzo dello scheletro del feto.",
  blocchi: [
    { tipo: "titolo", testo: "Caratteristiche generali" },
    { tipo: "testo", testo: "È un connettivo specializzato di sostegno: forma il <b>primo abbozzo fetale dello scheletro</b>, che poi verrà sostituito dal tessuto osseo. Nell'adulto è poco diffuso." },
    { tipo: "schema", radice: "Tessuto cartilagineo", rami: [
      { nome: "1. Cellule", figli: [
        { nome: "Condroblasti", dettaglio: "nel pericondrio, producono la matrice" },
        { nome: "Condrociti", dettaglio: "inglobati nella matrice, in nidi" }
      ] },
      { nome: "2. Matrice extracellulare", figli: [
        { nome: "Fibre", dettaglio: "collagene di tipo II nella ialina" },
        { nome: "Componente amorfa", dettaglio: "consistenza gelatinosa" }
      ] }
    ] },
    { tipo: "definizione", termine: "Pericondrio", testo: "connettivo che circonda la cartilagine e la nutre." },
    { tipo: "attenzione", testo: "La cartilagine <b>NON è vascolarizzata</b>: si nutre dal connettivo che la circonda, il <b>pericondrio</b>." },

    { tipo: "titolo", testo: "Le cellule" },
    { tipo: "confronto", colonne: [
      { titolo: "Condroblasti", voci: [
        "Si trovano nel <b>pericondrio</b>",
        "Producono la matrice (collagene ed elastina)"
      ] },
      { titolo: "Condrociti", voci: [
        "Rotondeggianti, <b>inglobati</b> nella matrice",
        "Divisi in <b>nidi</b> (gruppi isogeni)",
        "Con nucleo e vescicole lipidiche"
      ] }
    ] },
    { tipo: "definizione", termine: "Nidi (gruppi isogeni)", testo: "gruppi di condrociti nella matrice." },

    { tipo: "titolo", testo: "Condrogenesi: come cresce la cartilagine" },
    { tipo: "confronto", colonne: [
      { titolo: "Accrescimento apposizionale", voci: [
        "Protagonisti: i <b>condroblasti</b>",
        "Producono <b>matrice territoriale</b> attorno a sé",
        "Poi diventano condrociti"
      ] },
      { titolo: "Accrescimento interstiziale", voci: [
        "Protagonisti: i <b>condrociti maturi</b>",
        "Si dividono",
        "Producono <b>matrice interterritoriale</b>, fra le cellule"
      ] }
    ] },
    { tipo: "ricorda", testo: "Apposizionale → condroblasti → matrice <b>territoriale</b> (attorno a sé).<br>Interstiziale → condrociti maturi → matrice <b>interterritoriale</b> (fra le cellule)." },

    { tipo: "titolo", testo: "La matrice" },
    { tipo: "lista", voci: [
      "Priva di vascolarizzazione",
      "Fibre di <b>collagene di tipo II</b> nella cartilagine ialina",
      "Componente amorfa",
      "Consistenza <b>gelatinosa</b>"
    ] },

    { tipo: "titolo", testo: "I 3 tipi di cartilagine" },
    { tipo: "tabella", intestazioni: ["Tipo", "Fibre", "Dove si trova", "Caratteristiche"], righe: [
      ["Ialina", "Collagene II", "Cartilagini articolari", "La più abbondante"],
      ["Elastica", "Fibre elastiche", "Padiglione auricolare", "Come la ialina, ma con fibre elastiche"],
      ["Fibrosa", "Collagene I, molto visibile", "Sinfisi pubica, dischi intervertebrali", "Meno cellule"]
    ] },
    { tipo: "illustrazione", id: "cartilagine", didascalia: "Cartilagine ialina, elastica e fibrosa a confronto." },
    { tipo: "attenzione", testo: "La cartilagine <b>fibrosa</b> ha collagene di <b>tipo I</b>, non di tipo II come la ialina." },

    { tipo: "titolo", testo: "Cartilagine metafisaria" },
    { tipo: "definizione", termine: "Cartilagine metafisaria (di coniugazione)", testo: "cartilagine fra <b>diafisi</b> ed <b>epifisi</b>, presente nella fase di crescita." },
    { tipo: "ricorda", testo: "Quando la cartilagine metafisaria si ossifica, la <b>crescita in lunghezza termina</b>. È un processo regolato dagli <b>ormoni</b>." }
  ],
  quiz: [
    { domanda: "Come si nutre la cartilagine?", opzioni: ["Dal pericondrio, perché non è vascolarizzata", "Grazie ai vasi presenti nella matrice", "Attraverso i canali di Havers", "Attraverso i nidi di condrociti"], corretta: 0, spiegazione: "La cartilagine non è vascolarizzata: si nutre dal connettivo che la circonda, il pericondrio.", rif: "Caratteristiche generali" },
    { domanda: "Che tipo di collagene ha la cartilagine <b>fibrosa</b>?", opzioni: ["Tipo I", "Tipo II", "Tipo III", "Tipo IV"], corretta: 0, spiegazione: "La fibrosa ha collagene di tipo I, molto visibile; la ialina ha collagene di tipo II.", rif: "I 3 tipi di cartilagine" },
    { domanda: "Il padiglione auricolare è fatto di cartilagine:", opzioni: ["Elastica", "Ialina", "Fibrosa", "Metafisaria"], corretta: 0, spiegazione: "La cartilagine elastica (come la ialina, ma con fibre elastiche) forma il padiglione auricolare.", rif: "I 3 tipi di cartilagine" },
    { domanda: "Nell'accrescimento <b>interstiziale</b>:", opzioni: ["I condrociti maturi si dividono e producono matrice interterritoriale", "I condroblasti producono matrice territoriale attorno a sé", "Il pericondrio si ossifica formando un manicotto", "Gli osteoblasti sostituiscono la cartilagine"], corretta: 0, spiegazione: "Interstiziale = condrociti maturi → matrice interterritoriale. Apposizionale = condroblasti → matrice territoriale.", rif: "Condrogenesi: come cresce la cartilagine" },
    { domanda: "Che cosa sono i <b>nidi</b> (gruppi isogeni)?", opzioni: ["Gruppi di condrociti nella matrice", "Gruppi di condroblasti nel pericondrio", "Lamelle concentriche attorno a un canale", "Cavità fra le trabecole"], corretta: 0, spiegazione: "I condrociti, inglobati nella matrice, sono raggruppati in nidi (gruppi isogeni).", rif: "Le cellule" },
    { domanda: "Quale affermazione sulla cartilagine è <b>FALSA</b>?", opzioni: ["È riccamente vascolarizzata", "Forma il primo abbozzo fetale dello scheletro", "Ha consistenza gelatinosa", "Nell'adulto è poco diffusa"], corretta: 0, spiegazione: "La cartilagine NON è vascolarizzata: si nutre dal pericondrio.", rif: "Caratteristiche generali" },
    { domanda: "Qual è la cartilagine più abbondante?", opzioni: ["Ialina", "Elastica", "Fibrosa", "Metafisaria"], corretta: 0, spiegazione: "La ialina (collagene II, cartilagini articolari) è la più abbondante.", rif: "I 3 tipi di cartilagine" },
    { domanda: "Che cosa succede quando la cartilagine metafisaria si ossifica?", opzioni: ["Termina la crescita in lunghezza", "Inizia la crescita in diametro", "Inizia la crescita in lunghezza", "La cartilagine diventa elastica"], corretta: 0, spiegazione: "L'ossificazione della cartilagine metafisaria (fra diafisi ed epifisi) chiude la crescita in lunghezza; è regolata dagli ormoni.", rif: "Cartilagine metafisaria" },
    { domanda: "Dove si trovano i <b>condroblasti</b>?", opzioni: ["Nel pericondrio", "Nei nidi, inglobati nella matrice", "Nelle lacune ossee", "Nella cavità midollare"], corretta: 0, spiegazione: "I condroblasti stanno nel pericondrio e producono la matrice; poi diventano condrociti, inglobati in nidi.", rif: "Le cellule" },
    { domanda: "Sinfisi pubica e dischi intervertebrali sono fatti di cartilagine:", opzioni: ["Fibrosa", "Ialina", "Elastica", "Metafisaria"], corretta: 0, spiegazione: "La fibrosa (collagene I, meno cellule) si trova nella sinfisi pubica e nei dischi intervertebrali.", rif: "I 3 tipi di cartilagine" }
  ],
  flashcard: [
    { fronte: "Tessuto cartilagineo", retro: "Connettivo specializzato di sostegno, non vascolarizzato: primo abbozzo fetale dello scheletro." },
    { fronte: "Pericondrio", retro: "Connettivo che circonda la cartilagine e la nutre." },
    { fronte: "Condroblasti", retro: "Nel pericondrio: producono la matrice (collagene ed elastina), poi diventano condrociti." },
    { fronte: "Condrociti", retro: "Rotondeggianti, inglobati nella matrice, divisi in nidi; con nucleo e vescicole lipidiche." },
    { fronte: "Nidi (gruppi isogeni)", retro: "Gruppi di condrociti nella matrice." },
    { fronte: "Accrescimento apposizionale", retro: "I condroblasti producono matrice territoriale attorno a sé, poi diventano condrociti." },
    { fronte: "Accrescimento interstiziale", retro: "I condrociti maturi si dividono e producono matrice interterritoriale." },
    { fronte: "Matrice della cartilagine", retro: "Non vascolarizzata, fibre (collagene II nella ialina) + componente amorfa: consistenza gelatinosa." },
    { fronte: "Cartilagine ialina", retro: "Collagene II, cartilagini articolari; la più abbondante." },
    { fronte: "Cartilagine elastica", retro: "Come la ialina ma con fibre elastiche: padiglione auricolare." },
    { fronte: "Cartilagine fibrosa", retro: "Collagene I molto visibile, meno cellule: sinfisi pubica, dischi intervertebrali." },
    { fronte: "Cartilagine metafisaria", retro: "Fra diafisi ed epifisi durante la crescita; quando si ossifica finisce la crescita in lunghezza (regolazione ormonale)." }
  ]
});
