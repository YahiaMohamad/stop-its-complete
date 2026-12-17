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
 * بعدها السكريبت بيشيك على GitHub كل 10 دقايق، ولو فيه نسخة أحدث بيحدّث نفسه ويعمل New version لوحده.
 *
 * في «الكلمات»: الكلمة بتتعتمد لوحدها بس لما لاعبين حقيقيين يقبلوها بنفسهم (تصويت أو قبول في لعب جماعي)
 * من حسابين مختلفين على الأقل. الكلمات اللي جت من البحث أو الاعتراض قدام الكمبيوتر محتاجة موافقتك.
 * وتقدر تكتب «نعم» في عمود «معتمدة» عشان تعتمدها فورًا أو «لا» عشان ترفضها.
 */
const SCRIPT_VER = 14; // ← بيزيد مع كل تحديث للسكريبت
const TZ = 'Africa/Cairo';
const T_FB = 'الملاحظات', T_W = 'الكلمات', T_PR = 'التقدم', T_BK = 'النسخ الاحتياطية', T_DB = 'لوحة المتابعة', T_AI = 'أسئلة المساعد';
const H_AI = ['التاريخ', 'الاسم', 'كود اللاعب', 'السؤال', 'الرد'];
const T_MB = 'صندوق الرسائل', H_MB = ['الوقت (ms)', 'إلى', 'من', 'الاسم', 'الأفاتار', 'النوع', 'البيانات', 'التاريخ'];
const DBV = '4';
const T_RF = 'الدعوات', H_RF = ['الوقت', 'صاحب الدعوة', 'بصمة الجهاز', 'اللاعب الجديد', 'اتحسبت'];
const APK_URL = 'https://github.com/YahiaMohamad/stop-its-complete/releases/latest/download/stop-its-complete.apk';
const H_FB = ['التاريخ', 'النوع', 'الملاحظة', 'الاسم', 'كود اللاعب', 'للتواصل', 'الشاشة', 'الإصدار', 'الجهاز'];
const H_W = ['التاريخ', 'الخانة', 'الكلمة', 'المفتاح', 'الطريقة', 'كود اللاعب', 'معتمدة'];
const H_PR = ['كود اللاعب', 'الاسم', 'الأفاتار', 'المستوى', 'XP', 'العملات', 'الفوز', 'الماتشات', 'أعلى سلسلة', 'آخر ظهور', 'الإصدار',
  'الأسبوع', 'XP الأسبوع', 'الأسبوع اللي فات', 'XP الأسبوع اللي فات', 'سلسلة', 'أنقذه', 'البرق', 'المليون', 'الرحلة', 'السرعة', 'أونلاين', 'عشوائي',
  'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5', 'الكود السري', 'بصمة الجهاز', 'مشبوه'];
const C_CODE = 29, C_TOK = 30, C_SUS = 31;
const H_BK = ['الاسم', 'بصمة الكود', 'آخر حفظ', 'الحجم', 'كود اللاعب', 'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5'];
const CHUNK = 45000;
/* 🐞 بلاغات الأخطاء (تلقائية ومن اللاعيبة) ومعاها صورة الشاشة: بتتحفظ هنا في الشيت. بوت GitHub بيسحب أخطاء الكود التلقائية بس */
const T_BG = 'البلاغات', H_BG = ['التاريخ', 'النوع', 'الكلام', 'الشاشة', 'آخر خطوات', 'الإصدار', 'المستوى', 'الجهاز', 'كود اللاعب', 'الاسم', 'ts', 'صورة 1', 'صورة 2', 'صورة 3'];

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
  SpreadsheetApp.getUi().createMenu('🛑 اللعبة').addItem('جهّز التبويبات', 'setupAll').addItem('أعد بناء لوحة المتابعة', 'buildDashboard').addItem('🤖 راجع الكلمات الجديدة دلوقتي', 'autoReviewWords').addToUi();
}

function doPost(e) {
  let d0 = {}; try { d0 = JSON.parse(e.postData.contents || '{}'); } catch (x) {}
  if (d0.type === 'ai') return json_(askAI_(d0));
  if (d0.type === 'inbox') return json_(inbox_(d0));

  if (d0.type === 'judge') return json_(judge_(d0));
  const lock = LockService.getScriptLock(); lock.tryLock(15000);
  try {
    setupAll();
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'mail') {
      const to = clip_(d.to, 12).toUpperCase(), from = clip_(d.from, 12).toUpperCase(), kind = clip_(d.kind, 20);
      if (!/^SC-[A-Z0-9]{4,8}$/.test(to) || !/^SC-[A-Z0-9]{4,8}$/.test(from) || to === from || !/^(freq|facc|chalnote|clan_[a-z]{1,12})$/.test(kind)) return json_({ ok: false, err: 'bad' });
      if (!rl_('mb_' + from + day_(), 120) || !rl_('mb_all' + day_(), 20000)) return json_({ ok: false, err: 'limit' });
      sheet_(T_MB, H_MB).appendRow([Date.now(), to, from, clip_(d.name, 18), clip_(d.avatar, 8), kind, clip_(JSON.stringify(d.data || {}), 4000), new Date()]);
      return json_({ ok: true });
    }
    if (d.type === 'refmatch') return json_(refMatch_(d));
    if (d.type === 'refdone') return json_(refDone_(d));
    if (d.type === 'feedback') {
      if (!rl_('fb_' + clip_(d.id, 12) + day_(), 20) || !rl_('fb_all' + day_(), 800)) return json_({ ok: false, err: 'limit' });
      sheet_(T_FB, H_FB).appendRow([new Date(), clip_(d.kind, 40), clip_(d.text, 1000), clip_(d.name, 30), clip_(d.id, 12), clip_(d.contact, 80), clip_(d.scr, 20), clip_(d.ver, 10), clip_(d.ua, 150)]);
      return json_({ ok: true });
    }
    if (d.type === 'bug') {
      if (!rl_('bg_' + clip_(d.id, 12) + day_(), 40) || !rl_('bg_all' + day_(), 3000)) return json_({ ok: false, err: 'limit' });
      const shot = String(d.shot || ''); const sh = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(shot) && shot.length <= CHUNK * 3 ? shot : '';
      sheet_(T_BG, H_BG).appendRow([new Date(), clip_(d.kind, 40), clip_(d.text, 1500), clip_(d.scr, 20), clip_(d.trail, 1500), clip_(d.ver, 20), num_(d.lv), clip_(d.ua, 150), clip_(d.id, 12), clip_(d.name, 30), Date.now()].concat(chunks_(sh, 3)));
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
      if (r0) { prev = s.getRange(r0, 1, 1, H_PR.length).getValues()[0]; const th = String(prev[C_TOK - 1] || ''); if (th && th !== hash_(tok)) { const oc = String(prev[C_CODE - 1] || '').trim(); if (!oc || oc !== clip_(d.code, 12).trim()) return json_({ ok: false, err: 'auth' }); } }
      else if (!rl_('new_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMddHH'), 300, 3600)) return json_({ ok: false, err: 'limit' });
      // العلامات الخفيفة (سرعة XP) بتتراجع كل مرة؛ التعديل في الجهاز بس هو اللي بيفضل
      let sus = prev ? String(prev[C_SUS - 1] || '') : '';
      if (sus && !/^تعديل|^عملات كتير جدًا/.test(sus)) sus = '';
      if (!sus) {
        const xp = num_(d.xp), coins = num_(d.coins);
        if (num_(d.tamper) > 0) sus = 'تعديل في بيانات الجهاز';
        else if (coins > 3000000) sus = 'عملات كتير جدًا';
        else if (num_(d.wxp) > 80000) sus = 'XP أسبوعي غير طبيعي';
        else if (prev) { const hrs = Math.max(0.05, (Date.now() - new Date(prev[9]).getTime()) / 36e5), dx = xp - num_(prev[4]), dc = coins - num_(prev[5]);
          if (dx > 20000 + hrs * 6000) sus = 'XP زاد بسرعة غير طبيعية'; else if (dc > 40000 + hrs * 8000) sus = 'عملات زادت بسرعة غير طبيعية'; }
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
  if (p.bugs) {
    if (!rl_('bgget_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMddHH'), 30, 3600)) return json_({ ok: false, err: 'limit' });
    const s = ss_().getSheetByName(T_BG); if (!s || s.getLastRow() < 2) return json_({ ok: true, bugs: [] });
    const since = num_(p.since), n = s.getLastRow() - 1, from = Math.max(2, s.getLastRow() - 199);
    const rows = s.getRange(from, 1, s.getLastRow() - from + 1, H_BG.length).getValues().filter(r => num_(r[10]) > since).slice(0, 60);
    /* أخطاء الكود التلقائية بس (🐞/🧊): من غير صور ولا كلام اللاعب ولا اسمه وكوده. بلاغات اللاعيبة بالصور بتفضل في الشيت بتاعك بس */
    return json_({ ok: true, bugs: rows.filter(r => /^(🐞|🧊)/.test(String(r[1]))).map(r => ({ ts: num_(r[10]), kind: r[1], text: String(r[2]).slice(0, 1200), scr: r[3], trail: String(r[4]).split('\n').filter(l => /^\d\d:\d\d:\d\d (دوس|شاشة) [\w:|.\-]+$/.test(l)).join('\n'), ver: r[5], lv: r[6] })) });
  }
  if (p.inv) return invPage_(p);
  if (p.ver) return json_(verInfo_());
  if (p.player) {
    const id = clip_(p.player, 12).toUpperCase(); if (!/^SC-[A-Z0-9]{4,8}$/.test(id)) return json_({ ok: false, err: 'id' });
    if (!rl_('pl_' + day_(), 20000)) return json_({ ok: false, err: 'limit' });
    const s = ss_().getSheetByName(T_PR); if (!s) return json_({ ok: false, err: 'none' });
    const r = findRow_(s, 1, id); if (!r) return json_({ ok: false, err: 'none' });
    const v = s.getRange(r, 1, 1, 23).getValues()[0], wk = weekNow_();
    return json_({ ok: true, id: id, name: String(v[1]), avatar: String(v[2]), lv: num_(v[3]), xp: num_(v[4]), wins: num_(v[6]), games: num_(v[7]), chainBest: num_(v[8]), seen: v[9] ? new Date(v[9]).getTime() : 0,
      wxp: num_(v[11]) === wk ? num_(v[12]) : 0, plays: { chain: num_(v[15]), rescue: num_(v[16]), light: num_(v[17]), mil: num_(v[18]), journey: num_(v[19]), speed: num_(v[20]), online: num_(v[21]), mix: num_(v[22]) } });
  }
  if (p.board) {
    const wk = weekNow_(), s = ss_().getSheetByName(T_PR), cur = [], last = [], all = [];
    if (s && s.getLastRow() > 1) {
      s.getRange(2, 1, s.getLastRow() - 1, H_PR.length).getValues().forEach(r => {
        if (/^تعديل|^عملات كتير جدًا/.test(String(r[C_SUS - 1] || '').trim())) return;
        const o = { id: String(r[0]), name: String(r[1]), avatar: String(r[2]), lv: num_(r[3]) };
        if (num_(r[4]) > 0) all.push(Object.assign({ v: num_(r[4]) }, o));
        if (num_(r[11]) === wk && num_(r[12]) > 0) cur.push(Object.assign({ v: num_(r[12]) }, o));
        if (num_(r[11]) === wk - 1 && num_(r[12]) > 0) last.push(Object.assign({ v: num_(r[12]) }, o));
        else if (num_(r[13]) === wk - 1 && num_(r[14]) > 0) last.push(Object.assign({ v: num_(r[14]) }, o));
      });
    }
    cur.sort((a, b) => b.v - a.v); last.sort((a, b) => b.v - a.v); all.sort((a, b) => b.v - a.v);
    const me = String(p.id || ''), myRank = cur.findIndex(x => x.id === me) + 1;
    return json_({ wk, top: cur.slice(0, 50), n: cur.length, me: myRank, all: all.slice(0, 50), allN: all.length, allMe: all.findIndex(x => x.id === me) + 1, last: { wk: wk - 1, top: last.slice(0, 10) }, at: new Date() });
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
  // لو الحكم رفضها أو معرفش: نتأكد ببحث جوجل قبل ما نقول لأ
  if (v !== true) { const g = grounded_(key, cat, L, w); if (g !== null) v = g; }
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
    'لو السؤال عن اللعبة اعتمد على المعلومات دي بس ومتألفش حاجة مش موجودة فيها، ولو المعلومة مش موجودة بالظبط، متقولش «معنديش إجابة»: اشرح أقرب حاجة ليها من المعلومات دي بكلامك كإنك صاحبه بيشرحله، واسأله سؤال توضيحي، واقترح يبعت ملاحظة من زرار 💬 لو محتاجة المطور. ولو طلب «رد أوسع» اتكلم براحتك بالتفصيل في 6-10 سطور. ' +
    'ولو السؤال عن أي حاجة تانية (معلومات عامة، كلمات، لغة، إلخ) جاوب عادي باختصار. اسم اللاعب: ' + clip_(d.name, 30) + '.\n\nمعلومات اللعبة:\n' + clip_(d.ctx, 14000);
  const models = [PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL'), 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'].filter(Boolean);
  let a = '', last = '';
  for (const m of models) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + key, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: q }] }], generationConfig: Object.assign({ maxOutputTokens: 700, temperature: 0.4 }, /2\.5/.test(m) ? { thinkingConfig: { thinkingBudget: 0 } } : {}) })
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
  ScriptApp.newTrigger('autoUpdate').timeBased().everyMinutes(10).create();
  PropertiesService.getScriptProperties().setProperty('au_every', '10');
  const r = autoUpdate();
  Logger.log('✅ التحديث التلقائي اتفعّل. ' + r);
  return r;
}

/** بيشيك على GitHub ولو فيه نسخة أحدث بيحدّث نفسه (تقدر تشغّلها بإيدك للتحديث الفوري) */
/* التحديث بقى كل 10 دقايق: السكريبت بيغيّر التريجر بتاعه بنفسه أول مرة يشتغل بالنسخة دي */
function ensureEvery10_() {
  const pr = PropertiesService.getScriptProperties(); if (pr.getProperty('au_every') === '10') return;
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'autoUpdate') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('autoUpdate').timeBased().everyMinutes(10).create(); pr.setProperty('au_every', '10');
}
function autoUpdate() {
  try { ensureEvery10_(); } catch (x) { Logger.log('التريجر: ' + x); }
  // مراجعة كلمات الشيت بالذكاء الاصطناعي تفضل كل ساعة (عشان حصة جيميناي)
  try { const pr = PropertiesService.getScriptProperties(), last = Number(pr.getProperty('rv_at') || 0); if (Date.now() - last > 55 * 60000) { pr.setProperty('rv_at', String(Date.now())); autoReviewWords(); } } catch (x) { Logger.log('مراجعة الكلمات: ' + x); }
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


/* ====== مراجعة الكلمات تلقائيًا بالذكاء الاصطناعي ======
 * كل ساعة (مع التحديث التلقائي) بيمر على تبويب «الكلمات»: أي كلمة لسه ملهاش قرار
 * بيسأل عنها Gemini، ولو صحيحة يكتب «نعم» في «معتمدة» فتتضاف لقاموس كل اللاعبين.
 * اللي يرفضها بيتعلم عليها في عمود «مراجعة الذكاء» وتفضل مستنية قرارك (تقدر تكتب «نعم» بإيدك). */
const CAT_NAMES = {boy:'اسم ولد',girl:'اسم بنت',animal:'حيوان',plant:'نبات',object:'جماد',food:'أكلة',country:'بلد',city:'مدينة',gov:'محافظة',job:'مهنة',sweet:'اسم حلوى',drink:'مشروب',fruit:'فاكهة',veg:'خضار',cheese:'نوع جبن',spice:'نوع توابل',breakfast:'وجبة إفطار',popular:'أكلة شعبية',juice:'نوع عصير',bakery:'مخبوزات',celeb:'شخصية مشهورة',player:'لاعب كرة قدم',actor:'ممثل',singer:'مطرب',movie:'فيلم',series:'مسلسل',book:'كتاب',invention:'اختراع',brand:'ماركة تجارية',carbrand:'ماركة عربيات',techbrand:'ماركة موبايلات وأجهزة',fashbrand:'ماركة لبس وساعات',foodbrand:'ماركة أكل ومشروبات',lang:'لغة',sport:'رياضة',cartoon:'شخصية كرتونية',kitchen:'شيء في المطبخ',school:'شيء في المدرسة',street:'شيء في الشارع',sea:'شيء تجده في البحر',red:'شيء لونه أحمر',daily:'شيء نستخدمه يوميًا',wear:'شيء يمكن ارتداؤه',fly:'شيء يطير',sound:'شيء يصدر صوتًا',fear:'شيء يخاف منه الناس',expensive:'شيء غالي الثمن',space:'شيء في الفضاء',travel:'شيء نستخدمه في السفر',bag:'شيء تجده في حقيبة',house:'شيء في المنزل'};

function autoReviewWords() {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  if (!key) return 'مفيش GEMINI_KEY';
  const s = ss_().getSheetByName(T_W); if (!s || s.getLastRow() < 2) return 'مفيش كلمات';
  if (!String(s.getRange(1, 8).getValue()).trim()) s.getRange(1, 8).setValue('مراجعة الذكاء').setFontWeight('bold').setBackground('#fde8c8');
  const n = s.getLastRow() - 1, rows = s.getRange(2, 1, n, 8).getValues();
  const groups = {}, decided = {};
  rows.forEach((r, i) => {
    const c = String(r[1]).trim(), w = String(r[2]).trim(), k = String(r[3]).trim(), ok = String(r[6]).trim(), ai = String(r[7]).trim();
    if (!c || !w) return;
    const g = c + '|' + (k || w);
    if (ok === 'نعم' || ok === 'لا' || ai) { decided[g] = decided[g] || (ok === 'نعم' ? 'yes' : ok === 'لا' ? 'no' : (ai.indexOf('✅') >= 0 ? 'yes' : 'ai-no')); }
    if (!ok && !ai) (groups[g] = groups[g] || { c: c, w: w, rows: [] }).rows.push(i);
  });
  // الكلمات اللي اتقرر فيها قبل كده: طبّق نفس القرار على التكرارات من غير ما تسأل تاني
  const todo = [];
  Object.keys(groups).forEach(g => { if (decided[g]) { groups[g].dec = decided[g]; } else if (CAT_NAMES[groups[g].c]) todo.push(groups[g]); });
  const batch = todo.slice(0, 160);
  for (let i = 0; i < batch.length; i += 40) {
    const part = batch.slice(i, i + 40), res = aiBatch_(key, part);
    if (!res) break;
    part.forEach((x, j) => { if (res[j] === true) x.dec = 'yes'; else if (res[j] === false) x.dec = 'ai-no'; });
  }
  const col7 = rows.map(r => [r[6]]), col8 = rows.map(r => [r[7]]);
  let yes = 0, no = 0;
  Object.values(groups).forEach(x => {
    if (!x.dec) return;
    x.rows.forEach(i => {
      if (x.dec === 'yes') { col7[i][0] = 'نعم'; col8[i][0] = '✅ اتعتمدت تلقائي'; }
      else if (x.dec === 'no') { col7[i][0] = 'لا'; }
      else { col8[i][0] = '❌ الذكاء شايفها غلط (راجعها)'; }
    });
    if (x.dec === 'yes') yes++; else no++;
  });
  s.getRange(2, 7, n, 1).setValues(col7);
  s.getRange(2, 8, n, 1).setValues(col8);
  const msg = 'اتراجع ' + (yes + no) + ' كلمة: ' + yes + ' اتعتمدت و' + no + ' محتاجة مراجعتك';
  Logger.log(msg);
  try { ss_().toast(msg, '🤖 مراجعة الكلمات', 8); } catch (x) {}
  return msg;
}

function aiBatch_(key, items) {
  const sys = 'إنت حكم عادل في لعبة الكلمات المصرية «أتوبيس كومبليت». هتاخد قايمة مرقمة، كل سطر فيه خانة وإجابة لاعب. ' +
    'لكل سطر قرر لو الإجابة حاجة حقيقية ومنطقية ينفع تتحسب صح في الخانة دي. اقبل: العامية المصرية والفصحى، الأخطاء الإملائية البسيطة، ' +
    'الإجابات المركبة المنطقية (زي «ارنب مشوي» في أكلة أو «كركم بلبن» في مشروب)، والأسماء الحقيقية المعروفة. ' +
    'ارفض: الكلام العشوائي أو المتألف، والحاجات اللي مش من نوع الخانة، والتركيبات اللي ملهاش معنى، والشتايم. ' +
    'رد بـ JSON بس: مصفوفة true/false بنفس ترتيب وعدد السطور، مثال: [true,false,true]';
  const q = items.map((x, i) => (i + 1) + ') الخانة: «' + CAT_NAMES[x.c] + '» — الإجابة: «' + x.w + '»').join('\n');
  const models = [PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL'), 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'].filter(Boolean);
  for (const m of models) {
    try {
      const gc = { maxOutputTokens: 600, temperature: 0, responseMimeType: 'application/json' };
      if (/2\.5/.test(m)) gc.thinkingConfig = { thinkingBudget: 0 };
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + key, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts: [{ text: q }] }], generationConfig: gc })
      });
      if (r.getResponseCode() !== 200) continue;
      const j = JSON.parse(r.getContentText());
      const t = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(x => x.text || '').join('');
      const mm = t.match(/\[[\s\S]*\]/); if (!mm) continue;
      const a = JSON.parse(mm[0]);
      if (Array.isArray(a) && a.length === items.length) return a.map(v => v === true || v === 'true');
    } catch (x) {}
  }
  return null;
}


/* حكم ببحث جوجل (Grounding): بيدوّر على الإنترنت فعلًا قبل ما يقرر */
function grounded_(key, cat, L, w) {
  if (!rl_('gr_all' + day_(), 1200)) return null;
  const q = 'في لعبة أتوبيس كومبليت المصرية، الخانة «' + cat + '» والحرف «' + L + '». هل «' + w + '» إجابة حقيقية ومقبولة للخانة دي؟ ' +
    'دوّر على الإنترنت للتأكد (اقبل العامية المصرية والأسماء والأكلات والماركات الحقيقية والإجابات المركبة المنطقية). رد بكلمة واحدة بس: نعم أو لا.';
  const models = [PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL'), 'gemini-2.5-flash', 'gemini-2.0-flash'].filter(Boolean);
  for (const m of models) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + key, {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: q }] }], tools: [{ google_search: {} }], generationConfig: { temperature: 0, maxOutputTokens: 300 } })
      });
      if (r.getResponseCode() !== 200) continue;
      const j = JSON.parse(r.getContentText());
      const t = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(x => x.text || '').join('').trim();
      if (/^\W*(نعم|أيوه|ايوه|yes)/i.test(t)) return true;
      if (/^\W*(لا|no)\b/i.test(t) || /^\W*لا/.test(t)) return false;
    } catch (x) {}
  }
  return null;
}


/* ====== 📬 صندوق الرسائل: طلبات الصداقة والدعوات بتوصل حتى لو صاحبك قافل اللعبة ====== */
function inbox_(d) {
  const id = clip_(d.id, 12).toUpperCase(); if (!/^SC-[A-Z0-9]{4,8}$/.test(id)) return { ok: false, err: 'id' };
  if (!rl_('ib_' + id, 120, 3600)) return { ok: false, err: 'limit' };
  const s = ss_().getSheetByName(T_MB); if (!s || s.getLastRow() < 2) return { ok: true, msgs: [], now: Date.now() };
  const since = num_(d.since), n = s.getLastRow() - 1, rows = s.getRange(2, 1, n, 7).getValues(), out = [];
  rows.forEach(r => { if (String(r[1]) === id && num_(r[0]) > since) { let x = {}; try { x = JSON.parse(r[6] || '{}'); } catch (e) {} out.push({ t: num_(r[0]), from: String(r[2]), name: String(r[3]), avatar: String(r[4]), kind: String(r[5]), data: x }); } });
  // تنضيف: امسح الرسائل الأقدم من 21 يوم من وقت للتاني
  if (Math.random() < 0.05) { try { const old = Date.now() - 21 * 864e5; let k = 0; while (k < n && num_(rows[k][0]) < old) k++; if (k > 0) s.deleteRows(2, k); } catch (e) {} }
  return { ok: true, msgs: out.slice(-50), now: Date.now() };
}


/* ====== 🎁 رابط الدعوة: صفحة تنزيل + بصمة جهاز + 500 عملة لصاحب الدعوة بعد أول ماتش ====== */
function refName_(id) { try { const s = ss_().getSheetByName(T_PR); if (!s) return ''; const r = findRow_(s, 1, id); return r ? String(s.getRange(r, 2).getValue() || '') : ''; } catch (e) { return ''; } }
function invPage_(p) {
  let ref = clip_(p.inv, 12).toUpperCase(); if (!/^SC-[A-Z0-9]{4,8}$/.test(ref)) ref = '';
  const nm = ref ? (refName_(ref) || 'صاحبك') : 'صاحبك';
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;font-family:system-ui,'Segoe UI',Tahoma,sans-serif;background:radial-gradient(120% 80% at 50% 0,#3b0d0a,#17111d 70%);color:#fff;min-height:100vh;display:grid;place-items:center;padding:20px;box-sizing:border-box}
.c{max-width:380px;width:100%;text-align:center}.lg{width:96px;height:96px;margin:0 auto 14px;border-radius:28px;background:#e0392b;display:grid;place-items:center;font-size:54px;box-shadow:0 12px 30px rgba(224,57,43,.45)}
h1{font-size:26px;margin:0 0 6px}p{opacity:.85;line-height:1.7;margin:0 0 16px}.g{display:inline-block;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.1);margin-bottom:16px;font-weight:700}
a.b{display:block;padding:16px;border-radius:18px;background:#ffc83d;color:#17111d;font-weight:900;font-size:19px;text-decoration:none;box-shadow:0 6px 0 #c08a00}
ol{text-align:right;line-height:1.9;opacity:.85;font-size:14px;padding-inline-start:22px}.k{direction:ltr;font-weight:800;color:#ffc83d}</style></head><body><div class="c">
<div class="lg">🛑</div><div class="g">🎁 ${esc(nm)} بيدعوك</div><h1>Stop! It's Complete</h1><p>أتوبيس كومبليت على الموبايل: العب لوحدك أو مع صحابك أونلاين أو بالبلوتوث، وفيه ألعاب كتير تانية.</p>
<a class="b" id="dl" href="${APK_URL}" target="_top">⬇️ نزّل اللعبة</a>
<ol><li>نزّل الملف وافتحه، ولو طلب «السماح بالتثبيت» وافق.</li><li>افتح اللعبة واكتب اسمك.</li>${ref ? `<li>لو لقيت خانة «كود صاحبك اللي دعاك» فاضية اكتب: <span class="k">${ref}</span></li>` : ''}<li>العب أول ماتش، وصاحبك هياخد هدية 🎁</li></ol></div>
<script>async function fp(){let m='';try{const U=navigator.userAgentData;if(U&&U.getHighEntropyValues){const h=await U.getHighEntropyValues(['model','platformVersion']);if(h.model)m=h.model+'|'+String(h.platformVersion||'').split('.')[0]}}catch(e){}
if(!m){const u=navigator.userAgent.match(/Android (\\d+)[^;)]*;\\s*(?:wv;\\s*)?([^;)]+?)(?:\\s+Build|\\))/);if(u)m=u[2].trim()+'|'+u[1]}
let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}return[m,screen.width+'x'+screen.height,Math.round((window.devicePixelRatio||1)*100),tz].join('~')}
let sent=0;async function log(){if(sent||!${JSON.stringify(ref)})return;sent=1;try{google.script.run.invLog(${JSON.stringify(ref)},await fp())}catch(e){}}
log();document.getElementById('dl').addEventListener('click',log);</script></body></html>`;
  return HtmlService.createHtmlOutput(html).setTitle("Stop! It's Complete 🎁").addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function invLog(ref, fp) {
  ref = clip_(ref, 12).toUpperCase(); fp = clip_(fp, 200); if (!/^SC-[A-Z0-9]{4,8}$/.test(ref) || fp.length < 8) return false;
  if (!rl_('inv_' + hash_(fp).slice(0, 16), 6, 3600) || !rl_('inv_all' + day_(), 5000)) return false;
  const lock = LockService.getScriptLock(); lock.tryLock(10000);
  try { sheet_(T_RF, H_RF).appendRow([new Date(), ref, fp, '', '']); } finally { lock.releaseLock(); }
  return true;
}
function refRows_() { const s = sheet_(T_RF, H_RF); const n = s.getLastRow() - 1; return { s, rows: n > 0 ? s.getRange(2, 1, n, 5).getValues() : [] }; }
function refFind_(rows, fp, ref) {
  const lim = Date.now() - 72 * 36e5, part = f => String(f).split('~').slice(1).join('~');
  for (let i = rows.length - 1; i >= 0; i--) { const r = rows[i]; if (new Date(r[0]).getTime() < lim) break; if (!r[3] && String(r[2]) === fp && (!ref || String(r[1]) === ref)) return i; }
  const pf = part(fp); if (!pf || pf.length < 6) return -1; let hit = -1, n = 0;
  for (let i = rows.length - 1; i >= 0; i--) { const r = rows[i]; if (new Date(r[0]).getTime() < lim) break; if (!r[3] && part(r[2]) === pf && (!ref || String(r[1]) === ref)) { if (hit < 0) hit = i; n++; } }
  return n === 1 ? hit : -1;
}
function refMatch_(d) {
  const fp = clip_(d.fp, 200); if (fp.length < 8) return { ok: false };
  if (!rl_('rm_' + hash_(fp).slice(0, 16), 20, 3600)) return { ok: false, err: 'limit' };
  const { rows } = refRows_(); const i = refFind_(rows, fp, ''); if (i < 0) return { ok: true, ref: '' };
  const ref = String(rows[i][1]); return { ok: true, ref, name: refName_(ref) };
}
function refDone_(d) {
  const id = clip_(d.id, 12).toUpperCase(), ref = clip_(d.ref, 12).toUpperCase();
  if (!/^SC-[A-Z0-9]{4,8}$/.test(id) || !/^SC-[A-Z0-9]{4,8}$/.test(ref) || id === ref) return { ok: false, err: 'bad' };
  if (!rl_('rd_' + id, 10, 3600)) return { ok: false, err: 'limit' };
  const { s, rows } = refRows_();
  if (rows.some(r => String(r[3]) === id && r[4])) return { ok: false, err: 'dup' };
  if (!rl_('rf_' + ref + day_(), 15) || !rl_('rf_all' + day_(), 3000)) return { ok: false, err: 'limit' };
  let i = refFind_(rows, clip_(d.fp, 200), ref);
  if (i >= 0) s.getRange(i + 2, 4, 1, 2).setValues([[id, new Date()]]);
  else s.appendRow([new Date(), ref, 'يدوي: ' + clip_(d.fp, 180), id, new Date()]);
  sheet_(T_MB, H_MB).appendRow([Date.now(), ref, id, clip_(d.name, 18), clip_(d.avatar, 8), 'refbonus', '{}', new Date()]);
  return { ok: true };
}


/* ====== 🔄 آخر نسخة للعبة (متخزنة 5 دقايق عشان حد GitHub) ====== */
function verInfo_() {
  const c = CacheService.getScriptCache(), h = c.get('verinfo'); if (h) { try { return JSON.parse(h); } catch (e) {} }
  try {
    const r = UrlFetchApp.fetch('https://api.github.com/repos/YahiaMohamad/stop-its-complete/releases/latest', { muteHttpExceptions: true, headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'stop-its-complete' } });
    if (r.getResponseCode() !== 200) return { ok: false, code: r.getResponseCode() };
    const j = JSON.parse(r.getContentText()), out = { ok: true, tag_name: j.tag_name, assets: (j.assets || []).map(a => ({ name: a.name, browser_download_url: /^web-[a-f0-9]{6,40}\.zip$/.test(a.name) ? 'https://raw.githubusercontent.com/YahiaMohamad/stop-its-complete/live/' + a.name : a.browser_download_url, gh: a.browser_download_url })) };
    c.put('verinfo', JSON.stringify(out), 300); return out;
  } catch (e) { return { ok: false }; }
}
