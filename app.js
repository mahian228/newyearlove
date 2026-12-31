(() => {
"use strict";
const C = window.CONFIG, $ = s => document.querySelector(s), root = document.documentElement;
const rnd = (a, b) => Math.round(a + Math.random() * (b - a));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lite = false, manual = null, fwOn = false, fwTimer = 0;
try { manual = localStorage.getItem("lite"); } catch (e) {}

/* ---------- content ---------- */
document.title = C.title;
$("#wTitle").textContent = C.welcomeTitle;
$("#wBtn").textContent = C.welcomeButton;
$("#forName").textContent = "For " + C.name;
$("#greet").textContent = C.newYearGreeting;
$("#gTitle").textContent = C.galleryTitle;
$("#gHint").textContent = C.galleryHint;
$("#lBtn").textContent = C.letterButton;
$("#lHi").textContent = "Dear " + C.name + ",";
C.letter.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("#lBody").appendChild(p); });
$("#lOut").textContent = C.letterSignoff;
$("#lFrom").textContent = C.letterFrom;
$("#fTitle").textContent = C.finalTitle;
$("#fMsg").textContent = C.finalMessage;
$("#replay").textContent = C.replayButton;

/* ---------- decorative layers (few DOM nodes) ---------- */
function hearts() {
  const box = $("#hw"), n = lite ? 5 : 11, f = document.createDocumentFragment();
  box.textContent = "";
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.textContent = i % 4 === 3 ? "✦" : "♥";
    s.className = ["", "b", "c"][i % 3];
    s.style.cssText = `left:${rnd(2, 94)}%;--s:${rnd(12, 22)}px;animation-duration:${rnd(9, 16)}s;animation-delay:-${rnd(0, 14)}s`;
    f.appendChild(s);
  }
  box.appendChild(f);
  const sp = $("#sp"), m = lite ? 5 : 12; sp.textContent = "";
  for (let i = 0; i < m; i++) {
    const s = document.createElement("span");
    s.className = "tw" + (i % 3 ? " d2" : "");
    s.textContent = i % 2 ? "✦" : "✧";
    s.style.cssText = `left:${rnd(4, 94)}%;top:${rnd(4, 94)}%;--s:${rnd(12, 20)}px;animation-delay:-${rnd(0, 3)}s`;
    sp.appendChild(s);
  }
}
function setLite(v, save) {
  lite = v || reduce; root.classList.toggle("lite", lite);
  const b = $("#liteBtn"); b.textContent = "Lite mode: " + (v ? "on" : "off"); b.setAttribute("aria-pressed", v);
  if (save) try { localStorage.setItem("lite", v ? "1" : "0"); } catch (e) {}
  hearts();
}
$("#liteBtn").onclick = () => setLite(!lite, true);

/* ---------- envelope / welcome ---------- */
let opened = false;
function openEnv() {
  if (opened) return; opened = true;
  $("#env").classList.add("open");
  setTimeout(() => { $("#welcome").classList.add("gone"); document.body.classList.remove("locked"); }, lite ? 800 : 1600);
  setTimeout(() => { $("#welcome").hidden = true; }, lite ? 1500 : 2400);
}
$("#env").onclick = openEnv; $("#wBtn").onclick = openEnv;
$("#toGallery").onclick = () => $("#gallery").scrollIntoView();

/* ---------- gallery ---------- */
const P = C.photos;
function ph(w, h) {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDE3EA"/><stop offset="1" stop-color="#DCD0F3"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="52%" font-size="${Math.min(w, h) / 4}" fill="#C98B85" text-anchor="middle" dominant-baseline="middle">♡</text></svg>`;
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

/* ---------- letter ---------- */
$("#lBtn").onclick = () => {
  const w = $("#lWrap"), o = w.classList.toggle("open");
  $("#lBtn").setAttribute("aria-expanded", o);
  $("#lBtn").textContent = o ? "Fold It Back" : C.letterButton;
  if (o) setTimeout(() => w.scrollIntoView({ block: "center" }), 250);
};

/* ---------- reveal on scroll (observe once) ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

/* ---------- gentle fireworks (transform/opacity only) ---------- */
const COL = ["#FF6B9D", "#FCE2A6", "#F0BA5D", "#FF9BB8", "#FFF7EC", "#D5B8FF"];
function burst() {
  if (!fwOn || document.hidden || reduce) return;
  const g = document.createElement("div"), n = lite ? 6 : 12;
  g.className = "burst"; g.style.left = rnd(14, 86) + "%"; g.style.top = rnd(10, 44) + "%";
  g.style.setProperty("--c", COL[rnd(0, COL.length - 1)]);
  for (let i = 0; i < n; i++) { const p = document.createElement("i"); p.style.setProperty("--a", 360 / n * i + "deg"); g.appendChild(p); }
  if (!lite) {
    for (let i = 0; i < 6; i++) { const p = document.createElement("i"); p.className = "in"; p.style.setProperty("--a", (60 * i + 30) + "deg"); g.appendChild(p); }
  }
  $("#fw").appendChild(g); setTimeout(() => g.remove(), 1600);
}
new IntersectionObserver(es => {
  fwOn = es[0].isIntersecting; clearInterval(fwTimer);
  if (fwOn && !reduce) { burst(); fwTimer = setInterval(burst, lite ? 2600 : 1750); }
}, { threshold: .3 }).observe($("#final"));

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
  window.scrollTo({ top: 0, behavior: "instant" });
  opened = false; $("#env").classList.remove("open");
  const w = $("#welcome"); w.hidden = false; void w.offsetWidth; w.classList.remove("gone");
  document.body.classList.add("locked");
};

/* ---------- anti-save & screenshot deterrence ---------- */
let shieldTimer = 0;
function showShield(ms) {
  document.body.classList.add("shield");
  clearTimeout(shieldTimer);
  if (ms) shieldTimer = setTimeout(() => { if (!document.hidden && document.hasFocus()) document.body.classList.remove("shield"); }, ms);
}
function hideShield() {
  clearTimeout(shieldTimer);
  document.body.classList.remove("shield");
}
["contextmenu", "dragstart", "copy", "cut", "selectstart"].forEach(ev =>
  document.addEventListener(ev, e => e.preventDefault(), { capture: true })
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
    showShield(1600);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("").catch(() => {});
  } else if (isSaveOrInspect) {
    e.preventDefault();
  }
}
addEventListener("keydown", blockKeys, { capture: true });
addEventListener("keyup", e => {
  if (e.key === "PrintScreen" || e.keyCode === 44) {
    showShield(1600);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("").catch(() => {});
  }
}, { capture: true });
addEventListener("blur", () => showShield(0));
addEventListener("focus", hideShield);
addEventListener("pointerdown", hideShield, { passive: true });
addEventListener("touchstart", hideShield, { passive: true });

/* ---------- performance helpers ---------- */
document.addEventListener("visibilitychange", () => {
  root.classList.toggle("paused", document.hidden);
  if (document.hidden) showShield(0); else hideShield();
});
const weak = (navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 8) <= 4;
setLite(manual === "1" || (manual === null && weak), false);
if (manual === null) addEventListener("load", () => {   // quick frame-rate probe: auto-enable lite on slow devices
  let n = 0, t0 = 0;
  const f = t => { if (!t0) t0 = t; if (++n < 40) return requestAnimationFrame(f); if ((t - t0) / n > 36) setLite(true, false); };
  requestAnimationFrame(f);
});
})();
