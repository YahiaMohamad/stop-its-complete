/* ====== هدية الترحيب ====== */
function welcomeGift(){const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card center"><div class="bigbox">🎁</div><h3>أهلًا بيك يا ${esc(P.name)}!</h3><p>هدية الترحيب بتاعتنا ليك:</p><p><span class="coin" style="font-size:22px">+500 عملة</span></p><p class="small mute">اشتري بيها أفاتارات وكروت قوة من المتجر، وبالتوفيق!</p><button class="btn y w" id="ky">يلا نلعب</button></div>`;document.body.appendChild(d);d.querySelector('#ky').onclick=()=>d.remove()}

/* ====== حقوق الملكية (وثيقة قديمة) ====== */
function rights(){const C=`<svg class="dcor" viewBox="0 0 80 80" aria-hidden="true"><path d="M4 76V20Q4 4 20 4h56" fill="none" stroke="#b8933f" stroke-width="2"/><path d="M12 76V26Q12 12 26 12h50" fill="none" stroke="#b8933f" stroke-width="1"/><path d="M20 20q14-2 20 8t20 4M20 20q-2 14 8 20t4 20" fill="none" stroke="#b8933f" stroke-width="1.4"/><circle cx="20" cy="20" r="4" fill="#b8933f"/><path d="M20 12l3 8-3 8-3-8z" fill="#d9b765" transform="rotate(45 20 20)"/></svg>`;
  const arts=[['النسخ والنشر','لا يجوز نسخُ اللعبة أو أيِّ جزءٍ منها، ولا إعادةُ نشرها أو بيعها أو تعديلها، إلا بإذنٍ كتابيٍّ صريحٍ من صاحب الحقوق.'],['الاستخدام الشخصي','اللعبةُ مُعدّةٌ للتسلية والترفيه، ويحقّ لكلِّ لاعبٍ أن يستمتع بها منفردًا أو مع أصدقائه دون قيد.'],['بيانات اللاعبين','أسماءُ اللاعبين وتقدّمُهم وإنجازاتُهم تُحفظ على أجهزتهم، وتبقى حقًّا خالصًا لأصحابها.'],['المصادر المفتوحة','تستعين اللعبة بمعارفَ عامةٍ من مصادرَ مفتوحةٍ متاحةٍ للجميع، مع وافر الشكر لأصحابها.'],['الملاحظات والتواصل','تُستقبَل الملاحظاتُ والاقتراحاتُ من داخل اللعبة عبر زرّ «ابعت ملاحظة»، وهي محلُّ ترحيبٍ وتقديرٍ دائمَين.']];
  const AN=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  show(`<div class="deed"><div class="dpaper">${C}${C}${C}${C}
   <header class="dhead"><svg class="dcrest" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="dgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dc94"/><stop offset=".5" stop-color="#b8933f"/><stop offset="1" stop-color="#7d5f1e"/></linearGradient></defs>
     <g fill="none" stroke="url(#dgold)" stroke-width="2.2" stroke-linecap="round">${Array.from({length:7},(_,k)=>`<path d="M${24-k*1.5} ${92-k*11}q-10 -4 -8 -14q10 4 8 14z" fill="url(#dgold)" stroke="none"/><path d="M${96+k*1.5} ${92-k*11}q10 -4 8 -14q-10 4 -8 14z" fill="url(#dgold)" stroke="none"/>`).join('')}</g>
     <circle cx="60" cy="56" r="34" fill="#fbf6ea" stroke="url(#dgold)" stroke-width="3"/><circle cx="60" cy="56" r="28" fill="none" stroke="#b8933f" stroke-width="1"/>
     <polygon points="51,36 69,36 80,47 80,65 69,76 51,76 40,65 40,47" fill="#b3261e"/><path d="M50 57l7 7 14-15" fill="none" stroke="#fbf6ea" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="dkick">شهادة رسمية</div><h1 class="dtitle">وثيقة حقوق الملكية</h1><div class="dsub">لعبة «<bdi class="nw" dir="ltr">Stop! It's Complete</bdi>» · أتوبيس كومبليت</div>
    <div class="dmeta"><span>رقم الوثيقة<b dir="ltr">SIC-2026-001</b></span><span>تاريخ الإصدار<b>ديسمبر ${AN(2026)}</b></span></div></header>
   <div class="dorn"><i></i><svg viewBox="0 0 60 16" aria-hidden="true"><path d="M2 8q14-10 28 0t28 0M30 2v12" fill="none" stroke="#b8933f" stroke-width="1.4"/><circle cx="30" cy="8" r="3" fill="#b8933f"/></svg><i></i></div>
   <section class="dsec"><h2><span>تمهيد</span></h2><p class="dpre">يُشهَدُ بموجب هذه الوثيقة أنّ لعبة <b>«<bdi class="nw" dir="ltr">Stop! It's Complete</bdi>»</b>، بما تتضمّنه من فكرةٍ وتصميمٍ وشخصياتٍ ورسوماتٍ ونصوصٍ وأنماطِ لعبٍ وقواعد، هي ملكٌ خالصٌ لصاحبها السيّد <b class="dname">عمّار محمّد</b>، وجميعُ حقوقها محفوظةٌ له.</p></section>
   <section class="dsec"><h2><span>البنود</span></h2><ol class="dlist">${arts.map(([t,p],k)=>`<li><span class="dnum">${AN(k+1)}</span><div><b>${t}</b><p>${p}</p></div></li>`).join('')}</ol></section>
   <footer class="dfoot"><div class="dsig"><small>صاحب الحقوق</small><span class="dsign">عمّار محمّد</span><i class="dline"></i><small>التوقيع</small></div>
    <svg class="dseal" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="dwax" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#e0584a"/><stop offset=".7" stop-color="#9b1c14"/><stop offset="1" stop-color="#6d0f0a"/></radialGradient><path id="dsc" d="M60 60m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"/></defs>
     <path d="${Array.from({length:36},(_,k)=>{const a=k/36*Math.PI*2,r=k%2?52:56;return(k?'L':'M')+(60+Math.cos(a)*r).toFixed(1)+' '+(60+Math.sin(a)*r).toFixed(1)}).join('')}Z" fill="url(#dwax)"/><circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,225,200,.45)" stroke-width="1.5"/><circle cx="60" cy="60" r="28" fill="none" stroke="rgba(255,225,200,.5)" stroke-width="1.2"/>
     <text font-family="Bungee,Cairo,sans-serif" font-size="8.4" fill="#ffe3c9" letter-spacing="1.2"><textPath href="#dsc">STOP! IT'S COMPLETE • ALL RIGHTS RESERVED • 2026 •</textPath></text>
     <polygon points="54,44 66,44 76,54 76,66 66,76 54,76 44,66 44,54" fill="none" stroke="#ffe3c9" stroke-width="2"/><path d="M52 61l6 6 11-12" fill="none" stroke="#ffe3c9" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></footer>
   <div class="dcopy">© ${AN(2026)} عمّار محمّد · جميع الحقوق محفوظة</div>
  </div></div><button class="btn g w" style="margin-top:14px" data-act="home">رجوع</button>`,'rights');
}

/* ====== الأصدقاء: متصل / أفاتار / تحدي ====== */
const FPRES={};
const MODEN={wd:'🧩 مبارزة حزّر فزّر',xo:'❌⭕ إكس أو كومبليت',bingo:'🎯 بينجو كومبليت',classic:'🎮 كلاسيك',uniq:'🧠 دماغ تانية',speed:'⚡ معركة السرعة',chain:'🔗 سلسلة الكلمات (الأطول يكسب)',rescue:'🆘 أنقذه (سباق)',mix:'🌀 منوّعات سريعة',one:'🏃 ماراثون الخانة',oneb:'📋 لوحة الماراثون',rmix:'🔤 مود عشوائي (كل خانة بحرف)',auction:'🔨 مزاد الكلمات',tug:'🪢 شد الحبل'};
const avOk=a=>typeof a==='string'&&(AVS.includes(a)||!!TIER[a]||/^[rbkmlxc]:\d{1,2}$/.test(a));
function ago(t){if(!t)return'';const m=Math.max(1,Math.round((Date.now()-t)/60000));if(m<60)return`من ${m} دقيقة`;const h=Math.round(m/60);if(h<24)return`من ${h} ساعة`;const d=Math.round(h/24);return d===1?'امبارح':`من ${d} يوم`}
function presTxt(f){const s=FPRES[f.id];if(!s)return f.seen?`<span class="pst off"><i></i>آخر ظهور ${ago(f.seen)}</span>`:`<span class="pst unk"><i></i>بيتأكد…</span>`;
  if(s.st==='on')return`<span class="pst on"><i></i>متصل الآن</span>`;if(s.st==='busy')return`<span class="pst busy"><i></i>في لعبة دلوقتي</span>`;
  return`<span class="pst off"><i></i>${f.seen?'غير متصل · آخر ظهور '+ago(f.seen):'غير متصل'}</span>`}
function friendCard(f,i){const rec=P.ch.filter(c=>c.vs===f.name&&c.o!=='wait'),w=rec.filter(c=>c.o==='win').length,l=rec.filter(c=>c.o==='loss').length;
  const st=(FPRES[f.id]||{}).st||'unk',fa=f.av&&avOk(f.av)?f.av:'',fr=typeof f.fr==='number'&&f.fr>=0&&f.fr<FRAMES.length?f.fr:-1;
  return`<div class="fcard fc2 ${st}" data-fid="${esc(f.id)}"><div class="favw" data-fav="${esc(f.id)}">${frWrap(`<span class="av l ${fa&&TIER[fa]?'t-'+TIER[fa]:''}">${f.ph&&phOk(f.ph)?`<img alt="" src="${f.ph}">`:fa?avIn(fa):'🙂'}</span>`,fr)}<i class="pdot ${st}"></i></div>
  <div class="fmain"><b>${esc(f.name)}</b><span data-pres="${esc(f.id)}">${presTxt(f)}</span><span class="small mute" dir="ltr">${esc(f.id)}</span><span class="small" data-h2h="${esc(f.id)}">${h2hTxt(f.id)}</span></div>
  <div class="fact"><button class="btn sm" data-act="fchal" data-arg="${i}">⚔ تحدي</button><button class="btn g sm" data-act="delfriend" data-arg="${i}" aria-label="حذف ${esc(f.name)}">🗑</button></div></div>`}
function probeFriend(f){return new Promise(async res=>{try{await ensurePeer()}catch(e){return res(null)}
  let done=false,c;const fin=(st,d)=>{if(done)return;done=true;try{c&&c.close()}catch(e){}res({st,d})};
  try{c=NET.peer.connect(PFX+f.id.replace('SC-','').toLowerCase(),{metadata:{kind:'ping',name:P.name,id:P.id,avatar:P.avatar,frame:curFrame()},reliable:true})}catch(e){return res(null)}
  c.on('data',d=>{if(d&&d.t==='pong')fin(d.busy?'busy':'on',d)});c.on('open',()=>setTimeout(()=>fin('on',null),3500));c.on('error',()=>fin('off'));setTimeout(()=>fin('off'),7000)})}
let PRBUSY=false;
async function refreshPres(bg){if(PRBUSY||(!bg&&(SCR!=='friends'||FTAB!=='list'))||!(P.fr||[]).length)return;PRBUSY=true;
  try{await Promise.all(P.fr.map(async f=>{const r=await probeFriend(f);if(!r)return;FPRES[f.id]={st:r.st,t:Date.now()};
    if(r.st!=='off'){f.seen=Date.now();if(r.d){if(avOk(r.d.avatar))f.av=r.d.avatar;f.ph=phOk(r.d.ph)?r.d.ph:'';if(f.ph)phReg(f.id,f.ph);else if(P.phm&&P.phm[f.id]){delete P.phm[f.id]}if(typeof r.d.frame==='number')f.fr=r.d.frame}}
    if(SCR!=='friends'||FTAB!=='list')return;
    const card=document.querySelector(`[data-fid="${f.id}"]`);if(!card)return;card.className='fcard fc2 '+r.st;
    const p=card.querySelector('[data-pres]');if(p)p.innerHTML=presTxt(f);
    const av=card.querySelector('[data-fav]');if(av){const fa=avOk(f.av)?f.av:'',fr=typeof f.fr==='number'&&f.fr>=0&&f.fr<FRAMES.length?f.fr:-1;av.innerHTML=frWrap(`<span class="av l ${fa&&TIER[fa]?'t-'+TIER[fa]:''}">${f.ph&&phOk(f.ph)?`<img alt="" src="${f.ph}">`:fa?avIn(fa):'🙂'}</span>`,fr)+`<i class="pdot ${r.st}"></i>`}}));save()}catch(e){}PRBUSY=false}
setInterval(()=>{if(!document.hidden)refreshPres()},25000);
/* في الخلفية: صور وأفاتارات الأصحاب بتتحدث لوحدها كل كام دقيقة (مش لازم تفتح صفحة الأصدقاء) */
setTimeout(()=>{try{if(!(G&&G.playing))refreshPres(1)}catch(e){}},9000);setInterval(()=>{try{if(!document.hidden&&!(G&&G.playing)&&!(SB&&SB.q))refreshPres(1)}catch(e){}},6*60e3);
function fchal(i){const f=P.fr[+i];if(!f)return;const st=(FPRES[f.id]||{}).st;
  const d=document.createElement('div');d.className='cover';
  d.innerHTML=`<div class="card fpk"><h3>⚔ تحدّي ${esc(f.name)}</h3><div class="small" style="margin:4px 0 10px">${presTxt(f)}</div>
  <p class="small mute" style="margin-top:0">اختار نوع اللعب. صاحبك هتوصله دعوة يدخل بيها غرفتك على طول.</p>
  <div class="mlist fpg">${Object.entries(MODEN).sort((a,b)=>(b[0]==='classic')-(a[0]==='classic')).map(([k,n])=>`<button class="btn sm ${k==='classic'?'y':'k'}" data-fm="${k}">${n}</button>`).join('')}</div>
  <button class="btn g w" data-fm="code" style="margin-bottom:8px">📨 تحدي بكود (يلعبه وقت ما يفضى)</button><button class="btn g w" data-fm="x">إلغاء</button></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d){d.remove();return}const b=e.target.closest('[data-fm]');if(!b)return;const m=b.dataset.fm;d.remove();if(m==='x')return;
    if(m==='code'){setup('chal');return}
    P.set.omode=m;save();NET.invF={f,mode:m};invite(i)});
  netAskNotif()}
function queueNote(o){if(!o||!o.f)return;P.squeue=P.squeue||[];if(P.squeue.some(q=>q.id===o.f.id&&q.meta&&q.meta.kind==='chalnote'))return;P.squeue.push({id:o.f.id,meta:{kind:'chalnote',mode:o.mode}});save();toast('📨 هنبلّغ '+o.f.name+' أول ما يتصل');socialRetry()}
async function notify(t,b){try{const LN=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;if(!LN||!document.hidden)return;const p=await LN.checkPermissions();if(p.display!=='granted')return;await LN.schedule({notifications:[{id:Math.floor(Date.now()%2e9),title:t,body:b,schedule:{at:new Date(Date.now()+400)}}]})}catch(e){}}
async function netAskNotif(){try{if(P.notifAsked)return;const LN=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;if(!LN)return;P.notifAsked=1;save();await LN.requestPermissions()}catch(e){}}
function onChalNote(m){const id=String(m.id||''),name=str(m.name,18),mode=MODEN[m.mode]?m.mode:'classic';if(!fidOk(id))return;
  P.cnote=(P.cnote||[]).filter(x=>x.id!==id);P.cnote.unshift({id,name,mode,t:Date.now()});P.cnote=P.cnote.slice(0,5);save();
  toast(`⚔ ${name} تحداك في ${MODEN[mode]}`);notify('⚔ تحدٍّ جديد',`${name} تحداك في ${MODEN[mode].replace(/^\S+\s/,'')}`);if(SCR==='home')home()}
function chalBanner(){const L=(P.cnote||[]).filter(x=>Date.now()-x.t<864e5);if(!L.length)return'';const c=L[0];
  return`<div class="card gift row" style="flex-wrap:nowrap"><span style="font-size:30px">⚔</span><div style="flex:1"><b>${esc(c.name)} تحداك!</b><div class="small mute">${MODEN[c.mode]} · ادخل أصدقائي وابعتله دعوة تلعبوا</div></div><button class="btn k sm" data-act="cnoteok">تمام</button></div>`}

/* ====== معلومة اليوم ====== */
const FACTS=[
['دولة','أصغر دولة في العالم مساحةً؟',['الفاتيكان'],'الفاتيكان مساحتها نحو 0.44 كم² فقط، أي أصغر من كثير من الحدائق العامة.'],
['دولة','دولة عاصمتها «واغادوغو»؟',['بوركينا فاسو','بوركينافاسو'],'بوركينا فاسو في غرب أفريقيا، واسمها يعني «أرض الرجال الشرفاء».'],
['دولة','دولة عاصمتها «نواكشوط»؟',['موريتانيا'],'موريتانيا تقع بين شمال أفريقيا وغربها، ومعظمها صحراء.'],
['دولة','دولة عاصمتها «تيمفو»؟',['بوتان'],'بوتان تقيس «السعادة القومية الإجمالية» إلى جانب الاقتصاد.'],
['دولة','دولة عاصمتها «أولان باتور»؟',['منغوليا'],'أولان باتور من أبرد عواصم العالم، وفيها نحو نصف سكان منغوليا.'],
['دولة','أكبر دولة في أفريقيا مساحةً بعد انفصال جنوب السودان؟',['الجزائر'],'مساحة الجزائر نحو 2.38 مليون كم²، وهي أكبر دولة عربية أيضًا.'],
['دولة','الدولة التي تضم أكبر عدد من الجزر في العالم؟',['السويد'],'في السويد مئات الآلاف من الجزر، معظمها صغيرة جدًا وغير مأهولة.'],
['دولة','دولة تُلقَّب بـ «أرض الشمس المشرقة»؟',['اليابان'],'اسم «نيبون» اليابانية يعني أصل الشمس، ولذلك ارتبط اللقب بها.'],
['دولة','الدولة التي استضافت أول كأس عالم لكرة القدم عام 1930؟',['أوروغواي','اوروجواي','الأوروغواي','الاوروجواي'],'فازت أوروغواي نفسها بالبطولة الأولى على أرضها.'],
['مدينة','المدينة التي تُلقَّب بـ «مدينة الألف مئذنة»؟',['القاهرة'],'لُقّبت القاهرة بذلك لكثرة مساجدها ومآذنها عبر العصور الإسلامية.'],
['مدينة','عاصمة أستراليا (وليست سيدني)؟',['كانبيرا'],'اختيرت كانبيرا عاصمةً كحل وسط بين سيدني وملبورن المتنافستين.'],
['مدينة','عاصمة كندا؟',['أوتاوا','اوتاوا'],'أوتاوا ليست أكبر مدن كندا، فمدينة تورنتو أكبر منها.'],
['مدينة','المدينة التي كانت عاصمة الدولة العباسية؟',['بغداد'],'أسّسها الخليفة المنصور عام 762م، وسُمّيت «مدينة السلام».'],
['حيوان','الثدييّ الوحيد القادر على الطيران فعليًا؟',['الخفاش','خفاش'],'للخفاش جناحان من جلد رقيق ممتد بين أصابعه الطويلة، وهو يرى بالصدى في الظلام.'],
['حيوان','الحيوان الذي له ثلاثة قلوب؟',['الأخطبوط','اخطبوط','الاخطبوط'],'قلبان يضخّان الدم للخياشيم، وقلب ثالث للجسم، ودمه أزرق اللون.'],
['حيوان','الطائر الوحيد الذي يستطيع الطيران إلى الخلف؟',['الطنان','الطائر الطنان','طائر طنان','الطائر الطنان'],'يرفرف الطائر الطنان بجناحيه نحو 50 مرة في الثانية ويثبت في مكانه.'],
['حيوان','أسرع حيوان بري في العالم؟',['الفهد','فهد'],'يصل الفهد إلى نحو 100 كم/س في مسافات قصيرة جدًا.'],
['حيوان','أكبر الطيور وأكبرها بيضًا ولا تطير؟',['النعامة','نعامة'],'وزن بيضة النعامة قد يقارب 1.5 كجم، أي كمية بيض دجاج كثيرة.'],
['حيوان','حيوان يُطلق حبرًا أسود للدفاع عن نفسه؟',['الحبار','الأخطبوط','حبار','الاخطبوط'],'يُطلق الحبار والأخطبوط سحابة حبر تُربك المفترس وتخفي مكان هروبه.'],
['حيوان','أطول الحيوانات عنقًا؟',['الزرافة','زرافة'],'عنق الزرافة طويل لكنه يحوي عدد فقرات العنق نفسه عند الإنسان: سبع فقرات.'],
['نبات','النبات الذي تُصنع منه الشوكولاتة؟',['الكاكاو','كاكاو'],'تُستخرج الشوكولاتة من بذور شجرة الكاكاو بعد تخميرها وتجفيفها وطحنها.'],
['نبات','الشجرة التي يُستخرج منها دواء الكينين لعلاج الملاريا؟',['السنكونا','سنكونا','الكينا','كينا','شجرة الكينا'],'عرف السكان الأصليون في أمريكا الجنوبية لحاء السنكونا قبل أن يستخدمه الأوروبيون.'],
['نبات','زهرة تتفتح في الربيع وهي رمز لليابان؟',['الكرز','زهر الكرز','ساكورا','زهرة الكرز'],'يحتفل اليابانيون بتفتّح الكرز في تقليد «هانامي» كل ربيع.'],
['نبات','أسرع النباتات نموًا، وقد ينمو نحو متر في اليوم؟',['الخيزران','خيزران'],'الخيزران في الحقيقة عشب عملاق، وبعض أنواعه يطول متر في 24 ساعة.'],
['فاكهة','فاكهة آسيوية تُلقَّب بـ «ملكة الفواكه»؟',['المانغوستين','المانجوستين','مانغوستين','مانجوستين'],'المانغوستين فاكهة قشرتها أرجوانية ولبّها أبيض حلو حامض.'],
['فاكهة','الفاكهة التي بذورها ظاهرة على سطحها الخارجي؟',['الفراولة','فراولة'],'ما نراه كبذور على الفراولة هو في الحقيقة ثمار صغيرة جافة.'],
['خضار','الخضار الأساسي في الكيمتشي الكوري؟',['الكرنب','الملفوف','كرنب','ملفوف','الكرنب الصيني'],'الكيمتشي كرنب مخمّر بالتوابل، وهو طبق وطني في كوريا.'],
['جماد','الفلز الوحيد الذي يكون سائلًا في درجة حرارة الغرفة؟',['الزئبق','زئبق'],'الزئبق سام، ويُستعمل قديمًا في موازين الحرارة.'],
['جماد','أصلب مادة طبيعية معروفة؟',['الألماس','الماس','الالماس'],'الألماس صورة من الكربون مرتبة بشكل خاص تعطيه صلابته العالية.'],
['جماد','الجهاز الذي يقيس الضغط الجوي؟',['البارومتر','بارومتر'],'اخترعه إيفانجليستا توريتشيلي في القرن السابع عشر.'],
['جماد','الجهاز الذي يسجّل الزلازل؟',['السيزموغراف','السيزموجراف','سيزموغراف','سيزموجراف','مقياس الزلازل'],'يسجّل اهتزازات الأرض، وتُقاس قوة الزلزال بمقاييس مثل ريختر.'],
['جماد','الحجر الكريم الأخضر الشهير؟',['الزمرد','زمرد'],'عُرف الزمرد منذ العصور الفرعونية ومناجمه في مصر قديمة.'],
['جماد','الغاز الذي يملأ البالونات الطائرة ولا يشتعل؟',['الهيليوم','هيليوم'],'الهيليوم ثاني أخف عنصر بعد الهيدروجين، وهو غير قابل للاشتعال.'],
['جماد','المعدن الذي يُستعمل في صنع «سن» القلم الرصاص؟',['الجرافيت','جرافيت'],'ليس في القلم الرصاص رصاص حقيقي؛ هو جرافيت مخلوط بالطين.'],
['جماد','العنصر الكيميائي الأكثر وفرة في القشرة الأرضية؟',['الأكسجين','الاكسجين','أكسجين','اكسجين'],'يشكل الأكسجين نحو نصف وزن القشرة الأرضية، ومعظمه مرتبط في معادن.'],
['جماد','الغاز الأكثر وجودًا في الغلاف الجوي للأرض؟',['النيتروجين','النيتروجين','نيتروجين','الأزوت','الازوت'],'يشكل النيتروجين نحو 78% من الهواء، والأكسجين نحو 21%.'],
['جماد','العنصر الكيميائي الذي رمزه Au؟',['الذهب','ذهب'],'الرمز Au مأخوذ من الاسم اللاتيني «أوروم» (Aurum).'],
['اختراع','مخترع شبكة الويب العالمية WWW؟',['تيم برنرز لي','برنرز لي','تيم بيرنرز لي','بيرنرز لي'],'اخترعها عام 1989 أثناء عمله في مركز سيرن (CERN) في سويسرا.'],
['اختراع','من اخترع الطباعة بالحروف المتحركة في أوروبا حوالي 1440م؟',['غوتنبرغ','جوتنبرغ','يوهان غوتنبرغ','جوتنبرج','غوتنبرج'],'طباعة غوتنبرغ نشرت الكتب بسرعة وغيّرت وجه المعرفة في أوروبا.'],
['اختراع','العالم العربي صاحب كتاب «المناظر» مؤسس علم البصريات؟',['ابن الهيثم','الحسن بن الهيثم'],'أثبت ابن الهيثم أن الرؤية تحدث بدخول الضوء إلى العين لا بخروجه منها.'],
['اختراع','عالم رياضيات اشتُقّت كلمة «الخوارزميات» من اسمه؟',['الخوارزمي','محمد بن موسى الخوارزمي'],'كتابه «الجبر والمقابلة» هو أصل كلمة الجبر (Algebra).'],
['شخصية','القائد الذي فتح الأندلس عام 711م؟',['طارق بن زياد','طارق'],'سُمّي جبل طارق (Gibraltar) باسمه، فهو «جبل طارق».'],
['شخصية','القائد الذي انتصر على الصليبيين في معركة حطين؟',['صلاح الدين الأيوبي','صلاح الدين'],'استعاد بعدها بيت المقدس عام 1187م.'],
['شخصية','القائد البرتغالي الذي قاد أول رحلة حول العالم وقُتل في الفلبين؟',['ماجلان','ماجيلان','ماغلان','فرديناند ماجلان'],'أكملت رحلته سفينة واحدة بعد موته بقيادة إلكانو عام 1522م.'],
['شخصية','أول رائد فضاء عربي؟',['سلطان بن سلمان','سلطان بن سلمان آل سعود','الأمير سلطان بن سلمان'],'شارك في رحلة المكوك ديسكفري عام 1985م.'],
['شخصية','العالم المصري الحاصل على نوبل في الكيمياء عام 1999؟',['أحمد زويل','زويل'],'ابتكر «كيمياء الفيمتو» لتصوير حركة الذرات في زمن قصير جدًا.'],
['شخصية','الأديب المصري الحاصل على نوبل للآداب عام 1988؟',['نجيب محفوظ','محفوظ'],'من أشهر أعماله «الثلاثية» و«أولاد حارتنا».'],
['شخصية','شاعر لُقِّب بأمير الشعراء في العصر الحديث؟',['أحمد شوقي','شوقي'],'بُويع بإمارة الشعر عام 1927م في حفل حضره شعراء العرب.'],
['أكلة','أكلة إسبانية شهيرة تُطبخ بالأرز والزعفران والمأكولات البحرية؟',['الباييلا','باييلا','بايلا','الباييا'],'أصل الباييلا من مدينة فالنسيا، وسُمّيت على اسم الوعاء الذي تُطبخ فيه.'],
['أكلة','جبن فرنسي أزرق الشهير يُنضج في كهوف؟',['روكفور','الروكفور'],'يُصنع من حليب الأغنام وتُنضجه الفطريات الزرقاء في كهوف جنوب فرنسا.'],
['لغة','أكثر اللغات من حيث عدد المتحدثين الأصليين؟',['الصينية','الماندرين','الصينية الماندرين'],'يتحدث بالماندرين نحو مليار شخص كلغة أولى أو ثانية.'],
['لغة','اللغة التي تُكتب بحروف «الهانغول»؟',['الكورية','كورية'],'ابتكر الملك سيجونغ حروف الهانغول عام 1443م لتسهل القراءة على العامة.'],
['لغة','اللغة الرسمية الأولى لباكستان؟',['الأردية','الاردية','أوردو','اوردو','الأوردو'],'الأردية قريبة من الهندية في النطق، لكنها تُكتب بحروف عربية معدّلة.'],
['رياضة','عدد لاعبي فريق الكرة الطائرة داخل الملعب؟',['6','ستة','٦'],'يتبادل اللاعبون المراكز في الدوران بعد كل نقطة يكسبها الفريق عند الإرسال.'],
['رياضة','لعبة أولمبية تُلعب بالمضرب والكرة الريشية فوق شبكة؟',['الريشة الطائرة','البادمنتون','بادمنتون','الريشة'],'الريشة الطائرة من أسرع الألعاب بالمضرب، وقد تتجاوز سرعة الريشة 400 كم/س.'],
['جبل','أعلى قمة جبلية في أفريقيا؟',['كليمنجارو','كلمنجارو','كيليمانجارو'],'جبل كليمنجارو في تنزانيا بركان خامد ارتفاعه نحو 5895 مترًا.'],
['نهر','أطول نهر في أوروبا؟',['الفولغا','الفولجا','فولغا','فولجا'],'نهر الفولغا في روسيا يصب في بحر قزوين.'],
['نهر','نهر يعبر عدة دول أوروبية ويصب في البحر الأسود؟',['الدانوب','دانوب'],'يمر الدانوب بعشر دول، وبأربع عواصم أوروبية.'],
['بحيرة','أكبر بحيرة مياه عذبة في العالم من حيث المساحة؟',['سوبيريور','بحيرة سوبيريور','سوبيريور العليا','العليا','بحيرة العليا'],'تقع بحيرة سوبيريور بين الولايات المتحدة وكندا.'],
['بحر','بحر أو بحيرة شديدة الملوحة هي أخفض نقطة على اليابسة؟',['البحر الميت','الميت'],'ملوحته تفوق ملوحة البحار العادية بنحو 8 إلى 10 مرات، ويطفو الإنسان فيه بسهولة.'],
['كوكب','الكوكب الذي يدور حول نفسه وهو «مائل على جنبه» تقريبًا؟',['أورانوس','اورانوس'],'ميل محور أورانوس نحو 98 درجة، فيبدو كأنه يتدحرج في مداره.'],
['كوكب','أصغر كواكب المجموعة الشمسية؟',['عطارد'],'عطارد أقرب الكواكب إلى الشمس، وسنته تساوي 88 يومًا أرضيًا فقط.'],
['جسم','أصغر عظمة في جسم الإنسان؟',['الركاب','عظمة الركاب','الركاب (ستابس)','ستابس'],'عظمة الركاب في الأذن الوسطى، وطولها نحو 3 ملم فقط.'],
['مهنة','المتخصص بدراسة الطيور؟',['عالم الطيور','الأورنيثولوجي','الاورنيثولوجي','أورنيثولوجي'],'يُسمى هذا العلم «الأورنيثولوجيا»، ومنه كلمة Ornithology.']
];
const factToday=()=>{const d=today();P.factQ=P.factQ&&typeof P.factQ==='object'?P.factQ:{d:'',k:'',seen:[]};const F=P.factQ,kf=x=>String(x&&(x[1]||JSON.stringify(x))).slice(0,50);
  if(F.d===d){const q=FACTS.find(x=>kf(x)===F.k);if(q)return q}const t=d.split('-').map(Number),n=Math.floor(Date.UTC(t[0],t[1]-1,t[2])/864e5);
  /* معلومة اليوم واحدة عند كل اللاعيبة: كانت بتتختار من «اللي إنت لسه مشفتهوش» فكل واحد بيطلعله حاجة. دلوقتي ترتيب ثابت لكل دورة (من غير تكرار جوه الدورة) */
  const L=FACTS.length,cyc=Math.floor(n/L),hs=x=>{let h=2166136261;for(const ch of cyc+'|'+kf(x))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h};
  const q=FACTS.slice().sort((a,b)=>hs(a)-hs(b)||(kf(a)<kf(b)?-1:1))[n%L];F.d=d;F.k=kf(q);F.seen.push(F.k);if(F.seen.length>400)F.seen=F.seen.slice(-400);try{save()}catch(e){}return q};
function factMatch(q,a){const k=key(a);if(!k)return false;return q[2].some(x=>{const kx=key(x);return kx===k||(kx.length>=5&&k.length>=5&&(k.includes(kx)||kx.includes(k)))||(kx.length>=6&&lev(kx,k)<=1)})}
function factCard(){const q=factToday(),a=(P.fact||{})[today()];
  return`<div class="card factc"><div class="row sp"><h3>💡 معلومة اليوم</h3><span class="coin">+30</span></div><div class="small mute" style="margin:2px 0 8px">سؤال صعب في خانة «${esc(q[0])}»</div><p style="font-size:18px;margin:0 0 10px"><b>${esc(q[1])}</b></p>
  ${a?`<p style="margin:0 0 8px">${a.ok?'✅ صح! خدت 30 عملة':a.a?'❌ إجابتك: <b>'+esc(a.a)+'</b>':'🤷 مفيش مشكلة'}</p><div class="factans"><b>الإجابة: ${esc(q[2][0])}</b><p class="small" style="margin:4px 0 0">${esc(q[3])}</p></div><p class="small mute" style="margin:8px 0 0">فيه معلومة جديدة بكرة.</p>`
  :`<form id="ff" class="row" style="flex-wrap:nowrap" autocomplete="off"><input type="text" id="fa" maxlength="40" placeholder="خمّن الإجابة…" style="flex:1"><button class="btn y" type="submit">✓</button></form><button class="lnk" style="margin-top:8px" data-act="factno">مش عارف… قولي الإجابة</button>`}</div>`}
function factAnswer(a){const q=factToday();P.fact=P.fact||{};if(P.fact[today()])return;const ok=!!a&&factMatch(q,a);P.fact[today()]={a:a||'',ok};if(ok){addCoins(30);P.xp+=20;bump('facts');toast('✅ صح! +30 عملة و20 XP')}else toast(a?'❌ مش دي — شوف الإجابة الصح تحت':'الإجابة اتكشفت');save();if(ok)checkAch();homeStay('.factc','f')}
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='ff'){e.preventDefault();const v=($('#fa')||{}).value||'';if(!v.trim())return toast('اكتب إجابتك');factAnswer(v.trim())}});


/* ====== اختيار صاحب لسباق أونلاين ====== */
/* زرار «تحدّى صاحبك» جوه كل مود: بيفتح نفس المود أونلاين/بلوتوث/لاعب عشوائي */
const frBtn=(k,t)=>`<button type="button" class="btn b w frb" data-act="fpick" data-arg="${k}">👥 ${t||'تحدّى صاحبك في نفس اللعبة'}</button>`;
const rmOpp=()=>NET&&NET.rm&&NET.host&&NET.lobby&&NET.lobby.length?(NET.lobby.length>1?{...NET.lobby[0],name:'نفس اللاعيبة'}:NET.lobby[0]):null;
/* صاحبك اللي لسه لاعب معاك (في نفس الغرفة): الريماتش والمود التاني بيروحوله هو على طول من غير ما تختار صاحب تاني */
const frOpp=()=>{if(!NET||NET.rm||NET.bt)return null;if(NET.host&&NET.lobby&&NET.lobby.length){const h=NET.lobby.filter(p=>!p.bt);return{name:h.length>1?'صحابك':(h[0]||NET.lobby[0]).name,host:true}};if(!NET.host&&NET.hostConn&&NET.hostConn.open!==false){const h=(NET.lobby||[]).find(p=>p.host)||{};return{name:h.name||'صاحبك',host:false}}return null};
function frAgain(kind){const o=frOpp();if(!o)return toast('صاحبك خرج من الغرفة');document.querySelectorAll('.cover').forEach(c=>c.remove());kind=MODEN[kind]?kind:(P.set.omode||'classic');
  if(!o.host){try{netSend({t:'again',name:P.name,mode:kind})}catch(e){}return toast('✋ بعتنا لـ'+o.name+' إنك عايز '+MODEN[kind])}
  /* نفس اللعبة: تبدأ على طول. مود تاني ليه إعدادات (الخانة/الجولات): نوديك الغرفة وصاحبك فيها عشان تظبطها وتدوس ابدأ */
  const same=kind===P.set.omode;P.set.omode=kind;save();try{clearInterval(WD&&WD.ttm)}catch(e){}NET.inLobby=true;if(!same&&(CHM.includes(kind)||['classic','uniq','rmix'].includes(kind)))return lobby();hostStart()}
/* فيه صاحب أو منافس لسه معاك: كارت «بعد الماتش» فيه «نفس اللعبة تاني» و«مود تاني»، فمنكررش زراير «جولة جديدة/ماتش تاني» */
const onPost=()=>{try{return!!(rmOpp()||frOpp())}catch(e){return false}};
/* on: الماتش اللي خلص كان أونلاين؟ لو لأ يبقى مفيش «معاك» حد، مهما كان فاضل متوصل */
const postCard=(k,on)=>{const ro=on&&rmOpp(),fo=on&&!ro&&frOpp();if(fo)return`<div class="card postc"><h3 style="margin:0 0 8px">🎯 بعد الماتش</h3><div class="grid2"><button class="btn y sm" data-act="fragain" data-arg="${k}">🔁 ${fo.host?'نفس اللعبة تاني مع '+esc(fo.name):'اطلب نفس اللعبة تاني'}</button><button class="btn k sm" data-act="frother">🎮 ${fo.host?'تحدّاه في مود تاني':'اطلب مود تاني'}</button><button class="btn g sm" data-act="sharegame" style="grid-column:1/-1">📤 شارك نتيجتك</button></div></div>`;if(ro)return`<div class="card postc"><h3 style="margin:0 0 8px">🎯 بعد الماتش</h3><div class="grid2"><button class="btn y sm" data-act="rmagain">🔁 نفس اللعبة تاني مع ${esc(ro.name)}</button><button class="btn k sm" data-act="rmother">🎮 تحدّاه في مود تاني</button><button class="btn g sm" data-act="sharegame" style="grid-column:1/-1">📤 شارك نتيجتك</button></div></div>`;return`<div class="card postc"><h3 style="margin:0 0 8px">🎯 بعد الماتش</h3><div class="grid2">${MODEN[k]?`<button class="btn b sm" data-act="fpick" data-arg="${k}">👥 نفس اللعبة مع صاحبك</button>`:''}<button class="btn k sm" data-act="fmodes">🎮 تحدّى صاحبك في مود تاني</button><button class="btn g sm" data-act="sharegame" style="grid-column:1/-1">📤 شارك نتيجتك</button></div></div>`};
/* ماتش تاني مع نفس المنافس العشوائي على طول (من غير ما نرجع للغرفة) */
function rmAgain(kind){const r=NET.rm;if(!rmOpp()||!r)return toast('المنافس خرج من الغرفة');document.querySelectorAll('.cover').forEach(c=>c.remove());if(kind&&MODEN[kind])r.kind=kind;r.started=false;r.ready=true;r.n=NET.lobby.length>1?3:2;if(r.n===3&&!M3.includes(r.kind))return fModes(1);NET.inLobby=true;rmMaybeBegin()}
function fModes(rm){const d=document.createElement('div');d.className='cover';d.innerHTML=`<div class="card fpk"><h3>🎮 اختار المود</h3><p class="small mute" style="margin:4px 0 10px">وبعدها تختار صاحبك أو منافس عشوائي أو بلوتوث.</p><div class="mlist fpg">${Object.entries(MODEN).filter(([k])=>!(rm&&NET.host&&NET.lobby.length>1)||M3.includes(k)).sort((a,b)=>(b[0]==='classic')-(a[0]==='classic')).map(([k,n])=>`<button class="btn sm ${k==='classic'?'y':'k'}" data-fm="${k}">${n}</button>`).join('')}</div><button class="btn g w" data-fm="x">إلغاء</button></div>`;document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d){d.remove();return}const b=e.target.closest('[data-fm]');if(!b)return;d.remove();if(b.dataset.fm!=='x'){if(rm===2)frAgain(b.dataset.fm);else if(rm)rmAgain(b.dataset.fm);else friendPick(b.dataset.fm)}})}
Object.assign(A,{fragain:k=>frAgain(k),frother:()=>fModes(2),rmagain:()=>rmAgain(),rmother:()=>fModes(1),fmodes:()=>fModes(),sharegame:()=>shareAny('game'),askagain:()=>{try{netSend({t:'again',name:P.name})}catch(e){}toast('✋ بلّغنا المضيف إنك عايز تلعب تاني')}});
function friendPick(kind){if(!MODEN[kind])return;
  const d=document.createElement('div');d.className='cover';
  d.innerHTML=`<div class="card"><h3>🌐 العب أونلاين</h3><p class="small mute" style="margin:4px 0 10px">${MODEN[kind]}</p>
  <button type="button" class="frrm" data-fi="rm"><span style="font-size:26px">${RIVSVG}</span><b>منافس عشوائي<br><small style="font-weight:500;opacity:.85">لاعب أونلاين يواجهك دلوقتي</small></b><span class="rmlive"><i></i>أونلاين</span></button>
  ${M3.includes(kind)?`<button type="button" class="frrm" data-fi="rm3"><span style="font-size:26px">👥</span><b>مباراة ثلاثية<br><small style="font-weight:500;opacity:.85">إنت ضد لاعبين اتنين عشوائي</small></b><span class="rmlive"><i></i>أونلاين</span></button>`:''}
  <button type="button" class="frbt" data-fi="bt">${BTSVG}<b>بلوتوث<br><small style="font-weight:500;opacity:.85">صاحبك جنبك ومفيش نت</small></b><span class="btoff">من غير نت</span></button>
  <h3 style="margin:4px 0 8px;font-size:15px">👥 أو اختار صاحبك</h3>${P.fr.length?'':`<p class="small mute" style="margin:0 0 10px">لسه مفيش أصحاب. ضيفهم من «أصدقائي».</p><button class="btn b w" data-fi="fr" style="margin-bottom:8px">👥 أصدقائي</button>`}
  <div class="mlist">${P.fr.map((f,i)=>`<button class="btn g w frow2" data-fi="${i}" style="margin-bottom:8px;display:flex;align-items:center;gap:10px;text-align:start"><span class="av s">${f.ph&&phOk(f.ph)?`<img alt="" src="${f.ph}">`:f.av&&avOk(f.av)?avIn(f.av):'🙂'}</span><b style="flex:1">${esc(f.name)}</b><span data-pp="${esc(f.id)}">${presTxt(f)}</span></button>`).join('')}</div>
  <button class="btn g w" data-fi="x">إلغاء</button></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d){d.remove();return}const b=e.target.closest('[data-fi]');if(!b)return;const v=b.dataset.fi;d.remove();if(v==='x')return;if(v==='rm')return rmOpen(kind);if(v==='rm3')return rmOpen(kind,3);if(v==='bt')return btScreen(kind);if(v==='fr')return friends();
    P.set.omode=kind;save();const f=P.fr[+v];NET.invF={f,mode:kind};invite(+v)});
  P.fr.forEach(async f=>{const r=await probeFriend(f);if(!r)return;FPRES[f.id]={st:r.st,t:Date.now()};if(r.st!=='off')f.seen=Date.now();const el=d.querySelector(`[data-pp="${f.id}"]`);if(el)el.innerHTML=presTxt(f)});
  netAskNotif()}
Object.assign(A,{fpick:k=>frOpp()?frAgain(k):friendPick(k)});
Object.assign(A,{chcset:c=>{const m=P.set.omode,ok=chCats(m);P.set.chc=P.set.chc||{};const l=(Array.isArray(c)?c:c?[c]:[]).filter(x=>ok.includes(x)).slice(0,m==='wd'?8:1);P.set.chc[m]=m==='wd'?l:(l[0]||'');if(m==='wd'&&!l.length)P.set.wdrR=true;save();if(SCR==='lobby')lobby();else if(SCR==='setup')keep(()=>setup(MODE))},
  /* إعدادات الغرفة من جوه الغرفة نفسها (المضيف بس)، وبتتحفظ للمرة الجاية */
  dufin:x=>{const g=DU&&DU.g;if(x==='again'&&g)duStart(g,'local');else if(x==='online'&&g){NET.rm=null;friendPick(g)}else home()},
  /* الضيف بعد ماتش: يرجع للغرفة يستنى المضيف يبدأ اللي بعده */
  toroom:()=>{document.querySelectorAll('.cover.mres').forEach(c=>c.remove());if(NET.hostConn&&NET.hostConn.open){finSave();G=null;clientLobby()}else home()},
  rset:a=>{const [k,v]=String(a).split(':');const s=P.set;
    if(k==='catsR'&&['same','first'].includes(v))s.catsR=v;else if(k==='diff'&&DIFF[v])s.diff=v;else if(k==='gxt'&&GXT.includes(+v))s.gxt=+v;else if(k==='duR'&&['r','1','2','3','5'].includes(v))s.duR=v;else return;
    save();if(SCR==='lobby')lobby();else if(SCR==='setup')keep(()=>setup(MODE))},
  wdrset:n=>{if(n==='r'){P.set.wdrR=true}else{P.set.wdr=[1,3,5].includes(+n)?+n:3;P.set.wdrR=false}save();if(SCR==='lobby')lobby();else if(SCR==='setup')keep(()=>setup(MODE))},
  chcpick:()=>{const m=P.set.omode,multi=m==='wd',sel=new Set(chcList(m)),d=document.createElement('div');d.className='cover';
    const draw=()=>{d.innerHTML=`<div class="card"><h3>📌 ${multi?'اختار الخانات':'اختار الخانة'}</h3>${multi?`<p class="small mute" style="margin:4px 0 0">اختار لحد 8 خانات، وكل جولة هتيجي في واحدة منهم عشوائي (اخترت ${sel.size})</p>`:''}<div class="chips" style="max-height:52vh;overflow:auto;margin:8px 0">${chCats(m).map(c=>`<button class="chip ${sel.has(c)?'on':''}" data-cc="${c}">${esc(catOf(c).name)}</button>`).join('')}</div>${multi?`<div class="grid2"><button class="btn y" data-cc="ok" ${sel.size?'':'disabled'}>تمام</button><button class="btn g" data-cc="x">إلغاء</button></div>`:'<button class="btn g w" data-cc="x">إلغاء</button>'}</div>`};draw();
    document.body.appendChild(d);d.addEventListener('click',e=>{const b=e.target.closest('[data-cc]');if(e.target!==d&&!b)return;const v=b&&b.dataset.cc;
      if(multi&&v&&v!=='x'&&v!=='ok'){if(sel.has(v))sel.delete(v);else if(sel.size<8)sel.add(v);else toast('أقصى حاجة 8 خانات');return draw()}
      d.remove();if(multi&&v==='ok')A.chcset([...sel]);else if(!multi&&v&&v!=='x')A.chcset(v)})}});


Object.assign(A,{
  ntog:k=>{if(!['notime','chnt','rsnt'].includes(k))return;P.set[k]=!P.set[k];save();const f={chain:chain,rescue:rescue,light:lightning}[SCR];if(f)keep(f);else keep(()=>setup(MODE))},
  qdiff:k=>{if(!DIFF[k])return;P.set.diff=k;save();const f={chain:chain,rescue:rescue,light:lightning}[SCR];if(f)keep(f)},
  vsbot:kind=>{const d=P.set.diff||'mid';if(!DIFF[P.set.diff])P.set.diff=d;
    if(kind==='chain'){CH.vs={diff:d,bot:botChain(d)};CH.nt=!!P.set.chnt;chNext('🤖 ضد الكمبيوتر ('+DIFF[d][0]+'): مين سلسلته أطول')}
    else if(kind==='rescue'){P.set.sbOpp=1;save();sbStart(false,'rescue')}
    else if(kind==='speed'){ltVs=d;ltStart()}
    else if(kind==='mix'){P.set.sbOpp=1;save();sbStart(false,'mix')}
    else if(kind==='one'){P.set.sbOpp=1;save();sbStart(false,'one')}}});

Object.assign(A,{
  hmode:k=>{if(!['solo','online','bot'].includes(k))return;P.set.hm=k;save();const f={chain:chain,rescue:rescue,light:lightning}[SCR];if(f)keep(f)},
  hubgo:a=>{const [kind,st]=String(a).split('|');const m=P.set.hm||'solo';if(m==='online')return friendPick(kind);if(m==='bot')return A.vsbot(kind);if(A[st])A[st]()},
  sbskip:()=>{if(SB&&SB.nt&&SB.win==null)sbResolve(-1,'')}});

