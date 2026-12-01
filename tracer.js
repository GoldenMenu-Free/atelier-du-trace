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
  const PATHS = window[root.dataset.paths] || null;
  const note = root.querySelector(".tr-note");
  const replay = root.querySelector(".tr-replay");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let anim = null, demo = [];   // demo : segments déjà tracés par l’animation [{pts, upto}]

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
    drawDemo();
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#1f2a44"; ctx.lineWidth = U * 0.13;
    for (const s of strokes) { ctx.beginPath(); s.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  }
  /* ---------- animation du geste ---------- */
  function plan() {
    // traits en pixels, dans l’ordre d’écriture ; point et barre ajoutés à la fin du mot
    if (!PATHS) return null;
    ctx.font = `${fontPx()}px ${FONT}`;
    const total = ctx.measureText(item).width, left = cv.width / 2 - total / 2, fp = fontPx();
    const WORDS = window[root.dataset.paths.replace("PATHS", "WORDS")];
    if (WORDS && WORDS[item]) return WORDS[item].map(st => st.map(([x, y]) => [left + x * fp, base - y * fp]));
    const main = [], later = [];
    for (let i = 0; i < item.length; i++) {
      const ch = item[i];
      if (ch === " ") continue;
      const p = PATHS[ch];
      if (!p) return null;
      const off = left + ctx.measureText(item.slice(0, i)).width;
      p.forEach((st, k) => {
        const pts = st.map(([x, y]) => [off + x * fp, base - y * fp]);
        (k > 0 && "ijt".includes(ch) ? later : main).push(pts);
      });
    }
    return main.concat(later);
  }
  function drawDemo() {
    if (!demo.length) return;
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = U * 0.13;
    for (const d of demo) {
      const p = d.pts, n = d.upto;
      ctx.strokeStyle = d.done ? "rgba(47,111,94,.35)" : "#2f6f5e";
      if (p.length === 1 || n <= 1) { ctx.beginPath(); ctx.arc(p[0][0], p[0][1], U * 0.09, 0, 7); ctx.fillStyle = ctx.strokeStyle; ctx.fill(); continue; }
      ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < Math.min(n, p.length); i++) ctx.lineTo(p[i][0], p[i][1]);
      if (d.frac && n < p.length) { const a = p[n - 1], b = p[n]; ctx.lineTo(a[0] + (b[0] - a[0]) * d.frac, a[1] + (b[1] - a[1]) * d.frac); }
      ctx.stroke();
      if (!d.done && d === demo[demo.length - 1]) {
        const a = p[Math.min(n, p.length) - 1], b = p[Math.min(n, p.length - 1)];
        const x = d.frac ? a[0] + (b[0] - a[0]) * d.frac : a[0], y = d.frac ? a[1] + (b[1] - a[1]) * d.frac : a[1];
        ctx.beginPath(); ctx.arc(x, y, U * 0.13, 0, 7); ctx.fillStyle = "#e07a3f"; ctx.fill();
      }
    }
    // point de départ du premier trait
    const s0 = demo[0].pts[0];
    ctx.beginPath(); ctx.arc(s0[0], s0[1], U * 0.1, 0, 7); ctx.fillStyle = "#2e9e6a"; ctx.fill();
  }
  function play() {
    if (anim) cancelAnimationFrame(anim);
    demo = []; strokes = []; out.textContent = "";
    const pl = plan();
    if (!pl) { if (note) note.hidden = false; replay.hidden = true; draw(); return; }
    if (note) note.hidden = true; replay.hidden = false;
    if (reduce) { demo = pl.map(p => ({ pts: p, upto: p.length, done: true })); draw(); return; }
    const speed = U * 5.2 / 1000;                 // pixels par milliseconde
    let si = 0, seg = 0, t0 = null, acc = 0;
    demo = [{ pts: pl[0], upto: 1, frac: 0 }];
    const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    let pause = 0;
    function step(ts) {
      if (t0 === null) t0 = ts;
      let dt = ts - t0; t0 = ts;
      if (pause > 0) { pause -= dt; anim = requestAnimationFrame(step); return; }
      let dist = dt * speed;
      while (dist > 0 && si < pl.length) {
        const p = pl[si], d = demo[si];
        if (p.length === 1) { d.upto = 1; si++; if (si < pl.length) { demo.push({ pts: pl[si], upto: 1, frac: 0 }); pause = 250; } break; }
        const a = p[d.upto - 1], b = p[d.upto], L = len(a, b), rest = L * (1 - d.frac);
        if (dist >= rest) { dist -= rest; d.upto++; d.frac = 0;
          if (d.upto >= p.length) { d.upto = p.length; si++; if (si < pl.length) { demo.push({ pts: pl[si], upto: 1, frac: 0 }); pause = 350; } break; } }
        else { d.frac += dist / L; dist = 0; }
      }
      draw();
      if (si < pl.length) anim = requestAnimationFrame(step);
      else { anim = null; setTimeout(() => { demo.forEach(d => d.done = true); draw(); }, 400); }
    }
    anim = requestAnimationFrame(step);
  }
  replay && replay.addEventListener("click", play);

  function pos(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; }
  cv.addEventListener("pointerdown", e => { if (anim) { cancelAnimationFrame(anim); anim = null; } demo.forEach(d => d.done = true); cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); out.textContent = ""; draw(); });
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
      b.addEventListener("click", () => { item = t; strokes = []; out.textContent = ""; fill(); play(); });
      pick.appendChild(b);
    });
  }
  tabs.forEach(t => t.addEventListener("click", () => {
    set = t.dataset.set; item = sets[set][0]; strokes = []; out.textContent = "";
    tabs.forEach(x => x.classList.toggle("on", x === t)); fill(); play();
  }));
  root.querySelector(".tr-clear").addEventListener("click", () => { strokes = []; out.textContent = ""; demo.forEach(d => d.done = true); draw(); });
  root.querySelector(".tr-check").addEventListener("click", score);
  root.querySelector(".tr-next").addEventListener("click", () => {
    const a = sets[set]; item = a[(a.indexOf(item) + 1) % a.length]; strokes = []; out.textContent = ""; fill(); play();
  });
  window.addEventListener("resize", () => { size(); if (demo.length) { const pl = plan(); if (pl) demo = pl.map(p => ({ pts: p, upto: p.length, done: true })); draw(); } });
  document.fonts.load(`80px ${FONT}`).then(() => { fill(); size(); play(); });
})();
