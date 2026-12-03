/* Service worker: salva il sito sul telefono così l'app funziona anche offline.
   Quando cambi un file, aumenta VERSIONE per far scaricare la nuova copia. */
var VERSIONE = "istologia-v1";
var FILE = [
  "./",
  "manifest.webmanifest",
  "assets/icone/apple-touch-icon.png",
  "assets/icone/icona-192.png",
  "assets/icone/icona-512.png",
  "assets/svg/favicon.svg",
  "css/style.css",
  "index.html",
  "js/data/connettivo.js",
  "js/data/adiposo.js",
  "js/data/cartilagineo.js",
  "js/data/osseo.js",
  "js/data/osteogenesi.js",
  "js/data/sangue.js",
  "js/data/muscolare.js",
  "js/data/nervoso.js",
  "js/illustrazioni.js",
  "js/componenti.js",
  "js/app.js",
  "js/pwa.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSIONE).then(function (c) { return c.addAll(FILE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (chiavi) {
    return Promise.all(chiavi.filter(function (k) { return k !== VERSIONE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* Prima la rete (così vedi gli aggiornamenti), poi la copia salvata se sei offline. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copia = r.clone();
      caches.open(VERSIONE).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("./"); });
    })
  );
});
