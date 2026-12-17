// 🐞 بيسحب أخطاء الكود التلقائية من السيرفر لفرع reports (من غير صور ولا كلام اللاعيبة ولا أسمائهم)
// الاستخدام: node tools/bugsync.mjs <مجلد فرع reports>
import fs from 'fs'; import path from 'path';
const OUT = process.argv[2] || 'reports';
const HTML = fs.readFileSync('www/index.html', 'utf8');
const CLOUD = (HTML.match(/const CLOUD_URL='([^']+)'/) || [])[1];
fs.mkdirSync(OUT, { recursive: true });
const stF = path.join(OUT, 'state.json');
const st = fs.existsSync(stF) ? JSON.parse(fs.readFileSync(stF, 'utf8')) : { since: 0, n: 0 };
const j = await fetch(CLOUD + '?bugs=1&since=' + st.since, { redirect: 'follow' }).then(r => r.json()).catch(() => ({}));
if (!j.ok) { console.log('server:', JSON.stringify(j).slice(0, 200)); process.exit(0); }
const bugs = j.bugs || []; console.log('new errors:', bugs.length);
/* نفس الخطأ بيتجمّع في سطر واحد بعدد مراته */
const allF = path.join(OUT, 'errors.json');
const all = fs.existsSync(allF) ? JSON.parse(fs.readFileSync(allF, 'utf8')) : {};
for (const b of bugs) {
  const sig = (b.kind + ' ' + String(b.text).split('\n')[0]).slice(0, 160);
  const e = all[sig] = all[sig] || { kind: b.kind, first: b.ts, n: 0, scr: {}, ver: {}, sample: '' };
  e.n++; e.last = b.ts; e.scr[b.scr] = (e.scr[b.scr] || 0) + 1; e.ver[b.ver] = (e.ver[b.ver] || 0) + 1; e.sample = String(b.text).slice(0, 1200); e.trail = b.trail;
  st.since = Math.max(st.since, b.ts); st.n++;
}
fs.writeFileSync(allF, JSON.stringify(all, null, 1));
const rows = Object.entries(all).sort((a, b) => b[1].last - a[1].last).slice(0, 200);
fs.writeFileSync(path.join(OUT, 'README.md'), `# 🐞 أخطاء اللعبة التلقائية\n\nالأحدث الأول. كل خطأ متجمّع بعدد مراته (من غير أي بيانات لاعبين).\n\n` +
  rows.map(([s, e]) => `## ${e.kind} ×${e.n}\n\n- أول مرة: ${new Date(e.first).toISOString().slice(0, 16)} · آخر مرة: ${new Date(e.last).toISOString().slice(0, 16)}\n- الشاشات: ${Object.entries(e.scr).map(([k, v]) => k + ' ×' + v).join('، ')}\n- الإصدارات: ${Object.keys(e.ver).join('، ')}\n\n\`\`\`\n${e.sample}\n\`\`\`\n\nآخر خطوات:\n\n\`\`\`\n${e.trail || ''}\n\`\`\`\n`).join('\n'));
fs.writeFileSync(stF, JSON.stringify(st));
