/* =====================================================================
   Luo CPA PLLC — interactions & motion
   Vanilla JS, no dependencies. Respects prefers-reduced-motion.
   ===================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ------------------------------------------------------------------
     Icon sprite (24×24 line icons, drawn with stroke so they can animate)
     ------------------------------------------------------------------ */
  const ICONS = {
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    ne: '<path d="M7 17 17 7M8 7h9v9"/>',
    phone: '<path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    taxdoc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9.5 16.5l5-5"/><circle cx="9.8" cy="11.8" r="1"/><circle cx="14.2" cy="16.2" r="1"/>',
    building: '<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7.5 8h1M7.5 12h1M7.5 16h1M15.5 13h1M15.5 17h1"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 0 2 2h14v-4M8 7h8M8 10.5h5"/>',
    chart: '<path d="M3 21h18M6 17v-5M10.5 17V8M15 17v-7M19.5 17V5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5h18"/>',
    pie: '<path d="M12 3a9 9 0 1 0 9 9h-9V3Z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5Z"/>',
    flow: '<path d="M3 8h14l-3.5-3.5M21 16H7l3.5 3.5"/>',
    bank: '<path d="M3 9.5 12 4l9 5.5M4 20h16M6 10.5v6.5M10 10.5v6.5M14 10.5v6.5M18 10.5v6.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    cycle: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.6-7.5 10-7.5 10Z"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14.5V17"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    cap: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z"/><path d="M6.5 11v5c1.5 1.5 3.5 2.5 5.5 2.5s4-1 5.5-2.5v-5M21.5 9v5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    tag: '<path d="M3.5 3.5h8l9 9-8 8-9-9v-8Z"/><circle cx="8" cy="8" r="1.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
    home: '<path d="M3 11 12 3.5 21 11M5.5 9v11.5h13V9"/><path d="M10 20.5v-5h4v5"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 11h6M9 14.5h6M9 18h3.5"/>',
    care: '<path d="M12 11.5s-3.5-2-3.5-4.6A2 2 0 0 1 12 5.7a2 2 0 0 1 3.5 1.2c0 2.6-3.5 4.6-3.5 4.6Z"/><path d="M3 14.5h3l3.5 2h4.5a1.5 1.5 0 0 0 0-3H11M14.5 15.5l4.6-2.3a1.6 1.6 0 0 1 1.9 2.5L16 20H8l-5-1.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10.5 5-3v9l-5-3"/>',
    upload: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    login: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15v2.5M8.5 18h.01M12 18h.01"/>',
    news: '<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M17 9h3v10a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    refund: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5M12 7.5v9M14.2 9.6c-.5-.6-1.3-.9-2.2-.9-1.2 0-2.2.7-2.2 1.7s1 1.4 2.2 1.6 2.2.7 2.2 1.7-1 1.7-2.2 1.7c-.9 0-1.7-.4-2.2-.9"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    medical: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8.5h13V12M10 20.5v-5h4v5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    star4: '<path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z"/>',
    facebook: '<path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.5h-2.6C11.8 2.5 10.5 4 10.5 6.6v1.9H8v3h2.5v10h3.5v-10h2.6l.4-3H14Z"/>',
    linkedin: '<path d="M4.5 9h3.2v11H4.5zM6.1 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM10 9h3.1v1.5h.05c.43-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H10V9Z"/>',
    yelp: '<path d="M12 3.5v8M12 11.5 5.5 9M12 11.5l-4 6M12 11.5l4.5 5.5M12 11.5l6.5-2"/>'
  };
  const sprite =
    '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' +
    Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("") +
    "</svg>";
  document.body.insertAdjacentHTML("afterbegin", sprite);
  $$("symbol path, symbol circle, symbol rect", document.body.firstElementChild).forEach((el) => el.setAttribute("pathLength", "1"));

  /* ------------------------------------------------------------------
     Header: scrolled state + reading progress
     ------------------------------------------------------------------ */
  const header = $(".site-header");
  const progress = $(".progress");

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  const menuBtn = $(".menu-btn");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.inert = !open;
    menu.setAttribute("aria-hidden", String(!open));
  };
  if (menu && menuBtn) {
    menu.inert = true;
    menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
    });
    matchMedia("(min-width: 1021px)").addEventListener("change", (e) => e.matches && setMenu(false));
  }

  /* ------------------------------------------------------------------
     Split helpers
     ------------------------------------------------------------------ */
  // Words (for the scroll-filled statement)
  $$("[data-fill]").forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) frag.append(part);
        else { const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s); }
      });
      n.replaceWith(frag);
    });
    el._words = $$(".w", el);
    if (!reduce) el.classList.add("is-split");
  });
  // Letters (footer wordmark)
  $$("[data-letters]").forEach((el) => {
    const text = el.textContent;
    el.textContent = "";
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.setProperty("--i", i);
      el.append(s);
    });
  });

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  $$("[data-stagger]").forEach((group) => {
    const step = Number(group.dataset.stagger) || 90;
    [...group.children].forEach((child, i) => {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", group.dataset.revealType || "");
      child.style.setProperty("--d", i * step);
    });
  });
  const revealIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revealIO.unobserve(en.target);
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0 }
  );
  $$("[data-reveal], [data-inview], .timeline li").forEach((el) => revealIO.observe(el));

  /* ------------------------------------------------------------------
     Count-up numbers
     ------------------------------------------------------------------ */
  const countIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      const el = en.target;
      const end = Number(el.dataset.count);
      if (reduce) { el.textContent = end.toLocaleString(); return; }
      const dur = 1700;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - t, 4))).toLocaleString();
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }),
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => { if (!reduce) el.textContent = "0"; countIO.observe(el); });

  /* ------------------------------------------------------------------
     Scroll-linked effects (one rAF loop)
     ------------------------------------------------------------------ */
  const fills = $$("[data-fill]");
  const processEl = $(".process");
  const processSteps = processEl ? $$(".step", processEl) : [];
  const timeline = $(".timeline");
  let ticking = false;

  const onScroll = () => {
    const y = scrollY;
    const vh = innerHeight;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (progress) {
      const max = root.scrollHeight - vh;
      progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    }
    if (!reduce) {
      fills.forEach((el) => {
        const r = el.getBoundingClientRect();
        const start = vh * 0.88, end = vh * 0.38;
        const p = clamp((start - r.top) / (start - end + r.height), 0, 1);
        const n = Math.round(p * el._words.length * 1.08);
        el._words.forEach((w, i) => w.classList.toggle("on", i < n));
      });
    }
    if (processEl) {
      const r = processEl.getBoundingClientRect();
      const vertical = innerWidth <= 760;
      const p = vertical
        ? clamp((vh * 0.7 - r.top) / r.height, 0, 1)
        : clamp((vh * 0.82 - r.top) / (vh * 0.5), 0, 1);
      processEl.style.setProperty("--p", p.toFixed(3));
      processSteps.forEach((s, i) => s.classList.toggle("is-active", p >= (vertical ? i / processSteps.length : i / processSteps.length) + 0.02 || p === 1));
    }
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty("--p", clamp((vh * 0.65 - r.top) / r.height, 0, 1).toFixed(3));
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Hero skyline — Manhattan drawn as a bar chart, with a growth line
     ------------------------------------------------------------------ */
  const sky = $("#skyline");
  if (sky) buildSkyline(sky);

  function buildSkyline(svg) {
    const W = 600, H = 470, base = H;
    // [width, height, roof]
    const specs = [
      [34, 112], [28, 152], [44, 128, "step"], [30, 196], [50, 252, "empire"], [34, 176],
      [40, 222, "chrysler"], [28, 150], [46, 282, "antenna"], [32, 212], [44, 300, "step"],
      [34, 246], [52, 336, "spire"]
    ];
    const gap = 6;
    const total = specs.reduce((s, b) => s + b[0], 0) + gap * (specs.length - 1);
    let x = (W - total) / 2;
    const rng = mulberry32(17);
    let out = `<defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3c57"/><stop offset="1" stop-color="#0b1824"/></linearGradient>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc0fa" stop-opacity=".28"/><stop offset="1" stop-color="#4cc0fa" stop-opacity="0"/></linearGradient>
    </defs>`;
    // faint chart gridlines
    for (let gy = base - 90; gy > 40; gy -= 90) out += `<line class="sky-grid" x1="0" x2="${W}" y1="${gy}" y2="${gy}"/>`;
    const pts = [];
    specs.forEach(([w, h, roof], i) => {
      const yb = base, T = (f) => (yb - h * f).toFixed(1), cx = x + w / 2;
      let d, bodyTop = 1, peak = 1;
      switch (roof) {
        case "step":
          d = `M${x},${yb}V${T(0.86)}H${x + w * 0.14}V${T(0.94)}H${x + w * 0.28}V${T(1)}H${x + w * 0.72}V${T(0.94)}H${x + w * 0.86}V${T(0.86)}H${x + w}V${yb}Z`;
          bodyTop = 0.84; break;
        case "empire":
          d = `M${x},${yb}V${T(0.74)}H${x + w * 0.14}V${T(0.84)}H${x + w * 0.28}V${T(0.91)}H${cx - w * 0.09}V${T(0.97)}H${cx - 1.3}V${T(1.08)}H${cx + 1.3}V${T(0.97)}H${cx + w * 0.09}V${T(0.91)}H${x + w * 0.72}V${T(0.84)}H${x + w * 0.86}V${T(0.74)}H${x + w}V${yb}Z`;
          bodyTop = 0.72; peak = 1.08; break;
        case "chrysler":
          d = `M${x},${yb}V${T(0.8)}H${x + w * 0.12}V${T(0.86)}L${cx - 1.2},${T(1.09)}H${cx + 1.2}L${x + w * 0.88},${T(0.86)}V${T(0.8)}H${x + w}V${yb}Z`;
          bodyTop = 0.78; peak = 1.09; break;
        case "antenna":
          d = `M${x},${yb}V${T(0.93)}H${cx - 1.2}V${T(1.06)}H${cx + 1.2}V${T(0.93)}H${x + w}V${yb}Z`;
          bodyTop = 0.91; peak = 1.06; break;
        case "spire":
          d = `M${x},${yb}V${T(0.84)}L${cx - 2},${T(0.98)}L${cx},${T(1.07)}L${cx + 2},${T(0.98)}L${x + w},${T(0.84)}V${yb}Z`;
          bodyTop = 0.82; peak = 1.07; break;
        default:
          d = `M${x},${yb}V${T(1)}H${x + w}V${yb}Z`;
          bodyTop = 0.97;
      }
      // windows (only lit ones are drawn)
      let wins = "";
      const cols = Math.max(1, Math.floor((w - 10) / 8));
      const offX = x + (w - (cols - 1) * 8 - 3) / 2;
      for (let wy = yb - 14; wy > yb - h * bodyTop + 8; wy -= 11) {
        for (let c = 0; c < cols; c++) {
          const r = rng();
          if (r > 0.24) continue;
          const amber = rng() < 0.16 ? " amber" : "";
          const tw = rng() < 0.35;
          const style = tw ? ` style="--t:${(3 + rng() * 5).toFixed(1)}s;--dl:${(rng() * 6).toFixed(1)}s"` : "";
          wins += `<rect class="sky-w${amber}${tw ? " tw" : ""}" x="${(offX + c * 8).toFixed(1)}" y="${wy}" width="3" height="5"${style}/>`;
        }
      }
      out += `<g class="sky-b" style="--i:${i}"><path class="sky-body" d="${d}"/>${wins}</g>`;
      pts.push([cx, yb - h * peak - 26]);
      x += w + gap;
    });
    // smooth the rooftops lightly so the line reads as a trend
    const sm = pts.map((p, i) => {
      const a = pts[i - 1] || p, b = pts[i + 1] || p;
      return [p[0], a[1] * 0.25 + p[1] * 0.5 + b[1] * 0.25];
    });
    sm.unshift([0, sm[0][1] + 30]);
    const line = catmull(sm);
    const last = sm[sm.length - 1];
    out += `<path class="sky-area" d="${line}L${last[0]},${base}L0,${base}Z" fill="url(#areaGrad)"/>`;
    out += `<path class="sky-line" pathLength="1" d="${line}"/>`;
    out += `<circle class="sky-pulse" cx="${last[0]}" cy="${last[1]}" r="5"/><circle class="sky-dot" cx="${last[0]}" cy="${last[1]}" r="5"/>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = out;
  }
  function catmull(p) {
    let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d;
  }
  function mulberry32(a) {
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Pointer parallax on hero layers
  const parallax = $("[data-parallax]");
  if (parallax && finePointer && !reduce) {
    const layers = $$("[data-depth]", parallax);
    parallax.closest("section").addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => { const d = Number(l.dataset.depth); l.style.translate = `${(nx * d).toFixed(1)}px ${(ny * d).toFixed(1)}px`; });
    });
  }

  /* ------------------------------------------------------------------
     Tax-day countdown & key deadlines
     ------------------------------------------------------------------ */
  const now0 = new Date();
  let taxDay = new Date(now0.getFullYear(), 3, 15, 23, 59, 59);
  if (now0 > taxDay) taxDay = new Date(now0.getFullYear() + 1, 3, 15, 23, 59, 59);
  $$("[data-taxyear]").forEach((el) => (el.textContent = taxDay.getFullYear()));
  const countdowns = $$("[data-countdown]");
  const daysLeft = $$("[data-days-left]");
  const pad = (n) => String(n).padStart(2, "0");
  const setUnit = (cd, unit, val) => {
    const el = $(`[data-unit="${unit}"]`, cd);
    if (!el || el.textContent === val) return;
    el.textContent = val;
    if (!reduce) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
  };
  const renderCountdown = () => {
    const diff = Math.max(0, taxDay - new Date());
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    countdowns.forEach((cd) => { setUnit(cd, "d", String(d)); setUnit(cd, "h", pad(h)); setUnit(cd, "m", pad(m)); setUnit(cd, "s", pad(s)); });
    daysLeft.forEach((el) => (el.textContent = d));
  };
  if (countdowns.length || daysLeft.length) { renderCountdown(); setInterval(renderCountdown, 1000); }

  $$("[data-deadlines]").forEach((list) => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let first = true;
    $$("li[data-date]", list).forEach((li) => {
      const [yy, mm, dd] = li.dataset.date.split("-").map(Number);
      const days = Math.round((new Date(yy, mm - 1, dd) - today) / 864e5);
      if (days < 0) { li.remove(); return; }
      const tag = $(".dl-in", li);
      if (tag) tag.textContent = days === 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`;
      if (first) { li.classList.add("is-next"); first = false; }
    });
    if (!$("li", list)) list.insertAdjacentHTML("beforeend", '<li><span class="dl-what">New deadlines for the next season are coming soon — call us for your filing calendar.</span></li>');
  });

  /* ------------------------------------------------------------------
     Rotating words
     ------------------------------------------------------------------ */
  $$("[data-rotator]").forEach((r) => {
    const items = [...r.children];
    let i = 0;
    items[0].classList.add("is-active");
    if (reduce || items.length < 2) return;
    setInterval(() => {
      const cur = items[i];
      cur.classList.remove("is-active");
      cur.classList.add("is-leaving");
      setTimeout(() => cur.classList.remove("is-leaving"), 750);
      i = (i + 1) % items.length;
      items[i].classList.add("is-active");
    }, 2600);
  });

  /* ------------------------------------------------------------------
     Accordion with smooth height
     ------------------------------------------------------------------ */
  $$(".faq details").forEach((d) => {
    const summary = $("summary", d);
    const body = $(".answer", d);
    summary.addEventListener("click", (e) => {
      if (reduce || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        d.classList.add("closing");
        const a = body.animate([{ height: body.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.65,0,.35,1)" });
        a.onfinish = () => { d.open = false; d.classList.remove("closing"); };
      } else {
        d.open = true;
        body.animate([{ height: "0px", opacity: 0 }, { height: body.offsetHeight + "px", opacity: 1 }], { duration: 560, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    });
  });

  /* ------------------------------------------------------------------
     Pointer niceties: magnetic buttons + spotlight cards
     ------------------------------------------------------------------ */
  if (finePointer && !reduce) {
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
    $$(".spot").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------
     Tabs (pricing)
     ------------------------------------------------------------------ */
  $$("[role='tablist']").forEach((list) => {
    const tabs = $$("[role='tab']", list);
    const ind = $(".tabs-ind", list);
    const move = (tab) => { if (ind) { ind.style.width = tab.offsetWidth + "px"; ind.style.transform = `translateX(${tab.offsetLeft}px)`; } };
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !on;
          if (on) {
            panel.classList.remove("is-shown"); void panel.offsetWidth; panel.classList.add("is-shown");
            $$("[data-reveal]:not(.is-in)", panel).forEach((el) => el.classList.add("is-in"));
          }
        }
      });
      move(tab);
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const k = e.key;
        if (k === "ArrowRight" || k === "ArrowLeft") {
          e.preventDefault();
          select(tabs[(i + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length], true);
        }
      });
    });
    // Always measure the tab that is selected *now* (rAF / font loading can fire late)
    const selected = () => tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
    move(selected());
    requestAnimationFrame(() => move(selected()));
    addEventListener("resize", () => move(selected()));
    if (document.fonts) document.fonts.ready.then(() => move(selected()));
  });

  /* ------------------------------------------------------------------
     Scrollspy (services)
     ------------------------------------------------------------------ */
  const spyNav = $("[data-spy]");
  if (spyNav) {
    const links = $$("a[href^='#']", spyNav);
    const ind = $(".svc-nav-ind", spyNav);
    const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
    const activate = (id) => {
      links.forEach((a) => {
        const on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) {
          if (ind) { ind.style.height = a.offsetHeight + "px"; ind.style.transform = `translateY(${a.offsetTop}px)`; }
          const bar = a.closest("ul");
          if (innerWidth <= 1020 && bar) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
        }
      });
    };
    const spyIO = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && activate(en.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((s) => spyIO.observe(s));
    if (sections[0]) activate(sections[0].id);
    const reposition = () => { const a = links.find((l) => l.classList.contains("is-active")); if (a && ind) { ind.style.height = a.offsetHeight + "px"; ind.style.transform = `translateY(${a.offsetTop}px)`; } };
    addEventListener("resize", reposition);
    if (document.fonts) document.fonts.ready.then(reposition);
  }

  /* ------------------------------------------------------------------
     Contact map — Manhattan street grid (streets every 14, avenues every 56)
     ------------------------------------------------------------------ */
  const mapGrid = $("[data-map-grid]");
  if (mapGrid) {
    let s = "";
    for (let y = -227; y <= 565; y += 14) s += `<line class="map-street" x1="-300" x2="700" y1="${y}" y2="${y}"/>`;
    for (let x = -248; x <= 648; x += 56) s += `<line class="map-ave" y1="-300" y2="700" x1="${x}" x2="${x}"/>`;
    mapGrid.innerHTML = s;
  }

  /* ------------------------------------------------------------------
     Office open/closed (New York time)
     ------------------------------------------------------------------ */
  const statusEls = $$("[data-open-status]");
  if (statusEls.length) {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    const day = get("weekday");
    const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
    const weekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day);
    const open = weekday && mins >= 600 && mins < 1140;
    let label;
    if (open) label = "Open now · until 7 pm ET";
    else if (weekday && mins < 600) label = "Closed · opens today at 10 am ET";
    else if (["Mon", "Tue", "Wed", "Thu"].includes(day)) label = "Closed · opens tomorrow at 10 am ET";
    else label = "Closed · opens Monday at 10 am ET";
    statusEls.forEach((el) => { el.classList.toggle("is-open", open); const t = $(".txt", el); if (t) t.textContent = label; });
    const map = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 5 };
    $$("[data-hours] li").forEach((li, i) => li.classList.toggle("today", i === map[day]));
  }

  /* ------------------------------------------------------------------
     Forms (front-end validation + success state)
     NOTE: connect `action` to the firm's form handler / CRM to go live.
     ------------------------------------------------------------------ */
  $$("form[data-consult]").forEach((form) => {
    form.noValidate = true;
    const showErr = (input, msg) => {
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      const err = document.getElementById(input.getAttribute("aria-describedby"));
      if (err) err.textContent = msg || "";
    };
    $$("[required]", form).forEach((input) => input.addEventListener("input", () => input.getAttribute("aria-invalid") === "true" && showErr(input, "")));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      $$("[required]", form).forEach((input) => {
        let msg = "";
        if (!input.value.trim()) msg = "This field is required.";
        else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = "Please enter a valid email address.";
        showErr(input, msg);
        if (msg && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      form.classList.add("is-sending");
      setTimeout(() => {
        const wrap = form.closest("[data-form-wrap]");
        const ok = wrap && $(".form-success", wrap);
        if (ok) { form.hidden = true; ok.hidden = false; ok.focus?.(); }
      }, 650);
    });
  });
  $$("form[data-subscribe]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("input[type=email]", form);
      const msg = form.parentElement.querySelector(".msg");
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
      input.setAttribute("aria-invalid", String(!valid));
      if (msg) { msg.style.color = valid ? "" : "#ff9a8a"; msg.textContent = valid ? "Preview only — this concept site doesn't create subscriptions." : "Please enter a valid email address."; }
      if (valid) form.reset();
    });
  });

  /* ------------------------------------------------------------------
     Misc
     ------------------------------------------------------------------ */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
