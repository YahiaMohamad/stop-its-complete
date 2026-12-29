/* ===== 🖼 معلومة حزّر فزّر: أسامي الناس، والتشكيل، والصورة المعبّرة ===== */
/* أسامي الولاد والبنات: من غير أي بحث. «تامر» مرة جاب إنه «جنس نباتات بقولية». (اللاعيبة بيتبحث عنهم عادي) */
const WINAME={boy:['👦','اسم مذكر'],girl:['👧','اسم مؤنث'],nick:['🏷️','لقب']};
const wiPerson=c=>{const d=(catOf(c)||{}).d||c;return WINAME[d]||WINAME[c]||null};
const wiPersonCard=(w,c)=>{const n=wiPerson(c);return`<div class="wic winame"><div class="wih">${n[0]} «${esc(w)}»</div><div class="wib">${n[1]}</div></div>`};
/* من غير تشكيل: «اللِّتْشِيَّة» ← «اللتشية». بنشيله وقت العرض، فالمعلومات القديمة المحفوظة كمان بتتنضف */
const wiPlain=t=>String(t||'').normalize('NFC').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g,'');
/* الأكل والزرع: صفحة ويكيبيديا ساعات صورتها الشجرة من بعيد، وإحنا عايزين التمرة نفسها من قريب.
   بنحكم من اسم ملف الصورة (ويكيميديا بتسمّي الملفات بوصفها)، ولو طلعت شجرة أو خريطة بندوّر على واحدة أحسن */
const WIEAT={fruit:'fruit',veg:'vegetable',juice:'fruit',grain:'seeds',spice:'spice'};
const WIBAD=/(dried|dehydrated|сушен|сушён|juice|drink|cookies?|chocolate|bread|dumplings|appetizers|nematodes|smoothie|beverage|cocktail|pickle|jam|canned|fruiting habit|tree|trees|orchard|plantation|forest|garden|flower|flowers|blossom|bloom|inflorescence|leaf|leaves|foliage|bark|trunk|seedling|sapling|bush|shrub|field|habitus|habitat|map|distribution|range|locator|logo|flag|diagram|chart|graph|production|illustration|drawing|painting|koehler|köhler|blanco|botanical|herbarium|stamp|icon|symbol)/i;
const WIGOOD=/(fruit|fruits|peeled|cut|slice|sliced|half|halves|halved|single|cross.?section|section|whole|ripe|close.?up|macro|isolated|white background|berries|bowl|basket|market|vegetable|vegetables|bulb|pods?|roots?)/i;
const wiFile=u=>{try{const p=String(u).split('?')[0].split('/');let f=p.pop();if(p.includes('thumb'))f=p.pop()||f;return decodeURIComponent(f).replace(/_/g,' ')}catch(e){return''}};
/* بذور: كويسة للعطارة والحبوب بس. الخيار والبقدونس كانت صورتهم بذور */
let WISEED=false;
const wiScore=f=>/seeds?\b/i.test(f)?(WISEED?2:-3):/\.(svg|gif|ogg|webm|pdf|tiff?)$/i.test(f)?-9:(WIBAD.test(f)?-3:0)+(WIGOOD.test(f)?2:0);
async function wiSyn(w,bare,cn,hit){const kd=String(cn).replace(/^(اسم|نوع|شيء|ماركة) /,''),j=await wiki('action=query&generator=search&gsrlimit=8&gsrsearch='+encodeURIComponent('"'+bare+'" '+kd)+'&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=360&pilimit=8&exintro=1&explaintext=1&exchars=500&exlimit=8',5000);
  const b=norm(bare),ok=new Set([b,'ال'+b]);
  /* الكلمة لازم تكون اسم تاني للشيء («لقمة القاضي أو العوامة»)، مش مجرد مذكورة في وصفه («حلوى عليها قطر» مش هي القطر) */
  const alias=ex=>{const T=norm(wiPlain(ex).slice(0,220)).split(/[^\u0600-\u06FF]+/).filter(Boolean);return T.some((x,i)=>ok.has(x)&&(i===0?/^(او|هي|هو)$/.test(T[1]||''):/^(او|تسمي|يسمي|وتسمي|ويسمي|باسم|تعرف|يعرف|وتعرف|ويعرف)$/.test(T[i-1])))};
  return Object.values((j.query||{}).pages||{}).sort((x,y)=>(x.index||0)-(y.index||0)).find(p=>p.thumbnail&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.thumbnail.source)&&alias(String(p.extract||''))&&hit(p.extract||''))||null}
const wiEnPic=async t=>{const j=await wiki('action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=360&titles='+encodeURIComponent(t),5000,'en.wikipedia.org');const p=Object.values((j.query||{}).pages||{})[0];return p&&p.thumbnail&&p.thumbnail.source||''};
const wiMap=t=>{const o={};t.split('|').forEach(l=>{const [a,b]=l.split('=');a.split(',').forEach(w=>o[w]=b)});return o};
const WIPF=wiMap(`عوامة,عوامات,لقيمات=Lokma|براونيز,براوني=Chocolate brownie|ماكرون=Macaron|بيتيفور=Petit four|سحلب=Salep|سوربيه=Sorbet|شتروديل=Strudel|لوليبوب,مصاصة=Lollipop|ترافل=Chocolate truffle|لوكوم,حلقوم,ملبن=Turkish delight|كرمبل=Crumble|مكروت=Makroudh|بسكوتي=Biscotti|كاندي=Candy|خشاف=Khoshaf|مكسرات=Nut (fruit)|بودينج=Pudding|كريب=Crêpe|كاسترد=Custard|مارشميلو,مارشملو=Marshmallow|نوجا=Nougat|وافل=Waffle|دونات,دونتس=Doughnut|سينابون=Cinnamon roll|جيلي=Gelatin dessert|كوكيز=Cookie|مافن=Muffin|تشوروس=Churro|بوظة,بوزة=Booza|معمول=Ma'amoul|قطايف=Qatayef|بقلاوة,باكلافا=Baklava|كحك=Kahk|فطير,مشلتت=Feteer meshaltet|سمسمية=Sesame seed candy|فولية=Brittle (food)|شوكولاتة=Chocolate|فادج,فدج=Fudge|جاتوه=Cake|بصل=Onion|ثوم=Garlic|سبانخ=Spinach|ليمون=Lemon|خروب=Carob|كستناء=Chestnut|شطة=Chili pepper|فلفل=Capsicum|جزر=Carrot|شمام,كانتلوب,كنتالوب=Cantaloupe|كمثرى,إجاص=Pear|كرز,كريز=Cherry|نكتارين=Nectarine|بلوبيري=Blueberry|ذرة=Maize|جوز=Walnut|سوداني=Peanut|حليب,لبن=Milk|قرفة=Cinnamon|شربات=Sharbat (drink)|زبادي=Yogurt|موكا=Caffè mocha|ماتشا=Matcha|قصب=Sugarcane|تين=Fig|مستكة=Mastic (plant resin)|زعتر=Thyme|حلبة=Fenugreek|ترمس=Lupin bean|أوكرا=Okra|ساموسا=Samosa|سموزي,سموذي=Smoothie|صودا=Soft drink|كوكتيل=Juice`),
  WIPA=wiMap(`ديك=Rooster|فراخ=Chicken|زغلول=Squab|عقرب=Scorpion|جمبري=Shrimp|دلدل=Porcupine|وومبات=Wombat|نعامة=Common ostrich|قراد,قرادة=Tick|دبان,دبانة=Housefly|صرصار=Cockroach|مارلين=Marlin|أنشوجة,انشوجة=Anchovy|أنقليس=Eel|صافي=Siganus|بلطي=Nile tilapia|موسى=Sole (fish)|خروف,نعجة=Sheep|يعسوب=Dragonfly`);
/* الاسم الواحد ليه معنى في كل خانة («سحلب» مشروب وزهرة)، فالأكل ليه قايمة والحيوانات قايمة */
const wiPicOf=(w,d)=>['animal','bird','insect','fish'].includes(d)?WIPA[w]:['sweet','food','bakery','drink','breakfast','juice','fruit','veg','grain','spice'].includes(d)&&!(w==='ترافل'&&d==='grain')?WIPF[w]:null;
/* صور ممنوعة مهما حصل: رسومات أنبياء أو رموز دينية («موسى» في الحيوانات، والمقصود سمك موسى، كانت جايبة رسمة)، وخمور، وخرايط وأعلام مكان الشيء */
const WINOPE=/\b(moses|jesus|christ|prophet|muhammad|mohammed|saint|virgin|madonna|crucifix|church|cathedral|angel|buddha|krishna|shiva|ganesh|bible|gospel|mojito|cocktail|wine|beer|whisky|vodka|flags?|arabic-shells-dips)\b|أعلام|كنيسة|نبي/i;
const wiSafe=u=>u&&!WINOPE.test(wiFile(u))?u:'';
const WIEN={'مانجو':'Mango','مانجا':'Mango','منجا':'Mango','جوافة':'Guava','بطيخ':'Watermelon','بطيخة':'Watermelon','شمام':'Cantaloupe'};
async function wiBetterImg(d,cur,tt,host,en0,la){const kind=WIEAT[d];if(!kind||!tt)return cur;WISEED=d==='grain'||d==='spice';const cs=cur?wiScore(wiFile(cur)):-5;if(cs>=2)return cur;
  try{let en=en0||tt;if(!en0&&host!=='en.wikipedia.org'){const j=await wiki('action=query&redirects=1&prop=langlinks&lllang=en&titles='+encodeURIComponent(tt),4000,host);const p=Object.values((j.query||{}).pages||{})[0];en=p&&p.langlinks&&p.langlinks[0]&&p.langlinks[0]['*'];if(!en)return cur}
    /* اسم الملف لازم فيه اسم الشيء نفسه: البطيخ جاله صورة «شمام مقرن» لأنها كانت في نفس الصفحة */
    const nk=en.toLowerCase().replace(/\s*\(.*\)$/,'').split(/[^a-z]+/).filter(t=>t.length>2).map(t=>t.replace(/(es|s|y)$/,'')),l2=String(la||'').toLowerCase(),rel=f=>{f=f.toLowerCase();return nk.some(t=>f.includes(t))||(l2&&f.includes(l2))||(nk.includes('lychee')&&f.includes('litchi'))};
    const best=(q,min)=>{const L=Object.values(((q||{}).query||{}).pages||{}).map(x=>({i:x.index||0,f:String(x.title||'').replace(/^[^:]*:/,''),u:x.imageinfo&&x.imageinfo[0]&&x.imageinfo[0].thumburl})).filter(x=>x.u&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(x.u)).map(x=>Object.assign(x,{s:wiScore(x.f)})).filter(x=>x.s>=min&&rel(x.f)).sort((a,b)=>b.s-a.s||a.i-b.i);return L[0]};
    /* ١) الصورة الرئيسية في الإنجليزي ٢) باقي صور نفس الصفحة ٣) بحث في مخزن صور ويكيميديا باسم الشيء */
    const ii='&prop=imageinfo&iiprop=url&iiurlwidth=360';
    const [m,pgs]=await Promise.all([wiki('action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=360&titles='+encodeURIComponent(en),4500,'en.wikipedia.org').catch(()=>({})),wiki('action=query&redirects=1&generator=images&gimlimit=50&titles='+encodeURIComponent(en)+ii,4500,'en.wikipedia.org').catch(()=>({}))]);
    const mp=Object.values((m.query||{}).pages||{})[0],mu=mp&&mp.thumbnail&&mp.thumbnail.source;
    if(mu&&wiScore(wiFile(mu))>=2)return mu;
    const a=best(pgs,2);if(a)return a.u;
    const c=best(await wiki('action=query&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch='+encodeURIComponent('"'+en.replace(/\s*\(.*\)$/,'')+'" '+kind)+ii,4500,'commons.wikimedia.org'),2);if(c)return c.u;
    return mu&&wiScore(wiFile(mu))>cs?mu:cur}catch(e){return cur}}
