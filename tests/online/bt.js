/* اختبار الأونلاين والأصدقاء بلاعبين حقيقيين (صفحتين منفصلتين) من غير أي حاجة من المستخدم.
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/online/run.js */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'fakepeer.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'fakebt.js'),'utf8'),FF=fs.readFileSync(path.join(__dirname,'fakefirebase.js'),'utf8');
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
const ev=(p,s)=>p.evaluate(x=>__ev(x),s);
(async()=>{const b=await chromium.launch();
 try{
  const H=await player(b,'هادي','SC-HHHH11'),C1=await player(b,'سلمى','SC-SSSS22'),C2=await player(b,'عمر','SC-OOOO33'),C3=await player(b,'نادر','SC-NNNN44'),C4=await player(b,'ليلى','SC-LLLL55'),C5=await player(b,'زياد','SC-ZZZZ66');
  /* 1) شاشة البلوتوث + 5 لاعبين كلاسيك */
  await act(H,'btgo');log(/بلوتوث/.test(await txt(H))&&!!await H.$('[data-act=bthost]'),'شاشة البلوتوث فتحت');
  await act(H,'btk','classic');await act(H,'btnum','5');await act(H,'bthost');
  log(await until(H,()=>/غرفة بلوتوث/.test(document.querySelector('main').innerText),6000),'المضيف فتح غرفة بلوتوث');
  for(const c of [C1,C2,C3,C4]){await act(c,'btgo');await act(c,'btjoin');
    const ok=await until(c,()=>!!document.querySelector('.btdev.host'),6000);
    await c.evaluate(()=>document.querySelector('.btdev.host').click());
    log(ok&&await until(c,()=>/إنت في الغرفة/.test(document.querySelector('main').innerText),8000),c.name+' لقى الغرفة ودخلها')}
  log(await until(H,()=>/\(5\/5\)/.test(document.querySelector('main').innerText),8000),'الأربعة ظهروا عند المضيف (5/5)');
  await act(C5,'btgo');await act(C5,'btjoin');await until(C5,()=>!!document.querySelector('.btdev.host'),6000);await C5.evaluate(()=>document.querySelector('.btdev.host').click());
  log(await until(C5,()=>/كملت/.test(document.body.innerText)||document.querySelector('main').innerText.includes('ادخل غرفة'),9000),'اللاعب السادس اترفض (الغرفة كملت)');
  await act(H,'hoststart');
  const all=[H,C1,C2,C3,C4];
  for(let i=0;i<12;i++){for(const p of all){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{})}let k=0;for(const p of all)if(await p.$('#f'))k++;if(k===5)break;await H.waitForTimeout(600)}
  let k=0;for(const p of all)if(await until(p,()=>!!document.querySelector('#f'),12000))k++;log(k===5,'الخمسة بدأوا الجولة كل واحد من موبايله',k+'/5');
  const Ls=[];for(const p of all)Ls.push(await p.evaluate(()=>(document.querySelector('#ph .mini')||{}).textContent));log(new Set(Ls).size===1,'نفس الحرف عند الكل',Ls.join(' '));
  await H.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});
  let e=0;for(const p of all)if(await until(p,()=>/النتيجة|تصحيح|المجموع/.test(document.querySelector('main').innerText),25000))e++;log(e===5,'الكل وصل للتصحيح بعد Stop',e+'/5');
  for(const p of all){await act(p,'leave');await p.waitForTimeout(200)}await H.waitForTimeout(800);
  /* 2) إكس أو بلوتوث لاعبين بس */
  await act(H,'btgo');await act(H,'btk','xo');log(await H.evaluate(()=>!!document.querySelector('[data-act=btnum][data-arg="3"][disabled]')),'إكس أو: اختيار أكتر من لاعبين مقفول');
  await act(H,'bthost');await until(H,()=>/غرفة بلوتوث/.test(document.querySelector('main').innerText),6000);
  await act(C1,'btgo');await act(C1,'btjoin');await until(C1,()=>!!document.querySelector('.btdev.host'),6000);await C1.evaluate(()=>document.querySelector('.btdev.host').click());
  await until(H,()=>/سلمى/.test(document.querySelector('main').innerText),8000);await act(H,'hoststart');
  log(await until(H,()=>document.querySelectorAll('.gxc').length>=9,8000)&&await until(C1,()=>document.querySelectorAll('.gxc').length>=9,8000),'إكس أو بالبلوتوث بدأ عند الاتنين');
  for(const p of [H,C1]){await act(p,'home');await yes(p)}await H.waitForTimeout(500);
  /* 2ب) شد الحبل بالبلوتوث */
  await act(H,'btgo');await act(H,'btk','tug');await act(H,'bthost');await until(H,()=>/غرفة بلوتوث/.test(document.querySelector('main').innerText),6000);
  await act(C1,'btgo');await act(C1,'btjoin');await until(C1,()=>!!document.querySelector('.btdev.host'),6000);await C1.evaluate(()=>document.querySelector('.btdev.host').click());
  await until(H,()=>/سلمى/.test(document.querySelector('main').innerText),8000);await act(H,'hoststart');
  log(await until(H,()=>!!document.getElementById('dui'),8000)&&await until(C1,()=>!!document.getElementById('dui'),8000),'شد الحبل بالبلوتوث بدأ عند الاتنين');
  await C1.evaluate(()=>__ev("(()=>{const q=DU.q;document.getElementById('dui').value=wordsFor(q.c,q.L)[0];document.getElementById('duf').requestSubmit()})()"));
  log(await until(H,()=>__ev('DU.pos<0&&DU.cnt[1]===1'),5000),'شدّة سلمى وصلت للمضيف');
  log(await until(C1,()=>__ev('DU.pos<0'),5000),'الحبل اتحرك عند سلمى كمان');
  for(const p of [H,C1]){await act(p,'home');await yes(p)}await H.waitForTimeout(500);
  /* 3) القواعد والشرح والمساعد */
  await act(H,'rules');const rt=await txt(H);log(/بلوتوث \(من غير نت\)/.test(rt)&&/منافس عشوائي/.test(rt)&&/كل إعداد بالتفصيل/.test(rt),'القواعد فيها البلوتوث والمنافس العشوائي والإعدادات');
  await act(H,'tut','settings');log(await H.evaluate(()=>document.querySelectorAll('[data-act=tutv]').length>=10),'شرح تفاعلي لكل إعداد');
  await act(H,'tut','bt');log(/البلوتوث/.test(await txt(H)),'الشرح التفاعلي للبلوتوث');
  await act(H,'help');await H.fill('#hq','ازاي العب بلوتوث من غير نت');await H.evaluate(()=>document.getElementById('hf').requestSubmit());await H.waitForTimeout(500);
  log(/اعمل غرفة/.test(await txt(H)),'المساعد بيشرح البلوتوث');
  for(const p of players)if(p.errs&&p.errs.length)log(false,'أخطاء جافاسكريبت عند '+p.name,p.errs.slice(0,3).join(' | '));
 }catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
