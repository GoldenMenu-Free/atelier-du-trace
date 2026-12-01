/* Barre d’accès rapide : flèches de défilement quand toutes les pastilles ne tiennent pas */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tabs-wrap").forEach(w => {
    const nav = w.querySelector(".tabs"), l = w.querySelector(".tabs-arrow.l"), r = w.querySelector(".tabs-arrow.r");
    const upd = () => {
      const max = nav.scrollWidth - nav.clientWidth - 2;
      l.hidden = nav.scrollLeft <= 2; r.hidden = nav.scrollLeft >= max;
      w.classList.toggle("more-l", !l.hidden); w.classList.toggle("more-r", !r.hidden);
    };
    const go = d => nav.scrollBy({ left: d * nav.clientWidth * 0.7, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    l.addEventListener("click", () => go(-1)); r.addEventListener("click", () => go(1));
    nav.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
  });
});
