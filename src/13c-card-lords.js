/* ===== 👑 أسياد الكارت المجهول: 50 أفاتار حصري (c:0 … c:49) =====
   بيظهر واحد مضمون كل 5 كروت مجهولة. كلهم ذكور، ومفيش آلهة ولا أي حاجة دينية: وحوش ملوك، فرسان، محاربين وآلات.
   كل رسمة بتتبني من: خلفية فخمة بأشعة + حلقة دهب + درع على الكتاف + راس الكائن + تاج/خوذة + جوهرة. */
const clF=n=>(+n).toFixed(1);
/* ألوان الدرع */
const CLAR={gold:['#fff3c4','#f2b632','#a86a08','#5a3604'],steel:['#f4f7fb','#a8b3c4','#4e5a6e','#1c222c'],dark:['#8a8aa8','#3a3a52','#15151f','#060609'],jade:['#d8ffe9','#3fcf8e','#137a4c','#06341f'],ruby:['#ffd2d2','#e2363b','#8a0f16','#3a0508'],royal:['#e3d4ff','#7a4cf0','#3a1a96','#150838'],ice:['#f2fdff','#8fe3ff','#2a86b8','#0b3552'],ember:['#ffe3b0','#ff7a1a','#a8300a','#3a0c02']};
const CLGEM={ruby:'#ff2a4a',sapph:'#2a7bff',emer:'#1fe08a',amber:'#ffb020',amet:'#b04aff',ice:'#7ff0ff',onyx:'#ffffff'};
function clDefs(p,o){const ar=CLAR[o.ar]||CLAR.gold;return saDefs(p,{bg:o.bg,sk:o.sk,cl:o.cl||o.sk,eye:o.eye,glow:o.glow||o.eye[0]})+`<defs>
<linearGradient id="${p}R" x1="0" y1="0" x2="0" y2="1">${saStp(ar)}</linearGradient>
<radialGradient id="${p}J" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${CLGEM[o.gem]||CLGEM.ruby}"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
<linearGradient id="${p}NS" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#000" stop-opacity=".62"/><stop offset=".8" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="${p}Z" x1="0" y1="0" x2="1" y2="1">${saStp(['#fff8d6','#ffd24a','#c4860c','#fff0a8','#a86a08'])}</linearGradient></defs>`}
/* الخلفية: تدرّج + أشعة بتلف + تأثير (نجوم / جمر / تلج / برق / فقاعات) */
function clBg(p,o){let s=`<rect width="100" height="100" fill="url(#${p}B)"/>`;
  s+=`<g opacity=".16">${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8,b=a+.11;return`<path d="M50 46L${clF(50+Math.cos(a)*80)} ${clF(46+Math.sin(a)*80)}L${clF(50+Math.cos(b)*80)} ${clF(46+Math.sin(b)*80)}Z" fill="${o.ray||'#fff'}"/>`}).join('')}</g>`;
  s+=`<circle cx="50" cy="46" r="34" fill="url(#${p}W)" opacity=".5"/>`;
  const R=(i,k)=>((Math.sin((i+1)*12.9898+k*78.233)*43758.5453)%1+1)%1;
  if(o.fx==='stars')s+=[...Array(14)].map((_,i)=>`<circle cx="${clF(6+R(i,1)*88)}" cy="${clF(5+R(i,2)*55)}" r="${clF(.4+R(i,3)*.9)}" fill="#fff" opacity="${clF(.5+R(i,4)*.5)}"/>`).join('');
  if(o.fx==='embers')s+=[...Array(16)].map((_,i)=>`<circle cx="${clF(5+R(i,1)*90)}" cy="${clF(8+R(i,2)*80)}" r="${clF(.5+R(i,3)*1.1)}" fill="${R(i,5)>.5?'#ffb020':'#ff5a1a'}" opacity="${clF(.55+R(i,4)*.45)}"/>`).join('');
  if(o.fx==='snow')s+=[...Array(16)].map((_,i)=>`<circle cx="${clF(5+R(i,1)*90)}" cy="${clF(5+R(i,2)*85)}" r="${clF(.5+R(i,3)*1)}" fill="#eaffff" opacity="${clF(.5+R(i,4)*.5)}"/>`).join('');
  if(o.fx==='bolts')s+=`<path d="M12 8L18 22L13 22L20 38" stroke="#bfe8ff" stroke-width="1.4" fill="none" opacity=".8"/><path d="M88 10L82 24L87 24L80 40" stroke="#bfe8ff" stroke-width="1.4" fill="none" opacity=".8"/>`;
  if(o.fx==='bubbles')s+=[...Array(10)].map((_,i)=>`<circle cx="${clF(6+R(i,1)*88)}" cy="${clF(8+R(i,2)*70)}" r="${clF(1+R(i,3)*2)}" fill="none" stroke="#cff6ff" stroke-width=".5" opacity=".7"/>`).join('');
  return s}
/* الكتاف: درع بحواف دهب وجوهرة في النص */
function clArmor(p,o){const y=o.sy||77;const body=`M0 100C2 ${y+6} 16 ${y-2} 34 ${y-3}L66 ${y-3}C84 ${y-2} 98 ${y+6} 100 100Z`;
  return`<path d="${body}" fill="url(#${p}R)" ${saO('#000',.7)}/>`+saSh(p,body)+
  saMir(`<path d="M2 100C2 ${y+4} 12 ${y-4} 26 ${y-4}C31 ${y-4} 34 ${y} 34 ${y+5}L30 100Z" fill="url(#${p}R)" ${saO('#000',.6)}/><path d="M6 98C7 ${y+5} 14 ${y} 25 ${y-1}" stroke="url(#${p}Z)" stroke-width="1.6" fill="none"/>${[0,1,2].map(k=>`<circle cx="${clF(12+k*7)}" cy="${clF(y+3-k*1.6+k*k*.4)}" r="1" fill="url(#${p}Z)"/>`).join('')}`)+
  `<path d="M34 ${y-3}L50 ${y+12}L66 ${y-3}" stroke="url(#${p}Z)" stroke-width="2" fill="none"/>
   <path d="M50 ${y+3}L56 ${y+9}L50 ${y+16}L44 ${y+9}Z" fill="url(#${p}J)" stroke="url(#${p}Z)" stroke-width="1.2"/><circle cx="48.4" cy="${y+7}" r="1" fill="#fff" opacity=".9"/>`}
/* الرقبة: من تحت الراس لحد الكتاف بلون الكائن نفسه (أو معدن للآلات والفرسان)، وضل تحت الدقن، وطوق درع بيقفل عليها.
   من غيرها الراس كانت باينة طايرة فوق الدرع. n = [نص عرض الرقبة، لونها، فرو؟] */
const CLNECK={lion:[17,'M',1],tiger:[16,'K',1],wolf:[14,'K',1],bear:[19,'K',1],eagle:[13,'K',1],dragon:[14,'K',0],ram:[13,'K',1],stag:[10.5,'K',1],rhino:[18,'K',0],ape:[19,'K',1],owl:[17,'K',1],panther:[16,'K',1],fox:[13,'K',1],shark:[18,'K',0],cobra:[14,'C',0],golem:[16,'K',0],mech:[12,'R',2],knight:[13,'R',2],samurai:[13,'K',0],viking:[15,'K',0],skull:[7,'K',3],astro:[15,'R',2]};
function clNeck(p,sp){const [w,f,t]=CLNECK[sp]||[15,'K',0],a=50-w,b=50+w,d=`M${a} 44C${a} 60 ${clF(a-1)} 66 ${clF(a-13)} 80L${clF(b+13)} 80C${clF(b+1)} 66 ${b} 60 ${b} 44Z`;
  let s='';
  if(t===3)s=[60,66,72,78].map(y=>`<path d="M${a} ${y}Q50 ${y-3} ${b} ${y}L${b+1.5} ${y+4}Q50 ${y+1.5} ${a-1.5} ${y+4}Z" fill="url(#${p}K)" ${saO('#000',.6)}/>`).join('')+saMir(`<path d="M47 80C40 74 30 74 22 80" stroke="url(#${p}K)" stroke-width="3.4" fill="none" stroke-linecap="round"/>`);
  else{s=`<path d="${d}" fill="url(#${p}${f})" ${saO('#000',.8)}/>`;
    if(t===1)s+=saMir([[a+2,66],[a+1,72],[a+8,70],[a+6,76]].map(([x,y])=>`<path d="M${clF(x)} ${y-4}L${clF(x+1.4)} ${y+1.5}L${clF(x+3.4)} ${y-3}" stroke="#000" stroke-width=".7" fill="none" opacity=".4"/>`).join(''));
    if(t===2)s+=[62,67,72].map(y=>`<path d="M${clF(a-(y-60)*.4)} ${y}Q50 ${y+3} ${clF(b+(y-60)*.4)} ${y}" stroke="#000" stroke-width="1" fill="none" opacity=".5"/>`).join('');
    if(t===0)s+=saMir(`<path d="M${clF(a+5)} 58C${clF(a+7)} 68 ${clF(a+5)} 74 ${clF(a+1)} 79" stroke="#000" stroke-width=".9" fill="none" opacity=".35"/>`)}
  s+=t===3?'':`<path d="${d}" fill="url(#${p}NS)"/>`;
  const cw=Math.max(w,12)+7,x=50-cw,z=50+cw;
  return{neck:s,collar:`<path d="M${x-5} 84C${x-3} 78 ${x-1} 75 ${x+1} 72Q50 87 ${z-1} 72C${z+1} 75 ${z+3} 78 ${z+5} 84Q50 97 ${x-5} 84Z" fill="url(#${p}R)" ${saO('#000',.7)}/><path d="M${x+1} 72Q50 87 ${z-1} 72" stroke="url(#${p}Z)" stroke-width="1.7" fill="none" stroke-linecap="round"/>`}}
/* التيجان والخوذ */
function clCrown(p,o,y){y=y==null?18:y;const k=o.acc;
  if(k==='crown')return`<path d="M33 ${y+8}L31 ${y-6}L38.5 ${y+1}L44 ${y-9}L50 ${y}L56 ${y-9}L61.5 ${y+1}L69 ${y-6}L67 ${y+8}Z" fill="url(#${p}Z)" ${saO('#6a3e04',.8)}/><rect x="32.4" y="${y+5}" width="35.2" height="4.6" rx="1.4" fill="url(#${p}A)" ${saO('#6a3e04',.6)}/>
   ${[[31,y-6],[44,y-9],[56,y-9],[69,y-6]].map(([x,yy])=>`<circle cx="${x}" cy="${yy}" r="1.7" fill="url(#${p}Z)" ${saO('#6a3e04',.4)}/>`).join('')}<circle cx="50" cy="${y+7.3}" r="2" fill="url(#${p}J)"/><circle cx="40" cy="${y+7.3}" r="1.3" fill="url(#${p}J)"/><circle cx="60" cy="${y+7.3}" r="1.3" fill="url(#${p}J)"/>`;
  if(k==='circlet')return`<path d="M30 ${y+10}Q50 ${y+2} 70 ${y+10}" stroke="url(#${p}Z)" stroke-width="2.6" fill="none"/><path d="M45 ${y+6}L50 ${y-4}L55 ${y+6}Z" fill="url(#${p}Z)" ${saO('#6a3e04',.5)}/><circle cx="50" cy="${y+4}" r="2.2" fill="url(#${p}J)"/>`;
  if(k==='spikes')return`<path d="M31 ${y+10}L34 ${y-6}L40 ${y+5}L45 ${y-10}L50 ${y+3}L55 ${y-10}L60 ${y+5}L66 ${y-6}L69 ${y+10}Z" fill="#1a1420" ${saO('#000',.7)}/><path d="M31 ${y+10}L69 ${y+10}L68 ${y+13}L32 ${y+13}Z" fill="url(#${p}Z)"/><circle cx="50" cy="${y+11.5}" r="2" fill="url(#${p}J)"/>`;
  return''}
/* ---------- الرؤوس ---------- */
const CLH={
 lion:(p,o)=>{const m=o.mane||'C';return`<path d="${saJag(50,50,31,32,0,Math.PI*2,17,7)}" fill="url(#${p}${m})" ${saO('#000',.6)}/><path d="${saJag(50,50,25,26,0,Math.PI*2,15,5)}" fill="url(#${p}Q)" opacity=".9"/>
  ${saMir(`<ellipse cx="34" cy="31" rx="5" ry="5.5" fill="url(#${p}K)" ${saO('#000',.6)}/><ellipse cx="34" cy="31.5" rx="2.6" ry="3" fill="#3a1c0c" opacity=".7"/>`)}
  <path d="M50 26C61 26 67 33 67 44C67 54 62 62 56 67C53 70 47 70 44 67C38 62 33 54 33 44C33 33 39 26 50 26Z" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,'M50 26C61 26 67 33 67 44C67 54 62 62 56 67C53 70 47 70 44 67C38 62 33 54 33 44C33 33 39 26 50 26Z')}
  <path d="M42 56C44 52 56 52 58 56C58 62 54 66 50 66C46 66 42 62 42 56Z" fill="#fff3dc" opacity=".85"/>
  ${saMir(`<path d="M37 40Q42 37 47 41" stroke="#2a1406" stroke-width="1.6" fill="none"/>`+saEye(p,42,44,3.6,2.4,10,'r'))}
  <path d="M45.5 52.5L54.5 52.5L50 57.5Z" fill="#3a1a10" ${saO('#000',.4)}/><path d="M50 57.5V61M50 61Q46 63.5 44 61.5M50 61Q54 63.5 56 61.5" stroke="#2a1006" stroke-width="1" fill="none"/>
  ${saSt([[43.5,59.5,.5],[42,58.5,.5],[56.5,59.5,.5],[58,58.5,.5]],'#2a1006',.8)}`},
 tiger:(p,o)=>{const h='M50 24C64 24 72 34 71 46C70 56 63 64 56 68C53 70 47 70 44 68C37 64 30 56 29 46C28 34 36 24 50 24Z';return`
  ${saMir(`<path d="M30 26L28 13L41 22Z" fill="url(#${p}K)" ${saO('#000',.7)}/><path d="M31.5 23L30.5 16L37.5 21.5Z" fill="#fff3dc" opacity=".7"/><path d="${saJag(31,55,5,6,Math.PI*.55,Math.PI*1.45,4,2.6)}" fill="url(#${p}M)" opacity=".95"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(`<path d="M30 46C34 50 40 54 44 60C40 62 34 60 31 56Z" fill="#fff3dc" opacity=".9"/><path d="M31 36L39 38M29.6 42L38 43M31 50L37 49" stroke="#120806" stroke-width="2" stroke-linecap="round"/><path d="M46 26L47 33M42 27.5L44 33" stroke="#120806" stroke-width="1.6" stroke-linecap="round"/>`+saEye(p,41,42,3.8,2.4,12,'r'))}
  <path d="M50 24L50 32" stroke="#120806" stroke-width="1.8"/><path d="M45 52L55 52L50 57Z" fill="#e07a8a" ${saO('#3a0a10',.5)}/><path d="M50 57V60.5Q46 63 44 60.5M50 60.5Q54 63 56 60.5" stroke="#2a1006" stroke-width="1" fill="none"/>`},
 wolf:(p,o)=>{const h='M50 25C60 25 66 31 67 40C68 48 64 54 60 60L55 72C53 75 47 75 45 72L40 60C36 54 32 48 33 40C34 31 40 25 50 25Z';return`
  ${saMir(`<path d="M35 32L30 9L46 26Z" fill="url(#${p}K)" ${saO('#000',.7)}/><path d="M36 28L33 15L42 25Z" fill="#2a1a1a" opacity=".6"/><path d="${saJag(36,52,9,12,Math.PI*.5,Math.PI*1.3,5,3)}" fill="url(#${p}M)" opacity=".9"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <path d="M44 52C46 50 54 50 56 52L54 70C52 72 48 72 46 70Z" fill="#f4f0ea" opacity=".85"/>
  ${saMir(`<path d="M37 37Q42 34.5 47.5 39" stroke="#0a0a10" stroke-width="1.7" fill="none"/>`+saEye(p,42,41.5,3.8,2.1,14,'s'))}
  <ellipse cx="50" cy="67" rx="3.6" ry="2.6" fill="#0c0c12"/><ellipse cx="49" cy="66.2" rx="1.1" ry=".6" fill="#fff" opacity=".5"/><path d="M47 72.5L48 75.5L49.2 72.8M50.8 72.8L52 75.5L53 72.5" fill="#fffbea"/>`},
 bear:(p,o)=>{const h='M50 24C64 24 72 33 72 46C72 58 63 68 50 69C37 68 28 58 28 46C28 33 36 24 50 24Z';return`
  ${saMir(`<circle cx="31" cy="28" r="7.5" fill="url(#${p}K)" ${saO('#000',.7)}/><circle cx="31" cy="28.5" r="4" fill="#2a1408" opacity=".55"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <ellipse cx="50" cy="56" rx="11" ry="8.5" fill="url(#${p}C)" ${saO('#000',.4)}/>
  ${saMir(`<path d="M36 39Q41 36 46 40" stroke="#120806" stroke-width="1.9" fill="none"/>`+saEye(p,41,43.5,3.2,2.2,6,'r'))}
  <path d="M45 52.5Q50 49.5 55 52.5Q55 56 50 57.5Q45 56 45 52.5Z" fill="#120806"/><ellipse cx="48.5" cy="52.4" rx="1.6" ry=".7" fill="#fff" opacity=".4"/><path d="M50 57.5V60.5Q46 63 44 61M50 60.5Q54 63 56 61" stroke="#120806" stroke-width="1.1" fill="none"/>`},
 eagle:(p,o)=>{const h='M50 22C62 22 69 30 69 41C69 51 63 58 56 62L44 62C37 58 31 51 31 41C31 30 38 22 50 22Z';return`
  ${saMir(`<path d="${saTp([40,26,30,18,24,12,18,8],5,.6)}" fill="url(#${p}K)" ${saO('#000',.6)}/><path d="${saTp([36,34,26,30,20,28,14,26],4,.5)}" fill="url(#${p}M)" ${saO('#000',.5)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(`<path d="M34 50C38 56 42 60 46 62L40 66C35 62 32 56 34 50Z" fill="url(#${p}M)" opacity=".9"/><path d="M36 36L47 40" stroke="#0a0606" stroke-width="2.6" stroke-linecap="round"/>`+saEye(p,41.5,41.5,3.3,2.4,10,'r'))}
  <path d="M43 46C46 44 54 44 57 46C59 50 58 56 53 61C52 64 50 68 47 68C49 64 49 60 46 57C43 54 41 50 43 46Z" fill="url(#${p}Y2)" ${saO('#5a3604',.8)}/><path d="M46 49Q50 48 54 49" stroke="#7a4a08" stroke-width=".8" fill="none"/>`},
 dragon:(p,o)=>{const h='M50 26C61 26 68 33 68 43C68 50 64 55 61 60L58 72C56 76 44 76 42 72L39 60C36 55 32 50 32 43C32 33 39 26 50 26Z';return`
  ${saMir(`<path d="${saTp([38,30,30,20,24,10,30,2],7,.6)}" fill="url(#${p}N)" ${saO('#3a2a10',.7)}/><path d="${saTp([33,44,22,42,14,36,10,28],5,.4)}" fill="url(#${p}C)" ${saO('#000',.6)}/><path d="${saTp([34,52,24,54,18,52,12,48],4,.4)}" fill="url(#${p}C)" ${saO('#000',.6)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${[...Array(7)].map((_,i)=>`<path d="M${clF(44+i*2)} ${clF(28+i*.2)}L${clF(45+i*2)} ${clF(24-Math.abs(3-i)*.6)}L${clF(46+i*2)} ${clF(28+i*.2)}Z" fill="url(#${p}C)"/>`).join('')}
  ${saMir(`<path d="M35 38L47 42" stroke="#0a0606" stroke-width="2.4" stroke-linecap="round"/>`+saEye(p,41.5,43,4,2,16,'s')+`<path d="M36 52Q40 56 42 62" stroke="#000" stroke-width=".7" fill="none" opacity=".5"/>`)}
  ${[[44,52],[50,50],[56,52],[47,57],[53,57]].map(([x,y])=>`<path d="M${x-2} ${y}Q${x} ${y-2.4} ${x+2} ${y}Q${x} ${y+1} ${x-2} ${y}Z" fill="#000" opacity=".22"/>`).join('')}
  <ellipse cx="46.5" cy="68" rx="1.4" ry=".9" fill="#0a0404"/><ellipse cx="53.5" cy="68" rx="1.4" ry=".9" fill="#0a0404"/>
  <path d="M44 73.5L45 77L46.4 73.8M53.6 73.8L55 77L56 73.5" fill="#fffbea"/><path d="M47 66C48 64 52 64 53 66" stroke="url(#${p}G)" stroke-width="1" fill="none" opacity=".6"/>`},
 ram:(p,o)=>{const h='M50 26C59 26 65 32 65 41C65 50 61 58 57 66C55 71 45 71 43 66C39 58 35 50 35 41C35 32 41 26 50 26Z';return`
  ${saMir(`<path d="M40 30C26 18 10 26 12 42C14 54 28 56 32 46C35 38 26 34 22 40C20 44 24 47 26 45" stroke="url(#${p}N)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M40 30C26 18 10 26 12 42C14 54 28 56 32 46C35 38 26 34 22 40" stroke="#6a5634" stroke-width=".8" fill="none" stroke-dasharray="1.2 2.2"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <path d="M42 30Q50 24 58 30Q56 36 50 35Q44 36 42 30Z" fill="url(#${p}M)" opacity=".9"/>
  ${saMir(`<path d="M37 40Q42 38 47 42" stroke="#120806" stroke-width="1.5" fill="none"/>`+saEye(p,42,44,3.4,1.9,6,'h'))}
  <ellipse cx="50" cy="63" rx="7" ry="5" fill="url(#${p}C)" opacity=".9"/><path d="M47 62Q46 64 47.5 65M53 62Q54 64 52.5 65" stroke="#120806" stroke-width="1.1" fill="none"/>`},
 stag:(p,o)=>{const h='M50 30C58 30 63 36 63 44C63 52 59 60 56 68C54 72 46 72 44 68C41 60 37 52 37 44C37 36 42 30 50 30Z',an=`<path d="${saTp([42,32,36,18,30,10,24,2],3.4,1.2)}" fill="url(#${p}N)" ${saO('#3a2a10',.6)}/><path d="${saTp([36,20,30,16,24,18,16,14],2.4,.8)}" fill="url(#${p}N)" ${saO('#3a2a10',.5)}/><path d="${saTp([31,12,28,8,26,6,26,1],2.2,.8)}" fill="url(#${p}N)"/><path d="${saTp([38,24,32,26,26,30,20,28],2.2,.8)}" fill="url(#${p}N)" ${saO('#3a2a10',.5)}/>`;return`
  ${saMir(an+`<path d="M38 36L28 32L36 42Z" fill="url(#${p}K)" ${saO('#000',.6)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(saEye(p,43,45,3,2.1,8,'r'))}<path d="M46 60C47 58 53 58 54 60L53 68C52 70 48 70 47 68Z" fill="#f4ece0" opacity=".8"/><ellipse cx="50" cy="67" rx="3" ry="2" fill="#120806"/>`},
 rhino:(p,o)=>{const h='M50 28C62 28 70 36 70 47C70 58 64 66 58 70L42 70C36 66 30 58 30 47C30 36 38 28 50 28Z';return`
  ${saMir(`<path d="M33 34L27 22L39 30Z" fill="url(#${p}K)" ${saO('#000',.7)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <path d="${saTp([50,58,50,46,48,36,44,20],9,.6)}" fill="url(#${p}N)" ${saO('#3a2a10',.7)}/><path d="${saTp([50,42,50,38,50,34,49,30],4,.4)}" fill="url(#${p}N)" ${saO('#3a2a10',.5)}/>
  ${saMir(`<path d="M34 40L44 43" stroke="#0a0606" stroke-width="1.8" stroke-linecap="round"/>`+saEye(p,39.5,45.5,2.8,1.8,8,'r')+`<path d="M33 52Q36 58 40 60" stroke="#000" stroke-width=".8" fill="none" opacity=".45"/>`)}
  <path d="M42 64Q50 68 58 64" stroke="#0a0606" stroke-width="1.3" fill="none"/>`},
 ape:(p,o)=>{const h='M50 22C64 22 72 32 72 45C72 58 64 70 50 70C36 70 28 58 28 45C28 32 36 22 50 22Z';return`
  ${saMir(`<ellipse cx="28" cy="46" rx="4.5" ry="6" fill="url(#${p}C)" ${saO('#000',.6)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <path d="M34 44C34 34 40 32 50 32C60 32 66 34 66 44C66 52 61 56 58 62C56 67 44 67 42 62C39 56 34 52 34 44Z" fill="url(#${p}C)" ${saO('#000',.5)}/>
  <path d="M34 41Q50 33 66 41" stroke="#0a0606" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${saMir(saEye(p,42,44.5,3,2,4,'r'))}<path d="M45 52Q47 55 45.5 57M55 52Q53 55 54.5 57" stroke="#0a0606" stroke-width="1.4" fill="none"/><path d="M43 62Q50 59 57 62" stroke="#0a0606" stroke-width="1.4" fill="none"/>`},
 owl:(p,o)=>{const h='M50 24C64 24 72 34 72 47C72 59 63 68 50 68C37 68 28 59 28 47C28 34 36 24 50 24Z';return`
  ${saMir(`<path d="${saTp([36,30,32,22,30,16,26,10],6,.6)}" fill="url(#${p}K)" ${saO('#000',.6)}/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(`<circle cx="40" cy="45" r="9.5" fill="url(#${p}C)" ${saO('#000',.5)}/><circle cx="40" cy="45" r="7.5" fill="none" stroke="#000" stroke-width=".5" stroke-dasharray="1 1.4" opacity=".5"/>`+saEye(p,40,45,4.6,4.6,0,'r')+`<path d="M30 36Q40 32 48 40" stroke="#0a0606" stroke-width="1.6" fill="none"/>`)}
  <path d="M47 50L53 50L50 58Z" fill="url(#${p}Y2)" ${saO('#5a3604',.7)}/>${[...Array(6)].map((_,i)=>`<path d="M${40+i*4} 62Q${42+i*4} 64 ${44+i*4} 62" stroke="#000" stroke-width=".6" fill="none" opacity=".4"/>`).join('')}`},
 panther:(p,o)=>CLH.tiger(p,{...o}).replace(/stroke="#120806" stroke-width="2"/g,'stroke="#000" stroke-width="0" ').replace(/fill="#fff3dc" opacity=".9"/g,'fill="#000" opacity=".2"'),
 fox:(p,o)=>{const h='M50 30C59 30 66 34 69 42C70 48 65 53 60 58L53 70C51 73 49 73 47 70L40 58C35 53 30 48 31 42C34 34 41 30 50 30Z';return`
  ${saMir(`<path d="M36 36L28 8L48 30Z" fill="url(#${p}K)" ${saO('#000',.7)}/><path d="M37 31L32 15L44 29Z" fill="#1a0a06" opacity=".55"/><path d="${saJag(33,50,5,6,Math.PI*.55,Math.PI*1.45,4,2.4)}" fill="#fff6ea" opacity=".95"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(`<path d="M32 44C38 48 43 54 47 66L44 60C40 56 35 51 32 44Z" fill="#fff6ea" opacity=".95"/>`+saEye(p,42,43,3.6,1.9,18,'s'))}
  <ellipse cx="50" cy="68.5" rx="2.6" ry="2" fill="#0c0606"/>`},
 shark:(p,o)=>{const h='M50 20C62 20 70 32 70 46C70 58 63 66 50 68C37 66 30 58 30 46C30 32 38 20 50 20Z';return`
  <path d="M50 4L58 24L42 24Z" fill="url(#${p}K)" ${saO('#000',.7)}/>
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  <path d="M33 50C38 58 44 62 50 63C56 62 62 58 67 50C64 64 58 68 50 68C42 68 36 64 33 50Z" fill="#f2f6fa" opacity=".95"/>
  ${saMir(saEye(p,38,42,3,2.4,-6,'n')+`<path d="M64 38L68 36M64 41L69 40M64 44L68 44" stroke="#000" stroke-width=".9" opacity=".5"/>`)}
  <path d="M38 54Q50 62 62 54L60 58Q50 66 40 58Z" fill="#3a0a10"/>${maTeeth(39,61,55.4,3.4,false,9)}`},
 cobra:(p,o)=>{const hood='M50 14C70 16 82 36 78 58C76 68 66 76 50 78C34 76 24 68 22 58C18 36 30 16 50 14Z',h='M50 28C58 28 63 34 63 42C63 50 58 58 50 62C42 58 37 50 37 42C37 34 42 28 50 28Z';return`
  <path d="${hood}" fill="url(#${p}C)" ${saO('#000',.8)}/>${saSh(p,hood)}<path d="M50 40C60 44 66 54 62 66C58 72 42 72 38 66C34 54 40 44 50 40Z" fill="url(#${p}A)" opacity=".35"/>
  ${saMir(`<path d="M30 38Q34 50 32 62" stroke="url(#${p}A)" stroke-width="1.4" fill="none" opacity=".7"/>`)}
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.8)}/>${saSh(p,h)}
  ${saMir(saEye(p,44,42,3,2,18,'s'))}<path d="M44 55L46 63L48 56M52 56L54 63L56 55" fill="#fffbea" ${saO('#5a4630',.3)}/><path d="M50 60V66L48 69M50 66L52 69" stroke="#e0203a" stroke-width="1" fill="none"/>`},
 golem:(p,o)=>{const h='M32 26L68 26L72 40L70 62L60 72L40 72L30 62L28 40Z';return`
  <path d="${h}" fill="url(#${p}K)" ${saO('#000',.9)}/>${saSh(p,h)}
  <path d="M32 26L50 34L68 26M28 40L40 44M72 40L60 44M40 72L44 60M60 72L56 60" stroke="#000" stroke-width=".8" opacity=".5" fill="none"/>
  <path d="M38 30L44 38L41 46M62 32L57 40M44 70L47 64L45 60" stroke="${o.eye[0]}" stroke-width="1.3" fill="none" opacity=".9"/>
  <path d="M34 42L46 42L46 48L34 47Z" fill="#100604"/><path d="M54 42L66 42L66 47L54 48Z" fill="#100604"/>${saMir(saEye(p,40,44.8,3.6,1.8,0,'n'))}
  <path d="M40 60L60 60L58 65L42 65Z" fill="#100604"/><path d="M42 61.5H58" stroke="${o.eye[0]}" stroke-width="1.6"/>`},
 mech:(p,o)=>{const h='M50 20C63 20 70 28 70 40L68 60L58 72L42 72L32 60L30 40C30 28 37 20 50 20Z';return`
  ${saMir(`<path d="M30 38L22 36L22 52L31 54Z" fill="url(#${p}T)" ${saO('#000',.7)}/><circle cx="24.5" cy="44" r="1.6" fill="${o.eye[0]}"/>`)}
  <path d="${h}" fill="url(#${p}T)" ${saO('#000',.9)}/>${saSh(p,h)}
  <path d="M50 20V34M38 23L42 33M62 23L58 33" stroke="#000" stroke-width=".7" opacity=".5"/>
  <path d="M33 40L67 40L64 50L36 50Z" fill="#06080e" ${saO('#000',.6)}/><path d="M36 45H64" stroke="${o.eye[1]}" stroke-width="5" opacity=".55"/><path d="M37 45H63" stroke="${o.eye[0]}" stroke-width="2"/><path d="M38 44.4H50" stroke="#fff" stroke-width=".7" opacity=".8"/>
  <path d="M40 58L60 58L57 66L43 66Z" fill="#10141c"/>${[0,1,2,3].map(k=>`<path d="M${44+k*4} 59V65" stroke="${o.eye[0]}" stroke-width="1" opacity=".85"/>`).join('')}`},
 knight:(p,o)=>{const h='M50 18C64 18 71 28 71 42L70 62C66 70 58 74 50 74C42 74 34 70 30 62L29 42C29 28 36 18 50 18Z';return`
  <path d="M50 18C52 8 62 2 74 4C66 8 60 12 56 20Z" fill="url(#${p}C)" ${saO('#000',.6)}/>
  <path d="${h}" fill="url(#${p}T)" ${saO('#000',.9)}/>${saSh(p,h)}
  <path d="M50 18V44M50 50V74" stroke="#e8b030" stroke-width="2.2"/><path d="M30 40H70" stroke="#e8b030" stroke-width="2"/>
  <path d="M33 44L67 44L66 49L34 49Z" fill="#06080e"/>${saMir(saEye(p,41,46.5,4.2,1.3,0,'n'))}
  ${[0,1,2,3].map(k=>`<path d="M${38+k*3.4} 56L${38+k*3.4} 64" stroke="#06080e" stroke-width="1.5"/><path d="M${62-k*3.4} 56L${62-k*3.4} 64" stroke="#06080e" stroke-width="1.5"/>`).join('')}
  <circle cx="34" cy="60" r="1.4" fill="url(#${p}Z)"/><circle cx="66" cy="60" r="1.4" fill="url(#${p}Z)"/>`},
 samurai:(p,o)=>{const kab='M24 40C24 24 36 16 50 16C64 16 76 24 76 40L82 46L70 48L66 42L34 42L30 48L18 46Z',mask='M34 50C34 44 40 42 50 42C60 42 66 44 66 50L64 64C60 70 56 72 50 72C44 72 40 70 36 64Z';return`
  <path d="M50 18C42 4 30 0 22 4C32 6 40 12 46 22Z" fill="url(#${p}Z)" ${saO('#6a3e04',.6)}/><path d="M50 18C58 4 70 0 78 4C68 6 60 12 54 22Z" fill="url(#${p}Z)" ${saO('#6a3e04',.6)}/>
  <path d="${kab}" fill="url(#${p}C)" ${saO('#000',.9)}/>${saSh(p,kab)}${[0,1,2].map(k=>`<path d="M${26-k*2} ${44+k*3}Q50 ${38+k*3} ${74+k*2} ${44+k*3}" stroke="url(#${p}Z)" stroke-width="1" fill="none" opacity=".8"/>`).join('')}
  <circle cx="50" cy="28" r="4" fill="url(#${p}Z)" ${saO('#6a3e04',.5)}/><circle cx="50" cy="28" r="2" fill="url(#${p}J)"/>
  <path d="${mask}" fill="url(#${p}K)" ${saO('#000',.9)}/>${saSh(p,mask)}
  ${saMir(`<path d="M35 46L47 49L46 52L36 50Z" fill="#06080e"/>`+saEye(p,41,50,3.4,1.4,8,'n'))}
  <path d="M42 60Q50 56 58 60L56 66Q50 63 44 66Z" fill="#1a0a06"/>${maTeeth(44,56,61,2,false,6)}<path d="M38 56Q44 54 46 57M62 56Q56 54 54 57" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>`},
 viking:(p,o)=>{const helm='M28 40C28 26 38 18 50 18C62 18 72 26 72 40Z',face='M34 38L66 38L66 54C64 60 58 64 50 64C42 64 36 60 34 54Z',beard='M30 50C32 70 40 84 50 88C60 84 68 70 70 50C66 58 60 62 50 62C40 62 34 58 30 50Z';return`
  ${saMir(`<path d="${saTp([32,32,22,28,14,20,12,6],7,.8)}" fill="url(#${p}N)" ${saO('#3a2a10',.7)}/>`)}
  <path d="${face}" fill="url(#${p}K)" ${saO('#000',.7)}/>
  <path d="${beard}" fill="url(#${p}C)" ${saO('#000',.8)}/>${saSh(p,beard)}${[0,1,2,3,4].map(k=>`<path d="M${40+k*5} ${66+Math.abs(2-k)*-2}Q${41+k*5} ${74} ${40+k*5} ${80-Math.abs(2-k)*3}" stroke="#000" stroke-width=".6" fill="none" opacity=".35"/>`).join('')}
  <path d="M38 58Q50 52 62 58Q56 62 50 60Q44 62 38 58Z" fill="url(#${p}C)" ${saO('#000',.6)}/><circle cx="44" cy="76" r="1.6" fill="url(#${p}Z)"/><circle cx="56" cy="76" r="1.6" fill="url(#${p}Z)"/>
  <path d="${helm}" fill="url(#${p}T)" ${saO('#000',.9)}/>${saSh(p,helm)}<path d="M27 40L73 40L72 44L28 44Z" fill="url(#${p}Z)" ${saO('#6a3e04',.5)}/><path d="M48 40L52 40L52 54L48 54Z" fill="url(#${p}T)" ${saO('#000',.6)}/>
  ${saMir(`<path d="M37 44Q42 47 47 44" stroke="#0a0606" stroke-width=".6" fill="none"/>`+saEye(p,42,48,3,1.7,4,'r'))}`},
 skull:(p,o)=>{const sk='M50 20C64 20 72 30 72 42C72 52 66 56 64 62L62 70L38 70L36 62C34 56 28 52 28 42C28 30 36 20 50 20Z';return`
  <path d="${sk}" fill="url(#${p}N)" ${saO('#000',.9)}/>${saSh(p,sk)}
  ${saMir(`<path d="M34 42C34 36 40 34 45 36C48 38 48 46 45 49C41 52 34 50 34 42Z" fill="#06040a"/>`+saEye(p,40.5,43,2.6,2.6,0,'n')+`<path d="M30 30Q34 26 38 28" stroke="#000" stroke-width=".7" fill="none" opacity=".4"/>`)}
  <path d="M47 50L53 50L50 56Z" fill="#06040a"/><path d="M38 62L62 62L61 70L39 70Z" fill="#06040a"/>${maTeeth(39,61,62,4,false,8)}
  <path d="M56 24L58 30L55 34" stroke="#000" stroke-width=".7" fill="none" opacity=".5"/>`},
 astro:(p,o)=>{const hl='M50 16C66 16 76 28 76 44C76 60 66 72 50 72C34 72 24 60 24 44C24 28 34 16 50 16Z',vs='M50 26C62 26 68 34 68 44C68 54 62 60 50 60C38 60 32 54 32 44C32 34 38 26 50 26Z';return`
  <path d="${hl}" fill="url(#${p}T)" ${saO('#000',.9)}/>${saSh(p,hl)}${saMir(`<rect x="20" y="38" width="6" height="14" rx="2" fill="url(#${p}R)" ${saO('#000',.6)}/>`)}
  <path d="${vs}" fill="url(#${p}C)" ${saO('#000',.8)}/><path d="M38 32Q46 28 56 31L44 50Q38 44 38 32Z" fill="#fff" opacity=".35"/><path d="M58 52Q64 48 65 40" stroke="#fff" stroke-width="1.4" fill="none" opacity=".4"/>
  ${saSt([[56,40,.7],[60,36,.5],[48,52,.5],[62,46,.4]],'#fff',.9)}<path d="M40 66H60" stroke="#e8b030" stroke-width="2"/><circle cx="50" cy="66" r="2" fill="url(#${p}J)"/>`}
};
/* بيك النسر/البومة دهب */
const clY2=p=>`<defs><linearGradient id="${p}Y2" x1="0" y1="0" x2="0" y2="1">${saStp(['#fff2a8','#f5b82e','#a86a08'])}</linearGradient></defs>`;
/* المواصفات: [الاسم، الرأس، خلفية، جلد/فرو، لون تاني، عيون، درع، جوهرة، تاج، تأثير، مكان الكتاف] */
const CL=[
 ['ملك الغابة','lion',['#ffcf6a','#b05a10','#2a0e02'],['#ffe2a8','#e0a24a','#8a4a12','#3a1a04'],['#a8540e','#6a2a06','#2a0c02'],['#fff3a0','#ffb000'],'gold','ruby','crown','embers'],
 ['الأسد الأسود','lion',['#3a3a5a','#141428','#05050c'],['#c8a880','#8a6a48','#3a2a1a','#140c06'],['#2a2a3a','#0c0c14','#000'],['#ff4a2a','#a80000'],'dark','ruby','spikes','embers'],
 ['أسد الجليد','lion',['#d8f6ff','#4aa8d8','#0a2a4a'],['#ffffff','#d4e8f2','#7a9ab0','#2a4458'],['#eaf8ff','#8ac4e0','#2a5a7a'],['#7ff0ff','#0a7ab8'],'ice','ice','circlet','snow'],
 ['سلطان السافانا','lion',['#ffb86a','#c0461a','#3a0a02'],['#ffd8a0','#d89048','#7a3e10','#2a1004'],['#7a2a0a','#4a1404','#1a0602'],['#ffe680','#ff8a00'],'ruby','amber','circlet','stars'],
 ['النمر الإمبراطور','tiger',['#ff9a3a','#a8300a','#2a0802'],['#ffcf80','#f08a20','#a84a08','#3a1402'],['#fff','#f0e0c8','#a08a6a'],['#c6ff6a','#3a9a00'],'gold','emer','crown','embers'],
 ['النمر الأبيض','tiger',['#e8f0ff','#6a7ab8','#141a3a'],['#ffffff','#e8e4ee','#9a96a8','#3a3848'],['#fff','#e0e0f0','#8a8aa0'],['#7ab8ff','#1a4ab8'],'steel','sapph','circlet','snow'],
 ['نمر البرق','tiger',['#7ac8ff','#1a4a9a','#040c2a'],['#ffe08a','#f0a020','#a85a08','#2a1402'],['#fff','#f0e0c8','#a08a6a'],['#bff0ff','#2a8aff'],'royal','sapph','spikes','bolts'],
 ['الفهد الأسود','panther',['#5a3a8a','#1a0c3a','#05020e'],['#5a5a6e','#2a2a3a','#0c0c14','#000'],['#2a2a3a','#0c0c14','#000'],['#ffe23a','#c88a00'],'dark','amet','circlet','stars'],
 ['فهد الظلام','panther',['#3a0a2a','#14020e','#000'],['#4a4a5a','#22222e','#0a0a10','#000'],['#22222e','#0a0a10','#000'],['#ff3a8a','#a8004a'],'ruby','ruby','spikes','embers'],
 ['ذئب القمر','wolf',['#a8c8ff','#2a4a8a','#060c22'],['#e8eef6','#a8b4c8','#4a5468','#141a24'],['#fff','#d8dee8','#8a94a8'],['#7ff0ff','#0a8ab8'],'steel','ice','circlet','stars'],
 ['الذئب الأحمر','wolf',['#ff7a4a','#8a1a0a','#200402'],['#d89070','#a8502a','#5a1e0a','#1e0804'],['#fff','#f0dcd0','#a07a6a'],['#ffe23a','#ff6a00'],'ruby','ruby','spikes','embers'],
 ['قائد القطيع','wolf',['#4a4a5a','#1a1a24','#06060a'],['#8a8a98','#4a4a58','#1e1e28','#08080c'],['#d8d8e0','#9a9aa8','#4a4a58'],['#ffd23a','#e07000'],'dark','amber','crown','embers'],
 ['ذئب الشتاء','wolf',['#e8fbff','#7ac0e0','#14405a'],['#ffffff','#e0eef6','#9ab4c8','#3a5468'],['#fff','#eef6fa','#a8c0d0'],['#3affd0','#008a6a'],'ice','emer','circlet','snow'],
 ['الدب العملاق','bear',['#c88a4a','#5a2a0a','#1a0802'],['#a8784a','#6a4220','#3a2010','#140a04'],['#e8c8a0','#b08858','#6a4a2a'],['#ffd23a','#c06a00'],'gold','amber','crown','stars'],
 ['الدب القطبي','bear',['#eafcff','#8ad0f0','#1a4a6a'],['#ffffff','#eef4f8','#b0c4d0','#5a7488'],['#ffffff','#e0eaf0','#9ab0c0'],['#6ab8ff','#0a4ab8'],'ice','sapph','circlet','snow'],
 ['دب الحرب','bear',['#8a2a1a','#3a0a04','#0c0201'],['#7a5a3a','#4a3220','#24160a','#0a0602'],['#c8a888','#8a6a4a','#4a3220'],['#ff5a2a','#b81a00'],'steel','ruby','spikes','embers'],
 ['النسر الملكي','eagle',['#ffd86a','#b8700a','#2a1402'],['#ffffff','#f0ece0','#b8a888','#5a4a2a'],['#8a5a2a','#5a3412','#2a1806'],['#ffe23a','#e08a00'],'gold','ruby','crown','stars'],
 ['صقر الصحرا','eagle',['#ffc88a','#c0702a','#3a1806'],['#e8c08a','#c08a4a','#7a5020','#2a1a08'],['#a86a2a','#7a4414','#3a1e06'],['#fff07a','#e0a000'],'ember','amber','circlet','embers'],
 ['نسر العاصفة','eagle',['#8ab8e8','#2a4a7a','#0a1428'],['#f0f4fa','#c8d0dc','#7a8498','#2a3040'],['#4a5468','#2a3040','#10141c'],['#bff0ff','#2a8aff'],'steel','sapph','spikes','bolts'],
 ['تنين النار','dragon',['#ff8a3a','#a81a0a','#200202'],['#ff9a5a','#d8401a','#7a1004','#2a0402'],['#ffd23a','#c06a00','#5a2a00'],['#fff07a','#ff8a00'],'ember','ruby','spikes','embers'],
 ['تنين الزمرد','dragon',['#8affc0','#0a7a4a','#021e12'],['#9af0b8','#2ab070','#0a5a32','#021e10'],['#d8ffb0','#7ac03a','#2a5a0a'],['#ffe23a','#c08a00'],'jade','emer','crown','stars'],
 ['تنين الجليد','dragon',['#d8f8ff','#5ab0e0','#0a2a4a'],['#e8fbff','#9ad8f0','#3a8ab0','#0a2a44'],['#ffffff','#b8e8f8','#5a9ab8'],['#7ff0ff','#0a7ab8'],'ice','ice','circlet','snow'],
 ['تنين الليل','dragon',['#6a4aa8','#1e0a4a','#06021a'],['#7a6a9a','#3a2a5a','#14082a','#040208'],['#b8a0e8','#6a4ab0','#2a1a5a'],['#ff4ad8','#a8007a'],'royal','amet','spikes','stars'],
 ['تنين الدهب','dragon',['#fff0a0','#d89a1a','#3a2002'],['#fff0b0','#f0c040','#a87010','#3a2402'],['#fff','#f8e0a0','#b08a3a'],['#ff4a2a','#a80000'],'gold','ruby','crown','embers'],
 ['كبش الجبل','ram',['#c8b8a0','#6a5a44','#1e1a12'],['#f4ece0','#d8ccb8','#9a8a70','#3a3020'],['#fff','#e8dccc','#a89878'],['#ffd23a','#c08a00'],'steel','amber','none','snow'],
 ['الكبش الناري','ram',['#ff8a4a','#8a200a','#200402'],['#5a4a44','#3a2e2a','#1a1412','#060404'],['#7a6a64','#4a3e3a','#1a1412'],['#ff6a1a','#b82a00'],'ember','ruby','none','embers'],
 ['أمير الغزلان','stag',['#b8e88a','#3a7a2a','#0a1e06'],['#e0a870','#b0703a','#6a3a14','#2a1404'],['#fff','#f0e0cc','#a88a6a'],['#ffe680','#d8a000'],'jade','emer','none','stars'],
 ['غزال الشفق','stag',['#ffb0d0','#8a3a8a','#1e0a2a'],['#d8a07a','#a86a44','#5a3418','#200e04'],['#fff','#f0e0cc','#a88a6a'],['#ffd8ff','#c04ad8'],'royal','amet','none','stars'],
 ['الخرتيت المدرع','rhino',['#a8b0c0','#4a5260','#14181e'],['#b8b8c0','#8a8a96','#4a4a54','#1a1a20'],['#c8c8d0','#8a8a96','#4a4a54'],['#ffd23a','#c08a00'],'steel','amber','none','stars'],
 ['خرتيت البركان','rhino',['#ff7a3a','#7a1a0a','#1a0402'],['#7a6a64','#4a3e3a','#241c1a','#0a0606'],['#9a8a84','#5a4e4a','#241c1a'],['#ff4a1a','#a81a00'],'ember','ruby','spikes','embers'],
 ['ملك الجبال','ape',['#8ab8a0','#2a5a40','#06180e'],['#4a4a52','#2a2a32','#121218','#040406'],['#8a7a70','#5a4a44','#2a201c'],['#ffd23a','#c08a00'],'gold','emer','crown','stars'],
 ['الغوريلا الفضية','ape',['#c8d0e0','#5a6a8a','#141c2e'],['#6a6a74','#3a3a44','#18181e','#060608'],['#c8c8d4','#8a8a98','#4a4a58'],['#7ab8ff','#1a4ab8'],'steel','sapph','circlet','bolts'],
 ['بومة الحكمة','owl',['#d8c8a0','#7a6440','#1e180a'],['#c8a878','#9a7a4a','#5a4424','#201808'],['#f4ead8','#d8c8a8','#9a8a6a'],['#ffd23a','#e08a00'],'gold','amber','circlet','stars'],
 ['بومة الليل','owl',['#5a6ab8','#1a1a5a','#04041a'],['#6a6a8a','#3a3a5a','#18182a','#06060e'],['#c8c8e0','#8a8ab0','#3a3a5a'],['#7ff0ff','#0a8ab8'],'royal','ice','spikes','stars'],
 ['الثعلب الماكر','fox',['#ffb06a','#b04a10','#2a0a02'],['#ffa860','#e8702a','#a83a0a','#3a1002'],['#fff','#f8ece0','#b8a088'],['#c6ff6a','#3a9a00'],'ember','emer','circlet','embers'],
 ['ثعلب التلج','fox',['#e8faff','#8ac8e8','#1a4a6a'],['#ffffff','#e8f0f6','#a8bccc','#4a6074'],['#fff','#f0f6fa','#b0c4d0'],['#6ab8ff','#0a4ab8'],'ice','sapph','crown','snow'],
 ['قرش الأعماق','shark',['#4ab8d8','#0a4a7a','#020e22'],['#a8bccc','#6a8298','#2a3e52','#0a141e'],['#fff','#e8eef4','#a8b8c8'],['#ffffff','#5ad8ff'],'steel','ice','none','bubbles'],
 ['ملك الكوبرا','cobra',['#d8ff8a','#4a8a0a','#0c1e02'],['#c8e870','#8ab830','#3a6a08','#122002'],['#6a8a1a','#3a5a08','#142002'],['#ffd23a','#e08a00'],'jade','emer','crown','stars'],
 ['الكوبرا السودا','cobra',['#8a6aa8','#2a1a4a','#08040e'],['#4a4a58','#2a2a36','#121218','#040406'],['#3a3a48','#1a1a24','#06060a'],['#ff3a3a','#a80000'],'dark','ruby','spikes','embers'],
 ['عملاق الصخر','golem',['#c8a87a','#6a4a2a','#1a0e04'],['#b8b0a8','#8a827a','#4a4440','#1a1816'],['#b8b0a8','#8a827a','#4a4440'],['#ffb020','#ff5a00'],'steel','amber','none','embers'],
 ['عملاق الحمم','golem',['#ff6a2a','#7a1404','#180200'],['#5a4a44','#3a2e2a','#1a1412','#060404'],['#5a4a44','#3a2e2a','#1a1412'],['#ffe23a','#ff4a00'],'ember','ruby','spikes','embers'],
 ['عملاق الكريستال','golem',['#c8a8ff','#4a2a9a','#0c0428'],['#e0d0ff','#a888f0','#5a3ab0','#1a0a48'],['#e0d0ff','#a888f0','#5a3ab0'],['#7ff0ff','#0a8ab8'],'royal','amet','circlet','stars'],
 ['الروبوت الحارس','mech',['#6ab8ff','#1a3a7a','#040a1e'],['#f0f4fa','#a8b4c4','#4a5468','#141a24'],['#a8b4c4','#4a5468','#141a24'],['#7ff0ff','#0a8ab8'],'steel','ice','none','bolts'],
 ['الآلة الحمرا','mech',['#ff6a5a','#7a0a14','#1a0204'],['#e0e0e8','#9a9aa8','#4a4a58','#141418'],['#9a9aa8','#4a4a58','#141418'],['#ff3a2a','#a80000'],'ruby','ruby','spikes','embers'],
 ['الفارس الذهبي','knight',['#ffe08a','#a8700a','#2a1802'],['#fff','#e0e0e8','#8a8a98','#2a2a34'],['#ff3a3a','#a80010','#3a0004'],['#7ff0ff','#0a8ab8'],'gold','sapph','crown','stars'],
 ['فارس الظلام','knight',['#5a3a7a','#1a0a2e','#04020a'],['#8a8a9a','#4a4a5a','#1e1e28','#08080c'],['#6a2aa8','#3a0a6a','#14022a'],['#ff3a3a','#a80000'],'dark','amet','spikes','embers'],
 ['الساموراي','samurai',['#ff8a8a','#8a1a2a','#1e0408'],['#e8303a','#a81420','#5a060c','#1e0204'],['#2a2a3a','#14141e','#040406'],['#ffe23a','#e08a00'],'ruby','amber','none','stars'],
 ['المحارب الشمالي','viking',['#a8c8e8','#3a5a8a','#0a1428'],['#f0c8a0','#d8a070','#8a5a34','#2a1808'],['#e8a040','#b8701a','#6a3a08'],['#7ab8ff','#1a4ab8'],'steel','sapph','none','snow'],
 ['فارس الجماجم','skull',['#6aff8a','#0a5a2a','#02140a'],['#fffbea','#e8dcc0','#a89878','#3a3020'],['#fff','#e8dcc0','#a89878'],['#6aff8a','#00a83a'],'dark','emer','crown','embers'],
 ['رائد الفضاء','astro',['#7a6aff','#1a0a6a','#04021a'],['#ffffff','#d8dce8','#8a90a8','#2a2e3e'],['#ffcf6a','#e07a1a','#5a1e04'],['#ffffff','#7ab8ff'],'steel','sapph','none','stars']
];
const CLHEADY={lion:20,tiger:22,wolf:21,bear:21,eagle:19,dragon:23,ram:24,stag:0,rhino:24,ape:20,owl:22,panther:22,fox:27,shark:0,cobra:12,golem:22,mech:18,knight:0,samurai:0,viking:0,skull:18,astro:0};
function clSVG(i,uid){const c=CL[i]||CL[0],[n,sp,bg,sk,cl,eye,ar,gem,acc,fx]=c,p='cl'+i+(uid||''),o={bg,sk,cl,eye,ar,gem,acc,fx,glow:eye[0],ray:eye[0]};
  const head=(CLH[sp]||CLH.lion)(p,o),cy=CLHEADY[sp],nk=clNeck(p,sp),A0=clArmor(p,o),cut=A0.lastIndexOf('<path d="M50 '),arm=[A0.slice(0,cut),A0.slice(cut)];
  return clDefs(p,o)+clY2(p)+clBg(p,o)+nk.neck+arm[0]+nk.collar+arm[1]+head+(cy&&acc&&acc!=='none'?clCrown(p,o,cy-8):'')+
   `<circle cx="50" cy="50" r="48.2" fill="none" stroke="url(#${p}Z)" stroke-width="2.2"/><circle cx="50" cy="50" r="45.6" fill="none" stroke="#fff" stroke-width=".4" opacity=".45"/>`+saEnd(p)}
CL.forEach((_,i)=>{TIER['c:'+i]='myth'});
const clName=i=>(CL[i]||[''])[0];
