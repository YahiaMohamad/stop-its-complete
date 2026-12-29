/* 👥 اختبار التلاتة: كمبيوتر تالت مع صاحبك، خروج لاعب في النص، مباراة ثلاثية عشوائية (بوتات وناس حقيقية)، وكمبيوتر مع صحابك على نفس الموبايل.
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/online/three.js */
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

const ev=(p,s)=>p.evaluate(s=>__ev(s),s);
const wheel=async ps=>{for(let i=0;i<25;i++){for(const p of ps){const w=await p.$('.w3.spinning');if(w)await w.click({timeout:500}).catch(()=>{})}let ok=true;for(const p of ps)if(!await p.$('#f'))ok=false;if(ok)return true;await ps[0].waitForTimeout(400)}return false};
const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&![...document.querySelectorAll('.th3 *,.rmbx *,.rmpc *,.opps *,.sbtop *')].some(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.rmreel,.rmrad,.rmscan')&&(r.right>innerWidth+1||r.left<-1)}));
const shot=async(p,n)=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/'+n+'.png'})};
const join=async(h,g)=>{const code=await ev(h,'P.id.slice(3)');await act(g,'online');await g.fill('#jc',code);await act(g,'join');return until(h,n=>__ev('NET.lobby.map(p=>p.name).join()').includes(n),9000,g.name)};
const room=async(h,m)=>{await ev(h,`P.set.omode='${m}';P.set.catMode='random';P.set.rcount=5;P.set.time=40;P.set.rounds=1;P.set.notime=false;save()`);await act(h,'setup','online');await act(h,'start');await until(h,()=>__ev("SCR==='lobby'"),6000)};
const out=async ps=>{for(const p of ps){await ev(p,'leave()');await yes(p)}await ps[0].waitForTimeout(700)};
(async()=>{const b=await chromium.launch();
 try{
  const A=await player(b,'أحمد','SC-AAAA11'),B=await player(b,'بسمة','SC-BBBB22'),C=await player(b,'كريمة','SC-CCCC33');
  /* 1) الغرفة: كمبيوتر تالت */
  await room(A,'classic');await act(A,'third','mid');
  log(await A.evaluate(()=>document.querySelector('[data-act=hoststart]').disabled),'الكمبيوتر لوحده في الغرفة: مينفعش تبدأ من غير صاحبك');
  log(await join(A,B),'بسمة دخلت الغرفة');
  log(await A.evaluate(()=>document.querySelectorAll('.th3 [data-act=third]').length===5),'٥ مستويات للكمبيوتر');
  await act(A,'third','legend');await act(A,'third','hard');
  log(await ev(A,"NET.lobby.filter(p=>p.bt).length===1&&NET.lobby.find(p=>p.bt).bt==='hard'&&NET.conns.length===2"),'تغيير المستوى بيبدّل الكمبيوتر مش بيزوّد واحد');
  log(await until(B,()=>__ev('NET.lobby.length===3'),4000)&&await B.evaluate(()=>!/🤖/.test(document.querySelector('main').innerText)),'بسمة شايفة الكمبيوتر في الغرفة');
  await shot(A,'lobby3');log(await fits(A),'الغرفة مفيش حاجة طالعة برّه الشاشة');
  await ev(A,"P.set.omode='xo';save();lobby()");
  log(await A.evaluate(()=>/لاتنين بس/.test(document.querySelector('.th3').innerText)&&document.querySelector('[data-act=hoststart]').disabled),'إكس أو لاتنين بس: تنبيه واضح ومينفعش تبدأ');await shot(A,'duo');
  await ev(A,"P.set.omode='classic';save();lobby()");
  /* 2) كلاسيك: الكمبيوتر بيكتب واحدة واحدة، والنتيجة واحدة عند الاتنين */
  await act(A,'hoststart');log(await wheel([A,B]),'كلاسيك بتلاتة بدأ عند الاتنين');
  const t0=Date.now();let n0=0,mx=0,seen=[];while(Date.now()-t0<33000){const n=await A.evaluate(()=>parseInt((document.querySelector('#op2')||{}).textContent)||0);if(n!==n0){seen.push(((Date.now()-t0)/1000).toFixed(0)+'ث:'+n);mx=Math.max(mx,n-n0);n0=n}if(n>=3)break;await A.waitForTimeout(250)}
  log(n0>0&&mx===1,'الكمبيوتر بيكتب إجابة ورا إجابة (مش كله مرة واحدة)',seen.join(' '));
  log(await B.evaluate(()=>/^[1-9]/.test((document.querySelector('#op2')||{}).textContent||'')),'بسمة شايفة تقدّم الكمبيوتر');
  log(await fits(A)&&await fits(B),'شاشة اللعب بتلاتة مظبوطة');await shot(A,'play3');
  await A.evaluate(()=>__ev("(()=>{document.querySelectorAll('#f input').forEach(i=>{const w=wordsFor(i.dataset.cat,Lof(G.r,i.dataset.cat));if(w.length){i.value=w[0];i.dispatchEvent(new Event('input',{bubbles:true}))}})})()"));
  await A.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});
  log(await until(A,()=>__ev("SCR==='review'"),12000)&&await until(B,()=>__ev("SCR==='review'"),12000),'التصحيح ظهر عند الاتنين بسرعة');
  const tot=p=>ev(p,"JSON.stringify(G.players.map((p,i)=>[p.name,total(i)]))");const ta=await tot(A),tb=await tot(B);
  log(ta===tb&&JSON.parse(ta).length===3,'نفس نقط التلاتة عند الاتنين',ta);await shot(A,'review3');
  await act(B,'crdy');log(await until(A,()=>__ev("SCR==='final'"),6000)&&await until(B,()=>__ev("SCR==='final'"),6000),'صاحبك داس جاهز: النتيجة طلعت من غير ما نستنى الكمبيوتر يدوس');
  const oc=async p=>ev(p,"JSON.stringify([G.sum.outcome,G.meI,G.players.map((p,i)=>total(i))])");for(const p of [A,B]){const [o,i,t]=JSON.parse(await oc(p)),m=Math.max(...t),w=t[i]===m?(t.filter(x=>x===m).length>1?'draw':'win'):'loss';log(o===w,'نتيجة '+p.name+' صح بين التلاتة',o+' '+t)}
  await shot(A,'final3');log(await fits(A),'منصة التلاتة مظبوطة');
  log(await A.evaluate(()=>/بسمة/.test((document.querySelector('.postc')||document.body).innerText)),'«بعد الماتش» مكتوب عليه اسم صاحبك');
  await act(A,'lobbyback');await until(A,()=>__ev("SCR==='lobby'"),4000);log(await ev(A,'NET.lobby.length===2'),'بعد الماتش الكمبيوتر وصاحبك لسه في الغرفة');
  /* 3) الألعاب السريعة: نفس النقط عند الاتنين، ومفيش إجابة أسرع من بني آدم */
  for(const m of ['speed','rescue','mix','one']){await ev(A,`P.set.omode='${m}';save();lobby()`);await act(A,'hoststart');
   log(await until(A,()=>!!document.querySelector('#sbi'),12000)&&await until(B,()=>!!document.querySelector('#sbi'),12000),m+' بتلاتة بدأ');
   log(await A.evaluate(()=>document.querySelectorAll('.sbtop .opp').length===3)&&await fits(A),m+': التلاتة ظاهرين');if(m==='rescue')await shot(A,'sb3');
   await B.evaluate(()=>__ev("(()=>{document.getElementById('sbi').value=wordsFor(SB.q.c,SB.q.L)[0];document.getElementById('sbf').requestSubmit()})()"));
   log(await until(A,()=>__ev('SB.scores[1]===1'),5000)&&await until(B,()=>__ev('SB.scores[1]===1'),5000),m+': نقطة بسمة اتحسبت لبسمة عند الاتنين');
   await ev(A,"(()=>{clearTimeout(SB.tm);SB.scores=[1,3,2];sbEnd()})()");
   log(await until(B,()=>/كسبت|أنقذت/.test((document.querySelector('main h2')||{}).innerText||''),5000)&&await A.evaluate(()=>!/كسبت المعركة|أنقذت/.test(document.querySelector('main h2').innerText)),m+': الأول كسب والتالت خسر');
   await act(A,'lobbyback');await until(A,()=>__ev("SCR==='lobby'"),4000)}
  await act(A,'thirdx');log(await ev(A,'NET.lobby.length===1&&NET.conns.length===1'),'شيل الكمبيوتر');
  /* 4) تلات بني آدمين، واحد يخرج في النص */
  log(await join(A,C),'كريمة دخلت');await ev(A,"P.set.omode='chain';save();lobby()");await act(A,'hoststart');
  await until(C,()=>__ev('!!(CH&&CH.par)'),6000);await act(B,'home');await yes(B);await until(A,()=>__ev('NET.conns.length===1'),6000);
  await ev(C,"CH.chain=9;CH.score=90;chEnd()");await A.waitForTimeout(500);await ev(A,"CH.chain=4;CH.score=40;chEnd()");
  log(await until(C,()=>/كسبت/.test(document.querySelector('main').innerText),6000),'سلسلة: كريمة (التالتة) كسبت رغم إن التانية خرجت');
  log(await A.evaluate(()=>/كريمة/.test(document.querySelector('main').innerText)&&!/كسبت/.test(document.querySelector('main').innerText)),'سلسلة: عند أحمد كريمة هي الكسبانة');
  await out([A,C]);
  await room(A,'uniq');await join(A,B);await join(A,C);await act(A,'hoststart');await wheel([A,B,C]);await act(B,'home');await yes(B);
  log(await until(C,()=>/خرج/.test((document.querySelector('#op1')||{}).textContent||''),6000),'كريمة شافت إن بسمة خرجت');
  await A.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});
  log(await until(A,()=>__ev("SCR==='review'"),8000)&&await until(C,()=>__ev("SCR==='review'"),8000),'الجولة خلصت من غير ما نستنى اللي خرج');
  log(await ev(A,'total(1)===0'),'اللي خرج مخدش نقط');await out([A,C]);
  /* 6) مباراة ثلاثية عشوائية ضد بوتات */
  for(const k of ['any','classic','speed']){await ev(A,`rmOpen('${k}',3)`);await A.waitForTimeout(500);if(k==='classic')await shot(A,'rm3a');
   log(await until(A,()=>!!document.querySelector('.rmx.found'),20000),'ثلاثية ('+k+'): لقى لاعبين اتنين');await A.waitForTimeout(700);if(k==='classic')await shot(A,'rm3b');log(await fits(A),'شاشة البحث الثلاثية مظبوطة');
   const nm=await A.evaluate(()=>[...document.querySelectorAll('.rmx .rmon')].map(e=>e.textContent));log(nm.length===2&&nm[0]!==nm[1],'اسمين مختلفين',nm.join(' · '));
   log(await until(A,()=>__ev("!!((G&&G.mode==='online'&&G.players.length===3)||(SB&&SB.online&&SB.players.length===3)||(CH&&CH.par&&NET.chpl.length===3))"),12000),'بدأت بتلاتة',await ev(A,'NET.rm.kind'));
   const x=await A.evaluate(()=>document.body.innerText);log(!/🤖|كمبيوتر|بوت/.test(x),'مفيش أثر إنهم كمبيوتر');await out([A]);await ev(A,'SB=null;CH=null')}
  /* عدد المنافسين بيتحدد قبل البحث بس */
  await ev(A,"A.rmgo('uniq')");await A.waitForTimeout(300);await A.click('[data-rq="3"]');log(await A.evaluate(()=>document.querySelectorAll('.rmx .rmsd.op').length===2&&document.querySelectorAll('.rmx').length===1),'«ضد اتنين» بيتختار قبل البحث');await A.click('[data-rmx]');await A.waitForTimeout(400);
  /* 7) تلات ناس حقيقيين بيدوّروا */
  await ev(A,"rmOpen('mix',3)");await A.waitForTimeout(900);await ev(B,"rmOpen('mix',3)");await B.waitForTimeout(500);await ev(C,"rmOpen('mix',3)");
  const on3=()=>__ev('!!(SB&&SB.online&&SB.players&&SB.players.length===3)');log(await until(A,on3,25000)&&await until(B,on3,8000)&&await until(C,on3,8000),'التلاتة الحقيقيين في نفس الماتش');
  const nms=async p=>(await ev(p,'SB.players.map(p=>p.name).sort().join()'));log(await nms(A)===await nms(B)&&await nms(B)===await nms(C)&&/أحمد/.test(await nms(A))&&/كريمة/.test(await nms(A)),'نفس الأسامي عند التلاتة',await nms(A));
  await out([A,B,C]);
  /* 8) نفس الموبايل + كمبيوتر */
  await ev(A,"P.locals=['أحمد','سيد'];P.set.locBot='mid';P.set.catMode='random';P.set.rcount=5;P.set.rounds=1;P.set.time=30;save();newGame('local')");
  log(await A.evaluate(()=>/دور 1 من 2/.test(document.querySelector('main').innerText)),'نفس الموبايل: الدور على الناس بس');
  for(let i=0;i<2;i++){await act(A,'ready');await wheel([A]);await A.waitForTimeout(1500);await A.evaluate(()=>{const s=document.getElementById('stopb');s.disabled=false;s.click()});await A.waitForTimeout(1400)}
  log(await until(A,()=>__ev("SCR==='review'&&G.players.length===3"),8000),'وصلنا للتصحيح والكمبيوتر معاهم');
  log(await ev(A,"Object.keys(G.ans[0][2]).length===0"),'خلصوا في ثانيتين: الكمبيوتر ملحقش يكتب حاجة',await ev(A,"Object.keys(G.ans[0][2]).length+''"));
  await ev(A,"G=null;home()");await act(A,'setup','local');await shot(A,'local3');log(await fits(A),'صفحة نفس الموبايل مظبوطة');
  for(const p of players)if(p.errs&&p.errs.length)log(false,'أخطاء جافاسكريبت عند '+p.name,p.errs.slice(0,3).join(' | '));
 }catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
