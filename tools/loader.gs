/**
 * Stop! It's Complete — محمّل السيرفر
 * ده الكود الوحيد اللي في مشروع جوجل. الكود الحقيقي بيتجاب من GitHub (tools/google-apps-script.gs)
 * وبيتحدّث لوحده كل 10 دقايق، فمش محتاج تفتح المشروع تاني أبدًا مع أي تحديث.
 */
const LD_SRC = 'https://raw.githubusercontent.com/YahiaMohamad/stop-its-complete/main/tools/google-apps-script.gs';
const LD_NAMES = ['doGet', 'doPost', 'autoUpdate', 'onOpen', 'setupAutoUpdate'];

function ldFetch_() {
  const r = UrlFetchApp.fetch(LD_SRC + '?t=' + Date.now(), { muteHttpExceptions: true, headers: { 'Cache-Control': 'no-cache' } });
  const t = r.getContentText();
  if (r.getResponseCode() !== 200 || t.indexOf('const SCRIPT_VER') < 0) throw new Error('GitHub ' + r.getResponseCode());
  return t;
}

/* بنحفظ الكود في الكاش 6 ساعات، وبنجدّده كل 10 دقايق. لو GitHub وقع بنكمّل بآخر نسخة عندنا */
function ldCode_(fresh) {
  const c = CacheService.getScriptCache();
  let code = fresh ? null : ldGet_(c);
  if (!code) {
    try { code = ldFetch_(); ldPut_(c, code); } catch (e) { code = ldGet_(c); if (!code) throw e; }
  }
  return code;
}
function ldGet_(c) { const n = Number(c.get('ld_n') || 0); if (!n) return null; let s = ''; for (let i = 0; i < n; i++) { const p = c.get('ld_' + i); if (p == null) return null; s += p; } return s; }
function ldPut_(c, s) { const parts = []; for (let i = 0; i < s.length; i += 90000) parts.push(s.slice(i, i + 90000)); const o = { ld_n: String(parts.length) }; parts.forEach((p, i) => o['ld_' + i] = p); c.putAll(o, 21600); }

let LD_OK = false;
function ld_() {
  if (LD_OK) return;
  let code = ldCode_(false);
  LD_NAMES.forEach(n => { code = code.replace(new RegExp('function ' + n + '\\s*\\(', 'g'), 'function ' + n + '_L('); });
  (0, eval)(code);
  LD_OK = true;
}

function doGet(e) { ld_(); return doGet_L(e); }
function doPost(e) { ld_(); return doPost_L(e); }
function onOpen(e) { try { ld_(); return onOpen_L(e); } catch (x) {} }

/* التريجر اللي كل 10 دقايق (أو كل ساعة): يجدّد الكود من GitHub ويشغّل مراجعة الكلمات */
function autoUpdate() {
  ldCode_(true); ld_();
  const pr = PropertiesService.getScriptProperties();
  try { const last = Number(pr.getProperty('rv_at') || 0); if (Date.now() - last > 55 * 60000) { pr.setProperty('rv_at', String(Date.now())); autoReviewWords(); } } catch (x) { Logger.log('مراجعة الكلمات: ' + x); }
  try { setupAll(); } catch (x) {}
  pr.setProperty('LAST_AUTO_UPDATE', new Date().toISOString() + ' → ' + SCRIPT_VER_L());
  return 'السيرفر شغال بالنسخة ' + SCRIPT_VER_L() + ' من GitHub';
}

/* شغّلها مرة واحدة من ▶ Run بعد اللصق: بتظبط التريجر كل 10 دقايق وتجرّب إن كل حاجة شغالة */
function setupLoader() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'autoUpdate').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('autoUpdate').timeBased().everyMinutes(10).create();
  const r = autoUpdate();
  Logger.log('✅ ' + r);
  return r;
}
function SCRIPT_VER_L() { try { return (0, eval)('SCRIPT_VER'); } catch (e) { const m = ldCode_(false).match(/const SCRIPT_VER = (\d+)/); return m ? m[1] : '?'; } }
