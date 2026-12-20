// faitan-web/server.js
// Zero-dependency Node.js (18+) server for FAITAN Loader Platform — Railway ready
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const LOCAL_PS_SECRET = 'faitan-local-secret-key-2026';
const LOADER_CANDIDATES = [
  process.env.LOADER_BINARY_PATH,
  path.join(__dirname, 'releases', 'Faitan.exe'),
  path.join(__dirname, '..', 'Faitan.exe'),
].filter(Boolean);

const SECRET = process.env.SESSION_SECRET || 'faitan-dev-secret-change-in-production';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
};

function findLoaderBinary() {
  for (const p of LOADER_CANDIDATES) {
    try {
      if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
    } catch (_) {}
  }
  return null;
}

function hashFileInfo(filePath) {
  if (!filePath) return { size: 0, sha256: null };
  const buf = fs.readFileSync(filePath);
  return {
    size: buf.length,
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
  };
}

function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(pw, salt, 100000, 32, 'sha256').toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(pw, stored) {
  const parts = String(stored || '').split(':');
  // Support hashes imported from start-local.ps1 (sha256:salt:hex)
  if (parts.length === 3 && parts[0] === 'sha256') {
    const check = crypto
      .createHash('sha256')
      .update(`${parts[1]}:${pw}:${LOCAL_PS_SECRET}`)
      .digest('hex');
    if (check.length !== parts[2].length) return false;
    return crypto.timingSafeEqual(Buffer.from(parts[2], 'hex'), Buffer.from(check, 'hex'));
  }
  const [salt, hash] = parts;
  if (!salt || !hash) return false;
  const check = crypto.pbkdf2Sync(pw, salt, 100000, 32, 'sha256').toString('hex');
  if (hash.length !== check.length) return false;
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(check, 'hex'));
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(tok) {
  if (!tok || !tok.includes('.')) return null;
  const [data, sig] = tok.split('.');
  const expected = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const obj = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (obj.exp && Date.now() > obj.exp) return null;
    return obj;
  } catch (_) {
    return null;
  }
}

function randomKey(prefix = 'FAITAN') {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${seg()}-${seg()}-${seg()}`;
}

function loadDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_PATH)) {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  }
  const now = new Date().toISOString();
  const binInfo = hashFileInfo(findLoaderBinary());
  const db = {
    status: {
      state: 'operational',
      note: 'All systems operational — in-match live build verified',
      activeSessions: 1,
    },
    releases: [
      {
        id: 'rel-210',
        version: '2.1.0',
        channel: 'stable',
        fileName: 'Faitan.exe',
        fileSize: binInfo.size || 3824667,
        sha256: binInfo.sha256 || 'pending-binary-upload',
        changelog:
          '- Full in-match map entity pointer decoding (ClientApp + 0xFC0)\n' +
          '- Direct CameraBase ViewProj matrix projection for all camera angles\n' +
          '- Combatant classification (players & bots), vehicle offset tracking & teammate filter\n' +
          '- Live HP, name, and dead-state read from entity dictionary\n' +
          '- Click-through WS_EX_NOACTIVATE overlay with stream-proof mode',
        isMandatory: false,
        isActiveLatest: true,
        downloadCount: 0,
        createdAt: now,
      },
    ],
    users: [
      {
        username: 'admin',
        role: 'admin',
        passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'faitanadmin123'),
        suspended: false,
        config: {},
        createdAt: now,
      },
    ],
    licenses: [
      {
        id: 'lic-1',
        key: 'FAITAN-VIP1-2026-DEMO',
        tier: 'VIP',
        durationDays: 30,
        status: 'unused',
        ownerUsername: null,
        expiresAt: null,
        createdAt: now,
      },
      {
        id: 'lic-2',
        key: 'FAITAN-LIFE-2026-DEMO',
        tier: 'Lifetime',
        durationDays: 3650,
        status: 'unused',
        ownerUsername: null,
        expiresAt: null,
        createdAt: now,
      },
    ],
    resetCodes: [],
    logs: [
      { time: now, event: 'SYSTEM_INIT', actor: 'system', detail: 'FAITAN platform initialized.' },
    ],
  };
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
  return db;
}

const db = loadDb();

function saveDb() {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function addLog(event, actor, detail) {
  db.logs.unshift({ time: new Date().toISOString(), event, actor, detail });
  if (db.logs.length > 200) db.logs.length = 200;
  saveDb();
}

function syncLatestBinaryMeta() {
  const bin = findLoaderBinary();
  if (!bin || !db.releases.length) return;
  const info = hashFileInfo(bin);
  db.releases[0].fileSize = info.size;
  db.releases[0].sha256 = info.sha256;
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (_) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function getAuthUser(req, urlObj) {
  let tok = null;
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) tok = auth.slice(7).trim();
  if (!tok && urlObj.searchParams.get('token')) tok = urlObj.searchParams.get('token');
  const payload = verifyToken(tok);
  if (!payload) return null;
  const u = db.users.find((x) => x.username.toLowerCase() === String(payload.u).toLowerCase());
  if (!u || u.suspended) return null;
  return u;
}

function sanitizeUser(u) {
  const lic = db.licenses.find((l) => l.ownerUsername && l.ownerUsername.toLowerCase() === u.username.toLowerCase()) || null;
  return {
    username: u.username,
    role: u.role,
    suspended: u.suspended,
    config: u.config || {},
    createdAt: u.createdAt,
    license: lic,
  };
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      });
      return res.end();
    }

    // Cloud health check (Render / Railway / Fly)
    if (req.method === 'GET' && pathname === '/health') {
      return sendJson(res, 200, { ok: true, status: db.status.state });
    }

    // Public loader status
    if (req.method === 'GET' && pathname === '/api/v1/public/loader') {
      syncLatestBinaryMeta();
      return sendJson(res, 200, {
        status: db.status,
        latestRelease: db.releases[0] || null,
        recentReleases: db.releases.slice(0, 8),
      });
    }

    // Auth: Desktop Loader License Key Verification
    if (req.method === 'POST' && pathname === '/api/v1/auth/license-login') {
      const { licenseKey, hwid } = await readBody(req);
      const cleanKey = String(licenseKey || '').trim().toUpperCase();
      const cleanHwid = String(hwid || '').trim().slice(0, 64);
      if (!cleanKey) return sendJson(res, 400, { error: 'Enter a license key.' });
      const lic = db.licenses.find((l) => l.key.toUpperCase() === cleanKey);
      if (!lic) return sendJson(res, 401, { error: 'Invalid license key.' });
      if (lic.status === 'revoked') return sendJson(res, 403, { error: 'License key has been revoked.' });
      if (lic.expiresAt && Date.now() > new Date(lic.expiresAt).getTime()) {
        lic.status = 'expired';
        saveDb();
        return sendJson(res, 403, { error: 'License key has expired.' });
      }
      if (lic.hwid && cleanHwid && lic.hwid !== cleanHwid) {
        return sendJson(res, 403, { error: 'License is bound to another PC (HWID mismatch).' });
      }
      if (lic.status === 'unused') {
        lic.status = 'active';
        if (lic.tier !== 'Lifetime' && !lic.expiresAt) {
          lic.expiresAt = new Date(Date.now() + (lic.durationDays || 30) * 86400000).toISOString();
        }
      }
      if (!lic.hwid && cleanHwid) lic.hwid = cleanHwid;
      db.status.activeSessions = Math.max(1, Number(db.status.activeSessions || 0));
      addLog('CLIENT_AUTH', lic.ownerUsername || cleanKey, `Loader authenticated (${lic.tier})`);
      return sendJson(res, 200, {
        ok: true,
        key: lic.key,
        tier: lic.tier,
        status: lic.status,
        expiresAt: lic.expiresAt || 'Lifetime',
        owner: lic.ownerUsername || 'Licensed User',
      });
    }

    // Auth: Login
    if (req.method === 'POST' && pathname === '/api/v1/auth/login') {
      const { identifier, password } = await readBody(req);
      const u = db.users.find((x) => x.username.toLowerCase() === String(identifier || '').trim().toLowerCase());
      if (!u || !verifyPassword(String(password || ''), u.passwordHash)) {
        return sendJson(res, 401, { error: 'Invalid username or password.' });
      }
      if (u.suspended) return sendJson(res, 403, { error: 'Account is suspended.' });
      const token = signToken({ u: u.username, r: u.role, exp: Date.now() + 7 * 86400000 });
      addLog('LOGIN', u.username, `Signed in (${u.role})`);
      return sendJson(res, 200, { token, user: sanitizeUser(u) });
    }

    // Auth: Register with license key
    if (req.method === 'POST' && pathname === '/api/v1/auth/register') {
      const { username, password, licenseKey } = await readBody(req);
      const cleanName = String(username || '').trim();
      if (!/^[a-zA-Z0-9._-]{3,32}$/.test(cleanName)) {
        return sendJson(res, 400, { error: 'Username must be 3-32 letters, numbers, . _ -' });
      }
      if (String(password || '').length < 8) {
        return sendJson(res, 400, { error: 'Password must be at least 8 characters.' });
      }
      if (db.users.some((x) => x.username.toLowerCase() === cleanName.toLowerCase())) {
        return sendJson(res, 409, { error: 'Username is already taken.' });
      }
      const lic = db.licenses.find((l) => l.key.toUpperCase() === String(licenseKey || '').trim().toUpperCase());
      if (!lic || lic.status !== 'unused' || lic.ownerUsername) {
        return sendJson(res, 400, { error: 'Invalid or already claimed license key.' });
      }

      const now = new Date();
      const newUser = {
        username: cleanName,
        role: 'customer',
        passwordHash: hashPassword(String(password)),
        suspended: false,
        config: {},
        createdAt: now.toISOString(),
      };
      lic.status = 'active';
      lic.ownerUsername = cleanName;
      lic.expiresAt = lic.tier === 'Lifetime' ? null : new Date(now.getTime() + lic.durationDays * 86400000).toISOString();
      db.users.push(newUser);
      addLog('REGISTER', cleanName, `Activated ${lic.tier} key ${lic.key}`);
      const token = signToken({ u: newUser.username, r: newUser.role, exp: Date.now() + 7 * 86400000 });
      return sendJson(res, 201, { token, user: sanitizeUser(newUser) });
    }

    // Auth: Reset password with one-time code
    if (req.method === 'POST' && pathname === '/api/v1/auth/reset-password') {
      const { username, code, newPassword } = await readBody(req);
      if (String(newPassword || '').length < 8) return sendJson(res, 400, { error: 'Password must be at least 8 characters.' });
      const idx = db.resetCodes.findIndex(
        (c) => c.username.toLowerCase() === String(username || '').trim().toLowerCase() && c.code.toUpperCase() === String(code || '').trim().toUpperCase()
      );
      if (idx === -1) return sendJson(res, 400, { error: 'Invalid username or reset code.' });
      const u = db.users.find((x) => x.username.toLowerCase() === db.resetCodes[idx].username.toLowerCase());
      if (!u) return sendJson(res, 404, { error: 'Account not found.' });
      u.passwordHash = hashPassword(String(newPassword));
      db.resetCodes.splice(idx, 1);
      addLog('PASSWORD_RESET', u.username, 'Completed password reset via one-time code.');
      return sendJson(res, 200, { ok: true });
    }

    // Auth: Logout
    if (req.method === 'POST' && pathname === '/api/v1/auth/logout') {
      return sendJson(res, 200, { ok: true });
    }

    // Auth: Me
    if (req.method === 'GET' && pathname === '/api/v1/auth/me') {
      const u = getAuthUser(req, urlObj);
      if (!u) return sendJson(res, 401, { error: 'Unauthorized.' });
      return sendJson(res, 200, { user: sanitizeUser(u) });
    }

    // Auth: Change password
    if (req.method === 'POST' && pathname === '/api/v1/auth/change-password') {
      const u = getAuthUser(req, urlObj);
      if (!u) return sendJson(res, 401, { error: 'Unauthorized.' });
      const { currentPassword, newPassword } = await readBody(req);
      if (!verifyPassword(String(currentPassword || ''), u.passwordHash)) {
        return sendJson(res, 400, { error: 'Current password is incorrect.' });
      }
      if (String(newPassword || '').length < 8) return sendJson(res, 400, { error: 'New password must be at least 8 characters.' });
      u.passwordHash = hashPassword(String(newPassword));
      addLog('PASSWORD_CHANGE', u.username, 'Updated own password.');
      return sendJson(res, 200, { ok: true });
    }

    // User: Save cloud config
    if (req.method === 'PUT' && pathname === '/api/v1/user/config') {
      const u = getAuthUser(req, urlObj);
      if (!u) return sendJson(res, 401, { error: 'Unauthorized.' });
      const { config } = await readBody(req);
      u.config = config && typeof config === 'object' ? config : {};
      saveDb();
      return sendJson(res, 200, { ok: true });
    }

    // Loader binary download (authenticated)
    if (req.method === 'GET' && pathname === '/api/v1/loader/download') {
      const u = getAuthUser(req, urlObj);
      if (!u) return sendJson(res, 401, { error: 'Sign in to download Faitan.exe.' });
      const binPath = findLoaderBinary();
      if (!binPath) return sendJson(res, 404, { error: 'Faitan.exe binary not found on server. Place Faitan.exe in faitan-web/releases/.' });
      const rel = db.releases[0];
      if (rel) rel.downloadCount = (rel.downloadCount || 0) + 1;
      addLog('DOWNLOAD', u.username, `Downloaded ${rel ? rel.fileName : 'Faitan.exe'}`);
      const stat = fs.statSync(binPath);
      res.writeHead(200, {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${rel ? rel.fileName : 'Faitan.exe'}"`,
        'Content-Length': stat.size,
      });
      return fs.createReadStream(binPath).pipe(res);
    }

    // Admin endpoints
    if (pathname.startsWith('/api/v1/admin/')) {
      const u = getAuthUser(req, urlObj);
      if (!u || u.role !== 'admin') return sendJson(res, 403, { error: 'Admin access required.' });

      if (req.method === 'GET' && pathname === '/api/v1/admin/overview') {
        syncLatestBinaryMeta();
        return sendJson(res, 200, {
          licenses: db.licenses,
          accounts: db.users.map((x) => ({ username: x.username, role: x.role, suspended: x.suspended, createdAt: x.createdAt })),
          releases: db.releases,
          logs: db.logs,
          status: db.status,
        });
      }

      if (req.method === 'POST' && pathname === '/api/v1/admin/licenses') {
        const { tier = 'Standard', durationDays = 30, count = 1 } = await readBody(req);
        const qty = Math.min(25, Math.max(1, Number(count) || 1));
        const created = [];
        for (let i = 0; i < qty; i++) {
          const entry = {
            id: `lic-${Date.now()}-${i}`,
            key: randomKey('FAITAN'),
            tier: ['Standard', 'VIP', 'Lifetime'].includes(tier) ? tier : 'Standard',
            durationDays: Math.max(1, Number(durationDays) || 30),
            status: 'unused',
            ownerUsername: null,
            expiresAt: null,
            createdAt: new Date().toISOString(),
          };
          db.licenses.unshift(entry);
          created.push(entry);
        }
        addLog('GEN_KEY', u.username, `Generated ${qty} ${tier} license key(s)`);
        return sendJson(res, 201, { created });
      }

      if (req.method === 'POST' && pathname.startsWith('/api/v1/admin/licenses/') && pathname.endsWith('/toggle')) {
        const id = decodeURIComponent(pathname.split('/')[5]);
        const lic = db.licenses.find((l) => l.id === id);
        if (!lic) return sendJson(res, 404, { error: 'License not found.' });
        lic.status = lic.status === 'revoked' ? (lic.ownerUsername ? 'active' : 'unused') : 'revoked';
        addLog('LICENSE_UPDATE', u.username, `${lic.key} -> ${lic.status}`);
        return sendJson(res, 200, { license: lic });
      }

      if (req.method === 'POST' && pathname === '/api/v1/admin/reset-code') {
        const { username } = await readBody(req);
        const target = db.users.find((x) => x.username.toLowerCase() === String(username || '').toLowerCase());
        if (!target) return sendJson(res, 404, { error: 'Account not found.' });
        const code = randomKey('FAITAN-RSET');
        db.resetCodes.push({ username: target.username, code, createdAt: new Date().toISOString() });
        addLog('ISSUE_RESET', u.username, `Issued reset code for ${target.username}`);
        return sendJson(res, 201, { code });
      }

      if (req.method === 'POST' && pathname === '/api/v1/admin/accounts/toggle') {
        const { username } = await readBody(req);
        const target = db.users.find((x) => x.username.toLowerCase() === String(username || '').toLowerCase());
        if (!target || target.role === 'admin') return sendJson(res, 400, { error: 'Cannot modify that account.' });
        target.suspended = !target.suspended;
        addLog('ACCOUNT_UPDATE', u.username, `${target.username} suspended=${target.suspended}`);
        return sendJson(res, 200, { ok: true });
      }

      if (req.method === 'POST' && pathname === '/api/v1/admin/releases') {
        const { version, channel = 'stable', fileName = 'Faitan.exe', changelog = '', isMandatory = false } = await readBody(req);
        db.releases.forEach((r) => { r.isActiveLatest = false; });
        const info = hashFileInfo(findLoaderBinary());
        const rel = {
          id: `rel-${Date.now()}`,
          version: String(version || '2.1.0').trim(),
          channel,
          fileName: String(fileName || 'Faitan.exe').trim(),
          fileSize: info.size || 3824667,
          sha256: info.sha256 || 'pending-binary-upload',
          changelog: String(changelog || ''),
          isMandatory: Boolean(isMandatory),
          isActiveLatest: true,
          downloadCount: 0,
          createdAt: new Date().toISOString(),
        };
        db.releases.unshift(rel);
        addLog('PUBLISH_RELEASE', u.username, `Published v${rel.version} (${rel.channel})`);
        return sendJson(res, 201, { release: rel });
      }

      if (req.method === 'PUT' && pathname === '/api/v1/admin/status') {
        const { state: st, note } = await readBody(req);
        if (['operational', 'updating', 'maintenance'].includes(st)) db.status.state = st;
        if (note != null) db.status.note = String(note).trim();
        addLog('STATUS_UPDATE', u.username, `${db.status.state}: ${db.status.note}`);
        return sendJson(res, 200, { status: db.status });
      }

      return sendJson(res, 404, { error: 'Unknown admin endpoint.' });
    }

    // Static assets & SPA fallback
    const safeRel = path.normalize(pathname === '/' ? '/index.html' : pathname).replace(/^(\.\.[/\\])+/, '');
    let filePath = path.join(PUBLIC_DIR, safeRel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Internal server error.' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[FAITAN] Loader platform listening on http://${HOST}:${PORT}`);
  console.log(`[FAITAN] Default admin: admin / faitanadmin123`);
  console.log(`[FAITAN] Demo keys: FAITAN-VIP1-2026-DEMO | FAITAN-LIFE-2026-DEMO`);
});
