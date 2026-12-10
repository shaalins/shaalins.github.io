/* Shaalin Sehra — shared site script (used by all three design versions).
   - Builds the top menu and footer on every page (edit them once, here).
   - Light/dark toggle, mobile menu, fade-in on scroll, photo lightbox, topo backgrounds.
   - The "Make the river flow stronger" toy on the Research page, which replays REAL grain tracks
     from Shaalin's flume data (data/toy_tracks.json, made by tools/make_toy_data.py). */

const NAV = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["publications.html", "Publications"],
  ["teaching.html", "Teaching & Outreach"],
  ["field.html", "Field"],
  ["climbing.html", "Climbing"],
];
const ROOT = document.body.dataset.root || "";   // "../" on pages inside a subfolder (the AGU page)
const CV_URL = ROOT + "files/Shaalin_Sehra_CV.pdf";
const EMAIL = "shaalin@mit.edu";

/* Little line-drawn icons (they take the text color, so they work in every theme). */
const ICON = {
  logo: `<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M3 34 L17 12 Q19 9 21 12 L26 19 L31 13 Q33 11 35 13 L45 34 Z" fill="currentColor" opacity=".18"/><path d="M3 34 L17 12 Q19 9 21 12 L26 19 L31 13 Q33 11 35 13 L45 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M35.4 14.4 Q40.2 17.4 37.4 22.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M37.4 22.6 C38.8 22.8 40 23.4 40.6 24.6 C41.8 26.8 43 28.8 44 30.4 C46 30.8 47.2 32 47 33.6 C47.2 35.1 46.2 35.9 44.9 35.7 C44.1 36.9 42.2 37.1 41.3 36.5 C40.1 37.4 37.7 37.3 37.1 36.2 C35.5 36.3 34 35.1 34.7 33.8 C35.3 32.6 36.2 31.8 36.6 30.6 C36.9 28 36.9 25.2 37.4 22.6 Z" fill="var(--slide, #e79bbd)" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M19 13 C18 19 25 21 22 26 C20 30 27 31 29 34" fill="none" stroke="var(--water, #6aa6d6)" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  scholar: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9 12 4l10 5-10 5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  orcid: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 9v7M8 7v.01M12 9v7h2.2a3.5 3.5 0 0 0 0-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  cv: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

function buildNav() {
  const here = location.pathname.split("/").pop() || "index.html";
  const items = NAV.map(([href, label]) =>
    `<li><a class="link" href="${ROOT + href}"${!ROOT && href === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <a class="skip" href="#main">Skip to content</a>
  <nav class="nav" aria-label="Main">
    <div class="wrap">
      <a class="brand" href="${ROOT}index.html"><span class="mark">${ICON.logo}</span><span>Shaalin Sehra</span></a>
      <div class="nav-right">
        <ul id="menu">${items}<li><a class="link cv" href="${CV_URL}">CV</a></li></ul>
        <button class="icon-btn" id="themeBtn" aria-label="Switch light or dark mode">${ICON.moon}</button>
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${ICON.menu}</button>
      </div>
    </div>
  </nav>`);
}

function buildFooter() {
  const year = new Date().getFullYear();
  const link = (href, icon, label) => `<a class="pebble" href="${href}"><span class="ico">${icon}</span><span>${label}</span></a>`;
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div class="wrap">
      <div class="foot-id">
        <span class="mark big">${ICON.logo}</span>
        <div>
          <h3>Shaalin Sehra <span class="pron">(she/her)</span></h3>
          <div>PhD Candidate, Earth and Planetary Science<br>Massachusetts Institute of Technology</div>
        </div>
      </div>
      <div class="foot-links">
        ${link(`mailto:${EMAIL}`, ICON.mail, "Email")}
        ${link(CV_URL, ICON.cv, "CV")}
        ${link("https://scholar.google.com/citations?user=oSZIik8AAAAJ&hl=en", ICON.scholar, "Google Scholar")}
        ${link("https://orcid.org/0009-0005-4556-3821", ICON.orcid, "ORCID")}
        ${link("https://www.linkedin.com/in/shaalin-sehra-6b6139184/", ICON.linkedin, "LinkedIn")}
      </div>
      <div class="fine">© ${year} Shaalin Sehra</div>
    </div>
  </footer>
  <div class="lightbox" id="lightbox" role="dialog" aria-label="Photo viewer"><button aria-label="Close">×</button><figure><img alt=""><figcaption></figcaption></figure></div>`);
}

/* While choosing between designs: a small switcher (only shown in the /v1/ /v2/ /v3/ preview folders). */
function buildVersionSwitcher() {
  const m = location.pathname.match(/\/v([123])\//);
  if (!m) return;
  const page = location.pathname.split("/").pop() || "index.html";
  const names = { 1: "Pastel", 2: "Field notebook", 3: "Dreamy" };
  const links = [1, 2, 3].map(n => `<a href="../v${n}/${page}"${+m[1] === n ? ' aria-current="true"' : ""}>${n} · ${names[n]}</a>`).join("");
  document.body.insertAdjacentHTML("beforeend", `<div class="vswitch" aria-label="Design versions">Design: ${links}</div>`);
}

function setupTheme() {
  const btn = document.getElementById("themeBtn");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) document.documentElement.dataset.theme = saved;
  btn.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}

function setupMenu() {
  const btn = document.getElementById("menuBtn"), menu = document.getElementById("menu");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", menu.classList.toggle("open")));
}

function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

function setupLightbox() {
  const lb = document.getElementById("lightbox"), img = lb.querySelector("img");
  document.querySelectorAll(".gallery figure img").forEach(el => el.addEventListener("click", () => {
    img.src = el.currentSrc || el.src; img.alt = el.alt;
    const cap = el.closest("figure").querySelector("figcaption");
    lb.querySelector("figcaption").textContent = cap ? cap.textContent : "";
    lb.classList.add("open");
  }));
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });
}

async function setupTopo() {
  const slots = document.querySelectorAll(".topo");
  if (!slots.length) return;
  try {
    const svg = await (await fetch(ROOT + "img/topo.svg")).text();
    slots.forEach(s => { s.innerHTML = svg; s.querySelector("svg").style.cssText = "width:100%;height:100%"; });
  } catch (e) { /* decorative only */ }
}

function setupVideos() {
  const vids = document.querySelectorAll("video[data-autoplay]");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) en.target.play().catch(() => {}); else en.target.pause();
  }), { threshold: 0.25 });
  vids.forEach(v => { v.muted = true; v.playsInline = true; io.observe(v); });
}

/* ---------- Bedload toy: real tracks from the flume ---------- */
async function setupToy() {
  const c = document.getElementById("bedload");
  if (!c) return;
  const OPTS = {
    spheres: [["sph_low", "Gentle"], ["sph_mid", "Medium"], ["sph_high", "Strong"]],
    gravel: [["grv_low", "Gentle"], ["grv_mid", "Medium"], ["grv_high", "Strong"]],
  };
  const cache = {};
  async function load(k) {
    if (!cache[k]) cache[k] = fetch(`data/toy/${k}.json`).then(r => r.json()).then(d => {
      d.tracks.forEach(t => { t[2] = Float32Array.from(t[2], v => v / 10); });   // stored in 0.1 mm units
      return d;
    });
    return cache[k];
  }
  let SHAPES = [];
  try {
    SHAPES = await (await fetch("data/gravel_shapes.json")).json();
    await load("sph_mid");
  } catch (e) { c.replaceWith(Object.assign(document.createElement("p"), { textContent: "(The animation needs its data files; view the site through a web server.)" })); return; }

  const slider = document.getElementById("flow"), out = document.getElementById("flowOut");
  const shapeBtns = document.querySelectorAll(".seg button");
  const ctx = c.getContext("2d");
  let shape = "spheres", key = "sph_mid", D = null, W = 0, H = 0, bed = [], surf = () => 0, running = true;
  const ZMIN = -8, ZMAX = 24, SLOW = 8, TRAIL = 9;
  // same colors as the tracking videos: rolling/sliding, saltating 1-2 D, saltating > 2 D
  const HCOL = ["#D6604D", "#92C5DE", "#2166AC"];
  // the gravel in the flume was painted; these are softened versions of those paint colors
  const PAINT = ["#e9dfc9", "#f19bb6", "#d9576a", "#f2cf63", "#97c97a", "#6fb3aa", "#4d6c99", "#4a4452", "#f7efe0", "#c7a4dc"];
  const WATER = { spheres: "#e2ebe7", gravel: "#e9eef2" };

  const X = mm => (mm / D.width) * W;
  const Z = mm => H - ((mm - ZMIN) / (ZMAX - ZMIN)) * H;
  function size() {
    const dpr = window.devicePixelRatio || 1, wcss = c.getBoundingClientRect().width;
    const hcss = Math.round(wcss * (ZMAX - ZMIN) / D.width);   // same scale across and up (true shapes)
    c.style.height = hcss + "px";
    c.width = wcss * dpr; c.height = hcss * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    W = wcss; H = hcss; buildBed();
  }
  function buildBed() {           // packed bed under the REAL bed surface (top of the resting grains), no holes
    const r = D.r, bw = 2 * r, bins = Math.ceil(D.width / bw) + 1;
    const top = new Array(bins).fill(null);
    D.rest.forEach(([x, z]) => { const b = Math.min(bins - 1, Math.max(0, Math.floor(x / bw))); if (z < 12 && (top[b] === null || z > top[b])) top[b] = z; });
    if (top.every(v => v === null)) top.fill(r);
    for (let i = 0; i < bins; i++) if (top[i] === null) { let l = i, rr = i; while (l >= 0 && top[l] === null) l--; while (rr < bins && top[rr] === null) rr++; const a = l >= 0 ? top[l] : top[rr], b2 = rr < bins ? top[rr] : a; top[i] = (a + b2) / 2; }
    const sm = top.map((v, i) => (top[Math.max(0, i - 1)] + 2 * v + top[Math.min(bins - 1, i + 1)]) / 4);
    surf = x => { const f = x / bw, i = Math.max(0, Math.min(bins - 2, Math.floor(f))), t = f - i; return sm[i] * (1 - t) + sm[i + 1] * t; };
    bed = []; let id = 1;
    for (let row = 0; ; row++) {
      const off = row % 2 ? r : 0, dz = row * 1.74 * r;
      let any = false;
      for (let x = off - r; x < D.width + 2 * r; x += bw * 1.0) {
        const z = surf(x) - r * 0.95 - dz;
        if (z > ZMIN - 2 * r) { bed.push([x + Math.sin(id * 12.9) * 0.22 * r, z + Math.cos(id * 7.3) * 0.12 * r, id++]); any = true; }
      }
      if (!any) break;
    }
    bed.zFill = Math.min(...sm) - 1.2 * r;
  }
  function grain(x, z, id, moving, rot) {
    const px = X(x), py = Z(z), pr = (D.r / D.width) * W;
    ctx.beginPath();
    if (shape === "spheres") {
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fillStyle = moving ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.32)"; ctx.fill();
      ctx.lineWidth = moving ? 1.5 : 1; ctx.strokeStyle = "rgba(55,85,78,.62)"; ctx.stroke();
      ctx.beginPath(); ctx.arc(px - pr * 0.3, py - pr * 0.3, pr * 0.42, Math.PI * 1.05, Math.PI * 1.6);
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.stroke();
    } else {
      const s = SHAPES[id % SHAPES.length], n = s.length, a0 = (id * 2.399) % (Math.PI * 2) + (rot || 0);
      for (let k = 0; k <= n; k++) {
        const a = a0 + ((k % n) + 0.5) / n * Math.PI * 2, rr = s[k % n] * pr * 0.97;
        k ? ctx.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr) : ctx.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = PAINT[(id * 7) % PAINT.length]; ctx.fill();
      ctx.lineWidth = moving ? 1.3 : 0.7; ctx.strokeStyle = "rgba(50,40,60,.55)"; ctx.stroke();
    }
  }
  const hcls = (x, z) => { const h = (z - surf(x)) / (2 * D.r); return h < 1 ? 0 : h < 2 ? 1 : 2; };
  function setLabel() {
    const o = OPTS[shape][+slider.value];
    out.textContent = `${o[1]} · τ* ≈ ${D.tau.toFixed(2)}`;
  }
  async function choose() {
    const want = OPTS[shape][+slider.value][0];
    const d = await load(want);
    if (want !== OPTS[shape][+slider.value][0]) return;   // user moved on while loading
    key = want; D = d; size(); setLabel();
  }
  shapeBtns.forEach(b => b.addEventListener("click", () => {
    shape = b.dataset.shape;
    shapeBtns.forEach(x => x.setAttribute("aria-pressed", x === b));
    choose();
  }));
  slider.addEventListener("input", choose);
  OPTS.gravel.concat(OPTS.spheres).forEach(([k]) => setTimeout(() => load(k), 1500));   // preload the rest quietly
  let looping = false;
  const kick = () => { if (running && !looping && D) { looping = true; last = performance.now(); requestAnimationFrame(draw); } };
  new IntersectionObserver(es => { running = es[0].isIntersecting; kick(); }).observe(c);

  var clock = 0, last = performance.now();
  function draw(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; clock += dt;
    const t = (clock * D.hz / SLOW) % D.steps;
    ctx.fillStyle = WATER[shape]; ctx.fillRect(0, 0, W, H);
    bed.forEach(([x, z, id]) => grain(x, z, id, false, 0));
    const live = [];
    for (const tr of D.tracks) {
      const k0 = tr[0], p = tr[2], n = p.length / 2;
      if (t < k0 || t > k0 + n - 1) continue;
      const u = t - k0, i = Math.floor(u), f = u - i, i2 = Math.min(i + 1, n - 1);
      const x = p[2 * i] + (p[2 * i2] - p[2 * i]) * f, z = p[2 * i + 1] + (p[2 * i2 + 1] - p[2 * i + 1]) * f;
      live.push([tr, i, x, z, Math.min(1, u / 3, (n - 1 - u) / 3)]);
    }
    // trails: white casing, then colored by height above the bed, fading toward the tail
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const pass of [0, 1]) for (const [tr, i, x, z, a] of live) {
      const p = tr[2], j0 = Math.max(0, i - TRAIL);
      let px = x, pz = z;
      for (let j = i; j >= j0; j--) {
        const qx = p[2 * j], qz = p[2 * j + 1];
        if (Math.abs(qx - px) > 3 * D.r || Math.abs(qz - pz) > 3 * D.r) break;   // tracking jump: stop the trail
        if (Math.abs(qx - px) + Math.abs(qz - pz) > 0.05) {
          ctx.globalAlpha = a * (1 - (i - j) / (TRAIL + 1)) * (pass ? 0.95 : 0.6);
          ctx.beginPath(); ctx.moveTo(X(px), Z(pz)); ctx.lineTo(X(qx), Z(qz));
          ctx.lineWidth = pass ? 3 : 5.6; ctx.strokeStyle = pass ? HCOL[hcls(px, pz)] : "#ffffff"; ctx.stroke();
        }
        px = qx; pz = qz;
      }
    }
    for (const [tr, i, x, z, a] of live) {
      ctx.globalAlpha = Math.max(0, a);
      grain(x, z, tr[1] + 1000, true, (x - tr[2][0]) / D.r * 0.5);
    }
    ctx.globalAlpha = 1;
    if (running) requestAnimationFrame(draw); else looping = false;
  }
  D = await load(key);
  addEventListener("resize", size); size(); setLabel(); kick();
}

function setupSpectral() {
  const sw = document.getElementById("swipe");
  if (!sw) return;
  const top = sw.querySelector(".swipe-top"), layer = document.getElementById("specLayer"), why = document.getElementById("specWhy");
  const range = sw.querySelector("input");
  const WHY = {
    cir: "<b>Near-infrared (false color).</b> Healthy leaves reflect lots of near-infrared light that our eyes can't see. Here that light is shown as red, so living grass glows pink-red while pavement and cars stay blue-gray.",
    ndvi: "<b>Plant health (NDVI).</b> Compares near-infrared with red light: green means lots of healthy, growing grass, brown means bare ground, pavement or stressed grass. Look for worn patches and the mowing stripes.",
    dem: "<b>Elevation.</b> Hundreds of overlapping photos become a 3D model of the ground (yellow is higher, purple lower). The colors span only about 60 cm of height, so even the parked cars and small bumps in the field stand out.",
  };
  const set = v => { top.style.clipPath = `inset(0 0 0 ${v}%)`; sw.style.setProperty("--pos", v + "%"); };
  range.addEventListener("input", () => set(range.value)); set(range.value);
  document.querySelectorAll(".spectral .seg button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".spectral .seg button").forEach(x => x.setAttribute("aria-pressed", x === b));
    layer.src = `media/img/spec-${b.dataset.layer}.jpg`; why.innerHTML = WHY[b.dataset.layer];
  }));
  why.innerHTML = WHY.cir;
}

function setupTraces() {
  document.querySelectorAll(".trace").forEach(fig => {
    fig.querySelectorAll("path").forEach(pth => pth.style.setProperty("--len", Math.ceil(pth.getTotalLength())));
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(() => fig.classList.add("drawn"), 400); o.disconnect(); } }, { threshold: 0.6 }).observe(fig);
    const btn = fig.querySelector("button");
    if (btn) btn.addEventListener("click", () => { const on = fig.classList.toggle("drawn"); btn.textContent = on ? "Hide the stream" : "Show the stream"; });
  });
}

buildNav(); buildFooter(); buildVersionSwitcher(); setupTheme(); setupMenu(); setupReveal(); setupLightbox(); setupTopo(); setupVideos(); setupToy(); setupSpectral(); setupTraces();
