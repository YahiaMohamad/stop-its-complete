/**
 * Stop! It's Complete — استلام الملاحظات + قاموس اللاعبين المشترك
 * 1) اعمل Google Sheet جديد  2) Extensions > Apps Script  3) الصق الكود ده واحفظ
 * 4) Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone > Deploy
 * 5) انسخ رابط الـ Web app (بيخلص بـ /exec) وابعته عشان يتحط في اللعبة (CLOUD_URL)
 *
 * الشيت هيعمل لوحده تبويبين: «الملاحظات» و«الكلمات».
 * في «الكلمات»: الكلمة بتتعتمد لوحدها لما لاعبين مختلفين (2 أو أكتر) يضيفوها،
 * وتقدر تكتب «نعم» في عمود «معتمدة» عشان تعتمدها فورًا أو «لا» عشان ترفضها.
 */
function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return s;
}
function clip_(v, n) { return String(v == null ? '' : v).slice(0, n); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.tryLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'feedback') {
      sheet_('الملاحظات', ['التاريخ', 'النوع', 'الملاحظة', 'الاسم', 'كود اللاعب', 'للتواصل', 'الشاشة', 'الإصدار', 'الجهاز'])
        .appendRow([new Date(), clip_(d.kind, 40), clip_(d.text, 1000), clip_(d.name, 30), clip_(d.id, 12), clip_(d.contact, 80), clip_(d.scr, 20), clip_(d.ver, 10), clip_(d.ua, 150)]);
    }
    if (d.type === 'words') {
      const s = sheet_('الكلمات', ['التاريخ', 'الخانة', 'الكلمة', 'المفتاح', 'الطريقة', 'كود اللاعب', 'معتمدة']);
      (d.words || []).slice(0, 100).forEach(w => s.appendRow([new Date(), clip_(w.c, 20), clip_(w.w, 40), clip_(w.k, 40), clip_(w.how, 15), clip_(d.id, 12), '']));
    }
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('الكلمات');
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
  return ContentService.createTextOutput(JSON.stringify({ words: out, at: new Date() })).setMimeType(ContentService.MimeType.JSON);
}
