/**
 * Stop! It's Complete — الشيت بتاع اللعبة (الإصدار 2)
 * التبويبات (بتتعمل لوحدها): الملاحظات · الكلمات · التقدم · النسخ الاحتياطية · أسئلة المساعد · لوحة المتابعة
 *
 * المساعد الذكي (اختياري): هات مفتاح Gemini مجاني من https://aistudio.google.com/apikey
 * وحطه في Project Settings ⚙ > Script Properties باسم GEMINI_KEY
 *
 * التركيب أو التحديث اليدوي:
 * 1) Extensions > Apps Script  2) امسح الكود القديم كله والصق الكود ده  3) احفظ 💾
 * 4) Deploy > Manage deployments > ✏️ > Version: New version > Deploy   (الرابط بيفضل زي ما هو)
 *
 * التحديث التلقائي (بيتعمل مرة واحدة): شوف الخطوات في tools/AUTO-UPDATE.md
 * بعدها السكريبت بيشيك على GitHub كل ساعة، ولو فيه نسخة أحدث بيحدّث نفسه ويعمل New version لوحده.
 *
 * في «الكلمات»: الكلمة بتتعتمد لوحدها بس لما لاعبين حقيقيين يقبلوها بنفسهم (تصويت أو قبول في لعب جماعي)
 * من حسابين مختلفين على الأقل. الكلمات اللي جت من البحث أو الاعتراض قدام الكمبيوتر محتاجة موافقتك.
 * وتقدر تكتب «نعم» في عمود «معتمدة» عشان تعتمدها فورًا أو «لا» عشان ترفضها.
 */
const SCRIPT_VER = 3; // ← بيزيد مع كل تحديث للسكريبت
const TZ = 'Africa/Cairo';
const T_FB = 'الملاحظات', T_W = 'الكلمات', T_PR = 'التقدم', T_BK = 'النسخ الاحتياطية', T_DB = 'لوحة المتابعة', T_AI = 'أسئلة المساعد';
const H_AI = ['التاريخ', 'الاسم', 'كود اللاعب', 'السؤال', 'الرد'];
const DBV = '4';
const H_FB = ['التاريخ', 'النوع', 'الملاحظة', 'الاسم', 'كود اللاعب', 'للتواصل', 'الشاشة', 'الإصدار', 'الجهاز'];
const H_W = ['التاريخ', 'الخانة', 'الكلمة', 'المفتاح', 'الطريقة', 'كود اللاعب', 'معتمدة'];
const H_PR = ['كود اللاعب', 'الاسم', 'الأفاتار', 'المستوى', 'XP', 'العملات', 'الفوز', 'الماتشات', 'أعلى سلسلة', 'آخر ظهور', 'الإصدار',
  'الأسبوع', 'XP الأسبوع', 'الأسبوع اللي فات', 'XP الأسبوع اللي فات', 'سلسلة', 'أنقذه', 'البرق', 'المليون', 'الرحلة', 'السرعة', 'أونلاين', 'عشوائي',
  'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5', 'الكود السري', 'بصمة الجهاز', 'مشبوه'];
const C_CODE = 29, C_TOK = 30, C_SUS = 31;
const H_BK = ['الاسم', 'بصمة الكود', 'آخر حفظ', 'الحجم', 'كود اللاعب', 'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5'];
const CHUNK = 45000;

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sheet_(name, head) {
  let s = ss_().getSheetByName(name);
  if (!s) { s = ss_().insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#fde8c8'); }
  return s;
}
function rl_(k, lim, ttl) { const c = CacheService.getScriptCache(), n = Number(c.get(k) || 0); if (n >= lim) return false; c.put(k, String(n + 1), ttl || 21600); return true; }
function day_() { return Utilities.formatDate(new Date(), TZ, 'yyyyMMdd'); }
function hash_(t) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(t)).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function clip_(v, n) { return String(v == null ? '' : v).slice(0, n); }
function num_(v) { v = Number(v); return isFinite(v) ? v : 0; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function chunks_(s, n) { const out = []; for (let i = 0; i < n; i++) out.push(s.slice(i * CHUNK, (i + 1) * CHUNK)); return out; }
function weekNow_() { const d = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd').split('-').map(Number); const dn = Math.floor(Date.UTC(d[0], d[1] - 1, d[2]) / 864e5); return Math.floor((dn - 2) / 7); }
function findRow_(s, col, val) { if (s.getLastRow() < 2) return 0; const f = s.getRange(2, col, s.getLastRow() - 1, 1).createTextFinder(String(val)).matchEntireCell(true).findNext(); return f ? f.getRow() : 0; }

function setupAll() {
  sheet_(T_FB, H_FB); sheet_(T_W, H_W); sheet_(T_PR, H_PR); sheet_(T_BK, H_BK); sheet_(T_AI, H_AI);
  const pr = ss_().getSheetByName(T_PR); if (pr.getRange(1, H_PR.length).getValue() !== H_PR[H_PR.length - 1]) pr.getRange(1, 1, 1, H_PR.length).setValues([H_PR]).setFontWeight('bold').setBackground('#fde8c8');
  const props = PropertiesService.getScriptProperties();
  if (!ss_().getSheetByName(T_DB) || props.getProperty('dbv') !== DBV) { buildDashboard(); props.setProperty('dbv', DBV); }
}

function buildDashboard() {
  let s = ss_().getSheetByName(T_DB);
  if (s) s.clear(); else s = ss_().insertSheet(T_DB, 0);
  s.setRightToLeft(true);
  const P = "'" + T_PR + "'!", W = "'" + T_W + "'!", F = "'" + T_FB + "'!", B = "'" + T_BK + "'!";
  const rows = [
    ['🛑 لوحة متابعة Stop! It\'s Complete', ''],
    ['', ''],
    ['👥 عدد اللاعبين', '=COUNTA(' + P + 'A2:A)'],
    ['🟢 نشطين النهارده', '=COUNTIF(' + P + 'J2:J,">="&TODAY())'],
    ['📅 نشطين آخر 7 أيام', '=COUNTIF(' + P + 'J2:J,">="&(TODAY()-7))'],
    ['🎮 إجمالي الماتشات', '=SUM(' + P + 'H2:H)'],
    ['🏆 إجمالي مرات الفوز', '=SUM(' + P + 'G2:G)'],
    ['⭐ متوسط المستوى', '=IFERROR(ROUND(AVERAGE(' + P + 'D2:D),1),0)'],
    ['👑 أعلى مستوى', '=IFERROR(MAX(' + P + 'D2:D),0)'],
    ['📝 عدد الملاحظات', '=COUNTA(' + F + 'A2:A)'],
    ['📚 كلمات مقترحة', '=COUNTA(' + W + 'C2:C)'],
    ['✅ كلمات اتعتمدت بإيدك', '=COUNTIF(' + W + 'G2:G,"نعم")'],
    ['☁️ نسخ احتياطية', '=COUNTA(' + B + 'A2:A)'],
    ['🚨 حسابات مشبوهة', '=COUNTIF(' + P + 'AE2:AE,"?*")'],
    ['🤖 أسئلة للمساعد الذكي', "=COUNTA('" + T_AI + "'!A2:A)"],
    ['', ''],
    ['🎲 المودات (عدد مرات اللعب)', ''],
    ['🔗 سلسلة الكلمات', '=SUM(' + P + 'P2:P)'],
    ['🆘 أنقذه', '=SUM(' + P + 'Q2:Q)'],
    ['⚡ سرعة البرق', '=SUM(' + P + 'R2:R)'],
    ['💰 من سيربح المليون', '=SUM(' + P + 'S2:S)'],
    ['🗺 رحلة الخريطة', '=SUM(' + P + 'T2:T)'],
    ['🏁 تحدي السرعة', '=SUM(' + P + 'U2:U)'],
    ['🌐 أونلاين', '=SUM(' + P + 'V2:V)'],
    ['🎲 عشوائي', '=SUM(' + P + 'W2:W)'],
  ];
  s.getRange(1, 1, rows.length, 2).setValues(rows);
  s.getRange(1, 1).setFontSize(18).setFontWeight('bold');
  s.getRange(3, 1, rows.length - 2, 1).setFontWeight('bold');
  s.getRange(3, 2, rows.length - 2, 1).setFontSize(14).setHorizontalAlignment('center');
  s.getRange(17, 1).setFontSize(14).setBackground('#fde8c8');
  s.getRange(1, 4).setValue('🏅 أعلى 10 لاعبين (XP)').setFontWeight('bold').setFontSize(14);
  s.getRange(2, 4).setFormula('=IFERROR(QUERY(' + P + 'B2:E,"select B, D, E where B is not null order by E desc limit 10",0),"لسه مفيش")');
  s.getRange(14, 4).setValue('📚 أكتر الكلمات اللي اللاعبين بيضيفوها').setFontWeight('bold').setFontSize(14);
  s.getRange(15, 4).setFormula('=IFERROR(QUERY(' + W + 'B2:C,"select C, B, count(C) where C is not null group by C, B order by count(C) desc limit 15",0),"لسه مفيش")');
  s.getRange(1, 8).setValue('📝 آخر 10 ملاحظات').setFontWeight('bold').setFontSize(14);
  s.getRange(2, 8).setFormula('=IFERROR(SORTN(FILTER({' + F + 'A2:A,' + F + 'C2:C,' + F + 'D2:D},' + F + 'A2:A<>""),10,0,1,FALSE),"لسه مفيش")');
  s.setColumnWidth(1, 220); s.setColumnWidth(2, 110); s.setColumnWidth(4, 160); s.setColumnWidth(8, 140); s.setColumnWidth(9, 320);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('🛑 اللعبة').addItem('جهّز التبويبات', 'setupAll').addItem('أعد بناء لوحة المتابعة', 'buildDashboard').addToUi();
}

function doPost(e) {
  let d0 = {}; try { d0 = JSON.parse(e.postData.contents || '{}'); } catch (x) {}
  if (d0.type === 'ai') return json_(askAI_(d0));
  if (d0.type === 'judge') return json_(judge_(d0));
  const lock = LockService.getScriptLock(); lock.tryLock(15000);
  try {
    setupAll();
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'feedback') {
      if (!rl_('fb_' + clip_(d.id, 12) + day_(), 20) || !rl_('fb_all' + day_(), 800)) return json_({ ok: false, err: 'limit' });
      sheet_(T_FB, H_FB).appendRow([new Date(), clip_(d.kind, 40), clip_(d.text, 1000), clip_(d.name, 30), clip_(d.id, 12), clip_(d.contact, 80), clip_(d.scr, 20), clip_(d.ver, 10), clip_(d.ua, 150)]);
      return json_({ ok: true });
    }
    if (d.type === 'words') {
      if (!rl_('w_' + clip_(d.id, 12) + day_(), 10) || !rl_('w_all' + day_(), 1500)) return json_({ ok: false, err: 'limit' });
      const s = sheet_(T_W, H_W);
      (d.words || []).slice(0, 100).forEach(w => s.appendRow([new Date(), clip_(w.c, 20), clip_(w.w, 40), clip_(w.k, 40), clip_(w.how, 15), clip_(d.id, 12), '']));
      return json_({ ok: true });
    }
    if (d.type === 'progress') {
      const id = clip_(d.id, 12).toUpperCase(); if (!/^SC-[A-Z0-9]{6}$/.test(id)) return json_({ ok: false, err: 'id' });
      const tok = clip_(d.tok, 80); if (tok.length < 32) return json_({ ok: false, err: 'auth' });
      if (!rl_('pr_' + id, 30, 3600)) return json_({ ok: false, err: 'limit' });
      const s = sheet_(T_PR, H_PR), st = d.st || {};
      const r0 = findRow_(s, 1, id); let prev = null;
      if (r0) { prev = s.getRange(r0, 1, 1, H_PR.length).getValues()[0]; const th = String(prev[C_TOK - 1] || ''); if (th && th !== hash_(tok)) return json_({ ok: false, err: 'auth' }); }
      else if (!rl_('new_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMddHH'), 300, 3600)) return json_({ ok: false, err: 'limit' });
      let sus = prev ? String(prev[C_SUS - 1] || '') : '';
      if (!sus) {
        const xp = num_(d.xp), coins = num_(d.coins);
        if (num_(d.tamper) > 0) sus = 'تعديل في بيانات الجهاز';
        else if (coins > 3000000) sus = 'عملات كتير جدًا';
        else if (num_(d.wxp) > 80000) sus = 'XP أسبوعي غير طبيعي';
        else if (prev) { const hrs = Math.max(0.05, (Date.now() - new Date(prev[9]).getTime()) / 36e5), dx = xp - num_(prev[4]), dc = coins - num_(prev[5]);
          if (dx > 6000 + hrs * 4000) sus = 'XP زاد بسرعة غير طبيعية'; else if (dc > 40000 + hrs * 8000) sus = 'عملات زادت بسرعة غير طبيعية'; }
        else if (xp > 60000 || coins > 100000) sus = 'حساب جديد بأرقام كبيرة';
      }
      const data = chunks_(clip_(d.data, CHUNK * 5), 5);
      const row = [id, clip_(d.name, 30), clip_(d.avatar, 40), num_(d.lv), num_(d.xp), num_(d.coins), num_(d.wins), num_(d.games), num_(d.chainBest), new Date(), clip_(d.ver, 10),
        num_(d.wk), num_(d.wxp), num_(d.pwk), num_(d.pwxp), num_(st.chainGames), num_(st.rescueGames), num_(st.lightGames), num_(st.milGames), num_(st.jPlays), num_(st.sbGames), num_(st.onlineGames), num_(st.mixGames)].concat(data);
      const r = r0;
      let code = clip_(d.code, 12).trim();
      if (prev) { const old = String(prev[C_CODE - 1] || '').trim(); if (old) code = old; }
      row.push(code, hash_(tok), sus);
      if (r) s.getRange(r, 1, 1, row.length).setValues([row]); else s.appendRow(row);
      return json_({ ok: true, code: code, flag: sus ? 1 : 0 });
    }
    if (d.type === 'backup') {
      if (!rl_('bk_' + clip_(d.id, 12) + day_(), 20)) return json_({ ok: false, err: 'limit' });
      const name = clip_(d.name, 30).trim(), h = clip_(d.h, 80);
      if (name.length < 3 || h.length < 20) return json_({ ok: false, err: 'bad' });
      const s = sheet_(T_BK, H_BK), r = findRow_(s, 1, name);
      if (r && String(s.getRange(r, 2).getValue()) !== h) return json_({ ok: false, err: 'taken' });
      const data = String(d.data || ''); if (data.length > CHUNK * 5) return json_({ ok: false, err: 'big' });
      const row = [name, h, new Date(), data.length, clip_(d.id, 12)].concat(chunks_(data, 5));
      if (r) s.getRange(r, 1, 1, row.length).setValues([row]); else s.appendRow(row);
      return json_({ ok: true, at: new Date() });
    }
    return json_({ ok: false, err: 'type' });
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.time) return json_({ at: new Date() });
  if (p.restore && p.id) {
    const s = ss_().getSheetByName(T_PR); if (!s) return json_({ ok: false, err: 'none' });
    const r = findRow_(s, 1, clip_(p.id, 12).toUpperCase()); if (!r) return json_({ ok: false, err: 'none' });
    const v = s.getRange(r, 1, 1, H_PR.length).getValues()[0];
    if (!rl_('rs_' + clip_(p.id, 12), 10, 3600)) return json_({ ok: false, err: 'limit' });
    if (!String(v[C_CODE - 1]).trim() || String(v[C_CODE - 1]).trim() !== String(p.code || '').trim()) return json_({ ok: false, err: 'code' });
    return json_({ ok: true, at: v[9], data: v.slice(23, 28).join('') });
  }
  if (p.restore) {
    const s = ss_().getSheetByName(T_BK); if (!s) return json_({ ok: false, err: 'none' });
    if (!rl_('rsn_' + clip_(p.name, 30), 10, 3600)) return json_({ ok: false, err: 'limit' });
    const r = findRow_(s, 1, clip_(p.name, 30).trim()); if (!r) return json_({ ok: false, err: 'none' });
    const v = s.getRange(r, 1, 1, H_BK.length).getValues()[0];
    if (String(v[1]) !== String(p.h || '')) return json_({ ok: false, err: 'code' });
    return json_({ ok: true, at: v[2], data: v.slice(5).join('') });
  }
  if (p.board) {
    const wk = weekNow_(), s = ss_().getSheetByName(T_PR), cur = [], last = [];
    if (s && s.getLastRow() > 1) {
      s.getRange(2, 1, s.getLastRow() - 1, H_PR.length).getValues().forEach(r => {
        if (String(r[C_SUS - 1] || '').trim()) return;
        const o = { id: String(r[0]), name: String(r[1]), avatar: String(r[2]), lv: num_(r[3]) };
        if (num_(r[11]) === wk && num_(r[12]) > 0) cur.push(Object.assign({ v: num_(r[12]) }, o));
        if (num_(r[11]) === wk - 1 && num_(r[12]) > 0) last.push(Object.assign({ v: num_(r[12]) }, o));
        else if (num_(r[13]) === wk - 1 && num_(r[14]) > 0) last.push(Object.assign({ v: num_(r[14]) }, o));
      });
    }
    cur.sort((a, b) => b.v - a.v); last.sort((a, b) => b.v - a.v);
    const me = String(p.id || ''), myRank = cur.findIndex(x => x.id === me) + 1;
    return json_({ wk, top: cur.slice(0, 50), n: cur.length, me: myRank, last: { wk: wk - 1, top: last.slice(0, 10) }, at: new Date() });
  }
  // قاموس اللاعبين
  const s = ss_().getSheetByName(T_W);
  const out = {};
  if (s && s.getLastRow() > 1) {
    const rows = s.getRange(2, 1, s.getLastRow() - 1, 7).getValues();
    const seen = {}, okIds = {}, pr = ss_().getSheetByName(T_PR);
    if (pr && pr.getLastRow() > 1) pr.getRange(2, 1, pr.getLastRow() - 1, H_PR.length).getValues().forEach(x => { if (!String(x[C_SUS - 1] || '').trim() && num_(x[7]) >= 3) okIds[String(x[0])] = 1; });
    rows.forEach(r => {
      const c = String(r[1]), k = String(r[3]), how = String(r[4]), id = String(r[5]), ok = String(r[6]).trim();
      if (!c || !k) return;
      const key = c + '|' + k;
      seen[key] = seen[key] || { c, k, ids: {}, yes: false, no: false };
      if (okIds[id] && (how === 'vote' || how === 'players')) seen[key].ids[id] = 1;
      if (ok === 'نعم') seen[key].yes = true;
      if (ok === 'لا') seen[key].no = true;
    });
    Object.values(seen).forEach(x => {
      if (x.no) return;
      if (x.yes || Object.keys(x.ids).length >= 2) (out[x.c] = out[x.c] || []).push(x.k);
    });
  }
  return json_({ words: out, at: new Date() });
}

/* حكم ذكي: بيقرر لو الإجابة منطقية للخانة (للإجابات اللي مش في القاموس) */
function judge_(d) {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  if (!key) return { ok: false, err: 'nokey' };
  const cat = clip_(d.cat, 40).trim(), w = clip_(d.w, 40).trim(), L = clip_(d.L, 4).trim(), id = clip_(d.id, 12);
  if (!cat || !w) return { ok: false, err: 'empty' };
  const cache = CacheService.getScriptCache(), ck = 'jd_' + Utilities.base64EncodeWebSafe(cat + '|' + w).slice(0, 200);
  const hit = cache.get(ck); if (hit) return { ok: true, v: hit === '1' };
  if (!rl_('jd_' + id + day_(), 200) || !rl_('jd_all' + day_(), 9000)) return { ok: false, err: 'limit' };
  const sys = 'إنت حكم عادل في لعبة الكلمات المصرية «أتوبيس كومبليت». هتاخد اسم خانة وحرف وإجابة لاعب. ' +
    'قرر لو الإجابة حاجة حقيقية ومنطقية ينفع تتحسب صح في الخانة دي. اقبل: الكتابة بالعامية المصرية أو الفصحى، الأخطاء الإملائية البسيطة، ' +
    'والإجابات المركبة المنطقية (زي «ارنب مشوي» أو «كركم بلبن» في الأكل والمشروبات، أو «قرد افريقي» في الحيوانات)، والأسماء الحقيقية المعروفة. ' +
    'ارفض: الكلام العشوائي أو المتألف، والحاجات اللي مش من نوع الخانة، والتركيبات اللي ملهاش معنى (زي «بطاطس بلبن»)، والإجابة اللي مش بتبدأ بالحرف المطلوب (ال التعريف مش بتتحسب). ' +
    'رد بـ JSON بس بالشكل ده: {"ok":true} أو {"ok":false}';
  const q = 'الخانة: «' + cat + '»\nالحرف: «' + L + '»\nالإجابة: «' + w + '»';
  const models = [PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL'), 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'].filter(Boolean);
  let v = null, last = '';
  for (const m of models) {
    try {
      const gc = { maxOutputTokens: 40, temperature: 0, responseMimeType: 'application/json' };
      if (/2\.5/.test(m)) gc.thinkingConfig = { thinkingBudget: 0 };
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + key, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: q }] }], generationConfig: gc })
      });
      last = r.getResponseCode() + '';
      if (r.getResponseCode() !== 200) continue;
      const j = JSON.parse(r.getContentText());
      const t = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(x => x.text || '').join('');
      const mm = t.match(/"ok"\s*:\s*(true|false)/); if (mm) { v = mm[1] === 'true'; break; }
    } catch (x) { last = String(x); }
  }
  if (v === null) return { ok: false, err: 'ai', detail: last };
  cache.put(ck, v ? '1' : '0', 21600);
  return { ok: true, v: v };
}

function askAI_(d) {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  if (!key) return { ok: false, err: 'nokey' };
  const q = clip_(d.q, 500).trim(); if (!q) return { ok: false, err: 'empty' };
  const id = clip_(d.id, 12), cache = CacheService.getScriptCache(), ck = 'ai_' + id + '_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMdd');
  const n = Number(cache.get(ck) || 0); if (n >= 40) return { ok: false, err: 'limit' };
  if (!rl_('ai_all_' + day_(), 3000, 21600)) return { ok: false, err: 'limit' };
  cache.put(ck, String(n + 1), 21600);
  const sys = 'إنت مساعد ذكي جوه لعبة الكلمات «Stop! It\'s Complete» (أتوبيس كومبليت). رد دايمًا بالعامية المصرية، بلطف وباختصار (من سطرين لـ6 سطور)، ومن غير ماركداون كتير. ' +
    'لو السؤال عن اللعبة اعتمد على المعلومات دي بس ومتألفش حاجة مش موجودة فيها، ولو مش لاقي الإجابة قول إنك مش متأكد واقترح يبعت ملاحظة من زرار 💬. ' +
    'ولو السؤال عن أي حاجة تانية (معلومات عامة، كلمات، لغة، إلخ) جاوب عادي باختصار. اسم اللاعب: ' + clip_(d.name, 30) + '.\n\nمعلومات اللعبة:\n' + clip_(d.ctx, 14000);
  const models = [PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL'), 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'].filter(Boolean);
  let a = '', last = '';
  for (const m of models) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + key, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: q }] }], generationConfig: { maxOutputTokens: 600, temperature: 0.4 } })
      });
      last = r.getResponseCode() + '';
      if (r.getResponseCode() !== 200) continue;
      const j = JSON.parse(r.getContentText());
      a = (((j.candidates || [])[0] || {}).content || {}).parts ? j.candidates[0].content.parts.map(x => x.text || '').join('').trim() : '';
      if (a) break;
    } catch (x) { last = String(x); }
  }
  if (!a) return { ok: false, err: 'ai', detail: last };
  try { sheet_(T_AI, H_AI).appendRow([new Date(), clip_(d.name, 30), id, q, clip_(a, 2000)]); } catch (x) {}
  return { ok: true, a: a };
}


/* ====== التحديث التلقائي من GitHub ====== */
const AU_REPO = 'https://raw.githubusercontent.com/YahiaMohamad/stop-its-complete/main/tools/';
const AU_DEPLOY = 'AKfycby38iuBVsC4xpjyaZYuJVR_C0ZaF1B-eXteV_3Jp6o-t5Piu9Mb_WE7aosDAiriT3bCcg'; // رقم النشر اللي في رابط /exec

/** شغّل الدالة دي مرة واحدة بس من المحرر (▶ Run) عشان تفعّل التحديث التلقائي */
function setupAutoUpdate() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'autoUpdate').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('autoUpdate').timeBased().everyHours(1).create();
  const r = autoUpdate();
  Logger.log('✅ التحديث التلقائي اتفعّل. ' + r);
  return r;
}

/** بيشيك على GitHub ولو فيه نسخة أحدث بيحدّث نفسه (تقدر تشغّلها بإيدك للتحديث الفوري) */
function autoUpdate() {
  const get = f => { const r = UrlFetchApp.fetch(AU_REPO + f + '?t=' + Date.now(), { muteHttpExceptions: true, headers: { 'Cache-Control': 'no-cache' } }); if (r.getResponseCode() !== 200) throw new Error('GitHub ' + r.getResponseCode() + ' ' + f); return r.getContentText(); };
  const code = get('google-apps-script.gs'), m = code.match(/const SCRIPT_VER = (\d+)/);
  if (!m) return 'مفيش رقم نسخة في الملف';
  const nv = Number(m[1]);
  if (nv <= SCRIPT_VER) return 'السكريبت محدّث (نسخة ' + SCRIPT_VER + ')';
  const man = get('appsscript.json'); JSON.parse(man);
  const id = ScriptApp.getScriptId(), api = 'https://script.googleapis.com/v1/projects/' + id;
  const call = (method, path, body) => {
    const r = UrlFetchApp.fetch(api + path, { method: method, contentType: 'application/json', muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, payload: body ? JSON.stringify(body) : undefined });
    const t = r.getContentText();
    if (r.getResponseCode() >= 300) throw new Error('Apps Script API ' + r.getResponseCode() + ': ' + t.slice(0, 300));
    return JSON.parse(t || '{}');
  };
  call('put', '/content', { files: [{ name: 'Code', type: 'SERVER_JS', source: code }, { name: 'appsscript', type: 'JSON', source: man }] });
  const ver = call('post', '/versions', { description: 'تحديث تلقائي → نسخة ' + nv });
  call('put', '/deployments/' + AU_DEPLOY, { deploymentConfig: { scriptId: id, versionNumber: ver.versionNumber, manifestFileName: 'appsscript', description: 'نسخة ' + nv } });
  try { PropertiesService.getScriptProperties().setProperty('LAST_AUTO_UPDATE', new Date().toISOString() + ' → ' + nv); } catch (x) {}
  return 'اتحدّث من ' + SCRIPT_VER + ' لـ ' + nv;
}
