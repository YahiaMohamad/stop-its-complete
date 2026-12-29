function wdDuelRound(ex){if(!WDD)return;
  if(ex){WDD.rnd=ex.rnd;WDD.sc=ex.sc;WDD.first=ex.first;WDD.over=false}else{WDD.rnd++;if(WDD.rnd>1)WDD.first=1-WDD.first}
  const q=ex?{c:ex.c,w:ex.w,ans:wdLetters(ex.w)}:wdPick(1);wdUse(q.c,q.w);save();
  WD={c:q.c,w:q.w,ans:q.ans,n:q.ans.length,rows:[],cur:Array(q.ans.length).fill(''),pos:0,max:16,keys:{},done:false,win:false,rev:{},more:true,duel:1,turn:WDD.first,tn:0,tdl:Date.now()+WDTT};
  if(WDD.online&&WDD.host&&!ex){const msg={t:'wdstart',c:q.c,w:q.w,first:WDD.first,rnd:WDD.rnd,R:WDD.R,sc:WDD.sc,you:1,players:WDD.pl.map((p,j)=>({name:p.name,avatar:p.avatar,id:j===0?P.id:(p.id||''),ph:j===0?myPhS():(p.ph||p.photo||'')}))};NET.conns.forEach(c=>{if(c.peer===WDD.pl[1].cid)try{c.send(msg)}catch(e){}})}
  wdDraw(true);setTimeout(()=>toast('🎯 الجولة '+WDD.rnd+' · '+(WDD.online&&WD.turn===WDD.meI?'الدور عليك':'الدور على '+WDD.pl[WD.turn].name)),350)}
function wdDuelBar(){const P2=WDD.pl;return`<div class="wddb">${P2.map((p,i)=>`<div class="wddp p${i} ${!WD.done&&WD.turn===i?'on':''}"><span class="av s">${avP(p)}</span><b>${esc(WDD.online&&i===WDD.meI?p.name+' (إنت)':p.name)}</b><em>${WDD.sc[i]}</em></div>`).join('<span class="wddv">VS</span>')}</div>
  <div class="wddr">الجولة ${WDD.rnd} من ${WDD.R}${!WD.done?` · ${WDD.online&&WD.turn!==WDD.meI?'⏳ دور '+esc(P2[WD.turn].name):(WDD.online?'✍️ الدور عليك':'✍️ الدور على '+esc(P2[WD.turn].name))}`:''}</div>`}
function wdDuelEndHTML(){const s=WDD.sc,w=s[0]===s[1]?-1:s[0]>s[1]?0:1;
  const t=WDD.left?'🚪 '+esc(WDD.pl[1-WDD.meI].name)+' خرج من المبارزة':WD.rw>=0?(WDD.online&&WD.rw===WDD.meI?'🏆 إنت حلّيتها!':'🏆 الكلمة من نصيب '+esc(WDD.pl[WD.rw].name)):'محدش حلّها 😅';
  const lg=WD.rows.filter(x=>!x.h).slice(-1)[0],why=WD.rw>=0||WDD.left?'':`<p class="small mute" style="margin:4px 0 0">خلصت الـ${WD.max} محاولة ومحدش جاب الكلمة${lg?' · آخر تخمين «'+esc(lg.g.join(''))+'» كان غلط':''}، فدي كانت الكلمة الصح:</p>`;
  return`<div class="wdend ${WD.rw>=0?'w':'l'}"><b>${t}</b>${why}<span class="wdans">${esc(WD.w)}</span><div class="wdinfo" id="wdinfo">${wiCard(WD.w,WD.c)}</div>
   ${WDD.over?`<div class="wddfin"><b>${w<0?'🤝 تعادل':'👑 '+esc(WDD.online&&w===WDD.meI?'إنت كسبت المبارزة!':'المبارزة من نصيب '+WDD.pl[w].name+'!')}</b><span>${s[0]} - ${s[1]}</span></div>
     ${(!WDD.online||WDD.host&&!onPost())&&!WDD.left?`<button class="btn y w" data-act="wdagain" style="margin-top:10px">🔁 مبارزة تانية</button>`:''}<button class="btn g w" data-act="wdsolo" style="margin-top:8px">🧩 العب لوحدك</button><div style="margin-top:10px;text-align:start">${postCard('wd',!!(WDD&&WDD.online))}</div>`
   :WDD.online&&!WDD.host?(WDD.rdy===WDD.rnd?`<p class="small mute" style="margin:10px 0 0">✓ إنت جاهز… مستنيين صاحبك</p>`:`<button class="btn y w" data-act="wdrdy" style="margin-top:10px">✋ أنا جاهز للجولة الجاية</button>`):`<button class="btn y w" data-act="wdnext" style="margin-top:10px">▶ الجولة الجاية</button>`}</div>`}
/* تسجيل أي ماتش أونلاين (حزّر فزّر، المزاد/شد الحبل، صفّها...) في «آخر المباريات» و«لعبت معاهم» */
function matchRec(m,o,s,opps,vsS){try{markPlayed();P.history.unshift({d:today(),m,o,s:+s||0,vs:(opps||[]).map((p,i)=>(p&&p.name||'')+(vsS&&vsS[i]!=null?':'+vsS[i]:'')).join('، ')});P.history=P.history.slice(0,40);
  (opps||[]).forEach(p=>{if(p&&p.id&&p.id!==P.id)h2hAdd(p.id,o==='win'?'w':o==='loss'?'l':'d')});if(o==='loss'){P.losses++;P.streak=0}save()}catch(e){}}
function wdDuelAward(){const s=WDD.sc,mine=WDD.online?WDD.meI:0,won=s[mine]>s[1-mine],draw=s[0]===s[1];
  const c=WDD.online?(won?60:draw?20:10):25;addCoins(c);P.xp+=WDD.online?(won?80:30):30;if(WDD.online&&won){P.wins++;boxWin(!!NET.rm);bump('wdDuelWins')}if(WDD.online){P.games++;matchRec('wordle',won?'win':draw?'draw':'loss',s[mine],[WDD.pl[1-mine]],[s[1-mine]]);if(NET.rm){bump('rmGames');if(won)bump('rmWins')}}save();drawMe();checkAch();setTimeout(()=>toast('🪙 +'+c+' عملة'),900)}
function wdNet(d){if(!d||typeof d!=='object'||!String(d.t||'').startsWith('wd'))return false;if(d.t==='wdrdy'){if(WDD&&WDD.online&&WDD.host&&!WDD.over&&WD&&WD.done){toast('✋ صاحبك جاهز');wdDuelRound()}return true}
  if(d.t==='wdstart'){const c=str(d.c,30),w=str(d.w,30);if(!CATS.some(x=>x.id===c)||!w)return true;const ex={c,w,first:+d.first?1:0,rnd:Math.max(1,+d.rnd||1),R:[3,5].includes(+d.R)?+d.R:3,sc:[+(d.sc||[])[0]||0,+(d.sc||[])[1]||0],you:1,players:(d.players||[]).slice(0,2).map((p,j)=>({name:str(p.name,18),avatar:str(p.avatar,8),id:fidOk(String(p.id||''))?p.id:'',me:j===(+d.you||1),photo:j===(+d.you||1)?(P.photo||''):(phOk(p.ph)?p.ph:'')}))};
    if(ex.players.length<2)return true;
    /* لو صاحبك طلب مبارزة تانية وإنت خرجت (بتلعب لوحدك أو سبت الشاشة) مبنسحبكش غصب عنك */
    if(ex.rnd===1&&((SCR==='wordle'&&WD&&!WD.duel)||(WDD&&WDD.online&&WDD.over&&SCR!=='wordle'))){try{gxSend({t:'wdbye'})}catch(e){}return true}
    if(!WDD||!WDD.online||ex.rnd===1)wdDuelStart(true,ex);else wdDuelRound(ex);return true}
  if(d.t==='wdbye'){if(WD&&WD.duel&&WDD&&WDD.online&&!WDD.left){WDD.left=1;clearInterval(WD.ttm);if(!WD.done){WD.done=true;WD.rw=-1;WD.doneAt=Date.now()}WDD.over=true;if(SCR==='wordle')wdDraw();toast('🚪 '+WDD.pl[1-WDD.meI].name+' خرج من حزّر فزّر')}return true}
  if(d.t==='wdpass'){if(WD&&WD.duel&&WDD&&WDD.online&&!WD.done&&WD.turn!==WDD.meI){wdPass(1,d.tn);wdSyncDl(d.de)}return true}
  if(d.t==='wdhint'){if(WD&&WD.duel&&WDD&&WDD.online&&!WD.done&&!WD.hinted){const g=(d.g||[]).slice(0,WD.n).map(x=>str(x,2));if(g.length===WD.n)wdHintApply(g,(Array.isArray(d.p)?d.p:[d.p]).slice(0,2).map(x=>str(x||'',2)))}return true}
  if(d.t==='wdg'){if(!WD||!WD.duel||!WDD||!WDD.online||WD.done||WD.turn===WDD.meI)return true;const g=(d.g||[]).slice(0,WD.n).map(x=>str(x,2));if(g.length!==WD.n)return true;WD.cur=g;WD.remote=1;wdSubmit();WD.remote=0;wdSyncDl(d.de);return true}
  return true}
function locHub(){const G2=(a,g,ic,t,s,c)=>`<button type="button" class="gcard" data-act="${a}"${g?` data-arg="${g}"`:''} style="--c:${c}"><span class="gic">${ic}</span><span class="gtx"><b>${t}</b><small>${s}</small></span></button>`;
  show(`<h2>👥 صحابك على نفس الموبايل</h2><p class="small mute">كل الألعاب اللي ينفع تلعبوها سوا على موبايل واحد</p>
  <div class="ggrid">${G2('setup','local','🚌','أتوبيس كومبليت','من 2 لـ8 لاعبين، والحرف مخفي','#3b82f6')}${G2('setup','teams','⚔','فرق 2 ضد 2','4 لاعبين','#db2777')}
  ${G2('locmix','',MIXSVG,'الجيم العشوائي','كل خانة بحرف مختلف','#f97316')}${G2('locgx','',gxLogo().replace('class="gxlg"','class="tic"'),'صفّها!','إكس أو و بينجو','#f59e0b')}
  ${G2('wdduel','',wdLogo().replace('class="wdlg"','class="tic"'),'حزّر فزّر','مبارزة على نفس اللوحة','#6366f1')}${G2('btgo','',BTSVG,'بلوتوث','كل واحد من موبايله','#2563eb')}</div>`,'lochub')}

(function(){try{const M=id=>MODES.find(m=>m.id===id),ad=(id,a)=>{const m=M(id);if(m)a.forEach(r=>{if(!m.rules.includes(r))m.rules.push(r)})};
 ad('wd',['👥 مبارزة: تقدر تلعب ضد صاحبك على نفس الموبايل أو أونلاين. نفس الكلمة ليكم، وكل واحد يخمّن في دوره على نفس اللوحة (16 محاولة، ودقيقة لكل دور، وبعد 5 محاولات غلط يتفتح تلميح بنفسجي من الكمبيوتر للي مابدأش الجولة، ومفيش تلميح في الكلمات اللي من 3 حروف)، واللي يحلّها الأول ياخد الجولة. المبارزة 3 أو 5 جولات، ومن غير أدوات مساعدة.']);
 ad('local',['🎮 من «العب ← على نفس الموبايل» تلاقي كل الألعاب اللي ينفع تلعبوها سوا: أتوبيس كومبليت، فرق 2 ضد 2، الجيم العشوائي، صفّها!، ومبارزة حزّر فزّر.']);
 ad('mix',['👥 تقدر تلعب الجيم العشوائي مع صحابك على نفس الموبايل: اختار «صحابي على نفس الموبايل» واكتبوا أساميكم.']);
 KB.unshift([['مبارزه','حزر فزر صاحبي','حزر فزر اونلاين','ضد صاحبي'],'🧩 في حزّر فزّر دوس «ضد صاحبك هنا» تلعبوا على نفس الموبايل، أو «ضد صاحبك أونلاين». نفس الكلمة ليكم وكل واحد يخمّن في دوره، واللي يحلّها الأول ياخد الجولة.',['🧩 حزّر فزّر','wordle']],
  [['نفس الموبايل','موبايل واحد','صحابي هنا'],'👥 من «العب ← على نفس الموبايل» تلاقي كل الألعاب اللي تتلعب سوا على موبايل واحد: أتوبيس كومبليت، الفرق، الجيم العشوائي، صفّها!، وحزّر فزّر.',['👥 نفس الموبايل','lochub']],
  [['مجموعتي','مجموعاتي','اقفاصي','اطاراتي'],'🎒 «مجموعتي» في الشريط اللي تحت على طول: فيها الأقفاص والصناديق والإطارات.',['🎒 مجموعتي','cages']]);
 HSUG.push('إزاي ألعب حزّر فزّر ضد صاحبي؟','إيه الألعاب اللي تتلعب على نفس الموبايل؟')}catch(e){}})();
/* ====== 🪪 بطاقة لاعب من لوحة الترتيب ====== */
const PINF={};
async function pFetch(id){if(PINF[id]&&Date.now()-PINF[id].at<300000)return PINF[id];if(!CLOUD_URL||!navigator.onLine)return null;try{const r=await fetch(CLOUD_URL+'?player='+encodeURIComponent(id),{cache:'no-store'});const j=await r.json();if(j&&j.ok){j.at=Date.now();PINF[id]=j;return j}}catch(e){}return null}
function pinfo(arg){let b;const me=arg==='me';
  if(me)b=Object.assign({v:wkTrack()},((WB&&WB.top)||[]).find(x=>x.id===P.id)||{},{id:P.id,name:P.name,avatar:P.avatar,lv:lvl(P.xp).n});else if(String(arg).startsWith('r:')){const id=String(arg).slice(2),r=(P.recent||[]).find(x=>x.id===id);if(!r)return;b={id,name:r.name,avatar:r.av,photo:phOf({id})};if(P.fakes&&P.fakes[id])PINF[id]=Object.assign({},P.fakes[id],{at:Date.now()})}else{const L=((WB&&WB.top)||[]).concat((WB&&WB.all)||[]);b=/^\d+$/.test(String(arg))?((WB&&WB.top)||[])[+arg]:L.find(x=>x.id===arg);if(!b){const f=(P.fr||[]).find(x=>x.id===arg);if(!f)return;const j=FRB[arg]||{};b={id:arg,name:j.name||f.name,avatar:j.avatar||'',lv:j.lv||1,v:+j.wxp||0}}}
  const isMe=me||b.id===P.id,fr=!isMe&&(P.fr||[]).some(f=>f.id===b.id),pend=!isMe&&(P.fout||[]).some(o=>o.id===b.id),rank=WB&&WB.top?WB.top.findIndex(x=>x.id===b.id)+1:0;
  document.querySelectorAll('.cover.pinf').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover pinf';
  const stat=(ic,v,t)=>`<div class="pcst"><span>${ic}</span><b>${v}</b><small>${t}</small></div>`;
  const body=x=>{const L=lvl(isMe?P.xp:(x&&x.xp)||0);const seen=isMe?'متصل دلوقتي':x&&x.seen?pAgo(x.seen):'';
    return`<div class="pcbody">${x||isMe?`<div class="pcgrid">${stat('⭐',isMe?lvl(P.xp).n:(x.lv||b.lv||1),'المستوى')}${stat('⚡',(isMe?P.xp:x.xp||0).toLocaleString('en'),'XP')}${stat('🏆',isMe?P.wins:x.wins||0,'فوز')}${stat('🎮',isMe?P.games:x.games||0,'ماتش')}${stat('🔗',isMe?(P.st||{}).chainBest||0:x.chainBest||0,'أطول سلسلة')}${stat('🌍',rank?'#'+rank:'—','ترتيب الأسبوع')}</div>
      ${!isMe&&x&&x.plays?`<div class="pplays">${[['🔗','السلسلة',x.plays.chain],['⚡','السرعة',x.plays.speed],['🌐','أونلاين',x.plays.online],['🗺','الرحلة',x.plays.journey],['💰','المليون',x.plays.mil],['🔤','العشوائي',x.plays.mix]].filter(z=>z[2]>0).sort((a,b)=>b[2]-a[2]).slice(0,4).map(z=>`<span>${z[0]} ${z[1]} <b>${z[2]}</b></span>`).join('')||'<span class="mute">لسه بيبدأ 🌱</span>'}</div>`:''}
      ${seen?`<p class="small mute center" style="margin:8px 0 0">🕒 ${esc(seen)}</p>`:''}`:`<div class="pload"><i></i><i></i><i></i></div>`}</div>`};
  const btn=isMe?`<button class="btn g w" disabled>👤 ده إنت</button>`:fr?`<button class="btn g w" disabled>🤝 صاحبك أصلًا</button>`:pend?`<button class="btn g w" disabled>📨 الطلب اتبعت</button>`:`<button class="btn y w" data-pf="add">➕ ابعت طلب صداقة</button>`;
  d.innerHTML=`<div class="card pcard2"><button class="pcx" data-pf="x" aria-label="قفل">✕</button><div class="pchead"><span class="pcav">${avOk(b.avatar)||isMe?(isMe?avHTML(P,'l'):`<span class="av l">${avP(b)}</span>`):'<span class="av l">🙂</span>'}</span>
    <h3>${esc(str(b.name,18))}</h3><span class="small mute" dir="ltr">${esc(b.id||'')}</span>${rank?`<span class="pcrank">${rank<=3?['🥇','🥈','🥉'][rank-1]:'#'+rank} الأسبوع ده · ${(b.v||0)} XP</span>`:''}</div>
    <div id="pcb">${body(isMe?P:PINF[b.id]||null)}</div><div class="pcact">${btn}</div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-pf="x"]')){d.remove();return}
    if(e.target.closest('[data-pf="add"]')){d.remove();requestFriend(b.id,b.name)}});
  if(!isMe&&!PINF[b.id])pFetch(b.id).then(x=>{const e=d.querySelector('#pcb');if(e&&d.isConnected)e.innerHTML=x?body(x):`<p class="small mute center">مقدرناش نجيب تفاصيل أكتر دلوقتي</p>`})}
const pAgo=t=>{const s=(Date.now()-t)/1000;return s<300?'كان متصل من شوية':s<3600?'آخر ظهور من '+Math.round(s/60)+' دقيقة':s<86400?'آخر ظهور من '+Math.round(s/3600)+' ساعة':'آخر ظهور من '+Math.round(s/86400)+' يوم'};
Object.assign(A,{pinfo:a=>pinfo(a)});
/* ====== 🛸 رفقاء اللعب (تجريبي) ======
   شخصيات من اللعبة (بشر وفضائيين) ليهم ألعاب خاصة بيهم بس: مزاد الكلمات وشد الحبل.
   كل رفيق أقوى من اللي قبله، وتفتح اللي بعده لما تكسب اللي قبله. */
const PALS2=[
 {id:'zorb',n:'زورب',ic:'👽',t:'فضائي لسه بيتعلم العربي',c1:'#22c55e',c2:'#14532d',acc:.42,spd:1.3,bid:.4,oops:.3,
  hi:'سلام يا أرضي! أنا زورب، وبتعلم العربي من المسلسلات 👽',win:'زورب فرحان! على كوكبي بنرقص كده لما نكسب 🕺',lose:'إنتو يا أرضيين أذكيا بزيادة! هرجع أذاكر وأجيلك تاني 🛸',
  qa:["على كوكبي بنعد لحد 3 بس… بس هزايد عليك برضو 👽", "الحرف ده عندنا في الفضاء ليه كلمات كتير… أظن", "هات رقم وأنا أزوده واحد، دي حكمة فضائية 🛸", "لو رسي عليّ المزاد هسأل المركبة الأم 📡"],qt:["الحبل ده أتقل من مركبتي 😵", "زورب بيشد بالأربع إيدين! 💪", "قوة الجاذبية في صفّي المرة دي 🌍", "استنى الهوائي اتلخبط وأنا بشد 📡"],q:['استنى ثانية، بترجم الحرف ده في دماغي','الهوائي بتاعي لقط إشارة… جايلك 📡','الكلمة دي اتعلمتها من مسلسل امبارح'],miss:['بطاطس فضائية','زورباكس','حاجة خضرا','أمممم']},
 {id:'shehab',n:'شهاب',ic:'⚡',t:'ولد سريع ومتسرّع',c1:'#f97316',c2:'#7c2d12',acc:.55,spd:.75,bid:.75,oops:.2,
  hi:'يلا بسرعة، أنا ورايا ماتش كورة! ⚡',win:'مش قلتلك؟ أنا الأسرع في الشارع كله 😎',lose:'استنى بس… أنا كنت مستعجل، المرة الجاية هوريك 😤',qa:["زوّد زوّد! أنا عارف كلمات أكتر من كده بكتير ⚡", "مش هسيبلك المزاد، أنا بقول بسرعة", "يلا قول رقمك بسرعة، ورايا ماتش!", "الحرف ده سهل، هقولهم في ثانية 😎"],qt:["شدّة واحدة كمان والحبل عندي ⚡", "أنا أسرع واحد بيشد في الشارع كله!", "يلا يلا، مش هتلحقني 😤", "إيدي سخنت من الشد 🔥"],q:['يلا بسرعة، مش فاضيلك!','أنا أسرع واحد في الشارع كله','مش هسيبهالك المرة دي'],miss:['استنى استنى','نسيتها والله','كانت هنا دلوقتي']},
 {id:'hassan',n:'عم حسن',ic:'👴',t:'مدرس عربي على المعاش',c1:'#a16207',c2:'#422006',acc:.68,spd:1.35,bid:.45,oops:.08,
  hi:'تعالى يا ابني، أنا درّست العربي أربعين سنة ولسه فاكر كل كلمة 👴',win:'دي الخبرة يا ابني، مش بالسرعة 😌',lose:'برافو عليك يا ابني، إنت فعلًا شاطر',qa:["يا ابني الحرف ده أنا حافظ كلماته من أيام الكتّاب 👴", "على مهلك في المزايدة، الكلام مش بالصوت العالي", "أربعين سنة تدريس يا ابني… زوّد لو تقدر", "خليني أعدّهم على صوابعي… آه أقدر 😌"],qt:["الحبل ده زي عصاية الفصل، متمسكة كويس 👴", "شدّة مدرّس على المعاش بس فيها خبرة", "على مهلك يا ابني، الشد مش بالعافية", "ركبي بتوجعني بس لسه بشد 😅"],q:['على مهلك يا ابني، الكلام مش بالسرعة','زمان في الفصل الكلمة دي كانت سهلة على العيال','خليني أفتكر… الذاكرة مش زي زمان'],miss:['راحت مني، كانت على طرف لساني','الذاكرة خانتني المرة دي']},
 {id:'nebu',n:'نيبو',ic:'🛸',t:'قائد أسطول الكلمات المجرّي',c1:'#e11d48',c2:'#1e1b4b',acc:.85,spd:.85,bid:.65,oops:.04,
  hi:'أنا نيبو. محدش كسبني من 300 سنة ضوئية 🛸',win:'كوكبكم محتاج تدريب أكتر من كده 😈',lose:'مستحيل!! أول خسارة من 300 سنة! هعيد حساباتي',qa:["أسطولي حافظ كل كلمات الحرف ده… زوّد لو تجرؤ 🛸", "المزاد ده محسوم من 300 سنة ضوئية", "رقمك ده صغير على قائد أسطول 😈", "هات أكبر رقم عندك، الرادار بيقولي إنك هتنسحب"],qt:["الأسطول كله بيشد معايا 🛸", "الحبل ده هيتشد لحد المجرة التانية 😈", "مقاومتك مسلية يا أرضي", "شدّة واحدة من نيبو تساوي عشرة منك"],q:['الأسطول كله بيتفرج عليك دلوقتي','دي أسهل عندي من إني أعدّي مجرة','حاول تاني يا أرضي، يمكن تنفع'],miss:['الرادار عمل عطل، ده مش عدل!']}];
/* فتح الرفيق اللي بعده محتاج مجهود: تكسب اللي قبله 3 مرات وتجمع معاه 4 نجوم */
const PALNEED={w:3,st:4};
const palProg=(S,p)=>({w:((S.pw||{})[p.id]||0),st:Object.keys(PGAMES).reduce((a,g)=>a+(S.s[p.id+'|'+g]||0),0)});
/* تحقق من النت لكلمات ألعاب الرفقاء: لو الكلمة مش في القاموس بندوّر عليها في ويكيبيديا وويكي داتا */
/* بحث الرفقاء = نفس محرك البحث الكبير بتاع اللعبة (ويكيبيديا/ويكي بيانات/ويكاموس + القاموس المشترك) */
async function palWeb(c,w,L){try{if(!starts(w,L))return false;const v=validate(c,w,L);if(v.s==='ok')return true;const d=catOf(c).d;if(!d)return true;
  const r=await Promise.race([smartCheck(c,w,L),new Promise(x=>setTimeout(()=>x(null),12000))]);return r===true||(r&&r.ok===true)}catch(e){return false}}
const PGAMES={auction:{ic:'🔨',n:'مزاد الكلمات',d:'كل واحد بيزايد بعدد الكلمات اللي يقدر يقولها، واللي يرسى عليه المزاد لازم يقولهم'},
 tug:{ic:'🪢',n:'شد الحبل',d:'كل إجابة صح بتشد الحبل ناحيتك، والرفيق بيشد ناحيته'}};
const palSt=()=>{P.pals=P.pals&&typeof P.pals==='object'?P.pals:{u:0,s:{},w:0,g:0};P.pals.s=P.pals.s||{};return P.pals};
let PG=null;
/* الكلمات اللي «بني آدم عادي» يعرفها: أول القايمة هي الأشهر، والنادر بيتعرف بنسبة صغيرة على حسب شطارة البوت */
/* «بط» و«بطة» أو «قطة» و«قطط» = نفس الكلمة في المزاد */
const stemK=w=>{let k=key(w);const b=k.replace(/(ات|ين|ون|ه)$/,'');return b.length>=2?b:k};
/* المزاد بيفهم: «بط» و«بط موسكوفي»، «بلطي مقلي» و«بلطي مشوي»، «فوجو» و«الأرنب الفوجو» = نفس الإجابة */
const auToks=(w,c)=>{const re=VPFX[(catOf(c)||{}).d];let x=String(w||'').trim();if(re)x=x.replace(re,'');return norm(x).split(' ').map(t=>stemK(t)).filter(t=>t.length>=2)};
function auSame(a,b,c){if(stemK(a)===stemK(b))return true;const A=auToks(a,c),B=auToks(b,c);if(!A.length||!B.length)return false;if(A.join('|')===B.join('|'))return true;
  const I=IDX[(catOf(c)||{}).d],dw=t=>!!(I&&(I.has(t)||I.has(t+'ه')||I.has(t+'ة')));const [S,Lg]=A.length<=B.length?[A,B]:[B,A];
  if(S.every((t,i)=>Lg[i]===t))return true;                         // بط ← بط موسكوفي
  if(A[0]===B[0]&&dw(A[0]))return true;                              // بلطي مقلي ← بلطي مشوي
  if(S.length===1&&Lg.includes(S[0])&&dw(S[0]))return true;           // فوجو ← الأرنب الفوجو
  return false}
const auDup=(list,w,c)=>(list||[]).find(x=>auSame(x,w,c));
/* البوت يعرف اللي البني آدم العادي يعرفه بس: القاموس مترتب من المشهور للنادر،
   فبيعرف أول الكلمات المشهورة، وفرصة إنه يعرف كلمة نادرة بتقل بسرعة كل ما تبعد عن أولها، والكلمات النادرة جدًا مبيعرفهاش خالص */
function knownWords(c,L,acc){const kept=[],ws=wordsFor(c,L).filter(w=>{if(auDup(kept,w,c))return false;kept.push(w);return true});try{const cat=catOf(c);if(!cat||!cat.d)return ws;const all=String(D[cat.d]||'').split('،').map(x=>x.trim()),top=Math.max(20,Math.min(70,Math.round(all.length*.18))),a=acc||.5;
  return ws.filter(w=>{const i=all.indexOf(w);if(i<0)return false;if(i<top)return Math.random()<.75+a*.25;if(i>all.length*.55)return false;return Math.random()<a*.45*Math.exp(-(i-top)/(top*.6))})}catch(e){return ws}}
const palQ=(min=5)=>{for(let t=0;t<80;t++){const c=freshPick(dictCats(),wC),ls=LETTERS.filter(l=>!HARD.includes(l)&&wordsFor(c,l).length>=min&&(t>60||!qRecent(c,l))&&!(PG&&PG.used&&PG.used.has(c+'|'+l)));if(ls.length){const L=freshPick(ls,l=>wL(l)*wQ(c,l));useMark(c,L);if(PG&&PG.used)PG.used.add(c+'|'+L);return{c,L}}}return{c:'animal',L:'ق'}};
const palAv=(p,cls='')=>`<span class="palav ${cls}" style="--a:${p.c1};--b:${p.c2}">${p.ic}</span>`;
function pals(){const S=palSt();
  show(`<div class="palhero"><span class="palhic">🛸</span><div><h2>رفقاء اللعب <span class="beta">تجريبي</span></h2><small>شخصيات من اللعبة، بشر وفضائيين، ليهم ألعاب مش موجودة في أي حتة تانية</small></div></div>
  <div class="palgrid">${PALS2.map((p,i)=>{const lock=i>S.u,st=Object.keys(PGAMES).reduce((a,g)=>a+(S.s[p.id+'|'+g]||0),0);
    return`<button type="button" class="palc ${lock?'lock':''}" data-act="${lock?'pallock':'pal'}" data-arg="${p.id}" style="--a:${p.c1};--b:${p.c2}">${palAv(p)}<b>${esc(p.n)}</b><small>${lock?(i===S.u+1?(pr=>'🔒 اكسب '+esc(PALS2[i-1].n)+' '+Math.min(pr.w,PALNEED.w)+'/'+PALNEED.w+' · ⭐ '+Math.min(pr.st,PALNEED.st)+'/'+PALNEED.st)(palProg(S,PALS2[i-1])):'🔒 مقفول'):esc(p.t)}</small><span class="palst">${st?'نجومك ضده: '+'⭐'.repeat(Math.min(9,st))+' ('+Math.min(9,st)+'/9)':'صعوبته: '+'●'.repeat(i+1)+'○'.repeat(Math.max(0,PALS2.length-i-1))}</span></button>`}).join('')}</div>
  <div class="card duvs"><h3 style="margin:0 0 4px">👥 العبهم ضد صحابك</h3><p class="small mute" style="margin:0 0 10px">المزاد وشد الحبل ضد صاحبك جنبك، أو أونلاين، أو بلوتوث، أو منافس عشوائي</p>
   ${Object.entries(DUG).map(([k,g])=>`<div class="durow"><div class="duttl"><span class="pgi">${g.ic}</span><b>${g.n}</b></div><div class="dubtns"><button class="btn g sm" data-act="dulocal" data-arg="${k}">📱 على نفس الموبايل</button><button class="btn b sm" data-act="duon" data-arg="${k}">🌐 أونلاين وبلوتوث</button></div></div>`).join('')}</div>
  <div class="card small"><b>🎮 الألعاب:</b> ${Object.values(PGAMES).map(g=>g.ic+' '+g.n).join(' · ')}. كل رفيق بيلعب بطريقته، واكسب أي لعبة ضده عشان تفتح اللي بعده. <button class="lnk" data-act="tut" data-arg="pals">🎬 الشرح</button></div>`,'pals')}
function palPick(id){const p=PALS2.find(x=>x.id===id);if(!p)return;const S=palSt();
  show(`<div class="palme" style="--a:${p.c1};--b:${p.c2}">${palAv(p,'big')}<h2>${esc(p.n)}</h2><small>${esc(p.t)}</small><div class="palsay">${esc(p.hi)}</div></div>
  <div class="pglist">${Object.entries(PGAMES).map(([k,g])=>`<button type="button" class="pgc" data-act="palgo" data-arg="${p.id}|${k}"><span class="pgi">${g.ic}</span><span class="pgt"><b>${g.n}</b><small>${g.d}</small></span><span class="pgs">${'⭐'.repeat(S.s[p.id+'|'+k]||0)||'—'}</span></button>`).join('')}</div>
  <button class="btn g w" data-act="pals">↩ كل الرفقاء</button>`,'palpick')}
function palEnd(won,score,stars,draw){if(draw)won=false;markPlayed();const p=PG.p,S=palSt(),k=p.id+'|'+PG.g,i=PALS2.findIndex(x=>x.id===p.id);if(won){S.pw=S.pw||{};S.pw[p.id]=(S.pw[p.id]||0)+1}S.g=(S.g||0)+1;P.games++;
  let coins=0,unl='';if(won){S.w=(S.w||0)+1;coins=25+i*15;S.s[k]=Math.max(S.s[k]||0,stars);if(S.u===i&&i<PALS2.length-1){const pr=palProg(S,p);if(pr.w>=PALNEED.w&&pr.st>=PALNEED.st){S.u=i+1;unl=PALS2[i+1].n}else unl='';S.nextMsg=`عشان تفتح ${PALS2[i+1].n}: اكسب ${p.n} ${PALNEED.w} مرات (${Math.min(pr.w,PALNEED.w)}/${PALNEED.w}) واجمع ${PALNEED.st} نجوم (${Math.min(pr.st,PALNEED.st)}/${PALNEED.st})`}}else coins=draw?12+i*6:5+i*2;
  addCoins(coins);P.xp+=won?30+i*12:draw?20+i*5:12;bump('palGames');if(won){bump('palWins');P.wins++;if(PG.g==='auction')bump('aucWins');if(PG.g==='tug')bump('tugWins')}save();drawMe();try{checkAch()}catch(e){}const g=PGAMES[PG.g];
  const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card center"><div style="font-size:52px">${won?'🏆':draw?'🤝':'😅'}</div><h3>${won?'كسبت '+esc(p.n)+'!':draw?'تعادل مع '+esc(p.n)+'!':esc(p.n)+' كسب'}</h3><p class="mute small" style="margin:0">${g.ic} ${g.n} · ${esc(score)}</p>
   ${won?`<div style="font-size:26px;margin:6px 0">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>`:''}<div class="palsay sm">${palAv(p,'s')}<span>${esc(won?p.lose:draw?(p.draw||'متعادلين… نعيدها ونشوف مين الأشطر؟'):p.win)}</span></div><p>🪙 +${coins}</p>${unl?`<p class="palunl">🔓 فتحت رفيق جديد: <b>${esc(unl)}</b></p>`:won&&S.u===i&&i<PALS2.length-1?`<p class="small mute">🔒 ${esc(S.nextMsg||'')}</p>`:''}
   <div class="grid2"><button class="btn y" data-x="again">🔁 تاني</button><button class="btn g" data-x="back">الرفقاء</button></div></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;d.remove();if(b.dataset.x==='again')palGo(p.id+'|'+PG.g);else pals()});if(won)try{burst(d.querySelector('.card'),60,{r:200})}catch(e){}}
function palGo(a){const [id,g]=String(a).split('|'),p=PALS2.find(x=>x.id===id);if(!p||!PGAMES[g])return;const i=PALS2.indexOf(p);if(i>palSt().u)return toast('🔒 لسه مقفول');stopTimers();clearTimeout(PG&&PG.tm);clearInterval(PG&&PG.iv);
  /* كل ما تكسب الرفيق ده بيصعب سنة صغيرة جدًا (بحد أقصى) */
  const pp=(()=>{const w=Math.min(10,(palSt().pw||{})[p.id]||0);return w?{...p,acc:Math.min(.97,p.acc+w*.008),spd:Math.max(.5,p.spd*(1-w*.008)),oops:Math.max(.03,p.oops-w*.006),bid:Math.min(1,p.bid+w*.006)}:p})();
  PG={p:pp,g,used:new Set(),me:0,op:0,r:0};if(g==='auction')auNew();else tgNew()}
const palHead=(extra='')=>{const p=PG.p;return`<div class="pghd" style="--a:${p.c1};--b:${p.c2}"><span class="pgme">${avHTML(P,'s')}<b>${PG.me}</b></span><span class="pgvs">${PGAMES[PG.g].ic} ${PGAMES[PG.g].n}${extra}</span><span class="pgop"><b>${PG.op}</b>${palAv(p,'s')}</span></div>`};
const palSay=t=>`<div class="palsay sm">${palAv(PG.p,'s')}<span>${esc(t)}</span></div>`;
/* كلام الرفيق على قد اللعبة: مزايدة في المزاد، وشد في شد الحبل */
const palQuip=()=>rnd(PG.g==='tug'?(PG.p.qt||PG.p.q):(PG.p.qa||PG.p.q));
/* ---------- 🔨 مزاد الكلمات ---------- */
const AUR=3;
const palAlive=()=>{if(PG&&SCR==='pal')return true;if(PG){PG.done=1;clearTimeout(PG.tm);clearInterval(PG.iv)}return false};
function auNew(){PG.r=0;auRound()}
function auRound(){if(PG.r>=AUR)return palEnd(PG.me>PG.op,PG.me+' - '+PG.op,PG.me>=PG.op+4?3:PG.me>=PG.op+2?2:1,PG.me===PG.op);PG.r++;PG.used=PG.used||new Set();const q=auQ(PG.used,()=>palQ(10)||palQ(6));PG.q=q;PG.bid=0;PG.by=-1;PG.phase='bid';
  const n=wordsFor(q.c,q.L).length,p=PG.p;PG.kw=knownWords(q.c,q.L,p.acc);PG.max=AUMAX;PG.cap=Math.max(1,Math.min(PG.max,Math.round(Math.min(PG.kw.length,16)*p.acc*.75*(.7+Math.random()*.6))));
  PG.who=PG.r%2?0:1;PG.say=PG.who===0?'إنت تبدأ المزاد':palQuip();auDraw();if(PG.who===1)PG.tm=setTimeout(auBot,1200+Math.random()*1000*p.spd)}
function auDraw(){const q=PG.q;
  show(`${palHead(` · جولة ${PG.r}/${AUR}`)}<div class="card center auq"><span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b><div class="aubid">${PG.bid?`آخر مزايدة: <b>${PG.bid}</b> ${PG.bid>2?'كلمات':'كلمة'} ${PG.by===0?'منك':'من '+esc(PG.p.n)}`:'لسه محدش زايد'}</div></div>
   ${PG.say?palSay(PG.say):''}
   ${PG.who===0?`<div class="aubtns">${Array.from({length:AUMAX},(_,i)=>i+1).filter(x=>x>PG.bid&&x<=PG.max).map(x=>`<button class="btn ${x===PG.bid+1?'y':'b'} sm" data-act="aubid" data-arg="${x}">${x}</button>`).join('')}</div>${PG.bid?`<button class="btn g w" data-act="aupass">✋ سيبهاله: يقول ${PG.bid}</button>`:''}<p class="small mute center">زايد بعدد الكلمات اللي تقدر تكتبها. اللي يرسى عليه المزاد لازم يقولهم كلهم، ولو وقع النقط تروح للتاني.</p>`:`<p class="center mute">⏳ ${esc(PG.p.n)} بيفكر…</p>`}`,'pal')}
function auBot(){if(!palAlive()||PG.g!=='auction'||PG.phase!=='bid')return;const p=PG.p,want=Math.max(1,Math.round(PG.cap*(.6+p.bid*.55)));
  if(PG.bid&&(PG.bid>=want||PG.bid>=PG.max)){PG.say=`خليها عليك… ورّيني ${PG.bid} كلمات 😏`;return auDo(0)}
  const nb=Math.min(PG.max,PG.bid+1+(Math.random()<p.bid*.3?1:0));PG.bid=nb;PG.by=1;PG.who=0;PG.say=`أنا أقدر أقول ${nb}! ${Math.random()<.4?palQuip():''}`;auDraw()}
function auDo(who){PG.phase='do';PG.who=-1;const need=PG.bid,q=PG.q;
  if(who===1){const ws=shuffle(PG.kw||knownWords(q.c,q.L,PG.p.acc)).slice(0,30),p=PG.p;const ok=need<=PG.cap&&Math.random()>p.oops*.5||Math.random()<.1;const reach=ok?need:Math.max(0,Math.min(need-1,PG.cap));let k=0,oo=false;
    show(`${palHead()}<div class="card center auq"><span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b><div class="aubid">${esc(PG.p.n)} لازم يقول <b>${need}</b> كلمات</div></div><div class="auwords" id="auw"></div>${palSay('شوف وتعلّم')}`,'pal');
    PG.iv=setInterval(()=>{if(!palAlive())return;const e=$('#auw');if(!e)return;if(k<reach){e.insertAdjacentHTML('beforeend',`<span class="auwd">${esc(ws[k])}</span>`);k++}else{clearInterval(PG.iv);if(k<need&&!oo){oo=true;e.insertAdjacentHTML('beforeend',`<span class="auwd bad">${esc(rnd(p.miss))} ✗</span>`)}auRes(k>=need,1)}},(1500+Math.random()*1800)*PG.p.spd)}
  else{PG.words=[];const T=10+need*6;PG.dl=Date.now()+T*1000;
    show(`${palHead()}<div class="card center auq"><span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b><div class="aubid">اكتب <b>${need}</b> كلمات · <span id="aut">${T}</span> ث</div></div><div class="auwords" id="auw"></div>
     <form id="auf" class="row" style="flex-wrap:nowrap" autocomplete="off"><input type="text" id="aui" maxlength="30" style="flex:1" placeholder="كلمة بحرف ${showL(q.L)}…" enterkeyhint="send"><button class="btn y">✓</button></form><p class="small mute" id="aum"></p>`,'pal');
    const i=$('#aui');if(i)i.focus({preventScroll:true});const add=w=>{PG.words.push(w);P.correct=(P.correct||0)+1;bump('okAns');$('#auw').insertAdjacentHTML('beforeend',`<span class="auwd me">${esc(w)}</span>`);if(PG.words.length>=need){clearInterval(PG.iv);auRes(true,0)}};
    $('#auf').addEventListener('submit',async e=>{e.preventDefault();const inp=$('#aui'),w=inp.value.trim(),m=$('#aum');if(!w)return;{const dp=auDup(PG.words,w,PG.q&&PG.q.c);if(dp){m.textContent=key(dp)===key(w)?'قلتها قبل كده':`دي نفس «${dp}» اللي قلتها — هات نوع تاني`;return inp.select()}}
      const v=validate(q.c,w,q.L);inp.value='';if(v.s==='ok'){m.textContent='';return add(w)}if(!starts(w,q.L)){m.textContent='✕ لازم تبدأ بحرف '+showL(q.L);return}
      m.textContent='🔎 بندوّر عليها في النت…';const ok=await palWeb(q.c,w,q.L);if(!PG||PG.phase!=='do')return;if(ok){m.textContent='✅ لقيناها في النت';try{shareWord(q.c,w,'web')}catch(x){}add(w)}else{reportWord(q.c,w);m.innerHTML='✕ ملقيناهاش <button type="button" class="lnk objb" id="pobj">✋ اعتراض</button>';const b=$('#pobj');if(b)b.onclick=()=>{if(!PG||PG.phase!=='do')return;bump('objections');try{shareWord(q.c,w,'objection')}catch(x){}m.textContent='✅ حسبناهالك، وبعتناها تتراجع';add(w)}}});
    PG.iv=setInterval(()=>{if(!palAlive())return;const l=Math.max(0,Math.ceil((PG.dl-Date.now())/1000)),t=$('#aut');if(t)t.textContent=l;if(l<=0){clearInterval(PG.iv);auRes(false,0)}},250)}}
function auRes(ok,who){if(PG.phase!=='do')return;const pts=PG.bid;if(ok){if(who===0)PG.me+=pts;else PG.op+=pts}else{if(who===0)PG.op+=pts;else PG.me+=pts}PG.phase='';
  const t=who===0?(ok?`✅ قلت ${pts} كلمات! +${pts} ليك`:`❌ ماكملتش ${pts}، +${pts} لـ${PG.p.n}`):(ok?`😮 ${PG.p.n} قال ${pts} كلمات، +${pts} ليه`:`😂 ${PG.p.n} وقع! +${pts} ليك`);
  toast(t);PG.tm=setTimeout(()=>{if(palAlive()&&PG.g==='auction')auRound()},1700)}
/* ---------- 🪢 شد الحبل ---------- */
function tgNew(){PG.pos=0;PG.end=Date.now()+75000;tgQ();const loop=()=>{if(!palAlive()||PG.g!=='tug')return;const p=PG.p,t=(3200+Math.random()*6000)*p.spd/(.45+p.acc*.6);PG.tm=setTimeout(()=>{if(!palAlive()||PG.g!=='tug'||PG.done)return;if(Math.random()<p.acc){PG.pos-=2;PG.op++;tgPull('op');if(Math.random()<.55){const m=$('#tgm');if(m){m.textContent=PG.p.ic+' '+palQuip();m.classList.add('tgsay')}}}loop()},t)};loop();
  PG.iv=setInterval(()=>{if(!palAlive()||PG.g!=='tug')return;const l=Math.max(0,Math.ceil((PG.end-Date.now())/1000)),e=$('#tgt');if(e)e.textContent=l;if(l<=0)tgFin()},250)}
function tgQ(){const q=palQ(5);PG.q=q;PG.t0=Date.now();const b=$('#tgq');if(b&&$('#tgf')){b.innerHTML=`<span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b>`;const i=$('#tgi');if(i){i.value='';i.focus({preventScroll:true})}}else tgDraw()}
/* أفاتار جوه رسمة شد الحبل (أفاتارك الحقيقي، مش إيموجي)، ومقصوص دايرة */
let SVGAVN=0;function svgAv(av,cx,cy,r,photo){const k='sva'+(++SVGAVN);
  if(photo)return`<clipPath id="${k}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r+2}" fill="#fff"/><image href="${esc(photo)}" x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" clip-path="url(#${k})" preserveAspectRatio="xMidYMid slice"/>`;
  const h=avIn(av||'🙂');if(/^<svg/.test(h)){const inner=h.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');return`<circle cx="${cx}" cy="${cy}" r="${r+2}" fill="#fff"/><svg x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" viewBox="0 0 100 100"><clipPath id="${k}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#${k})">${inner}</g></svg>`}
  return`<circle cx="${cx}" cy="${cy}" r="${r+2}" fill="#fff" opacity=".9"/><text x="${cx}" y="${cy+r*.36}" font-size="${r*1.25}" text-anchor="middle">${h}</text>`}
function tgRope(){const x=Math.max(-10,Math.min(10,PG.pos));return`<svg viewBox="0 0 300 90" class="tgsvg"><line x1="150" y1="8" x2="150" y2="82" stroke="currentColor" stroke-dasharray="4 4" opacity=".35"/><rect x="${150-60}" y="70" width="4" height="14" fill="#e11d48"/><rect x="${150+56}" y="70" width="4" height="14" fill="#16a34a"/>
  <g style="transform:translateX(${x*1.5}px);transition:transform .45s cubic-bezier(.3,1.5,.5,1)"><path d="M52 45Q150 ${48+Math.abs(x)} 248 45" stroke="#a16207" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52 45Q150 ${48+Math.abs(x)} 248 45" stroke="#fcd34d" stroke-width="2" stroke-dasharray="6 7" fill="none"/><circle cx="${150+x*4.5}" cy="${47+Math.abs(x)/2}" r="8" fill="#e11d48" stroke="#fff" stroke-width="2" style="transition:cx .45s"/>
  ${svgAv(PG.p.ic,34,45,17)}${svgAv(P.avatar,266,45,17,P.photo)}</g></svg>`}
function tgDraw(){const q=PG.q;show(`${palHead()}<div class="card tgbox">${tgRope()}<div class="row sp small"><span>ناحيتك ➡</span><b>⏱ <span id="tgt">${Math.max(0,Math.ceil((PG.end-Date.now())/1000))}</span></b><span>⬅ ناحية ${esc(PG.p.n)}</span></div></div>
  <div class="card center auq" id="tgq"><span class="mini">${showL(q.L)}</span><b>${esc(catOf(q.c).name)}</b></div>
  <form id="tgf" class="row" style="flex-wrap:nowrap" autocomplete="off"><input type="text" id="tgi" maxlength="30" style="flex:1" placeholder="اكتب بسرعة!" enterkeyhint="send"><button class="btn y">شد!</button></form><div class="row" style="justify-content:space-between"><span class="small mute" id="tgm">كل إجابة صح = شدّة، وأسرع من 4 ثواني = شدّة أقوى</span><button class="lnk" data-act="tgskip">تخطّي ⟳</button></div>`,'pal');
  const i=$('#tgi');if(i)i.focus({preventScroll:true});$('#tgf').addEventListener('submit',e=>{e.preventDefault();if(!PG||PG.done)return;const w=$('#tgi').value.trim();if(!w)return;const q=PG.q,v=validate(q.c,w,q.L);
    const hit=()=>{const f=Date.now()-PG.t0<4000;PG.pos+=f?3:2;PG.me++;tgPull('me');if(!PG.done)tgQ()};const m=$('#tgm');
    if(v.s==='ok')return hit();if(!starts(w,q.L)){if(m)m.textContent='✕ لازم تبدأ بحرف '+showL(q.L);return $('#tgi').select()}
    if(m)m.textContent='🔎 بندوّر عليها في النت…';palWeb(q.c,w,q.L).then(ok=>{if(!PG||PG.done||PG.q!==q)return;if(ok){try{shareWord(q.c,w,'web')}catch(x){}hit()}else{reportWord(q.c,w);if(m){m.innerHTML='✕ ملقيناهاش <button type="button" class="lnk objb" id="pobj">✋ اعتراض</button>';const b=$('#pobj');if(b)b.onclick=()=>{if(!PG||PG.done||PG.q!==q)return;bump('objections');try{shareWord(q.c,w,'objection')}catch(x){}m.textContent='✅ حسبناهالك، وبعتناها تتراجع';hit()}}}})})}
function tgPull(who){const svg=document.querySelector('.tgbox');if(svg)svg.outerHTML=`<div class="card tgbox">${tgRope()}<div class="row sp small"><span>ناحيتك ➡</span><b>⏱ <span id="tgt">${Math.max(0,Math.ceil((PG.end-Date.now())/1000))}</span></b><span>⬅ ناحية ${esc(PG.p.n)}</span></div></div>`;
  const h=$('.pghd');if(h)h.outerHTML=palHead();if(PG.pos>=10||PG.pos<=-10)tgFin()}
function tgFin(){if(!PG||PG.done)return;PG.done=1;clearTimeout(PG.tm);clearInterval(PG.iv);const won=PG.pos>0;palEnd(won,PG.me+' شدّة ضد '+PG.op,PG.pos>=10&&Date.now()<PG.end-30000?3:PG.pos>=10?2:1,PG.pos===0)}
Object.assign(A,{pals:()=>pals(),pal:id=>palPick(id),palgo:a=>palGo(a),pallock:id=>{const S=palSt(),i=PALS2.findIndex(x=>x.id===id),pv=PALS2[i-1];if(!pv)return;const pr=palProg(S,pv);toast(`🔒 اكسب ${pv.n} ${PALNEED.w} مرات (${Math.min(pr.w,PALNEED.w)}/${PALNEED.w}) واجمع معاه ${PALNEED.st} نجوم (${Math.min(pr.st,PALNEED.st)}/${PALNEED.st})`)},aubid:n=>{if(!PG||PG.g!=='auction'||PG.phase!=='bid'||PG.who!==0)return;n=+n;if(n<=PG.bid||n>PG.max)return;PG.bid=n;PG.by=0;PG.who=1;PG.say='';auDraw();PG.tm=setTimeout(auBot,900+Math.random()*1300*PG.p.spd)},aupass:()=>{if(!PG||PG.phase!=='bid'||PG.who!==0||!PG.bid)return;auDo(1)},tgskip:()=>{if(PG&&PG.g==='tug'&&!PG.done){PG.pos-=1;tgQ()}}});

/* ====== 🔨🪢 المزاد وشد الحبل ضد صاحبك: أونلاين · بلوتوث · نفس الموبايل · منافس عشوائي ======
   المضيف (أو الموبايل نفسه في «نفس الموبايل») هو اللي ماسك الحسبة، والتاني بيبعت حركاته بس. */
let DU=null;const DUG={auction:{ic:'🔨',n:'مزاد الكلمات'},tug:{ic:'🪢',n:'شد الحبل'}};const DUT=90;const duRounds=()=>{const v=P.set.duR;return [1,2,3,5].includes(+v)?+v:1+Math.floor(Math.random()*3)};
const duSend=m=>{if(!DU||DU.local)return;if(NET.host)netAll(m);else netSend(m)};
const duCan=i=>DU&&(DU.local||i===DU.meI);
const duNm=i=>DU.local?esc(DU.players[i].name):i===DU.meI?'إنت':esc(DU.players[i].name);
const duMine=i=>!DU.local&&i===DU.meI;const duTo=i=>duMine(i)?'ليك':'لـ'+esc(DU.players[i].name);
/* المزاد: 30% من الأسئلة سهلة وإجاباتها كتير (اسم ولد بالألف، سمك بالسين…) عشان يبقى فيه مزايدة حامية لحد 15 */
const AUEASY=['boy','girl','animal','country','fruit','food','fish','club','egplayer','player','job','city','veg','object','body','brand','bird','color','sweet','drink'],AUMAX=15;
/* 🔥 أسئلة نارية للمزاد: خانة كبيرة + حرف ليه إجابات كتير (زي سمك بحرف ب أو س أو ا) عشان المزايدة تولّع.
   كل ما الحرف فيه كلمات أكتر فرصته أكبر، ومن غير ما يتكرر سؤال اتسأل قريب */
function auStrongQ(used){const dc=dictCats(),cs=AUEASY.filter(x=>dc.includes(x)),opts=[];
  for(const c of cs)for(const l of LETTERS){if(HARD.includes(l)||used.has(c+'|'+l)||qRecent(c,l))continue;const n=wordsFor(c,l).length;if(n>=35)opts.push([c,l,n])}
  if(!opts.length)return null;const top=opts.sort((a,b)=>b[2]-a[2]).slice(0,120);const pk=freshPick(top,([c,l,n])=>Math.pow(n,1.6)*wQ(c,l)*(FRm().lc===c?.15:1));used.add(pk[0]+'|'+pk[1]);useMark(pk[0],pk[1]);return{c:pk[0],L:pk[1],easy:1,hot:1}}
const auQ=(used,fb)=>(Math.random()<.9&&auStrongQ(used))||auEasyQ(used)||fb();
function auEasyQ(used,mark){const dc=dictCats();for(let t=0;t<60;t++){const c=rnd(AUEASY.filter(x=>dc.includes(x)));if(!c)break;const ls=LETTERS.filter(l=>!HARD.includes(l)&&wordsFor(c,l).length>=22&&!used.has(c+'|'+l)&&(t>40||!qRecent(c,l)));if(ls.length){const L=rnd(ls);used.add(c+'|'+L);useMark(c,L);return{c,L,easy:1}}}return null}
function duQ(min){for(let t=0;t<90;t++){const c=freshPick(dictCats(),wC),ls=LETTERS.filter(l=>!HARD.includes(l)&&wordsFor(c,l).length>=min&&!DU.used.has(c+'|'+l)&&(t>60||!qRecent(c,l)));
  if(ls.length){const L=freshPick(ls,l=>wL(l)*wQ(c,l));DU.used.add(c+'|'+L);useMark(c,L);return{c,L}}}return{c:'animal',L:'ق'}}
