/* =========================================================
   app.js — router basato sull'hash e rendering delle pagine
   Rotte:
     #/home
     #/sezione/<id>            (opz. #/sezione/<id>/<ancora>)
     #/quiz/<id>
     #/ripasso
   ========================================================= */
(function () {
  "use strict";

  var C = window.Componenti;
  var SEZIONI = window.SEZIONI || [];
  var main = document.getElementById("contenuto");
  var selettore = document.getElementById("menu-argomenti");
  var btnTema = document.getElementById("tema");
  var mqRidotto = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var pulizie = []; // funzioni da eseguire quando si cambia pagina

  /* ---------- localStorage sicuro ---------- */
  var archivio = {
    get: function (k, def) {
      try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* file:// in alcuni browser o modalità privata */ }
    }
  };

  function trovaSezione(id) {
    for (var i = 0; i < SEZIONI.length; i++) if (SEZIONI[i].id === id) return i;
    return -1;
  }

  function stileAccento(s) {
    return "--accento:" + s.colore + ";--accento-tenue:" + C.rgba(s.colore, 0.38) +
      ";--accento-chiaro:" + C.rgba(s.colore, 0.12);
  }

  function risultatoQuiz(id) {
    return archivio.get("isto-quiz-" + id, null); // { migliore, totale, ultimo }
  }

  /* ---------- tema ---------- */
  function applicaTema(scuro) {
    if (scuro) document.documentElement.setAttribute("data-tema", "scuro");
    else document.documentElement.removeAttribute("data-tema");
    btnTema.setAttribute("aria-pressed", scuro ? "true" : "false");
    btnTema.setAttribute("aria-label", scuro ? "Attiva tema chiaro" : "Attiva tema scuro");
    btnTema.querySelector(".tema-icona").textContent = scuro ? "☀️" : "🌙";
  }
  btnTema.addEventListener("click", function () {
    var scuro = document.documentElement.getAttribute("data-tema") !== "scuro";
    applicaTema(scuro);
    try { localStorage.setItem("isto-tema", scuro ? "scuro" : "chiaro"); } catch (e) {}
  });
  applicaTema(document.documentElement.getAttribute("data-tema") === "scuro");

  /* ---------- menu a tendina ---------- */
  selettore.innerHTML = '<option value="">📚 Argomenti…</option>' + SEZIONI.map(function (s, i) {
    return '<option value="' + C.esc(s.id) + '">' + (i + 1) + ". " + C.esc(s.titolo) + "</option>";
  }).join("");
  selettore.addEventListener("change", function () {
    if (selettore.value) location.hash = "#/sezione/" + selettore.value;
  });

  /* ---------- comparsa dei blocchi durante lo scorrimento ---------- */
  function attivaRivelazione() {
    var el = main.querySelectorAll(".blocco, .rivela");
    if (mqRidotto.matches || !("IntersectionObserver" in window)) {
      el.forEach(function (e) { e.classList.add("visibile"); });
      return;
    }
    var oss = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) { v.target.classList.add("visibile"); oss.unobserve(v.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    el.forEach(function (e) { e.classList.add("da-rivelare"); oss.observe(e); });
    pulizie.push(function () { oss.disconnect(); });
  }

  /* ---------- schemi: verticali se non entrano in larghezza ---------- */
  var mqStretto = window.matchMedia ? window.matchMedia("(max-width: 640px)") : { matches: false };
  function adattaSchemi() {
    main.querySelectorAll(".b-schema").forEach(function (f) {
      if (mqStretto.matches) { f.classList.add("s-verticale"); return; }
      f.classList.remove("s-verticale");
      var area = f.querySelector(".s-scorri");
      if (area && area.scrollWidth > area.clientWidth + 1) f.classList.add("s-verticale");
    });
  }
  var timerSchemi;
  window.addEventListener("resize", function () { clearTimeout(timerSchemi); timerSchemi = setTimeout(adattaSchemi, 120); });

  /* ---------- HOME ---------- */
  function paginaHome() {
    document.title = "Parziale di Istologia";
    var card = SEZIONI.map(function (s, i) {
      var r = risultatoQuiz(s.id);
      var perc = r && r.totale ? Math.round((r.migliore / r.totale) * 100) : 0;
      var etichetta = r && r.totale ? "Quiz: migliore " + r.migliore + "/" + r.totale + " (" + perc + "%)" : (s.quiz && s.quiz.length ? "Quiz non ancora svolto (" + s.quiz.length + " domande)" : "Quiz in preparazione");
      return '<a class="card rivela" href="#/sezione/' + C.esc(s.id) + '" style="' + stileAccento(s) + ";--i:" + i + '">' +
        '<span class="card-num">' + (i + 1) + "</span>" +
        '<span class="card-emoji" aria-hidden="true">' + s.emoji + "</span>" +
        '<span class="card-titolo">' + C.esc(s.titolo) + "</span>" +
        '<span class="card-desc">' + (s.descrizione || s.intro || "") + "</span>" +
        '<span class="progresso" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + perc + '" aria-label="Avanzamento quiz">' +
        '<span class="progresso-barra" style="width:' + perc + '%"></span></span>' +
        '<span class="card-stato">' + etichetta + "</span></a>";
    }).join("");

    var progressi = SEZIONI.map(function (s) {
      var r = risultatoQuiz(s.id);
      var perc = r && r.totale ? Math.round((r.migliore / r.totale) * 100) : null;
      var f = archivio.get("isto-flash-" + s.id, null);
      var note = f && f.conosciute ? f.conosciute.length : 0, totF = (s.flashcard || []).length;
      return '<li style="' + stileAccento(s) + '"><a href="#/quiz/' + C.esc(s.id) + '" title="Vai al quiz">' + s.emoji + " " + C.esc(s.titolo) + "</a>" +
        '<span class="progresso" aria-hidden="true"><span class="progresso-barra" style="width:' + (perc || 0) + '%"></span></span>' +
        '<b class="prog-perc">' + (perc == null ? "–" : perc + "%") + "</b>" +
        '<span class="prog-flash" title="Flashcard segnate come conosciute">🗂️ ' + note + "/" + totF + "</span></li>";
    }).join("");
    var sim = archivio.get("isto-sim", null);

    main.innerHTML =
      '<section class="home">' +
      '<header class="home-testata rivela">' +
      "<h1>Parziale di Istologia</h1>" +
      '<p class="sottotitolo">Appunti ordinati, schemi, quiz e flashcard per prepararsi all\'esame: dal tessuto connettivo al tessuto nervoso.</p>' +
      '<div class="home-azioni"><a class="pulsante" href="#/sezione/' + (SEZIONI[0] ? SEZIONI[0].id : "") + '">Inizia a studiare →</a>' +
      '<a class="pulsante pulsante-sec" href="#/ripasso">🎓 Simulazione d\'esame</a></div>' +
      "</header>" +
      '<div class="griglia">' + card + "</div>" +
      '<section class="progressi rivela" aria-labelledby="titolo-progressi">' +
      '<div class="progressi-testa"><h2 id="titolo-progressi">📈 I tuoi progressi</h2>' +
      '<button type="button" class="pulsante pulsante-sec pulsante-piccolo azzera">Azzera progressi</button></div>' +
      '<p class="piccolo">Miglior punteggio nei quiz di ogni argomento e flashcard che conosci. ' +
      (sim ? "Ultima simulazione d'esame: <b>" + sim.punti + "/" + sim.totale + "</b>" + (sim.data ? " (" + C.esc(sim.data) + ")" : "") + "." : "Simulazione d'esame non ancora svolta.") + "</p>" +
      '<ul class="lista-progressi">' + progressi + "</ul></section></section>";

    main.querySelector(".azzera").addEventListener("click", function () {
      var b = this;
      if (!b.classList.contains("conferma")) {
        b.classList.add("conferma");
        b.textContent = "Confermi? Clicca di nuovo per azzerare";
        setTimeout(function () { if (b.isConnected) { b.classList.remove("conferma"); b.textContent = "Azzera progressi"; } }, 4000);
        return;
      }
      try {
        Object.keys(localStorage).forEach(function (k) {
          if (/^isto-(quiz|flash|sim)/.test(k)) localStorage.removeItem(k);
        });
      } catch (e) {}
      paginaHome();
      attivaRivelazione();
    });
  }

  /* ---------- SEZIONE ---------- */
  function paginaSezione(id, ancora) {
    var idx = trovaSezione(id);
    if (idx < 0) return paginaNonTrovata();
    var s = SEZIONI[idx];
    var prec = SEZIONI[idx - 1], succ = SEZIONI[idx + 1];
    var r = C.renderBlocchi(s.blocchi);
    document.title = s.titolo + " · Istologia";

    var indice = r.indice.length
      ? r.indice.map(function (v) {
          return '<li><a href="#/sezione/' + C.esc(s.id) + "/" + C.esc(v.id) + '" data-ancora="' + C.esc(v.id) + '">' + C.esc(v.testo) + "</a></li>";
        }).join("")
      : '<li class="indice-vuoto">Nessun titolo</li>';
    if (s.flashcard && s.flashcard.length) indice += '<li><a href="#/sezione/' + C.esc(s.id) + '/flashcard" data-ancora="flashcard">🗂️ Flashcard</a></li>';

    var nav =
      '<nav class="nav-sezioni" aria-label="Navigazione tra le sezioni">' +
      (prec ? '<a class="nav-prec" href="#/sezione/' + C.esc(prec.id) + '"><small>← Sezione precedente</small><span>' + C.esc(prec.titolo) + "</span></a>" : "<span></span>") +
      (succ ? '<a class="nav-succ" href="#/sezione/' + C.esc(succ.id) + '"><small>Sezione successiva →</small><span>' + C.esc(succ.titolo) + "</span></a>" : "<span></span>") +
      "</nav>";

    main.innerHTML =
      '<div class="pagina-sezione" style="' + stileAccento(s) + '">' +
      '<button class="indice-apri" type="button" aria-expanded="false" aria-controls="indice">☰ Indice</button>' +
      '<div class="indice-velo" hidden></div>' +
      '<aside class="indice" id="indice" aria-label="Indice della sezione">' +
      '<div class="indice-testa"><span>Indice</span><button class="indice-chiudi" type="button" aria-label="Chiudi indice">✕</button></div>' +
      '<p class="indice-sezione">' + s.emoji + " " + C.esc(s.titolo) + "</p>" +
      "<ol>" + indice + "</ol>" +
      '<a class="pulsante pulsante-piccolo" href="#/quiz/' + C.esc(s.id) + '">✏️ Mettiti alla prova</a>' +
      "</aside>" +
      '<article class="articolo">' +
      '<header class="sezione-testata">' +
      '<p class="sezione-num">Sezione ' + (idx + 1) + " di " + SEZIONI.length + "</p>" +
      '<h1><span aria-hidden="true">' + s.emoji + "</span> " + C.esc(s.titolo) + "</h1>" +
      (s.intro ? '<p class="intro">' + s.intro + "</p>" : "") +
      "</header>" +
      r.html + htmlMazzo(s) +
      '<div class="prova rivela"><p>Hai finito di studiare questa sezione?</p>' +
      '<a class="pulsante" href="#/quiz/' + C.esc(s.id) + '">✏️ Mettiti alla prova</a></div>' +
      nav + "</article></div>";

    montaMazzo(s);
    impostaIndice(ancora);
  }

  function impostaIndice(ancora) {
    var pagina = main.querySelector(".pagina-sezione");
    var pannello = pagina.querySelector(".indice");
    var apri = pagina.querySelector(".indice-apri");
    var velo = pagina.querySelector(".indice-velo");

    function aperto(si) {
      pagina.classList.toggle("indice-aperto", si);
      apri.setAttribute("aria-expanded", si ? "true" : "false");
      velo.hidden = !si;
    }
    apri.addEventListener("click", function () { aperto(true); });
    velo.addEventListener("click", function () { aperto(false); });
    pagina.querySelector(".indice-chiudi").addEventListener("click", function () { aperto(false); });
    function esc(e) { if (e.key === "Escape") aperto(false); }
    document.addEventListener("keydown", esc);
    pulizie.push(function () { document.removeEventListener("keydown", esc); });

    // click sui titoli dell'indice: scorre senza ri-renderizzare la pagina
    pannello.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-ancora]");
      if (!a) return;
      e.preventDefault();
      aperto(false);
      vaiAncora(a.getAttribute("data-ancora"), true);
      history.replaceState(null, "", a.getAttribute("href"));
    });

    // evidenzia il titolo corrente nell'indice
    var titoli = main.querySelectorAll(".b-titolo");
    if (titoli.length && "IntersectionObserver" in window) {
      var link = {};
      pannello.querySelectorAll("a[data-ancora]").forEach(function (a) { link[a.getAttribute("data-ancora")] = a; });
      var spia = new IntersectionObserver(function (voci) {
        voci.forEach(function (v) {
          if (v.isIntersecting) {
            pannello.querySelectorAll("a.attivo").forEach(function (x) { x.classList.remove("attivo"); });
            if (link[v.target.id]) link[v.target.id].classList.add("attivo");
          }
        });
      }, { rootMargin: "-70px 0px -70% 0px" });
      titoli.forEach(function (t) { spia.observe(t); });
      pulizie.push(function () { spia.disconnect(); });
    }

    if (ancora) setTimeout(function () { vaiAncora(ancora, false); }, 30);
  }

  function vaiAncora(id, morbido) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add("visibile");
    el.scrollIntoView({ behavior: morbido && !mqRidotto.matches ? "smooth" : "auto", block: "start" });
  }

  /* ---------- utilità per quiz, flashcard e simulazione ---------- */
  function mescola(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // link al titolo della sezione a cui si riferisce la domanda
  function linkArgomento(s, q) {
    return "#/sezione/" + encodeURIComponent(s.id) + (q.rif ? "/" + C.slug(q.rif) : "");
  }

  // domanda pronta per l'uso: opzioni mescolate, la giusta marcata
  function preparaDomanda(q, s) {
    var opz = q.opzioni.map(function (t, i) { return { t: t, giusta: i === q.corretta }; });
    return { q: q, s: s, opzioni: mescola(opz) };
  }

  function htmlOpzioni(d) {
    return '<div class="quiz-opzioni">' + d.opzioni.map(function (o, i) {
      return '<button type="button" class="opzione" data-i="' + i + '"><span class="opzione-lettera">' + "ABCD"[i] + "</span><span>" + o.t + "</span></button>";
    }).join("") + "</div>";
  }

  function rispostaGiusta(d) {
    for (var i = 0; i < d.opzioni.length; i++) if (d.opzioni[i].giusta) return d.opzioni[i].t;
    return "";
  }

  // elenco delle domande sbagliate con risposta giusta, spiegazione e link all'argomento
  function htmlErrori(errori, mostraSezione) {
    if (!errori.length) return '<p class="nessun-errore">Nessun errore: complimenti! 🎉</p>';
    return '<h2 class="errori-titolo">Da rivedere (' + errori.length + ")</h2>" +
      '<ol class="errori">' + errori.map(function (e) {
        return '<li style="' + stileAccento(e.d.s) + '">' +
          (mostraSezione ? '<span class="errore-sezione">' + e.d.s.emoji + " " + C.esc(e.d.s.titolo) + "</span>" : "") +
          '<p class="errore-domanda">' + e.d.q.domanda + "</p>" +
          (e.scelta ? '<p class="errore-tua">✗ Hai risposto: ' + e.scelta + "</p>" : '<p class="errore-tua">✗ Nessuna risposta</p>') +
          '<p class="errore-giusta">✓ Risposta giusta: ' + rispostaGiusta(e.d) + "</p>" +
          (e.d.q.spiegazione ? '<p class="spiegazione">' + e.d.q.spiegazione + "</p>" : "") +
          '<a class="rivedi" href="' + linkArgomento(e.d.s, e.d.q) + '">📖 Rivedi l\'argomento' + (e.d.q.rif ? ": " + e.d.q.rif : "") + " →</a></li>";
      }).join("") + "</ol>";
  }

  /* ---------- QUIZ di sezione ---------- */
  function paginaQuiz(id) {
    var idx = trovaSezione(id);
    if (idx < 0) return paginaNonTrovata();
    var s = SEZIONI[idx];
    document.title = "Quiz · " + s.titolo;

    var testata = '<header class="sezione-testata"><p class="sezione-num"><a href="#/sezione/' + C.esc(s.id) + '">← Torna a ' + C.esc(s.titolo) + "</a></p>" +
      "<h1>✏️ Quiz: " + C.esc(s.titolo) + "</h1></header>";

    if (!s.quiz || !s.quiz.length) {
      main.innerHTML = '<div class="pagina-stretta" style="' + stileAccento(s) + '">' + testata +
        '<div class="vuoto rivela"><p class="vuoto-emoji">🧪</p><p>Il quiz di questa sezione è <b>in preparazione</b>.</p>' +
        '<a class="pulsante" href="#/sezione/' + C.esc(s.id) + '">Torna agli appunti</a></div></div>';
      return;
    }

    // ordine delle domande e delle risposte mescolato a ogni tentativo
    var domande = mescola(s.quiz).map(function (q) { return preparaDomanda(q, s); });
    var n = 0, punti = 0, errori = [];

    main.innerHTML = '<div class="pagina-stretta" style="' + stileAccento(s) + '">' + testata + '<div class="quiz" aria-live="polite"></div></div>';
    var box = main.querySelector(".quiz");

    function mostraDomanda() {
      var d = domande[n];
      box.innerHTML =
        '<div class="quiz-stato"><span>Domanda ' + (n + 1) + " di " + domande.length + "</span><span>Punteggio: " + punti + "</span></div>" +
        '<div class="progresso" role="progressbar" aria-label="Avanzamento del quiz" aria-valuemin="0" aria-valuemax="' + domande.length + '" aria-valuenow="' + n + '">' +
        '<span class="progresso-barra" style="width:' + Math.round((n / domande.length) * 100) + '%"></span></div>' +
        '<div class="quiz-card entra"><p class="quiz-domanda">' + d.q.domanda + "</p>" + htmlOpzioni(d) +
        '<div class="quiz-feedback"></div></div>';

      box.querySelector(".quiz-opzioni").addEventListener("click", function (e) {
        var b = e.target.closest(".opzione");
        if (!b || box.querySelector(".opzione[disabled]")) return;
        var scelta = d.opzioni[+b.getAttribute("data-i")];
        box.querySelectorAll(".opzione").forEach(function (x, i) {
          x.disabled = true;
          if (d.opzioni[i].giusta) x.classList.add("giusta");
        });
        if (scelta.giusta) { punti++; b.classList.add("pop"); }
        else { b.classList.add("sbagliata", "scuoti"); errori.push({ d: d, scelta: scelta.t }); }
        var ultima = n === domande.length - 1;
        var fb = box.querySelector(".quiz-feedback");
        fb.className = "quiz-feedback entra " + (scelta.giusta ? "fb-ok" : "fb-no");
        fb.innerHTML =
          '<p class="esito ' + (scelta.giusta ? "ok" : "no") + '">' + (scelta.giusta ? "✅ Corretto!" : "❌ Non è corretto.") + "</p>" +
          (d.q.spiegazione ? '<p class="spiegazione">' + d.q.spiegazione + "</p>" : "") +
          '<button type="button" class="pulsante avanti">' + (ultima ? "Vedi il risultato" : "Domanda successiva →") + "</button>";
        box.querySelector(".quiz-stato span:last-child").textContent = "Punteggio: " + punti;
        box.querySelector(".progresso-barra").style.width = Math.round(((n + 1) / domande.length) * 100) + "%";
        var av = box.querySelector(".avanti");
        av.focus({ preventScroll: true });
        // su schermi piccoli il riquadro con la spiegazione può restare sotto: portalo in vista
        if (fb.scrollIntoView) fb.scrollIntoView({ block: "nearest", behavior: mqRidotto.matches ? "auto" : "smooth" });
        av.addEventListener("click", function () { n++; if (n < domande.length) mostraDomanda(); else risultato(); });
      });
    }

    function risultato() {
      var prec = risultatoQuiz(s.id);
      var migliore = Math.max(punti, prec && prec.totale === domande.length ? prec.migliore : 0);
      archivio.set("isto-quiz-" + s.id, { migliore: migliore, totale: domande.length, ultimo: punti });
      var perc = Math.round((punti / domande.length) * 100);
      var msg = perc >= 90 ? "Ottimo lavoro! 🎉" : perc >= 60 ? "Buono, ripassa i punti incerti. 👍" : "Torna sugli appunti e riprova. 💪";
      var succ = SEZIONI[idx + 1];
      box.innerHTML =
        '<div class="quiz-card entra quiz-fine"><p class="quiz-punteggio">' + punti + " / " + domande.length + "</p>" +
        '<div class="progresso"><span class="progresso-barra" style="width:' + perc + '%"></span></div>' +
        "<p>" + msg + '</p><p class="piccolo">Miglior risultato: ' + migliore + " / " + domande.length + (migliore > (prec ? prec.migliore : 0) && prec ? " · nuovo record!" : "") + "</p>" +
        '<div class="home-azioni"><button type="button" class="pulsante riprova">↻ Riprova (nuovo ordine)</button>' +
        '<a class="pulsante pulsante-sec" href="#/sezione/' + C.esc(s.id) + '">Rivedi gli appunti</a>' +
        (succ ? '<a class="pulsante pulsante-sec" href="#/sezione/' + C.esc(succ.id) + '">Sezione successiva →</a>' : "") +
        "</div></div>" +
        '<div class="riepilogo-errori entra">' + htmlErrori(errori, false) + "</div>";
      box.querySelector(".riprova").addEventListener("click", function () { paginaQuiz(id); window.scrollTo(0, 0); });
      window.scrollTo(0, 0);
    }

    mostraDomanda();
  }

  /* ---------- MAZZO DI FLASHCARD in fondo alla sezione ---------- */
  function htmlMazzo(s) {
    if (!s.flashcard || !s.flashcard.length) return "";
    return '<h2 class="blocco b-titolo" id="flashcard">🗂️ Flashcard</h2>' +
      '<section class="mazzo" aria-label="Flashcard della sezione"><p class="mazzo-aiuto">Leggi il termine, prova a dire la definizione e poi gira la carta. ' +
      'Le carte che segni <b>da ripassare</b> tornano dopo poche carte, e la prossima volta saranno le prime del mazzo.</p>' +
      '<div class="mazzo-area"></div></section>';
  }

  function montaMazzo(s) {
    var area = main.querySelector(".mazzo-area");
    if (!area) return;
    var chiave = "isto-flash-" + s.id, tot = s.flashcard.length;
    var coda, noti, daRivedere, girate;

    function salva() {
      var st = archivio.get(chiave, {}) || {};
      var conosciute = (st.conosciute || []).filter(function (i) { return daRivedere.indexOf(i) < 0; });
      noti.forEach(function (i) { if (conosciute.indexOf(i) < 0) conosciute.push(i); });
      archivio.set(chiave, { conosciute: conosciute, ripassare: daRivedere.slice() });
    }

    function nuovoGiro() {
      var st = archivio.get(chiave, {}) || {};
      var prima = (st.ripassare || []).filter(function (i) { return i >= 0 && i < tot; });
      var resto = [];
      for (var i = 0; i < tot; i++) if (prima.indexOf(i) < 0) resto.push(i);
      // le carte "da ripassare" della volta scorsa vengono messe in cima al mazzo
      coda = mescola(prima).concat(mescola(resto));
      noti = []; daRivedere = prima.slice(); girate = 0;
      mostra();
    }

    function contatore() {
      return '<div class="mazzo-contatore" aria-live="polite">' +
        '<span class="cont-ok">✓ Lo so: <b>' + noti.length + "</b></span>" +
        '<span class="cont-no">↻ Da ripassare: <b>' + daRivedere.filter(function (i) { return noti.indexOf(i) < 0; }).length + "</b></span>" +
        '<span>🂠 Nel mazzo: <b>' + coda.length + "</b> / " + tot + "</span></div>" +
        '<div class="progresso"><span class="progresso-barra" style="width:' + Math.round((noti.length / tot) * 100) + '%"></span></div>';
    }

    function mostra() {
      if (!coda.length) {
        area.innerHTML = contatore() +
          '<div class="vuoto entra mazzo-fine"><p class="vuoto-emoji">🎉</p><p>Hai segnato come <b>conosciute</b> tutte le ' + tot + " carte!</p>" +
          '<button type="button" class="pulsante m-ricomincia">↻ Ricomincia il mazzo</button></div>';
        area.querySelector(".m-ricomincia").addEventListener("click", nuovoGiro);
        return;
      }
      var i = coda[0], c = s.flashcard[i], ripasso = daRivedere.indexOf(i) >= 0;
      area.innerHTML = contatore() +
        '<button type="button" class="flashcard entra" aria-label="Gira la carta: ' + C.esc(c.fronte.replace(/<[^>]*>/g, "")) + '">' +
        '<span class="flash-interno"><span class="flash-faccia flash-fronte"><small>' + (ripasso ? "↻ Da ripassare" : "Termine") + "</small><span class=\"flash-testo\">" + c.fronte + "</span><em>Tocca la carta per girarla</em></span>" +
        '<span class="flash-faccia flash-retro"><small>' + c.fronte + '</small><span class="flash-testo">' + c.retro + "</span></span></span></button>" +
        '<div class="flash-nav"><button type="button" class="pulsante pulsante-sec m-no">↻ Da ripassare</button>' +
        '<button type="button" class="pulsante m-si">✓ Lo so</button></div>';
      var card = area.querySelector(".flashcard");
      card.addEventListener("click", function () { card.classList.toggle("girata"); });
      area.querySelector(".m-si").addEventListener("click", function () {
        coda.shift();
        if (noti.indexOf(i) < 0) noti.push(i);
        daRivedere = daRivedere.filter(function (x) { return x !== i; });
        salva(); mostra();
      });
      area.querySelector(".m-no").addEventListener("click", function () {
        coda.shift();
        // torna presto: dopo 2 carte (o in fondo se il mazzo è corto)
        coda.splice(Math.min(2, coda.length), 0, i);
        if (daRivedere.indexOf(i) < 0) daRivedere.push(i);
        salva(); mostra();
      });
    }

    nuovoGiro();
  }

  /* ---------- SIMULAZIONE D'ESAME (#/ripasso) ---------- */
  var NUM_SIM = 20, MINUTI_SIM = 20;

  function pescaDomande() {
    // almeno 2 domande per argomento, le altre pescate a caso fra tutte le rimanenti
    var scelte = [], resto = [];
    SEZIONI.forEach(function (s) {
      var m = mescola(s.quiz || []);
      m.forEach(function (q, i) { (i < 2 ? scelte : resto).push(preparaDomanda(q, s)); });
    });
    scelte = scelte.concat(mescola(resto)).slice(0, NUM_SIM);
    return mescola(scelte);
  }

  function paginaRipasso() {
    document.title = "Simulazione d'esame · Istologia";
    var totaleDomande = SEZIONI.reduce(function (a, s) { return a + (s.quiz ? s.quiz.length : 0); }, 0);
    var ultima = archivio.get("isto-sim", null);
    main.innerHTML = '<div class="pagina-stretta simulazione">' +
      '<header class="sezione-testata"><p class="sezione-num"><a href="#/home">← Home</a></p><h1>🎓 Simulazione d\'esame</h1>' +
      '<p class="intro">' + NUM_SIM + " domande pescate a caso da tutti gli argomenti (" + totaleDomande + " domande disponibili). " +
      "Come all'esame, le risposte giuste le scopri solo alla fine: puoi tornare indietro e cambiare risposta fino alla consegna.</p></header>" +
      '<div class="sim-area"></div></div>';
    var area = main.querySelector(".sim-area");
    var timer = null;
    pulizie.push(function () { clearInterval(timer); });

    function inizio() {
      clearInterval(timer);
      area.innerHTML = '<div class="quiz-card entra sim-inizio">' +
        '<label class="interruttore"><input type="checkbox" class="sim-timer"> <span>⏱️ Timer di ' + MINUTI_SIM + " minuti (allo scadere la prova viene consegnata)</span></label>" +
        (ultima ? '<p class="piccolo">Ultima simulazione: <b>' + ultima.punti + " / " + ultima.totale + "</b>" + (ultima.data ? " · " + C.esc(ultima.data) : "") + "</p>" : "") +
        '<button type="button" class="pulsante sim-via">Inizia la simulazione →</button></div>';
      area.querySelector(".sim-via").addEventListener("click", function () {
        prova(area.querySelector(".sim-timer").checked);
      });
    }

    function prova(conTimer) {
      var domande = pescaDomande(), risposte = domande.map(function () { return -1; }), n = 0;
      var fine = conTimer ? Date.now() + MINUTI_SIM * 60000 : 0;

      function mmss(ms) {
        var t = Math.max(0, Math.ceil(ms / 1000));
        return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
      }
      function aggiornaTimer() {
        var el = area.querySelector(".sim-orologio");
        var resta = fine - Date.now();
        if (el) { el.textContent = "⏱️ " + mmss(resta); el.classList.toggle("urgente", resta < 60000); }
        if (resta <= 0) { clearInterval(timer); consegna(true); }
      }

      function mostra() {
        var d = domande[n], date = risposte.filter(function (r) { return r >= 0; }).length;
        area.innerHTML =
          '<div class="quiz-stato"><span>Domanda ' + (n + 1) + " di " + domande.length + " · " + d.s.emoji + " " + C.esc(d.s.titolo) + "</span>" +
          (conTimer ? '<span class="sim-orologio" role="timer">⏱️ ' + mmss(fine - Date.now()) + "</span>" : "<span>Risposte date: " + date + "/" + domande.length + "</span>") + "</div>" +
          '<div class="progresso"><span class="progresso-barra" style="width:' + Math.round((date / domande.length) * 100) + '%"></span></div>' +
          '<div class="quiz-card entra" style="' + stileAccento(d.s) + '"><p class="quiz-domanda">' + d.q.domanda + "</p>" + htmlOpzioni(d) + "</div>" +
          '<div class="sim-puntini" role="group" aria-label="Vai alla domanda">' + domande.map(function (x, i) {
            return '<button type="button" data-i="' + i + '" class="' + (i === n ? "attuale " : "") + (risposte[i] >= 0 ? "data" : "") + '" aria-label="Domanda ' + (i + 1) + (risposte[i] >= 0 ? ", risposta data" : "") + '">' + (i + 1) + "</button>";
          }).join("") + "</div>" +
          '<div class="flash-nav"><button type="button" class="pulsante pulsante-sec s-prec"' + (n === 0 ? " disabled" : "") + ">← Indietro</button>" +
          (n < domande.length - 1 ? '<button type="button" class="pulsante s-succ">Avanti →</button>' : "") +
          '<button type="button" class="pulsante ' + (n < domande.length - 1 ? "pulsante-sec " : "") + 's-consegna">Consegna ✓</button></div>';
        if (risposte[n] >= 0) area.querySelectorAll(".opzione")[risposte[n]].classList.add("scelta");
        area.querySelector(".quiz-opzioni").addEventListener("click", function (e) {
          var b = e.target.closest(".opzione");
          if (!b) return;
          risposte[n] = +b.getAttribute("data-i");
          area.querySelectorAll(".opzione").forEach(function (x) { x.classList.toggle("scelta", x === b); });
          var p = area.querySelector('.sim-puntini [data-i="' + n + '"]');
          p.classList.add("data");
          var date2 = risposte.filter(function (r) { return r >= 0; }).length;
          area.querySelector(".progresso-barra").style.width = Math.round((date2 / domande.length) * 100) + "%";
          if (!conTimer) area.querySelector(".quiz-stato span:last-child").textContent = "Risposte date: " + date2 + "/" + domande.length;
        });
        area.querySelector(".sim-puntini").addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (b) { n = +b.getAttribute("data-i"); mostra(); }
        });
        area.querySelector(".s-prec").addEventListener("click", function () { if (n > 0) { n--; mostra(); } });
        var succ = area.querySelector(".s-succ");
        if (succ) succ.addEventListener("click", function () { n++; mostra(); });
        area.querySelector(".s-consegna").addEventListener("click", function () {
          var mancano = risposte.filter(function (r) { return r < 0; }).length;
          var b = this;
          if (mancano && !b.classList.contains("conferma")) {
            b.classList.add("conferma");
            b.textContent = "Mancano " + mancano + " risposte: consegna lo stesso";
            return;
          }
          consegna(false);
        });
      }

      function consegna(scaduto) {
        clearInterval(timer);
        var punti = 0, errori = [], perArg = {};
        domande.forEach(function (d, i) {
          var r = risposte[i], ok = r >= 0 && d.opzioni[r].giusta;
          var a = perArg[d.s.id] || (perArg[d.s.id] = { s: d.s, ok: 0, tot: 0 });
          a.tot++;
          if (ok) { punti++; a.ok++; } else errori.push({ d: d, scelta: r >= 0 ? d.opzioni[r].t : "" });
        });
        var argomenti = SEZIONI.filter(function (s) { return perArg[s.id]; }).map(function (s) { return perArg[s.id]; });
        var deboli = argomenti.filter(function (a) { return a.ok / a.tot < 0.6; })
          .sort(function (x, y) { return x.ok / x.tot - y.ok / y.tot; });
        var oggi = new Date();
        var registro = { punti: punti, totale: domande.length, data: oggi.toLocaleDateString("it-IT"), argomenti: {} };
        argomenti.forEach(function (a) { registro.argomenti[a.s.id] = [a.ok, a.tot]; });
        archivio.set("isto-sim", registro);
        ultima = registro;
        var perc = Math.round((punti / domande.length) * 100);
        var voto = Math.round((punti / domande.length) * 30);

        area.innerHTML =
          '<div class="quiz-card entra quiz-fine">' + (scaduto ? '<p class="esito no">⏱️ Tempo scaduto: la prova è stata consegnata.</p>' : "") +
          '<p class="quiz-punteggio">' + punti + " / " + domande.length + "</p>" +
          '<div class="progresso"><span class="progresso-barra" style="width:' + perc + '%"></span></div>' +
          '<p class="piccolo">' + perc + "% di risposte corrette · in trentesimi sarebbe circa " + voto + "/30 (solo indicativo)</p>" +
          '<p class="riepilogo-testo">' + argomenti.map(function (a) { var t = a.s.titolo.replace(/^Tessuto /, ""); return C.esc(t.charAt(0).toUpperCase() + t.slice(1)) + " " + a.ok + "/" + a.tot; }).join(", ") + "</p>" +
          '<div class="home-azioni"><button type="button" class="pulsante sim-ancora">↻ Nuova simulazione</button><a class="pulsante pulsante-sec" href="#/home">Home</a></div></div>' +
          '<div class="quiz-card entra"><h2 class="errori-titolo">Risultato per argomento</h2><ul class="per-argomento">' +
          argomenti.map(function (a) {
            var p = Math.round((a.ok / a.tot) * 100);
            return '<li style="' + stileAccento(a.s) + '"><a href="#/sezione/' + C.esc(a.s.id) + '">' + a.s.emoji + " " + C.esc(a.s.titolo) + "</a>" +
              '<span class="progresso"><span class="progresso-barra" style="width:' + p + '%"></span></span><b>' + a.ok + "/" + a.tot + "</b></li>";
          }).join("") + "</ul>" +
          (deboli.length
            ? '<p class="consiglio">🎯 <b>Concentrati su:</b> ' + deboli.map(function (a) {
                return '<a href="#/sezione/' + C.esc(a.s.id) + '">' + C.esc(a.s.titolo) + "</a> (" + a.ok + "/" + a.tot + ')' +
                  ' · <a href="#/quiz/' + C.esc(a.s.id) + '">quiz</a>';
              }).join("; ") + "</p>"
            : '<p class="consiglio">👏 Nessun argomento sotto il 60%: ripassa solo le domande sbagliate qui sotto.</p>') +
          "</div>" +
          '<div class="riepilogo-errori entra">' + htmlErrori(errori, true) + "</div>";
        area.querySelector(".sim-ancora").addEventListener("click", inizio);
        window.scrollTo(0, 0);
      }

      if (conTimer) timer = setInterval(aggiornaTimer, 1000);
      mostra();
    }

    inizio();
  }

  function paginaNonTrovata() {
    document.title = "Pagina non trovata · Istologia";
    main.innerHTML = '<div class="pagina-stretta"><div class="vuoto"><p class="vuoto-emoji">🔎</p><h1>Pagina non trovata</h1>' +
      '<p>L\'indirizzo non corrisponde a nessuna sezione.</p><a class="pulsante" href="#/home">Torna alla home</a></div></div>';
  }

  /* ---------- ROUTER ---------- */
  var ultimaRotta = null;

  function leggiRotta() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parti = h.split("/").filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { nome: parti[0] || "home", id: parti[1], ancora: parti[2] };
  }

  function render() {
    var r = leggiRotta();

    // stessa sezione, solo ancora diversa: scorri senza ricostruire la pagina
    if (ultimaRotta && r.nome === "sezione" && ultimaRotta.nome === "sezione" && r.id === ultimaRotta.id) {
      ultimaRotta = r;
      if (r.ancora) vaiAncora(r.ancora, true); else window.scrollTo(0, 0);
      return;
    }
    ultimaRotta = r;

    pulizie.forEach(function (f) { f(); });
    pulizie = [];

    switch (r.nome) {
      case "home": paginaHome(); break;
      case "sezione": paginaSezione(r.id, r.ancora); break;
      case "quiz": paginaQuiz(r.id); break;
      case "ripasso": paginaRipasso(); break;
      default: paginaNonTrovata();
    }

    selettore.value = (r.nome === "sezione" || r.nome === "quiz") && trovaSezione(r.id) >= 0 ? r.id : "";
    if (!r.ancora) window.scrollTo(0, 0);

    // transizione morbida fra le pagine
    main.classList.remove("pagina-entra");
    void main.offsetWidth; // riavvia l'animazione
    main.classList.add("pagina-entra");

    adattaSchemi();
    attivaRivelazione();
    if (window.Illustrazioni) window.Illustrazioni.inizializza(main);
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", function () {
    if (window.Illustrazioni) window.Illustrazioni.chiudi();
    render();
  });
  if (!location.hash || location.hash === "#" || location.hash === "#/") {
    history.replaceState(null, "", "#/home");
  }
  render();
})();
