/* Sezione: Sangue */
window.SEZIONI.push({
  id: "sangue",
  titolo: "Sangue",
  colore: "#d64545",
  emoji: "🩸",
  descrizione: "Plasma, globuli rossi, globuli bianchi e piastrine; emopoiesi ed emocateresi.",
  intro: "Il sangue è un connettivo <b>liquido</b>: poche cellule immerse in molta matrice extracellulare liquida, il <b>plasma</b>.",
  blocchi: [
    { tipo: "titolo", testo: "Che cos'è" },
    { tipo: "definizione", termine: "Sangue", testo: "connettivo liquido di origine <b>mesenchimale</b>, con cellule rade e molta matrice extracellulare liquida." },
    { tipo: "tabella", intestazioni: ["Componente", "Quota", "Che cosa contiene"], righe: [
      ["Parte corpuscolata", "45%", "Globuli rossi + piastrine + circa 1% di globuli bianchi"],
      ["Plasma", "55%", "La matrice extracellulare"]
    ] },
    { tipo: "illustrazione", id: "provetta", didascalia: "Sangue in provetta: 55% plasma e 45% parte corpuscolata." },
    { tipo: "lista", titolo: "Funzioni", voci: [
      "Trasporta i gas disciolti e i prodotti del catabolismo",
      "Distribuisce le sostanze nutritive",
      "Difende il corpo da tossine e patogeni"
    ] },

    { tipo: "titolo", testo: "Plasma" },
    { tipo: "schema", radice: "Plasma", rami: [
      { nome: "Acqua", dettaglio: "92%" },
      { nome: "Proteine plasmatiche", dettaglio: "7%", figli: [
        { nome: "Albumine", dettaglio: "le più presenti, trasportano farmaci" },
        { nome: "Globuline", dettaglio: "immunoglobuline e trasporto" }
      ] },
      { nome: "Soluti", dettaglio: "1%" }
    ] },

    { tipo: "titolo", testo: "Globuli rossi (eritrociti)" },
    { tipo: "definizione", termine: "Eritrociti", testo: "<b>dischi biconcavi</b>, spesso impilati, <b>senza nucleo e senza mitocondri</b>, ricchi di emoglobina." },
    { tipo: "lista", voci: [
      "La forma biconcava li rende <b>più flessibili</b> e dà loro <b>più superficie</b>",
      "Portano O<sub>2</sub> ai tessuti e prendono la CO<sub>2</sub>",
      "Nei <b>capillari polmonari</b> legano O<sub>2</sub> e rilasciano CO<sub>2</sub>"
    ] },
    { tipo: "definizione", termine: "Emoglobina", testo: "proteina di <b>4 subunità</b>; ognuna è legata a un <b>gruppo eme</b> con un atomo di <b>Fe<sup>2+</sup></b> che lega l'O<sub>2</sub>. Le subunità legano anche la CO<sub>2</sub>." },
    { tipo: "illustrazione", id: "eritrocita", didascalia: "Eritrocita a disco biconcavo e molecola di emoglobina con i 4 gruppi eme." },
    { tipo: "ricorda", testo: "Gli eritrociti vivono <b>120 giorni</b>. Non hanno né nucleo né mitocondri." },

    { tipo: "titolo", testo: "Globuli bianchi (leucociti)" },
    { tipo: "definizione", termine: "Leucociti", testo: "cellule <b>nucleate</b> e più grandi, che servono alla <b>difesa</b> e all'eliminazione di sostanze nocive. Vivono da 3-4 giorni ad anni." },
    { tipo: "testo", testo: "Per lo più stanno <b>fuori dal circolo</b>: escono dai vasi e vanno nel connettivo." },
    { tipo: "tabella", intestazioni: ["Termine", "Significato"], righe: [
      ["Diapedesi", "Uscita dal vaso passando fra due cellule endoteliali"],
      ["Chemiotassi", "Spostamento verso il connettivo dopo un segnale chimico"],
      ["Movimento ameboide", "Il tipo di movimento che permette loro di spostarsi"]
    ] },
    { tipo: "illustrazione", id: "diapedesi", didascalia: "Diapedesi: il leucocita esce dal capillare passando fra due cellule endoteliali." },

    { tipo: "titolo", testo: "Classificazione dei leucociti" },
    { tipo: "schema", radice: "Leucociti", rami: [
      { nome: "Granulociti", dettaglio: "granuli con enzimi nel citoplasma", figli: [
        { nome: "Neutrofili", dettaglio: "i più numerosi" },
        { nome: "Eosinofili", dettaglio: "o acidofili" },
        { nome: "Basofili" }
      ] },
      { nome: "Agranulociti", figli: [
        { nome: "Monociti", dettaglio: "nei tessuti → macrofagi" },
        { nome: "Linfociti", dettaglio: "risposta immunitaria specifica", figli: [
          { nome: "NK", dettaglio: "natural killer, risposta innata" },
          { nome: "T", dettaglio: "immunità cellulare", figli: [
            { nome: "Citotossici" },
            { nome: "Helper" },
            { nome: "Di memoria" },
            { nome: "Regolatori" }
          ] },
          { nome: "B", dettaglio: "immunità umorale", figli: [
            { nome: "Plasmacellule", dettaglio: "producono anticorpi" },
            { nome: "Linfociti B di memoria" }
          ] }
        ] }
      ] }
    ] },
    { tipo: "illustrazione", id: "leucociti", didascalia: "Neutrofilo, eosinofilo, basofilo, monocita e linfocita." },

    { tipo: "titolo", testo: "Granulociti" },
    { tipo: "tabella", intestazioni: ["Tipo", "Nucleo / granuli", "Funzione"], righe: [
      ["Neutrofili", "Polimorfonucleati", "Fagociti, prima linea di difesa contro i batteri; i più numerosi"],
      ["Eosinofili (acidofili)", "Nucleo bilobato", "Fagocitosi; modulano le reazioni allergiche"],
      ["Basofili", "Granuli più grandi", "Responsabili delle reazioni allergiche"]
    ] },
    { tipo: "attenzione", testo: "Allergie: gli <b>eosinofili</b> le <b>modulano</b>, i <b>basofili</b> ne sono <b>responsabili</b>." },

    { tipo: "titolo", testo: "Agranulociti" },
    { tipo: "definizione", termine: "Monociti", testo: "i leucociti <b>più grandi</b>, con nucleo <b>a fagiolo</b> e attività fagocitica; nei tessuti diventano <b>macrofagi</b>." },
    { tipo: "testo", testo: "I <b>linfociti</b> sono responsabili della risposta immunitaria specifica:" },
    { tipo: "confronto", colonne: [
      { titolo: "Linfociti NK", voci: ["Natural killer", "Risposta <b>innata</b>"] },
      { titolo: "Linfociti T", voci: ["Immunità <b>cellulare</b>", "Citotossici, helper, di memoria, regolatori"] },
      { titolo: "Linfociti B", voci: ["Immunità <b>umorale</b>", "Diventano <b>plasmacellule</b> che producono <b>anticorpi</b>", "Oppure linfociti B di memoria, che si riattivano se l'antigene si ripresenta"] }
    ] },
    { tipo: "ricorda", testo: "Collegamenti con il connettivo: i <b>monociti</b> diventano <b>macrofagi</b>; i <b>linfociti B</b> diventano <b>plasmacellule</b>, che producono anticorpi." },

    { tipo: "titolo", testo: "Piastrine" },
    { tipo: "definizione", termine: "Piastrine", testo: "frammenti di citoplasma dei <b>megacariociti</b>." },
    { tipo: "lista", voci: [
      "Servono per la <b>coagulazione</b> e l'<b>emostasi</b>: creano il tappo",
      "Si attivano con stimoli infiammatori"
    ] },

    { tipo: "titolo", testo: "Emopoiesi ed emocateresi" },
    { tipo: "confronto", colonne: [
      { titolo: "Emopoiesi", voci: ["<b>Formazione</b> delle cellule del sangue"] },
      { titolo: "Emocateresi", voci: ["<b>Distruzione</b> delle cellule del sangue", "Avviene in fegato e milza"] }
    ] }
  ],
  quiz: [
    { domanda: "In che proporzioni si dividono plasma e parte corpuscolata?", opzioni: ["Plasma 55%, parte corpuscolata 45%", "Plasma 45%, parte corpuscolata 55%", "Plasma 92%, parte corpuscolata 8%", "Plasma 70%, parte corpuscolata 30%"], corretta: 0, spiegazione: "Plasma 55% (matrice extracellulare) e parte corpuscolata 45% (globuli rossi, piastrine, circa 1% di globuli bianchi).", rif: "Che cos'è" },
    { domanda: "Qual è la composizione del plasma?", opzioni: ["92% acqua, 7% proteine, 1% soluti", "55% acqua, 45% proteine", "7% acqua, 92% proteine, 1% soluti", "90% acqua, 9% soluti, 1% proteine"], corretta: 0, spiegazione: "Plasma: acqua 92%, proteine plasmatiche 7% (albumine, globuline), soluti 1%.", rif: "Plasma" },
    { domanda: "Quanto vivono gli eritrociti?", opzioni: ["120 giorni", "3-4 giorni", "30 giorni", "Anni"], corretta: 0, spiegazione: "Gli eritrociti vivono 120 giorni; i leucociti vivono da 3-4 giorni ad anni.", rif: "Globuli rossi (eritrociti)" },
    { domanda: "Quale caratteristica <b>NON</b> appartiene agli eritrociti?", opzioni: ["Hanno nucleo e mitocondri", "Sono dischi biconcavi", "Sono ricchi di emoglobina", "Sono spesso impilati"], corretta: 0, spiegazione: "Gli eritrociti non hanno né nucleo né mitocondri.", rif: "Globuli rossi (eritrociti)" },
    { domanda: "Com'è fatta l'emoglobina?", opzioni: ["4 subunità, ognuna con un gruppo eme che contiene Fe²⁺", "2 subunità, ognuna con un gruppo eme con Fe³⁺", "4 subunità senza ferro, che legano solo la CO₂", "1 subunità con 4 gruppi eme"], corretta: 0, spiegazione: "4 subunità, ciascuna legata a un gruppo eme con un atomo di Fe²⁺ che lega l'O₂; le subunità legano anche la CO₂.", rif: "Globuli rossi (eritrociti)" },
    { domanda: "Che cos'è la <b>diapedesi</b>?", opzioni: ["L'uscita del leucocita dal vaso, passando fra due cellule endoteliali", "Lo spostamento verso il connettivo dopo un segnale chimico", "La formazione delle cellule del sangue", "La distruzione delle cellule del sangue in fegato e milza"], corretta: 0, spiegazione: "Diapedesi = uscita dal vaso fra due cellule endoteliali; chemiotassi = spostamento dopo un segnale chimico.", rif: "Globuli bianchi (leucociti)" },
    { domanda: "Quali sono i leucociti più numerosi?", opzioni: ["I neutrofili", "Gli eosinofili", "I basofili", "I monociti"], corretta: 0, spiegazione: "I neutrofili (polimorfonucleati) sono i più numerosi: prima linea di difesa contro i batteri.", rif: "Granulociti" },
    { domanda: "Nelle reazioni allergiche:", opzioni: ["Gli eosinofili le modulano, i basofili ne sono responsabili", "Gli eosinofili ne sono responsabili, i basofili le modulano", "I neutrofili ne sono i principali responsabili", "I monociti producono gli anticorpi"], corretta: 0, spiegazione: "Eosinofili → modulano le reazioni allergiche; basofili → ne sono responsabili.", rif: "Granulociti" },
    { domanda: "I linfociti B:", opzioni: ["Mediano l'immunità umorale e diventano plasmacellule che producono anticorpi", "Mediano l'immunità cellulare (citotossici, helper, regolatori)", "Sono i natural killer della risposta innata", "Nei tessuti diventano macrofagi"], corretta: 0, spiegazione: "B = immunità umorale (plasmacellule e B di memoria); T = immunità cellulare; NK = risposta innata; i monociti diventano macrofagi.", rif: "Agranulociti" },
    { domanda: "Che cosa sono le piastrine?", opzioni: ["Frammenti di citoplasma dei megacariociti", "Cellule nucleate che servono alla difesa", "Eritrociti invecchiati", "Granulociti senza granuli"], corretta: 0, spiegazione: "Le piastrine sono frammenti di citoplasma dei megacariociti: servono per coagulazione ed emostasi.", rif: "Piastrine" }
  ],
  flashcard: [
    { fronte: "Sangue", retro: "Connettivo liquido di origine mesenchimale: 55% plasma, 45% parte corpuscolata." },
    { fronte: "Plasma", retro: "Matrice extracellulare del sangue: 92% acqua, 7% proteine plasmatiche, 1% soluti." },
    { fronte: "Eritrociti", retro: "Dischi biconcavi senza nucleo né mitocondri, ricchi di emoglobina; vivono 120 giorni." },
    { fronte: "Emoglobina", retro: "4 subunità, ognuna con un gruppo eme e un Fe²⁺ che lega l'O₂; lega anche la CO₂." },
    { fronte: "Diapedesi", retro: "Uscita del leucocita dal vaso passando fra due cellule endoteliali." },
    { fronte: "Chemiotassi", retro: "Spostamento del leucocita verso il connettivo dopo un segnale chimico." },
    { fronte: "Neutrofili", retro: "Polimorfonucleati, i leucociti più numerosi: fagociti, prima linea contro i batteri." },
    { fronte: "Eosinofili e basofili", retro: "Eosinofili: nucleo bilobato, fagocitosi, modulano le allergie. Basofili: granuli più grandi, responsabili delle allergie." },
    { fronte: "Monociti", retro: "I leucociti più grandi, nucleo a fagiolo; nei tessuti diventano macrofagi." },
    { fronte: "Linfociti T, B e NK", retro: "T: immunità cellulare. B: immunità umorale (plasmacellule). NK: risposta innata." },
    { fronte: "Piastrine", retro: "Frammenti di citoplasma dei megacariociti: coagulazione ed emostasi (tappo)." },
    { fronte: "Emopoiesi / emocateresi", retro: "Emopoiesi: formazione delle cellule del sangue. Emocateresi: distruzione, in fegato e milza." }
  ]
});
