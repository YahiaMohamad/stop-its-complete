/**
 * Stop! It's Complete — الشيت بتاع اللعبة (الإصدار 2)
 * التبويبات (بتتعمل لوحدها): الملاحظات · الكلمات · التقدم · النسخ الاحتياطية · لوحة المتابعة
 *
 * التركيب أو التحديث:
 * 1) Extensions > Apps Script  2) امسح الكود القديم كله والصق الكود ده  3) احفظ 💾
 * 4) Deploy > Manage deployments > ✏️ > Version: New version > Deploy   (الرابط بيفضل زي ما هو)
 *
 * في «الكلمات»: الكلمة بتتعتمد لوحدها لما لاعبين مختلفين (2 أو أكتر) يضيفوها،
 * وتقدر تكتب «نعم» في عمود «معتمدة» عشان تعتمدها فورًا أو «لا» عشان ترفضها.
 */
const TZ = 'Africa/Cairo';
const T_FB = 'الملاحظات', T_W = 'الكلمات', T_PR = 'التقدم', T_BK = 'النسخ الاحتياطية', T_DB = 'لوحة المتابعة';
const H_FB = ['التاريخ', 'النوع', 'الملاحظة', 'الاسم', 'كود اللاعب', 'للتواصل', 'الشاشة', 'الإصدار', 'الجهاز'];
const H_W = ['التاريخ', 'الخانة', 'الكلمة', 'المفتاح', 'الطريقة', 'كود اللاعب', 'معتمدة'];
const H_PR = ['كود اللاعب', 'الاسم', 'الأفاتار', 'المستوى', 'XP', 'العملات', 'الفوز', 'الماتشات', 'أعلى سلسلة', 'آخر ظهور', 'الإصدار',
  'الأسبوع', 'XP الأسبوع', 'الأسبوع اللي فات', 'XP الأسبوع اللي فات', 'سلسلة', 'أنقذه', 'البرق', 'المليون', 'الرحلة', 'السرعة', 'أونلاين', 'عشوائي',
  'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5'];
const H_BK = ['الاسم', 'بصمة الكود', 'آخر حفظ', 'الحجم', 'كود اللاعب', 'البيانات 1', 'البيانات 2', 'البيانات 3', 'البيانات 4', 'البيانات 5'];
const CHUNK = 45000;

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sheet_(name, head) {
  let s = ss_().getSheetByName(name);
  if (!s) { s = ss_().insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#fde8c8'); }
  return s;
}
function clip_(v, n) { return String(v == null ? '' : v).slice(0, n); }
function num_(v) { v = Number(v); return isFinite(v) ? v : 0; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function chunks_(s, n) { const out = []; for (let i = 0; i < n; i++) out.push(s.slice(i * CHUNK, (i + 1) * CHUNK)); return out; }
function weekNow_() { const d = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd').split('-').map(Number); const dn = Math.floor(Date.UTC(d[0], d[1] - 1, d[2]) / 864e5); return Math.floor((dn - 2) / 7); }
function findRow_(s, col, val) { if (s.getLastRow() < 2) return 0; const f = s.getRange(2, col, s.getLastRow() - 1, 1).createTextFinder(String(val)).matchEntireCell(true).findNext(); return f ? f.getRow() : 0; }

function setupAll() {
  sheet_(T_FB, H_FB); sheet_(T_W, H_W); sheet_(T_PR, H_PR); sheet_(T_BK, H_BK);
  if (!ss_().getSheetByName(T_DB)) buildDashboard();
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
  s.getRange(15, 1).setFontSize(14).setBackground('#fde8c8');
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
  const lock = LockService.getScriptLock(); lock.tryLock(15000);
  try {
    setupAll();
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'feedback') {
      sheet_(T_FB, H_FB).appendRow([new Date(), clip_(d.kind, 40), clip_(d.text, 1000), clip_(d.name, 30), clip_(d.id, 12), clip_(d.contact, 80), clip_(d.scr, 20), clip_(d.ver, 10), clip_(d.ua, 150)]);
      return json_({ ok: true });
    }
    if (d.type === 'words') {
      const s = sheet_(T_W, H_W);
      (d.words || []).slice(0, 100).forEach(w => s.appendRow([new Date(), clip_(w.c, 20), clip_(w.w, 40), clip_(w.k, 40), clip_(w.how, 15), clip_(d.id, 12), '']));
      return json_({ ok: true });
    }
    if (d.type === 'progress') {
      const id = clip_(d.id, 12); if (!id) return json_({ ok: false });
      const s = sheet_(T_PR, H_PR), st = d.st || {};
      const data = chunks_(clip_(d.data, CHUNK * 5), 5);
      const row = [id, clip_(d.name, 30), clip_(d.avatar, 40), num_(d.lv), num_(d.xp), num_(d.coins), num_(d.wins), num_(d.games), num_(d.chainBest), new Date(), clip_(d.ver, 10),
        num_(d.wk), num_(d.wxp), num_(d.pwk), num_(d.pwxp), num_(st.chainGames), num_(st.rescueGames), num_(st.lightGames), num_(st.milGames), num_(st.jPlays), num_(st.sbGames), num_(st.onlineGames), num_(st.mixGames)].concat(data);
      const r = findRow_(s, 1, id);
      if (r) s.getRange(r, 1, 1, row.length).setValues([row]); else s.appendRow(row);
      return json_({ ok: true });
    }
    if (d.type === 'backup') {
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
  if (p.restore) {
    const s = ss_().getSheetByName(T_BK); if (!s) return json_({ ok: false, err: 'none' });
    const r = findRow_(s, 1, clip_(p.name, 30).trim()); if (!r) return json_({ ok: false, err: 'none' });
    const v = s.getRange(r, 1, 1, H_BK.length).getValues()[0];
    if (String(v[1]) !== String(p.h || '')) return json_({ ok: false, err: 'code' });
    return json_({ ok: true, at: v[2], data: v.slice(5).join('') });
  }
  if (p.board) {
    const wk = weekNow_(), s = ss_().getSheetByName(T_PR), cur = [], last = [];
    if (s && s.getLastRow() > 1) {
      s.getRange(2, 1, s.getLastRow() - 1, 15).getValues().forEach(r => {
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
    const seen = {};
    rows.forEach(r => {
      const c = String(r[1]), k = String(r[3]), id = String(r[5]), ok = String(r[6]).trim();
      if (!c || !k) return;
      const key = c + '|' + k;
      seen[key] = seen[key] || { c, k, ids: {}, yes: false, no: false };
      seen[key].ids[id] = 1;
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
