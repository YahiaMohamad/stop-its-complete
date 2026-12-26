<script>
(()=>{
/* ⏸ توقيف الجيم: ساعة اللعبة نفسها بتقف وقت التوقيف. كل عدادات الألعاب بتحسب من Date.now، فكلها بتقف مع بعض.
   ده Date خاص بكود اللعبة بس، والمكتبات اللي برّه (الأونلاين وفايربيز) بتفضل على الساعة الحقيقية */
const RDate=window.Date,RNOW=()=>RDate.now(),PZ={on:0,t0:0,off:0,by:'',who:''};
const Date=class extends RDate{static now(){return RNOW()-PZ.off-(PZ.on?RNOW()-PZ.t0:0)}};
/* وكمان setTimeout بتاع كود اللعبة ماشي على نفس الساعة: أي حاجة متأجلة (حركة الكمبيوتر، نهاية سؤال، الجولة الجاية) بتستنى لحد ما الجيم يكمّل.
   الأرقام بتبدأ من مليار عشان متتلخبطش مع تايمرات المتصفح الحقيقية */
const RST=window.setTimeout.bind(window),RCT=window.clearTimeout.bind(window),PZTM=new Map();let PZTN=1e9;
const setTimeout=(f,ms,...a)=>{if(typeof f!=='function')return RST(f,ms);const id=++PZTN,w=Math.max(0,+ms||0),due=Date.now()+w;
  const go=()=>{const l=due-Date.now();if(PZ.on||l>4){PZTM.set(id,RST(go,PZ.on?250:l));return}PZTM.delete(id);f(...a)};PZTM.set(id,RST(go,w));return id};
const clearTimeout=id=>{const r=PZTM.get(id);if(r!=null){RCT(r);PZTM.delete(id)}else if(!(id>1e9))RCT(id)};
/* ====== البيانات ====== */
const SK='stop_its_complete_v2',OLD='autobus_complete_v1';
const LETTERS='ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
const HARD=['ث','ذ','ض','ظ'];
const showL=l=>l==='ا'?'أ':l;
const D=window.SIC_WORDS||{};
const G1='تقليدية',G2='طعام وحلويات',G3='ثقافة ومعرفة',G4='متنوعة ومبتكرة',G5='مضحكة وصعبة',G6='خاناتي';
const CATS=[
['boy','اسم ولد',G1,'boy'],['girl','اسم بنت',G1,'girl'],['animal','حيوان',G1,'animal'],['plant','نبات',G1,'plant'],['object','جماد',G1,'object'],['food','أكلة',G1,'food'],['country','بلد',G1,'country'],['city','مدينة',G1,'city'],['gov','محافظة',G1,'gov'],['job','مهنة',G1,'job'],
['sweet','اسم حلوى',G2,'sweet'],['drink','مشروب',G2,'drink'],['fruit','فاكهة',G2,'fruit'],['veg','خضار',G2,'veg'],['cheese','نوع جبن',G2,'cheese'],['spice','نوع توابل',G2,'spice'],['breakfast','وجبة إفطار',G2,'breakfast'],['popular','أكلة شعبية',G2,'food'],['juice','نوع عصير',G2,'juice'],['bakery','مخبوزات',G2,'bakery'],
['celeb','شخصية مشهورة',G3],['player','لاعب كرة قدم',G3,'player'],['actor','ممثل',G3],['singer','مطرب',G3],['movie','فيلم',G3],['series','مسلسل',G3],['book','كتاب',G3],['invention','اختراع',G3,'invention'],['brand','ماركة تجارية',G3,'brand'],['carbrand','ماركة عربيات',G3,'carbrand'],['techbrand','ماركة موبايلات وأجهزة',G3,'techbrand'],['fashbrand','ماركة لبس وساعات',G3,'fashbrand'],['foodbrand','ماركة أكل ومشروبات',G3,'foodbrand'],['lang','لغة',G3,'lang'],['sport','رياضة',G3,'sport'],['cartoon','شخصية كرتونية',G3],
['kitchen','شيء في المطبخ',G4,null,'object'],['school','شيء في المدرسة',G4,null,'object'],['street','شيء في الشارع',G4,null,'object'],['sea','شيء تجده في البحر',G4,null,'animal'],['red','شيء لونه أحمر',G4,null,'fruit'],['daily','شيء نستخدمه يوميًا',G4,null,'object'],['wear','شيء يمكن ارتداؤه',G4],['fly','شيء يطير',G4,null,'animal'],['sound','شيء يصدر صوتًا',G4,null,'animal'],['fear','شيء يخاف منه الناس',G4,null,'animal'],['expensive','شيء غالي الثمن',G4,null,'object'],['space','شيء في الفضاء',G4],['travel','شيء نستخدمه في السفر',G4,null,'object'],['bag','شيء تجده في حقيبة',G4,null,'object'],['house','شيء في المنزل',G4,null,'object'],
['excuse','عذر للتأخر',G5],['nerve','شيء يثير الأعصاب',G5],['room','شيء لا تحبه في غرفتك',G5,null,'animal'],['bored','شيء تفعله وقت الملل',G5],['nick','لقب مضحك',G5],['embar','شيء يسبب الإحراج',G5],['wake','سبب يجعلك تصحو مبكرًا',G5],['need','شيء لا يمكن الاستغناء عنه',G5,null,'object']
].concat([['club','نادي كرة قدم',G3,'club'],['capital','عاصمة',G1,'capital'],['egplace','مكان في مصر',G1,'egplace'],['instrument','آلة موسيقية',G4,'instrument'],['body','عضو في الجسم',G4,'body'],['fish','أسماك وبحريات وأكلات بحرية',G2,'fish'],['bird','طيور',G4,'bird'],['insect','حشرات',G4,'insect'],['color','ألوان',G4,'color'],['egplayer','لاعب مصري',G3,'egplayer'],['grain','حبوب وعطارة',G2,'grain'],['game','لعبة',G4,'game'],['tool','أداة أو عِدة',G4,'tool'],['sick','مرض أو عرض',G4,'sick']].map(x=>x.concat([null,1]))).map(([id,name,group,d,b,lock])=>({id,name,group,d,b,lock}));
const PRESETS={'ماركات':['brand','carbrand','techbrand','fashbrand','foodbrand'],'كلاسيكية':['boy','girl','animal','plant','object','food','country'],'صعبة':['spice','player','invention','brand','lang','city','sport','job'],'مضحكة':['excuse','nerve','room','bored','nick','embar','wake','need'],'ثقافية':['celeb','player','actor','singer','movie','series','book','invention','brand','lang','sport'],'متنوعة':['brand','kitchen','school','street','sea','red','daily','wear','fly','sound','fear','expensive','travel'],'أكل وبس':['food','sweet','drink','fruit','veg','juice','bakery']};
const AVG=[['حيوانات برية',['🦁','🐯','🦊','🐰','🐻','🐼','🐺','🐨','🐵','🐱','🐶','🐮','🐷','🐴','🦓','🦒','🐘','🦏','🦛','🐪','🦘','🦌','🐿️','🦔','🦇','🐻‍❄️','🦙','🐗','🦍','🦧','🐃','🐐','🐑','🦬']],
 ['كائنات بحرية',['🐬','🐟','🐠','🐡','🦀','🦞','🦐','🦑','🐢','🦭','🐚']],
 ['طيور وحشرات',['🦉','🐧','🦆','🦢','🦜','🐓','🕊️','🐦','🦃','🐝','🦋','🐞','🐜','🦂','🕷️','🐌','🐛']],
 ['زواحف وبرمائيات',['🐊','🐍','🦎','🐸']],
 ['فضائية وغريبة',['👾','🤖','☄️','🌙','⭐']],
 ['نادرة',['🦥','🦦','🦡','🦫','🦨']],
 ['شخصيات الفاكهة والخضار',['🍎','🍌','🍉','🍇','🍓','🍒','🍑','🍍','🥭','🥝','🍋','🍊','🍐','🥥','🥕','🍆','🥦','🌽','🥔','🧅','🧄','🌶️','🥒','🍅','🥑','🍄']]];
const AVS=AVG.flatMap(g=>g[1]);
const BOTAV=['🦁','🐯','🦊','🐰','🐻','🐼','🐺','🦉','🐧','🐱','🐶','🐵','🐨','🐸','🐬','🦜','🐢','🦒'];
const TIERN={rare:'نادر',epic:'ملحمي',legend:'أسطوري',myth:'خرافي',cosmic:'كوني'};
const PREM=[{e:'🐲',n:'تنين صغير',tier:'rare',lv:3},{e:'🦅',n:'نسر البطل',tier:'rare',ach:'streak_5'},{e:'🦄',n:'يونيكورن',tier:'epic',lv:5},{e:'🦖',n:'ديناصور ريكس',tier:'epic',lv:7},
 {e:'🐙',n:'أخطبوط الأعماق',tier:'rare',price:150},{e:'🦩',n:'فلامنجو',tier:'rare',price:200},{e:'🦚',n:'طاووس ملكي',tier:'rare',price:250},{e:'🐆',n:'فهد صياد',tier:'rare',price:250},{e:'🐳',n:'حوت أزرق',tier:'rare',price:300},{e:'👽',n:'زائر فضائي',tier:'rare',price:350,lv:2},
 {e:'🦈',n:'قرش أبيض',tier:'epic',price:400,lv:2},{e:'🦣',n:'ماموث',tier:'epic',price:500,lv:3},{e:'🛸',n:'طبق طائر',tier:'epic',price:550,lv:3},{e:'🦤',n:'طائر الدودو المنقرض',tier:'epic',price:600,lv:4},{e:'🐋',n:'حوت العنبر',tier:'epic',price:650,lv:4},{e:'🪼',n:'قنديل البحر المضيء',tier:'epic',price:700,lv:4},
 {e:'🦕',n:'ديناصور عملاق',tier:'legend',price:1000,lv:5},{e:'🧞',n:'جني المصباح',tier:'legend',price:1200,lv:5},{e:'🐉',n:'تنين ذهبي',tier:'legend',price:1500,lv:6},{e:'🪐',n:'كوكب حي',tier:'legend',price:2000,lv:7}];
/* 👑 أفاتارات الأساطير: رسومات أصلية SVG */
const LXD=(id,stops,type='r',xy='')=>type==='r'?`<radialGradient id="${id}" ${xy||'cx=".5" cy=".4" r=".7"'}>${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</radialGradient>`:`<linearGradient id="${id}" ${xy||'x1="0" y1="0" x2="0" y2="1"'}>${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const LXSTARS=(n,seed,col='#fff')=>{let s=seed,o='';for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=s/233280*100;s=(s*9301+49297)%233280;const y=s/233280*100;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.4+(i%3)*.35).toFixed(2)}" fill="${col}" opacity="${(.5+(i%4)*.12).toFixed(2)}"/>`}return o};
const LXEYE=(x,y,r,c,p='#0b0616')=>`<circle cx="${x}" cy="${y}" r="${r+1.6}" fill="${c}" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.92}" fill="${c}"/><ellipse cx="${x}" cy="${y+.3}" rx="${r*.38}" ry="${r*.8}" fill="${p}"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.28}" fill="#fff"/>`;
const LEGX=[
 ['عنقاء الشمس','legend',2500,'🔥',k=>`<defs>${LXD(k+'a',['#ffcf5a','#ff6a1a','#7a0d12'])}${LXD(k+'b',['#fff3a8','#ffb21a','#ff4d12'],'l')}${LXD(k+'c',['#ffe066','#ff8c1a'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>
  ${[[-38,'#ff4d12'],[-14,'#ffb21a'],[14,'#ffb21a'],[38,'#ff4d12']].map(([a,c])=>`<path d="M50 52C44 34 46 18 50 6C54 18 56 34 50 52Z" fill="${c}" transform="rotate(${a} 50 56)" opacity=".95"/>`).join('')}
  <path d="M50 8C56 22 58 32 52 46L48 46C42 32 44 22 50 8Z" fill="url(#${k}b)"/>
  <path d="M10 88C18 64 30 58 40 60C34 70 30 80 30 92Z" fill="url(#${k}b)"/><path d="M90 88C82 64 70 58 60 60C66 70 70 80 70 92Z" fill="url(#${k}b)"/>
  <path d="M50 40C66 40 74 52 72 66C70 80 60 92 50 92C40 92 30 80 28 66C26 52 34 40 50 40Z" fill="url(#${k}c)"/>
  <path d="M50 68L58 76L50 86L42 76Z" fill="#7a2a00"/><path d="M50 68L58 76L50 78Z" fill="#c95a00"/>
  ${LXEYE(41,60,4.6,'#fff7c2','#b31200')}${LXEYE(59,60,4.6,'#fff7c2','#b31200')}<path d="M33 52L45 56M67 52L55 56" stroke="#7a1a00" stroke-width="2.4" stroke-linecap="round"/>`],
 ['ذئب القمر الفضي','legend',3500,'🌙',k=>`<defs>${LXD(k+'a',['#2b3a78','#141a3d','#05060f'])}${LXD(k+'b',['#f4f7ff','#b9c4dc','#6b7894'],'l')}${LXD(k+'c',['#ffffff','#dfe6f5'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(18,7)}
  <circle cx="78" cy="20" r="11" fill="#fff6d6"/><circle cx="83" cy="17" r="10" fill="#141a3d"/>
  <path d="M24 46L20 10L42 32Z" fill="url(#${k}b)"/><path d="M76 46L80 10L58 32Z" fill="url(#${k}b)"/><path d="M26 40L24 18L38 32Z" fill="#9aa4c4"/><path d="M74 40L76 18L62 32Z" fill="#9aa4c4"/>
  <path d="M50 26C70 26 82 40 82 56C82 66 74 72 66 78L50 96L34 78C26 72 18 66 18 56C18 40 30 26 50 26Z" fill="url(#${k}b)"/>
  <path d="M50 52C60 52 66 62 64 72L50 92L36 72C34 62 40 52 50 52Z" fill="url(#${k}c)"/>
  <path d="M30 58L40 50M70 58L60 50" stroke="#59658a" stroke-width="2"/>${LXEYE(39,52,4.2,'#7fe6ff','#05223a')}${LXEYE(61,52,4.2,'#7fe6ff','#05223a')}
  <path d="M44 74Q50 70 56 74L50 80Z" fill="#1c2238"/><path d="M50 80V86" stroke="#1c2238" stroke-width="1.6"/>`],
 ['أسد الزمرد','legend',5000,'💚',k=>`<defs>${LXD(k+'a',['#1f8f5a','#0a3d2a','#03160f'])}${LXD(k+'b',['#7af5c0','#10b981','#065f46'],'l')}${LXD(k+'c',['#ffe7a3','#f4b942','#b9781a'],'l')}${LXD(k+'d',['#e0fff1','#34d399','#047857'],'l','x1="0" y1="0" x2="1" y2="1"')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>
  ${[...Array(14)].map((_,i)=>`<path d="M50 54L44 14Q50 8 56 14Z" fill="url(#${k}b)" stroke="#043b2b" stroke-width=".6" transform="rotate(${i*360/14} 50 54)"/>`).join('')}
  <circle cx="50" cy="56" r="25" fill="url(#${k}c)"/><circle cx="30" cy="38" r="6" fill="url(#${k}c)"/><circle cx="70" cy="38" r="6" fill="url(#${k}c)"/>
  <path d="M50 30L56 37L50 44L44 37Z" fill="url(#${k}d)" stroke="#fff" stroke-width=".8"/>
  ${LXEYE(40,54,4.2,'#6effc4','#022c1e')}${LXEYE(60,54,4.2,'#6effc4','#022c1e')}
  <path d="M44 64Q50 61 56 64L50 70Z" fill="#5b2a0e"/><path d="M50 70Q46 76 41 74M50 70Q54 76 59 74" stroke="#5b2a0e" stroke-width="1.8" fill="none"/>`],
 ['بومة النجوم','legend',7000,'🦉',k=>`<defs>${LXD(k+'a',['#5b2fb5','#24105a','#0a0420'])}${LXD(k+'b',['#a78bfa','#6d28d9','#3b0f7a'],'l')}${LXD(k+'c',['#fde68a','#f59e0b'],'r','cx=".5" cy=".5" r=".6"')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(22,13,'#fde68a')}
  <path d="M22 28L30 8L40 24ZM78 28L70 8L60 24Z" fill="url(#${k}b)"/>
  <path d="M50 20C72 20 84 38 84 58C84 82 68 96 50 96C32 96 16 82 16 58C16 38 28 20 50 20Z" fill="url(#${k}b)"/>
  <path d="M50 58C62 58 70 70 70 82C70 92 60 96 50 96C40 96 30 92 30 82C30 70 38 58 50 58Z" fill="#c4b5fd" opacity=".55"/>
  ${[[40,72],[50,80],[60,72],[45,88],[55,88]].map(([x,y])=>`<path d="M${x} ${y-3}L${x+1} ${y-1}L${x+3} ${y}L${x+1} ${y+1}L${x} ${y+3}L${x-1} ${y+1}L${x-3} ${y}L${x-1} ${y-1}Z" fill="#fde68a"/>`).join('')}
  <circle cx="36" cy="46" r="13" fill="url(#${k}c)"/><circle cx="64" cy="46" r="13" fill="url(#${k}c)"/><circle cx="36" cy="46" r="8" fill="#140733"/><circle cx="64" cy="46" r="8" fill="#140733"/>
  <path d="M36 40L37.6 44.4L42 46L37.6 47.6L36 52L34.4 47.6L30 46L34.4 44.4Z" fill="#fff"/><path d="M64 40L65.6 44.4L70 46L65.6 47.6L64 52L62.4 47.6L58 46L62.4 44.4Z" fill="#fff"/>
  <path d="M46 56L54 56L50 64Z" fill="#f59e0b"/>`],
 ['نمر البرق','myth',9000,'⚡',k=>`<defs>${LXD(k+'a',['#3ac1ff','#1e40af','#0b1240'])}${LXD(k+'b',['#ffd27a','#ff8a1f','#c2410c'],'l')}${LXD(k+'c',['#fff','#fde7c8'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>
  <path d="M12 10L24 30L18 32L30 52" stroke="#e0f7ff" stroke-width="2.4" fill="none"/><path d="M88 12L78 30L84 32L72 50" stroke="#e0f7ff" stroke-width="2.4" fill="none"/>
  <path d="M26 36L22 16L40 28ZM74 36L78 16L60 28Z" fill="url(#${k}b)"/>
  <path d="M50 24C72 24 84 40 84 58C84 78 68 94 50 94C32 94 16 78 16 58C16 40 28 24 50 24Z" fill="url(#${k}b)"/>
  <path d="M50 60C62 60 70 70 68 80C66 90 58 94 50 94C42 94 34 90 32 80C30 70 38 60 50 60Z" fill="url(#${k}c)"/>
  <path d="M50 26L46 34L52 36L48 44" stroke="#111" stroke-width="3" fill="none" stroke-linejoin="round"/>
  <path d="M18 50L30 52M17 60L29 60M82 50L70 52M83 60L71 60M30 30L36 40M70 30L64 40" stroke="#111" stroke-width="3" stroke-linecap="round"/>
  ${LXEYE(38,52,4.6,'#fff36b','#0b0616')}${LXEYE(62,52,4.6,'#fff36b','#0b0616')}
  <path d="M45 66Q50 62 55 66L50 72Z" fill="#e2556a"/><path d="M50 72Q46 78 40 76M50 72Q54 78 60 76" stroke="#5a2410" stroke-width="1.6" fill="none"/>
  <path d="M28 70L38 72M72 70L62 72" stroke="#5a2410" stroke-width="1" opacity=".6"/>`],
 ['تنين الكريستال','myth',12000,'💎',k=>`<defs>${LXD(k+'a',['#2dd4bf','#0f4c5c','#04121a'])}${LXD(k+'b',['#a5f3fc','#22d3ee','#0e7490'],'l','x1="0" y1="0" x2="1" y2="1"')}${LXD(k+'c',['#e0fbff','#67e8f9'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(10,21,'#a5f3fc')}
  <path d="M30 40L14 6L36 30ZM70 40L86 6L64 30Z" fill="url(#${k}c)" stroke="#0e7490" stroke-width="1"/>
  <path d="M36 32L28 16L42 28ZM64 32L72 16L58 28Z" fill="#cffafe"/>
  <path d="M50 22L74 34L80 58L68 84L50 96L32 84L20 58L26 34Z" fill="url(#${k}b)" stroke="#e0fbff" stroke-width="1.2"/>
  <path d="M50 22L50 96M26 34L50 58L74 34M20 58L50 58L80 58M32 84L50 58L68 84" stroke="#e0fbff" stroke-width=".7" opacity=".55" fill="none"/>
  <path d="M38 70L50 64L62 70L56 86L44 86Z" fill="#164e63" opacity=".85"/><circle cx="45" cy="74" r="1.8" fill="#0a1a22"/><circle cx="55" cy="74" r="1.8" fill="#0a1a22"/>
  ${LXEYE(37,50,4.2,'#ff5cf4','#3b0140')}${LXEYE(63,50,4.2,'#ff5cf4','#3b0140')}<path d="M29 44L44 47M71 44L56 47" stroke="#083344" stroke-width="2.2" stroke-linecap="round"/>`],
 ['حارس الأوريكالكوم','myth',15000,'🛡',k=>`<defs>${LXD(k+'a',['#ff9a5a','#7a2d10','#1f0a04'])}${LXD(k+'b',['#ffe0b0','#f08a4b','#b4532a','#6e2a12'],'l','x1="0" y1="0" x2="1" y2="1"')}${LXD(k+'c',['#9ffcff','#22d3ee'],'l','x1="0" y1="0" x2="1" y2="0"')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>
  <path d="M50 4L54 18L50 22L46 18Z" fill="#ffe0b0"/><path d="M44 16Q50 6 56 16L56 22L44 22Z" fill="#e11d48"/>
  <path d="M50 18C72 18 82 34 82 54L80 80L66 94L34 94L20 80L18 54C18 34 28 18 50 18Z" fill="url(#${k}b)" stroke="#3b1406" stroke-width="1.4"/>
  <path d="M26 46H74L70 58H30Z" fill="#160602"/><path d="M30 50H70L68 55H32Z" fill="url(#${k}c)"/><rect x="30" y="50" width="40" height="5" fill="url(#${k}c)" opacity=".5" filter="blur(2px)"/>
  <path d="M50 58V92M40 66V90M60 66V90" stroke="#3b1406" stroke-width="2"/><path d="M36 26Q50 20 64 26" stroke="#ffe0b0" stroke-width="2" fill="none" opacity=".7"/>
  <circle cx="24" cy="66" r="2" fill="#ffe0b0"/><circle cx="76" cy="66" r="2" fill="#ffe0b0"/><circle cx="26" cy="76" r="2" fill="#ffe0b0"/><circle cx="74" cy="76" r="2" fill="#ffe0b0"/>`],
 ['سمكة اللؤلؤ','myth',20000,'🐟',k=>`<defs>${LXD(k+'a',['#3b0764','#1e1b4b','#020617'])}${LXD(k+'b',['#ffd1f0','#f472b6','#9333ea','#4338ca'],'l','x1="0" y1="0" x2="1" y2="1"')}${LXD(k+'c',['#fbcfe8','#c084fc'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(26,5)}
  <path d="M76 30C92 20 96 40 84 50C96 60 92 80 76 70" fill="url(#${k}c)" opacity=".85"/>
  <path d="M14 50C14 30 40 18 64 30C74 36 80 44 80 50C80 56 74 64 64 70C40 82 14 70 14 50Z" fill="url(#${k}b)"/>
  ${LXSTARS(9,31,'#fff').replace(/<circle/g,'<circle clip-path="none"')}
  <path d="M40 30Q48 16 58 28Z" fill="url(#${k}c)"/><path d="M42 70Q50 84 58 70Z" fill="url(#${k}c)"/>
  <path d="M44 34Q50 50 44 66M54 34Q60 50 54 66" stroke="#fff" stroke-width="1" opacity=".4" fill="none"/>
  ${LXEYE(28,46,4.4,'#e0f2fe','#1e1b4b')}<path d="M16 54Q22 58 26 54" stroke="#3b0764" stroke-width="1.6" fill="none"/>
  <circle cx="34" cy="60" r="1.2" fill="#fff"/><circle cx="62" cy="40" r="1.4" fill="#fff"/><circle cx="66" cy="58" r="1" fill="#fff"/>`],
 ['فرعون المجرّات','cosmic',22000,'🏺',k=>`<defs>${LXD(k+'a',['#1d4ed8','#0b1a4a','#020617'])}${LXD(k+'b',['#fff1b8','#f5c542','#a16207'],'l')}${LXD(k+'c',['#f8e3c0','#d6a86a'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(16,41,'#fde68a')}
  <path d="M50 10C74 10 84 26 86 44L92 96H8L14 44C16 26 26 10 50 10Z" fill="url(#${k}b)"/>
  ${[0,1,2,3,4,5].map(i=>`<path d="M${14+i*1.2} ${50+i*8}H${86-i*1.2}" stroke="#1e3a8a" stroke-width="3.4" opacity=".9"/>`).join('')}
  <path d="M30 26L38 40L62 40L70 26Z" fill="#1e3a8a" opacity=".35"/>
  <path d="M50 28C64 28 70 40 70 54C70 70 60 82 50 82C40 82 30 70 30 54C30 40 36 28 50 28Z" fill="url(#${k}c)"/>
  <path d="M30 36L36 22L42 34ZM70 36L64 22L58 34Z" fill="url(#${k}c)"/>
  <path d="M33 51H46M54 51H67" stroke="#0b0616" stroke-width="2.4" stroke-linecap="round"/>${LXEYE(40,52,3.8,'#22d3ee','#0b0616')}${LXEYE(60,52,3.8,'#22d3ee','#0b0616')}
  <path d="M46 63Q50 60 54 63L50 67Z" fill="#7c2d12"/><path d="M50 67V71M50 71Q46 74 43 72M50 71Q54 74 57 72" stroke="#7c2d12" stroke-width="1.3" fill="none"/>
  <path d="M44 14Q50 4 56 14Q50 22 44 14Z" fill="#22d3ee" stroke="#fff1b8" stroke-width="1"/>`],
 ['ثعلب الشفق','cosmic',26000,'🌌',k=>`<defs>${LXD(k+'a',['#0f766e','#1e1b4b','#020617'],'l')}${LXD(k+'b',['#5eead4','#a78bfa','#f472b6'],'l','x1="0" y1="1" x2="1" y2="0"')}${LXD(k+'c',['#fff7ed','#fdba74','#ea580c'],'l')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(20,57)}
  <path d="M0 30Q30 10 50 26T100 22V40Q70 30 50 42T0 46Z" fill="url(#${k}b)" opacity=".45"/>
  ${[-60,-35,35,60].map(a=>`<path d="M50 70C40 52 42 30 50 18C58 30 60 52 50 70Z" fill="url(#${k}b)" transform="rotate(${a} 50 78)" opacity=".9"/>`).join('')}
  <path d="M28 44L22 16L44 34ZM72 44L78 16L56 34Z" fill="url(#${k}c)"/><path d="M30 38L27 22L40 33ZM70 38L73 22L60 33Z" fill="#1e1b4b"/>
  <path d="M50 30C68 30 78 44 78 56C78 66 66 74 50 94C34 74 22 66 22 56C22 44 32 30 50 30Z" fill="url(#${k}c)"/>
  <path d="M50 58C58 58 66 64 66 68L50 92L34 68C34 64 42 58 50 58Z" fill="#fff7ed"/>
  ${LXEYE(40,54,4,'#5eead4','#042f2e')}${LXEYE(60,54,4,'#5eead4','#042f2e')}<path d="M46 84L54 84L50 90Z" fill="#1e1b4b"/>`],
 ['حوت المجرّة','cosmic',31000,'🐋',k=>`<defs>${LXD(k+'a',['#312e81','#0f0a2e','#020010'])}${LXD(k+'b',['#22d3ee','#6366f1','#a21caf','#1e1b4b'],'l','x1="0" y1="0" x2="1" y2="1"')}<clipPath id="${k}k"><path d="M8 60C8 40 30 30 54 34C70 36 80 46 82 54L94 44L92 66L84 64C78 76 64 84 44 84C22 84 8 76 8 60Z"/></clipPath></defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(24,77)}
  ${[0,1,2,3,4].map(i=>`<circle cx="${30+i*4-8}" cy="${26-i*4}" r="${2.4-i*.3}" fill="#a5f3fc" opacity="${.9-i*.12}"/>`).join('')}<path d="M24 30L28 14L32 30" stroke="#a5f3fc" stroke-width="1.4" fill="none" opacity=".7"/>
  <path d="M8 60C8 40 30 30 54 34C70 36 80 46 82 54L94 44L92 66L84 64C78 76 64 84 44 84C22 84 8 76 8 60Z" fill="url(#${k}b)"/>
  <g clip-path="url(#${k}k)">${LXSTARS(30,91)}<ellipse cx="46" cy="58" rx="24" ry="8" fill="#fff" opacity=".12" transform="rotate(-12 46 58)"/></g>
  <path d="M12 66Q40 78 70 68" stroke="#e0e7ff" stroke-width="1.4" fill="none" opacity=".6"/><path d="M14 70Q38 80 64 74" stroke="#e0e7ff" stroke-width="1" fill="none" opacity=".4"/>
  ${LXEYE(26,56,3.4,'#fef9c3','#1e1b4b')}<path d="M40 70Q46 80 56 74" fill="#a5b4fc" opacity=".6"/>`],
 ['رائد الفضاء','cosmic',38000,'🚀',k=>`<defs>${LXD(k+'a',['#0b0420','#05010f','#000'])}${LXD(k+'v',['#a5f3fc','#7c3aed','#1e1b4b'],'l','x1="0" y1="0" x2="1" y2="1"')}${LXD(k+'s',['#ffffff','#e2e8f0','#94a3b8'],'l')}${LXD(k+'p',['#fde68a','#f59e0b','#b45309'],'r')}</defs><rect width="100" height="100" fill="url(#${k}a)"/>${LXSTARS(34,99)}
  <circle cx="82" cy="18" r="8" fill="url(#${k}p)"/><ellipse cx="82" cy="18" rx="14" ry="3.5" fill="none" stroke="#fde68a" stroke-width="1.6" transform="rotate(-20 82 18)"/>
  <path d="M16 100C16 80 31 69 50 69C69 69 84 80 84 100Z" fill="url(#${k}s)" stroke="#64748b" stroke-width="1.5"/><path d="M33 74L38 100M67 74L62 100" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="41" y="78" width="18" height="11" rx="2.5" fill="#0f172a" stroke="#64748b"/><circle cx="45.5" cy="83.5" r="1.8" fill="#f43f5e"/><circle cx="50" cy="83.5" r="1.8" fill="#facc15"/><circle cx="54.5" cy="83.5" r="1.8" fill="#22c55e"/>
  <rect x="21" y="38" width="6" height="13" rx="2.5" fill="#cbd5e1" stroke="#64748b"/><rect x="73" y="38" width="6" height="13" rx="2.5" fill="#cbd5e1" stroke="#64748b"/>
  <circle cx="50" cy="44" r="26" fill="url(#${k}s)" stroke="#64748b" stroke-width="1.5"/><rect x="30" y="31" width="40" height="27" rx="13.5" fill="url(#${k}v)" stroke="#334155" stroke-width="1.5"/>
  <path d="M36 37Q44 33 53 35" stroke="#fff" stroke-width="2.6" fill="none" opacity=".75" stroke-linecap="round"/><circle cx="61" cy="50" r="1.6" fill="#fff" opacity=".85"/><circle cx="40" cy="51" r="1.1" fill="#fff" opacity=".6"/><circle cx="55" cy="44" r=".9" fill="#fff" opacity=".6"/>
  <line x1="64" y1="21" x2="70" y2="10" stroke="#cbd5e1" stroke-width="2"/><circle cx="70.5" cy="9" r="2.6" fill="#f43f5e"/>`]];
const legxSVG=i=>{const L=LEGX[i];return L?L[4]('lx'+i):''};

LEGX.forEach((l,i)=>PREM.push({e:'x:'+i,n:l[0],tier:l[1],price:l[2],leg:1}));
const TIER=Object.fromEntries(PREM.map(x=>[x.e,x.tier]));
TIERN.season='موسمي';
const _OLD_RARE=[{e:'🐲',lv:3,t:'مستوى 3'},{e:'🦄',lv:5,t:'مستوى 5'},{e:'🦖',lv:7,t:'مستوى 7'},{e:'🦅',ach:'streak5',t:'5 انتصارات'},{e:'🐙',price:150,t:'150'},{e:'🦚',price:300,t:'300'},{e:'🐳',price:500,t:'500'}];
/* ألقاب المستويات: اللقب لازم يبقى اسم قوي (مش إنجاز) */
const LV=[[0,'محارب الحروف'],[200,'فارس السرعة'],[500,'قنّاص الكلمات'],[1000,'بطل الخانات'],[1800,'خبير الكلمات'],[3000,'عبقري الحروف'],[4800,'أسطورة'],[7500,'ملك الحروف']];
const LVN=['سيد الخانات','نجم الحروف','صائد الكلمات','إمبراطور الكلمات','قاهر الوقت','حكيم الحروف','فيلسوف الكلمات','العقل المدبّر','أيقونة STOP','الأسطورة الخالدة'];
(()=>{let x=LV[LV.length-1][0];for(let n=LV.length+1,k=1;n<=100;n++,k++){x+=1500+k*60;LV.push([x,LVN[Math.min(9,Math.floor((n-9)/10))]])}})();

const ACHS=[];
[['games','🎮','مباريات',[[1,'أول مشوار',10],[10,'راكب دايم',30],[20,'مدمن ستوب',60],[50,'خمسين جولة',120],[100,'المية',250],[250,'أسطورة الشارع',500]],'العب {n} مباراة (أي لعبة)'],
 ['wins','🏆','انتصارات',[[1,'أول فوز',20],[5,'كسّيب',40],[25,'بطل',120],[50,'نص مية',250],[100,'مية فوز',500]],'اكسب {n} مباراة'],
 ['onlineGames','🌐','أونلاين',[[1,'أول أونلاين',20],[10,'نجم الأونلاين',80],[50,'مقيم أونلاين',250]],'العب {n} مباراة أونلاين'],
 ['onlineWins','⚡','فوز أونلاين',[[1,'أول فوز أونلاين',30],[5,'كسبت أونلاين 5 مرات',100],[20,'ملك الأونلاين',300],[50,'محدش يقدر عليك',600]],'اكسب {n} مباراة أونلاين'],
 ['localGames','👥','لمة الصحاب',[[1,'أول لمة',15],[10,'سهرة الصحاب',60],[30,'روح الجمعة',150]],'العب {n} مباراة مع صحابك على نفس الموبايل'],
 ['botWins','🤖','ضد الكمبيوتر',[[5,'هزمت الآلة',40],[25,'مبرمج مكسور',120]],'اكسب الكمبيوتر {n} مرة'],
 ['hardWins','🔥','الصعب',[[1,'مش سهل',40],[10,'صعب عليك',150]],'اكسب الكمبيوتر الصعب أو الأسطوري {n} مرة'],
 ['legendWins','👑','الأسطوري',[[1,'هزمت الأسطورة',100],[10,'أسطورة الأساطير',400]],'اكسب الكمبيوتر الأسطوري {n} مرة'],
 ['streak','🔗','سلسلة',[[3,'ثلاثية متتالية',40],[5,'لا يُوقَف',100],[10,'عشرة ورا بعض',300]],'اكسب {n} مباريات ورا بعض'],
 ['correct','✅','إجابات صح',[[50,'شاطر',30],[250,'دماغ',80],[1000,'موسوعة',250],[5000,'قاموس ماشي',800]],'جاوب {n} إجابة صح'],
 ['unique','💡','إجابات فريدة',[[25,'مبدع',40],[100,'محدش فكر فيها',120],[500,'عقلية مختلفة',400]],'جاوب {n} إجابة محدش كتبها غيرك'],
 ['perfect','💯','جولة كاملة',[[1,'جولة كاملة',40],[10,'مفيش غلطة',200]],'جاوب كل الخانات صح في جولة {n} مرة'],
 ['completes','🛑','Stop!',[[1,'أول Stop!',20],[25,'إيدك سريعة',120],[100,'سيد الـStop',400]],'اضغط Stop! It\'s Complete {n} مرة'],
 ['bigGame','🎯','ماتش كبير',[[100,'مية في ماتش',60],[200,'ميتين في ماتش',150],[400,'ماتش تاريخي',400]],'اجمع {n} نقطة في مباراة واحدة'],
 ['soloBest','⏱','ضد الوقت',[[50,'سريع',30],[100,'أسرع من الساعة',100]],'اجمع {n} نقطة في اللعب الفردي'],
 ['dailyCount','★','التحدي اليومي',[[1,'المواظب',20],[7,'أسبوع كامل',100],[30,'شهر كامل',400]],'العب التحدي اليومي {n} مرة'],
 ['qotdCount','❓','سؤال اليوم',[[1,'أول سؤال',15],[7,'سؤال كل يوم',80],[30,'مفيش يوم فاتك',300]],'جاوب سؤال اليوم صح {n} مرة'],
 ['chalSent','📨','تحديات',[[1,'اتحديت حد',20],[10,'صاحب التحديات',100]],'ابعت {n} تحدي بكود'],
 ['chalWins','⚔','كسب التحديات',[[1,'كسبت التحدي',30],[10,'محدش يتحداك',200]],'اكسب {n} تحدي'],
 ['friends','🤝','أصدقاء',[[1,'أول صاحب',15],[5,'شلة',60],[15,'محبوب',150]],'ضيف {n} صاحب'],
 ['objections','✋','اعتراض',[[1,'حقي',15],[10,'محامي اللعبة',80]],'اكسب {n} اعتراض'],
 ['webFinds','🔎','البحث الذكي',[[1,'اكتشاف',20],[25,'مستكشف',120]],'جاوب {n} إجابة اتأكدنا منها بالبحث'],
 ['letterCount','🔤','الحروف',[[14,'نص الحروف',60],[28,'كل الحروف',250]],'العب {n} حرف مختلف'],
 ['level','⭐','المستوى',[[3,'ذكي رسمي',50],[5,'خبير معتمد',150],[8,'ملك الحروف',500]],'وصل للمستوى {n}'],
 ['coinsEarned','🪙','عملات',[[500,'محوّش',50],[2000,'غني',200],[10000,'مليونير الحروف',800]],'اكسب {n} عملة'],
 ['avatarsBought','🛍','المتجر',[[1,'أول شروة',20],[5,'جامع الكائنات',150],[12,'حديقة حيوان',500]],'اشتري {n} أفاتار'],
 ['rescues','🆘','أنقذه!',[[1,'المنقذ',30],[10,'بطل الإنقاذ',150],[50,'سوبرمان',500]],'أنقذ {n} شخص'],
 ['chainBest','🔗','سلسلة الكلمات',[[5,'سلسلة',30],[15,'سلسلة طويلة',120],[30,'سلسلة لا تنتهي',400]],'اعمل سلسلة طولها {n}'],
 ['lightBest','⚡','سرعة البرق',[[100,'سريع',40],[250,'برق',150],[500,'أسرع من البرق',400]],'اجمع {n} نقطة في سرعة البرق'],
 ['jStars','🗺','رحلة الخريطة',[[10,'رحّال',60],[40,'مستكشف المدن',200],[100,'لفّيت العرب',500],[141,'كل النجوم',1000]],'اجمع {n} نجمة في الرحلة'],
 ['cardsUsed','💪','كروت القوة',[[1,'أول كارت',15],[25,'لاعب كروت',100],[100,'ساحر الكروت',300]],'استخدم {n} كارت قوة'],
 ['cagesOpened','🔓','الأقفاص',[[1,'محرر الحيوانات',50],[5,'حارس الحديقة',200],[16,'فتحت كل الأقفاص',1000]],'حرّر {n} حيوان من الأقفاص'],
 ['mysts','🕵️','الكارت المجهول',[[10,'فضولي',50],[60,'مدمن المفاجآت',250]],'اقلب {n} كارت مجهول'],
 ['sbWins','⚡','معركة السرعة',[[1,'أسرع إيد',30],[10,'البرق',150],[50,'ملك السرعة',500]],'اكسب {n} معركة سرعة'],
 ['trainGames','🎓','التدريب',[[1,'متدرّب',15],[5,'مجتهد',40],[15,'مثابر',100],[40,'محترف التدريب',250],[100,'أستاذ التدريب',600]],'خلّص {n} تدريب'],
 ['nbWords','📒','دفتر كلماتي',[[10,'تلميذ',20],[50,'قارئ',100],[200,'معجم متنقل',300]],'اتعلم {n} كلمة في دفترك'],
 ['milGames','💰','المليون',[[1,'أول محاولة',20],[10,'مدمن المليون',150]],'العب مين هيكسب المليون {n} مرة'],
 ['milWins','🏆','المليونير',[[1,'مليونير الحروف',500]],'اكسب المليون {n} مرة'],
 ['gifts','🎁','الهدايا اليومية',[[7,'أسبوع هدايا',50],[30,'شهر هدايا',200]],'استلم {n} هدية يومية'],
 ['teamsGames','👥','الفرق',[[1,'روح الفريق',20],[10,'كابتن الفريق',100]],'العب {n} ماتش فرق'],
 ['customCats','✏️','خاناتي',[[1,'مخترع خانات',15],[10,'مصمم اللعبة',80]],'اعمل {n} خانة من ابتكارك'],
 ['bossKills','👹','وحش الأسبوع',[[1,'صياد الوحوش',100],[5,'قاهر الوحوش',300],[15,'كابوس الوحوش',800]],'اقتل وحش الأسبوع {n} مرة'],
 ['palWins','🛸','رفقاء اللعب',[[1,'كسبت رفيقك',25],[10,'الرفقاء بيحسبوا حسابك',120],[30,'سيد الرفقاء',350]],'اكسب رفقاء اللعب {n} مرة'],
 ['palGames','🤝','صحبة الرفقاء',[[5,'صاحب الكل',30],[25,'شلة الفضاء',150]],'العب مع رفقاء اللعب {n} ماتش'],
 ['btGames','📶','بلوتوث',[[1,'من غير نت',25],[10,'شبكة الحتة',100],[30,'قعدة القهوة',250]],'العب {n} ماتش بلوتوث'],
 ['btWins','📡','فوز بلوتوث',[[5,'ملك البلوتوث',120],[20,'مفيش إشارة تكفيك',350]],'اكسب {n} ماتش بلوتوث'],
 ['rmGames','🔀','خصم عشوائي',[[1,'وش جديد',20],[25,'بتلعب مع أي حد',150],[100,'معروف في البلد',450]],'العب {n} ماتش ضد خصم عشوائي'],
 ['rmWins','🥇','فوز على الغُرب',[[10,'محدش غريب عليك',150],[50,'الكل بيخاف منك',500]],'اكسب {n} ماتش ضد خصوم عشوائيين'],
 ['refs','💌','الدعوات',[[1,'جبت صاحبك',100],[5,'سفير اللعبة',400]],'ادعي {n} صاحب يدخل اللعبة من رابطك'],
 ['comebacks','🔙','الرجوع',[[1,'رجعت تاني',30],[3,'مابتبعدش كتير',90]],'ارجع للعبة بعد غياب {n} مرة'],
 ['rescueGames','🐾','الإنقاذ',[[10,'حارس الطبيعة',80],[50,'منقذ الكوكب',300]],'العب «أنقذه» {n} مرة'],
 ['wdWins','🟩','حزّر فزّر',[[1,'حزّير',20],[10,'فزّير',100],[50,'قارئ الأفكار',400]],'خمّن {n} كلمة في حزّر فزّر'],
 ['wdDuelWins','⚔️','مبارزة الكلمات',[[1,'أول مبارزة',30],[10,'مبارز محترف',200]],'اكسب {n} مبارزة حزّر فزّر'],
 ['skinsBought','🎨','الستايل',[[1,'أول ستايل',30],[5,'شيك',150]],'اشتري {n} شكل من المتجر'],
 ['msDone','🎯','المهام',[[10,'منجز',60],[50,'آلة المهام',250]],'خلّص {n} مهمة يومية'],
 ['facts','💡','المعلومة',[[10,'فهمان',60],[50,'موسوعة ماشية',250]],'جاوب {n} معلومة يومية صح'],
 ['lvClaims','🛣','الطريق',[[10,'طالع السلم',80],[40,'فوق السحاب',300]],'افتح {n} هدية من طريق المستويات'],
 ['lightGames','⚡','لعب البرق',[[5,'بيحب السرعة',30],[25,'مدمن البرق',120],[100,'العاصفة',400]],'العب سرعة البرق {n} مرة (أي نوع)'],
 ['lcBest','🌀','البرق بحرف جديد',[[10,'إيد خفيفة',40],[20,'مفيش حرف يوقفك',150],[35,'سيد الحروف كلها',450]],'جاوب {n} إجابة صح في جيم واحد من «حرف جديد كل سؤال»'],
 ['chainGames','⛓','لعب السلسلة',[[5,'بيربط',30],[25,'سلسلة حديد',120],[100,'ملك الربط',400]],'العب سلسلة الكلمات {n} مرة'],
 ['xoWins','❌','إكس أو كومبليت',[[1,'أول صف',25],[10,'مكسّر الصفوف',120],[50,'ملك الإكس أو',400]],'اكسب {n} ماتش إكس أو كومبليت'],
 ['bingoWins','🎯','بينجو كومبليت',[[1,'بينجو!',25],[10,'صياد البينجو',120],[50,'أسطورة البينجو',400]],'اكسب {n} ماتش بينجو كومبليت'],
 ['aucWins','🔨','مزاد الكلمات',[[1,'أول مزايدة',25],[10,'تاجر الكلمات',120],[50,'سمسار المزاد',400]],'اكسب {n} مزاد كلمات'],
 ['tugWins','🪢','شد الحبل',[[1,'شدّيت',25],[10,'دراعك حديد',120],[50,'بطل الحبل',400]],'اكسب {n} ماتش شد الحبل'],
 ['wdDuels','🧩','مبارزات حزّر فزّر',[[5,'مبارز',30],[25,'مبارز قديم',150]],'العب {n} مبارزة حزّر فزّر'],
 ['jWins','🧭','محطات الرحلة',[[5,'مسافر',40],[25,'رحّالة',150],[60,'عابر القارات',450]],'عدّي {n} محطة في الرحلة'],
 ['rareAns','💎','الإجابات النادرة',[[1,'لقطة',30],[10,'صياد النوادر',150],[40,'كنز الكلمات',450]],'جاوب {n} إجابة نادرة (ليها إجابة أو اتنين بس في القاموس)'],
 ['cav','👑','أسياد الكارت',[[1,'أول سيد',60],[10,'مجلس الأسياد',300],[25,'نص المملكة',800],[50,'كل الأسياد',2500]],'اجمع {n} أفاتار من «أسياد الكارت»'],
 ['shares','📤','المشاركة',[[1,'وريت صحابك',15],[10,'سفير الحروف',100]],'شارك نتيجتك {n} مرة']
].forEach(([st,ic,grp,tiers,desc])=>tiers.forEach(([n,name,c])=>ACHS.push({id:st+'_'+n,st,ic,grp,n,name,c,desc:desc.replace('{n}',n)})));
const BOTN=['سارة','كريم','مازن','نور','ليلى','يوسف','هنا','عمر','فرح','زياد','ملك','آدم','جنى','سليم'];
const DIFF={beg:['مبتدئ',.3,.2],easy:['سهل',.45,.15],mid:['متوسط',.6,.12],hard:['صعب',.76,.1],legend:['أسطوري',.92,.07]};
const TIMES=['auto',20,30,45,60,90,120,150,180,240,300];

/* ====== أدوات ====== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s||'').replace(/[ً-ْـٰ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
const isArt=s=>/^ال/.test(String(s||'').trim())&&norm(s).length>3;
const key=s=>{let n=norm(s);if(isArt(s))n=n.slice(2);return n.replace(/ /g,'')};
const keyFull=s=>norm(s).replace(/ /g,'');
/* «سمك X» و«فاكهة X» بيتحسبوا بحرف X مش بالسين أو الفاء، في القاموس وفي الإجابات */
const CPFX=/^(سمك|سمكة|سمكه|سمكت|فاكهة|فاكهه|فاكه|فاكهت)\s+(?=\S\S)/;
/* الأكلات اللي أولها كلمة عامة (عيش بتاو، محشي كرنب، فطير مشلتت) بتتحسب كمان بحرف الكلمة التانية، بشرط إن الاسم كله موجود في القاموس */
const SECD=new Set(['food','bakery','breakfast']),SECH=/^(عيش|فطير|محشي|ورق|قرص|حمام|بط|كبدة|كبده|سجق|رقاق|كشري|فول|سمك)\s+/;
const secStarts=(w,L)=>{w=String(w||'').trim();if(!SECH.test(w))return false;const r=w.replace(SECH,'').trim();return r.length>=2&&starts0(r,L)};
const starts=(a,L)=>{a=String(a||'').trim().replace(CPFX,'');const n=norm(a),l=norm(L);return isArt(a)?n[2]===l:n[0]===l};
const starts0=(a,L)=>{a=String(a||'').trim().replace(CPFX,'');const n=norm(a),l=norm(L);return isArt(a)?n[2]===l:n[0]===l};
function lev(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
CATS.forEach(c=>{if(!c.d&&D[c.id])c.b=c.id});
/* الفهارس بتتبني وقت ما تتطلب بس (بدل ما كلها تتبني مع فتح اللعبة) */
const XW={},IDXT={};// XW: كلمات القاموس الحي والقاموس الكبير (للقبول بس، مش للأسئلة ولا للكمبيوتر)
const IDX=new Proxy(IDXT,{get(t,k){if(typeof k!=='string')return t[k];if(!(k in t)&&D[k]){const m=new Map();D[k].split('،').forEach(w=>m.set(key(w),w.trim()));/* «سمك موسى» في القاموس = «موسى» كمان (بيتحسب بحرف الميم بس) */try{const re=VPFX[k];if(re)D[k].split('،').forEach(w=>{w=w.trim();if(re.test(w)){const b=w.replace(re,'').trim(),kb=key(b);if(kb.length>=2&&!m.has(kb))m.set(kb,w)}})}catch(e){}(XW[k]||[]).forEach(w=>{const kk=key(w);if(kk.length>=2&&!m.has(kk))m.set(kk,w)});t[k]=m}return t[k]}});
function idxAdd(d,arr){if(!D[d]||!arr||!arr.length||(CLOSEDD&&CLOSEDD.has(d)))return 0;/* القواميس اللي بتيجي من النت (ai.json وbig.json) فيها «جبنة رومي» و«سمك بلطي»: بنشيل البادئة العامة عشان الكلمة تتحسب بحرف «رومي» مش «جبنة» */
  const vp=typeof VPFX!=='undefined'&&VPFX[d];arr=arr.map(w=>{w=String(w).trim();return vp?w.replace(vp,'').trim():w}).filter(w=>w.length>=2&&w.length<=40);(XW[d]=XW[d]||[]).push(...arr);const m=IDXT[d];if(m)arr.forEach(w=>{const kk=key(w);if(kk.length>=2&&!m.has(kk))m.set(kk,w)});if(typeof WDSET!=='undefined')WDSET=null;return arr.length}
const cbase=c=>String(c).replace(/~\d+$/,''),CBV=new Map();
const catOf=id=>{if(typeof id==='string'&&/~\d+$/.test(id)){let v=CBV.get(id);if(!v){const b=catOf0(cbase(id));v={...b,id,base:b.id,lock:false};CBV.set(id,v)}return v}return catOf0(id)};
const catOf0=id=>CATS.find(c=>c.id===id)||P.customCats.find(c=>c.id===id)||(typeof NET!=='undefined'&&NET.tmpCats.find(c=>c.id===id))||{id,name:String(id),group:G6};
/* الإشعارات بقت طابور: كل إشعار بياخد وقته، والجديد مبيمسحش القديم */
const TQ=[];let tOn=false;
/* 🔔 الإشعارات بتفضل لحد ما تتقري: مدتها على قد طول الكلام (2.8–8 ثواني)، واللي بعدها بيستنى دوره ومبيقطعهاش، والدوسة عليها بتعدّيها */
const tRead=t=>Math.min(8000,Math.max(2800,1400+String(t).length*70));
function tFlip(){const e=$('#toast');e.classList.remove('on');setTimeout(tNext,260)}
/* toast(t,1) = إشعار سريع (زي «صح!» في المليون): ثانية وربع، واللي بعده بيقطعه على طول ومبيتراكمش */
const TFAST=new Set();
/* أثناء فتح صندوق/كيس (شاشة الاحتفال) مفيش إشعارات فوقها: بتستنى لحد ما تتقفل، وإشعارات «خلصت مهمة» بتتجمع في إشعار واحد */
const THOLD=[];const fxOn=()=>!!document.querySelector('.cover.cer');
function tRelease(){if(fxOn())return setTimeout(tRelease,500);const ms=THOLD.filter(x=>/^🎯 خلصت «/.test(x)),rest=THOLD.filter(x=>!/^🎯 خلصت «/.test(x));THOLD.length=0;
  if(ms.length>1){const sum=ms.reduce((a,x)=>a+(+(x.match(/\+(\d+) عملة/)||[0,0])[1]),0);rest.unshift(`🎯 خلصت ${ms.length} مهام +${sum} عملة`)}else if(ms.length)rest.unshift(ms[0]);rest.forEach(x=>toast(x))}
function toast(t,fast){t=String(t);const e=$('#toast');if(!e)return;if(fxOn()&&!fast){if(!THOLD.includes(t))THOLD.push(t);clearTimeout(tRelease.t);tRelease.t=setTimeout(tRelease,500);return}if(TQ.includes(t)||(e.textContent===t&&tOn))return;if(fast){TFAST.add(t);for(let k=TQ.length-1;k>=0;k--)if(TFAST.has(TQ[k]))TQ.splice(k,1)}if(tOn&&TFAST.has(e.textContent)){clearTimeout(e._t);e._t=setTimeout(tFlip,120)}TQ.push(t);if(TQ.length>6)TQ.splice(0,TQ.length-6);
  if(!e._tap){e._tap=1;e.addEventListener('click',()=>{if(!tOn)return;clearTimeout(e._t);TQ.length?tFlip():(e.classList.remove('on'),tOn=false)})}
  if(!tOn)return tNext()}
function tNext(){const e=$('#toast');const t=TQ.shift();if(t==null){tOn=false;e.classList.remove('on');return}tOn=true;
  e.classList.remove('on');void e.offsetWidth;e.textContent=t;e.classList.add('on');e._st=Date.now();clearTimeout(e._t);
  e._t=setTimeout(()=>{if(TQ.length)tFlip();else{e.classList.remove('on');tOn=false}},TFAST.has(t)?1300:tRead(t))}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let TOFF=+(localStorage.getItem('sic_toff')||0)||0;
const tnow=()=>{const t=RNOW()+TOFF;let m=0;try{m=+(localStorage.getItem('sic_tmax')||0)}catch(e){}if(m&&t<m-5*60e3)return m;if(t>m)try{localStorage.setItem('sic_tmax',String(t))}catch(e){}return t};
const today=()=>{const d=new Date(tnow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* ====== ساعة اليوم: العد التنازلي لحد ما التحديات اليومية تتفتح ====== */
const msLeft=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);return m-n};
const hms=ms=>{const t=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;return[h,m,x].map(v=>String(v).padStart(2,'0')).join(':')};
function cdRing(label,big){const R=50,C=2*Math.PI*R;return`<div class="cdw ${big?'big':''}"><svg viewBox="0 0 120 120" class="cdr" aria-hidden="true">
  <defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc233"/><stop offset="1" stop-color="#e0392b"/></linearGradient></defs>
  <circle cx="60" cy="60" r="${R}" class="trk"/>${Array.from({length:24},(_,i)=>`<line x1="60" y1="${i%6?8:5}" x2="60" y2="13" transform="rotate(${i*15} 60 60)" class="tick"/>`).join('')}
  <circle cx="60" cy="60" r="${R}" class="arc" stroke="url(#cdg)" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" transform="rotate(-90 60 60)"/>
  <g class="orb"><circle r="9" class="orbbg"/><g class="orbi orsun"><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(0)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(45)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(90)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(135)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(180)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(225)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(270)"/><line x1="0" y1="-5.2" x2="0" y2="-7.2" transform="rotate(315)"/><circle r="3.8"/></g><path class="orbi ormoon" d="M2.6-5.6A6 6 0 1 0 2.6 5.6A4.6 4.6 0 1 1 2.6-5.6Z"/></g></svg>
  <div class="cdt"><span class="small">⏳ بيتفتح كمان</span><b data-cd>${hms(msLeft())}</b><small>${label}</small></div></div>`}
const cdInline=()=>`<span class="cdin">⏳ <b data-cd>${hms(msLeft())}</b></span>`;
function cdTick(){if(document.hidden)return;document.querySelectorAll('[data-cd12]').forEach(e=>{const l=typeof mystLeft==='function'?mystLeft():0;e.textContent=hms(l);if(!l&&SCR==='home'&&!cdTick.m12){cdTick.m12=1;setTimeout(()=>{cdTick.m12=0;if(SCR==='home')home()},800)}});const left=msLeft(),frac=1-left/864e5,now=new Date(),h=now.getHours()+now.getMinutes()/60;
  document.querySelectorAll('[data-cd]').forEach(e=>e.textContent=hms(left));
  document.querySelectorAll('.cdw').forEach(w=>{const a=w.querySelector('.arc'),o=w.querySelector('.orb'),i=1;if(!a)return;const C=2*Math.PI*50;
    a.style.strokeDashoffset=(C*(1-frac)).toFixed(1);const ang=(frac*360-90)*Math.PI/180;o.setAttribute('transform',`translate(${(60+50*Math.cos(ang)).toFixed(1)} ${(60+50*Math.sin(ang)).toFixed(1)})`);
    w.classList.toggle('night',!(h>=6&&h<18));w.classList.toggle('soon',left<36e5)});
  if(left<1200&&!cdTick.fired){cdTick.fired=true;setTimeout(()=>{cdTick.fired=false;toast('🔓 يوم جديد! التحديات اليومية اتفتحت');if(['home','mil','dailyLocked'].includes(SCR))home()},1500)}}
setInterval(cdTick,1000);
const str=(v,n)=>String(v??'').slice(0,n);
async function copy(t){try{await navigator.clipboard.writeText(t);toast('تم النسخ')}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('تم النسخ')}catch(_){toast('انسخ يدويًا')}a.remove()}}
const wa=t=>'https://wa.me/?text='+encodeURIComponent(t);
const enc=o=>'SIC1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/,'');
function dec(s){s=String(s||'').replace(/\s/g,'');const i=s.indexOf('SIC1-');if(i<0)return null;s=s.slice(i+5).replace(/[^A-Za-z0-9+/]/g,'');while(s.length%4)s+='=';try{return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}

