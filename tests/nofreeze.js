/* المليون و12 بالليل، تأكيد الخروج من أي جيم، والحارس ضد التعليق */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:390,height:820},timezoneId:'Africa/Cairo'});const errs=[];p.on('pageerror',e=>errs.push(e.message));
let fail=0;const ok=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)fail++};
await p.addInitScript(()=>{window.__fakePeer=1;localStorage.clear()});
await p.clock.install({time:new Date('2026-12-16T23:59:45+02:00')});
/* السيرفر الحقيقي بيرجّع الوقت الحقيقي واللعبة بتظبط ساعتها عليه، فالساعة المزيفة بتاعة الاختبار كانت بتتلغي */
await p.route('**/script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));
await p.goto('http://localhost:8766/index.html');await p.clock.runFor(2500);await p.fill('#nm','تست');await p.click('[data-act=create]');await p.clock.runFor(800);
const ev=s=>p.evaluate(s=>window.__ev(s),s);const C=s=>p.evaluate(s=>document.querySelector(s).click(),s);
const ans=async()=>{const w=await ev("wordsFor(QQ.cat,QQ.L)[0]");await p.fill('#qi',w);await C('#qf button');await p.clock.runFor(1500)};
await ev("mil()");await C('[data-act=milgo]');await p.clock.runFor(800);await ans();await p.clock.runFor(12000);for(let k=0;k<8&&await ev('today()')!=='2026-12-17';k++)await p.clock.runFor(1000);
ok(await ev('today()')==='2026-12-17','عدّت 12 بالليل '+await ev('today()+" "+new Date().toString()'));await ans();ok(await ev('ML&&ML.i')===2&&await ev('!!TIMER'),'المليون كمّل بعد 12 من غير ما يعلق');
await C('header .logo');await p.clock.runFor(300);ok(!!await p.$('.cover.askc'),'اسم اللعبة بيسأل «متأكد؟» في المليون');
await C('.cover.askc #kn');await p.clock.runFor(1000);ok(await ev("SCR==='quick'&&!!QQ&&!!TIMER"),'«كمّل» بيرجّعك للسؤال والوقت شغال');
await C('header .logo');await p.clock.runFor(300);await C('.cover.askc #ky');await p.clock.runFor(800);ok(await ev("SCR==='home'&&ML===null"),'«اخرج» بيوديك الرئيسية');
await ev("home()");await p.clock.runFor(300);await C('header .logo');await p.clock.runFor(300);ok(!await p.$('.cover.askc'),'في الرئيسية مفيش سؤال');
await ev("chain()");await p.clock.runFor(300);if(await p.$('[data-act=hubgo]'))await C('[data-act=hubgo]');await p.clock.runFor(500);
await C('#me');await p.clock.runFor(300);ok(!!await p.$('.cover.askc'),'القايمة جوه الجيم بتسأل الأول');await C('.cover.askc #ky');await p.clock.runFor(500);ok(await ev("SCR==='home'")&&!!await p.$('.msheet'),'بعد الخروج القايمة بتفتح من الرئيسية');
await ev("document.querySelectorAll('.msheet,.cover').forEach(x=>x.remove());home()");
await ev("quickQ({L:'س',cat:'animal',time:20,done:r=>{throw new Error('boom')}})");await p.clock.runFor(300);await p.fill('#qi','سمكة');await C('#qf button');await p.clock.runFor(1500);ok(await ev("SCR==='home'"),'لو حصل خطأ بعد الإجابة بيرجّعك بدل ما يعلق');
ok(!errs.filter(e=>!/boom/.test(e)).length,'مفيش أخطاء جافاسكريبت '+errs.join(' | '));
console.log(fail?`فشل ${fail}`:'كله نجح');await b.close();process.exit(fail?1:0)})();
