/* Galerie des visuels produits : généré par _outils/visuels/galerie_site.py, ne pas modifier à la main */
(function () {
  var G = {"c2-gaucher-fr":[["c2-gaucher-fr-2.jpg","Aperçu des pages","A look inside"]],"c2-tablette-fr":[["c2-tablette-fr-2.jpg","Aperçu des pages","A look inside"]],"cahier1-en":[["cahier1-en-2.jpg","Aperçu des pages","A look inside"],["cahier1-en-3.jpg","Comment ça marche","How it works"],["cahier1-en-4.jpg","Ce que vous recevez","What you get"]],"cahier1-fr":[["cahier1-fr-2.jpg","Aperçu des pages","A look inside"],["cahier1-fr-3.jpg","Comment ça marche","How it works"],["cahier1-fr-4.jpg","Ce que vous recevez","What you get"]],"cahier2-en":[["cahier2-en-2.jpg","Aperçu des pages","A look inside"]],"cahier2-fr":[["cahier2-fr-2.jpg","Aperçu des pages","A look inside"]],"cahier3-en":[["cahier3-en-2.jpg","Aperçu des pages","A look inside"]],"cahier3-fr":[["cahier3-fr-2.jpg","Aperçu des pages","A look inside"]],"carte-voeux-enfant-fr":[["carte-voeux-enfant-fr-2.jpg","Aperçu des pages","A look inside"]],"cartes-voeux-adulte-fr":[["cartes-voeux-adulte-fr-2.jpg","Aperçu des pages","A look inside"]],"cursive-enfants-fr":[["cursive-enfants-fr-2.jpg","Aperçu des pages","A look inside"]],"cursive-gaucher-fr":[["cursive-gaucher-fr-2.jpg","Aperçu des pages","A look inside"]],"cursive-kids-en":[["cursive-kids-en-2.jpg","Aperçu des pages","A look inside"]],"cursive-lefty-en":[["cursive-lefty-en-2.jpg","Aperçu des pages","A look inside"]],"dessin-en":[["dessin-en-2.jpg","Aperçu des pages","A look inside"]],"dessin-fr":[["dessin-fr-2.jpg","Aperçu des pages","A look inside"]],"dessin2-en":[["dessin2-en-2.jpg","Aperçu des pages","A look inside"]],"dessin2-fr":[["dessin2-fr-2.jpg","Aperçu des pages","A look inside"]],"dots-en":[["dots-en-2.jpg","Aperçu des pages","A look inside"]],"graphisme-en":[["graphisme-en-2.jpg","Aperçu des pages","A look inside"]],"graphisme-fr":[["graphisme-fr-2.jpg","Aperçu des pages","A look inside"]],"lettering-en":[["lettering-en-2.jpg","Aperçu des pages","A look inside"],["lettering-en-3.jpg","Comment ça marche","How it works"],["lettering-en-4.jpg","Ce que vous recevez","What you get"]],"lettering-fr":[["lettering-fr-2.jpg","Aperçu des pages","A look inside"],["lettering-fr-3.jpg","Comment ça marche","How it works"],["lettering-fr-4.jpg","Ce que vous recevez","What you get"]],"noel-en":[["noel-en-2.jpg","Aperçu des pages","A look inside"]],"noel-fr":[["noel-fr-2.jpg","Aperçu des pages","A look inside"]],"pack-atelier-fr":[["pack-atelier-fr-2.jpg","Contenu du pack","What’s inside"],["pack-atelier-fr-3.jpg","Comment ça marche","How it works"],["pack-atelier-fr-4.jpg","Ce que vous recevez","What you get"]],"pack-ecriture-fr":[["pack-ecriture-fr-2.jpg","Contenu du pack","What’s inside"],["pack-ecriture-fr-3.jpg","Comment ça marche","How it works"],["pack-ecriture-fr-4.jpg","Ce que vous recevez","What you get"]],"pack-gaucher-adulte-fr":[["pack-gaucher-adulte-fr-2.jpg","Contenu du pack","What’s inside"],["pack-gaucher-adulte-fr-3.jpg","Comment ça marche","How it works"],["pack-gaucher-adulte-fr-4.jpg","Ce que vous recevez","What you get"]],"pack-handwriting-en":[["pack-handwriting-en-2.jpg","Contenu du pack","What’s inside"],["pack-handwriting-en-3.jpg","Comment ça marche","How it works"],["pack-handwriting-en-4.jpg","Ce que vous recevez","What you get"]],"pack-studio-en":[["pack-studio-en-2.jpg","Contenu du pack","What’s inside"],["pack-studio-en-3.jpg","Comment ça marche","How it works"],["pack-studio-en-4.jpg","Ce que vous recevez","What you get"]],"points-fr":[["points-fr-2.jpg","Aperçu des pages","A look inside"]],"thank-you-notes-en":[["thank-you-notes-en-2.jpg","Aperçu des pages","A look inside"]]};
  var en = (document.documentElement.lang || "").slice(0, 2) === "en";
  var T = en
    ? { voir: "See all images", cover: "Cover", prev: "Previous image", next: "Next image", close: "Close", sur: " of ", nb: function (n) { return n + " images"; } }
    : { voir: "Voir tous les visuels", cover: "Couverture", prev: "Image précédente", next: "Image suivante", close: "Fermer", sur: " sur ", nb: function (n) { return n + " visuels"; } };
  var dlg, figImg, figCap, compteur, liste = [], pos = 0, retour = null, titre = "";

  function construire() {
    dlg = document.createElement("dialog");
    dlg.className = "gal";
    dlg.innerHTML =
      '<div class="gal-top"><span class="gal-titre"></span><button type="button" class="gal-x" aria-label="' + T.close + '">×</button></div>' +
      '<div class="gal-scene"><button type="button" class="gal-nav gal-prev" aria-label="' + T.prev + '">‹</button>' +
      '<img alt=""><button type="button" class="gal-nav gal-next" aria-label="' + T.next + '">›</button></div>' +
      '<p class="gal-cap"><span class="gal-legende"></span> · <span class="gal-compteur" aria-live="polite"></span></p>' +
      '<div class="gal-mini"></div>';
    document.body.appendChild(dlg);
    figImg = dlg.querySelector(".gal-scene img");
    figCap = dlg.querySelector(".gal-legende");
    compteur = dlg.querySelector(".gal-compteur");
    dlg.querySelector(".gal-x").addEventListener("click", fermer);
    dlg.querySelector(".gal-prev").addEventListener("click", function () { aller(pos - 1); });
    dlg.querySelector(".gal-next").addEventListener("click", function () { aller(pos + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) { fermer(); } });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { aller(pos - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { aller(pos + 1); e.preventDefault(); }
    });
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("gal-ouverte"); if (retour) { retour.focus(); } });
    var x0 = null;
    figImg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    figImg.addEventListener("touchend", function (e) {
      if (x0 === null) { return; }
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { aller(pos + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
  }

  function aller(i) {
    pos = (i + liste.length) % liste.length;
    var it = liste[pos];
    figImg.src = it.src;
    figImg.alt = titre + " : " + it.cap;
    figCap.textContent = it.cap;
    compteur.textContent = (pos + 1) + T.sur + liste.length;
    dlg.querySelectorAll(".gal-mini button").forEach(function (b, k) { b.setAttribute("aria-current", k === pos ? "true" : "false"); });
  }

  function ouvrir(items, nom, bouton) {
    if (!dlg) { construire(); }
    liste = items; titre = nom; retour = bouton;
    dlg.querySelector(".gal-titre").textContent = nom;
    var mini = dlg.querySelector(".gal-mini");
    mini.innerHTML = "";
    items.forEach(function (it, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", it.cap);
      b.innerHTML = '<img alt="" loading="lazy">';
      b.firstChild.src = it.src;
      b.addEventListener("click", function () { aller(k); });
      mini.appendChild(b);
    });
    document.documentElement.classList.add("gal-ouverte");
    dlg.showModal();
    aller(0);
    if (window.umami) { window.umami.track("galerie", { produit: nom }); }
  }

  function fermer() { dlg.close(); }

  document.querySelectorAll("article.card > img").forEach(function (img) {
    var m = (img.getAttribute("src") || "").match(/^(.*?)([^\/]+)\.jpg$/);
    var extra = m && G[m[2]];
    if (!extra || typeof HTMLDialogElement !== "function") { return; }
    var carte = img.closest(".card"), h3 = carte && carte.querySelector("h3");
    var nom = h3 ? h3.textContent.trim() : img.alt;
    var items = [{ src: img.getAttribute("src"), cap: T.cover }].concat(extra.map(function (x) {
      return { src: m[1] + "galerie/" + x[0], cap: en ? x[2] : x[1] };
    }));
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gal-btn";
    b.setAttribute("aria-label", T.voir + " (" + items.length + ") : " + nom);
    img.parentNode.insertBefore(b, img);
    b.appendChild(img);
    var badge = document.createElement("span");
    badge.className = "gal-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = T.nb(items.length);
    b.appendChild(badge);
    b.addEventListener("click", function () { ouvrir(items, nom, b); });
  });
})();
