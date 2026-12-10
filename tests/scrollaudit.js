/* 📜 أداة رصد الإسكرول المفاجئ (مجانية ومفتوحة المصدر، Playwright):
   بتدخل كل لعبة، تنزل بالصفحة لنصها، تجاوب/تعدّي السؤال، وتسجّل مكان الإسكرول كل 30ms + أي «قفزة تصميم» (layout shift).
   أي صفحة الإسكرول فيها بيطلع لفوق فجأة أو يتنطط بتتعلّم ✗.
   التشغيل: cd www && python3 -m http.server 8766  ثم  node tests/scrollaudit.js */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let ok=0,bad=0;const log=(c,m,x='')=>{c?ok++:bad++;console.log((c?'✓ ':'✗ ')+m+(x?' — '+x:''))};
const p=await b.newPage({viewport:{width:390,height:+(process.env.VH||400)},deviceScaleFactor:1,isMobile:true,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__fakePeer=window.__fakePeer||function(){};window.__ls=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__ls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(e){}});
await p.route('**/script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));
await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2200);await p.fill('#nm','سكرول');await p.click('[data-act=create]');await p.waitForTimeout(400);
const ev=s=>p.evaluate(s=>__ev(s),s);
const act=async(a,g)=>{await p.evaluate(([a,g])=>{const e=document.querySelector(`main [data-act="${a}"]`+(g!=null?`[data-arg="${g}"]`:''));if(e){e.click();return}const b=document.createElement('button');b.dataset.act=a;if(g!=null)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(500)};
const answer=()=>p.evaluate(()=>{const m=document.querySelector('main');if(!m)return'none';
  const inp=[...m.querySelectorAll('input[type=text]')].find(i=>i.offsetParent&&!i.readOnly&&!i.disabled);
  if(inp){inp.value='سمك';inp.dispatchEvent(new Event('input',{bubbles:true}));const f=inp.closest('form');if(f){f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}));return'form'}const nb=m.querySelector('[data-act=next],[data-act=qskip]');if(nb){nb.click();return'btn'}return'inp'}
  const opt=[...m.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled&&/\b(opt|qo|can|mopt|ans)\b|mans|milans|gxc can/.test(b.className+' '+(b.dataset.act||'')));if(opt){opt.click();return'opt'}
  const sk=m.querySelector('[data-act=qskip],[data-act=next],[data-act=rgo],[data-act=chgo],[data-act=ltgo]');if(sk){sk.click();return'skip'}return'none'});
async function probe(name,steps=3){const res=[];
  for(let k=0;k<steps;k++){
    const st=await p.evaluate(()=>{const fi=[...document.querySelectorAll('main input[type=text]')].find(i=>i.offsetParent&&!i.readOnly);if(fi)fi.focus({preventScroll:true});const max=document.documentElement.scrollHeight-innerHeight;if(max>120)window.scrollTo(0,Math.round(max*.6));window.__ls=0;window.__ys=[];return{y0:scrollY,max,scr:document.body.dataset.scr}});
    if(st.max<=120){res.push({k,skip:'الصفحة قصيرة',scr:st.scr});await answer();await p.waitForTimeout(1200);continue}
    await p.waitForTimeout(150);const y0=await p.evaluate(()=>scrollY);
    const how=await answer();
    const tr=await p.evaluate(()=>new Promise(r=>{const ys=[];let lostF=0;const t=setInterval(()=>{ys.push(scrollY);const a=document.activeElement;if(!(a&&a.tagName==='INPUT'))lostF++},30);setTimeout(()=>{clearInterval(t);r({ys,ls:window.__ls,max:document.documentElement.scrollHeight-innerHeight,scr:document.body.dataset.scr,foc:!lostF,lostF,hasInp:!![...document.querySelectorAll('main input[type=text]')].find(i=>i.offsetParent&&!i.readOnly)})},1800)}));
    const mn=Math.min(...tr.ys),fin=tr.ys[tr.ys.length-1];let flips=0;for(let i=2;i<tr.ys.length;i++){const a=tr.ys[i-1]-tr.ys[i-2],c=tr.ys[i]-tr.ys[i-1];if(Math.abs(a)>8&&Math.abs(c)>8&&Math.sign(a)!==Math.sign(c))flips++}
    const same=tr.scr===st.scr,dip=same&&y0-mn>80&&fin-mn>40,lost=same&&y0-fin>80&&tr.max>=y0-10,shake=same&&flips>=2,kb=same&&how==='form'&&tr.scr!=='gxplay'&&tr.hasInp&&!tr.foc;
    res.push({k,how,y0,mn,fin,ls:+tr.ls.toFixed(3),bad:dip||lost||shake||kb||(same&&tr.ls>.25),why:[dip&&'نزل لفوق ورجع',lost&&'طلع لفوق لوحده',shake&&'اتنطط',kb&&'الكيبورد بيقفل ويفتح (الخانة فقدت التركيز)',same&&tr.ls>.25&&'التصميم اتحرك '+tr.ls.toFixed(2)].filter(Boolean).join('، '),scr:tr.scr})}
  const badR=res.filter(r=>r.bad);log(!badR.length,name+': مفيش إسكرول مفاجئ',badR.map(r=>`سؤال ${r.k+1} (${r.scr}): ${r.why} [${r.y0}→${r.mn}→${r.fin}]`).join(' | ')||res.map(r=>r.skip?'قصيرة':r.how).join(','))}
const MODES=[
 ['المليون',async()=>{await ev('mil()');await act('milgo')}],
 ['أنقذه',async()=>{await ev('rescue()');await act('rgo')}],
 ['السلسلة',async()=>{await ev('chain()');await act('chgo')}],
 ['البرق',async()=>{await ev('lightning()');await act('ltgo')}],
 ['جولة سرعة ضد الكمبيوتر',async()=>{await act('sbgo','1|speed')}],
 ['ماراثون الخانة',async()=>{await act('sbgo','1|one')}],
 ['أنقذه ضد الكمبيوتر',async()=>{await act('sbgo','1|rescue')}],
 ['منوعات سريعة',async()=>{await act('sbgo','1|mix')}],
 ['الجني',async()=>{await ev('genie()');await act('gql','م')}],
 ['التحدي اليومي',async()=>{await ev('daily()');await act('dgo')}],
 ['صفّها',async()=>{await ev("P.set.gxk='xo';gxStart(false)");await p.waitForTimeout(800);await ev("(()=>{if(GX&&!gxHere()){GX.turn=GX.players.findIndex(p=>!p.bot);gxTurn()}})()")}],
 ['جولة عادية',async()=>{await act('setup','solo');await act('rounds','2');await act('start');await p.waitForTimeout(4500)}],
];
for(const [n,go] of MODES){try{await ev("GX&&clearInterval(GX.ptm);GX=null;stopTimers();document.querySelectorAll('.cover,.fx').forEach(x=>x.remove());home()");await p.waitForTimeout(300);await go();await p.waitForTimeout(900);await probe(n)}catch(e){log(false,n+': مقدرتش أشغّلها',e.message.slice(0,80))}}
log(!errs.length,'مفيش أخطاء جافاسكريبت',errs.slice(0,2).join(' | '));
console.log(`نجح ${ok} · فشل ${bad}`);await b.close();process.exit(bad?1:0)})();
