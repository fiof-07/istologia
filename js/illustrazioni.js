/* =========================================================
   illustrazioni.js — illustrazioni SVG disegnate in codice
   window.ILLUSTRAZIONI[id] = "<svg …>…</svg>"   (stringa SVG)
   Le parti interattive (pulsanti, slider) vengono aggiunte da
   window.Illustrazioni.inizializza(), chiamata da app.js.
   Colori: classi .m-* (vedi style.css) basate su variabili CSS,
   così restano leggibili anche con il tema scuro.
   ========================================================= */
(function () {
  "use strict";

  var I = window.ILLUSTRAZIONI = window.ILLUSTRAZIONI || {};
  var INIT = {};
  var mqRidotto = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  /* ---------------- funzioni di disegno ---------------- */
  var n = 0;                       // contatore delle etichette (ordine di comparsa)
  function nuova() { n = 0; }
  function f(v) { return Math.round(v * 10) / 10; }
  function rad(g) { return g * Math.PI / 180; }

  function svg(w, h, titolo, corpo) {
    return '<svg class="ill" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + titolo +
      '" xmlns="http://www.w3.org/2000/svg">' + corpo + "</svg>";
  }

  /* testo su più righe ("\n") */
  function T(x, y, t, cls, anc) {
    var r = String(t).split("\n");
    return '<text x="' + f(x) + '" y="' + f(y) + '"' + (anc && anc !== "start" ? ' text-anchor="' + anc + '"' : "") +
      (cls ? ' class="' + cls + '"' : "") + ">" +
      r.map(function (s, i) { return i ? '<tspan x="' + f(x) + '" dy="17">' + s + "</tspan>" : s; }).join("") + "</text>";
  }

  /* etichetta con linea di richiamo: (px,py) = punto indicato, (tx,ty) = testo */
  function lab(px, py, tx, ty, t, o) {
    o = o || {};
    var anc = o.anc || (tx < px - 2 ? "end" : (tx > px + 2 ? "start" : "middle"));
    var righe = String(t).split("\n").length;
    var lx = tx, ly = ty - 5;
    if (anc === "end") lx = tx + 5;
    else if (anc === "start") lx = tx - 5;
    else ly = ty > py ? ty - 16 : ty + (righe - 1) * 17 + 6;
    var linea = o.senzaLinea ? "" :
      '<path class="richiamo" d="M' + f(px) + " " + f(py) + " L" + f(lx) + " " + f(ly) + '"/>' +
      '<circle class="richiamo-punto" cx="' + f(px) + '" cy="' + f(py) + '" r="2.6"/>';
    return '<g class="etic" style="--n:' + (n++) + '">' + linea + T(tx, ty, t, o.cls, anc) + "</g>";
  }
  /* etichetta senza linea (titoli, scritte) */
  function scritta(x, y, t, cls, anc) {
    return '<g class="etic" style="--n:' + (n++) + '">' + T(x, y, t, cls || "tit", anc || "middle") + "</g>";
  }
  /* titolo + sottotitolo */
  function titolo2(x, y, t, sotto) {
    return '<g class="etic" style="--n:' + (n++) + '">' + T(x, y, t, "tit", "middle") +
      (sotto ? T(x, y + 19, sotto, "pic", "middle") : "") + "</g>";
  }

  function freccia(x1, y1, x2, y2, stile) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 9, w = 5;
    var bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    var s = stile ? ' style="' + stile + '"' : "";
    return '<path class="freccia"' + s + ' d="M' + f(x1) + " " + f(y1) + " L" + f(bx) + " " + f(by) + '"/>' +
      '<path class="freccia-punta"' + (stile ? ' style="fill:' + stile.replace(/.*stroke:([^;]+).*/, "$1") + '"' : "") +
      ' d="M' + f(x2) + " " + f(y2) + " L" + f(bx + w * Math.sin(a)) + " " + f(by - w * Math.cos(a)) +
      " L" + f(bx - w * Math.sin(a)) + " " + f(by + w * Math.cos(a)) + 'Z"/>';
  }

  /* sinusoide da x1 a x2 */
  function onda(x1, x2, y, amp, per, fase) {
    var d = "";
    for (var x = x1; x <= x2 + 0.01; x += 3) {
      d += (x === x1 ? "M" : "L") + f(x) + " " + f(y + amp * Math.sin((x - x1) / per * 2 * Math.PI + (fase || 0))) + " ";
    }
    return d;
  }

  /* generatore pseudo-casuale deterministico (stesso disegno a ogni apertura) */
  function rnd(seme) {
    var s = seme % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }

  /* punti sparsi in un cerchio o in un rettangolo, a distanza minima */
  function sparsi(gen, num, seme, minD, escludi) {
    var R = rnd(seme), p = [], t = 0;
    while (p.length < num && t < num * 80) {
      t++;
      var c = gen(R);
      if (escludi && escludi(c[0], c[1])) continue;
      var ok = true;
      for (var i = 0; i < p.length; i++) {
        var dx = p[i][0] - c[0], dy = p[i][1] - c[1];
        if (dx * dx + dy * dy < minD * minD) { ok = false; break; }
      }
      if (ok) p.push(c);
    }
    return p;
  }
  function inCerchio(cx, cy, r) {
    return function (R) { var a = R() * 2 * Math.PI, d = Math.sqrt(R()) * r; return [cx + d * Math.cos(a), cy + d * Math.sin(a)]; };
  }
  function inRett(x, y, w, h) {
    return function (R) { return [x + R() * w, y + R() * h]; };
  }

  /* curva chiusa morbida passante per i punti (Catmull-Rom) */
  function chiuso(p) {
    var N = p.length, d = "M" + f(p[0][0]) + " " + f(p[0][1]);
    for (var i = 0; i < N; i++) {
      var p0 = p[(i - 1 + N) % N], p1 = p[i], p2 = p[(i + 1) % N], p3 = p[(i + 2) % N];
      d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " +
        f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
    }
    return d + "Z";
  }
  /* curva aperta morbida */
  function aperto(p) {
    var d = "M" + f(p[0][0]) + " " + f(p[0][1]);
    for (var i = 0; i < p.length - 1; i++) {
      var p0 = p[Math.max(i - 1, 0)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(i + 2, p.length - 1)];
      d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " +
        f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
    }
    return d;
  }
  /* sagoma irregolare (cellule) */
  function blob(cx, cy, rx, ry, seme, amp, N) {
    var R = rnd(seme), p = []; N = N || 10;
    for (var i = 0; i < N; i++) {
      var a = i / N * 2 * Math.PI, k = 1 + (R() * 2 - 1) * amp;
      p.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
    }
    return chiuso(p);
  }
  /* albero ramificato (dendriti, processi): restituisce i path e le punte */
  function albero(x, y, ang, len, w, prof, R, out, punte) {
    var x2 = x + len * Math.cos(ang), y2 = y + len * Math.sin(ang);
    var mx = (x + x2) / 2 + (R() - 0.5) * len * 0.3, my = (y + y2) / 2 + (R() - 0.5) * len * 0.3;
    out.push('<path d="M' + f(x) + " " + f(y) + " Q" + f(mx) + " " + f(my) + " " + f(x2) + " " + f(y2) + '" style="stroke-width:' + f(w) + '"/>');
    if (prof > 0) {
      var sp = 0.35 + R() * 0.3;
      albero(x2, y2, ang - sp, len * 0.7, w * 0.62, prof - 1, R, out, punte);
      albero(x2, y2, ang + sp, len * 0.7, w * 0.62, prof - 1, R, out, punte);
    } else if (punte) punte.push([x2, y2]);
  }
  function piuVicino(lista, x, y) {
    var m = null, md = 1e9;
    lista.forEach(function (p) { var d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y); if (d < md) { md = d; m = p; } });
    return m;
  }
  function cerchio(cx, cy, r, cls, stile) {
    return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"' + (cls ? ' class="' + cls + '"' : "") + (stile ? ' style="' + stile + '"' : "") + "/>";
  }
  function ellisse(cx, cy, rx, ry, cls, rot, stile) {
    return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '"' + (cls ? ' class="' + cls + '"' : "") +
      (rot ? ' transform="rotate(' + f(rot) + " " + f(cx) + " " + f(cy) + ')"' : "") + (stile ? ' style="' + stile + '"' : "") + "/>";
  }
  function rett(x, y, w, h, rx, cls, stile) {
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '"' +
      (cls ? ' class="' + cls + '"' : "") + (stile ? ' style="' + stile + '"' : "") + "/>";
  }
  function path(d, cls, stile) {
    return '<path d="' + d + '"' + (cls ? ' class="' + cls + '"' : "") + (stile ? ' style="' + stile + '"' : "") + "/>";
  }
  /* pannello ritagliato: il contenuto non esce dal riquadro */
  function pannello(x, y, w, h, contenuto, bordo) {
    return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + contenuto + "</svg>" +
      (bordo === false ? "" : rett(x, y, w, h, 10, "", "fill:none;stroke:var(--testo-tenue);stroke-width:1.2;opacity:.6"));
  }
  /* cellula semplice: citoplasma + nucleo */
  function cellula(cx, cy, r, rn, clsC, clsN) {
    return cerchio(cx, cy, r, clsC || "m-cito") + cerchio(cx, cy, rn, clsN || "m-nuc");
  }

  /* =====================================================
     TESSUTO CONNETTIVO
     ===================================================== */

  /* Collagene: 3 catene → tripla elica → fibra (animata) */
  I["collagene"] = (function () {
    nuova();
    var c = [], col = ["var(--accento)", "var(--i-c2)", "var(--i-c3)"];
    c.push(scritta(100, 28, "1. Catene polipeptidiche"), scritta(300, 28, "2. Tripla elica"), scritta(530, 28, "3. Fibra collagene"));

    // 1. tre catene separate
    [100, 135, 170].forEach(function (y, i) {
      c.push(path(onda(30, 170, y, 5, 16, i), "anim catena-singola", "fill:none;stroke-width:3;stroke:" + col[i] + ";animation-delay:" + (-i) + "s"));
    });
    c.push(freccia(180, 135, 218, 135));

    // 2. tripla elica (che "gira")
    var el = "";
    for (var i = 0; i < 3; i++) {
      var d = onda(-90, 260, 40, 16, 42, i * 2 * Math.PI / 3);
      el += path(d, "", "fill:none;stroke:var(--superficie);stroke-width:7") + path(d, "", "fill:none;stroke-width:3.2;stroke:" + col[i]);
    }
    c.push('<svg x="228" y="95" width="150" height="80" viewBox="0 0 150 80"><g class="anim anim-elica">' + el + "</g></svg>");

    // membrana cellulare: la sintesi inizia dentro e finisce fuori
    c.push(path("M405 62 V250", "tratteggio", "stroke-width:2"));
    c.push(freccia(382, 135, 432, 135));
    c.push(scritta(398, 54, "← dentro la cellula", "pic", "end"), scritta(412, 54, "fuori →", "pic", "start"));

    // 3. fibra: triple eliche affiancate e sfalsate (polimerizzazione)
    var mol = "", k = 0;
    for (var r = 0; r < 8; r++) {
      var y = 72 + r * 18, off = (r * 17) % 68;
      for (var x = -off; x < 180; x += 68) {
        mol += '<rect class="anim molecola m-acc2" style="--k:' + (k++ % 24) + '" x="' + x + '" y="' + y + '" width="60" height="9" rx="4.5"/>';
      }
    }
    c.push(rett(440, 64, 180, 156, 14, "", "fill:none;stroke:var(--accento);stroke-dasharray:4 4;opacity:.7"));
    c.push(pannello(440, 64, 180, 156, '<g transform="translate(0,-64)">' + mol + "</g>", false));

    c.push(lab(100, 182, 100, 215, "3 catene\npolipeptidiche"));
    c.push(lab(199, 130, 199, 72, "si avvolgono\na spirale"));
    c.push(lab(303, 175, 303, 215, "tripla elica"));
    c.push(lab(405, 238, 395, 290, "membrana cellulare", { anc: "middle" }));
    c.push(lab(530, 220, 540, 250, "polimerizzazione\ndelle triple eliche", { anc: "middle" }));
    return svg(640, 300, "Formazione della fibra collagene", c.join(""));
  })();

  /* Cellule del connettivo */
  I["cellule-connettivo"] = (function () {
    nuova();
    var c = [];
    // fibre della matrice sullo sfondo
    var fibre = "";
    [[40, 6, 70], [262, 5, 90], [282, 4, 60]].forEach(function (v, i) {
      fibre += path(onda(0, 640, v[0], v[1], v[2], i), "", "fill:none;stroke:var(--accento-tenue);stroke-width:5;opacity:.6");
    });
    fibre += path(onda(0, 640, 22, 4, 50, 2), "", "fill:none;stroke:var(--testo-tenue);stroke-width:1;opacity:.35");
    c.push(fibre);

    // fibroblasto: a fuso
    c.push('<g class="parte">' + path(chiuso([[18, 124], [55, 106], [88, 101], [124, 106], [152, 116], [124, 133], [88, 140], [52, 136]]), "m-cito") +
      ellisse(88, 120, 22, 8, "m-nuc", -4) + "</g>");
    // mastocita: rotondo, pieno di granuli
    var gr = sparsi(inCerchio(245, 120, 34), 46, 7, 7.2, function (x, y) { return (x - 245) * (x - 245) + (y - 120) * (y - 120) < 15 * 15; });
    c.push('<g class="parte">' + cerchio(245, 120, 40, "m-cito") + cerchio(245, 120, 11, "m-nuc") +
      gr.map(function (p) { return cerchio(p[0], p[1], 3.2, "m-gran"); }).join("") + "</g>");
    // macrofago: sagoma irregolare con fagosomi
    c.push('<g class="parte">' + path(blob(405, 120, 50, 42, 11, 0.2, 12), "m-cito") +
      ellisse(392, 130, 15, 10, "m-nuc", -15) +
      cerchio(420, 103, 11, "m-sup") + rett(414, 100, 12, 5, 2.5, "m-blu") +
      cerchio(428, 140, 7, "m-sup") +
      rett(450, 84, 13, 6, 3, "m-blu", "transform:rotate(-30deg);transform-box:fill-box;transform-origin:center") + "</g>");
    // plasmacellula: nucleo eccentrico, produce anticorpi
    var crom = "";
    for (var i = 0; i < 7; i++) { var a = i / 7 * 2 * Math.PI; crom += cerchio(542 + 9 * Math.cos(a), 120 + 9 * Math.sin(a), 2.4, "m-gran"); }
    var y = function (x, yy) { return path("M" + x + " " + yy + " v-8 m0 0 l-5 -6 m5 6 l5 -6", "s-acc", "stroke-width:2"); };
    c.push('<g class="parte">' + ellisse(560, 120, 40, 30, "m-cito") +
      path("M572 98 Q588 120 572 142 M581 101 Q597 120 581 139", "s-nuc", "opacity:.6") +
      cerchio(542, 120, 15, "m-nuc") + crom + cerchio(542, 120, 2.4, "m-gran") +
      y(612, 86) + y(618, 158) + y(600, 62) + "</g>");

    c.push(lab(88, 121, 58, 64, "nucleo"));
    c.push(lab(266, 100, 290, 64, "granuli", { anc: "start" }));
    c.push(lab(421, 103, 455, 50, "batterio\nfagocitato", { anc: "start" }));
    c.push(lab(612, 80, 630, 46, "anticorpi", { anc: "end" }));
    c.push(titolo2(85, 200, "Fibroblasto", "le più abbondanti,\nproducono la matrice"));
    c.push(titolo2(245, 200, "Mastocita", "istamina, eparina,\nrecettori IgE"));
    c.push(titolo2(405, 200, "Macrofago", "fagocita e presenta\ngli antigeni"));
    c.push(titolo2(560, 200, "Plasmacellula", "produce anticorpi"));
    c.push(lab(330, 262, 330, 296, "fibre della matrice"));
    return svg(640, 300, "Le cellule del connettivo", c.join(""));
  })();

  /* =====================================================
     TESSUTO ADIPOSO
     ===================================================== */
  I["adipociti"] = (function () {
    nuova();
    var c = [];
    c.push(scritta(160, 28, "Bianco · uniloculare"), scritta(450, 28, "Bruno · multiloculare"));
    // uniloculare: una goccia enorme, nucleo schiacciato di lato
    c.push('<g class="parte">' + cerchio(160, 155, 105, "m-cito") + cerchio(168, 155, 95, "m-giallo", "stroke-width:.8") +
      ellisse(66, 152, 7.5, 27, "m-nuc") + "</g>");
    c.push('<g class="etic" style="--n:' + (n++) + '">' + T(170, 152, "1 sola goccia", "nohalo", "middle") + T(170, 170, "lipidica", "nohalo", "middle") + "</g>");
    // multiloculare: tante gocce, nucleo centrale, tanti mitocondri
    var R = rnd(5), gocce = [], mito = [];
    for (var gy = -84; gy <= 84; gy += 29) {
      for (var gx = -84; gx <= 84; gx += 31) {
        var x = 450 + gx + ((gy / 29) % 2 ? 15 : 0) + (R() - 0.5) * 6, y = 155 + gy + (R() - 0.5) * 6;
        var d = Math.hypot(x - 450, y - 155);
        if (d < 80 && d > 30) gocce.push([x, y, 9 + R() * 4]);
        var mx = x + 15, my = y + 13, md = Math.hypot(mx - 450, my - 155);
        if (md < 78 && md > 28) mito.push([mx, my, R() * 180]);
      }
    }
    c.push('<g class="parte">' + path(blob(450, 155, 98, 94, 21, 0.05, 14), "m-bruno") +
      gocce.map(function (g) { return cerchio(g[0], g[1], g[2], "m-giallo", "stroke-width:.8"); }).join("") +
      mito.map(function (m) { return ellisse(m[0], m[1], 6.5, 3.2, "m-mito", m[2]); }).join("") +
      cerchio(450, 155, 18, "m-nuc") + "</g>");
    var g1 = piuVicino(gocce, 510, 95), m1 = piuVicino(mito, 525, 170);
    c.push(lab(66, 165, 30, 292, "nucleo eccentrico", { anc: "start" }));
    c.push(scritta(160, 318, "«anello con castone» · riserva energetica", "pic"));
    c.push(lab(g1[0], g1[1], 565, 70, "tante gocce\nlipidiche", { anc: "start" }));
    c.push(lab(m1[0], m1[1], 565, 160, "tanti mitocondri", { anc: "start" }));
    c.push(lab(450, 160, 565, 240, "nucleo centrale", { anc: "start" }));
    c.push(scritta(450, 318, "termogenesi (neonato)", "pic"));
    return svg(680, 330, "Adipocita uniloculare e multiloculare", c.join(""));
  })();

  /* =====================================================
     TESSUTO CARTILAGINEO
     ===================================================== */
  function nido(x, y, k, R) {
    var off = { 1: [[0, 0]], 2: [[-9, 0], [9, 0]], 3: [[-9, -7], [9, -7], [0, 8]], 4: [[-9, -8], [9, -8], [-9, 8], [9, 8]] }[k];
    return off.map(function (o) {
      var cx = x + o[0], cy = y + o[1];
      return cerchio(cx, cy, 8.6, "m-sup", "stroke-width:.8") + cerchio(cx, cy, 7, "m-cito") +
        cerchio(cx + 1, cy - 1, 2.8, "m-nuc") + cerchio(cx - 3, cy + 3, 1.6, "m-giallo", "stroke:none");
    }).join("");
  }

  I["cartilagine"] = (function () {
    nuova();
    var c = [], R = rnd(3);
    // IALINA (grande, con tutte le etichette)
    var nidi = [[60, 95, 3], [170, 88, 2], [112, 160, 4], [205, 170, 2], [45, 205, 2], [160, 222, 3]];
    var ia = rett(0, 0, 250, 240, 0, "m-carti", "stroke:none");
    ia += rett(0, 0, 250, 36, 0, "m-collagene", "stroke:none");
    for (var i = 0; i < 3; i++) ia += path(onda(0, 250, 8 + i * 9, 2, 40, i), "s-tenue", "opacity:.45");
    for (var x = 18; x < 250; x += 46) ia += ellisse(x, 26, 13, 3.4, "m-nuc");          // condroblasti
    for (x = 40; x < 250; x += 62) ia += ellisse(x, 50, 9, 5, "m-cito") + ellisse(x, 50, 3.5, 2.4, "m-nuc"); // giovani condrociti
    nidi.forEach(function (v) { ia += ellisse(v[0], v[1], 26 + v[2] * 2, 22 + v[2] * 1.5, "", 0, "fill:var(--accento-tenue);opacity:.75"); });
    nidi.forEach(function (v) { ia += nido(v[0], v[1], v[2], R); });
    c.push('<g class="parte">' + pannello(170, 40, 250, 240, ia) + "</g>");
    c.push(scritta(295, 28, "Ialina"));
    c.push(lab(200, 55, 155, 50, "pericondrio"));
    c.push(lab(234, 66, 155, 82, "condroblasti"));
    c.push(lab(230, 135, 155, 128, "nido\n(gruppo isogeno)"));
    c.push(lab(273 + 0, 40 + 150, 155, 182, "condrocita"));
    c.push(lab(170 + 112 - 34, 40 + 160, 155, 222, "matrice territoriale"));
    c.push(lab(170 + 140, 40 + 125, 155, 262, "matrice (collagene II)"));
    c.push(scritta(295, 302, "la più abbondante\ncartilagini articolari", "pic"));

    // ELASTICA
    var el = rett(0, 0, 125, 240, 0, "m-carti", "stroke:none");
    var R2 = rnd(17), fib = "";
    for (i = 0; i < 16; i++) {
      var px = R2() * 125, py = R2() * 240, p = [[px, py]];
      for (var j = 0; j < 4; j++) { px += (R2() - 0.5) * 60; py += (R2() - 0.5) * 50; p.push([px, py]); }
      fib += path(aperto(p), "", "fill:none;stroke:var(--testo-tenue);stroke-width:1.3;opacity:.75");
    }
    el += fib;
    [[35, 50, 2], [90, 105, 3], [40, 160, 2], [88, 210, 2]].forEach(function (v) {
      el += ellisse(v[0], v[1], 24, 20, "", 0, "fill:var(--accento-tenue);opacity:.6") + nido(v[0], v[1], v[2], R);
    });
    c.push('<g class="parte">' + pannello(440, 40, 125, 240, el) + "</g>");
    c.push(scritta(502, 28, "Elastica"));
    c.push(scritta(502, 302, "fibre elastiche\npadiglione auricolare", "pic"));

    // FIBROSA
    var fi = rett(0, 0, 125, 240, 0, "m-collagene", "stroke:none");
    for (i = 0; i < 6; i++) fi += path(onda(-10, 140, 14 + i * 44, 4, 70, i), "", "fill:none;stroke:var(--i-cito-s);stroke-width:14;opacity:.55");
    for (i = 0; i < 5; i++) for (x = 18 + (i % 2) * 20; x < 125; x += 42) fi += cerchio(x, 36 + i * 44, 6, "m-cito") + cerchio(x, 36 + i * 44, 2.4, "m-nuc");
    c.push('<g class="parte">' + pannello(585, 40, 125, 240, fi) + "</g>");
    c.push(scritta(647, 28, "Fibrosa"));
    c.push(scritta(647, 302, "collagene I\nmeno cellule\ndischi intervertebrali", "pic"));
    return svg(720, 345, "Cartilagine ialina, elastica e fibrosa", c.join(""));
  })();

  /* =====================================================
     TESSUTO OSSEO
     ===================================================== */
  I["cellule-osso"] = (function () {
    nuova();
    var c = [];
    // matrice ossea con la fossetta di riassorbimento sotto l'osteoclasto
    c.push(path("M0 175 L440 175 C470 175 480 212 530 213 C580 214 590 175 620 175 L680 175 L680 330 L0 330 Z", "m-osso"));
    [232, 262, 292, 318].forEach(function (y, i) { c.push(path(onda(0, 680, y, 2, 120, i), "", "fill:none;stroke:var(--i-osso-s);opacity:.35")); });

    // osteoprogenitrice → osteoblasti → osteocita
    c.push('<g class="parte">' + path(chiuso([[30, 120], [55, 110], [85, 108], [112, 116], [86, 128], [55, 130]]), "m-cito") + ellisse(70, 119, 13, 5, "m-nuc") + "</g>");
    c.push(freccia(118, 122, 150, 145));
    var ob = "";
    for (var i = 0; i < 5; i++) {
      var x = 160 + i * 44;
      ob += rett(x, 134, 40, 40, 8, "m-cito") + cerchio(x + 20, 150, 8, "m-nuc");
      if (i) ob += path("M" + (x - 2) + " 146 v8", "s-acc", "stroke-width:2");
    }
    c.push('<g class="parte">' + ob + "</g>");
    // osteocita nella lacuna con i canalicoli
    var can = [], ang = [-100, -60, -20, 20, 60, 110, 150, 200, 240];
    ang.forEach(function (a, k) {
      var L = 26 + (k % 3) * 8, x1 = 270 + 18 * Math.cos(rad(a)), y1 = 255 + 9 * Math.sin(rad(a));
      var x2 = 270 + (18 + L) * Math.cos(rad(a)), y2 = 255 + (9 + L * 0.8) * Math.sin(rad(a));
      can.push([x1, y1, x2, y2]);
    });
    c.push('<g class="parte">' + can.map(function (k) { return path("M" + f(k[0]) + " " + f(k[1]) + " L" + f(k[2]) + " " + f(k[3]), "s-tenue", "stroke-width:1.2"); }).join("") +
      ellisse(270, 255, 21, 12, "m-sup") + ellisse(270, 255, 17, 9, "m-cito") + ellisse(270, 255, 6, 4, "m-nuc") + "</g>");
    c.push(freccia(268, 180, 268, 236));
    // osteoclasto nella fossetta
    var oc = path(blob(530, 168, 64, 36, 5, 0.07, 12), "m-acc2") + path(onda(478, 582, 200, 3, 7), "s-acc", "stroke-width:1.5");
    [[503, 162], [520, 154], [540, 158], [558, 166]].forEach(function (p) { oc += cerchio(p[0], p[1], 7, "m-nuc"); });
    [[490, 207], [510, 210], [532, 211], [552, 210], [570, 206]].forEach(function (p) { oc += cerchio(p[0], p[1], 2.2, "m-pieno"); });
    c.push('<g class="parte">' + oc + "</g>");
    c.push(freccia(600, 200, 628, 150, "stroke:var(--accento)"));
    c.push(scritta(636, 142, "Ca²⁺", "tit", "start"));

    c.push(lab(70, 110, 70, 80, "osteoprogenitrice"));
    c.push(lab(226, 136, 226, 60, "osteoblasti\n(sintetizzano la matrice)"));
    c.push(scritta(278, 214, "rimane inglobato", "pic", "start"));
    c.push(lab(287, 255, 380, 262, "osteocita nella lacuna", { anc: "start" }));
    c.push(lab(can[3][2], can[3][3], 380, 292, "canalicoli", { anc: "start" }));
    c.push(lab(530, 134, 530, 60, "osteoclasto\n(da monociti/macrofagi)"));
    c.push(lab(530, 211, 600, 290, "riassorbe la matrice\ncon enzimi litici", { anc: "middle" }));
    c.push(scritta(20, 318, "matrice ossea mineralizzata", "pic", "start"));
    return svg(680, 330, "Le cellule dell'osso", c.join(""));
  })();

  I["osteone"] = (function () {
    nuova();
    var c = [];
    c.push(rett(20, 80, 620, 240, 18, "m-osso"));
    // lamelle interstiziali (frammenti) fra gli osteoni
    [34, 46, 58].forEach(function (r) {
      c.push(path("M" + (330 - r) + " 80 A" + r + " " + r + " 0 0 0 " + (330 + r) + " 80", "", "fill:none;stroke:var(--i-osso-s);opacity:.5"));
      c.push(path("M" + (330 - r) + " 320 A" + r + " " + r + " 0 0 1 " + (330 + r) + " 320", "", "fill:none;stroke:var(--i-osso-s);opacity:.5"));
    });
    var osteociti = [];
    function osteone(cx, cy) {
      var o = cerchio(cx, cy, 105, "m-osso", "stroke-width:2.2");
      [93, 81, 69, 57, 45, 33].forEach(function (r) { o += cerchio(cx, cy, r, "", "fill:none;stroke:var(--i-osso-s);stroke-width:.9;opacity:.85"); });
      [39, 51, 63, 75, 87, 99].forEach(function (r, k) {
        var num = Math.floor(2 * Math.PI * r / 36);
        for (var i = 0; i < num; i++) {
          var a = i / num * 2 * Math.PI + k * 0.4, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
          o += path("M" + f(cx + (r - 6) * Math.cos(a)) + " " + f(cy + (r - 6) * Math.sin(a)) + " L" + f(cx + (r + 6) * Math.cos(a)) + " " + f(cy + (r + 6) * Math.sin(a)), "s-tenue", "stroke-width:.6");
          o += ellisse(x, y, 5, 2.4, "m-nuc", a * 180 / Math.PI + 90);
          osteociti.push([x, y]);
        }
      });
      return o;
    }
    c.push('<g class="parte">' + osteone(190, 200) + "</g>", '<g class="parte">' + osteone(470, 200) + "</g>");
    // canale di Volkmann (trasversale) che collega i due canali di Havers
    c.push(rett(205, 192, 250, 16, 6, "m-sup") + path("M205 200 L455 200", "s-rosso", "stroke-width:3"));
    // canali di Havers con i vasi
    [190, 470].forEach(function (cx) {
      c.push(cerchio(cx, 200, 22, "m-sup", "stroke-width:1.8") + cerchio(cx - 7, 199, 6, "m-rosso") + cerchio(cx + 7, 202, 7, "m-blu"));
    });
    var oc = piuVicino(osteociti, 508, 135);
    c.push(lab(182, 192, 118, 42, "canale di Havers\n(centrale, vasi)"));
    c.push(lab(330, 196, 330, 40, "canale di Volkmann\n(trasversale)"));
    c.push(lab(oc[0], oc[1], 560, 42, "osteocita\nnella lacuna", { anc: "start" }));
    c.push(lab(145, 245, 40, 355, "lamelle concentriche", { anc: "start" }));
    var oc2 = piuVicino(osteociti, 236, 236);
    c.push(lab(oc2[0] + 3, oc2[1] + 4, 330, 355, "canalicoli"));
    c.push(lab(544, 274, 565, 355, "osteone", { anc: "start" }));
    return svg(660, 370, "Osteone: canali di Havers e di Volkmann", c.join(""));
  })();

  /* =====================================================
     OSTEOGENESI — ossificazione indiretta in 4 passi
     ===================================================== */
  I["ossificazione"] = (function () {
    nuova();
    var c = [];
    var osso = "M150 110 C130 55 50 55 50 150 C50 245 130 245 150 190 L510 190 C530 245 610 245 610 150 C610 55 530 55 510 110 Z";
    c.push(path(osso, "m-carti", "stroke-width:2"));
    // condrociti piccoli (sempre)
    var picc = sparsi(inCerchio(97, 150, 45), 18, 4, 13).concat(sparsi(inCerchio(563, 150, 45), 18, 9, 13))
      .concat(sparsi(inRett(156, 120, 70, 60), 10, 12, 13)).concat(sparsi(inRett(434, 120, 70, 60), 10, 15, 13));
    c.push(picc.map(function (p) { return cerchio(p[0], p[1], 4.2, "m-cito") + cerchio(p[0], p[1], 1.7, "m-nuc"); }).join(""));
    var grandi = sparsi(inRett(238, 122, 184, 56), 20, 21, 19);
    // 1-2: condrociti che maturano (più grandi)
    c.push('<g data-passi="12">' + grandi.map(function (p) { return cerchio(p[0], p[1], 7.8, "m-cito") + cerchio(p[0], p[1], 2.6, "m-nuc"); }).join("") + "</g>");
    // 2-3: matrice calcificata
    c.push('<g data-passi="23">' + rett(230, 112, 200, 76, 6, "", "fill:var(--i-grigio-s);opacity:.35;stroke:none") + "</g>");
    // 3: lacune vuote (condrociti degenerati)
    c.push('<g data-passi="3">' + grandi.map(function (p) { return cerchio(p[0], p[1], 7.8, "m-vuoto", "stroke-dasharray:3 2"); }).join("") + "</g>");
    // 2-3: manicotto osseo pericondrale
    c.push('<g data-passi="23">' + rett(230, 103, 200, 11, 5, "m-osso") + rett(230, 186, 200, 11, 5, "m-osso") + "</g>");
    // 4: osso che sostituisce la cartilagine, manicotto più esteso
    var R = rnd(8), trab = "";
    for (var i = 0; i < 14; i++) {
      var x = 210 + R() * 240, y = 118 + R() * 64;
      trab += path("M" + f(x) + " " + f(y) + " l" + f((R() - 0.5) * 40) + " " + f((R() - 0.5) * 30), "", "fill:none;stroke:var(--i-osso-s);stroke-width:4");
    }
    c.push('<g data-passi="4">' + rett(200, 112, 260, 76, 8, "m-osso", "stroke:none") + trab +
      ellisse(330, 150, 70, 18, "", 0, "fill:var(--i-rosso-c);stroke:var(--i-rosso-s);opacity:.85") +
      rett(195, 103, 270, 11, 5, "m-osso") + rett(195, 186, 270, 11, 5, "m-osso") + "</g>");
    // 3-4: arrivano i vasi
    c.push('<g data-passi="34">' + path("M330 12 C330 60 322 92 330 140 C338 160 380 160 402 150 M330 140 C320 160 282 160 258 150", "s-rosso", "stroke-width:3") + "</g>");

    c.push(lab(100, 96, 105, 40, "abbozzo cartilagineo", { anc: "middle" }));
    c.push('<g data-passi="1">' + lab(300, 145, 300, 40, "i condrociti maturano") + "</g>");
    c.push('<g data-passi="23">' + lab(380, 168, 470, 278, "matrice calcificata", { anc: "start" }) + "</g>");
    c.push('<g data-passi="23">' + lab(415, 106, 445, 38, "manicotto osseo\n(ossificazione pericondrale)", { anc: "start" }) + "</g>");
    c.push('<g data-passi="3">' + lab(262, 165, 300, 278, "condrociti degenerati", { anc: "end" }) + "</g>");
    c.push('<g data-passi="34">' + lab(330, 60, 260, 40, "vasi", { anc: "end" }) + "</g>");
    c.push('<g data-passi="4">' + lab(222, 172, 290, 270, "osso (ossificazione\nendocondrale)", { anc: "end" }) + "</g>");
    c.push('<g data-passi="4">' + lab(565, 205, 595, 272, "resta cartilagine\nalle estremità", { anc: "middle" }) + "</g>");
    c.push('<g data-passi="4">' + lab(455, 106, 470, 38, "manicotto osseo", { anc: "start" }) + "</g>");
    return svg(660, 300, "Ossificazione indiretta: le 4 fasi", c.join(""));
  })();

  INIT["ossificazione"] = function (fig) {
    var nomi = ["Maturazione", "Calcificazione", "Degenerazione", "Sostituzione"];
    var testi = [
      "L'abbozzo mesenchimale è maturato in cartilagine: i condrociti al centro maturano.",
      "La matrice al centro si calcifica. Intanto il pericondrio si ossifica e forma un manicotto osseo (ossificazione pericondrale).",
      "I condrociti al centro degenerano e arrivano i vasi.",
      "La cartilagine viene sostituita da osso (ossificazione endocondrale); alle estremità resta cartilagine."
    ];
    var c = controlli(fig,
      '<button type="button" class="pulsante pulsante-sec p-ind">← Indietro</button>' +
      '<span class="i-stato" aria-live="polite"></span>' +
      '<button type="button" class="pulsante p-av">Avanti →</button>' +
      '<div class="i-puntini">' + nomi.map(function (x, i) { return '<button type="button" aria-label="Passo ' + (i + 1) + ": " + x + '"></button>'; }).join("") + "</div>" +
      '<p class="i-descr"></p>');
    var s = fig.querySelector("svg.ill"), passo = 1;
    var ind = c.querySelector(".p-ind"), av = c.querySelector(".p-av"), punti = c.querySelectorAll(".i-puntini button");
    function vai(k) {
      passo = Math.max(1, Math.min(4, k));
      s.querySelectorAll("[data-passi]").forEach(function (e) {
        e.classList.toggle("nascosto-passo", e.getAttribute("data-passi").indexOf(String(passo)) < 0);
      });
      c.querySelector(".i-stato").textContent = "Passo " + passo + " di 4 · " + nomi[passo - 1];
      c.querySelector(".i-descr").textContent = testi[passo - 1];
      ind.disabled = passo === 1; av.disabled = passo === 4;
      punti.forEach(function (b, i) { b.classList.toggle("attivo", i === passo - 1); });
    }
    ind.addEventListener("click", function () { vai(passo - 1); });
    av.addEventListener("click", function () { vai(passo + 1); });
    punti.forEach(function (b, i) { b.addEventListener("click", function () { vai(i + 1); }); });
    vai(1);
  };

  /* =====================================================
     SANGUE
     ===================================================== */
  I["provetta"] = (function () {
    nuova();
    var c = [];
    // contenuto della provetta: 55% plasma, strato sottile, 45% parte corpuscolata
    c.push(rett(237, 60, 66, 127, 0, "m-giallo", "stroke:none"));
    c.push(rett(237, 186, 66, 5, 0, "", "fill:var(--superficie);stroke:none"));
    c.push(path("M237 191 L237 270 A33 33 0 0 0 303 270 L303 191 Z", "m-rosso", "stroke:none"));
    c.push(path("M235 30 L235 270 A35 35 0 0 0 305 270 L305 30", "", "fill:none;stroke:var(--testo-tenue);stroke-width:2.5"));
    c.push(path("M226 30 L314 30", "", "stroke:var(--testo-tenue);stroke-width:3"));
    // parentesi
    c.push(path("M318 60 h8 v126 h-8", "tratto", "stroke-width:1.5"), path("M318 191 h8 v112 h-8", "tratto", "stroke-width:1.5"));
    c.push(titolo2(388, 118, "Plasma 55%", "(la matrice)"));
    c.push(titolo2(420, 244, "Parte corpuscolata 45%", ""));
    // composizione del plasma
    c.push(path("M326 60 L480 60 M326 186 L480 186", "tratteggio", "opacity:.6"));
    c.push(scritta(500, 48, "Plasma", "tit"));
    var y0 = 60, H = 126;
    c.push('<g class="parte">' + rett(480, y0, 40, H * 0.92, 0, "m-blu") + rett(480, y0 + H * 0.92, 40, H * 0.07, 0, "m-acc2") +
      rett(480, y0 + H * 0.99, 40, H * 0.01 + 0.5, 0, "m-giallo") + "</g>");
    c.push(lab(520, 110, 535, 105, "acqua 92%", { anc: "start" }));
    c.push(lab(520, 179, 535, 158, "proteine 7%\n(albumine, globuline)", { anc: "start" }));
    c.push(lab(520, 186, 535, 212, "soluti 1%", { anc: "start" }));
    c.push(lab(242, 188, 215, 175, "globuli bianchi (~1%)\ne piastrine", { anc: "end" }));
    c.push(lab(255, 245, 215, 250, "globuli rossi", { anc: "end" }));
    return svg(690, 320, "Composizione del sangue in provetta", c.join(""));
  })();

  I["eritrocita"] = (function () {
    nuova();
    var c = [];
    c.push('<defs><radialGradient id="ill-grad-eritrocita"><stop offset="0%" style="stop-color:var(--i-rosso-c)"/>' +
      '<stop offset="45%" style="stop-color:var(--i-rosso-c)"/><stop offset="80%" style="stop-color:var(--i-rosso)"/>' +
      '<stop offset="100%" style="stop-color:var(--i-rosso)"/></radialGradient></defs>');
    c.push(scritta(120, 34, "Visto dall'alto"), scritta(350, 34, "In sezione"), scritta(560, 34, "Emoglobina"));
    // disco visto dall'alto che ruota piano
    c.push('<g class="anim anim-ruota parte">' + cerchio(120, 150, 72, "", "fill:url(#ill-grad-eritrocita);stroke:var(--i-rosso-s);stroke-width:1.6") + "</g>");
    // sezione biconcava
    c.push('<g class="parte">' + path("M265 140 C265 112 300 110 318 124 C332 132 368 132 382 124 C400 110 435 112 435 140 C435 168 400 170 382 156 C368 148 332 148 318 156 C300 170 265 168 265 140Z", "m-rosso") + "</g>");
    // impilati
    var pila = "";
    for (var i = 0; i < 7; i++) pila += ellisse(312 + i * 11, 232, 7, 24, "m-rosso");
    c.push('<g class="parte">' + pila + "</g>");
    // emoglobina: 4 subunità, ognuna con un gruppo eme (Fe2+)
    var hb = "", su = [[540, 130], [580, 130], [540, 170], [580, 170]];
    su.forEach(function (p, k) { hb += cerchio(p[0], p[1], 29, k % 3 ? "m-rosso" : "", k % 3 ? "" : "fill:var(--i-rosso-c);stroke:var(--i-rosso-s)"); });
    var eme = [[521, 112], [599, 112], [521, 188], [599, 188]];
    eme.forEach(function (p) { hb += rett(p[0] - 5, p[1] - 5, 10, 10, 1, "", "fill:var(--i-rosso-s);stroke:var(--superficie);transform:rotate(45deg);transform-box:fill-box;transform-origin:center"); });
    hb += cerchio(496, 92, 4.5, "m-blu") + cerchio(504, 92, 4.5, "m-blu");
    c.push('<g class="parte">' + hb + "</g>");
    c.push(freccia(504, 99, 516, 108));
    c.push(lab(120, 150, 120, 262, "senza nucleo\nné mitocondri"));
    c.push(lab(350, 130, 350, 70, "disco biconcavo: più flessibile\ne con più superficie"));
    c.push(lab(392, 214, 410, 272, "spesso impilati", { anc: "start" }));
    c.push(lab(599, 112, 682, 74, "gruppo eme (Fe²⁺)", { anc: "end" }));
    c.push(lab(500, 87, 500, 60, "lega l'O₂"));
    c.push(lab(580, 172, 590, 252, "4 subunità\n(legano anche la CO₂)", { anc: "middle" }));
    return svg(700, 300, "Eritrocita ed emoglobina", c.join(""));
  })();

  I["diapedesi"] = (function () {
    nuova();
    var c = [];
    c.push(rett(0, 146, 640, 184, 0, "", "fill:var(--carta-2);stroke:none"));
    for (var i = 0; i < 4; i++) c.push(path(onda(0, 640, 180 + i * 38, 4, 90, i), "s-tenue", "opacity:.3"));
    c.push(rett(0, 20, 640, 108, 0, "m-lume"));
    c.push(rett(0, 10, 640, 12, 6, "m-cito"));
    // cellule endoteliali con il varco fra due cellule
    var endo = "";
    [[4, 150], [154, 300], [312, 462], [466, 636]].forEach(function (s) {
      endo += rett(s[0], 128, s[1] - s[0], 18, 9, "m-cito") + ellisse((s[0] + s[1]) / 2, 137, 16, 5.5, "m-nuc");
    });
    c.push('<g class="parte">' + endo + "</g>");
    // globuli rossi nel lume
    [[120, 55, 10], [210, 92, -12], [390, 50, 8], [470, 96, 15], [565, 60, -6], [40, 100, 4]].forEach(function (g) { c.push(ellisse(g[0], g[1], 14, 6, "m-rosso", g[2])); });
    // traiettoria
    c.push(path("M60 78 L270 96 L306 122 L306 156 L332 196 L505 250", "tratteggio", "opacity:.55"));
    // segnale chimico (batteri) che richiama il leucocita
    c.push(cerchio(530, 262, 22, "anim anim-onda", "fill:none;stroke:var(--accento);stroke-width:2"));
    c.push(cerchio(530, 262, 22, "anim anim-onda", "fill:none;stroke:var(--accento);stroke-width:2;animation-delay:-1.2s"));
    [[520, 262, 20], [538, 254, -30], [532, 274, 60]].forEach(function (b) { c.push(rett(b[0] - 6, b[1] - 2.5, 12, 5, 2.5, "m-blu", "transform:rotate(" + b[2] + "deg);transform-box:fill-box;transform-origin:center")); });
    sparsi(inRett(380, 200, 180, 90), 26, 6, 10, function (x, y) { return Math.hypot(x - 530, y - 262) > 30 + (530 - x) * 0.3; })
      .forEach(function (p) { c.push(cerchio(p[0], p[1], 1.8, "m-pieno", "opacity:.55")); });
    // leucocita (animato); senza animazione resta fermo nel varco
    c.push('<g class="anim anim-leucocita" transform="translate(306,150)">' + cerchio(0, 0, 17, "", "fill:var(--superficie);stroke:var(--i-nuc-s);stroke-width:1.6") +
      cerchio(-6, -3, 5.5, "m-nuc") + cerchio(3, -7, 5.5, "m-nuc") + cerchio(6, 4, 5.5, "m-nuc") + cerchio(14, 5, 4, "", "fill:var(--superficie);stroke:var(--i-nuc-s)") + "</g>");

    c.push(scritta(20, 50, "lume del vaso", "pic", "start"));
    c.push(lab(225, 137, 200, 190, "cellule endoteliali", { anc: "end" }));
    c.push(lab(306, 140, 280, 236, "diapedesi: passa fra\ndue cellule endoteliali", { anc: "end" }));
    c.push(lab(420, 224, 400, 300, "chemiotassi\n(movimento ameboide)", { anc: "end" }));
    c.push(lab(545, 245, 630, 205, "segnale chimico", { anc: "end" }));
    c.push(scritta(20, 322, "connettivo", "pic", "start"));
    return svg(640, 330, "Diapedesi e chemiotassi di un leucocita", c.join(""));
  })();

  I["leucociti"] = (function () {
    nuova();
    var c = [], cy = 125;
    c.push('<g class="etic" style="--n:' + (n++) + '">' + path("M35 54 V46 H385 V54", "tratto", "stroke-width:1.5") + T(210, 36, "Granulociti", "tit", "middle") + "</g>");
    c.push('<g class="etic" style="--n:' + (n++) + '">' + path("M430 54 V46 H700 V54", "tratto", "stroke-width:1.5") + T(565, 36, "Agranulociti", "tit", "middle") + "</g>");
    // neutrofilo
    var x = 80, ne = cerchio(x, cy, 34, "m-cito");
    sparsi(inCerchio(x, cy, 30), 45, 2, 5).forEach(function (p) { ne += cerchio(p[0], p[1], 1.2, "", "fill:var(--i-cito-s)"); });
    var lobi = [[-14, -6], [-3, -14], [10, -6], [8, 10]];
    ne += path("M" + lobi.map(function (l) { return (x + l[0]) + " " + (cy + l[1]); }).join(" L"), "", "fill:none;stroke:var(--i-nuc-s);stroke-width:3.5");
    lobi.forEach(function (l) { ne += cerchio(x + l[0], cy + l[1], 8, "m-nuc"); });
    c.push('<g class="parte">' + ne + "</g>");
    // eosinofilo
    x = 215; var eo = cerchio(x, cy, 36, "m-cito") + path("M" + (x - 11) + " " + (cy - 2) + " L" + (x + 11) + " " + (cy - 2), "", "stroke:var(--i-nuc-s);stroke-width:4") +
      cerchio(x - 11, cy - 2, 11, "m-nuc") + cerchio(x + 11, cy - 2, 11, "m-nuc");
    sparsi(inCerchio(x, cy, 32), 50, 3, 6, function (px, py) { return Math.hypot(px - x + 11, py - cy + 2) < 13 || Math.hypot(px - x - 11, py - cy + 2) < 13; })
      .forEach(function (p) { eo += cerchio(p[0], p[1], 3, "m-eos"); });
    c.push('<g class="parte">' + eo + "</g>");
    // basofilo
    x = 345; var ba = cerchio(x, cy, 33, "m-cito") + cerchio(x, cy, 13, "m-nuc", "opacity:.6");
    sparsi(inCerchio(x, cy, 28), 24, 4, 9).forEach(function (p) { ba += cerchio(p[0], p[1], 4.4, "m-baso"); });
    c.push('<g class="parte">' + ba + "</g>");
    // monocita
    x = 490;
    c.push('<g class="parte">' + cerchio(x, cy, 46, "m-blu") +
      '<path class="m-nuc" transform="translate(' + x + " " + cy + ')" d="M-24 -14 C-10 -30 26 -26 28 -4 C30 16 12 28 0 24 C-6 22 -6 12 -14 14 C-26 16 -34 -2 -24 -14Z"/></g>');
    // linfocita
    x = 640;
    c.push('<g class="parte">' + cerchio(x, cy, 26, "m-blu") + cerchio(x + 2, cy + 1, 21, "m-nuc") + "</g>");

    c.push(titolo2(80, 200, "Neutrofilo", "polimorfonucleato\nfagocita\ni più numerosi"));
    c.push(titolo2(215, 200, "Eosinofilo", "nucleo bilobato\nmodula le allergie"));
    c.push(titolo2(345, 200, "Basofilo", "granuli più grandi\nreazioni allergiche"));
    c.push(titolo2(490, 200, "Monocita", "il più grande\nnucleo a fagiolo\nnei tessuti → macrofago"));
    c.push(titolo2(640, 200, "Linfocita", "NK, T, B\nrisposta specifica"));
    return svg(720, 275, "I leucociti", c.join(""));
  })();

  /* =====================================================
     TESSUTO MUSCOLARE
     ===================================================== */
  function strie(x1, x2, y, h) {
    var s = "";
    for (var x = x1; x < x2; x += 7) s += rett(x, y, 3.2, h, 0, "", "fill:var(--i-musc-s);opacity:.45;stroke:none");
    return s;
  }

  I["tre-muscoli"] = (function () {
    nuova();
    var c = [];
    // scheletrico: fibre lunghe, striate, con molti nuclei periferici
    var sc = rett(0, 0, 190, 165, 0, "", "fill:var(--carta-2);stroke:none");
    [8, 60, 112].forEach(function (y, k) {
      sc += rett(-10, y, 210, 44, 12, "m-musc") + strie(0, 190, y + 2, 40);
      [30, 95, 150].forEach(function (x, j) { sc += ellisse(x + k * 12, (j + k) % 2 ? y + 4.5 : y + 39.5, 9, 3, "m-nuc"); });
    });
    c.push('<g class="parte">' + pannello(20, 45, 190, 165, sc) + "</g>");
    // cardiaco: cellule ramificate, 1 nucleo centrale, dischi intercalari
    var ca = rett(0, 0, 190, 165, 0, "", "fill:var(--carta-2);stroke:none");
    var righe = [[10, [70, 150]], [62, [35, 115, 185]], [114, [80, 160]]];
    ca += path("M110 52 L135 52 L150 64 L125 64Z", "", "fill:var(--i-musc);stroke:none") + path("M40 104 L65 104 L80 116 L55 116Z", "", "fill:var(--i-musc);stroke:none");
    righe.forEach(function (r) {
      var y = r[0];
      ca += rett(-10, y, 210, 44, 10, "m-musc") + strie(0, 190, y + 2, 40);
      var bordi = [-10].concat(r[1]).concat([200]);
      r[1].forEach(function (x) {
        var z = "M" + x + " " + (y + 1);
        for (var k = 0; k < 6; k++) z += " L" + (x + (k % 2 ? 4 : -4)) + " " + (y + 4 + k * 7.5);
        ca += path(z + " L" + x + " " + (y + 43), "", "fill:none;stroke:var(--i-nuc-s);stroke-width:3");
      });
      for (var i = 0; i < bordi.length - 1; i++) ca += ellisse((bordi[i] + bordi[i + 1]) / 2, y + 22, 8, 4.5, "m-nuc");
    });
    c.push('<g class="parte">' + pannello(235, 45, 190, 165, ca) + "</g>");
    // liscio: cellule fusiformi con un nucleo centrale, senza strie
    var li = rett(0, 0, 190, 165, 0, "", "fill:var(--carta-2);stroke:none");
    for (var r = 0; r < 7; r++) {
      var y = 14 + r * 22, off = (r % 2) * 45;
      for (var x = -40 + off; x < 200; x += 90) {
        li += path("M" + x + " " + y + " Q" + (x + 45) + " " + (y - 12) + " " + (x + 90) + " " + y + " Q" + (x + 45) + " " + (y + 12) + " " + x + " " + y + "Z", "m-musc") +
          ellisse(x + 45, y, 10, 2.8, "m-nuc");
      }
    }
    c.push('<g class="parte">' + pannello(450, 45, 190, 165, li) + "</g>");

    c.push(scritta(115, 30, "Scheletrico"), scritta(330, 30, "Cardiaco"), scritta(545, 30, "Liscio"));
    c.push(lab(53, 75, 25, 240, "striature", { anc: "start" }));
    c.push(lab(135, 109, 205, 240, "più nuclei", { anc: "end" }));
    c.push(lab(350, 131, 242, 240, "disco intercalare", { anc: "start" }));
    c.push(lab(345, 77, 420, 240, "1 nucleo", { anc: "end" }));
    c.push(lab(500, 125, 457, 240, "cellula fusiforme", { anc: "start" }));
    c.push(lab(590, 81, 635, 240, "1 nucleo", { anc: "end" }));
    c.push(scritta(115, 272, "striato · volontario\nsincizi polinucleati", "pic"));
    c.push(scritta(330, 272, "striato · involontario\ncellule ramificate", "pic"));
    c.push(scritta(545, 272, "senza striature\ninvolontario", "pic"));
    return svg(660, 310, "Muscolo scheletrico, cardiaco e liscio", c.join(""));
  })();

  I["muscolo-strati"] = (function () {
    nuova();
    var c = [], CX = 185, CY = 175, fibre = [];
    c.push(cerchio(CX, CY, 140, "", "fill:var(--i-collagene);stroke:var(--accento);stroke-width:7"));
    var centri = [[CX, CY]];
    for (var k = 0; k < 6; k++) centri.push([CX + 88 * Math.cos(rad(30 + k * 60)), CY + 88 * Math.sin(rad(30 + k * 60))]);
    centri.forEach(function (fc) {
      var g = cerchio(fc[0], fc[1], 42, "", "fill:var(--i-musc);stroke:var(--accento);stroke-width:2.5");
      for (var y = -36; y <= 36; y += 9.8) {
        for (var x = -36; x <= 36; x += 11.3) {
          var xx = x + ((Math.round((y + 36) / 9.8)) % 2 ? 5.6 : 0);
          if (Math.hypot(xx, y) < 36) { g += cerchio(fc[0] + xx, fc[1] + y, 5, "m-fibra"); fibre.push([fc[0] + xx, fc[1] + y]); }
        }
      }
      c.push('<g class="parte">' + g + "</g>");
    });
    var fE = piuVicino(fibre, 285, 240), fF = piuVicino(fibre, 255, 215);
    c.push(lab(276, 68, 360, 46, "Epimisio: tutto il muscolo\n(il più esterno)", { anc: "start" }));
    c.push(lab(297, 198, 360, 126, "Perimisio: i fascicoli\n(quello di mezzo)", { anc: "start" }));
    c.push(lab(centri[1][0] + 6, centri[1][1] - 2, 360, 196, "Fascicolo", { anc: "start" }));
    c.push(lab(fE[0] + 5, fE[1], 360, 250, "Endomisio: le singole fibre\n(il più interno)", { anc: "start" }));
    c.push(lab(fF[0], fF[1], 360, 315, "Fibra muscolare (cellula)", { anc: "start" }));
    return svg(680, 340, "Epimisio, perimisio ed endomisio", c.join(""));
  })();

  /* ---------- Sarcomero (interattivo: Contrai / Rilassa) ---------- */
  var SARC = { zs: 60, zd: 580, as: 210, ad: 430, sottile: 205, m: 320, dMax: 52 };
  function parentesi(x1, x2, y, giu) {
    var s = giu ? 6 : -6;
    return "M" + f(x1) + " " + f(y + s) + " V" + f(y) + " H" + f(x2) + " V" + f(y + s);
  }
  I["sarcomero"] = (function () {
    nuova();
    var c = [], S = SARC;
    // bande (sfondo)
    c.push(rett(S.as, 70, S.ad - S.as, 150, 0, "", "fill:var(--accento-tenue);opacity:.55;stroke:none"));
    c.push('<rect class="sarc-h" x="' + (S.zs + S.sottile) + '" y="70" width="' + (S.zd - S.sottile - S.zs - S.sottile) + '" height="150" style="fill:var(--superficie);opacity:.6"/>');
    // filamenti spessi (miosina) con le teste
    var spessi = "";
    [105, 145, 185].forEach(function (y) {
      spessi += rett(S.as, y - 4, S.ad - S.as, 8, 4, "m-acc2");
      for (var x = S.as + 6; x < S.m - 16; x += 9) spessi += path("M" + x + " " + (y - 4) + " l-5 -6 M" + x + " " + (y + 4) + " l-5 6", "s-acc", "stroke-width:1.6");
      for (x = S.m + 16; x < S.ad - 4; x += 9) spessi += path("M" + x + " " + (y - 4) + " l5 -6 M" + x + " " + (y + 4) + " l5 6", "s-acc", "stroke-width:1.6");
    });
    // filamenti sottili (actina, "fili di perle") + linee Z
    function lato(z, dir) {
      var g = "", zig = "M" + z + " 66";
      for (var k = 0; k < 12; k++) zig += " L" + (z + (k % 2 ? 6 : -6)) + " " + (72 + k * 13);
      [85, 125, 165, 205].forEach(function (y) {
        for (var i = 0; i < S.sottile; i += 6.4) g += cerchio(z + dir * (i + 3), y + (Math.floor(i / 6.4) % 2 ? 1.6 : -1.6), 3.1, "", "fill:var(--i-c3);stroke:none");
      });
      return g + path(zig + " L" + z + " 226", "", "fill:none;stroke:var(--testo);stroke-width:3");
    }
    c.push(spessi);
    c.push('<g class="sarc-sx">' + lato(S.zs, 1) + "</g>");
    c.push('<g class="sarc-dx">' + lato(S.zd, -1) + "</g>");
    c.push(path("M" + S.m + " 92 V198", "", "stroke:var(--i-nuc-s);stroke-width:2.5"));
    // parentesi e scritte (aggiornate dal JS)
    c.push('<g class="etic" style="--n:' + (n++) + '"><path class="tratto sarc-br-sarc" d="' + parentesi(S.zs, S.zd, 22, true) + '"/>' +
      '<text class="tit sarc-t-sarc" x="' + S.m + '" y="16" text-anchor="middle">Sarcomero</text></g>');
    c.push('<g class="etic" style="--n:' + (n++) + '"><path class="tratto" style="stroke-width:1.5" d="' + parentesi(S.as, S.ad, 50, true) + '"/>' +
      '<text x="' + S.m + '" y="44" text-anchor="middle">Banda A (scura) · resta uguale</text></g>');
    c.push('<g class="etic" style="--n:' + (n++) + '"><text class="sarc-t-zs" x="' + S.zs + '" y="62" text-anchor="middle">Linea Z</text>' +
      '<text class="sarc-t-zd" x="' + S.zd + '" y="62" text-anchor="middle">Linea Z</text></g>');
    c.push('<g class="etic" style="--n:' + (n++) + '"><path class="tratto sarc-br-is" d="' + parentesi(S.zs, S.as, 238) + '"/><path class="tratto sarc-br-id" d="' + parentesi(S.ad, S.zd, 238) + '"/>' +
      '<text class="sarc-t-is" x="' + ((S.zs + S.as) / 2) + '" y="258" text-anchor="middle">Banda I</text>' +
      '<text class="sarc-t-id" x="' + ((S.ad + S.zd) / 2) + '" y="258" text-anchor="middle">Banda I</text></g>');
    c.push('<g class="etic" style="--n:' + (n++) + '"><path class="tratto sarc-br-h" d="' + parentesi(S.zs + S.sottile, S.zd - S.sottile, 238) + '"/>' +
      '<text class="sarc-t-h" x="' + S.m + '" y="258" text-anchor="middle">Banda H</text></g>');
    c.push('<g class="etic" style="--n:' + (n++) + '"><text x="' + S.m + '" y="282" text-anchor="middle" class="pic">Linea M (al centro della H)</text></g>');
    return svg(640, 295, "Il sarcomero", c.join(""));
  })();

  INIT["sarcomero"] = function (fig) {
    var S = SARC, s = fig.querySelector("svg.ill");
    var c = controlli(fig,
      '<button type="button" class="pulsante p-contrai">Contrai</button>' +
      '<button type="button" class="pulsante pulsante-sec p-rilassa" disabled>Rilassa</button>' +
      '<span class="i-stato" aria-live="polite">Sarcomero rilassato</span>' +
      '<div class="i-legenda">' +
      '<span><i class="sarc-legenda-a"></i>Banda A: scura, filamenti spessi (miosina) · resta uguale</span>' +
      '<span><i class="sarc-legenda-i"></i>Banda I: chiara, filamenti sottili (actina) · si accorcia</span>' +
      '<span><i class="sarc-legenda-h"></i>Banda H: al centro della A · si accorcia</span>' +
      '<span><i style="background:var(--testo)"></i>Linea Z: confini del sarcomero</span>' +
      '<span><i style="background:var(--i-c3)"></i>Actina</span></div>');
    var q = function (sel) { return s.querySelector(sel); };
    var d = 0, anim = null;
    function disegna(v) {
      d = v;
      var zs = S.zs + v, zd = S.zd - v, hs = zs + S.sottile, hd = zd - S.sottile;
      q(".sarc-sx").setAttribute("transform", "translate(" + f(v) + ",0)");
      q(".sarc-dx").setAttribute("transform", "translate(" + f(-v) + ",0)");
      var h = q(".sarc-h"); h.setAttribute("x", f(hs)); h.setAttribute("width", f(Math.max(0, hd - hs)));
      q(".sarc-br-sarc").setAttribute("d", parentesi(zs, zd, 22, true));
      q(".sarc-br-is").setAttribute("d", parentesi(zs, S.as, 238));
      q(".sarc-br-id").setAttribute("d", parentesi(S.ad, zd, 238));
      q(".sarc-br-h").setAttribute("d", parentesi(hs, Math.max(hs, hd), 238));
      q(".sarc-t-zs").setAttribute("x", f(zs)); q(".sarc-t-zd").setAttribute("x", f(zd));
      q(".sarc-t-is").setAttribute("x", f((zs + S.as) / 2)); q(".sarc-t-id").setAttribute("x", f((S.ad + zd) / 2));
      q(".sarc-t-h").style.opacity = hd - hs > 30 ? 1 : 0.35;
      q(".sarc-br-h").style.opacity = hd - hs > 2 ? 1 : 0;
    }
    function vai(meta) {
      if (anim) cancelAnimationFrame(anim);
      var contratto = meta > 0;
      c.querySelector(".p-contrai").disabled = contratto;
      c.querySelector(".p-rilassa").disabled = !contratto;
      c.querySelector(".i-stato").textContent = contratto ? "Sarcomero contratto: le linee Z si avvicinano" : "Sarcomero rilassato";
      if (mqRidotto.matches) { disegna(meta); return; }
      var da = d, t0 = null, durata = 1100;
      function passo(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / durata), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        disegna(da + (meta - da) * e);
        if (p < 1) anim = requestAnimationFrame(passo);
      }
      anim = requestAnimationFrame(passo);
    }
    c.querySelector(".p-contrai").addEventListener("click", function () { vai(S.dMax); });
    c.querySelector(".p-rilassa").addEventListener("click", function () { vai(0); });
  };

  I["giunzione-nm"] = (function () {
    nuova();
    var c = [];
    // fibra muscolare con pieghe giunzionali
    var mem = "M0 206 L232 206";
    for (var x = 240; x < 420; x += 30) mem += " L" + x + " 206 L" + (x + 5) + " 232 Q" + (x + 10) + " 239 " + (x + 15) + " 232 L" + (x + 20) + " 206";
    mem += " L680 206 L680 320 L0 320 Z";
    c.push('<g class="parte">' + path(mem, "m-musc") + "</g>");
    for (x = 4; x < 680; x += 11) c.push(rett(x, 252, 4, 68, 0, "", "fill:var(--i-musc-s);opacity:.28;stroke:none"));
    for (x = 236; x < 420; x += 30) c.push(rett(x - 1, 201, 8, 5, 1, "m-pieno"));
    // assone motorio e bottone sinaptico
    c.push(path("M80 -5 C100 50 180 90 262 96", "", "fill:none;stroke:var(--i-blu-s);stroke-width:18"));
    c.push(path("M80 -5 C100 50 180 90 262 96", "", "fill:none;stroke:var(--i-blu);stroke-width:13"));
    var bott = chiuso([[255, 88], [300, 80], [360, 82], [410, 100], [425, 140], [420, 180], [380, 190], [300, 190], [245, 182], [232, 140]]);
    var ves = sparsi(inRett(262, 104, 146, 66), 14, 3, 19);
    c.push('<g class="parte">' + path(bott, "m-blu") + ellisse(300, 112, 16, 7, "m-mito") + ellisse(390, 122, 14, 6, "m-mito", 30) +
      ves.map(function (v) { return cerchio(v[0], v[1], 7.5, "m-sup") + cerchio(v[0] - 2, v[1] - 1, 1.3, "m-pieno") + cerchio(v[0] + 2, v[1] + 1.5, 1.3, "m-pieno"); }).join("") +
      [290, 350].map(function (x) { return path("M" + (x - 8) + " 190 A8 8 0 0 1 " + (x + 8) + " 190", "", "fill:var(--superficie);stroke:var(--i-blu-s)"); }).join("") + "</g>");
    [[286, 197], [294, 200], [290, 203], [346, 196], [354, 199], [350, 203], [300, 199], [340, 201]].forEach(function (p) { c.push(cerchio(p[0], p[1], 1.7, "m-pieno")); });
    var v1 = piuVicino(ves, 392, 150);
    c.push(lab(150, 62, 195, 30, "assone motorio", { anc: "start" }));
    c.push(lab(418, 118, 465, 62, "1 · bottone sinaptico\n(rilascia il neurotrasmettitore)", { anc: "start" }));
    c.push(lab(v1[0] + 6, v1[1], 465, 140, "vescicole sinaptiche", { anc: "start" }));
    c.push(lab(430, 198, 465, 186, "2 · fessura sinaptica", { anc: "start" }));
    c.push(lab(436, 207, 465, 226, "3 · membrana della\ncellula muscolare", { anc: "start" }));
    c.push(lab(300, 288, 465, 296, "fibra muscolare", { anc: "start" }));
    return svg(680, 320, "Giunzione neuromuscolare", c.join(""));
  })();

  /* =====================================================
     TESSUTO NERVOSO
     ===================================================== */
  I["neurone"] = (function () {
    nuova();
    var c = [], R = rnd(31), den = [], punte = [];
    [160, 205, 250, 115, 290].forEach(function (g) {
      albero(165 + 40 * Math.cos(rad(g)), 150 + 37 * Math.sin(rad(g)), rad(g), 40, 5, 3, R, den, punte);
    });
    // spine dendritiche lungo un ramo
    var spine = "";
    for (var t = 0.15; t < 0.95; t += 0.1) {
      var x = 128 - t * 62, y = 122 - t * 66;
      spine += path("M" + f(x) + " " + f(y) + " l-4 3", "s-acc", "stroke-width:1.2") + cerchio(x - 5, y + 3.6, 1.8, "m-pieno");
    }
    c.push('<g class="parte" style="fill:none;stroke:var(--accento);stroke-linecap:round">' + den.join("") +
      path("M128 122 L66 56", "", "stroke-width:3") + "</g>" + spine);
    // assone con guaina mielinica, collaterale e arborizzazione terminale
    c.push(path("M232 150 L612 150", "", "stroke:var(--accento);stroke-width:3"));
    c.push(path("M410 150 Q420 200 470 220", "", "fill:none;stroke:var(--accento);stroke-width:2"), cerchio(472, 221, 5, "m-acc2"));
    [[612, 150, 660, 92], [612, 150, 676, 134], [612, 150, 672, 176], [612, 150, 652, 214]].forEach(function (b) {
      c.push(path("M" + b[0] + " " + b[1] + " Q" + (b[0] + 20) + " " + ((b[1] + b[3]) / 2) + " " + b[2] + " " + b[3], "", "fill:none;stroke:var(--accento);stroke-width:2"), cerchio(b[2], b[3], 6, "m-acc2"));
    });
    var mie = "";
    for (x = 255; x < 570; x += 80) mie += rett(x, 140, 70, 20, 10, "m-mielina");
    c.push('<g class="parte">' + mie + "</g>");
    // corpo cellulare
    var nissl = sparsi(inCerchio(165, 150, 33), 24, 13, 9, function (x, y) { return Math.hypot(x - 160, y - 150) < 20; });
    c.push('<g class="parte">' + path(blob(165, 150, 44, 40, 3, 0.1, 9), "m-acc") + path("M203 139 L234 147 L234 153 L203 161 Z", "m-acc", "stroke-width:1.2") +
      nissl.map(function (p) { return ellisse(p[0], p[1], 2.8, 1.7, "m-gran", p[0] * 7); }).join("") +
      cerchio(160, 150, 15, "m-nuc") + cerchio(163, 147, 4, "m-gran") + "</g>");

    var tip = piuVicino(punte, 80, 70), ni = piuVicino(nissl, 190, 128);
    c.push(lab(tip[0], tip[1], 62, 34, "dendriti", { anc: "end" }));
    c.push(lab(97, 92, 160, 28, "spine dendritiche", { anc: "start" }));
    c.push(lab(ni[0], ni[1], 262, 66, "zolle di Nissl (RER)", { anc: "start" }));
    c.push(lab(360, 141, 400, 98, "guaina mielinica", { anc: "start" }));
    c.push(lab(490, 147, 520, 66, "nodo di Ranvier", { anc: "start" }));
    c.push(lab(660, 92, 690, 30, "arborizzazione terminale", { anc: "end" }));
    c.push(lab(158, 158, 60, 238, "nucleo", { anc: "end" }));
    c.push(lab(165, 192, 150, 285, "corpo cellulare (soma)"));
    c.push(lab(222, 152, 250, 240, "cono di emergenza", { anc: "start" }));
    c.push(lab(330, 150, 400, 268, "assone (neurite)", { anc: "start" }));
    c.push(lab(452, 212, 540, 250, "collaterale", { anc: "start" }));
    return svg(700, 300, "Struttura del neurone", c.join(""));
  })();

  I["trasporto-assonale"] = (function () {
    nuova();
    var c = [];
    c.push(cerchio(615, 140, 44, "m-acc"));
    c.push(rett(95, 100, 500, 80, 40, "m-acc"));
    c.push(cerchio(40, 140, 82, "m-acc"), cerchio(30, 140, 20, "m-nuc"));
    [125, 155].forEach(function (y) { c.push(path("M110 " + y + " L590 " + y, "", "stroke:var(--testo-tenue);stroke-width:3.5;stroke-dasharray:9 3;opacity:.6")); });
    // anterogrado: vescicole (chinesina) sul microtubulo superiore, verso la sinapsi
    function vesAnt(x0, rit) {
      return '<g class="anim anim-ant" transform="translate(' + x0 + ',0)" style="animation-delay:' + rit + 's">' +
        path("M-3 119 L-6 125 M3 119 L6 125", "", "stroke:var(--i-ant);stroke-width:2.2") +
        cerchio(0, 110, 8.5, "", "fill:var(--i-ant);stroke:var(--superficie);stroke-width:1.5;fill-opacity:.85") + "</g>";
    }
    function lento(x0, rit) {
      return '<g class="anim anim-lento" transform="translate(' + x0 + ',0)" style="animation-delay:' + rit + 's">' +
        rett(-3.5, 136.5, 7, 7, 1.5, "", "fill:var(--i-ant);opacity:.55;stroke:none") + "</g>";
    }
    function vesRet(x0, rit) {
      return '<g class="anim anim-ret" transform="translate(' + x0 + ',0)" style="animation-delay:' + rit + 's">' +
        path("M-3 161 L-6 155 M3 161 L6 155", "", "stroke:var(--i-ret);stroke-width:2.2") +
        cerchio(0, 170, 8.5, "", "fill:var(--i-ret);stroke:var(--superficie);stroke-width:1.5;fill-opacity:.85") + "</g>";
    }
    c.push(vesAnt(200, 0), vesAnt(340, -1.67), vesAnt(480, -3.33));
    c.push(lento(260, 0), lento(400, -5), lento(520, -10));
    c.push(vesRet(450, 0), vesRet(310, -1.67), vesRet(170, -3.33));

    c.push(lab(60, 72, 110, 30, "corpo cellulare", { anc: "start" }));
    c.push(lab(235, 100, 235, 66, "assone"));
    c.push(lab(380, 125, 380, 44, "microtubuli"));
    c.push(lab(625, 97, 605, 34, "terminale sinaptico", { anc: "end" }));
    var leg = [
      ['<circle cx="70" cy="215" r="7" style="fill:var(--i-ant)"/>', "Anterogrado → (dal corpo alle sinapsi) · chinesine · flusso rapido: neurotrasmettitori"],
      ['<rect x="64" y="234" width="12" height="12" rx="2" style="fill:var(--i-ant);opacity:.55"/>', "Anterogrado, flusso lento (tipo A e B): sostanze per la sopravvivenza della cellula"],
      ['<circle cx="70" cy="265" r="7" style="fill:var(--i-ret)"/>', "← Retrogrado (verso il corpo) · dineine · solo rapido: materiali da eliminare o riutilizzare"]
    ];
    leg.forEach(function (l, i) { c.push('<g class="etic" style="--n:' + (n++) + '">' + l[0] + T(86, 220 + i * 25, l[1], "pic") + "</g>"); });
    return svg(680, 285, "Trasporto assonale anterogrado e retrogrado", c.join(""));
  })();

  I["tipi-neuroni"] = (function () {
    nuova();
    var c = [], R = rnd(44);
    var tr = "fill:none;stroke:var(--accento);stroke-width:3";
    function termin(x, y) { return path("M" + x + " " + y + " l-14 18 M" + x + " " + y + " l0 22 M" + x + " " + y + " l14 18", "", tr.replace("3", "2")); }
    [175, 350, 525].forEach(function (x) { c.push(path("M" + x + " 20 V260", "tratteggio", "opacity:.35")); });
    // unipolare
    c.push('<g class="parte">' + path("M90 102 C86 150 96 200 90 240", "", tr) + termin(90, 240) + cerchio(90, 80, 22, "m-acc") + cerchio(90, 80, 8, "m-nuc") + "</g>");
    // pseudounipolare
    c.push('<g class="parte">' + path("M260 92 V150 M180 150 H340", "", tr) + path("M180 150 l-12 -12 M180 150 l-14 8", "", tr.replace("3", "2")) +
      path("M340 150 l12 -12 M340 150 l14 8", "", tr.replace("3", "2")) + cerchio(260, 70, 22, "m-acc") + cerchio(260, 70, 8, "m-nuc") + "</g>");
    // bipolare
    c.push('<g class="parte">' + path("M440 128 V62 M440 62 l-14 -16 M440 62 l14 -16 M440 80 l-12 -10", "", tr) + path("M440 172 V238", "", tr) + termin(440, 238) +
      ellisse(440, 150, 16, 22, "m-acc") + cerchio(440, 150, 7, "m-nuc") + "</g>");
    // multipolare
    var den = [];
    [200, 235, 270, 305, 340, 160, 20].forEach(function (g) { albero(610 + 20 * Math.cos(rad(g)), 80 + 20 * Math.sin(rad(g)), rad(g), 22, 3, 2, R, den); });
    c.push('<g class="parte"><g style="fill:none;stroke:var(--accento)">' + den.join("") + "</g>" + path("M610 102 V250", "", tr) + termin(610, 250) +
      path(blob(610, 80, 22, 20, 9, 0.1, 8), "m-acc") + cerchio(610, 80, 8, "m-nuc") + "</g>");

    c.push(lab(260, 150, 260, 188, "forma a T"));
    c.push(lab(448, 82, 470, 60, "dendrite", { anc: "start" }));
    c.push(lab(456, 152, 470, 156, "soma", { anc: "start" }));
    c.push(lab(440, 210, 470, 222, "assone", { anc: "start" }));
    c.push(lab(610, 180, 630, 190, "assone", { anc: "start" }));
    c.push(titolo2(90, 285, "Unipolare", "un solo prolungamento"));
    c.push(titolo2(260, 285, "Pseudounipolare", "assone a T, soma al centro"));
    c.push(titolo2(440, 285, "Bipolare", "assone da una parte,\ndendrite dall'altra"));
    c.push(titolo2(610, 285, "Multipolare", "un assone, tanti dendriti\nGolgi I: assone lungo\nGolgi II: assone corto"));
    return svg(700, 345, "Classificazione morfologica dei neuroni", c.join(""));
  })();

  I["glia"] = (function () {
    nuova();
    var c = [], W = 215, H = 165;
    function riq(x, y, contenuto, tit, sotto) {
      c.push('<g class="parte">' + pannello(x, y, W, H, contenuto) + "</g>");
      c.push(titolo2(x + W / 2, y + H + 18, tit, sotto));
    }
    var proc = "fill:none;stroke:var(--accento);stroke-width:3.5;stroke-linecap:round";
    // 1. ependimociti
    var ep = rett(0, 0, W, 48, 0, "m-blu", "stroke:none;opacity:.8") + T(107, 22, "liquido cerebrospinale", "pic nohalo", "middle");
    for (var i = 0; i < 6; i++) {
      var x = 15 + i * 31;
      for (var k = 0; k < 4; k++) ep += path("M" + (x + 5 + k * 6) + " 62 q-3 -6 0 -12 q3 -6 0 -10", "", "fill:none;stroke:var(--accento);stroke-width:1.4");
      ep += rett(x, 62, 29, 70, 4, "m-acc2") + ellisse(x + 14.5, 115, 7, 6, "m-nuc");
    }
    riq(10, 20, ep, "Ependimociti", "rivestono le cavità\ndel SNC · ciglia");
    // 2. astrocita con pedicelli sul capillare
    var as = cerchio(170, 45, 22, "m-rosso") + cerchio(170, 45, 13, "m-lume");
    [[-160, 40], [-120, 38], [-70, 42], [110, 40], [150, 38], [200, 36], [-20, 70], [30, 66]].forEach(function (a) {
      as += path("M90 90 l" + f(a[1] * Math.cos(rad(a[0]))) + " " + f(a[1] * Math.sin(rad(a[0]))), "", proc);
    });
    as += path("M90 90 Q120 60 150 52", "", proc) + path("M90 90 Q140 90 160 64", "", proc) + ellisse(150, 54, 7, 4, "m-acc2", -30) + ellisse(161, 66, 7, 4, "m-acc2", -70);
    as += cerchio(90, 90, 16, "m-acc2") + cerchio(90, 90, 6.5, "m-nuc") + T(170, 85, "capillare", "pic", "middle");
    riq(240, 20, as, "Astrociti", "a stella · GFAP\nbarriera ematoencefalica");
    // 3. microglia
    var mg = [], Rm = rnd(51);
    [0, 180, 60, 240, 120, 300].forEach(function (g) { albero(107 + 9 * Math.cos(rad(g)), 80 + 6 * Math.sin(rad(g)), rad(g), 22, 2, 2, Rm, mg); });
    var mi = '<g style="fill:none;stroke:var(--accento)">' + mg.join("") + "</g>" + ellisse(107, 80, 11, 7, "m-acc2") + ellisse(107, 80, 6, 3.5, "m-nuc");
    riq(465, 20, mi, "Microglia", "le più piccole\ndifesa immunitaria");
    // 4. oligodendrocita: mielina su più assoni
    var ol = "";
    [[150, 30], [172, 82], [150, 134]].forEach(function (a) {
      ol += path("M60 85 Q" + ((60 + a[0]) / 2) + " " + a[1] + " " + (a[0] - 16) + " " + a[1], "", proc);
      ol += cerchio(a[0], a[1], 17, "m-mielina") + cerchio(a[0], a[1], 13.5, "", "fill:none;stroke:var(--i-mielina-s)") + cerchio(a[0], a[1], 10.5, "", "fill:none;stroke:var(--i-mielina-s)") + cerchio(a[0], a[1], 7, "m-grigio");
    });
    ol += cerchio(60, 85, 16, "m-acc2") + cerchio(60, 85, 7, "m-nuc");
    riq(10, 258, ol, "Oligodendrociti", "SNC\nmielina su più assoni");
    // 5. cellula di Schwann: un solo assone
    var sw = path("M0 95 L215 95", "", "stroke:var(--i-grigio-s);stroke-width:7") + rett(50, 80, 115, 30, 15, "m-mielina");
    [85, 89, 101, 105].forEach(function (y) { sw += path("M60 " + y + " H155", "", "stroke:var(--i-mielina-s);stroke-width:.8"); });
    sw += ellisse(107, 76, 24, 9, "m-acc2") + ellisse(107, 76, 13, 4.5, "m-nuc");
    riq(240, 258, sw, "Cellule di Schwann", "SNP\nmielina su un solo assone");
    // 6. cellule satelliti attorno a un neurone
    var sa = cerchio(107, 85, 34, "m-grigio") + cerchio(107, 85, 10, "m-nuc");
    for (i = 0; i < 10; i++) {
      var a = i / 10 * 2 * Math.PI, sx = 107 + 41 * Math.cos(a), sy = 85 + 41 * Math.sin(a);
      sa += ellisse(sx, sy, 10, 4.8, "m-acc2", a * 180 / Math.PI + 90) + ellisse(sx, sy, 4, 2.2, "m-nuc", a * 180 / Math.PI + 90);
    }
    riq(465, 258, sa, "Cellule satelliti", "SNP · corrispettivo\ndegli astrociti");
    return svg(690, 490, "Le cellule della glia", c.join(""));
  })();

  I["mielina"] = (function () {
    nuova();
    var c = [];
    c.push(scritta(40, 32, "Assone mielinico: conduzione saltatoria (veloce)", "tit", "start"));
    c.push(path("M30 85 L650 85", "", "stroke:var(--i-grigio-s);stroke-width:6"));
    var nodi = [35, 133, 233, 333, 433, 533, 633];
    for (var x = 40; x < 640; x += 100) c.push('<g class="parte">' + rett(x, 69, 86, 32, 16, "m-mielina") + "</g>");
    for (var i = 0; i < nodi.length - 1; i++) {
      c.push(path("M" + nodi[i] + " 68 Q" + ((nodi[i] + nodi[i + 1]) / 2) + " 38 " + nodi[i + 1] + " 68", "tratteggio", "stroke:var(--accento);opacity:.55"));
    }
    nodi.forEach(function (x, k) { c.push(cerchio(x, 85, 11, "anim anim-salto", "fill:var(--accento);--k:" + k)); });

    c.push(scritta(40, 172, "Assone amielinico: conduzione continua (lenta)", "tit", "start"));
    c.push('<defs><linearGradient id="ill-grad-mielina"><stop offset="0" style="stop-color:var(--accento);stop-opacity:0"/>' +
      '<stop offset=".7" style="stop-color:var(--accento);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--accento);stop-opacity:0"/></linearGradient></defs>');
    c.push(rett(30, 213, 620, 14, 7, "m-grigio"));
    c.push('<svg x="30" y="200" width="620" height="40" viewBox="30 200 620 40"><g class="anim anim-continua" transform="translate(260,0)">' +
      rett(-60, 211, 64, 18, 9, "", "fill:url(#ill-grad-mielina)") + "</g></svg>");

    c.push(lab(183, 101, 183, 134, "guaina mielinica"));
    c.push(lab(333, 92, 333, 134, "nodo di Ranvier"));
    c.push(lab(483, 54, 470, 32, "salta da un nodo all'altro", { anc: "start" }));
    c.push(lab(340, 227, 340, 266, "l'impulso avanza lento e continuo lungo tutta la membrana"));
    return svg(680, 285, "Conduzione saltatoria e conduzione continua", c.join(""));
  })();

  /* ---------- Potenziale d'azione (grafico animato + slider) ---------- */
  var PA = { x0: 90, x1: 620, yv: function (v) { return 40 + (40 - v) * 240 / 130; } };
  I["potenziale-azione"] = (function () {
    nuova();
    var c = [], y = PA.yv;
    // fasce delle fasi (evidenziate dallo slider)
    [[90, 210], [210, 282], [282, 365], [365, 620]].forEach(function (b, i) {
      c.push('<rect class="fase-pa" data-f="' + i + '" x="' + b[0] + '" y="40" width="' + (b[1] - b[0]) + '" height="240"/>');
    });
    c.push(path("M90 28 V280 H632", "", "fill:none;stroke:var(--testo);stroke-width:1.5"));
    c.push(path("M84 36 L90 26 L96 36 M624 274 L634 280 L624 286", "", "fill:none;stroke:var(--testo);stroke-width:1.5"));
    [[30, "+30"], [0, "0"], [-70, "−70"]].forEach(function (t) {
      c.push(path("M84 " + f(y(t[0])) + " H90", "", "stroke:var(--testo);stroke-width:1.5"), T(78, y(t[0]) + 5, t[1], "pic", "end"));
    });
    c.push(path("M90 " + f(y(0)) + " H620", "tratteggio", "opacity:.6"), path("M90 " + f(y(-70)) + " H620", "tratteggio", "opacity:.35"));
    c.push(T(90, 18, "mV", "tit", "middle"), T(632, 302, "tempo", "pic", "end"));
    var b = f(y(-70));
    c.push('<path class="curva-pa" d="M90 ' + b + " L210 " + b + " C236 " + b + " 246 60 280 58.5 C310 57 322 " + b + " 365 " + b + " L620 " + b +
      '" style="fill:none;stroke:var(--accento);stroke-width:3.4"/>');
    c.push('<path class="cursore-linea tratteggio" d="M90 40 V280" style="opacity:0"/>');
    c.push(cerchio(90, y(-70), 6.5, "cursore-punto", "fill:var(--accento);stroke:var(--superficie);stroke-width:2.5"));

    c.push(lab(140, y(-70), 100, 268, "potenziale di riposo: −70 mV", { anc: "start" }));
    c.push(lab(239, 150, 226, 120, "depolarizzazione:\nNa⁺ entra", { anc: "end" }));
    c.push(lab(280, 58.5, 330, 40, "potenziale d'azione\n(l'interno diventa positivo)", { anc: "start" }));
    c.push(lab(320, 150, 345, 140, "ripolarizzazione:\nK⁺ esce", { anc: "start" }));
    c.push(lab(480, y(-70), 480, 212, "ritorno a riposo"));
    return svg(660, 310, "Potenziale d'azione: andamento nel tempo", c.join(""));
  })();

  INIT["potenziale-azione"] = function (fig) {
    var s = fig.querySelector("svg.ill"), curva = s.querySelector(".curva-pa");
    var L = curva.getTotalLength();
    curva.style.setProperty("--L", f(L));
    curva.style.strokeDasharray = f(L);
    var fasi = [
      [210, "Riposo: −70 mV. L'interno è negativo, l'esterno positivo."],
      [270, "Depolarizzazione: arriva un segnale, si aprono i canali Na⁺ voltaggio-dipendenti e il Na⁺ entra."],
      [292, "Potenziale d'azione: il potenziale si inverte per un momento e l'impulso si propaga lungo l'assone."],
      [365, "Ripolarizzazione: il K⁺ esce e il potenziale torna verso il riposo."],
      [9999, "Di nuovo a riposo: −70 mV."]
    ];
    var c = controlli(fig,
      '<label class="i-stato" for="pa-' + (++contaSlider) + '">Scorri le fasi</label>' +
      '<input class="i-slider" id="pa-' + contaSlider + '" type="range" min="0" max="1000" value="0" aria-describedby="pa-d' + contaSlider + '">' +
      '<button type="button" class="pulsante pulsante-sec p-ridisegna">↻ Ridisegna</button>' +
      '<p class="i-descr" id="pa-d' + contaSlider + '" aria-live="polite"></p>');
    var slider = c.querySelector("input"), punto = s.querySelector(".cursore-punto"), linea = s.querySelector(".cursore-linea");
    function puntoAX(x) { // ricerca binaria del punto della curva con quella x
      var a = 0, b = L;
      for (var i = 0; i < 30; i++) { var m = (a + b) / 2; if (curva.getPointAtLength(m).x < x) a = m; else b = m; }
      return curva.getPointAtLength((a + b) / 2);
    }
    function aggiorna() {
      var x = PA.x0 + (PA.x1 - PA.x0) * slider.value / 1000, p = puntoAX(x);
      punto.setAttribute("cx", f(p.x)); punto.setAttribute("cy", f(p.y));
      linea.setAttribute("d", "M" + f(p.x) + " 40 V280"); linea.style.opacity = slider.value > 0 ? 0.7 : 0;
      var mv = Math.round(40 - (p.y - 40) * 130 / 240);
      var testo = fasi.filter(function (fz) { return x < fz[0]; })[0][1];
      c.querySelector(".i-descr").textContent = (mv > 0 ? "+" : mv < 0 ? "−" : "") + Math.abs(mv) + " mV · " + testo;
      var banda = x < 210 ? 0 : x < 282 ? 1 : x < 365 ? 2 : 3;
      s.querySelectorAll(".fase-pa").forEach(function (r) { r.classList.toggle("attiva", +r.getAttribute("data-f") === banda && slider.value > 0); });
    }
    slider.addEventListener("input", aggiorna);
    c.querySelector(".p-ridisegna").addEventListener("click", function () {
      curva.style.animation = "none"; void curva.getBoundingClientRect(); curva.style.animation = "";
    });
    aggiorna();
  };
  var contaSlider = 0;

  I["sinapsi"] = (function () {
    nuova();
    var c = [];
    // cellula postsinaptica con recettori
    c.push('<g class="parte">' + path("M150 200 L450 200 L450 296 Q300 318 150 296 Z", "m-blu") + "</g>");
    for (var x = 200; x <= 400; x += 22) c.push(rett(x - 4, 195, 8, 6, 1.5, "m-pieno"));
    // terminazione presinaptica con vescicole
    var bott = chiuso([[262, -4], [300, -4], [305, 30], [360, 45], [410, 80], [425, 130], [415, 165], [300, 171], [185, 165], [175, 130], [190, 80], [240, 45], [258, 30]]);
    var ves = sparsi(inRett(205, 68, 195, 80), 12, 5, 24, function (x, y) { return Math.hypot(x - 230, y - 105) < 24; });
    c.push('<g class="parte">' + path(bott, "m-acc") + ellisse(230, 105, 19, 8, "m-mito") + path("M216 105 h28", "", "stroke:var(--i-mito-s)") +
      ves.map(function (v) { return cerchio(v[0], v[1], 10, "m-sup") + cerchio(v[0] - 3, v[1] - 2, 1.6, "m-pieno") + cerchio(v[0] + 3, v[1] - 1, 1.6, "m-pieno") + cerchio(v[0], v[1] + 3, 1.6, "m-pieno"); }).join("") +
      path("M188 168 L412 168", "", "stroke:var(--accento);stroke-width:3") +
      [262, 334].map(function (x) { return path("M" + (x - 9) + " 168 A9 9 0 0 1 " + (x + 9) + " 168", "", "fill:var(--superficie);stroke:var(--accento);stroke-width:1.5"); }).join("") + "</g>");
    [[258, 176], [266, 181], [261, 187], [270, 190], [330, 177], [338, 182], [333, 189], [342, 192], [300, 185]].forEach(function (p) { c.push(cerchio(p[0], p[1], 2, "m-pieno")); });
    var v1 = piuVicino(ves, 220, 140);
    c.push(lab(270, 20, 140, 22, "terminazione\ndell'assone", { anc: "end" }));
    c.push(lab(v1[0] - 8, v1[1], 140, 100, "vescicole\nsinaptiche", { anc: "end" }));
    c.push(lab(195, 168, 140, 152, "membrana\npresinaptica", { anc: "end" }));
    c.push(lab(190, 184, 140, 200, "fessura sinaptica", { anc: "end" }));
    c.push(lab(170, 202, 140, 240, "membrana\npostsinaptica", { anc: "end" }));
    c.push(lab(338, 185, 330, 262, "neurotrasmettitori"));
    c.push(scritta(300, 335, "Sinapsi chimica (la più abbondante)"));
    // sinapsi elettrica
    var el = rett(530, 52, 165, 78, 16, "m-acc") + rett(530, 142, 165, 78, 16, "m-acc");
    [560, 590, 620, 650].forEach(function (x) { el += rett(x - 5, 122, 10, 10, 2, "m-pieno") + rett(x - 5, 140, 10, 10, 2, "m-pieno") + path("M" + x + " 126 V146", "", "stroke:var(--superficie);stroke-width:2.5"); });
    c.push('<g class="parte">' + rett(515, 32, 195, 260, 12, "", "fill:none;stroke:var(--testo-tenue);opacity:.5") + el + "</g>");
    c.push(freccia(620, 100, 620, 175, "stroke:var(--i-ret)"));
    c.push(scritta(612, 22, "Sinapsi elettrica"));
    c.push(lab(590, 136, 612, 250, "gap junctions"));
    c.push(scritta(612, 270, "l'impulso passa\na contatto", "pic"));
    return svg(720, 345, "Sinapsi chimica ed elettrica", c.join(""));
  })();

  /* =====================================================
     INIZIALIZZAZIONE, CONTROLLI E FINESTRA MODALE
     ===================================================== */
  function controlli(fig, html) {
    var c = document.createElement("div");
    c.className = "i-controlli";
    c.innerHTML = html;
    fig.querySelector(".i-svg").appendChild(c);
    return c;
  }

  function inizializza(radice) {
    (radice || document).querySelectorAll(".b-illustrazione.con-svg").forEach(function (fig) {
      if (fig.__ill) return;
      fig.__ill = true;
      var id = fig.getAttribute("data-ill");
      if (INIT[id]) {
        try { INIT[id](fig); } catch (e) { console.error("Illustrazione " + id + ":", e); }
      }
    });
  }

  var modale = null, focusPrima = null;
  function chiudi() {
    if (!modale) return;
    modale.remove();
    modale = null;
    document.documentElement.classList.remove("modale-aperta");
    document.removeEventListener("keydown", tasto);
    if (focusPrima && focusPrima.focus) focusPrima.focus();
  }
  function tasto(e) { if (e.key === "Escape") chiudi(); }

  function apri(fig) {
    chiudi();
    var id = fig.getAttribute("data-ill");
    if (!I[id]) return;
    var cap = fig.querySelector("figcaption > span");
    var pagina = fig.closest(".pagina-sezione");
    focusPrima = document.activeElement;
    modale = document.createElement("div");
    modale.className = "modale";
    modale.setAttribute("role", "dialog");
    modale.setAttribute("aria-modal", "true");
    modale.setAttribute("aria-label", cap ? cap.textContent : "Illustrazione");
    modale.innerHTML = '<div class="modale-box" style="' + (pagina ? pagina.getAttribute("style") : "") + '">' +
      '<button type="button" class="modale-chiudi" aria-label="Chiudi">✕</button>' +
      '<figure class="b-illustrazione con-svg visibile" data-ill="' + id + '"><div class="i-svg"><p class="modale-scorri">↔ Scorri per vedere tutta l’illustrazione</p><div class="i-scorri">' + I[id] + "</div></div>" +
      (cap ? "<figcaption>" + cap.innerHTML + "</figcaption>" : "") + "</figure></div>";
    document.body.appendChild(modale);
    document.documentElement.classList.add("modale-aperta");
    modale.addEventListener("click", function (e) { if (e.target === modale) chiudi(); });
    modale.querySelector(".modale-chiudi").addEventListener("click", chiudi);
    document.addEventListener("keydown", tasto);
    inizializza(modale);
    modale.querySelector(".modale-chiudi").focus();
  }

  // clic su un'illustrazione (ma non sui suoi pulsanti) → ingrandisci
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var fig = e.target.closest(".b-illustrazione.con-svg");
    if (!fig || fig.closest(".modale")) return;
    if (e.target.closest(".i-zoom")) { apri(fig); return; }
    if (e.target.closest(".i-controlli, button, input, label, a, select")) return;
    if (e.target.closest(".i-svg")) apri(fig);
  });

  window.Illustrazioni = { inizializza: inizializza, apri: apri, chiudi: chiudi };
})();
