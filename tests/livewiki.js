/* تجربة حقيقية على ويكيبيديا (من سيرفر GitHub بس، الساندبوكس مقفول عليها): اللعبة نفسها بتجيب المعلومة والصورة.
   مبيوقّفش البناء لو ويكيبيديا وقعت، بس بيبيّن في اللوج مين جه بصورة ومين لأ */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{window.__fakePeer=function(){}});
await p.route('**/script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));
await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2500);await p.fill('#nm','قمر');await p.click('[data-act=create]');await p.waitForTimeout(600);
let ok=0,n=0;for(const [w,c] of [['ليتشي','fruit'],['عوامة','sweet'],['براونيز','sweet'],['موسى','animal'],['مانجو','fruit'],['بشملة','fruit'],['جوافة','fruit'],['رمان','fruit'],['تين','fruit'],['بطيخ','fruit'],['خيار','veg'],['بقدونس','veg'],['تونة','fish'],['يمام','bird'],['شوربة','food'],['نايكي','brand'],['أديداس','brand'],['عنب','fruit'],['فراولة','fruit'],['طماطم','veg'],['كمون','spice'],['حمام','bird'],['قطة','animal'],['بيانو','instrument']]){n++;
 const r=await p.evaluate(async([w,c])=>{const x=await __ev(`wordInfo(${JSON.stringify(w)},${JSON.stringify(c)})`);if(!x)return null;let load='-';if(x.img)try{const f=await fetch(x.img);load=f.status}catch(e){load='ERR '+e.message}return{t:__ev('wiPlain('+JSON.stringify(x.t)+')').slice(0,70),img:x.img,f:x.img?__ev('wiFile('+JSON.stringify(x.img)+')'):'',load}},[w,c]).catch(e=>({t:String(e)}));
 if(r&&r.load===200)ok++;console.log((r&&r.load===200?'✓':'✗'),w,'|',r&&r.f,'|',r&&r.load,'|',r&&r.t)}
console.log(`LIVE صور شغالة: ${ok} من ${n}`);await b.close()})();
