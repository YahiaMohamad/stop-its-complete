/* ====== الحساب ====== */
const DEF={name:'',id:'',avatar:'🦊',photo:'',xp:0,coins:50,wins:0,losses:0,draws:0,games:0,points:0,streak:0,best:0,correct:0,wrong:0,history:[],lS:{},cS:{},daily:{},bought:[],ach:[],customCats:[],sets:[],learned:{},soloBest:0,locals:[],fr:[],ch:[],
  set:{time:'auto',rounds:3,catMode:'manual',rcount:7,cats:PRESETS['كلاسيكية'].slice(),hard:false,opp:1,diff:'mid'}};
const _k=[0x5a,0x17,0x9c,0x3e].map(x=>x.toString(36)).join('')+'§'+String.fromCharCode(83,73,67,55,121),_h=(str,seed=0)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0;i<str.length;i++){const ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
const _core=o=>JSON.stringify([o.id,o.coins,o.xp,o.keys||0,o.wins,o.games,o.cards||{},o.cgot||[],o.bav||[],o.lav||[],o.rareGot||[],o.lvGot||[],o.boxes||0,o.bought||[],o.wkClaim||0]);
const _sgc=c=>_h(c+_k,7)+_h(_k+c,11),_sig=o=>_sgc(_core(o));
const _CF=['id','coins','xp','keys','wins','games','cards','cgot','bav','lav','rareGot','lvGot','boxes','bought','wkClaim'];
function _shadowFix(o){try{const t=localStorage.getItem('sic_s2');if(!t)return false;const [b,g]=t.split('.');const c=decodeURIComponent(escape(atob(b)));if(_sgc(c)!==g)return false;const a=JSON.parse(c);if(a[0]!==o.id)return false;_CF.forEach((k,i)=>{o[k]=a[i]});return true}catch(e){return false}}
const CAP={coins:9999999,xp:20000000,keys:999};
function sanitize(o){if(o.fr&&!Array.isArray(o.fr)){if(o.fr.L&&!o.frs)o.frs=o.fr;o.fr=[];o.frLost=Date.now()}if(!Array.isArray(o.fr))o.fr=[];const n=(v,max)=>{v=Number(v);return isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0};o.coins=n(o.coins,CAP.coins);o.xp=n(o.xp,CAP.xp);o.keys=n(o.keys,CAP.keys);['wins','losses','games','boxes','points'].forEach(k=>o[k]=n(o[k],1e7));
  if(o.cards&&typeof o.cards==='object')for(const k in o.cards)o.cards[k]=n(o.cards[k],999);return o}
function load(){try{const s=JSON.parse(localStorage.getItem(SK)||localStorage.getItem(OLD));if(s){const o=Object.assign(JSON.parse(JSON.stringify(DEF)),s);o.set=Object.assign({},DEF.set,s.set||{});sanitize(o);let sv=0;try{sv=localStorage.getItem('sic_sv')}catch(e){}if((o._sig&&o._sig!==_sig(o))||(!o._sig&&sv)){o.tamper=(o.tamper||0)+1;_shadowFix(o);sanitize(o)}if(!TIMES.includes(o.set.time))o.set.time='auto';if(!['beg','easy','mid','hard','legend'].includes(o.set.diff))o.set.diff='mid';return o}}catch(e){}return JSON.parse(JSON.stringify(DEF))}
let P=load();
/* 🔑→🪙 المفاتيح الزيادة عن اللي محتاجه للأقفاص الباقية بتتحول عملات لوحدها (من أي صندوق أو هدية) */
const KEYC=()=>Math.round(keyPrice()*.8);
function keyNeed(){try{return CAGE.map((c,i)=>(P.cgot||[]).includes(i)?0:c[7]).reduce((a,b)=>a+b,0)}catch(e){return 1e9}}
let KEYFX=0,KCSKIP=0;function keySweep(){const ex=(P.keys||0)-keyNeed();if(ex>0){const c=ex*KEYC();P.keys-=ex;P.coins=(P.coins||0)+c;KEYFX+=ex;clearTimeout(keySweep.t);keySweep.t=setTimeout(()=>{const n=KEYFX;KEYFX=0;if(n&&Date.now()-KCSKIP>30000)keyCoinFX(n,n*KEYC())},900)}}
/* إحنا في نص لعب دلوقتي؟ (أي شاشة لعب شغالة بوقت) — رسايل المكافآت تستنى لحد ما اللعب يخلص */
const midPlay=()=>['play','quick','sb','gxplay','du','turn','spin','verify','wait','pickl','joining'].includes(SCR)||!!document.querySelector('#qi,#f input,#gxi');
function keyCoinFX(n,c){if(fxOn()||midPlay())return setTimeout(()=>keyCoinFX(n,c),fxOn()?600:1500);try{const d=document.createElement('div');d.className='kcfx';d.innerHTML=`<div class="kc"><span class="k">🔑${n>1?'×'+n:''}</span><span class="ar">➜</span><span class="c">🪙 +${c}</span></div><small>فاتح كل الأقفاص — المفاتيح اتحولت عملات</small>`;document.body.appendChild(d);d.style.pointerEvents='auto';const cl=()=>{d.classList.add('out');setTimeout(()=>d.remove(),500)};d.onclick=cl;setTimeout(cl,5500);try{drawMe()}catch(e){}}catch(e){}}
function save(){try{try{dxpHook()}catch(e){}try{keySweep()}catch(e){}sanitize(P);P._sig=_sig(P);localStorage.setItem(SK,JSON.stringify(P));try{const c=_core(P);localStorage.setItem('sic_s2',btoa(unescape(encodeURIComponent(c)))+'.'+_sgc(c))}catch(e){}localStorage.setItem('sic_sv','1')}catch(e){}}
function lvl(xp){let i=0;while(i<LV.length-1&&xp>=LV[i+1][0])i++;const nx=LV[i+1]?LV[i+1][0]:null;return{n:i+1,t:LV[i][1],pct:nx?Math.round((xp-LV[i][0])/(nx-LV[i][0])*100):100,nx}}
const avIn=a=>/^g:\d+$/.test(a||'')&&typeof GART!=='undefined'&&GART[+String(a).slice(2)]?`<svg viewBox="0 0 100 100">${GART[+a.slice(2)]()}</svg>`:/^c:\d+$/.test(a||'')&&typeof clSVG==='function'&&+String(a).slice(2)<CL.length?`<svg viewBox="0 0 100 100">${clSVG(+a.slice(2))}</svg>`:/^s:\d+$/.test(a||'')&&typeof SART!=='undefined'&&SART[+a.slice(2)]?`<svg viewBox="0 0 100 100">${SART[+a.slice(2)]()}</svg>`:/^x:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${legxSVG(+a.slice(2))}</svg>`:/^r:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${rareSVG(+a.slice(2))}</svg>`:/^b:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${BART[+a.slice(2)]?RVDEF+BART[+a.slice(2)]():rareSVG(+a.slice(2),BOXR)}</svg>`:/^k:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${CART[+a.slice(2)]?RVDEF+CART[+a.slice(2)]():rareSVG(+a.slice(2),CAGE)}</svg>`:/^l:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${LART[+a.slice(2)]?RVDEF+LART[+a.slice(2)]():rareSVG(+a.slice(2),LVR)}</svg>`:/^m:\d+$/.test(a||'')?`<svg viewBox="0 0 100 100">${rareSVG(+a.slice(2),MYSTAV)}</svg>`:esc(a);
/* الصورة الشخصية في كل مكان: سجل بالصور حسب كود اللاعب، بيتملي من أي حتة الصورة توصل منها (الأصحاب، الغرفة، بداية الماتش) */
/* صورتي وأنا ببعتها للتانيين: «-» معناها «معنديش صورة دلوقتي» عشان التاني يمسح أي صورة قديمة متخزنة عنده لي */
const myPhS=()=>myPh()||'-';
/* مصغّرة قديمة لصورة قبل كده متتبعتش أبدًا (كانت بتخلي صاحبك يشوف صورتك القديمة) */
const myPh=()=>P.photo?(P.phs&&P.phsOf===phSig(P.photo)?P.phs:(phOk(P.photo)?P.photo:'')):'';
let PHD=0;function phReg(id,ph){if(!id||!fidOk(String(id))||id===P.id||!ph||!phOk(ph))return;P.phm=P.phm||{};if(P.phm[id]===ph)return;P.phm[id]=ph;const ks=Object.keys(P.phm);if(ks.length>80)delete P.phm[ks[0]];clearTimeout(PHD);PHD=setTimeout(save,1500)}
/* صور كل اللاعيبة (للترتيب والمنافس العشوائي): كل لاعب بيبعت صورته الصغيرة للمراجع، وهو بيجمعها في ملف واحد بيوصل للكل */
let PHG={};try{PHG=JSON.parse(localStorage.getItem('sic_phg')||'{}')||{}}catch(e){PHG={}}
async function phgPull(){try{const j=await dxFetch('ph.json',15000);if(j&&j.ph&&typeof j.ph==='object'){const o={};for(const k in j.ph){if(fidOk(k)&&phOk(j.ph[k]))o[k]=j.ph[k]}PHG=o;try{localStorage.setItem('sic_phg',JSON.stringify(o))}catch(e){}}}catch(e){}}
async function phPush(){try{if(!P.name||!fidOk(P.id||''))return;const ph=P.photo?(P.phs&&P.phsOf===phSig(P.photo)?P.phs:''):'';if(P.photo&&!ph)return;const sig=ph?phSig(ph):'none';if(P.phPub===sig)return;
  if(await fbSend('SC-WORDBOT',{kind:'photo',ph})){P.phPub=sig;save()}}catch(e){}}
setTimeout(phgPull,6000);setInterval(phgPull,3*3600e3);setTimeout(phPush,15000);setInterval(phPush,10*60e3);
function phOf(p){if(!p)return'';if(p===P||p.me||(p.id&&p.id===P.id))return P.photo||'';const ph=p.photo||p.ph||'';if(ph==='-'||p.ph==='-'){/* صاحبها شال صورته: ننسى أي صورة قديمة ليه */const id=p.id||'';if(id){try{if(P.phm&&P.phm[id]){delete P.phm[id];clearTimeout(PHD);PHD=setTimeout(save,1500)}if(typeof PHG==='object'&&PHG)delete PHG[id];const f=(P.fr||[]).find(x=>x.id===id);if(f&&f.ph)f.ph=''}catch(e){}}return''}if(ph&&(phOk(ph)||/^https:\/\//.test(ph))){if(p.id&&phOk(ph))phReg(p.id,ph);return ph}
  if(p.bot)return'';const id=p.id||'';if(!id)return'';const f=(P.fr||[]).find(x=>x.id===id);if(f&&f.ph&&phOk(f.ph))return f.ph;return(P.phm||{})[id]||PHG[id]||''}
const avP=p=>{const ph=phOf(p);return ph?`<img class="avimg" alt="" src="${esc(ph)}">`:avIn(p&&p.avatar)};
const avHTML=(p,c='')=>{const ph=phOf(p);const h=`<span class="av ${c} ${!ph&&TIER[p.avatar]?'t-'+TIER[p.avatar]:''}">${ph?`<img alt="" src="${esc(ph)}">`:avIn(p.avatar)}</span>`;return p===P&&typeof curFrame==='function'?frWrap(h,curFrame()):h};
let lastCoins=null;function drawMe(){if(P.name){const ln=lvl(P.xp).n;if(P.lvSeen&&ln>P.lvSeen)setTimeout(()=>toast('🎉 وصلت مستوى '+ln+'! هديتك مستنياك في 🛣 طريق المستويات'),900);if(!P.lvSeen||ln>P.lvSeen){P.lvSeen=ln;try{save()}catch(e){}}}const L=lvl(P.xp),up=lastCoins!=null&&P.coins>lastCoins;lastCoins=P.coins;$('#me').innerHTML=P.name?`<span class="coin ${up?'cup':''}">${P.coins}</span><span class="small">م${L.n}</span>${avHTML(P,'s')}`:''}
const shortId=()=>P.id.replace('SC-','');
const bump=(k,n=1)=>{P.st=P.st||{};P.st[k]=(P.st[k]||0)+n};
const maxSt=(k,v)=>{P.st=P.st||{};P.st[k]=Math.max(P.st[k]||0,v)};
/* «العب {n} مباراة» بيعد كل الألعاب (played بيتعد في markPlayed). أول مرة بنضيف عليه الماتشات القديمة عشان محدش يخسر تقدمه */
function playedInit(){const st=P.st=P.st||{};if(st.playedInit)return;const add=Math.max(0,(P.games||0)-(st.played||0));st.played=(st.played||0)+add;if(P.season&&P.season.base&&P.season.base.played!=null)P.season.base.played+=add;st.playedInit=1}
function stat(k){const st=P.st||{};if(!st.playedInit)try{playedInit()}catch(e){}return{games:Math.max(P.games||0,st.played||0),cav:(P.cav||[]).length,wins:P.wins,streak:P.best,correct:P.correct,soloBest:P.soloBest,level:lvl(P.xp).n,dailyCount:Object.keys(P.daily).length,qotdCount:Object.values(P.qotd||{}).filter(q=>q.ok).length,friends:P.fr.length,avatarsBought:P.bought.length,customCats:P.customCats.length,letterCount:(P.letters||[]).length,nbWords:(P.nb||[]).length,jStars:typeof jStars==='function'?jStars():0,bw:typeof bwInit==='function'?bwInit():0}[k]??(st[k]||0)}
function addCoins(n){n=Math.max(0,Math.min(6000,Math.floor(+n||0)));P.coins=Math.min(CAP.coins,P.coins+n);bump('coinsEarned',n)}
/* 🏆 الإنجاز بيتفتح لوحده، بس هديته بتستلمها بإيدك من صفحة الإنجازات (واحدة واحدة أو «اجمع الكل») */
function coinBurst(c){try{const d=document.createElement('div');d.className='cbst';d.innerHTML=`<b>+${c}</b>`+Array.from({length:8},(_,i)=>`<i style="--dx:${Math.round(Math.cos(i*.8)*70)}px;--dy:${-60-Math.round(Math.sin(i*1.3)*40)}px;animation-delay:${i*40}ms">🪙</i>`).join('');document.body.appendChild(d);setTimeout(()=>d.remove(),1500)}catch(e){}}
function achClaim(id){P.achR=P.achR||[];const i=P.achR.indexOf(id);if(i<0)return 0;const a=ACHS.find(x=>x.id===id);P.achR.splice(i,1);if(!a)return 0;addCoins(a.c);P.xp+=a.c;return a.c}
function checkAch(){const got=[];P.achR=P.achR||[];for(const a of ACHS){if(P.ach.includes(a.id))continue;if(stat(a.st)>=a.n){P.ach.push(a.id);P.achR.push(a.id);got.push(a)}}if(got.length){save();try{toast(`🏆 ${got.length>1?got.length+' إنجازات جديدة':'إنجاز جديد: '+got[0].name} — ادخل «الإنجازات» واستلم هديتك`)}catch(e){}try{bnavDraw()}catch(e){}}
  if(got.length){save();let i=0;const nx=()=>{if(i<got.length){const a=got[i++];toast(`${a.ic} إنجاز: ${a.name}  +${a.c} عملة`);setTimeout(nx,2900)}};nx()}return got}
const achName=id=>(ACHS.find(a=>a.id===id)||{}).name;

/* ====== التصحيح ====== */
const PHM={'ث':'س','ذ':'ز','ظ':'ز','ص':'س','ط':'ت','ض':'د','ق':'ك','ح':'ه','ع':'ا','غ':'خ'};
function phon(w,q){const raw=String(w||'').trim(),n=key(raw);let o=n[0]||'';for(let i=1;i<n.length;i++){if(q&&'ق'.includes(n[i]))continue;let c=PHM[n[i]]||n[i];if('اويهء'.includes(c))continue;if(c!==o[o.length-1])o+=c}return o}
const PQ={};function pqidx(d){if(PQ[d])return PQ[d];const m=new Map();D[d].split('،').forEach(w=>{const p=phon(w,1);if(p.length>=3&&!m.has(p))m.set(p,w.trim())});return PQ[d]=m}
const PIDX={};function pidx(d){if(PIDX[d])return PIDX[d];const m=new Map();D[d].split('،').forEach(w=>{const p=phon(w);if(p.length>=2&&!m.has(p))m.set(p,w.trim())});return PIDX[d]=m}
const ALSO={food:['sweet','bakery','breakfast','cheese','popular'],popular:['food','bakery','breakfast'],breakfast:['food','bakery','cheese','sweet'],sweet:['bakery'],bakery:['sweet'],drink:['juice'],juice:[],plant:['fruit','veg','spice'],fruit:[],veg:['spice'],city:['gov','region'],gov:['region'],country:[],celeb:['actor','singer','player'],actor:[],singer:[],brand:['carbrand','techbrand','fashbrand','foodbrand'],object:['kitchen','school','house','daily'],invention:['tool','instrument']};
const FOODC=['food','breakfast','sweet','bakery','juice','drink','popular','cheese'];
const CHEADS={food:['food','veg','breakfast','bakery','cheese','popular'],breakfast:['breakfast','food','bakery','cheese','sweet','drink'],sweet:['sweet','bakery','fruit','breakfast'],bakery:['bakery','sweet','breakfast'],juice:['juice','drink','fruit','spice'],drink:['drink','juice','fruit','spice'],cheese:['cheese','breakfast'],popular:['food','popular','breakfast','bakery','sweet','veg']};
const FOODD=['veg','fruit','food','spice','cheese','sweet','drink','juice','bakery','breakfast'];
const FX_EXTRA=new Set(['ثلج','ساقع','سخن','دافي','مثلج','فريش','طبيعي','صودا','فوار','مياه','ميه','ماء','شاي','قهوه','حليب','لبن','نعناع','ليمون','عسل','كريمه','فانيليا','شوكولاته','كاكاو','قرفه','زنجبيل','حبهان','هيل','مستكه','ورد','جوز الهند','لحمه','لحم','فراخ','دجاج','سمك','جمبري','زيت','سمن','زبده','صلصه','بيض','لبن','حليب','سكر','عسل','شوكولاته','شيكولاته','كريمه','قشطه','مكسرات','لوز','فستق','بندق','جوز','صوص','كاتشب','مايونيز','خل','ثوم','بصل','كبده','سجق','بسطرمه','لانشون','تونه','جبن','جبنه','رز','ارز','عيش','خبز','مكرونه','شعريه','خضار','خضروات','فواكه','نعناع','ليمون','تمر','زبيب','كريم','قرفه','فانيليا','كراميل','بطاطس','طحينه','حمص','فول','بسله','لحمه مفرومه','مفروم','فراخ مشويه','مشوي','مشويه','مقلي','مقليه','محشي','حار','حاره','بلدي','فرن','صوابع','شرائح','مكعبات','كفته','كباب','محمر','محمره','مسلوق','مسلوقه','مدخن','مدخنه','مخلل','مخلله','متبل','متبله','مقرمش','مقرمشه','كريسبي','بانيه','استربس','صينيه','طاجن','فته','خلطه','بشاميل','سوتيه','روستو','ستيك','مندي','مضغوط','زربيان','مطبوخ','مطبوخه','مسبك','مسبكه','مفروم','مفرومه','شاورما','برجر','فاهيتا','تكا','تندوري','كاري','مكشن','بلحمه','بالفراخ','مشكل','مشكله','مخلي','بالعظم','ضاني','بتلو','كندوز','بقري','جملي','بري','بلدي','فلاحي','اسكندراني','صعيدي','شامي','سوري','لبناني','مغربي','تركي','يوناني','ايطالي','هندي','صيني','حراق','سبايسي','بالدقه','دقه','شطه','فلفل','كمون','بقدونس','شبت','كزبره','ملوخيه','بامیه','باميه','فاصوليا','بطاطا','قلقاس','كرنب','كوسه','باذنجان','طماطم','جزر','عدس','فريك','برغل','كسكسي','عسل اسود','دبس','مربى','قشطه','زبادي','نوتيلا','لوتس','بستاشيو','فستق حلبي','جوز هند','موز','فراوله','مانجو','تفاح','برتقال','ليمون نعناع','قصب','سوداني','بسبوسه','كنافه','ايس كريم','ايسكريم','مكسرات','زعتر','سماق','دقيق','سمسم','طحينه','حلاوه','جبنه رومي','جبنه بيضا','موتزاريلا','شيدر','بيكون','هوت دوج','نقانق','بطاطس محمره','ميكس','سادة','ساده','صغير','كبير','وسط','عائلي'])
const MEATH=new Set(['ارنب','ارانب','حمام','حمامه','بط','بطه','وز','وزه','فراخ','فرخه','دجاج','دجاجه','ديك','ديك رومي','رومي','سمان','جمل','عجل','عجول','خروف','خرفان','ماعز','معزه','بقر','بقره','جاموس','جاموسه','سمك','سمكه','جمبري','كابوريا','استاكوزا','سبيط','كاليماري','بلطي','بوري','قراميط','مكرونه','فسيخ','رنجه','سردين','تونه','بربون','دنيس','قاروص','موسى','ثعبان بحر','حنشان','كبده','كلاوي','ممبار','كوارع','لسان','مخ','حلويات','طرب','فشه','لحمه','لحم','ضاني','بتلو','نعام','غزال','حمار وحشي','ديك بلدي','كتكوت','سلطعون','محار','بلح بحر','قواقع','حلزون','ضفادع','ارنب بري']);
const QUAL=new Set(['بري','بحري','نهري','افريقي','اسيوي','امريكي','اوروبي','استرالي','هندي','صيني','مصري','عربي','بلدي','رومي','قزم','عملاق','كبير','صغير','ابيض','اسود','احمر','اخضر','اصفر','ازرق','بني','رمادي','مرقط','مخطط','ذهبي','فضي','جبلي','صحراوي','قطبي','استوائي','الوان','ملون','زينه','بيتي','منزلي','مستأنس','وحشي','بنغالي','سيامي','شيرازي','هيمالايا','الماني','فرنسي','انجليزي','ايطالي','ياباني','كوري','تركي','روسي','برازيلي','كندي','عادي','طويل','قصير','شوكي','مائي','ليلي','نهاري','زاحف','طائر','بلدي','شمالي','جنوبي','شرقي','غربي','قديم','جديد','الكبير','الصغير','الكبرى','الصغرى','الجديده','القديمه','كبري','جديده','قديمه','بحريه','بريه']);
function qualOk(a,d){const tk=norm(a).split(' ').filter(Boolean);if(tk.length<2||tk.length>4||!IDX[d])return false;
  for(let h=Math.min(3,tk.length-1);h>=1;h--){if(!IDX[d].has(key(tk.slice(0,h).join(' '))))continue;if(tk.slice(h).every(t=>QUAL.has(key(t))||QUAL.has(key(t.replace(/^ال(?=..)/,'')))))return true}return false}
const _inD=(t,ds)=>{const k=key(t);if(!k||k.length<2)return false;return ds.some(d=>IDX[d]&&(IDX[d].has(k)))||FX_EXTRA.has(k)};
function compoundOk(a,heads){const tk=norm(a).split(' ').filter(Boolean);if(tk.length<2||tk.length>6)return false;
  for(let h=Math.min(3,tk.length-1);h>=1;h--){const head=tk.slice(0,h).join(' ');if(!heads.some(d=>IDX[d]&&IDX[d].has(key(head)))&&!(heads.includes('food')&&MEATH.has(key(head))))continue;
    const rest=tk.slice(h);let ok=true;for(let t of rest){if(['مع','علي','في','و','ب','بال','من','على'].includes(t))continue;let x=t.replace(/^و(?=..)/,'');x=x.replace(/^(بال|لل|ال|ب)(?=..)/,'');if(!(_inD(x,FOODD)||_inD(t,FOODD))){ok=false;break}}
    if(ok)return true}return false}
/* خانات مقفولة: قايمة ثابتة (المحافظات والبلاد والعواصم). مفيش بحث ولا ذكاء ولا قاموس لاعيبة يضيف فيها، عشان «الزقازيق» متتقبلش محافظة */
var CLOSED=new Set(['gov','country','capital']),CLOSEDD=new Set(['gov','country','capital']);
/* الخانات الحرة (ملهاش قاموس): فلتر للكلام اللي ملوش معنى */
var FREEOK=null;
function freeBad(a,c){const t=norm(a).trim(),ws=t.split(/\s+/).filter(Boolean);if(/(.)\1\1/.test(t.replace(/\s/g,'')))return'فيها حرف متكرر كتير ورا بعض';
  if(!ws.some(w=>w.length>=3))return'قصيرة أوي ومش مفهومة';
  if(ws.some(w=>w.length>=6&&!/[اويىةءآأإؤئ]/.test(w)))return'كلام ملوش معنى';
  if(!FREEOK){FREEOK=new Set();try{for(const d in IDX)for(const x of IDX[d].keys())for(const w of String(x).split(' '))if(w.length>=3)FREEOK.add(w)}catch(e){}['من','في','على','عشان','علشان','مع','عن','لما','لو','مش','كان','بتاع','اللي','الى','الي','انا','انت','هو','هي'].forEach(w=>FREEOK.add(w))}
  if(!(c&&c.b)&&ws.length>=3&&FREEOK.size>500){const kn=ws.filter(w=>FREEOK.has(w)||FREEOK.has(w.replace(/^ال/,''))||w.length<=3).length;if(kn===0)return'مفيش ولا كلمة مفهومة فيها'}
  return''}
async function freeJudge(cid,word,L){if(!CLOUD_URL||!navigator.onLine)return null;P.web=P.web||{};const c=catOf(cid),id='free:'+cbase(cid)+':'+key(word);if(id in P.web)return P.web[id];
  try{const j=await cloudCall({type:'judge',cat:c.name||String(cid),w:String(word).trim().slice(0,60),L:showL(L),id:P.id,free:1});if(j&&j.ok){P.web[id]=!!j.v;save();return!!j.v}}catch(e){}return null}
const VPFX={fish:/^(سمك|سمكة|سمكه|سمكت|قرش|القرش)\s+/,fruit:/^(فاكهة|فاكهه|فاكه|فاكهت|ثمرة|ثمره|ثمرت)\s+/,game:/^(لعبة|لعبه|لعبت|اللعبة|اللعبه)\s+/,cheese:/^(جبنة|جبنه|جبنت|جبن)\s+/,tool:/^(عدة|عده)\s+/,sick:/^(مرض|داء)\s+/};
setTimeout(()=>{try{if(P.lrnFix>=1)return;const bad=new Set();['nick','excuse','nerve','embar','wake','need','bored'].forEach(d=>{if(D[d])D[d].split('،').forEach(w=>bad.add(key(w)))});
  for(const c in (P.learned||{})){const d=(catOf(c)||{}).d;if(!d||['nick','excuse','nerve','embar','wake','need','bored'].includes(d))continue;const I=IDX[d];P.learned[c]=P.learned[c].filter(k=>!(bad.has(k)&&!(I&&I.has(k))))}
  for(const id in (P.web||{})){const [d,k]=id.split(':');if(k&&bad.has(k)&&!['nick','excuse','nerve','embar','wake','need','bored'].includes(d)&&!(IDX[d]&&IDX[d].has(k)))delete P.web[id]}P.lrnFix=1;save()}catch(e){}},3000);
function fzTok(a,w){const ta=norm(a).split(' ').filter(Boolean),tw=norm(w).split(' ').filter(Boolean);if(ta.length<2&&tw.length<2)return true;if(ta.length!==tw.length)return false;
  let diff=0;for(let i=0;i<ta.length;i++){const x=key(ta[i]),y=key(tw[i]);if(x===y)continue;diff++;if(y.length<4||lev(x,y)>1)return false}return diff<=1}
/* إملاء شائع غلط: بيتقبل ويتكتب بالصح */
const SPFIX={'تونا':'تونة','التونا':'التونة'};
function validate(cid,ans,L){
  let a=String(ans||'').trim();
  if(SPFIX[a])a=SPFIX[a];
  if(!a)return{s:'empty'};
  /* كلمة الصنف نفسها متتحسبش: «فاكهة موز» = «موز»، «لعبة الكراسي» = «الكراسي»، «سمك بلطي» = «بلطي».
     إلا لو الاسم كله اسم حقيقي في القاموس (فاكهة النجمة، سمك موسى) فبيتحسب بحرفه هو كمان */
  {const d=(catOf(cid)||{}).d,re=VPFX[d];if(re&&re.test(a)){const b=a.replace(re,'').trim();/* «قرش أبيض» اسم سمكة كامل: منشيلش «قرش» لو الاسم كله معروف */if(b.length>=2&&!(IDX[d]&&IDX[d].has(key(a)))&&!(/^(ال)?قرش\s/.test(a)&&qualOk(a,d))){a=b}}if((d==='fish'||d==='fruit')&&/^(سمك|سمكة|سمكه|اسماك|أسماك|فاكهة|فاكهه|فاكهه|فواكه)$/.test(a))return{s:'no',why:'اكتب اسم '+(d==='fish'?'السمكة':'الفاكهة')+' نفسها'}}
  const c=catOf(cid),lr=P.learned[cid]||[];
  if(!starts(a,L)){const kf=keyFull(a);
    if(c.d&&SECD.has(c.d)&&secStarts(a,L)){const kk=key(a);if(IDX[c.d].has(kk))return{s:'ok',canon:IDX[c.d].get(kk),k:kk}}
    if(norm(L)==='ا'&&isArt(a)&&((c.d&&IDX[c.d].has(kf))||lr.includes(kf)))return{s:'ok',canon:(c.d&&IDX[c.d].get(kf))||a,k:kf};
    return{s:'no',why:'لا تبدأ بحرف '+showL(L)}}
  if(norm(a).replace(/ /g,'').length<2||/[0-9a-z]/i.test(a))return{s:'no',why:'إجابة غير صالحة'};
  const k=key(a);
  const cl=CLOSED.has(cbase(cid));
  if(!cl&&lr.includes(k))return{s:'ok',canon:a,k,note:'اتقبلت قبل كده'};
  if(!cl&&P.shared&&(P.shared[cid]||[]).includes(k))return{s:'ok',canon:a,k,note:'📚 من قاموس اللاعبين'};
  if(!c.d){const inL=c.b&&IDX[c.b]&&IDX[c.b].has(k);if(inL)return{s:'ok',canon:a,k};const bad=freeBad(a,c);if(bad)return{s:'no',why:bad};
    const fv=(P.web||{})['free:'+cbase(cid)+':'+k];if(fv===false)return{s:'no',why:'الحكم الذكي شاف إنها مش مناسبة للخانة',obj:true};
    return{s:'ok',canon:a,k,open:fv!==true,note:fv===true?'اتأكدنا منها':(G&&G.players&&G.players.filter(p=>!p.bot).length>1?'⚖️ خانة حرة: لو مش مقبولة دوس رفض':'خانة حرة')}}
  if(!cl&&P.web&&P.web[c.d+':'+k]===true)return{s:'ok',canon:a,k,note:'🔎 اتأكدنا منها بالبحث'};
  /* التصحيح التلقائي في الإجابات اللي من كذا كلمة: كل كلمة لوحدها لازم تبقى قريبة جدًا (حرف واحد بالكتير، ومش في كلمة قصيرة).
     قبل كده «جبخ البحر» و«خنب البحر» كانوا بيتصححوا لأسماك تانية عشان «البحر» شايلة الإجابة كلها */
  const tryDict=d=>{const w=tryDict0(d);if(!w||IDX[d].has(k))return w;return fzTok(a,w)?w:null};
  const tryDict0=d=>{const m=IDX[d];if(m.has(k))return m.get(k);
    const names=['boy','girl','player'].includes(d),min=names?6:5;
    if(k.length>=min){let best=null,bd=9;for(const [kk,w] of m){if(kk[0]!==k[0]||Math.abs(kk.length-k.length)>2)continue;const dd=lev(k,kk);if(dd<bd){bd=dd;best=w}}
      if(best&&(bd<=1||(bd<=2&&k.length>=8)))return best}
    const near=w=>Math.abs(key(w).length-k.length)<=1;const ph=phon(k),pm=pidx(d);if(ph.length>=3&&pm.has(ph)){const w=pm.get(ph);if((key(w)[0]===k[0]||phon(w)[0]===ph[0])&&near(w))return w}
    if(!names&&ph.length>=4){let best=null,bd=9;for(const [pp,w] of pm){if(pp[0]!==ph[0]||Math.abs(pp.length-ph.length)>1||!near(w))continue;const dd=lev(ph,pp);if(dd<bd){bd=dd;best=w}}if(best&&bd<=1)return best}
    if(!names){const pq=phon(k,1),qm=pqidx(d);if(pq.length>=3&&qm.has(pq)&&near(qm.get(pq)))return qm.get(pq);if(pq.length>=4){let best=null,bd=9;for(const [pp,w] of qm){if(pp[0]!==pq[0]||Math.abs(pp.length-pq.length)>1||!near(w))continue;const dd=lev(pq,pp);if(dd<bd){bd=dd;best=w}}if(best&&bd<=1)return best}}
    return null};
  if(IDX[c.d].has(k))return{s:'ok',canon:IDX[c.d].get(k),k};
  for(const d2 of (ALSO[c.id]||[]))if(IDX[d2]&&IDX[d2].has(k))return{s:'ok',canon:IDX[d2].get(k),k};
  const elsewhere=Object.keys(D).some(d2=>d2!==c.d&&IDX[d2].has(k));
  let w=elsewhere?null:tryDict(c.d);
  if(w&&key(w)===k)return{s:'ok',canon:w,k};
  if(/\s/.test(a)&&!FOODC.includes(c.id)&&qualOk(a,c.d))return{s:'ok',canon:a,k,note:'✅ إجابة مركّبة منطقية'};
  if(FOODC.includes(c.id)&&/\s/.test(a)&&compoundOk(a,CHEADS[c.id]||[c.d]))return{s:'ok',canon:a,k,note:'🍽 إجابة مركّبة مقبولة'};
  if(w)return{s:'ok',canon:w,k:key(w),note:key(w)!==k?'صُححت إلى «'+w+'»':''};
  if(c.id==='breakfast'){for(const d2 of ['food','bakery','cheese']){w=tryDict(d2);if(w)return{s:'ok',canon:w,k:key(w),note:'مقبولة (ممكن تتاكل على الفطار)'}}}
  if(FOODC.includes(c.id)&&/\s/.test(a)&&compoundOk(a,CHEADS[c.id]||[c.d]))return{s:'ok',canon:a,k,note:'🍽 إجابة مركّبة مقبولة'};
  if(c.id==='country'&&!wordsFor('country',L).length){w=tryDict('region');if(w)return{s:'ok',canon:w,k:key(w),note:'مفيش دولة بالحرف ده، فاتقبلت كمحافظة/منطقة'}}
  return{s:'no',why:'غير موجودة في قاموس الخانة',obj:true};
}

/* ====== البحث الذكي (ويكيبيديا العربية) ====== */
const HINTS={sick:['مرض','أمراض','عدوى','عرض','أعراض','التهاب','فيروس','طب','الطب','داء','سرطان','حمى','متلازمة','ألم'],grain:['حبوب','بذور','بقوليات','مكسرات','توابل','عطارة','نبات'],bird:['طائر','طيور','عصفور','جنس من الطيور'],insect:['حشرة','حشرات','مفصليات'],color:['لون','ألوان','درجة لونية'],egplayer:['لاعب كرة قدم مصري','لاعب مصري','كرة القدم','مصري'],fish:['سمك','أسماك','سمكة','بحري','بحرية','نهري','مأكولات بحرية','رخويات','قشريات'],club:['نادي','كرة القدم','فريق','رياضي','دوري'],capital:['عاصمة','مدينة'],egplace:['مصر','القاهرة','منطقة','حي','مدينة','معبد','مسجد','قصر','محافظة','أثري','شاطئ'],instrument:['آلة','موسيقية','موسيقى','وترية','نفخ','إيقاع'],body:['عضو','الجسم','تشريح','عظم','عضلة','غدة','جهاز'],game:['لعبة','ألعاب','فيديو','الأطفال','لوحية'],tool:['أداة','أدوات','عدة','آلة','يستخدم','تستخدم'],boy:['اسم','علم','مواليد','مذكر','أسماء أعلام','لاعب','ممثل','كاتب','شاعر','سياسي','مغني','ذكر'],girl:['اسم','علم','مواليد','مؤنثة','أسماء أعلام','ممثلة','مغنية','كاتبة','امرأة','أنثى','مؤنث'],
 animal:['حيوان','نوع','فصيلة','جنس','طائر','طيور','سمك','أسماك','زواحف','حشرة','حشرات','ثدييات','كائن','رتبة'],plant:['نبات','نبتة','شجرة','شجيرة','أشجار','جنس','فصيلة','زهرة','زهور','عشب','عشبة','نباتات'],
 object:['أداة','جهاز','آلة','قطعة','تستخدم','يستخدم','وعاء','أثاث','لباس','ملابس','مصنوع','أدوات'],food:['طبق','أكلة','وجبة','طعام','أطعمة','مطبخ','يحضر','تحضر','يطهى','حلوى','خبز','شوربة','حساء','أطباق'],
 country:['دولة','بلد','جمهورية','مملكة','إمارة','سلطنة'],city:['مدينة','محافظة','قرية','عاصمة','بلدة','مركز','ولاية','منطقة','مدن'],job:['مهنة','وظيفة','عمل','يعمل','حرفة','مهن'],
 sweet:['حلوى','حلويات','حلو','كعك','سكر','عجينة'],drink:['مشروب','شراب','عصير','يشرب','مشروبات'],fruit:['فاكهة','ثمرة','ثمار','فواكه'],veg:['خضار','خضروات','خضراوات','نبات','بقول'],
 cheese:['جبن','جبنة','أجبان','حليب'],spice:['توابل','تابل','بهار','بهارات','نبات'],breakfast:['طعام','أكلة','طبق','فطور','إفطار','وجبة'],juice:['عصير','فاكهة','مشروب'],bakery:['خبز','مخبوزات','معجنات','عجين','فطيرة','فطائر'],
 player:['لاعب','كرة القدم','نادي','منتخب'],invention:['اختراع','جهاز','آلة','اخترع','تقنية','أداة','أدوات','يستخدم','تستخدم','ابتكر','وسيلة','معدات','ميكانيكية','كهربائي'],carbrand:['سيارات','شركة سيارات','ماركة','موتوسيكل'],techbrand:['شركة','إلكترونيات','موبايل','أجهزة'],fashbrand:['ماركة','أزياء','ملابس','ساعات'],foodbrand:['ماركة','شركة','أغذية','مشروبات','مطاعم'],brand:['شركة','علامة تجارية','ماركة','مؤسسة'],lang:['لغة','لغات','لهجة'],sport:['رياضة','لعبة','رياضات','بطولة']};
async function wiki(params,ms=5000,host='ar.wikipedia.org'){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms);
  try{const r=await fetch('https://'+host+'/w/api.php?format=json&origin=*&'+params,{signal:ctl.signal});return await r.json()}finally{clearTimeout(t)}}
async function webCheck(d,word){
  P.web=P.web||{};const id='2:'+d+':'+key(word);if(id in P.web)return P.web[id];
  const hints=HINTS[d]||[],w=String(word).trim(),k=key(w),hasHint=t=>hints.some(h=>norm(t||'').includes(norm(h)));
  const vars=[...new Set([w,w.replace(/ه$/,'ة'),w.replace(/ة$/,'ه'),isArt(w)?w.slice(2):'ال'+w])].slice(0,4);
  const wp=async()=>{const j=await wiki('action=query&redirects=1&prop=extracts&exintro=1&explaintext=1&exchars=700&titles='+encodeURIComponent(vars.join('|')));
    if(Object.values((j.query||{}).pages||{}).some(pg=>!('missing' in pg)&&hasHint(pg.extract)))return true;
    /* بحث بالكلمة لوحدها وبالكلمة + نوع الخانة (زي «سواق مهنة») عشان يلاقي الكلمات المصرية */const [j2a,j2b]=await Promise.all([w,w+' '+(hints[0]||'')].map(q=>wiki('action=query&generator=search&gsrlimit=6&prop=extracts&exintro=1&explaintext=1&exchars=500&gsrsearch='+encodeURIComponent(q)).catch(()=>({})))),j2={query:{pages:Object.assign({},(j2a.query||{}).pages,(j2b.query||{}).pages)}};
    return Object.values((j2.query||{}).pages||{}).some(pg=>{const t=key(pg.title.replace(/\s*\(.*\)$/,'')),first=key(pg.title.split(/[ (]/)[0]);return(t===k||((d==='boy'||d==='girl')&&first===k))&&hasHint(pg.extract)})};
  const wd=async()=>{const j=await wiki('action=wbsearchentities&language=ar&uselang=ar&limit=8&search='+encodeURIComponent(w),5000,'www.wikidata.org');
    return(j.search||[]).some(x=>key(x.label||'')===k&&hasHint(x.description||''))};
  const wk=async()=>{const j=await wiki('action=query&redirects=1&prop=categories&cllimit=50&titles='+encodeURIComponent(vars.join('|')),5000,'ar.wiktionary.org');
    return Object.values((j.query||{}).pages||{}).some(pg=>!('missing' in pg)&&(pg.categories||[]).some(c=>hasHint(c.title)))};
  // مصادر إضافية: ويكيبيديا المصرية، ويكي بيانات بالمصري وبالأسماء البديلة، بحث النصوص، وبحث القاموس
  const arz=async()=>{const j=await wiki('action=query&redirects=1&prop=extracts&exintro=1&explaintext=1&exchars=700&titles='+encodeURIComponent(vars.join('|')),5000,'arz.wikipedia.org');
    return Object.values((j.query||{}).pages||{}).some(pg=>!('missing' in pg)&&hasHint(pg.extract))};
  const wdz=async()=>{const j=await wiki('action=wbsearchentities&language=arz&uselang=ar&limit=8&search='+encodeURIComponent(w),5000,'www.wikidata.org');
    return(j.search||[]).some(x=>(key(x.label||'')===k||key((x.match||{}).text||'')===k)&&hasHint(x.description||''))};
  const wda=async()=>{const j=await wiki('action=wbsearchentities&language=ar&strictlanguage=false&uselang=ar&type=item&limit=12&search='+encodeURIComponent(w),5000,'www.wikidata.org');
    return(j.search||[]).some(x=>key((x.match||{}).text||'')===k&&hasHint(x.description||''))};
  const srs=async()=>{const j=await wiki('action=query&list=search&srlimit=8&srprop=snippet&srsearch='+encodeURIComponent('"'+w+'"'));
    return((j.query||{}).search||[]).filter(x=>{const sn=norm(String(x.snippet||'').replace(/<[^>]+>/g,''));return sn.includes(norm(w))&&hasHint(sn)}).length>=2};
  const wks=async()=>{const j=await wiki('action=query&generator=search&gsrlimit=5&prop=categories&cllimit=50&gsrsearch='+encodeURIComponent(w),5000,'ar.wiktionary.org');
    return Object.values((j.query||{}).pages||{}).some(pg=>key(pg.title)===k&&(pg.categories||[]).some(c=>hasHint(c.title)))};
  /* الصفات (زي «غبي») مش جماد ولا أكلة: لو ويكاموس بيقول إنها صفة نرفض */
  const adj=async()=>{const j=await wiki('action=query&redirects=1&prop=categories&cllimit=50&titles='+encodeURIComponent(vars.join('|')),5000,'ar.wiktionary.org');
    return Object.values((j.query||{}).pages||{}).some(pg=>!('missing' in pg)&&(pg.categories||[]).some(c=>/(صفات|نعوت|صفة)/.test(c.title))&&!(pg.categories||[]).some(c=>/أسماء/.test(c.title)))};
  const BROAD=['object','kitchen','school','house','daily','invention','tool','travel','bag','street'];
  let rs;
  if(BROAD.includes(d)){/* الخانات الواسعة: لازم مصدرين أقوياء يتفقوا، من غير بحث النصوص العام */
    const [a0,...r2]=await Promise.all([adj(),wp(),wd(),wk(),wks()].map(p=>p.catch(()=>null)));if(a0===true)rs=false;else{const n=r2.filter(x=>x===true).length;rs=n>=2?true:r2.every(x=>x===null)?null:false}}
  else{const a0=['food','sweet','fruit','veg','plant','animal','drink','sea','fly'].includes(d)?await adj().catch(()=>null):null;rs=a0===true?false:await anyTrue([wp(),wd(),wk(),arz(),wdz(),wda(),srs(),wks()])}
  if(rs===null)return null;
  const ok=rs===true;
  P.web[id]=ok;const ks=Object.keys(P.web);if(ks.length>800)delete P.web[ks[0]];save();return ok;
}
async function verifyRound(r){
  const L=G.letters[r],todo=[];
  const solo=G.players.filter(p=>!p.bot).length<=1;G.players.forEach((p,i)=>G.cats.forEach(c=>{if(p.bot)return;/* غلطات الكمبيوتر المقصودة متروحش للحكم الذكي ولا لقاموسك */const a=G.ans[r][i][c];const v=validate(c,a,LP(r,i,c));const d=catOf(c).d;if(v.s==='no'&&v.obj&&d)todo.push([d,a,i,c,LP(r,i,c)]);else if(solo&&!d&&v.s==='ok'&&v.open)todo.push(['',a,i,c,LP(r,i,c)])}));
  if(!todo.length)return;
  show(`<div class="card center vfy"><div class="vfyl"><span class="vfyr"></span><span class="vfyi">🔍</span></div><h2>بنتأكد من الإجابات</h2><p class="mute small" style="margin:4px 0 12px">${todo.length} إجابة مش في القاموس، بندوّر عليها في المصادر…</p>
   <div class="vfyw">${todo.slice(0,14).map(([d,a,i,c],j)=>`<span class="vfyc" id="vf${j}"><b>${esc(a)}</b><small>${esc(catOf(c).name)}</small><i></i></span>`).join('')}</div></div>`,'verify');
  const res=await Promise.race([Promise.all(todo.map(([d,a,i,c,LL],j)=>(d?smartCheck(c,a,LL):freeJudge(c,a,LL)).then(v=>{const e=document.getElementById('vf'+j);if(e)e.classList.add(v?'ok':'no');return v}))),new Promise(r=>setTimeout(()=>r(null),12000))]);
  if(res)todo.forEach(([d,a,i,c],j)=>{if(res[j]&&d){shareWord(c,a,'search');if(i===G.meI)bump('webFinds')}});
}
/* حكم ذكي: لو الكلمة مش في القاموس ولا لقيناها بالبحث، بنسأل الذكاء الاصطناعي */
async function aiJudge(cid,word,L,force){if(!CLOUD_URL||!navigator.onLine)return null;P.web=P.web||{};const c=catOf(cid),d=c.d,k=key(word),id=d+':'+k,nid='ai:'+cid+':'+k;
  if(P.web[id]===true)return true;if(P.web[nid]===false&&!force)return false;
  try{const j=await cloudCall({type:'judge',cat:c.name||String(cid),w:String(word).trim().slice(0,40),L:showL(L),id:P.id});
    if(j&&j.ok){if(j.v){P.web[id]=true;delete P.web[nid];shareWord(cid,word,'ai')}else P.web[nid]=false;const ks=Object.keys(P.web);if(ks.length>800)delete P.web[ks[0]];save();return!!j.v}}catch(e){}return null}
/* بيرجع true أول ما أي مصدر يأكد، false لو كلهم ردوا ومحدش أكد، null لو كلهم فشلوا */
function anyTrue(ps){return new Promise(res=>{let left=ps.length,anyOk=false;if(!left)return res(null);ps.forEach(p=>Promise.resolve(p).then(v=>{anyOk=true;if(v===true)res(true)},()=>{}).finally(()=>{if(--left===0)res(anyOk?false:null)}))})}
/* البحث الذكي: كل المصادر (8 مصادر معرفة + حكم ذكي + حكم ذكي ببحث جوجل) بيشتغلوا مع بعض في نفس الوقت */
async function smartCheck(cid,word,L){const d=catOf(cid).d;if(CLOSED.has(cbase(cid)))return false;
  const web=Promise.race([webCheck(d,word),new Promise(r=>setTimeout(()=>r(null),7000))]).catch(()=>null);
  const r=await anyTrue([web.then(v=>v===true?true:Promise.reject()),aiJudge(cid,word,L).then(v=>v===true?true:Promise.reject())]);
  if(r===true){P.web=P.web||{};P.web[d+':'+key(word)]=true;save();return true}
  return(await web)===false?false:null}
const afterRound=fn=>{const r=G.r;verifyRound(r).catch(()=>{}).finally(()=>{if(G&&G.r===r)fn()})};

