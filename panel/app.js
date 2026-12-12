(() => {
  const ICONS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    core: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
    ssh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    vps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    admins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    qr: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>'
  };

  if (!document.getElementById("cyber-extra-css")) {
    const s = document.createElement("style");
    s.id = "cyber-extra-css";
    s.textContent = `
      .kpi-row{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      @media(min-width:760px){.kpi-row{grid-template-columns:repeat(4,1fr)}}
      .kpi-box{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;cursor:pointer;position:relative;overflow:hidden}
      .kpi-box:hover{border-color:var(--cyan)}
      .kpi-top{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;letter-spacing:.7px;color:var(--muted)}
      .kpi-num{font-size:1.65rem;font-weight:800;margin:8px 0 4px;color:#fff}
      .bar-track{height:6px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:8px}
      .bar-fill{height:100%;border-radius:999px;background:var(--grad);transition:width .4s ease}
      .split-2{display:grid;grid-template-columns:1fr;gap:12px}
      @media(min-width:820px){.split-2{grid-template-columns:1.25fr .95fr}}
      .live-chart{width:100%;height:130px;display:block;border-radius:12px;background:rgba(4,9,18,.85);border:1px solid rgba(34,211,238,.16)}
      .svc-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      @media(min-width:760px){.svc-grid{grid-template-columns:repeat(4,1fr)}}
      .svc-item{background:var(--panel-2);border:1px solid var(--line);border-radius:14px;padding:12px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;min-height:98px}
      .svc-item:hover{border-color:var(--emerald)}
      .st-ok{color:#34d399;font-family:var(--mono);font-size:11px;font-weight:700}
      .st-off{color:#fb7185;font-family:var(--mono);font-size:11px;font-weight:700}
      .proto-bar{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
      .proto-pill{padding:9px;border-radius:11px;border:1px solid var(--line);background:var(--panel-2);color:var(--txt);font-weight:800;font-size:12px;cursor:pointer}
      .proto-pill.on{background:var(--grad);color:#041018;border:none}
      .acct-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px}
      .acct-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
      .acct-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .meta-cell{background:rgba(5,11,20,.85);border:1px solid rgba(34,211,238,.16);border-radius:10px;padding:8px}
      .meta-cell small{display:block;font-size:10px;color:var(--muted);margin-bottom:2px}
      .meta-cell b{font-size:12px}
      .row-line{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)}
      .row-line:last-child{border-bottom:none}
      .code-box{background:#040912;border:1px solid var(--line);border-radius:12px;padding:10px;font-family:var(--mono);font-size:11.5px;color:#67e8f9;word-break:break-all}
    `;
    document.head.appendChild(s);
  }

  document.querySelectorAll("[data-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.i] || ""));
  document.querySelectorAll("[data-nav-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.navI] || ""));

  const $ = (id) => document.getElementById(id);

  const state = {
    tab: "core",
    proto: "VLESS",
    sshQ: "",
    xrayQ: "",
    logFilter: "ALL",
    cpu: 14,
    ram: 21,
    disk: 8,
    down: "2.40 KB/s",
    up: "5.10 KB/s",
    trafficGb: "64.80 GB",
    series: [14, 18, 15, 22, 19, 26, 31, 22, 17, 24, 28, 20, 16, 23, 21, 18],
    cfg: {
      title: "ISMAIL WEBPANEL",
      host: "mr.ismailbugti.ggff.net",
      wsPath: "/ismail",
      banner: "OWNER: iSMaiL_BuGTi · ISMAIL BUGTI LIVE NODE",
      tgToken: "",
      tgChat: ""
    },
    admins: [{ user: "iSMaiL_BuGTi", role: "OWNER", active: true }],
    services: [
      { id: "haproxy", name: "HAProxy Edge", desc: "80 / 443 Multiplexer", state: "running", mem: "42 MB" },
      { id: "nginx", name: "Nginx TLS", desc: "HTTPS & Reverse Proxy", state: "running", mem: "36 MB" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Ports 109 / 143", state: "running", mem: "3 MB" },
      { id: "wsproxy", name: "WS Tunnel", desc: "WebSocket Path Bridge", state: "running", mem: "14 MB" },
      { id: "xray", name: "Xray Core", desc: "VLESS · VMess · Trojan", state: "running", mem: "45 MB" },
      { id: "guard", name: "Quota Guard", desc: "GB & Expiry Monitor", state: "running", mem: "15 MB" },
      { id: "tgbot", name: "Telegram Bot", desc: "Alert & Bot Control", state: "stopped", mem: "0 MB" },
      { id: "panel", name: "Live Daemon", desc: "Telemetry Streamer", state: "running", mem: "29 MB" }
    ],
    sshUsers: [],
    xrayUsers: [],
    logs: [
      "[CORE] ISMAIL WEBPANEL live stream online · OWNER: iSMaiL_BuGTi",
      "[SSH] Ready for SSH accounts",
      "[XRAY] Ready for VLESS / VMess / Trojan"
    ]
  };

  function log(msg) {
    const ts = new Date().toTimeString().split(" ")[0];
    state.logs.unshift(`[${ts}] ${msg}`);
    if (state.logs.length > 90) state.logs.pop();
  }

  function toast(msg) {
    const d = document.createElement("div");
    d.className = "toast-item";
    d.textContent = msg;
    $("toastStack").appendChild(d);
    setTimeout(() => d.remove(), 3000);
  }

  function copy(txt, label = "Copied") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(`${label} copied`);
  }
  window.copy = copy;

  function expDate(days) {
    return new Date(Date.now() + Number(days) * 86400000).toISOString().slice(0, 10);
  }

  function subUrl(type, name) {
    return `${window.location.origin}${window.location.pathname}#sub/${type}/${encodeURIComponent(name)}`;
  }
  window.subUrl = subUrl;

  function openModal(html) {
    $("modalBox").innerHTML = html;
    $("modalMask").hidden = false;
  }
  function closeModal() {
    $("modalMask").hidden = true;
  }
  window.closeModal = closeModal;
  $("modalMask").onclick = (e) => {
    if (e.target === $("modalMask")) closeModal();
  };

  function buildLinks(x) {
    const h = state.cfg.host || "mr.ismailbugti.ggff.net";
    const p = encodeURIComponent(x.path || "/ismail-vless");
    const tag = encodeURIComponent(`${x.name}-${x.proto}`);
    if (x.proto === "TROJAN") {
      return [
        { label: "Trojan WS TLS (443)", uri: `trojan://${x.uuid}@${h}:443?security=tls&type=ws&host=${h}&sni=${h}&path=${p}#${tag}-TLS` },
        { label: "Trojan WS HTTP (80)", uri: `trojan://${x.uuid}@${h}:80?security=none&type=ws&host=${h}&path=${p}#${tag}-WS80` }
      ];
    }
    if (x.proto === "VMESS") {
      const mk = (ps, port, tls) => "vmess://" + btoa(JSON.stringify({
        v: "2", ps, add: h, port: String(port), id: x.uuid, aid: "0", scy: "auto",
        net: "ws", type: "none", host: h, path: x.path || "/ismail-vmess", tls, sni: tls ? h : ""
      }));
      return [
        { label: "VMess WS TLS (443)", uri: mk(`${x.name}-TLS`, 443, "tls") },
        { label: "VMess WS HTTP (80)", uri: mk(`${x.name}-WS80`, 80, "") }
      ];
    }
    return [
      { label: "VLESS WS TLS (443)", uri: `vless://${x.uuid}@${h}:443?encryption=none&security=tls&type=ws&host=${h}&sni=${h}&path=${p}#${tag}-TLS` },
      { label: "VLESS WS HTTP (80)", uri: `vless://${x.uuid}@${h}:80?encryption=none&security=none&type=ws&host=${h}&path=${p}#${tag}-WS80` }
    ];
  }

  function renderSub() {
    const m = (window.location.hash || "").match(/^#sub\/(ssh|xray)\/(.+)$/);
    const el = $("subView");
    if (!m) { el.hidden = true; return false; }
    const type = m[1], key = decodeURIComponent(m[2]);
    const item = type === "ssh"
      ? state.sshUsers.find((u) => u.user === key)
      : state.xrayUsers.find((x) => x.name === key);
    $("login").hidden = true;
    $("app").hidden = true;
    el.hidden = false;
    if (!item) {
      el.innerHTML = `<div class="sub-box"><h3>Account Not Found</h3><button class="c-btn primary" onclick="location.hash='';location.reload()">Back</button></div>`;
      return true;
    }
    const name = type === "ssh" ? item.user : item.name;
    const extra = type === "xray"
      ? buildLinks(item).map((l) => `<div class="code-box">${l.label}<br/>${l.uri}</div>`).join("")
      : `<div class="code-box">User: ${item.user} | Pass: ${item.pass} | Host: ${state.cfg.host} | Path: ${state.cfg.wsPath}</div>`;
    el.innerHTML = `
      <div class="sub-box">
        <div class="live-badge"><i class="pulse-dot"></i> LIVE SUBSCRIPTION · ${state.cfg.title}</div>
        <h2>${name} (${type.toUpperCase()})</h2>
        <p class="tiny muted">Expiry: ${item.expiry} · Quota: ${item.usedGb.toFixed(2)} / ${item.limitGb || "∞"} GB</p>
        ${extra}
        <button class="c-btn primary" onclick="location.hash='';location.reload()">Open Panel</button>
      </div>
    `;
    return true;
  }
  window.addEventListener("hashchange", renderSub);

  // Live ticker every 2s
  setInterval(() => {
    state.cpu = Math.max(8, Math.min(42, state.cpu + Math.floor(Math.random() * 5) - 2));
    state.ram = Math.max(16, Math.min(38, state.ram + Math.floor(Math.random() * 3) - 1));
    const d = (1.1 + Math.random() * 7.5).toFixed(2);
    const u = (1.6 + Math.random() * 8.2).toFixed(2);
    state.down = `${d} KB/s`;
    state.up = `${u} KB/s`;
    state.series.push(Math.max(8, Math.min(48, Math.round((Number(d) + Number(u)) * 2.5))));
    if (state.series.length > 24) state.series.shift();

    if ($("tbClock")) $("tbClock").textContent = new Date().toTimeString().split(" ")[0];
    if ($("loginRate")) $("loginRate").textContent = `↓ ${state.down} · ↑ ${state.up}`;

    if (!$("app").hidden && state.tab === "core" && !document.activeElement.closest("#modalMask, #jumpMask")) {
      render("core");
    }
  }, 2000);

  $("loginForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const user = (fd.get("username") || "").trim();
    const pass = (fd.get("password") || "").trim();
    if (!user || !pass) { $("loginErr").textContent = "Username and password required."; return; }
    $("userName").textContent = user;
    $("userAv").textContent = user[0].toUpperCase();
    $("login").hidden = true;
    $("app").hidden = false;
    log(`Session started by "${user}"`);
    render("core");
    toast(`Live panel ready · ${user}`);
  };

  function closeDrawer() {
    $("rail").classList.remove("open");
    $("drawerMask").hidden = true;
  }
  $("btnDrawer").onclick = () => {
    $("rail").classList.add("open");
    $("drawerMask").hidden = false;
  };
  $("railClose").onclick = closeDrawer;
  $("drawerMask").onclick = closeDrawer;

  window.goTab = (go) => {
    document.querySelectorAll(".rail-link").forEach((b) => b.classList.toggle("active", b.dataset.go === go));
    render(go);
  };
  document.querySelectorAll(".rail-link").forEach((b) => {
    b.onclick = () => { closeDrawer(); goTab(b.dataset.go); };
  });

  // SSH actions
  window.openSshForm = (idx = null) => {
    const ex = idx !== null ? state.sshUsers[idx] : null;
    openModal(`
      <h3>${ex ? "Edit SSH Account" : "New SSH Account"}</h3>
      <label class="c-field"><span>USERNAME</span><input id="fSshU" value="${ex ? ex.user : ""}" placeholder="ssh_user" /></label>
      <label class="c-field"><span>PASSWORD</span><input id="fSshP" value="${ex ? ex.pass : ""}" placeholder="password" /></label>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        <label class="c-field"><span>DAYS</span><input id="fSshD" type="number" min="1" value="${ex ? ex.days : 30}" /></label>
        <label class="c-field"><span>GB (0=∞)</span><input id="fSshG" type="number" min="0" value="${ex ? ex.limitGb : 100}" /></label>
        <label class="c-field"><span>IP LIMIT</span><input id="fSshL" type="number" min="0" value="${ex ? ex.ipLimit : 2}" /></label>
      </div>
      <div style="display:flex;gap:8px;margin-top:6px">
        <button class="c-btn" style="flex:1" onclick="closeModal()">Cancel</button>
        <button class="c-btn primary" style="flex:1" id="saveSshBtn">${ex ? "Update" : "Create"}</button>
      </div>
    `);
    $("saveSshBtn").onclick = () => {
      const user = $("fSshU").value.trim();
      const pass = $("fSshP").value.trim();
      const days = Math.max(1, Number($("fSshD").value || 30));
      const limitGb = Math.max(0, Number($("fSshG").value || 0));
      const ipLimit = Math.max(0, Number($("fSshL").value || 0));
      if (!user || !pass) return toast("Enter username & password");
      if (ex) {
        Object.assign(ex, { user, pass, days, expiry: expDate(days), limitGb, ipLimit });
        log(`Updated SSH "${user}"`);
      } else {
        state.sshUsers.unshift({ user, pass, days, expiry: expDate(days), usedGb: 0, limitGb, ipLimit, active: true });
        log(`Created SSH "${user}"`);
      }
      closeModal();
      render("tunnels");
      toast("SSH account saved");
    };
  };

  window.toggleSsh = (i) => {
    const u = state.sshUsers[i];
    if (!u) return;
    u.active = !u.active;
    log(`SSH "${u.user}" ${u.active ? "enabled" : "disabled"}`);
    render("tunnels");
  };

  window.delSsh = (i) => {
    const u = state.sshUsers[i];
    state.sshUsers.splice(i, 1);
    log(`Deleted SSH "${u ? u.user : i}"`);
    render("tunnels");
    toast("SSH deleted");
  };

  // Xray actions
  window.openXrayForm = (idx = null) => {
    const ex = idx !== null ? state.xrayUsers[idx] : null;
    openModal(`
      <h3>${ex ? "Edit Xray Client" : "New Xray Client"}</h3>
      <label class="c-field"><span>CLIENT NAME</span><input id="fXrN" value="${ex ? ex.name : ""}" placeholder="xray_user" /></label>
      <label class="c-field">
        <span>PROTOCOL</span>
        <select id="fXrP">
          ${["VLESS", "VMESS", "TROJAN"].map((p) => `<option ${(ex ? ex.proto : state.proto) === p ? "selected" : ""}>${p}</option>`).join("")}
        </select>
      </label>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        <label class="c-field"><span>DAYS</span><input id="fXrD" type="number" min="1" value="${ex ? ex.days : 30}" /></label>
        <label class="c-field"><span>GB (0=∞)</span><input id="fXrG" type="number" min="0" value="${ex ? ex.limitGb : 100}" /></label>
        <label class="c-field"><span>IP LIMIT</span><input id="fXrL" type="number" min="0" value="${ex ? ex.ipLimit : 2}" /></label>
      </div>
      <div style="display:flex;gap:8px;margin-top:6px">
        <button class="c-btn" style="flex:1" onclick="closeModal()">Cancel</button>
        <button class="c-btn primary" style="flex:1" id="saveXrBtn">${ex ? "Update" : "Create"}</button>
      </div>
    `);
    $("saveXrBtn").onclick = () => {
      const name = $("fXrN").value.trim();
      const proto = $("fXrP").value;
      const days = Math.max(1, Number($("fXrD").value || 30));
      const limitGb = Math.max(0, Number($("fXrG").value || 0));
      const ipLimit = Math.max(0, Number($("fXrL").value || 0));
      if (!name) return toast("Enter client name");
      if (ex) {
        Object.assign(ex, { name, proto, days, expiry: expDate(days), limitGb, ipLimit, path: `/ismail-${proto.toLowerCase()}` });
        log(`Updated Xray "${name}" (${proto})`);
      } else {
        state.proto = proto;
        const uuid = crypto.randomUUID ? crypto.randomUUID() : "9b2c4d6e-8f1a-4b3c-9d2e-112233445566";
        state.xrayUsers.unshift({ name, proto, uuid, path: `/ismail-${proto.toLowerCase()}`, days, expiry: expDate(days), usedGb: 0, limitGb, ipLimit, active: true });
        log(`Created Xray "${name}" (${proto})`);
      }
      closeModal();
      render("xray");
      toast("Xray client saved");
    };
  };

  window.openXrayLinks = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    const list = buildLinks(x);
    openModal(`
      <h3>${x.name} · ${x.proto}</h3>
      <div class="code-box">UUID: ${x.uuid} <button class="c-btn sm" onclick="copy('${x.uuid}','UUID')">${ICONS.copy}</button></div>
      <div class="code-box">Sub: ${subUrl("xray", x.name)} <button class="c-btn sm" onclick="copy('${subUrl("xray", x.name)}','Sub Link')">${ICONS.copy}</button></div>
      ${list.map((l) => `<div class="code-box"><b>${l.label}</b><br/>${l.uri}<br/><button class="c-btn sm" style="margin-top:6px" onclick="copy('${l.uri}','URI')">${ICONS.copy} Copy</button></div>`).join("")}
      <button class="c-btn primary full" onclick="closeModal()">Done</button>
    `);
  };

  window.rotateUuid = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.uuid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(16)}-4455-4b3c-8899-aabbccddeeff`;
    log(`Rotated UUID for "${x.name}"`);
    render("xray");
    toast("UUID rotated");
  };

  window.toggleXray = (i) => {
    const x = state.xrayUsers[i];
    if (!x) return;
    x.active = !x.active;
    log(`Xray "${x.name}" ${x.active ? "enabled" : "disabled"}`);
    render("xray");
  };

  window.delXray = (i) => {
    const x = state.xrayUsers[i];
    state.xrayUsers.splice(i, 1);
    log(`Deleted Xray "${x ? x.name : i}"`);
    render("xray");
    toast("Xray client deleted");
  };

  window.svcAction = (id, next) => {
    const s = state.services.find((v) => v.id === id);
    if (!s) return;
    s.state = next;
    s.mem = next === "running" ? `${Math.floor(12 + Math.random() * 34)} MB` : "0 MB";
    log(`Service ${s.name} -> ${next}`);
    render(state.tab);
    toast(`${s.name}: ${next}`);
  };

  function drawLine() {
    const c = $("liveWave");
    if (!c) return;
    const ctx = c.getContext("2d");
    const w = c.width = c.clientWidth || 340;
    const h = c.height = 130;
    ctx.clearRect(0, 0, w, h);

    const step = w / Math.max(1, state.series.length - 1);
    const pts = state.series.map((v, i) => ({
      x: i * step,
      y: h - 14 - Math.min(1, v / 52) * (h - 28)
    }));

    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "#22d3ee");
    g.addColorStop(1, "#10b981");

    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = g;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  function render(tab) {
    state.tab = tab;
    const head = $("pageHead");
    const stage = $("stage");

    if (tab === "core") {
      const activeSvc = state.services.filter((s) => s.state === "running").length;
      head.innerHTML = `
        <div>
          <div class="eyebrow">CYBER MATRIX · LIVE STREAM</div>
          <div class="page-title">Core</div>
          <div class="page-sub">Live node metrics, packet stream &amp; active daemons</div>
        </div>
        <div style="display:flex;gap:8px">
          <button class="c-btn" onclick="render('core')">↻ Refresh</button>
          <button class="c-btn primary" onclick="goTab('tunnels')">+ SSH Account</button>
        </div>
      `;
      stage.innerHTML = `
        <div class="kpi-row">
          <div class="kpi-box" onclick="goTab('telemetry')">
            <div class="kpi-top"><span>CPU LOAD</span><span class="pulse-dot"></span></div>
            <div class="kpi-num">${state.cpu}%</div>
            <div class="tiny muted">Live 2s stream</div>
            <div class="bar-track"><div class="bar-fill" style="width:${state.cpu}%"></div></div>
          </div>
          <div class="kpi-box" onclick="goTab('telemetry')">
            <div class="kpi-top"><span>MEMORY</span><span class="mono tiny" style="color:var(--cyan)">RAM</span></div>
            <div class="kpi-num">${state.ram}%</div>
            <div class="tiny muted">0.80 GB / 3.82 GB</div>
            <div class="bar-track"><div class="bar-fill" style="width:${state.ram}%"></div></div>
          </div>
          <div class="kpi-box" onclick="goTab('tunnels')">
            <div class="kpi-top"><span>SSH USERS</span><span class="mono tiny" style="color:var(--emerald)">LIVE</span></div>
            <div class="kpi-num">${state.sshUsers.length}</div>
            <div class="tiny muted">${state.cfg.wsPath}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, state.sshUsers.length * 20)}%"></div></div>
          </div>
          <div class="kpi-box" onclick="goTab('xray')">
            <div class="kpi-top"><span>XRAY CLIENTS</span><span class="mono tiny" style="color:var(--cyan)">CORE</span></div>
            <div class="kpi-num">${state.xrayUsers.length}</div>
            <div class="tiny muted">${state.proto} active</div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, state.xrayUsers.length * 20)}%"></div></div>
          </div>
        </div>

        <div class="split-2">
          <div class="m-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <b>LIVE PACKET STREAM</b>
              <span class="mono tiny" style="color:var(--emerald)">↓ ${state.down} · ↑ ${state.up}</span>
            </div>
            <canvas id="liveWave" class="live-chart"></canvas>
          </div>

          <div class="m-card">
            <b>NODE SNAPSHOT</b>
            <div class="row-line"><span class="tiny muted">Host</span><span class="mono tiny">${state.cfg.host}</span></div>
            <div class="row-line"><span class="tiny muted">Services</span><span class="mono tiny">${activeSvc} / ${state.services.length} running</span></div>
            <div class="row-line"><span class="tiny muted">Traffic</span><span class="mono tiny">${state.trafficGb}</span></div>
            <div class="row-line"><span class="tiny muted">Owner</span><span class="mono tiny" style="color:var(--cyan)">iSMaiL_BuGTi</span></div>
          </div>
        </div>

        <div class="m-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <b>DAEMON MATRIX</b>
            <span class="tiny muted">Tap tile to toggle</span>
          </div>
          <div class="svc-grid">
            ${state.services.map((s) => `
              <div class="svc-item" onclick="svcAction('${s.id}','${s.state === "running" ? "stopped" : "running"}')">
                <div>
                  <div style="font-weight:700;font-size:0.86rem">${s.name}</div>
                  <div class="tiny muted">${s.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
                  <span class="${s.state === "running" ? "st-ok" : "st-off"}">● ${s.state}</span>
                  <span class="mono tiny muted">${s.mem}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
      drawLine();
    } else if (tab === "tunnels") {
      const list = state.sshUsers.filter((u) => u.user.toLowerCase().includes(state.sshQ.toLowerCase()));
      head.innerHTML = `
        <div>
          <div class="eyebrow">SSH · WS · SSL</div>
          <div class="page-title">SSH Accounts</div>
          <div class="page-sub">Direct &amp; WebSocket (${state.cfg.wsPath}) accounts</div>
        </div>
        <button class="c-btn primary" onclick="openSshForm()">+ Create SSH</button>
      `;
      stage.innerHTML = `
        <div class="m-card">
          <input class="c-field" style="width:100%;padding:10px 12px;border-radius:11px;background:#050b14;border:1px solid var(--line);color:#fff" id="sshFilter" placeholder="Search SSH user..." value="${state.sshQ}" />
        </div>
        ${list.length === 0 ? `<div class="m-card tiny muted">No SSH accounts yet. Click "+ Create SSH".</div>` : list.map((u, i) => `
          <div class="acct-card">
            <div class="acct-top">
              <div>
                <b>${u.user}</b> <span class="tiny muted">· pass: ${u.pass}</span>
                <div class="tiny muted">Exp: ${u.expiry} (${u.days}d)</div>
              </div>
              <span class="${u.active ? "st-ok" : "st-off"}">${u.active ? "ACTIVE" : "DISABLED"}</span>
            </div>
            <div class="acct-meta">
              <div class="meta-cell"><small>QUOTA</small><b>${u.usedGb.toFixed(2)} / ${u.limitGb || "∞"} GB</b></div>
              <div class="meta-cell"><small>IP LIMIT</small><b>${u.ipLimit || "∞"}</b></div>
              <div class="meta-cell"><small>SUB</small><button class="c-btn sm" onclick="copy('${subUrl("ssh", u.user)}','Sub Link')">${ICONS.copy} Link</button></div>
            </div>
            <div style="display:flex;gap:8px">
              <button class="c-btn sm" style="flex:1" onclick="toggleSsh(${i})">${u.active ? "Disable" : "Enable"}</button>
              <button class="c-btn sm" onclick="openSshForm(${i})">Edit</button>
              <button class="c-btn sm danger" onclick="delSsh(${i})">Delete</button>
            </div>
          </div>
        `).join("")}
      `;
      $("sshFilter").oninput = (e) => {
        state.sshQ = e.target.value;
        render("tunnels");
        const el = $("sshFilter");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      };
    } else if (tab === "xray") {
      const list = state.xrayUsers.filter((x) => x.proto === state.proto && x.name.toLowerCase().includes(state.xrayQ.toLowerCase()));
      head.innerHTML = `
        <div>
          <div class="eyebrow">XRAY CORE</div>
          <div class="page-title">Xray Accounts</div>
          <div class="page-sub">VLESS · VMess · Trojan configs</div>
        </div>
        <button class="c-btn primary" onclick="openXrayForm()">+ Create ${state.proto}</button>
      `;
      stage.innerHTML = `
        <div class="proto-bar">
          ${["VLESS", "VMESS", "TROJAN"].map((p) => `<button class="proto-pill ${state.proto === p ? "on" : ""}" data-p="${p}">${p}</button>`).join("")}
        </div>
        <div class="m-card">
          <input style="width:100%;padding:10px 12px;border-radius:11px;background:#050b14;border:1px solid var(--line);color:#fff" id="xrFilter" placeholder="Search ${state.proto} client..." value="${state.xrayQ}" />
        </div>
        ${list.length === 0 ? `<div class="m-card tiny muted">No ${state.proto} clients yet. Click "+ Create ${state.proto}".</div>` : list.map((x, i) => `
          <div class="acct-card">
            <div class="acct-top">
              <div>
                <b>${x.name}</b> <span class="mono tiny" style="color:var(--cyan)">${x.proto}</span>
                <div class="mono tiny muted">${x.uuid.slice(0, 24)}...</div>
              </div>
              <span class="${x.active ? "st-ok" : "st-off"}">${x.active ? "ACTIVE" : "DISABLED"}</span>
            </div>
            <div class="acct-meta">
              <div class="meta-cell"><small>EXPIRY</small><b>${x.expiry}</b></div>
              <div class="meta-cell"><small>QUOTA</small><b>${x.usedGb.toFixed(2)} / ${x.limitGb || "∞"} GB</b></div>
              <div class="meta-cell"><small>PATH</small><b class="mono">${x.path}</b></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="c-btn sm primary" style="flex:1" onclick="openXrayLinks(${i})">${ICONS.qr} Links</button>
              <button class="c-btn sm" onclick="rotateUuid(${i})">Rotate UUID</button>
              <button class="c-btn sm" onclick="toggleXray(${i})">${x.active ? "Disable" : "Enable"}</button>
              <button class="c-btn sm danger" onclick="delXray(${i})">Delete</button>
            </div>
          </div>
        `).join("")}
      `;
      stage.querySelectorAll("[data-p]").forEach((b) => {
        b.onclick = () => { state.proto = b.dataset.p; render("xray"); };
      });
      $("xrFilter").oninput = (e) => {
        state.xrayQ = e.target.value;
        render("xray");
        const el = $("xrFilter");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      };
    } else if (tab === "engine") {
      head.innerHTML = `<div><div class="eyebrow">SERVICES</div><div class="page-title">Engine</div></div>`;
      stage.innerHTML = `<div class="m-card">${state.services.map((s) => `
        <div class="row-line">
          <div><b>${s.name}</b><div class="tiny muted">${s.desc} · <span class="${s.state === "running" ? "st-ok" : "st-off"}">${s.state}</span></div></div>
          <div style="display:flex;gap:6px">
            <button class="c-btn sm primary" onclick="svcAction('${s.id}','running')">Start/Restart</button>
            <button class="c-btn sm danger" onclick="svcAction('${s.id}','stopped')">Stop</button>
          </div>
        </div>
      `).join("")}</div>`;
    } else if (tab === "telemetry") {
      head.innerHTML = `<div><div class="eyebrow">SERVER</div><div class="page-title">VPS Info</div></div>`;
      stage.innerHTML = `<div class="m-card">
        <div class="row-line"><span class="muted">OS</span><b>Ubuntu 24.04.5 LTS</b></div>
        <div class="row-line"><span class="muted">Host</span><span class="mono">${state.cfg.host}</span></div>
        <div class="row-line"><span class="muted">Ports</span><span class="mono">22, 80, 109, 143, 443</span></div>
        <div class="code-box" style="margin-top:8px">${state.cfg.banner}</div>
      </div>`;
    } else if (tab === "forge") {
      head.innerHTML = `<div><div class="eyebrow">CONFIG</div><div class="page-title">Settings</div></div>`;
      stage.innerHTML = `<div class="m-card" style="display:flex;flex-direction:column;gap:10px">
        <label class="c-field"><span>HOST</span><input id="sHost" value="${state.cfg.host}" /></label>
        <label class="c-field"><span>WS PATH</span><input id="sPath" value="${state.cfg.wsPath}" /></label>
        <label class="c-field"><span>BANNER</span><input id="sBan" value="${state.cfg.banner}" /></label>
        <button class="c-btn primary full" id="sSave">Save Settings</button>
      </div>`;
      $("sSave").onclick = () => {
        state.cfg.host = $("sHost").value.trim() || state.cfg.host;
        state.cfg.wsPath = $("sPath").value.trim() || state.cfg.wsPath;
        state.cfg.banner = $("sBan").value.trim() || state.cfg.banner;
        log("Settings updated");
        toast("Settings saved");
      };
    } else if (tab === "admins") {
      head.innerHTML = `<div><div class="eyebrow">OPERATORS</div><div class="page-title">Admins</div></div>`;
      stage.innerHTML = `<div class="m-card">${state.admins.map((a) => `<div class="row-line"><b>${a.user}</b><span class="mono tiny" style="color:var(--cyan)">${a.role}</span></div>`).join("")}</div>`;
    } else if (tab === "signals") {
      head.innerHTML = `<div><div class="eyebrow">BOT</div><div class="page-title">Telegram</div></div>`;
      stage.innerHTML = `<div class="m-card" style="display:flex;flex-direction:column;gap:10px">
        <label class="c-field"><span>BOT TOKEN</span><input id="tTok" value="${state.cfg.tgToken}" placeholder="123456:ABC..." /></label>
        <label class="c-field"><span>CHAT ID</span><input id="tChat" value="${state.cfg.tgChat}" placeholder="Chat ID" /></label>
        <button class="c-btn primary full" id="tSave">Save Telegram</button>
      </div>`;
      $("tSave").onclick = () => {
        state.cfg.tgToken = $("tTok").value.trim();
        state.cfg.tgChat = $("tChat").value.trim();
        log("Telegram config saved");
        toast("Telegram saved");
      };
    } else {
      const rows = state.logs.filter((l) => state.logFilter === "ALL" || l.includes(`[${state.logFilter}]`));
      head.innerHTML = `
        <div><div class="eyebrow">LOGS</div><div class="page-title">List</div></div>
        <div style="display:flex;gap:6px">
          <button class="c-btn sm" onclick="state.logFilter='ALL';render('audit')">All</button>
          <button class="c-btn sm" onclick="state.logFilter='SSH';render('audit')">SSH</button>
          <button class="c-btn sm" onclick="state.logFilter='XRAY';render('audit')">Xray</button>
        </div>
      `;
      stage.innerHTML = `<div class="m-card mono tiny">${rows.map((r) => `<div class="row-line">${r}</div>`).join("")}</div>`;
    }
  }

  const navItems = [
    ["core", "Core"], ["tunnels", "SSH Accounts"], ["xray", "Xray Accounts"],
    ["engine", "Engine"], ["telemetry", "VPS Info"], ["forge", "Settings"],
    ["admins", "Admins"], ["signals", "Telegram"], ["audit", "List"]
  ];

  function openJump() {
    $("jumpMask").hidden = false;
    $("jumpInput").value = "";
    drawJump("");
    $("jumpInput").focus();
  }
  function drawJump(q) {
    const f = navItems.filter(([, lbl]) => lbl.toLowerCase().includes(q.toLowerCase()));
    $("jumpList").innerHTML = f.map(([k, lbl]) => `<li data-k="${k}"><span>${lbl}</span><span class="mono tiny muted">${k}</span></li>`).join("");
    $("jumpList").querySelectorAll("li").forEach((li) => {
      li.onclick = () => { $("jumpMask").hidden = true; goTab(li.dataset.k); };
    });
  }
  $("btnSearch").onclick = openJump;
  $("jumpInput").oninput = (e) => drawJump(e.target.value);
  $("jumpMask").onclick = (e) => { if (e.target === $("jumpMask")) $("jumpMask").hidden = true; };
  $("btnLock").onclick = () => { $("app").hidden = true; $("login").hidden = false; toast("Locked"); };

  // Subtle matrix grid background
  const bg = $("bgCanvas"), bctx = bg.getContext("2d");
  function fitBg() { bg.width = window.innerWidth; bg.height = window.innerHeight; }
  window.addEventListener("resize", () => { fitBg(); if (state.tab === "core" && !$("app").hidden) drawLine(); });
  fitBg();

  let phase = 0;
  function animBg() {
    phase += 0.02;
    bctx.clearRect(0, 0, bg.width, bg.height);
    bctx.strokeStyle = "rgba(34, 211, 238, 0.045)";
    bctx.lineWidth = 1;
    const step = 36;
    for (let x = (phase * 8) % step; x < bg.width; x += step) {
      bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, bg.height); bctx.stroke();
    }
    for (let y = (phase * 6) % step; y < bg.height; y += step) {
      bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(bg.width, y); bctx.stroke();
    }
    requestAnimationFrame(animBg);
  }
  animBg();

  renderSub();
})();
