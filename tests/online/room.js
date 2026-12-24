/* اختبار الغرفة وتحدي الأصدقاء: الدعوة بتدخلك الغرفة على طول، والرجوع بيخرجك فعلًا، والمضيف ميسحبش حد خرج، والمود العشوائي بخانات كتير
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/online/room.js */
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
  await act(A,'friends');await act(A,'ftab','add');await A.fill('#fi',B.id);await act(A,'addfriend');
  await until(B,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).freq||[]).some(x=>x.id==='SC-AAAA11'),9000);
  await act(B,'friends');await act(B,'ftab','req');await act(B,'facc','SC-AAAA11');
  await until(A,()=>(JSON.parse(localStorage.getItem('stop_its_complete_v2')).fr||[]).some(x=>x.id==='SC-BBBB22'),9000);
  /* 1) دعوة: بسمة في صفحة تانية خالص، توافق، لازم تتنقل للغرفة لوحدها */
  await act(B,'shop');await B.waitForTimeout(400);
  await act(A,'fpick','classic');const fr=await A.$('.cover [data-fi="0"]');if(fr)await fr.click();
  log(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000),'بسمة جالها التحدي وهي في المتجر');await yes(B);
  log(await until(B,()=>/إنت في الغرفة/.test(document.querySelector('main').innerText),8000),'بسمة اتنقلت للغرفة لوحدها بعد ما وافقت');
  log(await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),8000),'أحمد شايف بسمة في الغرفة');
  /* 2) بسمة ترجع للرئيسية: لازم تخرج من الغرفة فعلًا */
  await act(B,'home');await B.waitForTimeout(400);if(process.env.DBG)console.log(await B.evaluate(()=>__ev("JSON.stringify({scr:SCR,hc:!!NET.hostConn,host:NET.host})")),await B.evaluate(()=>document.body.innerText.slice(0,120)));
  log(await until(A,()=>__ev('NET.lobby.length===0'),8000),'بسمة رجعت للرئيسية فخرجت من غرفة أحمد',await A.evaluate(()=>__ev("JSON.stringify({scr:SCR,l:NET.lobby.map(p=>p.name),c:NET.conns.length})")));
  /* 3) أحمد يبدأ: بسمة متتسحبش للماتش */
  await act(A,'hoststart');await B.waitForTimeout(3500);
  log(await B.evaluate(()=>!document.querySelector('#f')&&!document.querySelector('.w3')),'المضيف بدأ وبسمة متسحبتش للماتش غصب عنها');
  await act(A,'home');await yes(A);await A.waitForTimeout(600);
  /* 4) المود العشوائي بخانات مختارة كتير: كل خانة لها حرف، ونفس العدد عند الاتنين، ونفس الخانات المختارة */
  const pick=await A.evaluate(()=>__ev("(()=>{const cs=dictCats().slice(0,26);P.set.omode='rmix';P.set.catMode='manual';P.set.cats=cs;P.set.rounds=2;save();return cs})()"));
  await act(A,'setup','online');await act(A,'start');
  const code=await A.evaluate(()=>__ev('P.id.slice(3)'));await act(B,'online');await B.fill('#jc',code);await act(B,'join');
  await until(A,()=>/بسمة/.test(document.querySelector('main').innerText),9000);await act(A,'hoststart');
  for(let i=0;i<12;i++){for(const p of [A,B]){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{})}if(await A.$('#f')&&await B.$('#f'))break;await A.waitForTimeout(600)}
  const info=async p=>p.evaluate(()=>__ev("JSON.stringify({n:document.querySelectorAll('#f input').length,cats:G.cats,und:G.cats.filter(c=>!(G.mix&&G.mix[G.r]&&G.mix[G.r][c])).length,txt:/undefined/.test(document.querySelector('main').innerText)})")).then(JSON.parse);
  const ia=await info(A),ib=await info(B);
  log(ia.n===26&&ib.n===26,'الاتنين عندهم 26 خانة',ia.n+' / '+ib.n);
  log(!ia.und&&!ib.und&&!ia.txt&&!ib.txt,'مفيش خانة من غير حرف ومفيش undefined');
  log(JSON.stringify(ia.cats.slice().sort())===JSON.stringify(pick.slice().sort()),'الخانات هي اللي المضيف اختارها');
  /* 5) الماتش بيتسجل حتى لو خرجت من صفحة تصحيح آخر جولة من غير ما تكمّل */
  const h0a=(await A.evaluate(()=>__ev('P.history.length'))),h0b=(await B.evaluate(()=>__ev('P.history.length'))),g0b=await st(B,'games');
  await A.evaluate(()=>__ev("G.rounds=G.r+1;G.letters=G.letters.slice(0,G.r+1)"));await B.evaluate(()=>__ev("G.rounds=G.r+1;G.letters=G.letters.slice(0,G.r+1)"));
  await A.evaluate(()=>{const b=document.getElementById('stopb');if(b){b.disabled=false;b.click()}});
  log(await until(B,()=>__ev("SCR==='review'"),15000)&&await until(A,()=>__ev("SCR==='review'"),15000),'الاتنين وصلوا لتصحيح آخر جولة');
  if(process.env.DBG)console.log(await B.evaluate(()=>__ev("JSON.stringify({scr:SCR,r:G.r,R:G.rounds,res:!!G.res[G.r],done:G.done})")));
  await act(B,'home');await yes(B);await act(A,'home');await yes(A);await A.waitForTimeout(800);
  if(process.env.DBG)console.log(await B.evaluate(()=>__ev("JSON.stringify({scr:SCR,g:!!G,done:G&&G.done,h:P.history.length})")));
  const h1a=(await A.evaluate(()=>__ev('P.history.length'))),h1b=(await B.evaluate(()=>__ev('P.history.length')));
  log(h1a===h0a+1&&h1b===h0b+1,'الماتش اتسجل في «آخر المباريات» عند الاتنين رغم الخروج بدري',`${h0a}→${h1a} / ${h0b}→${h1b}`);
  log((await st(B,'games'))===g0b+1,'عدد الماتشات زاد');
  const ha=await A.evaluate(()=>__ev('JSON.stringify(P.history[0])')).then(JSON.parse),hb=await B.evaluate(()=>__ev('JSON.stringify(P.history[0])')).then(JSON.parse);
  log(hb.vs.includes('أحمد:'+ha.s)&&ha.vs.includes('بسمة:'+hb.s)&&({win:'loss',loss:'win',draw:'draw'})[ha.o]===hb.o,'النتيجة واحدة عند الاتنين (26 خانة)',ha.s+'/'+hb.s+' '+ha.o+'/'+hb.o);
  log(await B.evaluate(()=>__ev("(()=>{G={meI:0,res:[],letters:['م'],mix:null,plet:null,players:[{},{}],cats:['fruit'],ans:[[{},{}]]};const n=(P.nb||[]).length;try{sugTag(0,'fruit',1)}catch(e){}const m=(P.nb||[]).length;G=null;return n===m})()")),'الدفتر مبيسجلش اقتراحات خانات الخصم عندك');
  const hh=await B.evaluate(()=>__ev("JSON.stringify(P.h2h||{})"));log(/SC-AAAA11/.test(hh),'إحصائيات «لعبت معاهم» اتحدثت');
  /* 6) صفّها أونلاين: الاتنين بيشوفوا نفس العلامات، والأغلى هي اللي بتتلعب */
  await A.evaluate(()=>__ev("P.eq=P.eq||{};P.eq.xo='storm';P.set.gxk='xo';save()"));await B.evaluate(()=>__ev("P.eq=P.eq||{};P.eq.xo='fire';P.photo='data:image/webp;base64,UklGRhIAAABXRUJQVlA4TAYAAAAvAAAAAAA=';save()"));
  await act(A,'fpick','xo');{const f=await A.$('.cover [data-fi="0"]');if(f)await f.click()}
  if(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000)){await yes(B);await until(A,()=>__ev('NET.lobby.length>0'),9000);if(await A.$('[data-act=hoststart]'))await act(A,'hoststart')}
  await until(B,()=>__ev('!!(GX&&GX.xo)'),12000);await A.waitForTimeout(1500);
  const xa=await A.evaluate(()=>__ev('GX&&GX.xo')),xb=await B.evaluate(()=>__ev('GX&&GX.xo'));
  log(xa==='storm'&&xb==='storm','علامات صفّها: الاتنين بيلعبوا بالأغلى (برق وتلج)',xa+' / '+xb);
  /* صورة الضيف متتحطش مكان صورة المضيف عنده */
  log(await B.evaluate(()=>__ev("(()=>{const a=document.querySelectorAll('.gxav');return GX.meI===1&&a.length===2&&!(a[0].innerHTML.includes(P.photo))&&a[1].innerHTML.includes(P.photo)})()")),'صفّها عند الضيف: صورته عند اسمه هو بس');
  /* 7) لوحة الترتيب: مفيش لاعيبة وهميين، وصورتي ظاهرة */
  await B.evaluate(()=>__ev("GX&&clearInterval(GX.tm);GX=null"));await A.evaluate(()=>__ev("GX&&clearInterval(GX.tm);GX=null;P.photo='data:image/webp;base64,UklGRhIAAABXRUJQVlA4TAYAAAAvAAAAAAA=';save()"));
  for(const t of ['a','f']){await act(A,'board');await act(A,'btab',t);await A.waitForTimeout(500);const bt=await txt(A);log(!/لاعبين افتراضيين/.test(bt),'الترتيب ('+t+') مفيهوش لاعيبة وهميين')}
  await act(A,'btab','f');await A.waitForTimeout(400);log(await A.evaluate(()=>!!document.querySelector('.lb li.me img.avimg')),'صورتي ظاهرة في ترتيب الأصحاب');
  log(/بسمة/.test(await txt(A)),'صاحبتي ظاهرة في ترتيب الأصحاب');
  /* 8) حزّر فزّر أونلاين بخانة مختارة: نفس الخانة عند الاتنين، ومفيش كلام مش حقيقي، والوقت بينقل الدور، والتلميح بيوصل للاتنين */
  await act(A,'home');await yes(A);await B.evaluate(()=>__ev("WD=null;WDD=null"));await A.evaluate(()=>__ev("WD=null;WDD=null"));
  await act(A,'fpick','wd');{const f=await A.$('.cover [data-fi="0"]');if(f)await f.click()}
  if(await until(B,()=>/بيتحداك/.test(document.body.innerText),9000)){await yes(B);await until(A,()=>__ev('NET.lobby.length>0'),9000)}
  log(/عشوائي كامل/.test(await txt(A)),'غرفة حزّر فزّر فيها «عشوائي كامل» و«اختار خانة»');
  log(await until(B,()=>/مبارزة حزّر فزّر/.test(document.querySelector('main').innerText),6000),'الضيف شايف اللعبة اللي اتحدّاه فيها جوه الغرفة',await B.evaluate(()=>__ev("SCR+' | '+JSON.stringify({gx:GX&&GX.phase,gxo:GX&&GX.online,hc:!!NET.hostConn,wl:NET.wantLobby,ask:!!document.querySelector('.cover')})")+' | '+document.querySelector('main').innerText.slice(0,200)));
  await act(A,'chcset','animal');await act(A,'wdrset','3');
  log(await until(B,()=>/حيوان/.test(document.querySelector('main').innerText)&&/3 جولات/.test(document.querySelector('main').innerText),6000),'إعدادات الغرفة اتحدثت عند الضيف على طول (الخانة والجولات)');
  await act(A,'hoststart');
  await until(B,()=>__ev('!!(WD&&WD.duel)'),12000);
  const wa=await A.evaluate(()=>__ev("JSON.stringify({c:WD.c,w:WD.w,R:WDD.R,max:WD.max})")).then(JSON.parse),wb=await B.evaluate(()=>__ev("JSON.stringify({c:WD&&WD.c,w:WD&&WD.w})")).then(JSON.parse);
  log(wa.c==='animal'&&wb.c==='animal'&&wa.w===wb.w&&wa.R===3&&wa.max===16,'الخانة اللي اخترتها (حيوان) والجولات 3 والمحاولات 16 عند الاتنين',JSON.stringify([wa,wb]));
  const mover=await A.evaluate(()=>__ev('WD.turn===WDD.meI'))?A:B,other=mover===A?B:A;
  log(await mover.evaluate(()=>__ev("(async()=>{WD.cur=Array(WD.n).fill('ظ');const n=WD.rows.length;await wdCheck();return WD.rows.length===n})()")),'كلمة مش حقيقية (ظظظ) مبتتقبلش');
  /* ✏️ المسودة: اللي مستني بيكتب حروفه بزراير الكيبورد نفسها، وصاحب الدور في نص كلمة، والوقت بيخلص من غير ما حد يبعت حاجة */
  const kp=async(x,l)=>{await x.click(`.wdkb [data-act="wdkey"][data-arg="${l}"]`);await x.waitForTimeout(60)};
  await mover.evaluate(()=>__ev("WD.cur=Array(WD.n).fill('');WD.pos=0;wdDraw()"));
  await kp(other,'ب');await kp(other,'س');await kp(mover,'ك');
  log(await other.evaluate(()=>__ev("WD.dr.slice(0,2).join('')==='بس'&&!WD.cur.some(x=>x)&&document.querySelectorAll('#wddr2 button.in').length===2&&!document.querySelector('.wdr .wdt.in')")),'المسودة: حروفي في شريط المسودة وصف الخصم فاضي');
  const t0=await other.evaluate(()=>__ev('WD.turn'));await mover.evaluate(()=>__ev('WD.tdl=Date.now()-50'));
  log(await until(other,t=>__ev('WD.turn')!==t,6000,t0),'الوقت خلص عند صاحب الدور فالدور اتنقل عند التاني كمان');
  log(await other.evaluate(()=>__ev("WD.cur.slice(0,2).join('')==='بس'&&!document.getElementById('wddr2')&&document.querySelectorAll('.wdr.cur .wdt.in').length===2")),'المسودة: وقت الخصم خلص من غير ما يكتب، فحروفي نزلت في صفي جاهزة والشريط اختفى');
  log(await mover.evaluate(()=>__ev("WD.dr&&WD.dr[0]==='ك'&&!WD.cur.some(x=>x)&&!!document.getElementById('wddr2')")),'المسودة: وقتي خلص في نص الكلمة، فالحرف اتنقل للمسودة بدل ما يضيع');
  await kp(mover,'م');
  await other.evaluate(()=>__ev("(()=>{const w=[...wdSet()].find(k=>[...k].length===WD.n&&![...k].some(x=>WD.ans.map(wdEq).includes(wdEq(x))));WD.cur=[...w];wdSubmit()})()"));
  log(await until(mover,()=>__ev("WD.turn===WDD.meI&&WD.rows.length===1"),6000)&&await mover.evaluate(()=>__ev("WD.cur.slice(0,2).join('')==='كم'&&WD.rows[0].g.length===WD.n&&!WD.dr")),'المسودة: الخصم كتب كلمته، صفّه اتسجل صح وحروفي نزلت في صفي',await mover.evaluate(()=>__ev("JSON.stringify([WD.cur,WD.rows,WD.dr])")));
  await mover.evaluate(()=>__ev("WD.rows=[];WD.keys={}"));await other.evaluate(()=>__ev("WD.rows=[];WD.keys={}"));
  await A.evaluate(()=>__ev("(()=>{const ws=[...wdSet()].filter(k=>[...k].length===WD.n&&![...k].some(x=>WD.ans.map(wdEq).includes(wdEq(x))));for(let i=0;WD.rows.length<5;i++){WD.cur=[...ws[i*53%ws.length]];WD.remote=1;wdSubmit();WD.remote=0}})()"));
  await B.evaluate(()=>__ev("(()=>{const ws=[...wdSet()].filter(k=>[...k].length===WD.n&&![...k].some(x=>WD.ans.map(wdEq).includes(wdEq(x))));for(let i=0;WD.rows.length<5;i++){WD.cur=[...ws[i*53%ws.length]];WD.remote=1;wdSubmit();WD.remote=0}})()"));
  /* التلميح بعد 5 محاولات وللي مابدأش الجولة بس، ومقفول في الكلمات اللي من 3 حروف */
  for(const x of [A,B])await x.evaluate(()=>__ev('WD.turn=1-WDD.first'));
  const hp=await A.evaluate(()=>__ev('WD.turn===WDD.meI'))?A:B,ho=hp===A?B:A,short=await hp.evaluate(()=>__ev('WD.n<=3'));
  log(!(await (hp===A?B:A).evaluate(()=>__ev('!!wdHintOk()'))),'اللي بدأ الجولة مايقدرش ياخد التلميح');
  if(short)log(!(await hp.evaluate(()=>__ev('!!wdHintOk()'))),'الكلمة 3 حروف: التلميح مقفول');
  else{await hp.evaluate(()=>__ev('wdHint()'));
  log(await until(ho,()=>__ev('!!WD.hinted&&WD.rows.some(x=>x.h)'),6000)&&await hp.evaluate(()=>__ev("(n=>n===1||(n===2&&WD.n>=6))(WD.rows.find(x=>x.h).r.filter(x=>x==='p').length)")),'تلميح الكمبيوتر البنفسجي وصل للاتنين (حرف واحد، أو حرفين في الكلمات الـ6 حروف)')}
  /* 8ب) ريماتش مع نفس الصاحب: من غير ما تختار صاحب تاني */
  await act(A,'fpick','xo');log(!(await A.$('.cover [data-fi="0"]'))&&await until(B,()=>__ev("!!(GX&&GX.online)"),12000),'«نفس اللعبة مع صاحبك» بعد الماتش بيبدأ مع نفس الصاحب على طول (إكس أو)');
  await B.evaluate(()=>__ev("GX&&clearInterval(GX.tm)"));await act(B,'fragain','wd');
  log(await until(A,()=>/عايز يلعب/.test(document.body.innerText),8000),'الضيف طلب ريماتش (حزّر فزّر) ووصل للمضيف');await yes(A);await A.waitForTimeout(500);if(await A.evaluate(()=>__ev("SCR==='lobby'")))await act(A,'hoststart');
  log(await until(B,()=>__ev("!!(WD&&WD.duel&&WDD&&WDD.online&&!WD.done&&WD.rows.length===0)"),12000),'الريماتش بدأ عند الاتنين بعد ما المضيف وافق');
  /* 9) صاحبك شال صورته واختار أفاتار: الصورة القديمة متفضلش عندك */
  log(await A.evaluate(()=>__ev("(()=>{P.phm=P.phm||{};P.phm['SC-BBBB22']='data:image/webp;base64,UklGRhIAAABXRUJQVlA4TAYAAAAvAAAAAAA=';return phOf({id:'SC-BBBB22',ph:'-'})===''&&!P.phm['SC-BBBB22']})()")),'«-» من صاحبك بيمسح صورته القديمة المتخزنة');
  /* 10) سجل المواجهات بيتظبط عند الاتنين */
  await A.evaluate(()=>__ev("(()=>{P.h2h=P.h2h||{};P.h2h['SC-BBBB22']={w:3,l:1,d:0};save();onH2H({id:'SC-BBBB22',w:0,l:5,d:1})})()"));
  log(await A.evaluate(()=>__ev("JSON.stringify(P.h2h['SC-BBBB22'])"))==='{"w":5,"l":1,"d":1}','سجل المواجهات بياخد الأكبر من الناحيتين');
  for(const p of players){if(p.errs.length)log(false,'أخطاء عند '+p.name,p.errs.slice(0,2).join(' | '))}
 }catch(e){log(false,'الاختبار وقع',e.message)}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
