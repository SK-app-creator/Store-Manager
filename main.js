const { app, BrowserWindow, ipcMain, dialog, safeStorage } = require('electron');
const path = require('path'), fs = require('fs'), crypto = require('crypto');
const XLSX = require('xlsx');

let win, unlocked = false;
const F = n => path.join(app.getPath('userData'), n);
const rj = (f, d) => { try { return JSON.parse(fs.readFileSync(F(f), 'utf8')); } catch (e) { return d; } };
const wj = (f, o) => { const t = F(f) + '.tmp'; fs.writeFileSync(t, JSON.stringify(o)); fs.renameSync(t, F(f)); };
const need = () => { if (!unlocked) throw new Error('Locked'); };
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const settings = () => rj('settings.json', {});
const setSettings = s => wj('settings.json', s);

function createWindow() {
  win = new BrowserWindow({
    width: 1200, height: 800, title: 'Store Manager',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.setMenu(null);
  win.loadFile('renderer/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

/* ---- password ---- */
ipcMain.handle('auth:status', () => ({ hasPw: !!settings().pw }));
ipcMain.handle('auth:setup', (e, pw) => {
  if (settings().pw || typeof pw !== 'string' || pw.length < 6) return false;
  const salt = crypto.randomBytes(16).toString('hex');
  setSettings({ ...settings(), pw: { salt, hash: hashPw(pw, salt) } });
  unlocked = true; return true;
});
ipcMain.handle('auth:login', (e, pw) => {
  const p = settings().pw; if (!p) return false;
  const ok = crypto.timingSafeEqual(Buffer.from(hashPw(String(pw), p.salt), 'hex'), Buffer.from(p.hash, 'hex'));
  unlocked = ok; return ok;
});
ipcMain.handle('auth:lock', () => { unlocked = false; return true; });
ipcMain.handle('auth:change', (e, oldPw, newPw) => {
  need(); const s = settings();
  if (newPw.length < 6 || hashPw(oldPw, s.pw.salt) !== s.pw.hash) return false;
  const salt = crypto.randomBytes(16).toString('hex');
  setSettings({ ...s, pw: { salt, hash: hashPw(newPw, salt) } }); return true;
});

/* ---- data + backup ---- */
ipcMain.handle('data:get', () => { need(); return rj('data.json', { products: [], maps: {}, ledger: [] }); });
ipcMain.handle('data:save', (e, db) => {
  need(); wj('data.json', db);
  const d = settings().backupDir;
  if (d) { try { fs.copyFileSync(F('data.json'), path.join(d, 'storemanager-backup-' + new Date().toISOString().slice(0, 10) + '.json')); } catch (err) { return { backupError: err.message }; } }
  return {};
});
ipcMain.handle('data:restore', async () => {
  need();
  const r = await dialog.showOpenDialog(win, { filters: [{ name: 'Backup', extensions: ['json'] }], properties: ['openFile'] });
  if (r.canceled) return null;
  const d = JSON.parse(fs.readFileSync(r.filePaths[0], 'utf8'));
  if (!d.products || !d.ledger) throw new Error('Not a valid backup file');
  wj('data.json', d); return d;
});

/* ---- settings ---- */
ipcMain.handle('set:get', () => {
  need(); const s = settings();
  return { backupDir: s.backupDir || '', hasKey: !!s.apiKey };
});
ipcMain.handle('set:backupDir', async () => {
  need();
  const r = await dialog.showOpenDialog(win, { properties: ['openDirectory', 'createDirectory'] });
  if (r.canceled) return null;
  setSettings({ ...settings(), backupDir: r.filePaths[0] }); return r.filePaths[0];
});
ipcMain.handle('set:apiKey', (e, key) => {
  need();
  const v = safeStorage.isEncryptionAvailable() ? 'enc:' + safeStorage.encryptString(key).toString('base64') : 'raw:' + key;
  setSettings({ ...settings(), apiKey: key ? v : '' }); return true;
});
function getKey() {
  const v = settings().apiKey || '';
  if (v.startsWith('enc:')) return safeStorage.decryptString(Buffer.from(v.slice(4), 'base64'));
  return v.startsWith('raw:') ? v.slice(4) : '';
}

/* ---- Excel / CSV import and CSV export ---- */
ipcMain.handle('file:import', async () => {
  need();
  const r = await dialog.showOpenDialog(win, { filters: [{ name: 'Excel or CSV', extensions: ['xlsx', 'xls', 'csv'] }], properties: ['openFile'] });
  if (r.canceled) return null;
  const wb = XLSX.readFile(r.filePaths[0]);
  return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
});
ipcMain.handle('file:export', async (e, name, text) => {
  need();
  const r = await dialog.showSaveDialog(win, { defaultPath: name, filters: [{ name: 'CSV', extensions: ['csv'] }] });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, text, 'utf8'); return true;
});

/* ---- bill photo reading with Claude ---- */
ipcMain.handle('bill:read', async () => {
  need();
  const key = getKey(); if (!key) throw new Error('Add your Anthropic API key in Settings first.');
  const r = await dialog.showOpenDialog(win, { filters: [{ name: 'Bill photo', extensions: ['jpg', 'jpeg', 'png', 'webp'] }], properties: ['openFile'] });
  if (r.canceled) return null;
  const ext = path.extname(r.filePaths[0]).slice(1).toLowerCase();
  const media = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
  const data = fs.readFileSync(r.filePaths[0]).toString('base64');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: 'claude-sonnet-5-5', max_tokens: 4000,
      messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: media, data } },
        { type: 'text', text: 'Extract every line item from this purchase bill. Reply with ONLY a JSON array, no other text: [{"item": string, "qty": number, "rate": number}]. Use 0 if a rate is not visible.' }
      ] }]
    })
  });
  const j = await res.json();
  if (!res.ok) throw new Error((j.error && j.error.message) || 'API error ' + res.status);
  const t = j.content.map(c => c.text || '').join('').replace(/```json|```/g, '').trim();
  return JSON.parse(t);
});
