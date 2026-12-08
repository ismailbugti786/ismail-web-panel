const PANEL_CONFIG = {
  brand: "iSMaiL Web Panel",
  owner: "ISMAIL BUGTI (MiR iSMaiL BuGTi)",
  host: "mir.ismailbugti1.ggff.net",
  wsPath: "/ismail"
};

const state = {
  activeTab: "ssh",
  xrayProtocol: "VLESS",
  searchQuery: "",
  sshAccounts: [
    {
      id: "ssh-1",
      username: "ismailbaloch",
      password: "bugti786",
      owner: "ismailbugti",
      host: PANEL_CONFIG.host,
      wsPath: PANEL_CONFIG.wsPath,
      days: 29,
      expiry: "2027-01-06",
      usedGb: 2.29,
      limitGb: 100,
      userLimit: 10,
      liveUsers: 0,
      enabled: true
    },
    {
      id: "ssh-2",
      username: "Yasir",
      password: "pass123",
      owner: "ismailbugti",
      host: PANEL_CONFIG.host,
      wsPath: PANEL_CONFIG.wsPath,
      days: 28,
      expiry: "2027-01-05",
      usedGb: 1.73,
      limitGb: 100,
      userLimit: 10,
      liveUsers: 1,
      enabled: true
    }
  ],
  xrayClients: [
    {
      id: "xr-1",
      username: "Umar",
      protocol: "VLESS",
      uuid: "d9d20b76-2b10-4c65-8fc1-9920a1b4e701",
      host: PANEL_CONFIG.host,
      wsPath: "/ismail-vless",
      days: 28,
      expiry: "2027-01-05",
      usedGb: 5.51,
      limitGb: 100,
      userLimit: 10,
      liveUsers: 0,
      enabled: true
    },
    {
      id: "xr-2",
      username: "Wahab",
      protocol: "VLESS",
      uuid: "f5b47d7a-a7ca-4adb-9b22-3041c8e2a910",
      host: PANEL_CONFIG.host,
      wsPath: "/ismail-vless",
      days: 28,
      expiry: "2027-01-05",
      usedGb: 2.1,
      limitGb: 100,
      userLimit: 10,
      liveUsers: 0,
      enabled: true
    }
  ]
};

const $ = (sel) => document.querySelector(sel);

function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2200);
}

async function copyText(text, label = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(`${label} copied`);
}

function formatExpiryDate(days) {
  const d = new Date(Date.now() + Number(days) * 86400000);
  return d.toISOString().slice(0, 10);
}

function buildSshPayload(acc) {
  return `GET ${acc.wsPath} HTTP/1.1[crlf]Host: ${acc.host}[crlf]Upgrade: websocket[crlf]Connection: Upgrade[crlf][crlf]`;
}

function buildSshFullInfo(acc) {
  return [
    `=== ${PANEL_CONFIG.brand} — SSH ACCOUNT ===`,
    `Owner: ${acc.owner}`,
    `Username: ${acc.username}`,
    `Password: ${acc.password}`,
    `Host / SNI: ${acc.host}`,
    `Expiry: ${acc.expiry} (${acc.days}d)`,
    `GB Limit: ${acc.usedGb} GB / ${acc.limitGb === 0 ? "Unlimited" : acc.limitGb + " GB"}`,
    `IP / User Limit: ${acc.userLimit === 0 ? "Unlimited" : acc.userLimit + " Users"}`,
    `SSH Direct: 22, 109, 143`,
    `SSH SSL: 443`,
    `SSH WS: 80 -> ${acc.wsPath}`,
    `SSH WS SSL: 443 -> ${acc.wsPath}`,
    `Payload: ${buildSshPayload(acc)}`
  ].join("\n");
}

function buildXrayLinks(client) {
  const id = client.uuid;
  const host = client.host;
  const name = encodeURIComponent(`${client.username}-${client.protocol}`);
  const path = encodeURIComponent(client.wsPath);
  return [
    {
      label: `${client.protocol} WS Mux TLS (443) [Recommended]`,
      uri: `vless://${id}@${host}:443?encryption=none&security=tls&type=ws&host=${host}&sni=${host}&path=${path}#${name}-Mux`
    },
    {
      label: `${client.protocol} WS TLS (443)`,
      uri: `vless://${id}@${host}:443?encryption=none&security=tls&type=ws&host=${host}&sni=${host}&path=${path}#${name}-TLS`
    },
    {
      label: `${client.protocol} WS HTTP (80)`,
      uri: `vless://${id}@${host}:80?encryption=none&security=none&type=ws&host=${host}&path=${path}#${name}-WS80`
    },
    {
      label: `${client.protocol} XHTTP TLS (443)`,
      uri: `vless://${id}@${host}:443?encryption=none&security=tls&type=xhttp&host=${host}&sni=${host}&path=${path}#${name}-XHTTP`
    },
    {
      label: `${client.protocol} gRPC TLS (443)`,
      uri: `vless://${id}@${host}:443?encryption=none&security=tls&type=grpc&serviceName=ismail-grpc&sni=${host}#${name}-gRPC`
    }
  ];
}

function renderSimpleQrSvg(text) {
  const size = 21;
  const cells = [];
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isFinder =
        (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
      let dark = false;
      if (isFinder) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        dark = ((hash >>> ((r * size + c) % 24)) ^ (r * 7 + c * 13)) % 2 === 0;
      }
      if (dark) {
        cells.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#090605"/>`);
      }
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="168" height="168" shape-rendering="crispEdges">${cells.join("")}</svg>`;
}

function openModal(html) {
  $("#modalBox").innerHTML = html;
  $("#modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  $("#modalBackdrop").classList.add("hidden");
  $("#modalBox").innerHTML = "";
}

function openSshInfoModal(acc) {
  const payload = buildSshPayload(acc);
  openModal(`
    <div class="modal-top">
      <div>
        <div class="eyebrow">ACCOUNT INFO</div>
        <div class="modal-title">SSH Account: ${acc.username}</div>
      </div>
      <button class="icon-btn" type="button" onclick="closeModal()">✕</button>
    </div>

    <div class="info-banner-card">
      <span>${acc.username}</span>
      <span>SSH · WS · SSL</span>
    </div>

    <div class="info-kv-list">
      <div class="info-kv-row">
        <span class="info-kv-key">USERNAME</span>
        <div class="info-kv-right">
          <span>${acc.username}</span>
          <button class="icon-square-btn" type="button" onclick="copyText('${acc.username}', 'Username')">📋</button>
        </div>
      </div>
      <div class="info-kv-row">
        <span class="info-kv-key">PASSWORD</span>
        <div class="info-kv-right">
          <span>${acc.password}</span>
          <button class="icon-square-btn" type="button" onclick="copyText('${acc.password}', 'Password')">📋</button>
        </div>
      </div>
      <div class="info-kv-row">
        <span class="info-kv-key">HOST / SNI</span>
        <div class="info-kv-right">
          <span>${acc.host}</span>
          <button class="icon-square-btn" type="button" onclick="copyText('${acc.host}', 'Host / SNI')">📋</button>
        </div>
      </div>
      <div class="info-kv-row">
        <span class="info-kv-key">EXPIRY</span>
        <div class="info-kv-right"><span>${acc.expiry} (${acc.days}d)</span></div>
      </div>
      <div class="info-kv-row">
        <span class="info-kv-key">LIMITS (GB &amp; IP)</span>
        <div class="info-kv-right">
          <span>${acc.limitGb === 0 ? "∞ GB" : acc.limitGb + " GB"} · ${acc.userLimit === 0 ? "∞ IPs" : acc.userLimit + " IPs / Users"}</span>
        </div>
      </div>
    </div>

    <div class="eyebrow">PORTS &amp; ROUTING</div>
    <div class="info-kv-list">
      <div class="info-kv-row"><span class="info-kv-key">SSH DIRECT</span><span>22, 109, 143</span></div>
      <div class="info-kv-row"><span class="info-kv-key">SSH SSL</span><span>443</span></div>
      <div class="info-kv-row"><span class="info-kv-key">SSH WS</span><span>80 → ${acc.wsPath}</span></div>
      <div class="info-kv-row"><span class="info-kv-key">SSH WS SSL</span><span>443 → ${acc.wsPath}</span></div>
    </div>

    <div class="eyebrow">HTTP INJECTOR / CUSTOM PAYLOAD</div>
    <div class="payload-box">${payload}</div>

    <div class="modal-footer-row">
      <button class="btn-dark" style="flex:1" type="button" id="copyPayloadBtn">📋 Copy Payload</button>
      <button class="btn-fire" style="flex:1" type="button" id="copyFullSshBtn">📋 Copy Full Account</button>
    </div>
  `);

  $("#copyPayloadBtn").onclick = () => copyText(payload, "Payload");
  $("#copyFullSshBtn").onclick = () => copyText(buildSshFullInfo(acc), "Full SSH Account");
}

function openCreateSshModal() {
  let days = 30;
  let gb = 100;
  let userLimit = 2;

  function draw() {
    openModal(`
      <div class="modal-top">
        <div>
          <div class="eyebrow">SSH PROVISIONER</div>
          <div class="modal-title">Create SSH Account</div>
        </div>
        <button class="icon-btn" type="button" onclick="closeModal()">✕</button>
      </div>
      <form id="createSshForm" class="stack-form">
        <label class="field-group">
          <span>USERNAME</span>
          <input id="sshUserInput" type="text" placeholder="Enter username" required />
          <span class="field-hint">a-z, A-Z, 0-9, _ - (max 31 chars)</span>
        </label>
        <label class="field-group">
          <span>PASSWORD</span>
          <input id="sshPassInput" type="text" placeholder="Enter password" required />
        </label>
        <div class="stepper-grid">
          <div class="field-group">
            <span>DAYS</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-step="days:-1">−</button>
              <span class="stepper-val">${days}</span>
              <button class="stepper-btn" type="button" data-step="days:1">+</button>
            </div>
          </div>
          <div class="field-group">
            <span>GB (0=∞)</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-step="gb:-10">−</button>
              <span class="stepper-val">${gb}</span>
              <button class="stepper-btn" type="button" data-step="gb:10">+</button>
            </div>
          </div>
          <div class="field-group">
            <span>IP LIMIT (0=∞)</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-step="ip:-1">−</button>
              <span class="stepper-val">${userLimit}</span>
              <button class="stepper-btn" type="button" data-step="ip:1">+</button>
            </div>
          </div>
        </div>
        <div class="modal-footer-row">
          <button class="btn-dark" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn-fire" style="flex:1" type="submit">Create SSH Account</button>
        </div>
      </form>
    `);

    $("#modalBox").querySelectorAll("[data-step]").forEach((btn) => {
      btn.onclick = () => {
        const [kind, deltaStr] = btn.dataset.step.split(":");
        const delta = Number(deltaStr);
        if (kind === "days") days = Math.max(1, days + delta);
        if (kind === "gb") gb = Math.max(0, gb + delta);
        if (kind === "ip") userLimit = Math.max(0, userLimit + delta);
        draw();
      };
    });

    $("#createSshForm").onsubmit = (e) => {
      e.preventDefault();
      const username = $("#sshUserInput").value.trim();
      const password = $("#sshPassInput").value.trim();
      if (!username || !password) return;
      const newAcc = {
        id: `ssh-${Date.now()}`,
        username,
        password,
        owner: "ismailbugti",
        host: PANEL_CONFIG.host,
        wsPath: PANEL_CONFIG.wsPath,
        days,
        expiry: formatExpiryDate(days),
        usedGb: 0,
        limitGb: gb,
        userLimit,
        liveUsers: 0,
        enabled: true
      };
      state.sshAccounts.unshift(newAcc);
      render();
      openSshInfoModal(newAcc);
      showToast(`SSH account ${username} created`);
    };
  }

  draw();
}

function openXrayQrModal(client, activeIndex = 0) {
  const links = buildXrayLinks(client);
  const selected = links[activeIndex] || links[0];

  openModal(`
    <div class="modal-top">
      <div>
        <div class="eyebrow">XRAY URIS &amp; QR</div>
        <div class="modal-title">${client.username} · ${client.protocol}</div>
      </div>
      <button class="icon-btn" type="button" onclick="closeModal()">✕</button>
    </div>

    <div class="qr-wrap">${renderSimpleQrSvg(selected.uri)}</div>
    <div style="text-align:center;font-size:12px;color:#ffb86c;font-weight:700;margin-bottom:14px;">
      ${selected.label}
    </div>

    ${links
      .map(
        (item, idx) => `
      <div class="uri-card">
        <div style="min-width:0;flex:1;">
          <div class="uri-label">${item.label}</div>
          <div class="uri-preview">${item.uri}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="icon-square-btn" type="button" title="Show QR" onclick="openXrayQrModalById('${client.id}', ${idx})">▦</button>
          <button class="icon-square-btn" type="button" title="Copy Link" onclick="copyText('${item.uri}', '${client.protocol} Link')">📋</button>
        </div>
      </div>
    `
      )
      .join("")}

    <button class="btn-fire full-width" type="button" onclick="copyText(${JSON.stringify(
      links.map((l) => l.uri).join("\n")
    )}, 'All 5 Config Links')">
      📋 Copy All 5 Config Links
    </button>
  `);
}

window.openXrayQrModalById = (id, idx = 0) => {
  const found = state.xrayClients.find((c) => c.id === id);
  if (found) openXrayQrModal(found, idx);
};

function openCreateXrayModal() {
  let days = 30;
  let gb = 100;
  let userLimit = 2;
  let protocol = state.xrayProtocol;

  function draw() {
    openModal(`
      <div class="modal-top">
        <div>
          <div class="eyebrow">XRAY HOT-PROVISION</div>
          <div class="modal-title">Create ${protocol} Client</div>
        </div>
        <button class="icon-btn" type="button" onclick="closeModal()">✕</button>
      </div>
      <form id="createXrayForm" class="stack-form">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <label class="field-group">
            <span>USERNAME</span>
            <input id="xrUserInput" type="text" placeholder="Enter username" required />
          </label>
          <label class="field-group">
            <span>PROTOCOL</span>
            <select id="xrProtoSelect">
              <option value="VLESS" ${protocol === "VLESS" ? "selected" : ""}>VLESS</option>
              <option value="VMESS" ${protocol === "VMESS" ? "selected" : ""}>VMESS</option>
              <option value="TROJAN" ${protocol === "TROJAN" ? "selected" : ""}>TROJAN</option>
            </select>
          </label>
        </div>
        <div class="stepper-grid">
          <div class="field-group">
            <span>DAYS</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-xstep="days:-1">−</button>
              <span class="stepper-val">${days}</span>
              <button class="stepper-btn" type="button" data-xstep="days:1">+</button>
            </div>
          </div>
          <div class="field-group">
            <span>GB (0=∞)</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-xstep="gb:-10">−</button>
              <span class="stepper-val">${gb}</span>
              <button class="stepper-btn" type="button" data-xstep="gb:10">+</button>
            </div>
          </div>
          <div class="field-group">
            <span>IP LIMIT (0=∞)</span>
            <div class="stepper-box">
              <button class="stepper-btn" type="button" data-xstep="ip:-1">−</button>
              <span class="stepper-val">${userLimit}</span>
              <button class="stepper-btn" type="button" data-xstep="ip:1">+</button>
            </div>
          </div>
        </div>
        <div class="modal-footer-row">
          <button class="btn-dark" style="flex:1" type="button" onclick="closeModal()">Cancel</button>
          <button class="btn-fire" style="flex:1" type="submit">Create Client</button>
        </div>
      </form>
    `);

    $("#xrProtoSelect").onchange = (e) => {
      protocol = e.target.value;
      draw();
    };

    $("#modalBox").querySelectorAll("[data-xstep]").forEach((btn) => {
      btn.onclick = () => {
        const [kind, deltaStr] = btn.dataset.xstep.split(":");
        const delta = Number(deltaStr);
        if (kind === "days") days = Math.max(1, days + delta);
        if (kind === "gb") gb = Math.max(0, gb + delta);
        if (kind === "ip") userLimit = Math.max(0, userLimit + delta);
        draw();
      };
    });

    $("#createXrayForm").onsubmit = (e) => {
      e.preventDefault();
      const username = $("#xrUserInput").value.trim();
      if (!username) return;
      const newClient = {
        id: `xr-${Date.now()}`,
        username,
        protocol,
        uuid: crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-ismail`,
        host: PANEL_CONFIG.host,
        wsPath: `/ismail-${protocol.toLowerCase()}`,
        days,
        expiry: formatExpiryDate(days),
        usedGb: 0,
        limitGb: gb,
        userLimit,
        liveUsers: 0,
        enabled: true
      };
      state.xrayClients.unshift(newClient);
      render();
      openXrayQrModal(newClient, 0);
      showToast(`${protocol} client ${username} created`);
    };
  }

  draw();
}

function renderSshTab() {
  const q = state.searchQuery.toLowerCase();
  const list = state.sshAccounts.filter(
    (a) => a.username.toLowerCase().includes(q) || a.owner.toLowerCase().includes(q)
  );
  const totalLive = list.reduce((sum, a) => sum + (a.enabled ? a.liveUsers : 0), 0);

  return `
    <div class="eyebrow">SSH · WS · SSL</div>
    <h1 class="page-title">SSH Accounts</h1>
    <p class="page-subtitle">Direct (22, 109, 143) · SSL (443) · WebSocket (80/443 → ${PANEL_CONFIG.wsPath})</p>

    <div class="action-row">
      <button class="btn-dark" type="button" onclick="showToast('Connected IPs: ${totalLive}')">📶 Connected IPs (${totalLive})</button>
      <button class="btn-dark" type="button" onclick="showToast('Live SSH Users: ${totalLive}')">◎ Live Users (${totalLive})</button>
    </div>

    <button class="btn-fire full-width" type="button" id="openCreateSshBtn">+ Create SSH Account</button>

    <div style="margin-top:14px;">
      <input class="search-input" type="search" placeholder="🔍 Search SSH account..." value="${state.searchQuery}" id="searchInput" />
    </div>

    <div class="live-strip">
      <span class="dot-amber"></span>
      <span>${list.length} accounts · live 2s</span>
    </div>

    ${list
      .map((acc) => {
        const pct = acc.limitGb > 0 ? Math.min(100, Math.round((acc.usedGb / acc.limitGb) * 100)) : 12;
        const statusBadge = !acc.enabled
          ? `<span class="pill-offline">disabled</span>`
          : acc.liveUsers > 0
          ? `<span class="pill-online">${acc.liveUsers} online</span>`
          : `<span class="pill-offline">offline</span>`;
        return `
          <article class="account-card">
            <div class="card-head">
              <div class="hex-avatar ${acc.liveUsers > 0 ? "hot" : ""}">${acc.username.slice(0, 1).toUpperCase()}</div>
              <div style="flex:1;min-width:0;">
                <div class="card-title-row">
                  <span class="acct-name">${acc.username}</span>
                  ${statusBadge}
                </div>
                <div class="card-meta">owner ${acc.owner} · exp ${acc.expiry} (${acc.days}d)</div>
              </div>
            </div>

            <div class="quota-block">
              <div class="quota-labels">
                <span>DATA QUOTA</span>
                <span>${acc.usedGb.toFixed(2)} GB / ${acc.limitGb === 0 ? "∞ GB" : acc.limitGb + " GB"}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="stat-pair">
              <div class="stat-box">
                <div class="stat-box-label">IP / USER LIMIT</div>
                <div class="stat-box-val">${acc.userLimit === 0 ? "∞ Users" : acc.userLimit + " Users"}</div>
              </div>
              <div class="stat-box">
                <div class="stat-box-label">LIVE USERS</div>
                <div class="stat-box-val">${acc.liveUsers}</div>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn-primary-pill" type="button" onclick="openSshInfoById('${acc.id}')">Info</button>
              <button class="btn-secondary-pill" type="button" onclick="toggleSshById('${acc.id}')">${acc.enabled ? "⏻ Disable" : "⏻ Enable"}</button>
              <button class="icon-square-btn" type="button" title="Copy Info" onclick="copySshById('${acc.id}')">✎</button>
              <button class="icon-square-btn" type="button" title="Delete" onclick="deleteSshById('${acc.id}')">🗑</button>
            </div>
          </article>
        `;
      })
      .join("")}
  `;
}

function renderXrayTab() {
  const q = state.searchQuery.toLowerCase();
  const list = state.xrayClients.filter(
    (c) => c.protocol === state.xrayProtocol && c.username.toLowerCase().includes(q)
  );
  const totalLive = list.reduce((sum, c) => sum + (c.enabled ? c.liveUsers : 0), 0);

  return `
    <div class="eyebrow">XRAY CORE</div>
    <h1 class="page-title">Xray Accounts</h1>
    <p class="page-subtitle">Zero-downtime VLESS · VMess · Trojan over WS, gRPC &amp; XHTTP on 80 / 443</p>

    <div class="action-row">
      <button class="btn-dark" type="button" onclick="showToast('Connected Xray IPs: ${totalLive}')">📶 Connected IPs (${totalLive})</button>
      <button class="btn-dark" type="button" onclick="showToast('Live Xray Users: ${totalLive}')">◎ Live Users (${totalLive})</button>
    </div>

    <button class="btn-fire full-width" type="button" id="openCreateXrayBtn">+ Create ${state.xrayProtocol}</button>

    <div class="proto-tabs">
      ${["VLESS", "VMESS", "TROJAN"]
        .map(
          (p) =>
            `<button class="proto-tab ${state.xrayProtocol === p ? "active" : ""}" type="button" data-proto="${p}">${p}</button>`
        )
        .join("")}
    </div>

    <input class="search-input" type="search" placeholder="🔍 Search ${state.xrayProtocol} client..." value="${state.searchQuery}" id="searchInput" />

    <div class="live-strip">
      <span class="dot-amber"></span>
      <span>${list.length} clients · live 2s</span>
    </div>

    ${
      list.length === 0
        ? `<div class="account-card"><p class="page-subtitle" style="margin:0;">No ${state.xrayProtocol} clients yet. Click "+ Create ${state.xrayProtocol}" to add one.</p></div>`
        : list
            .map((c) => {
              const pct = c.limitGb > 0 ? Math.min(100, Math.round((c.usedGb / c.limitGb) * 100)) : 10;
              return `
          <article class="account-card">
            <div class="card-head">
              <div class="hex-avatar ${c.liveUsers > 0 ? "hot" : ""}">${c.username.slice(0, 1).toUpperCase()}</div>
              <div style="flex:1;min-width:0;">
                <div class="card-title-row">
                  <span class="acct-name">${c.username}</span>
                  <span class="pill-offline">${c.enabled ? "offline" : "disabled"}</span>
                </div>
                <div class="card-meta">${c.protocol} · cap ${c.userLimit === 0 ? "∞" : c.userLimit} Users · exp ${c.expiry}</div>
                <div class="uuid-line">
                  <span>${c.uuid.slice(0, 22)}...</span>
                  <button class="mini-copy-btn" type="button" onclick="copyText('${c.uuid}', 'UUID')">📋</button>
                </div>
              </div>
            </div>

            <div class="quota-block">
              <div class="quota-labels">
                <span>TRAFFIC</span>
                <span>${c.usedGb.toFixed(2)} GB / ${c.limitGb === 0 ? "∞ GB" : c.limitGb + " GB"}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="stat-pair-3">
              <div class="stat-box">
                <div class="stat-box-label">LIVE USERS</div>
                <div class="stat-box-val">${c.liveUsers}</div>
              </div>
              <div class="stat-box">
                <div class="stat-box-label">WS PATH</div>
                <div class="stat-box-val">${c.wsPath}</div>
              </div>
              <div class="stat-box">
                <div class="stat-box-label">EXPIRY</div>
                <div class="stat-box-val">${c.days}d</div>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn-primary-pill" type="button" onclick="openXrayQrModalById('${c.id}', 0)">▦ Links &amp; QR</button>
              <button class="btn-secondary-pill" type="button" onclick="toggleXrayById('${c.id}')">${c.enabled ? "⏻ Disable" : "⏻ Enable"}</button>
              <button class="icon-square-btn" type="button" title="Copy All Links" onclick="copyAllXrayById('${c.id}')">✎</button>
              <button class="icon-square-btn" type="button" title="Delete" onclick="deleteXrayById('${c.id}')">🗑</button>
            </div>
          </article>
        `;
            })
            .join("")
    }
  `;
}

function renderSummaryTab(title, subtitle) {
  return `
    <div class="eyebrow">${PANEL_CONFIG.brand}</div>
    <h1 class="page-title">${title}</h1>
    <p class="page-subtitle">${subtitle}</p>
    <div class="account-card">
      <div class="stat-pair">
        <div class="stat-box">
          <div class="stat-box-label">PANEL OWNER</div>
          <div class="stat-box-val">${PANEL_CONFIG.owner}</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-label">HOST / DOMAIN</div>
          <div class="stat-box-val">${PANEL_CONFIG.host}</div>
        </div>
      </div>
      <div class="stat-pair">
        <div class="stat-box">
          <div class="stat-box-label">SSH ACCOUNTS</div>
          <div class="stat-box-val">${state.sshAccounts.length} Active</div>
        </div>
        <div class="stat-box">
          <div class="stat-box-label">XRAY CLIENTS</div>
          <div class="stat-box-val">${state.xrayClients.length} Active</div>
        </div>
      </div>
    </div>
  `;
}

function render() {
  const main = $("#mainContent");
  if (state.activeTab === "ssh") {
    main.innerHTML = renderSshTab();
    $("#openCreateSshBtn").onclick = openCreateSshModal;
  } else if (state.activeTab === "xray") {
    main.innerHTML = renderXrayTab();
    $("#openCreateXrayBtn").onclick = openCreateXrayModal;
    main.querySelectorAll("[data-proto]").forEach((btn) => {
      btn.onclick = () => {
        state.xrayProtocol = btn.dataset.proto;
        render();
      };
    });
  } else {
    main.innerHTML = renderSummaryTab(
      state.activeTab.toUpperCase(),
      `Module ready inside ${PANEL_CONFIG.brand} (${PANEL_CONFIG.owner}).`
    );
  }

  const searchEl = $("#searchInput");
  if (searchEl) {
    searchEl.oninput = (e) => {
      state.searchQuery = e.target.value;
      render();
      const nextSearch = $("#searchInput");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(nextSearch.value.length, nextSearch.value.length);
      }
    };
  }
}

window.openSshInfoById = (id) => {
  const acc = state.sshAccounts.find((a) => a.id === id);
  if (acc) openSshInfoModal(acc);
};
window.toggleSshById = (id) => {
  const acc = state.sshAccounts.find((a) => a.id === id);
  if (acc) {
    acc.enabled = !acc.enabled;
    render();
  }
};
window.copySshById = (id) => {
  const acc = state.sshAccounts.find((a) => a.id === id);
  if (acc) copyText(buildSshFullInfo(acc), "Full SSH Account");
};
window.deleteSshById = (id) => {
  state.sshAccounts = state.sshAccounts.filter((a) => a.id !== id);
  render();
  showToast("SSH account deleted");
};
window.toggleXrayById = (id) => {
  const c = state.xrayClients.find((x) => x.id === id);
  if (c) {
    c.enabled = !c.enabled;
    render();
  }
};
window.copyAllXrayById = (id) => {
  const c = state.xrayClients.find((x) => x.id === id);
  if (c) copyText(buildXrayLinks(c).map((l) => l.uri).join("\n"), "All Config Links");
};
window.deleteXrayById = (id) => {
  state.xrayClients = state.xrayClients.filter((x) => x.id !== id);
  render();
  showToast("Xray client deleted");
};

function initEmbers() {
  const canvas = $("#emberCanvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
  const sparks = Array.from({ length: 28 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.2 + Math.random() * 2.2,
    vy: 0.35 + Math.random() * 0.9,
    a: 0.25 + Math.random() * 0.65
  }));
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const s of sparks) {
      s.y -= s.vy;
      if (s.y < -10) {
        s.y = h + 10;
        s.x = Math.random() * w;
      }
      ctx.fillStyle = `rgba(255, 125, 25, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

$("#loginForm").onsubmit = (e) => {
  e.preventDefault();
  $("#loginView").classList.add("hidden");
  $("#appShell").classList.remove("hidden");
  render();
};

const drawer = $("#sideDrawer");
const backdrop = $("#drawerBackdrop");
function setDrawer(open) {
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("hidden", !open);
}
$("#menuToggleBtn").onclick = () => setDrawer(true);
$("#closeDrawerBtn").onclick = () => setDrawer(false);
backdrop.onclick = () => setDrawer(false);
$("#modalBackdrop").onclick = (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
};

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    btn.classList.add("active");
    state.activeTab = btn.dataset.tab;
    state.searchQuery = "";
    setDrawer(false);
    render();
  };
});

initEmbers();
render();
