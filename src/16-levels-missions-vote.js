/* ====== طريق المستويات ====== */
const LVR=[['ثعلب النجوم','#1a237e','#ff7043','point','big','muzzle','white'],['بومة الحكمة','#3e2723','#a1887f','tuft','huge','bill','white'],['دب القطب','#b3e5fc','#fafafa','round','n','muzzle','smile'],['نمر الذهب','#fff3e0','#ffb300','round','big','muzzle','spots'],['تنين الياقوت','#4a148c','#e53935','tuft','big','flat','scales'],
 ['الذئب الفضي','#263238','#b0bec5','point','big','muzzle','mask'],['أسد الشمس','#ff6f00','#ffca28','round','big','muzzle','sun'],['عنقاء اللهب','#b71c1c','#ff9100','tuft','big','bill','sun'],['يونيكورن الحروف','#f3e5f5','#ffffff','long','big','nose','smile'],['ملك STOP','#0d0d0d','#ffd54f','tuft','huge','muzzle','ring']];
LVR.forEach((_,i)=>{TIER['l:'+i]='legend'});
const LVBIG=[25,50,75,100];
function lvReward(n){const big=LVBIG.includes(n),ten=n%10===0;const r={coins:40+n*20,keys:n%3===0?1+Math.floor(n/30):0,cards:n%5===0?1+Math.floor(n/20):0,av:ten?n/10-1:-1,box:ten||big,big};
  if(big){r.coins*=2;r.keys+=3;r.cards+=2;r.special=true}return r}
const lvCan=()=>{const n=lvl(P.xp).n,g=P.lvGot||[],o=[];for(let i=2;i<=n;i++)if(!g.includes(i))o.push(i);return o};
function lvApply(n,acc){const r=lvReward(n);P.lvGot=P.lvGot||[];if(P.lvGot.includes(n))return;P.lvGot.push(n);addCoins(r.coins);acc.coins+=r.coins;
  if(r.keys){P.keys=(P.keys||0)+r.keys;acc.keys+=r.keys}P.cards=P.cards||{};for(let i=0;i<r.cards;i++){const pool=i===0&&r.special?SPECIAL:Object.keys(CARDS);const k=rnd(pool);P.cards[k]=(P.cards[k]||0)+1;acc.cards.push(CARDS[k][0])}
  if(r.box){const bx=(r.big?250:100)+n*4;addCoins(bx);acc.coins+=bx;acc.boxes++}
  if(r.av>=0){const id='l:'+r.av;P.lav=P.lav||[];if(!P.lav.includes(id))P.lav.push(id);acc.avs.push(id)}acc.big=acc.big||r.big||r.box}
function lvClaim(arg){const ls=arg==='all'?lvCan():[+arg].filter(n=>lvCan().includes(n));if(!ls.length)return;const acc={coins:0,keys:0,cards:[],avs:[],boxes:0,big:false};ls.forEach(n=>lvApply(n,acc));bump('lvClaims',ls.length);save();checkAch();
  const av=acc.avs[acc.avs.length-1];
  const it=acc.avs.map(a=>({av:a,t:LVR[+a.slice(2)][0],n:'أفاتار '+LVR[+a.slice(2)][0]})).concat([{ic:'🪙',t:'+'+acc.coins,n:acc.coins+' عملة'}]);if(acc.keys)it.push({ic:'🔑',t:'×'+acc.keys,n:acc.keys+' مفتاح'});if(acc.boxes)it.push({ic:'🎁',t:'×'+acc.boxes,n:acc.boxes+' صندوق'});acc.cards.forEach(c=>it.push({ic:c,t:'كارت',n:'كارت '+c}));
  boxFX({kind:'lv',emb:Math.max(...ls.map(Number)),items:it,title:ls.length>1?`هدايا ${ls.length} مستويات`:`هدية مستوى ${ls[0]}`,big:acc.big,xhtml:`${acc.avs.length?`<div class="row" style="justify-content:center;gap:8px">${acc.avs.map(a=>`<span class="av l t-legend">${avIn(a)}</span>`).join('')}</div><h3 style="margin:6px 0">${acc.avs.map(a=>esc(LVR[+a.slice(2)][0])).join(' · ')} (حصري)</h3>`:''}
   <p style="margin:6px 0"><span class="coin">+${acc.coins} عملة</span>${acc.keys?` <span class="badge">🔑 +${acc.keys}</span>`:''}${acc.boxes?` <span class="badge">🎁 ${acc.boxes} صندوق</span>`:''}</p>${acc.cards.length?`<div class="chips" style="justify-content:center">${acc.cards.map(c=>`<span class="badge off" style="font-size:20px">${c}</span>`).join('')}</div>`:''}`,
   btns:(av?[['استخدم الأفاتار','y',()=>{P.avatar=av;P.photo='';save();road()}]]:[]).concat([['تمام','g',road]])})}
function road(){const RW=SCR==='road',RY=scrollY,L=lvl(P.xp),g=P.lvGot||[],can=lvCan();
  const chip=(ic,t)=>`<span class="rwc">${ic} ${t}</span>`;
  const node=n=>{const r=lvReward(n),st=g.includes(n)?'got':n<=L.n?'can':'lock',mile=r.big||r.av>=0;
    return`<div class="rn ${st} ${r.big?'big':mile?'mile':''}" id="rn${n}"><div class="rdot">${n}</div><div class="rbody"><div class="row sp" style="flex-wrap:nowrap;gap:8px"><b>مستوى ${n}${r.big?' 🏆':''}</b>${st==='can'?`<button class="btn y sm" data-act="lvclaim" data-arg="${n}">استلم</button>`:st==='got'?'<span class="rck">✓ اتاخدت</span>':`<span class="rlk">${LV[n-1][0].toLocaleString('en')} XP</span>`}</div>
     <div class="rrw">${r.av>=0?`<span class="av s t-legend">${avIn('l:'+r.av)}</span>`:''}${chip('🪙',r.coins+(r.box?(r.big?250:100)+n*4:0))}${r.keys?chip('🔑',r.keys):''}${r.cards?chip('🃏',r.cards):''}${r.box?chip('🎁',r.big?'صندوق ضخم':'صندوق'):''}</div>
     ${r.av>=0?`<div class="small mute">أفاتار حصري: ${esc(LVR[r.av][0])}</div>`:''}</div></div>`};
  show(`<div class="rdh"><div class="row" style="flex-wrap:nowrap;gap:12px">${avHTML(P)}<div style="flex:1"><h2 style="color:#fff">مستوى ${L.n}</h2><div class="small">${esc(L.t)}</div></div><div class="rdhn"><b>${100-L.n}</b><small>مستوى فاضل</small></div></div>
   <div class="bar" style="margin-top:10px;background:rgba(255,255,255,.25)"><i style="width:${L.pct}%"></i></div><div class="small" style="opacity:.9;margin-top:4px">${P.xp} XP${L.nx?' من '+L.nx+' للمستوى الجاي':' · وصلت للقمة!'}</div>
   ${can.length?`<button class="btn y w" style="margin-top:12px" data-act="lvclaim" data-arg="all">🎁 استلم كل الهدايا (${can.length})</button>`:''}</div>
   <p class="small mute" style="margin:0 0 10px">كل مستوى ليه هدية، وكل ما تعلى الهدية بتكبر. عند كل 10 مستويات أفاتار حصري وصندوق، وعند 25 و50 و75 و100 جايزة ضخمة. ولو فاتك مستوى تقدر تاخد هديته في أي وقت.</p>
   <div class="road">${Array.from({length:99},(_,k)=>node(k+2)).join('')}</div><button class="btn g w" style="margin-top:12px" data-act="home">رجوع</button>`,'road');
  /* من غير رعشة: لو إنت أصلًا في صفحة الطريق بنفضل في نفس المكان، ولو داخل جديد بننزل على مستواك على طول قبل ما الشاشة تترسم */
  if(RW){scrollTo({top:RY,behavior:'instant'});return}const e=$('#rn'+Math.max(2,(can[0]||L.n)));if(e)e.scrollIntoView({block:'center',behavior:'instant'})}
Object.assign(A,{road:()=>road(),lvclaim:a=>lvClaim(a)});

/* ====== شاشة صغيرة / حجم خط / صوت ====== */
function applyView(){const h=document.documentElement;P.set.compact=false;h.classList.remove('compact');const f=+P.set.fs||1;h.classList.remove('fs1','fs2','fs3');h.classList.add('fs'+f);h.style.zoom=f===1?'':f===2?'1.12':'1.25'}
const SRN=()=>{try{return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.SpeechRecognition}catch(e){return null}};
const SRW=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
let MIC=null;
/* زرار المايك جوه خانة الكتابة نفسها (في طرفها)، فمبياخدش مكان زرار اللمبة أو أي حاجة جنبها.
   دوسة واحدة تبدأ تسمع، ودوسة تانية توقف (أو بيوقف لوحده لما تسكت) */
/* الصوت: أيقونة واحدة في أول اللعبة تفعّلها مرة، وبعدها أي خانة تدوس عليها المايك يسمع فيها */
function micAttach(){const ins=[...document.querySelectorAll('#f input[type=text],#qi,#sbi,#qa,#aui,#dui,#gxi,#tgi')].filter(x=>x.offsetParent!==null||x.id);
  if(!ins.length||P.set.voice===false)return;const f0=ins[0],host=f0.closest('form')||f0.parentNode;
  if(!document.getElementById('vtog')&&host&&host.parentNode){const t=document.createElement('button');t.type='button';t.id='vtog';t.className='vtog'+(P.voiceOn?' on':'');t.innerHTML=vtogTxt();host.parentNode.insertBefore(t,host);
    t.addEventListener('pointerdown',e=>e.preventDefault());t.addEventListener('click',e=>{e.preventDefault();P.voiceOn=!P.voiceOn;save();t.className='vtog'+(P.voiceOn?' on':'');t.innerHTML=vtogTxt();
      if(!P.voiceOn){micStop()}else{P.micPop=0;save();toast('🎤 دوس على أي خانة واتكلم');const a=document.activeElement;if(a&&ins.includes(a))micGo(a)}})}
  ins.forEach(inp=>{if(inp.dataset.mic)return;inp.dataset.mic=1;const go=()=>{if(P.voiceOn&&Date.now()>MICHOLD&&!(MIC&&MIC.inp===inp))micGo(inp)};inp.addEventListener('focus',go);inp.addEventListener('click',go)})}
function redrawVtog(){const t=document.getElementById('vtog');if(t){t.className='vtog'+(P.voiceOn?' on':'');t.innerHTML=vtogTxt()}}
const vtogTxt=()=>P.voiceOn?'🎤 الكتابة بالصوت شغالة · دوس على الخانة واتكلم':'🎤 فعّل الكتابة بالصوت';
let MICQ=null;
function micGo(inp){MICQ=inp;(async()=>{if(MIC){await micStop(true)}if(MICQ!==inp||!P.voiceOn)return;MICQ=null;micStart(inp)})()}
/* 🎤 الصوت: 1) بلجن اللعبة نفسها StopVoice (بيسمع جوه اللعبة)  2) لو فشل → شاشة جوجل للكلام (أضمن حاجة)
   3) بلجن المجتمع القديم للنسخ القديمة من التطبيق  4) المتصفح. وفيه مراقب بيقفل أي سمع معلّق عشان المايك ميفضلش يرعش */
const SVN=()=>{try{if(!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()))return null;const P0=Capacitor.Plugins||{};if(P0.StopVoice)return P0.StopVoice;
  if((Capacitor.PluginHeaders||[]).some(x=>x.name==='StopVoice')&&Capacitor.registerPlugin)return Capacitor.registerPlugin('StopVoice');return null}catch(e){return null}};
let SVL=0,MICHOLD=0;
const MICQUIET=[6,7];
function micMark(m,on){const els=[m.inp,m.wr].filter(Boolean);els.forEach(e=>e.classList[on?'add':'remove'](e===m.inp?'micon':'micl'))}
async function micPopup(m){const V=SVN(),N=SRN();m.pop=1;clearTimeout(m.to);
  try{let t='';if(V){const r=await V.popup({lang:'ar-EG'});t=r&&r.text||''}
    else if(N){const r=await N.start({language:'ar-EG',maxResults:3,partialResults:false,popup:true});t=r&&r.matches&&r.matches[0]||''}
    else throw 0;
    if(t)m.set(t);else toast('🎤 مسمعتش حاجة، دوس على الخانة تاني واتكلم')}catch(e){toast('🎤 الكتابة بالصوت مش متاحة على الموبايل ده — نزّل تطبيق «Google» أو فعّله')}
  MICHOLD=Date.now()+1500;micEnd(m)}
async function micStart(inp){if(MIC)return;const m=MIC={inp,last:''};
  m.set=v=>{v=String(v||'').trim();if(v&&(MIC===m||m.pop)&&inp.isConnected){m.last=v;inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}))}};
  m.wr=inp.closest('.field')||null;micMark(m,1);
  m.cap=setTimeout(()=>{if(MIC===m&&!m.pop)micStop()},14000);
  const V=SVN();
  if(V){m.v=V;try{
      if(!SVL){SVL=1;await V.addListener('voice',d=>{const k=MIC;if(!k||!k.v||k.pop)return;
        if(d.t==='start'){k.ok=1;clearTimeout(k.to);k.to=setTimeout(()=>{if(MIC===k&&!k.last)micStop()},7000)}
        else if(d.t==='partial'||d.t==='final'){k.ok=1;k.set(d.text)}
        else if(d.t==='error')k.err=d.code||1;
        else if(d.t==='end'){if(k.last||MICQUIET.includes(k.err)||!k.err){if(!k.last&&k.ok)toast('🎤 مسمعتش حاجة، دوس على الخانة تاني واتكلم');micEnd(k)}else{P.micPop=1;save();micPopup(k)}}})}
      if(P.micPop)return micPopup(m);
      m.to=setTimeout(()=>{if(MIC===m&&!m.ok){try{V.cancel()}catch(e){}P.micPop=1;save();micPopup(m)}},4500);
      await V.listen({lang:'ar-EG'})}
    catch(e){if(MIC!==m)return;const w=String(e&&e.message||e);if(/perm/.test(w)){toast('محتاج تسمح للعبة بالميكروفون');P.voiceOn=false;save();micEnd(m);try{redrawVtog()}catch(_){}}else micPopup(m)}
    return}
  const N=SRN();
  if(N){try{const pr=await N.checkPermissions().catch(()=>({}));if(!pr||pr.speechRecognition!=='granted'){const r=await N.requestPermissions();if(r.speechRecognition!=='granted'){toast('محتاج تسمح للعبة بالميكروفون');P.voiceOn=false;save();return micEnd(m)}}
      if(MIC!==m)return;if(P.micPop)return micPopup(m);
      try{await N.removeAllListeners()}catch(e){}m.native=N;
      await N.addListener('partialResults',d=>{if(MIC===m&&d&&d.matches&&d.matches[0])m.set(d.matches[0])});
      /* النهاية بتيجي قبل النتيجة الأخيرة، فبنستنى شوية بدل ما نقفل ونضيّعها */
      try{await N.addListener('listeningState',st=>{if(st&&st.status==='stopped'&&MIC===m){clearTimeout(m.to);m.to=setTimeout(()=>{if(MIC===m)micStop()},2500)}})}catch(e){}
      m.to=setTimeout(()=>{if(MIC===m){if(m.last)micStop();else{try{N.stop()}catch(e){}P.micPop=1;save();micPopup(m)}}},7000);
      await N.start({language:'ar-EG',maxResults:3,partialResults:true,popup:false})}catch(e){if(MIC===m)micPopup(m)}return}
  const W=SRW();if(!W){toast('🎤 الصوت مش متاح هنا');return micEnd(m)}
  try{const r=new W();r.lang='ar-EG';r.interimResults=true;r.maxAlternatives=3;r.onresult=e=>{let t='';for(const x of e.results)t+=x[0].transcript;m.set(t)};r.onerror=()=>{};r.onend=()=>{if(MIC===m)micEnd(m)};m.web=r;r.start()}catch(e){micEnd(m)}}
async function micStop(quiet){const m=MIC;if(!m)return;clearTimeout(m.to);try{if(m.v){await m.v.cancel()}if(m.native){await m.native.stop();try{await m.native.removeAllListeners()}catch(e){}}if(m.web)m.web.abort?m.web.abort():m.web.stop()}catch(e){}micEnd(m);if(quiet)await new Promise(r=>setTimeout(r,180))}
function micEnd(m){m=m||MIC;if(!m)return;clearTimeout(m.to);clearTimeout(m.cap);micMark(m,0);if(MIC===m)MIC=null}
function micPick(list){const w=(list||[]).map(x=>String(x||'').trim()).filter(Boolean);return w[0]||''}
Object.assign(A,{settg:k=>{if(!['compact','voice','nativeKb','milNote'].includes(k))return;P.set[k]=k==='voice'||k==='milNote'?P.set[k]===false:!P.set[k];if(k==='milNote'){if(P.set.milNote===false)try{milLN()&&milLN().cancel({notifications:[{id:MILNID}]})}catch(e){}else{P.milNoteAsked=0;milNoteAsk()}}save();applyView();keep(settings)},fsset:k=>{P.set.fs=Math.max(1,Math.min(3,+k||1));save();applyView();keep(settings)}});
applyView();

/* ====== مزامنة الوقت الحقيقي ====== */
async function timeSync(){if(!CLOUD_URL)return;try{const t0=Date.now();const r=await fetch(CLOUD_URL+'?time=1',{cache:'no-store'});const j=await r.json();const st=Date.parse(j.at||j.time);if(!st)return;const rtt=Date.now()-t0;
  TOFF=st+rtt/2-RNOW();localStorage.setItem('sic_toff',String(Math.round(TOFF)));localStorage.setItem('sic_tmax',String(Math.round(st)));P.tsyncAt=st;
  if(Math.abs(TOFF)>10*60e3&&!window.__twarn){window.__twarn=1;toast('⏰ ساعة موبايلك مش مظبوطة، اللعبة شغالة بالوقت الحقيقي')}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)timeSync()});
/* ====== مهام يومية ====== */
const MPOOL=[
 {k:'games',n:2,t:'العب ماتشين عاديين',ic:'🎮',go:'setup:solo',g:'c'},{k:'wins',n:1,t:'اكسب ماتش',ic:'🏆',go:'setup:bots',g:'c'},{k:'botWins',n:1,t:'اكسب الكمبيوتر في ماتش',ic:'🤖',go:'setup:bots',g:'c'},
 {k:'chainGames',n:1,t:'العب سلسلة الكلمات',ic:'🔗',go:'chain',g:'ch'},{k:'chainWords',n:8,t:'اعمل 8 كلمات في السلسلة',ic:'🔗',go:'chain',g:'ch'},
 {k:'rescueGames',n:1,t:'العب «أنقذه»',ic:'🆘',go:'rescue',g:'rs'},{k:'rescues',n:1,t:'أنقذ الشخص في «أنقذه»',ic:'🆘',go:'rescue',g:'rs'},
 {k:'lightGames',n:1,t:'العب سرعة البرق',ic:'⚡',go:'lightning',g:'lt'},{k:'lightPts',n:150,t:'اجمع 150 نقطة في سرعة البرق',ic:'⚡',go:'lightning',g:'lt'},
 {k:'milGames',n:1,t:'العب «من سيربح المليون»',ic:'💰',go:'mil',g:'ml'},{k:'jPlays',n:1,t:'العب مرحلة في رحلة الخريطة',ic:'🗺',go:'journey',g:'jr'},{k:'jWins',n:1,t:'اكسب نجمة في رحلة الخريطة',ic:'⭐',go:'journey',g:'jr'},
 {k:'sbGames',n:1,t:'العب معركة السرعة',ic:'🏁',go:'arena',g:'sb'},{k:'okAns',n:15,t:'جاوب 15 إجابة صح في الألعاب السريعة',ic:'✅',go:'chain',g:'ok'},{k:'facts',n:1,t:'جاوب «معلومة اليوم»',ic:'💡',go:'home',g:'fa'},
 {k:'mixGames',n:1,t:'العب العشوائي السريع',ic:'🎲',go:'setup:mix',g:'mx'},{k:'cardsUsed',n:1,t:'استخدم كارت قوة',ic:'🃏',go:'setup:bots',g:'cd'}];
const mVal=k=>k==='games'?(P.games||0):k==='wins'?(P.wins||0):((P.st||{})[k]||0);
function msPick(dn,avoid){const r=mulberry(dn*7+13),pick=[],gs=[];let g=0;while(pick.length<3&&g++<400){const m=MPOOL[Math.floor(r()*MPOOL.length)];if(gs.includes(m.g)||(g<300&&avoid.includes(m.g)))continue;gs.push(m.g);pick.push(MPOOL.indexOf(m))}return pick}
const msGroups=dn=>{let prev=[];for(let k=dn-6;k<dn;k++)prev=msPick(k,prev).map(i=>MPOOL[i].g);return prev};
function msInit(){const d=today();if(P.ms&&P.ms.d===d)return P.ms;const dn=dayN(d),yest=msGroups(dn),pick=msPick(dn,yest),r=mulberry(dn*7+29);
  const base={};pick.forEach(i=>base[MPOOL[i].k]=mVal(MPOOL[i].k));P.ms={d,ids:pick,base,got:[0,0,0],bonus:0,rw:pick.map((_,j)=>60+Math.floor(r()*5)*15)};save();return P.ms}
const mProg=j=>{const ms=msInit(),m=MPOOL[ms.ids[j]];return Math.min(m.n,Math.max(0,mVal(m.k)-(ms.base[m.k]||0)))};
function missionCard(){if(!P.name)return'';const ms=msInit(),all=ms.got.every(Boolean);
  return`<div class="card msn"><div class="row sp" style="flex-wrap:nowrap"><h3>🎯 مهام النهارده</h3><span class="badge">${ms.got.filter(Boolean).length}/3</span></div>
  ${ms.ids.map((id,j)=>{const m=MPOOL[id],p=mProg(j),done=p>=m.n;return`<div class="mrow ${ms.got[j]?'got':done?'can':''}"><span class="mic">${m.ic}</span><div style="flex:1;min-width:0"><b>${m.t}</b><div class="bar"><i style="width:${p/m.n*100}%"></i></div><small class="mute">${p}/${m.n} · 🪙 ${ms.rw[j]}</small></div>
   ${ms.got[j]?'<span class="rck">✓</span>':done?`<button class="btn y sm" data-act="mclaim" data-arg="${j}">استلم</button>`:`<button class="btn g sm" data-act="mgo" data-arg="${m.go}">العب</button>`}</div>`}).join('')}
  <div class="mrow bonus ${ms.bonus?'got':all?'can':''}"><span class="mic">🎁</span><div style="flex:1"><b>الجايزة الكبيرة</b><small class="mute" style="display:block">خلّص المهام التلاتة: 250 عملة + 🔑 مفتاح + كارت قوة</small></div>${ms.bonus?'<span class="rck">✓</span>':all?'<button class="btn k sm" data-act="mclaim" data-arg="b">افتحها</button>':'<span class="rlk">🔒</span>'}</div></div>`}
function mClaim(a){const ms=msInit();if(a==='b'){if(ms.bonus||!ms.got.every(Boolean))return;ms.bonus=1;addCoins(250);P.keys=(P.keys||0)+1;P.cards=P.cards||{};const k=rnd(Object.keys(CARDS));P.cards[k]=(P.cards[k]||0)+1;bump('msBonus');save();checkAch();
   return boxFX({title:'🎯 خلصت مهام النهارده!',kind:'ms',emb:'✓',big:true,items:[{ic:'🪙',t:'+250',n:'250 عملة'},{ic:'🔑',t:'+1',n:'مفتاح'},{ic:CARDS[k][0],t:CARDS[k][1],n:'كارت '+CARDS[k][1]}],btns:[['تمام','y',home]]})}
  const j=+a,m=MPOOL[ms.ids[j]];if(ms.got[j]||mProg(j)<m.n)return;ms.got[j]=1;addCoins(ms.rw[j]);bump('msDone');save();checkAch();toast(`🎯 خلصت «${m.t}» +${ms.rw[j]} عملة`);keep(home)}
/* ====== مشاركة النتيجة ====== */
const APK_URL='https://github.com/YahiaMohamad/stop-its-complete/releases/latest/download/stop-its-complete.apk';
const SHARE_SCR=['final','chend','rend','ltend','milend','sbend','chfin','road','profile'];
function shareText(name){const m=$('main');const h=(m.querySelector('h2')||{}).textContent||'';const big=(m.querySelector('.big')||{}).textContent||'';
  const L=lvl(P.xp);let t=`🎮 ${h.trim()}${big.trim()?' — '+big.trim():''}`;if(name==='profile'||name==='road')t=`🎮 أنا «${P.name}» في مستوى ${L.n} (${L.t}) ومعايا ${P.wins||0} فوز`;
  if(name==='final'&&G){const tt=G.players.map((p,i)=>[i,total(i)]).sort((a,b)=>b[1]-a[1]);const rk=tt.findIndex(x=>x[0]===G.meI)+1;t=`🏆 خلصت ماتش وجبت ${total(G.meI)} نقطة${G.players.length>1?` (المركز ${rk} من ${G.players.length})`:''}`}
  return`${t}\nفي لعبة «Stop! It's Complete» أتوبيس كومبليت 🛑✅\nتقدر تغلبني؟ 😎\n\nحمّل اللعبة من هنا:\n${APK_URL}`}
function shareAttach(name){const m=$('main');if(!m||m.querySelector('.shr'))return;m.insertAdjacentHTML('beforeend',`<div class="shr"><button class="btn wa" data-act="sharewa" data-arg="${name}">🟢 شارك على واتساب</button><button class="btn g" data-act="shareany" data-arg="${name}">📤 مشاركة</button></div>`)}
async function shareAny(name){const t=shareText(name);try{const S=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Share;if(S){await S.share({title:"Stop! It's Complete",text:t,dialogTitle:'شارك نتيجتك'});return}if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&/cancel/i.test(String(e.message||e)))return}
  try{await navigator.clipboard.writeText(t);toast('📋 اتنسخت، الصقها في أي مكان')}catch(e){toast('معرفتش أشارك')}}
function shareWA(name){const u='https://wa.me/?text='+encodeURIComponent(shareText(name));try{const w=window.open(u,'_blank');if(!w)location.href=u}catch(e){location.href=u}bump('shares');save()}
/* ====== ✋ الاعتراض ضد بني آدم: الخصم بيقرر، ولو مردش في 8 ثواني تتحسب للي اعترض ====== */
const OAP={};const oaSend=m=>{try{if(NET.host)netAll(m);else netSend(m)}catch(e){}};
function oppApprove(o){return new Promise(res=>{
  if(o.local){ask(`✋ ${o.who} معترض`,`${o.on}: «${o.w}» تنفع «${catOf(o.c).name}»؟`,()=>res(true),'✅ تنفع','❌ متنفعش',()=>res(false));return}
  const id=Math.random().toString(36).slice(2,9);OAP[id]=res;oaSend({t:'oaq',id,w:str(o.w,30),cn:catOf(o.c).name,on:str(P.name,18)});toast('✋ بعتنا اعتراضك لخصمك…');
  setTimeout(()=>{if(OAP[id]){delete OAP[id];res('to')}},9500)})}
function oaNet(d){if(!d||typeof d!=='object')return false;
  if(d.t==='oaa'){const f=OAP[d.id];if(f){delete OAP[d.id];f(!!d.ok)}return true}
  if(d.t==='oaq'){try{if(GX&&GX.online&&GX.phase==='ans')GX.dl=Math.max(GX.dl,Date.now()+16000)}catch(e){}const o=document.createElement('div');o.className='cover askc';let done=false;const ans=y=>{if(done)return;done=true;o.remove();oaSend({t:'oaa',id:str(d.id,12),ok:y})};
    o.innerHTML=`<div class="card center"><div style="font-size:40px">✋</div><h3>${esc(str(d.on,18))} معترض</h3><p>كتب في «${esc(str(d.cn,30))}»:</p><div class="big" style="font-size:30px;margin:6px 0">«<bdi>${esc(str(d.w,30))}</bdi>»</div><p class="small mute">اللعبة مالقيتهاش. تنفع ولا لأ؟ لو مردتش هتتحسبله.</p><div class="grid2"><button class="btn y" data-y="1">✅ تنفع</button><button class="btn g" data-y="0">❌ متنفعش</button></div><i class="objt" style="position:relative;display:block;margin-top:10px;animation-duration:8s"></i></div>`;
    document.body.appendChild(o);o.querySelector('[data-y="1"]').onclick=()=>ans(true);o.querySelector('[data-y="0"]').onclick=()=>ans(false);setTimeout(()=>{if(!done){done=true;o.remove()}},8000);return true}
  return false}
/* ====== التصويت على الإجابات ====== */
function voteVoters(i){return G.players.map((p,k)=>k).filter(k=>k!==i&&!G.players[k].bot&&!G.players[k].bt&&!G.players[k].left)}
function voteStart(r,i,c){if(!G||!G.res[r]||!G.ans[r]||!G.ans[r][i]||!G.cats.includes(c))return;if(G.vote&&G.vote.open)return toast('فيه تصويت شغال');const need=voteVoters(i);if(!need.length){/* مفيش بني آدم غيره يصوّت: تتحسبله زي الاعتراض العادي */if(G.players.length<2)return;const w=G.ans[r][i][c]||'';if(!w)return;reportWord(c,w);G.ov[r][i][c]=true;if(G.mode==='online'){score(r);sendRes()}toast('✅ حسبناهالك، وبعتناها تتراجع');return keep(review)}
  const w=G.ans[r][i][c]||'';G.vote={r,i,c,w,need,ans:{},open:true};if(w)reportWord(c,w);
  if(G.mode==='online'){netAll({t:'vote',r,i,c,w,cn:catOf(c).name,on:G.players[i].name,need});G.vote.tm=setTimeout(voteEnd,9500);if(need.includes(G.meI))votePrompt({r,i,c,w,cn:catOf(c).name,on:G.players[i].name,need});else toast('🗳 بدأ التصويت…');keep(review)}
  else voteLocal()}
function votePrompt(d){const me=G?G.meI:-1;if(!(d.need||[]).includes(me)){toast(`🗳 فيه تصويت على «${str(d.w,40)}»`);return}
  const o=document.createElement('div');o.className='cover askc';o.innerHTML=`<div class="card center"><div style="font-size:40px">🗳</div><h3>تقبل الإجابة دي؟</h3><p><b>${esc(str(d.on,18))}</b> كتب في «${esc(str(d.cn,30))}»:</p><div class="big" style="font-size:30px;margin:6px 0">«<bdi>${esc(str(d.w,40))}</bdi>»</div><p class="small mute">اللعبة مش لاقياها في القاموس. صوتك هيحدد، ولو محدش رد في 8 ثواني هتتحسبله.</p><div class="grid2"><button class="btn y" data-y="1">✅ صح</button><button class="btn g" data-y="0">❌ غلط</button></div></div>`;
  document.body.appendChild(o);o.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{o.remove();const y=b.dataset.y==='1';if(NET.host)voteAns(me,y);else netSend({t:'vans',me,yes:y});toast('🗳 صوتك اتسجل')});setTimeout(()=>o.remove(),8500)}
function voteAns(me,y){const v=G&&G.vote;if(!v||!v.open||!v.need.includes(me))return;v.ans[me]=y;if(v.need.every(k=>k in v.ans))voteEnd()}
function voteEnd(){const v=G&&G.vote;if(!v||!v.open)return;v.open=false;clearTimeout(v.tm);const ys=Object.values(v.ans).filter(Boolean).length,ns=Object.values(v.ans).length-ys,ok=ys>=ns;
  G.ov[v.r][v.i][v.c]=ok;if(ok)shareWord(v.c,v.w,'vote');bump('votes');save();
  if(G.mode==='online'){score(v.r);sendRes();netAll({t:'vdone',ok,w:v.w})}toast(ok?`🗳 الأغلبية قبلت «${v.w}» (${ys}–${ns}) ✓`:`🗳 الأغلبية رفضت «${v.w}» (${ys}–${ns})`);G.vote=null;keep(review)}
function voteLocal(){const v=G.vote;const o=document.createElement('div');o.className='cover askc';
  const draw=()=>{o.innerHTML=`<div class="card"><div class="center"><div style="font-size:36px">🗳</div><h3>تصويت على «<bdi>${esc(v.w)}</bdi>»</h3><p class="small mute">${esc(G.players[v.i].name)} كتبها في «${esc(catOf(v.c).name)}». كل لاعب يختار:</p></div>
   ${v.need.map(k=>`<div class="row sp vrow" style="flex-wrap:nowrap"><b>${esc(G.players[k].name)}</b><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="chip ${v.ans[k]===true?'on':''}" data-k="${k}" data-y="1">✅</button><button class="chip ${v.ans[k]===false?'on':''}" data-k="${k}" data-y="0">❌</button></div></div>`).join('')}
   <div class="grid2" style="margin-top:12px"><button class="btn y" id="vgo" ${v.need.every(k=>k in v.ans)?'':'disabled'}>احسب الأصوات</button><button class="btn g" id="vx">إلغاء</button></div></div>`;
   o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{v.ans[+b.dataset.k]=b.dataset.y==='1';draw()});o.querySelector('#vgo').onclick=()=>{o.remove();voteEnd()};o.querySelector('#vx').onclick=()=>{o.remove();G.vote=null}};
  draw();document.body.appendChild(o)}
Object.assign(A,{mclaim:a=>mClaim(a),mgo:a=>{const [x,y]=String(a).split(':');if(x==='setup')return setup(y);if(A[x])return A[x]();home()},sharewa:n=>shareWA(n),shareany:n=>shareAny(n),
  vote:a=>{const [i,c]=String(a).split('|');if(G.mode==='online'&&!NET.host)return(netSend({t:'vreq',r:G.r,i:+i,c}),toast('🗳 طلبت تصويت'));voteStart(G.r,+i,c)}});
setTimeout(timeSync,1500);

/* ====== الأسبوع والترتيب العالمي ====== */
const wkNow=()=>Math.floor((dayN(today())-2)/7);
function wkTrack(){const w=wkNow();if(!P.wk||P.wk.id!==w){if(P.wk&&P.wk.id<w)P.wkPrev={id:P.wk.id,xp:Math.max(0,P.xp-P.wk.base)};P.wk={id:w,base:P.wk&&P.wk.id===w-1?P.xp:P.xp};save()}return Math.max(0,P.xp-P.wk.base)}
const wkEndMs=()=>{const d=(wkNow()+1)*7+2;return d*864e5-2*36e5};
const WKPRZ=[[3000,5,3],[2000,3,2],[1500,2,2],[800,1,1],[800,1,1],[500,1,1],[500,1,1],[500,1,1],[500,1,1],[500,1,1]];
let WB=null,WBat=0;
async function wbFetch(force){if(!CLOUD_URL)return null;if(!force&&WB&&Date.now()-WBat<120000)return WB;try{const r=await fetch(CLOUD_URL+'?board=1&id='+encodeURIComponent(P.id||''),{cache:'no-store'});WB=await r.json();WBat=Date.now();wkPrize();return WB}catch(e){return WB}}
function wkPrize(){if(!WB||!WB.last||!P.id)return;const lw=WB.last;if(P.wkClaim===lw.wk)return;const rk=(lw.top||[]).findIndex(x=>x.id===P.id);if(rk<0||rk>9){return}
  const [c,k,cd]=WKPRZ[rk];P.wkClaim=lw.wk;addCoins(c);P.keys=(P.keys||0)+k;P.cards=P.cards||{};const got=[];for(let i=0;i<cd;i++){const kk=i===0&&rk<3?rnd(SPECIAL):rnd(Object.keys(CARDS));P.cards[kk]=(P.cards[kk]||0)+1;got.push(kk)}bump('wkPrizes');save();
  boxFX({title:`🌍 خلصت الأسبوع اللي فات في المركز ${rk+1} على العالم!`,big:rk<3,items:[{ic:rk===0?'🥇':rk===1?'🥈':rk===2?'🥉':'🏅',t:'المركز '+(rk+1),n:'المركز '+(rk+1)},{ic:'🪙',t:'+'+c,n:c+' عملة'},{ic:'🔑',t:'+'+k,n:k+' مفتاح'}].concat(got.map(x=>({ic:CARDS[x][0],t:CARDS[x][1],n:'كارت '+CARDS[x][1]}))),btns:[['جامد!','y',()=>keep(board)]]})}
function worldBoard(){const mine=wkTrack(),left=Math.max(0,wkEndMs()-tnow()),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5);
  const tabs=bTabs();
  const list=WB&&WB.top?WB.top:null;
  show(`<h2 style="margin-bottom:12px">لوحة الترتيب</h2>${tabs}
  <div class="card wbh"><div class="row sp" style="flex-wrap:nowrap"><div><b>🌍 دوري الأسبوع</b><div class="small mute">كل اللاعبين حوالين العالم · بيخلص بعد ${dd} يوم و${hh} ساعة</div></div><div class="center"><b class="disp" style="font-size:26px">${mine}</b><div class="small mute">XP بتاعك</div></div></div>
   ${WB&&WB.me?`<p style="margin:8px 0 0">ترتيبك دلوقتي: <b>${WB.me}</b> من ${WB.n}</p>`:''}${WB&&!WB.me&&mine>0?`<p class="small mute" style="margin:8px 0 0">⏳ نقطك الأسبوع ده لسه بتتسجل على السيرفر، بتظهر خلال دقايق.</p>`:''}${P.cloudErr==='auth'?`<p class="small" style="margin:8px 0 0;color:var(--bad)">⚠ حسابك مش بيتسجل في الترتيب (مفتاح الحساب اتغيّر). هيتصلّح لوحده مع التحديث الجاي للسيرفر.</p>`:''}</div>
  ${list?(list.length?`<div class="card"><ol class="lb">${list.map(lbRow).join('')}</ol></div>`:'<div class="card center mute">لسه محدش لعب الأسبوع ده… ابدأ إنت وخد المركز الأول!</div>')
   :`<div class="card center mute">${CLOUD_URL?'⏳ بنجيب الترتيب…':'الترتيب العالمي مش متاح'}</div>`}
  <div class="card"><h3>🎁 جوايز آخر الأسبوع</h3><div class="wpz">${WKPRZ.slice(0,4).map((z,i)=>`<div><b>${['🥇 الأول','🥈 التاني','🥉 التالت','🏅 4 لـ10'][i]}</b><span>🪙 ${i===3?'500–800':z[0]} · 🔑 ${z[1]} · 🃏 ${z[2]}</span></div>`).join('')}</div><p class="small mute" style="margin:6px 0 0">💡 دوس على أي لاعب تشوف بياناته وتبعتله طلب صداقة. الجايزة بتوصلك أول ما تفتح اللعبة بعد ما الأسبوع يخلص. الترتيب بالـXP اللي بتكسبه في الأسبوع (من السبت للجمعة).</p></div>`,'board');
  if(!WB||Date.now()-WBat>120000){const sy=Date.now()-(P.syncAt||0)>60e3?(P.syncAt=0,cloudSync(true)):Promise.resolve();Promise.resolve(sy).catch(()=>{}).then(()=>wbFetch(true)).then(()=>{if(SCR==='board'&&BTAB==='g')keep(worldBoard)})}}
/* ====== حفظ التقدم في الشيت ====== */
async function cloudSync(force){if(!CLOUD_URL||!P.name||!P.id)return;const now=Date.now();if(!force&&P.syncAt&&now-P.syncAt<10*60e3)return;P.syncAt=now;const wxp=wkTrack(),L=lvl(P.xp);
  if(!P.scode){P.scode=String(100000+Math.floor(Math.random()*900000));save()}if(!P.tok){const a=new Uint8Array(24);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<24;i++)a[i]=Math.random()*256}P.tok=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');save()}
  const data=JSON.stringify(P);let j=null;try{j=await cloudCall({type:'progress',code:P.scode,tok:P.tok,tamper:P.tamper||0,id:P.id,name:P.name,avatar:P.photo?'':P.avatar,lv:L.n,xp:P.xp,coins:P.coins,wins:P.wins,games:P.games,chainBest:(P.st||{}).chainBest||0,ver:APPVER,wk:P.wk.id,wxp,pwk:P.wkPrev?P.wkPrev.id:0,pwxp:P.wkPrev?P.wkPrev.xp:0,st:P.st||{},data});P.cloudErr=j&&!j.ok?String(j.err||'x'):(j&&j.flag?'flag':'');if(P.cloudErr==='limit')P.cloudErr=''}catch(e){}if(j&&j.ok&&j.code&&String(j.code)!==String(P.scode)){P.scode=String(j.code);P.scodeNew=1;toast('🔑 الكود السري بتاعك اتغيّر، شوفه في النسخة الاحتياطية');if(SCR==='home')keep(home)}save()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cloudSync(true)});
setTimeout(()=>{cloudSync();wbFetch()},4000);
/* ====== النسخة الاحتياطية ====== */
async function sha(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))|0;return'x'+Math.abs(h).toString(16).padStart(24,'0')}}
async function cloudCall(obj){const r=await fetch(CLOUD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(obj)});return r.json()}
