function duStart(g,how,ex){if(!DUG[g])return;stopTimers();duStop();const me={name:P.name,avatar:P.avatar,id:P.id,me:true};let players,meI=0;
  if(ex){players=ex.players;meI=ex.you}else if(how==='online'){const o=G0players()[1]||{name:'صاحبك',avatar:'🙂'};players=[me,{name:o.name,avatar:o.avatar,id:o.id,cid:o.cid,ph:o.ph||'',photo:o.photo||o.ph||''}];NET.inLobby=false;addRecent(NET.lobby.slice(0,1))}
  else{const n2=str(P.set.gxp2||'',16)||'صاحبك';players=[me,{name:n2,avatar:AVS[(AVS.indexOf(P.avatar)+5)%AVS.length]||'🙂',local:true}]}
  DU={g,local:how==='local',online:how==='online',host:ex?false:true,meI,players,sc:[0,0],used:new Set(),id:Date.now(),over:false,R:NET.rm?1+Math.floor(Math.random()*3):duRounds()};
  if(DU.host){if(g==='tug'){DU.phase='play';DU.qs=Array.from({length:60},()=>duQ(5));DU.pos=0;DU.cnt=[0,0];DU.end=Date.now()+DUT*1000;DU.qi=[0,0];DU.tp=0;DU.t0=Date.now();if(DU.local)DU.tdl=Date.now()+12000}else{DU.r=0;DU.phase='';}
    if(DU.online)duSend({t:'dustart',g,you:1,players:players.map(p=>({name:p.name,avatar:p.avatar,id:p.id,ph:p.me?myPhS():(p.ph||"")})),qs:DU.qs||null,id:DU.id});
    bump(g==='tug'?'tugGames':'aucGames');
    /* المزاد كمان محتاج العدّاد عند صاحب الغرفة: من غيره الوقت كان واقف عنده ومحدش بيخسر لما وقته يخلص */
    if(g==='auction'){duAuRound();duLoop()}else{duSync();duLoop()}}
  else{DU.qs=ex.qs;DU.qi=[0,0];DU.pos=0;DU.cnt=[0,0];DU.id=ex.id;DU.end=Date.now()+DUT*1000;DU.phase=g==='tug'?'play':'';duLoop();duDraw(true)}
  save()}
function duStop(){if(DU){DU.over=true;clearInterval(DU.iv);clearTimeout(DU.tm)}}
/* --- اللي بيتبعت للتاني (الحالة كلها) --- */
const duPub=()=>{const s={g:DU.g,R:DU.R,sc:DU.sc,r:DU.r,q:DU.q,bid:DU.bid,by:DU.by,turn:DU.turn,max:DU.max,phase:DU.phase,doer:DU.doer,words:DU.words,left:DU.dl?Math.max(0,DU.dl-Date.now()):0,res:DU.res,pos:DU.pos,cnt:DU.cnt,tleft:DU.end?Math.max(0,DU.end-Date.now()):0,id:DU.id};return s};
function duSync(){if(!DU)return;if(DU.online&&DU.host)duSend({t:'dust',s:duPub()});duDraw()}
function duApply(s){if(!DU||DU.host)return;if(s.g!==DU.g)return;const was=DU.phase+'|'+DU.r+'|'+DU.turn+'|'+DU.doer;
  const keepW=DU.phase==='do'&&s.phase==='do'&&(DU.words||[]).length>(s.words||[]).length?DU.words:null;
  (DU.g==='tug'?['sc','phase','res','pos','cnt']:['R','sc','r','q','bid','by','turn','max','phase','doer','words','res','pos','cnt']).forEach(k=>DU[k]=s[k]);if(keepW)DU.words=keepW;DU.dl=s.left?Date.now()+s.left:0;DU.end=s.tleft?Date.now()+s.tleft:DU.end;
  if(DU.phase!=='end')duDraw()}
/* --- الحركات: المضيف بينفذها، التاني بيبعتها --- */
function duAct(a,i){if(!DU||DU.over)return;if(i==null)i=DU.local?(DU.g==='auction'?(DU.phase==='do'?DU.doer:DU.turn):DU.tp):DU.meI;
  if(!DU.host){duSend({t:'duact',a,id:DU.id});if(DU.g==='tug'&&a.k==='pull'){DU.cnt[DU.meI]++}return}
  if(DU.g==='auction'){
    if(a.k==='bid'&&DU.phase==='bid'&&DU.turn===i){const n=+a.n;if(!(n>DU.bid&&n<=DU.max))return;DU.bid=n;DU.by=i;DU.turn=1-i;return duSync()}
    if(a.k==='pass'&&DU.phase==='bid'&&DU.turn===i&&DU.bid>0){DU.phase='do';DU.doer=DU.by;DU.words=[];DU.dl=Date.now()+(10+DU.bid*7)*1000;return duSync()}
    if(a.k==='word'&&DU.phase==='do'&&DU.doer===i){const w=str(a.w,30).trim();if(!w||auDup(DU.words,w,DU.q&&DU.q.c))return;DU.words.push(w);if(DU.words.length>=DU.bid)return duAuRes(true);return duSync()}
    if(a.k==='give'&&DU.phase==='do'&&DU.doer===i)return duAuRes(false)}
  else{if(DU.done)return;
    if(a.k==='pull'){const p=a.f?3:2;DU.pos+=i===0?p:-p;DU.cnt[i]++;if(DU.local){DU.tp=1-DU.tp;DU.qi[0]++;DU.tdl=Date.now()+12000}return Math.abs(DU.pos)>=10?duTgFin():duSync()}
    if(a.k==='skip'){DU.pos+=i===0?-1:1;if(DU.local){DU.tp=1-DU.tp;DU.qi[0]++;DU.tdl=Date.now()+12000}return Math.abs(DU.pos)>=10?duTgFin():duSync()}}}
/* --- 🔨 المزاد --- */
function duAuRound(){if(!DU||DU.over)return;if(DU.r>=DU.R)return duFin();DU.r++;const q=(Math.random()<.6&&auEasyQ(DU.used))||duQ(10);DU.q=q;const n=wordsFor(q.c,q.L).length;DU.max=AUMAX;/* دايمًا لحد 15 عشان محدش يعرف القاموس فيه كام كلمة */DU.bid=0;DU.by=-1;DU.turn=DU.r%2?0:1;DU.phase='bid';DU.words=[];DU.res=null;DU.dl=0;DU.doer=-1;duSync()}
function duAuRes(ok){if(DU.phase!=='do')return;const pts=DU.bid,w=ok?DU.doer:1-DU.doer;DU.sc[w]+=pts;DU.phase='res';DU.dl=0;DU.res={ok,doer:DU.doer,pts};duSync();clearTimeout(DU.tm);DU.tm=setTimeout(duAuRound,2600)}
/* --- 🪢 شد الحبل --- */
function duTgFin(){if(!DU||DU.done)return;DU.done=1;duFin()}
function duFin(){if(!DU||DU.phase==='end')return;DU.phase='end';const a=DU.g==='tug'?DU.pos:DU.sc[0]-DU.sc[1],w=a>0?0:a<0?1:-1;DU.res={w};duSync();duEnd(w)}
function duLoop(){clearInterval(DU.iv);DU.iv=setInterval(()=>{if(!DU||DU.over)return clearInterval(DU.iv);if(SCR!=='du')return;
  if(DU.online){const gone=DU.host?!NET.conns.some(c=>c.open):!(NET.hostConn&&NET.hostConn.open);if(gone&&DU.phase!=='end'){DU.phase='end';toast('📴 '+esc(DU.players[1-DU.meI].name)+' فصل');return duEnd(DU.meI)}}
  if(DU.host){if(DU.g==='auction'&&DU.phase==='do'&&DU.dl&&Date.now()>DU.dl)duAuRes(false);
    if(DU.g==='tug'&&!DU.done){if(Date.now()>=DU.end)return duTgFin();if(DU.local&&Date.now()>DU.tdl){DU.tp=1-DU.tp;DU.qi[0]++;DU.tdl=Date.now()+12000;toast('⏱ الوقت خلص، الدور على '+esc(DU.players[DU.tp].name));duDraw(true)}}}
  const t=$('#dut');if(t){const l=DU.g==='tug'?Math.max(0,Math.ceil(((DU.local?DU.tdl:DU.end)-Date.now())/1000)):Math.max(0,Math.ceil((DU.dl-Date.now())/1000));t.textContent=l}
  const tt=$('#dutt');if(tt&&DU.end)tt.textContent=Math.max(0,Math.ceil((DU.end-Date.now())/1000))},250)}
/* --- الرسم --- */
const duAv=i=>i===DU.meI?avHTML(P,"s"):avHTML(DU.players[i],"s");
const duHead=()=>{const m=DU.local?0:DU.meI,o=1-m,s=DU.g==='tug'?DU.cnt:DU.sc;
  return`<div class="pghd duhd"><span class="pgme">${duAv(m)}<b>${s[m]}</b></span><span class="pgvs">${DUG[DU.g].ic} ${DUG[DU.g].n}${DU.g==='auction'&&DU.r?` · جولة ${DU.r}/${DU.R}`:''}</span><span class="pgop"><b>${s[o]}</b>${duAv(o)}</span></div>`};
function duRope(){const m=DU.local?0:DU.meI,x=Math.max(-10,Math.min(10,m===0?DU.pos:-DU.pos)),o=1-m;
  return`<svg viewBox="0 0 300 90" class="tgsvg"><line x1="150" y1="8" x2="150" y2="82" stroke="currentColor" stroke-dasharray="4 4" opacity=".35"/><rect x="90" y="70" width="4" height="14" fill="#e11d48"/><rect x="206" y="70" width="4" height="14" fill="#16a34a"/>
  <g style="transform:translateX(${x*1.5}px);transition:transform .45s cubic-bezier(.3,1.5,.5,1)"><path d="M52 45Q150 ${48+Math.abs(x)} 248 45" stroke="#a16207" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52 45Q150 ${48+Math.abs(x)} 248 45" stroke="#fcd34d" stroke-width="2" stroke-dasharray="6 7" fill="none"/><circle cx="${150+x*4.5}" cy="${47+Math.abs(x)/2}" r="8" fill="#e11d48" stroke="#fff" stroke-width="2" style="transition:cx .45s"/>
  ${svgAv(DU.players[o].avatar,34,45,17,DU.players[o].photo)}${DU.local?svgAv(DU.players[0].avatar,266,45,17):svgAv(P.avatar,266,45,17,P.photo)}</g></svg>
  <div class="row sp small"><span>${DU.local?esc(DU.players[0].name):'ناحيتك'} ➡</span><b>⏱ <span id="dutt">${Math.max(0,Math.ceil((DU.end-Date.now())/1000))}</span></b><span>⬅ ${esc(DU.players[o].name)}</span></div>`}
function duDraw(full){if(!DU||DU.phase==='end')return;const k=[DU.phase,DU.r,DU.turn,DU.doer,DU.tp,DU.local?DU.qi&&DU.qi[0]:0].join('|');
  if(SCR!=='du'||full||!$('#duw')||k!==DU._k){DU._k=k;return duFull()}
  // تحديث جزئي من غير ما الكيبورد يقفل
  const h=$('.duhd');if(h)h.outerHTML=duHead();
  if(DU.g==='tug'){const r=$('#durope');if(r)r.innerHTML=duRope()}
  else{const w=$('#auw');if(w)w.innerHTML=(DU.words||[]).map(x=>`<span class="auwd ${DU.doer===DU.meI||DU.local?'me':''}">${esc(x)}</span>`).join('');const b=$('#dubid');if(b)b.innerHTML=duBidTxt()}}
const duBidTxt=()=>DU.bid?`آخر مزايدة: <b>${DU.bid}</b> ${DU.bid>2&&DU.bid<11?'كلمات':'كلمة'} ${duMine(DU.by)?'منك':'من '+esc(DU.players[DU.by].name)}`:'لسه محدش زايد';
function duFull(){const q=DU.q;let body='';
  if(DU.g==='auction'){
    if(!q)return show(`${duHead()}<p class="center mute" id="duw">⏳ بنجهّز…</p>`,'du');
    const qc=`<div class="card center auq"><span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b><div class="aubid" id="dubid">${duBidTxt()}</div></div>`;
    if(DU.phase==='bid'){body=qc+(duCan(DU.turn)?`${DU.local?`<p class="center"><b>🎯 دور ${esc(DU.players[DU.turn].name)}</b></p>`:''}<div class="aubtns">${Array.from({length:AUMAX},(_,i)=>i+1).filter(x=>x>DU.bid&&x<=DU.max).map(x=>`<button class="btn ${x===DU.bid+1?'y':'b'} sm" data-act="dubid" data-arg="${x}">${x}</button>`).join('')}</div>${DU.bid?`<button class="btn g w" data-act="dupass">✋ سيبهاله: ${DU.local?esc(DU.players[DU.by].name):'هو'} يقول ${DU.bid}</button>`:''}<p class="small mute center">زايد بعدد الكلمات اللي تقدر تكتبها (لحد ${DU.max}). اللي يرسى عليه المزاد لازم يقولهم كلهم، ولو وقع النقط تروح للتاني.</p>`:`<p class="center mute">⏳ ${esc(DU.players[DU.turn].name)} بيفكر يزايد ولا لأ…</p>`)}
    else if(DU.phase==='do'){body=qc.replace('<div class="aubid" id="dubid">'+duBidTxt()+'</div>',`<div class="aubid">${duMine(DU.doer)?'لازم تقول':esc(DU.players[DU.doer].name)+' لازم يقول'} <b>${DU.bid}</b> ${DU.bid>2?'كلمات':'كلمة'} · <span id="dut">${Math.max(0,Math.ceil((DU.dl-Date.now())/1000))}</span> ث</div>`)+`<div class="auwords" id="auw">${(DU.words||[]).map(x=>`<span class="auwd me">${esc(x)}</span>`).join('')}</div>`+
      (duCan(DU.doer)?`<form id="duf" class="row" style="flex-wrap:nowrap" autocomplete="off"><input type="text" id="dui" maxlength="30" style="flex:1" placeholder="${DU.local?esc(DU.players[DU.doer].name)+': ':''}كلمة بحرف ${showL(q.L)}…" enterkeyhint="send"><button class="btn y">✓</button></form><p class="small mute" id="dum"></p><button class="lnk" data-act="dugive">🏳 مش هقدر أكمّل</button>`:`<p class="center mute">✍️ ${esc(DU.players[DU.doer].name)} بيكتب…</p>`)}
    else if(DU.phase==='res'&&DU.res){const r=DU.res,who=r.ok?r.doer:1-r.doer;body=qc+`<div class="auwords" id="auw">${(DU.words||[]).map(x=>`<span class="auwd me">${esc(x)}</span>`).join('')}</div><div class="card center"><div style="font-size:40px">${r.ok?'✅':'💥'}</div><b>${r.ok?(duMine(r.doer)?`قلت ${r.pts} ${r.pts>2?'كلمات':'كلمة'} 👏`:`${esc(DU.players[r.doer].name)} قال ${r.pts} ${r.pts>2?'كلمات':'كلمة'}`):(duMine(r.doer)?`مقدرتش تكمّل ${r.pts}`:`${esc(DU.players[r.doer].name)} مقدرش يكمّل ${r.pts}`)}</b><p class="small mute" style="margin:4px 0 0">+${r.pts} ${r.pts>2?'نقط':'نقطة'} ${duTo(who)}</p></div>`}
    else body=`<p class="center mute">⏳</p>`}
  else{const me=DU.local?DU.tp:DU.meI,qq=DU.qs[DU.local?DU.qi[0]%DU.qs.length:DU.qi[me]%DU.qs.length]||{c:'animal',L:'ق'};DU.q=qq;
    body=`<div class="card tgbox" id="durope">${duRope()}</div>${DU.local?`<p class="center" style="margin:4px 0"><b>🎯 دور ${esc(DU.players[DU.tp].name)}</b> · <span id="dut">12</span> ث</p>`:''}
    <div class="card center auq" id="dutq"><span class="mini">${showL(qq.L)}</span><b>${esc(catOf(qq.c).name)}</b></div>
    <form id="duf" class="row" style="flex-wrap:nowrap" autocomplete="off"><input type="text" id="dui" maxlength="30" style="flex:1" placeholder="اكتب بسرعة!" enterkeyhint="send"><button class="btn y">شد!</button></form><div class="row" style="justify-content:space-between"><span class="small mute" id="dum">كل إجابة صح = شدّة، وأسرع من 4 ثواني = شدّة أقوى</span><button class="lnk" data-act="duskip">تخطّي ⟳</button></div>`}
  show(`${duHead()}<div id="duw">${body}</div><button class="lnk" data-act="duquit" style="margin-top:10px">🏳 انسحاب</button>`,'du');
  const f=$('#duf');if(!f)return;const i=$('#dui');if(i)setTimeout(()=>i.focus({preventScroll:true}),60);DU.t0=Date.now();
  f.addEventListener('submit',async e=>{e.preventDefault();if(!DU||DU.over)return;const inp=$('#dui'),w=inp.value.trim(),m=$('#dum');if(!w)return;
    const q=DU.g==='auction'?DU.q:DU.q;if(DU.g==='auction'){const dp=auDup(DU.words,w,q&&q.c);if(dp){if(m)m.textContent=key(dp)===key(w)?'قلتها قبل كده':`دي نفس «${dp}» اللي قلتها — هات نوع تاني`;return inp.select()}}
    const good=()=>{inp.value='';if(m)m.textContent='';if(DU.g==='auction'){duAct({k:'word',w});if(!DU.host){DU.words=(DU.words||[]).concat(w);duDraw()}}else{const fast=Date.now()-DU.t0<4000;duAct({k:'pull',f:fast});if(!DU.local){DU.qi[DU.meI]++;duNextQ()}}};
    const v=validate(q.c,w,q.L);if(v.s==='ok')return good();if(!starts(w,q.L)){if(m)m.textContent='✕ لازم تبدأ بحرف '+showL(q.L);return inp.select()}
    if(m)m.textContent='🔎 بندوّر عليها…';const id=DU.id,ok=await palWeb(q.c,w,q.L);if(!DU||DU.id!==id||DU.over)return;
    if(ok){try{shareWord(q.c,w,'web')}catch(x){}good();return}reportWord(q.c,w);inp.value='';if(!m)return;
    m.innerHTML='✕ مالقيناهاش <button type="button" class="lnk objb" id="duobj">✋ اعتراض</button>';const b=$('#duobj');if(!b)return;
    b.onclick=async()=>{b.disabled=true;b.textContent='⏳ مستنيين رد خصمك…';const me=DU.local?(DU.g==='auction'?DU.doer:DU.tp):DU.meI,did=DU.id;
      const j=await oppApprove({w,c:q.c,local:DU.local,who:DU.players[me].name,on:DU.players[1-me].name});if(!DU||DU.id!==did||DU.over)return;
      if(j){bump('objections');try{shareWord(q.c,w,'objection')}catch(x){}const mm=$('#dum');if(mm)mm.textContent=j==='to'?'⏱ خصمك مردش، فاتحسبتلك':'✅ خصمك وافق';
        if(DU.g==='auction'){if(DU.phase==='do'&&DU.q===q){duAct({k:'word',w});if(!DU.host){DU.words=(DU.words||[]).concat(w);duDraw()}}}else if(DU.q===q){duAct({k:'pull',f:false});if(!DU.local){DU.qi[DU.meI]++;duNextQ()}}}
      else{const mm=$('#dum');if(mm)mm.textContent='❌ خصمك قال متنفعش'}}})}
function duNextQ(){const me=DU.meI,qq=DU.qs[DU.qi[me]%DU.qs.length];DU.q=qq;DU.t0=Date.now();const b=$('#dutq');if(b)b.innerHTML=`<span class="mini">${showL(qq.L)}</span><b>${esc(catOf(qq.c).name)}</b>`;const i=$('#dui');if(i){i.value='';i.focus({preventScroll:true})}}
function duEnd(w){if(!DU)return;const D2=DU;duStop();const mine=D2.local?null:w===D2.meI,draw=w===-1;
  P.games++;let coins=0,xp=0;if(!D2.local){coins=mine?40:draw?20:10;xp=mine?45:draw?25:15;addCoins(coins);P.xp+=xp;if(mine)bump(D2.g==='tug'?'tugWins':'aucWins');
    if(NET.bt){bump('btGames');if(mine)bump('btWins')}if(NET.rm){bump('rmGames');if(mine)bump('rmWins')}
    if(D2.online){if(mine)P.wins++;const op=D2.players[1-D2.meI];matchRec(D2.g,mine?'win':draw?'draw':'loss',D2.sc[D2.meI],[op],[D2.sc[1-D2.meI]])}}
  save();drawMe();checkAch();
  const t=D2.local?(draw?'🤝 تعادل!':`🏆 ${esc(D2.players[w].name)} كسب!`):draw?'🤝 تعادل!':mine?'🏆 كسبت!':`😅 ${esc(D2.players[w].name)} كسب`;
  const sc=D2.g==='tug'?`${D2.cnt[0]} شدّة ضد ${D2.cnt[1]}`:`${D2.sc[0]} - ${D2.sc[1]}`;
  const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card center"><div style="font-size:52px">${draw?'🤝':D2.local||mine?'🏆':'😅'}</div><h3>${t}</h3><p class="mute small" style="margin:0">${DUG[D2.g].ic} ${DUG[D2.g].n} · ${sc}</p>${coins?`<p>🪙 +${coins} · ⭐ +${xp} XP</p>`:''}
   <div class="grid2">${D2.local?`<button class="btn y" data-x="again">🔁 تاني</button>`:`<button class="btn y" data-x="online">🌐 ماتش تاني</button>`}<button class="btn g" data-x="home">الرئيسية</button></div>${D2.local?'':`<div style="margin-top:10px;text-align:start">${postCard(D2.g==='tug'?'tug':D2.g==='auction'?'auction':'classic')}</div>`}</div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target.closest('[data-act]')){setTimeout(()=>d.remove(),0);return}const b=e.target.closest('[data-x]');if(!b)return;d.remove();if(b.dataset.x==='again')duStart(D2.g,'local');else if(b.dataset.x==='online')friendPick(D2.g);else home()});
  if(!draw&&(D2.local||mine))try{burst(d.querySelector('.card'),60,{r:200})}catch(e){}}
/* --- الشبكة --- */
function duNet(d){if(!d||!String(d.t||'').startsWith('du'))return false;
  if(d.t==='dustart'){if(!DUG[d.g])return true;duStart(d.g,'online',{you:+d.you||1,players:(d.players||[]).slice(0,2).map((p,j)=>({name:str(p.name,18),avatar:avOk(p.avatar)?p.avatar:'🙂',id:fidOk(p.id)?p.id:'',photo:j===(+d.you||1)?(P.photo||''):(phOk(p.ph)?p.ph:'')})),qs:Array.isArray(d.qs)?d.qs.slice(0,80).map(x=>({c:str(x.c,30),L:str(x.L,1)})).filter(x=>catOf(x.c)&&x.L):null,id:d.id});addRecent(DU.players.filter((p,i)=>i!==DU.meI));return true}
  if(!DU)return true;
  if(d.t==='dust'&&!DU.host&&d.s){duApply(d.s);if(d.s.phase==='end'&&d.s.res&&!DU.over){DU.phase='end';duEnd(d.s.res.w)}return true}
  if(d.t==='duquit'){if(!DU.over){toast('🏳 '+esc(DU.players[1-DU.meI].name)+' انسحب');DU.phase='end';duEnd(DU.meI)}return true}
  return true}
function duHostMsg(conn,d){if(!d||!String(d.t||'').startsWith('du'))return false;if(d.t==='duact'){if(DU&&DU.host&&DU.online)duAct(d.a||{},1);return true}return duNet(d)}
Object.assign(A,{
  dubid:n=>duAct({k:'bid',n:+n}),dupass:()=>duAct({k:'pass'}),dugive:()=>ask('هتستسلم؟','النقط هتروح للتاني.',()=>duAct({k:'give'})),
  duskip:()=>{if(!DU||DU.g!=='tug')return;duAct({k:'skip'});if(DU.online&&!DU.local){DU.qi[DU.meI]++;duNextQ()}else duDraw(true)},
  duquit:()=>ask('انسحاب؟',DU&&DU.local?'الماتش هيخلص.':'لو انسحبت صاحبك هيكسب.',()=>{if(!DU)return home();if(DU.online)duSend({t:'duquit'});duStop();DU=null;home()}),
  dulocal:g=>{if(!DUG[g])return;const d=document.createElement('div');d.className='cover askc';d.innerHTML=`<div class="card"><h3>📱 ${DUG[g].ic} ${DUG[g].n} على نفس الموبايل</h3><div class="mlab">اسم صاحبك</div><input type="text" id="dup2" maxlength="16" value="${esc(P.set.gxp2||'')}" placeholder="مثلًا: أحمد" autocomplete="off"><p class="small mute">${g==='tug'?'كل واحد ليه دور يجاوب فيه في 12 ثانية، وكل إجابة صح بتشد الحبل ناحيته.':'بتزايدوا بالدور، واللي يرسى عليه المزاد يكتب الكلمات.'}</p>${g==='auction'?duRChips():''}<div class="grid2"><button class="btn y" data-x="go">يلا</button><button class="btn g" data-x="x">إلغاء</button></div></div>`;
    document.body.appendChild(d);d.addEventListener('click',e=>{const c=e.target.closest('[data-dr]');if(c){P.set.duR=c.dataset.dr;save();d.querySelectorAll('[data-dr]').forEach(x=>x.classList.toggle('on',x===c));return}const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='go'){P.set.gxp2=str(($('#dup2')||{}).value||'',16).trim();save()}d.remove();if(b.dataset.x==='go')duStart(g,'local')})},
  duon:g=>{if(!DUG[g])return;if(g!=='auction')return friendPick(g);const d=document.createElement('div');d.className='cover askc';d.innerHTML=`<div class="card"><h3>🔨 مزاد الكلمات أونلاين</h3>${duRChips()}<p class="small mute">ضد منافس عشوائي عدد الجولات بيتختار عشوائي (من 1 لـ3).</p><div class="grid2"><button class="btn y" data-x="go">كمّل</button><button class="btn g" data-x="x">إلغاء</button></div></div>`;
    document.body.appendChild(d);d.addEventListener('click',e=>{const c=e.target.closest('[data-dr]');if(c){P.set.duR=c.dataset.dr;save();d.querySelectorAll('[data-dr]').forEach(x=>x.classList.toggle('on',x===c));return}const b=e.target.closest('[data-x]');if(!b)return;d.remove();if(b.dataset.x==='go')friendPick(g)})}});
function duRChips(){const v=String(P.set.duR||'r');return`<div class="mlab">عدد الجولات</div><div class="chips">${[['r','🎲 عشوائي'],['1','1'],['2','2'],['3','3'],['5','5']].map(([k,t])=>`<button type="button" class="chip ${v===k?'on':''}" data-dr="${k}">${t}</button>`).join('')}</div>`}

/* ====== ⚡ التحديث الحي (من غير APK) ======
   كل نسخة بتتحط على GitHub (فرع live): version.json + live.html (اللعبة كلها في ملف واحد).
   اللعبة بتشيك وبتنزّل بـ fetch عادي (من غير أي بلجن)، وبتخزن النسخة، وأول ما تتفتح تاني الكود اللي في أول الصفحة بيشغّلها.
   لو جزء الموبايل نفسه اتغير (البصمة NATIVEKEY مختلفة) بيبقى محتاج APK بالطريقة العادية. */
const NATIVEKEY='dev';
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const LIVE_SRC=['https://raw.githubusercontent.com/YahiaMohamad/stop-its-complete/live/','https://cdn.jsdelivr.net/gh/YahiaMohamad/stop-its-complete@live/'];
const luSafe=()=>!(G&&G.playing)&&!(NET&&(NET.hostConn||NET.conns&&NET.conns.length||NET.inLobby));
const lfetch=async(url,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url,{signal:c.signal,cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return r}finally{clearTimeout(t)}};
async function liveMeta(){const why=[];for(const b of LIVE_SRC){try{const j=await (await lfetch(b+'version.json?t='+Date.now(),10000)).json();if(j&&j.v)return Object.assign(j,{base:b})}catch(e){why.push(String(e&&e.message||e).slice(0,60))}}liveMeta.why=why.join(' | ');return null}
let LUBUSY=0;
async function liveCheck(force,dl){if(LUBUSY)return null;if(!navigator.onLine)return{st:'off'};const last=+(LS.g('sic_lu_at')||0);if(!force&&!dl&&Date.now()-last<20*60e3)return null;LUBUSY=1;LS.s('sic_lu_at',String(Date.now()));
  try{const m=await liveMeta();if(!m)return{st:'srv',why:liveMeta.why};const v=String(m.v).replace(/^v/,'');if(!verGt(v,APPVER))return{st:'ok'};
    if(m.nk!==NATIVEKEY||LS.g('sic_live_bad')===v)return{st:'apk',v};
    const cur=JSON.parse(LS.g('sic_live')||'null');if(cur&&cur.v===v&&(LS.g('sic_live_html')||'').length>5000)return{st:'live',v};
    if(!dl){if(!force&&LS.g('sic_lu_told')!==v){LS.s('sic_lu_told',v);toast('🌟 فيه تحديث جديد للعبة، حدّثها من ⚙️ الإعدادات وقت ما تحب')}return{st:'liveav',v}}
    let h='',why=[];for(const b of [m.base].concat(LIVE_SRC.filter(x=>x!==m.base))){try{h=await (await lfetch(b+'live.html?v='+encodeURIComponent(v),60000)).text();
        if(h.length<5000||(m.len&&h.length!==m.len))throw new Error('ملف ناقص');if(m.sha&&crypto&&crypto.subtle){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(h));const hx=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('');if(hx!==m.sha)throw new Error('الملف مش سليم')}break}
      catch(e){why.push(String(e&&e.message||e).slice(0,60));h=''}}
    if(!h)return{st:'dlerr',v,why:why.join(' | ')};
    LS.d('sic_live_html');if(!LS.s('sic_live_html',h)){LS.d('sic_frs_bk');if(!LS.s('sic_live_html',h))return{st:'dlerr',v,why:'مساحة التخزين مش كفاية'}}
    LS.s('sic_live',JSON.stringify({v,nk:m.nk}));LS.d('sic_live_try');LS.d('sic_live_bad');return{st:'live',v}}
  catch(e){return{st:'dlerr',why:String(e&&e.message||e).slice(0,100)}}finally{LUBUSY=0}}
async function luApply(){if(!luSafe())return toast('خلّص اللي بتعمله الأول');location.reload()}
async function liveGet(){UPD={st:'busy',dl:1};updDraw();const L=await liveCheck(true,true);
  UPD=L&&L.st==='live'?{st:'live',v:L.v}:L&&L.st==='apk'?{st:'new',v:L.v}:L&&L.st==='dlerr'?{st:'dlerr',v:L.v,why:L.why}:L&&L.st==='ok'?{st:'ok'}:{st:'srv',why:L&&L.why};updDraw();
  if(UPD.st==='live')toast('✅ التحديث نزل، اقفل اللعبة وافتحها عشان يشتغل');if(UPD.st==='dlerr')try{cloudPost({type:'feedback',kind:'⚠️ تحديث حي فشل',text:String(UPD.why||'').slice(0,900),name:P.name,id:P.id,scr:'settings',ver:APPVER,ua:navigator.userAgent.slice(0,120)})}catch(e){}}
function liveBoot(){if(window.__LIVE&&LS.g('sic_lu_shown')!==String(window.__LIVE)){LS.s('sic_lu_shown',String(window.__LIVE));setTimeout(()=>toast('✅ اللعبة اتحدّثت لآخر نسخة ('+APPVER+')'),2600)}
  setTimeout(()=>LS.s('sic_live_try','0'),2500);
  const bg=()=>liveCheck().then(L=>{if(L&&(L.st==='liveav'||L.st==='live'||L.st==='apk')&&['idle','ok','err','srv'].includes(UPD.st)){UPD={st:L.st==='apk'?'new':L.st,v:L.v};updDraw()}}).catch(()=>{});setTimeout(bg,5000);setInterval(bg,30*60e3)}
Object.assign(A,{liveapply:()=>luApply(),liveget:()=>liveGet()});
setTimeout(()=>{try{liveBoot()}catch(e){}},300);
/* ====== 📚 القاموس الحي ======
 * أي كلمة بتتقبل بالاعتراض أو البحث بتتبعت لمراجع آلي (بوت على GitHub كل ساعة: ذكاء اصطناعي + ويكيبيديا + ويكي بيانات + بحث في النت).
 * اللي بيتعتمد بيتنشر في extra.json، وكل الأجهزة بتسحبه لوحدها. والقاموس الكبير (big.json) بيتجمع من ويكي بيانات ويتخزن في الجهاز. */
const DX_SRC=['https://raw.githubusercontent.com/YahiaMohamad/stop-its-complete/dict/','https://cdn.jsdelivr.net/gh/YahiaMohamad/stop-its-complete@dict/'];
function botQ(c,w,how,note){try{const k=key(w);if(!k||k.length<2)return;P.bq=P.bq||[];if(!note&&P.bq.some(x=>x.c===c&&x.k===k&&!x.note))return;P.bq.push({c,k,w:String(w).trim().slice(0,40),how:String(how||'').slice(0,12),...(note?{note:String(note).slice(0,300)}:{})});P.bq=P.bq.slice(-200);save();setTimeout(botFlush,1500)}catch(e){}}
/* الكلمات والشروحات اللي متبعتتش (نت ضعيف أو فايربيز لسه مجهزش) بتتبعت تاني لوحدها */
setTimeout(()=>{try{botFlush()}catch(e){}},12000);setInterval(()=>{try{botFlush()}catch(e){}},8*60e3);addEventListener('online',()=>setTimeout(()=>{try{botFlush()}catch(e){}},3000));
let BQB=0;async function botFlush(){if(BQB||!navigator.onLine||!P.name)return;const q=(P.bq||[]).filter(x=>!x.s).slice(0,25);if(!q.length)return;BQB=1;
  try{for(const x of q){if(await fbSend('SC-WORDBOT',x.note?{kind:'appeal',c:x.c,w:x.w,note:x.note}:{kind:'word',c:x.c,w:x.w,how:x.how})){x.s=1;P.sentk=(P.sentk||[]).concat(x.c+'|'+x.k).slice(-500)}else break}P.bq=(P.bq||[]).filter(x=>!x.s);save()}catch(e){}BQB=0}
function idbOp(mode,fn){return new Promise((res,rej)=>{try{const o=indexedDB.open('sic',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');o.onerror=()=>rej(o.error);o.onsuccess=()=>{const tx=o.result.transaction('kv',mode),st=tx.objectStore('kv'),r=fn(st);tx.oncomplete=()=>res(r&&r.result);tx.onerror=()=>rej(tx.error)}}catch(e){rej(e)}})}
const idbGet=k=>idbOp('readonly',s=>s.get(k)),idbSet=(k,v)=>idbOp('readwrite',s=>s.put(v,k));
/* 📬 قرارات اعتراضاتك: لما بوت القاموس يقرر في كلمة إنت اعترضت عليها، بيجيلك إشعار، واللي اتقبلت بتتحط في دفترك */
async function objWatch(){try{const mine=(P.myObj||[]).filter(x=>!x.done);if(!mine.length)return;const lg=await dxFetch('log.json',15000);if(!Array.isArray(lg))return;let ok=[],no=[];
  for(const x of mine){const e=lg.find(r=>r&&key(r.w||'')===x.k&&(!r.c||catOf(r.c).d===x.d||r.c===x.c));if(!e||!/✅|❌|🗑/.test(e.v||''))continue;x.done=1;if(/✅/.test(e.v)){ok.push(x.w);nbAdd(x.w,x.c,'', 'appeal')}else no.push(x.w)}
  if(ok.length||no.length){save();if(ok.length)toast(`📬 اعتراضك اتقبل: ${ok.slice(0,3).map(w=>'«'+w+'»').join('، ')}${ok.length>3?' و'+(ok.length-3)+' كمان':''} — اتضافت للقاموس ولدفترك`);if(no.length)toast(`📬 اتراجعت ومتقبلتش: ${no.slice(0,3).map(w=>'«'+w+'»').join('، ')}`)}}catch(e){}}
setTimeout(objWatch,9000);setInterval(objWatch,15*60e3);
async function dxFetch(f,ms){for(const b of DX_SRC){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);const r=await fetch(b+f+'?t='+Math.floor(Date.now()/9e5),{signal:c.signal,cache:'no-store'});clearTimeout(t);if(r.ok)return await r.json()}catch(e){}}return null}
let DXN={live:0,big:0};
async function dictBoot(){try{const x=JSON.parse(localStorage.getItem('sic_dx')||'null');if(x&&x.words)for(const d in x.words)DXN.live+=idxAdd(d,x.words[d])}catch(e){}
  try{const b=await idbGet('big');if(b&&b.words)for(const d in b.words)DXN.big+=idxAdd(d,String(b.words[d]).split('،'))}catch(e){}
  try{const b=await idbGet('ai');if(b&&b.words)for(const d in b.words)DXN.big+=idxAdd(d,b.words[d])}catch(e){}
  setTimeout(()=>{dictSync();botFlush()},9000);setInterval(dictSync,30*6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(window.__dxAt||0)>10*6e4)dictSync()});addEventListener('online',()=>{botFlush();dictSync()})}
let DXB=0;async function dictSync(){if(DXB||!navigator.onLine)return;DXB=1;window.__dxAt=Date.now();try{const m=await dxFetch('extra.json',15000);if(!m||!m.words)return;
  let old=null;try{old=JSON.parse(localStorage.getItem('sic_dx')||'null')}catch(e){}
  if(!old||old.v!==m.v){let n=0;const got=[];for(const d in m.words){const have=new Set((old&&old.words&&old.words[d])||[]),nw=(m.words[d]||[]).filter(w=>!have.has(w));n+=idxAdd(d,nw);if(old)nw.forEach(w=>got.push({d,w,at:Date.now()}))}if(got.length){P.dxl=got.concat(P.dxl||[]).slice(0,400);save()}
    try{localStorage.setItem('sic_dx',JSON.stringify({v:m.v,words:m.words}))}catch(e){}DXN.live+=n;if(n&&old)toast(`📚 اتضاف ${n} كلمة جديدة للقاموس — تلاقيها في الدفتر ← «🤖 المراجع الآلي»`)}
  if(m.big&&m.big!==localStorage.getItem('sic_bigv')){const b=await dxFetch('big.json',90000);if(b&&b.words){try{await idbSet('big',{v:m.big,words:b.words})}catch(e){}localStorage.setItem('sic_bigv',m.big);let n=0;for(const d in b.words)n+=idxAdd(d,String(b.words[d]).split('،'));DXN.big=n}}
  if(m.ai&&m.ai!==localStorage.getItem('sic_aiv')){const b=await dxFetch('ai.json',60000);if(b&&b.words){try{await idbSet('ai',{v:m.ai,words:b.words})}catch(e){}localStorage.setItem('sic_aiv',m.ai);for(const d in b.words)DXN.big+=idxAdd(d,b.words[d])}}
 }catch(e){}finally{DXB=0}}
setTimeout(()=>{try{dictBoot()}catch(e){}},600);

/* ====== 👹 وحش الأسبوع ======
   كل أسبوع وحش جديد شكله مختلف. كل XP بتكسبه في أي لعبة = ضربة فيه.
   لوحدك: صحته على قدك. في عشيرة: صحته بتكبر على قد عدد الأعضاء، وكل الأعضاء بيضربوا نفس الوحش. */
const BOSS_HP=2200;
function bossWk(){const d=new Date(tnow());const g=(d.getDay()+6)%7;const m=new Date(d.getFullYear(),d.getMonth(),d.getDate()-g);return m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0')+'-'+String(m.getDate()).padStart(2,'0')}
function bossEnd(){const [y,m,dd]=bossWk().split('-').map(Number);return new Date(y,m-1,dd+7).getTime()}
const bossHash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const bossRng=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const BOSSC=[['#8b1d1d','#2a0606','#ff3b3b','#ffd0c4'],['#166534','#031a0b','#b6ff3b','#d9ffc4'],['#4c1d95','#13042b','#e15bff','#ecd4ff'],['#0e5a80','#031421','#3be8ff','#c9f6ff'],['#8a3510','#200b02','#ffb020','#ffe2b0'],['#2b2b31','#08080a','#ff2d55','#e4e4e7'],['#1e1b5e','#05041a','#7cf7ff','#d4d2ff'],['#5c1037','#1a0310','#ff4fa3','#ffd1e6']];
const BOSSN1=['غول','عفريت','تنين','كابوس','وحش','شبح','حارس','ملك','سيد','مارد'],BOSSN2=['الحروف المحروقة','الخانات المنسية','الظلام','الكلمات الضايعة','الوقت المسروق','السكون','الحبر الأسود','العجلة المكسورة','الصدى','الجليد الأسود','البركان','المتاهة','العاصفة','الأتوبيس الأخير'];
function bossInfo(){const wk=bossWk(),cid=P.clan&&P.clan.id||'',r=bossRng(bossHash(wk+'|'+cid));const pick=a=>a[Math.floor(r()*a.length)];
  const ki=Math.floor(r()*BOSSN1.length);return{wk,seed:bossHash(wk+'|'+cid),kind:ki,name:BOSSN1[ki]+' '+pick(BOSSN2),pal:pick(BOSSC),body:Math.floor(r()*4),eyes:pick([2,2,3,4,4,6]),mouth:Math.floor(r()*3),horn:Math.floor(r()*4),extra:Math.floor(r()*3),scar:r()<.4}}
function bossSVG(b,dead){const [c1,c2,gl,lt]=b.pal,id='bs'+(b.seed%99999),B=`url(#${id}b)`,H=`url(#${id}h)`,K='#12040a',GD='#ffcf4a';const mir=s=>s+`<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
  const eye=(x,y,r,brow=1)=>{const s=x<100?1:x>100?-1:0;return dead?`<g stroke="${lt}" stroke-width="3" stroke-linecap="round"><path d="M${x-r*.6} ${y-r*.6}L${x+r*.6} ${y+r*.6}M${x+r*.6} ${y-r*.6}L${x-r*.6} ${y+r*.6}"/></g>`
    :`<ellipse cx="${x}" cy="${y}" rx="${r*1.15}" ry="${r*.95}" fill="${c2}"/><ellipse class="bsgl" cx="${x}" cy="${y+1}" rx="${r*.82}" ry="${r*.7}" fill="${gl}" filter="url(#${id}g)"/><ellipse cx="${x}" cy="${y+1}" rx="${r*.2}" ry="${r*.6}" fill="#000"/><circle cx="${x-r*.3}" cy="${y-r*.25}" r="${r*.16}" fill="#fff" opacity=".85"/>`+
     (brow?`<path d="M${x-r*1.3} ${y-r*1.05+(s>0?-r*.35:s<0?r*.25:0)}L${x+r*1.3} ${y-r*1.05+(s>0?r*.25:s<0?-r*.35:0)}" stroke="${c2}" stroke-width="${Math.max(3,r*.45)}" stroke-linecap="round"/>`:'')};
  const teeth=(x0,x1,y,h,up,n0)=>{let s='';const n=n0||Math.max(4,Math.round((x1-x0)/9));for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,bb=x0+(x1-x0)*(k+1)/n,m=(a+bb)/2;s+=`<path d="M${a.toFixed(1)} ${y}L${m.toFixed(1)} ${up?y-h:y+h}L${bb.toFixed(1)} ${y}Z" fill="${lt}"/>`}return s};
  const claws=(x,y,dx)=>[0,1,2].map(k=>`<path d="M${x+k*7*dx} ${y}q${2*dx} 7 ${-1*dx} 11q${3*dx} -3 ${5*dx} -11Z" fill="${lt}"/>`).join('');
  const fur=(cx,cy,rx,ry,n,a)=>{let p='';for(let k=0;k<n*2;k++){const t=k/(n*2)*Math.PI*2,R=k%2?1:1+a/Math.min(rx,ry);p+=(k?'L':'M')+(cx+Math.cos(t)*rx*R).toFixed(1)+' '+(cy+Math.sin(t)*ry*R).toFixed(1)}return p+'Z'};
  const sh=(d,o=.22)=>`<path d="${d}" fill="#000" opacity="${o}"/>`,hl=(cx,cy,rx,ry,o=.16)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}"/>`;
  const wing=`<path d="M70 104C46 62 14 50 2 58C14 66 16 80 10 92C24 88 28 100 24 112C36 106 44 114 44 126Z" fill="${c2}" stroke="${c1}" stroke-width="2"/><path d="M70 104L6 62M60 110L14 94M54 118L28 112" stroke="${c1}" stroke-width="2.5" opacity=".8"/>`;
  const S=[
  // 0 غول: ضخم محني ودراعات طويلة
  ()=>mir(`<path d="M70 150L62 186L88 186L90 156Z" fill="${c2}"/>${claws(64,184,1)}`)+mir(`<path d="M46 94C20 108 12 146 18 178L36 178C34 150 42 126 60 112Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${claws(18,176,1)}`)+
   `<path d="M100 58C142 56 170 86 168 124C166 158 140 170 100 170C60 170 34 158 32 124C30 86 58 56 100 58Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${sh('M100 140C130 140 158 150 162 132C160 160 136 170 100 170C64 170 40 160 38 132C42 150 70 140 100 140Z')}${hl(78,86,22,12)}
   <path d="M58 70l6-14 8 12M128 68l8-12 6 14M90 60l10-12 10 12" fill="${c2}"/>
   <path d="M100 42C124 42 134 60 132 80C130 98 118 106 100 106C82 106 70 98 68 80C66 60 76 42 100 42Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${eye(87,74,7)}${eye(113,74,7)}
   <path d="M80 92Q100 102 120 92L117 99Q100 108 83 99Z" fill="${K}"/>${mir('<path d="M86 98L83 82L92 96Z" fill="'+lt+'"/>')}${b.scar?`<path d="M74 54L94 88" stroke="${lt}" stroke-width="3" opacity=".5" stroke-linecap="round"/>`:''}`,
  // 1 عفريت: جناحات وديل وضحكة
  ()=>mir(wing)+`<path d="M122 166C152 178 172 160 172 138" fill="none" stroke="${c1}" stroke-width="7" stroke-linecap="round"/><path d="M164 136L180 128L176 148Z" fill="${c1}" stroke="${c2}" stroke-width="2"/>`+
   mir(`<path d="M80 168L74 188L90 188L90 172Z" fill="${c2}"/>`)+`<path d="M100 108C124 108 138 128 136 152C134 174 120 184 100 184C80 184 66 174 64 152C62 128 76 108 100 108Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(100,150,20,16,.1)}
   ${mir(`<path d="M58 78L18 60L54 100Z" fill="${B}" stroke="${c2}" stroke-width="3"/><path d="M50 80L30 70L50 92Z" fill="${c2}" opacity=".5"/><path d="M80 46C72 30 76 16 88 10C86 24 90 34 94 44Z" fill="${H}"/>`)}
   <path d="M100 38C136 38 152 62 150 88C148 114 126 126 100 126C74 126 52 114 50 88C48 62 64 38 100 38Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(80,58,20,10)}${eye(82,80,12)}${eye(118,80,12)}
   <path d="M70 100Q100 128 130 100Q100 112 70 100Z" fill="${K}"/>${teeth(78,122,104,6,false,7)}`,
  // 2 تنين
  ()=>mir(wing)+`<path d="M68 122C62 160 78 188 100 188C122 188 138 160 132 122Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${[150,162,174].map(y=>`<path d="M${84+(y-150)*.2} ${y}Q100 ${y+6} ${116-(y-150)*.2} ${y}" stroke="${lt}" stroke-width="3" fill="none" opacity=".45"/>`).join('')}
   ${mir(`<path d="M68 50C50 34 44 14 50 0C58 16 66 28 82 40Z" fill="${H}"/><path d="M56 92L36 86L56 104Z M58 108L40 110L60 118Z" fill="${H}"/>`)}
   <path d="M100 30C132 30 148 52 148 76C148 94 142 104 134 112L130 140C120 152 80 152 70 140L66 112C58 104 52 94 52 76C52 52 68 30 100 30Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(80,50,20,10)}
   <path d="M92 32L100 18L108 32Z M94 50L100 40L106 50Z" fill="${H}"/>${eye(80,80,9)}${eye(120,80,9)}
   <ellipse cx="90" cy="126" rx="4" ry="3" fill="${K}"/><ellipse cx="110" cy="126" rx="4" ry="3" fill="${K}"/><path d="M76 138Q100 148 124 138" stroke="${K}" stroke-width="3" fill="none"/>${mir('<path d="M80 140L78 152L86 142Z" fill="'+lt+'"/>')}
   ${dead?'':`<path class="bsgl" d="M86 118C80 108 90 104 84 96M114 118C120 108 110 104 116 96" stroke="#cfd8dc" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`}`,
  // 3 كابوس: دخان وعيون كتير
  ()=>`<path d="M100 28C152 28 178 70 172 116C170 140 176 160 168 186C158 172 150 190 140 176C130 192 122 176 112 190C104 176 96 190 88 176C78 192 70 176 60 190C52 172 42 186 32 170C26 150 30 136 28 116C22 70 48 28 100 28Z" fill="${B}" stroke="${c2}" stroke-width="3"/>
   <path d="M100 52C136 52 152 80 148 112C146 132 128 146 100 146C72 146 54 132 52 112C48 80 64 52 100 52Z" fill="${c2}" opacity=".55"/>${dead?'':[[30,60,2],[168,70,2.5],[20,120,1.6],[178,130,2],[60,30,1.6]].map(([x,y,r])=>`<circle class="bsgl" cx="${x}" cy="${y}" r="${r}" fill="${gl}" filter="url(#${id}g)"/>`).join('')}
   ${[[70,84,9],[100,72,11],[130,84,9],[80,108,7],[120,108,7],[100,96,6]].map(([x,y,r])=>eye(x,y,r,0)).join('')}
   <path d="M60 128L70 120L80 130L90 120L100 130L110 120L120 130L130 120L140 128L130 142L120 136L110 144L100 136L90 144L80 136L70 142Z" fill="${K}" stroke="${lt}" stroke-width="2"/>`,
  // 4 وحش: فرو وقرون كبش
  ()=>mir(`<path d="${fur(40,130,20,30,8,6)}" fill="${B}" stroke="${c2}" stroke-width="2"/>${claws(26,156,1)}<path d="M76 176L70 190L94 190L92 176Z" fill="${c2}"/>`)+
   `<path d="${fur(100,124,64,62,26,8)}" fill="${B}" stroke="${c2}" stroke-width="3"/>${sh('M44 140C70 176 130 176 156 140C150 170 128 184 100 184C72 184 50 170 44 140Z',.25)}
   ${mir(`<path d="M68 62C40 48 28 74 42 88C50 96 62 88 58 78" stroke="${H}" stroke-width="11" fill="none" stroke-linecap="round"/>`)}
   <ellipse cx="100" cy="104" rx="40" ry="34" fill="${lt}" opacity=".22"/>${eye(84,94,8)}${eye(116,94,8)}<path d="M94 106L100 112L106 106Z" fill="${K}"/>
   <ellipse cx="100" cy="128" rx="24" ry="${dead?4:12}" fill="${K}"/>${dead?'':teeth(80,120,118,7,false,6)+mir('<path d="M80 122L84 142L90 124Z" fill="'+lt+'"/>')}`,
  // 5 شبح: عباية وغطا راس وسلاسل
  ()=>`<path d="M100 22C142 22 162 60 162 100C164 140 172 170 184 190C168 182 156 194 142 184C130 196 118 184 104 194C90 184 78 196 66 184C52 194 40 182 18 190C30 170 38 140 38 100C40 60 58 22 100 22Z" fill="${B}" stroke="${c2}" stroke-width="3"/>
   ${sh('M100 22C70 22 52 50 48 86C60 60 80 46 100 46C120 46 140 60 152 86C148 50 130 22 100 22Z',.18)}<path d="M100 46C126 46 138 70 138 94C138 120 122 136 100 136C78 136 62 120 62 94C62 70 74 46 100 46Z" fill="#050208"/>
   ${eye(87,90,8,0)}${eye(113,90,8,0)}${dead?'':`<path d="M86 116Q100 124 114 116" stroke="${gl}" stroke-width="2" fill="none" opacity=".6"/>`}
   ${mir(`<g stroke="${lt}" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M44 142L30 154M44 142L28 146M44 142L34 160M44 142L40 162"/></g>`)}
   <g fill="none" stroke="#9e9e9e" stroke-width="3">${[50,66,82,98,114,130,146].map((x,k)=>`<ellipse cx="${x}" cy="${160+Math.sin(k)*3}" rx="7" ry="4.5"/>`).join('')}</g>`,
  // 6 حارس: جولم حجر وشقوق منورة
  ()=>mir(`<rect x="62" y="160" width="30" height="28" rx="6" fill="${c2}"/><circle cx="46" cy="96" r="24" fill="${B}" stroke="${c2}" stroke-width="3"/><rect x="18" y="112" width="34" height="56" rx="12" fill="${B}" stroke="${c2}" stroke-width="3"/><rect x="14" y="160" width="42" height="22" rx="9" fill="${c1}" stroke="${c2}" stroke-width="3"/><ellipse cx="40" cy="88" rx="10" ry="5" fill="#7cb342" opacity=".7"/>`)+
   `<rect x="48" y="86" width="104" height="82" rx="16" fill="${B}" stroke="${c2}" stroke-width="3"/><rect x="68" y="34" width="64" height="56" rx="12" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(86,46,14,6)}
   <g stroke="${gl}" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#${id}g)" class="bsgl"><path d="M64 98L76 112L70 128M140 100L128 116L136 136M76 150L88 158M74 40L82 50"/></g>
   <circle cx="100" cy="126" r="15" fill="${c2}"/><circle class="bsgl" cx="100" cy="126" r="10" fill="${gl}" filter="url(#${id}g)"/><path d="M100 118L106 126L100 134L94 126Z" fill="${c2}" opacity=".6"/>
   ${dead?eye(86,62,7)+eye(114,62,7):`<rect x="76" y="56" width="20" height="9" rx="3" fill="${gl}" filter="url(#${id}g)" class="bsgl"/><rect x="104" y="56" width="20" height="9" rx="3" fill="${gl}" filter="url(#${id}g)" class="bsgl"/>`}<rect x="84" y="76" width="32" height="5" rx="2" fill="${K}"/>`,
  // 7 ملك: أسد بتاج
  ()=>`<path d="M48 188C50 156 70 142 100 142C130 142 150 156 152 188Z" fill="${c2}"/><path d="M66 188L100 150L134 188Z" fill="${gl}" opacity=".35"/>
   <path d="${(()=>{let p='';for(let k=0;k<44;k++){const t=k/44*Math.PI*2,R=k%2?58:76;p+=(k?'L':'M')+(100+Math.cos(t)*R).toFixed(1)+' '+(100+Math.sin(t)*R*.95).toFixed(1)}return p+'Z'})()}" fill="${H}" stroke="${c2}" stroke-width="2"/>
   ${mir(`<circle cx="66" cy="70" r="12" fill="${B}" stroke="${c2}" stroke-width="3"/><circle cx="66" cy="70" r="6" fill="${c2}"/>`)}<ellipse cx="100" cy="104" rx="44" ry="42" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(84,82,16,8)}
   <ellipse cx="100" cy="126" rx="24" ry="16" fill="${lt}" opacity=".35"/><path d="M92 114L108 114L100 124Z" fill="${K}"/>${eye(84,98,8)}${eye(116,98,8)}
   <path d="M86 132Q100 ${dead?134:142} 114 132" stroke="${K}" stroke-width="3" fill="none"/>${dead?'':mir('<path d="M88 133L90 144L94 135Z" fill="'+lt+'"/>')}
   <path d="M66 56L70 24L84 42L100 14L116 42L130 24L134 56Z" fill="${GD}" stroke="#a0740b" stroke-width="2"/><circle cx="100" cy="40" r="5" fill="${gl}"/><circle cx="78" cy="48" r="3.5" fill="${gl}"/><circle cx="122" cy="48" r="3.5" fill="${gl}"/>`,
  // 8 سيد: أخطبوط عملاق
  ()=>[[-1,62,'M70 120C40 132 20 160 34 180C44 192 58 180 50 170'],[-1,0,'M80 128C66 150 62 176 76 188'],[1,0,'M120 128C134 150 138 176 124 188'],[1,0,'M130 120C160 132 180 160 166 180C156 192 142 180 150 170'],[0,0,'M92 130C88 156 96 176 92 192'],[0,0,'M108 130C112 156 104 176 108 192']].map(([,,d])=>`<path d="${d}" stroke="${c1}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c2}" stroke-width="15" fill="none" stroke-linecap="round" opacity=".25"/><path d="${d}" stroke="${lt}" stroke-width="4" fill="none" stroke-dasharray="1 8" stroke-linecap="round" opacity=".8"/>`).join('')+
   `<path d="M100 16C142 16 158 56 156 92C154 120 134 136 100 136C66 136 46 120 44 92C42 56 58 16 100 16Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(80,38,18,10)}
   ${[[70,50,5],[124,42,6],[136,70,4],[64,74,4],[100,34,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c2}" opacity=".45"/>`).join('')}
   <path d="M56 76Q100 92 144 76" stroke="${GD}" stroke-width="5" fill="none"/><circle cx="100" cy="85" r="5" fill="${gl}" stroke="${GD}" stroke-width="2"/>${eye(78,104,10)}${eye(122,104,10)}<path d="M94 122L100 132L106 122Z" fill="${K}"/>`,
  // 9 مارد: جني ضخم طالع من دخان
  ()=>`<path d="M78 142C60 162 96 170 80 184C72 194 106 198 118 188C100 182 128 170 112 156L122 142Z" fill="${c1}" opacity=".75"/><path d="M90 160C100 166 108 160 104 170" stroke="${lt}" stroke-width="2" fill="none" opacity=".4"/>
   <path d="M48 96C58 76 142 76 152 96L144 144C132 156 68 156 56 144Z" fill="${B}" stroke="${c2}" stroke-width="3"/><path d="M76 98Q88 108 100 100Q112 108 124 98" stroke="${c2}" stroke-width="2.5" fill="none" opacity=".6"/>
   ${mir(`<circle cx="48" cy="98" r="16" fill="${B}" stroke="${c2}" stroke-width="3"/>`)}<path d="M44 114C76 128 124 128 156 114L156 132C124 146 76 146 44 132Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${mir('<rect x="46" y="114" width="12" height="20" rx="3" fill="'+GD+'"/>')}
   ${mir(`<path d="M72 54L60 46L72 64Z" fill="${B}" stroke="${c2}" stroke-width="2"/><circle cx="66" cy="66" r="4" fill="none" stroke="${GD}" stroke-width="2.5"/>`)}<path d="M100 26C124 26 134 44 132 62C130 80 118 90 100 90C82 90 70 80 68 62C66 44 76 26 100 26Z" fill="${B}" stroke="${c2}" stroke-width="3"/>${hl(88,40,12,6)}
   <path d="M100 28C92 18 96 4 106 2C102 12 112 16 108 28Z" fill="${c2}"/><circle cx="102" cy="27" r="4" fill="${GD}"/>${eye(89,56,6)}${eye(111,56,6)}<path d="M92 68Q102 72 110 66" stroke="${K}" stroke-width="2.5" fill="none"/><path d="M84 76Q100 104 116 76Q100 84 84 76Z" fill="${c2}"/>`];
  const k=((b.kind!=null?b.kind:b.body)%S.length+S.length)%S.length;
  return`<svg viewBox="0 0 200 200" class="bsvg ${dead?'dead':''}" aria-hidden="true"><defs><radialGradient id="${id}b" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="${lt}" stop-opacity=".55"/><stop offset=".18" stop-color="${c1}"/><stop offset=".75" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
   <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="${id}g" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <ellipse cx="100" cy="193" rx="70" ry="7" fill="#000" opacity=".35"/><g class="bsbd">${S[k]()}</g></svg>`}
function bossMax(){const n=P.clan&&P.clan.members?Math.max(1,P.clan.members.length):1;return Math.round(BOSS_HP*(n<2?1:n*.85)/10)*10}
function bossState(){const wk=bossWk();if(!P.boss||P.boss.wk!==wk){const old=P.boss;P.boss={wk,d:0,cd:{},got:0,seen:0,cid:P.clan&&P.clan.id||''};if(old&&old.wk&&old.kill)P.boss.prev=1}
  if((P.clan&&P.clan.id||'')!==P.boss.cid){P.boss.cid=P.clan&&P.clan.id||'';P.boss.cd={};P.boss.got=0}const B=P.boss;
  const ids=P.clan?P.clan.members.map(m=>m.id).filter(id=>id!==P.id):[],other=ids.reduce((a,id)=>a+((B.cd[id]&&B.cd[id].wk===wk)?B.cd[id].d:0),0);
  const max=bossMax(),tot=Math.min(max,B.d+other);return{B,max,tot,left:Math.max(0,max-tot),dead:tot>=max,other}}
function bossDmg(n){n=Math.floor(+n||0);if(n<=0||!P.name)return;const s=bossState();if(s.dead)return;s.B.d+=n;const t=Date.now();
  if(P.clan&&(!s.B.sync||t-s.B.sync>15*60e3||bossState().dead)){s.B.sync=t;setTimeout(bossSync,50)}
  if(bossState().dead&&!s.B.got)setTimeout(()=>{toast('👹 الوحش وقع! خد جايزتك');if(SCR==='home')home();if(SCR==='boss')bossScreen()},900);
  else if(!s.B.tt||t-s.B.tt>90e3){s.B.tt=t;setTimeout(()=>toast(`👹 ضربت الوحش −${n}`),1600)}}
function bossSync(){if(!P.clan)return;const B=P.boss||{};P.clan.members.forEach(m=>{if(m.id!==P.id)clanSend(m.id,{kind:'clan_boss',cid:P.clan.id,wk:B.wk,d:B.d||0})})}
function bossMini(){const s=bossState(),b=bossInfo(),pct=Math.round(s.left/s.max*100),ready=s.dead&&!s.B.got;
  return`<button type="button" class="bossb ${ready?'rdy':''}" data-act="boss" style="--g:${b.pal[2]};--c1:${b.pal[0]};--c2:${b.pal[1]}"><span class="bbm">${bossSVG(b,s.dead)}</span><span class="bbt"><small>👹 وحش الأسبوع${P.clan?' · العشيرة':''}</small><b>${esc(b.name)}</b>
   ${ready?'<em>🎁 اتهزم! خد جايزتك</em>':s.dead?'<em>✅ اتهزم، استنى وحش الأسبوع الجاي</em>':`<span class="bbhp"><i style="width:${pct}%"></i></span><em>${s.left.toLocaleString('en')} ❤️ · باقي ${bossLeftTxt()}</em>`}</span></button>`}
