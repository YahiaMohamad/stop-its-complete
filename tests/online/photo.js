/* اختبار الصورة الشخصية: لازم صورة كل لاعب تظهر عند التاني في الغرفة وأثناء الماتش والنتيجة و«لعبت معاهم» والأصدقاء
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/online/photo.js */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'fakepeer.js'),'utf8'),FF=fs.readFileSync(path.join(__dirname,'fakefirebase.js'),'utf8');
/* داتا Firestore الوهمية + قواعد الحماية بنفس منطق firestore.rules */
const FS={},LIS=[];
async function fbOp(p,o){if(o.op==='set'){const seg=o.path.split('/');
  if(seg[0]==='claims'){const ex=FS[o.path];if(ex&&ex.k!==o.data.k)return{err:'permission-denied'};FS[o.path]=o.data;return{ok:1}}
  if(seg[0]==='inbox'){const cl=FS['claims/'+o.data.from];if(!cl||cl.uid!==o.uid)return{err:'permission-denied'};FS[o.path]=o.data;const col=seg.slice(0,3).join('/');for(const l of LIS)if(l.col===col)l.page.evaluate(x=>window.__fbSnap&&window.__fbSnap(x),JSON.stringify({sid:l.sid,changes:[{type:'added',id:seg[3],path:o.path,data:o.data}]})).catch(()=>{});return{ok:1}}
  return{err:'permission-denied'}}
 if(o.op==='del'){const seg=o.path.split('/');const cl=FS['claims/'+seg[1]];if(!cl||cl.uid!==o.uid)return{err:'permission-denied'};delete FS[o.path];return{ok:1}}
 if(o.op==='listen'){const seg=o.col.split('/');const cl=FS['claims/'+seg[1]];if(!cl||cl.uid!==o.uid)return{err:'permission-denied'};LIS.push({page:p,col:o.col,sid:o.sid});const ch=Object.keys(FS).filter(k=>k.startsWith(o.col+'/')).map(k=>({type:'added',id:k.split('/').pop(),path:k,data:FS[k]}));if(ch.length)setTimeout(()=>p.evaluate(x=>window.__fbSnap&&window.__fbSnap(x),JSON.stringify({sid:o.sid,changes:ch})).catch(()=>{}),50);return{ok:1}}
 if(o.op==='unlisten'){const i=LIS.findIndex(l=>l.sid===o.sid&&l.page===p);if(i>=0)LIS.splice(i,1);return{ok:1}}return{err:'bad'}}
const MAIL=[];let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const players=[];
async function player(b,name,id,extra={}){const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&/fakepeer|Uncaught/.test(m.text()))p.errs.push(m.text())});
  await p.exposeFunction('__fpSend',s=>{for(const q of players)if(q!==p&&!q.isClosed())q.evaluate(x=>window.__fpRecv&&window.__fpRecv(x),s).catch(()=>{})});
  await p.route('**/script.google.com/**',async r=>{let d={};try{d=JSON.parse(r.request().postData()||'{}')}catch(e){}let j={ok:true};
    if(d.type==='mail'){MAIL.push({t:Date.now(),to:d.to,from:d.from,name:d.name,avatar:d.avatar,kind:d.kind,data:d.data})}
    else if(d.type==='inbox'){j={ok:true,msgs:MAIL.filter(m=>m.to===d.id&&m.t>(d.since||0)),now:Date.now()}}
    else if(d.type==='ai'||d.type==='judge'){j={ok:false}}
    await r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)})});
  await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic/,r=>r.abort());
  await p.exposeFunction('__fbOp',async s=>JSON.stringify(await fbOp(p,JSON.parse(s))));
  await p.addInitScript(FP);await p.addInitScript(FF);
  await p.addInitScript(([n,id,ex])=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify(Object.assign({name:n,id,welcomed:1,coins:3000,xp:900,tutSeen:1,set:{time:30,rounds:1,catMode:'random',rcount:3,cats:[]}},ex)))},[name,id,extra]);
  p.name=name;p.id=id;p.ctx=ctx;players.push(p);await p.goto(URL);await p.waitForTimeout(1800);return p}
const act=async(p,a,g)=>{await p.evaluate(([a,g])=>{const b=document.createElement('button');b.dataset.act=a;if(g!=null)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(350)};
const txt=p=>p.evaluate(()=>document.querySelector('main').innerText);
const yes=async p=>{const y=await p.$('.cover #ky');if(y){await y.click();await p.waitForTimeout(300);return true}return false};
const until=async(p,fn,ms=8000,arg)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await p.evaluate(fn,arg))return true}catch(e){}await p.waitForTimeout(200)}return false};
const st=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem('stop_its_complete_v2'))[k],k);
const RED='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';
const BLUE='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBwIAMCbHYQAAAABJRU5ErkJggg==';
/* صورة التاني ظاهرة؟ = فيه <img> جوه الشاشة مش صورتي أنا */
const other=(p,sel='main')=>p.evaluate(sel=>{const me=JSON.parse(localStorage.getItem('stop_its_complete_v2'));return[...document.querySelectorAll(sel+' img')].some(i=>i.src.startsWith('data:image')&&i.src!==me.photo&&i.src!==me.phs)},sel);
const mine=(p,sel='main')=>p.evaluate(sel=>{const me=JSON.parse(localStorage.getItem('stop_its_complete_v2'));return[...document.querySelectorAll(sel+' img')].some(i=>i.src===me.photo||i.src===me.phs)},sel);
(async()=>{const b=await chromium.launch();
 try{
  const A=await player(b,'أحمد','SC-AAAA11',{photo:RED}),B=await player(b,'بسمة','SC-BBBB22',{photo:BLUE});
  await A.waitForTimeout(2500);
  log(!!(await st(A,'phs'))&&!!(await st(B,'phs')),'الصورة المصغرة اتعملت عند الاتنين');
  await act(A,'friends');await act(A,'ftab','add');await A.fill('#fi',B.id);await act(A,'addfriend');
  await until(B,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).freq||[]).some(x=>x.id==='SC-AAAA11'),9000);
  await act(B,'friends');await act(B,'ftab','req');await act(B,'facc','SC-AAAA11');
  await until(A,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).fr||[]).some(x=>x.id==='SC-BBBB22'),9000);
  /* غرفة كلاسيك */
  await act(A,'home');await act(A,'setup','online');await act(A,'start');
  await act(B,'online');await B.fill('#jc','AAAA11');await act(B,'join');
  await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),8000);await A.waitForTimeout(800);
  log(await other(A),'الغرفة: أحمد شايف صورة بسمة');log(await other(B),'الغرفة: بسمة شايفة صورة أحمد');
  await act(A,'hoststart');
  for(let i=0;i<10;i++){for(const p of [A,B]){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{})}if(await A.$('#f')&&await B.$('#f'))break;await A.waitForTimeout(600)}
  await until(A,()=>!!document.querySelector('#f'),15000);await until(B,()=>!!document.querySelector('#f'),15000);
  log(await other(A,'body'),'أثناء الماتش: صورة بسمة عند أحمد');log(await other(B,'body'),'أثناء الماتش: صورة أحمد عند بسمة');
  const LA=await A.evaluate(()=>document.querySelector('#ph .mini').textContent);
  for(const p of [A,B]){const n=await p.evaluate(()=>document.querySelectorAll('#f input').length);for(let i=0;i<n;i++)await p.fill('#c'+i,LA+'ب'+i)}
  await A.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});
  const atEnd=p=>until(p,()=>/النتيجة|تصحيح|المجموع/.test(document.querySelector('main').innerText),25000);await atEnd(A);await atEnd(B);await A.waitForTimeout(800);
  log(await other(A),'النتيجة: صورة بسمة عند أحمد');log(await other(B),'النتيجة: صورة أحمد عند بسمة');
  log(await mine(A),'النتيجة: صورة أحمد عنده');
  await act(A,'next');await act(B,'crdy');await A.waitForTimeout(1500);
  for(const p of [A,B])if(await p.evaluate(()=>!!document.querySelector('#f')))await p.evaluate(()=>{const s=document.getElementById('stopb');if(s){s.disabled=false;s.click()}});
  await A.waitForTimeout(3000);
  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(800);
  /* لعبت معاهم + الأصدقاء */
  await act(A,'friends');await act(A,'ftab','recent');await A.waitForTimeout(400);
  log(await other(A),'«لعبت معاهم»: صورة بسمة عند أحمد');
  await act(A,'ftab','list');await A.waitForTimeout(400);log(await other(A),'الأصدقاء: صورة بسمة عند أحمد');
  /* بعد ما الماتش خلص، لاعب ميعرفش الصورة من الأصدقاء بس من السجل */
  log(await A.evaluate(()=>{const m=JSON.parse(localStorage.getItem('stop_its_complete_v2')).phm||{};return!!m['SC-BBBB22']}),'سجل الصور عند أحمد فيه بسمة');
  /* حزّر فزّر مع صاحبك */
  await act(A,'home');await act(B,'home');await A.waitForTimeout(500);
  await act(A,'fpick','wd');{const fr=await A.$('.cover [data-fi="0"]');if(fr)await fr.click()}
  if(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000)){await yes(B);await until(A,()=>__ev('NET.lobby.length>0'),9000);if(await A.$('[data-act=hoststart]'))await act(A,'hoststart')}
  const wdOk=p=>until(p,()=>!!document.querySelector('.wddb'),15000);await wdOk(A);await wdOk(B);await A.waitForTimeout(800);
  log(await other(A,'.wddb'),'حزّر فزّر: صورة بسمة عند أحمد');log(await other(B,'.wddb'),'حزّر فزّر: صورة أحمد عند بسمة');
  log(await mine(A,'.wddb'),'حزّر فزّر: صورة أحمد عنده هو كمان');
  await A.waitForTimeout(16000);
  log(Object.keys(FS).some(k=>k.startsWith('inbox/SC-WORDBOT/msgs/')&&FS[k].kind==='photo'&&FS[k].from==='SC-AAAA11'&&/^data:image/.test((FS[k].data||{}).ph||'')),'أحمد بعت صورته للمراجع عشان تظهر في الترتيب لكل الناس');
  /* لاعب غريب صورته جاية من ملف الصور العام (ph.json) */
  await A.evaluate(()=>localStorage.setItem('sic_phg',JSON.stringify({'SC-ZZZZ99':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='})));
  await A.reload();await A.waitForTimeout(1800);
  log(await A.evaluate(()=>{try{return String(window.__ev("phOf({id:'SC-ZZZZ99',avatar:'🦊'})")).startsWith('data:image')}catch(e){return 'err:'+e.message}})===true,'لاعب ملعبتش معاه: صورته بتيجي من ملف الصور العام');
  for(const p of players){if(p.errs.length)log(false,'أخطاء عند '+p.name,p.errs.slice(0,2).join(' | '))}
 }catch(e){log(false,'الاختبار وقع',e.message)}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
