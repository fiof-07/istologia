/* App installabile: manifest e service worker solo via http(s); con file:// non fa niente. */
(function () {
  "use strict";
  if (!/^https?:$/.test(location.protocol)) return;
  var l = document.createElement("link");
  l.rel = "manifest";
  l.href = "manifest.webmanifest";
  document.head.appendChild(l);
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      try { navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) { /* non disponibile */ }
    });
  }
})();
