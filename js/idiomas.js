/* Bandeiras de idioma no menu. Leva para a mesma página no outro idioma (pelo hreflang) ou para a home daquele idioma. */
(function () {
  var L = [
    ["pt", "Português", "/", '<rect width="24" height="24" fill="#009b3a"/><path d="M12 4.5 21 12l-9 7.5L3 12z" fill="#fedf00"/><circle cx="12" cy="12" r="4.2" fill="#002776"/><path d="M8 11.3c2.6-.6 5.4-.3 7.9 1" stroke="#fff" stroke-width=".8" fill="none"/>'],
    ["en", "English", "/en/index.html", '<rect width="24" height="24" fill="#fff"/><g fill="#b22234"><rect y="0" width="24" height="2"/><rect y="4" width="24" height="2"/><rect y="8" width="24" height="2"/><rect y="12" width="24" height="2"/><rect y="16" width="24" height="2"/><rect y="20" width="24" height="2"/></g><rect width="11" height="12" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="3" r=".7"/><circle cx="6" cy="3" r=".7"/><circle cx="9" cy="3" r=".7"/><circle cx="4.5" cy="6" r=".7"/><circle cx="7.5" cy="6" r=".7"/><circle cx="3" cy="9" r=".7"/><circle cx="6" cy="9" r=".7"/><circle cx="9" cy="9" r=".7"/></g>'],
    ["es", "Español", "/es/index.html", '<rect width="24" height="24" fill="#aa151b"/><rect y="6" width="24" height="12" fill="#f1bf00"/>'],
    ["fr", "Français", "/fr/index.html", '<rect width="8" height="24" fill="#002395"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#ed2939"/>'],
    ["ru", "Русский", "/ru/index.html", '<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#0039a6"/><rect y="16" width="24" height="8" fill="#d52b1e"/>'],
    ["zh", "中文", "/zh/index.html", '<rect width="24" height="24" fill="#de2910"/><path d="M7 4.2l1 3h3.1l-2.5 1.8 1 3L7 10.2 4.4 12l1-3L2.9 7.2H6z" fill="#ffde00"/>'],
    ["ja", "日本語", "/ja/index.html", '<rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="5.2" fill="#bc002d"/>']
  ];
  var st = document.createElement("style"); st.textContent = ".lg-dd{position:relative;display:flex;align-items:center}\n.lg-btn{display:flex;align-items:center;gap:4px;background:none;border:0;padding:4px;cursor:pointer;color:inherit;font-size:.7rem}\n.lg-btn svg,.lg-f svg{display:block;width:26px;height:26px;border-radius:50%;box-shadow:0 0 0 1px rgba(255,255,255,.25)}\n.lg-row{position:absolute;top:calc(100% + 10px);right:0;display:none;gap:8px;padding:10px 12px;border-radius:40px;background:rgba(12,12,12,.96);border:1px solid rgba(212,175,55,.35);box-shadow:0 10px 30px rgba(0,0,0,.4);z-index:50}\n.lg-dd:hover .lg-row,.lg-dd.open .lg-row{display:flex}\n.lg-dd::after{content:\"\";position:absolute;top:100%;left:0;right:0;height:12px}\n.lg-f{display:block;border-radius:50%;transition:transform .15s,box-shadow .15s}\n.lg-f:hover{transform:scale(1.12)}\n.lg-f.on svg{box-shadow:0 0 0 2px #d4af37}\n.lg-mob{display:flex;flex-wrap:wrap;gap:10px;padding:6px 0 14px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:6px}\n.lg-mob .lg-f{border:0!important;padding:0!important;margin:0!important;background:none!important}.lg-mob .lg-f::before,.lg-mob .lg-f::after{display:none!important}.lg-mob .lg-f svg{width:30px;height:30px}\n@media(min-width:1760px){.lg-btn{display:none}.lg-row{position:static;display:flex;padding:0;background:none;border:0;box-shadow:none;gap:6px}.lg-dd::after{display:none}.lg-row .lg-f svg{width:24px;height:24px}}"; document.head.appendChild(st);
  var nav = document.querySelector(".nav-links"); if (!nav || nav.querySelector(".lg-row")) return;
  var cur = (document.documentElement.lang || "pt").slice(0, 2).toLowerCase();
  var alt = {}; document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (l) { var k = l.getAttribute("hreflang").slice(0, 2).toLowerCase(); if (!alt[k]) alt[k] = l.getAttribute("href"); });
  function flag(x) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="lgc-' + x[0] + '"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#lgc-' + x[0] + ')">' + x[3] + "</g></svg>"; }
  function links() { return L.map(function (x) { var h = alt[x[0]] || x[2]; return '<a class="lg-f' + (x[0] === cur ? " on" : "") + '" href="' + h + '" hreflang="' + x[0] + '" lang="' + x[0] + '" title="' + x[1] + '" aria-label="' + x[1] + '"' + (x[0] === cur ? ' aria-current="true"' : "") + ">" + flag(x) + "</a>"; }).join(""); }
  var c = L.filter(function (x) { return x[0] === cur; })[0] || L[0];
  var w = document.createElement("div"); w.className = "lg-dd";
  w.innerHTML = '<button type="button" class="lg-btn" aria-haspopup="true" aria-label="Idioma / Language">' + flag(c) + '<span aria-hidden="true">▾</span></button><div class="lg-row">' + links() + "</div>";
  var cta = nav.querySelector(".nav-cta"); nav.insertBefore(w, cta || null);
  w.querySelector(".lg-btn").addEventListener("click", function (e) { e.stopPropagation(); w.classList.toggle("open"); });
  document.addEventListener("click", function () { w.classList.remove("open"); });
  var mm = document.getElementById("mobileMenu");
  if (mm) { var r = document.createElement("div"); r.className = "lg-mob"; r.innerHTML = links(); mm.insertBefore(r, mm.firstChild); }
})();
