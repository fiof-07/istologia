/* =========================================================
   componenti.js — trasforma i blocchi di contenuto in HTML
   I testi dei file dati sono considerati HTML fidato
   (si possono usare <b>, <em>, <br>...).
   ========================================================= */
(function () {
  "use strict";

  /* Escape per i testi che NON devono contenere HTML (attributi, id...) */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Trasforma un titolo in un id leggibile: "Fibre collagene" -> "fibre-collagene" */
  function slug(testo) {
    return String(testo)
      .replace(/<[^>]*>/g, "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "titolo";
  }

  /* Colore esadecimale -> rgba con trasparenza */
  function rgba(hex, alfa) {
    var h = String(hex || "#888888").replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    var n = parseInt(h, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alfa + ")";
  }

  /* ---------- singoli blocchi ---------- */
  var R = {};

  R.titolo = function (b, ctx) {
    var id = ctx.idTitolo(b.testo);
    return '<h2 class="blocco b-titolo" id="' + esc(id) + '">' + b.testo + "</h2>";
  };

  R.testo = function (b) {
    return '<p class="blocco b-testo">' + b.testo + "</p>";
  };

  R.lista = function (b) {
    var voci = (b.voci || []).map(function (v) { return "<li>" + v + "</li>"; }).join("");
    return '<div class="blocco b-lista">' +
      (b.titolo ? '<p class="b-lista-titolo">' + b.titolo + "</p>" : "") +
      "<ul>" + voci + "</ul></div>";
  };

  R.definizione = function (b) {
    return '<div class="blocco b-definizione"><p>' +
      '<mark class="evidenziatore">' + b.termine + "</mark> " + b.testo +
      "</p></div>";
  };

  /* Schema ad albero orizzontale (a frecce). --d = ordine di comparsa */
  R.schema = function (b) {
    var ordine = 0;
    function nodo(r) {
      var d = ordine++;
      var figli = r.figli && r.figli.length ? lista(r.figli) : "";
      return '<li style="--d:' + d + '"><div class="s-nodo">' +
        '<span class="s-nome">' + r.nome + "</span>" +
        (r.dettaglio ? '<span class="s-dettaglio">' + r.dettaglio + "</span>" : "") +
        "</div>" + figli + "</li>";
    }
    function lista(rami) {
      return '<ul class="s-rami' + (rami.length === 1 ? " s-unico" : "") + '">' +
        rami.map(nodo).join("") + "</ul>";
    }
    var radice = '<div class="s-nodo s-radice" style="--d:' + (ordine++) + '"><span class="s-nome">' + b.radice + "</span></div>";
    var rami = b.rami && b.rami.length ? lista(b.rami) : "";
    return '<figure class="blocco b-schema"><div class="s-scorri"><div class="s-albero">' +
      radice + rami + "</div></div></figure>";
  };

  R.confronto = function (b) {
    var col = (b.colonne || []).map(function (c) {
      return '<div class="c-colonna"><h3>' + c.titolo + "</h3><ul>" +
        (c.voci || []).map(function (v) { return "<li>" + v + "</li>"; }).join("") +
        "</ul></div>";
    }).join("");
    return '<div class="blocco b-confronto" style="--colonne:' + Math.max(1, (b.colonne || []).length) + '">' + col + "</div>";
  };

  R.tabella = function (b) {
    var th = (b.intestazioni || []).map(function (h) { return '<th scope="col">' + h + "</th>"; }).join("");
    var tr = (b.righe || []).map(function (riga) {
      return "<tr>" + riga.map(function (c, i) {
        // la prima colonna fa da etichetta su mobile
        var etichetta = b.intestazioni && b.intestazioni[i] ? ' data-etichetta="' + esc(String(b.intestazioni[i]).replace(/<[^>]*>/g, "")) + '"' : "";
        return "<td" + etichetta + ">" + c + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return '<div class="blocco b-tabella"><div class="t-scorri"><table>' +
      (th ? "<thead><tr>" + th + "</tr></thead>" : "") + "<tbody>" + tr + "</tbody></table></div></div>";
  };

  R.ricorda = function (b) {
    return '<aside class="blocco b-box b-ricorda"><p class="box-titolo">📌 Da ricordare</p><div>' + b.testo + "</div></aside>";
  };

  R.attenzione = function (b) {
    return '<aside class="blocco b-box b-attenzione"><p class="box-titolo">⚠️ Attenzione all\'esame</p><div>' + b.testo + "</div></aside>";
  };

  R.illustrazione = function (b) {
    var svg = window.ILLUSTRAZIONI && window.ILLUSTRAZIONI[b.id];
    var interno = svg
      ? '<div class="i-svg">' + svg + "</div>"
      : '<div class="i-segnaposto"><span>🖼️ Illustrazione in arrivo</span><code>' + esc(b.id) + "</code></div>";
    var zoom = svg ? '<button type="button" class="i-zoom" aria-label="Ingrandisci l\'illustrazione">⤢ Ingrandisci</button>' : "";
    return '<figure class="blocco b-illustrazione' + (svg ? " con-svg" : "") + '" data-ill="' + esc(b.id) + '">' + interno +
      (b.didascalia || zoom ? "<figcaption>" + (b.didascalia ? "<span>" + b.didascalia + "</span>" : "") + zoom + "</figcaption>" : "") + "</figure>";
  };

  /* ---------- API pubblica ---------- */
  function creaContesto() {
    var usati = {};
    var indice = [];
    return {
      indice: indice,
      idTitolo: function (testo) {
        var base = slug(testo), id = base, n = 2;
        while (usati[id]) id = base + "-" + n++;
        usati[id] = true;
        indice.push({ id: id, testo: String(testo).replace(/<[^>]*>/g, "") });
        return id;
      }
    };
  }

  /* Restituisce { html, indice:[{id, testo}] } */
  function renderBlocchi(blocchi) {
    var ctx = creaContesto();
    var html = (blocchi || []).map(function (b) {
      var f = b && R[b.tipo];
      if (!f) {
        console.warn("Tipo di blocco sconosciuto:", b && b.tipo, b);
        return '<div class="blocco b-box b-attenzione"><div>Blocco di tipo sconosciuto: <code>' + esc(b && b.tipo) + "</code></div></div>";
      }
      return f(b, ctx);
    }).join("\n");
    return { html: html, indice: ctx.indice };
  }

  window.Componenti = { renderBlocchi: renderBlocchi, esc: esc, slug: slug, rgba: rgba, renderers: R };
})();
