/* Selo do Google e faixa de avisos: lê /site-info.json (edite esse arquivo e faça push). */
(function () {
  var lang = (document.documentElement.lang || "pt").slice(0, 2);
  var hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  fetch("/site-info.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) {
    var av = (d.avisos || []).filter(function (a) { return a && a.ativo && (!a.ate || a.ate >= hoje) && (!a.de || a.de <= hoje); });
    var festa = av.some(function (a) { return a.estilo === "festa"; });
    av = av.map(function (a) { return a["texto_" + lang] || a.texto; }).filter(Boolean);
    if (av.length) {
      var b = document.createElement("div"); b.className = "si-aviso" + (festa ? " si-festa" : ""); b.setAttribute("role", "status");
      b.innerHTML = (festa ? '' : '<span class="si-ic" aria-hidden="true">!</span>') + '<span>' + av.map(esc).join(" · ") + "</span>";
      var m = document.querySelector("main"); if (m) m.insertBefore(b, m.firstChild);
    }
    var g = d.google || {};
    if (g.nota && g.avaliacoes) {
      var t = { pt: "no Google em", en: "on Google from", es: "en Google con" }[lang] || "no Google em";
      var t2 = { pt: "avaliações", en: "reviews", es: "reseñas" }[lang] || "avaliações";
      document.querySelectorAll("[data-google-selo]").forEach(function (el) {
        el.innerHTML = '<a class="si-g" href="' + esc(g.link || "#") + '" target="_blank" rel="noopener"><b class="si-gg">G</b><span class="si-st" aria-hidden="true">★★★★★</span><span><b>' + Number(g.nota).toFixed(1).replace(".", lang === "en" ? "." : ",") + "</b> " + t + " <b>" + esc(g.avaliacoes) + "</b> " + t2 + "</span></a>";
        el.hidden = false;
      });
    }
  }).catch(function () {});
})();
