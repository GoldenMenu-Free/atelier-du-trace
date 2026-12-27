/*
  ===== LIENS DU SITE : le seul fichier à modifier =====
  Collez entre les guillemets l'adresse Payhip de chaque produit.
  Tant qu'un lien produit est vide, le bouton renvoie vers la boutique.
  Tant qu'un lien newsletter est vide, le bouton correspondant reste caché.
*/
window.LIENS = {
  boutique:      "https://payhip.com/atelierdutrace",

  // Produits en français
  cahier1:       "https://payhip.com/b/v7IWs",
  cahier2:       "https://payhip.com/b/yVxUK",
  cahier3:       "https://payhip.com/b/Ai5OT",
  dessin:        "https://payhip.com/b/SeXsb",
  graphisme:     "https://payhip.com/b/od6t3",
  points:        "https://payhip.com/b/45Hq3",
  noel:          "https://payhip.com/b/lCh2R",
  cursive_enfants: "https://payhip.com/b/VUsL3",

  // Products in English
  cahier1_en:    "https://payhip.com/b/TZndl",
  cahier2_en:    "https://payhip.com/b/5BtSr",
  cahier3_en:    "https://payhip.com/b/inVdX",
  dessin_en:     "https://payhip.com/b/ibl8r",
  graphisme_en:  "https://payhip.com/b/n6t7q",
  dots_en:       "https://payhip.com/b/eZKcN",
  noel_en:       "https://payhip.com/b/GoENu",
  cursive_kids_en: "https://payhip.com/b/rCHKg",

  dessin2:         "https://payhip.com/b/paC4x",
  dessin2_en:      "https://payhip.com/b/dJKmr",

  cursive_gaucher:     "https://payhip.com/b/A4Z7T",
  c2_gaucher:          "https://payhip.com/b/gr1Py",
  cursive_lefty_en:    "https://payhip.com/b/lNoqB",
  pack_gaucher_enfant: "https://payhip.com/b/CXE5s",
  pack_gaucher_adulte: "https://payhip.com/b/eZ1cL",
  // Fiches gratuites (0 €) sur Payhip : elles amènent les visiteurs de la boutique vers le site.
  // Sur le site, ces fiches se téléchargent directement depuis telechargements/.
  fiche_gauchers:      "https://payhip.com/b/gaFJ5",
  fiche_gauchers_en:   "https://payhip.com/b/mi5Lh",
  fiche_crayon:        "https://payhip.com/b/whXR2",

  cartes_voeux:        "https://payhip.com/b/D0Jh2",
  carte_voeux_enfant:  "https://payhip.com/b/6YI7W",
  thank_you_en:        "https://payhip.com/b/mOAv6",

  livre_fr:            "https://www.amazon.fr/dp/B0HT7D22FM",
  livre_en:            "https://www.amazon.com/dp/B0HTBYQ749",

  c2_tablette:         "https://payhip.com/b/0qTCl",

  lettering:           "https://payhip.com/b/TczLh",
  lettering_en:        "https://payhip.com/b/d6FqT",

  // Packs
  pack_ecriture:       "https://payhip.com/b/S0Mqy",
  pack_enfants:        "https://payhip.com/b/IeGXJ",
  pack_atelier:        "https://payhip.com/b/WD8pC",
  pack_handwriting_en: "https://payhip.com/b/6IvVL",
  pack_kids_en:        "https://payhip.com/b/pWI9R",
  pack_studio_en:      "https://payhip.com/b/FnE0t",

  // Pages offertes : lien du produit gratuit sur Payhip (sinon, téléchargement direct du PDF)
  offert:        "https://payhip.com/b/CZ1lv",
  offert_en:     "https://payhip.com/b/D7xyk",

  // Newsletters
  newsletter_fr: "https://latelierdutrace.beehiiv.com/subscribe",   // votre page Beehiiv
  newsletter_en: "https://goldenmenu.substack.com/subscribe"    // your Substack page
};

/*
  ===== INSCRIPTION DIRECTE À LA NEWSLETTER (formulaire sur le site) =====
  Collez entre les guillemets l'adresse du relais Cloudflare (https://….workers.dev).
  Tant qu'elle est vide, le formulaire reste caché et le bouton vers la page Beehiiv s'affiche.
*/
window.NEWSLETTER = {
  relais_fr: "https://newsletter-atelier.atelier-du-trace.workers.dev/"
};

/*
  ===== MESURE D'AUDIENCE (Umami, sans cookie) =====
  Collez entre les guillemets le « Website ID » donné par cloud.umami.is.
  Tant qu'il est vide, aucune mesure n'est faite.
*/
window.STATS = {
  umami_id: "f9a9f6ad-1c7e-474c-bac1-ead553cf5867"
};

document.querySelectorAll("[data-lien]").forEach(function (a) {
  var url = window.LIENS[a.dataset.lien];
  if (url) { a.href = url; }
  else if (a.hasAttribute("data-masquer")) { a.hidden = true; }
});

(function () {
  var id = window.STATS.umami_id;
  if (!id || /^localhost$|^127\./.test(location.hostname)) { return; }
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", id);
  document.head.appendChild(s);

  // Compte les clics vers les boutiques (Payhip, Amazon), les newsletters et les PDF offerts
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !window.umami) { return; }
    var href = a.getAttribute("href");
    var nom = null;
    if (a.dataset.lien) { nom = "clic-" + a.dataset.lien; }
    else if (/\.pdf$/i.test(href)) { nom = "pdf-" + href.split("/").pop().replace(/\.pdf$/i, ""); }
    if (nom) { window.umami.track(nom, { page: location.pathname }); }
  }, true);
})();

// Formulaire d'inscription : envoie l'adresse au relais, qui l'inscrit sur Beehiiv.
(function () {
  var relais = window.NEWSLETTER && window.NEWSLETTER.relais_fr;
  if (!relais) { return; }
  document.querySelectorAll(".nl-form").forEach(function (form) {
    var fallback = form.parentNode.querySelector(".nl-fallback");
    form.hidden = false;
    if (fallback) { fallback.hidden = true; }
    var msg = form.querySelector(".nl-msg"), btn = form.querySelector("button"), input = form.querySelector("input[name=email]");
    function show(text, cls) { msg.textContent = text; msg.className = "nl-msg " + (cls || ""); }
    function secours() {
      if (fallback) { fallback.hidden = false; }
      show("L’inscription n’a pas fonctionné. Utilisez le bouton ci-dessous, ou réessayez dans un instant.", "err");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { show("Vérifiez votre adresse e-mail.", "err"); input.focus(); return; }
      btn.disabled = true; show("Envoi…");
      fetch(relais, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, website: form.querySelector(".nl-hp").value, source: form.dataset.source }) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok && d.ok, d: d }; }); })
        .then(function (res) {
          btn.disabled = false;
          if (res.ok) {
            form.classList.add("done");
            show("C’est noté ! Les pages arrivent par e-mail dans quelques minutes. Pensez à regarder dans les indésirables.", "ok");
            if (window.umami) { window.umami.track("inscription-newsletter", { page: location.pathname }); }
          } else if (res.d && res.d.error === "email") { show("Cette adresse ne semble pas valide.", "err"); }
          else { secours(); }
        })
        .catch(function () { btn.disabled = false; secours(); });
    });
  });
})();

// Galerie des visuels produits : charge galerie.js sur les pages qui ont des fiches produits
(function () {
  var moi = document.currentScript;
  if (!moi || !document.querySelector("article.card > img")) { return; }
  var s = document.createElement("script");
  s.src = moi.src.replace(/liens\.js[^\/]*$/, "galerie.js?v=20261223");
  document.body.appendChild(s);
})();
