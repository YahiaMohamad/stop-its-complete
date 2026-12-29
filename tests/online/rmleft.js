/* 1) المنافس العشوائي ميفضلش «معاك» بعد ما تخرج من نتيجته 2) المنصة 3) البوتات من غير علامة ولا أفاتار حصري 4) ضد واحد/اتنين من برّه */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();let ok=0,bad=0;const log=(c,t,x)=>{c?ok++:bad++;console.log((c?'✓ ':'✗ ')+t+(x!=null?' — '+x:''))};
const p=await b.newPage({viewport:{width:360,height:780},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__fakePeer=function(){}});await p.route('**/*google*/**',r=>r.abort());
await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(1500);await p.fill('#nm','عمار');await p.click('[data-act=create]');await p.waitForTimeout(500);
const ev=s=>p.evaluate(s=>__ev(s),s),shot=n=>process.env.SHOT?p.screenshot({path:process.env.SHOT+'/'+n+'.png'}):0,txt=()=>p.evaluate(()=>document.querySelector('main').innerText);
await ev("P.welcomed=1;P.recm=['setup|mix','rmpick|','mil|','daily|'];P.myst=0;P.set.fx=false;TDT='myst';save();document.querySelectorAll('.cover').forEach(c=>c.remove());home()");await p.waitForTimeout(500);await shot('home');
await p.evaluate(()=>document.querySelector('.today').scrollIntoView({block:'center'}));await p.waitForTimeout(300);await shot('today');
/* ماتش ضد كمبيوتر بعدد n، والنتيجة على طول */
const bots=(n,sc)=>ev(`(()=>{P.set.opp=${n};P.set.rounds=1;P.set.catMode='random';P.set.rcount=4;newGame('bots');stopTimers();G.playing=false;G.letters=['م'];G.r=0;G.ans=[G.players.map(()=>({}))];const S=${JSON.stringify(sc)};G.res=[G.players.map((q,i)=>Object.fromEntries(G.cats.map((c,k)=>[c,{pts:k?0:S[i],s:k?'empty':'ok',a:''}])))];return JSON.stringify(G.res[0][0])})()`);
const room=()=>ev("NET.host=true;NET.inLobby=false;NET.rm={kind:'rmix',host:true,started:true,ready:true};NET.conns=[{peer:'z',open:true,send(){},close(){}}];NET.lobby=[{name:'دكتور مينا',avatar:'🦊',cid:'z'}]");
await room();await bots(1,[130,50]);await ev('final()');await p.waitForTimeout(400);log(!/مينا/.test(await txt()),'ماتش ضد الكمبيوتر مبيقولش «مع دكتور مينا»');
await room();await ev("SCR='final';home()");log(await ev('!NET.rm&&!NET.lobby.length&&!NET.conns.length'),'الخروج من النتيجة بيقفل ماتش المنافس العشوائي');
for(const [n,sc] of [[1,[130,50]],[2,[95,85,45]],[3,[95,85,45,45]],[5,[95,85,45,45,30,120]]]){await bots(n,sc);await ev('final()');await p.waitForTimeout(400);await shot('pod'+(n+1));
 const g=await p.evaluate(()=>{const c=document.querySelector('.podium').closest('.card'),k=[...c.querySelectorAll('.pod,.podm')],r=c.getBoundingClientRect();return{n:k.length,in:k.every(e=>{const q=e.getBoundingClientRect();return q.left>=r.left-1&&q.right<=r.right+1}),cut:[...c.querySelectorAll('.blk')].some(e=>e.scrollHeight>e.clientHeight+1),bot:/🤖/.test(document.querySelector('main').innerText)}});
 log(g.n===n+1&&g.in&&!g.cut&&!g.bot,'النتيجة بـ'+(n+1)+' لاعيبة: كلهم في كارت واحد والمركز باين ومفيش 🤖',JSON.stringify(g))}
const av=await ev("(()=>{P.bav=['b:4'];P.mav=['m:1'];P.lav=['l:2'];P.cgot=[1,2];const s=new Set();for(let i=0;i<4000;i++)s.add(rmAvatar(1+i%60));return [...s].filter(a=>/^[a-z]:/.test(a)||a==='🦅'||a==='🤖').join()})()");log(!av,'المنافس مبيلبسش حاجة حصرية حتى لو اللاعب فاتحها',av);
await ev("A.rmgo('rmix')");await p.waitForTimeout(300);await shot('ask');log(await p.evaluate(()=>document.querySelectorAll('[data-rq="2"],[data-rq="3"]').length===2&&!document.querySelector('.rmx')),'ضد واحد/اتنين بيتسأل قبل البحث');
await p.click('[data-rq="2"]');await p.waitForTimeout(200);log(await p.evaluate(()=>!!document.querySelector('.rmx')&&!/ضد اتنين/.test(document.querySelector('.rmx').innerText)),'شاشة البحث من غير اختيار عدد');
await ev("rmStop();document.querySelectorAll('.cover').forEach(c=>c.remove());playHub()");await p.waitForTimeout(300);await shot('hub');
log(!errs.length,'مفيش أخطاء',errs.join('|'));console.log(`نجح ${ok} · فشل ${bad}`);await b.close();process.exit(bad?1:0)})();
