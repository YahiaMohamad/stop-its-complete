function reveal(){const L=G.plet?G.plet[G.r][G.turn]:G.letters[G.r];
  show(`<div class="center" style="padding-top:24px"><p class="mute">الجولة ${G.r+1} من ${G.rounds}</p>${G.mix?`<div class="sign pop" style="font-size:90px">${MIXSVG}</div><h2>كل خانة بحرف مختلف!</h2>`:`<div class="sign pop">${showL(L)}</div><h2>الحرف «${showL(L)}»</h2>`}</div>`,'spin');FX=setTimeout(play,G.mix?1300:1000)}
function spin(){
  if(G.noWheel||G.mix)return reveal();
  const L=G.plet?G.plet[G.r][G.turn]:G.letters[G.r],pool=LETTERS.filter(l=>P.set.hard||!HARD.includes(l)||l===L);
  show(`<div class="center" style="padding-top:6px"><p class="mute" style="margin:0">الجولة ${G.r+1} من ${G.rounds}</p>${wheelHTML(pool)}<h2 id="wt">العجلة بتلف…</h2><p class="small mute wskip">اضغط على العجلة عشان توقفها</p>${invN('pick')>0&&['solo','bots','train'].includes(G.mode)&&!G.plet?`<button class="ubuy pickc" data-act="usepick"><span>✋</span><b>استخدم كارت «اختار الحرف»</b><em>معاك ${invN('pick')}</em></button>`:''}</div>`,'spin');
  const idx=pool.indexOf(L),seg=360/pool.length,jt=(Math.random()-.5)*seg*.6,R=360*6-(idx+.5)*seg+jt,fast=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* الإضاءة حوالين الحرف المختار تلف مع مكان وقوف العجلة بالظبط */try{const ww=document.querySelector('.w3 .wwin');if(ww)ww.setAttribute('transform','rotate('+jt.toFixed(2)+')')}catch(e){}
  const w=$('#wh'),pin=$('#wpin'),box=$('.wheelbox');let stopped=false,lastSeg=0,raf=0;
  const ang=()=>{const m=getComputedStyle(w).transform;if(!m||m==='none')return 0;const v=m.match(/matrix\(([^)]+)\)/);if(!v)return 0;const [a,b]=v[1].split(',').map(Number);let d=Math.atan2(b,a)*180/Math.PI;return d<0?d+360:d};
  let acc=0,prev=0;const tick=()=>{const a=ang();let dlt=a-prev;if(dlt<-180)dlt+=360;prev=a;acc+=dlt;const sg=Math.floor((acc+seg/2)/seg);if(sg!==lastSeg){lastSeg=sg;pin.classList.remove('tk');void pin.offsetWidth;pin.classList.add('tk')}if(!stopped)raf=requestAnimationFrame(tick)};
  const land=()=>{if(stopped)return;stopped=true;cancelAnimationFrame(raf);clearTimeout(FX);box.classList.add('won');
    const t=$('#wt'),c=$('#wc');if(c){c.textContent=showL(L);c.classList.add('pop')}if(t)t.innerHTML=`الحرف <span style="color:var(--red)">«${showL(L)}»</span>`;const sk=$('.wskip');if(sk)sk.style.visibility='hidden';
    FX=setTimeout(()=>flyLetter(c,L,play),900)};
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!w)return;w.style.transform=`rotate(${R}deg)`;box.classList.add('spinning');if(!fast)raf=requestAnimationFrame(tick)}));
  /* أول ضغطة بس هي اللي بتوقف العجلة (الضغطات الزيادة كانت بتأخر وقوفها) */let tapped=false;if(box)box.addEventListener('click',()=>{if(stopped||tapped)return;tapped=true;w.style.transition='transform .55s cubic-bezier(.2,.8,.3,1)';w.style.transform=`rotate(${R}deg)`;clearTimeout(FX);FX=setTimeout(land,560)});
  FX=setTimeout(land,fast?150:3100);
}
/* الحرف بيطير من نص العجلة لمكانه فوق في ورقة اللعب */
let FLYT=0;
/* سكرول واحد بس لما تدوس على خانة: بنستنى الكيبورد يخلص يطلع ويثبت، وبعدين نحرّك الصفحة مرة واحدة.
   ولو الكيبورد متغيرش والخانة هي هي، مش بنعيد السكرول (ده اللي كان عامل الرعشة) */
let KBS=0,KBD={el:null,h:-1};
const kbH=()=>Math.round(window.visualViewport?visualViewport.height:innerHeight);
function kbSettle(fn,el){const h0=kbH();if(el&&KBD.el===el&&Math.abs(KBD.h-h0)<40)return;clearTimeout(KBS);let last=-1,n=0;const t0=Date.now(),mn=document.body.classList.contains('kb')?0:450;
  const tick=()=>{const h=kbH()+'|'+innerHeight;if(h===last)n++;else{n=0;last=h}const age=Date.now()-t0;if((n>=3&&age>=mn)||age>1100){KBD={el:el||document.activeElement,h:kbH()};fn()}else KBS=setTimeout(tick,60)};KBS=setTimeout(tick,60)}
document.addEventListener('focusout',()=>{setTimeout(()=>{const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA)$/.test(a.tagName))KBD={el:null,h:-1}},50)});
function fitField(el){try{if(!el||!el.isConnected)return;const ph=$('#ph'),hb=ph?ph.getBoundingClientRect().bottom:60,box=el.closest('.field')||el,r=box.getBoundingClientRect(),ri=el.getBoundingClientRect(),vh=Math.min(window.visualViewport?visualViewport.height:innerHeight,innerHeight-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--kbo'))||0)),top=hb+8;if(r.top<top||ri.bottom>vh-10)window.scrollBy(0,r.top-top)}catch(e){}}
function flyLetter(src,L,next){const r0=src&&src.getBoundingClientRect();if(r0&&!matchMedia('(prefers-reduced-motion:reduce)').matches)FLYT=Date.now()+700;next();if(!r0||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const tg=document.querySelector('#ph .mini');if(!tg)return;const r1=tg.getBoundingClientRect();
  const f=document.createElement('div');f.className='flyL';f.textContent=showL(L);document.body.appendChild(f);
  const sz=Math.max(r0.width,40);f.style.cssText=`left:${r0.left}px;top:${r0.top}px;width:${sz}px;height:${sz}px;font-size:${sz*.62}px`;tg.style.visibility='hidden';
  const dx=r1.left+r1.width/2-(r0.left+sz/2),dy=r1.top+r1.height/2-(r0.top+sz/2),k=r1.width/sz;
  f.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${dx*.5}px,${dy*.5-60}px) scale(${(1+k)/2+.25}) rotate(-12deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(0)`}],{duration:650,easing:'cubic-bezier(.3,.8,.3,1)',fill:'forwards'}).onfinish=()=>{tg.style.visibility='';f.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=()=>f.remove();tg.classList.remove('lland');void tg.offsetWidth;tg.classList.add('lland')}}
function usePick(){if(!G||invN('pick')<=0)return;clearTimeout(FX);P.inv.pick--;bump('pickUsed');save();toast('✋ اختار الحرف اللي يريحك');pickLetter()}
function pickLetter(){
  const used=G.letters.slice(0,G.r);
  show(`<div class="card center"><p class="mute" style="margin:0">الجولة ${G.r+1} من ${G.rounds}</p><h2 style="margin:6px 0 12px">اختار الحرف بنفسك</h2>
  <div class="lgrid">${LETTERS.map(l=>`<button class="chip ${used.includes(l)?'':'on'}" data-act="pickl" data-arg="${l}" ${used.includes(l)?'disabled':''}>${showL(l)}</button>`).join('')}</div>
  <button class="btn g w" style="margin-top:12px" data-act="pickl" data-arg="?">🎡 لف العجلة بدل كده</button></div>`,'pickl');
}
function play(){
  const pi=LOCM()?G.turn:G.meI,L=G.plet?G.plet[G.r][pi]:G.letters[G.r],mine=G.ans[G.r][pi];G.playing=true;
  if(['bots','journey','mix'].includes(G.mode))G.players.forEach((p,i)=>{if(p.bot){const a=G.mix?Object.assign({},...G.cats.map(c=>botAnswers([c],Lof(G.r,c),p.acc,p.err))):botAnswers(G.cats,L,p.acc,p.err);/* الكلمة السرية: الكمبيوتر ميعرفهاش غير صدفة نادرة (8%)، مش كل جولة */
    botNoSecret(a,L);
    G.ans[G.r][i]=a;p.cnt=Object.keys(a).length;
    /* بيدوس ستوب بس بعد ما يكون كتب كل الإجابات فعلًا (سرعته p.sp ثانية للإجابة) */
    const done=p.sp?p.cnt*p.sp+1.5+Math.random()*3:0;p.fin=p.cnt===G.cats.length&&Math.random()<p.acc*.5?Math.max(done,G.time*(.55+Math.random()*.35)):null;if(p.fin&&p.fin>=G.time-1)p.fin=null}});
  const opp=['bots','journey','mix'].includes(G.mode)?G.players.filter(p=>p.bot):[];
  show(`<div class="playhead" id="ph"><div class="ph"><div class="mini">${G.mix?MIXSVG:showL(L)}</div><div style="flex:1"><b>${LOCM()?esc(G.players[pi].name)+' · ':''}الجولة ${G.r+1}/${G.rounds}</b><div class="small mute">${G.mix?'كل خانة بحرف مختلف، شوف الحرف جنب كل خانة':`كلمة تبدأ بحرف «${showL(L)}» في كل خانة`}</div></div><div class="clock" id="clk">${G.time}</div></div><div class="tbar"><i id="tb" style="width:100%"></i></div>
   <div class="focusbar" id="fb"><button type="button" class="fbn" id="fbp" aria-label="الخانة اللي قبلها">▲</button><div style="flex:1;min-width:0"><span class="small" id="fbc"></span><div class="fbv" id="fbv"></div></div><button type="button" class="fbn" id="fbn" aria-label="الخانة اللي بعدها">▼</button></div>
   ${['solo','bots','journey','mix'].includes(G.mode)?cardsBar():''}
   ${opp.length?`<div class="opps">${opp.map((p,i)=>`<span class="opp"><span class="av s">${avP(p)}</span>${esc(p.name)}<span class="bar"><i id="ob${i}" style="width:0"></i></span><b id="on${i}">0/${G.cats.length}</b></span>`).join('')}</div>`:''}
   ${G.mode==='online'?`<div class="opps">${G.players.map((p,i)=>i===G.meI?'':`<span class="opp ${p.left?'gone':''}"><span class="av s">${avP(p)}</span>${esc(p.name)} <b id="op${i}">${p.left?'🚪 خرج':'0/'+G.cats.length}</b></span>`).join('')}</div>`:''}</div>
  <form id="f" autocomplete="off">${(G.assign?G.assign[pi]:G.cats).map((c,i)=>`<div class="field"><label for="c${i}">${G.mix?`<span class="lb2">${showL(Lof(G.r,c))}</span> `:''}${esc(catOf(c).name)}</label>${G.mode==='train'?`<div class="row" style="flex-wrap:nowrap;gap:6px"><input type="text" id="c${i}" data-cat="${esc(c)}" maxlength="30" enterkeyhint="next" style="flex:1"><button type="button" class="hintb" data-act="thint" data-arg="${esc(c)}" aria-label="إجابة نموذجية">💡</button></div><div class="th" id="th${i}"></div>`:`<input type="text" id="c${i}" data-cat="${esc(c)}" maxlength="30" enterkeyhint="next">`}</div>`).join('')}
  <button class="btn w k" id="stopb" type="submit" ${G.mode==='train'||ntOn()?'':'disabled'}>${G.mode==='train'?'✓ خلصت، صحّح':"Stop! It's Complete"}</button>${G.mode==='train'?'<p class="small mute center">مفيش وقت، خد راحتك. اضغط 💡 جنب أي خانة تشوف إجابة نموذجية.</p>':`<p class="small mute center">الزرار يشتغل لما تملا كل الخانات، ويقفل الجولة${G.players.length>1&&!LOCM()?' على الكل':''}.</p>`}</form>`,'play');
  const f=$('#f');let pgT=null;const progTick=()=>{if(G.mode!=='online')return;clearTimeout(pgT);pgT=setTimeout(()=>{if(!G||!G.playing)return;const n=G.cats.filter(c=>(mine[c]||'').trim()).length,m={t:'prog',r:G.r,i:G.meI,n};NET.host?netAll(m):netSend(m)},350)};
  f.addEventListener('input',e=>{if(!G||!mine)return;const c=e.target.dataset.cat;if(c)mine[c]=e.target.value;$('#stopb').disabled=G.mode!=='train'&&(G.assign?G.assign[pi]:G.cats).some(c=>!(mine[c]||'').trim());progTick()});
  f.addEventListener('submit',e=>{e.preventDefault();if(G.mode!=='train')bump('completes');if(G.mode==='online')netStop();endTurn('complete')});
  f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id&&e.target.id.startsWith('c')){e.preventDefault();const n=$('#c'+(+e.target.id.slice(1)+1));n?n.focus({preventScroll:true}):e.target.blur()}});
  setTimeout(()=>{const c=$('#c0');if(c){try{c.focus({preventScroll:true})}catch(_){c.focus({preventScroll:true})}fitField(c)}},Math.max(50,FLYT-Date.now()));
  document.body.classList.add('playing');
  const cur=()=>document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.cat?document.activeElement:null;
  const fbUpd=()=>{const el=cur(),fb=$('#fb');if(!fb)return;if(!el){fb.classList.remove('on');return}const i=+el.id.slice(1);fb.classList.add('on');
    const cc=el.dataset.cat,tot=document.querySelectorAll('#f input').length;$('#fbc').textContent=`✏️ ${catOf(cc).name}${G.mix?' · حرف «'+showL(Lof(G.r,cc))+'»':''} (${i+1}/${tot})`;$('#fbv').textContent=el.value||'اكتب هنا… كلامك هيظهر هنا';$('#fbv').classList.toggle('mute',!el.value)};
  f.addEventListener('focusin',e=>{fbUpd();document.body.classList.add('typing');const el=e.target;kbSettle(()=>{if(document.activeElement===el)fitField(el)},el)});
  f.addEventListener('focusout',()=>setTimeout(()=>{fbUpd();if(!cur())document.body.classList.remove('typing')},60));f.addEventListener('input',fbUpd);
  const go=d=>{const el=cur();const i=el?+el.id.slice(1)+d:0;const n=$('#c'+Math.max(0,Math.min(document.querySelectorAll('#f input').length-1,i)));if(n)n.focus({preventScroll:true})};
  ['fbp','fbn'].forEach((id,j)=>{const b=$('#'+id);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',()=>go(j?1:-1))});
  let t0=Date.now(),T=G.time*1000,frz=0,lastT=Date.now();
  CUR={rewind:()=>{t0=Date.now()},shield:()=>{G.shield=G.shield||{};G.shield[G.r]=true},
    secret:()=>{const sc=G.secret&&G.secret[G.r];if(!sc){toast('مفيش كلمة سرية في الجولة دي');return false}toast(`🤫 الكلمة السرية في «${catOf(sc.c).name}» وبتبدأ بـ «${[...sc.w].slice(0,2).join('')}»`)},
    spy:()=>{const bs=G.players.map((p,i)=>[p,i]).filter(([p])=>p.bot);for(const [p,i] of shuffle(bs)){const c=shuffle(Object.keys(G.ans[G.r][i]||{})).find(c=>!(mine[c]||'').trim());if(c){toast(`🕵️ ${p.name} كتب في «${catOf(c).name}»: ${G.ans[G.r][i][c]}`);return}}toast('الجاسوس مش لاقي حاجة تنفعك');return false},
    freezeOpp:()=>{if(!opp.length){toast('مفيش كمبيوتر تجمّده');return false}G.ofrz=Date.now()+20000;opp.forEach(p=>{if(p.fin)p.fin+=20})},
    time:()=>{T+=20000},freeze:()=>{frz=Date.now()+10000},double:()=>{G.dbl=G.dbl||{};G.dbl[G.r]=true},
    swap:()=>{if(G.mode==='journey'){toast('مينفعش في الرحلة');return false}if(G.mix&&G.mode==='online'){toast('مينفعش في المود العشوائي أونلاين');return false}if(G.mix){G.mix[G.r]=mixLetters(G.cats);G.letters[G.r]=G.mix[G.r][G.cats[0]];G.ans[G.r][pi]={};setTimeout(()=>{stopTimers();play()},50);return}const used=G.letters;const pool=LETTERS.filter(l=>(P.set.hard||!HARD.includes(l))&&!used.includes(l));G.letters[G.r]=rnd(pool);G.ans[G.r][pi]={};setTimeout(()=>{stopTimers();play()},50)},
    reveal:()=>{/* الخانة اللي فيها حرف واحد أو إجابة مش صح تتحسب فاضية */const emp=x=>{const v=x.value.trim();if(norm(v).replace(/ /g,'').length<2)return true;try{return validate(x.dataset.cat,v,Lof(G.r,x.dataset.cat)).s!=='ok'}catch(e){return false}};let el=cur();if(!el||!emp(el))el=[...document.querySelectorAll('#f input')].find(x=>emp(x)&&wordsFor(x.dataset.cat,Lof(G.r,x.dataset.cat)).length);if(!el){toast('مفيش خانة فاضية ينفع تتكشف');return false}
      const used=Object.values(mine);const w=wordsFor(el.dataset.cat,Lof(G.r,el.dataset.cat)).filter(x=>!used.includes(x));el.value=rnd(w.slice(0,25));el.dispatchEvent(new Event('input',{bubbles:true}))}};
  if(G.mode==='train'||ntOn()){opp.forEach((p,i)=>{const b=$('#ob'+i),t=$('#on'+i);if(b)b.style.width=p.cnt/G.cats.length*100+'%';if(t)t.textContent=p.cnt+'/'+G.cats.length});$('#clk').textContent='∞';$('#tb').style.width='100%';return}
  TIMER=setInterval(()=>{const nowT=Date.now();if(frz&&nowT<frz){t0+=nowT-lastT;$('#clk')&&$('#clk').classList.add('frz')}else $('#clk')&&$('#clk').classList.remove('frz');lastT=nowT;const el=Date.now()-t0,left=Math.max(0,T-el),sec=Math.ceil(left/1000),clk=$('#clk');if(!clk)return;
    clk.textContent=sec;$('#tb').style.width=(left/T*100)+'%';$('#ph').classList.toggle('warn',sec<=Math.max(5,Math.round(G.time*.15)));
    G.tel=el;opp.forEach((p,i)=>{const n=botTyped(p,el,T),b=$('#ob'+i),t=$('#on'+i);if(b)b.style.width=n/G.cats.length*100+'%';if(t)t.textContent=n+'/'+G.cats.length});
    const fin=!(G.ofrz&&Date.now()<G.ofrz)&&opp.find(p=>p.fin&&el/1000>=p.fin);if(fin)return endTurn('remote',fin.name);
    if(left<=0)endTurn('time')},150);
}
/* الكلمة السرية: الكمبيوتر ميعرفهاش غير صدفة نادرة (8%)، مش كل جولة */
function botNoSecret(a,L){const sc=G.secret&&G.secret[G.r];if(!sc||!a[sc.c]||!secretHit(G.r,sc.c,a[sc.c])||Math.random()<.08)return a;
  const alt=wordsFor(sc.c,G.mix?G.mix[G.r][sc.c]:L).filter(w=>!secretHit(G.r,sc.c,w));if(alt.length)a[sc.c]=alt[Math.floor(Math.random()*alt.length)];else delete a[sc.c];return a}
/* كام إجابة الكمبيوتر لحق يكتبها لحد دلوقتي */
const botTyped=(p,el,T)=>p.sp?Math.min(p.cnt,Math.floor(el/1000/p.sp)):Math.min(p.cnt,Math.floor(el/T*1.3*p.cnt));
let LEL=null;/* الوقت اللي خده اللاعب في دوره */
function endTurn(why,who){
  if(!G||!G.playing)return;G.playing=false;stopTimers();
  /* لو حد داس ستوب بدري، الكمبيوتر بيتسلّم اللي لحق يكتبه بس (زي اللي كان ظاهر فوق) */
  if(['bots','journey','mix'].includes(G.mode)&&!(G.mode==='train'||ntOn())&&G.tel!=null){const T=G.time*1000,el=why==='time'?T:G.tel;G.players.forEach((p,i)=>{if(!p.bot||(why==='remote'&&p.name===who))return;const a=G.ans[G.r][i]||{},ks=G.cats.filter(c=>c in a),n=botTyped(p,el,T);ks.slice(n).forEach(c=>delete a[c])})}LEL=G.tel;G.tel=null;
  const pi=LOCM()?G.turn:G.meI;
  document.querySelectorAll('#f input').forEach(i=>{i.readOnly=true;G.ans[G.r][pi][i.dataset.cat]=i.value});
  if(why==='time')toast('خلص الوقت!');if(why==='remote')toast((who||'لاعب')+' قال: Stop! It\'s Complete');
  /* كمبيوتر مع صحابك على نفس الموبايل: بيكتب في نفس الوقت اللي خده أبطأ واحد فيكم، مش كل الإجابات */
  if(LOCM()&&G.mode==='local'){const T=G.time*1000;if(!G.turn)G.lel=0;G.lel=Math.max(G.lel||0,why==='time'?T:LEL==null?T:LEL);LEL=null;const nh=G.players.filter(p=>!p.bot).length;
    if(G.turn<nh-1){G.turn++;FX=setTimeout(turnIntro,1000);return}
    G.players.forEach((p,i)=>{if(!p.bot)return;const L=G.letters[G.r],a=botNoSecret(botAnswers(G.cats,L,p.acc,p.err),L);G.cats.forEach(c=>{if(a[c]&&hardQ(c,L)&&Math.random()>p.acc*.22)delete a[c]});p.cnt=Object.keys(a).length;G.cats.filter(c=>c in a).slice(botTyped(p,G.lel,T)).forEach(c=>delete a[c]);G.ans[G.r][i]=a})}
  if(LOCM()){if(G.turn<G.players.length-1&&!G.players[G.turn+1].bot){G.turn++;FX=setTimeout(turnIntro,1000)}else FX=setTimeout(()=>afterRound(review),900);return}
  if(G.mode==='online'){if(NET.host){G.got[G.r].add(0);if(G.nt){clearTimeout(NET.dl);NET.dl=setTimeout(finishOnlineRound,15000)}waitScreen();checkAll()}else{netSend({t:'ans',r:G.r,a:G.ans[G.r][pi]});waitScreen()}return}
  FX=setTimeout(()=>afterRound(review),why==='remote'?1400:900);
}
function waitScreen(){
  show(`<div class="card center" style="margin-top:20px"><div class="sign spin" style="font-size:80px">…</div><h2>مستنيين باقي اللاعبين</h2>
  ${NET.host?`<div class="chips" style="justify-content:center;margin-top:10px">${G.players.map((p,i)=>`<span class="badge ${G.got[G.r].has(i)?'k':'off'}">${G.got[G.r].has(i)?'✓ ':''}${esc(p.name)}</span>`).join('')}</div>`:'<p class="mute">المضيف هيعرض التصحيح أول ما الكل يخلّص.</p>'}</div>`,'wait');
}

/* ====== حرف كل خانة + الإجابة النموذجية ====== */
const Lof=(r,c)=>G.mix&&G.mix[r]?G.mix[r][c]:G.letters[r];
const LP=(r,i,c)=>G.plet&&G.plet[r]?G.plet[r][i]:Lof(r,c);
/* كل خانة بحرف مختلف، ولو الخانات أكتر من الحروف بنبدأ نكرر الحروف تاني بدل ما الخانة تطلع من غير حرف */
function mixLetters(cats){const out={};let used=[];const EZ=LETTERS.filter(l=>!HARD.includes(l));for(const c of cats){const cc=catOf(c);if(used.length>=EZ.length)used=[];
  let pool=LETTERS.filter(l=>!HARD.includes(l)&&!used.includes(l));if(cc.d||cc.b){const ok=pool.filter(l=>D[cc.d||cc.b].split('،').filter(w=>starts(w,l)).length>=(cc.d?3:1));if(ok.length)pool=ok}
  const pl=pool.length?pool:EZ.filter(x=>!used.includes(x)),nr=pl.filter(x=>!qRecent(c,x));const l=freshPick(nr.length?nr:(pl.length?pl:EZ),x=>wL(x)*wQ(c,x))||rnd(EZ);out[c]=l;used.push(l)}return out}
function sugFor(r,c,L=Lof(r,c)){G.sug=G.sug||{};const k=r+'|'+c+'|'+L;if(k in G.sug)return G.sug[k];const cc=catOf(c),pool=cc.d||cc.b;let w='';
  if(pool){const used=G.players.map((p,i)=>key((G.ans[r]&&G.ans[r][i]&&G.ans[r][i][c])||''));const list=D[pool].split('،').filter(x=>starts(x,L)&&!used.includes(key(x)));if(list.length)w=list[Math.floor(Math.random()**1.6*Math.min(list.length,50))]}
  return G.sug[k]=w}
const sugTag=(r,c,i=0)=>{const L=LP(r,i,c),w=sugFor(r,c,L);if(w&&G&&i===G.meI)nbAdd(w,c,L,'sug');return w?`<span class="sug">💡 كان ممكن: <b>${esc(w)}</b></span>`:''};

const LOCM=()=>G&&(G.mode==='local'||G.mode==='teams'||(G.mode==='mix'&&G.players.length>1&&!G.players.some(p=>p.bot)&&G.lmix));
/* ====== النقاط ====== */
function rarePrize(){const r=Math.random();if(r<.4){addCoins(100);return'+100 عملة'}if(r<.55){addCoins(200);return'+200 عملة'}if(r<.7){P.keys=(P.keys||0)+1;return'+🔑 مفتاح'}if(r<.85){P.xp+=150;return'+150 XP'}P.cards=P.cards||{};const k=rnd(Object.keys(CARDS));P.cards[k]=(P.cards[k]||0)+1;return'+كارت '+CARDS[k][0]}
function rareCheck(r){if(!G||G.mode==='train'||!G.res[r])return;const me=G.res[r][G.meI];if(!me)return;G.rareGot=G.rareGot||{};let got=[];
  G.cats.forEach(c=>{const v=me[c];if(!v||v.s!=='ok'||v.free||v.mercy||!catOf(c).d)return;const kk=r+'|'+c;if(kk in G.rareGot)return;const n=wordsFor(c,LP(r,G.meI,c)).length;if(n>=1&&n<=2){G.rareGot[kk]=rarePrize();got.push(G.rareGot[kk]);bump('rareAns')}});
  if(got.length){save();setTimeout(()=>toast('💎 إجابة نادرة! '+got.join(' · ')),400)}}
/* سؤال صعب = الخانة بالحرف ده مفيهاش ولا إجابة مشهورة (كل إجاباتها نادرة زي «سمك بالظاء») */
const HQC=new Map();function hardQ(c,L){const k=c+'|'+L;if(HQC.has(k))return HQC.get(k);let h=false;try{const cat=catOf(c);if(cat&&cat.d&&D[cat.d]){const all=String(D[cat.d]).split('،').map(x=>x.trim()),top=Math.max(25,Math.min(80,Math.round(all.length*.22))),ws=wordsFor(c,L);
  h=ws.length>0&&!ws.some(w=>{const i=all.indexOf(w);return i>=0&&i<top})}}catch(e){}HQC.set(k,h);return h}
function score(r){
  const L=G.letters[r],res=G.players.map(()=>({}));
  for(const c of G.cats){const cnt={};
    G.players.forEach((p,i)=>{const LL=LP(r,i,c);let v=validate(c,G.ans[r][i][c],LL);const o=G.ov[r][i][c];
      if(o===true&&v.s!=='empty')v={...v,s:'ok',k:v.k||key(G.ans[r][i][c]),note:'قبلها اللاعبين',why:''};
      if(o===false&&v.s==='ok')v={...v,s:'no',why:'رفضها اللاعبين',note:''};
      if(v.s!=='ok'&&catOf(c).d&&!wordsFor(c,LL).length&&o!==false)v={s:'ok',free:true,k:'__free'+i,note:'🎁 السؤال ده ملهوش إجابة نموذجية، خدت الدرجة'};
      const hq=catOf(c).d&&hardQ(c,LL);if(hq&&v.s==='ok'&&!v.free)v={...v,hard:true};else if(hq&&v.s!=='ok'&&o!==false)v={...v,s:'ok',mercy:true,k:'__hm'+i,note:'سؤال صعب ومحدش يعرفه بسهولة، فخدت 5 تشجيع بدل صفر'+(v.obj&&G.ans[r][i][c]?' · ولو متأكد من إجابتك اعترض وتتحسبلك كاملة':'')};
      /* اللي خرج من الماتش مياخدش نقط تشجيع على خانات فاضية */if(p.left&&!String(G.ans[r][i][c]||'').trim())v={s:'empty',why:'',note:''};
      res[i][c]=v;if(v.s==='ok')cnt[v.k]=(cnt[v.k]||0)+1});
    G.players.forEach((p,i)=>{const v=res[i][c];v.pts=v.mercy?5:v.s==='ok'?(G.players.length>1&&cnt[v.k]>1?(G.uniq?0:(v.hard?10:5)):(v.hard?15:10)):0;if(v.hard&&v.pts)v.note=(v.note?v.note+' · ':'')+'🧩 سؤال صعب وعرفته! +'+(v.pts-(cnt[v.k]>1?5:10));if(G.shield&&G.shield[r]&&i===G.meI&&v.s==='ok')v.pts=10;if(v.s==='ok'&&secretHit(r,c,G.ans[r][i][c])){v.pts+=50;v.note='🤫 الكلمة السرية! +50'}if(G.dbl&&G.dbl[r]&&i===G.meI)v.pts*=2;v.shared=v.s==='ok'&&cnt[v.k]>1})}
  G.res[r]=res;return res;
}
const total=i=>G.res.reduce((s,r)=>s+(r?G.cats.reduce((a,c)=>a+((r[i]&&r[i][c]&&r[i][c].pts)||0),0):0),0);
const isClient=()=>G&&G.mode==='online'&&!NET.host;

function review(){
  const r=G.r,L=G.letters[r];if(!isClient())score(r);try{rareCheck(r)}catch(e){}
  const pl=G.players,last=r===G.rounds-1,toggle=LOCM()||(G.mode==='online'&&NET.host);
  show(`<div class="row sp" style="margin-bottom:10px;flex-wrap:nowrap"><h2>تصحيح الجولة ${r+1}</h2><div class="mini">${G.mix?MIXSVG:G.plet?'🔤':showL(L)}</div></div>
  <p class="small mute" style="margin-top:0">صح وفريدة = 10، صح ومكررة = 5، غلط أو فاضية = 0. 🧩 السؤال الصعب: صح = 15، غلط أو فاضية = 5.${toggle?' اضغط «قبول» أو «رفض» لو اتفقتوا تغيّروا حكم اللعبة.':''}</p>
  ${G.uniq?'<p class="small" style="margin:0 0 8px"><b>🧠 دماغ تانية:</b> أي إجابة مكررة = صفر</p>':''}${secretBanner(r)}
  <div class="card scroll" style="padding:8px"><table><thead><tr><th>الخانة</th>${pl.map((p,i)=>`<th><span class="row" style="gap:6px;flex-wrap:nowrap">${p.me&&G.mode!=='online'?avHTML(P,'s'):`<span class="av s">${avP(p)}</span>`}${esc(p.name)}${G.plet?` <span class="lb2">${showL(G.plet[r][i])}</span>`:''}</span></th>`).join('')}</tr></thead>
  <tbody>${G.cats.map(c=>`<tr><td><b>${esc(catOf(c).name)}</b>${G.mix?`<br><span class="lb2">${showL(Lof(r,c))}</span>`:''}</td>${pl.map((p,i)=>{if(G.assign&&!G.assign[i].includes(c))return'<td class="mute center">·</td>';const v=(G.res[r][i]||{})[c]||{s:'empty',pts:0},a=G.ans[r][i][c]||'';
    const tag=v.mercy?`<span class="st hm">🧩 ${v.pts} تشجيع</span>`:v.s==='ok'?`<span class="st ${v.pts?'ok':'no'}">✓ ${v.pts}${v.shared?' مكررة':''}</span>`:v.s==='empty'?`<span class="st em">✕ فاضية</span>`:`<span class="st no">✕ 0</span>`;
    let ctl='';
    if(toggle&&v.s!=='empty')ctl=`<button class="lnk" data-act="ovr" data-arg="${i}|${esc(c)}">${v.s==='ok'?'رفض':'قبول'}</button>`;
    if((LOCM()||G.mode==='online')&&(v.s==='no'||v.mercy)&&v.obj&&a&&!p.bot&&G.ov[r][i][c]===undefined&&!(G.vote&&G.vote.r===r&&G.vote.i===i&&G.vote.c===c))ctl+=`<button class="lnk vote" data-act="vote" data-arg="${i}|${esc(c)}">${i===G.meI?'✋ اعتراض':'🗳 صوّتوا'}</button>`;
    else if(!LOCM()&&G.mode!=='online'&&i===G.meI&&(v.s==='no'||v.mercy)&&v.obj&&a&&G.ov[r][i][c]===undefined)ctl=`<button class="lnk objb" data-act="object" data-arg="${esc(c)}">✋ اعتراض</button>`;
    return`<td><div class="ans"><b>${G.mode==='journey'&&p.bot&&a?'🔒':esc(a)||'—'}</b>${tag}${i===G.meI&&G.rareGot&&G.rareGot[r+'|'+c]?`<span class="rarep">💎 إجابة نادرة! ${G.rareGot[r+'|'+c]}</span>`:''}${v.note?`<span class="small mute">${esc(v.note)}</span>`:''}${v.why?`<span class="small mute">${esc(v.why)}</span>`:''}${ctl}${(v.s!=='ok'||v.mercy)&&!p.bot?(G.mode==='journey'?(a?'':'<span class="sug nosug">🚫 لا يوجد إجابة</span>'):sugTag(r,c,i)):''}</div></td>`}).join('')}</tr>`).join('')}
  <tr><td><b>الجولة</b></td>${pl.map((p,i)=>`<td><b class="disp" style="font-size:22px">${G.cats.reduce((a,c)=>a+(((G.res[r][i]||{})[c]||{}).pts||0),0)}</b></td>`).join('')}</tr>
  <tr><td><b>المجموع</b></td>${pl.map((p,i)=>`<td><b class="disp" style="font-size:22px;color:var(--red)">${total(i)}</b></td>`).join('')}</tr></tbody></table></div>
  <p class="center small mute" style="margin:4px 0 8px">📍 خلصت الجولة ${r+1} من ${G.rounds}${last?' · دي آخر جولة':''}</p>${isClient()?(G.rdyMe===r?`<p class="center mute">✓ إنت جاهز… مستنيين صاحبك</p>`:`<button class="btn w y" data-act="crdy">${last?'✋ يلا النتيجة النهائية':'✋ أنا جاهز للجولة الجاية'}</button>`):`<button class="btn w y" data-act="next">${last?'النتيجة النهائية':'الجولة اللي بعدها'}</button>${G.rdyN&&G.rdyN[r]?`<p class="center small" style="color:var(--green)">✋ ${G.rdyN[r]} جاهز</p>`:''}`}`,'review');
}
function objection(c){
  /* الاعتراض بيتحسب على طول، والكلمة بتتبعت للمراجعة الآلية في السيرفر، ولو اتوافق عليها بتتضاف لقاموس كل اللاعبين */
  const r=G.r,a=G.ans[r][G.meI][c];if(G.objBusy||!a)return;
  acceptObj(c,a);reportWord(c,a);toast('✅ حسبناهالك، وبعتناها تتراجع عشان تتضاف للقاموس');review()}
function acceptObj(c,a){bump('objections');shareWord(c,a,'objection');G.ov[G.r][G.meI][c]=true;save()}
function ask(t,msg,yes,yl='أيوه',nl='إلغاء',no){document.querySelectorAll('.cover.askc').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover askc';d.innerHTML=`<div class="card"><h3>${esc(t)}</h3><p>${esc(msg)}</p><div class="grid2"><button class="btn" id="ky">${esc(yl)}</button><button class="btn g" id="kn">${esc(nl)}</button></div></div>`;document.body.appendChild(d);
  d.querySelector('#ky').onclick=()=>{d.remove();yes()};d.querySelector('#kn').onclick=()=>{d.remove();no&&no()};return d}
function nextAct(){const host=G.mode==='online'&&NET.host;if(G.r>=0&&G.r===G.rounds-1){if(host)netAll({t:'final'});return final()}if(host)netAll({t:'round',r:G.r+1});nextRound()}

/* ====== النتيجة ====== */
/* تسجيل الماتش بيحصل أول ما نتيجة آخر جولة تظهر، فلو خرجت قبل شاشة النهاية برضه بيتحسب */
function finRec(){
  const pl=G.players.map((p,i)=>({...p,i,t:total(i)})).sort((a,b)=>b.t-a.t);
  const me=pl.find(p=>p.i===G.meI),top=pl[0].t,tied=pl.filter(p=>p.t===top).length,multi=G.players.length>1;
  let outcome=!multi?'solo':me.t===top?(tied>1?'draw':'win'):'loss';
  if(G.team){G.tt=[0,1].map(k=>G.players.reduce((a,p,i)=>a+(G.team[i]===k?total(i):0),0));outcome=G.tt[0]>G.tt[1]?'win':G.tt[0]<G.tt[1]?'loss':'draw'}
  if(G.chal&&G.chal.s!=null)outcome=me.t>G.chal.s?'win':me.t<G.chal.s?'loss':'draw';
  if(!G.done){G.done=true;
    let correct=0,wrong=0,uniq=0,perfect=false;const perCat={};
    G.res.forEach(r=>{let all=true;G.cats.forEach(c=>{const v=r[G.meI][c]||{pts:0};perCat[c]=(perCat[c]||0)+v.pts;if(v.s==='ok'){correct++;if(!v.shared)uniq++}else{wrong++;all=false}});if(all)perfect=true});
    markPlayed();
    if(G.mode==='train'){bump('trainGames');P.history.unshift({d:today(),m:'train',o:'solo',s:me.t,vs:'تدريب',L:G.letters.map(showL).join(' ')});P.history=P.history.slice(0,40);save();G.sum={xp:0,coins:0,correct,wrong,perCat,outcome:'solo',up:false};G.newAch=checkAch()}else{
    const before=lvl(P.xp),xp=me.t+correct*2+({win:60,draw:30,solo:20,loss:10}[outcome])+(G.mode==='daily'?40:0)+(G.mode==='online'?25:0);
    const coins=Math.round(me.t/10)+(outcome==='win'?15:3);
    P.xp+=xp;addCoins(coins);
    bump('unique',uniq);G.res.forEach(r=>{if(G.cats.every(c=>(r[G.meI][c]||{}).s==='ok'))bump('perfect')});maxSt('bigGame',me.t);
    P.letters=[...new Set((P.letters||[]).concat(G.letters))];
    if(G.mode==='online')G.players.forEach((p,i)=>{if(i!==G.meI&&p.id)h2hAdd(p.id,me.t>total(i)?'w':me.t<total(i)?'l':'d')});
    if(G.chal&&G.chal.id)h2hAdd(G.chal.id,outcome==='win'?'w':outcome==='loss'?'l':'d');
    if(G.mode==='online'){bump('onlineGames');if(outcome==='win')bump('onlineWins')}if(NET&&NET.bt){bump('btGames');if(outcome==='win')bump('btWins')}if(NET&&NET.rm){bump('rmGames');if(outcome==='win')bump('rmWins')}
    if(G.mode==='local')bump('localGames');if(G.mode==='teams')bump('teamsGames');if(G.mode==='mix')bump('mixGames');
    if(G.mode==='journey')jResult(me,outcome);
    if(G.mode==='bots'){P.vsLvl=P.vsLvl||{};const vv=P.vsLvl[G.diff]=P.vsLvl[G.diff]||{w:0,l:0,d:0};vv[outcome==='win'?'w':outcome==='loss'?'l':'d']++}
    if(G.mode==='bots'&&outcome==='win'){bump('botWins');if(['hard','legend'].includes(G.diff))bump('hardWins');if(G.diff==='legend')bump('legendWins')}
    if(G.chal&&outcome==='win')bump('chalWins');if(G.mode==='chal'&&!G.chal)bump('chalSent');P.games++;P.points+=me.t;P.correct+=correct;P.wrong+=wrong;
    if(outcome==='win'){P.wins++;boxWin(G.mode==='online'?!!NET.rm:!['local','teams','chal'].includes(G.mode));P.streak++;P.best=Math.max(P.best,P.streak)}else if(outcome==='loss'){P.losses++;P.streak=0}else if(outcome==='draw')P.draws++;
    if(G.mode==='solo')P.soloBest=Math.max(P.soloBest,me.t);
    if(G.mode==='daily')P.daily[G.day||today()]=me.t;
    G.letters.forEach((L,r)=>{if(!G.res[r]||!G.res[r][G.meI])return;const s=P.lS[L]=P.lS[L]||{g:0,p:0};s.g++;s.p+=G.cats.reduce((a,c)=>a+((G.res[r][G.meI][c]||{}).pts||0),0)});
    G.cats.forEach(c=>{const s=P.cS[c]=P.cS[c]||{t:0,k:0};G.res.forEach(r=>{if(!r||!r[G.meI])return;s.t++;if((r[G.meI][c]||{}).s==='ok')s.k++})});
    const vs=G.chal?G.chal.n+':'+G.chal.s:G.players.filter((p,i)=>i!==G.meI).map(p=>p.name+':'+total(G.players.indexOf(p))).join('، ');
    P.history.unshift({d:today(),m:G.mode,o:outcome,s:me.t,vs,L:G.letters.map(showL).join(' ')});P.history=P.history.slice(0,40);
    if(G.mode==='chal'){if(G.chal){G.reply=enc({k:'r',cid:G.chal.cid,n:P.name,id:P.id,s:me.t});P.ch.unshift({cid:G.chal.cid,vs:G.chal.n,mine:me.t,theirs:G.chal.s,o:outcome,d:today()})}
      else{const cid=Math.random().toString(36).slice(2,10);G.code=enc({k:'c',cid,n:P.name,a:P.avatar,id:P.id,c:G.cats,t:G.time,L:G.letters,s:me.t});P.ch.unshift({cid,vs:'بانتظار الرد',mine:me.t,theirs:null,o:'wait',d:today()})}P.ch=P.ch.slice(0,30)}
    save();G.sum={xp,coins,correct,wrong,perCat,outcome,up:lvl(P.xp).n>before.n};G.newAch=checkAch()}}
  return{pl,me,multi}}
function finSave(){try{if(G&&!G.done&&G.res&&G.rounds!=null&&G.r===G.rounds-1&&G.res[G.r])finRec()}catch(e){}}
function finLeave(from,to){if(!G||G.done||!G.res||G.rounds==null)return;if(!['review','objection','reviewall','s'].includes(from)||['review','objection','reviewall','final','s','play'].includes(to))return;
  if(G.r===G.rounds-1&&G.res[G.r])finRec()}
window.addEventListener('pagehide',()=>{try{if(G&&!G.done&&G.res&&G.r===G.rounds-1&&G.res[G.r]&&['review','objection','reviewall'].includes(SCR))finRec()}catch(e){}});
function final(){const {pl,me,multi}=finRec();
  const S=G.sum,head=G.mode==='train'?'🎓 خلص التدريب':{win:'كسبت! 🎉',loss:'خسرت المرة دي',draw:'تعادل!',solo:'خلصت المحاولة'}[S.outcome];
  /* لحد 4 كلهم جنب بعض على المنصة. أكتر من كده: أول 3 على المنصة والباقي صف مربعات تحتهم في نفس الكارت */
  const rank=p=>pl.filter(x=>x.t>p.t).length+1,pav=p=>p.i===G.meI&&!p.photo?avP(P):avP(p),four=pl.length===4;
  const podium=multi?`<div class="podium ${four?'n4':''}">${(four?[1,0,2,3]:[1,0,2]).map(k=>pl[k]?`<div class="pod pd${rank(pl[k])}"><span class="av">${pav(pl[k])}</span><div class="small"><b>${esc(pl[k].name)}</b></div><div class="blk">${pl[k].t}<div class="small" style="font-family:Cairo">المركز ${rank(pl[k])}</div></div></div>`:'').join('')}</div>${pl.length>4?`<div class="podrest">${pl.slice(3).map(p=>`<div class="podm ${p.i===G.meI?'me':''}"><small>المركز ${rank(p)}</small><span class="av s">${pav(p)}</span><b>${esc(p.name)}</b><em>${p.t}</em></div>`).join('')}</div>`:''}`:'';
  let extra='';
  if(G.mode==='train')extra=`<div class="card center small">🎓 التدريب مش بيزوّد XP ولا عملات. كل الإجابات النموذجية اللي شفتها اتحفظت في 📒 دفتر كلماتك.</div>`;
  if(G.team)extra=`<div class="card"><div class="grid2">${[0,1].map(k=>`<div class="team t${k} center"><b>${k?'🔵 الأزرق':'🔴 الأحمر'}</b><div class="big" style="font-size:40px">${G.tt[k]}</div><span class="small">${G.players.filter((p,i)=>G.team[i]===k).map(p=>esc(p.name)).join(' + ')}</span></div>`).join('')}</div><h3 class="center" style="margin-top:10px">${G.tt[0]===G.tt[1]?'تعادل!':(G.tt[0]>G.tt[1]?'🔴 الفريق الأحمر':'🔵 الفريق الأزرق')+' كسب!'}</h3></div>`;
  if(G.mode==='journey'){const s=STAGES[G.stage],nx=STAGES[G.stage+1];extra=`<div class="card center"><h3>${s.boss?'👑 ':''}${esc(s.city)}</h3><div class="big" style="font-size:44px">${'⭐'.repeat(G.jst.st)}${'☆'.repeat(3-G.jst.st)}</div>
    <p>${G.jst.st?`عدّيت المرحلة!${G.jst.gain?' +'+G.jst.gain+' عملة':''}`:s.boss?'لازم تكسب الزعيم عشان تعدّي':'محتاج 40% من النقط على الأقل عشان تعدّي'}</p>
    <div class="grid2">${G.jst.st&&nx?`<button class="btn y" data-act="jstage" data-arg="${nx.i}">المرحلة الجاية: ${esc(nx.city)}</button>`:`<button class="btn y" data-act="jplay" data-arg="${s.i}">حاول تاني</button>`}<button class="btn g" data-act="journey">🗺 الخريطة</button></div></div>`}
  if(G.mode==='chal'&&G.code){const msg=`تحدّاك ${P.name} في Stop! It's Complete وجاب ${me.t} نقطة! افتح اللعبة ← أصدقائي والتحديات ← الصق الكود:\n${G.code}`;
    extra=`<div class="card"><h3>ابعت التحدي لصاحبك</h3><p class="small mute">صاحبك يفتح «أصدقائي والتحديات» ويلصق الكود، هيلعب نفس الحروف والخانات، وبعدها يبعتلك كود الرد.</p><textarea readonly id="cbox">${esc(G.code)}</textarea><div class="grid2" style="margin-top:10px"><button class="btn g" data-act="copybox">نسخ الكود</button><a class="btn k" href="${esc(wa(msg))}" target="_blank" rel="noopener">واتساب</a></div></div>`}
  if(G.chal){const msg=`لعبت تحديك في Stop! It's Complete وجبت ${me.t} (إنت ${G.chal.s}). الصق كود الرد في اللعبة:\n${G.reply}`;
    extra=`<div class="card center"><h3>${esc(G.chal.n)}: ${G.chal.s} — إنت: ${me.t}</h3><p class="small mute">ابعت كود الرد عشان النتيجة تتسجل عنده كمان.</p><textarea readonly id="cbox">${esc(G.reply)}</textarea><div class="grid2" style="margin-top:10px"><button class="btn g" data-act="copybox">نسخ الرد</button><a class="btn k" href="${esc(wa(msg))}" target="_blank" rel="noopener">واتساب</a></div></div>`}
  const btns=G.mode==='online'&&onPost()?`<button class="btn g" data-act="leave" style="grid-column:1/-1">خروج</button>`:G.mode==='online'?(NET.host?`<button class="btn y" data-act="${rmOpp()?'rmagain':'lobbyback'}">🔁 نفس اللعبة ${rmOpp()?'تاني مع '+esc(rmOpp().name):'جولة تانية'}</button><button class="btn g" data-act="leave">خروج</button>`:`<button class="btn y" data-act="askagain">🔁 اطلب نلعب تاني</button><button class="btn g" data-act="leave">خروج من الغرفة</button>`)
    :`${['daily','chal','journey'].includes(G.mode)?'':`<button class="btn y" data-act="rematch">إعادة المباراة</button><button class="btn b" data-act="rematchnew">خانات جديدة</button>`}<button class="btn g" data-act="reviewall">مراجعة الإجابات</button><button class="btn g" data-act="home">الرئيسية</button>`;
  show(`<div class="card center"><h2 style="color:${S.outcome==='loss'?'var(--bad)':'var(--red)'}">${head}</h2>${multi?`<p class="mute" style="margin:4px 0">المركز ${pl.indexOf(me)+1} من ${G.players.length}</p>`:''}${podium}
  ${!multi?`<div class="big">${me.t}</div><p class="mute">${G.mode==='solo'?'أحسن نتيجة ليك: '+P.soloBest:G.mode==='daily'?'نتيجة التحدي اليومي':''}</p>`:''}</div>${extra}${['daily','chal','journey'].includes(G.mode)?'':postCard(G.mode==='online'?(P.set.omode||'classic'):G.mix?'rmix':G.uniq?'uniq':'classic',G.mode==='online')}
  <div class="card"><h3 style="margin-bottom:8px">تفاصيل نقطك</h3><table><thead><tr><th>الخانة</th><th>النقاط</th></tr></thead><tbody>${G.cats.map(c=>`<tr><td>${esc(catOf(c).name)}</td><td><b>${S.perCat[c]||0}</b></td></tr>`).join('')}<tr><td><b>الإجمالي</b></td><td><b class="disp" style="font-size:24px;color:var(--red)">${me.t}</b></td></tr></tbody></table>
  <div class="stats" style="margin-top:12px"><div class="stat"><b class="w">${S.correct}</b><span>صح</span></div><div class="stat"><b class="l">${S.wrong}</b><span>غلط/فاضية</span></div><div class="stat"><b>+${S.xp}</b><span>XP</span></div><div class="stat"><b>+${S.coins}</b><span>عملة</span></div><div class="stat"><b>${P.wins}/${P.losses}</b><span>فوز/خسارة</span></div><div class="stat"><b>${P.streak}</b><span>سلسلة فوز</span></div></div>
  ${S.up?`<p class="center" style="margin:12px 0 0"><span class="badge">ترقية! المستوى ${lvl(P.xp).n}: ${esc(lvl(P.xp).t)}</span></p>`:''}</div>
  ${G.newAch&&G.newAch.length?`<div class="card"><h3 style="margin-bottom:8px">إنجازات جديدة 🎉 <button type="button" class="btn sm y" style="float:left" data-act="achs">🎁 استلم</button></h3>${G.newAch.map(a=>`<div class="row" style="margin-bottom:6px"><span class="achic on">${a.ic}</span><b style="flex:1">${esc(a.name)}</b><span class="coin">+${a.c}</span></div>`).join('')}</div>`:''}
  <div class="grid2">${btns}</div>`,'final');
}
function reviewAll(){
  show(`<div class="row sp" style="margin-bottom:10px"><h2>مراجعة المباراة</h2><button class="btn sm" data-act="final">رجوع</button></div>
  ${G.res.map((r,ri)=>`<div class="card scroll" style="padding:8px"><h3 style="margin:4px">الجولة ${ri+1} · ${G.mix?'🔤 حروف مختلفة':'حرف '+showL(G.letters[ri])}</h3><table><thead><tr><th>الخانة</th>${G.players.map(p=>`<th>${esc(p.name)}</th>`).join('')}</tr></thead><tbody>${(G.rc&&G.rc[ri]||G.cats).map(c=>`<tr><td>${esc(catOf(c).name)}${G.mix?` <span class="lb2">${showL(Lof(ri,c))}</span>`:''}</td>${G.players.map((p,i)=>{const v=(r[i]||{})[c]||{s:'empty',pts:0};return`<td><div class="ans"><b>${esc(G.ans[ri][i][c])||'—'}</b><span class="st ${v.s==='ok'?'ok':v.s==='empty'?'em':'no'}">${v.pts}</span>${(v.s!=='ok'||v.mercy)&&!p.bot?sugTag(ri,c,i):''}</div></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}`,'reviewall');
}

/* ====== سؤال اليوم ====== */
/* سؤال اليوم لازم يبقى واحد عند كل اللاعيبة مهما كانت نسخة اللعبة عندهم: قايمة الخانات ثابتة (لو نسخة أحدث زوّدت خانات مش بيتغير السؤال)،
   وترتيب الحروف ثابت. القايمة دي متتغيرش، وأي خانة جديدة تتضاف في الآخر بس. */
const QOTDC=["boy","girl","animal","plant","object","food","country","city","gov","job","sweet","drink","fruit","veg","cheese","spice","breakfast","popular","juice","bakery","player","invention","brand","carbrand","techbrand","fashbrand","foodbrand","lang","sport","club","capital","egplace","instrument","body","fish","bird","insect","color","egplayer","grain","game","tool","sick"];
const QOTDL='ابتجحخدرزسشصطعغفقكلمنهوي';
function qotdToday(){if(dayNo(today())>=0)return qotdAt(today());
  const r=mulberry(+today().replace(/-/g,'')*7+3),cid=QOTDC[Math.floor(r()*QOTDC.length)],c=CATS.find(x=>x.id===cid)||CATS.find(x=>x.d&&D[x.d]),L0=Math.floor(r()*QOTDL.length);
  /* أول حرف من نقطة البداية فيه 3 كلمات على الأقل في القاموس (نفس النتيجة عند الكل لأن الترتيب ثابت) */
  for(let k=0;k<QOTDL.length;k++){const l=QOTDL[(L0+k)%QOTDL.length];if(!c.d||!D[c.d]||D[c.d].split('،').filter(w=>starts(w,l)).length>=3)return{c:c.id,L:l}}
  return{c:c.id,L:QOTDL[L0]};
}
const qWord=c=>{const n=catOf(c).name;return n.startsWith('شيء')||n.startsWith('سبب')||n.startsWith('عذر')||n.startsWith('لقب')?n:n}
function qotdCard(){const q=qotdToday(),a=(P.qotd||{})[today()];
  return`<div class="card qotd"><div class="row sp"><h3>❓ سؤال اليوم</h3><span class="coin">+40</span></div>
  <p style="margin:6px 0 10px;font-size:18px">اذكر <b>${esc(catOf(q.c).name)}</b> يبدأ بحرف <b class="disp" style="color:var(--red);font-size:26px">«${showL(q.L)}»</b></p>
  ${a?`<p style="margin:0 0 8px">${a.ok?'✅':'❌'} إجابتك: <b>${esc(a.a)}</b> · ${a.ok?(a.obj===1?'اتقبلت بالاعتراض واتبعتت للمراجعة':'صح! خدت الجايزة'):'مش صح'}</p>${!a.ok&&a.obj===0?`<button type="button" class="btn sm" style="margin:0 0 10px" data-act="qobj">✋ اعتراض — إجابتي صح</button>`:''}${cdRing('لحد سؤال بكرة')}`:`<div class="row" style="flex-wrap:nowrap"><input type="text" id="qa" maxlength="30" placeholder="إجابتك…" style="flex:1"><button class="btn y" data-act="qotd">جاوب</button></div><p class="small mute" style="margin:6px 0 0">محاولة واحدة في اليوم، وسؤال جديد كل يوم.</p>`}</div>`}
/* ✋ اعتراض على سؤال اليوم: بتتحسبلك وبتتبعت لمراجعة القاموس (مرة واحدة، ومش في الخانات المقفولة زي المحافظات والدول) */
function qotdObj(){const r=(P.qotd||{})[today()];if(!r||r.ok||r.obj!==0)return;r.obj=1;r.ok=true;bump('objections');try{shareWord(r.c||qotdToday().c,r.a,'objection')}catch(e){}addCoins(40);P.xp+=60;save();toast('✅ حسبناهالك (+40 عملة و60 XP)، وبعتناها تتراجع');homeStay('.qotd','q')}
async function answerQotd(){
  const q=qotdToday(),a=($('#qa')||{}).value||'';if(!a.trim())return toast('اكتب إجابتك');
  if((P.qotd||{})[today()])return;
  let v=validate(q.c,a,q.L);const d=catOf(q.c).d;
  if(v.s==='no'&&v.obj&&d){toast('🔎 بنتأكد من إجابتك…');const ok=await smartCheck(q.c,a,q.L);if(ok)v=validate(q.c,a,q.L)}
  P.qotd=P.qotd||{};P.qotd[today()]={a:a.trim(),ok:v.s==='ok',c:q.c,L:q.L,obj:v.s!=='ok'&&v.obj&&!CLOSED.has(d)?0:-1};
  if(v.s==='ok'){addCoins(40);P.xp+=60;toast('صح! +40 عملة و60 XP')}else toast(v.why||'إجابة غلط');
  save();checkAch();homeStay('.qotd','q');
}

/* ====== التحدي اليومي ====== */
