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
const noBotHint=async(p,lbl)=>{const t=await p.evaluate(()=>document.body.innerText);log(!/🤖|كمبيوتر|بوت/.test(t),'مفيش أي أثر إن المنافس كمبيوتر ('+lbl+')',(t.match(/.{0,20}(🤖|كمبيوتر|بوت).{0,20}/)||[''])[0])};
(async()=>{const b=await chromium.launch();
 try{
  const A=await player(b,'أحمد','SC-AAAA11');
  /* 1) مفيش حد بيدوّر: منافس من اللعبة */
  const names=new Set();
  for(const [kind,ready,lbl] of [
    ['classic',()=>!!document.querySelector('#f')||!!document.querySelector('.w3'),'كلاسيك'],
    ['xo',()=>document.querySelectorAll('.gxc').length>=9,'إكس أو'],
    ['bingo',()=>document.querySelectorAll('.gxc').length>=16,'بينجو'],
    ['wd',()=>!!document.querySelector('.wddb'),'حزّر فزّر'],
    ['chain',()=>!!document.getElementById('qi'),'السلسلة'],
    ['speed',()=>!!document.getElementById('sbi'),'معركة السرعة'],
    ['rescue',()=>!!document.getElementById('sbi'),'أنقذه'],
    ['mix',()=>!!document.getElementById('sbi'),'منوّعات سريعة'],
    ['one',()=>!!document.getElementById('sbi'),'ماراثون الخانة'],
    ['oneb',()=>!!document.querySelector('#f')||!!document.querySelector('.w3'),'لوحة الماراثون'],
    ['rmix',()=>!!document.querySelector('#f')||!!document.querySelector('.w3'),'مود عشوائي'],
    ['auction',()=>__ev("!!(DU&&DU.g==='auction'&&DU.q)"),'المزاد'],
    ['tug',()=>__ev("!!(DU&&DU.g==='tug')"),'شد الحبل'],
    ['uniq',()=>!!document.querySelector('#f')||!!document.querySelector('.w3'),'دماغ تانية']].filter(x=>!process.env.KINDS||process.env.KINDS.split(',').includes(x[0]))){
    await A.evaluate(k=>__ev(`rmOpen('${k}')`),kind);
    log(await until(A,()=>!!document.querySelector('.cover.rmx .rmreel'),3000),'أنيميشن البحث ظهر ('+lbl+')');
    log(await until(A,()=>document.querySelector('.cover.rmx.found'),14000),'لقى منافس ('+lbl+')');
    const nm=await A.evaluate(()=>{const e=document.querySelector('.rmx .rmon');return e?e.textContent:''});names.add(nm);
    log(await until(A,ready,15000),'اللعبة بدأت ('+lbl+') ضد «'+nm+'»');
    await A.waitForTimeout(600);await noBotHint(A,lbl);
    if(kind==='xo'){ /* استنى المنافس يلعب دوره */
      const ok=await until(A,()=>__ev(`(()=>{if(!GX)return false;if(GX.turn===GX.meI&&GX.phase==='pick'){const c=document.querySelector('.gxc.can');c&&c.click();return false}if(GX.turn===GX.meI&&GX.phase==='ans'){gxResolve(false,'',false);return false}return GX.cells.some(c=>c.o===1)||GX.cells.some(c=>(c.f||0)>1)})()`),60000);
      log(ok,'المنافس اختار مربع وجاوب في إكس أو')}
    if(kind==='wd'){const ok=await until(A,()=>__ev(`(()=>{if(!WD)return false;if(WD.rows.some(r=>r.p===1))return true;if(WD.turn===WDD.meI&&!WD.done){WD.cur=WD.ans.map((x,i)=>i?x:'ث');wdSubmit();return false}return false})()`),40000);log(ok,'المنافس خمّن في حزّر فزّر')}
    if(kind==='speed'){log(await until(A,()=>__ev('SB&&SB.scores&&SB.scores[1]>0'),200000),'المنافس جاوب في معركة السرعة')}
    if(kind==='classic'){await until(A,()=>{const w=document.querySelector('.w3.spinning');if(w)w.click();return !!document.querySelector('#f')},15000);
      log(await until(A,()=>/^[1-9]/.test((document.querySelector('[id^=op]')||{}).textContent||''),90000),'المنافس بيكتب (العداد بيزيد)');
      await A.evaluate(()=>{const s=document.getElementById('stopb');if(s){s.disabled=false;s.click()}});
      log(await until(A,()=>/النتيجة|تصحيح|المجموع/.test(document.querySelector('main').innerText),30000),'وصلنا للتصحيح بإجابات المنافس');
      log(await A.evaluate(()=>__ev('G&&G.ans[G.r]&&G.players.length===2&&!G.players[1].bot&&Object.keys(G.ans[G.r][1]||{}).length>0')),'المنافس لاعب أونلاين عادي في بيانات الماتش')}
    if(kind==='chain'){await A.evaluate(()=>0);}
    if(kind==='rmix'){await until(A,()=>{const w=document.querySelector('.w3.spinning');if(w)w.click();return !!document.querySelector('#f')},15000);
      log(await A.evaluate(()=>__ev('!!G.mix&&!!G.mix[G.r]&&new Set(Object.values(G.mix[G.r])).size>1')),'كل خانة بحرف مختلف في المود العشوائي');
      log(await until(A,()=>/^[1-9]/.test((document.querySelector('[id^=op]')||{}).textContent||'')||__ev('!!(G&&(G.r>0||(G.ans[G.r]&&Object.keys(G.ans[G.r][1]||{}).length)||G.stopBy===1))')||/النتيجة|تصحيح|المجموع/.test(document.querySelector('main').innerText),150000),'المنافس بيكتب في المود العشوائي')}
    if(kind==='auction'){const ok=await until(A,()=>__ev(`(()=>{if(!DU||DU.g!=='auction')return false;window.__bb=window.__bb||DU.by===1||DU.doer===1||DU.sc[1]>0;if(DU.phase==='bid'&&DU.turn===0){if(DU.bid<1)duAct({k:'bid',n:DU.bid+1});else duAct({k:'pass'})}else if(DU.phase==='do'&&DU.doer===0)duAct({k:'give'});return window.__bb&&DU.r>=2||DU.r>=4||!!DU.over})()`),120000);
      if(!ok)console.log(await A.evaluate(()=>__ev("JSON.stringify({ph:DU.phase,turn:DU.turn,bid:DU.bid,r:DU.r,q:DU.q,doer:DU.doer,by:DU.by,sc:DU.sc,bb:window.__bb})")));      log(ok,'المنافس زايد وكمّل في المزاد');log(await A.evaluate(()=>__ev("DU.sc[0]+DU.sc[1]>0")),'النقط بتتحسب في المزاد')}
    if(kind==='tug'){log(await until(A,()=>__ev('DU&&DU.cnt[1]>0'),60000),'المنافس بيشد الحبل');
      await A.evaluate(()=>__ev("const q=DU.q;const w=wordsFor(q.c,q.L)[0];document.getElementById('dui').value=w;document.getElementById('duf').requestSubmit()"));await A.waitForTimeout(500);
      log(await A.evaluate(()=>__ev('DU.cnt[0]>=1')),'إجابتي شدّت الحبل')}
    await A.evaluate(()=>__ev('leave()'));await yes(A);await A.waitForTimeout(400);
  }
  log(names.size>=6,'أسامي مختلفة كل مرة',[...names].join(' · '));
  const sample=await A.evaluate(()=>__ev("Array.from({length:30},()=>fakeOpp()).map(o=>o.name+' (م'+o.lv+')')"));console.log('   عينة أسامي: '+sample.join(' · '));
  log(await A.evaluate(()=>__ev('Array.from({length:300},()=>fakeOpp()).every(o=>!/[a-zA-Z]/.test(o.name)&&[...o.name].length<=16&&avOk(o.avatar))')),'كل الأسامي عربي ومقاسها مظبوط والأفاتار سليم');
  log((await st(A,'fr')||[]).length===0,'المنافس العشوائي مش بيتضاف للأصدقاء لوحده');
  const rec=await st(A,'recent')||[];log(rec.length>=6&&rec.length<=10,'المنافسين بيظهروا في «لعبت معاهم» (آخر 10 بس)',String(rec.length));
  await act(A,'friends');await act(A,'ftab','recent');await A.evaluate(()=>document.querySelector('.rcav').click());await A.waitForTimeout(400);
  log(await A.evaluate(()=>{const c=document.querySelector('.cover.pinf');return !!c&&/المستوى/.test(c.innerText)&&/ماتش/.test(c.innerText)&&!!c.querySelector('[data-pf=add]')}),'الضغط على المنافس بيفتح بياناته وزرار طلب صداقة');
  await A.evaluate(()=>document.querySelector('.cover.pinf [data-pf=add]').click());await A.waitForTimeout(800);
  log((await st(A,'fout')||[]).length===1,'طلب الصداقة اتبعت عادي');await act(A,'home');
  /* 2) لاعبين حقيقيين بيدوّروا في نفس اللحظة */
  const B=await player(b,'بسمة','SC-BBBB22');
  await A.evaluate(()=>__ev("rmOpen('xo')"));await A.waitForTimeout(700);await B.evaluate(()=>__ev("rmOpen('xo')"));
  log(await until(B,()=>{const e=document.querySelector('.rmx.found .rmon');return e&&e.textContent==='أحمد'},12000),'بسمة لقت أحمد (لاعب حقيقي)');
  log(await until(A,()=>{const e=document.querySelector('.rmx.found .rmon');return e&&e.textContent==='بسمة'},12000),'أحمد لقى بسمة');
  log(await until(A,()=>document.querySelectorAll('.gxc').length>=9,12000)&&await until(B,()=>document.querySelectorAll('.gxc').length>=9,12000),'الماتش الحقيقي بدأ عند الاتنين');
  const cells=p=>p.evaluate(()=>[...document.querySelectorAll('.gxc')].map(e=>e.innerText.replace(/\s+/g,' ')).join('|'));
  log((await cells(A))===(await cells(B)),'نفس اللوحة عند الاتنين');
  log(await A.evaluate(()=>__ev("!GX.players[1].bot&&GX.players[1].name==='بسمة'")),'منافس أحمد هي بسمة فعلًا');
  /* 3) مزاد حقيقي بين لاعبين */
  await A.evaluate(()=>__ev("leave()"));await yes(A);await B.evaluate(()=>__ev("leave()"));await yes(B);await A.waitForTimeout(500);
  await A.evaluate(()=>__ev("rmOpen('auction')"));await A.waitForTimeout(700);await B.evaluate(()=>__ev("rmOpen('auction')"));
  log(await until(A,()=>__ev("!!(DU&&DU.q)"),20000)&&await until(B,()=>__ev("!!(DU&&DU.q)"),20000),'المزاد الحقيقي بدأ عند الاتنين');
  const host=await A.evaluate(()=>__ev('DU.host'))?A:B,cl=host===A?B:A;
  log((await host.evaluate(()=>__ev('DU.q.c+DU.q.L')))===(await cl.evaluate(()=>__ev('DU.q.c+DU.q.L'))),'نفس السؤال عند الاتنين');
  const turnP=async()=>(await host.evaluate(()=>__ev('DU.turn')))===0?host:cl;
  let tp=await turnP();await act(tp,'dubid','2');await host.waitForTimeout(600);
  log(await until(host,()=>__ev('DU.bid===2'),4000)&&await until(cl,()=>__ev('DU.bid===2'),4000),'المزايدة وصلت للاتنين');
  tp=await turnP();await act(tp,'dupass');
  log(await until(host,()=>__ev("DU.phase==='do'"),4000)&&await until(cl,()=>__ev("DU.phase==='do'"),4000),'اللي زايد بقى عليه يكتب');
  const doer=(await host.evaluate(()=>__ev('DU.doer')))===0?host:cl;
  const other=doer===host?cl:host;
  {const rd=p=>p.evaluate(()=>{const e=document.getElementById('dut');return e?+e.textContent:-1});const a1=await rd(doer),b1=await rd(other);await doer.waitForTimeout(2600);const a2=await rd(doer),b2=await rd(other);
   console.log('timer doer',a1,a2,'other',b1,b2,'scr',await doer.evaluate(()=>document.body.dataset.scr),await other.evaluate(()=>document.body.dataset.scr));
   log(a1>0&&a2<a1,'عدّاد الوقت شغال عند اللي بيكتب');log(b1>0&&b2<b1,'عدّاد الوقت شغال عند الخصم')}
  await doer.evaluate(()=>__ev(`(()=>{document.getElementById('dui').value=DU.q.L+'زربوخي';document.getElementById('duf').requestSubmit()})()`));
  log(await until(doer,()=>!!document.getElementById('duobj'),15000),'كلمة مش معروفة: زرار الاعتراض ظهر في المزاد');
  await doer.evaluate(()=>document.getElementById('duobj').click());
  log(await until(other,()=>!!document.querySelector('.cover [data-y="1"]'),6000),'الخصم جاله طلب الاعتراض في المزاد');
  await other.evaluate(()=>document.querySelector('.cover [data-y="1"]').click());
  log(await until(host,()=>__ev('DU.words.length===1'),6000),'الخصم وافق والكلمة اتحسبت');
  await doer.evaluate(()=>__ev(`(()=>{const q=DU.q;document.getElementById('dui').value=wordsFor(q.c,q.L)[0];document.getElementById('duf').requestSubmit()})()`));await doer.waitForTimeout(700);
  log(await until(host,()=>__ev("DU.sc.some(x=>x===2)"),5000)&&await until(cl,()=>__ev("DU.sc.some(x=>x===2)"),5000),'كتب الكلمتين والنقط اتحسبت عند الاتنين');
  for(const p of players)if(p.errs&&p.errs.length)log(false,'أخطاء جافاسكريبت عند '+p.name,p.errs.slice(0,3).join(' | '));
 }catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
