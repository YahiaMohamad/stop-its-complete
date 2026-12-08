/* رفقاء اللعب (3 ألعاب) + مفيش أسئلة بتتكرر في نفس الماتش + ذاكرة الأسئلة مش بتضيع */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'fakepeer.js'),'utf8');let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const ev=(p,s)=>p.evaluate(x=>__ev(x),s);
const act=async(p,a,g)=>{await p.evaluate(([a,g])=>{const b=document.createElement('button');b.dataset.act=a;if(g!=null)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(250)};
(async()=>{const b=await chromium.launch();try{
 const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google/,r=>r.abort());await p.addInitScript(FP);
 await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,xp:900,games:5,lastSeen:'2099-01-01'}))});
 await p.goto(URL);await p.waitForTimeout(3500);
 await act(p,'playhub');log(!!await p.$('[data-act=pals]'),'رفقاء اللعب ظاهرين في «العب»');
 await act(p,'pals');log(await p.evaluate(()=>document.querySelectorAll('.palc').length)===4&&await p.evaluate(()=>document.querySelectorAll('.palc.lock').length)===3,'4 رفقاء وأول واحد بس مفتوح');
 const win=async(g,lbl)=>{await act(p,'palgo','zorb|'+g);let done=false;for(let i=0;i<400&&!done;i++){await p.waitForTimeout(250);
   done=await p.evaluate(()=>!!document.querySelector('.cover [data-x=again]'));if(done)break;
   await ev(p,`(()=>{if(!PG)return;const q=PG.q;const ws=q?wordsFor(q.c,q.L).filter(w=>validate(q.c,w,q.L).s==='ok'):[];
     if(PG.g==='auction'){if(document.querySelector('#aui')){const used=PG.words.map(key);const w=ws.find(x=>!used.includes(key(x)));if(w){document.querySelector('#aui').value=w;document.querySelector('#auf').requestSubmit()}}
       else if(PG.who===0&&PG.phase==='bid'){if(PG.bid)A.aupass();else A.aubid(1)}}
     if(PG.g==='bluff'){if(document.querySelector('[data-act=blcall]')&&PG.called!==PG.r)A.blcall(PG.lie?1:0);else if(document.querySelector('#bli')&&PG.called!==PG.r){document.querySelector('#bli').value=ws[0]||'xx';document.querySelector('#blf').requestSubmit()}}
     if(PG.g==='tug'&&!PG.done&&document.querySelector('#tgi')){document.querySelector('#tgi').value=ws[Math.floor(Math.random()*ws.length)];document.querySelector('#tgf').requestSubmit()}})()`)}
   log(done,lbl+': الماتش خلص ووصل لشاشة النتيجة',await p.evaluate(()=>(document.querySelector('.cover .card h3')||{}).textContent||''));
   const u=await ev(p,'PG?[...PG.used]:[]');log(u.length===new Set(u).size,lbl+': مفيش سؤال اتكرر في نفس الماتش',u.length+' سؤال');
   await p.evaluate(()=>{const c=document.querySelector('.cover [data-x=back]');c&&c.click()});await p.waitForTimeout(300)};
await win('tug','🪢 شد الحبل');await win('auction','🔨 مزاد الكلمات');
 log(await ev(p,'palSt().u')===0,'كسبت زورب مرة واحدة ولسه شهاب مقفول (محتاج 3 مكسبات و4 نجوم)');
 /* أنقذه ضد الكمبيوتر: 14 سؤال من غير تكرار */
 let dup=0;for(let g=0;g<3;g++){await ev(p,"P.set.sbOpp=1;sbStart(false,'rescue')");const qs=[];for(let i=0;i<13;i++){qs.push(await ev(p,"SB.q.c+'|'+SB.q.L"));await ev(p,'sbNext()')}if(new Set(qs).size!==qs.length)dup++}
 log(dup===0,'أنقذه ضد الكمبيوتر: مفيش سؤال اتكرر في نفس الجيم (3 جيمات)');
 const n0=await ev(p,'FRm().n');await ev(p,"P.frs=null;save()");log(await ev(p,'FRm().n')>=n0-10,'ذاكرة الأسئلة بترجع حتى لو اتمسحت');
 if(errs.length)log(false,'أخطاء جافاسكريبت',errs.slice(0,3).join(' | '));
}catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
