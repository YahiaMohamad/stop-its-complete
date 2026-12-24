// 🤖 المراجع الآلي للكلمات — بيشتغل على GitHub Actions كل ساعة، من غير أي تدخل.
// 1) بيستلم الكلمات اللي اللاعيبة اعترضوا عليها أو اتقبلت بالبحث (صندوق بريد البوت في Firebase: SC-WORDBOT)
//    + الكلمات المعتمدة في شيت Apps Script (لو السيرفر ده شغال).
// 2) بيراجع كل كلمة: حكم الذكاء الاصطناعي + ويكي بيانات + ويكيبيديا (عربي/مصري) + ويكاموس + بحث في النت (DuckDuckGo/Bing) + عدد اللاعيبة اللي كتبوها.
// 3) اللي يتعتمد بيتكتب في extra.json على فرع dict، وكل الأجهزة بتسحبه لوحدها.
// الاستخدام: node tools/dictbot.mjs <مجلد فرع dict>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ghAI, AIDBG } from './dictbot-ai.mjs';

const OUT = process.argv[2] || 'dictdata';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8');
const WJS = fs.readFileSync(path.join(ROOT, 'www/words.js'), 'utf8');
const win = {}; new Function('window', WJS)(win); const D = win.SIC_WORDS;
const CLOUD = (HTML.match(/const CLOUD_URL='([^']+)'/) || [])[1];
const FBKEY = (HTML.match(/apiKey:'([^']+)'/) || [])[1];
const FBPROJ = (HTML.match(/projectId:'([^']+)'/) || [])[1];
const BOT = 'SC-WORDBOT';
// مفتاح ملكية صندوق البوت (لازم يفضل ثابت؛ لو اتغير البوت مش هيقدر يقرا صندوقه)
const BOTK = crypto.createHash('sha256').update('stop-its-complete:wordbot:v1:' + FBPROJ).digest('hex').slice(0, 32);
const UA = 'StopItsCompleteWordBot/1.0 (https://github.com/YahiaMohamad/stop-its-complete)';

// نفس تطبيع اللعبة
const isArt = s => /^ال/.test(String(s || '').trim()) && String(s).trim().length > 3;
const norm = s => String(s || '').replace(/[ً-ْـٰ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
const key = s => { let n = norm(s); if (isArt(s)) n = n.slice(2); return n.replace(/ /g, '') };

// الخانات وكلمات التلميح من كود اللعبة نفسه
const CATS = {}; for (const m of HTML.matchAll(/\['(\w+)','([^']+)',G\d,(?:'(\w+)'|null)/g)) CATS[m[1]] = { name: m[2], d: m[3] || null };
let HINTS = {}; try { const i = HTML.indexOf('const HINTS={'), j = HTML.indexOf('};', i); HINTS = new Function('return ' + HTML.slice(i + 12, j + 1))() } catch (e) { console.log('hints?', e.message) }
const IDX = {}; for (const d in D) IDX[d] = new Set(D[d].split('،').map(key));

const BIG = {};
const rd = (f, def) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')) } catch (e) { return def } };
const wr = (f, o) => fs.writeFileSync(path.join(OUT, f), JSON.stringify(o, null, f === 'extra.json' ? 0 : 1));
fs.mkdirSync(OUT, { recursive: true });
const extra = rd('extra.json', { v: '', words: {} });
try { const b = rd('big.json', { words: {} }).words || {}; for (const d in b) BIG[d] = new Set(String(b[d]).split('،').map(key)) } catch (e) { }
const queue = rd('queue.json', {});        // c|k -> {c,d,w,how:[],ids:[],tries,first}
const log = rd('log.json', []);
const status = { at: new Date().toISOString(), sources: {}, got: 0, approved: 0, rejected: 0, pending: 0 };
// كلمات اترفضت بمراجعة المطور (مش هتتعتمد تاني مهما اتبعتت)
/* خانات مقفولة: قايمة ثابتة، البوت ميضيفش فيها أي كلمة */
const CLOSED = new Set(['gov', 'country', 'capital']);
const DENY = new Set(['fish|' + key('تونا') /* الصح: تونة */, 'object|' + key('شمس') /* صاحب اللعبة: الشمس مش جماد */, 'egplayer|' + key('ذو الفقار') /* صاحب اللعبة: هبدة */, 'fruit|' + key('لونغستين'), 'city|' + key('قو'), 'gov|' + key('قو'), 'city|' + key('لبنان'), 'bird|' + key('زعلوك'),
  /* أحياء مش مدن */ ...['المعادي','مدينة نصر','الزمالك','شبرا','مصر الجديدة','المهندسين','الدقي','فيصل','الهرم','بولاق','السيدة زينب','وسط البلد','جاردن سيتي','المقطم','التجمع','التجمع الخامس','الرحاب','مدينتي','العجمي','المنتزه','سموحة','محرم بك','حدائق الأهرام','الشيخ زايد الجديدة'].map(w => 'city|' + key(w))]);
const OWNER_OK = [['sick', 'تأخر ذهني'], ['foodbrand', 'لمار'], ['foodbrand', 'روابي'], ['job', 'كابتن دليفري'],
  /* صاحب اللعبة شرحهم: كورفا ماركة لبس رياضي مصرية، سلوى حلوى عراقية، شهد فراخ مجمدة، حسكور لبس داخلي، جهينة مشروب، عصير حرنكش وجرجير موجودين،
     اسبي مهاجم ريال مدريد الشاب، أم العجوزة الاسم الشعبي للعنكبوت الأسود القافز، تليو/تيليو أعشاب بتتشرب زي البابونج */
  ['fashbrand', 'كورفا'], ['fashbrand', 'كورڤا'], ['sweet', 'سلوى'], ['foodbrand', 'شهد'], ['brand', 'حسكور'], ['drink', 'جهينة'], ['juice', 'حرنكش'],
  ['drink', 'جرجير'], ['juice', 'جرجير'], ['player', 'اسبي'], ['insect', 'ام العجوزة'], ['drink', 'تليو'], ['drink', 'تيليو']];
const have = (d, w) => IDX[d] && IDX[d].has(key(w)) || (extra.words[d] || []).some(x => key(x) === key(w));

async function F(url, opt = {}, ms = 15000) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try { return await fetch(url, { ...opt, signal: c.signal, headers: { 'User-Agent': UA, ...(opt.headers || {}) } }) } finally { clearTimeout(t) }
}
const J = async (url, opt, ms) => { const r = await F(url, opt, ms); if (!r.ok) throw new Error(url.slice(0, 60) + ' ' + r.status); return r.json() };
const mark = (k, ok, note) => { status.sources[k] = status.sources[k] || { ok: 0, fail: 0 }; status.sources[k][ok ? 'ok' : 'fail']++; if (note) status.sources[k].last = String(note).slice(0, 160) };

/* ---------- 1) الاستلام ---------- */
async function fbIn() {
  if (!FBKEY || !FBPROJ) return [];
  const a = await J('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FBKEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' });
  const H = { Authorization: 'Bearer ' + a.idToken, 'Content-Type': 'application/json' };
  const base = `https://firestore.googleapis.com/v1/projects/${FBPROJ}/databases/(default)/documents`;
  const cl = await F(`${base}/claims/${BOT}`, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { uid: { stringValue: a.localId }, k: { stringValue: BOTK } } }) });
  if (!cl.ok) throw new Error('claim ' + cl.status + ' ' + (await cl.text()).slice(0, 120));
  const out = []; let tok = '';
  for (let p = 0; p < 10; p++) {
    const j = await J(`${base}/inbox/${BOT}/msgs?pageSize=300${tok ? '&pageToken=' + tok : ''}`, { headers: H });
    for (const doc of j.documents || []) {
      const f = doc.fields || {}, dt = ((f.data || {}).mapValue || {}).fields || {}, s = x => (x && x.stringValue) || '';
      if (s(f.kind) === 'word') out.push({ c: s(dt.c), w: s(dt.w), how: s(dt.how), id: s(f.from) });
      else if (s(f.kind) === 'photo') { const ph = s(dt.ph), id = s(f.from); if (/^SC-[A-Z0-9]{4,8}$/.test(id)) PHOTOS.push({ id, ph: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(ph) && ph.length < 16000 ? ph : '' }) }
      else if (s(f.kind) === 'appeal') out.push({ c: s(dt.c), w: s(dt.w), how: 'appeal', note: s(dt.note).slice(0, 300), id: s(f.from) });
      await F('https://firestore.googleapis.com/v1/' + doc.name, { method: 'DELETE', headers: H }).catch(() => { });
    }
    tok = j.nextPageToken; if (!tok) break;
  }
  return out;
}
async function sheetIn() {
  if (!CLOUD) return {};
  const j = await J(CLOUD + '?words=1', {}, 25000); return j.words || {};
}

/* ---------- 2) المراجعة ---------- */
const hasHint = (d, t) => { const h = HINTS[d] || []; const n = norm(t || ''); return h.some(x => n.includes(norm(x))) };
/* 🧠 الحكم بالذكاء الاصطناعي: GitHub Models (مجاني جوه GitHub Actions بالـ GITHUB_TOKEN، من غير أي مفتاح)، وبعده سيرفر Apps Script لو شغال */
const AIM = process.env.AI_MODEL || 'openai/gpt-4.1-mini';
const AIV = {};   // c|k -> true/false (حكم الدفعة)
async function aiBatch(items) {
  if (!items.length) return;
  const lines = items.map((x, i) => `${i + 1}) الخانة: «${CATS[x.c].name}» — الكلمة: «${x.w}»`).join('\n');
  const sys = 'إنت حكم محترف في لعبة «أتوبيس كومبليت» المصرية (اسم/حيوان/نبات/بلد…). لكل سطر قرر: هل الكلمة إجابة صحيحة ومعروفة للخانة دي؟ اقبل العامية المصرية والأسماء الشائعة والاختلافات البسيطة في الإملاء والماركات والمنتجات الحقيقية (لخانات الماركات). ارفض الكلام العشوائي، والكلمة اللي مالهاش علاقة بالخانة، والحاجات المتألفة. رد بـ JSON بس: [{"i":1,"ok":true},…] من غير أي كلام تاني.';
  try {
    const out = await ghAI([{ role: 'system', content: sys }, { role: 'user', content: lines }], 60 + items.length * 18);
    const arr = JSON.parse((out.match(/\[[\s\S]*\]/) || ['[]'])[0]);
    for (const v of arr) { const x = items[(+v.i || 0) - 1]; if (x) AIV[x.c + '|' + key(x.w)] = !!v.ok }
    mark('github-models', true, AIM + ': ' + arr.length + '/' + items.length);
  } catch (e) { mark('github-models', false, e.message) }
}
async function aiAppeal(x) {
  const sys = 'إنت حكم في لعبة «أتوبيس كومبليت» المصرية. لاعب كتب كلمة في خانة واترفضت، وبعت شرح يوضح قصده. اقرا الشرح، واتأكد من معلوماتك إن الكلام صح وإن الكلمة فعلًا إجابة مقبولة للخانة (اقبل العامية المصرية والإملاء القريب والأسماء الشائعة). لو الشرح مش منطقي أو الكلمة مش موجودة أو مش من الخانة ارفض. رد JSON بس: {"ok":true أو false,"r":"سبب قصير جدًا بالعامية المصرية موجّه للاعب"}';
  try {
    const out = await ghAI([{ role: 'system', content: sys }, { role: 'user', content: `الخانة: «${CATS[x.c].name}»\nالكلمة: «${x.w}»\nشرح اللاعب: ${x.note}` }], 160);
    const j = JSON.parse((out.match(/\{[\s\S]*\}/) || ['{}'])[0]); if (typeof j.ok !== 'boolean') return null;
    return { ok: j.ok, r: String(j.r || '').replace(/\s+/g, ' ').slice(0, 140) };
  } catch (e) { return null }
}
let AIOK = null;
async function judge(c, w) {
  const pre = AIV[c + '|' + key(w)]; if (pre !== undefined) return pre;
  if (!CLOUD || AIOK === false) return null;
  try { const j = await J(CLOUD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'judge', cat: CATS[c].name, w, L: '', id: BOT }) }, 55000); mark('ai', !!j.ok, j.err); if (j.ok) AIOK = true; return j.ok ? !!j.v : null }
  catch (e) { mark('ai', false, e.message); if (AIOK === null) AIOK = false; return null }
}
async function wikiEv(d, w) {
  const k = key(w), vars = [...new Set([w, w.replace(/ه$/, 'ة'), w.replace(/ة$/, 'ه'), isArt(w) ? w.slice(2) : 'ال' + w])];
  let ev = 0;
  const q = (host, p) => J(`https://${host}/w/api.php?format=json&${p}`, {}, 15000);
  try { const j = await q('www.wikidata.org', 'action=wbsearchentities&language=ar&uselang=ar&type=item&limit=12&search=' + encodeURIComponent(w)); if ((j.search || []).some(x => (key(x.label || '') === k || key((x.match || {}).text || '') === k) && hasHint(d, x.description))) ev++; mark('wikidata', true) } catch (e) { mark('wikidata', false, e.message) }
  for (const host of ['ar.wikipedia.org', 'arz.wikipedia.org']) {
    try { const j = await q(host, 'action=query&redirects=1&prop=extracts&exintro=1&explaintext=1&exchars=700&titles=' + encodeURIComponent(vars.join('|'))); if (Object.values((j.query || {}).pages || {}).some(pg => !('missing' in pg) && hasHint(d, pg.extract))) ev++; mark(host, true) } catch (e) { mark(host, false, e.message) }
  }
  try { const j = await q('ar.wiktionary.org', 'action=query&redirects=1&prop=categories&cllimit=50&titles=' + encodeURIComponent(vars.join('|'))); if (Object.values((j.query || {}).pages || {}).some(pg => !('missing' in pg) && (pg.categories || []).some(c => hasHint(d, c.title)))) ev++; mark('wiktionary', true) } catch (e) { mark('wiktionary', false, e.message) }
  return ev;
}
const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
async function webEv(c, d, w) {
  // بحث عادي في النت (زي جوجل) — بنعد كام نتيجة فيها الكلمة جنب كلمة من نوع الخانة
  const cn = CATS[c].name.replace(/^(اسم|نوع|شيء|ماركة)\s+/, ''), qs = `"${w}" ${cn}`;
  const words = [...(HINTS[d] || []), ...CATS[c].name.split(/\s+/).filter(x => x.length > 2)];
  const score = snips => snips.filter(s => { const n = norm(s); return n.includes(norm(w)) && words.some(h => n.includes(norm(h))) }).length;
  let best = 0;
  try { const h = await (await F('https://html.duckduckgo.com/html/?kl=xa-ar&q=' + encodeURIComponent(qs), {}, 15000)).text(); const sn = [...h.matchAll(/class="result__(?:a|snippet)"[^>]*>([\s\S]*?)<\/a>/g)].map(m => strip(m[1])); best = Math.max(best, score(sn)); mark('duckduckgo', sn.length > 0, sn.length ? '' : 'no results/blocked') } catch (e) { mark('duckduckgo', false, e.message) }
  try { // بحث في نصوص ويكيبيديا كلها: مقالات فيها الكلمة جنب نوع الخانة
    const j = await J('https://ar.wikipedia.org/w/api.php?format=json&action=query&list=search&srlimit=20&srprop=snippet&srsearch=' + encodeURIComponent(`"${w}" ${cn}`), {}, 15000);
    const sn = ((j.query || {}).search || []).map(x => strip(x.title + ' ' + x.snippet)); best = Math.max(best, score(sn)); mark('wikisearch', true) } catch (e) { mark('wikisearch', false, e.message) }
  if (best < 2) try { const h = await (await F('https://www.mojeek.com/search?lb=ar&q=' + encodeURIComponent(qs), { headers: { 'Accept-Language': 'ar,en;q=0.5' } }, 15000)).text(); const sn = [...h.matchAll(/<li[^>]*>\s*<a[^>]*class="ob"[\s\S]*?<\/li>/g)].map(m => strip(m[0])); best = Math.max(best, score(sn)); mark('mojeek', sn.length > 0, sn.length ? '' : 'no results/blocked') } catch (e) { mark('mojeek', false, e.message) }
  if (best < 2) try { const h = await (await F('https://www.bing.com/search?setlang=ar&cc=EG&q=' + encodeURIComponent(qs), { headers: { 'Accept-Language': 'ar-EG,ar;q=0.9' } }, 15000)).text(); const sn = [...h.matchAll(/<li class="b_algo"[\s\S]*?<\/li>/g)].map(m => strip(m[0])); best = Math.max(best, score(sn)); mark('bing', sn.length > 0, sn.length ? '' : 'no results/blocked') } catch (e) { mark('bing', false, e.message) }
  return best;
}
// جوجل: الاقتراحات التلقائية بتقول الكلمة دي حاجة الناس بتدوّر عليها فعلًا (من غير مفتاح)
async function gSuggest(w) { try { const r = await F('https://suggestqueries.google.com/complete/search?client=firefox&hl=ar&q=' + encodeURIComponent(w), {}, 10000); const j = JSON.parse(await r.text()); const L = (j[1] || []).map(norm); mark('google', true); return L.some(x => x === norm(w) || x.startsWith(norm(w) + ' ')) } catch (e) { mark('google', false, e.message); return false } }
const okWord = w => /^[ء-ي٠-٩ ]{2,40}$/.test(norm(w)) && norm(w).split(' ').length <= 5;

async function review(x) {
  const d = x.d, w = x.w;
  if (!okWord(w)) return { v: 'no', why: 'شكل الكلمة مش سليم' };
  if (CLOSED.has(x.c) || CLOSED.has(d)) return { v: 'no', why: 'خانة مقفولة (قايمة ثابتة)' };
  if (DENY.has(x.c + '|' + key(w)) || DENY.has(d + '|' + key(w))) return { v: 'no', why: 'اترفضت بمراجعة يدوية' };
  if (have(d, w)) return { v: 'dup' };
  // اعتراض بشرح من اللاعب: الذكاء بيقرا الشرح ويتأكد بنفسه، وبيرد بسبب قصير بيظهر للاعب في الدفتر
  if (x.note) { const ap = await aiAppeal(x); if (ap) return { v: ap.ok ? 'yes' : 'no', why: (ap.ok ? 'اعتراض اتقبل: ' : 'اعتراض اترفض: ') + ap.r } }
  if (BIG[d] && BIG[d].has(key(w))) return { v: 'yes', why: 'موجودة في القاموس الكبير (ويكي بيانات)' };
  const [ai, wk, web, gs] = await Promise.all([judge(x.c, w), wikiEv(d, w), webEv(x.c, d, w), gSuggest(w)]);
  const votes = x.ids.length, ev = wk + (web >= 2 ? 1 : 0) + (web >= 4 ? 1 : 0);
  const why = `ذكاء:${ai === null ? '—' : ai ? '✓' : '✗'} مصادر:${wk} نت:${web} جوجل:${gs ? '✓' : '—'} لاعيبة:${votes}`;
  if (ai === true && (ev >= 1 || (gs && votes >= 2) || votes >= 3)) return { v: 'yes', why };
  if (ai === true && x.tries >= 2) return { v: 'yes', why: why + ' (الذكاء وافق تاني مرة)' };
  // من غير ذكاء: لازم مصدر منظّم (ويكي بيانات/ويكيبيديا/ويكاموس) يأكد نوع الكلمة؛ البحث العام لوحده مش كفاية
  if (ai === null && (wk >= 2 || (wk >= 1 && (web >= 2 || votes >= 2 || x.tries >= 2)))) return { v: 'yes', why: why + ' (من غير ذكاء)' };
  if (ai === false && wk >= 2 && votes >= 2) return { v: 'yes', why: why + ' (المصادر غلبت)' };
  if (ai === false && ev === 0) return { v: 'no', why };
  // لو الذكاء واقف منحكمش نهائي بسرعة: نستنى لحد ما يرجع (عشان «هاني كيك» و«حمص الشام» ميترفضوش غلط)
  if (x.tries >= (ai === null ? 12 : 5)) return { v: wk >= 1 && ai !== false ? 'yes' : 'no', why: why + ' (آخر محاولة)' };
  return { v: 'wait', why };
}

/* صور اللاعيبة: كل لاعب بيبعت صورته الصغيرة، والمراجع بيحطها في ph.json على فرع dict (للترتيب والمنافس العشوائي) */
const PHOTOS = [];
/* ---------- التشغيل ---------- */
(async () => {
  let inbox = [];
  try { inbox = await fbIn(); mark('firebase', true, inbox.length + ' كلمة') } catch (e) { mark('firebase', false, e.message) }
  for (const r of inbox) {
    const cat = CATS[r.c]; if (!cat || !cat.d || !D[cat.d] || !r.w) continue;
    const k = r.c + '|' + key(r.w); const q = queue[k] = queue[k] || { c: r.c, d: cat.d, w: r.w.trim().slice(0, 40), how: [], ids: [], tries: 0, first: Date.now() };
    if (r.id && !q.ids.includes(r.id)) q.ids.push(r.id); if (r.how && !q.how.includes(r.how)) q.how.push(r.how);
    if (r.note) { q.note = r.note; q.tries = 0 }
  }
  status.got = inbox.length;
  if (PHOTOS.length) { const pj = rd('ph.json', { v: 1, ph: {} }); pj.ph = pj.ph || {}; for (const x of PHOTOS) { if (x.ph) pj.ph[x.id] = x.ph; else delete pj.ph[x.id] } pj.n = Object.keys(pj.ph).length; pj.at = new Date().toISOString(); wr('ph.json', pj); status.photos = PHOTOS.length }
  // الكلمات المعتمدة في شيت جوجل (الذكاء الاصطناعي هناك وافق عليها، أو المطور)
  try { const sw = await sheetIn(); let n = 0; for (const c in sw) { const d = (CATS[c] || {}).d; if (!d || !D[d] || CLOSED.has(c) || CLOSED.has(d)) continue; for (const k of sw[c]) { if (!have(d, k)) { (extra.words[d] = extra.words[d] || []).push(k); n++ } } } mark('appsscript', true, n + ' كلمة جديدة من الشيت') } catch (e) { mark('appsscript', false, e.message) }
  // كلمات اترفضت زمان والذكاء كان واقف: ترجع تتراجع تاني مرة واحدة بالذكاء
  try { const RQ = new Set(rd('requeue.json', [])); let nq = 0;
    for (const e of log) { if (nq >= 40) break; if (e.v !== '❌' || !/ذكاء:—/.test(e.why || '') || !CATS[e.c]) continue; const rk = e.c + '|' + key(e.w); if (RQ.has(rk) || queue[rk]) continue; RQ.add(rk); const d = CATS[e.c].d; if (!d || have(d, e.w)) continue; queue[rk] = { c: e.c, d, w: e.w, how: [], ids: ['requeue'], tries: 0, first: Date.now() }; nq++ }
    wr('requeue.json', [...RQ]); status.requeued = nq } catch (e) { status.requeued = 'err ' + e.message }
  for (const d in extra.words) extra.words[d] = extra.words[d].filter(w => !DENY.has(d + '|' + key(w)));
  /* كلمات صاحب اللعبة وافق عليها بنفسه (اعتراضاته): بتتضاف دايمًا مهما كان رأي المراجع */
  for (const [d, w] of OWNER_OK) if (D[d] && !have(d, w)) (extra.words[d] = extra.words[d] || []).push(w);
  for (const d of CLOSED) delete extra.words[d];
  const todo = Object.entries(queue).sort((a, b) => b[1].ids.length - a[1].ids.length).slice(0, 120);
  for (let i = 0; i < todo.length; i += 40) await aiBatch(todo.slice(i, i + 40).map(([k, x]) => x).filter(x => okWord(x.w) && !have(x.d, x.w)));
  for (const [k, x] of todo) {
    let r; try { r = await review(x) } catch (e) { r = { v: 'wait', why: e.message } }
    x.tries++;
    if (r.v === 'yes') { (extra.words[x.d] = extra.words[x.d] || []).push(x.w); status.approved++ }
    if (r.v === 'no') status.rejected++;
    if (r.v !== 'wait') { delete queue[k]; if (r.v !== 'dup') log.unshift({ t: new Date().toISOString().slice(0, 16), c: x.c, w: x.w, v: r.v === 'yes' ? '✅' : '❌', why: r.why, n: x.ids.length }) }
    else x.last = r.why;
  }
  // مراجعة تانية للكلمات اللي اتعتمدت قبل كده من غير ذكاء (زي «لبنان» في خانة المدن): الذكاء + المصادر، واللي يطلع غلط بيتشال
  try {
    const RK = new Set(rd('recheck.json', [])), D2C = {}; for (const c in CATS) if (CATS[c].d && !D2C[CATS[c].d]) D2C[CATS[c].d] = c;
    const cand = []; for (const d in extra.words) { const c = D2C[d]; if (!c) continue; for (const w of extra.words[d]) { const k = d + '|' + key(w); if (!RK.has(k) && !(BIG[d] && BIG[d].has(key(w)))) cand.push({ c, d, w, k }) } }
    const part = cand.slice(0, 60); let gone = 0;
    if (part.length) {
      for (let i = 0; i < part.length; i += 30) await aiBatch(part.slice(i, i + 30));
      for (const x of part) {
        const v = AIV[x.c + '|' + key(x.w)]; if (v === undefined) continue; RK.add(x.k);
        if (v === false && !OWNER_OK.some(([d, w]) => d === x.d && key(w) === key(x.w))) { const wk = await wikiEv(x.d, x.w); if (wk === 0) { extra.words[x.d] = extra.words[x.d].filter(y => key(y) !== key(x.w)); gone++; log.unshift({ t: new Date().toISOString().slice(0, 16), c: x.c, w: x.w, v: '🗑', why: 'مراجعة تانية: الذكاء رفضها ومفيش مصدر يأكدها', n: 0 }) } }
      }
      wr('recheck.json', [...RK]); status.recheck = `${part.length} اتراجعت، ${gone} اتشالت، فاضل ${cand.length - part.length}`;
    }
  } catch (e) { status.recheck = 'err ' + e.message }
  // اختبار ذاتي صغير مرة كل يوم: بيتأكد إن مصادر المراجعة شغالة (من غير ما يغيّر القاموس)
  if (new Date().getUTCHours() === 3 || process.env.SELFTEST) {
    status.selftest = [];
    const ST = [['fruit', 'يقطين'], ['foodbrand', 'عبور لاند'], ['animal', 'زرافة قزمية'], ['fruit', 'كرسي'], ['veg', 'شبت'], ['brand', 'عطا']];
    await aiBatch(ST.map(([c, w]) => ({ c, w })));
    for (const [c, w] of ST) {
      const x = { c, d: CATS[c].d, w, ids: [], tries: 0 }; const save = IDX[x.d]; IDX[x.d] = new Set();
      try { const r = await review(x); status.selftest.push(`${w} (${CATS[c].name}): ${r.v} — ${r.why || ''}`) } catch (e) { status.selftest.push(w + ': ' + e.message) }
      IDX[x.d] = save;
    }
  }
  status.pending = Object.keys(queue).length;
  for (const d in extra.words) extra.words[d] = [...new Set(extra.words[d])];
  const n = Object.values(extra.words).reduce((a, b) => a + b.length, 0);
  const big = rd('big-meta.json', null);
  const changed = JSON.stringify(rd('extra.json', {}).words || {}) !== JSON.stringify(extra.words) || (big && extra.big !== big.v);
  if (changed) extra.v = new Date().toISOString();
  extra.n = n; if (big) extra.big = big.v;
  wr('extra.json', extra); wr('queue.json', queue); wr('log.json', log.slice(0, 1500)); status.aidbg = AIDBG.slice(0, 8); wr('status.json', status);
  console.log(JSON.stringify(status, null, 1));
})();
