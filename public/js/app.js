// faitan-web/public/js/app.js
// FAITAN — Loader Delivery, Live Status, Cloud Config & Licensing SPA

const DISCORD_URL = 'https://discord.gg/faitan';

const ICONS = {
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  pkg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  crosshair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
};

const DEFAULT_CONFIG = {
  themePreset: 0,
  vsync: false,
  streamProof: true,
  aimEnabled: true,
  aimKey: 2,          // VK_RBUTTON
  aimStickyLock: true,
  aimBone: 0,         // 0=Head, 1=Neck, 2=Chest
  aimFov: 220,
  aimSmooth: 2.5,
  aimStrength: 1.0,
  aimDrawFov: true,
  aimDrawTarget: true,
  aimPrediction: false,
  aimPredScale: 0.08,
  aimTeamCheck: true,
  espEnabled: true,
  espBox: true,
  espBoxStyle: 1,     // 0=Full, 1=Corner
  espSnapline: true,
  espHealthBar: true,
  espName: true,
  espDistance: true,
  espHeadDot: true,
  espTeamCheck: true,
  espMaxDistance: 350,
  accentHex: '#22d3ee',
  enemyHex: '#ff404d',
  lockedHex: '#33ff73',
  windowRounding: 8,
  frameRounding: 5,
  uiScale: 1.0,
};

const KEY_OPTIONS = [
  { vk: 2, label: 'Mouse Right (ADS)' },
  { vk: 1, label: 'Mouse Left' },
  { vk: 4, label: 'Mouse Middle' },
  { vk: 5, label: 'Mouse X1' },
  { vk: 6, label: 'Mouse X2' },
  { vk: 160, label: 'Left Shift' },
  { vk: 162, label: 'Left Ctrl' },
  { vk: 164, label: 'Left Alt' },
  { vk: 20, label: 'Caps Lock' },
  { vk: 81, label: 'Q' },
  { vk: 69, label: 'E' },
  { vk: 70, label: 'F' },
];

const state = {
  route: 'home',
  adminTab: 'keys',
  dashTab: 'presets',
  user: null,
  token: localStorage.getItem('faitan_token') || null,
  publicLoader: null,
  publicError: null,
  pingMs: null,
  config: { ...DEFAULT_CONFIG },
  adminData: { licenses: [], accounts: [], releases: [], logs: [], status: null },
};

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBytes(n) {
  const num = Number(n || 0);
  if (!num) return 'Portable x64';
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function showToast(msg, type = 'info') {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(4px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 3200);
}

async function copyText(text, successMsg = 'Copied.') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'success');
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(successMsg, 'success');
  }
}

function openModal(html, onMount) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><div class="surface card-accent modal-dialog">${html}</div></div>`;
  const close = () => { root.innerHTML = ''; };
  root.querySelector('#modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') close();
  });
  root.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
  if (onMount) onMount(root, close);
}

async function apiRequest(url, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: 'same-origin',
  });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch (_) { data = { error: text }; }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

function setToken(tok) {
  state.token = tok || null;
  if (tok) localStorage.setItem('faitan_token', tok);
  else localStorage.removeItem('faitan_token');
}

function statusMeta(st) {
  if (st === 'maintenance') return { cls: 'badge-red', dot: 'dot-red', label: 'Maintenance', short: 'Maintenance', color: '#fca5a5' };
  if (st === 'updating') return { cls: 'badge-amber', dot: 'dot-amber', label: 'Updating Release', short: 'Updating', color: '#fcd34d' };
  return { cls: 'badge-green', dot: 'dot-green', label: 'All Systems Operational', short: 'Operational', color: '#6ee7b7' };
}

function hexToFloat4(hex) {
  const clean = String(hex || '#22d3ee').replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return `${r.toFixed(3)},${g.toFixed(3)},${b.toFixed(3)},1.000`;
}

function serializeFaitanIni(c) {
  return [
    `themePreset=${c.themePreset}`,
    `vsync=${c.vsync ? 1 : 0}`,
    `aimEnabled=${c.aimEnabled ? 1 : 0}`,
    `aimKey=${c.aimKey}`,
    `aimStickyLock=${c.aimStickyLock ? 1 : 0}`,
    `aimBone=${c.aimBone}`,
    `aimFov=${Number(c.aimFov).toFixed(1)}`,
    `aimSmooth=${Number(c.aimSmooth).toFixed(2)}`,
    `aimStrength=${Number(c.aimStrength).toFixed(2)}`,
    `aimDrawFov=${c.aimDrawFov ? 1 : 0}`,
    `aimDrawTarget=${c.aimDrawTarget ? 1 : 0}`,
    `aimPrediction=${c.aimPrediction ? 1 : 0}`,
    `aimPredScale=${Number(c.aimPredScale).toFixed(2)}`,
    `aimTeamCheck=${c.aimTeamCheck ? 1 : 0}`,
    `espEnabled=${c.espEnabled ? 1 : 0}`,
    `espBox=${c.espBox ? 1 : 0}`,
    `espBoxStyle=${c.espBoxStyle}`,
    `espSnapline=${c.espSnapline ? 1 : 0}`,
    `espHealthBar=${c.espHealthBar ? 1 : 0}`,
    `espName=${c.espName ? 1 : 0}`,
    `espDistance=${c.espDistance ? 1 : 0}`,
    `espHeadDot=${c.espHeadDot ? 1 : 0}`,
    `espTeamCheck=${c.espTeamCheck ? 1 : 0}`,
    `espMaxDistance=${Number(c.espMaxDistance).toFixed(1)}`,
    `processName=ros64.exe`,
    `simulationMode=0`,
    `accentColor=${hexToFloat4(c.accentHex)}`,
    `windowRounding=${Number(c.windowRounding).toFixed(1)}`,
    `frameRounding=${Number(c.frameRounding).toFixed(1)}`,
    `uiScale=${Number(c.uiScale).toFixed(2)}`,
  ].join('\n') + '\n';
}

function navigate(route, sub) {
  state.route = route;
  if (route === 'admin' && sub) state.adminTab = sub;
  if (route === 'dashboard' && sub) state.dashTab = sub;
  const pathMap = { home: '/', login: '/login', dashboard: '/dashboard', admin: '/admin' };
  const targetUrl = pathMap[route] || '/';
  if (window.location.pathname !== targetUrl) {
    history.pushState({ route }, '', targetUrl);
  }
  renderApp();
}

function renderNavbar() {
  const nav = document.getElementById('app-navbar');
  const user = state.user;
  const st = state.publicLoader?.status;
  const meta = statusMeta(st?.state);
  const latestVer = state.publicLoader?.latestRelease?.version || '2.1.0';

  nav.innerHTML = `
    <div class="navbar">
      <div class="container navbar-inner">
        <div class="flex items-center gap-4">
          <a class="brand" data-route="home" href="/">
            <img src="/assets/logo.svg" alt="Faitan Logo" class="brand-logo" width="30" height="30" />
            <span>FAITAN</span>
            <span class="brand-pill">${state.route === 'admin' && user?.role === 'admin' ? 'Admin' : `v${escapeHtml(latestVer)}`}</span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a class="nav-link ${state.route === 'home' ? 'active' : ''}" data-route="home" href="/">Home</a>
            ${
              user
                ? `<a class="nav-link ${state.route === 'dashboard' ? 'active' : ''}" data-route="dashboard" href="/dashboard">Dashboard</a>`
                : `<a class="nav-link ${state.route === 'login' ? 'active' : ''}" data-route="login" href="/login">Login</a>`
            }
            ${
              user?.role === 'admin'
                ? `<a class="nav-link ${state.route === 'admin' ? 'active' : ''}" data-route="admin" href="/admin">Admin</a>`
                : ''
            }
          </nav>
        </div>

        <div class="flex items-center gap-2">
          <span class="status-chip hide-sm" style="cursor:pointer" data-route="${user?.role === 'admin' ? 'admin' : 'home'}" data-sub="status" title="Live service status">
            <span class="dot ${meta.dot}"></span>
            <span>${escapeHtml(meta.short)}</span>
            ${state.pingMs != null ? `<span class="mono text-dim">${state.pingMs}ms</span>` : ''}
          </span>
          ${
            state.route === 'home'
              ? `<a class="btn btn-discord btn-sm" href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer">${ICONS.discord} <span class="hide-sm">Discord</span></a>`
              : ''
          }
          ${user ? `<button class="btn btn-secondary btn-sm" id="logout-btn">Sign Out</button>` : ''}
        </div>
      </div>
    </div>
  `;

  nav.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.route, el.dataset.sub || undefined);
    });
  });

  const logoutBtn = nav.querySelector('#logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try { await apiRequest('/api/v1/auth/logout', { method: 'POST' }); } catch (_) {}
      setToken(null);
      state.user = null;
      showToast('Signed out.', 'info');
      navigate('home');
    });
  }
}

function renderFooter() {
  const footer = document.getElementById('app-footer');
  if (state.route === 'admin') {
    footer.innerHTML = '';
    return;
  }
  footer.innerHTML = `
    <div class="footer">
      <div class="container flex items-center justify-between wrap gap-4">
        <div class="flex items-center gap-2">
          <img src="/assets/logo.svg" alt="Faitan Logo" width="22" height="22" />
          <span style="color:var(--text-secondary);font-weight:600">FAITAN</span>
          <span class="text-dim">• Protected Loader &amp; Cloud Config Delivery</span>
        </div>
        <div class="flex items-center gap-3 wrap">
          <a class="nav-link" style="padding:4px 8px;font-size:0.78rem" data-footer-route="home" href="/">Home</a>
          <a class="nav-link" style="padding:4px 8px;font-size:0.78rem" data-footer-route="${state.user ? 'dashboard' : 'login'}" href="${state.user ? '/dashboard' : '/login'}">${state.user ? 'Dashboard' : 'Sign In'}</a>
          <a class="nav-link flex items-center gap-1" style="padding:4px 8px;font-size:0.78rem;color:#c7d2fe" href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer">${ICONS.discord} Discord</a>
          <span class="mono text-xs text-dim">© ${new Date().getFullYear()} Faitan</span>
        </div>
      </div>
    </div>
  `;
  footer.querySelectorAll('[data-footer-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.footerRoute);
    });
  });
}

// ---------------------------------------------------------------------------
// HOME PAGE
// ---------------------------------------------------------------------------
function renderHomePage(container) {
  const data = state.publicLoader;
  if (!data) {
    if (state.publicError) {
      container.innerHTML = `
        <section class="hero-section">
          <div class="container">
            <div class="surface panel flex-col gap-4" style="max-width:540px;margin:40px auto;text-align:center;align-items:center">
              <span class="badge badge-red">Connection Issue</span>
              <h2 class="section-title">Status Server Temporarily Unreachable</h2>
              <p class="text-sm text-muted">${escapeHtml(state.publicError)}</p>
              <button class="btn btn-primary" id="retry-public-btn">Retry</button>
            </div>
          </div>
        </section>`;
      container.querySelector('#retry-public-btn')?.addEventListener('click', () => loadPublicLoader());
      return;
    }
    container.innerHTML = `<div class="container flex items-center gap-3" style="padding:110px 0;justify-content:center"><div class="spinner"></div><span>Loading system status...</span></div>`;
    return;
  }

  const st = data.status || { state: 'operational', note: 'All systems operational', activeSessions: 0 };
  const rel = data.latestRelease;
  const meta = statusMeta(st.state);
  const versionLabel = rel ? `v${rel.version}` : 'No build';
  const fileLabel = rel ? rel.fileName : 'Faitan.exe';
  const sizeLabel = rel ? formatBytes(rel.fileSize) : 'Portable x64';
  const pingMs = state.pingMs != null ? `${state.pingMs} ms` : '—';
  const recentReleases = data.recentReleases || [];

  container.innerHTML = `
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div class="fade-in">
            <div class="hero-eyebrow">
              <span class="dot ${meta.dot}"></span>
              <span>${escapeHtml(meta.label)}</span>
              <span class="text-dim">•</span>
              <span class="mono">Loader ${escapeHtml(versionLabel)}</span>
            </div>

            <h1 class="hero-title">
              FAITAN <span class="hero-title-accent">Loader</span> &amp; Live Status
            </h1>
            <p class="hero-subtitle">
              ${escapeHtml(st.note)}. Sign in to download the x64 Windows loader, activate your key, sync your cloud profile, and stay up to date automatically.
            </p>

            <div class="flex items-center gap-3 wrap">
              <a href="${state.user ? '/dashboard' : '/login'}" class="btn btn-primary btn-lg" id="hero-cta-btn">
                ${ICONS.download} ${state.user ? 'Open Dashboard' : 'Sign In to Download'}
              </a>
              <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-discord btn-lg">
                ${ICONS.discord} Discord
              </a>
            </div>

            <div class="hero-meta-row">
              <span class="hero-meta-item">${ICONS.shield} Windows 10 / 11 x64</span>
              <span class="hero-meta-item">${ICONS.lock} SHA-256 Verified</span>
              <span class="hero-meta-item">${ICONS.cpu} DX11 External Overlay</span>
              <span class="hero-meta-item">${ICONS.check} Cloud Config Sync</span>
            </div>
          </div>

          <div class="surface card-accent manifest-card fade-in delay-1">
            <div class="flex items-center justify-between gap-3" style="margin-bottom:14px">
              <div class="flex items-center gap-3">
                <div class="manifest-logo-wrap">
                  <img src="/assets/logo.svg" alt="Faitan Logo" width="36" height="36" />
                </div>
                <div>
                  <div class="text-sm" style="font-weight:600">Latest Release</div>
                  <div class="mono text-xs text-muted">${escapeHtml(fileLabel)}</div>
                </div>
              </div>
              <span class="badge ${meta.cls}">${escapeHtml(meta.short)}</span>
            </div>

            <div class="kv-row">
              <span class="text-muted">Desktop Loader</span>
              <span class="mono text-sm">Faitan.exe <span class="badge badge-blue" style="margin-left:6px">${escapeHtml(versionLabel)}</span></span>
            </div>
            <div class="kv-row">
              <span class="text-muted">Client Build</span>
              <span class="mono text-sm">${escapeHtml(versionLabel)}${rel?.isMandatory ? ' <span class="badge badge-red" style="margin-left:4px">Mandatory</span>' : ''}</span>
            </div>
            <div class="kv-row">
              <span class="text-muted">File Size</span>
              <span class="mono text-sm">${escapeHtml(sizeLabel)}</span>
            </div>
            <div class="kv-row">
              <span class="text-muted">Published</span>
              <span class="text-sm">${rel ? escapeHtml(formatDateTime(rel.createdAt)) : '—'}</span>
            </div>
            <div class="kv-row">
              <span class="text-muted">SHA-256</span>
              ${
                rel?.sha256
                  ? `<div class="flex items-center gap-1">
                      <span class="key-chip">${escapeHtml(rel.sha256.slice(0, 14))}…</span>
                      <button class="btn btn-ghost btn-xs" id="copy-sha-btn" title="Copy full SHA-256">${ICONS.copy}</button>
                    </div>`
                  : `<span class="text-dim">—</span>`
              }
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" style="padding-top:12px">
      <div class="container">
        <div class="surface telemetry-strip fade-in delay-1">
          <div class="telemetry-cell">
            <div class="telemetry-label"><span>Service Status</span><span class="dot ${meta.dot}"></span></div>
            <div class="telemetry-value" style="color:${meta.color}">${escapeHtml(meta.short)}</div>
            <div class="text-xs text-dim">${escapeHtml(st.note)}</div>
          </div>
          <div class="telemetry-cell">
            <div class="telemetry-label"><span>Auth Gateway</span><span class="dot dot-green"></span></div>
            <div class="telemetry-value mono">${escapeHtml(pingMs)}</div>
            <div class="text-xs text-dim">HMAC-SHA256 Sessions</div>
          </div>
          <div class="telemetry-cell">
            <div class="telemetry-label"><span>Active Build</span><span class="dot dot-green"></span></div>
            <div class="telemetry-value mono">${escapeHtml(versionLabel)}</div>
            <div class="text-xs text-dim">${rel ? `${rel.downloadCount} downloads` : 'Ready'}</div>
          </div>
          <div class="telemetry-cell">
            <div class="telemetry-label"><span>Active Sessions</span><span class="dot dot-green"></span></div>
            <div class="telemetry-value mono">${Number(st.activeSessions || 0)}</div>
            <div class="text-xs text-dim">Live verified clients</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-label">Quick Start</div>
            <h2 class="section-title">Get Started in 3 Steps</h2>
          </div>
        </div>
        <div class="grid-3">
          <div class="surface surface-hover step-card fade-in delay-1">
            <span class="step-num">STEP 01</span>
            <strong class="step-title">Activate Your Account</strong>
            <p class="text-sm text-muted">Register with your Faitan license key or sign in. Every loader download and cloud profile is linked to your account.</p>
          </div>
          <div class="surface surface-hover step-card fade-in delay-2">
            <span class="step-num">STEP 02</span>
            <strong class="step-title">Download From Dashboard</strong>
            <p class="text-sm text-muted">Open your dashboard to download <strong>Faitan.exe</strong> and your tuned <strong>faitan_config.ini</strong>, then run as Administrator.</p>
          </div>
          <div class="surface surface-hover step-card fade-in delay-3">
            <span class="step-num">STEP 03</span>
            <strong class="step-title">Launch In-Match</strong>
            <p class="text-sm text-muted">Faitan auto-attaches to <strong>ros64.exe</strong> in lobby and inside live matches. Press <strong>INSERT</strong> anytime to toggle the menu.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" style="padding-bottom:56px">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-label">Releases</div>
            <h2 class="section-title">Changelog &amp; Published Builds</h2>
          </div>
        </div>

        <div class="grid-2">
          <div class="surface panel flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
              <strong class="panel-title">Release Notes (${escapeHtml(versionLabel)})</strong>
              ${rel?.channel ? `<span class="badge badge-blue">${escapeHtml(rel.channel)}</span>` : ''}
            </div>
            <div class="code-block" style="white-space:pre-wrap;font-family:var(--font-sans);line-height:1.6;max-height:220px;overflow-y:auto">${escapeHtml(rel?.changelog || 'Verified Faitan x64 loader build.')}</div>
            ${
              rel?.sha256
                ? `<div>
                    <div class="flex items-center justify-between" style="margin-bottom:6px">
                      <span class="text-xs text-muted">Verify file hash (PowerShell)</span>
                      <button class="btn btn-ghost btn-xs" id="copy-certutil-btn">${ICONS.copy} Copy</button>
                    </div>
                    <div class="code-block mono text-xs">certutil -hashfile ${escapeHtml(fileLabel)} SHA256</div>
                  </div>`
                : ''
            }
          </div>

          <div class="surface panel flex-col gap-3">
            <div class="flex items-center justify-between">
              <strong class="panel-title">Build History</strong>
              <span class="text-xs text-muted">${recentReleases.length} ${recentReleases.length === 1 ? 'build' : 'builds'}</span>
            </div>
            <div class="flex-col gap-2">
              ${recentReleases
                .map(
                  (r) => `
                  <div class="release-row text-xs">
                    <div class="flex items-center gap-2 wrap">
                      <img src="/assets/logo.svg" alt="v${escapeHtml(r.version)}" width="20" height="20" />
                      <span class="mono" style="font-weight:600;color:var(--text-primary)">v${escapeHtml(r.version)}</span>
                      <span class="text-muted">${escapeHtml(r.fileName)}</span>
                      ${r.isActiveLatest ? '<span class="badge badge-green">Active</span>' : ''}
                      ${r.isMandatory ? '<span class="badge badge-red">Mandatory</span>' : ''}
                    </div>
                    <span class="mono text-dim">${formatBytes(r.fileSize)}</span>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="surface community-banner fade-in" style="margin-top:20px">
          <div class="flex items-center gap-3">
            <div class="icon-well" style="background:rgba(88,101,242,0.14);border-color:rgba(129,140,248,0.34);color:#c7d2fe">${ICONS.discord}</div>
            <div>
              <strong class="text-sm" style="display:block;font-size:0.98rem">Join the FAITAN Discord Community</strong>
              <span class="text-xs text-muted">Release announcements, license keys, shared configs, and direct support.</span>
            </div>
          </div>
          <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-discord">${ICONS.discord} Join Discord</a>
        </div>
      </div>
    </section>
  `;

  container.querySelector('#hero-cta-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigate(state.user ? 'dashboard' : 'login');
  });
  container.querySelector('#copy-sha-btn')?.addEventListener('click', () => copyText(rel.sha256, 'SHA-256 digest copied.'));
  container.querySelector('#copy-certutil-btn')?.addEventListener('click', () => copyText(`certutil -hashfile ${fileLabel} SHA256`, 'Verification command copied.'));
}

// ---------------------------------------------------------------------------
// AUTH PAGE (Sign In / Register / Reset)
// ---------------------------------------------------------------------------
function renderAuthPage(container) {
  const MODES = {
    signin: { badge: 'Sign In', title: 'Sign In', blurb: 'Your account, your license, your cloud config — on any PC.', submit: 'Sign In' },
    register: { badge: 'Create Account', title: 'Create Account', blurb: 'A username, password, and the Faitan license key from your order.', submit: 'Create Account' },
    reset: { badge: 'Reset Password', title: 'Reset Password', blurb: 'Use the one-time reset code issued by an administrator.', submit: 'Set New Password' },
  };

  container.innerHTML = `
    <div class="auth-wrap fade-in">
      <div class="surface card-accent auth-card">
        <div style="text-align:center;margin-bottom:20px">
          <div class="auth-logo-wrap">
            <img src="/assets/logo.svg" alt="Faitan Logo" width="44" height="44" />
          </div>
          <div class="badge badge-blue" id="auth-badge" style="margin-bottom:8px">${ICONS.lock} Sign In</div>
          <h2 id="auth-title" style="font-size:1.4rem;font-weight:700;letter-spacing:-0.02em">Sign In</h2>
          <p class="text-sm text-muted" id="auth-blurb" style="margin-top:4px">${MODES.signin.blurb}</p>
        </div>

        <div class="auth-mode-tabs">
          <button type="button" class="auth-mode-tab active" data-auth-mode="signin">Sign In</button>
          <button type="button" class="auth-mode-tab" data-auth-mode="register">Register</button>
          <button type="button" class="auth-mode-tab" data-auth-mode="reset">Reset</button>
        </div>

        <form id="auth-form" novalidate>
          <div data-mode-panel="signin">
            <div class="form-group">
              <label class="form-label">Username</label>
              <input class="input" name="identifier" placeholder="yourname" required autocomplete="username" />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input class="input" type="password" name="password" placeholder="••••••••" required autocomplete="current-password" />
            </div>
          </div>

          <div data-mode-panel="register" style="display:none">
            <div class="form-group">
              <label class="form-label">Username</label>
              <input class="input" name="regUsername" placeholder="3-32 letters, numbers, . _ -" autocomplete="username" />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input class="input" type="password" name="regPassword" placeholder="at least 8 characters" autocomplete="new-password" />
            </div>
            <div class="form-group">
              <label class="form-label">Confirm Password</label>
              <input class="input" type="password" name="regConfirm" placeholder="repeat password" autocomplete="new-password" />
            </div>
            <div class="form-group">
              <label class="form-label">License Key</label>
              <input class="input mono" name="regLicenseKey" placeholder="FAITAN-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false" />
              <p class="text-xs text-muted" style="margin-top:6px">Activates your account and binds the license immediately.</p>
            </div>
          </div>

          <div data-mode-panel="reset" style="display:none">
            <div class="form-group">
              <label class="form-label">Username</label>
              <input class="input" name="resetUsername" placeholder="yourname" autocomplete="username" />
            </div>
            <div class="form-group">
              <label class="form-label">One-Time Reset Code</label>
              <input class="input mono" name="resetCode" placeholder="FAITAN-RSET-XXXX-XXXX" autocomplete="one-time-code" />
            </div>
            <div class="form-group">
              <label class="form-label">New Password</label>
              <input class="input" type="password" name="resetPassword" placeholder="at least 8 characters" autocomplete="new-password" />
            </div>
          </div>

          <button type="submit" class="btn btn-primary" style="width:100%;margin-top:6px" id="auth-submit-btn">Sign In</button>
        </form>

        <div style="text-align:center;margin-top:16px">
          <button class="btn btn-ghost btn-xs" id="back-home-btn">← Back to Home</button>
        </div>
      </div>
    </div>
  `;

  let mode = 'signin';
  const form = container.querySelector('#auth-form');
  const submitBtn = container.querySelector('#auth-submit-btn');

  const pickMode = (m) => {
    mode = m;
    container.querySelectorAll('[data-auth-mode]').forEach((b) => b.classList.toggle('active', b.dataset.authMode === m));
    const card = MODES[m];
    container.querySelector('#auth-badge').innerHTML = `${ICONS.lock} ${card.badge}`;
    container.querySelector('#auth-title').textContent = card.title;
    container.querySelector('#auth-blurb').textContent = card.blurb;
    submitBtn.textContent = card.submit;
    container.querySelectorAll('[data-mode-panel]').forEach((p) => {
      p.style.display = p.dataset.modePanel === m ? '' : 'none';
    });
  };

  container.querySelectorAll('[data-auth-mode]').forEach((b) => b.addEventListener('click', () => pickMode(b.dataset.authMode)));
  container.querySelector('#back-home-btn').addEventListener('click', () => navigate('home'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    submitBtn.disabled = true;
    try {
      if (mode === 'register') {
        const username = String(fd.get('regUsername') || '').trim();
        const password = String(fd.get('regPassword') || '');
        const confirm = String(fd.get('regConfirm') || '');
        const licenseKey = String(fd.get('regLicenseKey') || '').trim();
        if (!username || !password) throw new Error('Username and password are required.');
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        if (password !== confirm) throw new Error('Passwords do not match.');
        if (!licenseKey) throw new Error('Enter a valid FAITAN license key.');
        const res = await apiRequest('/api/v1/auth/register', { method: 'POST', body: { username, password, licenseKey } });
        setToken(res.token);
        state.user = res.user;
        state.config = { ...DEFAULT_CONFIG, ...(res.user.config || {}) };
        showToast('Account created and license activated.', 'success');
        navigate('dashboard');
        return;
      }
      if (mode === 'reset') {
        const username = String(fd.get('resetUsername') || '').trim();
        const code = String(fd.get('resetCode') || '').trim();
        const newPassword = String(fd.get('resetPassword') || '');
        if (!username || !code || newPassword.length < 8) throw new Error('All fields required (password min 8 chars).');
        await apiRequest('/api/v1/auth/reset-password', { method: 'POST', body: { username, code, newPassword } });
        showToast('Password updated. Sign in with your new password.', 'success');
        pickMode('signin');
        form.reset();
        form.querySelector('[name="identifier"]').value = username;
        return;
      }
      const identifier = String(fd.get('identifier') || '').trim();
      const password = String(fd.get('password') || '');
      const res = await apiRequest('/api/v1/auth/login', { method: 'POST', body: { identifier, password } });
      setToken(res.token);
      state.user = res.user;
      state.config = { ...DEFAULT_CONFIG, ...(res.user.config || {}) };
      showToast(`Welcome back, ${res.user.username}.`, 'success');
      navigate(res.user.role === 'admin' ? 'admin' : 'dashboard');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

// ---------------------------------------------------------------------------
// CUSTOMER DASHBOARD + LIVE PREVIEW + CLOUD CONFIG
// ---------------------------------------------------------------------------
function drawPreviewCanvas(canvas, cfg) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(240, Math.round(rect.width));
  const h = Math.max(260, Math.round(rect.height));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // Subtle floor grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y < h; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  const cx = w * 0.5;
  const cy = h * 0.5;

  // FOV ring
  if (cfg.aimEnabled && cfg.aimDrawFov) {
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w * 0.44, cfg.aimFov * 0.36), 0, Math.PI * 2);
    ctx.strokeStyle = cfg.accentHex + '99';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Stylized silhouette target
  const bx = cx - 36;
  const by = cy - 68;
  const bw = 72;
  const bh = 142;

  ctx.fillStyle = 'rgba(203, 213, 225, 0.16)';
  ctx.beginPath(); ctx.arc(cx, by + 18, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 16, by + 32, 32, 48);
  ctx.fillRect(cx - 15, by + 82, 12, 54);
  ctx.fillRect(cx + 3, by + 82, 12, 54);

  const boxCol = cfg.aimEnabled && cfg.aimDrawTarget ? cfg.lockedHex : cfg.enemyHex;

  if (cfg.espEnabled) {
    if (cfg.espSnapline) {
      ctx.beginPath();
      ctx.moveTo(cx, h - 4);
      ctx.lineTo(cx, by + bh);
      ctx.strokeStyle = cfg.accentHex + '88';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    if (cfg.espBox) {
      ctx.strokeStyle = boxCol;
      ctx.lineWidth = 1.7;
      if (cfg.espBoxStyle === 0) {
        ctx.strokeRect(bx, by, bw, bh);
      } else {
        const cw = bw * 0.28, ch = bh * 0.2;
        const corners = [
          [bx, by, bx + cw, by], [bx, by, bx, by + ch],
          [bx + bw, by, bx + bw - cw, by], [bx + bw, by, bx + bw, by + ch],
          [bx, by + bh, bx + cw, by + bh], [bx, by + bh, bx, by + bh - ch],
          [bx + bw, by + bh, bx + bw - cw, by + bh], [bx + bw, by + bh, bx + bw, by + bh - ch],
        ];
        corners.forEach(([x1, y1, x2, y2]) => {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        });
      }
    }

    if (cfg.espHealthBar) {
      const hpFrac = 0.78;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(bx - 8, by, 4, bh);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(bx - 7, by + bh * (1 - hpFrac), 2.5, bh * hpFrac);
    }

    if (cfg.espName || cfg.espDistance) {
      const label = cfg.espName && cfg.espDistance ? 'Target_01 [42m]' : cfg.espName ? 'Target_01' : '42m';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f4f4f5';
      ctx.fillText(label, cx, by - 8);
    }

    const aimY = cfg.aimBone === 0 ? by + 18 : cfg.aimBone === 1 ? by + 32 : by + 56;
    if (cfg.espHeadDot) {
      ctx.beginPath();
      ctx.arc(cx, aimY, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = boxCol;
      ctx.fill();
    }
    if (cfg.aimEnabled && cfg.aimDrawTarget) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, aimY);
      ctx.strokeStyle = cfg.lockedHex;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
  }
}

function renderDashboardPage(container) {
  if (!state.user) {
    navigate('login');
    return;
  }
  const user = state.user;
  const lic = user.license && user.license.key ? user.license : null;
  const rel = state.publicLoader?.latestRelease;
  const c = state.config;

  const tierCls = lic?.tier === 'Lifetime' ? 'badge-purple' : lic?.tier === 'VIP' ? 'badge-amber' : 'badge-blue';
  const licStatusCls = lic?.status === 'active' ? 'badge-green' : lic?.status === 'revoked' ? 'badge-red' : 'badge-amber';

  const tabs = [
    { id: 'presets', label: 'Presets', icon: ICONS.layers },
    { id: 'targeting', label: 'Targeting', icon: ICONS.crosshair },
    { id: 'visuals', label: 'Overlay Visuals', icon: ICONS.eye },
    { id: 'theme', label: 'Theme & Colors', icon: ICONS.palette },
    { id: 'system', label: 'System & Export', icon: ICONS.sliders },
  ];

  const pills = [
    { label: 'Overlay', on: c.espEnabled },
    { label: 'Tracking', on: c.aimEnabled },
    { label: 'Sticky Lock', on: c.aimEnabled && c.aimStickyLock },
    { label: 'Team Filter', on: c.espTeamCheck },
    { label: 'Stream-Proof', on: c.streamProof },
  ];

  const renderTabPanel = () => {
    if (state.dashTab === 'presets') {
      return `
        <div class="flex-col gap-4">
          <div>
            <strong class="panel-title">Quick Config Presets</strong>
            <p class="text-xs text-muted" style="margin-top:4px">Pick a tuned starting profile for Faitan.exe, then fine-tune any slider.</p>
          </div>
          <div class="grid-2">
            <div class="surface surface-hover panel flex-col gap-2" style="cursor:pointer" data-preset="legit">
              <div class="flex items-center justify-between"><strong>Clean / Smooth</strong><span class="badge badge-green">Recommended</span></div>
              <p class="text-xs text-muted">Corner boxes, health bar, FOV 180px, smooth 3.5x tracking, stream-proof enabled.</p>
            </div>
            <div class="surface surface-hover panel flex-col gap-2" style="cursor:pointer" data-preset="tight">
              <div class="flex items-center justify-between"><strong>Tight Lock</strong><span class="badge badge-blue">High Snap</span></div>
              <p class="text-xs text-muted">Full intel overlay, FOV 260px, 1.2x smooth + prediction, head focus.</p>
            </div>
            <div class="surface surface-hover panel flex-col gap-2" style="cursor:pointer" data-preset="minimal">
              <div class="flex items-center justify-between"><strong>Low-Spec / Minimal</strong><span class="badge badge-gray">FPS Safe</span></div>
              <p class="text-xs text-muted">Lightweight corner box + distance only, snaplines off, max 250m range.</p>
            </div>
            <div class="surface surface-hover panel flex-col gap-2" style="cursor:pointer" data-preset="default">
              <div class="flex items-center justify-between"><strong>Faitan Defaults</strong><span class="badge badge-gray">Reset</span></div>
              <p class="text-xs text-muted">Restore factory Faitan Midnight theme and balanced overlay settings.</p>
            </div>
          </div>
        </div>`;
    }
    if (state.dashTab === 'targeting') {
      return `
        <div class="flex-col gap-3">
          <strong class="panel-title">Hold-Key Tracking</strong>
          <label class="toggle-row"><span class="text-sm">Enable Hold-Key Tracking</span><span class="switch"><input type="checkbox" data-cfg="aimEnabled" ${c.aimEnabled ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Sticky Target Lock</span><span class="switch"><input type="checkbox" data-cfg="aimStickyLock" ${c.aimStickyLock ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Ignore Teammates</span><span class="switch"><input type="checkbox" data-cfg="aimTeamCheck" ${c.aimTeamCheck ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Velocity Prediction</span><span class="switch"><input type="checkbox" data-cfg="aimPrediction" ${c.aimPrediction ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Draw FOV Circle</span><span class="switch"><input type="checkbox" data-cfg="aimDrawFov" ${c.aimDrawFov ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Draw Lock Line</span><span class="switch"><input type="checkbox" data-cfg="aimDrawTarget" ${c.aimDrawTarget ? 'checked' : ''}><span class="switch-track"></span></span></label>

          <div class="grid-2" style="margin-top:6px">
            <div class="form-group" style="margin:0">
              <label class="form-label">Hold Key</label>
              <select class="select" data-cfg-num="aimKey">
                ${KEY_OPTIONS.map((k) => `<option value="${k.vk}" ${Number(c.aimKey) === k.vk ? 'selected' : ''}>${escapeHtml(k.label)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">Target Zone</label>
              <select class="select" data-cfg-num="aimBone">
                <option value="0" ${c.aimBone === 0 ? 'selected' : ''}>Head</option>
                <option value="1" ${c.aimBone === 1 ? 'selected' : ''}>Neck</option>
                <option value="2" ${c.aimBone === 2 ? 'selected' : ''}>Chest</option>
              </select>
            </div>
          </div>

          <div class="range-wrap">
            <div class="flex justify-between text-xs"><span class="text-muted">FOV Radius</span><span class="mono" id="val-aimFov">${c.aimFov} px</span></div>
            <input class="range-input" type="range" min="40" max="450" step="5" value="${c.aimFov}" data-cfg-range="aimFov" data-unit=" px" />
          </div>
          <div class="range-wrap">
            <div class="flex justify-between text-xs"><span class="text-muted">Smoothing</span><span class="mono" id="val-aimSmooth">${c.aimSmooth}</span></div>
            <input class="range-input" type="range" min="1" max="15" step="0.5" value="${c.aimSmooth}" data-cfg-range="aimSmooth" data-unit="" />
          </div>
          <div class="range-wrap">
            <div class="flex justify-between text-xs"><span class="text-muted">Lock Strength</span><span class="mono" id="val-aimStrength">${c.aimStrength}x</span></div>
            <input class="range-input" type="range" min="0.25" max="3" step="0.05" value="${c.aimStrength}" data-cfg-range="aimStrength" data-unit="x" />
          </div>
        </div>`;
    }
    if (state.dashTab === 'visuals') {
      return `
        <div class="flex-col gap-3">
          <strong class="panel-title">Overlay Visual Elements</strong>
          <label class="toggle-row"><span class="text-sm">Enable Player Overlay</span><span class="switch"><input type="checkbox" data-cfg="espEnabled" ${c.espEnabled ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">2D Bounding Box</span><span class="switch"><input type="checkbox" data-cfg="espBox" ${c.espBox ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <div class="form-group" style="margin:0">
            <label class="form-label">Box Style</label>
            <select class="select" data-cfg-num="espBoxStyle">
              <option value="0" ${c.espBoxStyle === 0 ? 'selected' : ''}>Full Box</option>
              <option value="1" ${c.espBoxStyle === 1 ? 'selected' : ''}>Corner Box</option>
            </select>
          </div>
          <label class="toggle-row"><span class="text-sm">Health Bar</span><span class="switch"><input type="checkbox" data-cfg="espHealthBar" ${c.espHealthBar ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Snaplines</span><span class="switch"><input type="checkbox" data-cfg="espSnapline" ${c.espSnapline ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Player Name</span><span class="switch"><input type="checkbox" data-cfg="espName" ${c.espName ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Distance (m)</span><span class="switch"><input type="checkbox" data-cfg="espDistance" ${c.espDistance ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Head Dot</span><span class="switch"><input type="checkbox" data-cfg="espHeadDot" ${c.espHeadDot ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <label class="toggle-row"><span class="text-sm">Ignore Teammates</span><span class="switch"><input type="checkbox" data-cfg="espTeamCheck" ${c.espTeamCheck ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <div class="range-wrap">
            <div class="flex justify-between text-xs"><span class="text-muted">Max Render Distance</span><span class="mono" id="val-espMaxDistance">${c.espMaxDistance} m</span></div>
            <input class="range-input" type="range" min="50" max="800" step="10" value="${c.espMaxDistance}" data-cfg-range="espMaxDistance" data-unit=" m" />
          </div>
        </div>`;
    }
    if (state.dashTab === 'theme') {
      return `
        <div class="flex-col gap-3">
          <strong class="panel-title">Faitan Menu Theme</strong>
          <div class="form-group" style="margin:0">
            <label class="form-label">Preset</label>
            <select class="select" data-cfg-num="themePreset">
              <option value="0" ${c.themePreset === 0 ? 'selected' : ''}>Faitan Midnight</option>
              <option value="1" ${c.themePreset === 1 ? 'selected' : ''}>Crimson Obsidian</option>
              <option value="2" ${c.themePreset === 2 ? 'selected' : ''}>Slate Indigo</option>
              <option value="3" ${c.themePreset === 3 ? 'selected' : ''}>Light</option>
            </select>
          </div>
          <div class="toggle-row"><span class="text-sm">Accent / FOV Color</span><input type="color" class="color-swatch" value="${escapeHtml(c.accentHex)}" data-cfg-color="accentHex" /></div>
          <div class="toggle-row"><span class="text-sm">Target Box Color</span><input type="color" class="color-swatch" value="${escapeHtml(c.enemyHex)}" data-cfg-color="enemyHex" /></div>
          <div class="toggle-row"><span class="text-sm">Locked Target Color</span><input type="color" class="color-swatch" value="${escapeHtml(c.lockedHex)}" data-cfg-color="lockedHex" /></div>
          <div class="range-wrap">
            <div class="flex justify-between text-xs"><span class="text-muted">UI Scale</span><span class="mono" id="val-uiScale">${c.uiScale}x</span></div>
            <input class="range-input" type="range" min="0.85" max="1.35" step="0.05" value="${c.uiScale}" data-cfg-range="uiScale" data-unit="x" />
          </div>
        </div>`;
    }
    return `
      <div class="flex-col gap-3">
        <strong class="panel-title">System &amp; faitan_config.ini Export</strong>
        <label class="toggle-row"><span class="text-sm">Stream-Proof (Hide from Capture)</span><span class="switch"><input type="checkbox" data-cfg="streamProof" ${c.streamProof ? 'checked' : ''}><span class="switch-track"></span></span></label>
        <label class="toggle-row"><span class="text-sm">VSync</span><span class="switch"><input type="checkbox" data-cfg="vsync" ${c.vsync ? 'checked' : ''}><span class="switch-track"></span></span></label>
        <div class="code-block mono text-xs" style="max-height:190px;overflow:auto">${escapeHtml(serializeFaitanIni(c))}</div>
        <div class="flex gap-2 wrap">
          <button class="btn btn-primary btn-sm" id="export-ini-btn">${ICONS.download} Download faitan_config.ini</button>
          <button class="btn btn-secondary btn-sm" id="copy-ini-btn">${ICONS.copy} Copy INI</button>
        </div>
      </div>`;
  };

  container.innerHTML = `
    <div class="container dash-wrap fade-in">
      <div class="dash-header">
        <div>
          <div class="section-label">Customer Dashboard</div>
          <h1 class="section-title" style="font-size:1.65rem">Welcome, ${escapeHtml(user.username)}</h1>
          <div class="suite-pill-strip">
            ${pills.map((p) => `<span class="suite-pill ${p.on ? 'on' : ''}">${escapeHtml(p.label)}</span>`).join('')}
          </div>
        </div>
        <div class="flex items-center gap-2 wrap">
          <button class="btn btn-secondary btn-sm" id="change-pw-btn">${ICONS.lock} Password</button>
          <button class="btn btn-primary btn-sm" id="save-cloud-btn">${ICONS.check} Save Cloud Config</button>
        </div>
      </div>

      <!-- License & Loader Download Row -->
      <div class="grid-2" style="margin-bottom:20px">
        <div class="surface card-accent panel flex-col gap-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="manifest-logo-wrap"><img src="/assets/logo.svg" alt="Faitan" width="32" height="32" /></div>
              <div>
                <strong>Download Faitan Loader</strong>
                <div class="mono text-xs text-muted">${escapeHtml(rel?.fileName || 'Faitan.exe')} • v${escapeHtml(rel?.version || '2.1.0')}</div>
              </div>
            </div>
            <span class="badge badge-green">Ready</span>
          </div>
          <div class="kv-row">
            <span class="text-muted">Binary Size</span>
            <span class="mono text-xs">${formatBytes(rel?.fileSize)}</span>
          </div>
          <div class="kv-row">
            <span class="text-muted">SHA-256</span>
            <div class="flex items-center gap-1">
              <span class="key-chip">${escapeHtml((rel?.sha256 || 'pending').slice(0, 16))}…</span>
              ${rel?.sha256 ? `<button class="btn btn-ghost btn-xs" id="dash-copy-sha">${ICONS.copy}</button>` : ''}
            </div>
          </div>
          <div class="flex gap-2 wrap" style="margin-top:4px">
            <button class="btn btn-primary" id="download-loader-btn" style="flex:1">${ICONS.download} Download Faitan.exe</button>
            <button class="btn btn-secondary" id="dash-export-ini-btn">${ICONS.download} Config (.ini)</button>
          </div>
        </div>

        <div class="surface panel flex-col gap-3">
          <div class="flex items-center justify-between">
            <strong>License &amp; Account</strong>
            ${lic ? `<span class="badge ${tierCls}">${escapeHtml(lic.tier)}</span>` : '<span class="badge badge-gray">No License</span>'}
          </div>
          <div class="kv-row">
            <span class="text-muted">License Key</span>
            <span class="key-chip">${escapeHtml(lic?.key || 'Admin Account')}</span>
          </div>
          <div class="kv-row">
            <span class="text-muted">Status</span>
            ${lic ? `<span class="badge ${licStatusCls}">${escapeHtml(lic.status)}</span>` : '<span class="badge badge-green">Active</span>'}
          </div>
          <div class="kv-row">
            <span class="text-muted">Expires</span>
            <span class="text-sm">${lic?.expiresAt ? escapeHtml(formatDateTime(lic.expiresAt)) : 'Never (Lifetime)'}</span>
          </div>
          <div class="kv-row">
            <span class="text-muted">Role</span>
            <span class="mono text-xs">${escapeHtml(user.role)}</span>
          </div>
        </div>
      </div>

      <!-- Cloud Configurator + Live Preview -->
      <div class="config-shell">
        <div class="surface side-nav">
          ${tabs
            .map(
              (t) => `<button type="button" class="side-btn ${state.dashTab === t.id ? 'active' : ''}" data-dash-tab="${t.id}">
                <span class="flex items-center gap-2">${t.icon} ${escapeHtml(t.label)}</span>
              </button>`
            )
            .join('')}
        </div>

        <div class="surface panel">${renderTabPanel()}</div>

        <div class="surface preview-canvas-wrap flex-col gap-2">
          <div class="flex items-center justify-between">
            <strong class="text-sm">Live Overlay Preview</strong>
            <span class="badge badge-blue">DX11</span>
          </div>
          <canvas id="overlay-preview-canvas"></canvas>
          <span class="text-xs text-dim">Updates live as you adjust settings. Exported <span class="mono">faitan_config.ini</span> loads directly in Faitan.exe.</span>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#overlay-preview-canvas');
  drawPreviewCanvas(canvas, state.config);

  container.querySelectorAll('[data-dash-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      state.dashTab = b.dataset.dashTab;
      renderDashboardPage(container);
    });
  });

  container.querySelectorAll('[data-preset]').forEach((card) => {
    card.addEventListener('click', () => {
      const p = card.dataset.preset;
      if (p === 'legit') {
        Object.assign(state.config, { espEnabled: true, espBox: true, espBoxStyle: 1, espHealthBar: true, espSnapline: false, aimEnabled: true, aimFov: 180, aimSmooth: 3.5, aimStrength: 0.9, aimPrediction: false, streamProof: true });
      } else if (p === 'tight') {
        Object.assign(state.config, { espEnabled: true, espBox: true, espBoxStyle: 0, espHealthBar: true, espSnapline: true, aimEnabled: true, aimFov: 260, aimSmooth: 1.2, aimStrength: 1.25, aimPrediction: true, aimBone: 0 });
      } else if (p === 'minimal') {
        Object.assign(state.config, { espEnabled: true, espBox: true, espBoxStyle: 1, espHealthBar: false, espSnapline: false, espName: false, espDistance: true, espMaxDistance: 250 });
      } else {
        state.config = { ...DEFAULT_CONFIG };
      }
      showToast(`Applied ${p} preset.`, 'info');
      renderDashboardPage(container);
    });
  });

  container.querySelectorAll('[data-cfg]').forEach((inp) => {
    inp.addEventListener('change', () => {
      state.config[inp.dataset.cfg] = inp.checked;
      drawPreviewCanvas(canvas, state.config);
    });
  });
  container.querySelectorAll('[data-cfg-num]').forEach((sel) => {
    sel.addEventListener('change', () => {
      state.config[sel.dataset.cfgNum] = Number(sel.value);
      drawPreviewCanvas(canvas, state.config);
    });
  });
  container.querySelectorAll('[data-cfg-range]').forEach((rng) => {
    rng.addEventListener('input', () => {
      const k = rng.dataset.cfgRange;
      state.config[k] = Number(rng.value);
      const lbl = container.querySelector(`#val-${k}`);
      if (lbl) lbl.textContent = `${rng.value}${rng.dataset.unit || ''}`;
      drawPreviewCanvas(canvas, state.config);
    });
  });
  container.querySelectorAll('[data-cfg-color]').forEach((col) => {
    col.addEventListener('input', () => {
      state.config[col.dataset.cfgColor] = col.value;
      drawPreviewCanvas(canvas, state.config);
    });
  });

  const downloadIni = () => {
    const blob = new Blob([serializeFaitanIni(state.config)], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'faitan_config.ini';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Downloaded faitan_config.ini.', 'success');
  };

  container.querySelector('#export-ini-btn')?.addEventListener('click', downloadIni);
  container.querySelector('#dash-export-ini-btn')?.addEventListener('click', downloadIni);
  container.querySelector('#copy-ini-btn')?.addEventListener('click', () => copyText(serializeFaitanIni(state.config), 'Config INI copied.'));
  container.querySelector('#dash-copy-sha')?.addEventListener('click', () => copyText(rel.sha256, 'SHA-256 copied.'));

  container.querySelector('#save-cloud-btn')?.addEventListener('click', async () => {
    try {
      await apiRequest('/api/v1/user/config', { method: 'PUT', body: { config: state.config } });
      state.user.config = { ...state.config };
      showToast('Cloud config saved.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#download-loader-btn')?.addEventListener('click', () => {
    const q = state.token ? `?token=${encodeURIComponent(state.token)}` : '';
    window.location.href = `/api/v1/loader/download${q}`;
    showToast('Starting Faitan.exe download...', 'info');
    setTimeout(() => loadPublicLoader(), 1200);
  });

  container.querySelector('#change-pw-btn')?.addEventListener('click', () => {
    openModal(
      `<h3 style="margin-bottom:6px;font-size:1.1rem">Change Password</h3>
       <p class="text-xs text-muted" style="margin-bottom:14px">Update your Faitan account password.</p>
       <form id="pw-form">
         <div class="form-group"><label class="form-label">Current Password</label><input class="input" type="password" name="currentPassword" required /></div>
         <div class="form-group"><label class="form-label">New Password</label><input class="input" type="password" name="newPassword" minlength="8" required /></div>
         <div class="flex justify-between gap-2"><button type="button" class="btn btn-secondary" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Save Password</button></div>
       </form>`,
      (root, close) => {
        root.querySelector('#pw-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          try {
            await apiRequest('/api/v1/auth/change-password', {
              method: 'POST',
              body: { currentPassword: fd.get('currentPassword'), newPassword: fd.get('newPassword') },
            });
            showToast('Password updated.', 'success');
            close();
          } catch (err) {
            showToast(err.message, 'error');
          }
        });
      }
    );
  });
}

// ---------------------------------------------------------------------------
// ADMIN CONSOLE
// ---------------------------------------------------------------------------
async function loadAdminData() {
  try {
    const res = await apiRequest('/api/v1/admin/overview');
    state.adminData = res;
    renderApp();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderAdminPage(container) {
  if (!state.user || state.user.role !== 'admin') {
    navigate('home');
    return;
  }

  const tabs = [
    { id: 'keys', label: 'License Keys', icon: ICONS.key },
    { id: 'accounts', label: 'Accounts', icon: ICONS.users },
    { id: 'releases', label: 'Releases', icon: ICONS.pkg },
    { id: 'logs', label: 'Auth Logs', icon: ICONS.terminal },
    { id: 'status', label: 'Service Status', icon: ICONS.shield },
  ];

  const d = state.adminData;
  const st = d.status || state.publicLoader?.status || { state: 'operational', note: 'All systems operational' };

  let bodyHtml = '';
  if (state.adminTab === 'keys') {
    bodyHtml = `
      <div class="flex-col gap-4">
        <div class="flex items-center justify-between wrap gap-3">
          <div><strong class="panel-title">License Keys</strong><div class="text-xs text-muted">${d.licenses.length} total keys</div></div>
          <form id="gen-key-form" class="flex items-center gap-2 wrap">
            <select class="select" name="tier" style="width:120px">
              <option value="Standard">Standard</option>
              <option value="VIP">VIP</option>
              <option value="Lifetime">Lifetime</option>
            </select>
            <input class="input mono" name="days" type="number" min="1" max="3650" value="30" style="width:86px" title="Duration days" />
            <input class="input mono" name="count" type="number" min="1" max="25" value="1" style="width:70px" title="Quantity" />
            <button type="submit" class="btn btn-primary btn-sm">+ Generate Key</button>
          </form>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Key</th><th>Tier</th><th>Status</th><th>Owner</th><th>Expires</th><th>Actions</th></tr></thead>
            <tbody>
              ${d.licenses
                .map(
                  (k) => `<tr>
                    <td><span class="key-chip">${escapeHtml(k.key)}</span> <button class="btn btn-ghost btn-xs" data-copy-key="${escapeHtml(k.key)}">${ICONS.copy}</button></td>
                    <td><span class="badge ${k.tier === 'Lifetime' ? 'badge-purple' : k.tier === 'VIP' ? 'badge-amber' : 'badge-blue'}">${escapeHtml(k.tier)}</span></td>
                    <td><span class="badge ${k.status === 'active' ? 'badge-green' : k.status === 'unused' ? 'badge-blue' : 'badge-red'}">${escapeHtml(k.status)}</span></td>
                    <td class="mono text-xs">${escapeHtml(k.ownerUsername || '—')}</td>
                    <td class="text-xs text-muted">${k.expiresAt ? escapeHtml(formatDateTime(k.expiresAt)) : (k.tier === 'Lifetime' ? 'Lifetime' : `${k.durationDays}d`)}</td>
                    <td>
                      <button class="btn btn-xs ${k.status === 'revoked' ? 'btn-secondary' : 'btn-danger'}" data-toggle-key="${escapeHtml(k.id)}">${k.status === 'revoked' ? 'Restore' : 'Revoke'}</button>
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  } else if (state.adminTab === 'accounts') {
    bodyHtml = `
      <div class="flex-col gap-4">
        <div><strong class="panel-title">Registered Accounts</strong><div class="text-xs text-muted">${d.accounts.length} users</div></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Username</th><th>Role</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
            <tbody>
              ${d.accounts
                .map(
                  (u) => `<tr>
                    <td class="mono" style="font-weight:600">${escapeHtml(u.username)}</td>
                    <td><span class="badge ${u.role === 'admin' ? 'badge-purple' : 'badge-gray'}">${escapeHtml(u.role)}</span></td>
                    <td><span class="badge ${u.suspended ? 'badge-red' : 'badge-green'}">${u.suspended ? 'Suspended' : 'Active'}</span></td>
                    <td class="text-xs text-muted">${escapeHtml(formatDateTime(u.createdAt))}</td>
                    <td class="flex gap-2">
                      <button class="btn btn-secondary btn-xs" data-issue-reset="${escapeHtml(u.username)}">Issue Reset Code</button>
                      ${u.role !== 'admin' ? `<button class="btn btn-xs ${u.suspended ? 'btn-primary' : 'btn-danger'}" data-toggle-ban="${escapeHtml(u.username)}">${u.suspended ? 'Unban' : 'Suspend'}</button>` : ''}
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  } else if (state.adminTab === 'releases') {
    const latest = d.releases[0] || {};
    bodyHtml = `
      <div class="flex-col gap-4">
        <strong class="panel-title">Publish Release Metadata</strong>
        <form id="release-form" class="flex-col gap-3">
          <div class="grid-3">
            <div class="form-group" style="margin:0"><label class="form-label">Version</label><input class="input mono" name="version" value="${escapeHtml(latest.version || '2.1.0')}" required /></div>
            <div class="form-group" style="margin:0"><label class="form-label">Channel</label><select class="select" name="channel"><option value="stable">stable</option><option value="beta">beta</option></select></div>
            <div class="form-group" style="margin:0"><label class="form-label">File Name</label><input class="input mono" name="fileName" value="${escapeHtml(latest.fileName || 'Faitan.exe')}" required /></div>
          </div>
          <div class="form-group" style="margin:0"><label class="form-label">Changelog</label><textarea class="textarea" name="changelog">${escapeHtml(latest.changelog || '')}</textarea></div>
          <label class="toggle-row"><span class="text-sm">Mark as Mandatory Update</span><span class="switch"><input type="checkbox" name="isMandatory" ${latest.isMandatory ? 'checked' : ''}><span class="switch-track"></span></span></label>
          <div><button type="submit" class="btn btn-primary btn-sm">Publish Release</button></div>
        </form>
      </div>`;
  } else if (state.adminTab === 'logs') {
    bodyHtml = `
      <div class="flex-col gap-3">
        <strong class="panel-title">Audit &amp; Auth Logs</strong>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Time</th><th>Event</th><th>Actor</th><th>Details</th></tr></thead>
            <tbody>
              ${d.logs
                .slice(0, 60)
                .map(
                  (l) => `<tr>
                    <td class="mono text-xs text-dim">${escapeHtml(formatDateTime(l.time))}</td>
                    <td><span class="badge badge-blue">${escapeHtml(l.event)}</span></td>
                    <td class="mono text-xs">${escapeHtml(l.actor)}</td>
                    <td class="text-xs text-muted">${escapeHtml(l.detail)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  } else {
    bodyHtml = `
      <div class="flex-col gap-4">
        <strong class="panel-title">Live Service Status</strong>
        <form id="status-form" class="flex-col gap-3">
          <div class="form-group" style="margin:0">
            <label class="form-label">Status State</label>
            <select class="select" name="state">
              <option value="operational" ${st.state === 'operational' ? 'selected' : ''}>Operational (Green)</option>
              <option value="updating" ${st.state === 'updating' ? 'selected' : ''}>Updating Release (Amber)</option>
              <option value="maintenance" ${st.state === 'maintenance' ? 'selected' : ''}>Maintenance (Red)</option>
            </select>
          </div>
          <div class="form-group" style="margin:0">
            <label class="form-label">Public Status Banner Note</label>
            <input class="input" name="note" value="${escapeHtml(st.note || '')}" required />
          </div>
          <div><button type="submit" class="btn btn-primary btn-sm">Update Live Status</button></div>
        </form>
      </div>`;
  }

  container.innerHTML = `
    <div class="container admin-shell fade-in">
      <div class="surface side-nav">
        <div style="padding:8px 10px 6px"><span class="section-label">Admin Console</span></div>
        ${tabs
          .map(
            (t) => `<button type="button" class="side-btn ${state.adminTab === t.id ? 'active' : ''}" data-admin-tab="${t.id}">
              <span class="flex items-center gap-2">${t.icon} ${escapeHtml(t.label)}</span>
            </button>`
          )
          .join('')}
      </div>
      <div class="surface panel">${bodyHtml}</div>
    </div>`;

  container.querySelectorAll('[data-admin-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      state.adminTab = b.dataset.adminTab;
      renderAdminPage(container);
    });
  });

  container.querySelectorAll('[data-copy-key]').forEach((b) => b.addEventListener('click', () => copyText(b.dataset.copyKey, 'License key copied.')));

  container.querySelector('#gen-key-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const res = await apiRequest('/api/v1/admin/licenses', {
        method: 'POST',
        body: { tier: fd.get('tier'), durationDays: Number(fd.get('days')), count: Number(fd.get('count')) },
      });
      showToast(`Generated ${res.created.length} key(s).`, 'success');
      await loadAdminData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelectorAll('[data-toggle-key]').forEach((b) => {
    b.addEventListener('click', async () => {
      try {
        await apiRequest(`/api/v1/admin/licenses/${encodeURIComponent(b.dataset.toggleKey)}/toggle`, { method: 'POST' });
        showToast('License status updated.', 'success');
        await loadAdminData();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  });

  container.querySelectorAll('[data-issue-reset]').forEach((b) => {
    b.addEventListener('click', async () => {
      try {
        const res = await apiRequest('/api/v1/admin/reset-code', { method: 'POST', body: { username: b.dataset.issueReset } });
        copyText(res.code, `Reset code copied: ${res.code}`);
        await loadAdminData();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  });

  container.querySelectorAll('[data-toggle-ban]').forEach((b) => {
    b.addEventListener('click', async () => {
      try {
        await apiRequest('/api/v1/admin/accounts/toggle', { method: 'POST', body: { username: b.dataset.toggleBan } });
        showToast('Account status updated.', 'success');
        await loadAdminData();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  });

  container.querySelector('#release-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      await apiRequest('/api/v1/admin/releases', {
        method: 'POST',
        body: {
          version: fd.get('version'),
          channel: fd.get('channel'),
          fileName: fd.get('fileName'),
          changelog: fd.get('changelog'),
          isMandatory: fd.get('isMandatory') === 'on',
        },
      });
      showToast('Release published.', 'success');
      await Promise.all([loadPublicLoader(), loadAdminData()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#status-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      await apiRequest('/api/v1/admin/status', {
        method: 'PUT',
        body: { state: fd.get('state'), note: fd.get('note') },
      });
      showToast('Service status updated.', 'success');
      await Promise.all([loadPublicLoader(), loadAdminData()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

function renderApp() {
  renderNavbar();
  renderFooter();
  const root = document.getElementById('app-root');
  if (state.route === 'login') renderAuthPage(root);
  else if (state.route === 'dashboard') renderDashboardPage(root);
  else if (state.route === 'admin') renderAdminPage(root);
  else renderHomePage(root);
}

async function loadPublicLoader() {
  const t0 = performance.now();
  try {
    state.publicError = null;
    state.publicLoader = await apiRequest('/api/v1/public/loader');
    state.pingMs = Math.max(1, Math.round(performance.now() - t0));
  } catch (err) {
    state.publicError = err.message;
  }
  renderApp();
}

async function bootstrap() {
  const p = window.location.pathname;
  if (p.startsWith('/login')) state.route = 'login';
  else if (p.startsWith('/dashboard')) state.route = 'dashboard';
  else if (p.startsWith('/admin')) state.route = 'admin';
  else state.route = 'home';

  renderApp();
  await loadPublicLoader();

  if (state.token) {
    try {
      const me = await apiRequest('/api/v1/auth/me');
      state.user = me.user;
      state.config = { ...DEFAULT_CONFIG, ...(me.user.config || {}) };
      if (state.user.role === 'admin' && state.route === 'admin') {
        await loadAdminData();
      }
    } catch (_) {
      setToken(null);
      state.user = null;
    }
  }
  if (state.route === 'admin' && state.user?.role === 'admin') {
    await loadAdminData();
  }
  renderApp();

  window.addEventListener('popstate', () => {
    const path = window.location.pathname;
    state.route = path.startsWith('/login') ? 'login' : path.startsWith('/dashboard') ? 'dashboard' : path.startsWith('/admin') ? 'admin' : 'home';
    renderApp();
  });
}

bootstrap();
