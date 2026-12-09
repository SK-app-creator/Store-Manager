const $ = s => document.querySelector(s);
const api = window.storeApi;
let db = { products: [], maps: {}, ledger: [] };
let tab = 'stock', cart = [], msg = '', st = {};
let draft = { vendor: '', bill: '', date: '', text: '' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const g = id => document.getElementById(id);

async function save() {
  try { const r = await api.save(db); if (r && r.backupError) msg = 'Backup folder problem: ' + r.backupError; }
  catch (e) { msg = 'Could not save: ' + e.message; }
}

/* ---------- lock screen ---------- */
async function showLock() {
  const has = (await api.status()).hasPw, L = $('#lock');
  $('#app').hidden = true; L.hidden = false;
  L.innerHTML = has
    ? '<h2>Enter password</h2><input id="pw" type="password"><div class="msg" id="lm"></div><button class="p" id="go">Unlock</button>'
    : '<h2>Create a password</h2><p class="mu">Set a password for this system (6+ characters).</p><input id="pw" type="password" placeholder="New password"><input id="pw2" type="password" placeholder="Repeat password"><div class="msg" id="lm"></div><button class="p" id="go">Save and open</button>';
  const go = async () => {
    const p = $('#pw').value;
    if (has) { if (await api.login(p)) enter(); else $('#lm').textContent = 'Wrong password.'; }
    else {
      if (p.length < 6) return $('#lm').textContent = 'Use at least 6 characters.';
      if (p !== $('#pw2').value) return $('#lm').textContent = 'Passwords do not match.';
      if (await api.setup(p)) enter();
    }
  };
  $('#go').onclick = go;
  $('#pw').focus();
  L.onkeydown = e => { if (e.key === 'Enter') go(); };
}
async function enter() { db = await api.load(); $('#lock').hidden = true; $('#app').hidden = false; render(); }
$('#lk').onclick = async () => { await api.lock(); db = { products: [], maps: {}, ledger: [] }; showLock(); };

/* ---------- logic ---------- */
const resolve = v => db.maps[String(v).toLowerCase().trim()] || null;
function stock() {
  const s = {};
  db.products.forEach(p => s[p.name] = { p, i: 0, o: 0, r: 0 });
  db.ledger.forEach(e => {
    const n = e.product || (e.vendorItem && resolve(e.vendorItem));
    if (n && s[n]) { if (e.type === 'P') s[n].i += e.qty; if (e.type === 'D') s[n].o += e.qty; if (e.type === 'R') s[n].r += e.qty; }
  });
  return s;
}
const unmapped = () => { const u = {}; db.ledger.forEach(e => { if (e.type === 'P' && !e.product && !resolve(e.vendorItem)) u[e.vendorItem.trim()] = 1; }); return Object.keys(u); };
const netOf = n => { const x = stock()[n]; return x ? x.i + x.r - x.o : 0; };
const popts = () => db.products.map(p => '<option>' + esc(p.name) + '</option>').join('');
const pick = (h, res, fb) => { for (const r of res) { const i = h.findIndex(x => r.test(x)); if (i >= 0) return i; } return fb; };
const num = v => parseFloat(String(v).replace(/[^0-9.\-]/g, ''));
const csvCell = v => '"' + String(v).replace(/"/g, '""') + '"';

/* ---------- views ---------- */
const TABS = [['stock', 'Stock'], ['purchase', 'Purchase'], ['map', 'Mapping'], ['dispatch', 'Dispatch'], ['return', 'Returns'], ['log', 'History'], ['settings', 'Settings']];
async function render() {
  const um = unmapped().length;
  $('#nav').innerHTML = TABS.map(t => `<button data-t="${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}${t[0] === 'map' && um ? ' (' + um + ')' : ''}</button>`).join('');
  document.querySelectorAll('#nav button').forEach(b => b.onclick = () => { tab = b.dataset.t; cart = []; msg = ''; render(); });
  const v = $('#view');
  if (tab === 'stock') v.innerHTML = vStock();
  if (tab === 'purchase') v.innerHTML = vPurchase();
  if (tab === 'map') v.innerHTML = vMap();
  if (tab === 'dispatch' || tab === 'return') v.innerHTML = vCart();
  if (tab === 'log') v.innerHTML = vLog();
  if (tab === 'settings') { st = await api.getSettings(); v.innerHTML = vSettings(); }
  bind();
}
function vStock() {
  const s = stock();
  const rows = Object.keys(s).sort().map(n => {
    const x = s[n], net = x.i + x.r - x.o, low = net <= x.p.min;
    return `<tr><td>${esc(n)}</td><td>${esc(x.p.unit)}</td><td>${x.i}</td><td>${x.o}</td><td>${x.r}</td><td><b>${net}</b></td><td>${x.p.min}</td><td class="${low ? 'low' : 'ok'}">${low ? 'Reorder' : 'OK'}</td></tr>`;
  }).join('');
  return `<div class="card"><h2>Add product</h2><div class="row"><input id="pn" placeholder="Standard product name"><input id="pu" placeholder="Unit (pcs, kg...)"><input id="pm" type="number" placeholder="Reorder level"><input id="po" type="number" placeholder="Opening stock"><button class="p fit" id="addp">Add</button></div>
  <button id="impp">Import products from Excel/CSV</button> <span class="mu">Columns: name, unit, reorder level, opening stock (first row = headings)</span></div>
  <div class="msg">${esc(msg)}</div>
  <div class="card sc"><h2>Net stock now</h2>${rows ? '<table><tr><th>Product</th><th>Unit</th><th>Bought</th><th>Dispatched</th><th>Returned</th><th>Net</th><th>Reorder at</th><th>Status</th></tr>' + rows + '</table><p><button id="expst">Export stock to CSV</button></p>' : '<p class="mu">No products yet.</p>'}</div>`;
}
function vPurchase() {
  return `<div class="card"><h2>Purchase entry</h2>
  <div class="row"><input id="vn" placeholder="Vendor" value="${esc(draft.vendor)}"><input id="bn" placeholder="Bill no." value="${esc(draft.bill)}"><input id="bd" type="date" value="${draft.date || today()}"></div>
  <div class="row"><button id="impb">Import from Excel/CSV</button><button id="photo">Read bill photo (AI)</button></div>
  <p class="mu">Lines: <b>vendor item name, quantity, rate</b>. Check and edit them below, then save.</p>
  <textarea id="pl" rows="10" style="width:100%" placeholder="Cotton Tshirt Blue M, 40, 220">${esc(draft.text)}</textarea>
  <div class="msg">${esc(msg)}</div><button class="p" id="savep">Save purchase</button></div>`;
}
function vMap() {
  const u = unmapped();
  const rows = u.map(n => `<tr><td>${esc(n)}</td><td><select data-v="${esc(n)}"><option value="">Choose...</option>${popts()}</select></td></tr>`).join('');
  const m = Object.keys(db.maps).map(k => `<tr><td>${esc(k)}</td><td>${esc(db.maps[k])}</td><td><button class="x" data-delmap="${esc(k)}">Remove</button></td></tr>`).join('');
  return `<div class="card sc"><h2>Unmapped vendor items</h2>${rows ? '<table><tr><th>Vendor item</th><th>Our product</th></tr>' + rows + '</table>' : '<p class="mu">Everything is mapped.</p>'}</div>
  <div class="card sc"><h2>Saved mappings</h2>${m ? '<table>' + m + '</table>' : '<p class="mu">None yet.</p>'}</div>`;
}
function vCart() {
  const d = tab === 'dispatch';
  const c = cart.map((l, i) => `<tr><td>${esc(l.product)}</td><td>${l.qty}</td><td>${d && netOf(l.product) < l.qty ? '<span class="low">Only ' + netOf(l.product) + ' in stock</span>' : ''}</td><td><button class="x" data-rm="${i}">x</button></td></tr>`).join('');
  return `<div class="card"><h2>${d ? 'Dispatch entry' : 'Return entry'}</h2>
  <div class="row"><input id="oref" placeholder="Order no." value="${esc(st.oref || '')}"><input id="od" type="date" value="${today()}"></div>
  <div class="row"><select id="cp">${popts()}</select><input id="cq" type="number" min="1" placeholder="Qty"><button id="addl" class="fit">Add</button></div>
  ${c ? '<div class="sc"><table>' + c + '</table></div>' : ''}<div class="msg">${esc(msg)}</div>
  <button class="p" id="savec">${d ? 'Confirm dispatch' : 'Record return'}</button></div>`;
}
function vLog() {
  const n = { P: 'Purchase', D: 'Dispatch', R: 'Return' };
  const r = db.ledger.slice().reverse().slice(0, 300).map(e => `<tr><td>${e.date}</td><td>${n[e.type]}</td><td>${esc(e.product || e.vendorItem || '')}</td><td>${e.qty}</td><td>${esc(e.ref || '')}</td><td><button class="x" data-dell="${e.id}">Delete</button></td></tr>`).join('');
  return `<div class="card sc"><h2>Recent entries</h2><p class="mu">Deleting an entry removes it from stock calculations.</p><div class="msg">${esc(msg)}</div>${r ? '<table><tr><th>Date</th><th>Type</th><th>Item</th><th>Qty</th><th>Reference</th><th></th></tr>' + r + '</table>' : '<p class="mu">No entries yet.</p>'}</div>`;
}
function vSettings() {
  return `<div class="card"><h2>Change password</h2><div class="row"><input id="op" type="password" placeholder="Current password"><input id="np" type="password" placeholder="New password"><button class="fit" id="chpw">Change</button></div></div>
  <div class="card"><h2>Backup</h2><p class="mu">Folder: ${esc(st.backupDir || 'not set')}. A backup copy is saved here after every change (one file per day).</p>
  <div class="row"><button id="bdir">Choose backup folder</button><button id="rest">Restore from backup file</button></div></div>
  <div class="card"><h2>Bill photo reading</h2><p class="mu">API key: ${st.hasKey ? 'saved' : 'not set'}. Get one at console.anthropic.com. It is stored on this computer only.</p>
  <div class="row"><input id="key" type="password" placeholder="Paste Anthropic API key"><button class="fit" id="skey">Save key</button></div></div>
  <div class="msg">${esc(msg)}</div>`;
}

/* ---------- actions ---------- */
function bind() {
  const on = (id, f) => { const e = g(id); if (e) e.onclick = async () => { try { await f(); } catch (err) { msg = err.message.replace(/^Error invoking remote method '[^']*': (Error: )?/, ''); render(); } }; };
  on('addp', async () => {
    const n = g('pn').value.trim();
    if (!n) { msg = 'Enter a product name.'; return render(); }
    if (db.products.some(p => p.name.toLowerCase() === n.toLowerCase())) { msg = 'That product already exists.'; return render(); }
    db.products.push({ name: n, unit: g('pu').value.trim() || 'pcs', min: +g('pm').value || 0 });
    const o = +g('po').value; if (o > 0) db.ledger.push({ id: uid(), date: today(), type: 'P', product: n, qty: o, ref: 'Opening stock' });
    msg = ''; await save(); render();
  });
  on('impp', async () => {
    const rows = await api.importFile(); if (!rows) return;
    const h = rows[0].map(x => String(x).toLowerCase());
    const iN = pick(h, [/product|item|name/], 0), iU = pick(h, [/unit/], -1), iM = pick(h, [/reorder|min/], -1), iO = pick(h, [/opening|stock|qty|quantity/], -1);
    let added = 0, skipped = 0;
    rows.slice(1).forEach(r => {
      const n = String(r[iN]).trim(); if (!n) return;
      if (db.products.some(p => p.name.toLowerCase() === n.toLowerCase())) { skipped++; return; }
      db.products.push({ name: n, unit: iU >= 0 && r[iU] ? String(r[iU]) : 'pcs', min: iM >= 0 ? (num(r[iM]) || 0) : 0 });
      const o = iO >= 0 ? num(r[iO]) : 0; if (o > 0) db.ledger.push({ id: uid(), date: today(), type: 'P', product: n, qty: o, ref: 'Opening stock' });
      added++;
    });
    msg = `Imported ${added} products` + (skipped ? `, skipped ${skipped} that already exist.` : '.'); await save(); render();
  });
  on('expst', async () => {
    const s = stock();
    const t = 'Product,Unit,Bought,Dispatched,Returned,Net,Reorder at\n' + Object.keys(s).sort().map(n => { const x = s[n]; return [n, x.p.unit, x.i, x.o, x.r, x.i + x.r - x.o, x.p.min].map(csvCell).join(','); }).join('\n');
    await api.exportFile('stock-' + today() + '.csv', t);
  });
  ['vn:vendor', 'bn:bill', 'bd:date', 'pl:text'].forEach(p => { const [id, k] = p.split(':'); const e = g(id); if (e) e.oninput = () => draft[k] = e.value; });
  on('impb', async () => {
    const rows = await api.importFile(); if (!rows) return;
    const h = rows[0].map(x => String(x).toLowerCase());
    const iI = pick(h, [/item|product|description|particular|name/], 0), iQ = pick(h, [/qty|quantity|pcs|nos/], 1), iR = pick(h, [/rate|price|cost/], 2);
    const lines = rows.slice(1).filter(r => String(r[iI]).trim() && num(r[iQ]) > 0).map(r => [String(r[iI]).replace(/,/g, ' ').trim(), num(r[iQ]), num(r[iR]) || 0].join(', '));
    draft.text = (draft.text ? draft.text + '\n' : '') + lines.join('\n'); msg = `Loaded ${lines.length} lines. Please check them, then save.`; render();
  });
  on('photo', async () => {
    msg = 'Reading bill, please wait...'; render();
    const items = await api.readBill();
    if (!items) { msg = ''; return render(); }
    const lines = items.map(r => [String(r.item).replace(/,/g, ' ').trim(), r.qty, r.rate || 0].join(', '));
    draft.text = (draft.text ? draft.text + '\n' : '') + lines.join('\n'); msg = `Read ${lines.length} lines. Please check them against the bill, then save.`; render();
  });
  on('savep', async () => {
    const lines = draft.text.split('\n').map(l => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) { const p = lines[i].split(','); if (p.length < 2 || !(num(p[1]) > 0)) { msg = `Line ${i + 1} needs: name, quantity, rate.`; return render(); } }
    if (!lines.length) { msg = 'Nothing to save.'; return render(); }
    const ref = (draft.vendor + ' ' + draft.bill).trim();
    lines.forEach(l => { const p = l.split(','); db.ledger.push({ id: uid(), date: draft.date || today(), type: 'P', vendorItem: p[0].trim(), qty: num(p[1]), rate: num(p[2]) || 0, ref }); });
    draft = { vendor: '', bill: '', date: '', text: '' }; msg = ''; await save(); tab = unmapped().length ? 'map' : 'stock'; render();
  });
  document.querySelectorAll('select[data-v]').forEach(s => s.onchange = async () => { if (s.value) { db.maps[s.dataset.v.toLowerCase()] = s.value; await save(); render(); } });
  document.querySelectorAll('[data-delmap]').forEach(b => b.onclick = async () => { delete db.maps[b.dataset.delmap]; await save(); render(); });
  document.querySelectorAll('[data-dell]').forEach(b => b.onclick = async () => { db.ledger = db.ledger.filter(e => e.id !== b.dataset.dell); await save(); render(); });
  const oref = g('oref'); if (oref) oref.oninput = () => st.oref = oref.value;
  on('addl', async () => {
    const q = +g('cq').value, p = g('cp').value;
    if (!p) { msg = 'Add products in the Stock tab first.'; return render(); }
    if (!(q > 0)) { msg = 'Enter a quantity.'; return render(); }
    const ex = cart.find(l => l.product === p); if (ex) ex.qty += q; else cart.push({ product: p, qty: q }); msg = ''; render();
  });
  document.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); render(); });
  on('savec', async () => {
    const ref = (st.oref || '').trim();
    if (!ref) { msg = 'Enter the order number.'; return render(); }
    if (!cart.length) { msg = 'Add at least one item.'; return render(); }
    const t = tab === 'dispatch' ? 'D' : 'R', d = g('od').value || today();
    cart.forEach(l => db.ledger.push({ id: uid(), date: d, type: t, product: l.product, qty: l.qty, ref }));
    cart = []; st.oref = ''; msg = 'Saved.'; await save(); render();
  });
  on('chpw', async () => { msg = (await api.change(g('op').value, g('np').value)) ? 'Password changed.' : 'Current password is wrong, or the new one is under 6 characters.'; render(); });
  on('bdir', async () => { const d = await api.pickBackupDir(); if (d) { await save(); msg = 'Backup folder set.'; } render(); });
  on('rest', async () => { const d = await api.restore(); if (d) { db = d; msg = 'Backup restored.'; } render(); });
  on('skey', async () => { await api.setKey(g('key').value.trim()); msg = 'API key saved.'; render(); });
}
showLock();
