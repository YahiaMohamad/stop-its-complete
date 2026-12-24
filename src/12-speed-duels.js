const SBN=10,DUELK=['speed','rescue','mix','one'];
function oneCat(){if(CHC&&NET.host&&(NET.conns||[]).length&&['one','oneb'].includes(P.set.omode)&&catOf(CHC)&&catOf(CHC).d)return CHC;const rec=(P.oneRec||[]);let best='animal',bn=0;for(let t=0;t<70;t++){const c=freshPick(dictCats(),wC);if(t<50&&rec.includes(c))continue;const n=LETTERS.filter(l=>!HARD.includes(l)&&wordsFor(c,l).length>=4).length;if(n>=SBN+2){best=c;break}if(n>bn){bn=n;best=c}}
  P.oneRec=[best].concat(rec.filter(x=>x!==best)).slice(0,10);return best}
function oneQ(){const c=SB.oc||'animal',ul=SB.ul||(SB.ul=new Set());for(const k of [4,2,1]){const ls=LETTERS.filter(l=>!ul.has(l)&&wordsFor(c,l).length>=k&&(k<4||!HARD.includes(l)));if(ls.length){const L=freshPick(ls,l=>wL(l)*wQ(c,l));ul.add(L);return{c,L}}}return{c,L:rnd(LETTERS)}}
const oneName=c=>'🏃 ماراثون «'+((catOf(c)||{}).name||'')+'»';
function sbQ(kind,prev){if(kind==='chain'&&prev){const L=lastLetter(prev);if(L){for(let t=0;t<30;t++){const c=freshPick(dictCats(),c=>wC(c)*wQ(c,L));if(wordsFor(c,L).length>=4)return{c,L}}}}
  if(kind==='mix'){for(let t=0;t<40;t++){const c=freshPick(dictCats(),wC),ls=LETTERS.filter(l=>wordsFor(c,l).length>=4&&(t>30||!qRecent(c,l)));if(ls.length)return{c,L:freshPick(ls,l=>wL(l)*wQ(c,l))}}}
  for(let t=0;t<40;t++){const c=freshPick(dictCats(),wC),ls=LETTERS.filter(l=>!HARD.includes(l)&&wordsFor(c,l).length>=6&&(t>30||!qRecent(c,l)));if(ls.length)return{c,L:freshPick(ls,l=>wL(l)*wQ(c,l))}}return{c:'animal',L:'س'}}
function uniqHub(){show(`<h2 style="margin-bottom:6px">🧠 دماغ تانية</h2><p class="small mute" style="margin-top:0">ضد الكمبيوتر، أو صحابك على نفس الموبايل، أو أونلاين.</p>
  <div class="card"><p class="small" style="margin:4px 0 10px">جيم عادي بس بقاعدة قاسية: لو اتنين كتبوا نفس الإجابة الاتنين ياخدوا <b>صفر</b>. لازم تفكر في حاجة محدش هيفكر فيها.</p>
   <div class="grid2"><button class="btn y" data-act="uniqgo" data-arg="bots">ضد الكمبيوتر</button><button class="btn b" data-act="uniqgo" data-arg="local">مع صحابك على نفس الموبايل</button></div><button class="frrm" style="margin:10px 0 0" data-act="rmgo" data-arg="uniq"><span style="font-size:22px">🎲</span><b>أونلاين ضد لاعب عشوائي</b><span class="rmlive"><i></i>أونلاين</span></button><div style="margin-top:10px">${frBtn('uniq')}</div></div>
`,'uniqhub')}
function arena(){show(`<h2 style="margin-bottom:6px">🏁 معركة السرعة</h2><p class="small mute" style="margin-top:0">ضد الكمبيوتر، أو ضد لاعب عشوائي، أو تحدّى صاحبك.</p>
  <div class="card"><h3>⚡ معركة السرعة</h3><p class="small" style="margin:4px 0 10px">${SBN} أسئلة، كل سؤال خانة وحرف، وأول واحد يكتب إجابة صح ياخد النقطة. لو غلطت تقدر تحاول تاني.</p>
   <div class="chips">${Object.entries(DIFF).map(([k,v])=>`<button class="chip ${P.set.diff===k?'on':''}" data-act="sbdiff" data-arg="${k}">${v[0]}</button>`).join('')}</div>
   <p class="small mute" style="margin:10px 0 6px">عدد اللاعبين:</p><div class="grid2">${[1,2,3,4].map(n=>`<button class="btn ${n===1?'y':'b'} sm" data-act="sbgo" data-arg="${n}|speed">${n+1} لاعبين</button>`).join('')}</div><button class="frrm" style="margin:10px 0 0" data-act="rmgo" data-arg="speed"><span style="font-size:22px">🎲</span><b>أونلاين ضد لاعب عشوائي</b><span class="rmlive"><i></i>أونلاين</span></button><div style="margin-top:10px">${frBtn('speed')}</div></div>`,'arena')}
function marathon(){show(`<h2 style="margin-bottom:6px">🏃 ماراثون الخانة</h2><p class="small mute" style="margin-top:0">لعبة جديدة: خانة واحدة بس… وحروف كتير ورا بعض.</p>
  <h3 style="margin:10px 0 4px">⚡ سؤال ورا سؤال (الأسرع ياخد النقطة)</h3><div class="card"><p class="small" style="margin:4px 0 10px">كل ماتش بنختار خانة مفاجأة (أسماك؟ ماركات؟ بلاد؟) وبعدين ${SBN} أسئلة، كل سؤال بحرف جديد في نفس الخانة. أول واحد يكتب إجابة صح ياخد النقطة.</p>
   <div class="chips">${Object.entries(DIFF).map(([k,v])=>`<button class="chip ${P.set.diff===k?'on':''}" data-act="onediff" data-arg="${k}">${v[0]}</button>`).join('')}</div>
   <p class="small mute" style="margin:10px 0 6px">ضد الكمبيوتر:</p><div class="grid2">${[1,2,3,4].map(n=>`<button class="btn ${n===1?'y':'b'} sm" data-act="sbgo" data-arg="${n}|one">${n+1} لاعبين</button>`).join('')}</div><button class="frrm" style="margin:10px 0 0" data-act="rmgo" data-arg="one"><span style="font-size:22px">🎲</span><b>أونلاين ضد لاعب عشوائي</b><span class="rmlive"><i></i>أونلاين</span></button><div style="margin-top:10px">${frBtn('one','تحدّى صاحبك في الماراثون (أونلاين / بلوتوث)')}</div></div>
  <h3 style="margin:16px 0 4px">📋 لوحة الماراثون</h3><div class="card"><p class="small" style="margin:4px 0 10px">زي الجيم العادي: ${ONEB} خانات من نفس النوع مرصوصين تحت بعض، كل واحدة بحرف مختلف. أول واحد يخلّصهم ويدوس «اتوبيس كومبليت» يوقّف الباقيين.</p>
   <div class="grid2"><button class="btn y sm" data-act="onebgo" data-arg="0">لوحدي</button>${[1,2,3].map(n=>`<button class="btn b sm" data-act="onebgo" data-arg="${n}">ضد ${n} كمبيوتر</button>`).join('')}</div><button class="btn g w sm" style="margin-top:8px" data-act="onebgo" data-arg="-1">👥 صحابي على نفس الموبايل</button>
   <button class="frrm" style="margin:10px 0 0" data-act="rmgo" data-arg="oneb"><span style="font-size:22px">🎲</span><b>أونلاين ضد لاعب عشوائي</b><span class="rmlive"><i></i>أونلاين</span></button><div style="margin-top:10px">${frBtn('oneb','تحدّى صاحبك في لوحة الماراثون')}</div></div>`,'marathon')}
function sbStart(online,ka){const kd=online?(DUELK.includes(P.set.omode)?P.set.omode:'speed'):(DUELK.includes(ka)?ka:'speed');SB={nt:!online&&kd==='rescue'&&!!P.set.rsnt,n:-1,total:kd==='rescue'?14:SBN,kind:kd,sc:(online&&NET.pendSc)||rnd(SCN).id,online,host:online?NET.host:true,scores:[],log:[],players:online?G0players():[{name:P.name,avatar:P.avatar,me:true}].concat(makeBots(+P.set.sbOpp||1,P.set.diff)),meI:0};
  SB.scores=SB.players.map(()=>0);if(kd==='one'&&(!online||NET.host))SB.oc=oneCat();if(!online||NET.host){if(online&&kd!=='one'){/* ثانيتين «استعد» قبل أول سؤال عشان وقته ميضيعش */show(`<div class="card center" style="margin-top:20px"><h2>${KIND_T[kd]||''}</h2><p class="sign pop" style="font-size:54px;margin:10px auto">⏳</p><p>استعد… أول سؤال جاي</p></div>`,'sb');SB.tm=setTimeout(sbNext,2400)}else sbNext()}}
const G0players=()=>[{name:P.name,avatar:P.avatar,photo:P.photo||'',id:P.id,me:true}].concat(NET.lobby.map(p=>({name:p.name,avatar:p.avatar,photo:p.photo||'',ph:p.ph||'',id:p.id,cid:p.cid})));
const oneSpl=c=>show(`<div class="card center" style="margin-top:24px"><div class="sign pop" style="font-size:64px">🏃</div><p class="mute" style="margin:6px 0 2px">الخانة بتاعة الماراثون ده</p><h2 style="font-size:28px">${esc((catOf(c)||{}).name||'')}</h2><p class="small mute">${SBN} حروف ورا بعض… أسرع واحد ياخد النقطة</p></div>`,'sb');
function sbNext(){clearTimeout(SB.tm);if(SB.kind==='one'&&SB.n===-1&&!SB.spl){SB.spl=1;if(!SB.oc)SB.oc=oneCat();oneSpl(SB.oc);if(SB.online)netAll({t:'sbspl',c:SB.oc});SB.tm=setTimeout(sbNext,2200);return}SB.n++;if(SB.n>=SB.total||SB.fin)return sbEnd();SB.used=SB.used||new Set();if(SB.kind==='one'&&!SB.oc)SB.oc=oneCat();let q=SB.kind==='one'?oneQ():sbQ(SB.kind,SB.prevW);SB.uc=SB.uc||new Set();for(let t=0;t<40&&SB.kind!=='one'&&(SB.used.has(q.c+'|'+q.L)||(SB.kind!=='chain'&&t<30&&SB.uc.has(q.c)));t++)q=sbQ(SB.kind,SB.prevW);SB.used.add(q.c+'|'+q.L);SB.uc.add(q.c);try{useMark(q.c,q.L)}catch(e){}SB.q=q;SB.win=null;SB.wrong={};
  if(SB.online)netAll({t:'sbq',n:SB.n,c:q.c,L:q.L});sbShow();SB.tm=SB.nt?0:setTimeout(()=>sbResolve(-1,''),20000);
  if(!SB.online)SB.players.forEach((p,i)=>{if(!p.bot)return;const know=Math.random()<p.acc;if(!know)return;const t=(1-p.acc)*14000+2500+Math.random()*5000;const ws=knownWords(q.c,q.L,p.acc);if(!ws.length)return;
    setTimeout(()=>{if(SB&&SB.n===q.n0&&SB.win==null)sbResolve(i,rnd(ws.slice(0,30)))},t)});SB.q.n0=SB.n}
const KIND_T={speed:'⚡ معركة السرعة',chain:'🔗 سلسلة الكلمات',rescue:'🆘 سباق الإنقاذ',mix:'🔀 منوّعات سريعة',one:'🏃 ماراثون الخانة'};
function sbHead(){const k=SB.kind||'speed';return k==='chain'?`🔗 سؤال ${SB.n+1} من ${SB.total} · الحرف هو آخر حرف من آخر كلمة اتقالت`:k==='rescue'?`🆘 أول واحد يوصل ${NEED} إجابات صح بينقذ نفسه · سؤال ${SB.n+1}`:k==='mix'?`🎲 سؤال ${SB.n+1} من ${SB.total} · خانة وحرف عشوائيين · أسرع واحد يكسب`:k==='one'?`${oneName(SB.q&&SB.q.c||SB.oc)} · سؤال ${SB.n+1} من ${SB.total} · نفس الخانة وحرف جديد كل سؤال`:`سؤال ${SB.n+1} من ${SB.total} · أول واحد يجاوب صح ياخد النقطة`}
function sbScene(){if(SB.kind!=='rescue')return'';const sc=SCN.find(x=>x.id===SB.sc)||SCN[0],opp=Math.max(0,...SB.scores.filter((x,i)=>i!==SB.meI)),mine=SB.scores[SB.meI]||0;
  return`<div class="card" style="padding:8px"><div class="scene"><svg viewBox="0 0 300 180" class="scn">${sc.f(Math.min(5,opp),'play')}</svg></div><div class="row sp" style="margin-top:6px"><span>إنقاذك: ${'🟢'.repeat(Math.min(mine,NEED))}${'⚪'.repeat(Math.max(0,NEED-mine))}</span><span class="small mute">الخطر بيقرب كل ما صاحبك يجاوب</span></div></div>`}
function sbShow(){if(!SB||!SB.q)return;const q=SB.q,canPlay=SB.win==null;
  show(`<div class="sbtop">${SB.players.map((p,i)=>`<span class="opp ${i===SB.meI?'meo':''} ${SB.online&&i!==SB.meI&&(p.left||NET.host&&!NET.conns.some(c=>c.open))?'gone':''}"><span class="av s">${i===SB.meI&&!SB.online?avP(P):avP(p)}</span>${esc(p.name)} <b>${SB.scores[i]}</b></span>`).join('')}</div>
  ${sbScene()}<div class="card center sbq"><span class="small mute">${sbHead()}</span><div class="row" style="justify-content:center;margin:10px 0"><span class="mini" style="width:74px;height:74px;font-size:52px">${showL(q.L)}</span><b style="font-size:26px">${esc(catOf(q.c).name)}</b></div>
   ${SB.nt?'<div class="small mute">⏱ من غير وقت</div>':'<div class="tbar"><i id="sbt" style="width:100%"></i></div>'}
   ${canPlay?`<form id="sbf" class="row" style="margin-top:12px;flex-wrap:nowrap" autocomplete="off"><input type="text" id="sbi" maxlength="30" style="flex:1" placeholder="بسرعة!"><button class="btn y">⚡</button></form><div id="sbm" class="small" style="margin-top:6px"></div>${SB.nt?'<button class="btn g sm w" style="margin-top:8px" data-act="sbskip">⏭ عدّي السؤال</button>':''}`:`<div class="sbwin">${SB.win>=0?`⚡ <b>${esc(SB.players[SB.win].name)}</b> خد النقطة بـ «${esc(SB.ww)}»`:'⏰ محدش جاوب'}</div>`}</div>
  <div class="small mute center">${SB.log.slice(-4).join(' · ')}</div>`,'sb');
  const t0=Date.now();TIMER=setInterval(()=>{const e=$('#sbt');if(e)e.style.width=Math.max(0,100-(Date.now()-t0)/200)+'%'},200);
  const f=$('#sbf');if(f){setTimeout(()=>{const x=$('#sbi');if(x)x.focus({preventScroll:true})},50);f.addEventListener('submit',e=>{e.preventDefault();const a=$('#sbi').value.trim();if(!a)return;
    if(SB.online&&!NET.host){netSend({t:'sba',n:SB.n,a});$('#sbm').textContent='اتبعتت…';$('#sbi').value='';return}
    sbTry(0,a)})}}
function sbTry(i,a){if(!SB||SB.win!=null)return;const q=SB.q,n=SB.n,v=validate(q.c,a,q.L);if(v.s==='ok')return sbResolve(i,a);
  const tell=(why,obj)=>{if(i===SB.meI){const m=$('#sbm');if(m){m.innerHTML=`<span class="st no">✕ «${esc(a)}» ${esc(why)}</span>${obj?` <button type="button" class="lnk objb" id="sbobj">✋ اعتراض</button>`:' جرّب تاني'}`;const b=$('#sbobj');if(b)b.onclick=()=>sbObj(a,n,b)}const x=$('#sbi');if(x){x.value='';x.focus({preventScroll:true})}}
    else if(SB.online){const c=NET.conns.find(cc=>cc.peer===SB.players[i].cid);try{c&&c.send({t:'sbno',n,why,obj:!!obj,a})}catch(e){}}};
  if(!(v.obj&&catOf(q.c).d)){tell(v.why||'غلط',false);return}
  // الكلمة مش في القاموس: ندوّر عليها بسرعة في النت، ولو ملقيناهاش صاحبها يقدر يعترض
  if(i===SB.meI){const m=$('#sbm');if(m)m.innerHTML=`<span class="st">🔎 «${esc(a)}»…</span>`}
  Promise.race([smartCheck(q.c,a,q.L),new Promise(r=>setTimeout(()=>r(null),6000))]).then(ok=>{if(!SB||SB.n!==n||SB.win!=null)return;if(ok){bump('webFinds');return sbResolve(i,a)}reportWord(q.c,a);tell('مش في القاموس',true)})}
async function sbObj(a,n,b){if(!SB||SB.n!==n||SB.win!=null)return;if(b){b.disabled=true;b.textContent='⏳'}const q=SB.q;bump('objections');try{shareWord(q.c,a,'objection')}catch(e){}
  if(!SB.online){toast('✅ حسبناهالك، وبعتناها تتراجع');return sbResolve(SB.meI,a)}
  const j=await oppApprove({w:a,c:q.c,local:false,who:P.name,on:'خصمك'});if(!SB||SB.n!==n||SB.win!=null)return;
  if(!j){toast('❌ خصمك قال متنفعش');const m=$('#sbm');if(m)m.textContent='جرّب كلمة تانية';return}
  toast(j==='to'?'⏱ خصمك مردش، فاتحسبتلك':'✅ خصمك وافق');if(SB.host)sbResolve(SB.meI,a);else netSend({t:'sbobj',n,a})}
function sbResolve(i,w){if(!SB||SB.win!=null)return;clearTimeout(SB.tm);SB.win=i;SB.ww=w;if(i>=0){SB.scores[i]++;if(i===SB.meI){P.correct=(P.correct||0)+1;bump('okAns')}SB.prevW=w;if(SB.kind==='rescue'&&SB.scores[i]>=NEED)SB.fin=true}SB.log.push(i>=0?`${SB.players[i].name}: ${w}`:'⏰');
  if(SB.online&&NET.host)netAll({t:'sbw',n:SB.n,i,w,scores:SB.scores});sbShow();if(!SB.online||NET.host)SB.tm=setTimeout(sbNext,1800)}
function sbEnd(){if(!SB||SB.ended)return;SB.ended=1;clearTimeout(SB.tm);if(SB.online&&NET.host)netAll({t:'sbend',scores:SB.scores});const me=SB.scores[SB.meI],top=Math.max(...SB.scores),won=me===top&&SB.scores.filter(x=>x===top).length===1;
  markPlayed();if(won){P.wins++;if(!SB.online)bump('botWins');boxWin(!SB.online||!!NET.rm);P.streak++;P.best=Math.max(P.best,P.streak);bump('sbWins')}else if(me<top){P.losses++;P.streak=0}P.games++;bump('sbGames');if(SB.kind==='rescue'){bump('rescueGames');if(won)bump('rescues')}if(SB.kind==='mix')bump('mixGames');if(SB.online&&NET.rm){bump('rmGames');if(won)bump('rmWins')}addCoins(me*5+(won?20:0));P.xp+=me*10+(won?50:10);
  P.history.unshift({d:today(),m:SB.kind||'speed',o:won?'win':me<top?'loss':'draw',s:me,vs:SB.players.filter((p,i)=>i!==SB.meI).map(p=>p.name).join('، ')});P.history=P.history.slice(0,40);
  if(SB.online)SB.players.forEach((p,i)=>{if(i!==SB.meI&&p.id)h2hAdd(p.id,me>SB.scores[i]?'w':me<SB.scores[i]?'l':'d')});save();const got=checkAch();
  const order=SB.players.map((p,i)=>({p,i,s:SB.scores[i]})).sort((a,b)=>b.s-a.s);
  show(`<div class="card center"><h2 style="color:${won?'var(--ok)':'var(--red)'}">${SB.kind==='rescue'?(won?'🆘 أنقذت نفسك وكسبت!':me===top?'تعادل!':'ملحقتش… صاحبك سبقك'):(won?'⚡ كسبت المعركة!':me===top?'تعادل!':'خسرت المعركة')}</h2>
  <ol class="lb" style="text-align:start;margin-top:10px">${order.map((o,k)=>`<li class="${o.i===SB.meI?'me':''}"><span class="n">${k+1}</span><span class="av s">${avP(o.p)}</span><b style="flex:1">${esc(o.p.name)}</b><b>${o.s}</b></li>`).join('')}</ol>
  <p>+${me*5+(won?20:0)} عملة</p>${got.length?`<p>${got.map(a=>`<span class="badge k">${a.ic} ${esc(a.name)}</span>`).join(' ')}</p>`:''}
  <div class="grid2">${SB.online?(NET.host&&!onPost()?`<button class="btn y" data-act="lobbyback">جولة جديدة</button>`:'')+`<button class="btn g" data-act="leave" style="grid-column:1/-1">خروج</button>`:(SB.kind==='one'?`<button class="btn y" data-act="sbgo" data-arg="${SB.players.length-1}|one">ماراثون تاني</button><button class="btn g" data-act="marathon">الماراثون</button>`:`<button class="btn y" data-act="sbgo" data-arg="${SB.players.length-1}|${SB.kind||'speed'}">معركة تانية</button><button class="btn g" data-act="arena">معركة السرعة</button>`)}</div></div>${postCard(SB.kind||'speed')}`,'sbend');}
function sbHostMsg(conn,d){if(!SB||!SB.online)return false;if(d.t!=='sba'&&d.t!=='sbobj')return false;const i=SB.players.findIndex(p=>p.cid===conn.peer);if(i>0&&d.n===SB.n){if(d.t==='sbobj'){if(SB.win==null)sbResolve(i,str(d.a,30))}else sbTry(i,str(d.a,30))}return true}
function sbClientMsg(d){
  if(d.t==='sbstart'){SB={n:-1,total:+d.total||SBN,kind:DUELK.includes(d.kind)?d.kind:'speed',sc:str(d.sc,12),online:true,host:false,players:(d.players||[]).map((p,j)=>({name:str(p.name,18),avatar:str(p.avatar,8),id:fidOk(p.id)?p.id:'',photo:j===(+d.you||1)?(P.photo||''):(phOk(p.ph)?p.ph:'')})),meI:+d.you||1,log:[]};SB.scores=SB.players.map(()=>0);addRecent(SB.players.filter((p,i)=>i!==SB.meI));show(`<div class="card center" style="margin-top:20px"><h2>${KIND_T[DUELK.includes(d.kind)?d.kind:'speed']}</h2><p>استعد…</p></div>`,'sb');return true}
  if(!SB)return false;
  if(d.t==='sbspl'){SB.oc=str(d.c,30);oneSpl(SB.oc);return true}
  if(d.t==='sbq'){SB.n=+d.n;SB.q={c:str(d.c,30),L:str(d.L,1)};SB.win=null;sbShow();return true}
  if(d.t==='sbno'&&d.n===SB.n){const m=$('#sbm'),a=str(d.a,30),n=d.n;if(m){m.innerHTML=`<span class="st no">✕ ${a?'«'+esc(a)+'» ':''}${esc(str(d.why,40))}</span>${d.obj&&a?` <button type="button" class="lnk objb" id="sbobj">✋ اعتراض</button>`:' جرّب تاني'}`;const b=$('#sbobj');if(b)b.onclick=()=>sbObj(a,n,b)}const x=$('#sbi');if(x)x.focus({preventScroll:true});return true}
  if(d.t==='sbw'&&d.n===SB.n){SB.win=+d.i;SB.ww=str(d.w,30);SB.scores=(d.scores||SB.scores).map(x=>+x||0);SB.log.push(SB.win>=0?`${SB.players[SB.win].name}: ${SB.ww}`:'⏰');sbShow();return true}
  if(d.t==='sbend'){SB.scores=(d.scores||SB.scores).map(x=>+x||0);sbEnd();return true}
  return false}

/* ====== العشيرات ====== */
const clanCode=c=>c.id;
function clanSend(id,meta){P.squeue=P.squeue||[];P.squeue.push({id,meta});save();socialRetry()}
function clanSync(){if(!P.clan)return;P.clan.v=(P.clan.v||0)+1;save();P.clan.members.forEach(m=>{if(m.id!==P.id)clanSend(m.id,{kind:'clan_sync',clan:P.clan})})}
function clanScreen(){const c=P.clan,inv=P.cinv||[],rq=P.creq||[];
  if(!c){show(`<h2 style="margin-bottom:6px">🛡 العشيرة</h2><p class="small mute" style="margin-top:0">اعمل جروب مع صحابك باسم من اختياركم، وكل واحد بيشوف أعضاء العشيرة وسجله معاهم.</p>
   ${inv.length?`<div class="card"><h3 style="margin-bottom:8px">دعوات ليك</h3>${inv.map(x=>`<div class="fcard sm"><span style="font-size:30px">${esc(x.clan.em)}</span><div class="fmain"><b>${esc(x.clan.name)}</b><span class="small mute">${x.clan.members.length} أعضاء · من ${esc(x.from)}</span></div><button class="btn k sm" data-act="cinvok" data-arg="${esc(x.clan.id)}">انضم</button><button class="btn g sm" data-act="cinvno" data-arg="${esc(x.clan.id)}">✕</button></div>`).join('')}</div>`:''}
   <div class="card"><h3 style="margin-bottom:8px">➕ اعمل عشيرة (50 عملة)</h3><input type="text" id="cln" maxlength="20" placeholder="اسم العشيرة"><div class="chips" style="margin-top:8px" id="clem">${['🦁','🐉','🦅','⚔','🔥','⭐','🌙','🛡','👑','🐺'].map((e,i)=>`<button class="chip ${i?'':'on'}" data-e="${e}" style="font-size:20px">${e}</button>`).join('')}</div><button class="btn y w" style="margin-top:10px" data-act="clanmake">اعمل العشيرة</button></div>
   <div class="card"><h3 style="margin-bottom:8px">🔑 اطلب تدخل عشيرة</h3><div class="row" style="flex-wrap:nowrap"><input type="text" id="clc" placeholder="كود العشيرة" dir="ltr" style="flex:1;text-transform:uppercase"><button class="btn b" data-act="clanreq">اطلب</button></div><p class="small mute" style="margin:6px 0 0">صاحب العشيرة بيوافق على طلبك.</p></div>`,'clan');
   setTimeout(()=>{const e=$('#clem');if(e)e.onclick=ev=>{const b=ev.target.closest('[data-e]');if(!b)return;e.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b))}},0);return}
  const owner=c.owner===P.id;
  show(`<div class="fhead"><div class="row" style="flex-wrap:nowrap"><span style="font-size:54px">${c.logo&&CLK[c.logo]?clanEmb(c.logo,54):esc(c.em)}</span><div style="flex:1"><h2>${esc(c.name)}</h2><div class="small">${c.members.length} أعضاء · الكود <b class="code" style="font-size:16px">${esc(c.id)}</b></div></div></div>
   <div class="row" style="margin-top:10px"><button class="btn g sm" data-act="copyclan">📋 نسخ الكود</button><a class="btn k sm" href="${esc(wa(`ادخل عشيرتي «${c.name}» في Stop! It's Complete بالكود: ${c.id}`))}" target="_blank" rel="noopener">واتساب</a></div></div>
  ${clanStats()}
  ${owner&&rq.length?`<div class="card"><h3 style="margin-bottom:8px">طلبات الانضمام</h3>${rq.map(x=>`<div class="fcard sm"><span class="av">${avIn(x.av||'🙂')}</span><div class="fmain"><b>${esc(x.name)}</b><span class="small mute" dir="ltr">${esc(x.id)}</span></div><button class="btn k sm" data-act="creqok" data-arg="${esc(x.id)}">قبول</button><button class="btn g sm" data-act="creqno" data-arg="${esc(x.id)}">✕</button></div>`).join('')}</div>`:''}
  <div class="card"><h3 style="margin-bottom:8px">الأعضاء</h3>${c.members.map(m=>`<div class="fcard sm"><span class="av">${avIn(m.av||'🙂')}</span><div class="fmain"><b>${esc(m.name)}${m.id===c.owner?' 👑':''}${m.id===P.id?' (إنت)':''}</b><span class="small">${m.id===P.id?'':h2hTxt(m.id)}</span></div>${owner&&m.id!==P.id?`<button class="btn g sm" data-act="ckick" data-arg="${esc(m.id)}">🗑</button>`:''}</div>`).join('')}</div>
  ${P.fr.filter(f=>!c.members.some(m=>m.id===f.id)).length?`<div class="card"><h3 style="margin-bottom:8px">➕ ضيف صاحب للعشيرة</h3><div class="chips">${P.fr.filter(f=>!c.members.some(m=>m.id===f.id)).map(f=>`<button class="chip" data-act="cinvite" data-arg="${esc(f.id)}">${esc(f.name)}</button>`).join('')}</div></div>`:''}
  <div class="grid2"><button class="btn y" data-act="clanplay">⚔ العبوا مع بعض</button><button class="btn g" data-act="clanleave">${owner?'قفل العشيرة':'اخرج من العشيرة'}</button></div>`,'clan')}
function clanMake(){const n=($('#cln')||{}).value.trim();if(n.length<2)return toast('اكتب اسم العشيرة');if(P.coins<50)return toast('محتاج 50 عملة');const em=(document.querySelector('#clem .chip.on')||{}).dataset.e||'🛡';
  P.coins-=50;P.clan={id:shortId()+'-'+Math.random().toString(36).slice(2,5).toUpperCase(),name:n,em,owner:P.id,members:[{id:P.id,name:P.name,av:P.avatar}],v:1};save();toast('🛡 عشيرة «'+n+'» اتعملت!');clanScreen()}
function onClan(m){const id=String(m.id||''),name=str(m.name,18);if(!fidOk(id))return;const cl=m.clan&&typeof m.clan==='object'?m.clan:null;
  const clean=c=>({id:str(c.id,14),name:str(c.name,20),em:str(c.em,4),owner:fidOk(c.owner)?c.owner:'',v:+c.v||0,members:(c.members||[]).slice(0,30).filter(x=>fidOk(x.id)).map(x=>({id:x.id,name:str(x.name,18),av:str(x.av||'',8)}))});
  if(m.kind==='clan_inv'&&cl){P.cinv=(P.cinv||[]).filter(x=>x.clan.id!==cl.id);P.cinv.push({clan:clean(cl),from:name});save();toast(`🛡 ${name} بيدعوك لعشيرة «${str(cl.name,20)}»`)}
  if(m.kind==='clan_req'&&P.clan&&P.clan.owner===P.id&&m.cid===P.clan.id){P.creq=(P.creq||[]).filter(x=>x.id!==id);P.creq.push({id,name,av:str(m.avatar||'',8)});save();toast(`🛡 ${name} عايز يدخل العشيرة`)}
  if(m.kind==='clan_join'&&P.clan&&P.clan.owner===P.id&&m.cid===P.clan.id){if(!P.clan.members.some(x=>x.id===id))P.clan.members.push({id,name,av:str(m.avatar||'',8)});clanSync();toast(`🛡 ${name} دخل العشيرة`)}
  if(m.kind==='clan_sync'&&cl){const c=clean(cl);if(c.members.some(x=>x.id===P.id)&&(!P.clan||P.clan.id===c.id&&c.v>=(P.clan.v||0)||P.cpend===c.id)){P.clan=c;P.cpend=null;P.cinv=(P.cinv||[]).filter(x=>x.clan.id!==c.id);save()}else if(P.clan&&P.clan.id===c.id&&!c.members.some(x=>x.id===P.id)){P.clan=null;save();toast('🛡 خرجت من العشيرة')}}
  if(m.kind==='clan_stat'&&P.clan&&m.cid===P.clan.id&&m.st&&typeof m.st==='object'){P.cst=P.cst||{};P.cst[id]={m:str(m.st.m,7),pts:+m.st.pts||0,w:+m.st.w||0,g:+m.st.g||0};save()}
  if(m.kind==='clan_leave'&&P.clan&&P.clan.owner===P.id){P.clan.members=P.clan.members.filter(x=>x.id!==id);clanSync()}
  if(m.kind==='clan_boss'&&P.clan&&m.cid===P.clan.id&&typeof m.wk==='string'){try{const s=bossState();if(m.wk===s.B.wk){const w=s.dead;s.B.cd[id]={wk:m.wk,d:Math.max(0,Math.min(1e7,+m.d||0))};save();if(!w&&bossState().dead&&!s.B.got)toast('👹 العشيرة هزمت الوحش! خد جايزتك');if(SCR==='boss')bossScreen()}}catch(e){}}
  if(SCR==='clan')clanScreen()}

/* ====== مين هيكسب المليون (نسخة جديدة) ====== */
const MLAD=[10,25,50,75,100,150,200,300,400,500,750,1000,1500,2000,3000];
const MTIME={easy:35,mid:30,hard:25,hard2:25,final:30};
function milLevel2(i){return i<4?'easy':i<8?'mid':i<12?'hard':i<14?'hard2':'final'}
function milQ2(lvl){for(let t=0;t<60;t++){
  const pool=lvl==='easy'?EASYC:lvl==='mid'?dictCats():HARDC,c=freshPick(pool,wC);
  const [mn,mx]={easy:[10,999],mid:[6,999],hard:[4,12],hard2:[3,7],final:[3,5]}[lvl];
  const ls=LETTERS.filter(l=>(lvl==='easy'||lvl==='mid'?!HARD.includes(l):true)&&(n=>n>=mn&&n<=mx)(wordsFor(c,l).length));if(!ls.length)continue;
  {const ls2=ls.filter(l=>!qRecent(c,l));const L=freshPick(ls2.length?ls2:ls,l=>wL(l)*wQ(c,l));try{useMark(c,L)}catch(e){}return{c,L,lvl}}}const fb=['animal','country','boy','girl','food','object'].map(c=>({c,L:rnd(LETTERS.filter(l=>wordsFor(c,l).length>=5))})).find(x=>x.L);return fb?{...fb,lvl}:{c:'animal',L:'س',lvl}}
const milPlays=()=>{const t=(P.mil||{})[today()];return !t?0:typeof t.n==='number'?t.n:1};
function mil(){P.mil=P.mil||{};const n=milPlays(),left=milMax()-n;
  show(`<div class="milbox"><div class="mlogo">💰</div><h2 class="mtitle">مين هيكسب المليون؟</h2>
  <p>15 سؤال صعوبتهم بتزيد سؤال ورا سؤال. كل إجابة صح بتطلّعك درجة في السلم.</p>
  <div class="mrules"><span>🏳 تقدر تنسحب في أي وقت وتاخد جواهر آخر درجة</span><span>❌ لو غلطت أو الوقت خلص: <b>تخرج من غير جواهر</b></span><span>${gemIc(16)} الجواهر بتتحول لعملات أول ما تخلص</span><span>⏱ من 25 لـ35 ثانية لكل سؤال</span><span>🎯 مرتين في اليوم</span></div>
  <div class="ladder mlad">${MLAD.map((p,i)=>`<span class="${i===14?'top':''} ${[4,9].includes(i)?'safe':''}"><b>${i+1}</b><u>${milN(MLGEM[i])} ${gemIc(15)}</u><small>${milN(p)} 🪙</small></span>`).reverse().join('')}</div>
  ${left>0?`<p class="mute">فاضلك ${left} محاولة النهارده</p><button class="btn y w" data-act="milgo">ابدأ</button>`:`${cdRing('لحد المحاولات الجديدة',1)}${BOOSTCAP['milx']&&boostToday('milx')>=BOOSTCAP['milx']?`<p class="small mute" style="margin:10px 0 0">🔒 اشتريت المحاولة الزيادة بتاعة النهارده — ارجع بكرة</p>`:`<button class="ubuy" data-act="ubuy" data-arg="milx"><span>💰</span><b>العب محاولة زيادة دلوقتي</b><i class="gem"></i>800</button>`}`}<button class="btn g w" style="margin-top:10px" data-act="home">الرئيسية</button></div>`,'mil');document.body.classList.add('milth');}
function milStart2(){P.mil=P.mil||{};if(milPlays()>=milMax())return;const t=P.mil[today()];P.mil[today()]={n:milPlays()+1,best:(t&&t.best)||0};ML={i:0,bank:0,day:today(),life:{swap:1,hint:1,aud:1}};bump('milGames');save();milNext2()}
function milNext2(q){const i=ML.i,lvl=q?q.lvl:milLevel2(i);q=q||milQ2(lvl);ML.q=q;
  const LVN={easy:'سهل',mid:'متوسط',hard:'صعب',hard2:'صعب جدًا',final:'السؤال الأخير 🔥'}[lvl];
  const top=`<div class="mlad mini2">${MLAD.map((p,j)=>`<span class="${j===i?'cur':j<i?'done':''}">${j===14?"1M":j+1}</span>`).join('')}</div>
   <div class="row sp" style="margin:6px 0"><b>السؤال ${i+1} من 15</b><span class="lvl ${lvl==='easy'?'ok':lvl==='mid'?'mid':'bad'}">${LVN}</span><b class="mnow">${gemIc(18)} ${milN(MLGEM[i])}</b></div>`;
  const bottom=`<div class="card mlife"><div class="grid3"><button class="btn ${ML.life.swap?'b':'g'} sm" data-act="mlife" data-arg="swap" ${ML.life.swap?'':'disabled'}>🔄 بدّل</button><button class="btn ${ML.life.hint?'b':'g'} sm" data-act="mlife" data-arg="hint" ${ML.life.hint?'':'disabled'}>💡 تلميح</button><button class="btn ${ML.life.aud?'b':'g'} sm" data-act="mlife" data-arg="aud" ${ML.life.aud?'':'disabled'}>👥 الجمهور</button></div><div id="mlh"></div>
   <button class="btn g w" style="margin-top:10px" data-act="milquit">🏳 انسحب${ML.bank?' وخد '+milTxt(ML.bank):''}</button></div>`;
  quickQ({L:q.L,cat:q.c,time:MTIME[lvl],top,bottom,cards:false,done:r=>{
    if(r.ok){ML.bank=MLAD[i];/* اليوم اللي الجيم بدأ فيه، عشان لو عدّت 12 بالليل وإنت بتلعب الجيم ميعلقش */const md=ML.day||today();P.mil=P.mil||{};const t=P.mil[md]||(P.mil[md]={n:1,best:0});t.best=Math.max(t.best||0,i+1);save();if(i===14)return milEnd2('win');ML.i++;toast(`✅ صح! وصلت ${milN(MLGEM[i])} جوهرة`,1);FX=setTimeout(milNext2,600)}
    else{if(r.sug)nbAdd(r.sug,q.c,q.L,'mil');milEnd2('lose',r)}}});document.body.classList.add('milth');}
function milEnd2(how,r){stopTimers();QQ=null;markPlayed();const prize=how==='lose'?0:ML.bank;if(prize)addCoins(prize);if(how==='win'){bump('milWins');P.xp+=500}else P.xp+=ML.i*10;save();const got=checkAch();
  show(`<div class="milbox"><div class="mlogo">${how==='win'?'🏆':how==='quit'?'🏳':'💔'}</div><h2 class="mtitle">${how==='win'?'كسبت المليون!':how==='quit'?'انسحبت بذكاء':'إجابة غلط'}</h2>
  ${milConv(prize)}<p>${how==='win'?'جاوبت الـ15 سؤال!':how==='quit'?`انسحبت عند السؤال ${ML.i+1} وخدت جواهرك.`:`وقفت عند السؤال ${ML.i+1} وخسرت جواهر الجولة.${r&&r.sug?` كان ممكن تكتب: <b>${esc(r.sug)}</b>`:''}`}</p>
  ${got.length?`<p>${got.map(a=>`<span class="badge k">${a.ic} ${esc(a.name)}</span>`).join(' ')}</p>`:''}
  ${milPlays()<2?`<button class="btn y w" data-act="mil">محاولة تانية (فاضل ${milMax()-milPlays()})</button>`:cdRing('لحد المحاولات الجديدة')}<button class="btn g w" style="margin-top:10px" data-act="home">الرئيسية</button></div>`,'milend');document.body.classList.add('milth');milConvGo();ML=null/* الجيم خلص: ميتحسبش تاني لو دوست رجوع */}

/* ====== زرار الرجوع ====== */
const INGAME=['play','spin','turn','review','wait','quick','sb','verify','joining','pickl'];
function abortGame(){finSave();stopTimers();QQ=null;if(ML&&SCR==='quick'&&document.body.classList.contains('milth')){markPlayed();ML=null}if(SB){clearTimeout(SB.tm);if(SB.online){SB=null;return leave()}SB=null}if(G){G.playing=false;if(G.mode==='online'){return leave()}G=null}}
function goBack(){if(PZ.on&&document.querySelector('.cover.pzc')){if(PZ.by==='me'){if(pzNet())pzSend({t:'pz',on:0});pzStop('▶ كمّلنا')}return}const cov=[...document.querySelectorAll('.cover')].filter(c=>!c.classList.contains('pzc')).pop();if(cov){cov.remove();return}
  if(INGAME.includes(SCR)||(G&&G.playing)){ask('تنسحب من الجيم؟','تقدمك في الجيم ده مش هيتحفظ.',()=>{const on=(G&&G.mode==='online')||(SB&&SB.online);abortGame();if(!on&&!navBack())home()},'انسحب','كمّل');return}
  if(SCR==='home'||!SCR){ask('تقفل اللعبة؟','هتقدر ترجع تكمل في أي وقت.',()=>{try{window.Capacitor.Plugins.App.exitApp()}catch(e){}},'اقفل','لا');return}
  const B={mil:()=>ML?A.milquit():home(),du:()=>DU&&DU.phase!=='end'?A.duquit():home(),gxplay:()=>GX?A.gxquit():home(),pals:()=>playHub(),palpick:()=>pals(),pal:()=>ask('تنسحب من الماتش؟','',()=>{if(PG){PG.done=1;clearTimeout(PG.tm);clearInterval(PG.iv)}PG=null;pals()},'انسحب','لا'),bt:()=>playHub(),btscan:()=>A.btback(),btwait:()=>{btOff();btScreen()},cats:()=>A.catdone(),tut:tutList,nbc:notebook,jstage:journey,lobby:()=>ask('تقفل الغرفة؟','',leave,'اقفل','لا'),clobby:()=>ask('تخرج من الغرفة؟','',leave,'اخرج','لا')};
  if(B[SCR]){BACKING=1;setTimeout(()=>{BACKING=0},2000);return B[SCR]()}if(navBack())return;home()}
try{const AP=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;if(AP)AP.addListener('backButton',goBack)}catch(e){}
document.addEventListener('keydown',e=>{if(e.key==='Escape')goBack()});

