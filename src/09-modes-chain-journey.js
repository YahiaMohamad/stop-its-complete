function rNext(){
  RS.uc=RS.uc||new Set();let L=goodLetter(10),cat=pickQ(L);for(let t=0;t<25&&RS.uc.has(cat);t++){L=goodLetter(10);cat=pickQ(L)}RS.uc.add(cat);
  const top=`<div class="card" style="padding:10px"><div class="scene">${sceneSVG(RS.bad,'play')}</div>
   <div class="row sp" style="margin-top:6px"><span>إنقاذ: ${'🟢'.repeat(RS.good)}${'⚪'.repeat(NEED-RS.good)}</span><span>${'💔'.repeat(RS.bad)}${'❤️'.repeat(LIVES-RS.bad)}</span></div>
   <div class="small mute rslog" style="margin-top:4px">${RS.log.length?'آخر إجابة: '+RS.log[RS.log.length-1]:'&nbsp;'}</div></div>`;
  quickQ({L,cat,time:20,nt:!!P.set.rsnt,top,swap:()=>rNext(),done:r=>{
    if(r.ok){RS.good+=r.dbl?2:1;RS.log.push('✅ '+esc(r.a))}else{RS.bad++;RS.log.push((r.timeout?'⏰ الوقت خلص':'❌ '+esc(r.a||''))+sugTxt(r))}
    if(RS.good>=NEED)return rEnd(true);if(RS.bad>=LIVES)return rEnd(false);FX=setTimeout(rNext,350)}});
}
function rEnd(win){markPlayed();bump('rescueGames');
  if(win){bump('rescues');addCoins(50);P.xp+=80}else{addCoins(5);P.xp+=10}save();const got=checkAch();
  show(`<div class="card center"><h2 style="color:${win?'var(--ok)':'var(--bad)'}">${win?'أنقذته! 🎉':'ملحقتوش 😢'}</h2><div class="scene">${sceneSVG(win?0:LIVES,win?'saved':'lost')}</div>
  <p>${win?'+50 عملة و80 XP':'+5 عملة. جرب تاني، المرة الجاية هتلحقه!'}</p><p class="small mute">${RS.log.map(x=>`<span class="badge off">${x}</span>`).join(' ')}</p>
  ${got.length?`<p>${got.map(a=>`<span class="badge k">${a.ic} ${esc(a.name)}</span>`).join(' ')}</p>`:''}
  <div class="grid2"><button class="btn y" data-act="rescue">أنقذ حد تاني</button><button class="btn g" data-act="home">الرئيسية</button></div>${frBtn('rescue','سابق صاحبك في أنقذه')}</div>`,'rend');
}

/* ====== سلسلة الكلمات ====== */
let CH=null;
function lastLetter(w){const n=norm(w).replace(/[^ء-ي]/g,'');for(let i=n.length-1;i>=0;i--){const c=n[i];if(LETTERS.includes(c))return c}return null}
const ntRow=(key,txt)=>`<button type="button" class="swr ${P.set[key]?'on':''}" data-act="ntog" data-arg="${key}"><span><b>⏱ من غير وقت</b><small>${txt||'خد راحتك في الكتابة، مفيش عدّاد'}</small></span><i class="sw"></i></button>`;
const hubHTML=(kind,startAct,startTxt,ntKey)=>{const m=['solo','online','bot'].includes(P.set.hm)?P.set.hm:'solo',d=DIFF[P.set.diff]?P.set.diff:'mid';
  const op=(k,ic,t,sub)=>`<button type="button" class="mopt ${m===k?'on':''}" data-act="hmode" data-arg="${k}"><span class="i">${ic}</span><b>${t}</b><small>${sub}</small></button>`;
  const go=m==='solo'?startTxt:m==='online'?'👥 اختار صاحبك':'🤖 ابدأ ضد الكمبيوتر';
  return`<div class="mhub"><div class="mlab">طريقة اللعب</div><div class="mopts">${op('solo',SOLOSVG,'لوحدك','العب براحتك')}${op('online','👥','أونلاين','ضد صاحبك')}${op('bot','🤖','الكمبيوتر','5 مستويات')}</div>
  ${m==='bot'?`<div class="mlab">المستوى</div><div class="seg">${Object.entries(DIFF).map(([k,v])=>`<button type="button" class="${d===k?'on':''}" data-act="qdiff" data-arg="${k}">${v[0]}</button>`).join('')}</div>`:''}
  ${m==='online'?`<p class="small mute" style="margin:8px 0 0">${kind==='chain'?'كل واحد بيعمل سلسلته، والأطول يكسب.':kind==='rescue'?'سباق: أول واحد يجاوب 6 صح ينقذ نفسه.':'نفس الأسئلة ليكم انتو الاتنين، والأسرع ياخد النقطة.'}</p>`:''}
  ${ntKey&&m!=='online'?`<div style="margin-top:10px">${ntRow(ntKey)}</div>`:''}
  <button class="btn y w gob" data-act="hubgo" data-arg="${kind}|${startAct}">${go}</button></div>`};
function chain(){CH={chain:0,score:0,lives:3,L:goodLetter(10),words:[],cat:null};
  show(`<div class="card center"><h2>🔗 سلسلة الكلمات</h2><p>كل إجابة لازم تبدأ بآخر حرف من الإجابة اللي قبلها، والخانة بتتغير كل مرة.</p>
  <p class="mute">مثال: <b>سمك</b> ← <b>كرسي</b> ← <b>يوسف</b> ← <b>فراولة</b>…</p><p>عندك ❤️❤️❤️ وكل كلمة ليها 15 ثانية. كل ما السلسلة تطول النقط بتزيد.</p>
  <p class="small mute">أطول سلسلة ليك: ${(P.st||{}).chainBest||0}</p>${hubHTML('chain','chgo',SOLOSVG+'ابدأ لوحدك','chnt')}</div>`,'chain');}
function chNext(note){
  let cat=pickQ(CH.L,CH.cat);if(!cat){CH.L=goodLetter(8,CH.L);cat=pickQ(CH.L);note='الحرف صعب، اتغير لـ«'+showL(CH.L)+'»'}CH.cat=cat;
  const top=`<div class="card" style="padding:10px"><div class="row sp"><b>🔗 ${CH.chain}</b><span>${'❤️'.repeat(CH.lives)}${'🖤'.repeat(3-CH.lives)}</span><b>${CH.score} نقطة</b></div>
   ${CH.words.length?`<div class="trail">${CH.words.slice(-6).map(w=>`<span>${esc(w)}</span>`).join('<i>←</i>')}</div>`:''}${note?`<div class="small mute">${note}</div>`:''}</div>`;
  quickQ({L:CH.L,cat,time:15,nt:CH.nt,top,swap:()=>{CH.L=goodLetter(10,CH.L);chNext('حرف جديد 🔄')},done:r=>{
    if(r.ok){CH.chain++;CH.score+=(10+CH.chain*2)*(r.dbl?2:1);CH.words.push(r.a);const nl=lastLetter(r.a);let msg='';
      /* مفيش حرف بيتكرر ورا بعض: لو الكلمة آخرها نفس أولها بنجيب حرف تاني */
      if(nl&&nl!==CH.L&&(!HARD.includes(nl)||pickQ(nl))){CH.L=nl}else{const was=CH.L;CH.L=goodLetter(10,was);msg=nl===was?'آخر حرف هو نفس الحرف، كمّل بـ«'+showL(CH.L)+'»':'آخر حرف صعب، كمّل بـ«'+showL(CH.L)+'»'}FX=setTimeout(()=>chNext(msg),300)}
    else{if(invN('shield')>0&&!CH.shUsed){CH.shUsed=1;P.inv.shield--;save();toast('🛡 درع السلسلة حماك! متخسرتش روح')}else CH.lives--;if(CH.lives<=0)return chEnd();/* حرف جديد بعد الغلط، عشان الإجابة النموذجية اللي ظهرت متنفعش في السؤال اللي بعده */CH.L=goodLetter(10,CH.L);FX=setTimeout(()=>chNext((r.timeout?'⏰ الوقت خلص':'❌ «'+esc(r.a||'')+'» مش صح')+sugTxt(r)+' · كمّل بحرف «'+showL(CH.L)+'»'),300)}}});
}
/* boost: المنافس العشوائي أونلاين بيلعب زي إنسان كويس (كان بيقع بدري جدًا وساعات مبيكتبش ولا كلمة) */
function botChain(diff,boost){const acc=boost?.55+DIFF[diff][1]*.45:DIFF[diff][1];let L=goodLetter(10),lives=3,ch=0,sc=0,cat=null;for(let g=0;g<60&&lives>0&&ch<40;g++){const c=pickQ(L,cat);if(!c){L=goodLetter(10,L);continue}cat=c;if(Math.random()<acc){const ws=wordsFor(c,L);if(!ws.length){lives--;L=goodLetter(10,L);continue}const w=rnd(ws.slice(0,40));ch++;sc+=10+ch*2;const nl=lastLetter(w);L=nl&&nl!==L&&pickQ(nl)?nl:goodLetter(10,L)}else{lives--;L=goodLetter(10,L)}}return{chain:ch,score:sc}}
function chCompare(rows,meI){const ord=rows.map((r,i)=>({...r,i})).sort((a,b)=>b.chain-a.chain||b.score-a.score),won=ord[0].i===meI&&(ord.length<2||ord[0].chain>ord[1].chain||ord[0].score>ord[1].score),tie=!won&&ord[0].chain===(rows[meI]||{}).chain&&ord[0].score===(rows[meI]||{}).score;
  return{won,tie,html:`<div class="card" style="margin-top:10px"><h3 style="color:${won?'var(--ok)':'var(--red)'}">${won?'🏆 سلسلتك أطول! كسبت':tie?'تعادل':rows.length>2?'سلسلة '+esc(ord[0].name)+' أطول':'سلسلة خصمك أطول'}</h3><ol class="lb" style="text-align:start">${ord.map((r,k)=>`<li class="${r.i===meI?'me':''}"><span class="n">${k+1}</span>${r.i===meI||r.me?avHTML(P,'s'):`<span class="av s">${avP(r)}</span>`}<b style="flex:1">${esc(r.name)}</b><b>🔗 ${r.chain}</b><span class="small mute">${r.score}</span></li>`).join('')}</ol></div>`}}
function chParEnd(){markPlayed();bump('chainGames');maxSt('chainBest',CH.chain);const c=Math.round(CH.score/10);addCoins(c);P.xp+=CH.score;save();checkAch();const me={name:P.name,avatar:P.avatar,id:P.id,me:true,chain:CH.chain,score:CH.score};CH.par.mine=me;
  show(`<div class="card center"><h2>خلصت سلسلتك</h2><div class="big">🔗 ${CH.chain}</div><p class="mute">${CH.score} نقطة · +${c} عملة</p><p>⏳ مستنيين ${(NET.host?NET.lobby.length>1:NET.lobby.length>2)?'باقي اللاعيبة يخلصوا':'صاحبك يخلص'}…</p></div>`,'chwait');
  if(CH.par.host){NET.chres=NET.chres||{};NET.chres[0]=me;chCheck()}else netSend({t:'chres',chain:CH.chain,score:CH.score})}
function chGot(conn,d){if(!CH||!CH.par)return;/* القايمة متثبتة من أول الماتش: لو حد خرج في النص، ترتيب الباقيين ميتغيرش (كانت النتيجة بتتحسب لحد تاني) */const R0=NET.chpl||G0players(),i=R0.findIndex(p=>p.cid===conn.peer);if(i<1)return;const pl=R0[i];NET.chres=NET.chres||{};NET.chres[i]={name:pl.name,avatar:pl.avatar,id:pl.id||'',ph:pl.ph||pl.photo||'',chain:Math.max(0,Math.min(999,+d.chain||0)),score:Math.max(0,Math.min(99999,+d.score||0))};chCheck()}
function chCheck(){if(!CH||!CH.par||!CH.par.host||!NET.chres||!NET.chres[0])return;const pl=NET.chpl||G0players();const need=pl.map((p,i)=>i).filter(i=>i===0||NET.chres[i]||NET.conns.some(c=>c.peer===pl[i].cid));if(need.some(i=>!NET.chres[i]))return;
  const rows=need.map(i=>NET.chres[i]);const fm={t:'chfin',res:rows.map((r,j)=>({name:r.name,avatar:r.avatar,id:j===0?P.id:(r.id||''),ph:j===0?myPhS():(phOk(r.ph)?r.ph:''),chain:r.chain,score:r.score}))};NET.conns.forEach(c=>{const y=need.indexOf(pl.findIndex(p=>p.cid===c.peer));if(y>0)try{c.send({...fm,you:y})}catch(e){}});chShowFin(rows.map((r,j)=>j===0?{...r,id:P.id}:r),0)}
function chShowFin(rows,meI){rows=rows.map((r,j)=>j===meI?{name:P.name,avatar:P.avatar,photo:P.photo||'',id:P.id,me:true,chain:+r.chain||0,score:+r.score||0}:{name:str(r.name,18),avatar:str(r.avatar,8),id:fidOk(r.id)?r.id:'',ph:phOk(r.ph)?r.ph:'',chain:+r.chain||0,score:+r.score||0});const cmp=chCompare(rows,meI);if(cmp.won){P.wins++;boxWin(!!NET.rm);P.streak++;P.best=Math.max(P.best,P.streak);addCoins(20)}else if(cmp.tie)P.draws=(P.draws||0)+1;else{P.losses++;P.streak=0}P.games++;P.history.unshift({d:today(),m:'chain',o:cmp.won?'win':cmp.tie?'draw':'loss',s:rows[meI].chain,vs:rows.filter((r,i)=>i!==meI).map(r=>r.name).join('، ')});P.history=P.history.slice(0,40);
  rows.forEach((r,i)=>{if(i!==meI&&r.id)h2hAdd(r.id,rows[meI].chain>r.chain?'w':rows[meI].chain<r.chain?'l':'d')});save();
  show(`<div class="card center"><h2>🔗 نتيجة السلسلة</h2>${cmp.html}<div class="grid2" style="margin-top:12px">${NET.host&&!onPost()?'<button class="btn y" data-act="lobbyback">جولة جديدة</button>':''}<button class="btn g" data-act="leave" style="grid-column:1/-1">خروج</button></div></div>${postCard('chain',true)}`,'chfin')}
function chEnd(){if(CH.par)return chParEnd();markPlayed();bump('chainGames');bump('chainWords',CH.chain);maxSt('chainBest',CH.chain);const c=Math.round(CH.score/10);addCoins(c);P.xp+=CH.score;save();const got=checkAch();
  show(`<div class="card center"><h2>خلصت السلسلة</h2><div class="big">🔗 ${CH.chain}</div><p class="mute">أطول سلسلة ليك: ${P.st.chainBest}</p>
  ${CH.words.length?`<div class="trail" style="justify-content:center">${CH.words.map(w=>`<span>${esc(w)}</span>`).join('<i>←</i>')}</div>`:''}
  <p>${CH.score} نقطة · +${c} عملة</p>${got.length?`<p>${got.map(a=>`<span class="badge k">${a.ic} ${esc(a.name)}</span>`).join(' ')}</p>`:''}
  ${CH.vs?(()=>{const b=CH.vs.bot,c=chCompare([{name:P.name,avatar:P.avatar,chain:CH.chain,score:CH.score},{name:'الكمبيوتر ('+DIFF[CH.vs.diff][0]+')',avatar:'🦊',chain:b.chain,score:b.score}],0);if(c.won){addCoins(20);P.wins++;bump('botWins');boxWin(1)}else P.losses++;save();return c.html})():''}<div class="grid2"><button class="btn y" data-act="chain">سلسلة جديدة</button><button class="btn g" data-act="home">الرئيسية</button></div>${frBtn('chain','سابق صاحبك في السلسلة')}</div>`,'chend');}

/* ====== سرعة البرق ====== */
let LT=null;
function lightning(){const mx=P.set.ltmix===true;
  const seg=`<div class="seg ltseg"><button class="${mx?'':'on'}" data-act="ltmode" data-arg="one">🔤 حرف واحد</button><button class="${mx?'on':''}" data-act="ltmode" data-arg="mix">🌀 حرف جديد كل سؤال</button></div>`;
  show(`<div class="card center"><h2>⚡ سرعة البرق</h2>${seg}${mx?`<p>كل سؤال بحرف مختلف وخانة مختلفة. بتبدأ بـ<b>30 ثانية</b>، وكل إجابة صح بتزوّدك <b>+6 ثواني</b>.</p>
  <p class="small mute">الغلط بيخصم 4 ثواني · عندك 3 مرات «عدّي» · أعلى نتيجة ليك: <b>${(P.st||{}).lcBest||0}</b></p><button class="btn y w" data-act="lcgo">▶ ابدأ</button>`:`<p>دقيقة واحدة وحرف واحد، والخانات بتنزل ورا بعض.</p>
  <p>جاوب في أقل من 4 ثواني = <b>×3</b>، أقل من 8 = <b>×2</b>، غير كده ×1. تقدر تعدّي أي خانة.</p>
  <p class="small mute">أعلى نتيجة ليك: ${(P.st||{}).lightBest||0}</p>${hubHTML('speed','ltgo',SOLOSVG+'ابدأ لوحدك','')}`}</div>`,'light');}
let ltVs=null;
function botLightning(diff){const acc=DIFF[diff][1];let t=0,sc=0;while(t<60){const ta=3.5+(1-acc)*18*Math.random()+Math.random()*3;if(t+ta>60)break;t+=ta;if(Math.random()<acc)sc+=10*(ta<4?3:ta<8?2:1)}return sc}
function ltStart(){bump('lightGames');LT={vs:ltVs,L:goodLetter(14),end:Date.now()+60000,score:0,ok:0,n:0,cats:noClash(freshOrder(dictCats(),wC)),i:0,last:''};ltNext()}
function ltNext(){
  if(Date.now()>=LT.end)return ltEnd();
  let cat;for(let k=0;k<LT.cats.length;k++){const c=LT.cats[LT.i++%LT.cats.length];if(wordsFor(c,LT.L).length>=2){cat=c;break}}
  const top=`<div class="card" style="padding:10px"><div class="row sp"><b>⚡ ${LT.score}</b><span>${LT.ok} صح</span>${LT.last?`<span class="small">${LT.last}</span>`:''}</div></div>`;
  quickQ({L:LT.L,cat,deadline:LT.end,full:Math.max(20000,LT.end-Date.now()),skip:true,top,swap:null,done:r=>{
    if(r.dl)LT.end=r.dl;if(r.timeout)return ltEnd();
    if(r.ok){const m=r.ms<4000?3:r.ms<8000?2:1,p=10*m*(r.dbl?2:1);LT.score+=p;LT.ok++;LT.last=`✅ +${p}${m>1?' ×'+m:''}`}else LT.last=(r.skip?'⏭ عدّيتها':'❌ '+esc(r.a))+sugTxt(r);
    ltNext()}});
}
function ltEnd(){stopTimers();QQ=null;markPlayed();bump('lightPts',LT.score);maxSt('lightBest',LT.score);const c=Math.round(LT.score/10);addCoins(c);P.xp+=LT.score;save();const got=checkAch();
  show(`<div class="card center"><h2>⚡ خلص الوقت!</h2><div class="big">${LT.score}</div><p class="mute">${LT.ok} إجابة صح بحرف «${showL(LT.L)}» · أعلى نتيجة: ${P.st.lightBest}</p><p>+${c} عملة</p>
  ${LT.vs?(()=>{const b=botLightning(LT.vs),w=LT.score>b,tie=LT.score===b;if(w){addCoins(20);P.wins++;bump('botWins');boxWin(1)}else if(!tie)P.losses++;save();return`<div class="card" style="margin:8px 0"><h3 style="color:${w?'var(--ok)':tie?'inherit':'var(--red)'}">${w?'🏆 كسبت الكمبيوتر!':tie?'تعادل':'الكمبيوتر كسبك'}</h3><p style="margin:4px 0 0">إنت <b>${LT.score}</b> · 🤖 الكمبيوتر (${DIFF[LT.vs][0]}) <b>${b}</b></p></div>`})():''}
  ${got.length?`<p>${got.map(a=>`<span class="badge k">${a.ic} ${esc(a.name)}</span>`).join(' ')}</p>`:''}
  <div class="grid2"><button class="btn y" data-act="ltgo">تاني!</button><button class="btn g" data-act="home">الرئيسية</button></div></div>`,'ltend');}

/* ====== رحلة الخريطة ====== */
const REG=[['🏛','مصر',['القاهرة','الجيزة','الإسكندرية','بورسعيد','المنصورة','الفيوم','الأقصر','أسوان','سيوة','شرم الشيخ']],['🌲','الشام',['دمشق','حلب','بيروت','عمّان','القدس','غزة','البتراء','اللاذقية']],['🐪','الخليج والجزيرة',['الرياض','جدة','مكة','دبي','أبوظبي','الدوحة','الكويت','المنامة','مسقط','صنعاء']],['🌴','العراق',['بغداد','البصرة','الموصل','أربيل','النجف']],['🕌','المغرب العربي',['تونس','القيروان','الجزائر','وهران','مراكش','فاس','طنجة','طرابلس','نواكشوط']],['🌊','النيل والقرن الأفريقي',['الخرطوم','أم درمان','جيبوتي','مقديشو','جزر القمر']]];
const STAGES=REG.flatMap(([ic,rn,cs],ri)=>cs.map((c,j)=>({city:c,ic,rn,ri,boss:j===cs.length-1}))).map((s,i)=>{const r=mulberry(4242+i*31),n=Math.min(3+Math.floor(i/5),10);
  const lp=LETTERS.filter(l=>i>30||!HARD.includes(l));let L2=[lp[Math.floor(r()*lp.length)],lp[Math.floor(r()*lp.length)]];const nL=s.boss?2:1;
  let dc=dictCats().filter(c=>L2.slice(0,nL).every(L=>wordsFor(c,L).length>=4));for(let t=0;dc.length<n+2&&t<20;t++){L2=[lp[Math.floor(r()*lp.length)],lp[Math.floor(r()*lp.length)]];dc=dictCats().filter(c=>L2.slice(0,nL).every(L=>wordsFor(c,L).length>=4))}
  const cats=[];for(let g=0;cats.length<n&&g<400;g++){const c=dc[Math.floor(r()*dc.length)];if(c&&!cats.includes(c)&&(g>300||!cats.some(x=>catClash(x,c))))cats.push(c)}/* خانات الرحلة متتلخبطش في بعض (أكلة وأكلة شعبية) */
  return{...s,i,cats,L:L2,time:Math.max(30,n*10+(i<6?20:0)-(i>25?10:0)),rounds:s.boss?2:1}});
const jStars=()=>Object.values(P.jr||{}).reduce((a,b)=>a+b,0);
function journey(){P.jr=P.jr||{};setTimeout(()=>jLockTick(journey),50);const open=i=>i===0||(P.jr[i-1]||0)>=1;let cur=STAGES.findIndex((s,i)=>open(i)&&!(P.jr[i]));if(cur<0)cur=STAGES.length-1;
  show(`<div class="row sp" style="margin-bottom:6px"><h2>🗺 رحلة الخريطة</h2><span class="badge k">⭐ ${jStars()}/${STAGES.length*3}</span></div><p class="small mute" style="margin-top:0">لف المدن العربية مرحلة مرحلة. اكسب نجمة على الأقل عشان تفتح اللي بعدها، وآخر مدينة في كل منطقة فيها زعيم. لو خسرت مرحلة الرحلة بتقفل 20 دقيقة.</p>${jLockCard()}
  ${REG.map(([ic,rn],ri)=>`<div class="card"><h3 style="margin-bottom:10px">${ic} ${rn}</h3><div class="path">${STAGES.filter(s=>s.ri===ri).map((s,k)=>{const st=P.jr[s.i]||0,op=open(s.i);
    return`<button class="node ${op?'':'lock'} ${s.i===cur?'cur':''} ${s.boss?'boss':''}" style="margin-inline-start:${[0,22,44,22][k%4]}%;max-width:${100-[0,22,44,22][k%4]}%" data-act="jstage" data-arg="${s.i}" ${op?'':'disabled'}><span class="dot2">${op?(s.boss?'👑':s.i+1):'🔒'}</span><span><b>${esc(s.city)}</b><br><span class="small">${op?(st?'⭐'.repeat(st)+'☆'.repeat(3-st):s.boss?'زعيم المنطقة':s.cats.length+' خانات'):'مقفولة'}</span></span></button>`}).join('')}</div></div>`).join('')}`,'journey');
  setTimeout(()=>{const c=document.querySelector('.node.cur');if(c)c.scrollIntoView({block:'center'})},50);
}
function jStage(i){const s=STAGES[+i],lk=jLockLeft()>0;setTimeout(()=>jLockTick(()=>jStage(i)),50);
  show(`<div class="card center"><p class="mute" style="margin:0">${s.ic} ${esc(s.rn)} · مرحلة ${s.i+1}</p><h2 style="margin:6px 0">${s.boss?'👑 ':''}${esc(s.city)}</h2>
  ${s.boss?`<p>زعيم المنطقة: <b>الكمبيوتر الأسطوري</b>. لازم تكسبه في جولتين عشان تعدّي.</p>`:`<p>جولة واحدة بحرف «<b>${showL(s.L[0])}</b>» و${s.cats.length} خانات في ${s.time} ثانية.</p><p class="small mute">⭐ 40% من النقط · ⭐⭐ 60% · ⭐⭐⭐ 80%</p>`}
  <div class="chips" style="justify-content:center">${s.cats.map(c=>`<span class="badge off">${esc(catOf(c).name)}</span>`).join('')}</div>
  ${lk?jLockCard():''}<div class="grid2" style="margin-top:14px"><button class="btn y" data-act="jplay" data-arg="${s.i}" ${lk?'disabled':''}>${lk?'🔒 مقفولة':'ابدأ'}</button><button class="btn g" data-act="journey">الخريطة</button></div></div>`,'jstage');}
function jPlay(i){if(jLockLeft()>0){toast('⏳ الرحلة مقفولة لسه');return journey()}const s=STAGES[+i];P.jpend=1;bump('jPlays');save();newGame('journey',{cats:s.cats,time:s.time,rounds:s.rounds,letters:s.L.slice(0,s.rounds),stage:s.i,boss:s.boss})}
function jResult(me,outcome){const s=STAGES[G.stage],max=G.cats.length*G.rounds*10,ratio=me.t/max;
  let st=s.boss?(outcome==='win'?(ratio>=.6?3:2):0):ratio>=.8?3:ratio>=.6?2:ratio>=.4?1:0;
  P.jr=P.jr||{};const old=P.jr[s.i]||0;if(st>old){P.jr[s.i]=st;addCoins((st-old)*15)}G.jst={st,old,gain:Math.max(0,st-old)*15};P.jpend=0;if(st>0)bump('jWins');if(st===0)P.jlock=tnow()+20*60e3;save();}
const jLockLeft=()=>{if(P.jpend){P.jpend=0;P.jlock=tnow()+20*60e3;save()}return Math.max(0,(P.jlock||0)-tnow())};
const mmss=ms=>{const t=Math.ceil(ms/1000);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
function jLockTick(redo){clearInterval(window.__jl);window.__jl=setInterval(()=>{const e=$('#jlt');if(!e){clearInterval(window.__jl);return}const l=jLockLeft();if(l<=0){clearInterval(window.__jl);redo()}else e.textContent=mmss(l)},1000)}
const jLockCard=()=>{const l=jLockLeft();return l>0?`<div class="card jlock row" style="flex-wrap:nowrap"><span style="font-size:34px">⏳</span><div style="flex:1"><b>خسرت المرحلة، استريح شوية</b><div class="small mute">الرحلة هتفتح تاني بعد</div></div><b class="jlt" id="jlt" dir="ltr">${mmss(l)}</b><button class="ubuy" data-act="ubuy" data-arg="jun"><span>🔓</span><b>افتحها دلوقتي</b><i class="gem"></i>250</button></div>`:''};

/* ====== دفتر كلماتي ====== */
function nbAdd(w,c,L,s){if(!w)return;P.nb=P.nb||[];const k=key(w)+'|'+c;if(P.nb.some(x=>x.k===k))return;P.nb.unshift({k,w,c,L,d:today(),s:s||'sug'});if(P.nb.length>1500)P.nb.pop();save()}
let NBF=null;
let NBT='mine';const nbTabs=()=>`<div class="seg" style="margin:4px 0 12px"><button type="button" class="${NBT==='mine'?'on':''}" data-act="nbtab" data-arg="mine">📒 كلماتي</button><button type="button" class="${NBT==='bot'?'on':''}" data-act="nbtab" data-arg="bot">🤖 المراجع الآلي</button></div>`;
function notebook(){if(NBT==='bot')return nbBot();const nb=P.nb||[],known=nb.filter(x=>x.ok).length,groups={};nb.forEach(x=>{(groups[x.c]=groups[x.c]||[]).push(x)});
  show(`<div class="row sp" style="margin-bottom:6px"><h2>📒 دفتر كلماتي</h2><span class="badge k">${nb.length} كلمة</span></div>${nbTabs()}
  <p class="small mute" style="margin-top:0">الكلمات هنا مش إجاباتك: دي الإجابات النموذجية اللي اللعبة بتقترحها («💡 كان ممكن») لما تغلط أو تسيب خانة فاضية، أو من لمبة المساعدة. دوس على أي كلمة تعرف جت منين. حافظ منهم ${known}.</p>
  ${nb.length?`<button class="btn y w" data-act="nbcards">🗂 راجع بالكروت</button>`:'<div class="card center mute">الدفتر لسه فاضي. العب، وأي خانة تغلط فيها هتتعلم كلمتها هنا.</div>'}
  ${Object.entries(groups).map(([c,l])=>`<div class="card" style="margin-top:14px"><h3 style="margin-bottom:8px">${esc(catOf(c).name)} <span class="small mute">(${l.length})</span></h3><div class="chips">${l.slice(0,80).map(x=>`<button type="button" class="badge nbw ${x.ok?'k':'off'}" data-act="nbinfo" data-arg="${esc(x.k)}">${x.ok?'✓ ':''}${esc(x.w)} <i>💡</i></button>`).join('')}</div></div>`).join('')}`,'nb');}

/* 🤖 الكلمات اللي المراجع الآلي اعتمدها ودخلت القاموس (عشان تتطمن إنه شغال) */
const d2name=d=>{const c=CATS.find(x=>x.d===d);return c?c.name:d};
const nbAgo=t=>{const m=Math.max(1,Math.round((Date.now()-t)/6e4));return m<60?`من ${m} دقيقة`:m<1440?`من ${Math.round(m/60)} ساعة`:`من ${Math.round(m/1440)} يوم`};
/* 💬 اشرح للمراجع الآلي: اللاعب يكتب قصده بالكلمة، والذكاء يراجع تاني ويرد في الدفتر */
function nbAppeal(c,w){const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card"><h3 style="margin-bottom:4px">💬 اشرح للمراجع الآلي</h3><p class="small mute" style="margin:0 0 10px">«${esc(w)}» في خانة «${esc(catOf(c).name)}». قوله تقصد إيه، وهو هيدوّر ويراجعها تاني ويرد عليك هنا.</p>
  <textarea id="nbapt" maxlength="300" rows="4" style="width:100%;box-sizing:border-box" placeholder="مثلًا: الهلب هو المرساة اللي بتثبّت المركب"></textarea>
  <div class="grid2" style="margin-top:10px"><button class="btn y" id="nbaps">ابعت</button><button class="btn g" id="nbapx">إلغاء</button></div></div>`;document.body.appendChild(d);
  const t=d.querySelector('#nbapt');setTimeout(()=>t.focus({preventScroll:true}),80);d.querySelector('#nbapx').onclick=()=>d.remove();
  d.querySelector('#nbaps').onclick=()=>{const v=t.value.trim();if(v.length<4)return toast('اكتب شرح أطول شوية');botQ(c,w,'appeal',v);P.appealed=(P.appealed||[]).concat(c+'|'+key(w)).slice(-200);P.apl=[{c,w,at:Date.now()}].concat((P.apl||[]).filter(x=>!(x.c===c&&key(x.w)===key(w)))).slice(0,30);save();d.remove();toast('📨 اتبعت للمراجع — رده بيوصل هنا في الدفتر خلال كام ساعة');[...document.querySelectorAll('[data-act=nbappeal]')].filter(b=>b.dataset.arg===c+'|'+w).forEach(b=>{b.outerHTML='<span class="small mute">📨 اتبعت للمراجع</span>'})}}
function nbBot(){const L=P.dxl||[],mine=new Set(P.sentk||[]),isMine=(c,w)=>mine.has(c+'|'+key(w));
  show(`<div class="row sp" style="margin-bottom:6px"><h2>📒 دفتر كلماتي</h2><span class="badge k">🤖 ${L.length}</span></div>${nbTabs()}
  <p class="small mute" style="margin-top:0">الكلمات اللي لاعيبة بعتوها بالاعتراض، والمراجع الآلي اتأكد منها (ذكاء اصطناعي + ويكيبيديا + جوجل) ودخّلها القاموس عند كل الناس. ⭐ = إنت اللي بعتها.</p>
  <div class="card"><h3 style="margin-bottom:8px">✅ وصلت لموبايلك</h3>${L.length?`<div class="nbbl">${L.slice(0,150).map(x=>{const c=CATS.find(y=>y.d===x.d);return`<div class="nbbr"><b>${c&&isMine(c.id,x.w)?'⭐ ':''}${esc(x.w)}</b><span>${esc(d2name(x.d))}</span><small>${nbAgo(x.at)}</small></div>`}).join('')}</div>`:'<p class="mute small" style="margin:0">لسه مفيش كلمات جديدة وصلت من ساعة ما حدّثت. أول ما المراجع يعتمد كلمة هتظهر هنا.</p>'}</div>
  <div class="card" style="margin-top:14px"><h3 style="margin-bottom:8px">📋 آخر قرارات المراجع</h3><div id="nblog"><p class="mute small" style="margin:0">⏳ بنجيب آخر القرارات…</p></div></div>`,'nb');
  dxFetch('log.json',15000).then(lg=>{const el=$('#nblog');if(!el)return;if(!lg||!lg.length){el.innerHTML='<p class="mute small" style="margin:0">مقدرناش نجيب القرارات دلوقتي، اتأكد من النت.</p>';return}
    const ap=new Set(P.appealed||[]),sn=new Set();lg=lg.filter(x=>{const k=x.c+'|'+key(x.w);if(sn.has(k))return false;sn.add(k);return true});
    const apl=(P.apl||[]).map(a=>{const r=lg.find(x=>x.c===a.c&&key(x.w)===key(a.w)&&/^اعتراض/.test(x.why||''));const q=(P.bq||[]).some(x=>x.note&&x.c===a.c&&x.k===key(a.w));
      return`<div class="nbbr ${r?(r.v==='✅'?'ok':'no'):''}"><b>${r?r.v:'💬'} ${esc(a.w)}</b><span>${esc(catOf(a.c).name)}</span><em class="nbrep">${r?'🤖 '+esc(r.why):q?'⏳ لسه مبعتش من موبايلك، هنحاول تاني أول ما النت يبقى كويس':'📨 وصل للمراجع ومستني دوره (المراجع بيشتغل كل كام ساعة)'}</em><small>${nbAgo(a.at)}</small></div>`}).join('');
    if(apl)el.insertAdjacentHTML('beforebegin',`<div class="card" style="margin:0 0 12px;padding:10px"><h3 style="margin:0 0 6px">💬 شروحاتك للمراجع</h3><div class="nbbl">${apl}</div></div>`);
    el.innerHTML=`<div class="nbbl">${lg.slice(0,60).map(x=>`<div class="nbbr ${x.v==='✅'?'ok':'no'}"><b>${x.v} ${isMine(x.c,x.w)?'⭐ ':''}${esc(x.w)}</b><span>${esc(catOf(x.c).name)}</span>${/^اعتراض/.test(x.why||'')?`<em class="nbrep">🤖 ${esc(x.why)}</em>`:''}${x.v!=='✅'&&catOf(x.c).d?(ap.has(x.c+'|'+key(x.w))?'<em class="nbrep">⏳ بعتنا شرحك للمراجع</em>':`<button type="button" class="nbap" data-act="nbappeal" data-arg="${esc(x.c)}|${esc(x.w)}">💬 اشرحله</button>`):''}<small>${(t=>isNaN(t)?'':nbAgo(t))(Date.parse(x.t+':00Z'))}</small></div>`).join('')}</div><p class="small mute" style="margin:8px 0 0">✅ اتعتمدت · ❌ اترفضت · 🗑 اتشالت بعد مراجعة تانية</p>`}).catch(()=>{})}
function nbInfo(k){const x=(P.nb||[]).find(y=>y.k===k);if(!x)return;document.querySelectorAll('.cover.nbi').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover nbi';
  d.innerHTML=`<div class="card nbsheet"><div class="row sp"><span class="badge">${esc(catOf(x.c).name)}</span><button class="btn g sm" data-x="1">✕</button></div><h2 style="margin:10px 0 4px">${esc(x.w)}</h2><div class="small mute">📍 ${({sug:'اقتراح «كان ممكن» في نتيجة جولة',hint:'من لمبة المساعدة في التدريب',mil:'الإجابة الصح في المليون',genie:'حفظتها من جني الكلمات',appeal:'اعتراضك اتقبل واتضافت للقاموس'})[x.s||'sug']}${x.L?' · حرف '+esc(x.L):''}${x.d?' · '+esc(x.d):''}</div><div id="nbinf">${wiCard(x.w,x.c)}</div>
   <div class="grid2" style="margin-top:12px"><button class="btn ${x.ok?'g':'k'}" data-ok="1">${x.ok?'↩︎ لسه بتعلمها':'✓ حفظتها'}</button><button class="btn g" data-x="1">تمام</button></div></div>`;
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]')){d.remove();return}if(e.target.closest('[data-ok]')){x.ok=!x.ok;save();d.remove();keep(notebook)}});document.body.appendChild(d);wiLoad(x.w,x.c,'#nbinf')}
function nbCards(){const nb=(P.nb||[]).filter(x=>!x.ok),pool=nb.length?nb:(P.nb||[]);if(!pool.length)return notebook();NBF=rnd(pool);
  show(`<div class="row sp" style="margin-bottom:10px"><h2>🗂 كروت المراجعة</h2><button class="btn g sm" data-act="notebook">الدفتر</button></div>
  <button class="flash" id="fl" data-act="nbflip"><span class="small mute">اذكر</span><b>${esc(catOf(NBF.c).name)}</b><span>بحرف</span><span class="mini" style="margin:6px auto 0">${showL(NBF.L)}</span><span class="small mute" style="margin-top:10px">اضغط عشان تشوف الإجابة</span></button>
  <div class="grid2" style="margin-top:12px"><button class="btn k" data-act="nbknow" data-arg="1">عرفتها ✓</button><button class="btn g" data-act="nbknow" data-arg="0">لسه ✗</button></div>
  <p class="small mute center">باقي ${nb.length} كلمة لسه مش حافظها</p>`,'nbc');}

/* ====== الهدية اليومية ====== */
const dayN=s=>Math.floor(new Date(s+'T00:00:00Z')/864e5);
const giftOf=d=>({coins:20+d*10,card:d%5===0?(d===30?3:1):0});
function giftInit(){P.gift=P.gift||{day:0,last:'',seen:''};const g=P.gift,t=today();
  if(g.seen&&dayN(t)-dayN(g.seen)>=7)P.backGift=dayN(t)-dayN(g.seen);g.seen=t;save()}
function giftCard(){if(!P.gift)giftInit();const g=P.gift,can=g.last!==today(),next=(g.day%30)+1,cur=can?next:g.day,gf=giftOf(next);
  const rgn=rareAvail()-(P.rareGot||[]).length,rg=rgn>0,rmore=(P.rareGot||[]).length<RARES.length;
  return`${rg?`<div class="card gift row" style="flex-wrap:nowrap"><span style="font-size:34px">🦦</span><div style="flex:1"><b>${rgn>1?`عندك ${rgn} حيوانات نادرة مستنياك!`:'حيوان نادر جديد مستنيك!'}</b><div class="small mute">هدية كل 15 يوم، محدش يعرف هو إيه</div></div><button class="btn k sm" data-act="raregift">افتحه</button></div>`:rmore?`<div class="card row rnext" style="flex-wrap:nowrap"><span class="rq">❓</span><div style="flex:1"><b>حيوان نادر جديد بعد ${rareLeft()} ${rareLeft()>10||rareLeft()<3?'يوم':'أيام'}</b><div class="small mute">مفاجأة! محدش يعرف هيكون إيه</div></div><div class="rdays"><b>${rareLeft()}</b><small>يوم</small></div></div>`:''}${P.backGift?`<div class="card gift"><h3>👋 وحشتنا! هدية الرجوع</h3><p style="margin:6px 0">غبت ${P.backGift} يوم، خد هدية ترحيب: <b>200 عملة + 2 كروت قوة</b></p><button class="btn k w" data-act="backgift">استلم هدية الرجوع</button></div>`:''}
  <div class="card gift"><div class="row sp"><h3>🎁 هدية اليوم</h3><span class="small mute">يوم ${cur} من 30</span></div>
  <div class="gdays">${Array.from({length:30},(_,i)=>`<i class="${i<g.day%30||(g.day%30===0&&g.day>0&&!can)?'on':''} ${i+1===next&&can?'now':''} ${(i+1)%5===0?'big':''}">${(i+1)%5===0?'🎁':''}</i>`).join('')}</div>
  ${can?`<button class="btn y w" style="margin-top:10px" data-act="gift">استلم: ${gf.coins} عملة${gf.card?` + ${gf.card} كارت قوة`:''}</button>`:`<div style="margin-top:10px">${cdRing('لحد هدية يوم '+next+(next===30?' 🎁 الكبيرة':''))}</div><p class="small mute" style="margin:6px 0 0">استلمت هدية النهارده ✓ ولو فوّت يوم بتكمّل من مكانك.</p>`}</div>`}
function giveCards(n){const ks=Object.keys(CARDS);P.cards=P.cards||{};const got=[];for(let i=0;i<n;i++){const k=rnd(ks);P.cards[k]=(P.cards[k]||0)+1;got.push(CARDS[k][0])}return got}
function claimGift(){giftInit();const g=P.gift;if(g.last===today())return;const d=(g.day%30)+1,gf=giftOf(d);g.day=d;g.last=today();addCoins(gf.coins);const c=gf.card?giveCards(gf.card):[];bump('gifts');save();checkAch();
  boxFX({title:'هدية يوم '+d,kind:'day',emb:d,big:d%5===0,small:true,items:[{ic:'🪙',t:'+'+gf.coins,n:gf.coins+' عملة'}].concat(c.map(x=>({ic:x,t:'كارت',n:'كارت '+x}))),btns:[['تمام','y',home]]})}
function claimBack(){if(!P.backGift)return;P.backGift=0;addCoins(200);const c=giveCards(2);save();toast('👋 أهلًا بيك تاني! +200 عملة و'+c.join(' '));home()}

/* ====== الموسم الشهري ====== */
/* أفاتارات المواسم القديمة (إيموجي): لسه شغالة عند اللي خدها */
['🦝','🐈‍⬛','🧙','🧚','🐇','🐎','🦸','🧝','🦮','🐂','🐅','🦭'].forEach(a=>TIER[a]='season');
/* أفاتار كل موسم: كائن أسطوري مرسوم (s:0 … s:11) */
const seasonAvs=()=>MYS.map(([n],i)=>['s:'+i,n]);
/* 10 تحديات معقولة لـ15 يوم (اللاعب طلب تخفيفها)، كل واحد 10 نقط = 100 بالظبط. الفوز بيتحسب ضد الكمبيوتر أو أونلاين عشوائي بس */
const SEASON_T=[['played',15,'العب 15 ماتش (أي لعبة)'],['bw',8,'اكسب 8 ماتشات (ضد الكمبيوتر أو أونلاين عشوائي)'],['correct',150,'جاوب 150 إجابة صح'],['unique',25,'جاوب 25 إجابة فريدة'],['qotdCount',5,'جاوب سؤال اليوم صح 5 مرات'],['rescues',6,'أنقذ 6 أشخاص'],['lightGames',5,'العب سرعة البرق 5 مرات'],['chainGames',5,'العب سلسلة الكلمات 5 مرات'],['jStars',12,'اكسب 12 نجمة في الرحلة'],['milGames',5,'العب مين هيكسب المليون 5 مرات']];
const SEASON_R=[[50,0],[60,1],[80,0],[100,1],[120,0],[150,1],[180,1],[220,1],[260,2],[300,0]];
const seasonId=()=>{const d=+today().slice(8,10);return today().slice(0,7)+(d<=15?'a':'b')};
const seasonEnd=()=>{const id=seasonId(),y=+id.slice(0,4),m=+id.slice(5,7);return id.endsWith('a')?Date.UTC(y,m-1,16):Date.UTC(y,m,1)};
/* كل موسم ليه أفاتار خاص بيه ومبيرجعش تاني: رقم الموسم من يوليو 2026 (أول موسم = s:0).
   الأفاتارات اللي موسمها خلص بتنزل المتجر بـ50,000 عملة. لو الأفاتارات الجاية خلصت قبل ما نرسم غيرها بنعيد من الأول كحل احتياطي */
const SZBUY=50000;
const seasonNo=id=>{id=id||seasonId();const y=+id.slice(0,4),m=+id.slice(5,7);return(y-2026)*24+(m-1)*2+(id.endsWith('b')?1:0)-12};
const seasonAv=()=>{const L=seasonAvs(),n=Math.max(0,seasonNo());return L[n%L.length]};
/* أفاتارات المواسم اللي فاتت (محدش يقدر يكسبها تاني من الموسم) */
const seasonPast=()=>{const L=seasonAvs(),n=Math.max(0,seasonNo());return n>=L.length?[]:L.slice(0,n)};
/* لما الموسم يخلص: بنسجّله، ولو كنت مكمّل الموسم أو مستلم الأفاتار بنضيفه لأفاتاراتك تلقائيًا (قبل كده كان بيضيع ويروح المتجر بسعر) */
function seasonInit(){const id=seasonId();P.sav=P.sav||[];
  /* مرة واحدة: الموسم اللي فات (السلطعون) مكانش اتسجّل، فبنرجّعه للي كان مكمّل المواسم (مستوى 20 أو أكتر) */
  if(!P.mig1216){P.mig1216=1;if(lvl(P.xp).n>=20&&!P.sav.includes('s:10')){P.sav.push('s:10');P.szNew='s:10'}save()}
  if(!P.season||P.season.id!==id){if(P.season&&P.season.id){const old=P.season,pts=sPts(),L=seasonAvs(),n=seasonNo(old.id),av=n>=0&&n<L.length?L[n]:null;
      P.szh=(P.szh||[]).concat({id:old.id,pts}).slice(-24);if(av&&((old.got||[]).includes(9)||pts>=100)&&!P.sav.includes(av[0])){P.sav.push(av[0]);P.szNew=av[0]}}
    P.season={id,base:Object.fromEntries(SEASON_T.map(([k])=>[k,stat(k)])),got:[]};save()}
  if(P.szNew&&typeof SCR!=='undefined'){const a=P.szNew;P.szNew=0;save();const nm=(seasonAvs().find(x=>x[0]===a)||[])[1];if(nm)setTimeout(()=>toast('🏆 '+nm+' اتضاف لأفاتاراتك'),1200)}
  /* «العب 15 ماتش» بقى بيعد كل الألعاب: التقدم اللي كان محسوب قبل كده بيفضل */const b=P.season.base=P.season.base||{};if(b.played==null&&b.games!=null){b.played=stat('played')-Math.max(0,(P.games||0)-b.games)}let ch=0;SEASON_T.forEach(([k])=>{if(b[k]==null){b[k]=stat(k);ch=1}});if(ch)save()}
const sProg=([k,n])=>Math.min(n,Math.max(0,stat(k)-((P.season.base||{})[k]||0)));
const sPts=()=>Math.min(100,SEASON_T.filter(t=>sProg(t)>=t[1]).length*10);
function season(){seasonInit();const pts=sPts(),av=seasonAv(),left=Math.max(0,seasonEnd()-tnow()),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5),got=P.season.got,owned=(P.sav||[]).includes(av[0]),can=SEASON_R.filter((_,i)=>pts>=(i+1)*10&&!got.includes(i)).length,canAll=SEASON_R.filter((_,i)=>i<9&&pts>=(i+1)*10&&!got.includes(i)).length;
  show(`<div class="sz-hero"><div class="sz-top"><span class="sz-chip">🏆 الموسم</span><span class="sz-chip">⏳ ${dd?dd+' يوم و':''}${hh} ساعة</span></div>
   <div class="sz-av">${avIn(av[0])}</div><h2>${esc(av[1])}</h2><p>أفاتار أسطوري للموسم ده بس، ومبيرجعش تاني. ببلاش لو كمّلت 100 نقطة في الموسم، وبعد ما الموسم يخلص هينزل المتجر بـ${SZBUY.toLocaleString("en")} عملة.</p>
   <div class="sz-bar"><i style="width:${pts}%"></i><b>${pts} من 100 نقطة</b></div>${owned?'<p class="sz-own">✅ الأفاتار معاك</p>':''}</div>
  <div class="card"><div class="row sp" style="margin-bottom:10px"><h3>الجوايز</h3>${canAll>1?`<button class="btn y sm" data-act="sclaim" data-arg="all">🎁 استلم الكل (${canAll})</button>`:can?`<span class="badge k">جايزة مستنياك</span>`:''}</div><div class="sz-track">${SEASON_R.map(([c,k],i)=>{const need=(i+1)*10,ok=pts>=need,g=got.includes(i),last=i===9;
    return`<div class="sz-r ${g?'got':ok?'ok':''} ${last?'last':''}"><small>${need} نقطة</small><span class="sz-ic">${last?avIn(av[0]):'🪙'}</span><b>${last?'الأفاتار + '+c:c+' عملة'}</b>${k?`<em>+ ${k} كارت قوة</em>`:''}${g?'<span class="sz-done">✓ استلمتها</span>':ok?`<button class="btn y sm" data-act="sclaim" data-arg="${i}">استلم</button>`:`<span class="sz-lock">🔒</span>`}</div>`}).join('')}</div></div>
  <div class="card"><h3 style="margin-bottom:8px">تحديات الموسم</h3><p class="small mute" style="margin:0 0 8px">كل تحدي بيديك 10 نقط، والعشرة مع بعض = 100.</p>${SEASON_T.map(t=>{const v=sProg(t),ok=v>=t[1];return`<div class="sz-t ${ok?'on':''}"><span class="sz-ti">${ok?'✅':'🎯'}</span><div style="flex:1;min-width:0"><b>${esc(t[2])}</b><div class="sz-tb"><i style="width:${Math.round(v/t[1]*100)}%"></i></div><small>${v} من ${t[1]}</small></div><span class="coin">+10</span></div>`}).join('')}</div>`,'season');}
/* كل جايزة بتستلمها بإيدك، أو «استلم الكل» تاخدهم مرة واحدة */
/* كل جايزة بتستلمها بإيدك. «استلم الكل» بياخد العملات والكروت بس، والأفاتار ليه زرار لوحده.
   بعد أي استلام الزراير بتستنى لحظة (عشان ضغطتين ورا بعض متستلمش جايزة تانية بالغلط)، والشريط بيفضل في نفس مكانه */
let SZCT=0;
function sReDraw(){const tr=document.querySelector('.sz-track'),x=tr?tr.scrollLeft:0;keep(season);const t2=document.querySelector('.sz-track');if(t2)t2.scrollLeft=x}
function sClaim(i){if(Date.now()-SZCT<700)return;SZCT=Date.now();seasonInit();
  if(i==='all'){const L=SEASON_R.map((_,j)=>j).filter(j=>j<9&&!P.season.got.includes(j)&&sPts()>=(j+1)*10);if(!L.length)return;let c=0,cs=[];L.forEach(j=>{P.season.got.push(j);c+=SEASON_R[j][0];if(SEASON_R[j][1])cs=cs.concat(giveCards(SEASON_R[j][1]))});addCoins(c);save();checkAch();
    toast(`🎁 استلمت ${L.length} جوايز: +${c} عملة${cs.length?' و'+cs.join(' '):''}`);return sReDraw()}
  i=+i;if(P.season.got.includes(i)||sPts()<(i+1)*10)return;const [c,k]=SEASON_R[i];P.season.got.push(i);addCoins(c);const cs=k?giveCards(k):[];
  if(i===9){const av=seasonAv();P.sav=P.sav||[];if(!P.sav.includes(av[0]))P.sav.push(av[0]);setTimeout(()=>ask('🏆 خدت '+av[1]+'!','تحب تلبسه دلوقتي؟',()=>{P.avatar=av[0];P.photo='';save();sReDraw()},'استخدمه','بعدين'),300)}else toast(`+${c} عملة${cs.length?' و'+cs.join(' '):''}`);save();checkAch();sReDraw()}

/* ====== مين هيكسب المليون؟ ====== */
const MPRIZE=[10,20,30,40,50,75,100,125,150,200,250,300,400,500,1500];
const EASYC=['boy','girl','animal','fruit','food','country','object','veg'],HARDC=['cheese','spice','invention','lang','player','sport','brand','carbrand','techbrand','fashbrand','foodbrand','bakery','juice','breakfast','job','plant'];
let ML=null;
function milQ(i,lvl){const tries=40;for(let t=0;t<tries;t++){
  const pool=lvl==='easy'?EASYC:lvl==='mid'?dictCats():HARDC,c=freshPick(pool,wC),need=lvl==='easy'?8:lvl==='mid'?4:2;
  const ls=LETTERS.filter(l=>(lvl==='hard'||lvl==='final'||!HARD.includes(l))&&wordsFor(c,l).length>=need);if(!ls.length)continue;
  const ls2=ls.filter(l=>!qRecent(c,l));let L=freshPick(ls2.length?ls2:ls,l=>wL(l)*wQ(c,l));if(lvl==='final'){const s=ls.slice().sort((a,b)=>wordsFor(c,a).length-wordsFor(c,b).length);L=s[0]}
  return{c,L,lvl}}return{c:'animal',L:'ا',lvl}}
