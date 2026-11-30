/* ------------------------------------------------------------------
   Paramam Client OS — application
   Plain JS, no build step. All views render from window.PARAMAM_CLIENTS.
------------------------------------------------------------------ */
(function () {
  "use strict";

  const ICONS = window.ICONS || {}, BRANDS = window.BRANDS || {};
  const BRAND_COLOR = {
    googleads: "#4285F4", googleanalytics: "#E37400", googlesearchconsole: "#4285F4",
    meta: "#0866FF", instagram: "#E4405F", facebook: "#1877F2", linkedin: "#0A66C2",
    x: "#111111", tiktok: "#111111", youtube: "#FF0000", reddit: "#FF4500",
    hubspot: "#FF7A59", salesforce: "#00A1E0", webflow: "#146EF5", wordpress: "#21759B",
    framer: "#0055FF", mailchimp: "#111111", slack: "#4A154B", notion: "#111111",
    shopify: "#5E8E3E", stripe: "#635BFF", semrush: "#FF642D", openai: "#111111",
    anthropic: "#111111", perplexity: "#20808D", googlegemini: "#4285F4", google: "#4285F4"
  };

  const CLIENT_SLUG = new URLSearchParams(location.search).get("client") ||
    localStorage.getItem("paramam.client") || "northvine";
  const CLIENTS = window.PARAMAM_CLIENTS || {};
  const D = CLIENTS[CLIENT_SLUG] || Object.values(CLIENTS)[0];
  if (!D) { document.body.innerHTML = "<p style='padding:40px;font-family:sans-serif'>No client data found. Add clients/&lt;slug&gt;.js and include it in index.html.</p>"; return; }

  /* ---------- overrides (per client, per browser) ---------- */
  const CK = "paramam.cfg." + D.slug;
  let CFG = {};
  try { CFG = JSON.parse(localStorage.getItem(CK) || "{}"); } catch (e) { CFG = {}; }
  const saveCfg = () => localStorage.setItem(CK, JSON.stringify(CFG));
  const C = (k, fallback) => (CFG[k] != null && CFG[k] !== "" ? CFG[k] : (D[k] != null ? D[k] : fallback));

  const RK = "paramam.requests." + D.slug;
  let REQUESTS = [];
  try { REQUESTS = JSON.parse(localStorage.getItem(RK) || "null") || D.requests.slice(); }
  catch (e) { REQUESTS = D.requests.slice(); }
  const saveReq = () => localStorage.setItem(RK, JSON.stringify(REQUESTS));

  let READ = JSON.parse(localStorage.getItem("paramam.read." + D.slug) || "false");
  const saveRead = () => localStorage.setItem("paramam.read." + D.slug, JSON.stringify(READ));

  const state = {
    view: (location.hash || "#/overview").replace("#/", "").split("/")[0] || "overview",
    channel: (location.hash || "").split("/")[2] || "google",
    range: localStorage.getItem("paramam.range") || "30",
    agent: 0,
    chat: [],
    filters: { channel: "all", status: "all" },
    query: ""
  };

  /* ---------- primitives ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function ic(name, size = 16, cls = "ic") {
    const p = ICONS[name] || ICONS.search || "";
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }
  function bm(name, size = 14, color) {
    const p = BRANDS[name]; if (!p) return "";
    const c = color || BRAND_COLOR[name] || "#111";
    return `<svg class="bm" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${p.replace(/<path/g, `<path fill="${c}"`)}</svg>`;
  }
  const glyph = (it, size = 14) => it && it.brand ? bm(it.brand, size) : ic(it && it.icon ? it.icon : "search", size);
  const badge = (t, tone) => `<span class="bd ${tone || ""}">${esc(t)}</span>`;
  const money = (n) => n == null ? "—" : "$" + Number(n).toLocaleString("en-US");
  const fmt = (n, d = 0) => n == null ? "—" : Number(n).toFixed(d);

  function delta(txt, dir) {
    const up = dir !== "down" && !/^[-−]/.test(String(txt));
    return `<span class="dl ${up ? "up" : "dn"}">${esc(txt)}</span>`;
  }

  /* ---------- charts (SVG paths only) ---------- */
  function pts(series, w, h, pad = 3) {
    const lo = Math.min.apply(null, series), hi = Math.max.apply(null, series);
    const sp = (hi - lo) || 1, n = series.length;
    return series.map((v, i) => [
      pad + i * (w - 2 * pad) / Math.max(1, n - 1),
      pad + (h - 2 * pad) * (1 - (v - lo) / sp)
    ]);
  }
  function smooth(p) {
    if (p.length < 2) return "";
    let d = `M${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = i > 0 ? p[i - 1] : p[i], p1 = p[i], p2 = p[i + 1];
      const p3 = i + 2 < p.length ? p[i + 2] : p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += `C${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d;
  }
  function spark(series, w = 62, h = 22, color) {
    if (!series || series.length < 2) return "";
    const c = color || C("accent");
    const p = pts(series, w, h), d = smooth(p), last = p[p.length - 1];
    return `<svg class="spk" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`
      + `<path d="${d}L${w - 3} ${h - 1}L3 ${h - 1}Z" fill="${c}" opacity=".07" stroke="none"/>`
      + `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`
      + `<circle cx="${last[0].toFixed(2)}" cy="${last[1].toFixed(2)}" r="2.2" fill="${c}"/></svg>`;
  }
  function area(series, labels, w = 600, h = 170, opts) {
    opts = opts || {};
    const color = opts.color || C("accent");
    const n = series.length, all = series.concat(opts.prev || []);
    let hi = Math.max.apply(null, all) * 1.12, lo = 0;
    const x0 = 38, x1 = w - 18, y0 = 12, y1 = h - 20;
    const xy = (i, v) => [x0 + i * (x1 - x0) / Math.max(1, n - 1), y1 - (y1 - y0) * ((v - lo) / (hi - lo || 1))];
    let g = "";
    for (let k = 0; k < 5; k++) {
      const y = y0 + k * (y1 - y0) / 4, val = hi * (1 - k / 4);
      g += `<path d="M${x0} ${y.toFixed(1)}H${x1}" stroke="#EFEDE6" stroke-width="1"/>`;
      g += `<text x="${x0 - 7}" y="${(y + 3.2).toFixed(1)}" text-anchor="end" font-size="9" font-family="IBM Plex Mono, monospace" fill="#9A998F">${opts.vfmt ? opts.vfmt(val) : Math.round(val)}</text>`;
    }
    if (opts.prev) g += `<path d="${smooth(opts.prev.map((v, i) => xy(i, v)))}" fill="none" stroke="#B9B5A6" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    const p = series.map((v, i) => xy(i, v)), d = smooth(p);
    g += `<path d="${d}L${p[p.length - 1][0].toFixed(1)} ${y1}L${p[0][0].toFixed(1)} ${y1}Z" fill="${color}" opacity=".06"/>`;
    g += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<circle cx="${p[p.length - 1][0].toFixed(1)}" cy="${p[p.length - 1][1].toFixed(1)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    labels.forEach((lab, i) => {
      if (i % Math.max(1, Math.floor(n / 7)) === 0 || i === n - 1) {
        const x = x0 + i * (x1 - x0) / Math.max(1, n - 1);
        g += `<text x="${x.toFixed(1)}" y="${h - 5}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="#9A998F">${esc(lab)}</text>`;
      }
    });
    return `<svg class="cha" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="height:${h}px">${g}</svg>`;
  }
  function mixbar(parts) {
    const bar = parts.map(p => `<div style="width:${p[1]}%;background:${p[2]}"></div>`).join("");
    const leg = parts.map(p => `<span class="mxl"><i style="background:${p[2]}"></i>${esc(p[0])}<b>${p[1]}%</b></span>`).join("");
    return `<div class="mixbar" style="height:8px">${bar}</div><div class="mixleg">${leg}</div>`;
  }
  function bars(items, h, color) {
    const hi = Math.max.apply(null, items.map(i => i[1])) || 1;
    return `<div class="bars" style="height:${h}px">` + items.map(([lab, v, hl]) =>
      `<div class="bar" style="width:${100 / items.length}%"><div class="bf" style="height:${Math.max(3, 92 * v / hi)}%;background:${hl ? (color || C("accent")) : "#E4E1D8"}"></div><div class="bl">${esc(lab)}</div></div>`
    ).join("") + "</div>";
  }

  /* ---------- components ---------- */
  function panel(opts) {
    const head = opts.eyebrow || opts.title
      ? `<div class="pn-h"><div class="eb"><i></i>${esc(opts.eyebrow || "")}${opts.eyebrow && opts.title ? "&nbsp;" : ""}${esc(opts.title || "")}</div><div class="pn-c">${opts.control || ""}</div></div>`
      : "";
    return `<section class="pn" style="${opts.style || ""}">${head}<div class="pn-b" style="padding:${opts.pad || 0}">${opts.body}</div></section>`;
  }
  function metric(m) {
    const unit = m.unit ? `<span class="mu">${esc(m.unit)}</span>` : "";
    const pre = m.prefix ? esc(m.prefix) : "";
    const colour = m.risk ? "#B42318" : (m.ink ? "#111111" : null);
    return `<div class="mt"><div class="ml">${esc(m.label)}</div>
      <div class="mv">${pre}${esc(m.value)}${unit}</div>
      <div class="mf">${m.delta ? delta(m.delta, m.dir) : ""}<span>${esc(m.note || "")}</span></div>
      ${spark(m.spark, 62, 22, colour)}</div>`;
  }
  function table(head, body, opts) {
    opts = opts || {};
    const th = head.map(h => `<th>${esc(h)}</th>`).join("");
    const trs = body.map((r) => {
      const cellsArr = Array.isArray(r) ? r : (r.cells || []);
      const isHl = !Array.isArray(r) && r.hl;
      const cells = cellsArr.map((c, j) => {
        if (c && c.html) return `<td class="${c.cls || ""}">${c.html}</td>`;
        return `<td class="${j === 0 ? "b" : ""}">${esc(c)}</td>`;
      }).join("");
      return `<tr class="${isHl ? "hl" : ""}">${cells}</tr>`;
    }).join("");
    return `<div class="tbw"><table class="tb2"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }
  const statusBadge = (s) => badge(s, s === "Live" ? "good" : s === "Watch" || s === "Testing" ? "watch" : s === "In review" ? "watch" : s === "Accepted" || s === "Read" ? "good" : s === "Declined" ? "risk" : "blue");

  /* ---------- shell ---------- */
  const NAV = [
    ["Overview", [["overview", "Overview", "home"], ["ai", "Paramam AI", "sparkles"]]],
    ["Intelligence", [["intel", "Market intelligence", "radar"]]],
    ["Growth", [
      ["campaigns", "Campaigns", "megaphone"],
      ["google", "Google Ads", "brand:googleads"],
      ["meta", "Meta Ads", "brand:meta"],
      ["linkedin", "LinkedIn", "brand:linkedin"],
      ["x", "X", "brand:x"],
      ["social", "Instagram & Facebook", "brand:instagram"],
      ["video", "TikTok & YouTube", "brand:youtube"],
      ["reddit", "Reddit", "brand:reddit"],
      ["seo", "SEO & GEO", "search"],
      ["content", "Content studio", "pen-tool"],
      ["revenue", "Revenue", "circle-dollar-sign"],
      ["website", "Website", "globe"]
    ]],
    ["Operations", [
      ["agents", "Agents", "bot"],
      ["reports", "Reports", "file-text"],
      ["integrations", "Integrations", "link-2"],
      ["requests", "Requests", "clipboard-check"],
      ["notifications", "Notifications", "bell"]
    ]]
  ];

  function sidebar() {
    let nav = "";
    NAV.forEach(([grp, items]) => {
      nav += `<div class="grp">${grp}</div>`;
      items.forEach(([key, label, iconRef]) => {
        const on = state.view === key ? " on" : "";
        const g = iconRef.startsWith("brand:") ? bm(iconRef.slice(6), 14) : ic(iconRef, 15);
        nav += `<button class="nv${on}" data-nav="${key}">${g}<span>${label}</span></button>`;
      });
    });
    const unread = READ ? 0 : D.notifications.length;
    return `<aside class="sb" id="sb">
      <div class="brand"><img src="assets/paramam-mark.png" alt="Paramam">
        <span class="word">paramam</span><span class="os">CLIENT&nbsp;OS</span></div>
      <button class="ws" data-client>
        <div class="av">${esc(C("initials", "N"))}</div>
        <div class="wsm"><b>${esc(C("name"))}</b><span>Growth · since ${esc(C("since"))}</span></div>
        ${ic("chevron-down", 13)}
      </button>
      <nav class="nav">${nav}</nav>
      <div class="sb-foot">
        <div class="ro-chip">${ic("lock", 12)}<span>Read-only access</span></div>
        <div class="op"><div class="av" style="background:var(--paper)">${esc(initials(C("founder", "")))}</div>
          <div class="opm"><b>${esc(C("founder"))}</b><span>${esc(C("founderRole"))}</span></div>
          <button class="lnk mut" data-customize title="Customise">${ic("settings", 14)}</button></div>
      </div></aside>`;
  }
  const initials = (n) => (n || "").split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();

  function topbar() {
    const unread = READ ? 0 : D.notifications.length;
    return `<header class="tb">
      <button class="burger" data-burger>${ic("menu", 15)}</button>
      <div class="crumb"><span>${esc(C("name"))}</span>${ic("chevron-right", 11)}<b>${esc(crumbFor(state.view))}</b></div>
      <div class="tb-r">
        <button class="tb-i" data-range><span>${state.range === "30" ? "Last 30 days" : state.range === "90" ? "Last 90 days" : "Last 12 months"}</span>${ic("chevron-down", 12)}</button>
        <button class="tb-i srch" data-search>${ic("search", 14)}<span>Search</span><kbd>&#8984;K</kbd></button>
        <button class="tb-i ic-only nb" data-nav="notifications">${ic("bell", 15)}${unread ? '<i class="dot"></i>' : ""}</button>
        <div class="ava">${esc(initials(C("founder", "")))}</div>
      </div></header>`;
  }
  const crumbFor = (v) => {
    const map = { overview: "Overview", ai: "Paramam AI", intel: "Market intelligence", campaigns: "Campaigns",
      agents: "Agents", reports: "Reports", integrations: "Integrations", requests: "Requests",
      notifications: "Notifications", content: "Content studio", seo: "SEO & GEO", revenue: "Revenue", website: "Website" };
    if (map[v]) return map[v];
    const ch = (D.channels || {})[v];
    return ch ? ch.name : v;
  };
  function pageHead(eyebrow, title, sub, actions) {
    return `<div class="ph"><div><div class="eb"><i></i>${esc(eyebrow)}</div><h1>${esc(title)}</h1>
      <p>${sub || ""}</p></div><div class="ph-r">${actions || ""}</div></div>`;
  }
  const roStrip = (txt) => `<div class="ro">${ic("lock", 12)}<span>${esc(txt || "Read-only view — you can inspect everything and request changes. " + C("name") + " operations are executed by Paramam.")}</span></div>`;

  /* ---------- views ---------- */
  function vOverview() {
    const p = D.pipeline;
    const metrics = `<div class="mrow">${D.metrics.map(metric).join("")}</div>`;
    const chart = panel({
      eyebrow: "Pipeline created",
      control: `<button class="lnk" data-nav="revenue">Attribution ${ic("arrow-up-right", 10)}</button>`,
      body: `<div style="padding:12px 14px 0">
        <div class="mv" style="font-size:21px">${esc(p.total)}</div>
        <div class="mf" style="margin-top:1px;padding-right:0">${delta(p.delta, "up")}<span>${esc(p.caption)}</span></div></div>
      <div style="padding:2px 6px 0">${area(p.series, p.labels, 600, 130, { prev: p.prev, vfmt: v => "$" + v.toFixed(1) + "M" })}</div>
      <div style="margin-top:auto;padding:8px 14px 10px;border-top:1px solid var(--line-2)">
        <div class="mono" style="font-size:8.2px;letter-spacing:.1em;color:var(--ink-4);margin-bottom:6px">PIPELINE BY CHANNEL</div>
        ${mixbar(p.mix)}</div>`
    });
    const agents = panel({
      eyebrow: "Working now", control: `<span class="bd good">Live</span>`,
      body: `<div class="hlist">${D.activity.map((a, i) => `<div class="hrow"><span class="num">${String(i + 1).padStart(2, "0")}</span>${glyph(a)}<span class="t">${esc(a.text)}</span><span class="m">${esc(a.meta)}</span></div>`).join("")}</div>
        <div style="margin-top:auto;padding:10px 13px;border-top:1px solid var(--line-2);display:flex;align-items:center;gap:7px">
          <span style="width:6px;height:6px;border-radius:50%;background:var(--good);display:block"></span>
          <span class="small" style="flex:1">${D.agents.filter(a => a.status === "Running").length} agents running · next run in 38 min</span>
          <button class="lnk" data-nav="agents">Open</button></div>`
    });
    const rows = D.campaigns.map(c => ({
      hl: c.status !== "Live",
      cells: [
        { html: `<span class="b">${esc(c.name)}</span>` },
        { html: `<div class="ch">${c.channel === "seo" || c.channel === "geo" ? ic("search", 13) : bm(c.channel, 13)}<span>${esc(c.channelLabel)}</span></div>` },
        { html: statusBadge(c.status) },
        money(c.spend), c.pipeline ? "$" + Math.round(c.pipeline / 1000) + "K" : "—",
        c.cpl ? "$" + c.cpl : "—", { html: c.delta === "new" ? badge("New", "blue") : delta(c.delta, c.delta[0] === "+" ? "up" : "down") }
      ]
    }));
    const camp = panel({
      eyebrow: "Active campaigns",
      control: `<button class="lnk" data-nav="campaigns">All ${D.campaigns.length} ${ic("arrow-right", 10)}</button>`,
      body: table(["Campaign", "Channel", "Status", "Spend", "Pipeline", "CPL", "Δ 30d"], rows) + `
        <div style="margin-top:auto;background:#FCFBF9;border-top:1px solid var(--line);display:flex;align-items:stretch">
          <div style="padding:8px 13px;flex:1"><div class="tiny" style="font-size:8.2px">TOTAL SPEND</div><div style="font-size:13px">${money(D.campaigns.reduce((s, c) => s + c.spend, 0))}</div></div>
          <div style="padding:8px 13px;flex:1;border-left:1px solid var(--line-2)"><div class="tiny" style="font-size:8.2px">PIPELINE</div><div style="font-size:13px">$${(D.campaigns.reduce((s, c) => s + c.pipeline, 0) / 1e6).toFixed(2)}M</div></div>
          <div style="padding:0 13px;border-left:1px solid var(--line-2);display:flex;align-items:center"><button class="lnk" data-nav="campaigns">Manage</button></div>
        </div>`
    });
    const recs = panel({
      eyebrow: "Paramam recommends", control: `<span class="tiny">${D.recommendations.length} OPEN</span>`,
      body: D.recommendations.map(r => `<div style="padding:10px 13px;border-bottom:1px solid var(--line-2)">
        <div style="display:flex;gap:8px;align-items:flex-start"><div style="flex:1">
        <div style="font-size:12.5px;font-weight:500;line-height:1.3">${esc(r.title)}</div>
        <div class="small" style="margin-top:3px;font-size:10.5px">${esc(r.why)}</div></div>
        ${badge(r.level, r.level === "High" ? "blue" : "watch")}</div>
        <div style="display:flex;gap:12px;margin-top:6px">
          <button class="lnk" style="font-size:10.5px" data-ask="${esc(r.title)}">${ic("message-square", 10)} Ask why</button>
          <button class="lnk mut" style="font-size:10.5px" data-request="${esc(r.title)}">${ic("plus", 10)} Request</button>
        </div></div>`).join("")
    });
    return pageHead("01 — Growth command centre", C("headline"),
      `Every channel Paramam runs for you, the reasoning behind each move, and what it is producing. Updated ${esc(D.updated)}.`,
      `<button class="btn" data-export>${ic("download", 13)}Export report</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics
      + `<div class="row" style="flex:0 0 292px">${chart}<div class="side-col">${agents}</div></div>`
      + `<div class="row f1">${camp}<div class="side-col">${recs}</div></div>`;
  }

  function vAI() {
    const log = state.chat.slice();
    const seed = seedAnswer("why is cost per demo up");
    const msgs = log.length ? log : [{ role: "u", text: "Why is cost per demo up this month? And where would you put another $10k?" }, seed, { role: "u", text: "Can we just pause Meta retargeting then?" },
    { role: "a", html: `I would not pause it — it still returns 1.3× on cold and 3.1× on retargeting, and it is the only channel touching late-stage accounts. The right move is to cap frequency at 8 and move the top of budget, not the campaign.
      <div style="margin-top:7px">I can't make that change — it runs through ${esc(C("operator"))}. I have drafted the request with the numbers attached: you only need to send it.</div>` }];
    const html = msgs.map(m => m.role === "u"
      ? `<div class="msg-u"><div class="bub">${esc(m.text)}</div></div>`
      : `<div class="msg-a"><div class="ai-av">${ic("sparkles", 13)}</div><div class="body">${m.html}</div></div>`).join("");
    const chips = ["What changed this week?", "Which campaign should I fund?", "Where are we losing to " + (D.intel.competitors[0][0]) + "?"];
    return pageHead("02 — Conversational access", "Ask anything about the business.",
      "Every answer is grounded in your connected channels, your documents and the work Paramam has already shipped.",
      `<button class="btn pri" data-clear>${ic("plus", 13)}New conversation</button>`)
      + roStrip("Paramam AI reads your live data. It drafts and explains; " + C("operator") + " executes.")
      + `<div class="row f1" style="min-height:0">
        <section class="pn" style="flex:1;min-width:0">
          <div class="pn-h"><div class="eb"><i></i>Conversation</div><div class="pn-c">${badge("Context: growth plan", "")}</div></div>
          <div class="chat">
            <div class="chat-log" id="chatlog">${html}</div>
            <div class="composer">
              <div class="chips" style="margin-bottom:8px">${chips.map(c => `<button class="chp" data-ask="${esc(c)}">${esc(c)}</button>`).join("")}</div>
              <form class="inp" id="askform"><input id="askinput" placeholder="Ask about any number, campaign or decision…" autocomplete="off">
                <button class="send" type="submit">${ic("arrow-up", 13)}</button></form>
              <div class="tiny" style="margin-top:6px;font-size:8.5px">Grounded in your live data only. Cannot publish, pause or move budget — requests go to ${esc(C("operator"))}.</div>
            </div>
          </div>
        </section>
        <div class="side-col">
          ${panel({ eyebrow: "What I can see", control: `<span class="tiny">${Object.keys(D.channels).length + 3} / ${Object.keys(D.channels).length + 3}</span>`,
        body: `<div style="padding:11px 13px">` + (D.integrations.filter(i => i[2] === "Connected").slice(0, 6).map(i => `<div class="kv"><span>${bm(i[0], 12)}${esc(i[1])}</span><b>Live</b></div>`).join("")) + `</div>` })}
          ${panel({ eyebrow: "Pinned context", control: `<button class="lnk">${ic("plus", 10)} Add</button>`,
          body: `<div class="hlist">` + [["Growth strategy · Q4"], ["Brand voice v3"], ["ICP · compliance leaders"], ["Competitor set · 6 accounts"]].map((t, i) =>
            `<div class="hrow" style="padding:8px 13px"><span class="num">0${i + 1}</span>${ic("file-text", 13)}<span class="t">${esc(t[0])}</span></div>`).join("") + `</div>` })}
        </div></div>`;
  }

  function seedAnswer(q) {
    const pct = (D.channels.meta && D.channels.meta.metrics[2]) ? D.channels.meta.metrics[2].value : "310";
    return { role: "a", html: `It is not up everywhere — it is up in one place. Blended cost per demo rose 9% to <b>$${esc(D.metrics[1].value)}</b>, but that is entirely Meta retargeting, where CPL went to <b>$${esc(pct)}</b> as the audience saturated at 14 exposures per user. Google and LinkedIn both improved.
      <div style="margin-top:8px">If you add $10,000, I would put <b>$6,000 into ${esc(D.campaigns[0].name)}</b> — it is capped at 68% of eligible search volume and converts at $${D.campaigns[0].cpl} — and <b>$4,000 into the SOC 2 comparison page</b> once it ships.</div>
      <div style="border:1px solid var(--line);border-radius:8px;margin-top:9px;overflow:hidden">
        <div style="padding:7px 10px;background:#FCFBF9;border-bottom:1px solid var(--line-2)" class="tiny">EVIDENCE · LAST 30 DAYS</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr)">
          <div style="padding:8px 10px;border-right:1px solid var(--line-2)"><div class="tiny" style="font-size:8.2px">META RETARGETING</div><div style="font-size:15px">$${esc(pct)}</div></div>
          <div style="padding:8px 10px;border-right:1px solid var(--line-2)"><div class="tiny" style="font-size:8.2px">GOOGLE CPL</div><div style="font-size:15px">$${D.campaigns[0].cpl}</div></div>
          <div style="padding:8px 10px"><div class="tiny" style="font-size:8.2px">HEADROOM</div><div style="font-size:15px">68%</div></div>
        </div></div>
      <div style="display:flex;gap:12px;margin-top:8px">
        <button class="lnk" style="font-size:10.5px" data-feedback>${ic("thumbs-up", 10)} Useful</button>
        <button class="lnk mut" style="font-size:10.5px" data-request="Budget shift">${ic("send", 10)} Turn into request</button></div>` };
  }

  function vIntel() {
    const I = D.intel;
    const metrics = `<div class="mrow" style="grid-template-columns:repeat(4,1fr)">
      ${metric({ label: "Share of voice", value: "14.8", unit: "%", delta: "+2.1pt", dir: "up", note: "vs " + (I.competitors.length - 1) + " tracked rivals", spark: I.series })}
      ${metric({ label: "Branded search", value: "8,420", delta: "+14.2%", dir: "up", note: "monthly volume", spark: [62, 64, 66, 63, 70, 74, 72, 78, 81, 84, 88, 92] })}
      ${metric({ label: "Keywords won", value: "38", delta: "+7", dir: "up", note: "top-3 positions", spark: [12, 14, 13, 17, 19, 21, 20, 24, 27, 30, 34, 38] })}
      ${metric({ label: "Open threats", value: "3", delta: "+1", dir: "up", note: "2 pricing, 1 brand", spark: [1, 1, 2, 2, 1, 2, 2, 3, 2, 3, 3, 3], risk: true })}</div>`;
    const chart = panel({
      eyebrow: "Share of voice · 12 weeks", control: `<button class="lnk">Method ${ic("arrow-up-right", 10)}</button>`,
      body: `<div style="padding:12px 14px 0"><div class="mv" style="font-size:21px">14.8%</div>
        <div class="mf" style="margin-top:1px;padding-right:0">${delta("+3.6pt", "up")}<span>12-week move</span></div></div>
      <div style="padding:2px 6px 0">${area(I.series, I.labels, 600, 150, { prev: I.rival, vfmt: v => v.toFixed(0) + "%" })}</div>
      <div style="margin-top:auto;padding:8px 14px 10px;border-top:1px solid var(--line-2)" class="small">
        <b style="color:var(--ink);font-weight:500">Read:</b> you are the only brand gaining share without paid-search increases — the lift is organic and AI-cited.</div>`
    });
    const rank = panel({
      eyebrow: "Who owns the conversation", control: `<span class="tiny">30 DAYS</span>`,
      body: I.competitors.map(([n, p, d, k, mv, tone]) => `<div style="padding:7px 13px;border-bottom:1px solid var(--line-2)">
        <div style="display:flex;align-items:baseline;gap:8px"><span style="font-size:12px;flex:1;${n === C("name") ? "font-weight:500" : ""}">${esc(n)}</span>
        <span class="mono" style="font-size:11px">${p}%</span>
        <span class="mono" style="font-size:10px;width:34px;text-align:right;color:${tone === "risk" ? "var(--risk)" : tone === "watch" ? "var(--watch)" : "var(--good)"}">${esc(d)}</span></div>
        <div style="height:4px;background:var(--line-2);border-radius:2px;margin-top:5px;overflow:hidden">
          <div style="height:100%;width:${Math.min(100, p * 3.2)}%;background:${n === C("name") ? "var(--ink)" : "#DEDAD0"};border-radius:2px"></div></div></div>`).join("")
    });
    const rowsc = I.competitors.map(c => ({ hl: c[0] === C("name"),
      cells: [{ html: `<span class="b">${esc(c[0])}</span>` }, c[1] + "%", { html: `<span class="mono" style="font-size:10.5px">${esc(c[2])}</span>` }, c[3], c[4]] }));
    const tbl = panel({
      eyebrow: "The set, measured weekly", control: `<button class="lnk">Add competitor ${ic("plus", 10)}</button>`,
      body: table(["Competitor", "SOV", "Δ", "Keywords", "Last observable move"], rowsc)
    });
    const signals = panel({
      eyebrow: "Signals this week", control: `<button class="lnk">All ${I.signals.length} ${ic("arrow-right", 10)}</button>`,
      body: `<div class="hlist">` + I.signals.map(([n, txt, tm, t], i) => `<div class="hrow" style="align-items:flex-start;padding:9px 13px">
        <span class="num" style="padding-top:2px">0${i + 1}</span><div style="flex:1;min-width:0">
        <div style="display:flex;gap:6px;align-items:center"><span style="font-size:11.5px;font-weight:500">${esc(n)}</span>
        ${badge(t === "risk" ? "Threat" : t === "watch" ? "Watch" : "Opening", t)}<span class="m" style="margin-left:auto">${esc(tm)}</span></div>
        <div class="small" style="margin-top:2px;font-size:10.5px">${esc(txt)}</div></div></div>`).join("") + `</div>`
    });
    return pageHead("03 — Market intelligence", "What the market is doing.",
      `${I.competitors.length - 1} competitors, measured weekly on the same surface you sell on. Signals are dated and sourced.`,
      `<button class="btn" data-export>${ic("download", 13)}Export brief</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + metrics + `<div class="row" style="flex:0 0 262px">${chart}<div class="side-col">${rank}</div></div>`
      + `<div class="row f1">${tbl}<div class="side-col">${signals}</div></div>`;
  }

  function vCampaigns() {
    const f = state.filters;
    let list = D.campaigns.slice();
    if (f.channel !== "all") list = list.filter(c => c.channel === f.channel);
    if (f.status !== "all") list = list.filter(c => c.status === f.status);
    const total = list.reduce((s, c) => s + c.spend, 0), pipe = list.reduce((s, c) => s + c.pipeline, 0);
    const metrics = `<div class="mrow">
      ${metric({ label: "Media spend", value: money(total), delta: "+6.4%", dir: "up", note: "vs plan", spark: [6.1, 6.9, 7.2, 7.8, 8.1, 8.4, 9.2, 9.9], ink: true })}
      ${metric({ label: "Pipeline created", value: "$" + (pipe / 1e6).toFixed(2), unit: "M", delta: "+21.0%", dir: "up", note: "blended", spark: [0.94, 1.08, 1.21, 1.16, 1.34, 1.52, 1.44, 1.52] })}
      ${metric({ label: "Demos booked", value: "" + D.metrics[2].value, delta: "+12.7%", dir: "up", note: "target 170", spark: [15, 17, 16, 19, 22, 21, 24, 26] })}
      ${metric({ label: "Blended CAC", value: "$" + D.metrics[1].value, delta: "−9.2%", dir: "up", note: "target $450", spark: [48, 47, 45, 44, 43, 42, 41, 40] })}
      ${metric({ label: "Campaigns shown", value: "" + list.length, note: "of " + D.campaigns.length + " total", spark: [8, 9, 10, 10, 11, 12, 13, 14] })}</div>`;
    const chans = [["all", "All channels"]].concat([...new Set(D.campaigns.map(c => c.channel))]
      .map(k => [k, (D.campaigns.find(c => c.channel === k) || {}).channelLabel || k]));
    const filters = `<div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 13px;border-bottom:1px solid var(--line-2)">
      ${chans.map(([k, l]) => `<button class="chp${f.channel === k ? " on" : ""}" data-fchan="${k}">${esc(l)}</button>`).join("")}
      <span style="flex:1"></span>
      ${["all", "Live", "Watch", "Testing"].map(s => `<button class="chp${f.status === s ? " on" : ""}" data-fstat="${s}">${s === "all" ? "Any status" : s}</button>`).join("")}</div>`;
    const rows = list.map(c => ({
      hl: c.status !== "Live",
      cells: [
        { html: `<span class="b">${esc(c.name)}</span>` },
        { html: `<div class="ch">${c.channel === "seo" || c.channel === "geo" ? ic("search", 13) : bm(c.channel, 13)}<span>${esc(c.type)}</span></div>` },
        money(c.spend), c.demos == null ? "—" : c.demos, c.cpl ? "$" + c.cpl : "—",
        c.pipeline ? "$" + Math.round(c.pipeline / 1000) + "K" : "—", { html: statusBadge(c.status) }
      ]
    }));
    const tbl = panel({
      eyebrow: "Campaigns", control: `<span class="tiny">${list.length} SHOWN</span>`,
      body: filters + table(["Campaign", "Type", "Spend", "Demos", "CPL", "Pipeline", "Status"], rows)
        + `<div style="margin-top:auto;background:#FCFBF9;border-top:1px solid var(--line);display:flex">
            <div style="padding:8px 13px;flex:1"><div class="tiny" style="font-size:8.2px">SPEND</div><div style="font-size:13px">${money(total)}</div></div>
            <div style="padding:8px 13px;flex:1;border-left:1px solid var(--line-2)"><div class="tiny" style="font-size:8.2px">PIPELINE</div><div style="font-size:13px">$${(pipe / 1e6).toFixed(2)}M</div></div>
            <div style="padding:0 13px;border-left:1px solid var(--line-2);display:flex;align-items:center"><button class="lnk" data-request="Budget change">New request</button></div></div>`
    });
    const pace = panel({
      eyebrow: "Budget & pacing", control: `<span class="tiny">NOV</span>`,
      body: `<div style="padding:11px 13px 4px">` + D.campaigns.slice(0, 5).map(c =>
        `<div class="kv"><span>${c.channel === "seo" || c.channel === "geo" ? ic("search", 12) : bm(c.channel, 12)}${esc(c.channelLabel)}</span><b>${money(c.spend)}</b></div>`).join("")
      + `</div><div style="margin-top:auto;padding:10px 13px;border-top:1px solid var(--line-2);background:var(--tint)">
        <div style="display:flex;gap:6px;align-items:flex-start">${ic("lock", 12)}
        <span class="small" style="color:#274B9B">Budget is operated by Paramam. You can request a shift; it needs ${esc(C("operator"))}'s confirmation before it executes.</span></div></div>`
    });
    const sp = [["W40", 6100, 0], ["W41", 6900, 0], ["W42", 7200, 0], ["W43", 7800, 0], ["W44", 8100, 0], ["W45", 8400, 1], ["W46", 9200, 1], ["W47", 9860, 1]];
    const sched = panel({
      eyebrow: "Weekly spend against plan", control: `<span class="tiny">8 WEEKS</span>`,
      body: `<div style="padding:12px 14px 0"><div class="mv" style="font-size:21px">${money(total)}</div>
        <div class="mf" style="margin-top:1px;padding-right:0">${delta("+6.4%", "up")}<span>spend · 8 weeks</span></div></div>
        <div style="padding:8px 10px 0">${bars(sp, 118)}</div>
        <div style="margin-top:auto;padding:8px 14px 10px;border-top:1px solid var(--line-2)" class="small">
        Pacing <b style="color:var(--ink);font-weight:500">106% of plan</b> — the overrun is Q4 compliance search, not a leak.</div>`
    });
    const fn = panel({
      eyebrow: "Funnel · 30 days", control: `<span class="tiny">ALL CHANNELS</span>`,
      body: `<div style="padding:12px 13px">${funnelHTML([["Impressions", 1240000], ["Clicks", 34820], ["Demos", 186], ["Qualified", 92], ["Closed won", 11]])}</div>`
    });
    return pageHead("04 — Campaign portfolio", "Fourteen campaigns, one plan.",
      "Every paid and organic programme Paramam is running, what it costs, and what it returns. Filter by channel or status.",
      `<button class="btn" data-export>${ic("download", 13)}Export</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics + `<div class="row" style="flex:0 0 268px">${sched}${fn}</div>`
      + `<div class="row f1">${tbl}<div class="side-col">${pace}</div></div>`;
  }
  function funnelHTML(steps) {
    const top = steps[0][1]; let prev = null;
    return `<div class="funnel">` + steps.map(([lab, v]) => {
      const pct = 100 * v / top, conv = prev == null ? null : 100 * v / prev;
      const row = `<div class="fst"><div class="fl">${esc(lab)}</div><div class="fb"><div class="ff" style="width:${Math.max(pct, 0.6)}%"></div></div>
        <div class="fv">${v.toLocaleString()}</div><div class="fp">${conv == null ? "—" : conv.toFixed(1) + "%"}</div></div>`;
      prev = v; return row;
    }).join("") + `</div><div class="tiny" style="margin-top:8px;font-size:8.5px">LAST COLUMN = CONVERSION FROM PREVIOUS STEP</div>`;
  }

  function vChannel(key) {
    const ch = (D.channels || {})[key];
    if (!ch) {
      return pageHead("— " + crumbFor(key), crumbFor(key) + " isn’t connected yet.",
        "This client has no data for this channel. Connect the source and the screen fills itself — nothing here is invented.",
        `<button class="btn pri" data-nav="integrations">${ic("link-2", 13)}Connect a source</button>`)
        + roStrip() + `<div class="row f1"><div class="empty" style="margin:0;padding:44px">
        ${ic("link-2", 22)}<div style="margin-top:10px;font-size:13px;color:var(--ink)">No ${esc(crumbFor(key))} data connected</div>
        <div style="margin-top:4px">Paramam shows an empty state rather than a plausible number.</div>
        <button class="btn" style="margin-top:12px" data-nav="integrations">Open integrations</button></div></div>`;
    }
    const metrics = `<div class="mrow">${ch.metrics.map(metric).join("")}</div>`;
    const chart = panel({
      eyebrow: ch.chartTitle, control: `<button class="lnk">Change history ${ic("arrow-up-right", 10)}</button>`,
      body: `<div style="padding:12px 14px 0"><div class="mv" style="font-size:21px">${esc(ch.chartBig)}</div>
        <div class="mf" style="margin-top:1px;padding-right:0">${delta(ch.chartDelta, ch.chartRisk ? "down" : "up")}<span>${esc(ch.chartCaption)}</span></div></div>
        <div style="padding:4px 6px 0">${area(ch.series, ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"], 600, 142, { prev: ch.prev, color: ch.chartRisk ? "#B42318" : null })}</div>`
    });
    const log = panel({
      eyebrow: "What Paramam changed", control: `<span class="tiny">${ch.side.length} CHANGES</span>`,
      body: `<div class="hlist">` + ch.side.map(([t, w], i) => `<div class="hrow" style="align-items:flex-start;padding:8px 13px">
        <span class="num" style="padding-top:2px">${String(i + 1).padStart(2, "0")}</span>
        <div style="flex:1;min-width:0"><div style="font-size:11.5px;line-height:1.35">${esc(t)}</div>
        <div class="tiny" style="font-size:8.5px;margin-top:2px">${esc(w)}</div></div></div>`).join("") + `</div>`
    });
    const r = ch.rows;
    const tbl = panel({
      eyebrow: r.eyebrow, control: `<button class="lnk">${ic("filter", 11)} Filter</button>`,
      body: table(r.head, r.body.map((row, i) => ({ hl: /Watch|Testing|Paused/.test(row[row.length - 1]),
        cells: row.map((c, j) => j === row.length - 1 ? { html: statusBadge(c) } : (j === 0 ? { html: `<span class="b">${esc(c)}</span>` } : c)) })))
        + (r.foot ? `<div style="margin-top:auto;padding:8px 13px;border-top:1px solid var(--line);background:#FCFBF9" class="small">${esc(r.foot)}</div>` : "")
    });
    let second;
    if (ch.second && ch.second.list) {
      second = panel({ eyebrow: ch.second.title, control: `<span class="tiny">7 DAYS</span>`,
        body: `<div class="hlist">` + ch.second.list.map((row, i) => `<div class="hrow" style="padding:8px 13px">
          <span class="num">${String(i + 1).padStart(2, "0")}</span><div style="flex:1;min-width:0">
          <div style="font-size:11.5px">${esc(row[0])}</div>
          ${row[1] ? `<div class="tiny" style="font-size:8.5px;margin-top:1px">${esc(row[1])}</div>` : ""}</div>
          ${row[2] ? `<span class="bd ${row[2] === "Hot" ? "blue" : ""}">${esc(row[2])}</span>` : ""}</div>`).join("") + `</div>`
      });
    } else if (ch.second) {
      second = panel({ eyebrow: ch.second.title, control: `<span class="tiny">OPPORTUNITY</span>`,
        body: table(ch.second.head, ch.second.body.map(row => ({ hl: /New/.test(row[row.length - 1]),
          cells: row.map((c, j) => j === 0 ? { html: `<span class="b">${esc(c)}</span>` } : j === row.length - 1 ? { html: badge(c, c === "Added" ? "good" : c === "New" ? "blue" : "watch") } : c) }))) });
    } else {
      second = panel({ eyebrow: "Operator note", control: `<span class="tiny">TODAY</span>`,
        body: `<div style="padding:11px 13px;display:flex;flex-direction:column;flex:1">
          <div class="small" style="line-height:1.5">Every change on this screen is logged with the reasoning and the measured effect. If a number moves, the cause is on this page.</div>
          <div style="display:flex;align-items:center;gap:7px;margin-top:10px;padding-top:9px;border-top:1px solid var(--line-2)">
            <div class="avatar-sm">${esc(initials(C("operator")))}</div><span class="small" style="flex:1">${esc(C("operator"))} · ${esc(C("operatorRole"))}</span></div>
          <button class="btn" style="margin-top:auto;width:100%;justify-content:center" data-request="Change on ${esc(ch.name)}">${ic("plus", 12)} Request a change</button></div>` });
    }
    return pageHead(ch.eyebrow, ch.title, ch.sub,
      `<button class="btn" data-export>${ic("download", 13)}Export</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics
      + `<div class="row" style="flex:0 0 246px">${chart}<div class="side-col">${log}</div></div>`
      + `<div class="row f1">${tbl}<div class="side-col">${second}</div></div>`;
  }

  function vAgents() {
    const a = D.agents[state.agent] || D.agents[0];
    const running = D.agents.filter(x => x.status === "Running").length;
    const metrics = `<div class="mrow">
      ${metric({ label: "Agents running", value: "" + running, delta: "+1", dir: "up", note: "of " + D.agents.length + " in the roster", spark: [4, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6] })}
      ${metric({ label: "Tasks today", value: "47", delta: "+12", dir: "up", note: "36 shipped, 11 queued", spark: [28, 31, 30, 34, 36, 38, 40, 42, 44, 45, 46, 47] })}
      ${metric({ label: "Waiting on a human", value: "3", note: "your review", spark: [1, 2, 2, 1, 2, 3, 2, 3, 3, 3, 3, 3], risk: false })}
      ${metric({ label: "Success rate", value: "99.2", unit: "%", delta: "+0.3", dir: "up", note: "last 30 days", spark: [98.4, 98.6, 98.7, 98.8, 98.9, 99, 99, 99.1, 99.1, 99.2, 99.2, 99.2] })}
      ${metric({ label: "Cost per task", value: "$1.84", delta: "−12.0%", dir: "up", note: "all agents", spark: [2.4, 2.3, 2.2, 2.2, 2.1, 2, 2, 1.9, 1.9, 1.9, 1.85, 1.84] })}</div>`;
    const rows = D.agents.map((ag, i) => {
      const dot = ag.status === "Running" ? "var(--good)" : ag.status === "Waiting" ? "var(--watch)" : "#C9C6BC";
      return `<button class="arow${i === state.agent ? " sel" : ""}" data-agent="${i}">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>${glyph(ag)}
        <span class="aname">${esc(ag.name)}</span><span class="adesc">${esc(ag.desc)}</span>
        <span class="aout">${esc(ag.today)}</span><span class="astat"><i style="background:${dot}"></i>${esc(ag.status)}</span></button>`;
    }).join("");
    const roster = panel({ eyebrow: "The roster · " + D.agents.length + " agents",
      control: `<button class="lnk" data-customize>Configure ${ic("settings", 11)}</button>`,
      style: "flex:1;min-height:0", body: `<div class="roster">${rows}</div>` });
    const detail = panel({
      eyebrow: "Selected agent", control: `<button class="lnk" data-ask="What is the ${esc(a.name)} doing right now?">Meet the agent</button>`,
      body: `<div style="padding:12px 13px;display:flex;flex-direction:column">
        <div style="display:flex;align-items:center;gap:8px">
          <div style="width:30px;height:30px;border-radius:7px;background:var(--tint);color:var(--blue);display:grid;place-items:center">${glyph(a, 15)}</div>
          <div style="flex:1"><div style="font-size:13px;font-weight:500">${esc(a.name)}</div>
          <div class="tiny" style="font-size:8.5px">${esc(a.status.toUpperCase())} · ${esc(a.today.toUpperCase())}</div></div>
          ${badge(a.status === "Running" ? "Live" : a.status, a.status === "Running" ? "good" : "watch")}</div>
        <div class="small" style="margin-top:9px;line-height:1.5">${esc(a.desc)}</div>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:5px">
          <div class="kv"><span>Reads</span><b>${esc(a.reads)}</b></div>
          <div class="kv"><span>Writes</span><b>${esc(a.writes)}</b></div>
          <div class="kv"><span>Can execute</span><b>${esc(a.execute)}</b></div>
          <div class="kv"><span>Needs approval</span><b>${esc(a.approval)}</b></div></div></div>`
    });
    const feed = panel({ eyebrow: "Live activity", control: `<span class="bd good">Streaming</span>`,
      style: "flex:1;min-height:0",
      body: `<div class="hlist">` + D.activity.map((x, i) => `<div class="hrow" style="align-items:flex-start;padding:8px 13px">
        <span class="num">${String(i + 1).padStart(2, "0")}</span><div style="flex:1;min-width:0">
        <div style="font-size:11.5px">${esc(x.text)}</div><div class="tiny" style="font-size:8.5px;margin-top:1px">${esc(x.meta)} ago</div></div></div>`).join("") + `</div>` });
    return pageHead("16 — The roster", "Ten agents, one operator.",
      "Every agent Paramam runs for you, what it reads and writes, and the one rule that never changes: nothing publishes itself.",
      `<button class="btn" data-export>${ic("download", 13)}Export log</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics
      + `<div class="row f1">${roster}<div class="side-col">${detail}${feed}</div></div>`;
  }

  function vRequests() {
    const open = REQUESTS.filter(r => /review|queued|submit/i.test(r.status)).length;
    const metrics = `<div class="mrow" style="grid-template-columns:repeat(4,1fr)">
      ${metric({ label: "Open requests", value: "" + open, note: "with Paramam", spark: [1, 2, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4] })}
      ${metric({ label: "Resolved", value: "" + REQUESTS.filter(r => /accepted|shipped/i.test(r.status)).length, delta: "+5", dir: "up", note: "last 90 days", spark: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 17, 18] })}
      ${metric({ label: "Avg response", value: "6", unit: "h", delta: "−2", dir: "up", note: "operator", spark: [11, 10, 10, 9, 9, 8, 8, 7, 7, 7, 6, 6] })}
      ${metric({ label: "Shipped", value: "" + REQUESTS.filter(r => /shipped/i.test(r.status)).length, delta: "+3", dir: "up", note: "of " + REQUESTS.length + " raised", spark: [4, 5, 6, 7, 7, 8, 9, 10, 10, 11, 11, 12] })}</div>`;
    const rows = REQUESTS.map((r, i) => ({
      hl: /review/i.test(r.status),
      cells: [{ html: `<span class="b">${esc(r.title)}</span>` }, { html: badge(r.type, "") }, r.raised,
        { html: statusBadge(r.status) }, r.owner]
    }));
    const tbl = panel({ eyebrow: "All requests", control: `<span class="tiny">${REQUESTS.length} TOTAL</span>`,
      body: table(["Request", "Type", "Raised", "Status", "Owner"], rows)
        + `<div style="margin-top:auto;padding:9px 13px;border-top:1px solid var(--line);background:#FCFBF9" class="small">
           Declined requests always carry the reason. Read-only means you can ask for anything, not do anything.</div>` });
    const active = REQUESTS.find(r => r.reply) || REQUESTS[0];
    const thread = panel({ eyebrow: "Request · latest", control: `<button class="lnk">Timeline ${ic("arrow-up-right", 10)}</button>`,
      body: `<div style="padding:12px 13px;display:flex;flex-direction:column">
        <div style="font-size:13px;font-weight:500;line-height:1.3">${esc(active.title)}</div>
        <div style="display:flex;align-items:center;gap:7px;margin-top:7px">
          <div class="avatar-sm">${esc(initials(C("founder")))}</div><span class="small">You · ${esc(active.raised)}</span>
          <span style="margin-left:auto">${statusBadge(active.status)}</span></div>
        ${active.body ? `<div style="background:var(--paper);border-radius:7px;padding:9px 10px;margin-top:9px" class="small">${esc(active.body)}</div>` : ""}
        ${active.reply ? `<div style="display:flex;gap:7px;margin-top:10px;align-items:flex-start">
          <div class="avatar-sm">${esc(initials(C("operator")))}</div><div style="flex:1">
          <div class="small"><b style="color:var(--ink);font-weight:500">${esc(C("operator"))} · ${esc(C("operatorRole"))}</b></div>
          <div class="small" style="margin-top:3px;line-height:1.5">${esc(active.reply)}</div></div></div>` : ""}
        <button class="btn" style="margin-top:auto" data-request="Follow up on: ${esc(active.title)}">${ic("message-square", 12)} Add a comment</button>
      </div>` });
    const kinds = panel({ eyebrow: "Raise a request", control: `<span class="tiny">GOES TO YOUR OPERATOR</span>`,
      body: `<div style="padding:11px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px">`
        + [["circle-dollar-sign", "Budget change"], ["pause", "Pause or hold"], ["pen-tool", "Creative revision"], ["globe", "Site change"]]
          .map(([i, l]) => `<button class="kreq" data-request="${l}" style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;border:1px solid var(--line);border-radius:7px;padding:9px;font-size:11px;color:var(--ink-2)">${ic(i, 15)}<span>${l}</span></button>`).join("")
        + `</div>` });
    return pageHead("19 — Requests & approvals", "Ask for anything. Watch it land.",
      "The one place you can change the operation. Every request is answered by a named person, with a reason if the answer is no.",
      `<button class="btn pri" data-request="New request">${ic("plus", 13)}New request</button>`)
      + roStrip() + metrics + `<div class="row f1">${tbl}<div class="side-col">${thread}${kinds}</div></div>`;
  }

  function vNotifications() {
    const groups = {};
    D.notifications.forEach(n => { (groups[n[0]] = groups[n[0]] || []).push(n); });
    let feed = "";
    Object.keys(groups).forEach(g => {
      feed += `<div class="grp" style="padding:10px 0 5px;border:0">${esc(g)}</div>`;
      groups[g].forEach(([_, icn, t, s, tm, act]) => {
        const g2 = BRANDS[icn] ? bm(icn, 14) : ic(icn, 14);
        feed += `<div class="hrow" style="align-items:flex-start;padding:10px 0">
          <div style="width:26px;height:26px;border-radius:6px;background:var(--paper);display:grid;place-items:center;flex:0 0 26px">${g2}</div>
          <div style="flex:1;min-width:0"><div style="font-size:12px;line-height:1.35">${esc(t)}</div>
          <div class="small" style="font-size:10.5px;margin-top:2px">${esc(s)}</div></div>
          <div style="text-align:right;display:flex;flex-direction:column;gap:4px;align-items:flex-end">
            <span class="tiny" style="font-size:8.5px">${esc(tm)}</span>
            ${act ? `<button class="lnk" style="font-size:10px" data-ask="${esc(t)}">${esc(act)}</button>` : ""}</div></div>`;
      });
    });
    const list = panel({ eyebrow: "Everything that happened", control: `<button class="lnk" data-read>Mark all read</button>`,
      style: "flex:1;min-height:0", body: `<div style="padding:0 13px 8px">${feed}</div>` });
    const prefs = panel({ eyebrow: "What you are told about", control: `<button class="lnk" data-customize>Edit</button>`,
      body: `<div style="padding:11px 13px">` + [["Agent output", "Instant"], ["Requests", "Instant"], ["Deals", "Daily"], ["Reports", "Monthly"], ["Marketing noise", "Off"]]
        .map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join("") + `
        <div class="small" style="margin-top:10px;line-height:1.5">You are told when something needs a person, when a number moves past a threshold, and when Paramam acts on your request. Nothing else.</div></div>` });
    const vol = panel({ eyebrow: "Volume", control: `<span class="tiny">14D</span>`,
      body: `<div style="padding:12px 13px">` + [["Agent output", "184"], ["Requests", "9"], ["Revenue", "14"], ["System", "2"]]
        .map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join("") + `</div>` });
    return pageHead("20 — Signal, not noise", "Only what needs a person.",
      "Everything Paramam did, ranked by whether it needs you. Agent output is muted by default; decisions are not.",
      `<button class="btn" data-read>${ic("check", 13)}Mark all read</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + `<div class="row f1">${list}<div class="side-col">${prefs}${vol}</div></div>`;
  }

  function vReports() {
    const metrics = `<div class="mrow">
      ${metric({ label: "Reports delivered", value: "" + D.reports.length, delta: "+1", dir: "up", note: "monthly cadence", spark: [6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12] })}
      ${metric({ label: "Next report", value: D.reports[0][1].split(" ").slice(0, 2).join(" "), note: "scheduled", spark: [] })}
      ${metric({ label: "Views", value: "24", delta: "+6", dir: "up", note: "team at " + C("name"), spark: [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8] })}
      ${metric({ label: "Sections", value: "9", note: "every report", spark: [] })}
      ${metric({ label: "Time to read", value: "6", unit: "min", delta: "−2", dir: "up", note: "average", spark: [9, 9, 8, 8, 8, 7, 7, 7, 6, 6, 6, 6] })}</div>`;
    const list = panel({ eyebrow: "Archive", control: `<button class="lnk">${ic("download", 11)} All</button>`, style: "flex:1",
      body: `<div class="hlist">` + D.reports.map((r, i) => `<div class="hrow"><span class="num">${String(i + 1).padStart(2, "0")}</span>
        ${ic("file-text", 13)}<div style="flex:1;min-width:0"><div style="font-size:12px">${esc(r[0])}</div>
        <div class="tiny" style="font-size:8.5px">${esc(r[1])}</div></div>${statusBadge(r[2])}</div>`).join("") + `</div>` });
    const secs = ["Executive summary", "Pipeline and revenue", "Channel performance", "What Paramam changed", "What is working", "What is not", "Competitor movement", "Next 30 days", "Appendix · sources"];
    const preview = panel({ eyebrow: D.reports[0][0], control: `<button class="lnk">Open ${ic("arrow-up-right", 10)}</button>`,
      style: "flex:1",
      body: `<div style="padding:12px 13px;display:flex;flex-direction:column;flex:1">
        <div style="background:var(--blue);border-radius:7px;padding:11px 12px;color:#fff">
          <div class="mono" style="font-size:7.5px;letter-spacing:.14em;opacity:.8">${esc(C("name").toUpperCase())} · NOVEMBER 2026</div>
          <div style="font-family:Fraunces,serif;font-size:16px;line-height:1.2;margin-top:5px">November: the quarter<br>turned on search.</div>
          <div class="mono" style="font-size:8px;margin-top:8px;opacity:.8">PREPARED BY PARAMAM · 9 SECTIONS</div></div>
        <div style="margin-top:10px">` + secs.map((s, i) => `<div style="display:flex;gap:8px;padding:5px 0;border-bottom:1px solid var(--line-2);font-size:11.5px">
          <span class="mono" style="font-size:8.5px;color:var(--ink-4);width:14px">${String(i + 1).padStart(2, "0")}</span>${s}
          <span style="margin-left:auto" class="tiny">p.${i + 1}</span></div>`).join("") + `</div>
        <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line-2);display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          <div><div class="tiny" style="font-size:8px">PIPELINE</div><div style="font-size:14px">$${D.metrics[0].value}M</div></div>
          <div><div class="tiny" style="font-size:8px">CLOSED WON</div><div style="font-size:14px">$412K</div></div>
          <div><div class="tiny" style="font-size:8px">CAC</div><div style="font-size:14px">$${D.metrics[1].value}</div></div></div></div>` });
    return pageHead("17 — Reporting", "One report, written for a person.",
      "Every month: what moved, what Paramam changed, what it got wrong. Sourced, dated, and short enough to read in one sitting.",
      `<button class="btn" data-export>${ic("download", 13)}Download PDF</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics + `<div class="row f1">${list}<div class="side-col" style="width:452px;flex:0 0 452px">${preview}</div></div>`;
  }

  function vIntegrations() {
    const connected = D.integrations.filter(i => i[2] === "Connected").length;
    const expiring = D.integrations.filter(i => i[2] === "Expiring").length;
    const metrics = `<div class="mrow" style="grid-template-columns:repeat(4,1fr)">
      ${metric({ label: "Connected", value: "" + connected, delta: "+3", dir: "up", note: "of " + D.integrations.length + " available", spark: [12, 13, 14, 15, 15, 16, 16, 17, 17, 18, 18, 18] })}
      ${metric({ label: "Events / day", value: "1.24", unit: "M", delta: "+8.2%", dir: "up", note: "all sources", spark: [0.9, 0.94, 0.98, 1.02, 1.06, 1.09, 1.12, 1.15, 1.18, 1.2, 1.22, 1.24] })}
      ${metric({ label: "Needs attention", value: "" + expiring, note: "auth expiring", spark: [0, 1, 0, 1, 1, 2, 1, 2, 2, 2, 2, 2] })}
      ${metric({ label: "Failed syncs", value: "0", note: "last 30 days", spark: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] })}</div>`;
    const cards = D.integrations.map(([k, n, s, t, d]) => `<div style="border:1px solid var(--line);border-radius:8px;padding:9px;background:#fff">
      <div style="display:flex;align-items:center;gap:8px">${bm(k, 16)}<span style="font-size:12px;font-weight:500;flex:1">${esc(n)}</span>
      <i style="width:5px;height:5px;border-radius:50%;background:${s === "Connected" ? "var(--good)" : "var(--watch)"};display:block"></i></div>
      <div class="small" style="font-size:10px;margin-top:6px">${esc(d)}</div>
      <div class="tiny" style="font-size:8.2px;margin-top:6px;display:flex;justify-content:space-between"><span>${s.toUpperCase()}</span><span>${esc(t)}</span></div></div>`).join("");
    const grid = panel({ eyebrow: "Connected infrastructure", control: `<button class="lnk" data-request="Connect an integration">${ic("plus", 11)} Connect</button>`,
      style: "flex:1", body: `<div style="padding:11px;display:grid;grid-template-columns:repeat(4,1fr);gap:9px">${cards}</div>` });
    const health = panel({ eyebrow: "Pipeline health", control: `<span class="bd good">Healthy</span>`,
      body: `<div style="padding:11px 13px">` + [["Last full sync", "2 min ago"], ["Records this month", "38.2M"], ["Re-auth needed", expiring + " sources"], ["Freshness SLA", "15 min"]]
        .map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join("") + `</div>` });
    return pageHead("18 — Connected infrastructure", "Everything reads from the source.",
      "Every source feeding one model. If a number appears anywhere in Paramam, this is where it comes from.",
      `<button class="btn" data-export>${ic("download", 13)}Export map</button>
       <button class="btn pri" data-nav="ai">${ic("sparkles", 13)}Ask Paramam</button>`)
      + roStrip() + metrics + `<div class="row f1">${grid}<div class="side-col">${health}</div></div>`;
  }

  const VIEWS = {
    overview: vOverview, ai: vAI, intel: vIntel, campaigns: vCampaigns,
    agents: vAgents, requests: vRequests, notifications: vNotifications,
    reports: vReports, integrations: vIntegrations
  };

  /* ---------- render ---------- */
  function render() {
    const view = state.view;
    document.documentElement.style.setProperty("--blue", C("accent"));
    const body = (VIEWS[view] || (() => vChannel(view)))();
    document.getElementById("root").innerHTML = `<div class="app">${sidebar()}<main class="main">${topbar()}<div class="page">${body}</div></main></div>
      ${tabs()}`;
    const log = document.getElementById("chatlog");
    if (log) log.scrollTop = log.scrollHeight;
    document.querySelectorAll(".nav .nv.on").forEach(e => e.scrollIntoView({ block: "nearest" }));
  }
  function tabs() {
    return `<nav class="tabs">` + [["overview", "Overview", "home"], ["ai", "AI", "sparkles"], ["campaigns", "Channels", "megaphone"], ["requests", "Requests", "clipboard-check"]]
      .map(([k, l, i]) => `<button class="tab${state.view === k ? " on" : ""}" data-nav="${k}">${ic(i, 18)}<span>${l}</span></button>`).join("") + `</nav>`;
  }
  function go(view) {
    state.view = view;
    if (view !== "ai") { /* keep chat */ }
    location.hash = "#/" + view;
    render();
    document.querySelector(".page").scrollTop = 0;
    document.getElementById("sb") && document.getElementById("sb").classList.remove("open");
  }

  /* ---------- modal ---------- */
  function modal(title, bodyHTML, footerHTML) {
    const s = document.createElement("div");
    s.className = "scrim on";
    s.innerHTML = `<div class="modal"><div class="modal-h"><span>${esc(title)}</span>
      <button class="lnk mut" data-close>${ic("x", 14)}</button></div>
      <div class="modal-b">${bodyHTML}</div><div class="modal-f">${footerHTML}</div></div>`;
    document.body.appendChild(s);
    s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) s.remove(); });
    return s;
  }

  function requestModal(prefill) {
    const m = modal("Raise a request", `
      <div class="field"><label>What do you want changed</label><input id="rq-title" value="${esc(prefill || "")}"></div>
      <div class="field"><label>Type</label><select id="rq-type">
        <option>Budget change</option><option>Pause or hold</option><option>Creative revision</option><option>Site change</option><option>Other</option></select></div>
      <div class="field"><label>Why it matters</label><textarea id="rq-body" placeholder="Add the reasoning — ${esc(C("operator"))} answers with numbers, so context helps."></textarea></div>
      <div class="small">This goes to ${esc(C("operator"))}, ${esc(C("operatorRole"))}. Nothing is executed until they confirm.</div>`,
      `<button class="btn" data-close>Cancel</button><button class="btn pri" id="rq-send">${ic("send", 12)} Send request</button>`);
    m.querySelector("#rq-send").addEventListener("click", () => {
      const title = m.querySelector("#rq-title").value.trim() || "Untitled request";
      const type = m.querySelector("#rq-type").value;
      const body = m.querySelector("#rq-body").value.trim();
      REQUESTS.unshift({ title, type, raised: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }), status: "Submitted", owner: C("operator"), body, reply: "" });
      saveReq(); m.remove(); toast("Request sent to " + C("operator")); state.view = "requests"; go("requests");
    });
  }

  function customizeModal() {
    const m = modal("Customise this workspace", `
      <div class="field"><label>Client name</label><input id="c-name" value="${esc(C("name"))}"></div>
      <div class="field"><label>Domain</label><input id="c-domain" value="${esc(C("domain"))}"></div>
      <div class="field"><label>Accent colour</label><input id="c-accent" type="color" value="${esc(C("accent"))}" style="height:34px;padding:2px"></div>
      <div class="field"><label>Founder / contact</label><input id="c-founder" value="${esc(C("founder"))}"></div>
      <div class="field"><label>Their role</label><input id="c-role" value="${esc(C("founderRole"))}"></div>
      <div class="field"><label>Paramam operator</label><input id="c-op" value="${esc(C("operator"))}"></div>
      <div class="small">Saved in this browser, per client. The shipped data file stays untouched — duplicate <span class="mono">clients/northvine.js</span> for a new client.</div>`,
      `<button class="btn" data-close>Cancel</button><button class="btn" id="c-reset">Reset</button><button class="btn pri" id="c-save">Save</button>`);
    m.querySelector("#c-save").addEventListener("click", () => {
      CFG = {
        name: m.querySelector("#c-name").value.trim(),
        domain: m.querySelector("#c-domain").value.trim(),
        accent: m.querySelector("#c-accent").value,
        founder: m.querySelector("#c-founder").value.trim(),
        founderRole: m.querySelector("#c-role").value.trim(),
        operator: m.querySelector("#c-op").value.trim(),
        initials: (m.querySelector("#c-name").value.trim() || "C").slice(0, 1).toUpperCase()
      };
      saveCfg(); m.remove(); render(); toast("Workspace updated");
    });
    m.querySelector("#c-reset").addEventListener("click", () => {
      CFG = {}; saveCfg(); m.remove(); render(); toast("Back to the shipped data");
    });
  }

  function clientModal() {
    const names = Object.keys(CLIENTS);
    const m = modal("Switch client", names.map(k => `<button class="chp${k === D.slug ? " on" : ""}" style="height:34px;width:100%;justify-content:flex-start" data-pick="${k}">
      <span style="width:22px;height:22px;border-radius:5px;background:var(--ink);color:#fff;font-size:10px;display:grid;place-items:center">${esc((CLIENTS[k].initials || "C"))}</span>
      ${esc(CLIENTS[k].name)} <span class="tiny" style="margin-left:auto">${esc(CLIENTS[k].domain || "")}</span></button>`).join("")
      + `<div class="small" style="margin-top:4px">Add a client by dropping a new file in <span class="mono">clients/</span> and adding one line to <span class="mono">index.html</span>.</div>`,
      `<button class="btn" data-close>Close</button>`);
    m.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
      localStorage.setItem("paramam.client", b.dataset.pick);
      location.search = "?client=" + b.dataset.pick;
    }));
  }

  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2200);
  }

  /* ---------- chat reply engine ---------- */
  function answer(q) {
    const s = q.toLowerCase();
    const meta = (D.channels.meta || {}).metrics || [];
    const cpl = meta[2] ? meta[2].value : "310";
    if (/cost per demo|cpl|expensive/.test(s)) return seedAnswer(q);
    if (/budget|where.*put|spend|invest|\$10k/.test(s)) {
      const c = D.campaigns[0];
      return { role: "a", html: `I would fund <b>${esc(c.name)}</b> first — it converts at $${c.cpl} against $${cpl} on Meta retargeting, and it is capped by budget rather than audience.
        <div style="margin-top:7px">Second, <b>${esc(D.campaigns[2].name)}</b>: it has no incremental cost and is producing $${Math.round(D.campaigns[2].pipeline / 1000)}K of pipeline. I would hold the rest until the SOC 2 comparison page ships.</div>
        <div style="margin-top:7px">I can draft the request, not execute it.</div>` };
    }
    if (/linkedin|abm/.test(s)) {
      const L = D.channels.linkedin;
      return { role: "a", html: `LinkedIn is at <b>${esc(L.metrics[3].value ? "$" + L.metrics[3].value : "$142")} per MQL</b> against a $160 target, across <b>240 named accounts</b>.
        <div style="margin-top:7px">Tier 1 is doing the work (9.4% reply rate, 3.1% benchmark). Tier 3 over-spends for the return, and I would move $600 of it into the thought-leader format.</div>` };
    }
    if (/competitor|vanta|drata|losing/.test(s)) {
      const top = D.intel.competitors[0];
      return { role: "a", html: `<b>${esc(top[0])}</b> owns ${top[1]}% share of voice to your 14.8%, and their last observable move was: ${esc(top[4].toLowerCase())}.
        <div style="margin-top:7px">You are still the only brand gaining share without raising paid search — the lift is organic and AI-cited. That is the wedge: keep publishing the comparison content, it is what gets you quoted.</div>` };
    }
    if (/agent|what.*running|doing right now/.test(s)) {
      const running = D.agents.filter(a => a.status === "Running");
      return { role: "a", html: `<b>${running.length} agents are running</b> right now: ${running.map(a => esc(a.name)).join(", ")}.
        <div style="margin-top:7px">${running.slice(0, 3).map(a => "· " + esc(a.today) + " — " + esc(a.desc)).join("<br>")}</div>
        <div style="margin-top:7px">Three items are waiting on a human: two Reddit replies and the pricing schema ship.</div>` };
    }
    if (/pipeline|revenue|closed/.test(s)) {
      return { role: "a", html: `Pipeline is <b>$${esc(D.metrics[0].value)}M</b>, ${esc(D.metrics[0].delta)} on the prior period. Closed won this year is <b>$412K</b> at a 24.1% win rate.
        <div style="margin-top:7px">The mix: Google Ads 34%, LinkedIn 27%, organic 22%, AI search 9%, community 8%. AI search was 2% in August — it is the only line moving faster than spend.</div>` };
    }
    if (/report/.test(s)) return { role: "a", html: `The ${esc(D.reports[0][0])} is scheduled for ${esc(D.reports[0][1])} and covers nine sections, including what went wrong. Last month's was opened four times by your team.` };
    if (/request|change|pause|publish/.test(s)) return { role: "a", html: `I can't execute anything — no publishing, no budget, no pausing. What I can do is draft the request with the numbers attached and send it to <b>${esc(C("operator"))}</b>, who confirms before it runs. Use <b>Raise a request</b> and it appears in the Requests screen with the reply.` };
    return { role: "a", html: `I can answer from the ${Object.keys(D.channels).length} channel sources, the deal log, the agent roster and the ${esc(D.intel.competitors.length)} competitors you track.
      <div style="margin-top:7px">Try: <b>why is cost per demo up</b>, <b>where would you put $10k</b>, <b>how is LinkedIn doing</b>, <b>where are we losing to ${esc(D.intel.competitors[0][0])}</b>, or <b>what are the agents doing right now</b>.</div>` };
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); go(nav.dataset.nav); return; }
    if (e.target.closest("[data-customize]")) { customizeModal(); return; }
    if (e.target.closest("[data-client]")) { clientModal(); return; }
    if (e.target.closest("[data-burger]")) { document.getElementById("sb").classList.toggle("open"); return; }
    if (e.target.closest("[data-read]")) { READ = true; saveRead(); render(); toast("Marked read"); return; }
    const req = e.target.closest("[data-request]");
    if (req) { requestModal(req.dataset.request !== "New request" ? req.dataset.request : ""); return; }
    const ask = e.target.closest("[data-ask]");
    if (ask) {
      state.chat.push({ role: "u", text: ask.dataset.ask });
      state.chat.push(answer(ask.dataset.ask));
      state.view = "ai"; location.hash = "#/ai"; render(); return;
    }
    const fc = e.target.closest("[data-fchan]");
    if (fc) { state.filters.channel = fc.dataset.fchan; render(); return; }
    const fs = e.target.closest("[data-fstat]");
    if (fs) { state.filters.status = fs.dataset.fstat; render(); return; }
    const ag = e.target.closest("[data-agent]");
    if (ag) { state.agent = Number(ag.dataset.agent); render(); return; }
    if (e.target.closest("[data-range]")) {
      state.range = state.range === "30" ? "90" : state.range === "90" ? "365" : "30";
      localStorage.setItem("paramam.range", state.range);
      render(); toast(state.range === "30" ? "Last 30 days" : state.range === "90" ? "Last 90 days" : "Last 12 months");
      return;
    }
    if (e.target.closest("[data-clear]")) { state.chat = []; render(); return; }
    if (e.target.closest("[data-export]")) { toast("Report queued — PDF lands in your inbox"); return; }
    if (e.target.closest("[data-feedback]")) { toast("Noted — this feeds the next report"); return; }
    if (e.target.closest("[data-search]")) { toast("Search covers every screen and every number"); return; }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id !== "askform") return;
    e.preventDefault();
    const inp = document.getElementById("askinput");
    const q = (inp.value || "").trim();
    if (!q) return;
    state.chat.push({ role: "u", text: q });
    state.chat.push(answer(q));
    inp.value = "";
    render();
  });

  window.addEventListener("hashchange", () => {
    const v = (location.hash || "#/overview").replace("#/", "");
    if (v && v !== state.view) { state.view = v; render(); }
  });

  window.PARAMAM = { go, state, D, render, customizeModal, requestModal, clientModal };
  if (!location.hash) location.hash = "#/overview";
  render();
})();
