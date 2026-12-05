/* التحديث الحي الجديد: version.json + live.html من فرع live، والتشغيل من الكود اللي في أول الصفحة، والرجوع لوحده لو النسخة بايظة */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const ROOT=path.join(__dirname,'..','..');const WWW=path.join(ROOT,'www');
const base=fs.readFileSync(path.join(WWW,'index.html'),'utf8');
const mk=(ver,nk,extra='')=>base.replace("APPVER='1.0';","APPVER='"+ver+"';").replace("const NATIVEKEY='dev';","const NATIVEKEY='"+nk+"';").replace("var BV='1.0',NK='dev',L=localStorage","var BV='"+ver+"',NK='"+nk+"',L=localStorage").replace('</body>',extra+'</body>');
const apk=mk('1.0.1','testnk');
const tmp=fs.mkdtempSync('/tmp/lvt-');fs.writeFileSync(tmp+'/src.html',mk('9.9.9','testnk','<div id="livemark">new</div>'));
execSync(`python3 ${ROOT}/tools/mklive.py ${tmp}/src.html ${WWW}/words.js ${tmp}/out 9.9.9 testnk`);
const LIVE={v:fs.readFileSync(tmp+'/out/version.json','utf8'),h:fs.readFileSync(tmp+'/out/live.html','utf8')};
(async()=>{const b=await chromium.launch();try{
 const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let hits=0;
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google|api\.github|jsdelivr/,r=>r.abort());
 await p.route('**/raw.githubusercontent.com/**',r=>{hits++;const u=r.request().url();r.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'text/plain'},body:u.includes('version.json')?LIVE.v:LIVE.h})});
 await p.route('http://localhost:8766/index.html',r=>r.fulfill({status:200,contentType:'text/html',body:apk}));
 await p.addInitScript(()=>{window.__fakePeer=1});await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,games:3,lastSeen:'2099-01-01'}))});
 await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(3500);
 const act=async a=>{await p.evaluate(a=>{const b=document.createElement('button');b.dataset.act=a;document.body.appendChild(b);b.click();b.remove()},a);await p.waitForTimeout(1200)};
 await act('settings');await act('updchk');
 log(/حدّث اللعبة/.test(await p.evaluate(()=>document.getElementById('updc').innerText)),'«شيك» بيلاقي التحديث ومبينزّلش غصب عن اللاعب');
 await act('liveget');await p.waitForTimeout(1500);
 log(/اقفل اللعبة وافتحها/.test(await p.evaluate(()=>document.getElementById('updc').innerText)),'«حدّث اللعبة» نزّل التحديث وبيقوله يقفل ويفتح');
 log(await p.evaluate(()=>(localStorage.getItem('sic_live_html')||'').length)>100000,'النسخة اتخزنت على الموبايل');
 await p.reload();await p.waitForTimeout(4000);
 log(await p.evaluate(()=>!!document.getElementById('livemark')&&window.__LIVE==='9.9.9'),'أول ما اتفتحت تاني اشتغلت النسخة الجديدة');
 log(await p.evaluate(()=>!!document.querySelector('#app')&&document.querySelector('#app').children.length>0&&!document.querySelectorAll('script[src*="words.js"]').length),'اللعبة شغالة عادي والقاموس من النسخة الجديدة');
 log(await p.evaluate(()=>localStorage.getItem('sic_live_try'))==='0','النسخة الجديدة اتعلّمت إنها سليمة');
 /* نسخة بايظة: لازم ترجع للأصلية لوحدها */
 await p.evaluate(()=>{localStorage.setItem('sic_live_html','<!DOCTYPE html><html><head></head><body><script>throw new Error("broken")<\/script></body></html>'.padEnd(6000,' '));localStorage.setItem('sic_live',JSON.stringify({v:'9.9.10',nk:'testnk'}));localStorage.setItem('sic_live_try','0')});
 for(let i=0;i<3;i++){await p.reload();await p.waitForTimeout(3200)}
 log(await p.evaluate(()=>!window.__LIVE&&document.querySelector('#app').children.length>0&&localStorage.getItem('sic_live_bad')==='9.9.10'),'النسخة البايظة اتشالت لوحدها والأصلية رجعت تشتغل');
 /* بصمة مختلفة = محتاج APK */
 LIVE.v=JSON.stringify(Object.assign(JSON.parse(LIVE.v),{nk:'other',v:'9.9.11'}));await p.evaluate(()=>localStorage.removeItem('sic_lu_at'));await act('settings');await act('updchk');
 log(/حمّل التحديث/.test(await p.evaluate(()=>document.getElementById('updc').innerText)),'لو جزء الموبايل اتغير بيقول نزّل النسخة كاملة');
 const real=errs.filter(e=>!/broken/.test(e));if(real.length)log(false,'أخطاء جافاسكريبت',real.slice(0,3).join(' | '));
}catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
