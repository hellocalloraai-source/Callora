/* Callora Showcase — shared UI helpers (no dependencies) */
(function (global) {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const money = (n, cur = "EUR") =>
    new Intl.NumberFormat("en-IE", { style: "currency", currency: cur, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const num = (n) => new Intl.NumberFormat("en-IE").format(n);
  const date = (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  const COLORS = ["#4f46e5", "#0891b2", "#059669", "#d97706", "#db2777", "#7c3aed", "#0284c7", "#65a30d"];
  const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const avatar = (name) => {
    let h = 0;
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return `<span class="avatar" style="background:${COLORS[h % COLORS.length]}">${esc(initials(name))}</span>`;
  };

  function toast(msg) {
    let host = $(".toast-host");
    if (!host) { host = document.createElement("div"); host.className = "toast-host"; document.body.appendChild(host); }
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg; host.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  function modal(html, onMount) {
    let ov = $("#__overlay");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "__overlay"; ov.className = "overlay";
      ov.addEventListener("click", (e) => { if (e.target === ov) closeModal(); });
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    ov.classList.add("open");
    $$("[data-close]", ov).forEach((b) => b.addEventListener("click", closeModal));
    if (onMount) onMount($(".modal", ov));
  }
  function closeModal() { const ov = $("#__overlay"); if (ov) ov.classList.remove("open"); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* Simple view router driven by sidebar buttons with data-view */
  function router(views, initial) {
    const show = (name) => {
      $$(".nav-item[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
      const root = $("#view");
      root.innerHTML = "";
      views[name](root);
      location.hash = name;
    };
    $$(".nav-item[data-view]").forEach((b) => b.addEventListener("click", () => show(b.dataset.view)));
    const start = location.hash.slice(1);
    show(views[start] ? start : initial);
    return show;
  }

  /* Sortable, searchable table. cols: [{key,label,render?,sort?}] */
  function table(container, { rows, cols, searchKeys = [], searchInput, empty = "No records found" }) {
    let sortKey = null, dir = 1, q = "";
    const draw = () => {
      let data = rows().filter((r) => !q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q)));
      if (sortKey) data = data.slice().sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * dir);
      container.innerHTML = `<div class="table-wrap"><table><thead><tr>${cols
        .map((c) => `<th data-k="${c.key}">${esc(c.label)}${sortKey === c.key ? (dir > 0 ? " ▲" : " ▼") : ""}</th>`)
        .join("")}</tr></thead><tbody>${
        data.length
          ? data.map((r) => `<tr>${cols.map((c) => `<td>${c.render ? c.render(r) : esc(r[c.key])}</td>`).join("")}</tr>`).join("")
          : `<tr><td colspan="${cols.length}" class="empty">${esc(empty)}</td></tr>`
      }</tbody></table></div>`;
      $$("th", container).forEach((th) =>
        th.addEventListener("click", () => {
          const k = th.dataset.k;
          if (sortKey === k) dir = -dir; else { sortKey = k; dir = 1; }
          draw();
        })
      );
    };
    if (searchInput) searchInput.addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
    return { redraw: draw };
  }

  /* SVG charts */
  function barChart(el, { labels, values, color = "#4f46e5", format = (v) => v, height = 220 }) {
    const W = 600, H = height, P = { l: 44, r: 10, t: 14, b: 26 };
    const max = Math.max(...values) * 1.15 || 1;
    const bw = (W - P.l - P.r) / values.length;
    const y = (v) => H - P.b - (v / max) * (H - P.t - P.b);
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => max * t);
    el.innerHTML = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img">
      ${ticks.map((t) => `<line class="axis" x1="${P.l}" x2="${W - P.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${P.l - 6}" y="${y(t) + 4}" text-anchor="end">${format(Math.round(t))}</text>`).join("")}
      ${values.map((v, i) => `<rect x="${P.l + i * bw + bw * 0.18}" y="${y(v)}" width="${bw * 0.64}" height="${H - P.b - y(v)}" rx="4" fill="${color}"><title>${labels[i]}: ${format(v)}</title></rect>
        <text x="${P.l + i * bw + bw / 2}" y="${H - 8}" text-anchor="middle">${labels[i]}</text>`).join("")}
    </svg></div>`;
  }

  function lineChart(el, { labels, series, format = (v) => v, height = 220 }) {
    const W = 600, H = height, P = { l: 50, r: 12, t: 14, b: 26 };
    const all = series.flatMap((s) => s.values);
    const max = Math.max(...all) * 1.1 || 1;
    const x = (i) => P.l + (i * (W - P.l - P.r)) / (labels.length - 1);
    const y = (v) => H - P.b - (v / max) * (H - P.t - P.b);
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => max * t);
    el.innerHTML = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img">
      ${ticks.map((t) => `<line class="axis" x1="${P.l}" x2="${W - P.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${P.l - 6}" y="${y(t) + 4}" text-anchor="end">${format(Math.round(t))}</text>`).join("")}
      ${labels.map((l, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`).join("")}
      ${series.map((s) => `
        <path d="M${s.values.map((v, i) => `${x(i)},${y(v)}`).join(" L")} L${x(s.values.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z" fill="${s.color}" opacity=".08"/>
        <polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}"/>
        ${s.values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${s.color}" stroke-width="2"><title>${s.name} ${labels[i]}: ${format(v)}</title></circle>`).join("")}`).join("")}
    </svg>${series.length > 1 ? `<div class="row small" style="margin-top:6px">${series.map((s) => `<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${s.color}"></span> ${esc(s.name)}</span>`).join("")}</div>` : ""}</div>`;
  }

  function donut(el, { parts, size = 160 }) {
    const total = parts.reduce((a, p) => a + p.value, 0) || 1;
    const R = 60, C = 2 * Math.PI * R;
    let off = 0;
    el.innerHTML = `<div class="row" style="gap:18px"><svg width="${size}" height="${size}" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="${R}" fill="none" stroke="#eef2f7" stroke-width="22"/>
      ${parts.map((p) => { const len = (p.value / total) * C; const s = `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${p.color}" stroke-width="22" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"><title>${esc(p.label)}: ${p.value}</title></circle>`; off += len; return s; }).join("")}
      <text x="80" y="86" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">${num(total)}</text></svg>
      <div class="stack small">${parts.map((p) => `<div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${p.color}"></span> ${esc(p.label)} — <b>${num(p.value)}</b></div>`).join("")}</div></div>`;
  }

  /* Tiny persistent store (falls back to memory if storage is blocked) */
  function store(key, seed) {
    let data;
    try { data = JSON.parse(localStorage.getItem(key)); } catch (e) { data = null; }
    if (!data) data = JSON.parse(JSON.stringify(seed));
    return {
      get: () => data,
      set: (d) => { data = d; try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {} },
      reset: () => { data = JSON.parse(JSON.stringify(seed)); try { localStorage.removeItem(key); } catch (e) {} },
    };
  }

  const uid = () => Math.random().toString(36).slice(2, 9);

  global.UI = { $, $$, esc, money, num, date, avatar, toast, modal, closeModal, router, table, barChart, lineChart, donut, store, uid };
})(window);
