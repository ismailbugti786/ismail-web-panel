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
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    core: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ssh: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#2dd4bf" stroke-width="2"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    vps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
    admins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    power: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v9"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    qrGrid: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
  };

  if (!document.getElementById("orbit-ui-styles")) {
    const s = document.createElement("style");
    s.id = "orbit-ui-styles";
    s.textContent = `
      .ring-hero{display:grid;grid-template-columns:1fr;gap:16px;background:rgba(12,20,38,.88);border:1px solid rgba(45,212,191,.24);border-radius:24px;padding:18px}
      @media(min-width:780px){.ring-hero{grid-template-columns:230px 1fr;align-items:center}}
      .gauge-wrap{position:relative;width:190px;height:190px;margin:0 auto;display:grid;place-items:center}
      .gauge-mid{position:relative;z-index:2;text-align:center}
      .gauge-num{font-size:2.1rem;font-weight:900;color:#fff}
      .gauge-num span{font-size:.95rem;color:#2dd4bf}
      .gauge-cap{font-family:var(--font-mono);font-size:.7rem;letter-spacing:1.8px;color:#f59e0b}
      .mini-meters{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
      .meter-card{background:rgba(5,10,22,.85);border:1px solid rgba(148,163,184,.14);border-radius:16px;padding:13px;cursor:pointer;transition:border-color .18s ease}
      .meter-card:hover{border-color:#2dd4bf}
      .meter-card small{font-family:var(--font-mono);font-size:10px;color:#94a3b8;letter-spacing:.7px}
      .meter-card b{display:block;font-size:1.25rem;font-weight:800;margin:4px 0 2px}
      .meter-track{height:6px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:8px}
      .meter-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#2dd4bf,#38bdf8,#f59e0b)}
      .wave-card{background:rgba(12,20,38,.9);border:1px solid rgba(45,212,191,.22);border-radius:22px;padding:16px}
      .wave-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
      .wave-canvas{width:100%;height:122px;display:block;border-radius:14px;background:rgba(4,9,20,.88);border:1px solid rgba(45,212,191,.16)}
      .daemon-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      @media(min-width:760px){.daemon-grid{grid-template-columns:repeat(4,1fr)}}
      .daemon-tile{background:rgba(17,28,52,.9);border:1px solid rgba(148,163,184,.16);border-radius:16px;padding:13px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;min-height:106px;transition:border-color .18s ease,transform .15s ease}
      .daemon-tile:hover{border-color:#2dd4bf;transform:translateY(-2px)}
      .st-ok{font-family:var(--font-mono);font-size:11px;color:#34d399}
      .st-no{font-family:var(--font-mono);font-size:11px;color:#fb7185}
      .proto-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
      .proto-tab{padding:10px;border-radius:12px;border:1px solid rgba(45,212,191,.22);background:rgba(12,20,38,.9);color:#cbd5e1;font-weight:800;font-size:12px;cursor:pointer}
      .proto-tab.on{background:linear-gradient(135deg,#2dd4bf,#38bdf8,#f59e0b);color:#030712;border-color:transparent}
      .entry-card{background:rgba(12,20,38,.92);border:1px solid rgba(45,212,191,.22);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:12px}
      .entry-top{display:flex;align-items:center;gap:12px}
      .entry-ring{width:42px;height:42px;border-radius:50%;border:2px solid #2dd4bf;background:rgba(45,212,191,.12);color:#2dd4bf;font-weight:900;display:grid;place-items:center;flex-shrink:0}
      .entry-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .entry-cell{background:rgba(5,10,22,.85);border:1px solid rgba(148,163,184,.12);border-radius:12px;padding:9px 10px}
      .entry-cell small{display:block;font-size:10px;color:#94a3b8;font-family:var(--font-mono)}
      .entry-cell b{font-size:13px}
      .entry-btns{display:flex;flex-wrap:wrap;gap:8px}
      .step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .step-box{display:flex;align-items:center;justify-content:space-between;background:rgba(5,10,22,.92);border:1px solid rgba(45,212,191,.24);border-radius:11px;padding:6px}
      .step-box button{width:26px;height:26px;border:none;border-radius:7px;background:rgba(45,212,191,.18);color:#2dd4bf;font-weight:800;cursor:pointer}
      .mono-box{background:#040914;border:1px solid rgba(45,212,191,.25);border-radius:12px;padding:10px 12px;font-family:var(--font-mono);font-size:12px;color:#5eead4;word-break:break-all}
      .qr-box{background:#fff;padding:10px;border-radius:14px;width:170px;height:170px;margin:4px auto;display:grid;place-items:center}
    `;
    document.head.appendChild(s);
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
    cpu: 15,
    loadText: "0.31 · 0.21 · 0.09",
    memPct: 22,
    memText: "840.50 MB / 3.82 GB",
    storagePct: 5,
    storageText: "4.18 GB / 78.16 GB",
    downBps: 540,
    upBps: 330,
    totalGb: "71.20 GB",
    sslDays: 88,
    vpsIp: "172.104.189.194",
    vpsOs: "Ubuntu 24.04.5 LTS",
    vpsUptime: "up 7d 2h 14m",
    wave: [15, 22, 18, 28, 24, 19, 32, 38, 25, 20, 27, 30, 21, 17, 24, 19],
    settings: {
      title: "iSMaiL Web Panel",
      owner: "ISMAIL BUGTI",
      host: "mr.ismailbugti.ggff.net",
      wsPath: "/ismail",
      banner: "ISMAIL BUGTI · LIVE ORBIT NETWORK",
      tgToken: "",
      tgChatId: "",
      tgNotifyLogin: true,
      tgNotifyQuota: true
    },
    admins: [{ name: "ISMAIL BUGTI", role: "OWNER", status: "active" }],
    services: [
      { id: "haproxy", name: "HAProxy Edge", desc: "80 / 443 Router", mem: "43.1 MB", state: "running" },
      { id: "nginx", name: "Nginx TLS", desc: "HTTPS & Proxy", mem: "38.6 MB", state: "running" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Ports 109 / 143", mem: "1.2 MB", state: "running" },
      { id: "wsproxy", name: "WS-Proxy", desc: "WebSocket 101 Bridge", mem: "14.8 MB", state: "running" },
      { id: "xray", name: "Xray Core", desc: "VLESS · VMess · Trojan", mem: "41.0 MB", state: "running" },
      { id: "guard", name: "Quota Guard", desc: "GB & Expiry Enforcer", mem: "16.2 MB", state: "running" },
      { id: "tgbot", name: "Telegram Bot", desc: "Alerts & Control", mem: "-", state: "stopped" },
      { id: "webpanel", name: "iSMaiL Panel", desc: "ISMAIL BUGTI UI", mem: "34.8 MB", state: "running" }
    ],
    sshUsers: [],
    xrayUsers: [],
    logs: [
      "[CORE] iSMaiL Web Panel (ISMAIL BUGTI) live orbit started",
      "[SSH] SSH manager ready",
      "[XRAY] Xray manager ready"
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
    el.className = "toast-item";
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
        if (on) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#030712"/>`);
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
        <div class="sub-box">
          <div class="tag-line">${state.settings.owner}</div>
          <h3>Account Not Found</h3>
          <p class="xs soft">No account matching "${key}" in current session.</p>
          <button class="btn-grad" type="button" onclick="window.location.hash='';location.reload()">Back to Panel</button>
        </div>
      `;
      return true;
    }

    const name = type === "ssh" ? acc.user : acc.name;
    const st = getUsage(acc.usedGb, acc.limitGb);
    const subUrl = getSubLink(type, name);

    subEl.innerHTML = `
      <div class="sub-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="tag-line">${state.settings.title} · SUBSCRIPTION</div>
            <h2 style="font-size:1.35rem">${name}</h2>
          </div>
          <span class="${acc.status === "ACTIVE" ? "st-ok" : "st-no"}">${acc.status}</span>
        </div>
        <div class="entry-stats">
          <div class="entry-cell"><small>USED</small><b>${st.usedText}</b></div>
          <div class="entry-cell"><small>LEFT</small><b>${st.remText}</b></div>
          <div class="entry-cell"><small>QUOTA</small><b>${st.totalText}</b></div>
        </div>
        <div class="meter-track"><div class="meter-fill" style="width:${st.pct}%"></div></div>
        <div class="mono-box">${subUrl}</div>
        <div style="display:flex;gap:8px">
          <button class="btn-ghost" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">Copy Link</button>
          <button class="btn-grad" style="flex:1" type="button" onclick="window.location.hash='';location.reload()">Open Panel</button>
        </div>
      </div>
    `;
    return true;
  }

  window.addEventListener("hashchange", renderSubscriptionPage);

  function syncLiveBadge() {
    const btn = $("btnLiveToggle");
    const dot = $("liveDot");
    const lbl = $("liveLabel");
    if (!btn || !dot || !lbl) return;
    btn.classList.toggle("paused", !state.liveAuto);
    dot.classList.toggle("paused", !state.liveAuto);
    lbl.textContent = state.liveAuto ? "LIVE" : "PAUSED";
  }

  $("btnLiveToggle").onclick = () => {
    state.liveAuto = !state.liveAuto;
    syncLiveBadge();
    addLog(state.liveAuto ? "Live stream resumed" : "Live stream paused");
    toast(state.liveAuto ? "Live updates active" : "Live updates paused");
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
    state.wave.push(Math.max(8, Math.min(48, Math.round((state.downBps + state.upBps) / 24))));
    if (state.wave.length > 20) state.wave.shift();

    let inc = 0;
    state.sshUsers.forEach((u) => {
      if (u.status === "ACTIVE" && Math.random() > 0.65) {
        u.usedGb = Number((u.usedGb + 0.01).toFixed(2));
        inc += 0.01;
      }
    });
    state.xrayUsers.forEach((x) => {
      if (x.status === "ACTIVE" && Math.random() > 0.65) {
        x.usedGb = Number((x.usedGb + 0.02).toFixed(2));
        inc += 0.02;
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
      $("loginErr").textContent = "Enter username and password.";
      return;
    }
    await apiCall("/login", "POST", { username: u, password: p });
    $("meName").textContent = u;
    $("meAv").textContent = u[0].toUpperCase();
    $("login").hidden = true;
    $("app").hidden = false;
    syncLiveBadge();
    addLog(`Operator "${u}" logged in`);
    renderView("core");
    toast(`Welcome ${u}`);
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
    document.querySelectorAll(".side-link").forEach((b) => b.classList.toggle("is-on", b.dataset.go === go));
    document.querySelectorAll(".dock-btn").forEach((b) => b.classList.toggle("is-on", b.dataset.go === go));
    renderView(go);
  };

  document.querySelectorAll("[data-go]").forEach((btn) => {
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
    const st = acc ? getUsage(acc.usedGb, acc.limitGb) : { usedText: "0.00 GB", remText: "0.00 GB", totalText: "0 GB", pct: 0 };

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="tag-line">SUBSCRIPTION LINK</div>
          <h3>${key} (${type.toUpperCase()})</h3>
        </div>
        <button class="c-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div class="entry-stats">
        <div class="entry-cell"><small>USED</small><b>${st.usedText}</b></div>
        <div class="entry-cell"><small>LEFT</small><b>${st.remText}</b></div>
        <div class="entry-cell"><small>QUOTA</small><b>${st.totalText}</b></div>
      </div>
      <div class="mono-box">${subUrl}</div>
      <div style="display:flex;gap:8px">
        <button class="btn-ghost" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.copy} Copy</button>
        <button class="btn-grad" style="flex:1" type="button" onclick="closeModal();window.location.hash='#sub/${type}/${encodeURIComponent(key)}';renderSubscriptionPage()">Preview</button>
      </div>
    `);
  };

  window.resetSshQuota = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.usedGb = 0;
    addLog(`Reset GB for SSH "${u.user}"`);
    renderView("tunnels");
    toast(`${u.user} GB reset`);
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
    const fullText = [
      `${state.settings.title} (${state.settings.owner})`,
      `USER: ${u.user} | PASS: ${u.pass}`,
      `HOST: ${host} | EXP: ${u.expiry} (${u.days}d)`,
      `USED: ${st.usedText} | LEFT: ${st.remText}`,
      `PORTS: Direct 22,109,143 · SSL 443 · WS 80/443 (${path})`,
      `PAYLOAD: ${payload}`
    ].join("\n");

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="tag-line">SSH ACCOUNT INFO</div>
          <h3>${u.user}</h3>
        </div>
        <button class="c-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div class="row-item"><span class="soft xs">USERNAME</span><b>${u.user}</b></div>
      <div class="row-item"><span class="soft xs">PASSWORD</span><b>${u.pass}</b></div>
      <div class="row-item"><span class="soft xs">HOST</span><span class="mono xs">${host}</span></div>
      <div class="row-item"><span class="soft xs">EXPIRY</span><span>${u.expiry} (${u.days}d)</span></div>
      <div class="row-item"><span class="soft xs">DATA</span><span>${st.usedText} / ${st.remText} left</span></div>
      <div class="tag-line" style="margin-top:4px">CUSTOM PAYLOAD</div>
      <div class="mono-box">${payload}</div>
      <div style="display:flex;gap:8px;margin-top:4px">
        <button class="btn-ghost" style="flex:1" type="button" onclick="copyText(${JSON.stringify(payload)},'Payload')">Copy Payload</button>
        <button class="btn-grad" style="flex:1" type="button" onclick="copyText(${JSON.stringify(fullText)},'Full Account')">Copy Full</button>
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
            <div class="tag-line">SSH PROVISIONER</div>
            <h3>${existing ? "Edit SSH User" : "Create SSH User"}</h3>
          </div>
          <button class="c-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>
        <label class="g-field"><span>USERNAME</span><input id="sshU" value="${userVal}" placeholder="e.g. ismail01" /></label>
        <label class="g-field"><span>PASSWORD</span><input id="sshP" value="${passVal}" placeholder="e.g. 123456" /></label>
        <div class="step-grid">
          <div class="g-field"><span>DAYS</span><div class="step-box"><button type="button" data-s="days:-1">−</button><b>${days}</b><button type="button" data-s="days:1">+</button></div></div>
          <div class="g-field"><span>GB (0=∞)</span><div class="step-box"><button type="button" data-s="gb:-10">−</button><b>${gb}</b><button type="button" data-s="gb:10">+</button></div></div>
          <div class="g-field"><span>IP (0=∞)</span><div class="step-box"><button type="button" data-s="ip:-1">−</button><b>${limit}</b><button type="button" data-s="ip:1">+</button></div></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:6px">
          <button class="btn-ghost" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn-grad" style="flex:1" type="button" id="saveSshBtn">${existing ? "Save" : "Create"}</button>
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
          addLog(`Updated SSH "${user}"`);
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
          addLog(`Created SSH "${user}"`);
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

  window.rotateXrayUuid = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.uuid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(16)}-3a8c-4c21-8b72-7741e09b2211`;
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
          <div class="tag-line">XRAY URIS &amp; QR</div>
          <h3>${x.name} · ${x.proto}</h3>
        </div>
        <button class="c-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>
      <div class="qr-box">${makeQrSvg(active.uri)}</div>
      <div class="xs mono" style="text-align:center;color:#2dd4bf">${active.label}</div>
      <div style="display:flex;gap:8px">
        <button class="btn-ghost sm" style="flex:1" type="button" onclick="copyText('${subUrl}','Sub Link')">${ICONS.link} Sub Link</button>
        <button class="btn-ghost sm" style="flex:1" type="button" onclick="rotateXrayUuid(${idx})">${ICONS.refresh} New UUID</button>
      </div>
      ${cfgs.map((c, i) => `
        <div class="row-item">
          <div style="min-width:0;flex:1">
            <div style="font-size:12px;font-weight:700">${c.label}</div>
            <div class="mono xs dim" style="overflow:hidden;text-overflow:ellipsis">${c.uri}</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="c-btn" style="width:32px;height:32px" type="button" onclick="openXrayQr(${idx},${i})">${ICONS.qrGrid}</button>
            <button class="c-btn" style="width:32px;height:32px" type="button" onclick="copyText('${c.uri}','Config URI')">${ICONS.copy}</button>
          </div>
        </div>
      `).join("")}
      <button class="btn-grad" type="button" onclick="copyText(${JSON.stringify(cfgs.map((c) => c.uri).join("\n"))},'All 5 URIs')">Copy All 5 Links</button>
    `);
  };

  window.openXrayModal = (editIdx = null) => {
    const existing = editIdx !== null ? state.xrayUsers[editIdx] : null;
    let nameVal = existing ? existing.name : "";
    let proto = existing ? existing.proto : state.xrayProto;
    let days = existing ? existing.days : 30;
    let gb = existing ? existing.limitGb : 100;
    let userLimit = existing ? existing.userLimit : 2;
    const uuid = existing ? existing.uuid : (crypto.randomUUID ? crypto.randomUUID() : "4c91d82a-7b3e-45c1-9a12-66778899aabb");

    function draw() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="tag-line">XRAY PROVISIONER</div>
            <h3>${existing ? "Edit Client" : "New Client"} (${proto})</h3>
          </div>
          <button class="c-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <label class="g-field"><span>NAME</span><input id="xrN" value="${nameVal}" placeholder="e.g. client01" /></label>
          <label class="g-field">
            <span>PROTOCOL</span>
            <select id="xrP">
              <option value="VLESS" ${proto === "VLESS" ? "selected" : ""}>VLESS</option>
              <option value="VMESS" ${proto === "VMESS" ? "selected" : ""}>VMESS</option>
              <option value="TROJAN" ${proto === "TROJAN" ? "selected" : ""}>TROJAN</option>
            </select>
          </label>
        </div>
        <div class="step-grid">
          <div class="g-field"><span>DAYS</span><div class="step-box"><button type="button" data-x="days:-1">−</button><b>${days}</b><button type="button" data-x="days:1">+</button></div></div>
          <div class="g-field"><span>GB (0=∞)</span><div class="step-box"><button type="button" data-x="gb:-10">−</button><b>${gb}</b><button type="button" data-x="gb:10">+</button></div></div>
          <div class="g-field"><span>IP (0=∞)</span><div class="step-box"><button type="button" data-x="ip:-1">−</button><b>${userLimit}</b><button type="button" data-x="ip:1">+</button></div></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:6px">
          <button class="btn-ghost" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn-grad" style="flex:1" type="button" id="saveXrBtn">${existing ? "Save" : "Create"}</button>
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
          addLog(`Updated Xray "${name}"`);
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
            liveUsers: 0, status: "ACTIVE"
          };
          state.xrayUsers.unshift(item);
          await apiCall("/xray", "POST", item);
          addLog(`Created Xray "${name}" (${proto})`);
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
      <h3>${s.name}</h3>
      <p class="xs soft">${s.desc}</p>
      <div class="mono-box">STATUS: ${s.state.toUpperCase()} · MEM: ${s.mem}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">
        <button class="btn-grad" type="button" onclick="setSvc('${s.id}','running')">Start</button>
        <button class="btn-ghost" type="button" onclick="setSvc('${s.id}','running')">Restart</button>
        <button class="btn-ghost danger" type="button" onclick="setSvc('${s.id}','stopped')">Stop</button>
        <button class="btn-ghost" type="button" onclick="toast('${s.name}: ${s.state}');closeModal()">Info</button>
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
      <div class="tag-line">ACCESS CONTROL</div>
      <h3>Add Admin</h3>
      <label class="g-field"><span>USERNAME</span><input id="admN" placeholder="Operator name" /></label>
      <label class="g-field">
        <span>ROLE</span>
        <select id="admR"><option>OWNER</option><option>SUPER</option><option>RESELLER</option></select>
      </label>
      <div style="display:flex;gap:8px;margin-top:6px">
        <button class="btn-ghost" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn-grad" style="flex:1" type="button" id="addAdmBtn">Add</button>
      </div>
    `);
    $("addAdmBtn").onclick = () => {
      const name = $("admN").value.trim();
      const role = $("admR").value;
      if (!name) return toast("Username required");
      state.admins.push({ name, role, status: "active" });
      addLog(`Added admin "${name}"`);
      closeModal();
      renderView("admins");
      toast("Admin added");
    };
  };

  window.removeAdmin = (idx) => {
    if (state.admins.length <= 1) return toast("At least 1 admin required");
    const removed = state.admins[idx];
    state.admins.splice(idx, 1);
    addLog(`Removed admin "${removed.name}"`);
    renderView("admins");
    toast("Admin removed");
  };

  function drawGauge() {
    const c = $("gaugeCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 190, 190);
    const cx = 95, cy = 95, r = 74;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 10;
    ctx.stroke();

    const frac = Math.min(0.96, Math.max(0.08, state.cpu / 100));
    const grad = ctx.createLinearGradient(20, 20, 170, 170);
    grad.addColorStop(0, "#2dd4bf");
    grad.addColorStop(0.6, "#38bdf8");
    grad.addColorStop(1, "#f59e0b");

    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * frac);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function drawWave() {
    const can = $("waveCanvas");
    if (!can) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(240, Math.floor(can.getBoundingClientRect().width || 340));
    const h = 122;
    can.width = w * dpr;
    can.height = h * dpr;
    const ctx = can.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(45,212,191,0.1)";
    for (let y = 26; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const pts = state.wave;
    if (!pts.length) return;
    const step = w / Math.max(1, pts.length - 1);
    const coords = pts.map((v, i) => ({
      x: i * step,
      y: h - 14 - Math.min(1, Math.max(0.08, v / 50)) * (h - 28)
    }));

    const fill = ctx.createLinearGradient(0, 0, 0, h);
    fill.addColorStop(0, "rgba(45,212,191,0.28)");
    fill.addColorStop(1, "rgba(56,189,248,0.02)");
    ctx.beginPath();
    ctx.moveTo(coords[0].x, h);
    coords.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(coords[coords.length - 1].x, h);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    const line = ctx.createLinearGradient(0, 0, w, 0);
    line.addColorStop(0, "#2dd4bf");
    line.addColorStop(0.55, "#38bdf8");
    line.addColorStop(1, "#f59e0b");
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
    const activeSvc = state.services.filter((s) => s.state === "running").length;

    if (tab === "core") {
      bh.innerHTML = `
        <div>
          <div class="tag-line">${state.settings.title} · ${state.settings.owner}</div>
          <div class="stage-title">Core</div>
          <div class="stage-sub">Live orbit telemetry, active tunnels &amp; service control</div>
        </div>
        <div class="head-actions">
          <button class="btn-ghost" type="button" id="syncNowBtn">↻ Sync</button>
          <button class="btn-grad" type="button" onclick="switchTab('tunnels')">+ SSH User</button>
        </div>
      `;

      v.innerHTML = `
        <section class="ring-hero">
          <div class="gauge-wrap">
            <canvas id="gaugeCanvas" width="190" height="190" style="position:absolute;inset:0"></canvas>
            <div class="gauge-mid">
              <div class="gauge-num">${state.cpu}<span>%</span></div>
              <div class="gauge-cap">CPU LOAD</div>
            </div>
          </div>

          <div class="mini-meters">
            <div class="meter-card">
              <small>MEMORY</small>
              <b style="color:#38bdf8">${state.memPct}%</b>
              <div class="xs soft">${state.memText}</div>
              <div class="meter-track"><div class="meter-fill" style="width:${state.memPct}%"></div></div>
            </div>
            <div class="meter-card" onclick="switchTab('tunnels')">
              <small>SSH ACCOUNTS</small>
              <b style="color:#2dd4bf">${state.sshUsers.length}</b>
              <div class="xs soft">Path ${state.settings.wsPath}</div>
              <div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, state.sshUsers.length * 20)}%"></div></div>
            </div>
            <div class="meter-card" onclick="switchTab('xray')">
              <small>XRAY CLIENTS</small>
              <b style="color:#f59e0b">${state.xrayUsers.length}</b>
              <div class="xs soft">VLESS · VMess · Trojan</div>
              <div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, state.xrayUsers.length * 20)}%"></div></div>
            </div>
            <div class="meter-card" onclick="switchTab('engine')">
              <small>DAEMONS</small>
              <b style="color:#34d399">${activeSvc}/${state.services.length}</b>
              <div class="xs soft">Total ${state.totalGb}</div>
              <div class="meter-track"><div class="meter-fill" style="width:${Math.round((activeSvc / state.services.length) * 100)}%"></div></div>
            </div>
          </div>
        </section>

        <section class="wave-card">
          <div class="wave-top">
            <div>
              <div class="tag-line">LIVE BANDWIDTH</div>
              <b style="font-size:.95rem">Live Traffic Flow</b>
            </div>
            <span class="mono xs" style="color:#2dd4bf">↓ ${state.downBps} B/s · ↑ ${state.upBps} B/s</span>
          </div>
          <canvas id="waveCanvas" class="wave-canvas"></canvas>
        </section>

        <section class="panel-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div>
              <div class="tag-line">DAEMON MATRIX</div>
              <b>Service Control</b>
            </div>
            <span class="xs soft">Tap to manage</span>
          </div>
          <div class="daemon-grid">
            ${state.services.map((s) => `
              <div class="daemon-tile" onclick="openServiceModal('${s.id}')">
                <div>
                  <div style="font-weight:700;font-size:.9rem">${s.name}</div>
                  <div class="xs soft" style="margin-top:3px">${s.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
                  <span class="${s.state === "running" ? "st-ok" : "st-no"}">● ${s.state}</span>
                  <span class="mono xs dim">${s.mem}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      `;

      drawGauge();
      drawWave();
      $("syncNowBtn").onclick = () => {
        state.cpu = Math.floor(8 + Math.random() * 28);
        state.downBps = Math.floor(240 + Math.random() * 580);
        state.upBps = Math.floor(150 + Math.random() * 380);
        addLog("Synced live telemetry");
        renderView("core");
        toast("Telemetry synced");
      };
    } else if (tab === "tunnels") {
      const q = state.sshSearch.toLowerCase();
      const rows = state.sshUsers
        .map((u, idx) => ({ u, idx }))
        .filter(({ u }) => u.user.toLowerCase().includes(q) || (u.owner || "").toLowerCase().includes(q));

      bh.innerHTML = `
        <div>
          <div class="tag-line">SSH · WS · SSL</div>
          <div class="stage-title">SSH</div>
          <div class="stage-sub">Direct (22, 109, 143) · SSL (443) · WS (80 / 443)</div>
        </div>
        <div class="head-actions">
          <button class="btn-grad" type="button" onclick="openSshModal()">+ Create SSH</button>
        </div>
      `;

      v.innerHTML = `
        <input style="width:100%;padding:11px 14px;border-radius:13px;background:rgba(12,20,38,.9);border:1px solid rgba(45,212,191,.24);color:#fff" id="sshQ" type="search" placeholder="Search SSH user..." value="${state.sshSearch}" />
        ${rows.length === 0 ? `
          <div class="panel-box"><span class="xs soft">No SSH accounts yet. Click "+ Create SSH" above.</span></div>
        ` : rows.map(({ u, idx }) => {
          const st = getUsage(u.usedGb, u.limitGb);
          return `
            <div class="entry-card">
              <div class="entry-top">
                <div class="entry-ring">${u.user[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:8px">
                    <b>${u.user}</b>
                    <span class="${u.status === "ACTIVE" ? "st-ok" : "st-no"}">${u.status}</span>
                  </div>
                  <div class="xs soft">Exp ${u.expiry} (${u.days}d) · IP Cap: ${u.limit === 0 ? "∞" : u.limit}</div>
                </div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:11px" class="mono soft">
                  <span>USED ${st.usedText}</span>
                  <span>LEFT ${st.remText}</span>
                </div>
                <div class="meter-track"><div class="meter-fill" style="width:${st.pct}%"></div></div>
              </div>
              <div class="entry-stats">
                <div class="entry-cell"><small>PASSWORD</small><b>${u.pass}</b></div>
                <div class="entry-cell"><small>QUOTA</small><b>${st.totalText}</b></div>
                <div class="entry-cell"><small>SUB</small><b><a href="javascript:void(0)" style="color:#2dd4bf;text-decoration:none" onclick="openSubModal('ssh','${u.user}')">Link</a></b></div>
              </div>
              <div class="entry-btns">
                <button class="btn-grad" style="flex:1" type="button" onclick="openSshInfo(${idx})">Info &amp; Payload</button>
                <button class="btn-ghost sm" type="button" onclick="resetSshQuota(${idx})">Reset GB</button>
                <button class="btn-ghost sm" type="button" onclick="renewSshDays(${idx},30)">+30d</button>
                <button class="btn-ghost sm" type="button" onclick="toggleSshUser(${idx})">${ICONS.power}</button>
                <button class="btn-ghost sm" type="button" onclick="openSshModal(${idx})">${ICONS.edit}</button>
                <button class="btn-ghost sm danger" type="button" onclick="deleteSshUser(${idx})">${ICONS.trash}</button>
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
          <div class="tag-line">XRAY CORE</div>
          <div class="stage-title">Xray</div>
          <div class="stage-sub">VLESS · VMess · Trojan over WS, XHTTP &amp; gRPC</div>
        </div>
        <div class="head-actions">
          <button class="btn-grad" type="button" onclick="openXrayModal()">+ New ${state.xrayProto}</button>
        </div>
      `;

      v.innerHTML = `
        <div class="proto-tabs">
          ${["VLESS", "VMESS", "TROJAN"].map((p) => `
            <button type="button" class="proto-tab ${state.xrayProto === p ? "on" : ""}" data-p="${p}">${p}</button>
          `).join("")}
        </div>
        <input style="width:100%;padding:11px 14px;border-radius:13px;background:rgba(12,20,38,.9);border:1px solid rgba(45,212,191,.24);color:#fff" id="xrQ" type="search" placeholder="Search ${state.xrayProto} client..." value="${state.xraySearch}" />
        ${rows.length === 0 ? `
          <div class="panel-box"><span class="xs soft">No ${state.xrayProto} clients yet.</span></div>
        ` : rows.map(({ x, idx }) => {
          const st = getUsage(x.usedGb, x.limitGb);
          return `
            <div class="entry-card">
              <div class="entry-top">
                <div class="entry-ring">${x.name[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:8px">
                    <b>${x.name}</b>
                    <span class="${x.status === "ACTIVE" ? "st-ok" : "st-no"}">${x.status}</span>
                  </div>
                  <div class="mono xs soft">${x.uuid.slice(0, 24)}…</div>
                </div>
              </div>
              <div class="meter-track"><div class="meter-fill" style="width:${st.pct}%"></div></div>
              <div class="entry-stats">
                <div class="entry-cell"><small>USED</small><b>${st.usedText}</b></div>
                <div class="entry-cell"><small>LEFT</small><b>${st.remText}</b></div>
                <div class="entry-cell"><small>EXPIRY</small><b>${x.days}d</b></div>
              </div>
              <div class="entry-btns">
                <button class="btn-grad" style="flex:1" type="button" onclick="openXrayQr(${idx},0)">Links &amp; QR</button>
                <button class="btn-ghost sm" type="button" onclick="openSubModal('xray','${x.name}')">Sub</button>
                <button class="btn-ghost sm" type="button" onclick="toggleXrayUser(${idx})">${ICONS.power}</button>
                <button class="btn-ghost sm" type="button" onclick="openXrayModal(${idx})">${ICONS.edit}</button>
                <button class="btn-ghost sm danger" type="button" onclick="deleteXrayUser(${idx})">${ICONS.trash}</button>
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
          <div class="tag-line">DAEMON CONTROL</div>
          <div class="stage-title">Services</div>
          <div class="stage-sub">Start, restart or stop core services</div>
        </div>
        <div class="head-actions">
          <button class="btn-grad" type="button" onclick="restartAllSvc()">↻ Restart All</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box">
          ${state.services.map((s) => `
            <div class="row-item">
              <div>
                <b>${s.name}</b>
                <div class="xs ${s.state === "running" ? "st-ok" : "st-no"}">${s.state} · ${s.mem}</div>
              </div>
              <div style="display:flex;gap:6px">
                <button class="btn-ghost sm" type="button" onclick="setSvc('${s.id}','running')">Restart</button>
                <button class="btn-ghost sm danger" type="button" onclick="setSvc('${s.id}','stopped')">Stop</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (tab === "telemetry") {
      bh.innerHTML = `
        <div>
          <div class="tag-line">HOST SPECS</div>
          <div class="stage-title">VPS Info</div>
          <div class="stage-sub">Server details &amp; banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box">
          <div class="row-item"><span class="soft xs">OWNER</span><b>${state.settings.owner}</b></div>
          <div class="row-item"><span class="soft xs">IP ADDRESS</span><span class="mono xs">${state.vpsIp}</span></div>
          <div class="row-item"><span class="soft xs">OS</span><b>${state.vpsOs}</b></div>
          <div class="row-item"><span class="soft xs">UPTIME</span><span class="mono xs">${state.vpsUptime}</span></div>
          <div class="row-item"><span class="soft xs">HOST</span><span class="mono xs">${state.settings.host}</span></div>
          <div class="row-item"><span class="soft xs">STORAGE</span><span class="mono xs">${state.storageText}</span></div>
          <div class="mono-box" style="margin-top:8px">${state.settings.banner}</div>
        </div>
      `;
    } else if (tab === "forge") {
      bh.innerHTML = `
        <div>
          <div class="tag-line">CONFIGURATION</div>
          <div class="stage-title">Settings</div>
          <div class="stage-sub">Panel title, owner, host, WS path &amp; banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box" style="display:flex;flex-direction:column;gap:12px">
          <label class="g-field"><span>PANEL TITLE</span><input id="cTitle" value="${state.settings.title}" /></label>
          <label class="g-field"><span>OWNER NAME</span><input id="cOwner" value="${state.settings.owner}" /></label>
          <label class="g-field"><span>HOST / DOMAIN</span><input id="cHost" value="${state.settings.host}" /></label>
          <label class="g-field"><span>WS PATH</span><input id="cPath" value="${state.settings.wsPath}" /></label>
          <label class="g-field"><span>BANNER</span><input id="cBanner" value="${state.settings.banner}" /></label>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button class="btn-ghost" style="flex:1" type="button" onclick="copyText(JSON.stringify(state.settings,null,2),'Config')">Export JSON</button>
            <button class="btn-grad" style="flex:1" type="button" id="saveSetBtn">Save</button>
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
          <div class="tag-line">OPERATORS</div>
          <div class="stage-title">Admins</div>
          <div class="stage-sub">Manage panel operators</div>
        </div>
        <div class="head-actions">
          <button class="btn-grad" type="button" onclick="openAdminModal()">+ Add Admin</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box tbl-scroll">
          <table>
            <thead><tr><th>Admin</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${state.admins.map((a, i) => `
                <tr>
                  <td><b>${a.name}</b></td>
                  <td class="mono xs">${a.role}</td>
                  <td><span class="st-ok">${a.status}</span></td>
                  <td><button class="btn-ghost sm danger" type="button" onclick="removeAdmin(${i})">Remove</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "signals") {
      bh.innerHTML = `
        <div>
          <div class="tag-line">BOT ALERTS</div>
          <div class="stage-title">Telegram</div>
          <div class="stage-sub">Bot token, chat ID &amp; notifications</div>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box" style="display:flex;flex-direction:column;gap:12px">
          <label class="g-field"><span>BOT TOKEN</span><input id="tTok" value="${state.settings.tgToken}" placeholder="123456:ABC..." /></label>
          <label class="g-field"><span>CHAT ID</span><input id="tChat" value="${state.settings.tgChatId}" placeholder="-100..." /></label>
          <label class="row-item" style="cursor:pointer"><span class="xs">Login Alerts</span><input type="checkbox" id="tLog" ${state.settings.tgNotifyLogin ? "checked" : ""} /></label>
          <label class="row-item" style="cursor:pointer"><span class="xs">Quota Alerts</span><input type="checkbox" id="tQta" ${state.settings.tgNotifyQuota ? "checked" : ""} /></label>
          <div style="display:flex;gap:8px">
            <button class="btn-ghost" style="flex:1" type="button" onclick="toast('Test alert sent')">Test</button>
            <button class="btn-grad" style="flex:1" type="button" id="saveTgBtn">Save</button>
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
          <div class="tag-line">ACTIVITY</div>
          <div class="stage-title">Logs</div>
          <div class="stage-sub">Live panel &amp; user events</div>
        </div>
        <div class="head-actions">
          <button class="btn-ghost sm" type="button" onclick="state.logFilter='ALL';renderView('audit')">All</button>
          <button class="btn-ghost sm" type="button" onclick="state.logFilter='SSH';renderView('audit')">SSH</button>
          <button class="btn-ghost sm" type="button" onclick="state.logFilter='XRAY';renderView('audit')">Xray</button>
          <button class="btn-ghost sm danger" type="button" onclick="state.logs=[];addLog('Logs cleared');renderView('audit');toast('Logs cleared')">Clear</button>
        </div>
      `;
      v.innerHTML = `
        <div class="panel-box mono xs">
          ${shown.map((l) => `<div style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,.12)">${l}</div>`).join("")}
        </div>
      `;
    }
  }

  const navList = [
    { k: "core", label: "Core" },
    { k: "tunnels", label: "SSH" },
    { k: "xray", label: "Xray" },
    { k: "engine", label: "Services" },
    { k: "telemetry", label: "VPS Info" },
    { k: "forge", label: "Settings" },
    { k: "admins", label: "Admins" },
    { k: "signals", label: "Telegram" },
    { k: "audit", label: "Logs" }
  ];

  function renderCmd(q) {
    const f = navList.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()) || x.k.includes(q.toLowerCase()));
    $("paletteList").innerHTML = f.map((x) => `<li data-k="${x.k}"><span>${x.label}</span><span class="mono xs dim">${x.k}</span></li>`).join("");
    $("paletteList").querySelectorAll("li").forEach((li) => {
      li.onclick = () => {
        $("paletteWrap").hidden = true;
        switchTab(li.dataset.k);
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

  /* ═════════════ SUBTLE BACKGROUND PARTICLES ═════════════ */
  const fxCan = $("fxCanvas");
  const fxCtx = fxCan.getContext("2d");
  let dots = [];

  function initDots() {
    fxCan.width = window.innerWidth;
    fxCan.height = window.innerHeight;
    dots = Array.from({ length: 30 }, () => ({
      x: Math.random() * fxCan.width,
      y: Math.random() * fxCan.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    }));
  }
  window.addEventListener("resize", () => {
    initDots();
    if (state.tab === "core" && !$("app").hidden) {
      drawGauge();
      drawWave();
    }
  });
  initDots();

  function tickDots() {
    fxCtx.clearRect(0, 0, fxCan.width, fxCan.height);
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > fxCan.width) a.vx *= -1;
      if (a.y < 0 || a.y > fxCan.height) a.vy *= -1;

      fxCtx.beginPath();
      fxCtx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
      fxCtx.fillStyle = "rgba(45, 212, 191, 0.45)";
      fxCtx.fill();

      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 105) {
          fxCtx.beginPath();
          fxCtx.moveTo(a.x, a.y);
          fxCtx.lineTo(b.x, b.y);
          fxCtx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 105) * 0.14})`;
          fxCtx.lineWidth = 0.8;
          fxCtx.stroke();
        }
      }
    }
    requestAnimationFrame(tickDots);
  }
  tickDots();

  syncLiveBadge();
  renderSubscriptionPage();
})();
