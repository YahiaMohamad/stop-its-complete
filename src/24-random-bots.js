const RMNM=['حودة','ميدو','زيزو','بودي','تيتو','بيبو','حمادة','شيكو','ميشو','سمسم','حمو','عزوز','سوكا','دودي','كوكو','بيسو','فيلو','حماصة','عبده','زوزو'];
const RMNF=['توتا','سوسو','لولو','ديدي','شوشو','كوكي','فيفي','نونا','ميمي','روري','جوجو','ميرو','بوسي','دودا','نوجا','لوكا'];
const RMAM=['الجامد','الأسطورة','البرنس','الزعيم','الفنان','العبقري','الخطير','الوحش','الكينج','الحريف','الجن','التقيل','المفتري','الصايع'];
const RMAF=['الجامدة','البرنسيسة','الأسطورة','القمر','العبقرية','الخطيرة','الكيوت','الملكة','الحريفة','الجن'];
const RMPM=['كابتن','دكتور','باشمهندس','المعلم','الأستاذ','عم'];
const RMW=['مش فاضيلك','ابن البلد','عاشق الكشري','ملك الطعمية','قلب الأسد','مستر بطاطس','فراولة','كيوي','ليمونة','سايب الدنيا','صاحب السعادة','ولا حاجة','مجهول','الحريف','أخطبوط الحروف','بنت أبوها','ست الكل','الواد التقيل','نينجا الكلمات','هادي بس خطير','عم الكلمات','ملكة الخانات','شبح الليل','مزاجنجي','قاهر الأتوبيس','بطل الحروف','زعيم الكومبليت','نعسان','جعان دايمًا','عاشق الشاي','بسبوسة','كنافة','فطيرة','أبو العريف','الغامض','بلا اسم','ابن الإيه','وحش الخانات','سيد الحروف','واحد صاحبك','مستعجل','على الله','كله تمام','حد شاف شاحني','هنا وبس','دماغ عالية','مش بخسر','النسر','الصقر','ذئب الكلمات','نجمة الصبح','غيمة','قمر 14','بنت النيل','ابن النيل','ريحانة','حبة فراولة','مكرونة','بطاطس محمرة','كاتشب','شاورما'];
const rmYr=()=>rnd([String(2003+Math.floor(Math.random()*11)),String(Math.floor(Math.random()*90)+10),String(3+Math.floor(Math.random()*11)).padStart(2,'0'),'٢٠٠'+'٤٥٦٧٨٩'[Math.floor(Math.random()*6)],'10','99','777','٧٧','1']);
const rmStretch=s=>{const a=[...s];if(a.length<3)return s;const i=1+Math.floor(Math.random()*(a.length-2));return /[اأإآدذرزوةءى ]/.test(a[i])?s:a.slice(0,i+1).join('')+'ـــ'+a.slice(i+1).join('')};
function rmName(){const f=Math.random()<.42,nm=rnd(f?RMF:RMM),nk=rnd(f?RMNF:RMNM),adj=rnd(f?RMAF:RMAM),r=Math.random();let s;
  if(r<.2)s=nm;else if(r<.33)s=nm+rnd(['','_',' '])+rmYr();else if(r<.45)s=nk;else if(r<.52)s=nk+rmYr();
  else if(r<.62)s=(f?nm:rnd([nm,nk]))+' '+adj;else if(r<.69)s=f?nm+' '+adj:rnd(RMPM)+' '+nm;else if(r<.73)s=f?'أم '+rnd(RMM):'أبو '+rnd(RMM);
  else if(r<.88)s=rnd(RMW);else if(r<.92)s=rmStretch(rnd([nm,nk]));else if(r<.95)s=nk.replace(/و$/,'ووو').replace(/ي$/,'ييي');
  else s=rnd(['ـ ','♡ ','★ ','~ ','✌ '])+rnd([nm,nk])+rnd([' ـ',' ♡',' ★',' ~','']);
  if(Math.random()<.07)s+=' '+rnd(['🔥','⚡','👑','🖤','💙','😎','🌙']);s=s.replace(/\s+/g,' ').trim();return [...s].length>16?nm:s}
/* المنافس العشوائي ميتلبسش أي حاجة تفضحه إنه كمبيوتر */
function rmAvatar(lv){let a,k=0;do{a=rmAvatar0(lv)}while(/🤖|👾/.test(a)&&++k<20);return /🤖|👾/.test(a)?'🦊':a}
/* أفاتار المنافس الوهمي لازم يناسب مستواه والفلوس اللي ممكن يكون جمعها لحد المستوى ده:
   مستوى 3 ميلبسش أسطورة بـ20 ألف. الميزانية تقريبًا 250×المستوى + 60×المستوى² وكل لاعب بيصرف جزء منها بس */
const rmWorth=lv=>Math.round(250*lv+60*lv*lv);
function rmAvVal(a){const pr=PREM.find(x=>x.e===a);if(pr)return pr.price||(pr.lv?pr.lv*120:300);const t=String(a).slice(0,2);return{'r:':350,'k:':600,'m:':2500,'b:':4500,'c:':3000,'l:':0}[t]||0}
/* صاحب اللعبة: البوت ميلبسش أي أفاتار حصري خالص (أقفاص، كارت مجهول، صناديق، مستويات، موسم، إنجازات)، حتى لو إنت فاتحه:
   ظهر «أسد الكريستال» بتاع الصناديق على بوت وكان شكله غريب. المجانيين واللي بيتباعوا في المتجر للكل بس */
const rmAvOk=a=>{const x=PREM.find(z=>z.e===a);return avOk(a)&&!/^[a-z]:/.test(String(a))&&(x?!x.ach&&!!x.price:!TIER[a])};
function rmAvatar0(lv){const fr=AVS.filter(rmAvOk),shop=Math.random()<Math.min(.85,.45+lv*.02);if(!shop)return rnd(fr);
  const cap=rmWorth(lv)*(.35+Math.random()*.65),pool=PREM.filter(x=>(!x.lv||x.lv<=lv)&&x.price<=cap).map(x=>x.e).filter(rmAvOk);return rnd(pool.length?pool:fr)}
function rmLevel(){const me=lvl(P.xp).n;if(Math.random()<.35)return Math.max(1,me+Math.floor(Math.random()*7)-3);const r=Math.random();
  return r<.36?2+Math.floor(Math.random()*5):r<.7?6+Math.floor(Math.random()*10):r<.92?16+Math.floor(Math.random()*20):36+Math.floor(Math.random()*34)}
const RMPER={fast:{spd:.86,stopP:.7,err:.06},calm:{spd:1.3,stopP:.2,err:-.02},pro:{spd:.92,stopP:.55,err:-.04},casual:{spd:1.12,stopP:.4,err:.04},nervous:{spd:.92,stopP:.7,err:.1},slow:{spd:1.55,stopP:.12,err:0}};
/* 🎚 المنافس العشوائي على قدّك: بنبص على آخر 10 ماتشات ضد منافسين عشوائيين. لو بتكسب كتير بيصعب، ولو بتخسر كتير بيسهل */
let RMLAST=null,RMSEEN=false;
setInterval(()=>{try{if(!NET.rm){RMSEEN=false;return}const h=(P.history||[])[0];if(!RMSEEN){RMSEEN=true;RMLAST=h;return}if(h&&h!==RMLAST){RMLAST=h;if(['win','loss','draw'].includes(h.o)){P.rmRes=(P.rmRes||[]).concat(h.o==='win'?1:h.o==='loss'?0:.5).slice(-10);save()}}}catch(e){}},1000);
function rmAdj(){const r=P.rmRes||[];if(r.length<3)return 0;const wr=r.reduce((a,b)=>a+b,0)/r.length;return Math.max(-.16,Math.min(.16,(wr-.5)*.4))}
function fakeOpp(){const lv=rmLevel(),pk=rnd(lv>15?['fast','calm','pro','pro','casual','nervous']:['fast','calm','casual','casual','nervous','slow']),pp=RMPER[pk];
  const adj=rmAdj(),acc=Math.max(.25,Math.min(.96,.36+Math.min(lv,60)*.0095+(Math.random()-.5)*.16+adj)),err=Math.max(.02,Math.min(.28,.13-lv*.0018+pp.err+(Math.random()-.5)*.06-adj*.35));
  let nm=rmName();for(let k=0;k<6&&(nm===P.name||nm.includes(P.name));k++)nm=rmName();const id='SC-'+Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');const cats=Math.random()<Math.min(.75,.3+lv*.012)?shuffle(Object.keys(CPACK)).slice(0,1+Math.floor(Math.random()*4)):[];return{id,cats,name:nm,avatar:rmAvatar(lv),lv,acc,err,spd:pp.spd*(.85+Math.random()*.3),stopP:pp.stopP,dk:acc<.42?'beg':acc<.55?'easy':acc<.7?'mid':acc<.84?'hard':'legend',leaveP:.25+Math.random()*.45}}

/* ---------- المنافس: بيتكلم مع المضيف بنفس رسايل الأونلاين ---------- */
function rmVConn(o){const h={};let bot=null;const vc={peer:'stopic-'+Math.random().toString(36).slice(2,8),open:true,metadata:{kind:'join'},reliable:true,
  on(t,f){(h[t]=h[t]||[]).push(f);return vc},emit(t,x){(h[t]||[]).slice().forEach(f=>{try{f(x)}catch(e){console.error(e)}})},
  send(m){if(!vc.open)return;let d;try{d=JSON.parse(JSON.stringify(m))}catch(e){return}setTimeout(()=>{if(vc.open&&bot)bot.recv(d)},35+Math.random()*120)},
  close(){if(!vc.open)return;vc.open=false;if(bot)bot.stop();RST(()=>vc.emit('close'),0)}};
  bot=rmBotAgent(o,vc);vc.bot=bot;return vc}
function rmBotAgent(o,vc){const B={me:1,T:[],iv:0,live:true};
  const later=(f,ms)=>{const t=setTimeout(()=>{if(B.live)try{f()}catch(e){console.error(e)}},Math.max(0,ms));B.T.push(t);if(B.T.length>400)B.T=B.T.slice(-200)};
  const say=m=>{if(!vc.open)return;setTimeout(()=>{if(vc.open&&B.live)vc.emit('data',m)},45+Math.random()*160)};
  /* لو وقّفت الجيم: الكمبيوتر بيستنى زي أي لاعب (كل حركاته متأجلة لحد ما تكمّل). ولو غبت كتير (من 4 لـ6 دقايق) بينسحب */
  const pat=o.room?1e12:window.__rmPat||(240+Math.random()*120)*1000;/* بيستناك من 4 لـ6 دقايق (اللاعب طلب صبر أطول) */B.pzw=window.setInterval(()=>{if(!B.live||!vc.open)return window.clearInterval(B.pzw);if(!(PZ.on&&PZ.by==='me')){B.pzAt=0;return}if(!B.pzAt)B.pzAt=RNOW()+pat;else if(RNOW()>B.pzAt)vc.close()},1000);
  B.stop=()=>{B.live=false;B.T.forEach(clearTimeout);clearInterval(B.iv);window.clearInterval(B.pzw)};
  const loop=f=>{clearInterval(B.iv);B.iv=setInterval(()=>{if(!B.live)return clearInterval(B.iv);try{f()}catch(e){console.error(e)}},300)};
  /* غلطة بني آدم: غلطة إملائية في كلمة صح، أو كلمة من خانة قريبة (حيوان بدل حشرة) — مش كلمة ملهاش علاقة */
  const NEAR={insect:['animal','bird'],animal:['bird','insect'],bird:['animal'],fruit:['veg'],veg:['fruit','plant'],plant:['veg','fruit'],fish:['animal'],job:['celeb'],country:['capital','city'],capital:['country','city'],city:['country','egplace'],food:['popular','breakfast'],drink:['juice'],juice:['drink','fruit'],color:['object'],boy:['girl'],girl:['boy']};
  const wrongW=(c,L)=>{const ws=wordsFor(c,L);if(ws.length&&Math.random()<.65)return typo(rnd(ws.slice(0,25)));const d=(catOf(c)||{}).d,nb=(NEAR[d]||[]).map(x=>dictCats().find(y=>(catOf(y)||{}).d===x)).filter(Boolean),o2=nb.map(x=>wordsFor(x,L)).flat().filter(w=>!ws.some(v=>key(v)===key(w)));return o2.length?rnd(o2.slice(0,30)):(ws.length?typo(rnd(ws.slice(0,25))):'')};
  B.recv=d=>{if(!B.live||!d||typeof d!=='object')return;const t=d.t;
    if(t==='start'){B.me=+d.you||1;B.cl={cats:(d.cats||[]).slice(),rc:Array.isArray(d.rc)?d.rc:null,letters:(d.letters||[]).slice(),mix:Array.isArray(d.mix)?d.mix:null,time:+d.time||60,nt:!!d.nt};B.clRound(0)}
    else if(t==='round')B.clRound(+d.r);
    else if(t==='stop')B.clSend(+d.r,true);
    else if(t==='vote'){if((d.need||[]).includes(B.me))later(()=>say({t:'vans',me:B.me,yes:Math.random()<.65}),1500+Math.random()*5000)}
    else if(t==='oaq'){if(o.room)return;/* كمبيوتر الغرفة ميحكمش على إجابات الناس */later(()=>say({t:'oaa',id:d.id,ok:Math.random()<.7}),1500+Math.random()*4500)}
    else if(t==='lobbyBack'){B.cr=null;clearInterval(B.iv);if(Math.random()<o.leaveP)later(()=>vc.close(),2500+Math.random()*9000)}
    else if(t==='chstart'){B.me=+d.you||1;B.chain()}
    else if(t==='sbstart'){B.me=+d.you||1}
    else if(t==='sbq')B.sbq(d);
    else if(t==='sbno'&&+d.n===B.sbn&&B.sbk&&Math.random()<o.acc)later(()=>{if(SB&&SB.n===B.sbn&&SB.win==null){const ws=wordsFor(B.sbq0.c,B.sbq0.L);if(ws.length)say({t:'sba',n:B.sbn,a:rnd(ws.slice(0,40))})}},(1400+Math.random()*2600)*o.spd);
    else if(t==='gxstart')B.gxOn();
    else if(t==='dustart'){B.me=+d.you||1;B.du={g:d.g,seen:''};if(d.g==='tug')B.tug()}
    else if(t==='dust')B.duSt(d.s||{});
    else if(t==='wdstart')B.wdOn();
    else if(t==='deny')vc.close()};
  /* كلاسيك */
  B.clRound=r=>{const R={r,sent:false,typed:{}};B.cr=R;const w=()=>{if(B.cr!==R)return;if(G&&G.mode==='online'&&G.r===r&&G.playing)B.clPlan(R);else if(!(G&&G.res&&G.res[r]))later(w,250)};w()};
  B.clPlan=R=>{const L=B.cl.letters[R.r],cats=(B.cl.rc&&B.cl.rc[R.r])||B.cl.cats,mx=B.cl.mix&&B.cl.mix[R.r],ba=(ac)=>mx?Object.assign({},...cats.map(c=>botAnswers([c],mx[c]||L,ac,o.err))):botAnswers(cats,L,ac,o.err),ans=(a=>Object.keys(a).length?a:ba(Math.min(.95,o.acc+.25)))(ba(o.acc)),ks0=shuffle(Object.keys(botNoSecret(ans,L))),ks1=ks0.filter(c=>!hardQ(c,mx?mx[c]:L)||Math.random()<o.acc*.22),ks=ks1.length?ks1:ks0.slice(0,1);let t=(2600+Math.random()*3400)*o.spd;
    /* سرعة كتابة بني آدم على الموبايل: تفكير + كتابة حرف حرف */
    ks.forEach(c=>{t+=(3600+Math.random()*5200+[...String(ans[c])].length*330)*o.spd;later(()=>{if(R.sent||B.cr!==R)return;R.typed[c]=ans[c];say({t:'prog',r:R.r,n:Object.keys(R.typed).length})},t)});
    const dl=B.cl.nt?Infinity:B.cl.time*1000,done=t+700+Math.random()*2200;
    /* بيقفل بس لو حل كل الخانات، أو نادرًا يرخم ويقفل وهو فاضله خانة واحدة. غير كده بيفضل يفكر لحد آخر الوقت */
    if((B.cl.nt&&!o.room)||(done<dl-1500&&(ks.length>=cats.length&&Math.random()<Math.max(.5,o.stopP)||ks.length>=cats.length-1&&cats.length>=4&&Math.random()<.08)))later(()=>{if(R.sent||B.cr!==R)return;say({t:'stop',r:R.r,name:o.name});B.clSend(R.r,true)},done);
    if(dl<Infinity)later(()=>B.clSend(R.r,false),dl+400+Math.random()*900)};
  B.clSend=(r,fast)=>{const R=B.cr;if(!R||R.r!==r||R.sent)return;R.sent=true;const a=Object.assign({},R.typed);later(()=>say({t:'ans',r,a}),fast?250+Math.random()*500:300+Math.random()*800)};
  /* سلسلة */
  B.chain=()=>{const res=botChain(o.dk,1),t0=Date.now(),dur=(7000+res.chain*(3200+Math.random()*4200))*o.spd;let hd=0;
    const tk=()=>{const now=Date.now();if(!hd&&NET.chres&&NET.chres[0])hd=now+4500+Math.random()*8000;if(now-t0>=dur||(hd&&now>=hd)){/* لما إنت تخلص هو بيخلص أسرع، بس سلسلته كاملة (قبل كده كانت بتتقص لصفر) */const ch=res.chain;say({t:'chres',chain:ch,score:Math.round(res.score*(res.chain?ch/res.chain:0))});return}later(tk,500)};tk()};
  /* سرعة / أنقذه / عشوائي سريع */
  B.sbq=d=>{const n=+d.n,c=str(d.c,30),L=str(d.L,1);B.sbn=n;B.sbq0={c,L};B.sbk=0;const ws=wordsFor(c,L),kw=knownWords(c,L,o.acc);
    const know=kw.length&&Math.random()<o.acc*(ws.length>=8?1.06:ws.length>=5?.9:ws.length>=3?.55:ws.length===2?.3:.18);const live=()=>SB&&SB.n===n&&SB.win==null;
    if(!know){if(Math.random()<.3)later(()=>{const w=wrongW(c,L);if(live()&&w)say({t:'sba',n,a:w})},(4500+Math.random()*8000)*o.spd);return}
    B.sbk=1;const tt=((1-o.acc)*10500+2300+Math.random()*5200)*o.spd;
    if(Math.random()<o.err*1.5)later(()=>{const w=wrongW(c,L);if(live()&&w)say({t:'sba',n,a:w})},tt*.6);
    later(()=>{if(live())say({t:'sba',n,a:rnd(kw.slice(0,40))})},tt)};
  /* صفّها: إكس أو / بينجو */
  B.gxPick=me=>{const C=GX.cells,op=1-me,free=C.map((c,i)=>i).filter(i=>C[i].o===-1);if(!free.length)return -1;const smart=.2+o.acc*.8;let best=free[0],bv=-1e9;
    for(const i of free){let v=0;for(const ln of GX.lines){if(!ln.includes(i))continue;const mine=ln.filter(k=>C[k].o===me).length,his=ln.filter(k=>C[k].o===op).length;
      if(his===0)v+=Math.pow(mine+1,2.4)*(mine===ln.length-1?6:1);if(mine===0)v+=Math.pow(his,2.3)*(his===ln.length-1?4.5:.8)}
      v*=.55+Math.min(.95,wordsFor(C[i].c,C[i].L).length/14);/* مربع غلط فيه قبل كده؟ بيبعد عنه زي البني آدم */if((B.gxF||{})[GX.id+':'+i])v*=.12;v+=Math.random()*(1-smart)*14;if(v>bv){bv=v;best=i}}
    return Math.random()>smart?rnd(free):best};
  B.gxOn=()=>{let k0='';loop(()=>{if(!GX||!GX.online||GX.win!=null||GX.phase==='end')return;const me=1-GX.meI;if(GX.turn!==me)return;
    const key=GX.id+':'+GX.cells.map(c=>c.o+'.'+(c.f||0)).join(',');
    if(GX.phase==='pick'&&k0!==key+'p'){k0=key+'p';const i=B.gxPick(me);if(i<0)return;const id=GX.id;later(()=>{if(GX&&GX.id===id&&GX.turn===me&&GX.phase==='pick')say({t:'gxsel',i,id})},(1100+Math.random()*2800)*o.spd)}
    else if(GX.phase==='ans'&&k0!==key+'a'){k0=key+'a';const sel=GX.sel,x=GX.cells[sel],ws=wordsFor(x.c,x.L),n=ws.length,id=GX.id,T=GX.T?GX.T*1000:20000;
      /* زي أي بني آدم: السؤال اللي إجاباته قليلة جدًا (مستوى صعب/أسطوري) نادرًا لما يعرفه */const ch=Math.max(.05,Math.min(.96,o.acc*(n>=12?1.08:n>=6?.92:n>=4?.6:n===3?.42:n===2?.28:.16)*({legend:.65,hard:.85}[GX.diff]||1))),ok=n&&Math.random()<ch,still=()=>GX&&GX.id===id&&GX.sel===sel&&GX.phase==='ans'&&GX.turn===me;
      if(ok)later(()=>{if(still())say({t:'gxres',i:sel,ok:true,w:rnd(ws.slice(0,40)),nc:null,id,to:false})},Math.min(T-1600,(1900+Math.random()*Math.min(7500,T*.5))*o.spd));
      else if((B.gxF=B.gxF||{},B.gxF[id+':'+sel]=1,Math.random()<.45))later(()=>{if(still())say({t:'gxres',i:sel,ok:false,w:Math.random()<.7?wrongW(x.c,x.L):'',nc:null,id,to:false})},Math.min(T-1200,4000+Math.random()*7000));
      else{B.gxF=B.gxF||{};B.gxF[id+':'+sel]=1;later(()=>{if(still())say({t:'gxres',i:sel,ok:false,w:'',nc:null,id,to:true})},T+150)}}})};
  /* 🔨 المزاد / 🪢 شد الحبل */
  B.duSt=s=>{if(!B.du||s.g!=='auction')return;const q=s.q||{},k=s.r+'|'+s.phase+'|'+s.turn+'|'+s.bid;if(B.du.seen===k)return;B.du.seen=k;if(q.c&&B.du.kq!==q.c+q.L){B.du.kq=q.c+q.L;B.du.kw=knownWords(q.c,q.L,o.acc)}const ws=q.c?B.du.kw:[],n=ws.length;
    if(s.phase==='bid'&&s.turn===B.me){const cap=Math.max(1,Math.min(s.max,Math.round(Math.min(n,16)*o.acc*.55*(.7+Math.random()*.6)))),want=Math.max(1,Math.round(cap*(.75+Math.random()*.4)));
      later(()=>{if(!DU||DU.over||DU.phase!=='bid'||DU.turn!==B.me)return;if(s.bid&&(s.bid>=want||s.bid>=s.max))say({t:'duact',a:{k:'pass'}});else say({t:'duact',a:{k:'bid',n:Math.min(s.max,s.bid+1+(Math.random()<.2?1:0))}})},(1300+Math.random()*2600)*o.spd)}
    else if(s.phase==='do'&&s.doer===B.me){const cap=Math.round(Math.min(n,16)*o.acc*.6),ok=s.bid<=cap?Math.random()>o.err*.6:Math.random()<.15,reach=ok?s.bid:Math.max(0,s.bid-1-Math.floor(Math.random()*2)),L=shuffle(ws).slice(0,reach);let t=0;
      L.forEach(w=>{t+=(1700+Math.random()*2600+[...w].length*120)*o.spd;later(()=>{if(DU&&!DU.over&&DU.phase==='do'&&DU.doer===B.me)say({t:'duact',a:{k:'word',w}})},t)});
      if(!ok)later(()=>{if(DU&&!DU.over&&DU.phase==='do'&&DU.doer===B.me)say({t:'duact',a:{k:'give'}})},t+5000+Math.random()*4000)}};
  B.tug=()=>{const step=()=>later(()=>{if(!DU||DU.over||DU.done||DU.g!=='tug')return;if(Math.random()<Math.min(.9,o.acc+.2))say({t:'duact',a:{k:'pull',f:Math.random()<.3}});step()},(2600+Math.random()*4600)*o.spd/(.5+o.acc*.6));step()};
  /* حزّر فزّر */
  B.wdGuess=()=>{const n=WD.n,all=String(D[catOf(WD.c).d]||'').split('،').map(x=>x.trim()),lst0=all.filter(w=>w&&!/\s/.test(w)&&/^[ء-يً-ٟ]+$/.test(w)&&wdLetters(w).length===n);
    /* البوت زي البني آدم: الكلمات المشهورة يعرفها، والنادرة نادرًا لما يفتكرها */
    const seed=w=>{let h=7;for(const ch of WD.w+'|'+w+'|'+(WDD?WDD.rnd:0))h=(h*31+ch.charCodeAt(0))>>>0;return h%1000/1000};
    const knows=w=>{const i=all.indexOf(w);return i>=0&&i<WDCOM?seed(w)<.95:i<WDCOM*2.5?seed(w)<.04+o.acc*.08+(WD.rows.length>=6?.1:0):false};
    const lst=lst0.filter(knows);
    const tried=new Set(WD.rows.map(r=>r.g.map(wdEq).join(''))),fresh=w=>!tried.has(wdLetters(w).map(wdEq).join(''));
    const hOk=(r,w)=>{const L=wdLetters(w).map(wdEq);return r.g.every((x,i)=>r.r[i]==='p'?L.includes(wdEq(x)):r.r[i]==='r'?!L.includes(wdEq(x)):true)},full=w=>WD.rows.every(r=>r.h?hOk(r,w):wdEval(r.g,wdLetters(w)).join('')===r.r.join('')),greens=w=>{const L=wdLetters(w).map(wdEq);return WD.rows.every(r=>r.r.every((x,i)=>x!=='g'||wdEq(r.g[i])===L[i]))};
    /* زي البني آدم: بيخمّن من كلمات كتير يعرفها، وكل ما اللوحة تتملي يستغلها أكتر. ومستحيل تقريبًا يجيبها من أول أو تاني محاولة */
    /* البوت بيخمّن من الكلمات اللي يعرفها بس (المشهورة)، وبيستغل اللوحة على قد الحروف اللي اتكشفت فعلًا:
       لو الحروف لسه مش واضحة مبيعرفش يوصل للكلمة، وكلمة نادرة زي «صيدا» غالبًا مبيعرفهاش خالص */
    const r=WD.rows.length,info=WD.rows.reduce((m,x)=>Math.max(m,x.r.filter(c=>c==='g').length+x.r.filter(c=>c==='y').length*.5),0)/n,
      pf=[0,.04,.12,.25,.4,.55,.65,.75][Math.min(7,r)]*(.6+o.acc*.5)*Math.min(1,.25+info),tgt=wdLetters(WD.w).map(wdEq).join('');let pool=[];
    if(r&&Math.random()<pf)pool=lst.filter(w=>fresh(w)&&full(w));if(!pool.length&&r>=2&&Math.random()<.35)pool=lst.filter(w=>fresh(w)&&greens(w));if(!pool.length)pool=lst.filter(fresh);
    const pk=ps=>rnd(ps);
    let w=pool.length?pk(pool):(rnd(lst0.filter(x=>fresh(x)&&wdLetters(x).map(wdEq).join('')!==tgt))||rnd(lst0)||WD.w);
    const isT=x=>wdLetters(x).map(wdEq).join('')===tgt;
    /* البوت معاه قاموس الخانة، فلو اللوحة سابت كلمة واحدة بس كان بيجيبها على طول (كأن الإجابة متسرّباله).
       البني آدم لازم يفتكر الكلمة بنفسه، فاحتمال إنه يكتب الكلمة الصح بيزيد بالراحة مع كل سطر، ومهما اللوحة وضحت مبيبقاش مضمون */
    if(isT(w)){const pT=[.01,.03,.09,.2,.34,.48,.6,.7,.78,.85][Math.min(9,r)]*(.55+o.acc*.5)*Math.min(1,.4+info*.8);
      if(Math.random()>pT){const c0=lst0.filter(x=>fresh(x)&&full(x)&&!isT(x)),g0=lst0.filter(x=>fresh(x)&&greens(x)&&!isT(x)),a0=lst0.filter(x=>fresh(x)&&!isT(x));const alt=c0.length?c0:g0.length&&Math.random()<.7?g0:a0;if(alt.length)w=rnd(alt)}}
    return wdLetters(w)};
  B.wdOn=()=>{let k0='';loop(()=>{if(!WD||!WD.duel||!WDD||!WDD.online||WD.done)return;const me=1-WDD.meI;if(WD.turn!==me)return;const key=WDD.rnd+':'+WD.rows.length+':'+(WD.tn||0)+':'+WD.w;if(k0===key)return;k0=key;
    const g=B.wdGuess(),rn=WD.rows.length;later(()=>{if(WD&&!WD.done&&WD.turn===me&&WD.rows.length===rn)say({t:'wdg',g})},(3800+Math.random()*7500+rn*800)*o.spd)})};
  return B}

/* ---------- البحث + المطابقة ---------- */
let RMQ=null;
const RMSIL=`<svg viewBox="0 0 60 60" class="rmsil"><circle cx="30" cy="22" r="11"/><path d="M8 58c1-14 10-21 22-21s21 7 22 21z"/></svg>`;
function rmFace(h){return`<div class="rmf" style="--h:${h}">${RMSIL}<i></i><i></i></div>`}
function rmOpen(kind,n){n=n===3?3:2;if(!MODEN[kind]&&!(kind==='any'&&n===3))return;if(n===3&&kind!=='any'&&!M3.includes(kind))n=2;if(!P.name)return;if(G&&G.playing)return toast('خلّص الجولة الأول');btOff();document.querySelectorAll('.cover.askc,.cover.rmx').forEach(c=>c.remove());rmStop();
  const L=lvl(P.xp).n,hs=[200,265,330,20,150,290,45,180];const d=document.createElement('div');d.className='cover rmx';
  d.innerHTML=`<div class="rmbx"><div class="rmhd"><span class="rmlive"><i></i>أونلاين</span><b>${MODEN[kind]||'🔀 اللعبة تختار'}</b>${n===3?'<span class="rm3t">👥 مباراة ثلاثية</span>':''}</div>
   <div class="rmar ${n===3?'t3':''}"><div class="rmsd"><span class="rmav">${avHTML(P,'l')}</span><b>${esc(P.name)}</b><em>⭐ مستوى ${L}</em></div>${n===3?'':'<span class="rmvs">VS</span>'}
    ${Array.from({length:n-1},(_,k)=>`<div class="rmsd op" data-s="${k}"><div class="rmslot"><div class="rmreel">${hs.concat(hs).map(rmFace).join('')}</div><span class="rmscan"></span></div><b class="rmon"><span class="rmsk"></span></b><em class="rmol"><span class="rmsk s"></span></em></div>`).join('')}</div>
   <div class="rmrad"><i></i><i></i><i></i><span id="rmtm">0:00</span></div><p class="rmmsg" id="rmmsg">بندوّر على لاعب فاتح دلوقتي…</p>
   <button class="btn g w" data-rmx="1">إلغاء</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target.closest('[data-rmx]')){rmStop();d.remove()}});
  const R=RMQ={kind,n,tag:(n===3?'3':'')+kind,t0:Date.now(),el:d,live:true,fallAt:Date.now()+3800+Math.random()*7200};
  const msgs=['بندوّر على لاعب فاتح دلوقتي…','بندوّر على حد في مستواك…','بنوسّع البحث شوية…','لسه بندوّر… ثواني'];
  R.ck=setInterval(()=>{if(RMQ!==R||!R.live)return clearInterval(R.ck);const s=Math.floor((Date.now()-R.t0)/1000),t=$('#rmtm'),m=$('#rmmsg');if(t)t.textContent='0:'+String(s).padStart(2,'0');if(m&&!R.found)m.textContent=msgs[Math.min(msgs.length-1,Math.floor(s/3))]},500);
  ensurePeer().then(()=>{if(RMQ===R&&R.live)rmSeek(R)}).catch(()=>{if(RMQ!==R)return;rmStop();d.remove();toast('مفيش اتصال بالإنترنت، جرّب تاني')})}
function rmStop(){const R=RMQ;if(!R)return;R.live=false;clearInterval(R.ck);clearTimeout(R.ft);if(R.hold)try{R.hold.destroy()}catch(e){}R.hold=null;if(R.jc&&!R.found)try{R.jc.close()}catch(e){}RMQ=null}
const rmMe=()=>({kind:'mm',name:P.name,avatar:P.avatar,lv:lvl(P.xp).n});
function rmTryJoin(R,lid){return new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;clearTimeout(to);try{NET.peer.off('error',onErr)}catch(e){}if(!v)try{c.close()}catch(e){}res(v)};
  const onErr=e=>{if(e&&e.type==='peer-unavailable'&&String(e.message||'').includes(lid))fin(null)};let c;
  try{NET.peer.on('error',onErr);c=NET.peer.connect(lid,{metadata:{...rmMe(),mode:R.tag},reliable:true})}catch(e){return fin(null)}R.jc=c;
  const to=setTimeout(()=>fin(null),2600);c.on('data',m=>{if(m&&m.t==='mmok'&&String(m.code||'').length>=4)fin({code:String(m.code),name:str(m.name,18)||'لاعب',avatar:avOk(m.avatar)?m.avatar:'🙂',lv:Math.max(1,Math.min(100,+m.lv||1))});else if(m&&m.t==='mmno')fin(null)});c.on('close',()=>fin(null))})}
function rmTryHold(R,lid){return new Promise(res=>{let p,st=0;try{p=new window.Peer(lid,{debug:0})}catch(e){return res('err')}
  const to=setTimeout(()=>{if(!st){st=1;try{p.destroy()}catch(e){}res('err')}},6000);
  p.on('open',()=>{if(st)return;st=1;clearTimeout(to);if(RMQ!==R||!R.live){try{p.destroy()}catch(e){}return res('dead')}R.hold=p;res('held')});
  p.on('error',e=>{if(st)return;st=1;clearTimeout(to);try{p.destroy()}catch(x){}res(e&&e.type==='unavailable-id'?'taken':'err')});
  p.on('connection',c=>{c.on('open',()=>{const m=c.metadata||{};if(RMQ!==R||!R.live||(R.found&&R.n!==3)||m.kind!=='mm'||m.mode!==R.tag){try{c.send({t:'mmno'})}catch(e){}return setTimeout(()=>{try{c.close()}catch(e){}},400)}
    if(R.n===3)return rm3Join(R,c,m);
    R.found=true;clearTimeout(R.ft);NET.conns.forEach(x=>{try{x.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.hostConn=null;NET.host=true;NET.inLobby=true;NET.rm={kind:R.kind,host:true,t:Date.now()};
    try{c.send({t:'mmok',code:shortId(),...rmMe()})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}try{p.destroy()}catch(e){}if(R.hold===p)R.hold=null},1500);
    rmReveal(R,{name:str(m.name,18)||'لاعب',avatar:avOk(m.avatar)?m.avatar:'🙂',lv:Math.max(1,Math.min(100,+m.lv||1))},()=>{NET.rm.ready=true;rmMaybeBegin()});
    setTimeout(()=>{if(NET.rm&&NET.rm.host&&!NET.rm.started&&!NET.lobby.length&&RMQ===R){toast('المنافس فصل، بندوّر تاني…');rmReset();rmOpen(R.kind)}},12000)})})})}
async function rmSeek(R){const lid=PFX+'mm-'+R.tag;
  while(RMQ===R&&R.live&&!R.found&&Date.now()<R.fallAt-500){
    const j=await rmTryJoin(R,lid);if(RMQ!==R||!R.live||R.found)return;
    if(j){R.found=true;NET.conns.forEach(x=>{try{x.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.host=false;NET.inLobby=false;NET.rm={kind:R.kind,host:false,t:Date.now()};
      R.jn=1;return rmReveal(R,j,()=>{NET.rm={kind:R.kind,host:false,t:Date.now()};joinRoom(j.code);NET.joinCode=null;rmWatch(R)})}
    const h=await rmTryHold(R,lid);if(RMQ!==R||!R.live||R.found)return;
    if(h==='held'){R.ft=setTimeout(()=>{if(RMQ===R&&R.live&&!R.found){try{R.hold.destroy()}catch(e){}R.hold=null;rmBotGo(R)}},Math.max(300,R.fallAt-Date.now()));return}
    await new Promise(r=>setTimeout(r,250+Math.random()*450))}
  if(RMQ===R&&R.live&&!R.found)rmBotGo(R)}
function rmFakeSave(o){try{const L=LV[Math.max(0,Math.min(LV.length-1,o.lv-1))],nx=LV[Math.min(LV.length-1,o.lv)],xp=Math.round(L[0]+Math.random()*Math.max(50,(nx[0]-L[0])*.9)),games=Math.round(o.lv*(5+Math.random()*9)+3),r=()=>Math.random();
  P.fakes=P.fakes||{};P.fakes[o.id]={name:o.name,avatar:o.avatar,lv:o.lv,xp,games,wins:Math.round(games*(.28+o.acc*.4)),chainBest:Math.round(3+o.lv*(.4+r()*.5)),seen:Date.now(),plays:{online:Math.round(games*(.15+r()*.3)),chain:Math.round(games*r()*.25),speed:Math.round(games*r()*.2),journey:Math.round(o.lv*r()*1.5),mil:Math.round(games*r()*.1),mix:Math.round(games*r()*.15)}};
  const keep=new Set((P.recent||[]).map(x=>x.id).concat(o.id));Object.keys(P.fakes).forEach(k=>{if(!keep.has(k))delete P.fakes[k]});save()}catch(e){}}
function rmBotGo(R){if(R.n===3){rm3Host(R);return rm3Add(R,rm3Bot())}R.found=true;const o=fakeOpp();rmFakeSave(o);rmReveal(R,o,()=>{NET.conns.forEach(x=>{try{x.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.hostConn=null;NET.host=true;NET.inLobby=true;NET.rm={kind:R.kind,host:true,ready:true,t:Date.now()};
  const vc=rmVConn(o);hostBind(vc);setTimeout(()=>{if(vc.open)hostMsg(vc,{t:'hello',name:o.name,avatar:o.avatar,id:o.id,cats:o.cats||[]})},120+Math.random()*300)})}
function rmReveal(R,o,next){const d=R.el;if(!d||!d.isConnected)return next();if(R.n===3){rm3Put(R,o,0);return setTimeout(()=>{if(RMQ===R)next()},900)}const s=d.querySelector('.rmslot'),m=$('#rmmsg');clearInterval(R.ck);
  if(s){s.classList.add('stop');setTimeout(()=>{s.innerHTML=`<div class="rmcard"><span class="av l">${avP(o)}</span></div>`;s.classList.add('got')},380)}
  setTimeout(()=>{const n=d.querySelector('.rmon'),l=d.querySelector('.rmol');if(n)n.textContent=o.name;if(l)l.textContent='⭐ مستوى '+o.lv;d.classList.add('found')},520);
  if(m)m.textContent='لقينا منافس! استعد 🔥';const b=d.querySelector('[data-rmx]');if(b)b.remove();
  setTimeout(()=>{if(RMQ!==R)return;next()},1900)}
function rmMaybeBegin(){const r=NET.rm;if(!r||!r.host||r.started||!r.ready||NET.lobby.length<(r.n===3?2:1))return;if(r.kind==='any')r.kind=rnd(M3);r.started=true;rmClose();
  const s=P.set,kp={};['omode','catMode','rcount','time','rounds','notime','secret','gxk','chnt','wdr'].forEach(k=>kp[k]=s[k]);
  s.omode=r.kind;if(['classic','uniq','rmix','oneb'].includes(r.kind)){s.catMode='random';s.rcount=rnd([4,5,5,6]);s.time='auto';s.rounds=rnd([2,2,3,3,3,1]);s.notime=false;s.secret=false}s.chnt=false;s.wdr=rnd([1,3,3,5]);
  try{hostStart()}catch(e){console.error(e)}finally{Object.assign(s,kp);save()}}
function rmWatch(R){let n=0;const iv=setInterval(()=>{n++;try{rm3Peek(R)}catch(e){}if(!['joining','clobby'].includes(SCR)||n>(R.n===3?110:40)){clearInterval(iv);rmClose()}},250)}
function rmClose(){const R=RMQ;if(R){R.live=false;clearInterval(R.ck);clearTimeout(R.ft);if(R.hold)try{R.hold.destroy()}catch(e){}RMQ=null;const el=R.el;if(el){el.classList.add('out');setTimeout(()=>el.remove(),260)}}}
function rmReset(){NET.rm=null;NET.host=false;NET.inLobby=false;NET.conns.forEach(c=>{try{c.close()}catch(e){}});NET.conns=[];NET.lobby=[]}
/* ضد واحد ولا اتنين: بيتحدد هنا قبل البحث بس. شاشة البحث نفسها مفيهاش اختيار */
function rmAsk(k){if(!M3.includes(k))return rmOpen(k);document.querySelectorAll('.cover.askc').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover askc';
  d.innerHTML=`<div class="card rmpc"><h3>${RIVSVG} منافس عشوائي أونلاين</h3><p class="small mute" style="margin:4px 0 12px">${MODEN[k]}</p><div class="grid2"><button type="button" class="btn y" data-rq="2">👤 ضد واحد</button><button type="button" class="btn b" data-rq="3">👥 ضد اتنين</button></div><button class="btn g w" data-rq="x" style="margin-top:10px">إلغاء</button></div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)return d.remove();const b=e.target.closest('[data-rq]');if(!b)return;d.remove();if(b.dataset.rq!=='x')rmOpen(k,+b.dataset.rq)})}
/* المنافس العشوائي بيخلص بخروجك من شاشة النتيجة. قبل كده كان بيفضل «موجود»، فكل لعبة بعدها (حتى ضد الكمبيوتر) تقول «نفس اللعبة تاني مع فلان» وتتحسب ماتش عشوائي */
function rmDrop(){if(!NET.rm||!NET.rm.started||!NET.host)return;try{netAll({t:'deny',why:'المنافس خرج'})}catch(e){}const cs=NET.conns;setTimeout(()=>cs.forEach(c=>{try{c.close()}catch(e){}}),300);NET.rm=null;NET.conns=[];NET.lobby=[];NET.host=false;NET.inLobby=false}
function rmPick(){document.querySelectorAll('.cover.askc').forEach(c=>c.remove());let n=2;const d=document.createElement('div');d.className='cover askc';
  const draw=()=>{d.innerHTML=`<div class="card rmpc"><h3>${RIVSVG} منافس عشوائي أونلاين</h3><div class="grid2" style="margin:8px 0 6px"><button type="button" class="chip ${n===2?'on':''}" data-rn="2">👤 ضد واحد</button><button type="button" class="chip ${n===3?'on':''}" data-rn="3">👥 ثلاثية (ضد اتنين)</button></div>
  <p class="small mute" style="margin:4px 0 10px">${n===3?'سيب اللعبة تختار، أو اختار إنت. الألعاب اللي بالدور بين اتنين مش هنا.':'اختار اللعبة، وإحنا نجيبلك لاعب يواجهك دلوقتي'}</p>
  <div class="rmpk">${n===3?'<button type="button" class="btn y any" data-rk="any">🔀 اللعبة تختار</button>':''}${Object.entries(MODEN).filter(([k])=>n===2||M3.includes(k)).sort((a,b)=>(b[0]==='classic')-(a[0]==='classic')).map(([k,v])=>`<button type="button" class="btn g" data-rk="${k}">${v}</button>`).join('')}</div><button class="btn g w" data-rk="x" style="margin-top:10px">إلغاء</button></div>`};draw();
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)return d.remove();const q=e.target.closest('[data-rn]');if(q){n=+q.dataset.rn;return draw()}const b=e.target.closest('[data-rk]');if(!b)return;d.remove();if(b.dataset.rk!=='x')rmOpen(b.dataset.rk,n)})}
Object.assign(A,{pwset:k=>{if(!['auto','on','off'].includes(k))return;P.set.pw=k;save();lowfxApply();keep(settings)},rmgo:k=>rmAsk(k),rmpick:()=>rmPick()});

/* ====== 🪧 هيدر موحّد لكل الصفحات ====== */
const PGNO=new Set(['home','playhub','avatars','rules','help','play','quick','sb','chwait','wordle','gxplay','mil','milend','tut','rights','profile','friends','road','spin']);
const PGIC={settings:'⚙️',board:'🌍',achs:'🏅',themes:'🎨',nb:'📒',cages:'🔒',boxes:'🎁',season:'🏆',tutlist:'🎬',backup:'☁️',clan:'🛡',online:'🌐',arena:'⚔',journey:'🗺',cats:'🗂',setup:'🎮',genie:'🧞'};
const FRSVG=`<svg viewBox="0 0 48 48" class="frsvg" aria-hidden="true"><defs><linearGradient id="frg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#2563eb"/></linearGradient><linearGradient id="frg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fda4af"/><stop offset="1" stop-color="#e11d48"/></linearGradient></defs><circle cx="17" cy="15" r="7" fill="url(#frg1)"/><path d="M4 40c0-8 6-14 13-14s13 6 13 14z" fill="url(#frg1)"/><circle cx="32" cy="17" r="6.5" fill="url(#frg2)"/><path d="M20 42c0-7 5.5-12.5 12-12.5S44 35 44 42z" fill="url(#frg2)"/><path d="M24 7l1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4z" fill="#fbbf24"/></svg>`;
function pgHead(name){try{if(PGNO.has(name))return;const m=app();let el=m.firstElementChild;while(el&&(el.classList.contains('gtabs')||el.classList.contains('alertb')))el=el.nextElementSibling;if(!el)return;
  let h2=null,extra=[];if(el.tagName==='H2')h2=el;else if(el.classList.contains('row')&&el.firstElementChild&&el.firstElementChild.tagName==='H2'){h2=el.firstElementChild;extra=[...el.children].slice(1)}
  if(!h2)return;let html=h2.innerHTML.trim(),ic='';const re=/^(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)\s*/u,re2=/\s*(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)$/u;
  let k=html.match(re);if(k){ic=k[1];html=html.slice(k[0].length)}else{k=html.match(re2);if(k){ic=k[1];html=html.slice(0,-k[0].length)}}
  if(!ic)ic=PGIC[name]||'🌟';const nx=el.nextElementSibling,sub=nx&&nx.tagName==='P'&&nx.classList.contains('mute')?nx:null;
  const d=document.createElement('div');d.className='pgh';d.innerHTML=`<span class="pgi">${ic}</span><div class="pgt"><h2>${html}</h2>${sub?`<small>${sub.innerHTML}</small>`:''}</div>`;
  if(extra.length){const x=document.createElement('div');x.className='pgx';extra.forEach(e=>x.appendChild(e));d.appendChild(x)}
  el.replaceWith(d);if(sub)sub.remove()}catch(e){}}

/* ====== 🧭 الشريط السفلي ====== */
const BNAV=[['home','🏠','الرئيسية',['home']],['playhub','🎮','العب',['playhub','lochub']],['cages','🎒','مجموعتي',['cages','boxes','frames']],['avatars','🛍','المتجر',['avatars']],['friends','👥','أصدقائي',['friends']],['profile','👤','حسابي',['l','profile']],['settings','⚙️','الإعدادات',['settings','themes','backup']]];
const BNSHOW=new Set(['home','playhub','avatars','clan','l','profile','s','board','achs','settings','themes','nb','cages','boxes','season','genie','rules','help','tutlist','friends','road','backup','rights','frames','lochub']);
