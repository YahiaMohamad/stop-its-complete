/* اختبار توقيف الجيم أونلاين: التوقيف بيوصل للخصم، والوقت بيقف عند الاتنين، والانسحاب بعد 45 ثانية */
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
  const A=await player(b,'أحمد','SC-AAAA11'),B=await player(b,'بسمة','SC-BBBB22');
  /* أوفلاين: التوقيف بيوقف الساعة */
  await A.evaluate(()=>__ev("P.set.omode='classic';P.set.time=60;P.set.rounds=1;save()"));
  /* أونلاين: غرفة بكود */
  await act(A,'setup','online');await act(A,'start');
  const code=await A.evaluate(()=>__ev('P.id.slice(3)'));await act(B,'online');await B.fill('#jc',code);await act(B,'join');
  log(await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),9000),'بسمة دخلت غرفة أحمد');await act(A,'hoststart');
  for(let i=0;i<14;i++){for(const p of [A,B]){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{})}if(await A.$('#f')&&await B.$('#f'))break;await A.waitForTimeout(600)}
  log(!!(await A.$('#f'))&&!!(await B.$('#f')),'الماتش بدأ عند الاتنين');
  log(await until(A,()=>{const b=document.querySelector('#pzb');return b&&!b.hidden},4000),'زرار ⏸ ظاهر في الجيم');
  const clk=p=>p.evaluate(()=>(document.querySelector('#clk')||{}).textContent);
  await A.click('#pzb');
  log(await until(B,()=>/أحمد وقّف الجيم/.test((document.querySelector('.cover.pzc')||{}).innerText||''),5000),'بسمة جالها «أحمد وقّف الجيم»');
  log(await A.evaluate(()=>/الجيم متوقف/.test(document.querySelector('.cover.pzc').innerText)),'أحمد شايف صفحة الجيم متوقف');
  const a1=await clk(A),b1=await clk(B);await A.waitForTimeout(3000);const a2=await clk(A),b2=await clk(B);
  log(a1===a2&&b1===b2,'الوقت واقف عند الاتنين',a1+'→'+a2+' / '+b1+'→'+b2);
  log(await B.evaluate(()=>!document.querySelector('[data-pz=quit]')),'بسمة متقدرش تنسحب على طول');
  await B.evaluate(()=>__ev("PZWAIT=2"));await B.waitForTimeout(2600);
  log(await B.evaluate(()=>!!document.querySelector('[data-pz=quit]')),'بعد 45 ثانية زرار الانسحاب ظهر لبسمة');
  await A.click('[data-pz=go]');
  log(await until(B,()=>!document.querySelector('.cover.pzc'),5000),'أحمد كمّل فالتوقيف اتشال عند بسمة');
  await A.waitForTimeout(2200);const a3=await clk(A),b3=await clk(B);log(+a3<+a2&&+b3<+b2,'الوقت رجع يمشي',a3+' / '+b3);
  /* توقيف تاني، وبسمة تنسحب */
  await A.click('#pzb');await until(B,()=>!!document.querySelector('.cover.pzc'),5000);
  await B.waitForTimeout(2600);await B.click('[data-pz=quit]');await yes(B);
  log(await until(B,()=>__ev("SCR==='home'"),5000),'بسمة انسحبت ورجعت للرئيسية');
  log(await until(A,()=>!document.querySelector('.cover.pzc')||!!document.querySelector('.cover.pzc .pzgone'),8000),'أحمد عرف إن بسمة خرجت (والجيم فاضل واقف لحد ما يدوس كمّل)');
  log((await B.evaluate(()=>__ev('P.losses')))===0,'الانسحاب متحسبش خسارة');
  for(const p of players){if(p.errs.length)log(false,'أخطاء عند '+p.name,p.errs.slice(0,2).join(' | '))}
 }catch(e){log(false,'الاختبار وقع',e.message)}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
