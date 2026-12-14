/* مكافأة الرجوع + وحش الأسبوع (لوحدك وفي عشيرة) + رابط الدعوة */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'fakepeer.js'),'utf8');let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const CALLS=[];const MAIL=[];
async function page(b,st){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic/,r=>r.abort());
  await p.route('**/script.google.com/**',async r=>{let d={};try{d=JSON.parse(r.request().postData()||'{}')}catch(e){}CALLS.push(d);let j={ok:true};
    if(d.type==='refmatch')j={ok:true,ref:'SC-REFR11',name:'رامي'};if(d.type==='refdone')MAIL.push({t:Date.now(),to:d.ref,from:d.id,name:d.name,kind:'refbonus',data:{}});
    if(d.type==='inbox')j={ok:true,msgs:MAIL.filter(m=>m.to===d.id&&m.t>(d.since||0)),now:Date.now()};
    await r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)})});
  await p.addInitScript(FP);await p.addInitScript(s=>{if(!localStorage.getItem('stop_its_complete_v2')&&s)localStorage.setItem('stop_its_complete_v2',JSON.stringify(s))},st);
  await p.goto(URL);await p.waitForTimeout(3500);return p}
const ev=(p,s)=>p.evaluate(x=>__ev(x),s);
const until=async(p,fn,ms=8000)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await p.evaluate(fn))return true}catch(e){}await p.waitForTimeout(200)}return false};
(async()=>{const b=await chromium.launch();try{
  const old=new Date(Date.now()-8*864e5),ds=old.getFullYear()+'-'+String(old.getMonth()+1).padStart(2,'0')+'-'+String(old.getDate()).padStart(2,'0');
  const A=await page(b,{name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,coins:1000,xp:900,games:12,lastSeen:ds});
  log(await until(A,()=>/وحشتنا/.test(document.body.innerText),5000),'رسالة «وحشتنا» ظهرت بعد غياب 8 أيام');
  log(await ev(A,'P.coins')===1400&&await ev(A,'P.rxp')===5&&await ev(A,'P.keys')>=1,'هدية الرجوع: 400 عملة ومفتاح و5 ماتشات XP مضاعف');
  await A.evaluate(()=>document.querySelector('.cover.cbk [data-x]').click());
  const xp0=await ev(A,'P.xp'),d0=await ev(A,'bossState().B.d');await ev(A,'P.xp+=100;P.games++;save()');
  log(await ev(A,'P.xp')-xp0===200,'الـXP اتضاعف في الماتش (100 → 200)');log(await ev(A,'P.rxp')===4,'فاضل 4 ماتشات مضاعفة');
  log(await ev(A,'bossState().B.d')-d0===200,'الماتش ضرب الوحش بنفس الـXP (200)');
  log(await ev(A,'bossMax()')===2200,'صحة الوحش لوحدك 2200');
  await ev(A,'home()');log(await A.evaluate(()=>!!document.querySelector('.bossb')&&!!document.querySelector('.refc')),'الوحش ورابط الدعوة ظاهرين في الرئيسية');
  await ev(A,'bossScreen()');log(await A.evaluate(()=>!!document.querySelector('.bsst svg')&&/ضرباتك/.test(document.body.innerText)),'صفحة الوحش فتحت');
  const art=await ev(A,"(()=>{const bad=[];BOSSART.forEach((a,k)=>{for(const d of [0,1]){const s=bossSVG({kind:k},d);if(/NaN|undefined/.test(s)||s.length<800)bad.push(k+':'+d)}});return {n:BOSSART.length,names:new Set(BOSSART.map(a=>a.name)).size,bad:bad.join(',')}})()");
  log(art.n>=8&&art.names===art.n&&!art.bad,'كل وحوش الأسبوع بترسم صح (حي وميت) وأساميهم مختلفة',JSON.stringify(art));
  /* الوحش يموت + الجايزة */
  await ev(A,'bossState();P.boss.d=5000;save();bossScreen()');log(/خد جايزة الوحش/.test(await A.evaluate(()=>document.body.innerText)),'الوحش وقع وزرار الجايزة ظهر');
  const c0=await ev(A,'P.coins');await A.click('[data-act=bossclaim]');await A.waitForTimeout(400);log(await ev(A,'P.coins')-c0===700&&await ev(A,'P.boss.got')===1,'الجايزة اتاخدت مرة واحدة (700 عملة)');
  await ev(A,'bossClaim()');log(await ev(A,'P.coins')-c0===700,'مفيش جايزة مرتين');
  /* عشيرة */
  await ev(A,"P.clan={id:'CL1',name:'النسور',em:'🦅',owner:'SC-AAAA11',members:[{id:'SC-AAAA11',name:'يحيى'},{id:'SC-BBBB22',name:'بسمة'},{id:'SC-CCCC33',name:'كريم'}],v:1};P.boss=null;save()");
  log(await ev(A,'bossMax()')===Math.round(2200*3*.85/10)*10,'صحة الوحش في عشيرة 3 أعضاء = '+Math.round(2200*3*.85/10)*10);
  await ev(A,"onClan({kind:'clan_boss',id:'SC-BBBB22',name:'بسمة',cid:'CL1',wk:bossWk(),d:2500})");
  log(await ev(A,'bossState().tot')===2500,'ضربات بسمة اتجمعت مع العشيرة');
  await ev(A,'bossScreen()');log(/بسمة/.test(await A.evaluate(()=>document.body.innerText)),'صفحة الوحش بتعرض ضربات الأعضاء');
  /* رابط الدعوة: لاعب جديد */
  const N=await page(b,null);
  log(await until(N,()=>(document.getElementById('rfc')||{}).value==='SC-REFR11',6000),'اللعبة عرفت مين اللي دعاه وملت الكود لوحدها');
  await N.fill('#nm','ندى');await N.evaluate(()=>{const b=document.createElement('button');b.dataset.act='create';document.body.appendChild(b);b.click()});await N.waitForTimeout(500);
  log(await ev(N,'P.refBy')==='SC-REFR11','الكود اتسجل للاعب الجديد');
  await N.waitForTimeout(7000);log(!CALLS.some(c=>c.type==='refdone'),'مفيش مكافأة قبل أول ماتش');
  await ev(N,'P.games=1;save();refTick()');await N.waitForTimeout(1500);log(CALLS.some(c=>c.type==='refdone'&&c.ref==='SC-REFR11')&&await ev(N,'P.refSent')===1,'بعد أول ماتش المكافأة اتبعتت');
  /* صاحب الدعوة */
  const R=await page(b,{name:'رامي',id:'SC-REFR11',welcomed:1,tutSeen:1,coins:100,xp:100,games:3,lastSeen:'2099-01-01'});
  await ev(R,'inboxPull()');await R.waitForTimeout(2000);const rc0=100;console.log('   coins',await ev(R,'P.coins'),JSON.stringify(await ev(R,'P.refGot')));
  log(await ev(R,'P.coins')-rc0===500&&/نزّل اللعبة من رابطك/.test(await R.evaluate(()=>document.body.innerText)),'صاحب الدعوة خد 500 عملة');
  await ev(R,"P.mbAt=0;inboxPull()");await R.waitForTimeout(1500);log(await ev(R,'P.coins')-rc0===500,'الـ500 مش بتتكرر');
  for(const p of [A,N,R])if(p.errs.length)log(false,'أخطاء جافاسكريبت',p.errs.slice(0,3).join(' | '));
 }catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}
 console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
