// Node 18+, qo'shimcha kutubxona kerak emas
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const Q = require('./questions');
const { BOT_TOKEN, WEBAPP_URL, PORT = 3000, DB = './db.json' } = process.env;
if (!BOT_TOKEN || !WEBAPP_URL) throw new Error('BOT_TOKEN va WEBAPP_URL ni kiriting');
const db = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB)) : {};
const save = () => { fs.writeFileSync(DB + '.tmp', JSON.stringify(db)); fs.renameSync(DB + '.tmp', DB); };
const tg = (m, body) => fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${m}`,
  { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json());
let botName;
const link = id => `https://t.me/${botName}?start=${id}`;
const hmac = (k, d) => crypto.createHmac('sha256', k).update(d).digest();

function auth(initData) {
  const p = new URLSearchParams(initData), hash = p.get('hash'); p.delete('hash');
  const str = [...p].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  if (hmac(hmac('WebAppData', BOT_TOKEN), str).toString('hex') !== hash) return null;
  if (Date.now() / 1000 - p.get('auth_date') > 86400) return null;
  return JSON.parse(p.get('user'));
}
// Har bir mehmonga o'zgarmas 30 ta savol
const pick = (owner, guest) => Q.map((_, i) => [hmac(BOT_TOKEN, `${owner}:${guest}:${i}`).toString('hex'), i])
  .sort().slice(0, 30).map(x => x[1]);

function api({ initData, action, owner, answers = {} }) {
  const u = auth(initData);
  if (!u) return { error: 'Saytni Telegram bot orqali qayta oching.' };
  const me = String(u.id), id = /^\d+$/.test(owner) ? owner : me, mine = id === me;
  const valid = i => [0, 1, 2].includes(answers[i]);
  let t = db[id];
  if (action === 'save' && mine && !t?.entries.length) {
    if (!Q.every((_, i) => valid(i))) return { error: '50 ta savolning hammasiga javob bering.' };
    t = db[id] = { name: u.first_name, answers: Q.map((_, i) => answers[i]), entries: [] }; save();
    tg('sendMessage', { chat_id: u.id, text: `Archangiz tayyor! Do‘stlaringizga yuboring:\n${link(id)}` });
  }
  if (action === 'submit' && !mine && t && !t.entries.some(e => e.id === me)) {
    const ids = pick(id, me);
    if (!ids.every(valid)) return { error: 'Hamma savolga javob bering.' };
    const score = ids.filter(i => answers[i] === t.answers[i]).length;
    t.entries.push({ id: me, name: u.first_name, score, at: Date.now() });
    t.entries.sort((a, b) => b.score - a.score || a.at - b.at); save();
    tg('sendMessage', { chat_id: +id, text: `${u.first_name} testingizni yechdi: ${score}/30` });
  }
  const played = t?.entries.some(e => e.id === me);
  const ids = mine ? (t ? [] : Q.map((_, i) => i)) : (t && !played ? pick(id, me) : []);
  return { me, mine, exists: !!t, name: t?.name || (mine ? u.first_name : ''), link: link(id),
    entries: t?.entries || [], questions: ids.map(i => ({ id: i, ...Q[i] })) };
}

const types = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png' };
http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api') {
    let b = ''; req.on('data', c => { b += c; if (b.length > 1e4) req.destroy(); });
    req.on('end', () => {
      let out; try { out = api(JSON.parse(b)); } catch { out = { error: 'Xatolik. Qayta urinib ko‘ring.' }; }
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(out));
    });
    return;
  }
  const root = path.join(__dirname, 'public');
  const url = req.url.split('?')[0], file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root + path.sep) || !types[path.extname(file)] || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] }); fs.createReadStream(file).pipe(res);
}).listen(PORT);

(async () => {
  botName = (await tg('getMe', {})).result.username;
  let offset = 0;
  for (;;) try {
    const { result = [] } = await tg('getUpdates', { offset, timeout: 30 });
    for (const { update_id, message: m } of result) {
      offset = update_id + 1;
      const s = m?.text?.match(/^\/start(?: (\d+))?$/);
      if (!s) continue;
      const owner = s[1] || String(m.from.id), other = owner !== String(m.from.id);
      await tg('sendMessage', { chat_id: m.chat.id,
        text: other ? `${db[owner]?.name || 'Do‘stingiz'} archasiga o‘yinchoq iling!` : 'O‘z archangizni yarating!',
        reply_markup: { inline_keyboard: [[{ text: '🎄 Archani ochish', web_app: { url: `${WEBAPP_URL}/?owner=${owner}` } }]] } });
    }
  } catch (e) { console.error(e.message); await new Promise(r => setTimeout(r, 3000)); }
})();
