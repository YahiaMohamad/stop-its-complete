/* 🎤 اختبار الكتابة بالصوت: بيقلّد بلجن الموبايل (StopVoice) ويجرّب كل الحالات:
   سمع عادي، لغة مش مدعومة، سمع معلّق، سكوت، وإن المايك ميفضلش شغال ويرعش في التدريب.
   التشغيل: cd www && python3 -m http.server 8766  ثم  node tests/voice.js */
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let ok=0,bad=0;
const log=(c,m)=>{c?ok++:bad++;console.log(c?'✓':'✗',m)};
const p=await b.newPage({viewport:{width:390,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__fakePeer=window.__fakePeer||function(){};const L={};window.__sv={mode:'ok',popups:0,listens:0,popText:'مصر'};
  const emit=d=>(L.voice||[]).forEach(f=>f(d));
  const SV={status:async()=>({available:true,popup:true,perm:true}),
    addListener:async(ev,f)=>{(L[ev]=L[ev]||[]).push(f);return{remove(){}}},
    listen:async()=>{__sv.listens++;const m=__sv.mode;
      setTimeout(()=>{if(m==='ok'){emit({t:'start'});emit({t:'partial',text:'سا'});emit({t:'final',text:'سامي'});emit({t:'end'})}
        else if(m==='lang'){emit({t:'error',code:12});emit({t:'end',code:12})}
        else if(m==='quiet'){emit({t:'start'});emit({t:'error',code:7});emit({t:'end',code:7})}
        /* hang: مفيش أي حدث */},150)},
    stop:async()=>{},cancel:async()=>{},
    popup:async()=>{__sv.popups++;await new Promise(r=>setTimeout(r,300));return{text:__sv.popText}}};
  window.Capacitor={isNativePlatform:()=>true,Plugins:{StopVoice:SV},PluginHeaders:[{name:'StopVoice'}]}});
await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2400);
await p.fill('#nm','صوت');await p.click('[data-act=create]');await p.waitForTimeout(300);
const ev=s=>p.evaluate(s=>{const w=s.replace(/__sv/g,'window.__sv');return __ev(w)},s);
await ev(`P.voiceOn=true;P.micPop=0;save()`);
for(const [a,g] of [['setup','train'],['rounds','1'],['start','']]){await p.evaluate(([a,g])=>{const e=document.querySelector(`[data-act=${a}]`+(g?`[data-arg="${g}"]`:''));if(e)e.click();else __ev(`A[${JSON.stringify(a)}](${JSON.stringify(g)})`)},[a,g]);await p.waitForTimeout(400)}
await p.waitForTimeout(4800);console.log('scr:',await p.evaluate(()=>document.body.dataset.scr+' '+document.querySelector('main').innerText.slice(0,120).replace(/\s+/g,' ')));
const inp=await p.$('#f input[type=text]');log(!!inp,'التدريب فيه خانات');
const tap=async()=>{await p.evaluate(()=>{document.activeElement&&document.activeElement.blur()});await p.waitForTimeout(150);await p.evaluate(()=>{const i=document.querySelector('#f input[type=text]');i.value='';i.focus();i.click()})};
const st=()=>p.evaluate(()=>({v:document.querySelector('#f input[type=text]').value,on:!!document.querySelector('.micon,.micl'),mic:!!__ev('MIC'),pop:__sv.popups,ls:__sv.listens,mp:__ev('P.micPop')}));
const bulb=async()=>p.evaluate(()=>{const e=document.querySelector('.micl');if(!e)return '';return getComputedStyle(e,'::after').content});
/* 1 سمع عادي */
await tap();await p.waitForTimeout(700);let s=await st();
log(s.v==='سامي','سمع عادي: الكلمة اتكتبت في الخانة ('+s.v+')');log(!s.on&&!s.mic,'سمع عادي: المايك قفل لوحده بعد الكلام');
/* 2 مفيش إيموجي مايك بيرعش مكان اللمبة */
await ev(`__sv.mode='hang'`);await tap();await p.waitForTimeout(400);
const af=await bulb();log(!af||af==='none'||af==='normal','مفيش إيموجي 🎤 فوق زرار اللمبة');
/* 3 سمع معلّق → شاشة جوجل لوحدها */
await p.waitForTimeout(5200);s=await st();
log(s.pop===1&&s.v==='مصر','السمع المعلّق بيتحول لشاشة جوجل ويكتب ('+s.v+')');log(!s.on&&!s.mic,'بعد شاشة جوجل المايك قفل (مبيرعشش)');
/* 4 بعد الرجوع من شاشة جوجل الخانة متفتحش سمع تاني لوحدها */
const before=(await st()).ls+(await st()).pop;await p.evaluate(()=>{const i=document.querySelector('#f input[type=text]');i.blur();i.focus()});await p.waitForTimeout(600);
log(((await st()).ls+(await st()).pop)===before,'الرجوع من شاشة جوجل مبيبدأش سمع تاني لوحده');
/* 5 بعد ما اتعلّم إن السمع الداخلي مش شغال، بيروح لشاشة جوجل على طول */
await p.waitForTimeout(1200);await ev(`__sv.popText='سمك'`);await tap();await p.waitForTimeout(800);s=await st();
log(s.v==='سمك'&&s.mp===1,'المرة الجاية بيفتح شاشة جوجل على طول');
/* 6 لغة مش مدعومة → شاشة جوجل */
await ev(`P.micPop=0;__sv.mode='lang';__sv.popText='سوريا'`);await p.waitForTimeout(1200);await tap();await p.waitForTimeout(900);s=await st();
log(s.v==='سوريا','لغة مش مدعومة: بيحوّل لشاشة جوجل ويكتب');
/* 7 سكوت → رسالة ومفيش شاشة */
await ev(`P.micPop=0;__sv.mode='quiet'`);await p.waitForTimeout(1200);const pp=(await st()).pop;await tap();await p.waitForTimeout(700);s=await st();
log(s.pop===pp&&!s.on&&!s.mic,'سكوت: المايك بيقفل من غير ما يفتح شاشة');
const tx=await p.evaluate(()=>document.body.innerText);log(/مسمعتش/.test(tx),'سكوت: بتظهر «مسمعتش حاجة»');
/* 8 قفل الصوت */
await ev(`__sv.mode='hang';P.micPop=0`);await p.waitForTimeout(1200);await tap();await p.waitForTimeout(300);await p.evaluate(()=>document.getElementById('vtog').click());await p.waitForTimeout(400);s=await st();
log(!s.on&&!s.mic,'قفل زرار الصوت بيوقف المايك فورًا');
log(!errs.length,'مفيش أخطاء جافاسكريبت '+errs.slice(0,2).join(' | '));
console.log(`نجح ${ok} · فشل ${bad}`);await b.close();process.exit(bad?1:0)})();
