/* توقيف الجيم ضد منافس عشوائي (كمبيوتر): بيستنى ومبيلعبش، ولو غبت كتير بينسحب */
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
async function player(b,name,id,extra={}){const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message+' @ '+String(e.stack||'').split('\n').slice(1,3).join(' ')));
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
  await A.evaluate(()=>{window.__rmPat=7000});
  /* 1) الجيم العادي ضد منافس عشوائي (كمبيوتر) */
  await A.evaluate(()=>__ev("rmOpen('classic')"));
  log(await until(A,()=>document.querySelector('.cover.rmx.found'),14000),'لقى منافس');
  const st0=Date.now();const okg=await until(A,()=>{const w=document.querySelector('.w3.spinning');if(w)w.click();return !!document.querySelector('#clk')},25000);log(okg,'الجيم بدأ',(Date.now()-st0)+'ms');
  const op=()=>A.evaluate(()=>(document.querySelector('[id^=op]')||{}).textContent||''),clk=()=>A.evaluate(()=>(document.querySelector('#clk')||{}).textContent);
  await A.waitForTimeout(1500);await A.click('#pzb');await A.waitForTimeout(300);
  const o1=await op(),c1=await clk();await A.waitForTimeout(5500);const o2=await op(),c2=await clk();
  log(o1===o2&&c1===c2,'وقت التوقيف: الوقت واقف والمنافس مبيكتبش',`${c1}→${c2} · ${o1}→${o2}`);
  log(await A.evaluate(()=>!!document.querySelector('.cover.pzc')),'صفحة التوقيف لسه موجودة (المنافس مستني)');
  await A.click('[data-pz=go]');
  log(await until(A,()=>/^[1-9]/.test((document.querySelector('[id^=op]')||{}).textContent||''),90000),'بعد ما كمّلت المنافس رجع يكتب');
  const c3=await clk();await A.waitForTimeout(2200);const c4=await clk();log(+c4<+c3,'الوقت ماشي تاني',c3+'→'+c4);
  /* 2) توقيف طويل: المنافس بينسحب زي أي لاعب */
  await A.click('#pzb');
  log(await until(A,()=>!!document.querySelector('.cover.pzc .pzgone'),20000),'غبت كتير فالمنافس انسحب، والجيم فضل واقف ومكتوب إنه انسحب');
  log(await A.evaluate(()=>__ev('PZ.on===1')),'الجيم مكمّلش لوحده وإنت مش موجود');
  await A.click('[data-pz=go]');await A.waitForTimeout(400);
  log(await A.evaluate(()=>__ev('PZ.on===0')),'لما دوست «كمّل» الساعة رجعت تمشي');
  log(await A.evaluate(()=>{const o=document.querySelector('.opp.gone');return !!o&&/خرج/.test(o.textContent)}),'المنافس عليه علامة «خرج»');
  await A.waitForTimeout(1500);
  for(const p of players){if(p.errs.length)log(false,'أخطاء عند '+p.name,p.errs.slice(0,2).join(' | '))}
  await A.evaluate(()=>__ev("stopTimers();G.playing=false;home()"));await A.waitForTimeout(800);
  /* 3) حزّر فزّر ضد منافس عشوائي: في دوره وانا موقف مبيخمّنش */
  await A.evaluate(()=>{window.__rmPat=600000});
  await A.evaluate(()=>__ev("rmOpen('wd')"));
  log(await until(A,()=>!!document.querySelector('.wddb'),30000),'حزّر فزّر بدأ');
  await until(A,()=>__ev(`(()=>{if(WD.turn===WDD.meI&&!WD.done){WD.cur=WD.ans.map((x,i)=>i?x:'ث');wdSubmit();return false}return WD.turn!==WDD.meI})()`),20000);
  await A.click('#pzb');const r1=await A.evaluate(()=>__ev('WD.rows.length'));await A.waitForTimeout(9000);const r2=await A.evaluate(()=>__ev('WD.rows.length'));
  log(r1===r2,'المنافس مخمّنش وانا موقف',r1+'→'+r2);
  await A.click('[data-pz=go]');
  log(await until(A,()=>__ev('WD.rows.some(r=>r.p===1)'),60000),'بعد ما كمّلت المنافس خمّن');
  /* 4) المنافس خرج في نص حزّر فزّر: منستناش دوره */
  await A.evaluate(()=>__ev("NET.conns.forEach(c=>c.close())"));
  log(await until(A,()=>__ev('!!(WDD&&WDD.left&&WD.done)'),5000),'حزّر فزّر: المنافس خرج فالجولة خلصت ومش مستنيين دوره');
  await A.evaluate(()=>__ev("wordle();home()"));await A.waitForTimeout(800);
  /* 5) صفّها (إكس أو) ضد منافس عشوائي وخرج */
  await A.evaluate(()=>__ev("rmOpen('xo')"));
  if(await until(A,()=>__ev('!!(GX&&GX.online)'),30000)){await A.waitForTimeout(1500);await A.evaluate(()=>__ev("NET.conns.forEach(c=>c.close())"));
    log(await until(A,()=>__ev('GX.win===GX.meI'),5000),'صفّها: المنافس خرج فالماتش اتحسب ليك على طول')}else log(false,'صفّها مبدأش');
  for(const p of players){if(p.errs.length)log(false,'أخطاء عند '+p.name,p.errs.slice(0,2).join(' | '))}
 }catch(e){log(false,'الاختبار وقع',e.message)}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
