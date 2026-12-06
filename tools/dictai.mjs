// 🧠 تكبير القواميس الضعيفة بالذكاء الاصطناعي (GitHub Models — مجاني جوه GitHub Actions)
// بيشتغل كل 6 ساعات: بياخد الخانات اللي لسه أقل من ×10 (بعد القاموس الكبير)، ويطلب كلمات حقيقية معروفة لكل حرف،
// ويفلترها (لازم تبدأ بالحرف، عربي، 3 كلمات بالكتير)، ويحطها في ai.json. الكلمات دي للقبول بس، مش للأسئلة ولا للكمبيوتر.
// الاستخدام: node tools/dictai.mjs <مجلد فرع dict>
import fs from 'node:fs';
import path from 'node:path';
import { ghAI } from './dictbot-ai.mjs';

const OUT = process.argv[2] || 'dictdata';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'www/index.html'), 'utf8');
const win = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'www/words.js'), 'utf8'))(win); const D = win.SIC_WORDS;
const norm = s => String(s || '').replace(/[ً-ْـٰ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
const key = s => { let n = norm(s); if (/^ال/.test(n) && n.length > 3) n = n.slice(2); return n.replace(/ /g, '') };
const CATS = {}; for (const m of HTML.matchAll(/\['(\w+)','([^']+)',G\d,'(\w+)'/g)) if (!CATS[m[3]]) CATS[m[3]] = m[2];
const LET = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
const rd = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')) } catch (e) { return d } };
const MAX = +(process.env.AI_REQ || 14);

(async () => {
  const ai = rd('ai.json', { v: '', words: {} }), st = rd('ai-state.json', { done: {}, day: '', n: 0, log: [] });
  const big = rd('big.json', { words: {} }).words || {}, extra = rd('extra.json', { words: {} }).words || {};
  const today = new Date().toISOString().slice(0, 10); if (st.day !== today) { st.day = today; st.n = 0 }
  // الخانات من الأضعف للأقوى (نسبة اللي عندنا للأصل)
  const have = d => new Set([...D[d].split('،'), ...String(big[d] || '').split('،'), ...(extra[d] || []), ...(ai.words[d] || [])].filter(Boolean).map(key));
  const plan = Object.keys(D).filter(d => CATS[d]).map(d => { const base = D[d].split('،').length, h = have(d).size; return { d, base, h, x: h / base } }).filter(p => p.x < 10).sort((a, b) => a.x - b.x);
  let req = 0, added = 0;
  for (const p of plan) {
    if (req >= MAX || st.n >= 120) break;
    const done = st.done[p.d] = st.done[p.d] || [];
    const groups = [LET.slice(0, 7), LET.slice(7, 14), LET.slice(14, 21), LET.slice(21)].map(g => g.join(''));
    const pass = Math.floor(done.length / 4);           // كل لفة على الحروف كلها بتطلب كلمات أكتر
    const g = groups.find(x => !done.includes(pass + ':' + x)); if (!g) continue;
    const H = have(p.d), cn = CATS[p.d], letters = [...g];
    const sys = 'إنت خبير لغة عربية وثقافة مصرية بتساعد في قاموس لعبة «أتوبيس كومبليت». اكتب كلمات حقيقية ومعروفة بس (فصحى أو عامية مصرية أو أسماء تجارية حقيقية لو الخانة ماركات). ممنوع تألف كلمات. رد بـ JSON بس.';
    const user = `الخانة: «${cn}». لكل حرف من الحروف دي: ${letters.join(' ، ')} — اكتب لحد 40 إجابة مختلفة بتبدأ بالحرف ده وتنفع في الخانة${pass ? ' (هات كلمات أقل شهرة من المرة اللي فاتت)' : ''}. شكل الرد: {"ا":["…","…"],"ب":[…]}`;
    req++; st.n++;
    try {
      const out = await ghAI([{ role: 'system', content: sys }, { role: 'user', content: user }], 3500);
      const j = JSON.parse((out.match(/\{[\s\S]*\}/) || ['{}'])[0]); let n = 0;
      for (const L of letters) for (let w of (j[L] || [])) {
        w = String(w).replace(/[«»"()]/g, '').replace(/\s+/g, ' ').trim(); const k = key(w), nw = norm(w).replace(/^ال(?=..)/, '');
        if (!/^[ء-ي ]{2,30}$/.test(norm(w)) || w.split(' ').length > 3 || nw[0] !== norm(L) || H.has(k)) continue;
        H.add(k); (ai.words[p.d] = ai.words[p.d] || []).push(w); n++;
      }
      done.push(pass + ':' + g); added += n; st.log.unshift(`${new Date().toISOString().slice(0, 16)} ${p.d} ${g} +${n}`);
    } catch (e) { st.log.unshift(`${new Date().toISOString().slice(0, 16)} ${p.d} ${g} ✗ ${e.message.slice(0, 80)}`); if (/429|rate/i.test(e.message)) break }
  }
  st.log = st.log.slice(0, 300);
  st.plan = plan.slice(0, 40).map(p => `${p.d} ×${p.x.toFixed(1)}`);
  if (added) ai.v = new Date().toISOString();
  ai.n = Object.values(ai.words).reduce((a, b) => a + b.length, 0);
  fs.writeFileSync(path.join(OUT, 'ai.json'), JSON.stringify(ai));
  fs.writeFileSync(path.join(OUT, 'ai-state.json'), JSON.stringify(st, null, 1));
  console.log('ai requests', req, 'added', added, 'total', ai.n);
})();
