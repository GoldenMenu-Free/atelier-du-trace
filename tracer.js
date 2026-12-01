/* L’Atelier du Tracé · outil de tracé en ligne (aucune donnée envoyée, tout reste dans le navigateur) */
(() => {
  const root = document.getElementById("tracer");
  if (!root) return;
  const L = JSON.parse(root.dataset.i18n);
  const FONT = root.dataset.font;
  const sets = JSON.parse(root.dataset.sets);
  const cv = root.querySelector("canvas");
  const ctx = cv.getContext("2d");
  const pick = root.querySelector(".tr-pick");
  const tabs = root.querySelectorAll(".tr-set");
  const out = root.querySelector(".tr-score");
  let set = Object.keys(sets)[0], item = sets[set][0], strokes = [], cur = null, dpr = 1, U = 30, base = 0;

  function size() {
    const w = Math.min(root.clientWidth, 900);
    dpr = window.devicePixelRatio || 1;
    cv.style.width = w + "px"; cv.style.height = Math.round(w * 0.42) + "px";
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * 0.42 * dpr);
    const asc = +root.dataset.asc, desc = +root.dataset.desc;
    U = cv.height / (asc + desc + 0.9); base = cv.height - (desc + 0.45) * U;
    draw();
  }
  function fontPx() { return U / parseFloat(root.dataset.xh); }
  function drawModel(c, color, extra) {
    c.font = `${fontPx()}px ${FONT}`;
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    if (extra) { c.lineWidth = extra; c.lineJoin = "round"; c.strokeStyle = color; c.strokeText(item, cv.width / 2, base); }
    c.fillStyle = color; c.fillText(item, cv.width / 2, base);
  }
  function guides() {
    const asc = +root.dataset.asc, desc = +root.dataset.desc;
    for (let k = -desc; k <= asc; k++) {
      const y = base - k * U;
      ctx.beginPath(); ctx.setLineDash(k === 1 ? [6 * dpr, 6 * dpr] : []);
      ctx.strokeStyle = k === 0 ? "#9aa7ba" : (k === 1 ? "#b7c3d6" : "#e3e8f0");
      ctx.lineWidth = (k === 0 ? 2 : 1) * dpr;
      ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, cv.width, cv.height);
    guides();
    drawModel(ctx, "#c3ccda");
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#1f2a44"; ctx.lineWidth = U * 0.13;
    for (const s of strokes) { ctx.beginPath(); s.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  }
  function pos(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; }
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); out.textContent = ""; draw(); });
  cv.addEventListener("pointermove", e => { if (!cur) return; cur.push(pos(e)); draw(); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => cv.addEventListener(t, () => { cur = null; }));

  function mask(fn) {
    const m = document.createElement("canvas"); m.width = cv.width; m.height = cv.height;
    const c = m.getContext("2d"); fn(c);
    return c.getImageData(0, 0, m.width, m.height).data;
  }
  function score() {
    if (!strokes.length) { out.textContent = L.empty; return; }
    const tol = U * 0.17;
    const model = mask(c => drawModel(c, "#000"));
    const zone = mask(c => drawModel(c, "#000", tol * 2));
    const ink = mask(c => { c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = "#000"; c.lineWidth = U * 0.13;
      for (const s of strokes) { c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } });
    const wide = mask(c => { c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = "#000"; c.lineWidth = U * 0.13 + tol * 2;
      for (const s of strokes) { c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } });
    let mT = 0, mC = 0, iT = 0, iIn = 0;
    for (let i = 3; i < model.length; i += 16) {
      if (model[i] > 128) { mT++; if (wide[i] > 128) mC++; }
      if (ink[i] > 128) { iT++; if (zone[i] > 128) iIn++; }
    }
    const cover = mT ? mC / mT : 0, prec = iT ? iIn / iT : 0;
    const s = Math.round(100 * Math.pow(cover * prec, 0.85));
    out.innerHTML = `<b>${s} / 100</b> ${s >= 80 ? L.great : s >= 60 ? L.good : L.again}`;
  }
  function fill() {
    pick.innerHTML = "";
    sets[set].forEach(t => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.className = "tr-item" + (t === item ? " on" : "");
      b.style.fontFamily = FONT;
      b.addEventListener("click", () => { item = t; strokes = []; out.textContent = ""; fill(); draw(); });
      pick.appendChild(b);
    });
  }
  tabs.forEach(t => t.addEventListener("click", () => {
    set = t.dataset.set; item = sets[set][0]; strokes = []; out.textContent = "";
    tabs.forEach(x => x.classList.toggle("on", x === t)); fill(); draw();
  }));
  root.querySelector(".tr-clear").addEventListener("click", () => { strokes = []; out.textContent = ""; draw(); });
  root.querySelector(".tr-check").addEventListener("click", score);
  root.querySelector(".tr-next").addEventListener("click", () => {
    const a = sets[set]; item = a[(a.indexOf(item) + 1) % a.length]; strokes = []; out.textContent = ""; fill(); draw();
  });
  window.addEventListener("resize", size);
  document.fonts.load(`80px ${FONT}`).then(() => { fill(); size(); });
})();
