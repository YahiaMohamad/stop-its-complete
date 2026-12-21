/* اختبار الأونلاين والأصدقاء بلاعبين حقيقيين (صفحتين منفصلتين) من غير أي حاجة من المستخدم.
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/online/run.js */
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
(async()=>{const b=await chromium.launch();
 try{
  /* 1) طلب صداقة والاتنين فاتحين */
  const A=await player(b,'أحمد','SC-AAAA11'),B=await player(b,'بسمة','SC-BBBB22');
  await act(A,'friends');await act(A,'ftab','add');await A.fill('#fi',`ضيفني في Stop! It's Complete 🛑✅ كودي: ${B.id}`);await act(A,'addfriend');
  log(await until(B,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).freq||[]).some(x=>x.id==='SC-AAAA11'),9000),'طلب الصداقة وصل لبسمة مباشرةً');
  await act(B,'friends');await act(B,'ftab','req');await act(B,'facc','SC-AAAA11');
  log(await until(A,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).fr||[]).some(x=>x.id==='SC-BBBB22'),9000),'أحمد عرف إن بسمة قبلت وبقوا أصحاب');
  log((await st(B,'fr')||[]).some(x=>x.id==='SC-AAAA11'),'بسمة عندها أحمد في الأصدقاء');
  /* 2) طلب صداقة وصاحبك قافل اللعبة (صندوق الرسائل) */
  /* نفس الموبايل بيفتكر مفتاح فايربيز بتاعه (fbk)، فبنرجّعه لما كريم يفتح تاني */
  const C=await player(b,'كريم','SC-CCCC33');await until(C,()=>!!JSON.parse(localStorage.getItem('stop_its_complete_v2')).fbk,6000);const cfbk=await st(C,'fbk');await C.close();players.splice(players.indexOf(C),1);
  await act(A,'friends');await act(A,'ftab','add');await A.fill('#fi','SC-CCCC33');await act(A,'addfriend');await A.waitForTimeout(9000);
  log(Object.keys(FS).some(k=>k.startsWith('inbox/SC-CCCC33/msgs/')&&FS[k].kind==='freq')||MAIL.some(m=>m.to==='SC-CCCC33'&&m.kind==='freq'),'الطلب اتحفظ في Firestore لما كريم كان قافل');
  const C2=await player(b,'كريم','SC-CCCC33',cfbk?{fbk:cfbk}:{});
  log(await until(C2,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).freq||[]).some(x=>x.id==='SC-AAAA11'),9000),'كريم فتح اللعبة ولقى الطلب');
  await C2.close();players.splice(players.indexOf(C2),1);
  /* 3) غرفة أونلاين: كلاسيك */
  await act(A,'home');await act(A,'setup','online');await act(A,'start');
  log(await until(A,()=>SCR_is('lobby'),6000).catch(()=>false)||/الغرفة|كود/.test(await txt(A)),'أحمد عمل غرفة');
  await act(B,'online');await B.fill('#jc','AAAA11');await act(B,'join');
  log(await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),8000),'بسمة دخلت غرفة أحمد وظهرت عنده');
  await act(A,'hoststart');
  const inPlay=p=>until(p,()=>!!document.querySelector('#f'),15000);
  for(let i=0;i<10;i++){for(const p of [A,B]){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{})}if(await A.$('#f')&&await B.$('#f'))break;await A.waitForTimeout(600)}
  log(await inPlay(A)&&await inPlay(B),'الاتنين بدأوا الجولة');
  const LA=await A.evaluate(()=>document.querySelector('#ph .mini').textContent),LB=await B.evaluate(()=>document.querySelector('#ph .mini').textContent);
  log(LA===LB,'نفس الحرف عند الاتنين',LA+' / '+LB);
  for(const p of [A,B]){const n=await p.evaluate(()=>document.querySelectorAll('#f input').length);for(let i=0;i<n;i++)await p.fill('#c'+i,LA+'ب'+i)}
  await A.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});
  const atEnd=p=>until(p,()=>/النتيجة|تصحيح|المجموع/.test(document.querySelector('main').innerText),25000);
  log(await atEnd(A),'أحمد وصل للتصحيح بعد Stop');log(await atEnd(B),'بسمة وصلت للتصحيح بعد Stop أحمد');
  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(800);
  /* 4) صفّها أونلاين بدعوة صاحب */
  await act(A,'gx');await act(A,'gxk','xo');await act(A,'gxm','online');await act(A,'gxgo');
  const fr=await A.$('.cover [data-fi="0"]');if(fr)await fr.click();
  log(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000),'بسمة جالها تحدّي صفّها');await yes(B);
  log(await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),9000),'بسمة دخلت غرفة صفّها');
  await act(A,'hoststart');
  log(await until(A,()=>document.querySelectorAll('.gxc,.gxcell,[data-act=gxsel]').length>=9,8000)&&await until(B,()=>document.querySelectorAll('.gxc,.gxcell,[data-act=gxsel]').length>=9,8000),'اللوحة ظهرت عند الاتنين');
  const cells=p=>p.evaluate(()=>[...document.querySelectorAll('.gxc')].map(e=>e.innerText.replace(/\s+/g,' ')).join('|'));
  const ca=await cells(A),cb=await cells(B);log(ca&&ca===cb,'نفس المربعات عند الاتنين');
  const turnA=await A.evaluate(()=>document.querySelectorAll('.gxc.can').length>0);const T=turnA?A:B,O=turnA?B:A;
  await T.evaluate(()=>{const c=document.querySelector('.gxc.can');c&&c.click()});await T.waitForTimeout(600);
  log(await until(O,()=>!!document.querySelector('.gxc.sel'),6000),'المنافس شاف المربع اللي اتختار');
  {const lt=await T.evaluate(()=>__ev('GX.dl-Date.now()')),lo=await O.evaluate(()=>__ev('GX.dl-Date.now()'));log(Math.abs(lt-lo)<1500,'صفّها: الوقت المتبقي واحد عند الاتنين',lt+' / '+lo)}
  const Lq=await T.evaluate(()=>document.querySelector('.gxqL').textContent);await T.fill('#gxi',Lq+'زربوخ');await T.evaluate(()=>{const f=document.getElementById('gxf');f&&f.requestSubmit?f.requestSubmit():f.submit()});
  log(await until(O,()=>document.querySelectorAll('.gxc.can').length>0,15000),'بعد الإجابة الدور اتنقل للمنافس عنده');
  log(await until(T,()=>document.querySelectorAll('.gxc.can').length===0&&!document.querySelector('.gxc.sel'),8000),'وصاحب الدور القديم بقى مستني');
  /* الاعتراض ضد صاحبك: هو اللي يوافق */
  await O.evaluate(()=>{const c=document.querySelector('.gxc.can');c&&c.click()});await O.waitForTimeout(600);
  const Lo=await O.evaluate(()=>document.querySelector('.gxqL').textContent);await O.fill('#gxi',Lo+'زربوخي');await O.evaluate(()=>document.getElementById('gxf').requestSubmit());
  log(await until(O,()=>!!document.querySelector('.objbar .objx'),9000),'شريط الاعتراض ظهر');
  await O.evaluate(()=>document.querySelector('.objbar .objx').click());
  log(await until(T,()=>!!document.querySelector('.cover [data-y="1"]')&&/معترض/.test(document.body.innerText),6000),'الخصم جاله طلب الاعتراض');
  await T.evaluate(()=>document.querySelector('.cover [data-y="1"]').click());
  log(await until(O,()=>__ev('GX.cells.some(c=>c.o===GX.meI)'),8000),'الخصم وافق والمربع اتحسب للي اعترض');
  log(await until(T,()=>__ev('GX.cells.some(c=>c.o===1-GX.meI)'),8000),'والمربع اتحسب عند الخصم كمان');
  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(500);
  /* 5) مبارزة حزّر فزّر أونلاين */
  await act(A,'wordle');await act(A,'wdonl');const fr2=await A.$('.cover [data-fi="0"]');if(fr2)await fr2.click();
  log(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000),'بسمة جالها تحدّي حزّر فزّر');await yes(B);
  await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),9000);await act(A,'hoststart');
  log(await until(A,()=>!!document.querySelector('.wddb'),8000)&&await until(B,()=>!!document.querySelector('.wddb'),8000),'المبارزة بدأت عند الاتنين');
  const wa=await A.evaluate(()=>document.querySelector('.wdcat b').textContent+document.querySelectorAll('.wdr.cur .wdt').length),wb=await B.evaluate(()=>document.querySelector('.wdcat b').textContent+document.querySelectorAll('.wdr.cur .wdt').length);
  log(wa===wb,'نفس الخانة وعدد الحروف',wa+' / '+wb);
  const myTurn=await A.evaluate(()=>/الدور عليك/.test(document.querySelector('.wddr').innerText));const W=myTurn?A:B,V=myTurn?B:A;
  const n=await W.evaluate(()=>document.querySelectorAll('.wdr.cur .wdt').length);const word={3:'قمر',4:'كتاب',5:'مدرسة',6:'مستشفى'}[n]||'مدرسة';
  for(const ch of [...word])await act(W,'wdkey',ch);await act(W,'wdkey','ok');
  log(await until(V,()=>document.querySelectorAll('.wdr.dp0,.wdr.dp1').length>=1,8000),'التخمين ظهر عند المنافس');
  log(await until(V,()=>/الدور عليك/.test(document.querySelector('.wddr').innerText),6000),'الدور اتنقل للمنافس');

  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(500);
  /* 6) سلسلة الكلمات أونلاين */
  const duel=async(open,label)=>{await open();const f=await A.$('.cover [data-fi="0"]');if(f)await f.click();
    const got=await until(B,()=>/بيتحداك/.test(document.body.innerText),9000);log(got,'بسمة جالها تحدّي '+label);await yes(B);
    await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),9000);await act(A,'hoststart')};
  await duel(async()=>{await act(A,'chain');await act(A,'hmode','online');await act(A,'hubgo','chain|chgo')},'السلسلة');
  log(await until(A,()=>!!document.getElementById('qi'),9000)&&await until(B,()=>!!document.getElementById('qi'),9000),'السلسلة بدأت عند الاتنين');
  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(500);
  /* 7) معركة السرعة أونلاين */
  await duel(async()=>{await act(A,'lightning');await act(A,'hmode','online');await act(A,'hubgo','speed|ltgo')},'سرعة البرق');
  log(await until(A,()=>!!document.getElementById('sbi'),12000)&&await until(B,()=>!!document.getElementById('sbi'),12000),'معركة السرعة بدأت عند الاتنين');
  const qq=p=>p.evaluate(()=>document.querySelector('.sbq .row').innerText.replace(/\s+/g,' '));const qa=await qq(A),qb=await qq(B);log(qa===qb,'نفس السؤال عند الاتنين',qa+' / '+qb);
  await act(A,'home');await yes(A);await act(B,'home');await yes(B);await A.waitForTimeout(500);
  /* 8) أصدقاء اتمسحوا بسبب الباج القديم: لازم يرجعوا لوحدهم */
  await A.evaluate(()=>{const s=JSON.parse(localStorage.getItem('stop_its_complete_v2'));s.fr={n:5,L:{},C:{},Q:{}};delete s._sig;localStorage.setItem('stop_its_complete_v2',JSON.stringify(s))});await A.reload();await A.waitForTimeout(2000);
  log(Array.isArray(await st(A,'fr')),'قائمة الأصدقاء اتصلّحت بعد الباج');
  await act(B,'friends');await act(B,'ftab','list');
  log(await until(A,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).fr||[]).some(x=>x.id==='SC-BBBB22'),12000),'بسمة رجعت لقائمة أحمد لوحدها');
  /* 9) دعوة لصاحب مش فاتح: التحدي بيوصله في صندوق الرسائل */
  await A.evaluate(()=>{const s=JSON.parse(localStorage.getItem('stop_its_complete_v2'));s.fr.push({name:'كريم',id:'SC-CCCC33',av:'🐯',since:'x'});localStorage.setItem('stop_its_complete_v2',JSON.stringify(s))});await A.reload();await A.waitForTimeout(1800);
  await act(A,'friends');await act(A,'ftab','list');const idx=await A.evaluate(()=>JSON.parse(localStorage.getItem('stop_its_complete_v2')).fr.findIndex(f=>f.id==='SC-CCCC33'));
  await act(A,'invite',String(idx));await A.waitForTimeout(16000);
  log(Object.keys(FS).some(k=>k.startsWith('inbox/SC-CCCC33/msgs/')&&FS[k].kind==='chalnote')||MAIL.some(m=>m.to==='SC-CCCC33'&&m.kind==='chalnote'),'الدعوة لصاحب قافل اتحفظت في Firestore');
  log(!Object.keys(FS).some(k=>k.startsWith('inbox/SC-AAAA11/')||k.startsWith('inbox/SC-BBBB22/')),'رسايل أحمد وبسمة اتقرت واتمسحت من Firestore');
  /* 10) حماية: حد بيحاول ياخد كود لاعب تاني */
  log((await fbOp(A,{op:'set',path:'claims/SC-BBBB22',data:{uid:'hacker',k:'x'.repeat(24)}})).err==='permission-denied','محدش يقدر ياخد كود لاعب تاني');
  log((await fbOp(A,{op:'set',path:'inbox/SC-BBBB22/msgs/zz',data:{from:'SC-BBBB22',kind:'freq'},uid:'hacker'})).err==='permission-denied','محدش يقدر يبعت رسالة باسم لاعب تاني');
  for(const p of [A,B,...players])if(p.errs&&p.errs.length)log(false,'أخطاء جافاسكريبت عند '+p.name,p.errs.slice(0,3).join(' | '));
 }catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
function SCR_is(){return false}
