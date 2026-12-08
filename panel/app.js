(() => {
  const ICONS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    core: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ssh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    vps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
    admins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ff8800" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="#ff9900"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ff7700" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
  };

  document.querySelectorAll("[data-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.i] || ""));
  document.querySelectorAll("[data-nav-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.navI] || ""));

  const state = {
    cpu: 10,
    memPct: 16,
    memText: "615.32 MB / 3.82 GB",
    storagePct: 4,
    storageText: "3.42 GB / 78.16 GB",
    downBps: 197,
    upBps: 127,
    totalGb: "25.01 GB",
    services: [
      { id: "haproxy", name: "HAProxy Flame Router", desc: "Public 80 / 443 Multiplexer", mem: "running 43.89 MB", state: "running", icon: "gear" },
      { id: "nginx", name: "Nginx Router & TLS", desc: "ACME & Panel HTTPS", mem: "running 38.62 MB", state: "running", icon: "gear" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Direct Tunnel Ports 109 / 143", mem: "running 1.00 MB", state: "running", icon: "gear" },
      { id: "wsproxy", name: "iSMaiL WS-Proxy", desc: "GET /ismail 101 + Real-IP Bridge", mem: "running 13.41 MB", state: "running", icon: "gear" },
      { id: "xray", name: "Xray-Core Multi-Engine", desc: "VLESS · VMess · Trojan · XHTTP", mem: "running 39.84 MB", state: "running", icon: "bolt" },
      { id: "guard", name: "iSMaiL Guard", desc: "GB Quota · Expiry · IP Enforcer", mem: "running 15.75 MB", state: "running", icon: "gear" },
      { id: "tgbot", name: "Telegram Bot", desc: "Full User & Server Control", mem: "-", state: "stopped", icon: "send" },
      { id: "webpanel", name: "iSMaiL Webpanel", desc: "Command Deck", mem: "running 34.61 MB", state: "running", icon: "gear" }
    ],
    sshUsers: [
      { user: "ismail_vip", pass: "7860", expiry: "2027-01-08", limit: 2, status: "ACTIVE" }
    ],
    xrayUsers: [
      { name: "ismail_vless_01", proto: "VLESS-WS-TLS", uuid: "c9a84112-8b72-41e0-9f1a-0192837465aa", expiry: "2027-01-15" }
    ]
  };

  const $ = (id) => document.getElementById(id);

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    $("toasts").appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  setInterval(() => {
    $("hudClock").textContent = new Date().toTimeString().split(" ")[0];
  }, 1000);

  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const u = (fd.get("username") || "").trim();
    const p = (fd.get("password") || "").trim();
    if (!u || !p) {
      $("loginErr").textContent = "Enter username and password.";
      return;
    }
    $("meName").textContent = u;
    $("meAv").textContent = u[0].toUpperCase();
    $("login").hidden = true;
    $("app").hidden = false;
    renderView("core");
    toast(`Session ignited for ${u}`);
  });

  function closeDrawer() {
    $("sidebar").classList.remove("open");
    $("sbBackdrop").hidden = true;
  }
  $("btnMobMenu").onclick = () => {
    $("sidebar").classList.add("open");
    $("sbBackdrop").hidden = false;
  };
  $("sbClose").onclick = closeDrawer;
  $("sbBackdrop").onclick = closeDrawer;

  document.querySelectorAll(".sb-item").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".sb-item").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      closeDrawer();
      renderView(btn.dataset.go);
    };
  });

  window.openServiceSheet = (id) => {
    const svc = state.services.find((s) => s.id === id);
    if (!svc) return;
    $("sheet").innerHTML = `
      <h3 style="font-family:var(--font-display)">${svc.name}</h3>
      <p class="tiny muted">${svc.desc}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">
        <button class="btn btn-flame" onclick="setSvcState('${svc.id}','running')">Start</button>
        <button class="btn" onclick="setSvcState('${svc.id}','running')">Restart</button>
        <button class="btn" onclick="setSvcState('${svc.id}','stopped')">Stop</button>
        <button class="btn" onclick="toast('${svc.name}: ${svc.mem}');document.getElementById('sheetWrap').hidden=true">Logs</button>
      </div>
    `;
    $("sheetWrap").hidden = false;
  };

  window.setSvcState = (id, nextState) => {
    const svc = state.services.find((s) => s.id === id);
    if (!svc) return;
    svc.state = nextState;
    svc.mem = nextState === "running" ? "running 24.10 MB" : "-";
    $("sheetWrap").hidden = true;
    renderView("core");
    toast(`${svc.name} -> ${nextState}`);
  };

  $("sheetWrap").onclick = (e) => {
    if (e.target === $("sheetWrap")) $("sheetWrap").hidden = true;
  };

  function drawReactor() {
    const c = $("reactorCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cx = 120, cy = 120;
    ctx.clearRect(0, 0, 240, 240);

    const rings = [
      { r: 102, color: "#ff2424", frac: 0.28 },
      { r: 88, color: "#ff7700", frac: 0.22 },
      { r: 74, color: "#ffc400", frac: 0.16 },
      { r: 60, color: "#ff4500", frac: 0.12 }
    ];

    rings.forEach((rg, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 7;
      ctx.stroke();

      const start = -Math.PI * 0.35 + idx * 0.12;
      const end = start + Math.PI * 2 * rg.frac;
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, start, end);
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
    });
  }

  function renderView(tab) {
    const bh = $("bayHead");
    const v = $("view");

    if (tab === "core") {
      bh.innerHTML = `
        <div>
          <div class="kicker">COMMAND DECK · LIVE TELEMETRY</div>
          <div class="bay-title">Core</div>
          <div class="bay-sub">Real-time reactor load, multiplexed 80/443 health &amp; interactive service tiles</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" id="syncBtn">↻ Sync</button>
          <button class="btn-launcher" id="launcherBtn">🔥 Flame Launcher</button>
        </div>
      `;

      v.innerHTML = `
        <section class="reactor-card">
          <div class="reactor-ring-wrap">
            <canvas id="reactorCanvas" width="240" height="240" style="position:absolute;inset:0"></canvas>
            <div class="reactor-center">
              <div class="reactor-pct">${state.cpu}<span>%</span></div>
              <div class="reactor-lbl">OPTIMAL</div>
            </div>
          </div>

          <div class="metrics-grid">
            <div>
              <div class="m-head">
                <span class="m-dot-wrap"><i class="m-dot red"></i><span>CPU CORE</span></span>
                <span class="mono">${state.cpu}%</span>
              </div>
              <div class="m-sub">load 0.30 · 0.12 · 0.03</div>
            </div>
            <div>
              <div class="m-head">
                <span class="m-dot-wrap"><i class="m-dot orange"></i><span>MEMORY</span></span>
                <span class="mono">${state.memPct}%</span>
              </div>
              <div class="m-sub">${state.memText}</div>
            </div>
            <div>
              <div class="m-head">
                <span class="m-dot-wrap"><i class="m-dot yellow"></i><span>STORAGE</span></span>
                <span class="mono">${state.storagePct}%</span>
              </div>
              <div class="m-sub">${state.storageText}</div>
            </div>
            <div>
              <div class="m-head">
                <span class="m-dot-wrap"><i class="m-dot yellow"></i><span>THROUGHPUT</span></span>
                <span class="mono" style="text-align:right">↓<br>${state.downBps} B/s</span>
              </div>
              <div class="m-sub">↑ ${state.upBps} B/s · total ${state.totalGb}</div>
            </div>
          </div>
        </section>

        <section class="matrix-card">
          <div class="matrix-head">
            <div class="matrix-title">EMBER<br/>SERVICE<br/>MATRIX</div>
            <div class="matrix-hint">Click any tile to flip for Start / Restart / Stop / Logs</div>
          </div>
          <div class="svc-tiles">
            ${state.services.map((s) => `
              <div class="svc-tile" onclick="openServiceSheet('${s.id}')">
                <div>
                  <div class="svc-top">
                    <span class="svc-name">${s.name}</span>
                    <span>${ICONS[s.icon] || ""}</span>
                  </div>
                  <div class="svc-desc">${s.desc}</div>
                </div>
                <div class="svc-foot">
                  <span class="${s.state === "running" ? "st-run" : "st-stop"}">${s.state}</span>
                  <span class="muted">${s.mem.replace(/^running\s*/, "")}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      `;

      drawReactor();
      $("syncBtn").onclick = () => {
        state.downBps = Math.floor(140 + Math.random() * 240);
        state.upBps = Math.floor(90 + Math.random() * 180);
        renderView("core");
        toast("Telemetry synced");
      };
      $("launcherBtn").onclick = () => toast("Flame Launcher triggered");
    } else if (tab === "tunnels") {
      bh.innerHTML = `<div><div class="bay-title">SSH Accounts</div><div class="bay-sub">Manage SSH &amp; Dropbear users</div></div>`;
      v.innerHTML = `<div class="card table-wrap"><table><thead><tr><th>User</th><th>Pass</th><th>Expiry</th><th>Limit</th><th>Status</th></tr></thead><tbody>${state.sshUsers.map((u) => `<tr><td>${u.user}</td><td class="mono">${u.pass}</td><td class="mono">${u.expiry}</td><td>${u.limit}</td><td>${u.status}</td></tr>`).join("")}</tbody></table></div>`;
    } else if (tab === "xray") {
      bh.innerHTML = `<div><div class="bay-title">Xray Accounts</div><div class="bay-sub">VLESS / VMess / Trojan accounts</div></div>`;
      v.innerHTML = `<div class="card table-wrap"><table><thead><tr><th>Name</th><th>Protocol</th><th>UUID</th><th>Expiry</th></tr></thead><tbody>${state.xrayUsers.map((x) => `<tr><td>${x.name}</td><td>${x.proto}</td><td class="mono tiny">${x.uuid}</td><td class="mono">${x.expiry}</td></tr>`).join("")}</tbody></table></div>`;
    } else {
      bh.innerHTML = `<div><div class="bay-title">${tab.toUpperCase()}</div><div class="bay-sub">ISMAIL WEBPANEL module ready</div></div>`;
      v.innerHTML = `<div class="card"><p class="muted">Module <b>${tab}</b> is connected to ISMAIL WEBPANEL.</p></div>`;
    }
  }

  // Command palette
  const items = ["core", "tunnels", "xray", "engine", "telemetry", "forge", "admins", "signals", "audit"];
  $("btnPalette").onclick = () => {
    $("paletteWrap").hidden = false;
    $("paletteInput").value = "";
    $("paletteList").innerHTML = items.map((k) => `<li onclick="document.querySelector('[data-go=${k}]').click();document.getElementById('paletteWrap').hidden=true">${k}</li>`).join("");
    $("paletteInput").focus();
  };
  $("paletteWrap").onclick = (e) => {
    if (e.target === $("paletteWrap")) $("paletteWrap").hidden = true;
  };
  $("btnMe").onclick = () => {
    $("app").hidden = true;
    $("login").hidden = false;
  };

  // Embers & Sidebar Fire
  const eCan = $("embers"), eCtx = eCan.getContext("2d");
  const fCan = $("sidebarFire"), fCtx = fCan.getContext("2d");

  function resize() {
    eCan.width = window.innerWidth;
    eCan.height = window.innerHeight;
    fCan.width = 268;
    fCan.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const sparks = Array.from({ length: 35 }, () => ({
    x: Math.random() * eCan.width,
    y: Math.random() * eCan.height,
    r: Math.random() * 2 + 0.6,
    vy: -(Math.random() * 0.8 + 0.25),
    a: Math.random() * 0.65 + 0.2
  }));

  const tongues = Array.from({ length: 70 }, () => ({
    x: Math.random() * 268,
    y: fCan.height + Math.random() * 140,
    r: Math.random() * 22 + 10,
    vy: -(Math.random() * 2.6 + 1.4),
    life: Math.random()
  }));

  function loop() {
    eCtx.clearRect(0, 0, eCan.width, eCan.height);
    for (const s of sparks) {
      s.y += s.vy;
      if (s.y < -10) { s.y = eCan.height + 10; s.x = Math.random() * eCan.width; }
      eCtx.beginPath();
      eCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      eCtx.fillStyle = `rgba(255, 130, 20, ${s.a})`;
      eCtx.fill();
    }

    fCtx.clearRect(0, 0, fCan.width, fCan.height);
    fCtx.globalCompositeOperation = "lighter";
    for (const t of tongues) {
      t.y += t.vy;
      t.x += Math.sin(t.y * 0.03) * 0.8;
      t.life -= 0.008;
      if (t.life <= 0 || t.y < fCan.height * 0.22) {
        t.x = Math.random() * fCan.width;
        t.y = fCan.height + 12;
        t.life = 1;
      }
      const g = fCtx.createRadialGradient(t.x, t.y, 1, t.x, t.y, t.r);
      g.addColorStop(0, `rgba(255, 220, 70, ${t.life * 0.45})`);
      g.addColorStop(0.55, `rgba(255, 85, 0, ${t.life * 0.28})`);
      g.addColorStop(1, "rgba(255, 20, 0, 0)");
      fCtx.fillStyle = g;
      fCtx.beginPath();
      fCtx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.globalCompositeOperation = "source-over";
    requestAnimationFrame(loop);
  }
  loop();
})();
