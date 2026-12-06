// 📚 القاموس الكبير: بيجمع آلاف الكلمات العربية لكل خانة من ويكي بيانات (Wikidata) — مصدر مفتوح ومجاني.
// الكلمات دي بتستخدم في «قبول» إجابات اللاعيبة بس (مش في الأسئلة ولا في إجابات الكمبيوتر)، عشان الكمبيوتر يفضل طبيعي.
// الاستخدام: node tools/dictgrow.mjs <مجلد فرع dict>
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || 'dictdata';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const win = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'www/words.js'), 'utf8'))(win); const D = win.SIC_WORDS;
const UA = 'StopItsCompleteDictBuilder/1.0 (https://github.com/YahiaMohamad/stop-its-complete; word game)';
const norm = s => String(s || '').replace(/[ً-ْـٰ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
const key = s => { let n = norm(s); if (/^ال/.test(n) && n.length > 3) n = n.slice(2); return n.replace(/ /g, '') };

// كل سطر: الخانة ← جزء من استعلام SPARQL بيحدد ?i (العناصر)، والليبل العربي بيتجاب لوحده
const AR = 'https://ar.wikipedia.org/', ARZ = 'https://arz.wikipedia.org/';
const sl = `{ ?a schema:about ?i; schema:isPartOf <${AR}> } UNION { ?a schema:about ?i; schema:isPartOf <${ARZ}> }`;
// صنف (نوع/جنس) تحت مملكة معينة: بنمشي لفوق من كل عنصر عشان الاستعلام يبقى سريع
const up = (rank, top, site) => `?a schema:isPartOf <${site}>; schema:about ?i. ?i wdt:P105 wd:${rank}. ?i wdt:P171+ wd:${top}. hint:Prior hint:gearing "forward".`;
const sub = q => `?i (wdt:P31|wdt:P279)/wdt:P279* wd:${q}.`;
const Q = {
  boy: [`?i wdt:P31 wd:Q12308941.`],
  girl: [`?i wdt:P31 wd:Q11879590.`],
  country: [`?i wdt:P31/wdt:P279* wd:Q6256.`, `?i wdt:P31 wd:Q3624078.`, `?i wdt:P31 wd:Q3024240.`],
  capital: [`?c wdt:P31 wd:Q3624078; wdt:P36 ?i.`],
  city: [`?i wdt:P31 wd:Q515; wdt:P1082 ?p. FILTER(?p > 30000)`, `?i wdt:P31 wd:Q1549591.`, `?i wdt:P31/wdt:P279* wd:Q486972; wdt:P17 wd:Q79.`, `?i wdt:P31/wdt:P279* wd:Q486972; wdt:P17 ?k. ?k wdt:P463 wd:Q7172. ${sl}`],
  region: [`?i wdt:P31/wdt:P279* wd:Q10864048. ${sl}`, `?i wdt:P31 wd:Q204910.`],
  egplace: [`?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q570116.`, `?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q839954.`, `?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q32815. ${sl}`, `?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q33506.`, `?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q123705.`],
  animal: [up('Q7432', 'Q729', ARZ), `?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q7377. ${sl}`, `?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q5113. ${sl}`, `?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q10811. ${sl}`, `?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q1390. ${sl}`, `?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q152. ${sl}`, `?i wdt:P105 wd:Q34740; wdt:P171+ wd:Q729. ${sl}`, `?i wdt:P1843 ?cn. FILTER(lang(?cn)='ar') ?i wdt:P171+ wd:Q729.`],
  plant: [up('Q7432', 'Q756', AR), up('Q34740', 'Q756', AR), up('Q7432', 'Q756', ARZ), `?i wdt:P1843 ?cn. FILTER(lang(?cn)='ar') ?i wdt:P171+ wd:Q756. hint:Prior hint:gearing "forward".`],
  fruit: [sub('Q1364'), sub('Q3314483')],
  veg: [sub('Q11004')],
  food: [sub('Q746549'), sub('Q2095') + ` ${sl}`],
  sweet: [sub('Q182940'), sub('Q2140') + ` ${sl}`, sub('Q13266')],
  drink: [sub('Q40050') + ` ${sl}`],
  cheese: [sub('Q10943')],
  spice: [sub('Q42527')],
  bakery: [sub('Q7802'), sub('Q3964'), sub('Q13270')],
  job: [`?i wdt:P31/wdt:P279* wd:Q28640. ${sl}`],
  sport: [sub('Q349') + ` ${sl}`, sub('Q31629')],
  lang: [`?i wdt:P31/wdt:P279* wd:Q34770. ${sl}`],
  instrument: [sub('Q34379') + ` ${sl}`],
  club: [`?i wdt:P31 wd:Q476028. ${sl}`],
  player: [`?i wdt:P106 wd:Q937857. { ?a schema:about ?i; schema:isPartOf <${AR}> }`],
  brand: [`?i wdt:P31/wdt:P279* wd:Q431289. ${sl}`, `?i wdt:P17 wd:Q79; wdt:P31/wdt:P279* wd:Q4830453.`, `?i wdt:P31/wdt:P279* wd:Q891723. ${sl}`],
  carbrand: [`?i wdt:P31/wdt:P279* wd:Q786820.`, `?i wdt:P452 wd:Q190117. ${sl}`],
  techbrand: [`?i wdt:P452 wd:Q11661. ${sl}`, `?i wdt:P452 wd:Q418. ${sl}`, `?i wdt:P452 wd:Q880371. ${sl}`],
  fashbrand: [`?i wdt:P452 wd:Q12684. ${sl}`, `?i wdt:P452 wd:Q1059478. ${sl}`],
  foodbrand: [`?i wdt:P452 wd:Q1622444. ${sl}`, `?i wdt:P452 wd:Q2095. ${sl}`, `?i wdt:P452 wd:Q19496. ${sl}`],
  invention: [`?i wdt:P61 ?x. ${sl}`],
  game: [sub('Q11410') + ` ${sl}`, sub('Q131436')],
  tool: [sub('Q39546') + ` ${sl}`],
  body: [`?i wdt:P31/wdt:P279* wd:Q712378. ${sl}`, `?i wdt:P361 wd:Q23852. ${sl}`],
  space: [`?i wdt:P31 wd:Q8928.`, `?i wdt:P31 wd:Q634. ${sl}`],
  wear: [sub('Q11460') + ` ${sl}`],
  kitchen: [sub('Q1521410') + ` ${sl}`],
  house: [sub('Q14745') + ` ${sl}`],
  bird: [`?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q5113. ${sl}`, up('Q34740', 'Q5113', AR)],
  insect: [`?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q1390. ${sl}`, up('Q34740', 'Q1390', AR)],
  fish: [`?i wdt:P105 wd:Q7432; wdt:P171+ wd:Q152. ${sl}`, up('Q34740', 'Q152', AR), sub('Q600396') + ` ${sl}`],
  color: [`?i wdt:P31/wdt:P279* wd:Q1075. ${sl}`],
  egplayer: [`?i wdt:P106 wd:Q937857; wdt:P27 wd:Q79. ${sl}`, `?i wdt:P106 wd:Q937857; wdt:P1532 wd:Q79.`]
};

async function sparql(where, ms = 62000) {
  // TSV بدل JSON: لو السيرفر قطع النتيجة في النص بناخد اللي وصل بدل ما نرمي كله
  const q = `SELECT DISTINCT ?l WHERE { ${where} ?i rdfs:label ?l. FILTER(lang(?l)='ar') } LIMIT 25000`;
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  let txt = '';
  try {
    const r = await fetch('https://query.wikidata.org/sparql?query=' + encodeURIComponent(q), { signal: c.signal, headers: { 'User-Agent': UA, Accept: 'text/tab-separated-values' } });
    if (!r.ok && r.status !== 500) throw new Error('HTTP ' + r.status);
    const rd = r.body.getReader(), dec = new TextDecoder();
    try { for (;;) { const { done, value } = await rd.read(); if (done) break; txt += dec.decode(value, { stream: true }) } } catch (e) { if (!txt) throw e }
  } finally { clearTimeout(t) }
  const out = [];
  for (const line of txt.split('\n').slice(1)) { const m = line.match(/^"(.*)"@ar\s*$/); if (m) out.push(m[1].replace(/\\"/g, '"')) }
  if (!out.length && /Exception|TimeoutException|SPARQL-QUERY/.test(txt)) throw new Error('timeout');
  return out;
}
const clean = w => String(w).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/[،,].*$/, '').replace(/\s+/g, ' ').trim();
const good = w => /^[ء-غف-ي ]{2,28}$/.test(w) && w.split(' ').length <= 3 && !/^(قائمة|تصنيف|بوابة|ويكي)/.test(w);

const T0 = Date.now(), BUDGET = +(process.env.GROW_MIN || 32) * 60000;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const prev = (() => { try { return JSON.parse(fs.readFileSync(path.join(OUT, 'big.json'), 'utf8')).words || {} } catch (e) { return {} } })();
  const words = {}, meta = { v: new Date().toISOString(), cats: {} };
  const pm = (() => { try { return JSON.parse(fs.readFileSync(path.join(OUT, 'big-meta.json'), 'utf8')).cats || {} } catch (e) { return {} } })();
  // الخانات اللي لسه متجمعتش (أو وقتها خلص المرة اللي فاتت) الأول
  const order = Object.keys(Q).sort((a, b) => (prev[a] && !pm[a]?.skipped ? 1 : 0) - (prev[b] && !pm[b]?.skipped ? 1 : 0));
  for (const d of order) {
    if (!D[d]) { meta.cats[d] = { err: 'مفيش خانة بالاسم ده' }; continue }
    const base = new Set(D[d].split('،').map(key)), got = new Map(); let errs = [], qs = [];
    if (Date.now() - T0 > BUDGET) { if (prev[d]) words[d] = prev[d]; meta.cats[d] = { skipped: 'الوقت خلص، هيكمل المرة الجاية', kept: !!prev[d] }; continue }
    for (const w of Q[d]) {
      if (Date.now() - T0 > BUDGET) { errs.push('time'); break }
      for (let a = 0; a < 2; a++) {
        try { const L = (await sparql(w)).map(clean).flatMap(x => { const m = x.match(/^(محافظة|مقاطعة|ولاية|إقليم|نادي|لغة|اللغة|مدينة|جزيرة|مسجد|جامع|متحف|طائر|سمك|شجرة|نبات|زهرة) (.{2,})$/); return m ? [x, m[2]] : [x] }).filter(good); let n = 0; L.forEach(x => { const k = key(x); if (k.length >= 2 && !base.has(k) && !got.has(k)) { got.set(k, x); n++ } }); qs.push({ q: w.slice(0, 70), n, s: L.slice(0, 12).join('، ') }); break }
        catch (e) { if (a || /abort/i.test(e.message)) { errs.push(e.message); break } await new Promise(r => setTimeout(r, 4000)) }
      }
      await new Promise(r => setTimeout(r, 1200));
    }
    const arr = [...got.values()].slice(0, 30000);
    if (arr.length) words[d] = arr.join('،'); else if (prev[d]) words[d] = prev[d];
    meta.cats[d] = { base: base.size, added: arr.length, x: +((base.size + arr.length) / base.size).toFixed(1), errs, qs };
    console.log(d, base.size, '+', arr.length, errs.join(' | '));
  }
  meta.total = Object.values(meta.cats).reduce((a, c) => a + (c.added || 0), 0);
  fs.writeFileSync(path.join(OUT, 'big.json'), JSON.stringify({ v: meta.v, words }));
  fs.writeFileSync(path.join(OUT, 'big-meta.json'), JSON.stringify(meta, null, 1));
  console.log('total added', meta.total);
})();
