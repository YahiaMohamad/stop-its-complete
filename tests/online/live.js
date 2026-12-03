/* التحديث الحي: محاكي لبلجن CapacitorUpdater + رد GitHub */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8766/index.html';
let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const FAKE=`(()=>{const st=JSON.parse(localStorage.getItem('__cu')||'{"bundle":"builtin","list":[]}');const sv=()=>localStorage.setItem('__cu',JSON.stringify(st));window.__cuLog=window.__cuLog||[];
 const U={notifyAppReady:async()=>{__cuLog.push('ready')},current:async()=>({bundle:{id:st.bundle,version:st.bundle},native:'1.0.71'}),
  download:async({url,version})=>{__cuLog.push('dl:'+version);const id='b'+version;st.list.push(id);sv();return{id,version}},
  set:async({id})=>{__cuLog.push('set:'+id);if(!st.list.includes(id))throw new Error('no');st.bundle=id;sv();setTimeout(()=>location.reload(),50)}};
 window.Capacitor={isNativePlatform:()=>true,Plugins:{CapacitorUpdater:U}}})()`;
(async()=>{const b=await chromium.launch();try{
 const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 let nk='dev',tag='v9.9.9';
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google/,r=>r.abort());
 await p.route('**/api.github.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({tag_name:tag,assets:[{name:'stop-its-complete.apk',browser_download_url:'x'},{name:'web-'+nk+'.zip',browser_download_url:'https://example.com/web.zip'}]})}));
 await p.addInitScript(FAKE);await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,games:3,lastSeen:'2099-01-01'}))});
 nk='0a1b2c3d4e5f';
 await p.goto(URL);await p.waitForTimeout(6500);
 log((await p.evaluate(()=>__cuLog)).includes('ready'),'اللعبة بتقول للأداة إنها اشتغلت تمام (notifyAppReady)');
 log(!(await p.evaluate(()=>__cuLog)).some(x=>x.startsWith('dl:')),'مفتاح الجزء الأصلي مختلف ← مفيش تنزيل حي (محتاج APK)');
 await p.evaluate(()=>{localStorage.removeItem('sic_lu_at');localStorage.setItem('sic_nk_1.0.71','abcdef123456')});nk='abcdef123456';
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='settings';document.body.appendChild(b);b.click()});await p.waitForTimeout(300);
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='updchk';document.body.appendChild(b);b.click()});await p.waitForTimeout(1500);
 log(!(await p.evaluate(()=>__cuLog)).some(x=>x.startsWith('dl:'))&&/حدّث اللعبة/.test(await p.evaluate(()=>document.getElementById('updc').innerText)),'نفس المفتاح ← بيقول «متاح تحديث» ومبينزّلش غصب عن اللاعب');
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='liveget';document.body.appendChild(b);b.click()});await p.waitForTimeout(1500);
 log((await p.evaluate(()=>__cuLog)).includes('dl:9.9.9'),'دوس «حدّث اللعبة» ← التحديث نزل');
 log(/اقفل اللعبة وافتحها/.test(await p.evaluate(()=>document.getElementById('updc').innerText)),'بيقوله يقفل اللعبة ويفتحها');
 await p.reload();await p.waitForTimeout(4000);
 const cu=await p.evaluate(()=>JSON.parse(localStorage.getItem('__cu')));log(cu.bundle==='b9.9.9','أول ما اللعبة اتفتحت تاني اشتغلت على النسخة الجديدة');
 log(!(await p.evaluate(()=>localStorage.getItem('sic_lu_pend'))),'مفيش تحديث معلّق بعد التشغيل');
 if(errs.length)log(false,'أخطاء جافاسكريبت',errs.slice(0,3).join(' | '));
}catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
