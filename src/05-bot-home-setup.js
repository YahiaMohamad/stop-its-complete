/* ====== الكمبيوتر ====== */
function typo(w){const a=[...w];if(a.length<3)return w;const i=1+Math.floor(Math.random()*(a.length-1)),t=Math.random();
  if(t<.4)a.splice(i,1);else if(t<.7&&i<a.length-1)[a[i],a[i+1]]=[a[i+1],a[i]];else a.splice(i,0,rnd('اويهن'.split('')));return a.join('')}
function botAnswers(cats,L,acc,err=0){const out={};for(const cid of cats){const c=catOf(cid),pool=c.d||c.b;if(!pool)continue;
  if(Math.random()>(c.d?acc:acc*.55))continue;const all=D[pool].split('،'),list=all.filter(w=>starts(w,L));if(!list.length)continue;
  let w=list[Math.floor(Math.random()**2*list.length)];
  if(Math.random()<err){const t=Math.random();
    if(t<.35){const o=all.filter(x=>!starts(x,L));if(o.length)w=rnd(o)}            // اتلخبط في الحرف
    else if(t<.7)w=typo(w)                                                       // غلطة إملائية (أحيانًا بتتصحح)
    else{const other=Object.keys(D).filter(k=>k!==pool).map(k=>D[k].split('،').filter(x=>starts(x,L)&&!IDX[pool].has(key(x)))).flat();if(other.length)w=rnd(other)}} // كلمة من خانة تانية
  out[cid]=w}return out}
/* سرعة الكتابة: كام ثانية للإجابة الواحدة (حتى الأسطوري بياخد وقت زي البني آدم) */
const BOTSP={beg:12,easy:10,mid:8.5,hard:7,legend:6};
function makeBots(n,diff){const acc=DIFF[diff][1],names=shuffle(BOTN.filter(n=>n!==P.name)),avs=shuffle(BOTAV.filter(a=>a!==P.avatar));const err=DIFF[diff][2];return Array.from({length:n},(_,i)=>({name:names[i],avatar:avs[i%avs.length],bot:true,err,acc:Math.min(.95,acc+Math.random()*.08-.04),sp:(BOTSP[diff]||8)*(.9+Math.random()*.25)}))}

/* ====== الإعدادات المحسوبة ====== */
function resolveCats(){const s=P.set;if(s.catMode==='manual')return s.cats.slice();
  if(P.kids)return freshOrder(KIDCATS,wC).slice(0,Math.min(s.rcount,KIDCATS.length));
  const withD=freshOrder(CATS.filter(c=>c.d&&catOn(c)).map(c=>c.id),wC),open=freshOrder(CATS.filter(c=>!c.d).map(c=>c.id).concat(P.customCats.map(c=>c.id)),wC);
  const n=s.rcount,a=Math.ceil(n*.7),got=[];const take=(l,k)=>{for(const c of l){if(got.length>=k)break;if(!got.some(x=>catClash(x,c)))got.push(c)}};
  take(withD,a);take(open,n);if(got.length<n)take(withD.concat(open).filter(c=>!got.includes(c)),n);
  /* لو مفيش كفاية خانات من غير تعارض نكمّل بأي خانة */for(const c of withD.concat(open)){if(got.length>=n)break;if(!got.includes(c))got.push(c)}
  /* نعلّم الخانات دي إنها اتسألت، عشان الجيم الجاي ييجي بخانات تانية ومنقعدش نلف على نفس الخانات */if(!RCNM)try{got.forEach(c=>useMark(c,''))}catch(e){}return shuffle(got)}
var RCNM=0;
/* خانات ينفع لها نفس الإجابة (مشروب وعصير، فاكهة ونبات…) متجيش مع بعض في الاختيار العشوائي */
const CCLASH=[['grain','spice'],['grain','plant','fruit'],['grain','veg'],['grain','food','breakfast','popular'],['grain','sweet'],['drink','juice'],['fruit','plant','veg','red','juice'],['food','popular','breakfast','bakery'],['sweet','bakery'],['city','gov','capital','egplace','country'],['brand','carbrand','techbrand','fashbrand','foodbrand'],['celeb','actor','singer','player','egplayer'],['player','egplayer'],['animal','sea','fly','fear','sound','room','fish','bird','insect'],['bird','fly'],['insect','fly','fear','room'],['object','kitchen','school','street','house','daily','tool','travel','bag'],['instrument','sound'],['sport','game'],['space','fly'],['color','red']];
const catClash=(a,b)=>a!==b&&CCLASH.some(g=>g.includes(a)&&g.includes(b));
const autoTime=n=>Math.max(30,Math.min(300,n*10));
const suggestTime=n=>{const want=n*8+15;return TIMES.filter(t=>t!=='auto').reduce((b,t)=>Math.abs(t-want)<Math.abs(b-want)?t:b,20)};
const fmtT=t=>t==='auto'?'تلقائي':t<60?t+' ث':(t/60)+' د';
const ntOn=()=>!!G&&(G.mode==='online'?!!G.nt:(!!P.set.notime&&['solo','local','teams','mix','bots'].includes(G.mode)));
const resolveTime=cats=>{const t=P.set.time==='auto'?autoTime(cats.length):P.set.time;return P.kids?Math.min(450,Math.round(t*1.5)):t};
function pickLetters(n){const pool=LETTERS.filter(l=>(P.set.hard&&!P.kids)||!HARD.includes(l));if(typeof freshLetters==='function')return freshLetters(n,pool);const out=[];let bag=[];for(let i=0;i<n;i++){if(!bag.length)bag=pool.slice();out.push(bag.splice(Math.floor(Math.random()*bag.length),1)[0])}return out}

/* ====== التنقل ====== */
let G=null,TIMER=null,FX=null,SCR='',HOLDT=0;/* آخر مرة سؤال جديد اترسم مكان اللي قبله */
const app=()=>$('#app');
function stopTimers(){clearInterval(TIMER);clearTimeout(FX);TIMER=null}
const GSCR=['sb','quick','play','du','gxplay','wordle','mil','chain','light','rescue','one','pal','arena','uniq','jump','spd'];
/* الحروف اللي نقطها أو ديلها تحت (ي ج ع...) بنرفعها شوية جوه المربع عشان النقط متنزلش برا */
function markDsc(r){try{r.querySelectorAll('.mini').forEach(e=>{const t=e.textContent.trim();if(/^[يىجحخعغ]$/.test(t))e.classList.add('dsc');/* غ وخ نقطتهم فوق وديلهم تحت: بيتوسّطوا ويصغروا شوية عشان النقطة متطلعش برا */if(/^[غخ]$/.test(t))e.classList.add('dup')})}catch(e){}}
function show(html,name=''){document.querySelectorAll('.cover.askc').forEach(c=>c.remove());if(name!=='play')document.body.classList.remove('typing');document.body.classList.remove('milth');setTimeout(cdTick,0);stopTimers();if(name!=='quick'&&name!=='play')CUR=null;if(name!=='play')document.body.classList.remove('playing');const same=SCR===name;if(!same)navRec(SCR,name);SCR=name;document.body.dataset.scr=name;const mn=app();
  /* إعادة رسم نفس شاشة اللعب (سؤال جديد) متتنطّش الصفحة: نفس مكان الإسكرول ونفس الطول لحد ما الجديد يترسم */
  /* الرئيسية لما بتترسم تاني وإنت عليها (أخدت الهدية، فتحت الكارت، جاوبت السؤال أو المعلومة، أو العداد خلص) لازم تفضل مكانك.
     قبل كده كل زرار كان بيتصلّح لوحده (homeStay) وأي زرار جديد يرجّع المشكلة، فالتصليح بقى هنا مرة واحدة لكل الحالات. */
  const hold=same&&(GSCR.includes(name)||name==='home'),y0=window.scrollY,ae=document.activeElement,kbOn=hold&&ae&&ae.tagName==='INPUT'&&mn.contains(ae);if(hold){mn.style.minHeight=mn.offsetHeight+'px';requestAnimationFrame(()=>requestAnimationFrame(()=>{mn.style.minHeight=''}))}
  /* الكيبورد ميقفلش ويفتح مع كل سؤال: نقل التركيز للخانة الجديدة في نفس اللحظة (من غير إسكرول) */
  let kbKeep=null;if(hold)HOLDT=Date.now();if(kbOn){kbKeep=document.createElement('input');if(gkOn())kbKeep.setAttribute('inputmode','none');kbKeep.setAttribute('aria-hidden','true');kbKeep.tabIndex=-1;kbKeep.style.cssText='position:fixed;top:40%;left:0;width:1px;height:1px;opacity:0;border:0;padding:0;font-size:16px';document.body.appendChild(kbKeep);kbKeep.focus({preventScroll:true})}
  /* شاشة السؤال السريع (أنقذه، السلسلة، سرعة البرق…): بدل ما نرسم الشاشة كلها من جديد مع كل سؤال، بنغيّر الحتت اللي اتغيرت بس.
     الرسمة اللي فوق والكروت بتفضل مكانها، فالصفحة متتنطّش. الفورم بيتبدل دايمًا عشان مايفضلش فيه مستمع السؤال اللي فات. */
  if(hold&&['quick','sb','mil'].includes(name)&&mn.firstChild){const t=document.createElement('div');t.innerHTML=html;domMorph(mn,t)}else mn.innerHTML=html;markDsc(mn);gkMark(mn);
  if(kbKeep)kbHold(kbKeep,mn);mn.classList.remove('enter');if(!same&&!['play','sb','quick','chwait'].includes(name)){void mn.offsetWidth;mn.classList.add('enter')}drawMe();try{if(MIC&&!MIC.inp.isConnected)micStop();micAttach()}catch(e){}try{if(SHARE_SCR.includes(name))shareAttach(name)}catch(e){}try{grpTabs(name)}catch(e){}try{pgHead(name)}catch(e){}try{bnavDraw()}catch(e){}if(hold)window.scrollTo(0,y0);else window.scrollTo(0,0)}

function domMorph(a,b){const A=[...a.childNodes],B=[...b.childNodes];
  for(let i=0;i<B.length;i++){const x=A[i],y=B[i];
    if(!x){a.appendChild(y);continue}
    if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||x.nodeName==='FORM'||(x.nodeType===1&&(x.id||'')!==(y.id||''))){a.replaceChild(y,x);continue}
    if(x.nodeType===3||x.nodeType===8){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue}
    if(x.nodeType!==1)continue;
    if(x.outerHTML===y.outerHTML)continue;
    /* نفس العنصر: نحدّث الخصائص ونكمّل جوه */
    for(const at of [...x.attributes])if(!y.hasAttribute(at.name))x.removeAttribute(at.name);
    for(const at of [...y.attributes])if(x.getAttribute(at.name)!==at.value)x.setAttribute(at.name,at.value);
    if(x.nodeName==='INPUT'||x.nodeName==='TEXTAREA'){x.value=y.value||'';continue}
    domMorph(x,y)}
  for(let i=A.length-1;i>=B.length;i--)if(A[i].parentNode===a)a.removeChild(A[i])}

let TDT='';
function home(){try{boxAvMig()}catch(e){}
  if(!P.name)return onboard();
  const L=lvl(P.xp),gc=giftCard(),ms=msInit(),msOk=ms.ids.some((id,j)=>!ms.got[j]&&mProg(j)>=MPOOL[id].n)||(ms.got.every(Boolean)&&!ms.bonus);
  const T=[['gift','🎁','الهدية',gc,P.gift&&P.gift.last!==today()],['myst',MYSTSVG,'الكارت',mystCard(),!mystLeft()],['msn','🎯','المهام',missionCard(),msOk],['q','❓','السؤال',qotdCard(),!(P.qotd||{})[today()]],['f','💡','المعلومة',factCard(),!(P.fact||{})[today()]]];
  const act=T.some(t=>t[0]===TDT)?TDT:(T.find(t=>t[4])||T[0])[0],nReady=T.filter(t=>t[4]).length;
  const F=[['setup','bots','🤖','ضد الكمبيوتر','5 مستويات','#ff6b5b','#e0392b'],['online','','🌐','أونلاين','العب مع صحابك','#2ec4b6','#0f8a7e'],['gx','',gxLogo().replace('class="gxlg"','class="fic"'),'صفّها!','إكس أو و بينجو','#ffb547','#f07b14'],['wordle','',wdLogo().replace('class="wdlg"','class="fic"'),'حزّر فزّر','خمّن الكلمة','#8b7bff','#5b45e0']];
  show(`${boxAvail()>0?`<div class="alertb"><span>🎁</span><div><b>صندوق فوز جاهز!</b><small>كسبت ${P.wins} ماتش</small></div><button class="btn y sm" data-act="boxes">افتحه</button></div>`:''}
  ${P.scodeNew?`<div class="alertb"><span>🔑</span><div><b>الكود السري بتاعك اتغيّر</b><small>اضغط تشوف الكود الجديد</small></div><button class="btn y sm" data-act="backup">شوفه</button></div>`:''}${chalBanner()}
  <section class="lobby">
   <button type="button" class="lbav" data-act="profile" aria-label="حسابي">${avHTML(P,'l')}<span class="lblv">${L.n}</span></button>
   <div class="lbin"><button type="button" class="lbname" data-act="profile"><b>${esc(P.name)}</b><small>${esc(L.t)} ›</small></button>
    <button type="button" class="lbxp" data-act="road" aria-label="طريق المستويات">${lvCan().length?`<span class="xpdot">${lvCan().length}</span>`:''}<span class="lbbar"><i style="width:${L.pct}%"></i></span><small>${L.nx?`فاضلك ${L.nx-P.xp} XP للمستوى ${L.n+1}${LV[L.n][1]!==L.t?` وتبقى «${LV[L.n][1]}»`:''}`:'وصلت لأعلى مستوى 👑'} · 🛣 الطريق</small></button>
    <div class="lbst"><span>🔑 ${P.keys||0}</span><span>🏆 ${P.wins||0} فوز</span>${dxpOn()||P.rxp>0?'<span class="dxpm">⚡×2 XP</span>':''}</div></div>
  </section>
  <button type="button" class="playbig" data-act="playhub"><span class="pbic">▶</span><span class="pbtx"><b>العب</b><small>يلا بينا، كل الألعاب مستنياك</small></span></button>
  ${recPlayed().length>=2?`<div class="shh"><h3>🔁 كمّل من حيث وقفت</h3><button type="button" class="lnk" data-act="playhub">كل الألعاب ›</button></div>`:''}
  <div class="feat">${(recPlayed().length>=2?recPlayed().slice(0,4).map(r=>[r.a,r.g,r.ic,r.n,r.s,r.c1,r.c2]).concat(F).filter((f,i,a)=>a.findIndex(x=>x[0]===f[0]&&(x[1]||'')===(f[1]||''))===i).slice(0,4):F).map(f=>`<button type="button" class="hfc" data-act="${f[0]}" ${f[1]?`data-arg="${f[1]}"`:''} style="--a:${f[5]};--b:${f[6]}"><span class="fico">${f[2]}</span><b>${f[3]}</b><small>${f[4]}</small></button>`).join('')}</div>
  ${bossMini()}${refCard()}
  <div class="shh"><h3>☀️ النهارده</h3>${nReady?`<span class="shb">${nReady} جاهز</span>`:''}</div>
  <div class="today"><div class="tdtabs" role="tablist">${T.map(t=>`<button type="button" role="tab" class="${t[0]===act?'on':''}" data-act="tdt" data-arg="${t[0]}"><span>${t[1]}</span>${t[2]}${t[4]?'<i class="tdd"></i>':''}</button>`).join('')}</div>
   ${T.map(t=>`<div class="tdp" data-tp="${t[0]}" ${t[0]===act?'':'hidden'}>${t[3]}</div>`).join('')}</div>
  ${gameMap()}`,'home');
}

/* ====== 🧭 خريطة اللعبة: كل حاجة متقسمة على حسب إنت عايز تعمل إيه ====== */
const GLOOK={'setup|bots':['🤖','ضد الكمبيوتر','5 مستويات','#ff6b5b','#e0392b'],'setup|solo':['⏱','مع نفسك','حطّم رقمك','#a78bfa','#6d28d9'],'setup|train':['🎓','التدريب','من غير وقت','#38bdf8','#0369a1'],'setup|mix':[MIXSVG,'مود عشوائي','كل خانة بحرف','#fb923c','#c2410c'],'setup|teams':['⚔','فرق 2 ضد 2','4 لاعبين','#f472b6','#be185d'],
 'lochub|':['👥','نفس الموبايل','مع صحابك','#60a5fa','#1d4ed8'],'online|':['🌐','أونلاين','العب مع صحابك','#2ec4b6','#0f8a7e'],'rmpick|':[RIVSVG,'منافس عشوائي','في كل الألعاب','#8b5cf6','#4c1d95'],'btgo|':['📶','بلوتوث','من غير نت','#22c55e','#166534'],'pals|':['🛸','رفقاء اللعب','مزاد وشد حبل','#6366f1','#312e81'],
 'gx|':['🔥','صفّها!','إكس أو و بينجو','#ffb547','#f07b14'],'wordle|':['🧩','حزّر فزّر','خمّن الكلمة','#8b7bff','#5b45e0'],'chain|':['🔗','السلسلة','آخر حرف','#34d399','#047857'],'lightning|':['⚡','سرعة البرق','ثواني وبس','#facc15','#a16207'],'arena|':['🏁','معركة السرعة','أول واحد يجاوب','#fb7185','#be123c'],'uniqhub|':['🧠','دماغ تانية','المكرر = صفر','#a78bfa','#6d28d9'],'rescue|':['🆘','أنقذه!','6 صح وتنقذه','#f87171','#b91c1c'],
 'journey|':['🗺','رحلة الخريطة','مدن ونجوم','#22d3ee','#0e7490'],'mil|':['💰','المليون','15 سؤال','#fbbf24','#a16207'],'daily|':['★','التحدي اليومي','مرة كل يوم','#a78bfa','#6d28d9'],'genie|':['🧞','الجني','كلمات بأي حرف','#c084fc','#7e22ce']};
/* ====== تاريخ التنقل: زرار الرجوع بيرجعك للصفحة اللي كنت فيها فعلًا (مش للرئيسية على طول) ======
   كل صفحة بنفتكر الزرار اللي فتحها، ولما ترجع بنعيد فتحها بنفس الزرار */
/* فيه ماتش أونلاين شغال دلوقتي؟ */
const gBusy=()=>!!((G&&G.playing)||(typeof GX!=='undefined'&&GX&&GX.online&&GX.phase!=='end')||(typeof DU!=='undefined'&&DU&&DU.online&&DU.phase!=='end')||(typeof SB!=='undefined'&&SB&&SB.online&&!SB.ended));
var NAVA=null,NAVT=0,HST=[],CURA=null,BACKING=0;
const NOHIST=['play','spin','turn','review','wait','quick','sb','verify','joining','pickl','final','milend','sbend','chend','chfin','chwait','ltend','rend','reviewall','gxplay','du',''];
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(b&&!b.closest('.cover')){NAVA={a:b.dataset.act,g:b.dataset.arg||'',tab:!!b.closest('#bnav')};NAVT=Date.now()}},true);
function navRec(from,to){try{finLeave(from,to)}catch(e){}const by=NAVA&&Date.now()-NAVT<2500?NAVA:null;NAVA=null;
  /* الضيف لو رجع أو راح الرئيسية من الغرفة: بيخرج من الغرفة فعلًا، عشان المضيف ميسحبوش للماتش غصب عنه */
  if(from==='clobby'&&to!=='clobby'&&NET.hostConn&&!NET.host&&!(G&&G.playing)&&(BACKING||to==='home'||(by&&by.tab))){const hc=NET.hostConn;NET.hostConn=null;NET.inLobby=false;NET.rm=null;try{hc.send({t:'leave'})}catch(e){}setTimeout(()=>{try{hc.close()}catch(e){}},250);setTimeout(()=>toast('🚪 خرجت من الغرفة'),120)}
  /* الضيف لو خلص ماتش وراح الرئيسية أو أي تاب من شاشة النتيجة (مش من الغرفة): برضه بيخرج من الغرفة.
     قبل كده كان فاضل متوصل في الخلفية، فالمضيف يدوس «ابدأ» ويتسحب للماتش وهو برّه، والماتش يعلّق */
  else if(from!=='clobby'&&NET.hostConn&&!NET.host&&!gBusy()&&(to==='home'||(by&&by.tab))){const hc=NET.hostConn;NET.hostConn=null;NET.inLobby=false;NET.rm=null;try{hc.send({t:'leave'})}catch(e){}setTimeout(()=>{try{hc.close()}catch(e){}},250)}
  if(from==='lobby'&&!['lobby','setup'].includes(to)&&NET.host&&NET.inLobby&&!(G&&G.playing)&&(BACKING||to==='home'||(by&&by.tab))){netAll({t:'deny',why:'المضيف قفل الغرفة'});const cs=NET.conns;setTimeout(()=>cs.forEach(c=>{try{c.close()}catch(e){}}),300);NET.conns=[];NET.lobby=[];NET.inLobby=false;NET.host=false;NET.rm=null;setTimeout(()=>toast('🚪 قفلت الغرفة'),120)}
  if((to==='home'||BACKING||(by&&by.tab))&&!gBusy())rmDrop();
  if(to==='home'){HST=[];CURA=null;BACKING=0;return}
  if(BACKING){BACKING=0;const i=HST.map(h=>h.s).lastIndexOf(to);if(i>=0){CURA=HST[i].a;HST.length=i}return}
  /* تابات الشريط اللي تحت: الرجوع منها بيروح للرئيسية */
  if(by&&by.tab){HST=[{s:'home',a:null}];CURA=by;return}
  if(from&&!NOHIST.includes(from))HST.push({s:from,a:CURA});HST=HST.slice(-30);CURA=by}
function navBack(){while(HST.length){const h=HST.pop();if(h.s===SCR||NOHIST.includes(h.s))continue;if(h.s==='home'){home();return true}
    if(h.a&&typeof A[h.a.a]==='function'){BACKING=1;const keepC=h.a;setTimeout(()=>{BACKING=0},2000);try{A[h.a.a](h.a.g);CURA=keepC;return true}catch(e){BACKING=0}}}
  return false}
function recPlayed(){return(P.recm||[]).map(k=>{const g=GLOOK[k];if(!g)return null;const [a,arg]=k.split('|');return{a,g:arg,ic:g[0],n:g[1],s:g[2],c1:g[3],c2:g[4]}}).filter(Boolean)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(!b||!P||!P.name)return;const k=b.dataset.act+'|'+(b.dataset.arg||'');if(!GLOOK[k])return;P.recm=[k].concat((P.recm||[]).filter(x=>x!==k)).slice(0,6)},true);
function gameMap(){const sp=(()=>{try{seasonInit();return sPts()+' من 100 نقطة'}catch(e){return''}})(),nf=(P.freq||[]).length;
  const G=[['🎁','جمّع واكسب','#f59e0b',[['cages','','🎒','مجموعتي','أقفاص وصناديق وإطارات'],['boxes','','🎁','صناديق الفوز',boxAvail()>0?'🔔 جاهز تفتحه':'فاضل '+(5-bwInit()%5)+' فوز'],['season','','🏆','الموسم',sp],['achs','','🏅','الإنجازات','جوايز وعملات على كل حاجة بتعملها'],['notebook','','📒','الدفتر',(P.nb||[]).length+' كلمة اتعلمتها'],['frames','','🖼','الإطارات','حوالين صورتك']]],
   ['👥','مع الناس','#14b8a6',[['friends','',FRSVG,'أصدقائي',(nf?'🔔 '+nf+' طلب · ':'')+P.fr.length+' أصدقاء'],['clan','',P.clan&&P.clan.logo&&CLK[P.clan.logo]?clanEmb(P.clan.logo,26):P.clan?esc(P.clan.em):'🛡',P.clan?esc(P.clan.name):'العشيرة',P.clan?P.clan.members.length+' أعضاء':(P.cinv||[]).length?'🔔 دعوة':'جروب صحابك'],['board','','🌍','الترتيب','دوري الأسبوع']]],
   ['🎨','ظبّط اللعبة على مزاجك','#8b5cf6',[['themes','','🎨','الألوان','13 لون للعبة'],['cats','home','🗂','الخانات','اختار الخانات اللي بتحبها'],['settings','','⚙️','الإعدادات','الصوت والكيبورد والبطارية']]],
   ['🧭','لو تايه','#3b82f6',[['tutlist','','🎬','الشرح','فيديوهات قصيرة لكل لعبة'],['rules','','📜','القواعد','كل لعبة بتتلعب إزاي'],['help','','💬','المساعد','اسأله أي حاجة']]]];
  return`<div class="shh"><h3>🧭 كل حاجة في اللعبة</h3></div><div class="gmap">${G.map(([ic,t,c,rows])=>`<section class="gmg" style="--g:${c}"><h4><span>${ic}</span>${t}</h4>${rows.map(d=>`<button type="button" class="gmr" data-act="${d[0]}"${d[1]?` data-arg="${d[1]}"`:''}><span class="gmi">${d[2]}</span><span class="gmt"><b>${d[3]}</b><small>${d[4]}</small></span><i class="gmch">‹</i></button>`).join('')}</section>`).join('')}</div>`}
function playHub(){const dd=P.daily[today()];
  const G=(a,g,ic,t,s,c)=>`<button type="button" class="gcard" data-act="${a}"${g?` data-arg="${g}"`:''} style="--c:${c}"><span class="gic">${ic}</span><span class="gtx"><b>${t}</b><small>${s}</small></span></button>`;
  show(`<div class="phead"><h2>🎮 العب</h2><small>اختار اللعبة اللي على مزاجك</small></div>
  <div class="banx"><button type="button" class="rmban" data-act="rmpick"><span class="rmbi">${RIVSVG}</span><span><b>منافس عشوائي</b><small>في كل الألعاب</small></span><span class="rmlive"><i></i>أونلاين</span></button>
  <button type="button" class="rmban btb" data-act="btgo"><span class="rmbi">${BTSVG}</span><span><b>بلوتوث</b><small>صحابك جنبك من غير نت</small></span><span class="btoff">من غير نت</span></button></div>
  <button type="button" class="rmban palb" data-act="pals"><span class="rmbi">🛸</span><span><b>رفقاء اللعب <span class="beta">تجريبي</span></b><small>بشر وفضائيين وألعاب جديدة ضدهم</small></span><span class="rmlive" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.3)">${PALS2.map(p=>p.ic).slice(0,Math.min(PALS2.length,(palSt().u||0)+1)).join('')}</span></button>
  <div class="shh"><h3>🚌 أتوبيس كومبليت</h3><small class="shs">اللعبة الأصلية: حرف وخانات وStop!</small></div><div class="ggrid">
   ${G('setup','solo','⏱','مع نفسك','حطّم رقمك ('+P.soloBest+')','#8b5cf6')}${G('setup','bots','🤖','ضد الكمبيوتر','5 مستويات','#ef4444')}
   ${G('lochub','','👥','على نفس الموبايل','5 ألعاب مع صحابك','#3b82f6')}${G('setup','teams','⚔','فرق 2 ضد 2','4 لاعبين','#db2777')}
   ${G('online','','🌐','أونلاين','غرفة بكود','#14b8a6')}${G('friends','',FRSVG,'أصدقائي',((P.freq||[]).length?'🔔 '+P.freq.length+' طلب · ':'')+P.fr.length+' أصدقاء','#84cc16')}
   ${G('setup','train','🎓','التدريب','من غير وقت','#0ea5e9')}${G('setup','mix',MIXSVG,'مود عشوائي','كل خانة بحرف','#f97316')}</div>
  <div class="shh"><h3>🔥 ألعاب سريعة</h3><small class="shs">دقيقة أو اتنين</small></div><div class="ggrid">
   ${G('gx','',gxLogo().replace('class="gxlg"','class="tic"'),'صفّها!','إكس أو و بينجو','#f59e0b')}${G('wordle','',wdLogo().replace('class="wdlg"','class="tic"'),'حزّر فزّر','خمّن الكلمة','#6366f1')}
   ${G('chain','','🔗','السلسلة','أطول '+((P.st||{}).chainBest||0),'#10b981')}${G('lightning','','⚡','سرعة البرق','أعلى '+((P.st||{}).lightBest||0),'#eab308')}
   ${G('arena','','🏁','معركة السرعة','أول واحد يجاوب','#e11d48')}${G('uniqhub','','🧠','دماغ تانية','المكرر = صفر','#7c3aed')}${P.kids?'':G('rescue','','🆘','أنقذه!',SCN.length+' نوع خطر','#f43f5e')}${G('marathon','','🏃','ماراثون الخانة','خانة واحدة وحروف كتير','#0d9488')}${G('genie','','🧞','الجني','كلمات بأي حرف','#a855f7')}</div>
  <div class="shh"><h3>🏆 تحديات وجوايز</h3><small class="shs">جوايز أكبر</small></div><div class="ggrid">
   ${G('journey','','🗺','رحلة الخريطة','⭐ '+jStars()+' · '+STAGES.length+' مدينة','#0891b2')}${G('mil','','💰','المليون',milPlays()>=milMax()?cdInline():'✅ فاضل '+(milMax()-milPlays()),'#ca8a04')}
   ${G('daily','','★','التحدي اليومي',dd!=null?cdInline():'✅ متاح دلوقتي','#7c3aed')}${G('season','','🏆','الموسم','تحديات وأفاتار','#c026d3')}</div>`,'playhub');
}
function onboard(){
  show(`<div class="card center"><h2>أهلاً بيك!</h2><p class="mute">اختار اسمك وحيوانك وابدأ.</p>
  ${gBtn(1)}<small class="mute" style="display:block;margin-top:6px">لعبت قبل كده بحساب جوجل؟ تقدمك هيرجع لوحده</small><div class="orl"><span>أو ابدأ جديد</span></div>
  <input type="text" id="nm" maxlength="18" placeholder="اسم المستخدم" autocomplete="off">
  <h3 style="margin:16px 0 8px">الأفاتار</h3><div class="avs">${AVS.map(a=>`<button data-act="pickav0" data-arg="${a}" class="${a===P.avatar?'on':''}">${a}</button>`).join('')}</div>
  <p class="small mute" style="margin:12px 0 6px">أو حط صورتك:</p><label class="btn g sm" for="up0">📷 صورة من الموبايل</label><input type="file" id="up0" accept="image/*" hidden><span id="upok" class="small"></span>
  <div class="rfin"><input type="text" id="rfc" maxlength="40" placeholder="كود صاحبك اللي دعاك (اختياري) SC-…" dir="ltr" value="${esc(P.refHint||'')}"><small id="rfh"></small></div>
  <button class="btn w" style="margin-top:16px" data-act="create">يلا نلعب</button></div>`);refPrefill();
  $('#up0').addEventListener('change',e=>loadPhoto(e.target.files[0],()=>{$('#upok').textContent=' ✓ اتحطت'}));
}

/* ====== الإعداد ====== */
let MODE='solo',CATBACK='home';
function setup(mode){
  MODE=mode;const s=P.set;
  if(mode==='local'&&!P.locals.length)P.locals=[P.name,'لاعب 2'];
  const title={train:'🎓 التدريب',teams:'👥 فرق 2 ضد 2',mix:'🔤 الجيم العشوائي',solo:'مع نفسك ضد الوقت',bots:'ضد الكمبيوتر',local:'أصحاب على نفس الموبايل',online:'إعدادات الغرفة',chal:'تحدي بكود'}[mode];
  const nC=mode==='mix'||s.catMode!=='manual'?s.rcount:s.cats.length;
  const startLbl={train:'ابدأ التدريب',teams:'ابدأ ماتش الفرق',mix:'يلا عشوائي!',solo:'ابدأ',bots:'ابدأ ضد الكمبيوتر',local:'ابدأ المباراة',online:NET.host&&NET.inLobby?'حفظ والرجوع للغرفة':'إنشاء الغرفة',chal:'العب وابعت التحدي'}[mode];
  show(`<h2 style="margin-bottom:12px">${title}</h2>
  ${mode==='chal'?`<p class="mute" style="margin-top:0">هتلعب الجولات دي دلوقتي، وبعدها تاخد كود تبعته لصاحبك على واتساب. هو يلعب نفس الحروف والخانات ويقارن نتيجته بيك.</p>`:''}
  ${mode==='local'||(mode==='mix'&&s.mixLoc)?`<div class="card"><h3 style="margin-bottom:6px">اللاعبين</h3><p class="small mute" style="margin-top:0">كل واحد يكتب اسمه. في دوره بس هيشوف الحرف، والباقيين ميعرفوش.</p>
   ${P.locals.map((f,i)=>`<div class="row" style="margin-bottom:8px;flex-wrap:nowrap"><span class="av s">${i===0?avP(P):AVS[(i+3)%AVS.length]}</span><input type="text" value="${esc(f)}" data-loc="${i}" maxlength="16" placeholder="اسم اللاعب ${i+1}" style="flex:1">${i>0?`<button class="btn g sm" data-act="delloc" data-arg="${i}" aria-label="حذف">✕</button>`:''}</div>`).join('')}
   ${P.locals.length<8?`<button class="btn g sm" data-act="addloc">+ إضافة لاعب</button>`:''}
   ${mode==='local'?`<h3 style="margin:14px 0 8px">🤖 كمبيوتر يلعب معاكم</h3><div class="chips"><button class="chip ${DIFF[s.locBot]?'':'on'}" data-act="locbot" data-arg="">من غيره</button>${Object.entries(DIFF).map(([k,v])=>`<button class="chip ${s.locBot===k?'on':''}" data-act="locbot" data-arg="${k}">${v[0]}</button>`).join('')}</div>`:''}</div>`:''}
  ${mode==='online'?`<div class="card"><h3 style="margin-bottom:8px">نوع اللعب</h3><div class="chips">${[['classic','🎮 كلاسيك'],['uniq','🧠 دماغ تانية'],['speed','⚡ معركة السرعة'],['chain','🔗 سلسلة'],['rescue','🆘 أنقذه'],['rmix','🔤 مود عشوائي'],['mix','🌀 منوّعات سريعة'],['one','🏃 ماراثون الخانة'],['oneb','📋 لوحة الماراثون'],['xo','❌⭕ إكس أو'],['bingo','🎯 بينجو'],['wd','🧩 حزّر فزّر'],['auction','🔨 المزاد'],['tug','🪢 شد الحبل']].map(([k,n])=>`<button class="chip ${(s.omode||'classic')===k?'on':''}" data-act="omode" data-arg="${k}">${n}</button>`).join('')}</div><p class="small mute" style="margin:8px 0 0">${{xo:'لوحة 3×3، كل واحد بدوره يختار مربع ويجاوب، وأول واحد يعمل 3 ورا بعض يكسب (لاعبين بس).',rmix:'كل جولة خانات عشوائية، وكل خانة ليها حرف مختلف عن التانية.',wd:'مبارزة حزّر فزّر: كل واحد بدوره يخمّن كلمة، واللي يجيبها الأول ياخد الجولة (لاعبين بس).',auction:'كل واحد يزايد بعدد كلمات يقدر يقولها في الخانة، واللي يكسب المزايدة لازم يكتبهم (لاعبين بس).',tug:'كل إجابة صح بتشد الحبل ناحيتك، واللي يوصل الحبل لناحيته يكسب (لاعبين بس).',bingo:'لوحة 4×4، كل واحد بدوره يختار مربع ويجاوب، وأول واحد يعمل 4 ورا بعض يكسب (لاعبين بس).',classic:'الجيم العادي: الفريدة 10 والمكررة 5.',uniq:'لو اتنين كتبوا نفس الإجابة الاتنين ياخدوا صفر.',speed:SBN+' أسئلة، وأول واحد يجاوب صح ياخد النقطة.',chain:'كل واحد بيلعب سلسلته (3 فرص) من نفس الحرف، ومين سلسلته أطول يكسب. مفيش سرعة.',rescue:'أول واحد يوصل 6 إجابات صح ينقذ نفسه، وكل إجابة منك بتقرب الخطر من صاحبك.',mix:'خانة وحرف عشوائيين كل سؤال، وأسرع واحد ياخد النقطة.',one:'خانة مفاجأة واحدة طول الماتش، وكل سؤال بحرف جديد. أسرع واحد ياخد النقطة.',oneb:'زي الكلاسيك: نفس الخانة مرصوصة '+ONEB+' مرات بحروف مختلفة، وأول واحد يقول اتوبيس كومبليت يوقّف الباقيين.'}[s.omode||'classic']}</p></div>`:''}
  ${['bots','local','teams','mix'].includes(mode)?`<div class="card"><h3 style="margin-bottom:8px">قواعد إضافية</h3><div class="chips"><button class="chip ${s.uniq?'on':''}" data-act="uniqtg">🧠 دماغ تانية: المكرر = صفر</button><button class="chip ${s.secret===true?'on':''}" data-act="secrettg">🤫 الكلمة السرية (+50)</button></div></div>`:''}
  ${['solo','journey'].includes(mode)?`<div class="card"><div class="chips"><button class="chip ${s.secret===true?'on':''}" data-act="secrettg">🤫 الكلمة السرية (+50)</button></div></div>`:''}
  ${mode==='online'&&!DUELK.includes(s.omode||'classic')&&!['wd','xo','bingo'].includes(s.omode)?`<div class="card"><div class="chips"><button class="chip ${s.secret===true?'on':''}" data-act="secrettg">🤫 الكلمة السرية (+50)</button></div></div>`:''}
  ${mode==='teams'?teamsSetup():''}
  ${mode==='train'?trainOpts():''}<div class="${mode==='train'&&(s.tk==='oneb')?'hide':''}">
  ${mode==='solo'?`<div class="card"><h3 style="margin-bottom:8px">الحرف</h3><div class="chips"><button class="chip ${P.set.lmode!=='pick'?'on':''}" data-act="lmode" data-arg="wheel">🎡 العجلة العشوائية</button><button class="chip ${P.set.lmode==='pick'?'on':''}" data-act="lmode" data-arg="pick">✋ أختاره بنفسي</button></div></div>`:''}
  ${mode==='bots'?`<div class="card"><div style="margin-bottom:12px">${frBtn('classic','العب كلاسيك ضد صاحبك (أونلاين / بلوتوث)')}</div><h3 style="margin-bottom:8px">عدد المنافسين</h3><div class="chips">${[1,2,3,4].map(n=>`<button class="chip ${s.opp===n?'on':''}" data-act="opp" data-arg="${n}">${n===1?'1 ضد 1':(n+1)+' لاعبين'}</button>`).join('')}</div>
   <h3 style="margin:14px 0 8px">مستوى الكمبيوتر</h3><div class="chips">${Object.entries(DIFF).map(([k,v])=>`<button class="chip ${s.diff===k?'on':''}" data-act="diff" data-arg="${k}">${v[0]}</button>`).join('')}</div>
   <p class="small mute" style="margin:8px 0 0">${{beg:'بيعرف إجابات قليلة وبيغلط كتير.',easy:'بيفوّت خانات كتير وبيغلط أحيانًا.',mid:'منافس عادي، بيعرف أغلب الخانات.',hard:'سريع وقليل الغلط.',legend:'بيعرف تقريبًا كل حاجة، بس زي البني آدم: أحيانًا يتلخبط في الحرف أو يكتب غلط أو ميعرفش.'}[s.diff]||''}</p></div>`:''}
  ${mode==='mix'?`<div class="card"><p style="margin-top:0">خانات عشوائية، وكل خانة بحرف مختلف. الخانات والحروف بتتغير كل جولة.</p><button class="btn b w" style="margin-bottom:10px" data-act="fpick" data-arg="rmix">👥 العب المود العشوائي ضد صاحبك</button><h3 style="margin-bottom:8px">عدد الخانات</h3><div class="chips">${[3,5,7,9,12].map(n=>`<button class="chip ${s.rcount===n?'on':''}" data-act="rcount" data-arg="${n}">${n}</button>`).join('')}</div>
   <h3 style="margin:14px 0 8px">مين هيلعب؟</h3><div class="chips"><button class="chip ${!s.mixLoc?'on':''}" data-act="mixloc" data-arg="0">🤖 أنا (ومعايا الكمبيوتر لو عايز)</button><button class="chip ${s.mixLoc?'on':''}" data-act="mixloc" data-arg="1">👥 صحابي على نفس الموبايل</button></div><div ${s.mixLoc?'hidden':''}><h3 style="margin:14px 0 8px">منافسين من الكمبيوتر</h3><div class="chips">${[0,1,2,3,4].map(n=>`<button class="chip ${(s.mixOpp||0)===n?'on':''}" data-act="mixopp" data-arg="${n}">${n?n:'لوحدي'}</button>`).join('')}</div>
   ${s.mixOpp?`<h3 style="margin:14px 0 8px">مستوى الكمبيوتر</h3><div class="chips">${Object.entries(DIFF).map(([k,v])=>`<button class="chip ${s.diff===k?'on':''}" data-act="diff" data-arg="${k}">${v[0]}</button>`).join('')}</div>`:''}</div></div>`:`<div class="card"><h3 style="margin-bottom:8px">الخانات</h3>
   <div class="chips"><button class="chip ${s.catMode==='manual'?'on':''}" data-act="catmode" data-arg="manual">أختارها بنفسي</button><button class="chip ${s.catMode==='random'?'on':''}" data-act="catmode" data-arg="random">اللعبة تختار عشوائي</button></div>
   ${s.catMode==='manual'?`<div class="chips" style="margin-top:10px">${s.cats.map(c=>`<span class="badge off">${esc(catOf(c).name)}</span>`).join('')||'<span class="mute small">لم تختر خانات بعد</span>'}</div><button class="btn g sm" style="margin-top:10px" data-act="cats" data-arg="setup">اختيار الخانات (${s.cats.length})</button>`
   :`<p class="small mute" style="margin:10px 0 6px">عدد الخانات العشوائية (تتغير كل مباراة):</p><div class="chips">${[3,5,7,9,12,15].map(n=>`<button class="chip ${s.rcount===n?'on':''}" data-act="rcount" data-arg="${n}">${n}</button>`).join('')}</div>`}</div>`}

  </div><div class="card"><div class="${mode==='train'?'hide':''}"><h3 style="margin-bottom:8px">مدة الجولة</h3>
   ${nC?`<div class="row sp" style="background:var(--soft);border-radius:14px;padding:10px 12px;margin-bottom:10px"><span>⏱ الوقت المقترح لـ${nC} خانات: <b>${fmtT(suggestTime(nC))}</b></span>${s.time===suggestTime(nC)?'<span class="badge k">مختار ✓</span>':`<button class="btn k sm" data-act="time" data-arg="${suggestTime(nC)}">استخدمه</button>`}</div>`:''}
   ${['solo','local','teams','online','mix','bots'].includes(mode)?`<div style="margin-bottom:10px">${ntRow('notime',mode==='bots'||(mode==='mix'&&s.mixOpp)?'الجولة بتخلص لما تدوس Stop، والكمبيوتر بيستناك':'الجولة بتخلص لما أي لاعب يدوس Stop')}</div>`:''}<div class="chips">${TIMES.map(t=>`<button class="chip ${s.time===t?'on':''}" data-act="time" data-arg="${t}">${fmtT(t)}${nC&&t===suggestTime(nC)?' ★':''}</button>`).join('')}</div>
   <p class="small mute" style="margin:8px 0 0">${s.time==='auto'?`تلقائي = 10 ثواني لكل خانة، يعني ${autoTime(nC)} ثانية لـ${nC} خانات.`:`لو اخترت خانات كتير اختار وقت أطول أو «تلقائي».`}</p>
   </div><h3 style="margin:14px 0 8px">عدد الجولات</h3><div class="chips">${[1,3,5,7].map(r=>`<button class="chip ${s.rounds===r?'on':''}" data-act="rounds" data-arg="${r}">${r}</button>`).join('')}</div>
   <h3 style="margin:14px 0 8px">الحروف</h3><button class="chip ${s.hard?'on':''}" data-act="hard">${s.hard?'تشمل':'بدون'} الحروف الصعبة (ث ذ ض ظ)</button></div>
  <button class="btn w y" data-act="start" ${nC?'':'disabled'}>${startLbl}</button>`,'setup');
  /* إعدادات الغرفة لألعاب زي إكس أو وحزّر فزّر والمزاد: من غير خانات ومدة جولة الكلاسيك اللي ملهاش لازمة فيها، وبدالها إعدادات اللعبة نفسها */
  if(mode==='online'&&!['classic','uniq','rmix','oneb'].includes(s.omode||'classic')){const m=$('main');if(m){m.querySelectorAll('.card').forEach(c=>{const h=c.querySelector('h3');if(h&&/^(الخانات|مدة الجولة)/.test(h.textContent.trim()))c.remove()});
    const st=m.querySelector('[data-act=start]');if(st){st.disabled=false;const o=roomOptsHTML();if(o)st.insertAdjacentHTML('beforebegin',o)}}}
}

/* ====== شاشة الخانات ====== */
/* التدريب: اختار نوع التدريب والحرف والخانة بنفسك */
function trainOpts(){const s=P.set,tk=s.tk||'norm',dc=dictCats(),tc=dc.includes(s.tc)?s.tc:dc[0],tl=s.tLs||[],pool=LETTERS.filter(l=>s.hard||!HARD.includes(l));
  const chip=(k,t)=>`<button class="chip ${tk===k?'on':''}" data-act="tkind" data-arg="${k}">${t}</button>`;
  return`<div class="card"><p style="margin:0 0 10px">من غير وقت. لو مش عارف خانة اضغط 💡 تشوف إجابة نموذجية وتتحفظ في دفترك. التدريب مش بيزوّد XP ولا عملات.</p>
   <h3 style="margin:0 0 8px">نوع التدريب</h3><div class="chips">${chip('norm','🎮 كلاسيك (حرف واحد)')}${chip('oneb','📋 خانة واحدة بحروف كتير')}${chip('mix','🔤 كل خانة بحرف')}</div>
   ${tk==='oneb'?`<h3 style="margin:14px 0 8px">الخانة</h3><select id="tcsel" style="width:100%" data-chg="tcat1">${dc.map(c=>`<option value="${esc(c)}" ${c===tc?'selected':''}>${esc(catOf(c).name)}</option>`).join('')}</select>
     <h3 style="margin:14px 0 4px">الحروف <span class="small mute">(اختار براحتك، ولو مختارتش هنختار ${ONEB} حروف)</span></h3><div class="chips">${pool.map(l=>`<button class="chip ${tl.includes(l)?'on':''}" data-act="tlet" data-arg="${l}" ${wordsFor(tc,l).length?'':'disabled style="opacity:.35"'}>${showL(l)}</button>`).join('')}</div>`
    :tk==='norm'?`<h3 style="margin:14px 0 8px">الحرف</h3><div class="chips"><button class="chip ${!s.tL?'on':''}" data-act="tl1" data-arg="">🔀 عشوائي</button>${pool.map(l=>`<button class="chip ${s.tL===l?'on':''}" data-act="tl1" data-arg="${l}">${showL(l)}</button>`).join('')}</div>`
    :`<p class="small mute" style="margin:10px 0 0">كل خانة من الخانات اللي تحت هتيجي بحرف مختلف.</p>`}</div>`}
function trainStart(){const s=P.set,tk=s.tk||'norm';
  if(tk==='oneb'){const dc=dictCats(),tc=dc.includes(s.tc)?s.tc:dc[0],ls=(s.tLs||[]).filter(l=>wordsFor(tc,l).length);const cs=oneBoard(tc,ls.length||ONEB);const mx=ls.length?Object.fromEntries(cs.map((c,i)=>[c,ls[i]])):null;
    return newGame('train',{cats:cs,rounds:1,mix:mx?[mx]:[],noSpin:1})}
  if(tk==='mix')return newGame('train',{mix:[],noSpin:1});
  if(s.tL){const r=s.rounds||1,ls=[s.tL].concat(pickLetters(r+2).filter(x=>x!==s.tL)).slice(0,r);return newGame('train',{letters:ls,noSpin:1})}
  newGame('train')}
setTimeout(()=>Object.assign(A,{tkind:k=>{P.set.tk=k;save();keep(()=>setup('train'))},tl1:l=>{P.set.tL=l;save();keep(()=>setup('train'))},tlet:l=>{const a=P.set.tLs=P.set.tLs||[];const i=a.indexOf(l);if(i>=0)a.splice(i,1);else if(a.length<15)a.push(l);save();keep(()=>setup('train'))}}),0);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='tcsel'){P.set.tc=t.value;P.set.tLs=[];save();keep(()=>setup('train'))}});
function cats(){
  const s=P.set,all=CATS.concat(P.customCats.map(c=>({...c,group:G6})));
  show(`<div class="row sp" style="margin-bottom:12px"><h2>الخانات</h2><div class="row" style="gap:8px;flex-wrap:nowrap">${s.cats.length?`<button class="btn g sm" data-act="clearcats">✕ إلغاء الكل</button>`:''}<button class="btn sm" data-act="catdone">تم (${s.cats.length})</button></div></div>
  <div class="card"><h3 style="margin-bottom:8px">مجموعات جاهزة</h3><div class="chips">${Object.keys(PRESETS).map(p=>`<button class="chip" data-act="preset" data-arg="${p}">${p}</button>`).join('')}<button class="chip" data-act="rndcats">عشوائي</button></div>
  ${P.sets.length?`<h3 style="margin:14px 0 8px">المفضلة</h3><div class="chips">${P.sets.map((x,i)=>`<span class="row" style="gap:2px"><button class="chip" data-act="loadset" data-arg="${i}">${esc(x.name)}</button><button class="lnk" data-act="delset" data-arg="${i}" aria-label="حذف">✕</button></span>`).join('')}</div>`:''}
  <div class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="setname" placeholder="احفظ الاختيار الحالي باسم…" maxlength="20" style="flex:1"><button class="btn g sm" data-act="saveset">حفظ</button></div></div>
  <p class="small mute">اضغط لتفعيل أو إلغاء أي خانة، مفيش خانة إجبارية.</p>
  ${[G1,G2,G3,G4,G5,G6].map(g=>{const cs=all.filter(c=>c.group===g);if(!cs.length&&g!==G6)return'';return`<div class="card"><h3 style="margin-bottom:8px">${g}</h3><div class="chips">${cs.map(c=>catOn(c)?`<button class="chip ${s.cats.includes(c.id)?'on':''}" data-act="tcat" data-arg="${esc(c.id)}">${esc(c.name)}${c.d?'':' ·'}</button>`:`<button class="chip lockc" data-act="shopt" data-arg="cats">🔒 ${esc(c.name)}</button>`).join('')}</div>
   ${g===G6?`<div class="row" style="margin-top:10px;flex-wrap:nowrap"><input type="text" id="newcat" placeholder="خانة جديدة من ابتكارك" maxlength="24" style="flex:1"><button class="btn g sm" data-act="addcat">إضافة</button></div>${P.customCats.length?`<p class="small mute">حذف: ${P.customCats.map(c=>`<button class="lnk" data-act="delcat" data-arg="${esc(c.id)}">${esc(c.name)} ✕</button>`).join(' · ')}</p>`:''}`:''}</div>`}).join('')}
  <p class="small mute">الخانات اللي عليها نقطة (·) خانات حرة: أي كلمة بالحرف تتقبل، واللاعبين يقدروا يرفضوها في التصحيح.</p>`,'cats');
}

/* ====== بدء المباراة ====== */
function newGame(mode,ex={}){
  const cs=ex.cats||(mode==='mix'?(()=>{const m=P.set.catMode;P.set.catMode='random';const r=resolveCats();P.set.catMode=m;return r})():resolveCats()),me={name:P.name,avatar:P.avatar,photo:P.photo,me:true};
  let players=[me];
  if(mode==='bots')players=players.concat(makeBots(P.set.opp,P.set.diff));
  /* زعيم المنطقة بيقوى مع الرحلة: مصر متوسط، الشام والخليج صعب، وبعد كده أسطوري */
  if(mode==='journey'&&ex.boss){const ri=(STAGES[ex.stage]||{}).ri||0;players=players.concat(makeBots(1,ri<1?'mid':ri<3?'hard':'legend'))}
  if(mode==='teams')players=P.teams.map((n,i)=>i===0?{...me,name:n.trim()||P.name}:{name:n.trim()||'لاعب '+(i+1),avatar:['🦊','🐼','🐯','🐧'][i]});
  if(mode==='mix'&&P.set.mixLoc)players=P.locals.map((n,i)=>i===0?{...me,name:n.trim()||P.name}:{name:n.trim()||'لاعب '+(i+1),avatar:AVS[(i+3)%AVS.length]}).filter((p,i)=>i===0||p.name);
  else if(mode==='mix'&&P.set.mixOpp)players=players.concat(makeBots(P.set.mixOpp,P.set.diff));
  if(mode==='local')players=P.locals.map((n,i)=>i===0?{...me,name:n.trim()||P.name}:{name:n.trim()||'لاعب '+(i+1),avatar:AVS[(i+3)%AVS.length]}).filter((p,i)=>i===0||p.name);
  if(mode==='local'&&DIFF[P.set.locBot]){const nn=players.map(p=>p.name);let b,k=0;do b=makeBots(1,P.set.locBot);while(nn.some(n=>b[0].name.startsWith(n))&&++k<12);players=players.concat(b)}
  const rounds=ex.rounds||P.set.rounds;
  G={rcat:!ex.cats&&mode!=='teams'&&mode!=='mix'&&P.set.catMode==='random',lmix:mode==='mix'&&!!P.set.mixLoc,uniq:['bots','local','teams','mix'].includes(mode)&&!!P.set.uniq,secretOff:P.set.secret!==true||['train','chal','daily'].includes(mode),tmode:mode==='teams'?(P.set.teamMode||'split'):null,team:mode==='teams'?[0,0,1,1]:null,noWheel:ex.stage!=null||!!ex.chal,mix:mode==='mix'?[]:(ex.mix||null),noSpin:!!ex.noSpin,stage:ex.stage,lpick:mode==='solo'&&P.set.lmode==='pick',mode,diff:P.set.diff,players,cats:cs,time:ex.time||resolveTime(cs),rounds,letters:ex.letters||pickLetters(rounds),r:-1,ans:[],res:[],ov:[],got:[],turn:0,done:false,meI:0,chal:ex.chal||null};
  nextRound();
}
const ONEB=8,oneBoard=(c,n)=>Array.from({length:n||ONEB},(_,i)=>c+'~'+(i+1));
function mixCats(prev){if(prev&&prev.length&&/~\d+$/.test(prev[0]))return oneBoard(oneCat(),prev.length);const n=prev.length,m=P.set.catMode,rc=P.set.rcount;P.set.catMode='random';P.set.rcount=n;let best=null,bo=99;
  RCNM=1;try{prev.forEach(c=>{try{useMark(c,'')}catch(e){}});for(let t=0;t<8;t++){const r=resolveCats(),ov=r.filter(c=>prev.includes(c)).length;if(ov<bo){bo=ov;best=r}if(ov<=Math.floor(n/4))break}}finally{RCNM=0;P.set.catMode=m;P.set.rcount=rc}if(best)try{best.forEach(c=>useMark(c,''))}catch(e){}return best||prev}
function nextRound(){
  G.r++;G.ans[G.r]=G.players.map(()=>({}));G.ov[G.r]=G.players.map(()=>({}));G.got[G.r]=new Set();G.turn=0;
  if(G.mode==='online'&&NET.host){clearTimeout(NET.dl);/* من غير وقت: الجولة متتقفلش لوحدها (كانت بتقفل بعد الوقت المحفوظ + 15 ث) */if(!G.nt)NET.dl=setTimeout(finishOnlineRound,(G.time+15)*1000)}
  if(G.team&&G.tmode==='letters'){const pool=LETTERS.filter(l=>(P.set.hard&&!P.kids)||!HARD.includes(l));const [x,y]=freshLetters(2,pool);G.plet=G.plet||[];G.plet[G.r]=[x,y,x,y];G.letters[G.r]=x;G.assign=null}
  else if(G.team){const sc=shuffle(G.cats);G.assign=G.players.map((p,i)=>sc.filter((c,j)=>j%2===i%2))}
  if(G.rc&&G.rc[G.r])G.cats=G.rc[G.r];
  /* الخانات العشوائية في أي جيم بجولات: كل جولة خانات جديدة (مش نفس الخانات بحرف تاني بس) */
  if(!G.mix&&G.rcat&&!(G.rc&&G.rc[G.r])&&!(G.mode==='online'&&!NET.host)){if(G.r>0)G.cats=mixCats(G.cats);G.rc=G.rc||[];G.rc[G.r]=G.cats}
  /* المود العشوائي: كل جولة خانات وحروف جديدة (مش نفس «حلوى بحرف ع» كل جولة) */
  if(G.mix&&!G.mix[G.r]){if(G.r>0&&!(G.mode==='online'&&!NET.host)&&(P.set.catMode==='random'||G.mode==='train'||/~\d+$/.test(G.cats[0]||'')))G.cats=mixCats(G.cats);G.rc=G.rc||[];G.rc[G.r]=G.cats;G.mix[G.r]=mixLetters(G.cats)}if(G.mix&&G.mix[G.r])G.letters[G.r]=G.mix[G.r][G.cats[0]];
  try{G.cats.forEach(c=>useMark(c,G.plet?G.plet[G.r][0]:Lof(G.r,c)));save()}catch(e){}
  if(!(G.mode==='online'&&!NET.host)&&!G.plet)pickSecret(G.r);
  if(LOCM())turnIntro();else if(G.mode==='solo'&&G.lpick)pickLetter();else if(G.noSpin)reveal();else spin();
}
function turnIntro(){
  const p=G.players[G.turn];
  show(`<div class="card center" style="margin-top:20px"><p class="mute">الجولة ${G.r+1} من ${G.rounds} · دور ${G.turn+1} من ${G.players.filter(p=>!p.bot).length}</p>${avHTML(p,'l')}<h2 style="margin:10px 0">دور ${esc(p.name)}</h2>
  <p class="mute">ادّي الموبايل لـ${esc(p.name)}. الحرف هيظهر بعد ما يضغط «جاهز»، فمحدش تاني يبص!</p><button class="btn w y" data-act="ready">جاهز</button></div>`,'turn');
}
function wheelHTML(pool){const n=pool.length,seg=360/n,SK=eqd('wheel'),C=SK.seg;const lum=h=>{const x=parseInt(h.slice(1),16);return((x>>16)*.299+((x>>8)&255)*.587+(x&255)*.114)};let g='';
  pool.forEach((l,i)=>{const r=d=>(d-90)*Math.PI/180,a0=r(i*seg),a1=r((i+1)*seg),am=r((i+.5)*seg),rr=n>24?82:78,tx=(Math.cos(am)*rr).toFixed(1),ty=(Math.sin(am)*rr).toFixed(1),fs=(n>24?15:19)*('شصضسثقفعغكطظ'.includes(l)?.78:'جحخهمنلت'.includes(l)?.92:1);
    g+=`<path d="M0 0L${(Math.cos(a0)*100).toFixed(2)} ${(Math.sin(a0)*100).toFixed(2)}A100 100 0 0 1 ${(Math.cos(a1)*100).toFixed(2)} ${(Math.sin(a1)*100).toFixed(2)}Z" fill="${C[i%4]}" stroke="#17111d" stroke-width=".8"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-family="Lalezar,Cairo" font-size="${fs.toFixed(1)}" fill="${lum(C[i%4])>160?'#17111d':'#fff'}" stroke="${lum(C[i%4])>160?'rgba(255,255,255,.5)':'rgba(0,0,0,.35)'}" stroke-width=".4" paint-order="stroke" transform="rotate(${((i+.5)*seg).toFixed(1)} ${tx} ${ty})">${showL(l)}</text>`});
  const bulbs=Array.from({length:24},(_,k)=>{const a=(k*15-90)*Math.PI/180;return`<circle class="wb${k%2}" cx="${(Math.cos(a)*111).toFixed(1)}" cy="${(Math.sin(a)*111).toFixed(1)}" r="3.2"/>`}).join('');
  return`<div class="wheelbox w3 ${SK.cls||''}" style="--wb:${SK.bulb};--h0:${SK.hub[0]};--h1:${SK.hub[1]};--h2:${SK.hub[2]}"><div class="wtilt"><svg viewBox="-122 -122 244 244" class="wrim" aria-hidden="true"><defs><linearGradient id="wrG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${SK.rim[0]}"/><stop offset=".3" stop-color="${SK.rim[1]}"/><stop offset=".6" stop-color="${SK.rim[2]}"/><stop offset="1" stop-color="${SK.rim[3]}"/></linearGradient></defs><circle r="118" fill="url(#wrG)"/><circle r="104" fill="#17111d"/><g class="wbulbs">${bulbs}</g></svg>
   <svg viewBox="-106 -106 212 212" class="wheel" id="wh" aria-label="عجلة الحروف"><circle r="104" fill="#17111d"/>${g}</svg>
   <svg viewBox="-106 -106 212 212" class="wgloss" aria-hidden="true"><defs><radialGradient id="wgG" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs><circle r="100" fill="url(#wgG)"/><path class="wwin" d="M0 0L${(Math.cos((-90-180/n)*Math.PI/180)*100).toFixed(2)} ${(Math.sin((-90-180/n)*Math.PI/180)*100).toFixed(2)}A100 100 0 0 1 ${(Math.cos((-90+180/n)*Math.PI/180)*100).toFixed(2)} ${(Math.sin((-90+180/n)*Math.PI/180)*100).toFixed(2)}Z"/></svg>
   <div class="hub" id="wc">?</div></div><div class="wpin" id="wpin"><i></i></div></div>`}
