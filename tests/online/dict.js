/* القاموس الحي: الكلمات المعتمدة من البوت والقاموس الكبير بيوصلوا لكل الأجهزة ويتقبلوا، والاعتراض بيتبعت للبوت */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
let pass=0,fail=0;const log=(ok,n,x='')=>{ok?pass++:fail++;console.log((ok?'✓ ':'✗ ')+n+(x?' — '+x:''))};
const FP=fs.readFileSync(path.join(__dirname,'fakepeer.js'),'utf8');
const EXTRA={v:'2026-12-05T10:00',n:2,big:'B1',words:{fruit:['يقطين'],brand:['عطا']}};
const BIG={v:'B1',words:{animal:'نمر تسماني،سنجاب طائر',city:'زفتى'}};
(async()=>{const b=await chromium.launch();try{
 const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google|api\.github|jsdelivr|wikidata|wikipedia|wiktionary/,r=>r.abort());
 let bigHits=0;await p.route('**/raw.githubusercontent.com/**',r=>{const u=r.request().url();if(u.includes('/dict/big.json'))bigHits++;
   r.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:u.includes('/dict/extra.json')?JSON.stringify(EXTRA):u.includes('/dict/big.json')?JSON.stringify(BIG):'{}'})});
 await p.addInitScript(FP);await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,games:3,lastSeen:'2099-01-01'}))});
 await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2500);
 const ev=s=>p.evaluate(s=>__ev(s),s);
 log(await ev(`validate('fruit','يقطين','ي').s`)==='no','قبل المزامنة: يقطين مش في القاموس');
 await ev(`dictSync()`);await p.waitForTimeout(1500);
 log(await ev(`validate('fruit','يقطين','ي').s`)==='ok','بعد المزامنة: يقطين اتقبلت في الفاكهة');
 log(await ev(`validate('brand','عطا','ع').s`)==='ok','عطا اتقبلت في الماركات');
 log(await ev(`validate('animal','نمر تسماني','ن').s`)==='ok'&&await ev(`validate('city','زفتى','ز').s`)==='ok','القاموس الكبير اتنزّل واتقبلت كلماته');
 log(await ev(`!wordsFor('animal','ن').some(w=>w==='نمر تسماني')`),'كلمات القاموس الكبير مش بتدخل في إجابات الكمبيوتر');
 await p.reload();await p.waitForTimeout(2500);
 log(await ev(`validate('animal','سنجاب طائر','س').s`)==='ok'&&await ev(`validate('fruit','يقطين','ي').s`)==='ok','بعد ما تقفل وتفتح: القاموس محفوظ في الجهاز');
 await ev(`dictSync()`);await p.waitForTimeout(1200);
 log(bigHits===1,'القاموس الكبير بيتنزّل مرة واحدة بس لكل نسخة',String(bigHits));
 await ev(`window.__sent=[];fbSend=async(id,m)=>{window.__sent.push([id,m]);return true};reportWord('fruit','كمثرى بلدي')`);await p.waitForTimeout(2500);
 log(await ev(`(window.__sent||[]).some(([id,m])=>id==='SC-WORDBOT'&&m.kind==='word'&&m.w==='كمثرى بلدي'&&m.c==='fruit')`),'الاعتراض بيتبعت للمراجع الآلي');
 log(await ev(`!(P.bq||[]).length`),'طابور الإرسال فضي بعد ما اتبعت');
 if(errs.length)log(false,'أخطاء جافاسكريبت',errs.slice(0,3).join(' | '));
}catch(e){log(false,'الاختبار وقف',e.message.split('\n')[0])}console.log(`\nنجح ${pass} · فشل ${fail}`);await b.close();process.exit(fail?1:0)})();
