/* Callora Showcase — shared logic toolkit (no visual theme; each product styles itself).
   Provides: DOM helpers, formatting, SVG icons, modal / drawer / confirm / toast, hash router,
   sortable+searchable tables, lightweight SVG charts and a persistent local store. */
(function (global) {
  "use strict";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n, cur = "EUR", dp) => new Intl.NumberFormat("en-IE", { style: "currency", currency: cur, minimumFractionDigits: dp ?? (n % 1 ? 2 : 0), maximumFractionDigits: dp ?? (n % 1 ? 2 : 0) }).format(n);
  const num = (n) => new Intl.NumberFormat("en-IE").format(n);
  const compact = (n) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
  const date = (d, opts) => new Date(d).toLocaleDateString("en-GB", opts || { day: "2-digit", month: "short", year: "numeric" });
  const today = () => new Date().toISOString().slice(0, 10);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const initials = (name) => String(name).split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const hue = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; };

  /* ---------- Icons (stroke icons, 24px grid, Lucide-style) ---------- */
  const P = {
    home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    pie: "M21 12A9 9 0 1 1 12 3v9zM14 2.5A9 9 0 0 1 21.5 10H14z",
    trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
    kanban: "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z",
    check: "M20 6 9 17l-5-5",
    checkCircle: "M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3",
    x: "M18 6 6 18M6 6l12 12",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3",
    filter: "M22 3H2l8 9.5V19l4 2v-8.5z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
    mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M22 6l-10 7L2 6",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
    calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 6v6l4 2",
    note: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
    trash: "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
    more: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2",
    chevronDown: "M6 9l6 6 6-6",
    chevronRight: "M9 18l6-6-6-6",
    chevronLeft: "M15 18l-6-6 6-6",
    arrowRight: "M5 12h14M12 5l7 7-7 7",
    arrowUpRight: "M7 17 17 7M7 7h10v10",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",
    lock: "M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4",
    key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4",
    building: "M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 9h2a2 2 0 0 1 2 2v10M9 7h2M9 11h2M9 15h2",
    layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    card: "M2 5h20v14H2zM2 10h20",
    cart: "M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2M20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6",
    bag: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
    heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8",
    star: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
    truck: "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
    package: "M16.5 9.4 7.5 4.2M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7M3.3 7 12 12l8.7-5M12 22V12",
    box: "M21 8v13H3V8M1 3h22v5H1zM10 12h4",
    map: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4zM8 2v16M16 6v16",
    pin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
    bed: "M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9",
    bath: "M9 6 6.5 3.5a1.5 1.5 0 0 0-2.1 0L3.5 4.4A1.5 1.5 0 0 0 3 5.5V17a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5H3M7 19v2M17 19v2",
    ruler: "M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4M7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2",
    image: "M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M21 15l-5-5L5 21",
    play: "M6 3l14 9-14 9z",
    pause: "M6 4h4v16H6zM14 4h4v16h-4z",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
    award: "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14M8.2 13.9 7 23l5-3 5 3-1.2-9.1",
    cap: "M22 10 12 5 2 10l10 5zM6 12v5c3 3 9 3 12 0v-5",
    target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    zap: "M13 2 3 14h9l-1 8 10-12h-9z",
    globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10",
    server: "M2 2h20v8H2zM2 14h20v8H2zM6 6h.01M6 18h.01",
    database: "M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3M21 12c0 1.7-4 3-9 3s-9-1.3-9-3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5",
    code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
    activity: "M22 12h-4l-3 9L9 3l-3 9H2",
    flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
    log: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    swap: "M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    menu: "M3 6h18M3 12h18M3 18h18",
    refresh: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15",
    sparkle: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
    leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10M2 21c0-3 1.9-5.4 5.1-6",
    dollar: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    receipt: "M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2-3 2zM8 8h8M8 12h8M8 16h5",
    factory: "M2 20h20M4 20V10l5 3V10l5 3V10l5 3v7M17 6V2h3v8",
    briefcase: "M2 7h20v14H2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",
    info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 16v-4M12 8h.01",
    alert: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0M12 9v4M12 17h.01",
    external: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
    eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
    sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    copy: "M9 9h13v13H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
    dumbbell: "M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11",
    file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  };
  const icon = (name, size = 18, extra = "") =>
    `<svg class="ic ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[name] || P.info}"/></svg>`;

  /* ---------- Toast ---------- */
  function toast(msg, kind = "ok") {
    let host = $(".toast-host");
    if (!host) { host = document.createElement("div"); host.className = "toast-host"; host.setAttribute("role", "status"); host.setAttribute("aria-live", "polite"); document.body.appendChild(host); }
    const t = document.createElement("div");
    t.className = "toast toast-" + kind;
    t.innerHTML = `${icon(kind === "err" ? "alert" : kind === "info" ? "info" : "checkCircle", 16)}<span>${esc(msg)}</span>`;
    host.appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 250); }, 2800);
  }

  /* ---------- Modal ---------- */
  let lastFocus = null;
  function overlay() {
    let ov = $("#__overlay");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "__overlay"; ov.className = "overlay";
      ov.addEventListener("mousedown", (e) => { if (e.target === ov) closeModal(); });
      document.body.appendChild(ov);
    }
    return ov;
  }
  function modal(html, onMount, cls = "") {
    lastFocus = document.activeElement;
    const ov = overlay();
    ov.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true"><button class="modal-x" data-close aria-label="Close">${icon("x", 18)}</button>${html}</div>`;
    ov.classList.add("open");
    document.body.classList.add("no-scroll");
    $$("[data-close]", ov).forEach((b) => b.addEventListener("click", closeModal));
    const m = $(".modal", ov);
    if (onMount) onMount(m);
    const f = $("input,select,textarea,button:not(.modal-x)", m); if (f) setTimeout(() => f.focus(), 30);
    return m;
  }
  function closeModal() {
    const ov = $("#__overlay"); if (ov) ov.classList.remove("open");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function confirmDialog({ title, body = "", ok = "Confirm", danger = false }) {
    return new Promise((resolve) => {
      modal(`<h3 class="m-title">${esc(title)}</h3><p class="m-body">${body}</p><div class="m-actions"><button class="btn" data-close>Cancel</button><button class="btn ${danger ? "btn-danger" : "btn-primary"}" id="__ok">${esc(ok)}</button></div>`,
        (m) => { $("#__ok", m).addEventListener("click", () => { closeModal(); resolve(true); }); $$("[data-close]", m).forEach((b) => b.addEventListener("click", () => resolve(false))); }, "modal-sm");
    });
  }

  /* ---------- Drawer / slide-over ---------- */
  function drawer(html, onMount, cls = "") {
    let d = $("#__drawer"), sc = $("#__scrim");
    if (!d) {
      sc = document.createElement("div"); sc.id = "__scrim"; sc.className = "scrim"; sc.addEventListener("click", closeDrawer); document.body.appendChild(sc);
      d = document.createElement("aside"); d.id = "__drawer"; d.className = "drawer"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); document.body.appendChild(d);
    }
    d.className = "drawer " + cls;
    d.innerHTML = `<button class="drawer-x" data-dclose aria-label="Close panel">${icon("x", 18)}</button>${html}`;
    requestAnimationFrame(() => { d.classList.add("open"); sc.classList.add("open"); });
    $$("[data-dclose]", d).forEach((b) => b.addEventListener("click", closeDrawer));
    if (onMount) onMount(d);
    return d;
  }
  function closeDrawer() { const d = $("#__drawer"), sc = $("#__scrim"); if (d) d.classList.remove("open"); if (sc) sc.classList.remove("open"); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); closeDrawer(); $$(".menu.open").forEach((m) => m.classList.remove("open")); } });

  /* ---------- Dropdown menus: <div class="menu-wrap"><button data-menu>..</button><div class="menu">..</div></div> ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-menu]");
    $$(".menu.open").forEach((m) => { if (!t || m !== t.nextElementSibling) m.classList.remove("open"); });
    if (t) { e.stopPropagation(); t.nextElementSibling.classList.toggle("open"); }
  });

  /* ---------- Hash router ---------- */
  function router(views, initial, { onChange, navSel = "[data-view]" } = {}) {
    const show = (name, arg) => {
      if (!views[name]) name = initial;
      $$(navSel).forEach((b) => { const on = b.dataset.view === name; b.classList.toggle("active", on); if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
      const root = $("#view");
      root.classList.remove("enter"); void root.offsetWidth; root.classList.add("enter");
      root.innerHTML = "";
      views[name](root, arg);
      if (location.hash.slice(1) !== name) history.replaceState(null, "", "#" + name);
      window.scrollTo({ top: 0 });
      if (onChange) onChange(name);
    };
    document.addEventListener("click", (e) => { const b = e.target.closest(navSel); if (b && b.dataset.view) { e.preventDefault(); show(b.dataset.view); } });
    const start = location.hash.slice(1);
    show(views[start] ? start : initial);
    return show;
  }

  /* ---------- Table: cols [{key,label,render?,sort?:false,cls?}] ---------- */
  function table(container, { rows, cols, searchKeys = [], searchInput, empty = "No records match your filters", onRow, pageSize = 0 }) {
    let sortKey = null, dir = 1, q = "", page = 0;
    const draw = () => {
      let data = rows().filter((r) => !q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q)));
      if (sortKey) data = data.slice().sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * dir);
      const total = data.length;
      if (pageSize) { page = Math.min(page, Math.max(0, Math.ceil(total / pageSize) - 1)); data = data.slice(page * pageSize, page * pageSize + pageSize); }
      container.innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${cols.map((c) => `<th class="${c.cls || ""}" ${c.sort === false ? "" : `data-k="${c.key}" tabindex="0" aria-sort="${sortKey === c.key ? (dir > 0 ? "ascending" : "descending") : "none"}"`}>${esc(c.label)}${sortKey === c.key ? `<span class="sort">${dir > 0 ? "↑" : "↓"}</span>` : ""}</th>`).join("")}</tr></thead>
        <tbody>${data.length ? data.map((r, i) => `<tr data-i="${i}" ${onRow ? 'class="clickable" tabindex="0"' : ""}>${cols.map((c) => `<td class="${c.cls || ""}" data-label="${esc(c.label)}">${c.render ? c.render(r) : esc(r[c.key])}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${cols.length}"><div class="empty">${icon("search", 22)}<div>${esc(empty)}</div></div></td></tr>`}</tbody></table></div>
        ${pageSize && total > pageSize ? `<div class="pager"><span>${page * pageSize + 1}–${Math.min(total, (page + 1) * pageSize)} of ${total}</span><button class="btn btn-sm" data-pg="-1" ${page ? "" : "disabled"}>Prev</button><button class="btn btn-sm" data-pg="1" ${(page + 1) * pageSize >= total ? "disabled" : ""}>Next</button></div>` : ""}`;
      $$("th[data-k]", container).forEach((th) => { const go = () => { const k = th.dataset.k; if (sortKey === k) dir = -dir; else { sortKey = k; dir = 1; } draw(); }; th.addEventListener("click", go); th.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); }); });
      $$("[data-pg]", container).forEach((b) => b.addEventListener("click", () => { page += +b.dataset.pg; draw(); }));
      if (onRow) $$("tbody tr[data-i]", container).forEach((tr) => { const go = (e) => { if (e.target.closest("button,a,select,input,label")) return; onRow(data[+tr.dataset.i]); }; tr.addEventListener("click", go); tr.addEventListener("keydown", (e) => { if (e.key === "Enter") go(e); }); });
    };
    if (searchInput) searchInput.addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); page = 0; draw(); });
    draw();
    return { redraw: draw };
  }

  /* ---------- Charts (SVG, themable through options) ---------- */
  function bars(el, { labels, series, height = 220, format = (v) => v, stacked = false, grid = "#e5e7eb", text = "#6b7280", radius = 3 }) {
    const W = 640, H = height, Pd = { l: 46, r: 8, t: 12, b: 26 };
    const totals = labels.map((_, i) => stacked ? series.reduce((a, s) => a + s.values[i], 0) : Math.max(...series.map((s) => s.values[i])));
    const max = niceMax(Math.max(...totals));
    const gw = (W - Pd.l - Pd.r) / labels.length, n = stacked ? 1 : series.length, bw = Math.min(28, (gw * 0.66) / n);
    const y = (v) => H - Pd.b - (v / max) * (H - Pd.t - Pd.b);
    let out = ticks(max).map((t) => `<line x1="${Pd.l}" x2="${W - Pd.r}" y1="${y(t)}" y2="${y(t)}" stroke="${grid}"/><text x="${Pd.l - 8}" y="${y(t) + 4}" text-anchor="end" fill="${text}" font-size="11">${format(t)}</text>`).join("");
    labels.forEach((l, i) => {
      const cx = Pd.l + gw * i + gw / 2; let acc = 0;
      series.forEach((s, si) => {
        const v = s.values[i]; const x = stacked ? cx - bw / 2 : cx - (bw * n) / 2 + si * bw; const top = stacked ? y(acc + v) : y(v); const h = stacked ? y(acc) - y(acc + v) : H - Pd.b - y(v);
        out += `<rect x="${x + (stacked ? 0 : 1)}" y="${top}" width="${bw - (stacked ? 0 : 2)}" height="${Math.max(0, h)}" rx="${radius}" fill="${s.color}"><title>${esc(s.name || "")} ${esc(l)}: ${format(v)}</title></rect>`; acc += v;
      });
      out += `<text x="${cx}" y="${H - 8}" text-anchor="middle" fill="${text}" font-size="11">${esc(l)}</text>`;
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img">${out}</svg>${legend(series, text)}`;
  }
  function line(el, { labels, series, height = 220, format = (v) => v, grid = "#e5e7eb", text = "#6b7280", area = true, dashedFrom = null }) {
    const W = 640, H = height, Pd = { l: 50, r: 10, t: 12, b: 26 };
    const max = niceMax(Math.max(...series.flatMap((s) => s.values.filter((v) => v != null))));
    const x = (i) => Pd.l + (i * (W - Pd.l - Pd.r)) / (labels.length - 1), y = (v) => H - Pd.b - (v / max) * (H - Pd.t - Pd.b);
    let out = ticks(max).map((t) => `<line x1="${Pd.l}" x2="${W - Pd.r}" y1="${y(t)}" y2="${y(t)}" stroke="${grid}"/><text x="${Pd.l - 8}" y="${y(t) + 4}" text-anchor="end" fill="${text}" font-size="11">${format(t)}</text>`).join("");
    out += labels.map((l, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" fill="${text}" font-size="11">${esc(l)}</text>`).join("");
    series.forEach((s) => {
      const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean);
      if (area && !s.dashed) out += `<path d="M${pts.map((p) => p.join(",")).join(" L")} L${pts[pts.length - 1][0]},${H - Pd.b} L${pts[0][0]},${H - Pd.b}Z" fill="${s.color}" opacity=".10"/>`;
      out += `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" ${s.dashed ? 'stroke-dasharray="5 5"' : ""} points="${pts.map((p) => p.join(",")).join(" ")}"/>`;
      out += s.values.map((v, i) => (v == null ? "" : `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="#fff" stroke="${s.color}" stroke-width="2"><title>${esc(s.name || "")} ${esc(labels[i])}: ${format(v)}</title></circle>`)).join("");
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img">${out}</svg>${series.length > 1 ? legend(series, text) : ""}`;
  }
  function donut(el, { parts, size = 150, thickness = 18, center = "", sub = "", text = "#111" }) {
    const total = parts.reduce((a, p) => a + p.value, 0) || 1, R = 60, C = 2 * Math.PI * R; let off = 0;
    el.innerHTML = `<div class="donut"><svg width="${size}" height="${size}" viewBox="0 0 160 160" role="img"><circle cx="80" cy="80" r="${R}" fill="none" stroke="rgba(127,127,127,.15)" stroke-width="${thickness}"/>
      ${parts.map((p) => { const len = (p.value / total) * C; const s = `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${p.color}" stroke-width="${thickness}" stroke-dasharray="${Math.max(0, len - 1.5)} ${C - len + 1.5}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"><title>${esc(p.label)}: ${p.value}</title></circle>`; off += len; return s; }).join("")}
      <text x="80" y="${sub ? 80 : 86}" text-anchor="middle" font-size="22" font-weight="700" fill="${text}">${esc(center)}</text>${sub ? `<text x="80" y="100" text-anchor="middle" font-size="11" fill="${text}" opacity=".6">${esc(sub)}</text>` : ""}</svg>
      <ul class="donut-legend">${parts.map((p) => `<li><i style="background:${p.color}"></i><span>${esc(p.label)}</span><b>${p.fmt || num(p.value)}</b></li>`).join("")}</ul></div>`;
  }
  function spark(values, { w = 110, h = 32, color = "currentColor" } = {}) {
    const max = Math.max(...values), min = Math.min(...values), r = max - min || 1;
    const pts = values.map((v, i) => `${(i * w) / (values.length - 1)},${h - 3 - ((v - min) / r) * (h - 6)}`).join(" ");
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline fill="none" stroke="${color}" stroke-width="1.8" points="${pts}"/></svg>`;
  }
  function ring(pct, { size = 56, stroke = 6, color = "currentColor", track = "rgba(127,127,127,.18)", label = true } = {}) {
    const r = (size - stroke) / 2, C = 2 * Math.PI * r;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring" role="img" aria-label="${pct}%"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(pct / 100) * C} ${C}" transform="rotate(-90 ${size / 2} ${size / 2})"/>${label ? `<text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="${size / 4.2}" font-weight="700" fill="currentColor">${pct}%</text>` : ""}</svg>`;
  }
  const legend = (series, text) => series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("")}</div>` : "";
  function niceMax(m) { if (m <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(m))); const f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p * (f > 9.5 ? 1 : 1); }
  const ticks = (max) => [0, 0.25, 0.5, 0.75, 1].map((t) => max * t);

  /* ---------- Persistent store (localStorage, falls back to memory) ---------- */
  function store(key, seed) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    let data;
    try { data = JSON.parse(localStorage.getItem(key)); } catch (e) { data = null; }
    if (!data) data = clone(seed);
    return {
      get: () => data,
      save: () => { try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {} },
      set: (d) => { data = d; try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {} },
      reset: () => { data = clone(seed); try { localStorage.removeItem(key); } catch (e) {} },
    };
  }

  /* simulated latency for loading states */
  const delay = (ms = 450) => new Promise((r) => setTimeout(r, ms));
  const validate = (form, rules) => {
    let ok = true;
    $$(".field-err", form).forEach((e) => e.remove()); $$(".invalid", form).forEach((e) => e.classList.remove("invalid"));
    for (const [sel, test, msg] of rules) {
      const el = $(sel, form); if (!el) continue;
      if (!test(el.value.trim(), el)) { ok = false; el.classList.add("invalid"); el.setAttribute("aria-invalid", "true"); el.insertAdjacentHTML("afterend", `<div class="field-err">${esc(msg)}</div>`); }
      else el.removeAttribute("aria-invalid");
    }
    const first = $(".invalid", form); if (first) first.focus();
    return ok;
  };
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    const barChart = (el, o) => bars(el, { labels: o.labels, series: [{ values: o.values, color: o.color || "#2563eb" }], format: o.format, height: o.height });
  const lineChart = (el, o) => line(el, o);
  global.UI = { barChart, lineChart, $, $$, esc, money, num, compact, date, today, uid, initials, hue, icon, toast, modal, closeModal, confirmDialog, drawer, closeDrawer, router, table, bars, line, donut, spark, ring, store, delay, validate, isEmail };
})(window);
