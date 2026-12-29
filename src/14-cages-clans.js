function openCage(i){i=+i;const c=CAGE[i];P.cgot=P.cgot||[];if(P.cgot.includes(i))return;if((P.keys||0)<c[7])return toast(`محتاج ${c[7]} مفاتيح، معاك ${P.keys||0}`);
  ask('تفتح قفص '+c[0]+'؟',`هيتخصم ${c[7]} مفاتيح.`,()=>{P.keys-=c[7];P.cgot.push(i);bump('cagesOpened');save();checkAch();
    cageFX(i)},'افتح')}
function buyKey(n){n=+n;const left=CAGE.map((c,i)=>(P.cgot||[]).includes(i)?0:c[7]).reduce((a,b)=>a+b,0)-(P.keys||0);if(left<=0)return toast(P.keys?'🔑 المفاتيح اللي معاك كفاية تفتح كل الأقفاص الباقية':'🎉 فتحت كل الأقفاص! مش محتاج مفاتيح تاني');if(n>left)n=left;const cost=keyPrice()*n;if(P.coins<cost)return toast(`محتاج ${cost} عملة`);P.coins-=cost;P.keys=(P.keys||0)+n;save();toast(`🔑 +${n} مفتاح`);keep(SCR==='cages'?cages:avatars)}

/* ====== الكارت المجهول (كل 12 ساعة) ====== */
const MYSTAV=[['الكائن المجهول','#000000','#4a148c','none','huge','flat','spots'],['شبح الحروف','#0b0f1a','#eceff1','tiny','huge','flat',''],['الطاووس الكوني','#1a0033','#00e5ff','tuft','big','bill','spots'],['ثعلب الشفق','#0d1b2a','#ff6d00','point','big','nose','white']];
MYSTAV.forEach((_,i)=>{TIER['m:'+i]='legend'});
const MYST_H=12*36e5,mystLeft=()=>Math.max(0,(P.myst||0)+MYST_H-tnow());
/* جوايز الكارت المجهول (اتقوّت: مفيش بسكوتة بـ5 عملات تاني). وكل 5 كروت = أفاتار حصري مضمون من «أسياد الكارت» */
const MPRZ=[[22,'عملات',()=>{const n=150+Math.floor(Math.random()*250);addCoins(n);return['🪙',n+' عملة']}],[13,'XP',()=>{const n=150+Math.floor(Math.random()*200);P.xp+=n;return['⭐',n+' XP']}],
 [16,'كروت',()=>{const ks=Object.keys(CARDS).filter(k=>!SPECIAL.includes(k));P.cards=P.cards||{};const g=[];for(let i=0;i<3;i++){const k=rnd(ks);P.cards[k]=(P.cards[k]||0)+1;g.push(CARDS[k][0])}return['💪','3 كروت قوة '+g.join(' ')]}],[11,'مفاتيح',()=>{P.keys=(P.keys||0)+2;return['🔑','2 مفتاح أقفاص']}],
 [14,'هدية كبيرة',()=>{addCoins(400);P.xp+=200;return['🎀','400 عملة و200 XP']}],
 [8,'كنز',()=>{const n=900+Math.floor(Math.random()*700);addCoins(n);return['💰',n+' عملة!']}],[7,'قدرة خاصة',()=>{P.cards=P.cards||{};const g=[];for(let i=0;i<2;i++){const k=rnd(SPECIAL);P.cards[k]=(P.cards[k]||0)+1;g.push(CARDS[k][0])}return['🔮','قدرتين خاصين '+g.join(' ')]}],
 [5,'مفاتيح',()=>{P.keys=(P.keys||0)+5;return['🗝','5 مفاتيح أقفاص!']}],[2,'الكنز الملكي',()=>{addCoins(5000);return['🏺','الكنز الملكي! 5000 عملة']}]];
const CLEVERY=5;
const clLeft=()=>CL.map((_,i)=>'c:'+i).filter(x=>!(P.cav||[]).includes(x));
const mystToAv=()=>CLEVERY-((P.mystN||0)%CLEVERY);
function clGive(){P.cav=P.cav||[];const L=clLeft();if(!L.length){addCoins(3000);return['💎','3000 عملة (عندك كل أسياد الكارت!)']}const a=rnd(L);P.cav.push(a);return['👑',clName(+a.slice(2))+' — أفاتار حصري!',a]}
const MRARE=new Set(['كنز','قدرة خاصة','الكنز الملكي']);
function mystCard(){const ready=!mystLeft();return`<div class="card myst row" style="flex-wrap:nowrap"><span class="mcard ${ready?'glow':''}">${MYSTSVG}</span><div style="flex:1"><b>الكارت المجهول</b><div class="small mute">${ready?'جاهز! عملات وكنوز وكروت، والكنز الملكي 5000':'الجاي بعد '}${ready?'':`<b data-cd12>${hms(mystLeft())}</b>`}</div>${clLeft().length?`<div class="clprog"><span>${[...Array(CLEVERY)].map((_,k)=>`<i class="${k<CLEVERY-mystToAv()?'on':''}"></i>`).join('')}</span><small>👑 ${mystToAv()===1?'الكارت الجاي فيه أفاتار حصري!':'أفاتار حصري بعد '+mystToAv()+' كروت'}</small></div>`:''}</div>${ready?'<button class="btn y sm" data-act="myst">اقلبه</button>':''}</div>`}
function openMyst(){if(mystLeft())return;P.myst=tnow();const tot=MPRZ.reduce((a,x)=>a+x[0],0);let r=Math.random()*tot,pick=MPRZ[0];for(const x of MPRZ){if((r-=x[0])<0){pick=x;break}}
  P.mystN=(P.mystN||0)+1;const lord=P.mystN%CLEVERY===0&&clLeft().length>0;const [ic,txt,av]=lord?clGive():pick[2]();bump('mysts');save();checkAch();const rare=lord||MRARE.has(pick[1]);
  cardFX({rare,items:[av?{av,t:txt,n:txt}:{ic,t:txt,n:txt}],title:av&&/^c:/.test(av)?'👑 سيد جديد انضم لمجموعتك!':rare?'🌟 جايزة نادرة!':'جايزتك',txt:esc(txt),note:'الكارت الجاي بعد 12 ساعة'+(clLeft().length?` · 👑 أفاتار حصري بعد ${mystToAv()} ${mystToAv()===1?'كارت':'كروت'}`:''),
   btns:(av?[['استخدمه','y',()=>{P.avatar=av;P.photo='';save();home()}]]:[]).concat([['تمام','g',home]])})}

/* ====== جني الحروف (اسأل اللعبة) ====== */
let GQ={c:'animal',L:'س'};
const GLIM=10;function gnState(){if(!P.gn||P.gn.d!==today())P.gn={d:today(),n:0,seen:[]};return P.gn}
function genie(go){const cs=CATS.filter(c=>(c.d||c.b)&&catOn(c)),g=gnState(),gk=GQ.c+'|'+GQ.L,lim=gnLim();let seen=g.seen.includes(gk);
  if(go===true&&!seen){if(g.n>=lim)return genie();g.seen.push(gk);g.n++;seen=true;save()}
  const ws=seen?shuffle(wordsFor(GQ.c,GQ.L)):[],left=lim-g.n;
  show(`<div class="gnth"><div class="gnhero"><div class="gnlamp">🧞</div><div class="gnht"><h2>جني الحروف</h2><small>اختار خانة وحرف، ودوس «اسأل الجني» يقولك كل اللي يعرفه</small></div></div>
  <div class="gnl"><span>🌟 فاضلك <b>${left}</b> من ${lim} سؤال النهارده</span><div class="bar"><i style="width:${left/lim*100}%"></i></div><small>اختيار الخانة والحرف ببلاش، والبحث بيتحسب بس لما تدوس «اسأل الجني». البحث اللي عملته قبل كده النهارده ببلاش.</small></div>
  <div class="card gncard"><h3 style="margin-bottom:8px">الخانة</h3><select id="gqc" class="gnsel">${cs.map(c=>`<option value="${c.id}" ${c.id===GQ.c?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
  <h3 style="margin:12px 0 8px">الحرف</h3><div class="lgrid">${LETTERS.map(l=>`<button class="chip ${l===GQ.L?'on':''}" data-act="gql" data-arg="${l}">${showL(l)}</button>`).join('')}</div>
  ${seen?'':left>0?`<button class="btn w gngo" data-act="gqgo">🔮 اسأل الجني: ${esc(catOf(GQ.c).name)} بحرف «${showL(GQ.L)}»</button>`:''}</div>
  ${!seen&&left<=0?`<div class="card center gncard"><div style="font-size:44px">😴</div><h3>الجني تعب النهارده!</h3><p class="mute">خلصت الـ${lim} سؤال بتوع النهارده. ارجع بكرة والجني هيكون صاحي.</p>${BOOSTCAP['gnx']&&boostToday('gnx')>=BOOSTCAP['gnx']?`<p class="small mute" style="margin:10px 0 0">🔒 اشتريت البحثين الزيادة بتوع النهارده — ارجع بكرة</p>`:`<button class="ubuy" data-act="ubuy" data-arg="gnx"><span>🧞</span><b>صحّي الجني بسؤال زيادة</b><i class="gem"></i>100</button>`}</div>`:''}
  ${seen?`<div class="card gncard gnres"><div class="row sp"><h3>${esc(catOf(GQ.c).name)} بحرف «${showL(GQ.L)}»</h3><span class="badge k">${ws.length}</span></div>
  ${ws.length?`<p class="small mute" style="margin:4px 0 8px">اضغط على أي كلمة تتحفظ في دفترك 📒</p><div class="chips">${ws.slice(0,60).map(w=>`<button class="chip" data-act="gqsave" data-arg="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:'<p class="mute">🧞 الجني مش عارف ولا كلمة بالحرف ده في الخانة دي… لو تعرف واحدة ابعتها في 💬 الملاحظات!</p>'}</div>`:''}</div>`,'genie');
  $('#gqc').onchange=e=>{GQ.c=e.target.value;keep(genie)};if(go===true){const r=$('.gnres');if(r)setTimeout(()=>{try{r.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}},120)}}

/* ====== إحصائيات الشهر للعشيرة ====== */
const monthStats=()=>{const m=today().slice(0,7),h=(P.history||[]).filter(x=>String(x.d).startsWith(m));return{m,pts:h.reduce((a,x)=>a+(+x.s||0),0),w:h.filter(x=>x.o==='win').length,g:h.length}};
function clanStatSend(){if(!P.clan)return;const now=Date.now();if(P.cstAt&&now-P.cstAt<3*36e5)return;P.cstAt=now;const st=monthStats();P.clan.members.forEach(m=>{if(m.id!==P.id)clanSend(m.id,{kind:'clan_stat',cid:P.clan.id,st})})}
function clanStats(){const c=P.clan;if(!c)return'';const m=today().slice(0,7),me=monthStats();const rows=c.members.map(x=>{const s=x.id===P.id?me:((P.cst||{})[x.id]||{});return{...x,s:s.m===m?s:{pts:0,w:0,g:0}}}).sort((a,b)=>b.s.pts-a.s.pts);const mx=Math.max(1,...rows.map(r=>r.s.pts));
  return`<div class="card"><h3 style="margin-bottom:8px">📊 ترتيب الشهر</h3>${rows.map((r,k)=>`<div class="crow"><span class="n">${['🥇','🥈','🥉'][k]||k+1}</span><span class="av s">${avIn(r.av||'🙂')}</span><div style="flex:1"><b>${esc(r.name)}</b><div class="bar" style="height:7px"><i style="width:${r.s.pts/mx*100}%"></i></div><span class="small mute">${r.s.g} ماتش · ${r.s.w} فوز</span></div><b class="disp" style="font-size:22px">${r.s.pts}</b></div>`).join('')}
  <p class="small mute" style="margin:6px 0 0">النقط بتتحدث لما كل عضو يفتح اللعبة.</p></div>`}

/* ====== البروفايل الجديد ====== */
function profile(){
  const L=lvl(P.xp),tot=P.wins+P.losses+P.draws,wr=Math.round(P.wins/Math.max(1,tot)*100),avg=Math.round(P.points/Math.max(1,P.games));
  const cs=Object.entries(P.cS).filter(([,s])=>s.t>=3).map(([c,s])=>[c,s.k/s.t,s.t,s.n?s.ms/s.n:0]);const srt=cs.slice().sort((a,b)=>b[1]-a[1]||(a[3]||9e9)-(b[3]||9e9)||b[2]-a[2]);const half=Math.ceil(srt.length/2);const easy=srt.slice(0,Math.min(5,half));const hard=srt.slice(half).reverse().filter(x=>x[1]<1||x[3]>0).slice(0,5);const allOk=cs.length&&cs.every(x=>x[1]===1);
  const ls=Object.entries(P.lS).filter(([,s])=>s.g>=2).map(([l,s])=>[l,s.p/s.g]).sort((a,b)=>b[1]-a[1]);
  const modes={};(P.history||[]).forEach(h=>modes[h.m]=(modes[h.m]||0)+1);const fav=Object.entries(modes).sort((a,b)=>b[1]-a[1])[0];
  /* أسامي الألعاب زي ما هي جوه اللعبة (مش الأسامي الإنجليزي اللي بتتسجل بيها) */const MN={one:'ماراثون الخانة',oneb:'لوحة الماراثون',rescue:'أنقذه',speed:'معركة السرعة',solo:'ضد الوقت',bots:'ضد الكمبيوتر',local:'مع الصحاب',online:'أونلاين',daily:'التحدي اليومي',chal:'تحدي بكود',journey:'الرحلة',mix:'العشوائي',teams:'الفرق',train:'التدريب',wordle:'حزّر فزّر',wd:'حزّر فزّر',xo:'إكس أو كومبليت',bingo:'بينجو كومبليت',classic:'كلاسيك',uniq:'دماغ تانية',chain:'سلسلة الكلمات',rmix:'المود العشوائي',auction:'مزاد الكلمات',tug:'شد الحبل',light:'سرعة البرق',lightning:'سرعة البرق',mil:'مين هيكسب المليون',pal:'ألعاب الرفقاء'};
  const mnOf=k=>MN[k]||(typeof MODEN!=='undefined'&&MODEN[k]?MODEN[k].replace(/^\S+\s/,''):'')||'لعبة تانية';
  const vs=Object.entries(DIFF).map(([k,v])=>{const s=(P.vsLvl||{})[k]||{w:0,l:0,d:0};return[v[0],s]});
  const best=Math.max(0,...(P.history||[]).map(h=>+h.s||0)),uq=(P.st||{}).unique||0;
  /* لقبك = لقب مستواك بس (أسطورة، ملك…). أسامي الإنجازات زي «اتحديت حد» مكانها صفحة الإنجازات مش هنا */
  const titles=[L.t];
  const bars=(arr,bad)=>arr.map(([c,v,t,ms])=>`<div class="sbar"><span>${esc(catOf(c).name)}</span><div class="bar ${bad?'bad':''}"><i style="width:${Math.round(v*100)}%"></i></div><b>${Math.round(v*100)}%</b></div><div class="small mute sbsub">${t} مرة${ms?` · ⏱ ${(ms/1000).toFixed(1)} ث`:''}</div>`).join('');
  show(`<div class="phead"><div class="pring" style="--p:${L.pct}">${avHTML(P,'l')}</div><h2>${esc(P.name)}</h2><div class="small">${esc(L.t)} · مستوى ${L.n} · ${P.xp} XP</div>
   <div class="row" style="justify-content:center;margin-top:6px"><span class="pid" dir="ltr">${P.id}</span><button class="lnk" style="color:#fff" data-act="copypid">نسخ</button></div>
   <div class="ptags">${P.clan?`<span>${esc(P.clan.em)} ${esc(P.clan.name)}</span>`:''}<span>🖼 ${typeof curFrame==='function'&&curFrame()>=0?FRAMES[curFrame()][1]:'بدون إطار'}</span><span>📅 ${typeof daysPlayed==='function'?daysPlayed():0} يوم</span></div></div>
  <div class="stats" style="margin-bottom:14px"><div class="stat"><b>${P.games}</b><span>مباريات</span></div><div class="stat"><b class="w">${P.wins}</b><span>فوز</span></div><div class="stat"><b class="l">${P.losses}</b><span>خسارة</span></div>
   <div class="stat"><b>${wr}%</b><span>نسبة الفوز</span></div><div class="stat"><b>${avg}</b><span>متوسط النقط</span></div><div class="stat"><b>${best}</b><span>أعلى ماتش</span></div>
   <div class="stat"><b>${P.correct}</b><span>إجابة صح</span></div><div class="stat"><b>${uq}</b><span>إجابة فريدة</span></div><div class="stat"><b>${P.best}</b><span>أطول سلسلة فوز</span></div></div>
  ${fav?`<div class="card small">❤️ أكتر لعبة بتلعبها: <b>${esc(mnOf(fav[0]))}</b> (${fav[1]} مرة)</div>`:''}
  <div class="card"><h3 style="margin-bottom:8px">🤖 ضد الكمبيوتر</h3><table><thead><tr><th>المستوى</th><th>فوز</th><th>خسارة</th><th>تعادل</th></tr></thead><tbody>${vs.map(([n,s])=>`<tr><td>${n}</td><td class="w">${s.w}</td><td class="l">${s.l}</td><td>${s.d}</td></tr>`).join('')}</tbody></table></div>
  <div class="grid2c"><div class="card"><h3 style="margin-bottom:8px">💪 أسهل الخانات ليك</h3>${easy.length?bars(easy):'<p class="small mute">العب أكتر (3 مرات لكل خانة)</p>'}</div>
   <div class="card"><h3 style="margin-bottom:8px">😓 أصعب الخانات عليك</h3>${hard.length?bars(hard,1):allOk?'<p class="small mute">👏 مفيش خانة صعبة عليك! كل إجاباتك صح. العب خانات أكتر عشان نعرف أضعف خانة.</p>':'<p class="small mute">العب أكتر (3 مرات لكل خانة)</p>'}</div></div>
  ${ls.length?`<div class="card"><h3 style="margin-bottom:8px">🔤 أقوى وأضعف حروفك</h3><div class="chips">${ls.slice(0,5).map(x=>`<span class="badge k">${showL(x[0])} · ${Math.round(x[1])}</span>`).join('')}${ls.slice(-3).reverse().map(x=>`<span class="badge off">${showL(x[0])} · ${Math.round(x[1])}</span>`).join('')}</div></div>`:''}
  <div class="grid2" style="margin-bottom:14px"><button class="btn y" data-act="avatars">🛍 الأفاتارات</button><button class="btn b" data-act="achs">🏅 الإنجازات (${P.ach.filter(id=>ACHS.some(a=>a.id===id)).length}/${ACHS.length})</button><button class="btn g" data-act="frames">🖼 الإطارات</button><button class="btn g" data-act="cages">🔒 الأقفاص</button></div>
  <div class="card"><h3 style="margin-bottom:8px">الاسم</h3>
   ${(()=>{const W=14*864e5,left=P.nameAt?W-(Date.now()-P.nameAt):0;return left>0?`<p class="small mute" style="margin:0">🔒 تقدر تغيّر اسمك تاني بعد ${Math.ceil(left/864e5)} يوم</p>`:'<p class="small mute" style="margin:0">بعد ما تغيّره مش هتقدر تغيّره تاني قبل 14 يوم.</p>'})()}
   ${(P.oldNames||[]).length?`<p class="small" style="margin:6px 0 0">أسمائك القديمة: ${P.oldNames.slice(0,10).map(o=>`<span class="badge off">${esc(o.n)} <span class="mute">${o.d}</span></span>`).join('')}</p>`:''}
   <div class="row" style="margin-top:8px;flex-wrap:nowrap"><input type="text" id="rn" value="${esc(P.name)}" maxlength="18" style="flex:1" ${P.nameAt&&Date.now()-P.nameAt<14*864e5?'disabled':''}><button class="btn g sm" data-act="rename">حفظ</button></div></div>
  <div class="card"><h3 style="margin-bottom:8px">صورتك</h3><div class="row"><label class="btn k sm" for="up">📷 صورة من الموبايل</label><input type="file" id="up" accept="image/*" hidden>${P.photo?`<button class="btn g sm" data-act="nophoto">ارجع للأفاتار</button>`:''}</div></div>
  ${titles.length?`<div class="card"><h3 style="margin-bottom:8px">لقبك</h3><span class="badge" style="font-size:16px">${esc(titles[titles.length-1])}</span></div>`:''}
  <div class="card"><h3 style="margin-bottom:8px">آخر المباريات</h3>${P.history.length?`<ul class="hist">${P.history.slice(0,20).map(h=>`<li><span><span class="${h.o==='win'?'w':h.o==='loss'?'l':''}">${{win:'فوز',loss:'خسارة',draw:'تعادل',solo:'فردي'}[h.o]||''}</span> · ${h.s} نقطة · ${esc(mnOf(h.m))}<br><span class="small mute">${esc(h.vs||'')}${h.L?' · حروف: '+esc(h.L):''}</span></span><span class="small mute">${h.d}</span></li>`).join('')}</ul>`:'<p class="mute" style="margin:0">مفيش مباريات لسه.</p>'}</div>
  <button class="btn g w" data-act="reset">مسح الحساب</button>`,'profile');
  $('#up').addEventListener('change',e=>loadPhoto(e.target.files[0],profile));
}

/* ====== الأحداث ====== */
const A={
  home,profile,board,rules,daily,final,friends,online,reviewall:reviewAll,next:nextAct,crdy:()=>{if(!isClient())return;G.rdyMe=G.r;netSend({t:'rdy',r:G.r});keep(review)},
  retry:()=>{NET.status='off';ensurePeer().catch(()=>{})},
  pickav0:a=>{P.avatar=a;document.querySelectorAll('.avs button').forEach(b=>b.classList.toggle('on',b.dataset.arg===a))},
  create:()=>{const n=$('#nm').value.trim();if(n.length<2)return toast('اكتب اسم من حرفين على الأقل');P.name=n;if(!P.id)P.id='SC-'+Math.random().toString(36).slice(2,8).toUpperCase();{const rf=(String(($('#rfc')||{}).value||'').toUpperCase().match(/SC-[A-Z0-9]{4,8}/)||[])[0];if(rf&&rf!==P.id&&!P.refBy&&!(P.games>0))P.refBy=rf}const first=!P.welcomed;if(first){P.welcomed=1;addCoins(500)}save();home();if(P.gacc)setTimeout(()=>gSave(1),3000);if(first)welcomeGift()},
  setup:m=>setup(m),
  opp:n=>{P.set.opp=+n;save();keep(()=>setup(MODE))},diff:k=>{P.set.diff=k;save();keep(()=>setup(MODE))},
  time:t=>{P.set.time=t==='auto'?'auto':+t;save();keep(()=>setup(MODE))},rounds:r=>{P.set.rounds=+r;save();keep(()=>setup(MODE))},hard:()=>{P.set.hard=!P.set.hard;save();keep(()=>setup(MODE))},
  updchk:()=>updCheck(),updget:()=>updGet(),
  catmode:m=>{P.set.catMode=m;save();keep(()=>setup(MODE))},rcount:n=>{P.set.rcount=+n;save();keep(()=>setup(MODE))},
  addloc:()=>{syncLoc();P.locals.push('');save();keep(()=>setup(MODE))},delloc:i=>{syncLoc();P.locals.splice(+i,1);save();keep(()=>setup(MODE))},
  start:()=>{
    if(MODE==='local'||(MODE==='mix'&&P.set.mixLoc)){syncLoc();if(P.locals.filter(n=>n.trim()).length<2)return toast('محتاجين لاعبين اتنين على الأقل')}
    if(MODE==='teams'){syncTeams();save();if(P.teams.some(n=>!n.trim()))return toast('اكتبوا أسامي الأربعة')}
    if(MODE==='online')return NET.host&&NET.inLobby?lobby():createRoom();
    if(MODE==='train')return trainStart();
    newGame(MODE)},
  ready:spin,qotd:()=>answerQotd(),
  pickl:l=>{if(l==='?'){const pool=LETTERS.filter(x=>(P.set.hard||!HARD.includes(x))&&!G.letters.slice(0,G.r).includes(x));G.letters[G.r]=rnd(pool);return spin()}G.letters[G.r]=l;reveal()},
  tmode:m=>{syncTeams();P.set.teamMode=m;save();keep(()=>setup('teams'))},
  mixopp:n=>{P.set.mixOpp=+n;save();keep(()=>setup('mix'))},
  lmode:m=>{P.set.lmode=m;save();keep(()=>setup(MODE))},
  cats:from=>{CATBACK=from==='setup'?'setup':'home';cats()},
  catdone:()=>CATBACK==='setup'?setup(MODE):home(),
  tcat:id=>{const s=P.set.cats,i=s.indexOf(id);i<0?s.push(id):s.splice(i,1);P.set.catMode='manual';save();keep(cats)},
  preset:p=>{P.set.cats=PRESETS[p].slice();P.set.catMode='manual';save();keep(cats);toast('مجموعة '+p)},
  rndcats:()=>{P.set.cats=shuffle(CATS.filter(catOn).map(c=>c.id)).slice(0,7);save();keep(cats)},
  clearcats:()=>{P.set.cats=[];save();keep(cats)},
  saveset:()=>{const n=$('#setname').value.trim();if(!n||!P.set.cats.length)return toast('اختار خانات واكتب اسم');P.sets.push({name:n,cats:P.set.cats.slice()});save();keep(cats);toast('اتحفظت في المفضلة')},
  loadset:i=>{P.set.cats=P.sets[+i].cats.slice();P.set.catMode='manual';save();keep(cats)},delset:i=>{P.sets.splice(+i,1);save();keep(cats)},
  addcat:()=>{const n=$('#newcat').value.trim();if(n.length<2)return;const id='u'+Date.now().toString(36);P.customCats.push({id,name:n});P.set.cats.push(id);save();checkAch();keep(cats)},
  delcat:id=>{P.customCats=P.customCats.filter(c=>c.id!==id);P.set.cats=P.set.cats.filter(c=>c!==id);save();keep(cats)},
  ovr:arg=>{const [i,c]=arg.split('|');const v=G.res[G.r][+i][c];G.ov[G.r][+i][c]=v.s!=='ok';if(v.s!=='ok'&&G.ans[G.r][+i][c])shareWord(c,G.ans[G.r][+i][c],'players');if(G.mode==='online'&&NET.host){score(G.r);sendRes()}keep(review)},
  object:c=>objection(c),
  rematch:()=>{const g=G;newGame(g.mode,{cats:g.cats,time:g.time,rounds:g.rounds})},
  rematchnew:()=>{const g=G,n=g.cats.length;const save1=P.set.catMode,save2=P.set.rcount;P.set.catMode='random';P.set.rcount=n;const cs=resolveCats();P.set.catMode=save1;P.set.rcount=save2;newGame(g.mode,{cats:cs,time:P.set.time==='auto'?autoTime(n):g.time,rounds:g.rounds})},
  qobj:()=>qotdObj(),
  achget:id=>{const c=achClaim(id);if(!c)return;save();drawMe();coinBurst(c);keep(achs)},
  achall:()=>{let t=0;[...(P.achR||[])].forEach(id=>t+=achClaim(id));if(!t)return;save();drawMe();coinBurst(t);toast(`🎁 جمعت +${t} عملة من الإنجازات`);keep(achs)},
  btab:k=>{BTAB=k;if(BFAIL||(WB&&!WB.top&&!WB.all)){BFAIL=0;WB=null}board()},
  catoff:id=>{P.catOff=P.catOff||[];const i=P.catOff.indexOf(id);if(i>=0){P.catOff.splice(i,1);if(!P.set.cats.includes(id))P.set.cats.push(id);toast('🔓 الخانة رجعت تظهر')}else{P.catOff.push(id);P.set.cats=P.set.cats.filter(x=>x!==id);toast('🔒 الخانة مش هتظهر في الألعاب لحد ما تفتحها تاني')}save();keep(()=>shop())},
  copyid:()=>copy(shortId()),copypid:()=>copy(P.id),copybox:()=>copy($('#cbox').value),
  join:()=>{NET.rm=null;btOff();joinRoom($('#jc').value)},hoststart:hostStart,leave:()=>leave(),invite:i=>{NET.invF={f:P.fr[+i],mode:P.set.omode||'classic'};invite(i)},rights:rights,fchal:i=>fchal(i),factno:()=>factAnswer(''),cnoteok:()=>{P.cnote=[];save();home()},
  lobbyback:()=>{finSave();NET.inLobby=true;G=null;SB=null;NET.lobby=NET.lobby.filter(p=>NET.conns.some(c=>c.peer===p.cid&&c.open));netAll({t:'lobbyBack'});netAll(lobbyMsg());lobby()},
  addfriend:()=>requestFriend($('#fi').value.trim(),$('#fn').value.trim()),
  delfriend:i=>{const f=P.fr[+i];if(!f)return;ask('تحذف '+f.name+'؟','هيتشال من قائمة أصدقائك. تقدر تضيفه تاني بعدين.',()=>{P.fr.splice(+i,1);save();friends();toast('اتحذف')},'احذف')},
  ftab:k=>{FTAB=k;friends()},facc:id=>acceptReq(id),frej:id=>{P.freq=(P.freq||[]).filter(x=>x.id!==id);save();friends()},fcancel:id=>{P.fout=(P.fout||[]).filter(x=>x.id!==id);save();friends()},
  freqto:a=>{const [id,n]=a.split('|');requestFriend(id,n)},feedback:()=>feedback(),
  opencode:openCode,
  rename:()=>{const n=$('#rn').value.trim();if(n.length<2)return toast('الاسم لازم يكون حرفين على الأقل');if(n===P.name)return;
    const W=14*864e5,left=P.nameAt?W-(Date.now()-P.nameAt):0;if(left>0)return toast('تقدر تغيّر اسمك تاني بعد '+Math.ceil(left/864e5)+' يوم');
    ask('تغيّر اسمك لـ«'+n+'»؟','مش هتقدر تغيّره تاني قبل 14 يوم، واسمك القديم هيتسجل في سجل أسمائك.',()=>{P.oldNames=P.oldNames||[];P.oldNames.unshift({n:P.name,d:today()});P.name=n;P.nameAt=Date.now();if(P.locals[0]!==undefined)P.locals[0]=n;save();profile();toast('الاسم اتغير ✓')},'غيّر')},
  pickav:a=>{if(/^c:/.test(a)&&!(P.cav||[]).includes(a))return;if(/^g:/.test(a)&&!gOwn(a))return;P.avatar=a;P.photo='';save();keep(SCR==='avatars'?avatars:SCR==='cages'?cages:profile)},
  arena,boxes,clan:()=>clanScreen(),openbox:()=>openBox(),
  sbdiff:k=>{P.set.diff=k;save();keep(arena)},marathon:()=>marathon(),onebgo:n=>{n=+n||0;P.set.mixLoc=n<0;P.set.mixOpp=Math.max(0,n);save();newGame('mix',{cats:oneBoard(oneCat())})},onediff:k=>{if(!DIFF[k])return;P.set.diff=k;save();keep(marathon)},sbgo:a=>{const[n,k]=String(a).split('|');P.set.sbOpp=+n||1;save();sbStart(false,k||'speed')},uniqgo:m=>{P.set.uniq=true;save();setup(m)},
  omode:m=>{P.set.omode=m;save();keep(()=>setup('online'))},uniqtg:()=>{P.set.uniq=!P.set.uniq;save();keep(()=>setup(MODE))},secrettg:()=>{P.set.secret=!P.set.secret;save();keep(()=>setup(MODE))},secretset:()=>{P.set.secret=!P.set.secret;save();toast(P.set.secret?'🤫 الكلمة السرية اتفتحت':'🤫 الكلمة السرية اتقفلت');keep(settings)},
  clanmake:()=>clanMake(),copyclan:()=>copy(P.clan.id),
  clanreq:()=>{const c=($('#clc').value||'').trim().toUpperCase();const o=c.split('-')[0];if(!/^[A-Z0-9]{4,8}-[A-Z0-9]{2,4}$/.test(c))return toast('الكود شكله XXXXXX-ABC');clanSend('SC-'+o,{kind:'clan_req',cid:c});toast('📨 طلبك اتبعت لصاحب العشيرة')},
  cinvite:id=>{clanSend(id,{kind:'clan_inv',clan:P.clan});toast('📨 الدعوة اتبعتت')},
  cinvok:id=>{const x=(P.cinv||[]).find(v=>v.clan.id===id);if(!x)return;const c=x.clan;if(!c.members.some(m=>m.id===P.id))c.members.push({id:P.id,name:P.name,av:P.avatar});P.clan=c;P.cinv=[];save();clanSend(c.owner,{kind:'clan_join',cid:c.id});toast('🛡 دخلت عشيرة «'+c.name+'»');clanScreen()},
  cinvno:id=>{P.cinv=(P.cinv||[]).filter(v=>v.clan.id!==id);save();clanScreen()},
  creqok:id=>{const x=(P.creq||[]).find(v=>v.id===id);if(!x||!P.clan)return;if(!P.clan.members.some(m=>m.id===id))P.clan.members.push({id,name:x.name,av:x.av});P.creq=P.creq.filter(v=>v.id!==id);clanSync();clanScreen()},
  creqno:id=>{P.creq=(P.creq||[]).filter(v=>v.id!==id);save();clanScreen()},
  ckick:id=>ask('تشيله من العشيرة؟','',()=>{P.clan.members=P.clan.members.filter(m=>m.id!==id);clanSync();clanSend(id,{kind:'clan_sync',clan:P.clan});clanScreen()},'شيله'),
  clanleave:()=>ask(P.clan.owner===P.id?'تقفل العشيرة؟':'تخرج من العشيرة؟','',()=>{const c=P.clan;if(c.owner===P.id){const all=c.members.filter(m=>m.id!==P.id);c.members=[{id:P.id,name:P.name}];all.forEach(m=>clanSend(m.id,{kind:'clan_sync',clan:{...c,v:(c.v||0)+5}}))}else clanSend(c.owner,{kind:'clan_leave'});P.clan=null;save();clanScreen()},'أيوه'),
  clanplay:async()=>{const ms=P.clan.members.filter(m=>m.id!==P.id);if(!ms.length)return toast('ضيف أعضاء الأول');ms.forEach(m=>{if(!P.fr.some(f=>f.id===m.id))P.fr.push({name:m.name,id:m.id,av:m.av})});save();
    for(const m of ms){await invite(P.fr.findIndex(f=>f.id===m.id))}},
  frames,help,rules,tutlist:()=>tutList(),tut:id=>tut(id,0,0),tutnav:d=>tut(TUT.id,TUT.i+(+d),TUT.v||0),tutv:a=>{const [id,v]=String(a).split('|');tut(id,0,+v||0)},tutgo:id=>(TUTGO[id]||home)(),
  setframe:i=>{P.frame=+i;save();keep(frames)},hask:q=>hAsk(q),hgo:x=>x.includes(':')?setup(x.split(':')[1]):(A[x]||home)(),
  notebook,settings,season,mil,raregift:()=>rareGift(),
  thint:c=>tHint(c),tuse:a=>{const [i,w]=a.split('|');const el=$('#c'+i);if(el){el.value=w;el.dispatchEvent(new Event('input',{bubbles:true}))}},
  nbcards:()=>nbCards(),nbflip:()=>{const f=$('#fl');if(f&&NBF)f.innerHTML=`<span class="small mute">${esc(catOf(NBF.c).name)} بحرف «${showL(NBF.L)}»</span><b style="font-size:34px;margin-top:8px">${esc(NBF.w)}</b>`},
  nbknow:k=>{if(NBF&&k==='1'){NBF.ok=true;save();checkAch()}nbCards()},
  gift:()=>claimGift(),backgift:()=>claimBack(),sclaim:i=>sClaim(i),
  milgo:()=>milStart2(),milquit:()=>{if(!ML)return;const q=QQ;if(q)q.pz=1;document.body.classList.add('qpz');const un=()=>{if(q)q.pz=0;document.body.classList.remove('qpz')};ask('تنسحب؟',`${ML.bank?`هتاخد ${milTxt(ML.bank)} (${milN(ML.bank)} عملة) وتخرج.`:'لسه مكسبتش جواهر.'} (الوقت واقف لحد ما تختار)`,()=>{un();stopTimers();QQ=null;milEnd2('quit')},'انسحب','كمّل',un)},
  cages,genie,buykey:n=>buyKey(n),opencage:i=>openCage(i),myst:()=>openMyst(),gql:l=>{GQ.L=l;keep(genie)},gqgo:()=>genie(true),gqsave:w=>{nbAdd(w,GQ.c,GQ.L,'genie');toast('📒 اتحفظت في دفترك')},mlife:k=>milLife(k),mpick:w=>{const i=$('#qi');if(i){i.value=w;i.focus({preventScroll:true})}},
  kids:()=>{P.kids=!P.kids;save();applyKids();settings();toast(P.kids?'🧸 نظام الصغيرين اشتغل':'نظام الصغيرين اتقفل')},hardtg:()=>{P.set.hard=!P.set.hard;save();settings()},
  avatars,achs,themes,menu,journey,rescue,chain,lightning,
  setpal:id=>{P.pal=id;save();applyPal();themes()},
  usecard:k=>useCard(k),buycard:k=>buyCard(k),
  rgo:()=>rNext(),chgo:()=>{CH.vs=null;CH.nt=!!P.set.chnt;chNext()},ltgo:()=>{ltVs=null;ltStart()},qskip:()=>{if(QQ){const o=QQ;stopTimers();QQ=null;o.done({ok:false,skip:true,dl:o.dl,sug:qSug(o)})}},
  jstage:i=>jStage(i),jplay:i=>jPlay(i),
  buygav:a=>buyGav(a),
  /* شراء أفاتار موسم فات */
  buysav:a=>{const x=seasonPast().find(([k])=>k===a);if(!x)return;P.sav=P.sav||[];if(P.sav.includes(a)){P.avatar=a;P.photo='';save();return keep(avatars)}
    if(P.coins<SZBUY)return toast('محتاج '+SZBUY.toLocaleString('en')+' عملة، معاك '+P.coins.toLocaleString('en'));
    ask('تشتري '+x[1]+'؟',`أفاتار موسم فات · هيتخصم ${SZBUY.toLocaleString('en')} عملة.`,()=>{if(P.coins<SZBUY||P.sav.includes(a))return;P.coins-=SZBUY;P.sav.push(a);save();checkAch();keep(avatars);setTimeout(()=>ask('اشتريت '+x[1]+'! 🎉','تحب تلبسه دلوقتي؟',()=>{P.avatar=a;P.photo='';save();keep(avatars)},'استخدمه','بعدين'),250)},'اشتري')},
  rare:e=>{const x=PREM.find(r=>r.e===e);if(rareOk(x)){P.avatar=e;P.photo='';save();return keep(avatars)}
    if(x.lv&&lvl(P.xp).n<x.lv)return toast('يتفتح في المستوى '+x.lv);
    if(x.price){if(P.coins<x.price)return toast('محتاج '+x.price+' عملة، معاك '+P.coins);ask('تشتري '+x.n+'؟',`هيتخصم ${x.price} عملة.`,()=>{P.coins-=x.price;P.bought.push(e);save();checkAch();keep(avatars);setTimeout(()=>ask('اشتريت '+x.n+'! 🎉','تحب تلبسه دلوقتي؟',()=>{P.avatar=e;P.photo='';save();keep(avatars)},'استخدمه','بعدين'),250)},'اشتري')}
    else toast('يتفتح بإنجاز: '+(achName(x.ach)||''))},
  nophoto:()=>{P.photo='';save();keep(profile)},
  reset:()=>ask('تمسح الحساب؟','كل التقدم والإحصائيات اللي على الموبايل ده هتتمسح.',()=>{P=JSON.parse(JSON.stringify(DEF));save();home()},'امسح')
};
function syncLoc(){document.querySelectorAll('[data-loc]').forEach(i=>P.locals[+i.dataset.loc]=i.value)}
function keep(fn){const y=window.scrollY;fn();window.scrollTo(0,y)}
/* بعد ما تجاوب في كارت في الرئيسية: الصفحة تفضل مكانها والكارت يفضل قدامك عشان تشوف النتيجة */
function homeStay(sel,tab){if(tab)TDT=tab;try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch(e){}const y=window.scrollY;home();window.scrollTo(0,y);setTimeout(()=>{const el=$(sel);if(!el)return;const r=el.getBoundingClientRect(),hb=(($('header')||{}).getBoundingClientRect?$('header').getBoundingClientRect().bottom:0);if(r.top<hb+8||r.bottom>innerHeight-80)el.scrollIntoView({block:'center',behavior:'smooth'})},350)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=A[b.dataset.act];if(!f)return;
  /* اسم اللعبة اللي فوق أو أي زرار بيطلّعك برا الجيم: لازم يسألك الأول، والجيم يفضل شغال لحد ما تقول «اخرج» */
  if(LEAVEACTS.includes(b.dataset.act)){const lv=liveGame();if(lv){e.preventDefault();return leaveAsk(lv,()=>{if(b.dataset.act==='menu')home();f(b.dataset.arg)})}}
  if(G&&G.mode==='online'&&!G.done&&b.dataset.act==='home'&&SCR!=='final'){return ask('تخرج من الغرفة؟','هتخرج من المباراة الأونلاين.',leave,'اخرج','لا')}
  f(b.dataset.arg)});
const LEAVEACTS=['home','profile','menu','playhub','cages','avatars','friends','settings','l'];
/* فيه جيم شغال دلوقتي؟ بيرجع نوعه عشان رسالة التأكيد تبقى واضحة */
function liveGame(){try{
  if(SCR==='quick'&&QQ&&document.body.classList.contains('milth'))return'mil';
  if(G&&G.playing)return G.mode==='online'?'online':'g';
  if(SB&&!SB.ended&&['sb','quick'].includes(SCR))return SB.online?'online':'q';
  if(SCR==='gxplay'&&GX&&GX.phase!=='end')return'gx';
  if(SCR==='du'&&DU&&DU.phase!=='end')return'du';
  if(SCR==='pal'&&typeof PG!=='undefined'&&PG&&!PG.done)return'pal';
  if(QQ||INGAME.includes(SCR))return'q';
 }catch(e){}return''}
function leaveAsk(kind,then){
  if(kind==='gx')return A.gxquit();if(kind==='du')return A.duquit();
  if(kind==='pal')return ask('تنسحب من الماتش؟','الماتش هيضيع عليك.',()=>{if(PG){PG.done=1;clearTimeout(PG.tm);clearInterval(PG.iv)}PG=null;then()},'اخرج','كمّل');
  const T={mil:['متأكد إنك عايز تخرج؟',`لو خرجت المحاولة دي هتضيع عليك${ML&&ML.bank?` ومعاها ${milTxt(ML.bank)}`:''}.`],online:['متأكد إنك عايز تخرج؟','هتخرج من المباراة الأونلاين.'],g:['متأكد إنك عايز تخرج؟','الجولة دي وإجاباتك فيها هيضيعوا عليك.'],q:['متأكد إنك عايز تخرج؟','الجيم ده هيضيع عليك ومش هيتحفظ.']}[kind]||['متأكد إنك عايز تخرج؟','الجيم ده هيضيع عليك.'];
  /* الوقت بيقف لحد ما تختار، زي زرار الانسحاب */if(QQ){QQ.pz=1;document.body.classList.add('qpz')}
  ask(T[0],T[1],()=>{const on=kind==='online';abortGame();if(!on)then()},'أيوه اخرج','كمّل')}
document.addEventListener('input',e=>{if(e.target.dataset.loc!=null){P.locals[+e.target.dataset.loc]=e.target.value;save()}});

/* ====== الكيبورد ====== */
{/* الكيبورد: لما تدوس على أي خانة، اللعبة بتطلعها فوق الكيبورد بشكل واضح (ومعاها اسمها) زي الألعاب الحديثة.
   KBP = ارتفاع الكيبورد من البلجن، H0 = طول الشاشة من غير كيبورد. لو الشاشة نفسها اتصغرت يبقى أندرويد عمل resize ومفيش تغطية. */
 let KBP=0,KBV=0,H0=innerHeight;const KBO=()=>{if(innerHeight<H0-90)return 0;return Math.max(KBP,KBV)};
 const apply=()=>{const o=KBO(),on=KBP>80||KBV>80||innerHeight<H0-90;document.documentElement.style.setProperty('--kb',Math.max(KBP,KBV)+'px');document.documentElement.style.setProperty('--kbo',o+'px');document.body.classList.toggle('kb',on)};
 const vis=()=>{const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA)$/.test(a.tagName)||a.closest('#f')||Date.now()-HOLDT<600&&document.body.classList.contains('gkon'))return;
   const vv=window.visualViewport,vb=vv?vv.height+vv.offsetTop:innerHeight,lim=Math.min(vb,innerHeight-KBO())-12,top=(($('header')||{}).getBoundingClientRect?$('header').getBoundingClientRect().bottom:0)+10;
   const lab=a.closest('.fld,label,.hform,.card')||a,r=a.getBoundingClientRect(),rl=lab.getBoundingClientRect(),gap=Math.min(90,(lim-top)*.22);
   if(r.bottom>lim-gap+20||r.top<top){const sc=a.closest('.cover .card');let d=r.bottom-(lim-gap);const lt=rl.height<(lim-top)*.7?rl.top:r.top-44;if(lt-d<top)d=lt-top;
     try{if(sc&&sc.scrollHeight>sc.clientHeight)sc.scrollBy({top:d,behavior:'smooth'});else window.scrollBy({top:d,behavior:'smooth'})}catch(e){window.scrollBy(0,d)}}
   if(a.id==='hq'){const c=$('.chat');if(c)c.scrollTop=c.scrollHeight}};
 const kick=()=>{const a=document.activeElement;if(a&&a.closest&&!a.closest('#f'))kbSettle(vis,a)};
 const setP=h=>{KBP=Math.max(0,h|0);if(!KBP&&innerHeight>H0-90)H0=Math.max(H0,innerHeight);apply();if(KBP>80)kick()};
 document.addEventListener('focusin',e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName))kick()});
 addEventListener('resize',()=>{if(!KBP&&!KBV&&innerHeight>H0)H0=innerHeight;apply();if(innerHeight<H0-90)kick()});
 addEventListener('orientationchange',()=>setTimeout(()=>{H0=innerHeight;apply()},400));
 try{const K=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Keyboard;if(K){K.addListener('keyboardWillShow',i=>setP(i.keyboardHeight));K.addListener('keyboardDidShow',i=>setP(i.keyboardHeight));K.addListener('keyboardWillHide',()=>setP(0))}}catch(e){}
 if(window.visualViewport){const vv=visualViewport;const f=()=>{KBV=Math.max(0,(innerHeight-vv.height-vv.offsetTop)|0);apply();if(KBV>80)kick()};vv.addEventListener('resize',f);vv.addEventListener('scroll',f);vv.addEventListener('resize',()=>{const a=document.activeElement;if(a&&a.dataset&&a.dataset.cat&&a.closest('#f'))kbSettle(()=>fitField(a),a)})}}

/* ====== البداية ====== */
applyPal();applyKids();giftInit();seasonInit();daysInit();try{gOwnerGift()}catch(e){}
/* 🔋 توفير البطارية: الموبايلات الضعيفة أو البطارية الواطية بتشيل التأثيرات التقيلة، والحركات الديكور المتكررة بتقف بعد شوية عند الكل */
function lowfxApply(){if(!P.pwv2){if(!P.set.pw||P.set.pw==='off')P.set.pw='auto';P.pwv2=1;try{save()}catch(e){}}
  const m=P.set.pw||'auto',on=m==='on'||(m==='auto'&&!!window.__lowBatt),was=document.body.classList.contains('lowfx');document.body.classList.toggle('lowfx',on);document.body.classList.toggle('fxfull',!on);
  if(m==='auto'&&on&&!was&&window.__battToast!==1){window.__battToast=1;setTimeout(()=>{try{toast('🔋 البطارية أقل من 20%، شغّلنا توفير البطارية لوحده')}catch(e){}},1500)}
  if(m==='auto'&&!on&&was&&window.__battToast===1){window.__battToast=2;try{toast('🔋 البطارية بقت كويسة، رجّعنا الحركات')}catch(e){}}}
lowfxApply();
/* البطارية: أقل من 20% ومش بيشحن ← توفير البطارية بيشتغل لوحده (في وضع «تلقائي» اللي هو الافتراضي) */
(function batt(){const set=(lv,ch)=>{const lo=lv!=null&&lv<=.2&&!ch;if(lo!==!!window.__lowBatt){window.__lowBatt=lo;lowfxApply()}};
  try{if(navigator.getBattery){navigator.getBattery().then(b=>{const f=()=>set(b.level,b.charging);f();b.addEventListener('levelchange',f);b.addEventListener('chargingchange',f)}).catch(()=>{});return}}catch(e){}
  // احتياطي لو المتصفح مش بيدي البطارية: نسأل بلجن الجهاز لو موجود كل دقيقتين
  const D=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Device;if(D&&D.getBatteryInfo){const f=()=>D.getBatteryInfo().then(i=>set(i.batteryLevel,i.isCharging)).catch(()=>{});f();setInterval(f,120000)}})();
setTimeout(()=>{try{const keep=/rmx|rmreel|rmscan|rmrad|btbig|spin|pload|typing|gxty|load|wait|sign|clk|warn|ring|tdd|xpdot/;const out=[];
  for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs){if(!r.style||!r.selectorText)continue;const a=r.style.animation||'',ic=r.style.animationIterationCount||'';if(!/infinite/.test(a+' '+ic))continue;
    const sel=r.selectorText.split(',').map(x=>x.trim()).filter(x=>x&&!keep.test(x));if(sel.length)out.push(sel.map(x=>'body:not(.fxfull) '+x).join(',')+'{animation-iteration-count:4!important}',sel.map(x=>'body.lowfx '+x).join(',')+'{animation:none!important}')}}
  out.push('body.lowfx *,body.lowfx *::before,body.lowfx *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}');
  const st=document.createElement('style');st.id='fxcap';st.textContent=out.join('\n');document.head.appendChild(st)}catch(e){}},2500);
const sp=$('#splash');const hideSplash=()=>{sp.classList.add('out');setTimeout(()=>sp.remove(),450)};
sp.addEventListener('click',hideSplash);
(function playSplash(){const s=sp.querySelector('.sp'),c=sp.querySelector('.chk'),w=sp.querySelector('.wm');
  if(!s.animate||matchMedia('(prefers-reduced-motion:reduce)').matches){s.style.cssText='opacity:1;transform:none';c.style.opacity=1;w.style.opacity=1;return setTimeout(hideSplash,900)}
  // نستنى فريمين بعد ما الصفحة الرئيسية تترسم، وبعدين الحركة كلها تمشي على كارت الشاشة
  setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const E='cubic-bezier(.22,1,.36,1)';
    s.animate([{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1.04)',offset:.55},{opacity:1,transform:'scale(1)'}],{duration:850,easing:E,fill:'forwards'});
    c.animate([{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(1.18)',offset:.65},{opacity:1,transform:'scale(1)'}],{duration:480,delay:480,easing:'ease-out',fill:'both'});
    w.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:460,delay:620,easing:E,fill:'both'});
    setTimeout(()=>{if(!sp.isConnected)return;s.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.35)'}],{duration:620,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
      const f=sp.animate([{opacity:1},{opacity:0}],{duration:420,delay:240,easing:'linear',fill:'forwards'});f.onfinish=()=>sp.remove()},1550)})),80);
  setTimeout(()=>{if(sp.isConnected)hideSplash()},4500)})();
