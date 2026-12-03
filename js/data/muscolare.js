/* Sezione: Tessuto muscolare */
window.SEZIONI.push({
  id: "muscolare",
  titolo: "Tessuto muscolare",
  colore: "#3fa7d6",
  emoji: "💪",
  descrizione: "Muscolo scheletrico, cardiaco e liscio: sarcomero, contrazione e giunzione neuromuscolare.",
  intro: "Il tessuto muscolare è <b>liscio</b> o <b>striato</b>; lo striato comprende il muscolo <b>scheletrico</b> e quello <b>cardiaco</b>.",
  blocchi: [
    { tipo: "titolo", testo: "Tipi di tessuto muscolare" },
    { tipo: "schema", radice: "Tessuto muscolare", rami: [
      { nome: "Liscio", dettaglio: "senza bande, involontario" },
      { nome: "Striato", dettaglio: "con bande", figli: [
        { nome: "Scheletrico", dettaglio: "volontario" },
        { nome: "Cardiaco", dettaglio: "involontario" }
      ] }
    ] },
    { tipo: "definizione", termine: "Cellule mioepiteliali", testo: "cellule di natura <b>epiteliale</b> ma <b>contrattili</b> come il liscio: circondano le ghiandole e le \"spremono\" per far uscire il secreto." },
    { tipo: "illustrazione", id: "tre-muscoli", didascalia: "Muscolo scheletrico, cardiaco e liscio a confronto." },

    { tipo: "titolo", testo: "Muscolo scheletrico" },
    { tipo: "lista", titolo: "Funzioni", voci: [
      "Movimento",
      "Mantenimento della postura e della temperatura",
      "Contenimento e protezione degli organi"
    ] },
    { tipo: "testo", testo: "È composto da <b>fibre</b> (le cellule) e da <b>connettivo</b>." },
    { tipo: "definizione", termine: "Fibra muscolare", testo: "<b>sincizio polinucleato</b> nato dalla fusione di elementi mononucleati, i <b>mioblasti</b>. Ha bande chiare e scure alternate." },
    { tipo: "schema", radice: "Fascicoli", rami: [
      { nome: "Fibre", dettaglio: "raccolte nei fascicoli", figli: [
        { nome: "Miofibrille", dettaglio: "le fibre sono organizzate in miofibrille", figli: [
          { nome: "Miofilamenti" }
        ] }
      ] }
    ] },

    { tipo: "titolo", testo: "Rivestimenti connettivali" },
    { tipo: "tabella", intestazioni: ["Rivestimento", "Che cosa avvolge", "Posizione"], righe: [
      ["Epimisio", "Tutto il muscolo", "Il più esterno"],
      ["Perimisio", "I fascicoli", "Quello di mezzo"],
      ["Endomisio", "Le singole fibre", "Il più interno"]
    ] },
    { tipo: "illustrazione", id: "muscolo-strati", didascalia: "Epimisio, perimisio ed endomisio in sezione." },

    { tipo: "titolo", testo: "La fibra muscolare" },
    { tipo: "definizione", termine: "Sarcolemma", testo: "la membrana plasmatica che delimita la fibra." },
    { tipo: "definizione", termine: "Sarcoplasma", testo: "il citoplasma della fibra." },
    { tipo: "definizione", termine: "Cellule satelliti", testo: "cellule di riserva, esterne al sarcolemma, che servono a <b>rigenerare</b> le fibre." },

    { tipo: "titolo", testo: "Miofibrille e sarcomero" },
    { tipo: "testo", testo: "Le <b>miofibrille</b> sono allineate in registro, danno le bande e sono la <b>sede della contrazione</b>. Sono fatte di miofilamenti." },
    { tipo: "definizione", termine: "Sarcomero", testo: "l'<b>unità funzionale</b> della miofibrilla, compresa fra due linee Z." },
    { tipo: "tabella", intestazioni: ["Struttura", "Che cos'è"], righe: [
      ["Linea Z", "I confini del sarcomero"],
      ["Banda A", "Scura: filamenti spessi"],
      ["Banda I", "Chiara: filamenti sottili"],
      ["Banda H", "Al centro della banda A"],
      ["Linea M", "Al centro della banda H"]
    ] },
    // da animare: contrazione e rilassamento del sarcomero
    { tipo: "illustrazione", id: "sarcomero", didascalia: "Il sarcomero: linee Z, bande A, I e H, linea M. Contrazione e rilassamento." },
    { tipo: "attenzione", testo: "Non scambiare le bande: <b>A = scura</b> (filamenti spessi), <b>I = chiara</b> (filamenti sottili). La H sta al centro della A, la M al centro della H." },

    { tipo: "titolo", testo: "I miofilamenti" },
    { tipo: "confronto", colonne: [
      { titolo: "Filamenti spessi", voci: [
        "<b>Miosina</b>",
        "2 catene pesanti e 2 coppie di catene leggere",
        "Con le <b>teste</b>"
      ] },
      { titolo: "Filamenti sottili", voci: [
        "2 fili di perle di <b>G-actina</b> che formano la <b>F-actina</b>",
        "Associate: <b>tropomiosina</b> e <b>troponina</b>"
      ] }
    ] },
    { tipo: "tabella", intestazioni: ["Subunità della troponina", "Che cosa lega"], righe: [
      ["Troponina T", "La tropomiosina"],
      ["Troponina C", "Il calcio (fondamentale per la contrazione)"],
      ["Troponina I", "L'actina"]
    ] },
    { tipo: "ricorda", testo: "Troponina <b>T</b> → <b>T</b>ropomiosina; <b>C</b> → <b>C</b>alcio; <b>I</b> → actina." },

    { tipo: "titolo", testo: "Reticolo sarcoplasmatico e tubuli T" },
    { tipo: "definizione", termine: "Reticolo sarcoplasmatico", testo: "il corrispettivo del <b>REL</b>: è una riserva di <b>calcio</b> e avvolge le miofibrille." },
    { tipo: "confronto", colonne: [
      { titolo: "Cisterne fenestrate", voci: ["A livello della banda H"] },
      { titolo: "Cisterne terminali", voci: ["A livello delle bande A e I"] }
    ] },
    { tipo: "definizione", termine: "Tubuli T", testo: "ripiegamenti interni del sarcolemma che portano l'impulso che libera il calcio." },
    { tipo: "definizione", termine: "Triade", testo: "<b>1 tubulo T + 2 cisterne terminali</b>." },

    { tipo: "titolo", testo: "Meccanismo della contrazione" },
    { tipo: "testo", testo: "Il <b>sarcomero si accorcia</b> perché i filamenti sottili <b>scorrono</b> su quelli spessi. Serve energia: è un fenomeno <b>ATP-dipendente</b> che richiede <b>Ca<sup>2+</sup></b>." },
    { tipo: "schema", radice: "Impulso", rami: [
      { nome: "Tubuli T", dettaglio: "il segnale arriva veloce in tutta la cellula", figli: [
        { nome: "Ca²⁺ esce dal reticolo sarcoplasmatico", figli: [
          { nome: "Contatto actina-miosina", figli: [
            { nome: "Il sarcomero si accorcia", dettaglio: "i filamenti sottili scorrono sugli spessi" }
          ] }
        ] }
      ] }
    ] },
    { tipo: "attenzione", testo: "Per la contrazione servono sia l'<b>ATP</b> sia il <b>Ca<sup>2+</sup></b>." },

    { tipo: "titolo", testo: "Tipi di fibre" },
    { tipo: "tabella", intestazioni: ["Fibre", "Ricche di", "Resistenza alla fatica", "Contrazione"], righe: [
      ["Rosse", "Mioglobina", "Resistenti", "–"],
      ["Bianche", "Glicogeno", "Poco resistenti", "Rapide"],
      ["Intermedie", "–", "–", "–"]
    ] },

    { tipo: "titolo", testo: "Giunzione neuromuscolare" },
    { tipo: "testo", testo: "La contrazione ha bisogno dell'<b>impulso nervoso</b>, che arriva al muscolo attraverso la giunzione neuromuscolare." },
    { tipo: "schema", radice: "Giunzione neuromuscolare", rami: [
      { nome: "1. Bottone sinaptico", dettaglio: "rilascia il neurotrasmettitore" },
      { nome: "2. Fessura sinaptica" },
      { nome: "3. Membrana della cellula muscolare" }
    ] },
    { tipo: "illustrazione", id: "giunzione-nm", didascalia: "Giunzione neuromuscolare: bottone sinaptico, fessura sinaptica e membrana della cellula muscolare." },

    { tipo: "titolo", testo: "Muscolo liscio" },
    { tipo: "lista", voci: [
      "<b>Senza striature</b>",
      "Cellule <b>fusiformi</b> con un solo nucleo",
      "Contrazione <b>involontaria</b>, lenta e continua",
      "Presente nell'apparato digerente e nei vasi"
    ] },

    { tipo: "titolo", testo: "Muscolo cardiaco" },
    { tipo: "lista", voci: [
      "<b>Striato</b>: actina e miosina in registro formano sarcomeri",
      "Cellule <b>ramificate</b> e <b>mononucleate</b>",
      "Unite dai <b>dischi intercalari</b> → formano un <b>sincizio funzionale</b>",
      "Innervato dal <b>SNA</b>: involontario",
      "Il reticolo sarcoplasmatico forma <b>diadi</b> con i tubuli T",
      "Battito <b>sincrono</b>: le cellule si contraggono tutte insieme"
    ] },
    { tipo: "definizione", termine: "Dischi intercalari", testo: "uniscono le cellule cardiache con 2 tipi di giunzioni: <b>desmosomi</b> e <b>gap junctions</b>." },
    { tipo: "attenzione", testo: "Scheletrico → <b>triadi</b> (1 tubulo T + 2 cisterne terminali). Cardiaco → <b>diadi</b>. Scheletrico = sincizio <b>polinucleato</b> (fusione dei mioblasti); cardiaco = sincizio <b>funzionale</b> (cellule singole unite dai dischi intercalari)." },

    { tipo: "titolo", testo: "Confronto liscio / scheletrico / cardiaco" },
    { tipo: "confronto", colonne: [
      { titolo: "Liscio", voci: [
        "Senza striature",
        "Cellule fusiformi, 1 nucleo",
        "<b>Involontario</b>",
        "Contrazione lenta e continua",
        "Apparato digerente, vasi"
      ] },
      { titolo: "Scheletrico", voci: [
        "Striato",
        "Fibre = sincizi <b>polinucleati</b> (fusione di mioblasti)",
        "<b>Volontario</b>",
        "Reticolo sarcoplasmatico: <b>triadi</b>",
        "Movimento, postura, temperatura, protezione"
      ] },
      { titolo: "Cardiaco", voci: [
        "Striato",
        "Cellule ramificate, <b>mononucleate</b>, unite dai dischi intercalari",
        "<b>Involontario</b> (SNA)",
        "Reticolo sarcoplasmatico: <b>diadi</b>",
        "Battito sincrono"
      ] }
    ] }
  ],
  quiz: [
    { domanda: "Che cosa lega la <b>troponina C</b>?", opzioni: ["Il calcio", "La tropomiosina", "L'actina", "La miosina"], corretta: 0, spiegazione: "Troponina T → tropomiosina; C → calcio; I → actina.", rif: "I miofilamenti" },
    { domanda: "Partendo dal bordo del sarcomero verso il centro, qual è l'ordine corretto?", opzioni: ["Linea Z → banda I → banda A → banda H → linea M", "Linea M → banda H → banda A → banda I → linea Z", "Linea Z → banda A → banda I → linea M → banda H", "Banda I → linea Z → banda H → banda A → linea M"], corretta: 0, spiegazione: "Il sarcomero è compreso fra due linee Z; la banda I è chiara, la A scura; la H sta al centro della A e la M al centro della H.", rif: "Miofibrille e sarcomero" },
    { domanda: "Come è fatto il muscolo <b>liscio</b>?", opzioni: ["Senza striature, cellule fusiformi con un solo nucleo, involontario", "Striato, cellule ramificate unite da dischi intercalari", "Striato, fibre polinucleate, volontario", "Senza striature, fibre polinucleate, volontario"], corretta: 0, spiegazione: "Liscio: senza striature, cellule fusiformi mononucleate, contrazione involontaria, lenta e continua.", rif: "Muscolo liscio" },
    { domanda: "Che cos'è una <b>triade</b>?", opzioni: ["1 tubulo T + 2 cisterne terminali", "2 tubuli T + 1 cisterna terminale", "1 tubulo T + 1 cisterna terminale", "L'insieme di desmosomi e gap junctions"], corretta: 0, spiegazione: "Triade (muscolo scheletrico) = 1 tubulo T + 2 cisterne terminali. Nel cardiaco si formano diadi.", rif: "Reticolo sarcoplasmatico e tubuli T" },
    { domanda: "Quale descrizione corrisponde al muscolo <b>cardiaco</b>?", opzioni: ["Cellule ramificate e mononucleate, unite dai dischi intercalari in un sincizio funzionale", "Fibre che sono sincizi polinucleati nati dalla fusione dei mioblasti", "Cellule fusiformi senza striature", "Muscolo striato volontario con triadi"], corretta: 0, spiegazione: "Cardiaco: striato, involontario (SNA), cellule ramificate mononucleate, dischi intercalari, diadi, battito sincrono.", rif: "Muscolo cardiaco" },
    { domanda: "Che cosa avvolge l'<b>endomisio</b>?", opzioni: ["Le singole fibre muscolari", "Tutto il muscolo", "I fascicoli", "Il singolo assone"], corretta: 0, spiegazione: "Epimisio → tutto il muscolo; perimisio → fascicoli; endomisio → singole fibre. (L'endonevrio avvolge il singolo assone.)", rif: "Rivestimenti connettivali" },
    { domanda: "Le fibre <b>rosse</b> sono:", opzioni: ["Ricche di mioglobina e resistenti alla fatica", "Ricche di glicogeno, rapide e poco resistenti", "Ricche di glicogeno e resistenti alla fatica", "Povere di mioglobina e rapide"], corretta: 0, spiegazione: "Rosse: mioglobina, resistenti. Bianche: glicogeno, poco resistenti, contrazione rapida.", rif: "Tipi di fibre" },
    { domanda: "Quale affermazione sulla contrazione è <b>FALSA</b>?", opzioni: ["Basta l'ATP: il Ca²⁺ non serve", "È un fenomeno ATP-dipendente", "I filamenti sottili scorrono su quelli spessi", "Il sarcomero si accorcia"], corretta: 0, spiegazione: "Per la contrazione servono sia l'ATP sia il Ca²⁺.", rif: "Meccanismo della contrazione" },
    { domanda: "Qual è la sequenza corretta che porta alla contrazione?", opzioni: ["Impulso → tubuli T → Ca²⁺ esce dal reticolo sarcoplasmatico → contatto actina-miosina → accorciamento", "Impulso → Ca²⁺ entra nel reticolo → tubuli T → accorciamento → contatto actina-miosina", "Contatto actina-miosina → impulso → tubuli T → Ca²⁺ esce", "Tubuli T → accorciamento → impulso → Ca²⁺ esce dal reticolo"], corretta: 0, spiegazione: "L'impulso viaggia nei tubuli T, il Ca²⁺ esce dal reticolo sarcoplasmatico, actina e miosina entrano in contatto e il sarcomero si accorcia.", rif: "Meccanismo della contrazione" },
    { domanda: "Che cosa sono le <b>cellule satelliti</b> del muscolo?", opzioni: ["Cellule di riserva esterne al sarcolemma, che rigenerano le fibre", "Il corrispettivo degli astrociti nel SNP", "Cellule epiteliali contrattili attorno alle ghiandole", "Le cisterne terminali del reticolo sarcoplasmatico"], corretta: 0, spiegazione: "Nel muscolo le cellule satelliti sono cellule di riserva per la rigenerazione. Attenzione: nel tessuto nervoso le \"cellule satelliti\" sono il corrispettivo degli astrociti nel SNP.", rif: "La fibra muscolare" }
  ],
  flashcard: [
    { fronte: "Fibra muscolare scheletrica", retro: "Sincizio polinucleato nato dalla fusione dei mioblasti, con bande chiare e scure." },
    { fronte: "Sarcolemma e sarcoplasma", retro: "Sarcolemma: membrana plasmatica della fibra. Sarcoplasma: il suo citoplasma." },
    { fronte: "Cellule satelliti (muscolo)", retro: "Cellule di riserva esterne al sarcolemma: rigenerano le fibre." },
    { fronte: "Sarcomero", retro: "Unità funzionale della miofibrilla, compresa fra due linee Z." },
    { fronte: "Banda A e banda I", retro: "A: scura, filamenti spessi. I: chiara, filamenti sottili. H al centro della A, M al centro della H." },
    { fronte: "Filamenti spessi e sottili", retro: "Spessi: miosina con le teste. Sottili: F-actina (G-actina) + tropomiosina e troponina." },
    { fronte: "Troponina T, C, I", retro: "T lega la tropomiosina, C il calcio, I l'actina." },
    { fronte: "Reticolo sarcoplasmatico", retro: "Corrispettivo del REL: riserva di calcio che avvolge le miofibrille." },
    { fronte: "Tubuli T", retro: "Ripiegamenti del sarcolemma che portano l'impulso che libera il calcio." },
    { fronte: "Triade / diade", retro: "Triade (scheletrico) = 1 tubulo T + 2 cisterne terminali. Il cardiaco forma diadi." },
    { fronte: "Dischi intercalari", retro: "Uniscono le cellule cardiache con desmosomi e gap junctions: sincizio funzionale." },
    { fronte: "Epimisio, perimisio, endomisio", retro: "Epi: tutto il muscolo · Peri: i fascicoli · Endo: le singole fibre." }
  ]
});
