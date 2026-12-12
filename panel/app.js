(() => {
  const API_CONFIG = {
    enabled: false,
    baseUrl: ""
  };

  async function apiCall(path, method = "GET", body = null) {
    if (!API_CONFIG.enabled || !API_CONFIG.baseUrl) return null;
    try {
      const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  const ICONS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    core: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ssh: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#55f2d2" stroke-width="2"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    vps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
    admins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    power: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v9"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    qrGrid: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
  };

  if (!document.getElementById("ismail-extra-styles")) {
    const st = document.createElement("style");
    st.id = "ismail-extra-styles";
    st.textContent = `
      .ip-limit-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .ip-limit-box{background:#0a1221;border:1px solid rgba(85,242,210,.22);border-radius:12px;padding:10px 12px}
      .ip-limit-box small{display:block;font:700 9px var(--font-mono);color:var(--cyan);letter-spacing:1px}
      .ip-limit-box b{display:block;font-size:14px;margin-top:3px;color:var(--text)}
      .ip-limit-box span{display:block;font-size:11px;color:var(--muted);margin-top:2px}
      .ip-acct-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .ip-step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
      .ip-stepper{display:flex;align-items:center;justify-content:space-between;background:#0a1221;border:1px solid var(--line);border-radius:10px;padding:6px;margin-top:6px}
      .ip-stepper button{width:26px;height:26px;border:0;border-radius:7px;background:#18243a;color:var(--cyan);font-weight:800}
      .ip-kv{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);gap:10px}
      .ip-kv:last-child{border-bottom:0}
      .ip-uri-item{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px}
      .ip-uri-btns{display:flex;gap:6px;flex-shrink:0}
      .ip-ok{color:var(--cyan);font:700 10px var(--font-mono)}
      .ip-off{color:#ff8b9e;font:700 10px var(--font-mono)}
      .ip-svc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
      .service-card{padding:15px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;min-height:112px}
      .ip-graph{width:100%;height:126px;display:block;border-radius:12px;background:#080f1c;border:1px solid var(--line)}
      @media(max-width:900px){.ip-svc-grid{grid-template-columns:repeat(2,1fr)}}
      @media(max-width:760px){.ip-limit-grid,.ip-acct-grid{grid-template-columns:1fr 1fr}.ip-step-grid{grid-template-columns:1fr}}
    `;
    document.head.appendChild(st);
  }

  document.querySelectorAll("[data-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.i] || ""));
  document.querySelectorAll("[data-nav-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.navI] || ""));

  const state = {
    tab: "core",
    liveAuto: true,
    xrayProto: "VLESS",
    sshSearch: "",
    xraySearch: "",
    logFilter: "ALL",
    cpu: 18,
    loadText: "0.38 · 0.25 · 0.12",
    memPct: 24,
    memText: "922.40 MB / 3.82 GB",
    storagePct: 5,
    storageText: "4.30 GB / 78.16 GB",
    downBps: 640,
    upBps: 395,
    totalGb: "92.80 GB",
    sslDays: 89,
    vpsIp: "172.104.189.194",
    vpsOs: "Ubuntu 24.04.5 LTS",
    vpsUptime: "up 7d 14h 10m",
    wavePts: [18, 26, 21, 33, 28, 23, 37, 43, 29, 24, 31, 35, 25, 20, 27, 22],
    settings: {
      title: "iSMaiL Web Panel",
      owner: "ISMAIL BUGTI",
      host: "mr.ismailbugti.ggff.net",
      wsPath: "/ismail",
      banner: "ISMAIL BUGTI · iSMaiL Web Panel NETWORK",
      tgToken: "",
      tgChatId: "",
      tgNotifyLogin: true,
      tgNotifyQuota: true
    },
    admins: [{ name: "ISMAIL BUGTI", role: "OWNER", status: "active" }],
    services: [
      { id: "haproxy", name: "HAProxy Edge", desc: "80 / 443 Router", mem: "43.6 MB", state: "running" },
      { id: "nginx", name: "Nginx TLS", desc: "HTTPS & Proxy", mem: "39.2 MB", state: "running" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Ports 109 / 143", mem: "1.2 MB", state: "running" },
      { id: "wsproxy", name: "WS-Proxy", desc: "WebSocket 101 Bridge", mem: "15.3 MB", state: "running" },
      { id: "xray", name: "Xray Core", desc: "VLESS · VMess · Trojan", mem: "41.8 MB", state: "running" },
      { id: "guard", name: "Quota Guard", desc: "GB & IP Limit Enforcer", mem: "16.7 MB", state: "running" },
      { id: "tgbot", name: "Telegram Bot", desc: "Alerts & Control", mem: "-", state: "stopped" },
      { id: "webpanel", name: "iSMaiL Web Panel", desc: "ISMAIL BUGTI UI", mem: "35.5 MB", state: "running" }
    ],
    sshUsers: [],
    xrayUsers: [],
    logs: [
      "[CORE] iSMaiL Web Panel (ISMAIL BUGTI) ready",
      "[SSH] SSH GB & IP limit engine online",
      "[XRAY] Xray GB & IP limit engine online"
    ]
  };

  const $ = (id) => document.getElementById(id);

  function addLog(msg) {
    const t = new Date().toTimeString().split(" ")[0];
    state.logs.unshift(`[${t}] ${msg}`);
    if (state.logs.length > 80) state.logs.pop();
  }

  function toast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    $("toasts").appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function copyText(txt, label = "Copied") {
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
  window.copyText = copyText;

  function calcExpiry(days) {
    return new Date(Date.now() + Number(days) * 86400000).toISOString().slice(0, 10);
  }

  function getSubLink(type, key) {
    return `${window.location.origin}${window.location.pathname}#sub/${type}/${encodeURIComponent(key)}`;
  }

  function getUsage(usedGb, limitGb) {
    const used = Number(usedGb || 0);
    if (!limitGb || limitGb <= 0) {
      return { usedText: `${used.toFixed(2)} GB`, remText: "Unlimited", totalText: "∞ GB", pct: 15 };
    }
    const rem = Math.max(0, limitGb - used);
    return {
      usedText: `${used.toFixed(2)} GB`,
      remText: `${rem.toFixed(2)} GB`,
      totalText: `${limitGb} GB`,
      pct: Math.min(100, Math.round((used / limitGb) * 100))
    };
  }

  function getSshPayload() {
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = state.settings.wsPath || "/ismail";
    return `GET ${path} HTTP/1.1[crlf]Host: ${host}[crlf]Upgrade: websocket[crlf]Connection: Upgrade[crlf][crlf]`;
  }

  function buildXrayConfigs(x) {
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = x.wsPath || `/ismail-${x.proto.toLowerCase()}`;
    const encPath = encodeURIComponent(path);
    const tag = encodeURIComponent(`${x.name}-${x.proto}`);

    if (x.proto === "TROJAN") {
      return [
        { label: "Trojan WS Mux TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-Mux` },
        { label: "Trojan WS TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-TLS` },
        { label: "Trojan WS HTTP (80)", uri: `trojan://${x.uuid}@${host}:80?security=none&type=ws&host=${host}&path=${encPath}#${tag}-WS80` },
        { label: "Trojan XHTTP TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=xhttp&host=${host}&sni=${host}&path=${encPath}#${tag}-XHTTP` },
        { label: "Trojan gRPC TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=grpc&serviceName=ismail-grpc&sni=${host}#${tag}-gRPC` }
      ];
    }
    if (x.proto === "VMESS") {
      const mk = (ps, port, tls, net, pth) => "vmess://" + btoa(JSON.stringify({
        v: "2", ps, add: host, port: String(port), id: x.uuid, aid: "0", scy: "auto", net, type: "none", host, path: pth, tls, sni: tls ? host : ""
      }));
      return [
        { label: "VMess WS Mux TLS (443)", uri: mk(`${x.name}-Mux`, 443, "tls", "ws", path) },
        { label: "VMess WS TLS (443)", uri: mk(`${x.name}-TLS`, 443, "tls", "ws", path) },
        { label: "VMess WS HTTP (80)", uri: mk(`${x.name}-WS80`, 80, "", "ws", path) },
        { label: "VMess XHTTP TLS (443)", uri: mk(`${x.name}-XHTTP`, 443, "tls", "xhttp", path) },
        { label: "VMess gRPC TLS (443)", uri: mk(`${x.name}-gRPC`, 443, "tls", "grpc", "ismail-grpc") }
      ];
    }
    return [
      { label: "VLESS WS Mux TLS (443)", uri: `vless://${x.uuid}@${host}:443?encryption=none&security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-Mux` },
      { label: "VLESS WS TLS (443)", uri: `vless://${x.uuid}@${host}:443?encryption=none&security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-TLS` },
      { label: "VLESS WS HTTP (80)", uri: `vless://${x.uuid}@${host}:80?encryption=none&security=none&type=ws&host=${host}&path=${encPath}#${tag}-WS80` },
      { label: "VLESS XHTTP TLS (443)", uri: `vless://${x.uuid}@${host}:443?encryption=none&security=tls&type=xhttp&host=${host}&sni=${host}&path=${encPath}#${tag}-XHTTP` },
      { label: "VLESS gRPC TLS (443)", uri: `vless://${x.uuid}@${host}:443?encryption=none&security=tls&type=grpc&serviceName=ismail-grpc&sni=${host}#${tag}-gRPC` }
    ];
  }

  function makeQrSvg(text) {
    const n = 21;
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const rects = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const finder = (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
        let on = false;
        if (finder) {
          const rr = r >= n - 7 ? r - (n - 7) : r;
          const cc = c >= n - 7 ? c - (n - 7) : c;
          on = rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4);
        } else {
          on = (((h >>> ((r * n + c) % 24)) ^ (r * 13 + c * 19)) & 1) === 1;
        }
        if (on) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#080b16"/>`);
      }
    }
    return `<svg viewBox="0 0 ${n} ${n}" width="150" height="150" shape-rendering="crispEdges">${rects.join("")}</svg>`;
  }

  function renderSubscriptionPage() {
    const match = (window.location.hash || "").match(/^#sub\/(ssh|xray)\/(.+)$/);
    const subEl = $("subView");
    if (!match) {
      subEl.hidden = true;
      return false;
    }
    const type = match[1];
    const key = decodeURIComponent(match[2]);
    const acc = type === "ssh"
      ? state.sshUsers.find((u) => u.user === key)
      : state.xrayUsers.find((x) => x.name === key || x.uuid === key);

    $("login").hidden = true;
    $("app").hidden = true;
    subEl.hidden = false;

    if (!acc) {
      subEl.innerHTML = `
        <div class="panel-card" style="max-width:440px;margin:40px auto">
          <div class="kicker">${state.settings.title} · ${state.settings.owner}</div>
          <h3>Account Not Found</h3>
          <p class="tiny muted">No account matching "${key}" in current session.</p>
          <button class="btn btn-primary" type="button" onclick="window.location.hash='';location.reload()">Back to Panel</button>
        </div>
      `;
      return true;
    }

    const name = type === "ssh" ? acc.user : acc.name;
    const ipCap = type === "ssh" ? acc.limit : acc.userLimit;
    const st = getUsage(acc.usedGb, acc.limitGb);
    const subUrl = getSubLink(type, name);

    subEl.innerHTML = `
      <div class="panel-card" style="max-width:440px;margin:40px auto;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="kicker">${state.settings.title} · SUBSCRIPTION</div>
            <h3 style="margin:0">${name}</h3>
          </div>
          <span class="${acc.status === "ACTIVE" ? "ip-ok" : "ip-off"}">${acc.status}</span>
        </div>
        <div class="ip-limit-grid">
          <div class="ip-limit-box"><small>GB QUOTA LIMIT</small><b>${st.totalText}</b><span>Used ${st.usedText} · Left ${st.remText}</span></div>
          <div class="ip-limit-box"><small>IP LIMIT</small><b>${ipCap === 0 ? "Unlimited IP" : `${ipCap} IP Max`}</b><span>Active: ${acc.liveUsers || 1} IP</span></div>
        </div>
        <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>
        <div class="ip-payload">${subUrl}</div>
        <div style="display:flex;gap:8px">
          <button class="btn" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">Copy Link</button>
          <button class="btn btn-primary" style="flex:1" type="button" onclick="window.location.hash='';location.reload()">Open Panel</button>
        </div>
      </div>
    `;
    return true;
  }

  window.addEventListener("hashchange", renderSubscriptionPage);

  function syncLiveBadge() {
    const lbl = $("liveLabel");
    if (lbl) lbl.textContent = state.liveAuto ? "LIVE STREAM" : "PAUSED";
  }

  $("btnLiveToggle").onclick = () => {
    state.liveAuto = !state.liveAuto;
    syncLiveBadge();
    addLog(state.liveAuto ? "Live stream enabled" : "Live stream paused");
    toast(state.liveAuto ? "Live stream running" : "Live stream paused");
  };

  setInterval(() => {
    $("hudClock").textContent = new Date().toTimeString().split(" ")[0];
  }, 1000);

  setInterval(async () => {
    if (!state.liveAuto || $("app").hidden) return;
    const remote = await apiCall("/stats");
    if (remote && typeof remote.cpu === "number") {
      state.cpu = remote.cpu;
    } else {
      state.cpu = Math.max(6, Math.min(46, state.cpu + Math.floor(Math.random() * 5) - 2));
      state.memPct = Math.max(14, Math.min(44, state.memPct + Math.floor(Math.random() * 3) - 1));
      state.downBps = Math.floor(240 + Math.random() * 620);
      state.upBps = Math.floor(150 + Math.random() * 390);
    }
    state.wavePts.push(Math.max(8, Math.min(48, Math.round((state.downBps + state.upBps) / 24))));
    if (state.wavePts.length > 20) state.wavePts.shift();

    let inc = 0;
    state.sshUsers.forEach((u) => {
      if (u.status === "ACTIVE" && Math.random() > 0.65) {
        u.usedGb = Number((u.usedGb + 0.01).toFixed(2));
        inc += 0.01;
        if (u.limitGb > 0 && u.usedGb >= u.limitGb) {
          u.status = "EXPIRED";
          addLog(`SSH "${u.user}" reached GB limit (${u.limitGb} GB)`);
        }
      }
    });
    state.xrayUsers.forEach((x) => {
      if (x.status === "ACTIVE" && Math.random() > 0.65) {
        x.usedGb = Number((x.usedGb + 0.02).toFixed(2));
        inc += 0.02;
        if (x.limitGb > 0 && x.usedGb >= x.limitGb) {
          x.status = "EXPIRED";
          addLog(`Xray "${x.name}" reached GB limit (${x.limitGb} GB)`);
        }
      }
    });
    if (inc > 0) {
      state.totalGb = (Number(state.totalGb.split(" ")[0]) + inc).toFixed(2) + " GB";
    }

    if (state.tab === "core" && !document.activeElement.closest("#sheetWrap, #paletteWrap")) {
      renderView("core");
    }
  }, 2000);

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const u = (fd.get("username") || "").trim();
    const p = (fd.get("password") || "").trim();
    if (!u || !p) {
      $("loginErr").textContent = "Please enter username and password.";
      return;
    }
    await apiCall("/login", "POST", { username: u, password: p });
    $("meName").textContent = u;
    $("meAv").textContent = u[0].toUpperCase();
    $("login").hidden = true;
    $("app").hidden = false;
    syncLiveBadge();
    addLog(`Signed in to iSMaiL Web Panel as "${u}"`);
    renderView("core");
    toast(`Welcome to iSMaiL Web Panel, ${u}`);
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

  window.switchTab = (go) => {
    document.querySelectorAll(".sb-item").forEach((b) => b.classList.toggle("on", b.dataset.go === go));
    renderView(go);
  };

  document.querySelectorAll(".sb-item").forEach((btn) => {
    btn.onclick = () => {
      closeDrawer();
      switchTab(btn.dataset.go);
    };
  });

  function openModal(html) {
    $("sheet").innerHTML = html;
    $("sheetWrap").hidden = false;
    $("sheet").scrollTop = 0;
  }
  function closeModal() {
    $("sheetWrap").hidden = true;
  }
  window.closeModal = closeModal;
  $("sheetWrap").onclick = (e) => {
    if (e.target === $("sheetWrap")) closeModal();
  };

  window.openSubModal = (type, key) => {
    const subUrl = getSubLink(type, key);
    const acc = type === "ssh"
      ? state.sshUsers.find((u) => u.user === key)
      : state.xrayUsers.find((x) => x.name === key);
    const ipCap = acc ? (type === "ssh" ? acc.limit : acc.userLimit) : 0;
    const st = acc ? getUsage(acc.usedGb, acc.limitGb) : { usedText: "0.00 GB", remText: "0.00 GB", totalText: "0 GB", pct: 0 };

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="kicker">${state.settings.title} · SUBSCRIPTION</div>
          <h3 style="margin:0">${key} (${type.toUpperCase()})</h3>
        </div>
        <button class="icon-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div class="ip-limit-grid" style="margin:12px 0">
        <div class="ip-limit-box"><small>GB QUOTA</small><b>${st.totalText}</b><span>Used ${st.usedText} · Left ${st.remText}</span></div>
        <div class="ip-limit-box"><small>IP LIMIT</small><b>${ipCap === 0 ? "Unlimited IP" : `${ipCap} IP Max`}</b><span>Active: ${(acc && acc.liveUsers) || 1} IP</span></div>
      </div>
      <div class="ip-payload">${subUrl}</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.copy} Copy</button>
        <button class="btn btn-primary" style="flex:1" type="button" onclick="closeModal();window.location.hash='#sub/${type}/${encodeURIComponent(key)}';renderSubscriptionPage()">Open Page</button>
      </div>
    `);
  };

  window.resetSshQuota = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.usedGb = 0;
    if (u.status === "EXPIRED") u.status = "ACTIVE";
    addLog(`Reset GB quota for SSH "${u.user}"`);
    renderView("tunnels");
    toast(`${u.user} GB quota reset`);
  };

  window.addSshGb = (idx, addGb = 50) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.limitGb = Number(u.limitGb || 0) + addGb;
    if (u.status === "EXPIRED") u.status = "ACTIVE";
    addLog(`Added +${addGb} GB limit to SSH "${u.user}" (Total ${u.limitGb} GB)`);
    renderView("tunnels");
    toast(`${u.user} GB limit -> ${u.limitGb} GB`);
  };

  window.cycleSshIpLimit = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.limit = (Number(u.limit || 0) + 1) % 8;
    addLog(`Updated IP limit for SSH "${u.user}" -> ${u.limit === 0 ? "Unlimited" : u.limit + " IP"}`);
    renderView("tunnels");
    toast(`${u.user} IP limit: ${u.limit === 0 ? "Unlimited" : u.limit + " IP"}`);
  };

  window.renewSshDays = (idx, days = 30) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.days += days;
    u.expiry = calcExpiry(u.days);
    addLog(`Extended SSH "${u.user}" +${days}d`);
    renderView("tunnels");
    toast(`${u.user} +${days} days`);
  };

  window.openSshInfo = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = state.settings.wsPath || "/ismail";
    const payload = getSshPayload();
    const st = getUsage(u.usedGb, u.limitGb);
    const ipText = u.limit === 0 ? "Unlimited IP" : `${u.liveUsers || 1} / ${u.limit} IP`;
    const fullText = [
      `${state.settings.title} (${state.settings.owner})`,
      `USER: ${u.user} | PASS: ${u.pass}`,
      `HOST: ${host} | EXP: ${u.expiry} (${u.days}d)`,
      `GB LIMIT: ${st.totalText} | USED: ${st.usedText} | LEFT: ${st.remText}`,
      `IP LIMIT: ${ipText}`,
      `PORTS: Direct 22,109,143 · SSL 443 · WS 80/443 (${path})`,
      `PAYLOAD: ${payload}`
    ].join("\n");

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="kicker">${state.settings.title} · SSH CREDENTIALS</div>
          <h3 style="margin:0">${u.user}</h3>
        </div>
        <button class="icon-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div style="margin-top:10px">
        <div class="ip-kv"><span class="ip-kv-k">USERNAME</span><b>${u.user}</b></div>
        <div class="ip-kv"><span class="ip-kv-k">PASSWORD</span><b>${u.pass}</b></div>
        <div class="ip-kv"><span class="ip-kv-k">HOST</span><span class="mono tiny">${host}</span></div>
        <div class="ip-kv"><span class="ip-kv-k">EXPIRY</span><span>${u.expiry} (${u.days}d)</span></div>
        <div class="ip-kv"><span class="ip-kv-k">GB LIMIT / USED</span><span>${st.totalText} · ${st.usedText} used (${st.remText} left)</span></div>
        <div class="ip-kv"><span class="ip-kv-k">IP LIMIT</span><b>${ipText}</b></div>
      </div>
      <div class="kicker" style="margin-top:12px">CUSTOM PAYLOAD</div>
      <div class="ip-payload">${payload}</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn" style="flex:1" type="button" onclick="copyText(${JSON.stringify(payload)},'Payload')">Copy Payload</button>
        <button class="btn btn-primary" style="flex:1" type="button" onclick="copyText(${JSON.stringify(fullText)},'Account Details')">Copy All</button>
      </div>
    `);
  };

  window.openSshModal = (editIdx = null) => {
    const existing = editIdx !== null ? state.sshUsers[editIdx] : null;
    let days = existing ? existing.days : 30;
    let gb = existing ? existing.limitGb : 100;
    let limit = existing ? existing.limit : 2;
    let userVal = existing ? existing.user : "";
    let passVal = existing ? existing.pass : "";

    function draw() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="kicker">${state.settings.title} · SSH PROVISIONER</div>
            <h3 style="margin:0">${existing ? "Edit SSH User" : "New SSH User"}</h3>
          </div>
          <button class="icon-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>
        <label class="field"><span>USERNAME</span><input id="sshU" value="${userVal}" placeholder="e.g. ismail01" /></label>
        <label class="field"><span>PASSWORD</span><input id="sshP" value="${passVal}" placeholder="e.g. pass123" /></label>
        <div class="ip-step-grid">
          <div class="ip-step-box"><span class="ip-mini-lbl">EXPIRY DAYS</span><div class="ip-stepper"><button type="button" data-s="days:-1">−</button><b>${days}d</b><button type="button" data-s="days:1">+</button></div></div>
          <div class="ip-step-box"><span class="ip-mini-lbl">GB LIMIT (0=∞)</span><div class="ip-stepper"><button type="button" data-s="gb:-10">−</button><b>${gb === 0 ? "∞" : gb + "G"}</b><button type="button" data-s="gb:10">+</button></div></div>
          <div class="ip-step-box"><span class="ip-mini-lbl">IP LIMIT (0=∞)</span><div class="ip-stepper"><button type="button" data-s="ip:-1">−</button><b>${limit === 0 ? "∞" : limit + "IP"}</b><button type="button" data-s="ip:1">+</button></div></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn btn-primary" style="flex:1" type="button" id="saveSshBtn">${existing ? "Save" : "Create"}</button>
        </div>
      `);

      $("sheet").querySelectorAll("[data-s]").forEach((b) => {
        b.onclick = () => {
          userVal = $("sshU").value;
          passVal = $("sshP").value;
          const [k, d] = b.dataset.s.split(":");
          const v = Number(d);
          if (k === "days") days = Math.max(1, days + v);
          if (k === "gb") gb = Math.max(0, gb + v);
          if (k === "ip") limit = Math.max(0, limit + v);
          draw();
        };
      });

      $("saveSshBtn").onclick = async () => {
        const user = $("sshU").value.trim();
        const pass = $("sshP").value.trim();
        if (!user || !pass) return toast("Username & password required");
        if (existing) {
          Object.assign(existing, { user, pass, days, expiry: calcExpiry(days), limitGb: gb, limit });
          await apiCall(`/ssh/${encodeURIComponent(user)}`, "PUT", existing);
          addLog(`Updated SSH "${user}" (GB: ${gb === 0 ? "∞" : gb + "GB"}, IP: ${limit === 0 ? "∞" : limit})`);
          closeModal();
          renderView("tunnels");
          toast("SSH account updated");
        } else {
          const item = {
            user, pass,
            owner: $("meName").textContent || "ismail",
            days, expiry: calcExpiry(days),
            usedGb: 0, limitGb: gb, limit,
            liveUsers: 1, status: "ACTIVE"
          };
          state.sshUsers.unshift(item);
          await apiCall("/ssh", "POST", item);
          addLog(`Created SSH "${user}" (GB: ${gb === 0 ? "∞" : gb + "GB"}, IP: ${limit === 0 ? "∞" : limit})`);
          renderView("tunnels");
          openSshInfo(0);
          toast("SSH account created");
        }
      };
    }
    draw();
  };

  window.toggleSshUser = async (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.status = u.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
    await apiCall(`/ssh/${encodeURIComponent(u.user)}/toggle`, "POST", { status: u.status });
    addLog(`SSH "${u.user}" -> ${u.status}`);
    renderView("tunnels");
    toast(`${u.user}: ${u.status}`);
  };

  window.deleteSshUser = async (idx) => {
    const removed = state.sshUsers[idx];
    if (removed) await apiCall(`/ssh/${encodeURIComponent(removed.user)}`, "DELETE");
    state.sshUsers.splice(idx, 1);
    addLog(`Deleted SSH "${removed ? removed.user : idx}"`);
    renderView("tunnels");
    toast("SSH account deleted");
  };

  window.addXrayGb = (idx, addGb = 50) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.limitGb = Number(x.limitGb || 0) + addGb;
    if (x.status === "EXPIRED") x.status = "ACTIVE";
    addLog(`Added +${addGb} GB limit to Xray "${x.name}" (Total ${x.limitGb} GB)`);
    renderView("xray");
    toast(`${x.name} GB limit -> ${x.limitGb} GB`);
  };

  window.cycleXrayIpLimit = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.userLimit = (Number(x.userLimit || 0) + 1) % 8;
    addLog(`Updated IP limit for Xray "${x.name}" -> ${x.userLimit === 0 ? "Unlimited" : x.userLimit + " IP"}`);
    renderView("xray");
    toast(`${x.name} IP limit: ${x.userLimit === 0 ? "Unlimited" : x.userLimit + " IP"}`);
  };

  window.rotateXrayUuid = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.uuid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(16)}-7a19-4f82-8e33-445566778899`;
    addLog(`Rotated UUID for "${x.name}"`);
    renderView("xray");
    openXrayQr(idx, 0);
    toast("UUID rotated");
  };

  window.openXrayQr = (idx, linkIdx = 0) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    const cfgs = buildXrayConfigs(x);
    const active = cfgs[linkIdx] || cfgs[0];
    const subUrl = getSubLink("xray", x.name);

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="kicker">${state.settings.title} · XRAY LINKS &amp; QR</div>
          <h3 style="margin:0">${x.name} · ${x.proto}</h3>
        </div>
        <button class="icon-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div class="ip-qr-box">${makeQrSvg(active.uri)}</div>
      <div class="tiny mono" style="text-align:center;color:var(--cyan)">${active.label}</div>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn sm" style="flex:1" type="button" onclick="copyText('${subUrl}','Sub Link')">${ICONS.link} Sub Link</button>
        <button class="btn sm" style="flex:1" type="button" onclick="rotateXrayUuid(${idx})">${ICONS.refresh} New UUID</button>
      </div>
      ${cfgs.map((c, i) => `
        <div class="ip-uri-item">
          <div style="min-width:0;flex:1">
            <div style="font-size:12px;font-weight:700">${c.label}</div>
            <div class="mono tiny muted" style="overflow:hidden;text-overflow:ellipsis">${c.uri}</div>
          </div>
          <div class="ip-uri-btns">
            <button class="ip-sq-btn" type="button" onclick="openXrayQr(${idx},${i})">${ICONS.qrGrid}</button>
            <button class="ip-sq-btn" type="button" onclick="copyText('${c.uri}','Config URI')">${ICONS.copy}</button>
          </div>
        </div>
      `).join("")}
      <button class="btn btn-primary" style="width:100%;margin-top:10px" type="button" onclick="copyText(${JSON.stringify(cfgs.map((c) => c.uri).join("\n"))},'All 5 URIs')">Copy All 5 Links</button>
    `);
  };

  window.openXrayModal = (editIdx = null) => {
    const existing = editIdx !== null ? state.xrayUsers[editIdx] : null;
    let nameVal = existing ? existing.name : "";
    let proto = existing ? existing.proto : state.xrayProto;
    let days = existing ? existing.days : 30;
    let gb = existing ? existing.limitGb : 100;
    let userLimit = existing ? existing.userLimit : 2;
    const uuid = existing ? existing.uuid : (crypto.randomUUID ? crypto.randomUUID() : "8b51f39d-2c4a-48e1-9a77-112233445566");

    function draw() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="kicker">${state.settings.title} · XRAY PROVISIONER</div>
            <h3 style="margin:0">${existing ? "Edit Client" : "New Client"} (${proto})</h3>
          </div>
          <button class="icon-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <label class="field"><span>NAME</span><input id="xrN" value="${nameVal}" placeholder="e.g. node01" /></label>
          <label class="field">
            <span>PROTOCOL</span>
            <select id="xrP">
              <option value="VLESS" ${proto === "VLESS" ? "selected" : ""}>VLESS</option>
              <option value="VMESS" ${proto === "VMESS" ? "selected" : ""}>VMESS</option>
              <option value="TROJAN" ${proto === "TROJAN" ? "selected" : ""}>TROJAN</option>
            </select>
          </label>
        </div>
        <div class="ip-step-grid">
          <div class="ip-step-box"><span class="ip-mini-lbl">EXPIRY DAYS</span><div class="ip-stepper"><button type="button" data-x="days:-1">−</button><b>${days}d</b><button type="button" data-x="days:1">+</button></div></div>
          <div class="ip-step-box"><span class="ip-mini-lbl">GB LIMIT (0=∞)</span><div class="ip-stepper"><button type="button" data-x="gb:-10">−</button><b>${gb === 0 ? "∞" : gb + "G"}</b><button type="button" data-x="gb:10">+</button></div></div>
          <div class="ip-step-box"><span class="ip-mini-lbl">IP LIMIT (0=∞)</span><div class="ip-stepper"><button type="button" data-x="ip:-1">−</button><b>${userLimit === 0 ? "∞" : userLimit + "IP"}</b><button type="button" data-x="ip:1">+</button></div></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn btn-primary" style="flex:1" type="button" id="saveXrBtn">${existing ? "Save" : "Create"}</button>
        </div>
      `);

      $("xrP").onchange = (e) => {
        nameVal = $("xrN").value;
        proto = e.target.value;
        draw();
      };

      $("sheet").querySelectorAll("[data-x]").forEach((b) => {
        b.onclick = () => {
          nameVal = $("xrN").value;
          const [k, d] = b.dataset.x.split(":");
          const v = Number(d);
          if (k === "days") days = Math.max(1, days + v);
          if (k === "gb") gb = Math.max(0, gb + v);
          if (k === "ip") userLimit = Math.max(0, userLimit + v);
          draw();
        };
      });

      $("saveXrBtn").onclick = async () => {
        const name = $("xrN").value.trim();
        if (!name) return toast("Client name required");
        if (existing) {
          Object.assign(existing, { name, proto, wsPath: `/ismail-${proto.toLowerCase()}`, days, expiry: calcExpiry(days), limitGb: gb, userLimit });
          await apiCall(`/xray/${encodeURIComponent(name)}`, "PUT", existing);
          addLog(`Updated Xray "${name}" (GB: ${gb === 0 ? "∞" : gb + "GB"}, IP: ${userLimit === 0 ? "∞" : userLimit})`);
          closeModal();
          renderView("xray");
          toast("Xray client updated");
        } else {
          state.xrayProto = proto;
          const item = {
            name, proto, uuid,
            wsPath: `/ismail-${proto.toLowerCase()}`,
            days, expiry: calcExpiry(days),
            usedGb: 0, limitGb: gb, userLimit,
            liveUsers: 1, status: "ACTIVE"
          };
          state.xrayUsers.unshift(item);
          await apiCall("/xray", "POST", item);
          addLog(`Created Xray "${name}" (${proto}, GB: ${gb === 0 ? "∞" : gb + "GB"}, IP: ${userLimit === 0 ? "∞" : userLimit})`);
          renderView("xray");
          openXrayQr(0, 0);
          toast("Xray client created");
        }
      };
    }
    draw();
  };

  window.toggleXrayUser = async (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.status = x.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
    await apiCall(`/xray/${encodeURIComponent(x.name)}/toggle`, "POST", { status: x.status });
    addLog(`Xray "${x.name}" -> ${x.status}`);
    renderView("xray");
    toast(`${x.name}: ${x.status}`);
  };

  window.deleteXrayUser = async (idx) => {
    const removed = state.xrayUsers[idx];
    if (removed) await apiCall(`/xray/${encodeURIComponent(removed.name)}`, "DELETE");
    state.xrayUsers.splice(idx, 1);
    addLog(`Deleted Xray "${removed ? removed.name : idx}"`);
    renderView("xray");
    toast("Xray client deleted");
  };

  window.openServiceModal = (id) => {
    const s = state.services.find((x) => x.id === id);
    if (!s) return;
    openModal(`
      <h3 style="margin:0">${s.name}</h3>
      <p class="tiny muted">${s.desc}</p>
      <div class="ip-payload">STATE: ${s.state.toUpperCase()} · MEM: ${s.mem}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
        <button class="btn btn-primary" type="button" onclick="setSvc('${s.id}','running')">Start</button>
        <button class="btn" type="button" onclick="setSvc('${s.id}','running')">Restart</button>
        <button class="btn danger" type="button" onclick="setSvc('${s.id}','stopped')">Stop</button>
        <button class="btn" type="button" onclick="toast('${s.name}: ${s.state}');closeModal()">Status</button>
      </div>
    `);
  };

  window.setSvc = async (id, next) => {
    const s = state.services.find((x) => x.id === id);
    if (!s) return;
    s.state = next;
    s.mem = next === "running" ? `${(12 + Math.random() * 28).toFixed(1)} MB` : "-";
    await apiCall(`/services/${encodeURIComponent(id)}`, "POST", { state: next });
    addLog(`Service "${s.name}" -> ${next}`);
    closeModal();
    renderView(state.tab);
    toast(`${s.name}: ${next}`);
  };

  window.restartAllSvc = async () => {
    state.services.forEach((s) => {
      s.state = "running";
      s.mem = `${(12 + Math.random() * 28).toFixed(1)} MB`;
    });
    await apiCall("/services/restart-all", "POST");
    addLog("Restarted all services");
    renderView("engine");
    toast("All services running");
  };

  window.openAdminModal = () => {
    openModal(`
      <div class="kicker">${state.settings.title} · ACCESS CONTROL</div>
      <h3 style="margin:0">Add Operator</h3>
      <label class="field"><span>USERNAME</span><input id="admN" placeholder="Operator name" /></label>
      <label class="field">
        <span>ROLE</span>
        <select id="admR"><option>OWNER</option><option>SUPER</option><option>RESELLER</option></select>
      </label>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" style="flex:1" type="button" id="addAdmBtn">Add</button>
      </div>
    `);
    $("addAdmBtn").onclick = () => {
      const name = $("admN").value.trim();
      const role = $("admR").value;
      if (!name) return toast("Username required");
      state.admins.push({ name, role, status: "active" });
      addLog(`Added operator "${name}"`);
      closeModal();
      renderView("admins");
      toast("Operator added");
    };
  };

  window.removeAdmin = (idx) => {
    if (state.admins.length <= 1) return toast("At least 1 operator required");
    const removed = state.admins[idx];
    state.admins.splice(idx, 1);
    addLog(`Removed operator "${removed.name}"`);
    renderView("admins");
    toast("Operator removed");
  };

  function drawGraph() {
    const can = $("flowCan");
    if (!can) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(240, Math.floor(can.getBoundingClientRect().width || 340));
    const h = 126;
    can.width = w * dpr;
    can.height = h * dpr;
    const ctx = can.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(148,163,184,0.12)";
    for (let y = 26; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const pts = state.wavePts;
    if (!pts.length) return;
    const step = w / Math.max(1, pts.length - 1);
    const coords = pts.map((v, i) => ({
      x: i * step,
      y: h - 14 - Math.min(1, Math.max(0.08, v / 50)) * (h - 28)
    }));

    const fill = ctx.createLinearGradient(0, 0, 0, h);
    fill.addColorStop(0, "rgba(85,242,210,0.24)");
    fill.addColorStop(1, "rgba(108,140,255,0.02)");
    ctx.beginPath();
    ctx.moveTo(coords[0].x, h);
    coords.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(coords[coords.length - 1].x, h);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    const line = ctx.createLinearGradient(0, 0, w, 0);
    line.addColorStop(0, "#55f2d2");
    line.addColorStop(0.55, "#6c8cff");
    line.addColorStop(1, "#ee78c8");
    ctx.beginPath();
    coords.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = line;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }

  function renderView(tab) {
    state.tab = tab;
    const bh = $("bayHead");
    const v = $("view");
    if ($("crumbCur")) $("crumbCur").textContent = tab.toUpperCase();
    const activeSvc = state.services.filter((s) => s.state === "running").length;

    if (tab === "core") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · ${state.settings.owner}</div>
          <div class="bay-title">Dashboard</div>
          <div class="bay-sub">Live telemetry, GB &amp; IP limits, bandwidth &amp; services</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" type="button" id="refreshStatsBtn">↻ Refresh</button>
          <button class="btn-launcher" type="button" onclick="switchTab('tunnels')">+ SSH Account</button>
        </div>
      `;

      v.innerHTML = `
        <section class="reactor-card">
          <div class="reactor-ring-wrap">
            <div class="reactor-center">
              <div class="reactor-pct">${state.cpu}<span>%</span></div>
              <div class="reactor-lbl">${state.settings.title}</div>
              <div class="tiny muted" style="margin-top:4px">${state.settings.owner}</div>
            </div>
          </div>

          <div class="metrics-grid">
            <div>
              <div class="m-head"><span><i class="m-dot red"></i>CPU LOAD</span><span>${state.cpu}%</span></div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${state.cpu}%"></div></div>
              <div class="m-sub">${state.loadText}</div>
            </div>
            <div>
              <div class="m-head"><span><i class="m-dot orange"></i>MEMORY</span><span>${state.memPct}%</span></div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${state.memPct}%"></div></div>
              <div class="m-sub">${state.memText}</div>
            </div>
            <div style="cursor:pointer" onclick="switchTab('tunnels')">
              <div class="m-head"><span><i class="m-dot yellow"></i>ACCOUNTS</span><span>${state.sshUsers.length + state.xrayUsers.length}</span></div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${Math.min(100, (state.sshUsers.length + state.xrayUsers.length) * 15)}%"></div></div>
              <div class="m-sub">SSH ${state.sshUsers.length} · Xray ${state.xrayUsers.length}</div>
            </div>
            <div style="cursor:pointer" onclick="switchTab('engine')">
              <div class="m-head"><span><i class="m-dot yellow"></i>SERVICES</span><span>${activeSvc}/${state.services.length}</span></div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${Math.round((activeSvc / state.services.length) * 100)}%"></div></div>
              <div class="m-sub">Total ${state.totalGb}</div>
            </div>
          </div>
        </section>

        <section class="ip-core-grid">
          <div class="ip-core-tile"><div class="ip-core-top">PANEL BRAND</div><div class="ip-core-big" style="font-size:20px">${state.settings.title}</div><div class="ip-core-sub">${state.settings.owner}</div></div>
          <div class="ip-core-tile"><div class="ip-core-top">HOST DOMAIN</div><div class="ip-core-big" style="font-size:17px">${state.settings.host}</div><div class="ip-core-sub">WS Path ${state.settings.wsPath}</div></div>
          <div class="ip-core-tile"><div class="ip-core-top">TRAFFIC</div><div class="ip-core-big" style="font-size:20px">${state.totalGb}</div><div class="ip-core-sub">↓ ${state.downBps} · ↑ ${state.upBps} B/s</div></div>
          <div class="ip-core-tile"><div class="ip-core-top">QUOTA GUARD</div><div class="ip-core-big" style="font-size:20px">GB &amp; IP</div><div class="ip-core-sub">Active Enforcement</div></div>
        </section>

        <section class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <div>
              <div class="kicker">LIVE FLOW</div>
              <b style="font-size:14px">Bandwidth Graph</b>
            </div>
            <span class="mono tiny" style="color:var(--cyan)">↓ ${state.downBps} B/s · ↑ ${state.upBps} B/s</span>
          </div>
          <canvas id="flowCan" class="ip-graph"></canvas>
        </section>

        <section class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div>
              <div class="kicker">DAEMONS</div>
              <b style="font-size:14px">Service Control</b>
            </div>
            <span class="tiny muted">Tap to manage</span>
          </div>
          <div class="ip-svc-grid">
            ${state.services.map((s) => `
              <div class="service-card" onclick="openServiceModal('${s.id}')">
                <div>
                  <div style="font-weight:700;font-size:13px">${s.name}</div>
                  <div class="tiny muted" style="margin-top:3px">${s.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
                  <span class="${s.state === "running" ? "ip-ok" : "ip-off"}">● ${s.state}</span>
                  <span class="mono tiny muted">${s.mem}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      `;

      drawGraph();
      $("refreshStatsBtn").onclick = () => {
        state.cpu = Math.floor(8 + Math.random() * 28);
        state.downBps = Math.floor(240 + Math.random() * 580);
        state.upBps = Math.floor(150 + Math.random() * 380);
        addLog("Refreshed live stats");
        renderView("core");
        toast("Stats refreshed");
      };
    } else if (tab === "tunnels") {
      const q = state.sshSearch.toLowerCase();
      const rows = state.sshUsers
        .map((u, idx) => ({ u, idx }))
        .filter(({ u }) => u.user.toLowerCase().includes(q) || (u.owner || "").toLowerCase().includes(q));

      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · SSH · GB &amp; IP LIMIT</div>
          <div class="bay-title">SSH Users</div>
          <div class="bay-sub">Direct (22, 109, 143) · SSL (443) · WS (80 / 443)</div>
        </div>
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="openSshModal()">+ Create SSH</button>
        </div>
      `;

      v.innerHTML = `
        <input class="ip-search" id="sshQ" type="search" placeholder="Search SSH user..." value="${state.sshSearch}" />
        ${rows.length === 0 ? `
          <div class="panel-card"><span class="tiny muted">No SSH users yet. Click "+ Create SSH" above to set GB Limit &amp; IP Limit.</span></div>
        ` : rows.map(({ u, idx }) => {
          const st = getUsage(u.usedGb, u.limitGb);
          const ipLabel = u.limit === 0 ? "Unlimited IP" : `${u.limit} IP Limit`;
          return `
            <div class="ip-acct-card">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="ip-hex">${u.user[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <b>${u.user}</b>
                    <span class="${u.status === "ACTIVE" ? "ip-ok" : "ip-off"}">${u.status}</span>
                  </div>
                  <div class="tiny muted">Exp ${u.expiry} (${u.days}d) · GB Limit: ${st.totalText} · ${ipLabel}</div>
                </div>
              </div>
              <div class="ip-limit-grid" style="margin:12px 0">
                <div class="ip-limit-box">
                  <small>GB QUOTA LIMIT</small>
                  <b>${st.totalText}</b>
                  <span>Used ${st.usedText} · Left ${st.remText}</span>
                </div>
                <div class="ip-limit-box">
                  <small>IP LIMIT</small>
                  <b>${ipLabel}</b>
                  <span>Active: ${u.liveUsers || 1} IP connected</span>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11px" class="mono muted">
                <span>USED ${st.usedText}</span>
                <span>LEFT ${st.remText}</span>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>
              <div class="ip-acct-grid" style="margin:12px 0">
                <div class="ip-mini-box"><small class="ip-mini-lbl">PASSWORD</small><b>${u.pass}</b></div>
                <div class="ip-mini-box"><small class="ip-mini-lbl">GB LIMIT</small><b>${st.totalText}</b></div>
                <div class="ip-mini-box"><small class="ip-mini-lbl">IP LIMIT</small><b>${u.limit === 0 ? "∞ IP" : u.limit + " IP"}</b></div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                <button class="btn btn-primary sm" style="flex:1" type="button" onclick="openSshInfo(${idx})">Info &amp; Payload</button>
                <button class="btn sm" type="button" onclick="addSshGb(${idx},50)">+50GB</button>
                <button class="btn sm" type="button" onclick="cycleSshIpLimit(${idx})">IP Limit</button>
                <button class="btn sm" type="button" onclick="resetSshQuota(${idx})">Reset GB</button>
                <button class="btn sm" type="button" onclick="renewSshDays(${idx},30)">+30d</button>
                <button class="btn sm" type="button" onclick="openSubModal('ssh','${u.user}')">Sub</button>
                <button class="ip-sq-btn" type="button" onclick="toggleSshUser(${idx})">${ICONS.power}</button>
                <button class="ip-sq-btn" type="button" onclick="openSshModal(${idx})">${ICONS.edit}</button>
                <button class="ip-sq-btn" style="color:#ff9ab4" type="button" onclick="deleteSshUser(${idx})">${ICONS.trash}</button>
              </div>
            </div>
          `;
        }).join("")}
      `;

      $("sshQ").oninput = (e) => {
        state.sshSearch = e.target.value;
        renderView("tunnels");
        const box = $("sshQ");
        if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
      };
    } else if (tab === "xray") {
      const q = state.xraySearch.toLowerCase();
      const rows = state.xrayUsers
        .map((x, idx) => ({ x, idx }))
        .filter(({ x }) => x.proto === state.xrayProto && x.name.toLowerCase().includes(q));

      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · XRAY CORE</div>
          <div class="bay-title">Xray Clients</div>
          <div class="bay-sub">VLESS · VMess · Trojan · GB &amp; IP Limit</div>
        </div>
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="openXrayModal()">+ New ${state.xrayProto}</button>
        </div>
      `;

      v.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          ${["VLESS", "VMESS", "TROJAN"].map((p) => `
            <button type="button" class="ip-proto-btn ${state.xrayProto === p ? "on" : ""}" data-p="${p}">${p}</button>
          `).join("")}
        </div>
        <input class="ip-search" id="xrQ" type="search" placeholder="Search ${state.xrayProto} client..." value="${state.xraySearch}" />
        ${rows.length === 0 ? `
          <div class="panel-card"><span class="tiny muted">No ${state.xrayProto} clients yet. Click "+ New ${state.xrayProto}" above.</span></div>
        ` : rows.map(({ x, idx }) => {
          const st = getUsage(x.usedGb, x.limitGb);
          const ipLabel = x.userLimit === 0 ? "Unlimited IP" : `${x.userLimit} IP Limit`;
          return `
            <div class="ip-acct-card">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="ip-hex">${x.name[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <b>${x.name}</b>
                    <span class="${x.status === "ACTIVE" ? "ip-ok" : "ip-off"}">${x.status}</span>
                  </div>
                  <div class="mono tiny muted">${x.uuid.slice(0, 24)}… · ${ipLabel}</div>
                </div>
              </div>
              <div class="ip-limit-grid" style="margin:12px 0">
                <div class="ip-limit-box">
                  <small>GB QUOTA LIMIT</small>
                  <b>${st.totalText}</b>
                  <span>Used ${st.usedText} · Left ${st.remText}</span>
                </div>
                <div class="ip-limit-box">
                  <small>IP LIMIT</small>
                  <b>${ipLabel}</b>
                  <span>Active: ${x.liveUsers || 1} IP connected</span>
                </div>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>
              <div class="ip-acct-grid" style="margin:12px 0">
                <div class="ip-mini-box"><small class="ip-mini-lbl">GB LIMIT</small><b>${st.totalText}</b></div>
                <div class="ip-mini-box"><small class="ip-mini-lbl">IP LIMIT</small><b>${x.userLimit === 0 ? "∞ IP" : x.userLimit + " IP"}</b></div>
                <div class="ip-mini-box"><small class="ip-mini-lbl">EXPIRY</small><b>${x.days}d</b></div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                <button class="btn btn-primary sm" style="flex:1" type="button" onclick="openXrayQr(${idx},0)">Links &amp; QR</button>
                <button class="btn sm" type="button" onclick="addXrayGb(${idx},50)">+50GB</button>
                <button class="btn sm" type="button" onclick="cycleXrayIpLimit(${idx})">IP Limit</button>
                <button class="btn sm" type="button" onclick="openSubModal('xray','${x.name}')">Sub</button>
                <button class="ip-sq-btn" type="button" onclick="toggleXrayUser(${idx})">${ICONS.power}</button>
                <button class="ip-sq-btn" type="button" onclick="openXrayModal(${idx})">${ICONS.edit}</button>
                <button class="ip-sq-btn" style="color:#ff9ab4" type="button" onclick="deleteXrayUser(${idx})">${ICONS.trash}</button>
              </div>
            </div>
          `;
        }).join("")}
      `;

      v.querySelectorAll("[data-p]").forEach((b) => {
        b.onclick = () => {
          state.xrayProto = b.dataset.p;
          renderView("xray");
        };
      });

      $("xrQ").oninput = (e) => {
        state.xraySearch = e.target.value;
        renderView("xray");
        const box = $("xrQ");
        if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
      };
    } else if (tab === "engine") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · DAEMON CONTROL</div>
          <div class="bay-title">Services</div>
          <div class="bay-sub">Start, restart or stop core services</div>
        </div>
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="restartAllSvc()">↻ Restart All</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card">
          ${state.services.map((s) => `
            <div class="ip-kv">
              <div>
                <b>${s.name}</b>
                <div class="tiny ${s.state === "running" ? "ip-ok" : "ip-off"}">${s.state} · ${s.mem}</div>
              </div>
              <div style="display:flex;gap:6px">
                <button class="btn sm" type="button" onclick="setSvc('${s.id}','running')">Restart</button>
                <button class="btn sm danger" type="button" onclick="setSvc('${s.id}','stopped')">Stop</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (tab === "telemetry") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · HOST NODE</div>
          <div class="bay-title">Server Info</div>
          <div class="bay-sub">VPS specifications &amp; banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card">
          <div class="ip-kv"><span class="ip-kv-k">PANEL</span><b>${state.settings.title}</b></div>
          <div class="ip-kv"><span class="ip-kv-k">OWNER</span><b>${state.settings.owner}</b></div>
          <div class="ip-kv"><span class="ip-kv-k">IP ADDRESS</span><span class="mono tiny">${state.vpsIp}</span></div>
          <div class="ip-kv"><span class="ip-kv-k">OS</span><b>${state.vpsOs}</b></div>
          <div class="ip-kv"><span class="ip-kv-k">UPTIME</span><span class="mono tiny">${state.vpsUptime}</span></div>
          <div class="ip-kv"><span class="ip-kv-k">HOST</span><span class="mono tiny">${state.settings.host}</span></div>
          <div class="ip-kv"><span class="ip-kv-k">STORAGE</span><span class="mono tiny">${state.storageText}</span></div>
          <div class="ip-banner-box" style="margin-top:10px">${state.settings.banner}</div>
        </div>
      `;
    } else if (tab === "forge") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · CONFIGURATION</div>
          <div class="bay-title">Settings</div>
          <div class="bay-sub">Panel title, owner, host, WS path &amp; banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card">
          <label class="field"><span>PANEL TITLE</span><input id="cTitle" value="${state.settings.title}" /></label>
          <label class="field"><span>OWNER NAME</span><input id="cOwner" value="${state.settings.owner}" /></label>
          <label class="field"><span>HOST / DOMAIN</span><input id="cHost" value="${state.settings.host}" /></label>
          <label class="field"><span>WS PATH</span><input id="cPath" value="${state.settings.wsPath}" /></label>
          <label class="field"><span>BANNER</span><input id="cBanner" value="${state.settings.banner}" /></label>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn" style="flex:1" type="button" onclick="copyText(JSON.stringify(state.settings,null,2),'Config')">Export JSON</button>
            <button class="btn btn-primary" style="flex:1" type="button" id="saveSetBtn">Save</button>
          </div>
        </div>
      `;
      $("saveSetBtn").onclick = () => {
        state.settings.title = $("cTitle").value.trim() || "iSMaiL Web Panel";
        state.settings.owner = $("cOwner").value.trim() || "ISMAIL BUGTI";
        state.settings.host = $("cHost").value.trim();
        state.settings.wsPath = $("cPath").value.trim() || "/ismail";
        state.settings.banner = $("cBanner").value.trim();
        addLog("Saved panel settings");
        toast("Settings saved");
      };
    } else if (tab === "admins") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · ACCESS CONTROL</div>
          <div class="bay-title">Operators</div>
          <div class="bay-sub">Manage panel operators</div>
        </div>
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="openAdminModal()">+ Add Operator</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card" style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <thead><tr><th style="text-align:left;padding:8px">Operator</th><th style="text-align:left;padding:8px">Role</th><th style="text-align:left;padding:8px">Status</th><th style="text-align:left;padding:8px">Action</th></tr></thead>
            <tbody>
              ${state.admins.map((a, i) => `
                <tr>
                  <td style="padding:8px"><b>${a.name}</b></td>
                  <td style="padding:8px" class="mono tiny">${a.role}</td>
                  <td style="padding:8px"><span class="ip-ok">${a.status}</span></td>
                  <td style="padding:8px"><button class="btn sm danger" type="button" onclick="removeAdmin(${i})">Remove</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "signals") {
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · NOTIFICATIONS</div>
          <div class="bay-title">Telegram</div>
          <div class="bay-sub">Bot token, chat ID &amp; alert toggles</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card">
          <label class="field"><span>BOT TOKEN</span><input id="tTok" value="${state.settings.tgToken}" placeholder="123456:ABC..." /></label>
          <label class="field"><span>CHAT ID</span><input id="tChat" value="${state.settings.tgChatId}" placeholder="-100..." /></label>
          <label class="ip-kv" style="cursor:pointer"><span class="tiny">Login Alerts</span><input type="checkbox" id="tLog" ${state.settings.tgNotifyLogin ? "checked" : ""} /></label>
          <label class="ip-kv" style="cursor:pointer"><span class="tiny">Quota Alerts</span><input type="checkbox" id="tQta" ${state.settings.tgNotifyQuota ? "checked" : ""} /></label>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn" style="flex:1" type="button" onclick="toast('Test alert sent')">Test</button>
            <button class="btn btn-primary" style="flex:1" type="button" id="saveTgBtn">Save</button>
          </div>
        </div>
      `;
      $("saveTgBtn").onclick = () => {
        state.settings.tgToken = $("tTok").value.trim();
        state.settings.tgChatId = $("tChat").value.trim();
        state.settings.tgNotifyLogin = $("tLog").checked;
        state.settings.tgNotifyQuota = $("tQta").checked;
        addLog("Saved Telegram config");
        toast("Telegram config saved");
      };
    } else {
      const shown = state.logs.filter((l) => state.logFilter === "ALL" || l.includes(`[${state.logFilter}]`));
      bh.innerHTML = `
        <div>
          <div class="kicker">${state.settings.title} · ACTIVITY</div>
          <div class="bay-title">Live Logs</div>
          <div class="bay-sub">Live panel &amp; account events</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" type="button" onclick="state.logFilter='ALL';renderView('audit')">All</button>
          <button class="btn-sync" type="button" onclick="state.logFilter='SSH';renderView('audit')">SSH</button>
          <button class="btn-sync" type="button" onclick="state.logFilter='XRAY';renderView('audit')">Xray</button>
          <button class="btn-sync" style="color:#ff9ab4" type="button" onclick="state.logs=[];addLog('Logs cleared');renderView('audit');toast('Logs cleared')">Clear</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-card mono tiny">
          ${shown.map((l) => `<div style="padding:7px 0;border-bottom:1px solid var(--line)">${l}</div>`).join("")}
        </div>
      `;
    }
  }

  const navList = [
    { k: "core", label: "Dashboard" },
    { k: "tunnels", label: "SSH Users" },
    { k: "xray", label: "Xray Clients" },
    { k: "engine", label: "Services" },
    { k: "telemetry", label: "Server Info" },
    { k: "forge", label: "Settings" },
    { k: "admins", label: "Operators" },
    { k: "signals", label: "Telegram" },
    { k: "audit", label: "Live Logs" }
  ];

  function renderCmd(q) {
    const f = navList.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()) || x.k.includes(q.toLowerCase()));
    $("paletteList").innerHTML = f.map((x) => `
      <div data-k="${x.k}" style="padding:11px 12px;border-radius:10px;display:flex;justify-content:space-between;cursor:pointer">
        <span>${x.label}</span><span class="mono tiny muted">${x.k}</span>
      </div>
    `).join("");
    $("paletteList").querySelectorAll("[data-k]").forEach((row) => {
      row.onclick = () => {
        $("paletteWrap").hidden = true;
        switchTab(row.dataset.k);
      };
    });
  }

  function openCmd() {
    $("paletteWrap").hidden = false;
    $("paletteInput").value = "";
    renderCmd("");
    $("paletteInput").focus();
  }

  $("btnPalette").onclick = openCmd;
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("paletteWrap").hidden = !$("paletteWrap").hidden;
      if (!$("paletteWrap").hidden) openCmd();
    } else if (e.key === "Escape") {
      $("paletteWrap").hidden = true;
      closeModal();
    }
  });
  $("paletteInput").oninput = (e) => renderCmd(e.target.value);
  $("paletteWrap").onclick = (e) => {
    if (e.target === $("paletteWrap")) $("paletteWrap").hidden = true;
  };
  $("btnMe").onclick = () => {
    $("app").hidden = true;
    $("login").hidden = false;
    toast("Session locked");
  };

  /* ═════════════ BACKGROUND EMBERS ═════════════ */
  const emb = $("embers");
  const ectx = emb.getContext("2d");
  let dots = [];

  function initDots() {
    emb.width = window.innerWidth;
    emb.height = window.innerHeight;
    dots = Array.from({ length: 30 }, () => ({
      x: Math.random() * emb.width,
      y: Math.random() * emb.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    }));
  }
  window.addEventListener("resize", () => {
    initDots();
    if (state.tab === "core" && !$("app").hidden) drawGraph();
  });
  initDots();

  function tickDots() {
    ectx.clearRect(0, 0, emb.width, emb.height);
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > emb.width) a.vx *= -1;
      if (a.y < 0 || a.y > emb.height) a.vy *= -1;
      ectx.beginPath();
      ectx.arc(a.x, a.y, 1.4, 0, Math.PI * 2);
      ectx.fillStyle = "rgba(85, 242, 210, 0.45)";
      ectx.fill();
    }
    requestAnimationFrame(tickDots);
  }
  tickDots();

  syncLiveBadge();
  renderSubscriptionPage();
})();
