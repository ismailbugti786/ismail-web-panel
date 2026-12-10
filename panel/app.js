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
    gear: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00f5d4" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="#a855f7"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#3b82f6" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    power: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v9"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    qrGrid: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    signal: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#00f5d4" stroke-width="2.2" stroke-linecap="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 20V4"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#a855f7" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>'
  };

  if (!document.getElementById("ismail-pro-styles")) {
    const st = document.createElement("style");
    st.id = "ismail-pro-styles";
    st.textContent = `
      #sheetWrap{overflow-y:auto;padding:16px}
      #sheet{max-height:86vh;overflow-y:auto;display:flex;flex-direction:column;gap:10px}
      .ip-pill-row{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px}
      .ip-stat-pill{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border-radius:12px;background:rgba(14,21,39,.85);border:1px solid rgba(0,245,212,.25);color:#e2e8f0;font-size:13px;font-weight:600;cursor:pointer;backdrop-filter:blur(10px)}
      .ip-full-fire{width:100%;padding:13px 16px;border:none;border-radius:14px;background:linear-gradient(135deg,#00f5d4 0%,#3b82f6 52%,#a855f7 100%);color:#030712;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 8px 26px rgba(0,245,212,.25);display:inline-flex;align-items:center;justify-content:center;gap:8px}
      .ip-proto-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
      .ip-proto-btn{padding:11px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.08);background:rgba(14,21,39,.85);color:#94a3b8;font-weight:800;font-size:12px;letter-spacing:.8px;cursor:pointer;transition:all .18s ease}
      .ip-proto-btn.on{background:linear-gradient(135deg,#00f5d4,#3b82f6);color:#030712;border-color:transparent;box-shadow:0 6px 20px rgba(0,245,212,.28)}
      .ip-search{width:100%;padding:12px 14px;border-radius:13px;border:1px solid rgba(0,245,212,.2);background:rgba(9,14,28,.9);color:#f8fafc;font-size:14px;outline:none;margin-top:12px}
      .ip-search:focus{border-color:#00f5d4;box-shadow:0 0 0 3px rgba(0,245,212,.14)}
      .ip-live-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border-radius:999px;background:rgba(0,245,212,.09);border:1px solid rgba(0,245,212,.26);color:#5eead4;font-size:12px;font-weight:700;margin:12px 0 16px}
      .ip-live-dot{width:8px;height:8px;border-radius:50%;background:#00f5d4;box-shadow:0 0 8px #00f5d4}
      .ip-acct-card{position:relative;background:linear-gradient(155deg,rgba(15,22,42,.86),rgba(9,13,26,.94));backdrop-filter:blur(16px);border:1px solid rgba(0,245,212,.24);border-radius:20px;padding:18px 16px;margin-bottom:15px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)}
      .ip-acct-card::after{content:"";position:absolute;right:0;bottom:0;width:30px;height:30px;border-right:3px solid #00f5d4;border-bottom:3px solid #8b5cf6;border-bottom-right-radius:20px;pointer-events:none}
      .ip-card-top{display:flex;align-items:flex-start;gap:12px;margin-bottom:14px}
      .ip-hex{width:44px;height:44px;flex-shrink:0;display:grid;place-items:center;font-weight:800;font-size:16px;color:#e2e8f0;background:rgba(30,41,59,.9);clip-path:polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0% 50%)}
      .ip-hex.hot{background:linear-gradient(135deg,#00f5d4,#8b5cf6);color:#030712}
      .ip-name-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
      .ip-uname{font-size:17px;font-weight:800;color:#f8fafc}
      .ip-tag-off{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.07);color:#94a3b8}
      .ip-tag-on{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(0,245,212,.16);color:#00f5d4;font-weight:700}
      .ip-sub-meta{font-size:12px;color:#94a3b8;margin-top:3px}
      .ip-uuid-row{display:flex;align-items:center;gap:8px;font-family:monospace;font-size:12px;color:#cbd5e1;margin-top:5px}
      .ip-quota-hdr{display:flex;justify-content:space-between;font-size:11px;font-weight:800;letter-spacing:.7px;margin-bottom:6px}
      .ip-bar-bg{height:6px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:14px}
      .ip-bar-fg{height:100%;border-radius:999px;background:linear-gradient(90deg,#00f5d4,#3b82f6,#ec4899)}
      .ip-grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}
      .ip-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}
      .ip-mini-box{background:rgba(7,11,22,.85);border:1px solid rgba(139,92,246,.18);border-radius:12px;padding:10px 11px}
      .ip-mini-lbl{font-size:10px;font-weight:800;letter-spacing:.6px;color:#94a3b8;margin-bottom:3px}
      .ip-mini-val{font-size:13px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ip-btn-row{display:flex;align-items:center;gap:8px}
      .ip-btn-info{flex:1;padding:10px 12px;border:none;border-radius:11px;background:linear-gradient(135deg,#00f5d4,#3b82f6);color:#030712;font-weight:800;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
      .ip-btn-dis{flex:1;padding:10px 12px;border-radius:11px;border:1px solid rgba(255,59,107,.32);background:rgba(30,14,26,.9);color:#ff7a9c;font-weight:700;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
      .ip-sq-btn{width:38px;height:38px;border-radius:11px;border:1px solid rgba(0,245,212,.2);background:rgba(15,23,42,.92);color:#cbd5e1;cursor:pointer;display:inline-grid;place-items:center;flex-shrink:0}
      .ip-sq-btn:hover{border-color:#00f5d4;color:#fff}
      .ip-step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0;align-items:end}
      .ip-step-grid .field{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%}
      .ip-step-box{display:flex;align-items:center;justify-content:space-between;background:rgba(7,11,22,.92);border:1px solid rgba(0,245,212,.22);border-radius:11px;padding:7px 6px;min-height:40px}
      .ip-step-btn{width:26px;height:26px;border:none;border-radius:7px;background:rgba(0,245,212,.16);color:#00f5d4;font-weight:800;font-size:15px;cursor:pointer}
      .ip-info-hero{background:linear-gradient(135deg,#00f5d4,#3b82f6,#8b5cf6);border-radius:13px;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;color:#030712;font-weight:800;margin:4px 0}
      .ip-kv{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;font-size:13px}
      .ip-kv-k{font-size:11px;font-weight:800;letter-spacing:.7px;color:#94a3b8}
      .ip-kv-val-wrap{display:inline-flex;align-items:center;gap:8px}
      .ip-payload{background:#060a14;border:1px solid rgba(0,245,212,.22);border-radius:11px;padding:11px;font-family:monospace;font-size:12px;line-height:1.45;color:#5eead4;word-break:break-all;margin:4px 0}
      .ip-qr-box{background:#fff;padding:10px;border-radius:14px;width:180px;height:180px;margin:4px auto;display:grid;place-items:center;box-shadow:0 0 24px rgba(0,245,212,.25)}
      .ip-uri-item{background:rgba(8,13,26,.92);border:1px solid rgba(139,92,246,.22);border-radius:11px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
    `;
    document.head.appendChild(st);
  }

  document.querySelectorAll("[data-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.i] || ""));
  document.querySelectorAll("[data-nav-i]").forEach((el) => (el.innerHTML = ICONS[el.dataset.navI] || ""));

  const state = {
    tab: "core",
    xrayProto: "VLESS",
    sshSearch: "",
    xraySearch: "",
    cpu: 10,
    memPct: 16,
    memText: "615.32 MB / 3.82 GB",
    storagePct: 4,
    storageText: "3.42 GB / 78.16 GB",
    downBps: 197,
    upBps: 127,
    totalGb: "25.01 GB",
    settings: {
      title: "ISMAIL WEBPANEL",
      host: "mr.ismailbugti.ggff.net",
      wsPath: "/ismail",
      banner: "ISMAIL BUGTI PREMIUM VPS",
      tgToken: "",
      tgChatId: ""
    },
    services: [
      { id: "haproxy", name: "HAProxy Quantum Router", desc: "Public 80 / 443 Multiplexer", mem: "running 43.89 MB", state: "running", icon: "gear" },
      { id: "nginx", name: "Nginx Router & TLS", desc: "ACME & Panel HTTPS", mem: "running 38.62 MB", state: "running", icon: "gear" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Direct Tunnel Ports 109 / 143", mem: "running 1.00 MB", state: "running", icon: "gear" },
      { id: "wsproxy", name: "iSMaiL WS-Proxy", desc: "GET /ismail 101 + Real-IP Bridge", mem: "running 13.41 MB", state: "running", icon: "gear" },
      { id: "xray", name: "Xray-Core Multi-Engine", desc: "VLESS · VMess · Trojan · XHTTP", mem: "running 39.84 MB", state: "running", icon: "bolt" },
      { id: "guard", name: "iSMaiL Guard", desc: "GB Quota · Expiry · IP Enforcer", mem: "running 15.75 MB", state: "running", icon: "gear" },
      { id: "tgbot", name: "Telegram Bot", desc: "Full User & Server Control", mem: "-", state: "stopped", icon: "send" },
      { id: "webpanel", name: "iSMaiL Webpanel", desc: "Command Deck", mem: "running 34.61 MB", state: "running", icon: "gear" }
    ],
    sshUsers: [
      {
        user: "ismailbaloch",
        pass: "bugti786",
        owner: "ismailbugti",
        days: 29,
        expiry: "2027-01-06",
        usedGb: 2.29,
        limitGb: 100,
        limit: 10,
        liveUsers: 0,
        status: "ACTIVE"
      },
      {
        user: "Yasir",
        pass: "7860",
        owner: "ismailbugti",
        days: 28,
        expiry: "2027-01-05",
        usedGb: 1.73,
        limitGb: 100,
        limit: 10,
        liveUsers: 1,
        status: "ACTIVE"
      }
    ],
    xrayUsers: [
      {
        name: "Umar",
        proto: "VLESS",
        uuid: "d9d20b76-2b10-4c65-8fc1-9920a1b4e701",
        wsPath: "/ismail-vless",
        days: 28,
        expiry: "2027-01-05",
        usedGb: 5.51,
        limitGb: 100,
        userLimit: 10,
        liveUsers: 0,
        status: "ACTIVE"
      },
      {
        name: "Wahab",
        proto: "VLESS",
        uuid: "f5b47d7a-a7ca-4adb-9b22-3041c8e2a910",
        wsPath: "/ismail-vless",
        days: 28,
        expiry: "2027-01-05",
        usedGb: 2.1,
        limitGb: 100,
        userLimit: 10,
        liveUsers: 0,
        status: "ACTIVE"
      }
    ],
    logs: [
      "[CORE] ISMAIL WEBPANEL v3.0 Quantum Deck started",
      "[SSH] WebSocket listener active on 80 / 443",
      "[XRAY] Multi-engine core ready"
    ]
  };

  const $ = (id) => document.getElementById(id);

  function addLog(msg) {
    const t = new Date().toTimeString().split(" ")[0];
    state.logs.unshift(`[${t}] ${msg}`);
  }

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    $("toasts").appendChild(t);
    setTimeout(() => t.remove(), 3200);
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
    const d = new Date(Date.now() + Number(days) * 86400000);
    return d.toISOString().slice(0, 10);
  }

  function getSshPayload() {
    const path = state.settings.wsPath || "/ismail";
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    return `GET ${path} HTTP/1.1[crlf]Host: ${host}[crlf]Upgrade: websocket[crlf]Connection: Upgrade[crlf][crlf]`;
  }

  function getSshFullText(u) {
    const path = state.settings.wsPath || "/ismail";
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    return [
      `=== ${state.settings.title} — SSH ACCOUNT ===`,
      `USERNAME: ${u.user}`,
      `PASSWORD: ${u.pass}`,
      `HOST / SNI: ${host}`,
      `EXPIRY: ${u.expiry} (${u.days}d)`,
      `GB LIMIT: ${u.limitGb === 0 ? "Unlimited" : u.limitGb + " GB"}`,
      `IP / USER LIMIT: ${u.limit === 0 ? "Unlimited" : u.limit + " Users"}`,
      `SSH DIRECT: 22, 109, 143`,
      `SSH SSL: 443`,
      `SSH WS: 80 -> ${path}`,
      `SSH WS SSL: 443 -> ${path}`,
      `PAYLOAD: ${getSshPayload()}`
    ].join("\n");
  }

  function buildXrayConfigs(x) {
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = x.wsPath || "/ismail-vless";
    const encPath = encodeURIComponent(path);
    const tag = encodeURIComponent(`${x.name}-${x.proto}`);

    if (x.proto === "TROJAN") {
      return [
        { label: "TROJAN WS Mux TLS (443) [Recommended]", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-Mux` },
        { label: "TROJAN WS TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-TLS` },
        { label: "TROJAN WS HTTP (80)", uri: `trojan://${x.uuid}@${host}:80?security=none&type=ws&host=${host}&path=${encPath}#${tag}-WS80` },
        { label: "TROJAN XHTTP TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=xhttp&host=${host}&sni=${host}&path=${encPath}#${tag}-XHTTP` },
        { label: "TROJAN gRPC TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=grpc&serviceName=ismail-grpc&sni=${host}#${tag}-gRPC` }
      ];
    }

    if (x.proto === "VMESS") {
      const mkVmess = (ps, port, tls, net, pth) => {
        const obj = { v: "2", ps, add: host, port: String(port), id: x.uuid, aid: "0", scy: "auto", net, type: "none", host, path: pth, tls, sni: tls ? host : "" };
        return "vmess://" + btoa(JSON.stringify(obj));
      };
      return [
        { label: "VMESS WS Mux TLS (443) [Recommended]", uri: mkVmess(`${x.name}-Mux`, 443, "tls", "ws", path) },
        { label: "VMESS WS TLS (443)", uri: mkVmess(`${x.name}-TLS`, 443, "tls", "ws", path) },
        { label: "VMESS WS HTTP (80)", uri: mkVmess(`${x.name}-WS80`, 80, "", "ws", path) },
        { label: "VMESS XHTTP TLS (443)", uri: mkVmess(`${x.name}-XHTTP`, 443, "tls", "xhttp", path) },
        { label: "VMESS gRPC TLS (443)", uri: mkVmess(`${x.name}-gRPC`, 443, "tls", "grpc", "ismail-grpc") }
      ];
    }

    return [
      { label: "VLESS WS Mux TLS (443) [Recommended]", uri: `vless://${x.uuid}@${host}:443?encryption=none&security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-Mux` },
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
          on = (((h >>> ((r * n + c) % 24)) ^ (r * 11 + c * 17)) & 1) === 1;
        }
        if (on) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#04060d"/>`);
      }
    }
    return `<svg viewBox="0 0 ${n} ${n}" width="156" height="156" shape-rendering="crispEdges">${rects.join("")}</svg>`;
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
      $("loginErr").textContent = "Enter operator ID and access key.";
      return;
    }
    $("meName").textContent = u;
    $("meAv").textContent = u[0].toUpperCase();
    $("login").hidden = true;
    $("app").hidden = false;
    addLog(`Operator "${u}" initialized session`);
    renderView("core");
    toast(`Quantum session active for ${u}`);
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

  window.openSshInfo = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = state.settings.wsPath || "/ismail";
    const payload = getSshPayload();

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="kicker">ACCOUNT INFO</div>
          <h3 style="font-family:var(--font-display);margin:2px 0 0">SSH Account: ${u.user}</h3>
        </div>
        <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>

      <div class="ip-info-hero">
        <span>${u.user}</span>
        <span style="font-size:12px;letter-spacing:.7px">SSH · WS · SSL</span>
      </div>

      <div style="border-bottom:1px dashed rgba(255,255,255,.14);padding-bottom:8px">
        <div class="ip-kv">
          <span class="ip-kv-k">USERNAME</span>
          <span class="ip-kv-val-wrap"><b>${u.user}</b> <button class="ip-sq-btn" type="button" onclick="copyText('${u.user}','Username')">${ICONS.copy}</button></span>
        </div>
        <div class="ip-kv">
          <span class="ip-kv-k">PASSWORD</span>
          <span class="ip-kv-val-wrap"><b>${u.pass}</b> <button class="ip-sq-btn" type="button" onclick="copyText('${u.pass}','Password')">${ICONS.copy}</button></span>
        </div>
        <div class="ip-kv">
          <span class="ip-kv-k">HOST / SNI</span>
          <span class="ip-kv-val-wrap mono tiny"><b>${host}</b> <button class="ip-sq-btn" type="button" onclick="copyText('${host}','Host')">${ICONS.copy}</button></span>
        </div>
        <div class="ip-kv">
          <span class="ip-kv-k">EXPIRY</span>
          <span>${u.expiry} (${u.days}d)</span>
        </div>
        <div class="ip-kv">
          <span class="ip-kv-k">LIMITS</span>
          <span><b>${u.limitGb === 0 ? "∞ GB" : u.limitGb + " GB"} · ${u.limit === 0 ? "∞ Users" : u.limit + " Users"}</b></span>
        </div>
      </div>

      <div class="kicker" style="margin-top:4px">PORTS &amp; ROUTING</div>
      <div style="border-bottom:1px dashed rgba(255,255,255,.14);padding-bottom:8px">
        <div class="ip-kv"><span class="ip-kv-k">SSH DIRECT</span><span class="mono">22, 109, 143</span></div>
        <div class="ip-kv"><span class="ip-kv-k">SSH SSL</span><span class="mono">443</span></div>
        <div class="ip-kv"><span class="ip-kv-k">SSH WS</span><span class="mono">80 → ${path}</span></div>
        <div class="ip-kv"><span class="ip-kv-k">SSH WS SSL</span><span class="mono">443 → ${path}</span></div>
      </div>

      <div class="kicker" style="margin-top:4px">HTTP INJECTOR / CUSTOM PAYLOAD</div>
      <div class="ip-payload">${payload}</div>

      <div style="display:flex;gap:8px;margin-top:4px">
        <button class="btn" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px" type="button" id="btnCopySshPayload">${ICONS.copy} Copy Payload</button>
        <button class="btn btn-flame" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px" type="button" id="btnCopySshFull">${ICONS.copy} Copy Full Account</button>
      </div>
    `);

    $("btnCopySshPayload").onclick = () => copyText(payload, "Payload");
    $("btnCopySshFull").onclick = () => copyText(getSshFullText(u), "Full SSH Account");
  };

  window.openSshModal = (editIdx = null) => {
    const existing = editIdx !== null ? state.sshUsers[editIdx] : null;
    let days = existing ? existing.days : 30;
    let gb = existing ? existing.limitGb : 100;
    let limit = existing ? existing.limit : 2;
    let userVal = existing ? existing.user : "";
    let passVal = existing ? existing.pass : "";

    function drawSshForm() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="kicker">SSH PROVISIONER</div>
            <h3 style="font-family:var(--font-display);margin:2px 0 0">${existing ? "Edit SSH Account" : "Create SSH Account"}</h3>
          </div>
          <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>

        <label class="field">
          <span>USERNAME</span>
          <input id="sshU" value="${userVal}" placeholder="Enter username" />
          <span class="tiny muted">a-z, A-Z, 0-9, _ - (max 31 chars)</span>
        </label>
        <label class="field">
          <span>PASSWORD</span>
          <input id="sshP" value="${passVal}" placeholder="Enter password" />
        </label>

        <div class="ip-step-grid">
          <div class="field">
            <span>DAYS</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-st="days:-1">−</button>
              <b>${days}</b>
              <button type="button" class="ip-step-btn" data-st="days:1">+</button>
            </div>
          </div>
          <div class="field">
            <span>GB (0=∞)</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-st="gb:-10">−</button>
              <b>${gb}</b>
              <button type="button" class="ip-step-btn" data-st="gb:10">+</button>
            </div>
          </div>
          <div class="field">
            <span>IP LIMIT (0=∞)</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-st="ip:-1">−</button>
              <b>${limit}</b>
              <button type="button" class="ip-step-btn" data-st="ip:1">+</button>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn btn-flame" style="flex:1" type="button" id="createSshBtn">${existing ? "Save Changes" : "Create SSH Account"}</button>
        </div>
      `);

      $("sheet").querySelectorAll("[data-st]").forEach((b) => {
        b.onclick = () => {
          userVal = $("sshU").value;
          passVal = $("sshP").value;
          const [k, d] = b.dataset.st.split(":");
          const delta = Number(d);
          if (k === "days") days = Math.max(1, days + delta);
          if (k === "gb") gb = Math.max(0, gb + delta);
          if (k === "ip") limit = Math.max(0, limit + delta);
          drawSshForm();
        };
      });

      $("createSshBtn").onclick = () => {
        const user = $("sshU").value.trim();
        const pass = $("sshP").value.trim();
        if (!user || !pass) return toast("Username and password required.");
        if (existing) {
          Object.assign(existing, { user, pass, days, expiry: calcExpiry(days), limitGb: gb, limit });
          addLog(`Updated SSH user "${user}"`);
          closeModal();
          renderView("tunnels");
          toast(`SSH account "${user}" updated`);
        } else {
          const item = {
            user,
            pass,
            owner: $("meName").textContent || "ismailbugti",
            days,
            expiry: calcExpiry(days),
            usedGb: 0,
            limitGb: gb,
            limit,
            liveUsers: 0,
            status: "ACTIVE"
          };
          state.sshUsers.unshift(item);
          addLog(`Created SSH user "${user}" (${gb === 0 ? "∞" : gb}GB, ${limit} IP)`);
          renderView("tunnels");
          openSshInfo(0);
          toast(`SSH account "${user}" created`);
        }
      };
    }

    drawSshForm();
  };

  window.toggleSshUser = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.status = u.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
    addLog(`SSH user "${u.user}" set to ${u.status}`);
    renderView("tunnels");
    toast(`${u.user}: ${u.status}`);
  };

  window.deleteSshUser = (idx) => {
    const removed = state.sshUsers[idx];
    state.sshUsers.splice(idx, 1);
    addLog(`Removed SSH user "${removed ? removed.user : idx}"`);
    renderView("tunnels");
    toast("SSH account deleted");
  };

  window.openXrayQr = (idx, linkIdx = 0) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    const configs = buildXrayConfigs(x);
    const active = configs[linkIdx] || configs[0];

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="kicker">XRAY URIS &amp; QR</div>
          <h3 style="font-family:var(--font-display);margin:2px 0 0">${x.name} · ${x.proto}</h3>
        </div>
        <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>

      <div class="ip-qr-box">${makeQrSvg(active.uri)}</div>
      <div style="text-align:center;font-size:12px;color:#00f5d4;font-weight:700">${active.label}</div>

      ${configs.map((cfg, i) => `
        <div class="ip-uri-item">
          <div style="min-width:0;flex:1">
            <div style="font-size:12px;font-weight:700;margin-bottom:2px">${cfg.label}</div>
            <div class="mono tiny muted" style="word-break:break-all">${cfg.uri.slice(0, 46)}...</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="ip-sq-btn" type="button" title="Show QR" onclick="openXrayQr(${idx}, ${i})">${ICONS.qrGrid}</button>
            <button class="ip-sq-btn" type="button" title="Copy Link" onclick="copyText('${cfg.uri}', '${x.proto} Link')">${ICONS.copy}</button>
          </div>
        </div>
      `).join("")}

      <button class="ip-full-fire" style="margin-top:4px" type="button" id="copyAllXrayBtn">${ICONS.copy} Copy All 5 Config Links</button>
    `);

    $("copyAllXrayBtn").onclick = () => {
      copyText(configs.map((c) => c.uri).join("\n"), "All 5 Config Links");
    };
  };

  window.openXrayModal = (editIdx = null) => {
    const existing = editIdx !== null ? state.xrayUsers[editIdx] : null;
    let nameVal = existing ? existing.name : "";
    let proto = existing ? existing.proto : state.xrayProto;
    let days = existing ? existing.days : 30;
    let gb = existing ? existing.limitGb : 100;
    let userLimit = existing ? existing.userLimit : 2;
    const genUuid = existing ? existing.uuid : (crypto.randomUUID ? crypto.randomUUID() : "7a12b34c-5d6e-4f70-8a9b-0123456789ab");

    function drawXrayForm() {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="kicker">XRAY HOT-PROVISION</div>
            <h3 style="font-family:var(--font-display);margin:2px 0 0">${existing ? "Edit" : "Create"} ${proto} Client</h3>
          </div>
          <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <label class="field">
            <span>USERNAME</span>
            <input id="xrN" value="${nameVal}" placeholder="Enter username" />
          </label>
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
          <div class="field">
            <span>DAYS</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-xst="days:-1">−</button>
              <b>${days}</b>
              <button type="button" class="ip-step-btn" data-xst="days:1">+</button>
            </div>
          </div>
          <div class="field">
            <span>GB (0=∞)</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-xst="gb:-10">−</button>
              <b>${gb}</b>
              <button type="button" class="ip-step-btn" data-xst="gb:10">+</button>
            </div>
          </div>
          <div class="field">
            <span>IP LIMIT (0=∞)</span>
            <div class="ip-step-box">
              <button type="button" class="ip-step-btn" data-xst="ip:-1">−</button>
              <b>${userLimit}</b>
              <button type="button" class="ip-step-btn" data-xst="ip:1">+</button>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn btn-flame" style="flex:1" type="button" id="createXrBtn">${existing ? "Save Client" : "Create Client"}</button>
        </div>
      `);

      $("xrP").onchange = (e) => {
        nameVal = $("xrN").value;
        proto = e.target.value;
        drawXrayForm();
      };

      $("sheet").querySelectorAll("[data-xst]").forEach((b) => {
        b.onclick = () => {
          nameVal = $("xrN").value;
          const [k, d] = b.dataset.xst.split(":");
          const delta = Number(d);
          if (k === "days") days = Math.max(1, days + delta);
          if (k === "gb") gb = Math.max(0, gb + delta);
          if (k === "ip") userLimit = Math.max(0, userLimit + delta);
          drawXrayForm();
        };
      });

      $("createXrBtn").onclick = () => {
        const name = $("xrN").value.trim();
        if (!name) return toast("Username required.");
        if (existing) {
          Object.assign(existing, { name, proto, wsPath: `/ismail-${proto.toLowerCase()}`, days, expiry: calcExpiry(days), limitGb: gb, userLimit });
          addLog(`Updated Xray user "${name}" (${proto})`);
          closeModal();
          renderView("xray");
          toast(`Xray account "${name}" updated`);
        } else {
          state.xrayProto = proto;
          state.xrayUsers.unshift({
            name,
            proto,
            uuid: genUuid,
            wsPath: `/ismail-${proto.toLowerCase()}`,
            days,
            expiry: calcExpiry(days),
            usedGb: 0,
            limitGb: gb,
            userLimit,
            liveUsers: 0,
            status: "ACTIVE"
          });
          addLog(`Created Xray user "${name}" (${proto}, ${gb === 0 ? "∞" : gb}GB, ${userLimit} IP)`);
          renderView("xray");
          openXrayQr(0, 0);
          toast(`Xray account "${name}" created`);
        }
      };
    }

    drawXrayForm();
  };

  window.toggleXrayUser = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.status = x.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
    addLog(`Xray user "${x.name}" set to ${x.status}`);
    renderView("xray");
    toast(`${x.name}: ${x.status}`);
  };

  window.deleteXrayUser = (idx) => {
    const removed = state.xrayUsers[idx];
    state.xrayUsers.splice(idx, 1);
    addLog(`Removed Xray user "${removed ? removed.name : idx}"`);
    renderView("xray");
    toast("Xray account deleted");
  };

  window.openServiceSheet = (id) => {
    const svc = state.services.find((s) => s.id === id);
    if (!svc) return;
    openModal(`
      <h3 style="font-family:var(--font-display)">${svc.name}</h3>
      <p class="tiny muted">${svc.desc}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">
        <button class="btn btn-flame" onclick="setSvcState('${svc.id}','running')">Start</button>
        <button class="btn" onclick="setSvcState('${svc.id}','running')">Restart</button>
        <button class="btn danger" onclick="setSvcState('${svc.id}','stopped')">Stop</button>
        <button class="btn" onclick="toast('${svc.name}: ${svc.mem}');document.getElementById('sheetWrap').hidden=true">Logs</button>
      </div>
    `);
  };

  window.setSvcState = (id, nextState) => {
    const svc = state.services.find((s) => s.id === id);
    if (!svc) return;
    svc.state = nextState;
    svc.mem = nextState === "running" ? "running 26.40 MB" : "-";
    addLog(`Service "${svc.name}" set to ${nextState}`);
    closeModal();
    renderView(state.tab);
    toast(`${svc.name}: ${nextState}`);
  };

  function drawReactor() {
    const c = $("reactorCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cx = 120, cy = 120;
    ctx.clearRect(0, 0, 240, 240);

    const rings = [
      { r: 102, color: "#00f5d4", frac: 0.34 },
      { r: 88, color: "#3b82f6", frac: 0.26 },
      { r: 74, color: "#8b5cf6", frac: 0.20 },
      { r: 60, color: "#ec4899", frac: 0.14 }
    ];

    rings.forEach((rg, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 7;
      ctx.stroke();

      const start = -Math.PI * 0.4 + idx * 0.15;
      const end = start + Math.PI * 2 * rg.frac;
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, start, end);
      ctx.strokeStyle = rg.color;
      ctx.shadowColor = rg.color;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.shadowBlur = 0;
    });
  }

  function renderView(tab) {
    state.tab = tab;
    const bh = $("bayHead");
    const v = $("view");

    if (tab === "core") {
      bh.innerHTML = `
        <div>
          <div class="kicker">QUANTUM DECK · LIVE TELEMETRY</div>
          <div class="bay-title">Core</div>
          <div class="bay-sub">Real-time reactor load, multiplexed 80/443 health &amp; interactive service tiles</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" id="syncBtn">↻ Sync Telemetry</button>
          <button class="btn-launcher" id="launcherBtn">⚡ Quantum Boost</button>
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
                <span class="m-dot-wrap"><i class="m-dot red"></i><span>THROUGHPUT</span></span>
                <span class="mono" style="text-align:right">↓ ${state.downBps} B/s</span>
              </div>
              <div class="m-sub">↑ ${state.upBps} B/s · total ${state.totalGb}</div>
            </div>
          </div>
        </section>

        <section class="matrix-card">
          <div class="matrix-head">
            <div class="matrix-title">QUANTUM<br/>SERVICE<br/>MATRIX</div>
            <div class="matrix-hint">Tap any module to Start, Restart, Stop, or view Logs</div>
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
        addLog("Telemetry synced");
        renderView("core");
        toast("Telemetry synced");
      };
      $("launcherBtn").onclick = () => {
        addLog("Quantum Boost triggered");
        toast("Quantum Boost activated");
      };
    } else if (tab === "tunnels") {
      const q = state.sshSearch.toLowerCase();
      const filtered = state.sshUsers
        .map((u, idx) => ({ u, idx }))
        .filter(({ u }) => u.user.toLowerCase().includes(q) || (u.owner || "").toLowerCase().includes(q));
      const liveTotal = state.sshUsers.reduce((acc, u) => acc + (u.status === "ACTIVE" ? (u.liveUsers || 0) : 0), 0);

      bh.innerHTML = `
        <div>
          <div class="kicker">SSH · WS · SSL</div>
          <div class="bay-title">SSH Accounts</div>
          <div class="bay-sub">Direct (22, 109, 143) · SSL (443) · WebSocket (80/443 → ${state.settings.wsPath || "/ismail"})</div>
        </div>
      `;

      v.innerHTML = `
        <div class="ip-pill-row">
          <button class="ip-stat-pill" type="button" onclick="toast('Connected IPs: ${liveTotal}')">${ICONS.signal} Connected IPs (${liveTotal})</button>
          <button class="ip-stat-pill" type="button" onclick="toast('Live SSH Users: ${liveTotal}')">${ICONS.pulse} Live Users (${liveTotal})</button>
        </div>

        <button class="ip-full-fire" type="button" onclick="openSshModal()">+ Create SSH Account</button>

        <input class="ip-search" id="sshSearchBox" type="search" placeholder="Search SSH account..." value="${state.sshSearch}" />

        <div class="ip-live-badge">
          <span class="ip-live-dot"></span>
          <span>${filtered.length} accounts · live 2s</span>
        </div>

        ${filtered.map(({ u, idx }) => {
          const pct = u.limitGb > 0 ? Math.min(100, Math.round((u.usedGb / u.limitGb) * 100)) : 10;
          const badge = u.status !== "ACTIVE"
            ? `<span class="ip-tag-off">disabled</span>`
            : u.liveUsers > 0
            ? `<span class="ip-tag-on">● ${u.liveUsers} online</span>`
            : `<span class="ip-tag-off">● offline</span>`;
          return `
            <div class="ip-acct-card">
              <div class="ip-card-top">
                <div class="ip-hex ${u.liveUsers > 0 ? "hot" : ""}">${u.user[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div class="ip-name-row">
                    <span class="ip-uname">${u.user}</span>
                    ${badge}
                  </div>
                  <div class="ip-sub-meta">owner ${u.owner || "ismailbugti"} · exp ${u.expiry} (${u.days}d)</div>
                </div>
              </div>

              <div class="ip-quota-hdr">
                <span class="muted">DATA QUOTA</span>
                <span>${Number(u.usedGb || 0).toFixed(2)} GB / ${u.limitGb === 0 ? "∞ GB" : u.limitGb + " GB"}</span>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${pct}%"></div></div>

              <div class="ip-grid-2">
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">USER / IP LIMIT</div>
                  <div class="ip-mini-val">${u.limit === 0 ? "∞ Users" : u.limit + " Users"}</div>
                </div>
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">LIVE USERS</div>
                  <div class="ip-mini-val">${u.liveUsers || 0}</div>
                </div>
              </div>

              <div class="ip-btn-row">
                <button class="ip-btn-info" type="button" onclick="openSshInfo(${idx})">Info</button>
                <button class="ip-btn-dis" type="button" onclick="toggleSshUser(${idx})">${ICONS.power} ${u.status === "ACTIVE" ? "Disable" : "Enable"}</button>
                <button class="ip-sq-btn" type="button" title="Edit" onclick="openSshModal(${idx})">${ICONS.edit}</button>
                <button class="ip-sq-btn" type="button" title="Delete" onclick="deleteSshUser(${idx})">${ICONS.trash}</button>
              </div>
            </div>
          `;
        }).join("")}
      `;

      $("sshSearchBox").oninput = (e) => {
        state.sshSearch = e.target.value;
        renderView("tunnels");
        const box = $("sshSearchBox");
        if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
      };
    } else if (tab === "xray") {
      const q = state.xraySearch.toLowerCase();
      const filtered = state.xrayUsers
        .map((x, idx) => ({ x, idx }))
        .filter(({ x }) => x.proto === state.xrayProto && x.name.toLowerCase().includes(q));
      const liveTotal = state.xrayUsers.reduce((acc, x) => acc + (x.status === "ACTIVE" ? (x.liveUsers || 0) : 0), 0);

      bh.innerHTML = `
        <div>
          <div class="kicker">XRAY CORE</div>
          <div class="bay-title">Xray Accounts</div>
          <div class="bay-sub">Zero-downtime VLESS · VMess · Trojan over WS, gRPC &amp; XHTTP on 80 / 443</div>
        </div>
      `;

      v.innerHTML = `
        <div class="ip-pill-row">
          <button class="ip-stat-pill" type="button" onclick="toast('Connected Xray IPs: ${liveTotal}')">${ICONS.signal} Connected IPs (${liveTotal})</button>
          <button class="ip-stat-pill" type="button" onclick="toast('Live Xray Users: ${liveTotal}')">${ICONS.pulse} Live Users (${liveTotal})</button>
        </div>

        <button class="ip-full-fire" type="button" onclick="openXrayModal()">+ Create ${state.xrayProto}</button>

        <div class="ip-proto-tabs">
          ${["VLESS", "VMESS", "TROJAN"].map((p) => `
            <button type="button" class="ip-proto-btn ${state.xrayProto === p ? "on" : ""}" data-xrproto="${p}">${p}</button>
          `).join("")}
        </div>

        <input class="ip-search" id="xraySearchBox" type="search" placeholder="Search ${state.xrayProto} client..." value="${state.xraySearch}" />

        <div class="ip-live-badge">
          <span class="ip-live-dot"></span>
          <span>${filtered.length} clients · live 2s</span>
        </div>

        ${filtered.length === 0 ? `
          <div class="ip-acct-card"><div class="muted tiny">No ${state.xrayProto} accounts yet. Click "+ Create ${state.xrayProto}" to add one.</div></div>
        ` : filtered.map(({ x, idx }) => {
          const pct = x.limitGb > 0 ? Math.min(100, Math.round((x.usedGb / x.limitGb) * 100)) : 10;
          return `
            <div class="ip-acct-card">
              <div class="ip-card-top">
                <div class="ip-hex ${x.liveUsers > 0 ? "hot" : ""}">${x.name[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div class="ip-name-row">
                    <span class="ip-uname">${x.name}</span>
                    <span class="ip-tag-off">● ${x.status === "ACTIVE" ? "offline" : "disabled"}</span>
                  </div>
                  <div class="ip-sub-meta">${x.proto} · cap ${x.userLimit === 0 ? "∞" : x.userLimit} Users · exp ${x.expiry}</div>
                  <div class="ip-uuid-row">
                    <span>${x.uuid.slice(0, 22)}...</span>
                    <button class="ip-sq-btn" style="width:30px;height:30px" type="button" onclick="copyText('${x.uuid}','UUID')">${ICONS.copy}</button>
                  </div>
                </div>
              </div>

              <div class="ip-quota-hdr">
                <span class="muted">TRAFFIC</span>
                <span>${Number(x.usedGb || 0).toFixed(2)} GB / ${x.limitGb === 0 ? "∞ GB" : x.limitGb + " GB"}</span>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${pct}%"></div></div>

              <div class="ip-grid-3">
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">LIVE USERS</div>
                  <div class="ip-mini-val">${x.liveUsers || 0}</div>
                </div>
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">WS PATH</div>
                  <div class="ip-mini-val">${x.wsPath}</div>
                </div>
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">EXPIRY</div>
                  <div class="ip-mini-val">${x.days}d</div>
                </div>
              </div>

              <div class="ip-btn-row">
                <button class="ip-btn-info" type="button" onclick="openXrayQr(${idx}, 0)">${ICONS.qrGrid} Links &amp; QR</button>
                <button class="ip-btn-dis" type="button" onclick="toggleXrayUser(${idx})">${ICONS.power} ${x.status === "ACTIVE" ? "Disable" : "Enable"}</button>
                <button class="ip-sq-btn" type="button" title="Edit" onclick="openXrayModal(${idx})">${ICONS.edit}</button>
                <button class="ip-sq-btn" type="button" title="Delete" onclick="deleteXrayUser(${idx})">${ICONS.trash}</button>
              </div>
            </div>
          `;
        }).join("")}
      `;

      v.querySelectorAll("[data-xrproto]").forEach((btn) => {
        btn.onclick = () => {
          state.xrayProto = btn.dataset.xrproto;
          renderView("xray");
        };
      });

      $("xraySearchBox").oninput = (e) => {
        state.xraySearch = e.target.value;
        renderView("xray");
        const box = $("xraySearchBox");
        if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
      };
    } else if (tab === "engine") {
      bh.innerHTML = `
        <div>
          <div class="kicker">DAEMON CONTROL</div>
          <div class="bay-title">Engine</div>
          <div class="bay-sub">Start, restart, or stop core VPS services</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          ${state.services.map((s) => `
            <div class="row-between">
              <div>
                <b>${s.name}</b>
                <div class="tiny mono ${s.state === "running" ? "st-run" : "st-stop"}">${s.state} · ${s.mem}</div>
              </div>
              <div style="display:flex;gap:6px">
                <button class="btn sm btn-flame" onclick="setSvcState('${s.id}','running')">Restart</button>
                <button class="btn sm danger" onclick="setSvcState('${s.id}','stopped')">Stop</button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (tab === "telemetry") {
      bh.innerHTML = `
        <div>
          <div class="kicker">HOST HARDWARE</div>
          <div class="bay-title">VPS Info</div>
          <div class="bay-sub">System specifications &amp; network ports</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <div class="row-between"><span class="muted">OS</span><b>Ubuntu 24.04 LTS x86_64</b></div>
          <div class="row-between"><span class="muted">SSH Banner</span><span class="mono">SSH-2.0-ISMAIL-Server</span></div>
          <div class="row-between"><span class="muted">Host / CDN</span><span class="mono">${state.settings.host}</span></div>
          <div class="row-between"><span class="muted">Active Ports</span><span class="mono">22, 80, 109, 143, 443</span></div>
        </div>
      `;
    } else if (tab === "forge") {
      bh.innerHTML = `
        <div>
          <div class="kicker">PANEL CONFIG</div>
          <div class="bay-title">Settings</div>
          <div class="bay-sub">Customize panel title, host domain, and banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <label class="field"><span>PANEL TITLE</span><input id="cfgTitle" value="${state.settings.title}" /></label>
          <label class="field"><span>DOMAIN / HOST</span><input id="cfgHost" value="${state.settings.host}" /></label>
          <label class="field"><span>WEBSOCKET PATH</span><input id="cfgPath" value="${state.settings.wsPath}" /></label>
          <label class="field"><span>SSH BANNER</span><input id="cfgBanner" value="${state.settings.banner}" /></label>
          <button class="btn btn-flame" id="saveCfgBtn">Save Settings</button>
        </div>
      `;
      $("saveCfgBtn").onclick = () => {
        state.settings.title = $("cfgTitle").value.trim() || "ISMAIL WEBPANEL";
        state.settings.host = $("cfgHost").value.trim();
        state.settings.wsPath = $("cfgPath").value.trim() || "/ismail";
        state.settings.banner = $("cfgBanner").value.trim();
        addLog("Updated panel settings");
        toast("Settings saved");
      };
    } else if (tab === "admins") {
      bh.innerHTML = `
        <div>
          <div class="kicker">ACCESS CONTROL</div>
          <div class="bay-title">Admins</div>
          <div class="bay-sub">Panel owner &amp; operator accounts</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card table-wrap">
          <table>
            <thead><tr><th>Admin</th><th>Role</th><th>Status</th></tr></thead>
            <tbody><tr><td><b>ISMAIL BUGTI</b></td><td class="mono">SUPER</td><td><span class="st-run">active</span></td></tr></tbody>
          </table>
        </div>
      `;
    } else if (tab === "signals") {
      bh.innerHTML = `
        <div>
          <div class="kicker">ALERTS &amp; BOT</div>
          <div class="bay-title">Telegram</div>
          <div class="bay-sub">Configure Telegram bot token and chat ID</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <label class="field"><span>BOT TOKEN</span><input id="tgTok" placeholder="123456789:AA..." value="${state.settings.tgToken}" /></label>
          <label class="field"><span>CHAT ID</span><input id="tgChat" placeholder="Enter chat ID" value="${state.settings.tgChatId}" /></label>
          <button class="btn btn-flame" id="saveTgBtn">Save Telegram Config</button>
        </div>
      `;
      $("saveTgBtn").onclick = () => {
        state.settings.tgToken = $("tgTok").value.trim();
        state.settings.tgChatId = $("tgChat").value.trim();
        addLog("Updated Telegram bot config");
        toast("Telegram config saved");
      };
    } else {
      bh.innerHTML = `
        <div>
          <div class="kicker">EVENT LOGS</div>
          <div class="bay-title">List</div>
          <div class="bay-sub">Recent actions inside ISMAIL WEBPANEL</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card mono tiny">
          ${state.logs.map((l) => `<div style="padding:6px 0;border-bottom:1px solid var(--border-subtle)">${l}</div>`).join("")}
        </div>
      `;
    }
  }

  const items = [
    { k: "core", label: "Core Dashboard" },
    { k: "tunnels", label: "SSH Accounts" },
    { k: "xray", label: "Xray Accounts" },
    { k: "engine", label: "Engine Control" },
    { k: "telemetry", label: "VPS Info" },
    { k: "forge", label: "Settings" },
    { k: "admins", label: "Admins" },
    { k: "signals", label: "Telegram Bot" },
    { k: "audit", label: "Activity List" }
  ];

  function renderPalette(q) {
    const f = items.filter((it) => it.label.toLowerCase().includes(q.toLowerCase()) || it.k.includes(q.toLowerCase()));
    $("paletteList").innerHTML = f.map((it) => `<li data-k="${it.k}"><span>${it.label}</span><span class="mono tiny muted">${it.k}</span></li>`).join("");
    $("paletteList").querySelectorAll("li").forEach((li) => {
      li.onclick = () => {
        const go = li.dataset.k;
        document.querySelectorAll(".sb-item").forEach((b) => b.classList.toggle("on", b.dataset.go === go));
        $("paletteWrap").hidden = true;
        renderView(go);
      };
    });
  }

  $("btnPalette").onclick = () => {
    $("paletteWrap").hidden = false;
    $("paletteInput").value = "";
    renderPalette("");
    $("paletteInput").focus();
  };
  $("paletteInput").oninput = (e) => renderPalette(e.target.value);
  $("paletteWrap").onclick = (e) => {
    if (e.target === $("paletteWrap")) $("paletteWrap").hidden = true;
  };
  $("btnMe").onclick = () => {
    $("app").hidden = true;
    $("login").hidden = false;
    toast("Session locked");
  };

  /* ═════════════ CYBER CONSTELLATION & AURORA BEAMS ═════════════ */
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

  const nodes = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * eCan.width,
    y: Math.random() * eCan.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 0.9,
    c: i % 2 === 0 ? "0, 245, 212" : "139, 92, 246"
  }));

  const beams = Array.from({ length: 28 }, (_, i) => ({
    x: Math.random() * 268,
    y: fCan.height + Math.random() * 140,
    r: Math.random() * 26 + 12,
    vy: -(Math.random() * 1.6 + 0.7),
    life: Math.random(),
    hue: i % 2 === 0 ? "0, 245, 212" : "139, 92, 246"
  }));

  function loop() {
    eCtx.clearRect(0, 0, eCan.width, eCan.height);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > eCan.width) n.vx *= -1;
      if (n.y < 0 || n.y > eCan.height) n.vy *= -1;

      eCtx.beginPath();
      eCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      eCtx.fillStyle = `rgba(${n.c}, 0.75)`;
      eCtx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          eCtx.beginPath();
          eCtx.moveTo(n.x, n.y);
          eCtx.lineTo(m.x, m.y);
          eCtx.strokeStyle = `rgba(0, 245, 212, ${(1 - dist / 115) * 0.16})`;
          eCtx.lineWidth = 0.8;
          eCtx.stroke();
        }
      }
    }

    fCtx.clearRect(0, 0, fCan.width, fCan.height);
    fCtx.globalCompositeOperation = "lighter";
    for (const b of beams) {
      b.y += b.vy;
      b.x += Math.sin(b.y * 0.025) * 0.7;
      b.life -= 0.005;
      if (b.life <= 0 || b.y < fCan.height * 0.15) {
        b.x = Math.random() * fCan.width;
        b.y = fCan.height + 16;
        b.life = 1;
      }
      const g = fCtx.createRadialGradient(b.x, b.y, 1, b.x, b.y, b.r);
      g.addColorStop(0, `rgba(${b.hue}, ${b.life * 0.35})`);
      g.addColorStop(1, `rgba(${b.hue}, 0)`);
      fCtx.fillStyle = g;
      fCtx.beginPath();
      fCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.globalCompositeOperation = "source-over";
    requestAnimationFrame(loop);
  }
  loop();
})();
