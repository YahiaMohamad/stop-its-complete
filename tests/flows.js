/* اختبار مشاكل اتبلّغ عنها: انسحاب المليون بيوقف الوقت، الدفتر بيقول الكلمة جت منين، لوحة الترتيب حقيقية
   التشغيل: cd www && python3 -m http.server 8766  ثم  node tests/flows.js */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let ok=0,bad=0;const log=(c,m,x='')=>{c?ok++:bad++;console.log((c?'✓ ':'✗ ')+m+(x?' — '+x:''))};
const p=await b.newPage({viewport:{width:390,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__fakePeer=window.__fakePeer||function(){}});
await p.route('**/script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));
await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2200);await p.fill('#nm','فلو');await p.click('[data-act=create]');await p.waitForTimeout(400);
const ev=s=>p.evaluate(s=>__ev(s),s);const act=async(a,g)=>{await p.evaluate(([a,g])=>{const b=document.createElement('button');b.dataset.act=a;if(g!=null)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(400)};
/* 1 المليون: الانسحاب بيوقف الوقت */
await act('mil');await act('milgo');await p.waitForTimeout(800);
const left=()=>ev('QQ?QQ.dl-Date.now():-1');const l0=await left();await act('milquit');await p.waitForTimeout(3000);const l1=await left();
log(l0>0&&Math.abs(l0-l1)<700,'المليون: الوقت واقف وإنت بتفكر تنسحب',Math.round(l0/1000)+'ث → '+Math.round(l1/1000)+'ث');
await p.evaluate(()=>document.querySelector('.cover.askc #kn').click());await p.waitForTimeout(1500);const l2=await left();log(l2>0&&l2<l1-800,'المليون: «كمّل» بيرجّع الوقت يمشي');
await act('milquit');console.log(await ev('JSON.stringify({q:!!QQ,c:[...document.querySelectorAll(".cover.askc")].map(c=>c.innerText.slice(0,60))})'));await p.evaluate(()=>document.querySelector('.cover.askc #ky').click());await p.waitForTimeout(500);console.log(await ev('JSON.stringify({q:!!QQ,scr:SCR,cv:document.querySelectorAll(".cover").length,ml:!!ML,txt:document.querySelector("main").innerText.slice(0,80)})'));log(await ev('!QQ'),'المليون: الانسحاب بيخلص المحاولة');
/* 2 الدفتر: كل كلمة مكتوب جت منين */
await ev("nbAdd('كلمة تجربة','fruit','ك','hint')");await act('notebook');await p.waitForTimeout(300);
await ev("nbInfo(P.nb[0].k)");await p.waitForTimeout(300);log(/من لمبة المساعدة/.test(await p.evaluate(()=>document.body.innerText)),'الدفتر: بيقول الكلمة جت منين');
log(/مش إجاباتك/.test(await p.evaluate(()=>document.querySelector('main').innerText)),'الدفتر: موضّح إن دي اقتراحات اللعبة مش إجاباتك');
/* 3 الترتيب: مفيش أسماء وهمية */
for(const t of ['g','a','f']){await act('board');await act('btab',t);const tx=await p.evaluate(()=>document.querySelector('main').innerText);log(!/افتراضيين/.test(tx),'الترتيب ('+t+'): حقيقي مش وهمي')}
/* 4 كلمة الصنف متتحسبش في الحرف */
const V=(c,w,L)=>ev(`(()=>{const x=CATS.find(k=>k.d===${JSON.stringify(c)}||k.id===${JSON.stringify(c)});const id=x?x.id:${JSON.stringify(c)};return validate(id,${JSON.stringify(w)},${JSON.stringify(L)}).s})()`);
const cases=[['fish','سمك موسى','س','no'],['fish','سمك موسى','م','ok'],['fish','سمكة كوستا','س','no'],['breakfast','روزبيف بالبيض','ر','ok'],['fruit','فاكهة موز','ف','no'],['fruit','فاكهة موز','م','ok'],['fruit','فاكهة النجمة','ن','ok'],['game','لعبة الكراسي الموسيقية','ل','no'],['game','لعبة الكراسي الموسيقية','ك','ok'],['game','ماينكرافت','م','ok'],['fish','سمك بلطي','س','no'],['fish','سمك بلطي','ب','ok'],['cheese','جبنة رومي','ج','no'],['cheese','جبنة رومي','ر','ok'],['fish','حصان البحر','ح','ok'],['fruit','رامبوتان','ر','ok'],['tool','شاكوش','ش','ok']];
/* قاموس الذكاء الاصطناعي (ai.json) فيه «جبنة رومي» نفسها: البادئة العامة لازم تتشال (كان بيقبل «جبنة رومي» في الجيم) */
await ev("idxAdd('cheese',['جبنة رومي','جبنة رومانو','جبنة رونكال','جبن مصري']);idxAdd('fish',['سمك بلطي نيلي','سمكة كوستا ريكا'])");
for(const [c,w,L,e] of cases){let r;try{r=await V(c,w,L)}catch(x){r='err:'+x.message.slice(0,60)}log(e==='ok'?r==='ok':r!=='ok','«'+w+'» في حرف '+L+(e==='ok'?' صح':' غلط'),r)}
/* 5 المزاد بيفهم الإجابات المتشابهة */
const S=(a,b,c)=>ev(`(()=>{const x=CATS.find(k=>k.d===${JSON.stringify(c)});return auSame(${JSON.stringify(a)},${JSON.stringify(b)},x?x.id:${JSON.stringify(c)})})()`);
for(const [a,b,c,e] of [['فوجو','الفوجو','fish',1],['بط','بط موسكوفي','bird',1],['قط','قط سيامي','animal',1],['استاكوزا','استاكوزا نيلي','fish',1],['بلطي مقلي','بلطي مشوي','fish',1],['فوجو','الأرنب الفوجو','fish',1],['سمك موسى','سمك بلطي','fish',0],['أبو فروة','أبو صندوق','fruit',0],['بطيخ','بلح','fruit',0],['حصان البحر','حصان','fish',1]]){let r;try{r=await S(a,b,c)}catch(x){r='err'}log(!!r===!!e,'المزاد: «'+a+'» و«'+b+'» '+(e?'نفس الإجابة':'إجابتين مختلفين'),String(r))}
/* 6 تسجيل ماتشات الألعاب التانية + قفل خانة مشتراة + الترتيب ميعلقش */
const h0=await ev('P.history.length');await ev("matchRec('wordle','win',2,[{id:'SC-ZZZZ99',name:'سامي'}],[1])");
log(await ev('P.history.length')===h0+1&&await ev("!!(P.h2h&&P.h2h['SC-ZZZZ99']&&P.h2h['SC-ZZZZ99'].w===1)"),'ماتش حزّر فزّر بيتسجل في آخر المباريات ولعبت معاهم');
const cid=await ev("Object.keys(CPACK)[0]");await ev(`shopInit();P.own.cat.push('${cid}');P.set.cats.push('${cid}');save()`);log(await ev(`dictCats().includes('${cid}')`),'الخانة المشتراة شغالة');
await act('catoff',cid);log(!(await ev(`dictCats().includes('${cid}')`)),'قفل الخانة المشتراة بيشيلها من الألعاب');await act('catoff',cid);log(await ev(`dictCats().includes('${cid}')`),'فتحها تاني بيرجّعها');
await act('board');await act('btab','a');await p.waitForTimeout(1500);const bt=await p.evaluate(()=>document.querySelector('main').innerText);log(!/بنجيب الترتيب/.test(bt),'الترتيب مبيفضلش معلق على «بنجيب الترتيب»',bt.slice(0,60).replace(/\s+/g,' '));
/* 7 حدود الشراء اليومي */
await ev("P.coins=99999;save()");await ev("buyBoost('milx',true)");await ev("buyBoost('milx',true)");log(await ev("((P.mil||{})[today()]||{}).x")===1,'محاولة المليون الزيادة مرة واحدة بس في اليوم');
await ev("buyBoost('gnx',true);buyBoost('gnx',true);buyBoost('gnx',true)");log(await ev("gnState().x")===2,'بحث الجني الزيادة مرتين بس في اليوم');
/* 8 صفّها: 30 ثانية لاختيار المربع وبعدها الدور بيتنقل */
await ev("P.set.gxk='xo';P.set.mixLoc=0;gxStart(false)");await p.waitForTimeout(1500);
await ev("(()=>{if(GX&&!gxHere()){GX.turn=GX.players.findIndex(p=>!p.bot);gxTurn()}})()");await p.waitForTimeout(300);const t0=await ev("GX&&GX.turn");if(await ev("GX&&GX.phase==='pick'&&gxHere()")){await ev("GX.pdl=Date.now()-1");await p.waitForTimeout(700);log(await ev("GX.turn")!==t0,'صفّها: لو الـ30 ثانية خلصوا الدور بيروح للخصم')}else log(false,'صفّها: مبدأش بدوري',String(t0));
log(/⏳/.test(await p.evaluate(()=>(document.getElementById('gxst')||{}).textContent||'')),'صفّها: العداد ظاهر');await ev("GX&&clearInterval(GX.ptm);GX=null");
/* 9 رسومات المتجر مبتغطيش على الأسامي */
for(const t of ['box','boxes']){await ev(`shop('${t}')`);await p.waitForTimeout(400);const bad=await p.evaluate(()=>[...document.querySelectorAll('.sitem,.sbox')].filter(c=>{const a=c.querySelector('svg'),n=c.querySelector('.sname,b');if(!a||!n)return false;const r1=a.getBoundingClientRect(),r2=n.getBoundingClientRect();const ov=Math.min(r1.bottom,r2.bottom)-Math.max(r1.top,r2.top),hx=Math.min(r1.right,r2.right)-Math.max(r1.left,r2.left);return ov>2&&hx>2}).length);log(bad===0,'المتجر ('+t+'): الرسمة مبتغطيش على الاسم',bad+' متداخلين')}
/* 10 ممنوعين في التصميم: نجوم جيميناي ✨ وقوس قزح (🌈 أو ألوان بتلف hue-rotate) */
{const src=require('fs').readFileSync(require('path').join(__dirname,'../www/index.html'),'utf8');log(!/✨|🌈|hue-rotate\(360/.test(src),'مفيش ✨ ولا قوس قزح في أي حتة',(src.match(/.{0,30}(✨|🌈|hue-rotate\(360).{0,10}/)||[''])[0])}
/* 11 مفيش ظل مربع ورا رسومات المتجر */
await ev("shop('hot')");await p.waitForTimeout(400);log(await p.evaluate(()=>[...document.querySelectorAll('.spv')].every(e=>getComputedStyle(e).overflow==='visible')),'رسومات المتجر من غير ظل مربع (مش مقصوصة)');
/* 12 المفاتيح الزيادة بتتحول عملات لما الأقفاص كلها تتفتح */
await ev("P.cgot=CAGE.map((_,i)=>i);P.keys=3;const c0=P.coins;window.__c0=c0;save()");log(await ev("P.keys")===0&&await ev("P.coins>window.__c0"),'فاتح كل الأقفاص: المفاتيح اتحولت عملات');
await ev("P.keys=(P.keys||0)+2;save()");log(await ev("P.keys")===0,'مفاتيح جاية من صندوق أو هدية بتتحول لوحدها');
/* 13 اعتراض سؤال اليوم */
await ev("P.qotd={};const q=qotdToday();P.qotd[today()]={a:'كلمةغريبة',ok:false,c:q.c,L:q.L,obj:0};save();home()");await p.waitForTimeout(300);await ev("TDT='q';home()");await p.waitForTimeout(300);
log(await p.evaluate(()=>!!document.querySelector('[data-act=qobj]')),'سؤال اليوم: فيه زرار اعتراض لما الإجابة تتحسب غلط');const cq=await ev('P.coins');await act('qobj');log(await ev("P.qotd[today()].ok===true")&&await ev('P.coins')>cq,'الاعتراض بيحسبها وبيبعتها للمراجعة');
/* 14 كيس الفتح من غير شرشرة */
await ev("cardFX({title:'t',txt:'x',items:[{ic:'💪',t:'كارت'}]})");await p.waitForTimeout(600);log(await p.evaluate(()=>{const f=document.querySelector('.p3front'),t=document.querySelector('.p3top');return!!f&&getComputedStyle(f).clipPath==='none'&&getComputedStyle(t).clipPath==='none'&&!!document.querySelector('.p3crimp.b')}),'أنيميشن الكيس: لحامات مستقيمة مش مشرشرة');await ev("fxClear();document.querySelectorAll('.cover').forEach(x=>x.remove())");
/* 15 الإشعارات مبتجريش: كل واحد بياخد وقته والتاني بيستنى */
await p.evaluate(()=>__ev("TQ.length=0;tOn=false;toast('رسالة أولى طويلة شوية عشان نتأكد إنها بتفضل وقت كفاية للقراية');toast('رسالة تانية')"));await p.waitForTimeout(2500);
log(await p.evaluate(()=>/رسالة أولى/.test(document.getElementById('toast').textContent)&&document.getElementById('toast').classList.contains('on')),'الإشعار الأول لسه ظاهر بعد 2.5 ثانية رغم إن فيه واحد بعده');
await p.evaluate(()=>document.getElementById('toast').click());await p.waitForTimeout(600);log(await p.evaluate(()=>/رسالة تانية/.test(document.getElementById('toast').textContent)),'الدوسة على الإشعار بتعدّيه للي بعده');
/* 16 إشعار «صح» في المليون سريع ومبيتراكمش */
await p.evaluate(()=>__ev("TQ.length=0;tOn=false;toast('✅ صح! وصلت 10 عملة',1);toast('✅ صح! وصلت 25 عملة',1);toast('✅ صح! وصلت 50 عملة',1)"));await p.waitForTimeout(1700);
log(await p.evaluate(()=>/50 عملة/.test(document.getElementById('toast').textContent)||!document.getElementById('toast').classList.contains('on')),'المليون: إشعارات «صح» سريعة ومبتتراكمش');
for(const [c,w,L] of [['juice','كنتالوب','ك'],['invention','رصاصة','ر'],['job','تباع','ت']]){const r=await ev(`(()=>{const x=CATS.find(k=>k.d==='${c}');return x?validate(x.id,'${w}','${L}').s:'nocat'})()`);log(r==='ok','«'+w+'» بتتقبل',r)}
/* 17 مفيش إشعارات فوق فتح الصندوق */
await ev("TQ.length=0;tOn=false;boxFX({title:'t',items:[{ic:'🪙',t:'+5',n:'5'}]})");await p.waitForTimeout(400);await ev("toast('🎯 خلصت «مهمة أ» +50 عملة');toast('🎯 خلصت «مهمة ب» +70 عملة')");await p.waitForTimeout(700);
log(await p.evaluate(()=>!document.getElementById('toast').classList.contains('on')),'أثناء فتح الصندوق مفيش إشعارات بتظهر فوقه');
await ev("fxClear();document.querySelectorAll('.cover').forEach(x=>x.remove())");await p.waitForTimeout(1300);log(await p.evaluate(()=>/خلصت 2 مهام \+120/.test(document.getElementById('toast').textContent)),'بعد ما يتقفل: إشعار واحد بالمهام كلها',await p.evaluate(()=>document.getElementById('toast').textContent));
/* 18 إنجازات بتتستلم بالإيد */
await ev("P.achR=[];const a=ACHS.find(x=>!P.ach.includes(x.id)&&x.st==='games');P.games=Math.max(P.games,a.n);window.__aid=a.id;window.__c1=P.coins;checkAch()");
log(await ev("P.ach.includes(window.__aid)&&P.achR.includes(window.__aid)&&P.coins===window.__c1"),'الإنجاز اتفتح بس الهدية مستنياك تستلمها');
await ev("achs()");await p.waitForTimeout(300);log(await p.evaluate(()=>!!document.querySelector('[data-act=achall]')&&!!document.querySelector('[data-act=achget]')),'فيه زرار «اجمع هدايا الإنجازات» وزرار لكل إنجاز');
await p.evaluate(()=>document.querySelector('[data-act=achall]').click());await p.waitForTimeout(300);log(await ev("P.achR.length===0&&P.coins>window.__c1"),'«اجمع الكل» استلم الهدايا');
/* 19 كلام الرفقاء مناسب للعبة */
log(await ev("(()=>{const p=PALS2[2];PG={p,g:'auction'};const a=palQuip();PG={p,g:'tug'};const t=palQuip();PG=null;return p.qa.includes(a)&&p.qt.includes(t)})()"),'الرفيق بيتكلم عن المزايدة في المزاد وعن الشد في شد الحبل');
/* 20 الكشف: خانة فيها حرف واحد تتحسب فاضية */
await ev("stopTimers();document.querySelectorAll('.cover,.cer').forEach(x=>x.remove());home()");await act('setup','solo');await act('rounds','1');await act('start');await p.waitForTimeout(4200);
const rv=await p.evaluate(()=>{const ins=[...document.querySelectorAll('#f input')];if(!ins.length)return'noinp';const L=__ev('Lof(G.r,'+JSON.stringify(ins[0].dataset.cat)+')');ins.forEach(i=>{i.value=L});__ev('CUR.reveal()');return ins.some(i=>i.value.trim().length>=2)?'ok':'none'});
log(rv==='ok','الكشف بيشتغل حتى لو كاتب حرف واحد في كل الخانات',rv);await ev("stopTimers();G=null;home()");
/* 21 تلميح مبارزة حزّر فزّر: مقفول في 3 حروف، وبعد 5 محاولات، وللي مابدأش بس */
await ev("wdDuelStart(false)");await p.waitForTimeout(500);
const hk=async(n,rows,starter)=>ev(`(()=>{WD.n=${n};WD.ans=Array(${n}).fill('ظ');WD.keys={};WD.hinted=0;WD.done=false;WD.rows=Array(${rows}).fill(0).map(()=>({g:[],r:[]}));WD.turn=${starter}?WDD.first:1-WDD.first;return !!wdHintOk()})()`);
log(!(await hk(3,8,0)),'تلميح حزّر فزّر مقفول في الكلمات اللي من 3 حروف');
log(!(await hk(5,4,0)),'تلميح حزّر فزّر مقفول قبل 5 محاولات');
log(await hk(5,5,0),'تلميح حزّر فزّر بيتفتح بعد 5 محاولات للي مابدأش');
log(!(await hk(5,6,1)),'تلميح حزّر فزّر مش من حق اللي بدأ الجولة');
await ev("WD.n=5;WD.turn=WDD.first;wdDraw()");log(/من حق/.test(await p.textContent('.wdtop').catch(()=>'')),'لافتة «التلميح من حق…» ظاهرة');
await ev("WD.done=true;WDD.over=true;WD=null;WDD=null;home()").catch(()=>{});
/* 22 أساطير المتجر: الشراء بيخصم السعر ومينفعش تلبسه قبل ما تشتريه */
await ev("P.coins=70000;P.gav=[];P.avatar='🙂';save()");await act('pickav','g:0');log(await ev("P.avatar")!=='g:0','أفاتار أسطورة المتجر مينفعش يتلبس قبل الشراء');
await ev("buyGav('g:0')");await p.waitForTimeout(300);await p.click('.askc #ky').catch(()=>{});await p.waitForTimeout(400);
log(await ev("(P.gav||[]).includes('g:0')&&P.coins===10000"),'شراء زهران بـ60,000',await ev("P.coins+' '+JSON.stringify(P.gav)"));
log(/<svg/.test(await ev("avIn('g:1')")),'رسمة قبطان سفينة الأشباح شغالة');
await ev("P.gav=[];P.id='SC-LEYOJ4';gOwnerGift()");log(await ev("(P.gav||[]).includes('g:0')"),'صاحب اللعبة بياخد زهران ببلاش');
await ev("P.gav=[];P.id='SC-AAAA11';gOwnerGift()");log(!(await ev("(P.gav||[]).includes('g:0')")),'أي لاعب تاني مبياخدوش ببلاش');
/* 23 المتجر بيسأل قبل أي لبس أو شراء */
await ev("P.gav=['g:1'];P.avatar='🙂';P.photo='';save()");await act('pickav','g:1');
log(await ev("P.avatar")!=='g:1'&&await ev("!!document.querySelector('.askc')"),'اللبس بيسأل الأول');await p.click('.askc #ky');await p.waitForTimeout(300);log(await ev("P.avatar")==='g:1','بعد «البسه» الأفاتار اتلبس');
for(let [a,g,chk] of [['sboost','dxp',"P.coins"],['buycard','time',"P.coins"],['buycat','?',"P.coins"]]){if(g==='?')g=await ev("shopInit();Object.keys(CPACK).find(k=>!P.own.cat.includes(k))");await ev("P.coins=9999;save()");await act(a,g);const asked=await ev("!!document.querySelector('.askc')"),c=await ev(chk);log(asked&&c===9999,'الشراء بيسأل الأول: '+a);await p.click('.askc #kn').catch(()=>{});await p.waitForTimeout(250)}
log(await ev("QOTDC.length===43&&QOTDC.every(c=>CATS.some(x=>x.id===c))"),'قايمة سؤال اليوم ثابتة وكل خاناتها موجودة');
/* 24 زعيم الرحلة: سرعة كتابة واقعية، وستوب بدري ياخد اللي كتبه بس، والكلمة السرية مش كل مرة */
await ev("home()");await ev("P.jlock=0;P.jpend=0;P.set.secret=true;save();jPlay(17)");
for(let k=0;k<40&&!(await ev('!!(G&&G.mode==="journey")'));k++)await p.waitForTimeout(100);await ev("G.noSpin=1");await ev("play()");await p.waitForTimeout(2200);
const jb=JSON.parse(await ev("JSON.stringify({acc:G.players.find(p=>p.bot).acc,sp:G.players.find(p=>p.bot).sp,on:document.getElementById('on0')&&document.getElementById('on0').textContent})"));
log(jb.acc<.85&&jb.sp>=6,'زعيم الشام مستواه صعب مش أسطوري وبياخد وقت في الكتابة',JSON.stringify(jb));
await ev("endTurn('complete')");const jn=await ev("Object.keys(G.ans[G.r][G.players.findIndex(p=>p.bot)]||{}).length");
log(jn===0,'ستوب بعد ثانيتين: الزعيم ملحقش يكتب ولا إجابة',jn);
const hits=await ev("(()=>{let h=0;G.r=0;G.secretOff=false;for(let k=0;k<200;k++){G.secret=[];pickSecret(0);const sc=G.secret[0];if(!sc)continue;const a={};a[sc.c]=sc.w;botNoSecret(a,G.letters[0]);if(a[sc.c]&&secretHit(0,sc.c,a[sc.c]))h++}return h})()");
log(hits<40,'الكلمة السرية بتتكتب صدفة نادرة بس',hits);
await ev("G.playing=false;stopTimers();G=null;home()").catch(()=>{});
/* 25 أنقذه: السؤال الجديد ميرسمش الشاشة كلها (الرسمة اللي فوق بتفضل نفس العنصر، فالصفحة متتنطّش) */
await ev("home();P.welcomed=1;rescue()");await p.waitForTimeout(300);await ev("A.rgo()");await p.waitForTimeout(600);
await ev("window.__sc=document.querySelector('.scene svg');window.__qi=document.getElementById('qi')");
await p.evaluate(()=>{const w=__ev("wordsFor(QQ.cat,QQ.L)[0]");const i=document.getElementById('qi');i.value=w;document.getElementById('qf').requestSubmit()});await p.waitForTimeout(1200);
log(await ev("document.querySelector('.scene svg')===window.__sc&&!!QQ"),'أنقذه: الرسمة فضلت مكانها مع السؤال الجديد');
await p.evaluate(()=>{const w=__ev("wordsFor(QQ.cat,QQ.L)[0]");const i=document.getElementById('qi');i.value=w;document.getElementById('qf').requestSubmit()});await p.waitForTimeout(1200);
log(await ev("RS.good===2"),'أنقذه: الإجابة التانية اتحسبت مرة واحدة بس (مفيش مستمع قديم)',await ev("RS.good"));
await ev("stopTimers();QQ=null;home()");
/* 26 صفّها: لو مفيش خط ممكن، الماتش بيكمّل (مفيش تعادل لوحده) */
await ev("home();gxStart&&0");
const gxb=await ev("(()=>{if(typeof gxCheck!=='function')return 'nofn';const sv=GX;GX={n:4,lines:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]],cells:Array.from({length:16},()=>({o:-1})),win:null};const o=[0,0,1,1, 1,1,0,0, 0,0,1,1, 1,0];o.forEach((v,i)=>GX.cells[i].o=v);const r=gxCheck(),b=gxBlocked();GX=sv;return JSON.stringify({r,b})})()");
log(/"r":null/.test(gxb)&&/"b":true/.test(gxb),'صفّها: لوحة مقفولة من غير خط ماتتنهيش تعادل لوحدها',gxb);
/* 27 حزّر فزّر: نفس الكلمة متتكتبش مرتين في نفس الجولة */
await ev("home();wdDuelStart(false)");await p.waitForTimeout(500);
const rep=await ev("(async()=>{const w=[...wdSet()].find(k=>[...k].length===WD.n&&k!==WD.ans.join(''));WD.rows=[{g:[...w],r:Array(WD.n).fill('r'),p:0}];WD.cur=[...w];WD.turn=0;await wdCheck();return WD.rows.length})()");
log(rep===1,'حزّر فزّر: الكلمة المكررة اترفضت',rep);
await ev("WD.done=true;WD=null;WDD=null;home()").catch(()=>{});
/* 28 معلومة حزّر فزّر: صفحة فيها كذا معنى (يمام) متجيبش الجيش/الشرطة، وبتيجي معاها صورة */
const wi=await ev(`(async()=>{const ow=wiki,oa=aiAsk;
  wiki=async(q,ms,host)=>{if(/wikidata/.test(host||''))return{search:[]};if((host||'ar.wikipedia.org')!=='ar.wikipedia.org')return{query:{pages:{}}};
    if(/generator=search/.test(q))return{query:{pages:{5:{index:1,title:'يمام شائع',extract:'اليمام طائر من فصيلة الحمام يعيش في الحقول.',thumbnail:{source:'https://thumb.wikimedia.org/x/dove.jpg?utm_source=ar.wikipedia.org'}}}}};if(/titles=/.test(q)&&/%D9%8A%D9%85%D8%A7%D9%85/.test(q))return{query:{pages:{1:{title:'يمام',extract:'يمام مطوق أوراسي: نوع من الطيور. يمام وحدة خاصة في شرطة الحدود الإسرائيلية يمام: جنس من الطيور يعيش في الحقول. يمام: فرقة شرطة في الكيان الصهيوني.',thumbnail:{source:'https://upload.wikimedia.org/x/yamam.jpg'}},2:{title:'يمامة',extract:'اليمامة طائر من الحمام يعيش في الحقول والمدن ويتغذى على الحبوب.',thumbnail:{source:'https://upload.wikimedia.org/x/dove.jpg'}}}}};return{query:{pages:{}}}};
  aiAsk=async()=>null;delete (P.winfo||{})['bird|'+key('يمام')];
  try{return JSON.stringify(await wordInfo('يمام','bird'))}finally{wiki=ow;aiAsk=oa}})()`);
log(!/(اسرائيل|إسرائيل|الصهيون|شرطة)/.test(wi)&&/طيور|طائر/.test(wi),'معلومة «يمام»: من غير الكلام عن الشرطة الإسرائيلية',wi);
log(/(upload|thumb)\.wikimedia\.org/.test(wi),'معلومة «يمام»: جاية بصورة',wi);
/* 29 معلومة اليوم واحدة عند الكل مهما كان اللي شافه قبل كده */
const f1=await ev("(()=>{P.factQ={d:'',k:'',seen:[]};return factToday()[1]})()"),f2=await ev("(()=>{P.factQ={d:'',k:'',seen:FACTS.slice(0,40).map(x=>String(x[1]).slice(0,50))};return factToday()[1]})()");
log(f1===f2,'معلومة اليوم واحدة عند لاعب جديد ولاعب قديم',f1+' | '+f2);
/* 30 الكلمة اللازقة: «رانجروفر» = «رينج روفر» */
log(await ev("validate('carbrand','رانجروفر','ر').s")==='ok','«رانجروفر» لازقة اتقبلت');
log(await ev("validate('animal','قطكلب','ق').s")!=='ok','«قطكلب» متتقبلش');
/* 31 قفل الشاشة وإنت في ماتش: الجيم بيتوقف لوحده */
await ev("home();P.welcomed=1;rescue()");await p.waitForTimeout(300);await ev("A.rgo()");await p.waitForTimeout(600);
await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});
const ap=await ev("PZ.on===1");await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});
log(ap,'قفل الشاشة في أنقذه: الجيم اتوقف لوحده');
await ev("pzStop();stopTimers();QQ=null;home()");
/* 32 صورة المعلومة بتتحمّل وتظهر */
await p.route('**/upload.wikimedia.org/**',r=>r.fulfill({status:200,contentType:'image/png',headers:{'access-control-allow-origin':'*'},body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==','base64')}));
await ev("(()=>{const d=document.createElement('div');d.id='wit';d.innerHTML='<img class=\"wiimg\" hidden data-src=\"https://upload.wikimedia.org/x/a.png\">';document.body.appendChild(d);wiImgScan()})()");
await p.waitForTimeout(800);
log(await ev("(()=>{const i=document.querySelector('#wit img');const ok=!!i&&!i.hidden&&/^blob:/.test(i.src);document.getElementById('wit').remove();return ok})()"),'صورة المعلومة اتحمّلت وظهرت');
/* 33 الرئيسية: الهدية والكارت والسؤال والمعلومة وأي إعادة رسم وإنت على الرئيسية متطلّعكش لفوق */
await ev("P.myst=0;P.gift={day:0,last:'',seen:''};P.qotd={};P.fact={};save();document.querySelectorAll('.cover').forEach(x=>x.remove());home()");await p.waitForTimeout(300);
const hsY=async()=>{await p.evaluate(()=>window.scrollTo(0,document.querySelector('.today').getBoundingClientRect().top+scrollY-120));await p.waitForTimeout(150);return p.evaluate(()=>Math.round(scrollY))};
for(const [n,code] of [['إعادة رسم',"home()"],['الهدية',"claimGift();home()"],['الكارت',"openMyst()"],['السؤال',"TDT='q';home();(document.querySelector('.tdp[data-tp=q] input')||{}).value='زززز';answerQotd()"],['المعلومة',"factAnswer('')"]]){
  await ev("document.querySelectorAll('.cover').forEach(x=>x.remove())");const y0=await hsY();await ev(code);await p.waitForTimeout(700);const y1=await p.evaluate(()=>Math.round(scrollY));
  log(y0>200&&Math.abs(y1-y0)<160,'الرئيسية فضلت مكانها بعد '+n,y0+' → '+y1)}
await ev("document.querySelectorAll('.cover').forEach(x=>x.remove());shop('av')");await p.evaluate(()=>scrollTo(0,600));await ev("home()");await p.waitForTimeout(200);
log(await p.evaluate(()=>scrollY<5),'الرجوع للرئيسية من شاشة تانية بيبدأ من فوق');
/* 34 حزّر فزّر: تصليح حرف في صف متملي المؤشر يفضل مكانه */
await ev("home();wordle()");await p.waitForTimeout(500);
const wpos=await ev("(()=>{WD.cur=Array(WD.n).fill('ب');WD.pos=1;wdType('ت');return WD.pos})()");
log(wpos===1,'حزّر فزّر: بعد تصليح حرف في كلمة كاملة المؤشر فضل على نفس الحرف',wpos);
/* البوتات مبتلبسش أفاتار حصري إنت لسه مفتحتوش */
const bav=await ev("(()=>{P.bav=[];P.mav=[];P.lav=[];P.cgot=[];P.sav=[];P.cav=[];P.gav=[];const s=new Set();for(let i=0;i<400;i++)s.add(rmAvatar(60));return [...s].filter(a=>/^[a-z]:/.test(a)).join(',')})()");
log(bav==='','البوت ميلبسش أفاتار حصري مش معاك',bav);
/* 35 «كوكا» لاعب مصري: صفحة الممثلة متتقبلش */
const kk=await ev(`(async()=>{const ow=wiki,oa=aiAsk;wiki=async(q,ms,host)=>{if(/wikidata/.test(host||''))return{search:[]};if(/titles=/.test(q))return{query:{pages:{1:{title:'كوكا',extract:'كوكا، ممثلة مصرية. اشتهرت بأدوار الست البدوية في أفلام كثيرة.'}}}};return{query:{pages:{}}}};aiAsk=async()=>null;delete (P.winfo||{})['egplayer|'+key('كوكا')];
  try{return JSON.stringify(await wordInfo('كوكا','egplayer'))}finally{wiki=ow;aiAsk=oa}})()`);
log(!/ممثلة/.test(kk),'معلومة «كوكا» اللاعب: صفحة الممثلة اترفضت',kk);
/* 36 صورة المعلومة من أول مرة (مش من الكاش): wiLoad بيجيب المعلومة وبيعرض الصورة فعلًا */
await p.route('**/thumb.wikimedia.org/**',r=>r.fulfill({status:200,contentType:'image/png',headers:{'access-control-allow-origin':'*'},body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==','base64')}));
await ev(`(()=>{window.__owi=wordInfo;wordInfo=async()=>({t:'البطيخ نبات من الفصيلة القرعية وثمرته حلوة.',s:'ويكيبيديا',img:'https://thumb.wikimedia.org/x/w.png',v:10});const d=document.createElement('div');d.id='wif';d.innerHTML='<div class="wic wait"></div>';document.body.appendChild(d);delete (P.winfo||{})['fruit|'+key('بطيخ')];wiLoad('بطيخ','fruit','#wif')})()`);
await p.waitForTimeout(1200);
log(await ev("(()=>{const i=document.querySelector('#wif img.wiimg');const ok=!!i&&!i.hidden&&/^blob:/.test(i.src);wordInfo=window.__owi;document.getElementById('wif').remove();return ok})()"),'صورة المعلومة ظهرت من أول مرة (من غير كاش)');
/* 37 معلومة الكلمة: الأسامي من غير بحث، ومن غير تشكيل، والتمرة مش الشجرة، وتونة مش تونا */
const nm=await ev(`(async()=>{let q=0;const ow=wiki,oa=aiAsk;wiki=async()=>{q++;return{}};aiAsk=async()=>{q++;return''};try{const d=document.createElement('div');d.id='wnm';d.innerHTML=wiCard('تامر','boy');document.body.appendChild(d);await wiLoad('تامر','boy','#wnm');const t=d.textContent;await wordInfo('تامر','boy');d.remove();return q+'|'+t+'|'+wiCard('نورا','girl').replace(/<[^>]+>/g,'')}finally{wiki=ow;aiAsk=oa}})()`);
log(/^0\|.*اسم مذكر.*\|.*اسم مؤنث/.test(nm),'أسامي الولاد والبنات من غير أي بحث',nm);
log(await ev("wiPlain('اللِّتْشِيَّة أو أنَنَاس')")==='اللتشية أو أنناس','المعلومة من غير تشكيل');
const lt=await ev(`(async()=>{const ow=wiki,oa=aiAsk,U='https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/';aiAsk=async()=>null;
  wiki=async(q,ms,host)=>{host=host||'ar.wikipedia.org';if(/wikidata/.test(host))return{search:[]};
    if(host==='ar.wikipedia.org'&&/langlinks/.test(q))return{query:{pages:{1:{langlinks:[{'*':'Lychee'}]}}}};
    if(host==='ar.wikipedia.org'&&/titles=/.test(q))return{query:{pages:{1:{title:'ليتشي',extract:'اللِّتْشِيَّة أو الليتشي فاكهة استوائية حلوة المذاق.',thumbnail:{source:U+'Lychee_tree.jpg/360px-Lychee_tree.jpg'}}}}};
    if(host==='en.wikipedia.org'&&/generator=images/.test(q))return{query:{pages:{1:{title:'File:Lychee flowers.jpg',imageinfo:[{thumburl:U+'f.jpg'}]},2:{title:'File:Litchi chinensis fruits.JPG',imageinfo:[{thumburl:U+'Litchi_chinensis_fruits.JPG/360px-Litchi_chinensis_fruits.JPG'}]}}}};
    if(host==='en.wikipedia.org')return{query:{pages:{1:{thumbnail:{source:U+'Lychee_plant_leaves.jpg/360px-x.jpg'}}}}};return{query:{pages:{}}}};
  delete (P.winfo||{})['fruit|'+key('ليتشي')];try{return (await wordInfo('ليتشي','fruit')).img}finally{wiki=ow;aiAsk=oa}})()`);
log(/Litchi_chinensis_fruits/.test(lt),'الليتشي: صورة التمرة مش الشجرة',lt);
log(await ev("!wdPool().fish.some(x=>x[0]==='تونا')&&wdPool().fish.some(x=>x[0]==='تونة')&&validate('fish','تونا','ت').s==='ok'"),'تونة هي المكتوبة، و«تونا» لسه بتتقبل إجابة',await ev("JSON.stringify(validate('fish','تونا','ت'))"));
/* 38 المليون: السلم بالجواهر لحد مليون، والتحويل بنفس العملات القديمة بالظبط */
log(await ev("MLGEM.length===MLAD.length&&MLGEM[14]===1000000&&MLGEM.every((x,i)=>!i||x>MLGEM[i-1])&&milGemOf(3000)===1000000&&milGemOf(10)===100"),'سلم المليون: 15 درجة وآخرها 1,000,000');
for(const [how,bank,i,add,g] of [['win',3000,14,3000,'1,000,000'],['quit',100,5,100,'1,000'],['lose',500,9,0,'']]){
 await ev(`document.querySelectorAll('.cover').forEach(x=>x.remove());P.coins=1000;save();ML={i:${i},bank:${bank},day:today()};milEnd2('${how}')`);const c=await ev("P.coins");await p.waitForTimeout(add?3900:300);
 const tx=await ev("(document.querySelector('#mconv')||{innerText:''}).innerText.replace(/\\s+/g,' ')");
 log(c===1000+add&&(!g||(tx.includes(g)&&tx.includes(add.toLocaleString('en-US')))),'المليون ('+how+'): العملات زادت '+add+' بالظبط والتحويل باين',c+' | '+tx)}
/* مفيش نرد في أي حتة في اللعبة (طلب صاحبها) */
log(!/[🎲🎰🃏🎴⚀-⚅]|جاكبوت/u.test(require('fs').readFileSync(require('path').join(__dirname,'../www/index.html'),'utf8')),'مفيش نرد ولا ماكينة قمار ولا كوتشينة في اللعبة');
/* الأسئلة اليومية مبتتكررش */
{const r=JSON.parse(await ev(`JSON.stringify((()=>{const D=n=>new Date(Date.UTC(2026,11,31)+n*864e5).toISOString().slice(0,10),N=FACT_ORD.length,f=[...Array(N)].map((_,i)=>factAt(D(i))[1]),q=[...Array(430)].map((_,i)=>qotdAt(D(i)));
 let gap=999;q.forEach((x,i)=>{for(let j=i+1;j<q.length;j++)if(q[j].c===x.c){gap=Math.min(gap,j-i);break}});
 return{N,u:new Set(f).size,bad:FACT_ORD.filter(x=>!x[0]||!x[1]||!x[2].length||!x[3]||!factMatch(x,x[2][0])).map(x=>x[1]),gap,pairs:new Set(q.slice(0,QOTO.length*4).map(x=>x.c+x.L)).size,same:QOTO.length*4,adj:q.filter((x,i)=>i&&x.L===q[i-1].L).length,empty:q.filter(x=>!x.L||!CATS.some(c=>c.id===x.c)).length}})())`));
log(r.N>=280&&r.u===r.N&&!r.bad.length,'معلومة اليوم: مفيش سؤال بيتكرر طول الدورة',JSON.stringify(r));
log(r.gap>=35&&r.pairs===r.same&&!r.empty,'سؤال اليوم: الخانة مبترجعش قبل ما كل الخانات تلف، وبحرف جديد')}
log(!errs.length,'مفيش أخطاء جافاسكريبت',errs.slice(0,2).join(' | '));
console.log(`نجح ${ok} · فشل ${bad}`);await b.close();process.exit(bad?1:0)})();
