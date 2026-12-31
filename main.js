(() => {
  "use strict";
  const C = window.CONFIG, $ = s => document.querySelector(s), root = document.documentElement;
  const rnd = (a, b) => Math.round(a + Math.random() * (b - a));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fwOn = false, fwTimer = 0;

  /* ---------- inline SVG vector library (no emojis) ---------- */
  const NS = "http://www.w3.org/2000/svg";
  function svgEl(markup, cls, size) {
    const wrap = document.createElement("span");
    wrap.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 24 24" width="${size || 20}" height="${size || 20}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${markup}</svg>`;
    const el = wrap.firstChild;
    if (cls) el.setAttribute("class", cls);
    return el;
  }
  const HEART_PATH = `<path d="M12 20.2S3.8 15 3.8 9.2C3.8 6.3 6 4.2 8.7 4.2c1.6 0 2.9.9 3.3 2 .4-1.1 1.7-2 3.3-2 2.7 0 4.9 2.1 4.9 5 0 5.8-8.2 11-8.2 11z" fill="currentColor" stroke="none"/>`;
  const STAR_PATH = `<path d="M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z" fill="currentColor" stroke="none"/>`;
  const PETAL_SHAPES = [
    `<path d="M12 2C7.4 5.2 4.5 9.6 5.2 14.5c.6 4.1 3.7 6.8 6.8 7.3 3.2-.5 6.2-3.2 6.8-7.3C19.5 9.6 16.6 5.2 12 2z" fill="currentColor" stroke="none"/><path d="M12 4.5c-1.8 4-2.1 9.5-.2 15.2" stroke="#FFF8F2" stroke-width=".9" opacity=".32"/>`,
    `<path d="M6.5 4.2C11.8 2.8 18.2 6 19.2 11.8c.8 4.8-2.6 8.8-7.1 9.4-4.2.5-7.5-2.6-7.6-7.2-.1-3.8.5-7.2 2-9.8z" fill="currentColor" stroke="none"/><path d="M8.5 6.5c2.2 3.6 3.2 8.2 2.8 13" stroke="#FFF8F2" stroke-width=".9" opacity=".28"/>`,
    `<path d="M14.8 2.6c4.2 3.2 5.4 8.8 3.2 13.4-1.8 3.8-5.5 5.6-9 4.8-3.8-.9-5.6-4.4-4.2-8.4 1.5-4.4 5.4-7.6 10-9.8z" fill="currentColor" stroke="none"/><path d="M14 5.2c-2.6 3.5-4.2 8-4.5 13.2" stroke="#FFF8F2" stroke-width=".9" opacity=".28"/>`
  ];
  const PETAL_COLS = ["#C96E82", "#B24C65", "#D99AA8", "#9B3850", "#CFA0A8"];
  const PROMISE_ICONS = {
    date: `<path d="M4 11h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 4 15.5V11z"/><path d="M15 12.2h2.2a2.3 2.3 0 0 1 0 4.6H15"/><path d="M7.5 7.5c0-1.2 1-1.6 1-2.8M11 7.5c0-1.2 1-1.6 1-2.8"/>`,
    heart: `<path d="M12 20S4 15 4 9.5C4 6.6 6.2 4.5 8.8 4.5c1.7 0 3 .9 3.2 2.1.2-1.2 1.5-2.1 3.2-2.1 2.6 0 4.8 2.1 4.8 5C20 15 12 20 12 20z"/>`,
    camera: `<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7l1.2-2.2h4.6L15.5 7"/><circle cx="12" cy="13.5" r="3.2"/><circle cx="17.3" cy="10.2" r=".6" fill="currentColor"/>`,
    rose: `<path d="M12 13v8"/><path d="M12 17c-3 0-5-1.6-5-3.5 2.5 0 4.2.9 5 2.5m0 1c3 0 5-1.6 5-3.5-2.5 0-4.2.9-5 2.5"/><path d="M12 13c-3.2 0-5.2-2.2-5.2-5.2 0-2.1 1.6-3.8 3.6-3.8 1 0 1.6.5 1.6 1.2 0-.7.6-1.2 1.6-1.2 2 0 3.6 1.7 3.6 3.8 0 3-2 5.2-5.2 5.2z"/><path d="M10.2 8.2c.6-1 3-1 3.6 0"/>`
  };

  /* ---------- content ---------- */
  document.title = C.title;
  $("#wTitle").textContent = C.welcomeTitle;
  $("#wBtn").textContent = C.welcomeButton;
  $("#forName").textContent = "For " + C.name;
  if ($("#nyTag")) $("#nyTag").textContent = C.newYearTag || "";
  $("#greet").textContent = C.newYearGreeting;
  $("#gTitle").textContent = C.galleryTitle;
  $("#gHint").textContent = C.galleryHint;
  if ($("#pTitle")) $("#pTitle").textContent = C.promisesTitle || "";
  if ($("#pHint")) $("#pHint").textContent = C.promisesHint || "";
  $("#lBtn").textContent = C.letterButton;
  $("#lHi").textContent = "Dear " + C.name + ",";
  C.letter.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("#lBody").appendChild(p); });
  $("#lOut").textContent = C.letterSignoff;
  $("#lFrom").textContent = C.letterFrom;
  $("#fTitle").textContent = C.finalTitle;
  $("#fMsg").textContent = C.finalMessage;
  $("#replay").textContent = C.replayButton;
  if ($("#fHint")) $("#fHint").textContent = C.finalHint || "";

  /* ---------- decorative vector layers ---------- */
  function initDecor() {
    const box = $("#hw"), f = document.createDocumentFragment();
    box.textContent = "";
    for (let i = 0; i < 10; i++) {
      const isStar = i % 3 === 2;
      const sz = rnd(11, 18);
      const s = svgEl(isStar ? STAR_PATH : HEART_PATH, ["", "b", "c"][i % 3], sz);
      s.style.cssText = `left:${rnd(4, 92)}%;animation-duration:${rnd(11, 18)}s;animation-delay:-${rnd(0, 15)}s`;
      f.appendChild(s);
    }
    box.appendChild(f);
    const sp = $("#sp"); sp.textContent = "";
    for (let i = 0; i < 14; i++) {
      const sz = rnd(8, 15);
      const s = svgEl(STAR_PATH, "tw" + (i % 3 ? " d2" : ""), sz);
      s.style.cssText = `left:${rnd(4, 94)}%;top:${rnd(5, 92)}%;animation-delay:-${rnd(0, 3)}s`;
      sp.appendChild(s);
    }
    const pb = $("#petals");
    if (pb) {
      pb.textContent = "";
      if (!reduce) {
        const pf = document.createDocumentFragment();
        for (let i = 0; i < 12; i++) {
          const w = document.createElement("span");
          w.className = "petal";
          const x = Math.round(4 + (i * 8.1 + rnd(-2, 3)) % 92);
          const dur = (11.5 + Math.random() * 6.5).toFixed(1);
          const del = -(Math.random() * 16).toFixed(1);
          const sw = (3.8 + Math.random() * 2.8).toFixed(1);
          const dx = rnd(-46, 54);
          const rot = (i % 2 ? 1 : -1) * rnd(150, 310);
          const sz = rnd(14, 22);
          const op = (0.44 + Math.random() * 0.28).toFixed(2);
          w.style.cssText = `--x:${x}%;--dur:${dur}s;--del:${del}s;--sw:${sw}s;--dx:${dx}px;--rot:${rot}deg;--sz:${sz}px;--op:${op};--c:${PETAL_COLS[i % PETAL_COLS.length]}`;
          w.appendChild(svgEl(PETAL_SHAPES[i % PETAL_SHAPES.length], "", sz));
          pf.appendChild(w);
        }
        pb.appendChild(pf);
      }
    }
  }
  initDecor();

  /* ---------- envelope / welcome + secret passcode ---------- */
  const lockCfg = C.passcode && C.passcode.enabled && String(C.passcode.code || "").trim() ? C.passcode : null;
  const lockForm = $("#lockForm"), lockInput = $("#lockInput"), lockHint = $("#lockHint"), lockErr = $("#lockErr");
  let unlocked = !lockCfg, opened = false;
  if (lockCfg && lockForm && lockInput) {
    lockForm.hidden = false;
    lockInput.placeholder = lockCfg.placeholder || "Enter secret code";
    if (lockHint) lockHint.textContent = lockCfg.hint || "";
    lockInput.addEventListener("input", () => { if (lockErr) lockErr.textContent = ""; });
    lockForm.addEventListener("submit", e => { e.preventDefault(); openEnv(); });
  }
  function checkPasscode() {
    if (unlocked || !lockCfg || !lockInput) return true;
    const entered = lockInput.value.trim().toLowerCase();
    const expected = String(lockCfg.code).trim().toLowerCase();
    if (entered === expected) {
      unlocked = true;
      if (lockErr) lockErr.textContent = "";
      lockInput.blur();
      if (lockForm) lockForm.classList.add("unlocked");
      return true;
    }
    if (lockErr) lockErr.textContent = lockCfg.wrongMessage || "Try again";
    if (lockForm) {
      lockForm.classList.remove("shake");
      void lockForm.offsetWidth;
      lockForm.classList.add("shake");
    }
    lockInput.focus();
    return false;
  }
  function openEnv() {
    if (typeof startMusic === "function") startMusic(true);
    if (!checkPasscode()) return;
    if (opened) return; opened = true;
    $("#env").classList.add("open");
    setTimeout(() => { $("#welcome").classList.add("gone"); document.body.classList.remove("locked"); }, 1500);
    setTimeout(() => { $("#welcome").hidden = true; }, 2300);
  }
  $("#env").onclick = openEnv; $("#wBtn").onclick = openEnv;
  $("#toGallery").onclick = () => $("#gallery").scrollIntoView();

  /* ---------- gallery ---------- */
  const P = C.photos;
  function ph(w, h) {
    const cx = w / 2, cy = h / 2, sc = Math.min(w, h) / 72;
    const s = `<svg xmlns="${NS}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#F4E4E6"/><g transform="translate(${cx - 12 * sc},${cy - 12 * sc}) scale(${sc})"><path d="M12 20S4 15 4 9.5C4 6.6 6.2 4.5 8.8 4.5c1.7 0 3 .9 3.2 2.1.2-1.2 1.5-2.1 3.2-2.1 2.6 0 4.8 2.1 4.8 5C20 15 12 20 12 20z" fill="none" stroke="#9C3550" stroke-width="1.4"/></g></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(s);
  }
  const grid = $("#grid"), gf = document.createDocumentFragment();
  let col = 0;
  P.forEach((p, i) => {
    const wide = p.w > p.h;
    let solo = false;
    if (wide) {
      col = 0;
    } else {
      const nextWide = i + 1 >= P.length || P[i + 1].w > P[i + 1].h;
      if (col === 0 && nextWide) solo = true;
      else col = 1 - col;
    }
    const b = document.createElement("button");
    b.className = "pol rv" + (wide ? " wide" : "") + (solo ? " solo" : "");
    b.setAttribute("aria-label", "Open photo: " + (p.caption || i + 1));
    const im = new Image();
    im.width = p.w; im.height = p.h; im.loading = "lazy"; im.decoding = "async"; im.draggable = false; im.alt = p.caption || "";
    im.onerror = () => { im.onerror = null; im.src = ph(p.w, p.h); };
    im.src = p.src; b.appendChild(im);
    if (p.date) { const d = document.createElement("span"); d.className = "dt"; d.textContent = p.date; b.appendChild(d); }
    if (p.caption) { const c = document.createElement("span"); c.className = "cap"; c.textContent = p.caption; b.appendChild(c); }
    b.onclick = () => openViewer(i);
    gf.appendChild(b);
  });
  grid.appendChild(gf);

  /* ---------- viewer ---------- */
  const V = $("#viewer"), vi = $("#vimg");
  vi.draggable = false;
  let idx = 0, vopen = false;
  function show(i, d) {
    idx = (i + P.length) % P.length; const p = P[idx];
    vi.style.transition = "none"; vi.classList.remove("in"); vi.style.setProperty("--dx", d * 40 + "px");
    void vi.offsetWidth; vi.style.transition = "";
    vi.onerror = () => { vi.onerror = null; vi.src = ph(p.w, p.h); };
    vi.alt = p.caption || ""; vi.src = p.src;
    requestAnimationFrame(() => vi.classList.add("in"));
    $("#vcap").textContent = [p.caption, p.date].filter(Boolean).join(" · ");
    $("#vcount").textContent = (idx + 1) + " / " + P.length;
    const n = new Image(); n.src = P[(idx + 1) % P.length].src;
  }
  function openViewer(i) {
    vopen = true; V.hidden = false; document.body.classList.add("vopen");
    history.pushState({ v: 1 }, ""); show(i, 0); $("#vclose").focus();
  }
  function closeViewer(fromPop) {
    if (!vopen) return; vopen = false; V.hidden = true; document.body.classList.remove("vopen");
    if (!fromPop && history.state && history.state.v) history.back();
  }
  $("#vclose").onclick = () => closeViewer(false);
  $("#vprev").onclick = () => show(idx - 1, -1);
  $("#vnext").onclick = () => show(idx + 1, 1);
  addEventListener("popstate", () => closeViewer(true));
  addEventListener("keydown", e => {
    if (!vopen) return;
    if (e.key === "Escape") closeViewer(false);
    if (e.key === "ArrowLeft") show(idx - 1, -1);
    if (e.key === "ArrowRight") show(idx + 1, 1);
  });
  let sx = 0, sy = 0;
  V.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  V.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- 2027 promise flip cards ---------- */
  const pgrid = $("#pgrid");
  if (pgrid && Array.isArray(C.promises) && C.promises.length) {
    const pf = document.createDocumentFragment();
    C.promises.forEach(item => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "pcard rv";
      card.setAttribute("aria-pressed", "false");
      const inner = document.createElement("span"); inner.className = "pcard-in";
      const front = document.createElement("span"); front.className = "pface pfront";
      const ic = document.createElement("span"); ic.className = "pic"; ic.setAttribute("aria-hidden", "true");
      ic.appendChild(svgEl(PROMISE_ICONS[item.icon] || PROMISE_ICONS.heart, "", 22));
      const tit = document.createElement("span"); tit.className = "ptit"; tit.textContent = item.title || "";
      const tap = document.createElement("span"); tap.className = "ptap"; tap.textContent = "Tap to open";
      front.append(ic, tit, tap);
      const back = document.createElement("span"); back.className = "pface pback";
      const txt = document.createElement("span"); txt.className = "ptxt"; txt.textContent = item.text || "";
      const mini = document.createElement("span"); mini.className = "pmini"; mini.setAttribute("aria-hidden", "true");
      mini.appendChild(svgEl(HEART_PATH, "", 14));
      back.append(txt, mini);
      inner.append(front, back);
      card.appendChild(inner);
      card.onclick = () => {
        const f = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", f ? "true" : "false");
      };
      pf.appendChild(card);
    });
    pgrid.appendChild(pf);
  } else if ($("#promises")) {
    $("#promises").hidden = true;
  }

  /* ---------- letter ---------- */
  $("#lBtn").onclick = () => {
    const w = $("#lWrap"), o = w.classList.toggle("open");
    $("#lBtn").setAttribute("aria-expanded", o);
    $("#lBtn").textContent = o ? "Fold It Back" : C.letterButton;
    if (o) setTimeout(() => w.scrollIntoView({ block: "center" }), 250);
  };

  /* ---------- press & hold warm hug ---------- */
  const hugCfg = C.hug, hugBox = $("#hugBox"), hugBtn = $("#hugBtn"), hugProg = $("#hugProg"), hugLbl = $("#hugLbl"), hugMsg = $("#hugMsg"), hugFx = $("#hugFx");
  if (hugCfg && hugBox && hugBtn && hugProg) {
    const CIRC = 327, HOLD_MS = 2200;
    let hRaf = 0, hStart = 0, hProg = 0, holding = false, midVib = false;
    if (hugLbl) hugLbl.textContent = hugCfg.label || "Press & hold for a warm hug";
    if (hugMsg) hugMsg.textContent = hugCfg.message || "";
    const setRing = p => { hugProg.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(1); };
    const spawnHugHearts = () => {
      if (!hugFx || reduce) return;
      const cols = ["#8C2D46", "#B88B4A", "#C96E82", "#D8B06B", "#7E243C"];
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10 + (Math.random() * .35 - .17);
        const dist = rnd(58, 102);
        const s = svgEl(HEART_PATH, "", rnd(13, 19));
        s.style.cssText = `--hx:${Math.round(Math.cos(a) * dist)}px;--hy:${Math.round(Math.sin(a) * dist - 14)}px;--hr:${rnd(-24, 24)}deg;--hc:${cols[i % cols.length]}`;
        hugFx.appendChild(s);
        setTimeout(() => s.remove(), 1300);
      }
    };
    const finishHug = () => {
      holding = false; cancelAnimationFrame(hRaf); hProg = 1; setRing(1);
      hugBtn.classList.remove("holding");
      hugBox.classList.add("done");
      if (hugLbl) hugLbl.textContent = hugCfg.doneLabel || "Warm hug delivered";
      if (navigator.vibrate) try { navigator.vibrate([40, 60, 75]); } catch (e) {}
      spawnHugHearts();
    };
    const tickHold = now => {
      if (!holding) return;
      hProg = Math.min(1, (now - hStart) / HOLD_MS);
      setRing(hProg);
      if (!midVib && hProg >= 0.5) {
        midVib = true;
        if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) {}
      }
      if (hProg >= 1) finishHug();
      else hRaf = requestAnimationFrame(tickHold);
    };
    const startHold = e => {
      if (e && e.type === "pointerdown" && e.button > 0) return;
      if (holding) return;
      holding = true; midVib = false;
      cancelAnimationFrame(hRaf);
      hStart = performance.now();
      hProg = 0; setRing(0);
      hugBtn.classList.add("holding");
      if (hugLbl) hugLbl.textContent = hugCfg.holding || "Holding you close...";
      if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {}
      hRaf = requestAnimationFrame(tickHold);
    };
    const stopHold = () => {
      if (!holding) return;
      holding = false; cancelAnimationFrame(hRaf);
      hugBtn.classList.remove("holding");
      const from = hProg, t0 = performance.now();
      const unwind = now => {
        const p = Math.min(1, (now - t0) / 260);
        hProg = from * (1 - p);
        setRing(hugBox.classList.contains("done") ? 1 : hProg);
        if (p < 1 && !holding && !hugBox.classList.contains("done")) hRaf = requestAnimationFrame(unwind);
      };
      if (!hugBox.classList.contains("done")) {
        if (hugLbl) hugLbl.textContent = hugCfg.label || "Press & hold for a warm hug";
        hRaf = requestAnimationFrame(unwind);
      } else {
        setRing(1);
        if (hugLbl) hugLbl.textContent = hugCfg.doneLabel || "Warm hug delivered";
      }
    };
    hugBtn.addEventListener("pointerdown", startHold);
    ["pointerup", "pointerleave", "pointercancel"].forEach(ev => hugBtn.addEventListener(ev, stopHold));
    hugBtn.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); startHold(e); } });
    hugBtn.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") stopHold(); });
  } else if (hugBox) {
    hugBox.hidden = true;
  }

  /* ---------- reveal on scroll (observe once) ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));

  /* ---------- gentle + interactive tap-to-launch fireworks ---------- */
  const COL = ["#F2D8A3", "#E8A6B4", "#D8B06B", "#FFF5E8", "#D96B84", "#F7E2B8"];
  function burst(xPct, yPct, interactive) {
    if ((!interactive && (!fwOn || document.hidden || reduce)) || (interactive && reduce)) return;
    const fw = $("#fw");
    if (!fw || fw.childElementCount > 10) return;
    const g = document.createElement("div"), n = interactive ? 14 : 12;
    g.className = "burst";
    g.style.left = (typeof xPct === "number" ? xPct : rnd(14, 86)) + "%";
    g.style.top = (typeof yPct === "number" ? yPct : rnd(10, 44)) + "%";
    g.style.setProperty("--c", COL[rnd(0, COL.length - 1)]);
    if (interactive) { const r = document.createElement("span"); r.className = "ring"; g.appendChild(r); }
    for (let i = 0; i < n; i++) { const p = document.createElement("i"); p.style.setProperty("--a", 360 / n * i + "deg"); g.appendChild(p); }
    for (let i = 0; i < 6; i++) { const p = document.createElement("i"); p.className = "in"; p.style.setProperty("--a", (60 * i + 30) + "deg"); g.appendChild(p); }
    fw.appendChild(g); setTimeout(() => g.remove(), 1600);
  }
  new IntersectionObserver(es => {
    fwOn = es[0].isIntersecting; clearInterval(fwTimer);
    if (fwOn && !reduce) { burst(); fwTimer = setInterval(() => burst(), 1850); }
  }, { threshold: .3 }).observe($("#final"));
  if ($("#petals")) {
    new IntersectionObserver(es => {
      $("#petals").classList.toggle("off", !es[0].isIntersecting);
    }, { threshold: .05 }).observe($("#newyear"));
  }
  $("#final").addEventListener("pointerdown", e => {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    const rect = $("#final").getBoundingClientRect();
    const x = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(6, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    burst(x, y, true);
  }, { passive: true });

  /* ---------- scroll progress bar ---------- */
  const prog = $("#prog");
  if (prog) {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = "scaleX(" + (h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0) + ")";
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    addEventListener("resize", upd, { passive: true });
  }

  /* ---------- replay ---------- */
  $("#replay").onclick = () => {
    closeViewer(false);
    $("#lWrap").classList.remove("open"); $("#lBtn").textContent = C.letterButton; $("#lBtn").setAttribute("aria-expanded", "false");
    if ($("#hugBox")) {
      $("#hugBox").classList.remove("done");
      if ($("#hugProg")) $("#hugProg").style.strokeDashoffset = "327";
      if ($("#hugLbl") && C.hug) $("#hugLbl").textContent = C.hug.label || "";
    }
    document.querySelectorAll(".pcard.flipped").forEach(c => { c.classList.remove("flipped"); c.setAttribute("aria-pressed", "false"); });
    window.scrollTo({ top: 0, behavior: "instant" });
    opened = false; $("#env").classList.remove("open");
    const w = $("#welcome"); w.hidden = false; void w.offsetWidth; w.classList.remove("gone");
    document.body.classList.add("locked");
  };

  /* ---------- anti-save & Android/web screenshot deterrence ---------- */
  let shieldTimer = 0, shieldLockedUntil = 0;
  function showShield(ms) {
    document.body.classList.add("shield");
    clearTimeout(shieldTimer);
    if (ms) {
      shieldLockedUntil = Math.max(shieldLockedUntil, performance.now() + ms);
      shieldTimer = setTimeout(() => {
        shieldLockedUntil = 0;
        if (!document.hidden && document.hasFocus()) document.body.classList.remove("shield");
      }, ms);
    }
  }
  function hideShield(force) {
    if (!force && performance.now() < shieldLockedUntil) return;
    clearTimeout(shieldTimer);
    shieldLockedUntil = 0;
    document.body.classList.remove("shield");
  }
  ["contextmenu", "dragstart", "copy", "cut", "selectstart"].forEach(ev =>
    document.addEventListener(ev, e => {
      if (e.target && e.target.tagName === "INPUT" && ev !== "contextmenu" && ev !== "dragstart") return;
      e.preventDefault();
    }, { capture: true })
  );
  function blockKeys(e) {
    const k = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const isShot = k === "printscreen" || e.keyCode === 44 ||
      (e.metaKey && e.shiftKey && (k === "3" || k === "4" || k === "5" || k === "s")) ||
      (mod && e.shiftKey && k === "s");
    const isSaveOrInspect = k === "f12" ||
      (mod && (k === "s" || k === "p" || k === "u" || k === "c")) ||
      (mod && e.shiftKey && (k === "i" || k === "j" || k === "c"));
    if (isShot) {
      e.preventDefault();
      showShield(2400);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("").catch(() => {});
    } else if (isSaveOrInspect) {
      e.preventDefault();
    }
  }
  addEventListener("keydown", blockKeys, { capture: true });
  addEventListener("keyup", e => {
    if (e.key === "PrintScreen" || e.keyCode === 44) {
      showShield(2400);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("").catch(() => {});
    }
  }, { capture: true });
  // Detect 3-finger Android screenshot gestures immediately before capture completes
  const onMultiTouch = e => {
    if (e.touches && e.touches.length >= 3) {
      showShield(2500);
      return;
    }
    hideShield(false);
  };
  addEventListener("touchstart", onMultiTouch, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (e.touches && e.touches.length >= 3) showShield(2500); }, { capture: true, passive: true });
  // Blank whole page + photo preview on focus loss, Android Recents/App Switcher, lifecycle freeze, or print
  addEventListener("blur", () => showShield(0));
  addEventListener("pagehide", () => showShield(0));
  addEventListener("beforeprint", () => showShield(0));
  document.addEventListener("freeze", () => showShield(0));
  addEventListener("focus", () => hideShield(false));
  addEventListener("pageshow", () => hideShield(true));
  addEventListener("afterprint", () => hideShield(true));
  document.addEventListener("resume", () => hideShield(true));
  addEventListener("pointerdown", () => hideShield(false), { passive: true });
  // Block browser tab screen-capture API if invoked
  if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
    try { navigator.mediaDevices.getDisplayMedia = () => Promise.reject(new DOMException("Disabled", "NotAllowedError")); } catch (e) {}
  }

  /* ---------- background music (always on by default; smooth autoplay + gesture unlock) ---------- */
  const bgm = $("#bgm");
  let playPending = false, fadeRaf = 0, unlockBound = false;
  const TARGET_VOL = 0.65;

  function fadeAudio(to, ms, done) {
    if (!bgm) return;
    cancelAnimationFrame(fadeRaf);
    const from = bgm.volume;
    if (ms <= 0 || Math.abs(to - from) < 0.01) {
      try { bgm.volume = to; } catch (e) {}
      if (done) done();
      return;
    }
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / ms);
      const eased = 1 - Math.pow(1 - p, 2);
      try { bgm.volume = Math.max(0, Math.min(1, from + (to - from) * eased)); } catch (e) {}
      if (p < 1) fadeRaf = requestAnimationFrame(step);
      else { fadeRaf = 0; if (done) done(); }
    };
    fadeRaf = requestAnimationFrame(step);
  }

  function unbindUnlock() {
    if (!unlockBound) return;
    unlockBound = false;
    ["pointerdown", "touchstart", "click", "keydown"].forEach(ev =>
      document.removeEventListener(ev, onFirstGesture, true)
    );
  }

  function onFirstGesture() {
    startMusic(true);
  }

  function bindUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    ["pointerdown", "touchstart", "click", "keydown"].forEach(ev =>
      document.addEventListener(ev, onFirstGesture, { capture: true, passive: true })
    );
  }

  function startMusic(fromGesture) {
    if (!bgm) return;
    if (!bgm.paused) { unbindUnlock(); fadeAudio(TARGET_VOL, 400); return; }
    if (playPending && !fromGesture) return;
    playPending = true;
    bgm.muted = false;
    try { bgm.volume = 0; } catch (e) {}
    let p;
    try { p = bgm.play(); } catch (e) { p = Promise.reject(e); }
    Promise.resolve(p).then(() => {
      playPending = false;
      unbindUnlock();
      fadeAudio(TARGET_VOL, 1200);
    }).catch(() => {
      playPending = false;
      bindUnlock();
    });
  }

  function pauseMusic() {
    if (!bgm || bgm.paused) return;
    fadeAudio(0, 120, () => bgm.pause());
  }

  if (bgm) {
    bgm.addEventListener("playing", unbindUnlock);
    if (document.readyState === "complete") startMusic(false);
    else {
      startMusic(false);
      addEventListener("load", () => { if (bgm.paused) startMusic(false); }, { once: true });
    }
  }

  /* ---------- tab visibility ---------- */
  document.addEventListener("visibilitychange", () => {
    root.classList.toggle("paused", document.hidden);
    if (document.hidden) {
      showShield(0);
      pauseMusic();
    } else {
      hideShield();
      if (bgm && bgm.paused) startMusic(false);
    }
  });
})();
