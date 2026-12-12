(() => {
  const ICONS = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    core: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ssh: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffbe0b" stroke-width="2"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    vps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
    admins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ffbe0b" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="#ffbe0b"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ff2a85" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    power: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v9"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    qrGrid: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    signal: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffbe0b" stroke-width="2.2" stroke-linecap="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 20V4"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ff2a85" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffbe0b" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    server: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#38bdf8" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg>',
    wave: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ffbe0b" stroke-width="2"><rect x="2" y="4" width="20" height="15" rx="2"/><path d="M6 14l4-4 3 3 5-5"/></svg>'
  };

  if (!document.getElementById("ismail-stream-styles")) {
    const st = document.createElement("style");
    st.id = "ismail-stream-styles";
    st.textContent = `
      #sheetWrap{overflow-y:auto;padding:16px}
      #sheet{max-height:86vh;overflow-y:auto;display:flex;flex-direction:column;gap:10px}
      .reactor-card .metrics-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 14px;align-items:start}
      .reactor-card .metrics-grid > div{display:flex;flex-direction:column;gap:4px;min-width:0}
      .reactor-card .m-head{display:flex;align-items:center;justify-content:space-between;gap:6px;white-space:nowrap}
      .reactor-card .m-dot-wrap{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:11px;font-weight:800;letter-spacing:.5px}
      .reactor-card .m-head .mono{white-space:nowrap;font-size:11px;flex-shrink:0}
      .reactor-card .m-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;line-height:1.35}
      .ip-core-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}
      .ip-core-tile{position:relative;background:linear-gradient(155deg,rgba(28,14,56,.94),rgba(9,6,22,.98));border:1px solid rgba(168,85,247,.32);border-radius:20px;padding:15px 13px;display:flex;flex-direction:column;justify-content:space-between;min-height:138px;cursor:pointer;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.48)}
      .ip-core-tile::before{content:"";position:absolute;top:0;left:10%;right:10%;height:2px;background:linear-gradient(90deg,#ff2a85,#ff6b00,#ffbe0b);opacity:.72}
      .ip-core-tile:hover{border-color:#ffbe0b;box-shadow:0 0 22px rgba(255,107,0,.22);transform:translateY(-2px)}
      .ip-core-top{display:flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;letter-spacing:.9px;color:#f3e8ff}
      .ip-core-top svg{width:15px;height:15px;flex-shrink:0}
      .ip-core-big{font-family:var(--font-display);font-size:1.95rem;font-weight:800;line-height:1.05;margin:8px 0 4px;color:#fff}
      .ip-core-big span{font-size:0.95rem;color:#cbd5e1;font-weight:600}
      .ip-core-sub{font-size:12px;color:#d8b4fe;line-height:1.35}
      .ip-core-foot{font-family:var(--font-mono);font-size:11.5px;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ip-stream-card{background:linear-gradient(155deg,rgba(28,14,56,.94),rgba(9,6,22,.98));border:1px solid rgba(255,107,0,.36);border-radius:22px;padding:17px 15px;box-shadow:0 14px 36px rgba(0,0,0,.52)}
      .ip-stream-hdr{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px}
      .ip-stream-title{display:flex;align-items:center;gap:8px;font-family:var(--font-display);font-size:0.86rem;font-weight:800;letter-spacing:1.1px;color:#fff}
      .ip-stream-rates{font-family:var(--font-mono);font-size:11.5px;color:#00f5d4;text-align:right;white-space:nowrap}
      .ip-stream-canvas{width:100%;height:112px;display:block;border-radius:14px;background:rgba(7,4,18,.88);border:1px solid rgba(168,85,247,.22)}
      .ip-pill-row{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:13px}
      .ip-stat-pill{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(32,15,66,.92),rgba(14,9,32,.96));border:1px solid rgba(255,107,0,.34);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer}
      .ip-full-fire{width:100%;padding:13px 16px;border:none;border-radius:14px;background:linear-gradient(135deg,#ff2a85 0%,#ff6b00 50%,#ffbe0b 100%);color:#060412;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 8px 26px rgba(255,107,0,.34);display:inline-flex;align-items:center;justify-content:center;gap:8px}
      .ip-proto-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:13px 0}
      .ip-proto-btn{padding:11px 8px;border-radius:12px;border:1px solid rgba(168,85,247,.28);background:rgba(24,12,50,.92);color:#e9d5ff;font-weight:800;font-size:12px;letter-spacing:.8px;cursor:pointer}
      .ip-proto-btn.on{background:linear-gradient(90deg,#ec4899 0%,#ff595e 34%,#ff6b00 68%,#ffbe0b 100%);color:#060412;border:1px solid rgba(255,255,255,.35);box-shadow:0 0 18px rgba(255,107,0,.45),inset 0 0 10px rgba(255,255,255,.24)}
      .ip-search{width:100%;padding:12px 14px;border-radius:13px;border:1px solid rgba(168,85,247,.34);background:rgba(11,7,26,.94);color:#fff;font-size:14px;outline:none;margin-top:11px}
      .ip-search:focus{border-color:#ffbe0b;box-shadow:0 0 0 3px rgba(255,190,11,.2)}
      .ip-live-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border-radius:999px;background:linear-gradient(90deg,rgba(0,245,212,.14),rgba(255,107,0,.14));border:1px solid rgba(0,245,212,.36);color:#67e8f9;font-size:12px;font-weight:700;margin:12px 0 15px}
      .ip-live-dot{width:8px;height:8px;border-radius:50%;background:#00f5d4;box-shadow:0 0 8px #00f5d4}
      .ip-acct-card{position:relative;background:linear-gradient(155deg,rgba(28,14,56,.92),rgba(9,6,22,.97));backdrop-filter:blur(16px);border:1px solid rgba(255,107,0,.35);border-radius:20px;padding:17px 15px;margin-bottom:14px;overflow:hidden;box-shadow:0 14px 36px rgba(0,0,0,.52)}
      .ip-acct-card::before{content:"";position:absolute;top:0;left:6%;right:6%;height:2px;background:linear-gradient(90deg,#ff2a85,#ff6b00,#ffbe0b);pointer-events:none}
      .ip-acct-card::after{content:"";position:absolute;right:0;bottom:0;width:28px;height:28px;border-right:2.5px solid #ffbe0b;border-bottom:2.5px solid #ff2a85;border-bottom-right-radius:20px;pointer-events:none}
      .ip-card-top{display:flex;align-items:flex-start;gap:12px;margin-bottom:13px}
      .ip-hex{width:44px;height:44px;flex-shrink:0;display:grid;place-items:center;font-weight:800;font-size:16px;color:#fff;background:linear-gradient(135deg,#7e22ce,#db2777);clip-path:polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0% 50%)}
      .ip-hex.hot{background:linear-gradient(135deg,#ff6b00,#ffbe0b);color:#060412}
      .ip-name-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
      .ip-uname{font-size:17px;font-weight:800;color:#fff}
      .ip-tag-off{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(148,163,184,.16);color:#cbd5e1}
      .ip-tag-on{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(0,245,212,.18);color:#00f5d4;font-weight:700}
      .ip-sub-meta{font-size:12px;color:#d8b4fe;margin-top:3px}
      .ip-uuid-row{display:flex;align-items:center;gap:8px;font-family:monospace;font-size:12px;color:#e2e8f0;margin-top:5px}
      .ip-quota-hdr{display:flex;justify-content:space-between;font-size:11px;font-weight:800;letter-spacing:.5px;margin-bottom:6px;gap:6px}
      .ip-bar-bg{height:8px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin-bottom:13px}
      .ip-bar-fg{height:100%;border-radius:999px;background:linear-gradient(90deg,#00f5d4,#ff6b00,#ffbe0b)}
      .ip-grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin-bottom:11px}
      .ip-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:11px}
      .ip-mini-box{background:rgba(10,6,24,.92);border:1px solid rgba(168,85,247,.25);border-radius:12px;padding:10px 10px;min-width:0}
      .ip-mini-lbl{font-size:10px;font-weight:800;letter-spacing:.5px;color:#c084fc;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ip-mini-val{font-size:12.5px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ip-btn-row{display:flex;align-items:center;gap:7px}
      .ip-btn-info{flex:1;padding:10px 11px;border:none;border-radius:12px;background:linear-gradient(135deg,#ff2a85,#ff6b00,#ffbe0b);color:#060412;font-weight:800;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
      .ip-btn-dis{flex:1;padding:10px 11px;border-radius:12px;border:1px solid rgba(255,42,133,.45);background:linear-gradient(135deg,rgba(82,12,46,.92),rgba(42,8,28,.96));color:#fda4af;font-weight:700;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
      .ip-sq-btn{width:37px;height:37px;border-radius:11px;border:1px solid rgba(168,85,247,.3);background:rgba(24,13,52,.94);color:#e9d5ff;cursor:pointer;display:inline-grid;place-items:center;flex-shrink:0}
      .ip-sq-btn:hover{border-color:#ffbe0b;color:#fff}
      .ip-step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0;align-items:end}
      .ip-step-grid .field{display:flex;flex-direction:column;justify-content:space-between;gap:6px;height:100%}
      .ip-step-box{display:flex;align-items:center;justify-content:space-between;background:rgba(10,6,24,.94);border:1px solid rgba(168,85,247,.3);border-radius:12px;padding:7px 6px;min-height:40px}
      .ip-step-btn{width:26px;height:26px;border:none;border-radius:8px;background:rgba(255,107,0,.22);color:#ffbe0b;font-weight:800;font-size:15px;cursor:pointer}
      .ip-info-hero{background:linear-gradient(135deg,#ff2a85,#ff6b00,#ffbe0b);border-radius:14px;padding:13px 15px;display:flex;justify-content:space-between;align-items:center;color:#060412;font-weight:800;margin:4px 0}
      .ip-kv{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;font-size:13px}
      .ip-kv-k{font-size:11px;font-weight:800;letter-spacing:.7px;color:#c084fc}
      .ip-kv-val-wrap{display:inline-flex;align-items:center;gap:8px}
      .ip-payload{background:#090517;border:1px solid rgba(255,107,0,.32);border-radius:12px;padding:11px;font-family:monospace;font-size:12px;line-height:1.45;color:#00f5d4;word-break:break-all;margin:4px 0}
      .ip-qr-box{background:#fff;padding:10px;border-radius:14px;width:180px;height:180px;margin:4px auto;display:grid;place-items:center}
      .ip-uri-item{background:rgba(14,8,32,.95);border:1px solid rgba(168,85,247,.28);border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
      .ip-banner-box{background:#090517;border:1px dashed rgba(255,190,11,.45);border-radius:12px;padding:10px 12px;font-family:monospace;font-size:12px;color:#fde047}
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
    cpu: 12,
    loadText: "0.34 · 0.16 · 0.05",
    memPct: 18,
    memText: "692.40 MB / 3.82 GB",
    storagePct: 4,
    storageText: "3.48 GB / 78.16 GB",
    downKb: "1.52 KB/s",
    upKb: "4.56 KB/s",
    totalGb: "53.41 GB",
    sslDays: 82,
    vpsIp: "172.104.189.194",
    vpsOs: "Ubuntu 24.04.5 LTS",
    vpsUptime: "up 5d 0h 48m",
    streamHistory: [12, 16, 14, 19, 15, 17, 25, 42, 26, 18, 16, 20, 15, 14, 18, 16, 14],
    settings: {
      title: "ISMAIL WEBPANEL",
      host: "mr.ismailbugti.ggff.net",
      wsPath: "/ismail",
      banner: "OWNER: iSMaiL_BuGTi · ISMAIL BUGTI VPS · ULTRA FAST ROUTE",
      tgToken: "",
      tgChatId: "",
      tgNotifyLogin: true,
      tgNotifyQuota: true
    },
    admins: [
      { name: "iSMaiL_BuGTi", role: "SUPER", status: "active" }
    ],
    services: [
      { id: "haproxy", name: "HAProxy Router", desc: "Public 80 / 443 Multiplexer", mem: "running 44.12 MB", state: "running", icon: "gear" },
      { id: "nginx", name: "Nginx Router & TLS", desc: "ACME & Panel HTTPS", mem: "running 39.05 MB", state: "running", icon: "gear" },
      { id: "dropbear", name: "Dropbear SSH", desc: "Direct Tunnel Ports 109 / 143", mem: "running 1.05 MB", state: "running", icon: "gear" },
      { id: "wsproxy", name: "iSMaiL WS-Proxy", desc: "GET /ismail 101 + Real-IP Bridge", mem: "running 13.84 MB", state: "running", icon: "gear" },
      { id: "xray", name: "Xray-Core Engine", desc: "VLESS · VMess · Trojan · XHTTP", mem: "running 41.20 MB", state: "running", icon: "bolt" },
      { id: "guard", name: "iSMaiL Guard", desc: "GB Quota · Expiry · IP Enforcer", mem: "running 16.10 MB", state: "running", icon: "gear" },
      { id: "tgbot", name: "Telegram Bot", desc: "Full User & Server Control", mem: "-", state: "stopped", icon: "send" },
      { id: "webpanel", name: "iSMaiL Webpanel", desc: "Command Deck", mem: "running 35.18 MB", state: "running", icon: "gear" }
    ],
    sshUsers: [],
    xrayUsers: [],
    logs: [
      "[CORE] ISMAIL WEBPANEL initialized · OWNER: iSMaiL_BuGTi",
      "[SSH] 0 SSH accounts active",
      "[XRAY] 0 Xray accounts active"
    ]
  };

  const $ = (id) => document.getElementById(id);

  function addLog(msg) {
    const t = new Date().toTimeString().split(" ")[0];
    state.logs.unshift(`[${t}] ${msg}`);
    if (state.logs.length > 80) state.logs.pop();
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

  function getSubLink(type, key) {
    const base = `${window.location.origin}${window.location.pathname}`;
    return `${base}#sub/${type}/${encodeURIComponent(key)}`;
  }
  window.getSubLink = getSubLink;

  function getUsageStats(usedGb, limitGb) {
    const used = Number(usedGb || 0);
    if (!limitGb || limitGb <= 0) {
      return {
        usedText: `${used.toFixed(2)} GB`,
        remText: "Unlimited (∞)",
        totalText: "∞ GB",
        pct: 12
      };
    }
    const rem = Math.max(0, limitGb - used);
    const pct = Math.min(100, Math.round((used / limitGb) * 100));
    return {
      usedText: `${used.toFixed(2)} GB`,
      remText: `${rem.toFixed(2)} GB`,
      totalText: `${limitGb} GB`,
      pct
    };
  }

  function getSshPayload() {
    const path = state.settings.wsPath || "/ismail";
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    return `GET ${path} HTTP/1.1[crlf]Host: ${host}[crlf]Upgrade: websocket[crlf]Connection: Upgrade[crlf][crlf]`;
  }

  function getSshFullText(u) {
    const path = state.settings.wsPath || "/ismail";
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const st = getUsageStats(u.usedGb, u.limitGb);
    return [
      `=== ${state.settings.title} — SSH ACCOUNT ===`,
      `USERNAME: ${u.user}`,
      `PASSWORD: ${u.pass}`,
      `HOST / SNI: ${host}`,
      `EXPIRY: ${u.expiry} (${u.days}d)`,
      `USED GB: ${st.usedText}`,
      `REMAINING GB: ${st.remText}`,
      `TOTAL QUOTA: ${st.totalText}`,
      `IP / USER LIMIT: ${u.limit === 0 ? "Unlimited" : u.limit + " Users"}`,
      `SUBSCRIPTION LINK: ${getSubLink("ssh", u.user)}`,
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
        { label: "TROJAN WS Mux TLS (443)", uri: `trojan://${x.uuid}@${host}:443?security=tls&type=ws&host=${host}&sni=${host}&path=${encPath}#${tag}-Mux` },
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
        { label: "VMESS WS Mux TLS (443)", uri: mkVmess(`${x.name}-Mux`, 443, "tls", "ws", path) },
        { label: "VMESS WS TLS (443)", uri: mkVmess(`${x.name}-TLS`, 443, "tls", "ws", path) },
        { label: "VMESS WS HTTP (80)", uri: mkVmess(`${x.name}-WS80`, 80, "", "ws", path) },
        { label: "VMESS XHTTP TLS (443)", uri: mkVmess(`${x.name}-XHTTP`, 443, "tls", "xhttp", path) },
        { label: "VMESS gRPC TLS (443)", uri: mkVmess(`${x.name}-gRPC`, 443, "tls", "grpc", "ismail-grpc") }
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
          on = (((h >>> ((r * n + c) % 24)) ^ (r * 11 + c * 17)) & 1) === 1;
        }
        if (on) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#060412"/>`);
      }
    }
    return `<svg viewBox="0 0 ${n} ${n}" width="156" height="156" shape-rendering="crispEdges">${rects.join("")}</svg>`;
  }

  function renderSubscriptionPage() {
    const h = window.location.hash || "";
    const match = h.match(/^#sub\/(ssh|xray)\/(.+)$/);
    const subEl = $("subView");
    if (!match) {
      subEl.hidden = true;
      return false;
    }

    const type = match[1];
    const key = decodeURIComponent(match[2]);
    let account = null;

    if (type === "ssh") {
      account = state.sshUsers.find((u) => u.user === key);
    } else {
      account = state.xrayUsers.find((x) => x.name === key || x.uuid === key);
    }

    $("login").hidden = true;
    $("app").hidden = true;
    subEl.hidden = false;

    if (!account) {
      subEl.innerHTML = `
        <div class="sub-card">
          <div class="kicker">SUBSCRIPTION PORTAL</div>
          <h2 style="font-family:var(--font-display)">Account Not Found</h2>
          <p class="tiny muted">Subscription key "${key}" is not found in current session.</p>
          <button class="btn btn-flame" type="button" onclick="window.location.hash='';location.reload()">Back to Panel</button>
        </div>
      `;
      return true;
    }

    const name = type === "ssh" ? account.user : account.name;
    const st = getUsageStats(account.usedGb, account.limitGb);
    const subUrl = getSubLink(type, name);
    const extraHtml = type === "xray"
      ? buildXrayConfigs(account).slice(0, 2).map((c) => `
          <div class="ip-uri-item">
            <div style="min-width:0;flex:1">
              <div style="font-size:12px;font-weight:700">${c.label}</div>
              <div class="mono tiny muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.uri}</div>
            </div>
            <button class="ip-sq-btn" type="button" onclick="copyText('${c.uri}','Config Link')">${ICONS.copy}</button>
          </div>
        `).join("")
      : `<div class="ip-payload">${getSshPayload()}</div>`;

    subEl.innerHTML = `
      <div class="sub-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="kicker">${state.settings.title} · SUBSCRIPTION</div>
            <h2 style="font-family:var(--font-display);font-size:1.45rem">${name}</h2>
          </div>
          <span class="${account.status === "ACTIVE" ? "ip-tag-on" : "ip-tag-off"}">${account.status}</span>
        </div>

        <div class="sub-hero-stats">
          <div class="sub-stat-box">
            <div class="ip-mini-lbl">USED GB</div>
            <div class="sub-stat-num" style="color:#00f5d4">${st.usedText}</div>
          </div>
          <div class="sub-stat-box">
            <div class="ip-mini-lbl">REMAINING GB</div>
            <div class="sub-stat-num" style="color:#ffbe0b">${st.remText}</div>
          </div>
          <div class="sub-stat-box">
            <div class="ip-mini-lbl">TOTAL QUOTA</div>
            <div class="sub-stat-num" style="color:#ff6b00">${st.totalText}</div>
          </div>
        </div>

        <div>
          <div class="ip-quota-hdr">
            <span class="muted">DATA USAGE</span>
            <span>${st.pct}% USED</span>
          </div>
          <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>
        </div>

        <div class="ip-grid-2">
          <div class="ip-mini-box">
            <div class="ip-mini-lbl">EXPIRY DATE</div>
            <div class="ip-mini-val">${account.expiry} (${account.days}d)</div>
          </div>
          <div class="ip-mini-box">
            <div class="ip-mini-lbl">PROTOCOL / ROUTE</div>
            <div class="ip-mini-val">${type === "ssh" ? "SSH · WS · SSL" : account.proto}</div>
          </div>
        </div>

        <div class="kicker" style="margin-top:2px">${type === "ssh" ? "SSH PAYLOAD" : "QUICK CONFIG LINKS"}</div>
        ${extraHtml}

        <div style="display:flex;gap:8px;margin-top:4px">
          <button class="btn" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.copy} Copy Sub Link</button>
          <button class="btn btn-flame" style="flex:1" type="button" onclick="window.location.hash='';location.reload()">Open Panel</button>
        </div>
      </div>
    `;
    return true;
  }

  window.addEventListener("hashchange", () => {
    renderSubscriptionPage();
  });

  function updateClock() {
    if ($("hudClock")) $("hudClock").textContent = new Date().toTimeString().split(" ")[0];
    if ($("loginStreamRate")) $("loginStreamRate").textContent = `↓ ${state.downKb} · ↑ ${state.upKb}`;
  }
  setInterval(updateClock, 1000);
  updateClock();

  setInterval(() => {
    if (!state.liveAuto) return;
    state.cpu = Math.max(8, Math.min(38, state.cpu + Math.floor(Math.random() * 5) - 2));
    state.memPct = Math.max(15, Math.min(34, state.memPct + Math.floor(Math.random() * 3) - 1));
    const dVal = (0.8 + Math.random() * 7.5).toFixed(2);
    const uVal = (1.2 + Math.random() * 8.4).toFixed(2);
    state.downKb = `${dVal} KB/s`;
    state.upKb = `${uVal} KB/s`;

    const nextSample = Math.max(8, Math.min(46, Math.round((Number(dVal) + Number(uVal)) * 2.4)));
    state.streamHistory.push(nextSample);
    if (state.streamHistory.length > 22) state.streamHistory.shift();

    if (!$("app").hidden) {
      let addedGb = 0;
      state.sshUsers.forEach((u) => {
        if (u.status === "ACTIVE" && Math.random() > 0.65) {
          u.usedGb = Number((u.usedGb + 0.01).toFixed(2));
          addedGb += 0.01;
        }
      });
      state.xrayUsers.forEach((x) => {
        if (x.status === "ACTIVE" && Math.random() > 0.65) {
          x.usedGb = Number((x.usedGb + 0.02).toFixed(2));
          addedGb += 0.02;
        }
      });
      if (addedGb > 0) {
        state.totalGb = (Number(state.totalGb.split(" ")[0]) + addedGb).toFixed(2) + " GB";
      }

      if (state.tab === "core" && !document.activeElement.closest("#sheetWrap, #paletteWrap")) {
        renderView("core");
      }
    }
    updateClock();
  }, 2000);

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
    addLog(`Admin "${u}" logged in`);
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
    const account = type === "ssh"
      ? state.sshUsers.find((u) => u.user === key)
      : state.xrayUsers.find((x) => x.name === key);
    const st = account ? getUsageStats(account.usedGb, account.limitGb) : { usedText: "0.00 GB", remText: "0.00 GB", totalText: "0 GB", pct: 0 };

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="kicker">SUBSCRIPTION LINK</div>
          <h3 style="font-family:var(--font-display);margin:2px 0 0">${key} (${type.toUpperCase()})</h3>
        </div>
        <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>

      <div class="sub-hero-stats">
        <div class="sub-stat-box">
          <div class="ip-mini-lbl">USED</div>
          <div class="sub-stat-num" style="color:#00f5d4">${st.usedText}</div>
        </div>
        <div class="sub-stat-box">
          <div class="ip-mini-lbl">LEFT</div>
          <div class="sub-stat-num" style="color:#ffbe0b">${st.remText}</div>
        </div>
        <div class="sub-stat-box">
          <div class="ip-mini-lbl">QUOTA</div>
          <div class="sub-stat-num" style="color:#ff6b00">${st.totalText}</div>
        </div>
      </div>

      <div class="ip-payload">${subUrl}</div>

      <div style="display:flex;gap:8px;margin-top:4px">
        <button class="btn" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.copy} Copy Link</button>
        <button class="btn btn-flame" style="flex:1" type="button" onclick="closeModal();window.location.hash='#sub/${type}/${encodeURIComponent(key)}';renderSubscriptionPage()">Preview Page</button>
      </div>
    `);
  };

  window.resetSshQuota = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.usedGb = 0;
    addLog(`Reset data quota for SSH user "${u.user}"`);
    renderView("tunnels");
    toast(`${u.user} quota reset to 0.00 GB`);
  };

  window.renewSshDays = (idx, addDays = 30) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    u.days += addDays;
    u.expiry = calcExpiry(u.days);
    addLog(`Extended SSH user "${u.user}" by +${addDays} days`);
    renderView("tunnels");
    toast(`${u.user} extended +${addDays}d`);
  };

  window.openSshInfo = (idx) => {
    const u = state.sshUsers[idx];
    if (!u) return;
    const host = state.settings.host || "mr.ismailbugti.ggff.net";
    const path = state.settings.wsPath || "/ismail";
    const payload = getSshPayload();
    const st = getUsageStats(u.usedGb, u.limitGb);
    const subUrl = getSubLink("ssh", u.user);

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
          <span class="ip-kv-k">USED / LEFT</span>
          <span><b>${st.usedText} used · ${st.remText} left</b></span>
        </div>
        <div class="ip-kv">
          <span class="ip-kv-k">SUB LINK</span>
          <span class="ip-kv-val-wrap"><button class="btn sm" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.link} Copy Sub</button></span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px">
        <button class="btn sm" type="button" onclick="resetSshQuota(${idx});openSshInfo(${idx})">${ICONS.refresh} Reset GB</button>
        <button class="btn sm" type="button" onclick="renewSshDays(${idx},30);openSshInfo(${idx})">+30 Days</button>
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
            owner: $("meName").textContent || "admin",
            days,
            expiry: calcExpiry(days),
            usedGb: 0,
            limitGb: gb,
            limit,
            liveUsers: 1,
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

  window.rotateXrayUuid = (idx) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    x.uuid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(16)}-8b4c-4e12-9a01-5510a9e2c771`;
    addLog(`Rotated UUID for Xray user "${x.name}"`);
    renderView("xray");
    openXrayQr(idx, 0);
    toast(`New UUID generated for ${x.name}`);
  };

  window.openXrayQr = (idx, linkIdx = 0) => {
    const x = state.xrayUsers[idx];
    if (!x) return;
    const configs = buildXrayConfigs(x);
    const active = configs[linkIdx] || configs[0];
    const subUrl = getSubLink("xray", x.name);

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="kicker">XRAY URIS, SUB &amp; QR</div>
          <h3 style="font-family:var(--font-display);margin:2px 0 0">${x.name} · ${x.proto}</h3>
        </div>
        <button class="ip-sq-btn" type="button" onclick="closeModal()">${ICONS.x}</button>
      </div>

      <div class="ip-qr-box">${makeQrSvg(active.uri)}</div>
      <div style="text-align:center;font-size:12px;color:#00f5d4;font-weight:700">${active.label}</div>

      <div style="display:flex;gap:8px">
        <button class="btn sm" style="flex:1" type="button" onclick="copyText('${subUrl}','Subscription Link')">${ICONS.link} Copy Sub Link</button>
        <button class="btn sm" style="flex:1" type="button" onclick="rotateXrayUuid(${idx})">${ICONS.refresh} Rotate UUID</button>
      </div>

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
            <div class="kicker">XRAY PROVISIONER</div>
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
      <div class="ip-banner-box">PID Status: ${svc.state.toUpperCase()} · Memory: ${svc.mem}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">
        <button class="btn btn-flame" onclick="setSvcState('${svc.id}','running')">Start</button>
        <button class="btn" onclick="setSvcState('${svc.id}','running')">Restart</button>
        <button class="btn danger" onclick="setSvcState('${svc.id}','stopped')">Stop</button>
        <button class="btn" onclick="toast('${svc.name}: ${svc.mem}');closeModal()">Logs</button>
      </div>
    `);
  };

  window.setSvcState = (id, nextState) => {
    const svc = state.services.find((s) => s.id === id);
    if (!svc) return;
    svc.state = nextState;
    svc.mem = nextState === "running" ? `running ${(12 + Math.random() * 28).toFixed(2)} MB` : "-";
    addLog(`Service "${svc.name}" set to ${nextState}`);
    closeModal();
    renderView(state.tab);
    toast(`${svc.name}: ${nextState}`);
  };

  window.restartAllServices = () => {
    state.services.forEach((s) => {
      s.state = "running";
      s.mem = `running ${(12 + Math.random() * 28).toFixed(2)} MB`;
    });
    addLog("Restarted all core VPS services");
    renderView("engine");
    toast("All services restarted");
  };

  window.openAddAdminModal = () => {
    openModal(`
      <div>
        <div class="kicker">ACCESS CONTROL</div>
        <h3 style="font-family:var(--font-display);margin:2px 0 0">Add Panel Operator</h3>
      </div>
      <label class="field"><span>ADMIN USERNAME</span><input id="admName" placeholder="Enter username" /></label>
      <label class="field">
        <span>ROLE</span>
        <select id="admRole">
          <option value="SUPER">SUPER</option>
          <option value="RESELLER">RESELLER</option>
        </select>
      </label>
      <div style="display:flex;gap:8px;margin-top:6px">
        <button class="btn" style="flex:1" onclick="closeModal()">Cancel</button>
        <button class="btn btn-flame" style="flex:1" id="saveAdmBtn">Add Admin</button>
      </div>
    `);
    $("saveAdmBtn").onclick = () => {
      const name = $("admName").value.trim();
      const role = $("admRole").value;
      if (!name) return toast("Enter admin username");
      state.admins.push({ name, role, status: "active" });
      addLog(`Added admin "${name}" (${role})`);
      closeModal();
      renderView("admins");
      toast(`Admin "${name}" added`);
    };
  };

  window.deleteAdmin = (idx) => {
    if (state.admins.length <= 1) return toast("At least one admin must remain");
    const removed = state.admins[idx];
    state.admins.splice(idx, 1);
    addLog(`Removed admin "${removed.name}"`);
    renderView("admins");
    toast("Admin removed");
  };

  function drawReactor() {
    const c = $("reactorCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cx = 120, cy = 120;
    ctx.clearRect(0, 0, 240, 240);

    const rings = [
      { r: 102, color: "#ff2a85", frac: Math.min(0.95, 0.25 + state.cpu / 100) },
      { r: 88, color: "#ff6b00", frac: Math.min(0.95, 0.22 + state.memPct / 100) },
      { r: 74, color: "#ffbe0b", frac: 0.32 },
      { r: 60, color: "#a855f7", frac: 0.2 }
    ];

    rings.forEach((rg, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 7;
      ctx.stroke();

      const start = -Math.PI * 0.42 + idx * 0.14;
      const end = start + Math.PI * 2 * rg.frac;
      ctx.beginPath();
      ctx.arc(cx, cy, rg.r, start, end);
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.stroke();
    });
  }

  function drawStreamGraph() {
    const can = $("streamCanvas");
    if (!can) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = can.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width || 340));
    const h = 112;
    can.width = w * dpr;
    can.height = h * dpr;

    const ctx = can.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(168, 85, 247, 0.12)";
    ctx.lineWidth = 1;
    for (let y = 24; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const pts = state.streamHistory;
    if (!pts.length) return;
    const stepX = w / Math.max(1, pts.length - 1);
    const coords = pts.map((val, idx) => {
      const norm = Math.min(1, Math.max(0.06, val / 50));
      return {
        x: idx * stepX,
        y: h - 14 - norm * (h - 28)
      };
    });

    const gradFill = ctx.createLinearGradient(0, 0, w, 0);
    gradFill.addColorStop(0, "rgba(0, 245, 212, 0.22)");
    gradFill.addColorStop(0.55, "rgba(255, 107, 0, 0.22)");
    gradFill.addColorStop(1, "rgba(255, 190, 11, 0.2)");

    ctx.beginPath();
    ctx.moveTo(coords[0].x, h);
    coords.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(coords[coords.length - 1].x, h);
    ctx.closePath();
    ctx.fillStyle = gradFill;
    ctx.fill();

    const gradLine = ctx.createLinearGradient(0, 0, w, 0);
    gradLine.addColorStop(0, "#00f5d4");
    gradLine.addColorStop(0.55, "#ff6b00");
    gradLine.addColorStop(1, "#ffbe0b");

    ctx.beginPath();
    coords.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = gradLine;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    coords.forEach((p, i) => {
      if (i % 2 === 0 || i === coords.length - 1) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = i === coords.length - 1 ? "#ffbe0b" : "#00f5d4";
        ctx.fill();
      }
    });
  }

  function renderView(tab) {
    state.tab = tab;
    const bh = $("bayHead");
    const v = $("view");

    if (tab === "core") {
      const runningCount = state.services.filter((s) => s.state === "running").length;
      const sshLiveCount = state.sshUsers.reduce((acc, u) => acc + (u.status === "ACTIVE" ? (u.liveUsers || 0) : 0), 0);

      bh.innerHTML = `
        <div>
          <div class="kicker">COMMAND DECK · LIVE TELEMETRY</div>
          <div class="bay-title">Core</div>
          <div class="bay-sub">Real-time reactor load, multiplexed 80/443 health &amp; interactive service tiles</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" id="syncBtn">↻ Sync</button>
          <button class="btn-launcher" id="launcherBtn">✦ Flame Launcher</button>
        </div>
      `;

      v.innerHTML = `
        <section class="reactor-card">
          <div class="reactor-ring-wrap">
            <canvas id="reactorCanvas" width="240" height="240" style="position:absolute;inset:0"></canvas>
            <div class="reactor-center">
              <div class="reactor-pct">${state.cpu}<span>%</span></div>
              <div class="reactor-lbl">${state.cpu > 35 ? "HEAVY" : "OPTIMAL"}</div>
            </div>
          </div>

          <div class="metrics-grid">
            <div>
              <div class="m-head">
                <span class="m-dot-wrap"><i class="m-dot red"></i><span>CPU CORE</span></span>
                <span class="mono">${state.cpu}%</span>
              </div>
              <div class="m-sub">load ${state.loadText}</div>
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
                <span class="mono">↓ ${state.downKb}</span>
              </div>
              <div class="m-sub">↑ ${state.upKb} · ${state.totalGb}</div>
            </div>
          </div>
        </section>

        <section class="ip-core-grid">
          <div class="ip-core-tile" onclick="switchTab('tunnels')">
            <div class="ip-core-top">${ICONS.ssh}<span>SSH ACCOUNTS</span></div>
            <div class="ip-core-big" style="color:#ffbe0b">${state.sshUsers.length} <span>accounts</span></div>
            <div class="ip-core-sub"><span style="color:#00f5d4">●</span> ${sshLiveCount} live</div>
            <div class="ip-core-foot" style="color:#d8b4fe">path ${state.settings.wsPath || "/ismail"}</div>
          </div>

          <div class="ip-core-tile" onclick="switchTab('forge')">
            <div class="ip-core-top">${ICONS.lock}<span>SSL &amp; DOMAIN</span></div>
            <div class="ip-core-big" style="color:#ff6b00">${state.sslDays} <span>days valid</span></div>
            <div class="ip-core-sub"><span style="color:#00f5d4">●</span> TLS Active</div>
            <div class="ip-core-foot" style="color:#67e8f9">${state.settings.host}</div>
          </div>

          <div class="ip-core-tile" onclick="switchTab('engine')">
            <div class="ip-core-top">${ICONS.gear}<span>FLAME STACK</span></div>
            <div class="ip-core-big" style="color:#ff2a85">${runningCount} <span>/ ${state.services.length} active</span></div>
            <div class="ip-core-sub">Daemons Online</div>
            <div class="ip-core-foot" style="color:#ffbe0b">80 · 443 · 109 · 143</div>
          </div>

          <div class="ip-core-tile" onclick="switchTab('telemetry')">
            <div class="ip-core-top">${ICONS.server}<span>VPS INFO</span></div>
            <div class="ip-core-big" style="font-size:1.15rem;color:#38bdf8">${state.vpsIp}</div>
            <div class="ip-core-sub">${state.vpsOs}</div>
            <div class="ip-core-foot" style="color:#00f5d4">${state.vpsUptime}</div>
          </div>
        </section>

        <section class="ip-stream-card">
          <div class="ip-stream-hdr">
            <div class="ip-stream-title">${ICONS.wave}<span>LIVE FLAME STREAM</span></div>
            <div class="ip-stream-rates">↓ ${state.downKb} · ↑ ${state.upKb}</div>
          </div>
          <canvas id="streamCanvas" class="ip-stream-canvas"></canvas>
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
      drawStreamGraph();

      $("syncBtn").onclick = () => {
        state.cpu = Math.floor(10 + Math.random() * 24);
        state.downKb = `${(1.1 + Math.random() * 6.5).toFixed(2)} KB/s`;
        state.upKb = `${(1.4 + Math.random() * 7.2).toFixed(2)} KB/s`;
        addLog("Telemetry manually synced");
        renderView("core");
        updateClock();
        toast("Telemetry synced");
      };
      $("launcherBtn").onclick = () => {
        addLog("Flame Launcher triggered");
        toast("Flame Launcher active");
      };
    } else if (tab === "tunnels") {
      const q = state.sshSearch.toLowerCase();
      const filtered = state.sshUsers
        .map((u, idx) => ({ u, idx }))
        .filter(({ u }) => u.user.toLowerCase().includes(q) || (u.owner || "").toLowerCase().includes(q));
      const liveTotal = state.sshUsers.reduce((acc, u) => acc + (u.status === "ACTIVE" ? (u.liveUsers || 0) : 0), 0);

      bh.innerHTML = `
        <div>
          <div class="kicker">SSH · WS · SSL · SUBSCRIPTION</div>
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

        <input class="ip-search" id="sshSearchBox" type="search" placeholder="Search SSH account or owner..." value="${state.sshSearch}" />

        <div class="ip-live-badge">
          <span class="ip-live-dot"></span>
          <span>${filtered.length} accounts · live 2s</span>
        </div>

        ${filtered.length === 0 ? `
          <div class="ip-acct-card"><div class="muted tiny">No SSH accounts yet (0). Tap "+ Create SSH Account" to add one.</div></div>
        ` : filtered.map(({ u, idx }) => {
          const st = getUsageStats(u.usedGb, u.limitGb);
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
                  <div class="ip-sub-meta">owner ${u.owner || "admin"} · exp ${u.expiry} (${u.days}d)</div>
                </div>
              </div>

              <div class="ip-quota-hdr">
                <span class="muted">USED: ${st.usedText} · LEFT: ${st.remText}</span>
                <span>${st.usedText} / ${st.totalText}</span>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>

              <div class="ip-grid-2">
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">USER / IP LIMIT</div>
                  <div class="ip-mini-val">${u.limit === 0 ? "∞ Users" : u.limit + " Users"}</div>
                </div>
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">REMAINING GB</div>
                  <div class="ip-mini-val">${st.remText}</div>
                </div>
              </div>

              <div style="display:flex;gap:8px;margin-bottom:10px">
                <button class="btn sm" style="flex:1" type="button" onclick="openSubModal('ssh','${u.user}')">${ICONS.link} Sub Link</button>
                <button class="btn sm" style="flex:1" type="button" onclick="resetSshQuota(${idx})">${ICONS.refresh} Reset GB</button>
                <button class="btn sm" style="flex:1" type="button" onclick="renewSshDays(${idx},30)">+30d</button>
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
          <div class="kicker">XRAY CORE · SUBSCRIPTION</div>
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
          <div class="ip-acct-card"><div class="muted tiny">No ${state.xrayProto} accounts yet (0). Tap "+ Create ${state.xrayProto}" to add one.</div></div>
        ` : filtered.map(({ x, idx }) => {
          const st = getUsageStats(x.usedGb, x.limitGb);
          return `
            <div class="ip-acct-card">
              <div class="ip-card-top">
                <div class="ip-hex ${x.liveUsers > 0 ? "hot" : ""}">${x.name[0].toUpperCase()}</div>
                <div style="flex:1;min-width:0">
                  <div class="ip-name-row">
                    <span class="ip-uname">${x.name}</span>
                    <span class="${x.liveUsers > 0 ? "ip-tag-on" : "ip-tag-off"}">● ${x.status !== "ACTIVE" ? "disabled" : (x.liveUsers > 0 ? x.liveUsers + " online" : "offline")}</span>
                  </div>
                  <div class="ip-sub-meta">${x.proto} · cap ${x.userLimit === 0 ? "∞" : x.userLimit} Users · exp ${x.expiry}</div>
                  <div class="ip-uuid-row">
                    <span>${x.uuid.slice(0, 22)}...</span>
                    <button class="ip-sq-btn" style="width:30px;height:30px" type="button" title="Copy UUID" onclick="copyText('${x.uuid}','UUID')">${ICONS.copy}</button>
                    <button class="ip-sq-btn" style="width:30px;height:30px" type="button" title="Rotate UUID" onclick="rotateXrayUuid(${idx})">${ICONS.refresh}</button>
                  </div>
                </div>
              </div>

              <div class="ip-quota-hdr">
                <span class="muted">USED: ${st.usedText} · LEFT: ${st.remText}</span>
                <span>${st.usedText} / ${st.totalText}</span>
              </div>
              <div class="ip-bar-bg"><div class="ip-bar-fg" style="width:${st.pct}%"></div></div>

              <div class="ip-grid-3">
                <div class="ip-mini-box">
                  <div class="ip-mini-lbl">REMAINING</div>
                  <div class="ip-mini-val">${st.remText}</div>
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

              <div style="display:flex;gap:8px;margin-bottom:10px">
                <button class="btn sm" style="flex:1" type="button" onclick="openSubModal('xray','${x.name}')">${ICONS.link} Sub Link</button>
                <button class="btn sm" style="flex:1" type="button" onclick="copyText('${getSubLink("xray", x.name)}','Subscription Link')">${ICONS.copy} Copy Sub</button>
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
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="restartAllServices()">↻ Restart All Services</button>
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
          <div class="bay-sub">System specifications, SSH banner &amp; network ports</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <div class="row-between"><span class="muted">IP Address</span><span class="mono">${state.vpsIp}</span></div>
          <div class="row-between"><span class="muted">OS</span><b>${state.vpsOs}</b></div>
          <div class="row-between"><span class="muted">Uptime</span><span class="mono">${state.vpsUptime}</span></div>
          <div class="row-between"><span class="muted">SSH Banner</span><span class="mono">SSH-2.0-ISMAIL-Server</span></div>
          <div class="row-between"><span class="muted">Host / CDN</span><span class="mono">${state.settings.host}</span></div>
          <div class="row-between"><span class="muted">Active Ports</span><span class="mono">22, 80, 109, 143, 443</span></div>
          <div class="row-between"><span class="muted">Total Traffic</span><span class="mono">${state.totalGb}</span></div>
          <div class="ip-banner-box">${state.settings.banner}</div>
        </div>
      `;
    } else if (tab === "forge") {
      bh.innerHTML = `
        <div>
          <div class="kicker">PANEL CONFIG</div>
          <div class="bay-title">Settings</div>
          <div class="bay-sub">Customize panel title, host domain, WebSocket path, and banner</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <label class="field"><span>PANEL TITLE</span><input id="cfgTitle" value="${state.settings.title}" /></label>
          <label class="field"><span>DOMAIN / HOST</span><input id="cfgHost" value="${state.settings.host}" /></label>
          <label class="field"><span>WEBSOCKET PATH</span><input id="cfgPath" value="${state.settings.wsPath}" /></label>
          <label class="field"><span>SSH BANNER</span><input id="cfgBanner" value="${state.settings.banner}" /></label>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button class="btn" style="flex:1" type="button" id="copyCfgBtn">Export Config</button>
            <button class="btn btn-flame" style="flex:1" type="button" id="saveCfgBtn">Save Settings</button>
          </div>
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
      $("copyCfgBtn").onclick = () => {
        copyText(JSON.stringify(state.settings, null, 2), "Panel Config JSON");
      };
    } else if (tab === "admins") {
      bh.innerHTML = `
        <div>
          <div class="kicker">ACCESS CONTROL</div>
          <div class="bay-title">Admins</div>
          <div class="bay-sub">Panel owner &amp; operator accounts</div>
        </div>
        <div class="head-actions">
          <button class="btn-launcher" type="button" onclick="openAddAdminModal()">+ Add Operator</button>
        </div>
      `;
      v.innerHTML = `
        <div class="card table-wrap">
          <table>
            <thead><tr><th>Admin</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${state.admins.map((a, i) => `
                <tr>
                  <td><b>${a.name}</b></td>
                  <td class="mono">${a.role}</td>
                  <td><span class="st-run">${a.status}</span></td>
                  <td>
                    <button class="btn sm danger" type="button" onclick="deleteAdmin(${i})">Remove</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === "signals") {
      bh.innerHTML = `
        <div>
          <div class="kicker">ALERTS &amp; BOT</div>
          <div class="bay-title">Telegram</div>
          <div class="bay-sub">Configure Telegram bot token, chat ID &amp; alert triggers</div>
        </div>
      `;
      v.innerHTML = `
        <div class="card">
          <label class="field"><span>BOT TOKEN</span><input id="tgTok" placeholder="123456789:AA..." value="${state.settings.tgToken}" /></label>
          <label class="field"><span>CHAT ID</span><input id="tgChat" placeholder="Enter chat ID" value="${state.settings.tgChatId}" /></label>
          <label class="row-between" style="cursor:pointer">
            <span class="tiny">Notify on Admin Login</span>
            <input type="checkbox" id="tgLoginChk" ${state.settings.tgNotifyLogin ? "checked" : ""} />
          </label>
          <label class="row-between" style="cursor:pointer">
            <span class="tiny">Notify on Quota / Expiry</span>
            <input type="checkbox" id="tgQuotaChk" ${state.settings.tgNotifyQuota ? "checked" : ""} />
          </label>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button class="btn" style="flex:1" type="button" id="testTgBtn">Send Test Alert</button>
            <button class="btn btn-flame" style="flex:1" type="button" id="saveTgBtn">Save Config</button>
          </div>
        </div>
      `;
      $("saveTgBtn").onclick = () => {
        state.settings.tgToken = $("tgTok").value.trim();
        state.settings.tgChatId = $("tgChat").value.trim();
        state.settings.tgNotifyLogin = $("tgLoginChk").checked;
        state.settings.tgNotifyQuota = $("tgQuotaChk").checked;
        addLog("Updated Telegram bot settings");
        toast("Telegram config saved");
      };
      $("testTgBtn").onclick = () => {
        addLog("Sent test Telegram alert");
        toast("Test alert queued");
      };
    } else {
      const shownLogs = state.logs.filter((l) => state.logFilter === "ALL" || l.includes(`[${state.logFilter}]`));
      bh.innerHTML = `
        <div>
          <div class="kicker">EVENT LOGS</div>
          <div class="bay-title">List</div>
          <div class="bay-sub">Live activity stream inside ISMAIL WEBPANEL</div>
        </div>
        <div class="head-actions">
          <button class="btn-sync" type="button" onclick="state.logFilter='ALL';renderView('audit')">All</button>
          <button class="btn-sync" type="button" onclick="state.logFilter='SSH';renderView('audit')">SSH</button>
          <button class="btn-sync" type="button" onclick="state.logFilter='XRAY';renderView('audit')">Xray</button>
          <button class="btn danger sm" type="button" onclick="state.logs=[];addLog('Logs cleared');renderView('audit');toast('Logs cleared')">Clear</button>
        </div>
      `;
      v.innerHTML = `
        <div class="card mono tiny">
          ${shownLogs.map((l) => `<div style="padding:7px 0;border-bottom:1px solid var(--border-subtle)">${l}</div>`).join("")}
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
        $("paletteWrap").hidden = true;
        switchTab(go);
      };
    });
  }

  function openPalette() {
    $("paletteWrap").hidden = false;
    $("paletteInput").value = "";
    renderPalette("");
    $("paletteInput").focus();
  }

  $("btnPalette").onclick = openPalette;
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("paletteWrap").hidden) openPalette();
      else $("paletteWrap").hidden = true;
    }
  });
  $("paletteInput").oninput = (e) => renderPalette(e.target.value);
  $("paletteWrap").onclick = (e) => {
    if (e.target === $("paletteWrap")) $("paletteWrap").hidden = true;
  };
  $("btnMe").onclick = () => {
    $("app").hidden = true;
    $("login").hidden = false;
    toast("Session locked");
  };

  /* ═════════════ LIVE STREAMING EMBERS, FLAME & LOGIN WAVE ═════════════ */
  const eCan = $("embers"), eCtx = eCan.getContext("2d");
  const fCan = $("sidebarFire"), fCtx = fCan.getContext("2d");
  const lCan = $("loginStreamBg"), lCtx = lCan ? lCan.getContext("2d") : null;

  function resize() {
    eCan.width = window.innerWidth;
    eCan.height = window.innerHeight;
    fCan.width = 266;
    fCan.height = window.innerHeight;
    if (lCan && lCan.parentElement) {
      lCan.width = lCan.parentElement.clientWidth || 380;
      lCan.height = lCan.parentElement.clientHeight || 460;
    }
    if (state.tab === "core" && !$("app").hidden) drawStreamGraph();
  }
  window.addEventListener("resize", resize);
  resize();

  const embers = Array.from({ length: 42 }, () => ({
    x: Math.random() * eCan.width,
    y: eCan.height + Math.random() * 200,
    r: Math.random() * 2.2 + 0.8,
    vy: -(Math.random() * 0.9 + 0.35),
    vx: (Math.random() - 0.5) * 0.4,
    a: Math.random() * 0.65 + 0.2
  }));

  const flames = Array.from({ length: 40 }, () => ({
    x: Math.random() * 266,
    y: fCan.height + Math.random() * 140,
    r: Math.random() * 26 + 12,
    vy: -(Math.random() * 2.2 + 1.1),
    life: Math.random()
  }));

  let wavePhase = 0;

  function loop() {
    wavePhase += 0.05;

    eCtx.clearRect(0, 0, eCan.width, eCan.height);
    for (const p of embers) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -20) {
        p.y = eCan.height + 20;
        p.x = Math.random() * eCan.width;
      }
      eCtx.beginPath();
      eCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      eCtx.fillStyle = `rgba(255, 165, 50, ${p.a})`;
      eCtx.fill();
    }

    fCtx.clearRect(0, 0, fCan.width, fCan.height);
    fCtx.globalCompositeOperation = "lighter";
    for (const f of flames) {
      f.y += f.vy;
      f.x += Math.sin(f.y * 0.035 + wavePhase) * 0.85;
      f.life -= 0.007;
      if (f.life <= 0 || f.y < fCan.height * 0.2) {
        f.x = Math.random() * fCan.width;
        f.y = fCan.height + 16;
        f.life = 1;
      }
      const g = fCtx.createRadialGradient(f.x, f.y, 1, f.x, f.y, f.r);
      g.addColorStop(0, `rgba(255, 210, 70, ${f.life * 0.36})`);
      g.addColorStop(0.5, `rgba(255, 95, 15, ${f.life * 0.24})`);
      g.addColorStop(1, "rgba(255, 42, 133, 0)");
      fCtx.fillStyle = g;
      fCtx.beginPath();
      fCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.globalCompositeOperation = "source-over";

    if (lCtx && lCan && !$("login").hidden) {
      if (lCan.width !== lCan.parentElement.clientWidth || lCan.height !== lCan.parentElement.clientHeight) {
        lCan.width = lCan.parentElement.clientWidth || 380;
        lCan.height = lCan.parentElement.clientHeight || 460;
      }
      lCtx.clearRect(0, 0, lCan.width, lCan.height);
      const w = lCan.width, h = lCan.height;

      [
        { yBase: h * 0.22, amp: 12, freq: 0.025, speed: wavePhase * 1.4, color: "rgba(0, 245, 212, 0.34)" },
        { yBase: h * 0.78, amp: 15, freq: 0.02, speed: -wavePhase * 1.1, color: "rgba(255, 107, 0, 0.36)" },
        { yBase: h * 0.88, amp: 10, freq: 0.03, speed: wavePhase * 1.8, color: "rgba(255, 42, 133, 0.3)" }
      ].forEach((wv) => {
        lCtx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = wv.yBase + Math.sin(x * wv.freq + wv.speed) * wv.amp;
          if (x === 0) lCtx.moveTo(x, y);
          else lCtx.lineTo(x, y);
        }
        lCtx.strokeStyle = wv.color;
        lCtx.lineWidth = 2;
        lCtx.stroke();
      });
    }

    requestAnimationFrame(loop);
  }
  loop();

  renderSubscriptionPage();
})();
