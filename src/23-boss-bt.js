function bossLeftTxt(){const ms=Math.max(0,bossEnd()-tnow()),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return d?`${d} يوم${h?' و'+h+' ساعة':''}`:h?h+' ساعة':'أقل من ساعة'}
function bossScreen(){const s=bossState(),b=bossInfo(),pct=Math.round(s.left/s.max*100),fresh=Math.max(0,s.B.d-(s.B.seen||0));s.B.seen=s.B.d;save();
  const mem=P.clan?[{id:P.id,name:P.name,d:s.B.d}].concat(P.clan.members.filter(m=>m.id!==P.id).map(m=>({id:m.id,name:m.name,d:(s.B.cd[m.id]&&s.B.cd[m.id].wk===s.B.wk)?s.B.cd[m.id].d:0}))).sort((x,y)=>y.d-x.d):null;
  show(`<div class="bossar" style="--g:${b.pal[2]};--c1:${b.pal[0]};--c2:${b.pal[1]}"><div class="bsfog"></div><small class="bstg">👹 وحش الأسبوع${P.clan?' · عشيرة '+esc(P.clan.name):''}</small><h2>${esc(b.name)}</h2>${b.title?`<small class="bsttl">${esc(b.title)}</small>`:""}
   <div class="bsst ${fresh&&!s.dead?'hit':''}">${bossSVG(b,s.dead)}${fresh&&!s.dead?`<b class="bsdmg">−${fresh.toLocaleString('en')}</b>`:''}</div>
   <div class="bshp"><i style="width:${pct}%"></i><span>${s.dead?'💀 اتهزم!':`❤️ ${s.left.toLocaleString('en')} / ${s.max.toLocaleString('en')}`}</span></div>
   <p class="bsin">${s.dead?'':`⏳ باقي ${bossLeftTxt()} · `}ضرباتك: <b>${s.B.d.toLocaleString('en')}</b></p></div>
  ${s.dead&&!s.B.got?`<button class="btn y w" data-act="bossclaim" style="margin:12px 0">🎁 خد جايزة الوحش</button>`:''}
  ${!s.dead?`<button class="btn y w" data-act="playhub" style="margin:12px 0">⚔️ اضربه دلوقتي</button>`:''}
  ${mem?`<div class="card"><h3 style="margin-bottom:8px">🛡 ضربات العشيرة</h3><ul class="lb">${mem.map(m=>`<li><b style="flex:1">${esc(m.name)}${m.id===P.id?' (إنت)':''}</b><span class="badge">${m.d.toLocaleString('en')}</span></li>`).join('')}</ul><p class="small mute" style="margin:6px 0 0">ضربات أصحابك بتوصل كل شوية لما يكونوا فاتحين اللعبة.</p></div>`
   :`<div class="card small"><b>🛡 عندك عشيرة؟</b> لو دخلت عشيرة الوحش بيبقى واحد للعشيرة كلها وصحته على قد عددكم، وكلكم تضربوه سوا. <button class="lnk" data-act="clan">العشيرة</button></div>`}
  <div class="card small"><b>إزاي بتضربه؟</b> كل XP بتكسبه في أي لعبة = ضربة في الوحش بنفس الرقم. لو هزمته قبل آخر يوم الأحد بتاخد ${bossPrizeTxt()}. كل أسبوع وحش جديد بشكل جديد. <button class="lnk" data-act="tut" data-arg="boss">🎬 الشرح</button></div>`,'boss')}
function bossPrize(){const n=P.clan&&P.clan.members?P.clan.members.length:1;return{c:Math.min(1400,700+(n-1)*100),k:2,cards:2}}
const bossPrizeTxt=()=>{const p=bossPrize();return`${p.c} عملة و${p.k} مفتاح و${p.cards} كارت قوة`};
function bossClaim(){const s=bossState();if(!s.dead||s.B.got)return;s.B.got=1;s.B.kill=1;const p=bossPrize();addCoins(p.c);P.keys=(P.keys||0)+p.k;P.cards=P.cards||{};const ks=Object.keys(CARDS),got=[];
  for(let i=0;i<p.cards;i++){const k=rnd(ks);P.cards[k]=(P.cards[k]||0)+1;got.push(CARDS[k][0]+' '+CARDS[k][1])}bump('bossKills');save();drawMe();
  const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card center"><div style="font-size:60px">🏆</div><h3>هزمت ${esc(bossInfo().name)}!</h3><p>🪙 +${p.c} · 🔑 +${p.k}</p><p class="small">${got.map(esc).join(' · ')}</p><button class="btn y w" data-x="1">تمام</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]')){d.remove();bossScreen()}});try{burst(d.querySelector('.card'),80,{r:220})}catch(e){}}
Object.assign(A,{boss:()=>bossScreen(),bossclaim:()=>bossClaim()});

/* ====== 👋 مكافأة الرجوع ====== */
function comebackCheck(){if(!P.name)return;const t=today(),last=P.lastSeen;P.lastSeen=t;if(!last||!(P.games>0)){save();return}
  const gap=Math.round((new Date(t+'T12:00:00')-new Date(last+'T12:00:00'))/864e5);if(gap<3){save();return}
  const tier=gap>=14?{c:700,x:5,k:2}:gap>=7?{c:400,x:5,k:1}:{c:200,x:3,k:0};addCoins(tier.c);P.keys=(P.keys||0)+tier.k;P.rxp=Math.max(P.rxp||0,tier.x);bump('comebacks');save();drawMe();
  const d=document.createElement('div');d.className='cover cbk';d.innerHTML=`<div class="card center"><div class="cbw">👋</div><h3>وحشتنا يا ${esc(P.name)}!</h3><p class="mute small" style="margin-top:0">غبت ${gap} يوم، وجهزنالك هدية رجوع</p>
   <div class="cbg"><span>🪙<b>+${tier.c}</b><small>عملة</small></span>${tier.k?`<span>🔑<b>+${tier.k}</b><small>مفتاح</small></span>`:''}<span>⚡<b>×2</b><small>XP لأول ${tier.x} ماتشات</small></span></div>
   <button class="btn y w" data-x="1">يلا نلعب</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});try{setTimeout(()=>burst(d.querySelector('.card'),70,{r:200}),200)}catch(e){}}

/* ====== 🎁 رابط الدعوة: كل واحد جديد ينزّل اللعبة من رابطك ويلعب أول ماتش = 500 عملة ليك ====== */
const refLink=()=>CLOUD_URL+'?inv='+encodeURIComponent(P.id||'');
const refMsg=()=>`تعالى العب معايا Stop! It's Complete 🛑✅ لعبة أتوبيس كومبليت على الموبايل.\nنزّلها من هنا: ${refLink()}`;
async function refFP(){let m='';try{const U=navigator.userAgentData;if(U&&U.getHighEntropyValues){const h=await U.getHighEntropyValues(['model','platformVersion']);if(h.model)m=h.model+'|'+String(h.platformVersion||'').split('.')[0]}}catch(e){}
  if(!m){const u=navigator.userAgent.match(/Android (\d+)[^;)]*;\s*(?:wv;\s*)?([^;)]+?)(?:\s+Build|\))/);if(u)m=u[2].trim()+'|'+u[1]}
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}return[m,screen.width+'x'+screen.height,Math.round((window.devicePixelRatio||1)*100),tz].join('~')}
function refCard(){const n=(P.refGot||[]).length;return`<div class="refc"><span class="rfi">🎁</span><div class="rft"><b>ادعي صاحبك وخد 500 عملة</b><small>كل واحد ينزّل اللعبة من رابطك ويلعب أول ماتش = 500 🪙 ليك${n?` · دعيت ${n}`:''}</small></div><button class="btn y sm" data-act="refshare">ابعت الرابط</button></div>`}
async function refShare(){const t=refMsg();try{const S=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Share;if(S){await S.share({title:"Stop! It's Complete",text:t,dialogTitle:'ادعي صاحبك'});return}}catch(e){}
  try{if(navigator.share){await navigator.share({text:t});return}}catch(e){}
  const d=document.createElement('div');d.className='cover askc';d.innerHTML=`<div class="card"><h3>🎁 رابط الدعوة بتاعك</h3><p class="small mute" style="margin:4px 0 8px">ابعته لصحابك، وكل واحد ينزّل اللعبة منه ويلعب أول ماتش تاخد 500 عملة.</p><textarea readonly style="min-height:90px">${esc(t)}</textarea>
   <div class="grid2" style="margin-top:10px"><a class="btn k" href="${esc(wa(t))}" target="_blank" rel="noopener">واتساب</a><button class="btn g" data-cp="1">📋 نسخ</button></div><button class="btn g w" data-x="1" style="margin-top:8px">قفل</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',async e=>{if(e.target===d||e.target.closest('[data-x]'))return d.remove();if(e.target.closest('[data-cp]')){try{await navigator.clipboard.writeText(t);toast('اتنسخ ✓')}catch(x){d.querySelector('textarea').select();document.execCommand('copy');toast('اتنسخ ✓')}}})}
async function refPrefill(){if(!CLOUD_URL||P.welcomed||P.refBy)return;try{const j=await cloudCall({type:'refmatch',fp:await refFP()});if(j&&j.ok&&j.ref){P.refHint=j.ref;const i=$('#rfc');if(i&&!i.value){i.value=j.ref;const h=$('#rfh');if(h)h.textContent=`🎁 ${j.name||'صاحبك'} هو اللي دعاك`}}}catch(e){}}
let REFBUSY=0;async function refTick(){if(REFBUSY||!CLOUD_URL||!P.refBy||P.refSent||!(P.games>0)||!navigator.onLine)return;REFBUSY=1;
  try{const j=await cloudCall({type:'refdone',id:P.id,ref:P.refBy,name:P.name,avatar:P.photo?'':P.avatar,fp:await refFP()});if(j&&(j.ok||j.err==='dup'||j.err==='bad')){P.refSent=1;save();if(j.ok)toast('🎁 صاحبك اللي دعاك هياخد 500 عملة، شكرًا إنك لعبت!')}}catch(e){}REFBUSY=0}
function onRefBonus(m){const id=String(m.id||'');if(!fidOk(id))return;P.refGot=P.refGot||[];if(P.refGot.includes(id))return;P.refGot.push(id);addCoins(500);bump('refs');save();drawMe();
  const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card center"><div style="font-size:56px">🎉</div><h3>${esc(str(m.name,18)||'صاحبك')} نزّل اللعبة من رابطك!</h3><p>ولعب أول ماتش، وده حقك: <b>🪙 +500</b></p><button class="btn y w" data-x="1">حلو!</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.remove()});try{burst(d.querySelector('.card'),70,{r:200})}catch(e){}}
Object.assign(A,{refshare:()=>refShare()});
setInterval(()=>{try{refTick()}catch(e){}},20000);setTimeout(()=>{try{refTick()}catch(e){}},6000);

/* ====== 📶 بلوتوث: العبوا وإنتو جنب بعض من غير نت ======
   المضيف بيفتح غرفة بلوتوث وصحابه (لحد 4) بيدخلوها. كل اتصال بيتعامل زي اتصال الأونلاين بالظبط،
   فكل الألعاب اللي ليها أونلاين بتشتغل على البلوتوث بنفس الشاشات والقواعد. */
const BTSVG=`<svg viewBox="0 0 24 24" class="btic" aria-hidden="true"><path d="M6.5 7.5l11 9-5.5 4.5V3l5.5 4.5-11 9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BTDUO=['xo','bingo','wd','auction','tug'];
const BT={L:{},found:{},lis:false,name:'',scanning:false};
const BTP=()=>{try{if(window.__fakeBT)return window.__fakeBT;const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.StopBT||null}catch(e){return null}};
const BTN=()=>Math.max(2,Math.min(5,+P.set.btn||2));
const btMax=()=>BTDUO.includes(P.set.omode)?2:BTN();
function btConn(id,name){const h={};const c={peer:'bt-'+id,btid:id,btname:name||'',open:true,metadata:{kind:'join'},reliable:true,
  on(t,f){(h[t]=h[t]||[]).push(f);return c},emit(t,x){(h[t]||[]).slice().forEach(f=>{try{f(x)}catch(e){console.error(e)}})},
  send(m){if(!c.open)return;let s;try{s=JSON.stringify(m)}catch(e){return}const p=BTP();if(p)p.send({id,data:s}).catch(()=>{})},
  close(){if(!c.open)return;c.open=false;delete BT.L[id];const p=BTP();if(p)p.close({id}).catch(()=>{});setTimeout(()=>c.emit('close'),0)}};
  BT.L[id]=c;return c}
function btListen(){const p=BTP();if(!p||BT.lis)return;BT.lis=true;
  p.addListener('btData',e=>{const c=BT.L[e.id];if(!c||!c.open)return;let d;try{d=JSON.parse(e.data)}catch(x){return}c.emit('data',d)});
  p.addListener('btClose',e=>{const c=BT.L[e.id];if(!c)return;delete BT.L[e.id];if(c.open){c.open=false;c.emit('close')}});
  p.addListener('btConn',e=>{const c=btConn(e.id,e.name);
    if(!NET.bt||!NET.host||!NET.inLobby||NET.conns.length+1>=btMax()){try{c.send({t:'deny',why:NET.inLobby?'الغرفة كملت':'اللعب بدأ خلاص'})}catch(x){}return setTimeout(()=>c.close(),700)}
    hostBind(c)});
  p.addListener('btFound',d=>{if(!d||!d.addr)return;BT.found[d.addr]=Object.assign(BT.found[d.addr]||{t:Date.now()},d,{host:!!(d.host||(BT.found[d.addr]||{}).host)});if(SCR==='btscan')btScanDraw()});
  p.addListener('btScanEnd',()=>{BT.scanning=false;if(SCR==='btscan')btScanDraw()})}
function btOff(){if(!NET.bt)return;NET.bt=false;const p=BTP();Object.values(BT.L).forEach(c=>{c.open=false});BT.L={};if(p)p.closeAll().catch(()=>{})}
async function btReady(){const p=BTP();if(!p){toast('البلوتوث شغال من تطبيق الأندرويد بس');return false}
  try{const s=await p.state();if(!s.supported){toast('الموبايل ده مفيهوش بلوتوث');return false}
    const pr=await p.perms();if(!pr.ok){toast('لازم توافق على إذن «الأجهزة القريبة» عشان البلوتوث يشتغل');return false}
    const en=await p.enable();if(!en.ok){toast('شغّل البلوتوث الأول');return false}btListen();return true}
  catch(e){toast('حدّث اللعبة لآخر نسخة عشان البلوتوث يشتغل');return false}}
function btScreen(kind){if(kind&&MODEN[kind]){P.set.omode=kind;save()}const k=MODEN[P.set.omode]?P.set.omode:'classic',duo=BTDUO.includes(k),sup=!!BTP();
  show(`<div class="bthero"><span class="btbig">${BTSVG}<i></i><i></i><i></i></span><div class="btht"><h2>بلوتوث</h2><small>العبوا وإنتو جنب بعض من غير نت، وكل واحد من موبايله</small></div></div>
  ${sup?'':`<div class="card btwarn"><b>📱 البلوتوث بيشتغل من تطبيق الأندرويد</b><small>نزّل آخر نسخة من التطبيق وافتحه على الموبايلات اللي هتلعبوا بيها.</small></div>`}
  <div class="card"><h3 style="margin-bottom:8px">هتلعبوا إيه؟</h3><div class="chips">${Object.entries(MODEN).map(([x,v])=>`<button class="chip ${k===x?'on':''}" data-act="btk" data-arg="${x}">${v}</button>`).join('')}</div></div>
  <div class="card"><h3 style="margin-bottom:8px">عدد اللاعبين</h3><div class="seg btseg">${[2,3,4,5].map(n=>`<button type="button" class="${(duo?2:BTN())===n?'on':''}" data-act="btnum" data-arg="${n}" ${duo&&n>2?'disabled':''}>${n}</button>`).join('')}</div>
   <p class="small mute" style="margin:8px 0 0">${duo?'اللعبة دي لاعبين بس، واحد قدام واحد.':'لحد 5 موبايلات جنب بعض: المضيف و4 صحاب.'}</p></div>
  <div class="btgo"><button type="button" class="btcta h" data-act="bthost" ${sup?'':'disabled'}><span class="bti">📡</span><b>اعمل غرفة</b><small>صحابك يدخلوا عندك</small></button>
   <button type="button" class="btcta j" data-act="btjoin" ${sup?'':'disabled'}><span class="bti">🔍</span><b>ادخل غرفة</b><small>دوّر على موبايل صاحبك</small></button></div>
  <div class="card btsteps"><h3 style="margin-bottom:6px">إزاي تلعبوا؟</h3><ol><li>كله يشغّل البلوتوث ويوافق على إذن «الأجهزة القريبة».</li><li>واحد يدوس «اعمل غرفة» ويوافق إن موبايله يظهر للباقي.</li><li>الباقي يدوسوا «ادخل غرفة» ويختاروا موبايله (عليه 🎮 فاتح غرفة).</li><li>المضيف يختار الإعدادات ويدوس «ابدأ».</li></ol>
   <button class="lnk" data-act="tut" data-arg="bt">🎬 الشرح التفاعلي</button></div>`,'bt')}
async function btHost(){if(!await btReady())return;const p=BTP();
  show(`<div class="card center btwait"><span class="btbig s">${BTSVG}<i></i><i></i><i></i></span><h2>بنجهّز الغرفة…</h2><p class="mute small">وافق إن موبايلك يظهر للأجهزة القريبة</p></div>`,'btwait');
  btOff();try{await p.discoverable({sec:300})}catch(e){}
  let r;try{r=await p.host()}catch(e){toast('معرفتش أفتح الغرفة، جرّب تاني');return btScreen()}
  NET.rm=null;NET.conns.forEach(c=>{try{c.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.hostConn=null;NET.bt=true;NET.host=true;NET.inLobby=true;BT.name=(r&&r.name)||'';lobby()}
function btLobby(){const s=P.set,k=MODEN[s.omode]?s.omode:'classic',mx=btMax(),n=NET.lobby.length+1,duo=BTDUO.includes(k);
  show(`<div class="bthero sm"><span class="btbig s">${BTSVG}<i></i><i></i><i></i></span><div class="btht"><h2>غرفة بلوتوث</h2><small>اسم موبايلك: <b>${esc(BT.name||'موبايلك')}</b></small></div></div>
  <div class="card"><p class="small mute" style="margin-top:0">صحابك يفتحوا اللعبة ← 📶 بلوتوث ← «ادخل غرفة» ويختاروا <b>«${esc(BT.name||'موبايلك')}»</b></p>
   <h3 style="margin-bottom:8px">اللاعبين (${n}/${mx})</h3><ul class="lb btlb"><li>${avHTML(P,'s')}<b style="flex:1">${esc(P.name)}</b><span class="badge">المضيف</span></li>${NET.lobby.slice(0,mx-1).map(p=>`<li><span class="av s">${avP(p)}</span><b style="flex:1">${esc(p.name)}</b><span class="btok">${BTSVG}</span></li>`).join('')}${Array.from({length:Math.max(0,mx-n)},()=>`<li class="btempty"><span class="av s">⏳</span><b style="flex:1">مستني لاعب…</b></li>`).join('')}</ul>
   ${duo&&NET.lobby.length>1?'<p class="small" style="color:var(--red)">اللعبة دي لاعبين بس، أول واحد دخل هو اللي هيلعب.</p>':''}</div>
  <div class="card small"><b>اللعبة:</b> ${MODEN[k]}${['classic','uniq'].includes(k)?` · ${s.catMode==='manual'?s.cats.length+' خانات مختارة':s.rcount+' خانات عشوائية'} · ${s.time==='auto'?'وقت تلقائي':s.time+' ث'} · ${s.rounds} جولات`:''} <button class="lnk" data-act="setup" data-arg="online">تعديل</button></div>
  <div class="grid2"><button class="btn y" data-act="hoststart" ${NET.lobby.length?'':'disabled'}>ابدأ</button><button class="btn g" data-act="leave">قفل الغرفة</button></div>`,'lobby')}
async function btJoin(){if(!await btReady())return;const p=BTP();BT.found={};BT.scanning=true;btScanDraw();
  try{const r=await p.scan();(r.paired||[]).forEach(d=>{if(d&&d.addr&&!BT.found[d.addr])BT.found[d.addr]=Object.assign({t:0},d)});if(r.ok===false)BT.scanning=false}catch(e){BT.scanning=false}
  if(SCR==='btscan')btScanDraw();clearTimeout(BT.st);BT.st=setTimeout(()=>{if(BT.scanning){BT.scanning=false;if(SCR==='btscan')btScanDraw()}},16000)}
function btScanDraw(){const L=Object.values(BT.found).sort((a,b)=>(b.host?1:0)-(a.host?1:0)||(b.t?1:0)-(a.t?1:0)||String(a.name).localeCompare(String(b.name)));
  const row=d=>`<button type="button" class="btdev ${d.host?'host':''}" data-act="btpick" data-arg="${esc(d.addr)}"><span class="btdi">${d.host?'🎮':'📱'}</span><span class="btdt"><b>${esc(d.name||d.addr)}</b><small>${d.host?'فاتح غرفة · دوس عشان تدخل':d.paired?'متوصّل بيه قبل كده':'قريب منك'}</small></span><i>‹</i></button>`;
  show(`<div class="bthero sm"><span class="btbig s ${BT.scanning?'':'idle'}">${BTSVG}<i></i><i></i><i></i></span><div class="btht"><h2>ادخل غرفة بلوتوث</h2><small>${BT.scanning?'بندوّر على الموبايلات اللي جنبك…':'اختار موبايل صاحبك'}</small></div></div>
  <div class="btlist">${L.length?L.map(row).join(''):`<div class="card center mute small">${BT.scanning?'لسه بندوّر… قرّب الموبايلات من بعض':'ملقيناش موبايلات. اتأكد إن صاحبك عامل غرفة وموبايله ظاهر.'}</div>`}</div>
  <p class="small mute">مش لاقي صاحبك؟ خليه يدوس «اعمل غرفة» ويوافق إن موبايله يظهر، وبعدين دوس «دوّر تاني».</p>
  <div class="grid2"><button class="btn b" data-act="btjoin" ${BT.scanning?'disabled':''}>🔄 دوّر تاني</button><button class="btn g" data-act="btback">رجوع</button></div>`,'btscan')}
async function btPick(addr){const p=BTP();if(!p||!addr)return;try{p.stopScan().catch(()=>{})}catch(e){}BT.scanning=false;const d=BT.found[addr]||{name:addr};
  show(`<div class="card center btwait"><span class="btbig s">${BTSVG}<i></i><i></i><i></i></span><h2>بنوصل بـ«${esc(d.name||addr)}»…</h2><p class="mute small">لو ظهرلك طلب ربط وافق عليه</p></div>`,'btwait');
  btOff();try{const r=await p.connect({addr});NET.rm=null;NET.conns.forEach(c=>{try{c.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.host=false;NET.inLobby=false;NET.bt=true;
    const c=btConn(r.id,r.name||d.name);clientBind(c)}
  catch(e){toast('معرفتش أوصل. اتأكد إن صاحبك فاتح غرفة بلوتوث وقريب منك');btScanDraw()}}
Object.assign(A,{btgo:()=>btScreen(),btk:k=>{if(!MODEN[k])return;P.set.omode=k;save();keep(()=>btScreen())},btnum:n=>{P.set.btn=Math.max(2,Math.min(5,+n||2));save();keep(()=>btScreen())},
  bthost:()=>btHost(),btjoin:()=>btJoin(),btpick:a=>btPick(a),btback:()=>{const p=BTP();if(p)p.stopScan().catch(()=>{});BT.scanning=false;btScreen()}});

/* ====== 🎲 منافس عشوائي أونلاين ======
   1) بيدوّر على لاعب حقيقي فاتح وبيدوّر في نفس اللحظة على نفس اللعبة (غرفة انتظار مشتركة على سيرفر PeerJS).
   2) لو ملقاش حد في وقت قصير بيجيب منافس من اللعبة بنفس شكل اللاعب الحقيقي بالظبط (اسم/أفاتار/مستوى/طريقة لعب مختلفة كل مرة)
      وبيتكلم مع اللعبة بنفس رسايل الأونلاين، فكل الشاشات والنتايج هي هي بتاعة الأونلاين. */
const RMM=['محمد','أحمد','محمود','مصطفى','عمرو','كريم','يوسف','عمر','علي','حسن','إسلام','خالد','طارق','شريف','مينا','مازن','زياد','سيف','أدهم','ياسين','حمزة','بلال','إياد','عبدالرحمن','مروان','هشام','وليد','رامي','تامر','أنس','معاذ','نادر','باسم','فادي','كيرلس','أمير','بيشوي','رضا','سامح','جمال','شادي','عادل','سليم','نوح','آسر','تيم','فارس'];
const RMF=['مريم','سارة','نور','هبة','ياسمين','منة','رنا','دينا','شيماء','آية','هاجر','فاطمة','رحمة','سلمى','ملك','جنى','حبيبة','روان','نادين','مي','ندى','بسنت','فرح','لجين','تسنيم','رقية','إسراء','مارينا','كارما','جودي','ليلى','هنا','تقى','ريم','أسيل'];
