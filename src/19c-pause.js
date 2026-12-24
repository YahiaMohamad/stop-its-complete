/* ====== ⏸ توقيف الجيم (أوفلاين وأونلاين) ======
   زرار ⏸ بيظهر في أي جيم شغال. لما توقّف: الساعة بتقف (شوف PZ و Date في أول الكود) وبتطلع صفحة «الجيم متوقف».
   أونلاين: صاحبك بيوصله «فلان وقّف الجيم» وساعته بتقف هو كمان، ولو غبت أكتر من 45 ثانية يقدر ينسحب من غير ما تتحسب عليه خسارة.
   اللي وقّف بس هو اللي يقدر يكمّل. لو الاتصال اتقطع وانت مستني، التوقيف بيتلغي لوحده. */
let PZWAIT=45;
function pzGame(){try{
  if(SCR==='play')return !!(G&&G.playing);
  if(SCR==='quick')return !!QQ;
  if(SCR==='wordle')return !!(WD&&WD.duel&&!WD.done);
  return['gxplay','pal','du','sb','mil'].includes(SCR)}catch(e){return false}}
const pzNet=()=>!!((NET.host&&NET.conns&&NET.conns.length&&!NET.inLobby)||(!NET.host&&NET.hostConn&&NET.hostConn.open));
function pzSend(m){try{if(NET.host)netAll(m);else netSend(m)}catch(e){}}
function pzBtn(){/* حارس: لو صفحة التوقيف اتشالت بأي طريقة والجيم لسه متوقف، كان الجيم بيتجمد من غير زرار. نرجّعها أو نكمّل */
  if(PZ.on&&!document.querySelector('.cover.pzc')){try{bugSend('🧊 تعليق','صفحة التوقيف اتشالت والجيم متوقف في '+SCR+' (اترجعت لوحدها)')}catch(e){}if(!pzGame()&&PZ.by==='me')pzStop();else{const d=document.createElement('div');d.className='cover pzc';document.body.appendChild(d);pzDraw()}}
  let b=$('#pzb');if(!b){b=document.createElement('button');b.id='pzb';b.type='button';b.setAttribute('aria-label','وقّف الجيم');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20"><rect x="6" y="5" width="4" height="14" rx="1.4" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.4" fill="currentColor"/></svg>';
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();pzMine()});document.body.appendChild(b)}
  const on=!PZ.on&&pzGame()&&!document.querySelector('.cover.askc');b.hidden=!on;
  if(on)pzPlace(b)}
/* مكان الزرار: تحت الهيدر، بس ميغطّيش أبدًا على عداد الوقت أو الحرف أو النقط أو أسماء اللاعبين. بنجرّب كذا مكان وناخد أول واحد فاضي */
const PZAVOID='.ladder>*,.mlad>*,.hearts,.lives,.clock,#qclk,[id$=clk],.tbar,.mini,.opps,.opp,.wddb,.wddr,.pts,.score,.timer,.tm,.hearts,.qq b,.chip,.sbh,.gxh,.duh,.qtop,.wdrow,.wdt,.aut,.aubid';
function pzPlace(b){try{const h=document.querySelector('header.top'),y=h?Math.max(0,h.getBoundingClientRect().bottom):0,W=innerWidth,S=38,rtl=getComputedStyle(document.documentElement).direction==='rtl';
  const S1=rtl?'left':'right',S2=rtl?'right':'left',cand=[{sd:'left',x:Math.round(W/2-S/2),t:Math.max(4,y-14)}];/* الأول: في نص حافة الهيدر */[y-6,y+6,y+18,y+30,y+50,y+70].forEach(t=>{for(let x=12;x<W/2-S;x+=8){cand.push({sd:S1,x,t:Math.max(4,t)});cand.push({sd:S2,x,t:Math.max(4,t)})}});
  const bad=[...document.querySelectorAll(PZAVOID+',button,input,b,h2,h3,.fbn')].filter(e=>e.offsetParent&&!b.contains(e)&&!e.matches('header .logo,header .chip-me')).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
  const hit=c=>{const L=c.sd==='left'?c.x:W-c.x-S,T=c.t;return bad.some(r=>!(r.right<L-2||r.left>L+S+2||r.bottom<T-2||r.top>T+S+2))};
  const c=cand.find(c=>!hit(c))||cand[0];b.style.insetInlineEnd='auto';b.style.left=c.sd==='left'?c.x+'px':'auto';b.style.right=c.sd==='right'?c.x+'px':'auto';b.style.top=c.t+'px'}catch(e){}}
setInterval(pzBtn,400);
function pzMine(){if(PZ.on||!pzGame())return;const net=pzNet();pzStart('me',P.name);if(net)pzSend({t:'pz',on:1,name:P.name})}
function pzStart(by,who){if(PZ.on)return;PZ.on=1;PZ.gone=0;PZ.t0=RNOW();PZ.by=by;PZ.who=who||'';PZ.net=pzNet();PZ.qd=0;try{document.activeElement&&document.activeElement.blur()}catch(e){}
  document.querySelectorAll('.cover.pzc').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover pzc';document.body.appendChild(d);pzDraw();
  clearInterval(PZ.iv);PZ.iv=setInterval(pzTick,500);try{navigator.vibrate&&navigator.vibrate(20)}catch(e){}pzBtn()}
function pzStop(msg){if(!PZ.on)return;PZ.off+=RNOW()-PZ.t0;PZ.on=0;clearInterval(PZ.iv);document.querySelectorAll('.cover.pzc').forEach(c=>c.remove());if(msg)toast(msg,1);
  /* نرجّع الكتابة للخانة اللي كنت فيها */setTimeout(()=>{const i=$('#qi')||document.querySelector('#f input:not([readonly])');if(i&&SCR!=='wordle')try{i.focus({preventScroll:true})}catch(e){}},80);pzBtn()}
const pzSec=()=>Math.floor((RNOW()-PZ.t0)/1000),pzClock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function pzDraw(){const d=document.querySelector('.cover.pzc');if(!d)return;const s=pzSec(),mine=PZ.by==='me',net=pzNet();
  d.innerHTML=`<div class="card pzcard"><div class="pzic">⏸</div><h3>${mine?'الجيم متوقف':esc(PZ.who||'خصمك')+' وقّف الجيم'}</h3>${mine&&PZ.gone?'<p class="pzgone">🚪 خصمك انسحب من الماتش وإنت موقّف</p>':''}
   <p class="small mute">${mine&&PZ.gone?'لما تدوس «كمّل» هتكمّل لوحدك من غير ما تستنى دوره.':mine?(net?'صاحبك شايف إن الجيم واقف ومستنيك. لو غبت أكتر من '+PZWAIT+' ثانية يقدر ينسحب.':'الوقت واقف، خد راحتك.'):'الوقت واقف عندك وعنده لحد ما يرجع.'}</p>
   <div class="pzt" id="pzt">${pzClock(s)}</div>
   ${mine?`<button class="btn y w" data-pz="go">▶ كمّل</button>`:s>=PZWAIT?`<button class="btn g w" data-pz="quit">🏳️ انسحب من الماتش</button><p class="small mute" style="margin:6px 0 0">مش هتتحسب عليك خسارة.</p>`:`<p class="small mute pzw" id="pzw">تقدر تنسحب بعد ${PZWAIT-s} ثانية لو مرجعش</p>`}</div>`;
  d.querySelector('.pzcard').insertAdjacentHTML('beforeend','<button type="button" class="pzbug" data-pz="bug">🐞 فيه مشكلة في الجيم؟ ابعتها</button>');
  d.onclick=e=>{const b=e.target.closest('[data-pz]');if(!b)return;if(b.dataset.pz==='bug'){d.style.visibility='hidden';bugReport().then(()=>{const c=document.querySelector('.cover.bugc');const back=()=>{d.style.visibility=''};if(!c)return back();new MutationObserver((m,o)=>{if(!c.isConnected){o.disconnect();back()}}).observe(document.body,{childList:true})});return}if(b.dataset.pz==='go'){if(pzNet())pzSend({t:'pz',on:0});pzStop('▶ كمّلنا')}
    else if(b.dataset.pz==='quit')ask('تنسحب من الماتش؟','الماتش هيخلص عندك ومش هتتحسب عليك خسارة.',pzQuit,'انسحب','استنى')}}
function pzTick(){if(!PZ.on)return clearInterval(PZ.iv);
  if(PZ.by==='me'&&!pzGame())return pzStop();
  /* نبض كل 3 ثواني وإحنا موقّفين: لو رسالة «كمّلنا» ضاعت عند صاحبك، جهازه بيكمّل لوحده بدل ما يفضل متجمد */
  if(PZ.by==='me'&&PZ.net&&pzNet()&&RNOW()-(PZ.hbs||0)>3000){PZ.hbs=RNOW();pzSend({t:'pz',on:1,name:P.name})}
  if(PZ.by==='opp'&&PZ.hb&&RNOW()-PZ.hb>11000)return pzStop('▶ '+(PZ.who||'خصمك')+' رجع، كمّلنا');
  /* خصمك قفل أو النت قطع: مفيش حد نستناه */
  if(PZ.by==='opp'&&!pzNet())return pzStop('🔌 الاتصال بخصمك اتقطع');
  if(PZ.by==='opp'&&!pzGame())return pzStop();
  /* خصمك خرج وإنت موقّف: الجيم يفضل واقف لحد ما ترجع وتدوس «كمّل» (قبل كده كان بيكمّل لوحده وإنت مش موجود) */
  if(PZ.by==='me'&&PZ.net&&!pzNet()){PZ.net=false;PZ.gone=1;pzDraw();return}
  const s=pzSec(),t=$('#pzt');if(t)t.textContent=pzClock(s);const w=$('#pzw'),q=s>=PZWAIT;if(PZ.by!=='me'&&(q!==!!PZ.qd||!t)){PZ.qd=q;pzDraw()}else if(w)w.textContent=`تقدر تنسحب بعد ${Math.max(0,PZWAIT-s)} ثانية لو مرجعش`}
/* الانسحاب: بنقفل الاتصال وبنرجع للرئيسية من غير ما نسجّل خسارة */
function pzQuit(){pzStop();try{stopTimers();sbDrop()}catch(e){}
  if(NET.host){try{netAll({t:'deny',why:'خصمك انسحب لأنك وقّفت الجيم وغبت'})}catch(e){}const cs=NET.conns||[];setTimeout(()=>cs.forEach(c=>{try{c.close()}catch(e){}}),300);NET.conns=[];NET.lobby=[];NET.inLobby=false;NET.host=false;NET.rm=null}
  else if(NET.hostConn){const hc=NET.hostConn;NET.hostConn=null;NET.inLobby=false;NET.rm=null;try{hc.send({t:'leave'})}catch(e){}setTimeout(()=>{try{hc.close()}catch(e){}},250)}
  try{if(G)G.playing=false}catch(e){}try{if(WD&&WD.duel){clearInterval(WD.ttm);WD.done=true;if(WDD)WDD.over=true}}catch(e){}try{QQ=null}catch(e){}
  home();setTimeout(()=>toast('🏳️ انسحبت من الماتش، ومتتحسبتش عليك خسارة'),200)}
/* رسالة التوقيف من الطرف التاني. المضيف بيبعتها لباقي اللاعيبة */
function pzNetMsg(d,conn){try{NET.rx=RNOW()}catch(e){}if(d&&d.t==='hb'){NET.hbAt=RNOW();return true}
  /* الجهاز التاني لقى تعليق: نبعت حالتنا إحنا كمان، عشان المشكلة ساعات بتبان عند واحد بس */
  if(d&&d.t==='dbg'){try{bugSend('🧊 تعليق عند الخصم',`خصمي (${NET.host?'الضيف':'المضيف'}) بلّغ: ${str(d.m||'',300)}\nحالتي: ${netState()}`)}catch(e){}return true}
  if(!d||d.t!=='pz')return false;
  if(NET.host&&conn)try{NET.conns.forEach(c=>{if(c!==conn)try{c.send(d)}catch(e){}})}catch(e){}
  if(+d.on){PZ.hb=RNOW();if(!PZ.on&&pzGame())pzStart('opp',str(d.name||'',18))}else if(PZ.on&&PZ.by==='opp')pzStop('▶ '+(PZ.who||'خصمك')+' رجع، كمّلنا');
  return true}

/* حالة الجيم في سطر (للبلاغات): مين المضيف، الشاشة، الساعة، وآخر رسالة وصلت إمتى */
function netState(){try{const ck=document.querySelector('#qclk,#clk,.clock,[id$=clk]');return `${NET.host?'مضيف':'ضيف'} · شاشة ${SCR} · ساعة ${ck?ck.textContent.trim():'-'} · آخر رسالة من ${NET.rx?Math.round((RNOW()-NET.rx)/1000)+'ث':'؟'} · PZ=${PZ.on?PZ.by:0} · QQ=${!!QQ} TIMER=${!!TIMER} GX=${typeof GX!=='undefined'&&!!GX}`}catch(e){return '?'}}
/* أونلاين: نبض كل 4 ثواني وقت الجيم. لو مفيش ولا رسالة من خصمك 15 ثانية والجيم مش متوقف = الاتصال علّق: نبلّغ من الجهازين ونقولك */
setInterval(()=>{try{if(!pzNet()||!pzGame()||document.hidden)return;pzSend({t:'hb'});if(PZ.on)return;
  /* بس لو الطرف التاني بيبعت نبض (نسخة جديدة وإنسان): المنافس العشوائي والنسخ القديمة مبيبعتوش نبض، فكان بيطلع «الاتصال بطيء» غلط */if(NET.hbAt&&RNOW()-NET.hbAt<60000&&NET.rx&&RNOW()-NET.rx>15000&&!NET.stuckSent){NET.stuckSent=1;const m=netState();bugSend('🧊 تعليق أونلاين',m);pzSend({t:'dbg',m});toast('📶 الاتصال بخصمك بطيء… استنى ثواني',1)}
  else if(NET.rx&&RNOW()-NET.rx<5000)NET.stuckSent=0}catch(e){}},4000);

/* الموبايل اتقفل أو خرجت من اللعبة وإنت في ماتش: الجيم بيتوقف لوحده (زي زرار التوقيف).
   قبل كده الساعة كانت بتفضل ماشية في الخلفية، والتايمرات كلها تخلص مرة واحدة لما ترجع، فاللعبة تهنج شوية والوقت يبان مخرّف. */
document.addEventListener('visibilitychange',()=>{try{if(document.hidden&&!PZ.on&&pzGame())pzMine()}catch(e){}});
