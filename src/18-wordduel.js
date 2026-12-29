function wdEval(g0,a0){const g=g0.map(wdEq),ans=a0.map(wdEq),n=ans.length,res=Array(n).fill('r'),left={};
  ans.forEach((a,i)=>{if(g[i]===a)res[i]='g';else left[a]=(left[a]||0)+1});
  g.forEach((x,i)=>{if(res[i]==='g')return;if(left[x]){res[i]='y';left[x]--}});return res}
function wdDraw(first){if(!WD)return;const n=WD.n,rows=[];const hc=WD.rows.filter(x=>x.h).length,tot=WD.duel?Math.min(WD.max+hc,Math.max(8,WD.rows.length+(WD.done?0:2))):WD.max;
  for(let r=0;r<tot;r++){const done=WD.rows[r],cur=r===WD.rows.length&&!WD.done;let cells='';
    for(let i=0;i<n;i++){const ch=done?(done.r[i]==='g'?WD.ans[i]:done.g[i]):cur?(WD.cur[i]||(WD.rev[i]?'':'')):'';const cls=done?done.r[i]:'';const hint=cur&&!WD.cur[i]&&WD.rev[i]?`<i class="wdh">${WD.rev[i]}</i>`:'';
      cells+=`<span class="wdt ${done?(r===WD.just?'fl ':'dn ')+cls:''} ${cur&&WD.cur[i]?'in':''} ${cur&&WD.pos===i?'cur':''}" style="--k:${i}" ${cur?`data-act="wdpos" data-arg="${i}"`:''}>${done?`<b class="wdf"></b><b class="wdb">${ch}</b>`:`<b class="wdf">${ch||''}${hint}</b>`}</span>`}
    rows.push(`<div class="wdr ${cur?'cur':''} ${done&&done.h?'wdhr':''} ${done&&done.r.every(x=>x==='g')?'win':''} ${WD.duel?(done?(done.h?'':'dp'+done.p):cur?'tp'+WD.turn:''):''}" id="wdr${r}">${cells}</div>`)}
  const key=k=>`<button type="button" class="wdk ${WD.keys[k]||''} ${WDLP[k]?'lp':''}" data-act="wdkey" data-arg="${k}">${k}${WDLP[k]?`<i class="lpd">${WDLP[k][0]}</i>`:''}</button>`;
  show(`<div class="wdwrap"><div class="wdhd"><div class="wdlogo">${wdLogo()}</div><div style="flex:1"><h2>${WDN}</h2><small class="mute">${WD.duel?'👥 مبارزة '+(WDD&&WDD.online?'أونلاين':'على نفس الموبايل'):`🔥 ${(P.st||{}).wdStreak||0} ورا بعض · ${(P.st||{}).wdWins||0} كلمة · مفتوحة طول اليوم`}</small></div></div>
   ${WD.duel&&WDD?wdDuelBar():`<div class="wdmodes"><button type="button" data-act="wdduel">👥 ضد صاحبك هنا</button><button type="button" data-act="wdonl">🌐 ضد صاحبك أونلاين</button></div>`}
   <div class="wdcat"><small>الخانة</small><b>${esc(catOf(WD.c).name)}</b><span>${n} حروف</span></div>
   <div class="wdgrid ${first?'intro':''}" style="--n:${n}">${rows.join('')}</div>
   ${WD.done&&WD.duel&&WDD?wdDuelEndHTML():WD.done?`<div class="wdend ${WD.win?'w':'l'}"><b>${WD.win?['🤯 عبقري!','🔥 جامد!','👏 حلو!','👍 كويس!','😅 لحقت!','😮‍💨 في آخر لحظة!','😮‍💨 في آخر لحظة!'][WD.rows.length-1]:'الكلمة كانت'}</b>${WD.win?`<span>+${WD.prize} عملة</span>`:`<span class="wdans">${esc(WD.w)}</span>`}<div class="wdinfo" id="wdinfo">${wiCard(WD.w,WD.c)}</div><button class="btn y w" data-act="wdnext" style="margin-top:10px">🧩 كلمة جديدة</button></div>`
   :`<div class="wdbot">${WD.duel?wdHintBtn():''}<div class="wdhelps" ${WD.duel?'hidden':''}>${Object.entries(WDH).map(([k,v])=>`<button type="button" class="wdhb" data-act="wdhelp" data-arg="${k}" ${k==='more'&&WD.more?'disabled':''}><span>${v[0]}</span><i><b>${{rev:'اكشف حرف',kill:'امسح 6 حروف',more:'محاولة +1'}[k]}</b><small>🪙 ${v[3]}</small></i></button>`).join('')}</div>
   <div class="wdkb ${P.eq&&P.eq.kb&&P.eq.kb!=='classic'?'kbs':''}" style="${(k=>`--ka:${k.a};--kb2:${k.b};--ks:${k.s};--kf:${k.f}`)(eqd('kb'))}">${WDK.map((r,i)=>`<div class="wdkr">${r.map(key).join('')}${i===2?`<button type="button" class="wdk bk" data-act="wdkey" data-arg="del" aria-label="مسح"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 5h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H8l-6-7z"/><path d="M11 9l6 6M17 9l-6 6"/></svg></button>`:''}</div>`).join('')}<div class="wdkr wdkr4"><button type="button" class="wdk wide ok" data-act="wdkey" data-arg="ok" aria-label="إدخال">إدخال <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M10 6l-6 6 6 6"/></svg></button></div></div></div>`}
   <p class="small mute center" style="margin:10px 0 0">🟩 صح في مكانه · 🟨 موجود في مكان تاني · 🟥 مش في الكلمة${WD.duel?' · 🟪 موجود بس مكانه مش معروف':''}</p></div>`,'wordle');if(WD.duel)wdTurnTimer()}
const wdLogo=()=>`<svg viewBox="0 0 64 64" class="wdlg"><rect x="2" y="6" width="60" height="56" rx="14" fill="#123"/><rect x="2" y="2" width="60" height="56" rx="14" fill="#1f2a44"/>${[['#22c55e','ح'],['#f5b301','ز'],['#ef4444','ر']].map(([c,l],i)=>`<g transform="translate(${44-i*17} 18)"><rect x="-7" y="-1" width="15" height="17" rx="4" fill="#0b1220" opacity=".5"/><rect x="-7.5" y="-3" width="15" height="17" rx="4" fill="${c}"/><text x="0" y="9.5" text-anchor="middle" font-family="Lalezar,LalezarL" font-size="12" fill="#fff">${l}</text></g>`).join('')}<rect x="10" y="40" width="44" height="8" rx="4" fill="#2f3b5c"/><rect x="10" y="40" width="26" height="8" rx="4" fill="#22c55e"/></svg>`;
function wdNextPos(from){const n=WD.n;for(let d=1;d<=n;d++){const j=(from+d)%n;if(!WD.cur[j])return j}return Math.min(from+1,n-1)}
function wdType(k){if(!WD||WD.done||WD.busy)return;if(wdDrOn())return wdDrType(k);if(WD.cur.length!==WD.n)WD.cur=Array.from({length:WD.n},(_,i)=>WD.cur[i]||'');
  if(k==='del'){if(WD.cur[WD.pos])WD.cur[WD.pos]='';else{const p=Math.max(0,WD.pos-1);WD.cur[p]='';WD.pos=p}return wdRowRedraw()}
  if(k==='ok'){if(WD.cur.some(x=>!x)){WD.pos=WD.cur.findIndex(x=>!x);const r=$('#wdr'+WD.rows.length);if(r){r.classList.remove('shk');void r.offsetWidth;r.classList.add('shk')}return toast(`الكلمة ${WD.n} حروف`)}return wdCheck()}
  const at=WD.pos;WD.cur[at]=k;WD.popAt=at;/* لو الصف كله متملي (بتصلّح حرف في كلمة اترفضت مثلًا) المؤشر بيفضل على نفس الحرف، مش بينط للي بعده */
  WD.pos=WD.cur.every(x=>x)?at:wdNextPos(at);wdRowRedraw()}
function wdSetPos(i){if(!WD||WD.done)return;WD.pos=Math.max(0,Math.min(WD.n-1,+i||0));wdRowRedraw();try{navigator.vibrate&&navigator.vibrate(5)}catch(e){}}
function wdRowRedraw(){const r=$('#wdr'+WD.rows.length);if(!r)return;try{const b=r.getBoundingClientRect(),kb=$('.wdbot');const lim=kb?kb.getBoundingClientRect().top:innerHeight;if(b.bottom>lim-6||b.top<70){let dl=b.bottom-lim+16;if(b.top-dl<74)dl=b.top-74;window.scrollBy({top:dl,behavior:'smooth'})}}catch(e){}[...r.children].forEach((t,i)=>{const ch=WD.cur[i]||'';const f=t.querySelector('.wdf');const was=t.classList.contains('in');
  f.innerHTML=ch||(WD.rev[i]?`<i class="wdh">${WD.rev[i]}</i>`:'');t.classList.toggle('in',!!ch);t.classList.toggle('cur',WD.pos===i);if(ch&&WD.popAt===i){t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop')}});WD.popAt=-1}
/* 💡 معلومة عن الكلمة: ويكيبيديا العربية والمصرية، وبعدها المساعد الذكي */
function wiGet(w,c){P.winfo=P.winfo||{};const x=P.winfo[c+'|'+key(w)];return x&&x.v===16?x:null}
function wiCard(w,c){if(wiPerson(c))return wiPersonCard(w,c);const x=wiGet(w,c);if(!x)return'<div class="wic wait"></div>';return`<div class="wic">${x.img?(setTimeout(wiImgScan,0),`<img class="wiimg" hidden data-src="${esc(x.img)}" alt="${esc(w)}">`):''}<div class="wih">💡 تعرف إيه عن «${esc(w)}»؟</div><div class="wib">${x?esc(wiPlain(x.t)):'<span class="wild"><i></i><i></i><i></i></span>'}</div>${x&&x.s?`<small class="wis">📚 ${esc(x.s)}</small>`:''}</div>`}
/* كلمات صفحتها في ويكيبيديا باسم تاني، أو اسمها صفحة توضيح */
const WITT={'مانجو':['أنبج'],'مانجا':['أنبج'],'منجا':['أنبج'],'جوافة':['جوافة (نوع)'],'شطة':['فلفل حار'],'موسى':['سمك موسى']};
async function wordInfo(w,c){{const n=wiPerson(c);if(n)return{t:n[1],s:'',img:''}}const k=c+'|'+key(w);P.winfo=P.winfo||{};if(P.winfo[k]&&P.winfo[k].v===16)return P.winfo[k];
  const cat=catOf(c),cn=cat.name||'',d=cat.d,hints=HINTS[d]||[],bare=String(w).replace(/^ال(?=..)/,'');
  const keepIt=r=>{r.v=16;P.winfo[k]=r;wiTrim();save();return r};
  /* كلام مفهوم بس: من غير حروف قبطي/هيروغليفي، ومن غير جمل مقطوعة في النص */
  const tidy=t=>{let x=clean(String(t||'').replace(/[\u2C80-\u2CFF\u03E2-\u03EF\u0370-\u03FF\u13A0-\u13FF\u{13000}-\u{1342F}]+/gu,'')).replace(/\s+([،,.])/g,'$1').replace(/\(\s*\)/g,'').trim();
    const lat=(x.match(/[A-Za-z]/g)||[]).length;if(lat>x.length*.15)return null;
    /* جمل عن جيش أو شرطة أو سياسة أو حرب مالهاش علاقة بلعبة كلمات (زي «يمام» وحدة في شرطة إسرائيل): بنشيلها */
    const SENS=/(اسرائيل|إسرائيل|الصهيون|الاحتلال|جيش|عسكري|شرطة|شرطه|مخابرات|حزب|انتخاب|ارهاب|إرهاب|حرب|كحولي|(?:^|\s)(?:ال)?(?:خمر|خمور|نبيذ)(?=\s|[،.]|$)|موخيتو|موهيتو|هل تقصد|ميليشيا|قوات خاصة|وحدة خاصة)/;
    const ss=x.split(/(?<=[.!؟])\s+/).filter(z=>z.length>8&&!SENS.test(z));let o2='';for(const z of ss){if((o2+' '+z).trim().length>260)break;o2=(o2+' '+z).trim()}
    if(!o2&&ss[0]){const c=ss[0].slice(0,250);o2=c.slice(0,c.lastIndexOf(' '))+'…'}return o2&&o2.length>15?o2:null};
  const clean=t=>String(t||'').replace(/\s*\([^)]{0,80}\)/g,'').replace(/[«»"]{2,}/g,'').replace(/\s+/g,' ').trim();
  // المساعد الذكي ومصادر المعرفة بيشتغلوا مع بعض في نفس الوقت، واللي يرد بمعلومة كويسة الأول بيكسب
  const aiP=(async()=>{try{const a=await aiAsk(`عرّفني على «${w}» (المقصود بيها «${cn}») في جملتين قصيرين بالعامية المصرية: أول جملة إيه هي بالظبط، وتاني جملة معلومة مفيدة أو طريفة عنها${/(ولد|بنت)/.test(cn)?' (لو اسم: معناه وأصله)':''}. ركّز على معنى «${cn}» بس، من غير مقدمة ولا آيات ولا كلام عام. لو مش متأكد من المعلومة متألفش، قول المعنى العام المؤكد بس.`);const t=clean(a);if(t&&t.length>15&&!/(خلصت أسئلتك|مفيش إجابة|مش لاقي|مش عارف|لا أعرف|معنديش)/.test(t))return{t:t.slice(0,300),s:'المساعد الذكي 🌟'}}catch(e){}return null})();
  const stem=bare.replace(/[ةه]$/,''),vars=[...new Set([w,bare,...(WITT[bare]||[]),w+' ('+String(cn).replace(/^(اسم|نوع|شيء|ماركة) /,'')+')',...(/(بلد|مدينة|عاصمة|محافظة|مكان|دولة)/.test(cn)?[w+' (مدينة)',w+' (محافظة)','محافظة '+bare]:[]),...(d==='club'||/نادي/.test(cn)?['نادي '+bare,w+' (نادي)',bare+' (نادي رياضي)']:[]),'ال'+bare,w.replace(/ه$/,'ة'),bare.replace(/ه$/,'ة'),stem.length>=2?stem:bare,'ال'+stem])].slice(0,10),nv=vars.map(x=>norm(x));
  // الكلمة لازم تكون هي موضوع الصفحة (أو تحويلة ليها)، ونفضّل الصفحة اللي كلامها من نوع الخانة (حيوان/بلد/أكلة…)
  const isPlaceCat=/(بلد|مدينة|عاصمة|محافظة|مكان|دولة)/.test(cn),nameCat=['boy','girl'].includes(d)||/(اسم ولد|اسم بنت)/.test(cn),hit0=t=>/اسم/.test(norm(t))&&/(علم|مؤنث|مذكر|بنات|اولاد|ذكور|اناث|شخصي)/.test(norm(t)),sportCat=['player','egplayer'].includes(d)||/لاعب/.test(cn),
    /* اللاعيبة: لازم الصفحة تتكلم عن كورة فعلًا. كلمة «مصري» لوحدها كانت بتقبل «كوكا» الممثلة المصرية بدل كوكا اللاعب */
    hit=t=>nameCat?hit0(t):sportCat?/(لاعب|كره القدم|كره|نادي|منتخب|هداف|مهاجم|حارس مرمي|مدافع|الدوري|بطوله)/.test(norm(t)):hints.some(h=>norm(t).includes(norm(h)))||(cn&&norm(t).includes(norm(cn.replace(/^(اسم|نوع|شيء)\s+/,''))));
  const plHit=t=>/(مدينه|محافظه|دوله|عاصمه|بلده|قريه|تقع|منطقه|ولايه|اقليم|مركز|جزيره|سكان|نسمه)/.test(norm(t));
  const pick=(q)=>{const pages=(q||{}).pages||{},rd=new Set(((q||{}).redirects||[]).filter(r=>nv.includes(norm(r.from))).map(r=>norm(r.to)));
    const DIS=/(قد يشير|قد يقصد|قد تعني|يمكن ان يشير|يمكن ان تشير|صفحه توضيح|ما يلي|نقصد بكلمه|يقصد بكلمه|يقصد بها|تشير الي|يطلق علي عده|له عده معان|لها عده معان)/;
    /* صفحة فيها كذا معنى (زي «سموحة»: حي، ونادي، وراجل أعمال): ناخد المعنى اللي من نوع الخانة بس، ولو مفيش منبعتش حاجة */
    const segOf=ex=>{const P2=String(ex).replace(/\n+/g,' ').replace(/\([^)]*\)/g,' ').split(/\s*:\s*-?\s*/);if(P2.length<3)return null;const out=[];
      for(let i=1;i<P2.length;i++){const prev=P2[i-1].trim().split(/\s+/),tl=prev.slice(-3).join(' ');let body=P2[i].trim().split(/\s+/);if(i<P2.length-1)body=body.slice(0,Math.max(1,body.length-3));out.push({tl,body:body.join(' ').replace(/[-–،,]+$/,'').trim()})}
      const g=out.find(o=>nv.some(v=>norm(o.tl).includes(v))&&hit(o.tl+' '+o.body)&&(!isPlaceCat||plHit(o.body)));return g&&g.body.length>6?{extract:`«${w}»: ${g.body}${/[.!؟]$/.test(g.body)?'':'.'}`}:null};
    const ps=Object.values(pages).map(pg=>{if('missing' in pg||!pg.extract)return null;const t=norm(String(pg.title||'').replace(/\s*\(.*\)$/,''));if(!(nv.includes(t)||rd.has(norm(pg.title))))return null;
      /* لو العنوان نفسه بيقول نوعه (سموحة (نادي)) يبقى صفحة واحدة مش توضيح */
      if(DIS.test(norm(pg.extract.slice(0,220)))||(String(pg.extract).replace(/\([^)]*\)/g,'').match(/:/g)||[]).length>=3)return segOf(pg.extract);return pg}).filter(Boolean).sort((x,y)=>!!y.title-!!x.title);/* صفحة الشيء نفسه قبل صفحة المعاني */
    /* الأماكن: لازم الصفحة تتكلم عن مكان فعلًا (واسط المدينة مش «الواسط» عمود الخيمة) */
    const good=ps.find(pg=>(WITT[bare]||[]).includes(pg.title))||ps.find(pg=>hit(pg.extract)&&(!isPlaceCat||plHit(pg.extract)))||(isPlaceCat?ps.find(pg=>plHit(pg.extract)):(!nameCat&&!hints.length?ps[0]:null));if(!good)return null;const t=tidy(good.extract);return t?{t,img:good.thumbnail&&good.thumbnail.source||'',tt:good.title||'',la:(String(good.extract).match(/([A-Z][a-z]{2,} [a-z]{3,})/)||[])[1]||''}:null};
  const wkP=(async()=>{
    const tries=[['ar.wikipedia.org','ويكيبيديا'],['arz.wikipedia.org','ويكيبيديا المصرية']].map(([host,src])=>wiki('action=query&redirects=1&prop=extracts|pageimages&piprop=thumbnail&pithumbsize=360&pilimit=10&exintro=1&explaintext=1&exchars=700&exlimit=10&titles='+encodeURIComponent(vars.join('|')),7000,host).then(j=>{const r=pick(j.query);return r?{t:r.t,img:r.img,tt:r.tt,la:r.la,host:host||'ar.wikipedia.org',s:src}:null}).catch(()=>null));
    const wdd=Promise.all([w,bare].filter((x,i,a)=>a.indexOf(x)===i).map(s=>wiki('action=wbsearchentities&language=ar&uselang=ar&type=item&limit=12&search='+encodeURIComponent(s),6000,'www.wikidata.org').catch(()=>({})))).then(js=>{const it=js.flatMap(j=>j.search||[]).filter(x=>x.description&&/[\u0600-\u06FF]/.test(x.description)&&nv.includes(norm(String(x.label||'')))&&!(nameCat?/(صفحة توضيح|عائلة|لقب)/:/(صفحة توضيح|اسم علم|عائلة|لقب)/).test(x.description));
      const g=it.find(x=>hit(x.description)&&(!isPlaceCat||plHit(x.description)))||(isPlaceCat?it.find(x=>plHit(x.description)):null);return g?{t:`«${w}»: ${clean(g.description)}.`,s:'ويكي بيانات'}:null}).catch(()=>null);
    const [a,b,c2]=await Promise.all([...tries,wdd]);let best=a||b||c2;
    /* الشيء ممكن تكون صفحته باسم تاني: «عوامة» صفحتها «لقمة القاضي»، وصفحة «عوامة» نفسها عن مركب. بندوّر على صفحة من نوع الخانة بتذكر الكلمة في أول سطر */
    if((!best||!best.img)&&!nameCat&&!sportCat&&!isPlaceCat)try{const g=await wiSyn(w,bare,cn,hit);if(g){const t=tidy(g.extract);if(best)best.img=g.thumbnail.source;else if(t)best={t,img:g.thumbnail.source,tt:g.title,la:'',host:'ar.wikipedia.org',s:'ويكيبيديا'}}}catch(e){}
    /* كلمات معروف اسمها بالإنجليزي: الصورة من صفحتها هناك على طول */
    const pcT=wiPicOf(bare,d);if(pcT)try{const u=await wiEnPic(pcT);if(u){if(best)best.img=u;else best={t:`«${w}» من خانة «${cn}».`,img:u,tt:'',s:''}}}catch(e){}
    /* مفيش صورة (مثلًا صفحة فيها كذا معنى): ندوّر على صفحة الشيء نفسه بالبحث وناخد صورتها لو كلامها من نوع الخانة */
    if(best&&!best.img&&!nameCat){try{const j=await wiki('action=query&generator=search&gsrlimit=4&gsrsearch='+encodeURIComponent(w+' '+String(cn).replace(/^(اسم|نوع|شيء|ماركة) /,''))+'&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=360&exintro=1&explaintext=1&exchars=300&exlimit=4',5000);
      const pg=Object.values((j.query||{}).pages||{}).sort((x,y)=>(x.index||0)-(y.index||0)).find(x=>x.thumbnail&&/* الاسم كامل: أول 3 حروف كانت بتجيب صورة راجل اسمه «نايك» مع ماركة «نايكي» */norm(String(x.title||'')).split(/[^\u0600-\u06FF]+/).slice(0,1).some(t=>t===norm(bare)||t==='ال'+norm(bare))&&hit(String(x.extract||'')+' '+x.title));if(pg)best.img=pg.thumbnail.source}catch(e){}
      /* لسه مفيش: صورة نفس الصفحة من ويكيبيديا الإنجليزي (صفحات عربي كتير ملهاش صورة بس الإنجليزي ليها) */
      if(!best.img&&best.tt)try{const j=await wiki('action=query&prop=langlinks&lllang=en&titles='+encodeURIComponent(best.tt),5000,best.host);const ll=Object.values((j.query||{}).pages||{})[0];const en=ll&&ll.langlinks&&ll.langlinks[0]&&ll.langlinks[0]['*'];
        if(en){const j2=await wiki('action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=360&titles='+encodeURIComponent(en),5000,'en.wikipedia.org');const pg=Object.values((j2.query||{}).pages||{})[0];if(pg&&pg.thumbnail)best.img=pg.thumbnail.source}}catch(e){}}
    if(best&&best.tt&&WIEAT[d]&&!pcT)best.img=await Promise.race([wiBetterImg(d,best.img,best.tt,best.host,WIEN[bare],best.la),new Promise(z=>setTimeout(()=>z(best.img),9000))]);
    if(best)best.img=wiSafe(best.img);return best})();
  const wr=await wkP,ar=await Promise.race([aiP,new Promise(r=>setTimeout(()=>r(null),wr&&!nameCat?2500:9000))]);
  /* صورة الشيء من ويكيبيديا (يمامة، بشملة…) لو لقينا صفحته. ويكيبيديا بقت بترجّع الصور من thumb.wikimedia.org مش upload بس، وده كان مخلّي كل الصور تترفض. مش للأسامي (صورة أي حد اسمه كده تبقى غلط) */
  if(ar||wr){const r=Object.assign({},ar||wr);{const SN=/(اسرائيل|إسرائيل|الصهيون|الاحتلال|جيش|عسكري|شرطة|شرطه|مخابرات|حزب|انتخاب|ارهاب|إرهاب|حرب|كحولي|(?:^|\s)(?:ال)?(?:خمر|خمور|نبيذ)(?=\s|[،.]|$)|موخيتو|موهيتو|هل تقصد|ميليشيا|قوات خاصة|وحدة خاصة)/;const t=String(r.t).split(/(?<=[.!؟])\s+/).filter(z=>!SN.test(z)).join(' ').trim();if(t.length<12){if(ar&&wr&&r!==wr)return keepIt(Object.assign({},wr,{img:''}));return null}r.t=t}r.img=!nameCat&&wr&&wr.img&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(wr.img)?wr.img:'';
    /* للمتابعة: لو ملقيناش صورة لكلمة مش اسم، نبلّغ المراقب (3 مرات بس في الجلسة) */
    if(!r.img&&!nameCat&&(window.__wiNo=(window.__wiNo||0)+1)<=3)try{bugSend('🐞 صورة المعلومة','ملقيناش صورة لـ«'+w+'» ('+d+') · '+(wr?(wr.img?'صورة مش من ويكيميديا':'ويكيبيديا مرجعتش صورة'):'مفيش صفحة ويكيبيديا'))}catch(e){}
    return keepIt(r)}
  return null}
function wiTrim(){const ks=Object.keys(P.winfo||{});if(ks.length>500)ks.slice(0,ks.length-500).forEach(k=>delete P.winfo[k])}
async function wiLoad(w,c,sel){const el=$(sel);if(!el)return;if(wiPerson(c)){el.innerHTML=wiPersonCard(w,c);return}if(wiGet(w,c))return;const fk=c+'|'+w;if(WIF.has(fk))return;WIF.add(fk);let r;try{r=await wordInfo(w,c);/* النت وقع أو المصدر اتأخر: نحاول تاني مرة */if(!r&&$(sel)){await new Promise(z=>setTimeout(z,2500));r=await wordInfo(w,c)}}catch(e){}finally{WIF.delete(fk)}const e2=$(sel);if(!e2)return;
  /* مفيش معلومة خالص: منسيبش المكان فاضي، نكتب على الأقل الكلمة من أنهي خانة */
  if(!r){e2.innerHTML=`<div class="wic in"><div class="wih">💡 «${esc(w)}»</div><div class="wib">${esc(w)} من خانة «${esc(catOf(c).name||'')}». ملقيناش معلومة زيادة عنها دلوقتي.</div></div>`;return}
  e2.innerHTML=`<div class="wic in">${r.img?`<img class="wiimg" hidden data-src="${esc(r.img)}" alt="${esc(w)}">`:''}<div class="wih">💡 تعرف إيه عن «${esc(w)}»؟</div><div class="wib">${esc(wiPlain(r.t))}</div>${r.s?`<small class="wis">📚 ${esc(r.s)}</small>`:''}</div>`;wiImgScan()}
const WIF=new Set();
/* أي مرة لوحة حزّر فزّر بتترسم ومعاها نتيجة الجولة (في كل جولة، مش آخر جولة بس، وعند الاتنين في المبارزة): نجيب المعلومة عن الكلمة */
{const _d=wdDraw;wdDraw=function(f){const r=_d.apply(this,arguments);try{if(WD&&$('#wdinfo .wic.wait'))wiLoad(WD.w,WD.c,'#wdinfo')}catch(e){}return r}}
/* الموبايل الصغير بخط كبير: لوحة الكيبورد ثابتة تحت وممكن تغطي الصف اللي بتكتب فيه. بنزحزح الصفحة بحيث الصف الحالي يبان فوقها */
function wdSeeCur(){try{const row=document.querySelector('.wdr.cur');if(!row)return;const pan=[...document.querySelectorAll('.wdhelps,.wdkb')].filter(e=>e.offsetParent&&/fixed|sticky/.test(getComputedStyle(e.closest('.wdbot')||e).position)).map(e=>e.getBoundingClientRect().top);if(!pan.length)return;const top=Math.min(...pan),r=row.getBoundingClientRect();if(r.bottom>top-6)window.scrollBy(0,r.bottom-top+12);else if(r.top<70)window.scrollBy(0,r.top-80)}catch(e){}}
{const _d=wdDraw;wdDraw=function(){const r=_d.apply(this,arguments);requestAnimationFrame(wdSeeCur);setTimeout(wdSeeCur,350);return r}}
/* التخمين لازم يكون كلمة حقيقية (أي كلمة ليها معنى، حتى لو من خانة تانية) */
let WDSET=null;const wdKey=w=>wdNorm(w).replace(/ة/g,'ه').replace(/ى/g,'ي');
function wdSet(){if(WDSET)return WDSET;WDSET=new Set();for(const d in XW)XW[d].forEach(t=>{const k=wdKey(t);if(k.length>=2&&!/\s/.test(t))WDSET.add(k)});for(const d in D)String(D[d]).split('،').forEach(x=>String(x).split(/\s+/).forEach(t=>{t=t.replace(/^(و|ب)?ال(?=...)/,m=>m);const k=wdKey(t);if(k.length>=2)WDSET.add(k);if(/^ال../.test(k))WDSET.add(k.slice(2))}));
  'كبير صغير جميل حلو وحش طويل قصير سريع بطيء جديد قديم سعيد حزين قوي ضعيف غني فقير حار بارد سخن ساقع نظيف وسخ قريب بعيد كتير قليل عالي واطي واسع ضيق تقيل خفيف غالي رخيص صعب سهل ذكي شاطر كسلان جوعان عطشان تعبان فرحان زعلان نايم صاحي مبسوط هادي عصبي طيب شرير صادق كداب كريم بخيل شجاع جبان أبيض أسود أحمر أخضر أصفر أزرق بني رمادي وردي بنفسجي برتقالي ذهبي فضي يوم ليل نهار صبح ضهر عصر مغرب عشا ساعة دقيقة ثانية أسبوع شهر سنة امبارح النهارده بكرة دلوقتي بيت شارع مدينة قرية بلد دنيا عالم سما أرض بحر نهر جبل صحرا شجرة ورد زرع مطر شمس قمر نجمة سحاب هوا نار مية تراب حجر رمل ثلج برق رعد ريح أب أم أخ أخت ابن بنت جد جدة عم خال عمة خالة ولد راجل ست طفل صاحب حبيب جار عيلة ناس قلب عين ودن أنف بق سنة لسان إيد رجل راس شعر وش ضهر بطن كتف صباع ركبة دم عضم جلد كلام صوت كلمة حرف رقم اسم سؤال جواب حب فرح حزن خوف غضب أمل حلم فكرة سر قصة حكاية لعبة كورة جري مشي نوم أكل شرب لبس بيع شرا كتب قرا لعب ضحك عيط رسم غنا رقص سفر شغل علم درس امتحان نجاح باب شباك حيطة سقف أوضة مطبخ حمام سلم كرسي ترابيزة سرير مكتب كتاب قلم ورقة شنطة موبايل تليفون فلوس عربية قطر طيارة مركب عجلة طريق كوبري محطة مدرسة جامعة مستشفى جامع كنيسة سوق محل مطعم قهوة نادي ملعب حديقة جنينة سجن قصر برج خير شر حق عدل سلام حرب نصر صبر شكر ذنب عيد فرح زفاف هدية جايزة كنز ذهب فضة ملح سكر عسل لبن عيش رز لحمة فراخ سمك بيض جبنة فول طعمية شاي قهوة عصير ميه كاس فنجان طبق معلقة شوكة سكينة حلة'.split(' ').forEach(t=>WDSET.add(wdKey(t)));
  for(const c in (P.learned||{}))(P.learned[c]||[]).forEach(k=>String(k).split(/\s+/).forEach(t=>WDSET.add(wdKey(t))));return WDSET}
const WDWEB={};
async function wdReal(g){const w=g.join(''),k=wdKey(w);if(wdSet().has(k)||wdKey(WD.w)===k)return true;
  /* اسم الواحدة: «كحكة» من «كحك»، «بسكوتة» من «بسكوت»، «ليمونة» من «ليمون» */if(k.length>=4&&/ه$/.test(k)&&wdSet().has(k.slice(0,-1)))return true;if(k in WDWEB)return WDWEB[k];
  const vars=[...new Set([w,w.replace(/ه$/,'ة'),w.replace(/ة$/,'ه'),w.replace(/ي$/,'ى'),'ال'+w])].map(encodeURIComponent).join('|');
  const hit=async host=>{const j=await wiki('action=query&redirects=1&titles='+vars,4500,host);return Object.values((j.query||{}).pages||{}).some(pg=>!('missing' in pg)&&!('invalid' in pg))};
  const r=await anyTrue([hit('ar.wiktionary.org').then(v=>v||Promise.reject()),hit('ar.wikipedia.org').then(v=>v||Promise.reject()),hit('arz.wikipedia.org').then(v=>v||Promise.reject())]);
  const ok=r===true?true:r===false?false:null;if(ok!==null)WDWEB[k]=ok;return ok}
async function wdCheck(){if(WD.busy)return;const g=WD.cur.slice(0,WD.n);if(g.some(x=>!x))return;
  /* نفس الكلمة متتكتبش مرتين في نفس الجولة (منك أو من خصمك) */
  {const k=g.map(wdEq).join('');if(WD.rows.some(x=>x.g.map(wdEq).join('')===k)){const row=$('#wdr'+WD.rows.length);if(row){row.classList.remove('shk');void row.offsetWidth;row.classList.add('shk')}return toast('🔁 «'+g.join('')+'» اتكتبت قبل كده في الجولة دي، جرّب كلمة تانية')}}WD.busy=1;const row=$('#wdr'+WD.rows.length);if(row)row.classList.add('chk');
  const ok=await wdReal(g);if(!WD)return;WD.busy=0;if(row)row.classList.remove('chk');
  if(ok===false){if(row){row.classList.remove('shk');void row.offsetWidth;row.classList.add('shk')}return toast('🤔 «'+g.join('')+'» مش كلمة معروفة، جرّب كلمة حقيقية')}
  /* مش لاقيينها في القاموس ومقدرناش نتأكد منها من النت (مثلًا من غير نت): مبنقبلهاش، عشان أي حروف ملهاش معنى متعدّيش */
  if(ok!==true){if(row){row.classList.remove('shk');void row.offsetWidth;row.classList.add('shk')}return toast('🤔 «'+g.join('')+'» مش في القاموس'+(navigator.onLine===false?' ومفيش نت نتأكد منها':'')+'، جرّب كلمة حقيقية معروفة')}
  wdSubmit()}
function wdSubmit(){const g=WD.cur.slice(0,WD.n),r=wdEval(g,WD.ans),who=WD.duel?WD.turn:0;if(WD.duel&&WDD&&WDD.online&&!WD.remote&&who===WDD.meI)gxSend({t:'wdg',g,de:tnow()+WDTT});WD.rows.push({g,r,p:who});WD.cur=Array(WD.n).fill('');WD.pos=0;WD.just=WD.rows.length-1;
  g.forEach((x,i)=>{const o={g:3,y:2,r:1}[r[i]];[x].concat({'ه':['ة'],'ة':['ه'],'ي':['ى'],'ى':['ي']}[x]||[]).forEach(k=>{const cur={g:3,y:2,r:1}[WD.keys[k]]||0;if(o>cur&&!(o===1&&WD.ans.map(wdEq).includes(wdEq(k))))WD.keys[k]=r[i]})});
  const win=r.every(x=>x==='g'),out=WD.rows.filter(x=>!x.h).length>=WD.max;WD.tn=(WD.tn||0)+1;WD.tdl=Date.now()+WDTT;if(win||out)WD.doneAt=Date.now();
  if(WD.duel&&WDD){if(win||out){WD.done=true;WD.win=win;WD.rw=win?who:-1;if(win)WDD.sc[who]++;const need=Math.floor(WDD.R/2)+1;WDD.over=WDD.rnd>=WDD.R||WDD.sc.some(x=>x>=need);if(WDD.over){markPlayed();wdDuelAward()}}else{WD.turn=1-who;wdDrDrop();setTimeout(()=>{if(!WDD||!WD||!WD.duel)return;toast(WDD.online&&WD.turn===WDD.meI?'🔁 الدور عليك':'🔁 الدور على '+WDD.pl[WD.turn].name)},WD.n*260+150)}}
  else if(win||out){WD.done=true;WD.win=win;markPlayed();P.st=P.st||{};
    if(win){WD.prize=[120,90,70,50,35,25,20][WD.rows.length-1]||20;addCoins(WD.prize);P.xp+=30+(7-WD.rows.length)*10;bump('wdWins');P.st.wdStreak=(P.st.wdStreak||0)+1;maxSt('wdBest',P.st.wdStreak)}
    else P.st.wdStreak=0;save();drawMe();checkAch()}
  wdDraw();WD.just=-1;if(WD.done)wiLoad(WD.w,WD.c,'#wdinfo');
  if(WD.done&&win)setTimeout(()=>{const gr=$('.wdgrid');if(gr)burst(gr,60,{r:200});okFX($('#wdr'+(WD.rows.length-1)))},WD.n*260+300)}
function wdHelp(k){if(!WD||WD.done||!WDH[k])return;const cost=WDH[k][3];if(k==='more'&&WD.more)return;
  if(P.coins<cost)return toast(`محتاج ${cost} عملة`);
  if(k==='rev'){const miss=WD.ans.map((a,i)=>i).filter(i=>!WD.rev[i]&&!WD.rows.some(r=>r.r[i]==='g'));if(!miss.length)return toast('كل الحروف ظاهرة خلاص');const i=rnd(miss);WD.rev[i]=WD.ans[i];if(WD.cur.length===WD.n&&!WD.cur[i])WD.cur[i]=WD.ans[i];WD.keys[WD.ans[i]]=WD.keys[WD.ans[i]]==='g'?'g':(WD.keys[WD.ans[i]]||'y')}
  if(k==='kill'){const AE=WD.ans.map(wdEq);const pool=WDK.flat().filter(x=>!AE.includes(wdEq(x))&&!WD.keys[x]);if(!pool.length)return toast('مفيش حروف غلط تانية');shuffle(pool).slice(0,6).forEach(x=>WD.keys[x]='r')}
  if(k==='more'){WD.max=7;WD.more=true}
  P.coins-=cost;bump('wdHelps');save();drawMe();toast(`${WDH[k][0]} ${WDH[k][1]} (−${cost} عملة)`);wdDraw()}
/* ضغطة الزرار: من غير أنيميشن تقيل، وفقاعة الحرف عنصر واحد بيتعاد استخدامه (أسرع بكتير في الكتابة السريعة) */
/* زراير آخر الجولة متشتغلش في أول 0.8 ثانية، عشان محدش يدوسها بالغلط وهو لسه بيكتب */
const wdJust=()=>!!(WD&&WD.doneAt&&Date.now()-WD.doneAt<800);
let WDPV=null,WDPVT=0,WDPU=0;const WDPD=new Map();
/* الضغطة في الفراغ بين الزراير أو على الطرف بتروح لأقرب زرار */
const wdKbKey=(t,x,y)=>{const kb=t&&t.closest&&t.closest('.wdbot .wdkb');return kb?gkKeyAt(kb,x,y,'.wdk'):null};
document.addEventListener('pointerdown',e=>{const k=(e.target.closest&&e.target.closest('.wdk'))||wdKbKey(e.target,e.clientX,e.clientY);if(!k)return;WDPD.set(e.pointerId,k);try{navigator.vibrate&&navigator.vibrate(5)}catch(x){}
  if(k.dataset.arg&&k.dataset.arg.length===1){const r=k.getBoundingClientRect();if(!WDPV){WDPV=document.createElement('div');WDPV.className='wdpv';document.body.appendChild(WDPV)}
    WDPV.textContent=k.dataset.arg;WDPV.style.left=(r.left+r.width/2)+'px';WDPV.style.top=r.top+'px';WDPV.hidden=false;clearTimeout(WDPVT);WDPVT=setTimeout(()=>{WDPV.hidden=true},260)}},{passive:true});
/* كيبورد حزّر فزّر: الحرف بيتكتب أول ما صباعك يترفع من على الزرار، من غير ما نستنى الـclick (اللي بيضيع في الكتابة السريعة) */
document.addEventListener('pointerup',e=>{const k=WDPD.get(e.pointerId);WDPD.delete(e.pointerId);if(!k||WDLPS||!k.isConnected||!k.closest('.wdbot')||k.dataset.act!=='wdkey')return;
  /* لو الصباع اتزحلق لزرار جنبه بيتكتب اللي اترفع عليه، ومفيش ضغطة بتضيع */
  const u=wdKbKey(k,e.clientX,e.clientY)||k;WDPU=Date.now();ghostArm(e.clientX,e.clientY);A.wdkey(u.dataset.arg)},true);
document.addEventListener('pointercancel',e=>{const k=WDPD.get(e.pointerId);WDPD.delete(e.pointerId);if(k&&!WDLPS&&k.isConnected&&k.closest('.wdbot')&&k.dataset.act==='wdkey'&&k.dataset.arg!=='ok'){WDPU=Date.now();A.wdkey(k.dataset.arg)}},true);
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('.wdbot .wdk[data-act=wdkey]');if(k&&Date.now()-WDPU<700){e.stopPropagation();e.preventDefault()}},true);
/* الكليك الشبح: بعد «إدخال» الشاشة بتتغيّر فورًا، والكليك اللي الموبايل بيبعته بعدها بيقع على الزرار الجديد اللي في نفس المكان
   (الجولة الجاية / مبارزة تانية / العب لوحدك) فيتداس لوحده. بنلغي أي كليك في نفس المكان بعد الكتابة بلحظة */
let GHT=0,GHX=0,GHY=0;function ghostArm(x,y){GHT=Date.now();GHX=x;GHY=y}
document.addEventListener('click',e=>{if(Date.now()-GHT<700&&Math.hypot(e.clientX-GHX,e.clientY-GHY)<48&&!(e.target.closest&&e.target.closest('.wdk,#gkb'))){e.stopPropagation();e.preventDefault()}},true);
/* ضغطة مطوّلة زي كيبورد الموبايل: دوس وسيب صباعك → يطلع الحرف الأول، أو اسحب على الحرف اللي عايزه وسيب */
let WDLPT=0,WDLPX=0,WDLPK='',WDLPS=null;
function wdLpSel(x){if(!WDLPS)return;let best=WDLPS.sel,bd=1e9;WDLPS.btns.forEach((b,i)=>{const r=b.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-x);if(d<bd){bd=d;best=i}});if(best!==WDLPS.sel){WDLPS.sel=best;try{navigator.vibrate&&navigator.vibrate(4)}catch(e){}}WDLPS.btns.forEach((b,i)=>b.classList.toggle('on',i===best))}
function wdLpClose(){clearTimeout(WDLPT);if(WDLPS){WDLPS.pp.remove();WDLPS.k.classList.remove('lpon');WDLPS=null}document.querySelectorAll('.wdlpop').forEach(x=>x.remove())}
document.addEventListener('pointerdown',e=>{const k=e.target.closest&&e.target.closest('.wdk.lp');wdLpClose();if(!k)return;const x0=e.clientX;
  WDLPT=setTimeout(()=>{const ops=WDLP[k.dataset.arg];if(!ops)return;WDLPX=Date.now();WDLPK=k.dataset.arg;const r=k.getBoundingClientRect(),pp=document.createElement('div');pp.className='wdlpop';
    pp.innerHTML=ops.map((o,i)=>`<b data-o="${o}" class="${i?'':'on'}">${o}</b>`).join('');document.body.appendChild(pp);/* زي كيبورد الموبايل: أول اختيار (أ) بيطلع فوق صباعك بالظبط وهو المختار، مش اللي في النص */const w=pp.offsetWidth,f0=pp.children[0],fc=f0?f0.offsetLeft+f0.offsetWidth/2:w/2;pp.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-fc))+'px';pp.style.top=(r.top-pp.offsetHeight-6)+'px';
    WDLPS={pp,k,btns:[...pp.children],sel:0};k.classList.add('lpon');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}},330)},{passive:true});
document.addEventListener('pointermove',e=>{if(WDLPS)wdLpSel(e.clientX)},{passive:true});
document.addEventListener('pointerup',e=>{clearTimeout(WDLPT);if(!WDLPS)return;const o=WDLPS.btns[WDLPS.sel].dataset.o,g=WDLPS.k.closest('#gkb');wdLpClose();WDLPX=Date.now();g?gkType(o):wdType(o)},{passive:true});
document.addEventListener('pointercancel',()=>wdLpClose(),{passive:true});
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.wdkb'))e.preventDefault()});
Object.assign(A,{nbappeal:a=>{const i=a.indexOf('|'),c=a.slice(0,i),w=a.slice(i+1);nbAppeal(c,w)},nbtab:t=>{NBT=t;notebook()},nbinfo:k=>nbInfo(k),wdpos:i=>wdSetPos(i),wddpos:i=>{if(!wdDrOn())return;wdDrGet();WD.drp=Math.max(0,Math.min(WD.n-1,+i||0));wdDrDraw()},wordle:()=>wordle(),wdkey:k=>{if(k===WDLPK&&Date.now()-WDLPX<700){WDLPK='';return}WDLPK='';wdType(k)},wdrdy:()=>{if(!WDD||wdJust())return;WDD.rdy=WDD.rnd;try{netSend({t:'wdrdy'})}catch(e){}toast('✓ بلّغنا صاحبك إنك جاهز')},wdnext:()=>{if(wdJust())return;WD&&WD.duel&&WDD&&!WDD.over?wdDuelRound():wdNew()},wdduel:()=>wdDuelOpen(),wdonl:()=>friendPick('wd'),wdagain:()=>{if(!wdJust())wdDuelStart(!!(WDD&&WDD.online))},wdsolo:()=>{if(!wdJust())wordle()},lochub:()=>locHub(),locmix:()=>{P.set.mixLoc=true;if(P.locals.length<2)P.locals=[P.name,'لاعب 2'];save();setup('mix')},locgx:()=>{P.set.gxm='local';save();gx()},mixloc:v=>{syncLoc();P.set.mixLoc=v==='1';if(P.set.mixLoc&&P.locals.length<2)P.locals=[P.name,'لاعب 2'];save();keep(()=>setup('mix'))},wdhelp:k=>wdHelp(k),wdhint:()=>wdHint()});


/* ====== شروحات إضافية + شروحات بأكتر من طريقة لعب (سويتش فوق الشرح) ====== */
const TXU=h=>()=>mkx.ui(h),TXC=a=>()=>mkx.chips(a),TXL=a=>()=>mkx.list(a),TXS=t=>()=>mkx.sw(t),TXB=(p,t)=>()=>mkx.bar(p,t);
const TXTRY=(c,l,ph)=>()=>`<div class="mock"><div class="row" style="flex-wrap:nowrap"><input class="tryin" data-cat="${c}" data-l="${l}" placeholder="${ph}" style="flex:1"></div><div class="tryout small" style="margin-top:6px"></div></div>`;
const TXSCORE=()=>mkx.ui(`<div class="txrow"><span class="txs ok">سمكة · فريدة <b>10</b></span><span class="txs mid">سبانخ · مكررة <b>5</b></span><span class="txs no">ستارة · غلط <b>0</b></span></div>`);
const TXWHEEL=()=>mkx.ui(`<div class="txwh"><i></i><b>ق</b></div>`);
const TXGRID=(n,marks)=>()=>mkx.ui(`<div class="tgx" style="grid-template-columns:repeat(${n},${n>3?46:58}px)">${[...Array(n*n)].map((_,i)=>{const m=(marks||{})[i];return`<span class="tgc ${m?'own':''}">${m==='x'?'<i class="tx">✕</i>':m==='o'?'<i class="to">◯</i>':m==='a'?'<i class="tst a">🦊</i>':m==='b'?'<i class="tst b">🐼</i>':'<b>'+LETTERS[(i*5+3)%25]+'</b>'}</span>`}).join('')}</div>`);
const TX={
 basics:{more:[
  ['حساب النقط','الإجابة الصح اللي محدش كتبها غيرك = 10، الصح المكررة = 5، والغلط أو الفاضية = 0.',TXSCORE],
  ['جرّب التصحيح','اكتب حيوان بحرف «ق» حتى لو بإملاء غلط، زي «قطه» أو «قرد».',TXTRY('animal','ق','حيوان بحرف ق…')],
  ['كروت القوة','في أي جولة تحت الخانات فيه كروت قوة: تجميد الوقت، وقت زيادة، كشف إجابة، دبل النقط، وتبديل الحرف. بتتشترى من المتجر أو تكسبها.',TXC(['❄️ تجميد','⏰ +20 ث','👁 كشف','✖️2 دبل','🔄 تبديل'])],
  ['الإجابة بالصوت','لو مفعّلة من الإعدادات: دوس على 🎤 وخليك ضاغط وإنت بتقول الكلمة، وسيبه لما تخلص.',TXS('🎤 الإجابة بالصوت')]]},
 solo:{vars:[
  {n:'🎡 العجلة بتختار',steps:[
   ['العجلة','العجلة بتلف وتختار حرف عشوائي، والمؤشر بيتكتك على الحروف وهي بتهدى. تقدر تضغط على العجلة توقفها لو مستعجل.',TXWHEEL],
   ['الحرف بيطير','الحرف اللي وقفت عليه بيطير لفوق في ورقة اللعب، وتبدأ تكتب على طول.',TXC(['🎡','←','ق'])],
   ['الخانات','اختار الخانات بنفسك، أو مجموعة جاهزة، أو عشوائي من 3 لـ15 خانة.',TXC(['كلاسيكية','ماركات','أكل','عشوائي 7'])],
   ['الوقت','من 20 ثانية لـ5 دقايق، أو «تلقائي» حسب عدد الخانات، والوقت المقترح عليه ★.',TXB(65,'⏱ 45 ثانية')],
   ['من غير وقت','لو بتكتب ببطء اقفل العداد، والجولة بتخلص لما تدوس Stop.',TXS('⏱ من غير وقت')],
   ['أحسن نتيجة','أعلى نقط عملتها بتتسجل، وكل مرة تحاول تكسرها.',TXC(['🏆 أحسن نتيجة: 120'])]]},
  {n:'✋ تختار الحرف بنفسك',steps:[
   ['شغّلها','من إعدادات «مع نفسك» اختار «الحرف ← أختاره بنفسي».',TXC(['🎡 العجلة','✋ أختاره بنفسي'])],
   ['اختار الحرف','قبل كل جولة بتظهرلك كل الحروف، والحروف اللي لعبتها قبل كده بتبقى مقفولة.',TXC(['ا','ب','ت','~ث~','ج','ح'])],
   ['أو لف العجلة','لو محتار اضغط «🎡 لف العجلة بدل كده».',TXC(['🎡 لف العجلة'])],
   ['تدرّب على حرف صعب','الطريقة دي ممتازة لو عايز تتمرن على حرف معين بتتلخبط فيه.',TXTRY('country','ص','بلد بحرف ص…')]]}]},
 bots:{more:[
  ['تقدمهم وإنت بتلعب','فوق الورقة بتشوف كل منافس من الكمبيوتر حل كام خانة.',TXB(70,'🤖 سارة: 5 من 7')],
  ['الكمبيوتر بيقفل عليك','لو الكمبيوتر خلّص قبلك ممكن يدوس Stop ويقفل الجولة، فخلي بالك.',TXC(['🛑 Stop!'])],
  ['من غير وقت','لو شغّلت «من غير وقت» الكمبيوتر بيستناك لحد ما إنت تدوس Stop.',TXS('⏱ من غير وقت')],
  ['دماغ تانية','قاعدة اختيارية: لو إنت والكمبيوتر كتبتوا نفس الإجابة الاتنين ياخدوا صفر.',TXS('🧠 دماغ تانية')],
  ['الاعتراض','في التصحيح لو إجابتك اترفضت اضغط «✋ اعتراض»: ضد الكمبيوتر أو الرفقاء بتتحسبلك على طول، وضد صاحبك هو اللي يوافق (ولو مردش في 8 ثواني بتتحسبلك)، وفي الحالتين الكلمة بتتبعت للمراجع الآلي عشان تتضاف للقاموس.',TXC(['✋ اعتراض'])]]},
 local:{more:[
  ['الحرف مستخبي','كل لاعب بيشوف الحرف في دوره بس، فمحدش يعرف إجابات التاني.',TXC(['🙈 دور أحمد','اضغط لما تبقى جاهز'])],
  ['قبول ورفض','في التصحيح تقدروا تقلبوا حكم اللعبة بزرار «قبول» أو «رفض» لو اتفقتوا.',TXC(['✓ قبول','✕ رفض'])],
  ['دماغ تانية','لو شغّلتوها: أي إجابة مكررة بين اتنين بتاخد صفر.',TXS('🧠 دماغ تانية')],
  ['من غير وقت','كل لاعب يخلّص براحته ويدوس Stop.',TXS('⏱ من غير وقت')]]},
 teams:{vars:[
  {n:'🧩 حرف واحد والخانات بتتقسم',steps:[
   ['الفرق','4 لاعبين على موبايل واحد: الفريق الأحمر والفريق الأزرق.',TXC(['🔴 أحمد + منى','🔵 كريم + سلمى'])],
   ['تقسيم الخانات','كل جولة بحرف واحد، والخانات بتتقسم بين لاعبين الفريق: كل واحد بياخد نصها.',TXL(['أحمد: حيوان، بلد، أكلة','منى: اسم ولد، نبات، جماد'])],
   ['الدور','كل لاعب بيلعب دوره على خاناته بس والحرف مستخبي عن الباقيين.',TXC(['دور منى','🙈'])],
   ['المجموع','نقط الفريق = مجموع نقط لاعبينه، والفريق الأعلى يكسب.',TXB(60,'🔴 85 · 🔵 70')]]},
  {n:'🔤 حرفين: كل لاعب وخصمه نفس الحرف',steps:[
   ['الفكرة','كل جولة فيها حرفين، وكل لاعب بيتقابل مع لاعب من الفريق التاني على نفس الحرف.',TXC(['أحمد ⇄ كريم: «س»','منى ⇄ سلمى: «م»'])],
   ['كل الخانات','هنا كل لاعب بيحل كل الخانات بحرفه.',TXL(['حيوان بحرف س','بلد بحرف س','…'])],
   ['المنافسة','الإجابة المكررة بين اتنين على نفس الحرف بتاخد 5 بس، فحاول تفكر بشكل مختلف.',TXSCORE],
   ['المجموع','في الآخر مجموع الفريق هو اللي بيكسب.',TXB(55,'🔴 120 · 🔵 95')]]}]},
 online:{vars:[
  {n:'🎮 كلاسيك ودماغ تانية',steps:[
   ['الغرفة','اعمل غرفة وابعت كودها، أو ادخل غرفة صاحبك بكوده، لحد 8 لاعبين.',TXC(['🏠 اعمل غرفة','🔑 ادخل بكود'])],
   ['المضيف','المضيف بيختار الخانات والوقت وعدد الجولات ونوع اللعب، والباقيين بيشوفوه.',TXC(['🎮 كلاسيك','🧠 دماغ تانية'])],
   ['التصويت','أي حد يقدر يطلب تصويت على إجابة مش في القاموس، وكل واحد بيصوّت من موبايله.',TXC(['🗳 صوّتوا','👍 3','👎 1'])],
   ['دماغ تانية','نفس الكلاسيك، بس الإجابة اللي اتنين كتبوها بتاخد صفر.',TXS('🧠 دماغ تانية')]]},
  {n:'⚡ سرعة وعشوائي',steps:[
   ['السرعة','10 أسئلة، كل سؤال خانة وحرف، وأول واحد يجاوب صح ياخد النقطة.',TXC(['حيوان بحرف ف','⚡ الأسرع'])],
   ['العشوائي السريع','كل سؤال خانة وحرف عشوائيين خالص.',TXC(['🔀 مدينة بحرف ر'])],
   ['لو غلطت','تقدر تحاول تاني لحد ما حد يجاوب صح أو الوقت يخلص.',TXC(['✕ جرّب تاني'])]]},
  {n:'🔗 السلسلة',steps:[
   ['البداية','الكل بيبدأ بنفس الحرف، وكل واحد بيعمل سلسلته لوحده.',TXC(['سمك ← كرسي ← يوسف'])],
   ['الأطول يكسب','مش الأسرع: اللي سلسلته أطول في الآخر هو الكسبان، وكل واحد عنده 3 أرواح.',TXB(70,'🔗 أطول سلسلة')]]},
  {n:'🆘 أنقذه',steps:[
   ['السباق','أول واحد يجاوب 6 إجابات صح بينقذ نفسه.',TXB(50,'🟢🟢🟢⚪⚪⚪')],
   ['الخطر بيقرب','كل إجابة صح من صاحبك بتقرّب الخطر منك.',TXC(['🦈','🔥','🌋'])]]},
  {n:'🔥 صفّها',steps:[
   ['لاعبين بس','إكس أو أو بينجو أونلاين بين لاعبين، كل واحد من موبايله.',TXGRID(3,{0:'x',4:'o'})],
   ['الدور','كل واحد بدوره يختار مربع ويجاوب، والتاني بيتفرج وهو بيكتب.',TXC(['👆 دورك','🤔 بيجاوب…'])]]}]},
 friends:{more:[
  ['التحدي','من قايمة صحابك دوس «⚔ تحدي» واختار اللعبة، ولو مش فاتح بيوصله إشعار.',TXC(['⚔ تحدي','🔥 صفّها','🔗 سلسلة'])],
  ['تاريخكم','بتشوف كام مرة كسبت وخسرت قدام كل صاحب.',TXC(['✓ 5','✕ 3'])]]},
 mix:{more:[
  ['حرف لكل خانة','جنب كل خانة الحرف بتاعها، ومفيش حرفين زي بعض في نفس الجولة.',TXL(['حيوان: ق','بلد: م','أكلة: ب'])],
  ['ضد مين','لوحدك، أو ضد الكمبيوتر بعدد منافسين، أو أونلاين.',()=>mkx.opts()],
  ['الاعتراض','لو اترفضت إجابة في التصحيح اضغط «✋ اعتراض».',TXC(['✋ اعتراض'])]]},
 train:{more:[
  ['💡 الإجابة النموذجية','جنب كل خانة زرار 💡 بيوريك إجابة، ولو عايز غيرها اضغط تاني.',TXC(['💡','قرد','💡','قطة'])],
  ['دفترك','كل إجابة شفتها بتتحفظ في 📒 دفتر كلماتي عشان تراجعها بالكروت.',TXC(['📒 دفتر كلماتي','🗂 راجع'])]]},
 journey:{more:[
  ['النجوم','40% من النقط = ⭐، و60% = ⭐⭐، و80% = ⭐⭐⭐، ولازم نجمة عشان تفتح اللي بعدها.',TXB(80,'⭐⭐⭐')],
  ['الزعيم','آخر مدينة في كل منطقة فيها زعيم أسطوري لازم تكسبه في جولتين، وإجاباته مستخبية.',TXC(['👑 زعيم الصعيد'])],
  ['القفل','لو خسرت مرحلة أو خرجت من نصها الرحلة بتقفل 20 دقيقة.',TXC(['🔒 20:00'])]]},
 rescue:{vars:[
  {n:SOLOSVG+' لوحدك',steps:[
   ['الخطر','شخص في خطر، و22 نوع خطر بيتغيروا كل مرة.',TXC(['🦈','🔥','🌋','🌊'])],
   ['الأسئلة','كل سؤال خانة وحرف و20 ثانية، أو من غير وقت.',TXTRY('fruit','ت','فاكهة بحرف ت…')],
   ['أنقذته','6 إجابات صح = أنقذته (+50 عملة)، و5 غلطات = ملحقتوش.',TXB(66,'🟢🟢🟢🟢⚪⚪')],
   ['الاعتراض','لو اتحسبت غلط يظهرلك شريط «✋ اعتراض» لمدة 5 ثواني.',TXC(['✋ اعتراض','كمّل ›'])]]},
  {n:'🤖 ضد الكمبيوتر',steps:[
   ['السباق','إنت والكمبيوتر على نفس الأسئلة، وأول واحد يوصل 6 صح بينقذ نفسه.',TXB(50,'إنت 🟢🟢🟢 · 🤖 🟢🟢')],
   ['المستوى','5 مستويات من مبتدئ لأسطوري.',TXC(['مبتدئ','سهل','متوسط','صعب','أسطوري'])]]},
  {n:'👥 مع صاحبك أونلاين',steps:[
   ['الدعوة','من «صاحبك أونلاين» اختار صاحبك وهيوصله دعوة.',TXC(['👥 اختار صاحبك'])],
   ['السباق','أول واحد يجاوب 6 صح يكسب، وكل إجابة منك بتقرّب الخطر من صاحبك.',TXB(60,'🆘 سباق')]]}]},
 chain:{vars:[
  {n:SOLOSVG+' لوحدك',steps:[
   ['الفكرة','كل كلمة لازم تبدأ بآخر حرف من الكلمة اللي قبلها، والخانة بتتغير كل مرة.',TXC(['سمك','←','كرسي','←','يوسف'])],
   ['الأرواح','عندك 3 أرواح و15 ثانية لكل كلمة، أو من غير وقت.',TXC(['❤️❤️❤️','⏱ 15'])],
   ['النقط','كل ما السلسلة تطول النقط بتزيد، وأطول سلسلة ليك بتتسجل.',TXB(80,'🔗 12')],
   ['حرف جديد','لو الحرف صعب تقدر تبدّله بكارت 🔄.',TXC(['🔄 حرف جديد'])]]},
  {n:'🤖 ضد الكمبيوتر',steps:[
   ['السباق','إنت والكمبيوتر كل واحد بسلسلته، واللي سلسلته أطول يكسب، مش الأسرع.',TXB(60,'إنت 8 · 🤖 6')],
   ['المستوى','كل ما المستوى يعلى الكمبيوتر بيعمل سلسلة أطول.',TXC(['سهل','متوسط','أسطوري'])]]},
  {n:'👥 أونلاين',steps:[
   ['نفس الحرف','الكل بيبدأ بنفس الحرف، وكل واحد بيعمل سلسلته.',TXC(['حرف البداية: م'])],
   ['النتيجة','في الآخر بتشوفوا سلاسلكم جنب بعض، والأطول يكسب.',TXB(70,'🏆 الأطول')]]}]},
 lightning:{vars:[
  {n:SOLOSVG+' لوحدك',steps:[
   ['دقيقة واحدة','حرف واحد، والخانات بتنزل ورا بعض لمدة دقيقة.',TXB(90,'⏱ 60 ثانية')],
   ['المضاعف','أقل من 4 ثواني = ×3، أقل من 8 = ×2، غير كده ×1.',TXC(['⚡×3','×2','×1'])],
   ['عدّي','أي خانة صعبة تقدر تعدّيها من غير خسارة.',TXC(['⏭ اللي بعده'])]]},
  {n:'🤖 ضد الكمبيوتر',steps:[
   ['المقارنة','بتلعب الدقيقة ونقطك بتتقارن بنقط الكمبيوتر في الآخر.',TXB(55,'إنت 140 · 🤖 120')],
   ['المستوى','الكمبيوتر الأسطوري سريع جدًا.',TXC(['مبتدئ','…','أسطوري'])]]}]},
 mil:{more:[
  ['💡 تلميح','بيوريك أول حرف من إجابة صح.',TXC(['💡 تلميح'])],
  ['✂️ حذف','بيشيل الحروف أو الاحتمالات الغلط ويسهّل السؤال.',TXC(['✂️ حذف'])],
  ['👥 الجمهور','الجمهور بيقترح إجابات، وغالبًا واحدة منهم صح.',TXC(['👥 الجمهور'])],
  ['🔄 بدّل','بيبدّل السؤال بسؤال تاني من نفس الصعوبة.',TXC(['🔄 بدّل'])],
  ['🏳 انسحب','في أي وقت تقدر تنسحب وتاخد فلوس آخر درجة، لكن لو غلطت بتخرج من غير حاجة.',TXC(['🏳 انسحب وخد 1000'])]]},
 daily:{more:[
  ['💡 معلومة اليوم','سؤال صعب في المعلومات العامة، ولو مش عارفه بيقولك الإجابة.',TXC(['💡 معلومة اليوم'])]]},
 missions:{more:[['المهمة','كل مهمة فيها زرار «العب» يوديك للعبة بتاعتها على طول.',TXB(66,'🎯 2 من 3')]]},
 levels:{more:[['الهدايا','عملات كل مستوى، ومفاتيح كل 3، وكروت كل 5، وصندوق وأفاتار حصري كل 10.',TXC(['🪙','🔑','💪','🎁'])]]},
 cages:{more:[['فتح القفص','اختار الحيوان وادفع المفاتيح، والمفتاح بيدخل القفل ويلف والحيوان بيخرج.',TXC(['🔑 ×3','🔓'])]]},
 shop:{more:[['🧞 الجني','اختار خانة وحرف ويقولك الكلمات اللي يعرفها، أو اسأل المساعد «حيوان بحرف ق».',TXC(['🧞 حيوان بحرف ق'])]]},
 settings:{more:[['🔠 حجم الخط','3 أحجام: عادي وكبير وكبير جدًا.',TXC(['A','A+','A++'])],['🧸 نظام الصغيرين','خانات أسهل، خط أكبر، ووقت أطول بنص المدة.',TXS('🧸 نظام الصغيرين')]]},
 gx:{vars:[
  {n:'❌⭕ إكس أو 3×3',steps:[
   ['اللوحة','9 مربعات، كل مربع فيه خانة وحرف مختلف.',TXGRID(3)],
   ['اختار وجاوب','في دورك اضغط المربع اللي عايزه واكتب كلمة. جرّب: أكلة بحرف «ب».',TXTRY('food','ب','أكلة بحرف ب…')],
   ['X وO','اللي بيبدأ بيتحدد بالصدفة. إجابتك الصح بترسم علامتك في المربع، والكلمة بتتكتب تحتها.',TXGRID(3,{0:'x',4:'o',8:'x'})],
   ['الغلط والاعتراض','لو غلط تقدر تعترض، ولو غلط فعلًا المربع بيفضل فاضي بنفس سؤاله، وعليه ✕ صغيرة، والدور بيروح للتاني.',TXC(['✋ اعتراض','✕ محاولة'])],
   ['صفّها!','أول واحد يعمل 3 ورا بعض (صف أو عمود أو قطري) يكسب، ولو اللوحة اتملت يبقى تعادل.',TXGRID(3,{0:'x',4:'x',8:'x',2:'o',5:'o'})]]},
  {n:'🎯 بينجو 4×4',steps:[
   ['اللوحة','16 مربع، كل مربع بخانة وحرف مختلف.',TXGRID(4)],
   ['الختم','إجابتك الصح بتختم المربع بالأفاتار بتاعك.',TXGRID(4,{0:'a',5:'b',10:'a'})],
   ['4 ورا بعض','أول واحد يعمل 4 ورا بعض يكسب. لو مفيش خط ممكن يكمل، بتكمّلوا لحد ما اللوحة تتملى أو تتفقوا على تعادل من زرار «تعادل».',TXGRID(4,{0:'a',5:'a',10:'a',15:'a',3:'b',6:'b'})]]},
  {n:'⚙️ الاختيارات',steps:[
   ['ضد مين','🤖 الكمبيوتر بـ5 مستويات، 📱 صاحبك جنبك على نفس الموبايل (بتكتب اسمه)، أو 🌐 صاحبك أونلاين.',TXC(['🤖 الكمبيوتر','📱 صاحبك جنبك','🌐 أونلاين'])],
   ['صعوبة الأسئلة','من مبتدئ لأسطوري في كل الحالات، حتى مع صاحبك. الأسطوري كل مربع ليه إجابة أو اتنين بس.',TXC(['مبتدئ','سهل','متوسط','صعب','🔥 أسطوري'])],
   ['الوقت','10 أو 20 أو 30 ثانية لكل إجابة، أو من غير وقت، وحوالين صورتك دايرة بتخلص مع وقتك.',TXC(['10 ث','20 ث','30 ث','من غير وقت'])]]}]},
 wd:{more:[
  ['الكيبورد','زي كيبورد الموبايل بالظبط. اضغط مطولًا على «ا» عشان أ إ آ، وعلى «ي» أو «ى» عشان ئ.',TXC(['ا ← أ إ آ','ى ← ئ'])],
  ['عدّل أي حرف','اضغط على أي مربع في السطر اللي بتكتبه وهيتعلم عليه، واكتب الحرف الجديد مكانه على طول من غير ما تمسح الباقي.',TXC(['👆 دوس على المربع','✍️ اكتب الجديد'])],
  ['✏️ المسودة','في المبارزة الأونلاين، وإنت مستني خصمك اكتب براحتك في المسودة اللي فوق الكيبورد. خصمك مش بيشوفها، وأول ما دورك ييجي بتنزل في صفك لوحدها.',TXC(['✏️ رص حروفك','⏳ دور خصمك','✅ نزلت لوحدها'])],
  ['معلومة عن الكلمة','بعد ما تخلّص بيظهرلك كارت فيه معلومة عن الكلمة من مصادر المعرفة، عشان تعرف الكلمات الغريبة.',TXC(['💡 تعرف إيه عن «الخبر»؟'])],
  ['🔍 اكشف حرف','بيحط حرف صح في مكانه في السطر اللي بتكتبه (250 عملة).',TXC(['🔍 250'])],
  ['🧹 امسح 6 حروف','بيلوّن 6 حروف مش في الكلمة بالأحمر في الكيبورد (150 عملة).',TXC(['🧹 150'])],
  ['➕ محاولة زيادة','سطر سابع لمرة واحدة في الكلمة (300 عملة).',TXC(['➕ 300'])],
  ['🔥 ورا بعض','كل كلمة تخمّنها بتزوّد عدّاد الكلمات اللي خمنتها ورا بعض، ولو خسرت بيرجع صفر.',TXC(['🔥 5 ورا بعض'])]]}};
const ARENAM={id:'arena',ic:'🏁',n:'معركة السرعة',rules:['10 أسئلة، كل سؤال خانة وحرف، وأول واحد يجاوب صح ياخد النقطة.','لو غلطت تقدر تحاول تاني في نفس السؤال.'],
 vars:[{n:'⚡ معركة السرعة',steps:[['الأسئلة','10 أسئلة، كل سؤال خانة وحرف.',TXC(['حيوان بحرف ف'])],['الأسرع','أول واحد يكتب إجابة صح ياخد النقطة، ولو غلطت جرّب تاني.',TXC(['⚡ +1'])],['المنافسين','من 2 لـ5 لاعبين ضد الكمبيوتر، وبالمستوى اللي تختاره.',TXC(['2','3','4','5'])]]}]};
const UNIQM={id:'uniqhub',ic:'🧠',n:'دماغ تانية',rules:['جيم عادي بخانات وحرف، بس لو اتنين كتبوا نفس الإجابة الاتنين ياخدوا صفر.','الكلمة السرية (لو فتحتها من الإعدادات): كل جولة فيها كلمة سرية في خانة، واللي يكتبها بالظبط ياخد +50.'],vars:[{n:'🧠 دماغ تانية',steps:[['القاعدة','لو اتنين كتبوا نفس الإجابة الاتنين ياخدوا صفر.',TXC(['قطة = قطة → 0'])],['فكّر مختلف','دوّر على إجابات محدش هيفكر فيها.',TXC(['قنفذ 🦔 → 10'])]]},
{n:'🤫 الكلمة السرية',steps:[['شغّلها','من الإعدادات أو إعدادات أي جيم.',TXS('🤫 الكلمة السرية')],['+50','لو كتبت الكلمة السرية بالظبط في خانتها بتاخد 50 نقطة زيادة.',TXC(['🤫 +50'])]]}]};

/* ===== مبارزة حزّر فزّر: دقيقة لكل دور، وتلميح الكمبيوتر البنفسجي ===== */
const WDTT=60000;
/* عداد الدور: لو الوقت خلص الدور بيروح للتاني. صاحب الدور هو اللي بيعلن، والتاني بيستنى 10 ثواني زيادة لو الرسالة ضاعت */
/* وقت الدور واحد عند الاتنين: اللي خلّص دوره بيبعت نهاية الدور الجاي بساعة السيرفر (tnow)، والتاني بيمشي عليها بدل ما يبدأ من لحظة ما الرسالة وصلته */
function wdSyncDl(de){if(!WD||!(+de>0))return;const left=+de-tnow();if(left>-3000&&left<=WDTT+1500)WD.tdl=Date.now()+Math.max(0,left)}
/* صورة المعلومة: بنحمّلها بـ fetch (بالـ Referer العادي) بدل <img> مباشرة، عشان لو ويكيميديا رفضت نعرف ليه من المراقب بدل ما تختفي في صمت */
/* أي صورة معلومة تتحط في الصفحة بأي طريقة بتتحمّل لوحدها. قبل كده نداء التحميل كان متحطوط برّه الدالة غلط، فالصور كانت بتتجاب ومتتعرضش خالص */
try{new MutationObserver(()=>{if(document.querySelector('img.wiimg[data-src]'))wiImgScan()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
function wiImgScan(){document.querySelectorAll('img.wiimg[data-src]').forEach(el=>{const u=el.dataset.src;el.removeAttribute('data-src');
  fetch(u,{mode:'cors'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()}).then(b=>{el.src=URL.createObjectURL(b);el.hidden=false})
  .catch(e=>{el.remove();try{bugSend('🐞 صورة المعلومة','مش راضية تحمّل من '+String(u).split('/')[2]+': '+(e&&e.message||e))}catch(x){}})})}
function wdTurnTimer(){clearInterval(WD.ttm);if(!WD||!WD.duel||WD.done||!WDD)return;if(!WD.tdl)WD.tdl=Date.now()+WDTT;const id=WD.w+'|'+(WDD.rnd||0);
  /* كل عداد بيقفل نفسه هو بس (قبل كده كان بيقفل عداد الجولة الجديدة فالوقت يقف عند 60) */
  const me=WD,h=setInterval(()=>{if(WD!==me||!WD||WD.done||!WD.duel||WD.w+'|'+(WDD&&WDD.rnd||0)!==id){clearInterval(h);return}const left=Math.ceil((WD.tdl-Date.now())/1000),el=$('#wdtm');if(el){el.textContent='⏳ '+Math.max(0,left);el.classList.toggle('low',left<=10)}
    const mine=!WDD.online||WD.turn===WDD.meI;if(left<=0&&mine&&!WD.busy)wdPass();else if(left<=-10&&!mine)wdPass(1)},250);WD.ttm=h}
function wdPass(remote,tn){if(!WD||WD.done||!WD.duel)return;if(tn!=null&&+tn!==(WD.tn||0))return;const who=WD.turn;
  if(WDD.online&&!remote&&who===WDD.meI)gxSend({t:'wdpass',tn:WD.tn||0,de:tnow()+WDTT});/* وقتي خلص وأنا في نص كلمة: حروفي متضيعش، بتتنقل للمسودة */
  if(WDD.online&&who===WDD.meI&&WD.cur.some(x=>x)){WD.dr=WD.cur.slice();const e=WD.dr.findIndex(x=>!x);WD.drp=e<0?WD.pos:e}
  WD.tn=(WD.tn||0)+1;WD.cur=Array(WD.n).fill('');WD.pos=0;WD.turn=1-who;WD.tdl=Date.now()+WDTT;wdDrDrop();
  toast((WDD.online&&who===WDD.meI?'⏰ وقتك خلص':'⏰ وقت '+WDD.pl[who].name+' خلص')+' · '+(WDD.online&&WD.turn===WDD.meI?'دورك دلوقتي':'الدور على '+WDD.pl[WD.turn].name));wdDraw()}
/* التلميح: مقفول في الكلمات اللي من 3 حروف. في الباقي بيتفتح مرة واحدة بس في الجولة بعد 5 محاولات غلط،
   وبيبقى من حق اللاعب اللي مابدأش الجولة بس (تعويض عن ميزة البداية). البداية بتتبدّل كل جولة، فكل واحد ياخده جولة.
   الكمبيوتر بيكتب كلمة حقيقية بنفس عدد الحروف، فيها حرف واحد بس من الكلمة المطلوبة (لونه بنفسجي: موجود بس مكانه مش معروف)،
   والحرف ده لسه محدش اكتشفه، وباقي حروفها مش في الإجابة ومش من الحروف اللي اتكشفت */
const WDHN=5;
const wdHintOk=()=>WD&&WD.duel&&!WD.done&&!WD.hinted&&WD.ans.map(wdEq).some(x=>!['g','y','p'].includes(WD.keys[x]))&&WD.n>3&&WD.rows.filter(x=>!x.h).length>=WDHN&&WD.turn!==WDD.first&&(!WDD.online||WD.turn===WDD.meI);
/* ✏️ المسودة: وإنت مستني خصمك في حزّر فزّر أونلاين بترص حروفك وتفكّر.
   ليها حالة لوحدها (WD.dr) ومبتلمسش صف الخصم (WD.cur) خالص، فلو خصمك كتب أو وقته خلص من غير ما يكتب مفيش حاجة بتتلخبط.
   أول ما دورك ييجي بأي طريقة (wdSubmit أو wdPass) الحروف بتنزل في صفك جاهزة. ومكانها في شريط التلميح فمبتزوّدش طول الشاشة */
const wdDrOn=()=>!!(WD&&WD.duel&&WDD&&WDD.online&&!WD.done&&WD.turn!==WDD.meI);
const wdDrGet=()=>{if(!WD.dr||WD.dr.length!==WD.n){WD.dr=Array(WD.n).fill('');WD.drp=0}return WD.dr};
const wdDrHTML=()=>{const d=wdDrGet();return`<div class="wddr2" id="wddr2" style="--n:${WD.n}"><i>✏️</i>${d.map((x,i)=>`<button type="button" class="${x?'in':''} ${i===(WD.drp||0)?'cur':''}" data-act="wddpos" data-arg="${i}" aria-label="حرف ${i+1} في المسودة">${x}</button>`).join('')}</div>`};
function wdDrDraw(){const e=$('#wddr2');if(e)e.outerHTML=wdDrHTML()}
function wdDrType(k){const d=wdDrGet();let p=WD.drp||0;
  if(k==='ok')return toast(d.some(x=>x)?'✏️ دي مسودة، هتنزل في صفك لوحدها أول ما دورك ييجي':'⏳ استنى دورك، وجرّب حروفك في المسودة');
  if(k==='del'){if(d[p])d[p]='';else{p=Math.max(0,p-1);d[p]=''}WD.drp=p;return wdDrDraw()}
  d[p]=k;if(!d.every(x=>x))for(let i=1;i<=WD.n;i++){const j=(p+i)%WD.n;if(!d[j]){p=j;break}}WD.drp=p;wdDrDraw()}
function wdDrDrop(){if(!WD||!WD.duel||!WDD||!WDD.online||WD.done||WD.turn!==WDD.meI||!WD.dr||!WD.dr.some(x=>x))return;
  WD.cur=WD.dr.slice(0,WD.n);const e=WD.cur.findIndex(x=>!x);WD.pos=e<0?WD.n-1:e;WD.dr=null;WD.drp=0}
const wdHintBtn=()=>`<div class="wdtop"><span id="wdtm" class="wdtm">⏳ ${Math.max(0,Math.ceil(((WD.tdl||Date.now()+WDTT)-Date.now())/1000))}</span>${wdDrOn()?wdDrHTML():WD.n<=3?'<span class="wdhu">🔒 مفيش تلميح في الكلمات القصيرة</span>':WD.hinted?'<span class="wdhu">🟪 تم استخدام التلميح</span>':WD.rows.filter(x=>!x.h).length<WDHN?`<span class="wdhu">🔒 التلميح بعد ${WDHN-WD.rows.filter(x=>!x.h).length} محاولات · لـ${WDD.pl[1-WDD.first].name}</span>`:WD.turn===WDD.first&&!WD.ans.map(wdEq).every(x=>['g','y','p'].includes(WD.keys[x]))?`<span class="wdhu">🟪 التلميح من حق ${WDD.pl[1-WDD.first].name} في دوره</span>`:(WD.ans.map(wdEq).every(x=>['g','y','p'].includes(WD.keys[x]))?'<span class="wdhu">🟪 كل حروف الكلمة باينة، رتّبها</span>':`<button type="button" class="wdhint" data-act="wdhint" ${wdHintOk()?'':'disabled'}>🟪 تلميح الكمبيوتر${WD.n>=6&&WD.ans.map(wdEq).filter((x,i,a)=>a.indexOf(x)===i&&!['g','y','p'].includes(WD.keys[x])).length>=2?' (حرفين)':''}</button>`)}</div>`;
/* كلمة المساعدة: كلمة حقيقية ومعروفة من القاموس (مش أي حروف)، وبتكشف حرف واحد بس من الكلمة لسه محدش لقاه (بنفسجي).
   ممكن يبقى فيها حروف تانية من الكلمة (اتكشفت قبل كده أو لأ)، بس دي بتفضل رمادي من غير ما تكشف حاجة */
/* كلمة التلميح: كلمة حقيقية بنفس عدد الحروف. في الكلمات اللي أقل من 6 حروف بتكشف حرف واحد (بنفسجي)، وفي الـ6 حروف بتكشف حرفين */
let WDHW=null;function wdHintPool(){if(WDHW)return WDHW;WDHW=[];const seen=new Set();for(const c of CATS){const d=c.d;if(!d||!D[d])continue;String(D[d]).split('،').slice(0,150).forEach(t=>{t=t.trim();if(t&&!/\s/.test(t)&&/^[ء-ي]+$/.test(t)&&!seen.has(t)){seen.add(t);WDHW.push(t)}})}return WDHW}
const wdHintN=()=>WD&&WD.n>=6?2:1;
function wdHintWord(){const A=WD.ans.map(wdEq),AS=new Set(A),ak=A.join(''),want=wdHintN();const known=new Set(Object.keys(WD.keys).filter(k=>['g','y','p'].includes(WD.keys[k])).map(wdEq));
  const tried=new Set(Object.keys(WD.keys).map(wdEq)),used=new Set(WD.rows.map(r=>r.g.map(wdEq).join('')));const hid=[...AS].filter(x=>!known.has(x));if(!hid.length)return null;
  let best=[],bs=-1e9;for(const w of wdHintPool()){const g=wdLetters(w);if(g.length!==WD.n)continue;const L=g.map(wdEq),k=L.join('');if(k===ak||used.has(k))continue;
    const hs=[...new Set(L.filter(x=>hid.includes(x)))];if(!hs.length)continue;
    const sc=-Math.abs(Math.min(want,hid.length)-hs.length)*6+L.filter(x=>!AS.has(x)&&!tried.has(x)).length*2-L.filter(x=>AS.has(x)&&!hs.includes(x)).length*.5;
    if(sc>bs){bs=sc;best=[[g,hs]]}else if(sc===bs)best.push([g,hs])}
  if(!best.length)return null;const [g,hs]=rnd(best);return{g,p:hs.slice().sort(()=>Math.random()-.5).slice(0,want)}}
function wdHintApply(g,p){const A=WD.ans.map(wdEq);p=(Array.isArray(p)?p:[p]).filter(x=>x&&A.includes(wdEq(x)));if(!p.length){const f=g.find(x=>A.includes(wdEq(x)));if(f)p=[f]}const pe=new Set(p.map(wdEq)),done=new Set();
  const r=g.map(x=>{const e=wdEq(x);if(pe.has(e)&&!done.has(e)){done.add(e);return'p'}return A.includes(e)?'n':'r'});WD.rows.push({g,r,p:-1,h:1});WD.hinted=1;WD.just=WD.rows.length-1;
  g.forEach((x,i)=>{if(r[i]==='p'){if(!WD.keys[x]||WD.keys[x]==='r')WD.keys[x]='p'}else if(r[i]==='r'&&!WD.keys[x])WD.keys[x]='r'});wdDraw();WD.just=-1;
  const ps=g.filter((_,i)=>r[i]==='p');toast('🟪 الكمبيوتر كتب «'+g.join('')+'»: '+(ps.length>1?'الحرفين «'+ps.join('» و«')+'» موجودين في الكلمة، بس مكانهم مش معروف':'حرف «'+ps[0]+'» موجود في الكلمة، بس مكانه مش معروف')+(r.includes('n')?' (والرمادي ملوش تلميح)':''))}
function wdHint(){if(!wdHintOk())return;const h=wdHintWord();if(!h){WD.hinted=1;wdDraw();return toast('مفيش تلميح مناسب للكلمة دي')}if(WDD&&WDD.online)gxSend({t:'wdhint',g:h.g,p:h.p});wdHintApply(h.g,h.p)}
