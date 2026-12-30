/* ===== وحش الأسبوع: رسومات متجهة (SVG) مرسومة باليد =====
   8 وحوش ثابتة بتلف بالترتيب، فوحش الأسبوع ده دايمًا غير اللي قبله. العشيرة بتبدأ من نقطة تانية في اللفة.
   كل وحش: name / title / C (ألوان) / art(p,dead). p = بادئة ids. */
function baDefs(p,C){return`<defs>
 <radialGradient id="${p}b" cx=".36" cy=".26" r=".95"><stop offset="0" stop-color="${C.l}"/><stop offset=".42" stop-color="${C.m}"/><stop offset="1" stop-color="${C.d}"/></radialGradient>
 <linearGradient id="${p}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.l}"/><stop offset=".55" stop-color="${C.m}"/><stop offset="1" stop-color="${C.d}"/></linearGradient>
 <linearGradient id="${p}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.m}"/><stop offset="1" stop-color="${C.d}"/></linearGradient>
 <radialGradient id="${p}e" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${C.e}"/><stop offset="1" stop-color="${C.g}"/></radialGradient>
 <radialGradient id="${p}a" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.g}" stop-opacity=".85"/><stop offset="1" stop-color="${C.g}" stop-opacity="0"/></radialGradient>
 <radialGradient id="${p}m" cx=".5" cy=".35" r=".65"><stop offset="0" stop-color="${C.g}"/><stop offset=".45" stop-color="${C.d}"/><stop offset="1" stop-color="#000"/></radialGradient>
 <linearGradient id="${p}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#b9a98a"/></linearGradient>
 <clipPath id="${p}c"><rect width="200" height="200" rx="16"/></clipPath>
 <filter id="${p}f" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>`}
const baMir=s=>s+`<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
const baF=n=>(+n).toFixed(1);
/* عين بتنور. k: s=شق طولي h=شق عرضي r=مدورة n=من غير بؤبؤ */
function baEye(p,x,y,rx,ry,rot,dead,k){
  /* العيون الصغيرة (زي عيون العنكبوت الجانبية) لما الوحش يتهزم بتتقفل نقطة غامقة بدل X، عشان الـX متطلعش برا الراس */
  if(dead&&Math.min(rx,ry)<4)return`<ellipse cx="${baF(x)}" cy="${baF(y)}" rx="${baF(rx*.7)}" ry="${baF(Math.max(.8,ry*.35))}" fill="#1a1a1a" opacity=".8"/>`;
  if(dead)return`<path d="M${baF(x-rx*.7)} ${baF(y-ry*.8)}L${baF(x+rx*.7)} ${baF(y+ry*.8)}M${baF(x+rx*.7)} ${baF(y-ry*.8)}L${baF(x-rx*.7)} ${baF(y+ry*.8)}" stroke="#e8e8e8" stroke-width="${baF(Math.max(2.2,Math.min(rx,ry)*.5))}" stroke-linecap="round" opacity=".8"/>`;
  const m=Math.min(rx,ry);
  return`<g transform="rotate(${rot} ${x} ${y})"><ellipse class="bsgl" cx="${x}" cy="${y}" rx="${baF(rx*2.3)}" ry="${baF(ry*2.3)}" fill="url(#${p}a)"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${p}e)"/>`+
   (k==='s'?`<ellipse cx="${x}" cy="${y}" rx="${baF(rx*.15)}" ry="${baF(ry*.9)}" fill="#0b0000"/>`:k==='h'?`<rect x="${baF(x-rx*.55)}" y="${baF(y-ry*.14)}" width="${baF(rx*1.1)}" height="${baF(ry*.28)}" rx="${baF(ry*.14)}" fill="#0b0000"/>`:k==='r'?`<circle cx="${x}" cy="${y}" r="${baF(m*.42)}" fill="#0b0000"/>`:'')+
   `<ellipse cx="${baF(x-rx*.34)}" cy="${baF(y-ry*.4)}" rx="${baF(rx*.2)}" ry="${baF(ry*.15)}" fill="#fff" opacity=".9"/></g>`}
/* شكل مدبّب ماشي على منحنى (مجس / رجل / ديل) */
function baPt(P,t){const u=1-t;return[u*u*u*P[0]+3*u*u*t*P[2]+3*u*t*t*P[4]+t*t*t*P[6],u*u*u*P[1]+3*u*u*t*P[3]+3*u*t*t*P[5]+t*t*t*P[7]]}
function baTaper(P,w0,w1,n){n=n||16;const L=[],R=[];for(let i=0;i<=n;i++){const t=i/n,a=baPt(P,Math.max(0,t-.02)),b=baPt(P,Math.min(1,t+.02)),c=baPt(P,t);let dx=b[0]-a[0],dy=b[1]-a[1];const q=Math.hypot(dx,dy)||1;dx/=q;dy/=q;const w=(w0+(w1-w0)*t)/2;L.push([c[0]-dy*w,c[1]+dx*w]);R.push([c[0]+dy*w,c[1]-dx*w])}
  const f=q=>baF(q[0])+' '+baF(q[1]);return'M'+L.map(f).join('L')+'L'+R.reverse().map(f).join('L')+'Z'}
/* حافة مسننة (فرو / جليد / دخان) على قوس */
function baJag(cx,cy,rx,ry,a0,a1,n,amp,sharp){let s='';for(let i=0;i<=n*2;i++){const t=a0+(a1-a0)*i/(n*2),o=i%2?(sharp?amp:amp*.6):0;s+=(i?'L':'M')+baF(cx+Math.cos(t)*(rx+o))+' '+baF(cy+Math.sin(t)*(ry+o))}return s}
/* سنان: صف مثلثات */
function baTeeth(p,x0,x1,y,h,up,n,curve){let s='';for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,m=(a+b)/2,c=curve?Math.sin(Math.PI*(m-x0)/(x1-x0))*curve:0,hh=h*(.65+.35*Math.sin(Math.PI*(m-x0)/(x1-x0)));
  s+=`<path d="M${baF(a)} ${baF(y+(up?-c:c))}L${baF(m)} ${baF(up?y-c-hh:y+c+hh)}L${baF(b)} ${baF(y+(up?-c:c))}Z" fill="url(#${p}t)" stroke="#3a2a1a" stroke-width=".6"/>`}return s}
const baDots=(pts,col,cls)=>pts.map(([x,y,r])=>`<circle${cls?` class="${cls}"`:''} cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('');

const BOSSART=[
 /* 0 ─ التنين */
 {name:'جَمرَزان',title:'تنين الحروف المحروقة',C:{d:'#170303',m:'#8a1410',l:'#e2542c',g:'#ff6a00',e:'#ffe14a'},art:(p,dead,C)=>{
  const wing=`<path d="M78 112C62 80 44 50 20 16C26 44 20 62 4 76C18 80 22 96 12 112C28 108 36 120 34 136C48 126 60 126 70 136Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="1.5"/>
   <path d="M78 112L20 16M50 62L4 76M56 80L12 112M64 98L34 136" stroke="${C.l}" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
   <path d="M20 16l-5-10 9 6z" fill="url(#${p}t)"/><path d="M70 104C58 84 44 66 30 50" stroke="#000" stroke-width="7" opacity=".18" stroke-linecap="round"/>`;
  return`<ellipse cx="100" cy="92" rx="92" ry="80" fill="url(#${p}a)" opacity=".35"/>${baMir(wing)}
  <path d="M60 118C52 150 56 178 66 194L134 194C144 178 148 150 140 118Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/>
  ${[132,144,156,168,180].map(y=>`<path d="M84 ${y}Q100 ${y+8} 116 ${y}L113 ${y+10}Q100 ${y+16} 87 ${y+10}Z" fill="#f0a060" opacity=".5" stroke="${C.d}" stroke-width="1"/>`).join('')}
  ${baMir(`<path d="M58 156C42 164 36 180 40 194L70 194C68 182 68 170 70 160Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="2"/><path d="M42 194c-4-6-2-12 2-14c0 6 2 10 4 14zM52 194c-3-7 0-13 4-14c-1 6 0 10 2 14zM62 194c-2-7 1-12 5-13c-1 5 0 9 1 13z" fill="url(#${p}t)"/>`)}
  ${baMir(`<path d="M66 52C44 42 28 22 30 0C40 20 56 30 82 36Z" fill="url(#${p}t)" stroke="#4a3418" stroke-width="1.4"/><path d="M58 44l-4 5M48 34l-5 4M40 22l-5 2" stroke="#6b5230" stroke-width="1.6"/>
   <path d="M60 66C42 64 30 56 24 44C36 50 48 52 64 56Z" fill="url(#${p}t)" stroke="#4a3418" stroke-width="1.2"/>
   <path d="M56 84L30 80L56 98ZM62 102L38 108L64 114Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="1.2"/>`)}
  <path d="M100 28C124 28 142 38 148 58C152 72 148 86 138 94C134 106 128 118 124 130C120 142 112 148 100 148C88 148 80 142 76 130C72 118 66 106 62 94C52 86 48 72 52 58C58 38 76 28 100 28Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <path d="M92 30L100 10L108 30ZM95 44L100 32L105 44Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="1"/>
  <g stroke="${C.d}" stroke-width="1.1" fill="none" opacity=".45">${[[84,48],[100,52],[116,48],[76,60],[124,60],[92,62],[108,62]].map(([x,y])=>`<path d="M${x-5} ${y}q5 5 10 0"/>`).join('')}</g>
  <ellipse cx="86" cy="44" rx="16" ry="7" fill="#fff" opacity=".13"/>
  ${baMir(baEye(p,80,76,10,5.6,16,dead,'s')+`<path d="M58 62C70 58 86 62 98 74L96 80C84 70 72 68 58 72Z" fill="${C.d}"/>`)}
  ${baMir(`<ellipse cx="90" cy="112" rx="4" ry="2.2" fill="#140000" transform="rotate(-28 90 112)"/>`)}
  ${dead?'':`<g class="bsgl" stroke="#bbb" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"><path d="M86 108C78 100 86 94 78 86M114 108C122 100 114 94 122 86"/></g>`}
  <path d="M78 120C88 126 112 126 122 120C120 138 112 150 100 152C88 150 80 138 78 120Z" fill="url(#${p}m)"/>
  ${dead?'':`<ellipse class="bsgl" cx="100" cy="136" rx="14" ry="9" fill="${C.g}" opacity=".55" filter="url(#${p}f)"/>`}
  ${baMir(`<path d="M82 121L86 138L90 122Z" fill="url(#${p}t)" stroke="#3a2a1a" stroke-width=".6"/><path d="M91 123L93 131L96 124Z" fill="url(#${p}t)"/>`)}
  <path d="M74 128C78 148 90 160 100 162C110 160 122 148 126 128C120 142 110 152 100 152C90 152 80 142 74 128Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.6"/>
  ${baMir(`<path d="M86 150L89 139L92 151Z" fill="url(#${p}t)"/>`)}
  ${dead?'':baDots([[30,150,1.6],[172,140,2],[18,96,1.3],[184,70,1.5],[150,176,1.4],[44,176,1.2]],C.e,'bsgl')}`}},

 /* 1 ─ الفضائي */
 {name:'زُرقُل',title:'سارق الكلمات من المجرّة',C:{d:'#06120c',m:'#4a7a5e',l:'#b6e6bf',g:'#ff2340',e:'#ffb0b8'},art:(p,dead,C)=>{
  const eye=dead?`<path d="M62 72L84 92M84 72L62 92" stroke="#e8e8e8" stroke-width="4" stroke-linecap="round"/>`:
   `<path d="M50 76C56 58 80 56 94 70C96 88 80 98 66 96C56 94 48 86 50 76Z" fill="#010203" stroke="#000" stroke-width="2"/>
    <path d="M56 70C62 62 76 60 86 66" stroke="#5a7a90" stroke-width="2" fill="none" opacity=".7"/>
    <ellipse class="bsgl" cx="74" cy="80" rx="10" ry="12" fill="url(#${p}a)"/><ellipse cx="74" cy="80" rx="2.6" ry="9" fill="url(#${p}e)" transform="rotate(20 74 80)" filter="url(#${p}f)"/>
    <ellipse cx="62" cy="72" rx="5" ry="2.6" fill="#fff" opacity=".8" transform="rotate(-25 62 72)"/><circle cx="84" cy="88" r="1.4" fill="#fff" opacity=".6"/>`;
  return`<path d="M72 0L128 0L176 200L24 200Z" fill="${C.l}" opacity=".07"/>${dead?'':baDots([[40,30,1.4],[160,22,1.8],[22,120,1.2],[178,110,1.5],[150,60,1],[52,150,1.2]],C.l,'bsgl')}
  <path d="M26 196C30 172 58 160 100 160C142 160 170 172 174 196Z" fill="#1b2430" stroke="#000" stroke-width="2"/>
  <path d="M60 166L100 186L140 166" stroke="${C.g}" stroke-width="2.4" fill="none" class="bsgl" filter="url(#${p}f)"/><path d="M30 186L60 166M170 186L140 166" stroke="#3a4a5c" stroke-width="2"/>
  <path d="M88 138L84 168L116 168L112 138Z" fill="url(#${p}k)"/><path d="M92 146L96 166M108 146L104 166" stroke="${C.d}" stroke-width="1.4" opacity=".6"/>
  <path d="M100 12C142 12 168 40 166 76C164 100 150 114 136 126C126 136 116 152 100 154C84 152 74 136 64 126C50 114 36 100 34 76C32 40 58 12 100 12Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <g fill="none" stroke="#5b2e6e" stroke-width="1.6" opacity=".55" stroke-linecap="round"><path d="M46 52C56 48 58 38 68 34M58 30C62 24 60 18 66 16M154 52C144 48 142 38 132 34M142 30C138 24 140 18 134 16M100 24C96 30 104 34 100 40"/></g>
  <ellipse cx="78" cy="30" rx="22" ry="9" fill="#fff" opacity=".16"/>
  ${dead?`<path d="M94 38L106 50M106 38L94 50" stroke="#e8e8e8" stroke-width="3" stroke-linecap="round"/>`:`<path d="M100 30C106 36 106 52 100 58C94 52 94 36 100 30Z" fill="#010203"/><ellipse class="bsgl" cx="100" cy="44" rx="6" ry="12" fill="url(#${p}a)"/><ellipse cx="100" cy="44" rx="1.8" ry="8" fill="url(#${p}e)" filter="url(#${p}f)"/>`}
  ${baMir(eye)}${baMir(`<path d="M46 70C58 54 82 54 98 68" stroke="${C.d}" stroke-width="3" fill="none" opacity=".55"/>`)}
  ${baMir(`<path d="M94 106L97 104" stroke="${C.d}" stroke-width="2" stroke-linecap="round"/>`)}
  <path d="M84 118C90 112 110 112 116 118C116 136 108 146 100 146C92 146 84 136 84 118Z" fill="url(#${p}m)" stroke="${C.d}" stroke-width="1.5"/>
  ${baTeeth(p,85,115,118,7,false,8)}${baTeeth(p,88,112,142,6,true,6)}
  ${baMir(`<path d="M30 200C32 186 40 176 50 172C58 170 64 176 62 186L58 200Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.6"/>
   <path d="${baTaper([40,178,30,166,22,156,16,140],8,2.6)}" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1"/><path d="${baTaper([48,174,46,158,44,146,46,130],8,2.6)}" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1"/><path d="${baTaper([56,174,62,162,68,152,76,142],7.4,2.4)}" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1"/>
   <circle cx="26" cy="160" r="2.6" fill="${C.m}"/><circle cx="45" cy="150" r="2.6" fill="${C.m}"/><circle cx="64" cy="156" r="2.4" fill="${C.m}"/>
   <path d="M16 140l-4-9 7 5zM46 130l1-10 3 9zM76 142l5-8-1 10z" fill="#0b0b0b"/>`)}`}},

 /* 2 ─ الأتوبيس الملعون */
 {name:'كومبليتوس',title:'الأتوبيس الملعون… آخر رحلة',C:{d:'#2a1602',m:'#d2900e',l:'#ffe08a',g:'#3df0ff',e:'#d8feff'},art:(p,dead,C)=>
  `<ellipse cx="100" cy="100" rx="96" ry="90" fill="url(#${p}a)" opacity=".25"/>
  ${baMir(`<path d="M36 52C18 40 12 22 20 6C22 22 30 32 44 40Z" fill="#3c3c44" stroke="#111" stroke-width="1.4"/><rect x="10" y="2" width="14" height="10" rx="3" fill="#2a2a30" stroke="#111" transform="rotate(-20 17 7)"/>`)}
  ${baMir(`<ellipse cx="52" cy="190" rx="16" ry="9" fill="#111"/><ellipse cx="52" cy="190" rx="6" ry="3.5" fill="#555"/>`)}
  <path d="M36 38Q36 22 52 20L148 20Q164 22 164 38L170 168Q170 182 156 182L44 182Q30 182 30 168Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="2.6"/>
  <path d="M40 40Q40 28 52 26L148 26Q160 28 160 40" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>
  <g fill="#7a3b0a" opacity=".55"><path d="M150 60c8 2 10 12 6 18c-6-2-10-10-6-18zM40 104c6-4 12 2 10 8c-6 2-12-2-10-8zM140 150c6 0 10 6 6 10c-6 0-8-6-6-10z"/></g>
  <rect x="62" y="27" width="76" height="16" rx="3" fill="#0a0a0a" stroke="#333"/>
  <text x="100" y="39.5" text-anchor="middle" font-size="11" font-weight="900" fill="${dead?'#555':'#ff8a1a'}" font-family="sans-serif" ${dead?'':`filter="url(#${p}f)" class="bsgl"`}>كومبليت</text>
  ${baMir(`<path d="M40 50L96 66L96 102L40 98Z" fill="#05070a" stroke="${C.d}" stroke-width="2.4"/><path d="M46 58L70 64" stroke="#9fc4d8" stroke-width="2" opacity=".35"/>`+baEye(p,72,84,9,6.5,14,dead,'r')+`<path d="M44 92L58 76L54 86L66 80" stroke="#cfe" stroke-width="1" fill="none" opacity=".5"/>`)}
  <path d="M98 64L102 64L102 104L98 104Z" fill="${C.d}"/>
  <path d="M44 114Q100 100 156 114L152 160Q100 178 48 160Z" fill="url(#${p}m)" stroke="${C.d}" stroke-width="2.4"/>
  ${dead?'':`<ellipse class="bsgl" cx="100" cy="140" rx="34" ry="12" fill="${C.g}" opacity=".25" filter="url(#${p}f)"/>`}
  ${baTeeth(p,46,154,113,13,false,11,-6)}${baTeeth(p,50,150,161,11,true,10,7)}
  <path d="M90 150C86 170 94 190 104 188C116 186 114 168 112 150Z" fill="#b0174e" stroke="#4a0018" stroke-width="1.5"/><path d="M101 156L102 178" stroke="#4a0018" stroke-width="1.4"/>
  <rect x="26" y="176" width="148" height="9" rx="4" fill="#5a5a62" stroke="#111"/>
  ${baMir(`<circle cx="44" cy="168" r="8" fill="#111"/><circle cx="44" cy="168" r="5.5" fill="${dead?'#444':`url(#${p}e)`}" ${dead?'':`class="bsgl" filter="url(#${p}f)"`}/>`)}
`},

 /* 3 ─ الأخطبوط */
 {name:'أبو الحِبر',title:'ملك الأعماق السودا',C:{d:'#13052a',m:'#5e2a8c',l:'#c094ea',g:'#22f0c4',e:'#c4fff0'},art:(p,dead,C)=>{
  const T=[[84,108,60,130,20,120,8,150],[88,112,70,150,40,170,30,196],[94,114,90,150,70,170,72,198],[106,114,110,150,130,170,128,198],[112,112,130,150,160,170,170,196],[116,108,140,130,180,120,192,150]];
  const tent=(P,i)=>{let s=`<path d="${baTaper(P,16,3,20)}" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.4"/>`;for(let k=3;k<14;k+=2){const [x,y]=baPt(P,k/16);s+=`<circle cx="${baF(x)}" cy="${baF(y+2)}" r="${baF(2.6-k*.13)}" fill="#f2c6e8" stroke="${C.d}" stroke-width=".6"/>`}return s};
  return`<ellipse cx="100" cy="90" rx="94" ry="86" fill="url(#${p}a)" opacity=".3"/>${dead?'':baDots([[24,40,2.4],[176,52,3],[160,24,1.6],[36,80,1.4],[150,96,1.8]],'none','bsgl').replace(/fill="none"/g,`fill="none" stroke="${C.e}" stroke-width="1"`)}
  ${T.map(tent).join('')}
  <path d="M58 98C62 116 70 126 80 130Q100 120 120 130C130 126 138 116 142 98Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="2"/>
  <path d="M100 6C140 6 160 34 158 66C156 94 136 116 100 118C64 116 44 94 42 66C40 34 60 6 100 6Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  ${baDots([[70,30,4],[124,24,3],[136,48,4.5],[60,56,3],[100,18,2.5],[146,70,2.6],[84,44,2]],C.d).replace(/fill="/g,'opacity=".35" fill="')}
  <ellipse cx="80" cy="26" rx="20" ry="8" fill="#fff" opacity=".18"/>
  ${baMir(`<path d="M50 70C62 62 80 66 92 78L90 84C78 76 64 74 52 78Z" fill="${C.d}"/>`+baEye(p,74,86,12,8.5,10,dead,'h'))}
  <path d="M92 100L100 112L108 100Q100 96 92 100Z" fill="#1a0a10" stroke="#000"/><path d="M95 104L100 110L105 104" stroke="#e8d8b0" stroke-width="1.6" fill="none"/>`}},

 /* 4 ─ العنكبوت */
 {name:'شَبَكوت',title:'ناسج الخانات الفاضية',C:{d:'#050308',m:'#2c1532',l:'#7e4e8e',g:'#ff2bd6',e:'#ffc6f4'},art:(p,dead,C)=>{
  const web=[];for(let k=0;k<12;k++){const a=k/12*Math.PI*2;web.push(`M100 70L${baF(100+Math.cos(a)*130)} ${baF(70+Math.sin(a)*130)}`)}
  for(const r of [26,48,72,98]){let s='';for(let k=0;k<=12;k++){const a=k/12*Math.PI*2;s+=(k?'Q'+baF(100+Math.cos(a-.26)*r*.86)+' '+baF(70+Math.sin(a-.26)*r*.86)+' ':'M')+baF(100+Math.cos(a)*r)+' '+baF(70+Math.sin(a)*r)}web.push(s)}
  const leg=(a,b,c,w)=>`<path d="M${a}L${b}L${c}" stroke="${C.d}" stroke-width="${w+2.6}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${a}L${b}L${c}" stroke="url(#${p}v)" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${b.split(' ')[0]}" cy="${b.split(' ')[1]}" r="${w*.7}" fill="${C.l}" opacity=".6"/>`;
  return`<path d="${web.join('')}" stroke="#d8d0e0" stroke-width=".8" fill="none" opacity=".22" clip-path="url(#${p}c)"/>
  <path d="M100 0L100 30" stroke="#ddd" stroke-width="1.2" opacity=".6"/>
  ${baMir(leg('82 104','44 56','14 120',6)+leg('80 112','34 92','8 160',6)+leg('82 120','40 132','20 192',5.6)+leg('86 126','62 156','52 196',5))}
  <ellipse cx="100" cy="64" rx="46" ry="42" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <g stroke="${C.d}" stroke-width="1.3" fill="none" opacity=".5"><path d="M64 52Q100 64 136 52M60 74Q100 88 140 74M70 92Q100 104 130 92"/></g>
  <path d="M92 40L108 40L102 58L108 76L92 76L98 58Z" fill="${dead?'#555':C.g}" ${dead?'':`class="bsgl" filter="url(#${p}f)"`}/>
  <ellipse cx="82" cy="40" rx="16" ry="8" fill="#fff" opacity=".15"/>
  <ellipse cx="100" cy="120" rx="30" ry="24" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <path d="M74 112C80 100 120 100 126 112" stroke="${C.d}" stroke-width="2" fill="none" opacity=".5"/>
  ${baMir(baEye(p,90,116,6.5,6.5,0,dead,'r')+baEye(p,84,107,3.4,3.4,0,dead,'n')+baEye(p,94,104.5,2.8,2.8,0,dead,'n')+baEye(p,80,124,2.2,2.2,0,dead,'n'))}
  ${baMir(`<path d="M92 132C84 144 88 156 96 158C94 150 96 142 99 136Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="1.4"/><path d="M95 157l1 6" stroke="url(#${p}t)" stroke-width="2.4" stroke-linecap="round"/>`)}
  ${dead?'':`<path class="bsgl" d="M104 164c-3 5-3 8 0 9c3-1 3-4 0-9z" fill="${C.g}" filter="url(#${p}f)"/>`}`}},

 /* 5 ─ المستذئب */
 {name:'عُوَيل',title:'مستذئب نص الليل',C:{d:'#070a16',m:'#3e4c68',l:'#a6b4cf',g:'#ffc21a',e:'#fff4b0'},art:(p,dead,C)=>{
  const fur=(cx,cy,rx,ry,a0,a1,n,amp)=>baJag(cx,cy,rx,ry,a0,a1,n,amp,1);
  return`<circle cx="100" cy="66" r="62" fill="#e9c8a8" opacity=".9"/><circle cx="100" cy="66" r="62" fill="#c0392b" opacity=".35"/>
  <g fill="#b98a6a" opacity=".45"><circle cx="76" cy="48" r="9"/><circle cx="128" cy="86" r="12"/><circle cx="118" cy="36" r="5"/></g>
  <path d="${fur(100,170,78,44,Math.PI,2*Math.PI,13,9)}L178 200L22 200Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="2"/>
  <path d="${fur(100,112,48,46,0,2*Math.PI,20,6)}Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="2"/>
  <path d="M54 120C52 138 42 146 30 152L170 152C158 146 148 138 146 120Z" fill="url(#${p}k)"/>
  ${baMir(`<path d="M64 150C40 146 22 118 27 92L45 100C46 116 56 126 72 132Z" fill="url(#${p}k)" stroke="${C.d}" stroke-width="2"/>`)}
  ${baMir(`<path d="M44 150C30 128 26 104 30 88C38 104 46 118 58 128Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/><path d="M30 88l-6-14 9 8zM36 94l-4-15 8 11zM24 96l-10-10 12 4z" fill="url(#${p}t)"/>`)}
  ${baMir(`<path d="M62 64L48 14L84 46Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.2"/><path d="M62 56L54 26L76 46Z" fill="#7a3040" opacity=".7"/>`)}
  <path d="${fur(100,84,46,44,Math.PI*.95,Math.PI*2.05,12,7)}" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/>
  <path d="M60 100C66 90 134 90 140 100C138 120 126 128 118 132C114 150 108 160 100 160C92 160 86 150 82 132C74 128 62 120 60 100Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/>
  ${baMir(`<path d="${fur(62,112,12,22,Math.PI*.5,Math.PI*1.4,4,6)}" fill="url(#${p}k)"/>`)}
  <path d="M84 98Q100 92 116 98L112 126Q100 132 88 126Z" fill="${C.l}" opacity=".25"/>
  ${baMir(`<path d="M64 80C74 76 86 80 96 88L94 92C84 86 74 84 64 86Z" fill="${C.d}"/>`+baEye(p,80,90,8,4.4,18,dead,'s'))}
  <path d="M92 122Q100 118 108 122L104 130Q100 132 96 130Z" fill="#0a0a12"/>
  <path d="M84 136C90 132 110 132 116 136C114 152 108 160 100 160C92 160 86 152 84 136Z" fill="url(#${p}m)"/>
  ${baMir(`<path d="M86 136L89 152L92 137Z" fill="url(#${p}t)" stroke="#3a2a1a" stroke-width=".6"/><path d="M91 157L93 148L95 158Z" fill="url(#${p}t)"/>`)}
  ${dead?'':`<path class="bsgl" d="M88 160c-1 6 0 10 2 10c2-1 2-5-2-10z" fill="#d8e8ff" opacity=".7"/>`}`}},

 /* 6 ─ المومياء الفرعونية */
 {name:'مِنخِت',title:'الفرعون اللي صحي من المقبرة',C:{d:'#1c1206',m:'#a88a58',l:'#f1e2bf',g:'#18e6c2',e:'#c8fff6'},art:(p,dead,C)=>{
  const band=(y,x0,x1,tw)=>`<path d="M${x0} ${y}Q100 ${y+tw} ${x1} ${y}" stroke="${C.d}" stroke-width="1" fill="none" opacity=".4"/>`;
  return`<ellipse cx="100" cy="100" rx="94" ry="90" fill="url(#${p}a)" opacity=".28"/>
  ${dead?'':baDots([[26,60,1.6],[174,40,1.4],[16,130,1.8],[184,120,1.3],[40,24,1.1],[160,160,1.6]],C.g,'bsgl')}
  ${baMir(`<path d="M62 142C38 140 20 148 10 164L2 176C2 184 10 190 18 186L28 176C36 170 46 170 58 176Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.8"/><path d="M40 143Q34 156 40 171M28 149Q26 162 32 173M17 157Q16 168 24 179" stroke="${C.d}" stroke-width="1.1" fill="none" opacity=".45"/><path d="M4 180c-4 4-3 10 0 12M10 186c-2 4-1 8 2 11M17 186c0 4 1 7 4 9" stroke="${C.d}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M30 172C24 180 32 188 26 198" stroke="${C.l}" stroke-width="5" fill="none" opacity=".75"/>`)}
  <path d="M42 196C38 172 40 150 64 142C78 138 82 132 82 118L118 118C118 132 122 138 136 142C160 150 162 172 158 196Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="2"/>
  ${[150,160,170,180,190].map(y=>band(y,48,152,6)).join('')}<path d="M82 126Q100 142 118 126L122 138Q100 152 78 138Z" fill="${C.d}" opacity=".5"/>
  <path d="M58 150Q100 186 142 150L136 142Q100 170 64 142Z" fill="#d7a52a" stroke="#5a3e08" stroke-width="1.2"/><path d="M66 150Q100 176 134 150" stroke="${C.g}" stroke-width="3" fill="none" opacity=".85"/><path d="M62 146Q100 180 138 146" stroke="#1d4fa0" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <path d="M100 14C68 14 52 34 50 60L30 140L62 136L70 76L130 76L138 136L170 140L150 60C148 34 132 14 100 14Z" fill="#e1b23a" stroke="#5a3e08" stroke-width="2"/>
  <g stroke="#1d4fa0" stroke-width="4.4" fill="none" opacity=".9">${[28,42,56,70].map(y=>`<path d="M${66-y*.32} ${y+10}L${134+y*.32} ${y+10}"/>`).join('')}<path d="M44 96L34 132M52 96L44 134M156 96L166 132M148 96L156 134"/></g>
  <path d="M100 16C80 16 68 26 64 40L136 40C132 26 120 16 100 16Z" fill="#e8c250" opacity=".6"/>
  <path d="M70 54C70 40 84 34 100 34C116 34 130 40 130 54L132 104C130 124 118 134 100 134C82 134 70 124 68 104Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/>
  ${[50,60,72,96,108,118].map((y,i)=>`<path d="M${68+i%2*2} ${y}Q100 ${y+(i%2?-5:6)} ${132-i%2*2} ${y+(i%2?4:-2)}" stroke="${C.d}" stroke-width="1.1" fill="none" opacity=".45"/>`).join('')}
  <path d="M70 76L130 70L130 90L70 92Z" fill="#120a04"/>
  ${baEye(p,86,82,6.5,4.4,-4,dead,'n')+baEye(p,114,80,6.5,4.4,-4,dead,'n')}
  <path d="M82 110C88 104 112 104 118 110C116 122 108 128 100 128C92 128 84 122 82 110Z" fill="url(#${p}m)"/>
  ${baTeeth(p,86,114,108,4,false,7)}
  <path d="M108 104C118 112 112 122 124 130C128 142 120 150 126 160" stroke="${C.l}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 104C118 112 112 122 124 130" stroke="${C.d}" stroke-width="1" fill="none" opacity=".4"/>
  <path d="M94 16C92 6 98 0 104 4C108 8 104 14 100 16Z" fill="#e1b23a" stroke="#5a3e08" stroke-width="1.4"/><circle cx="100" cy="9" r="2.4" fill="${C.g}"/>`}},

 /* 7 ─ عملاق الجليد */
 {name:'صَقيعان',title:'عملاق الجليد الأسود',C:{d:'#03101c',m:'#1d6490',l:'#c6efff',g:'#56f2ff',e:'#eaffff'},art:(p,dead,C)=>
  `<ellipse cx="100" cy="96" rx="96" ry="90" fill="url(#${p}a)" opacity=".3"/>
  ${dead?'':`<g class="bsgl" stroke="${C.l}" stroke-width="1.2" stroke-linecap="round">${[[24,40],[176,30],[14,110],[186,100],[40,170],[160,180]].map(([x,y])=>`<path d="M${x-4} ${y}h8M${x} ${y-4}v8M${x-3} ${y-3}l6 6M${x+3} ${y-3}l-6 6"/>`).join('')}</g>`}
  ${baMir(`<path d="M50 96L18 104L8 150L24 172L50 166L60 130Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2"/><path d="M18 104L36 132L8 150M36 132L50 166M36 132L60 130" stroke="${C.l}" stroke-width="1" opacity=".5" fill="none"/>
   <path d="M4 160L30 156L44 176L36 196L10 196L0 178Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="2"/><path d="M30 156L22 176L44 176M22 176L10 196" stroke="${C.d}" stroke-width="1" opacity=".5" fill="none"/>`)}
  ${baMir(`<path d="M22 160L50 152L54 172L38 182L18 176Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.6"/>`)}
  <path d="M46 92L100 80L154 92L162 150L140 196L60 196L38 150Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <path d="M46 92L76 126L100 80L124 126L154 92M76 126L60 196M124 126L140 196M76 126L100 150L124 126M100 150L100 196M38 150L76 126M162 150L124 126" stroke="${C.l}" stroke-width="1.1" opacity=".45" fill="none"/>
  <g stroke="${dead?'#456':C.g}" stroke-width="2.6" fill="none" stroke-linecap="round" ${dead?'':`class="bsgl" filter="url(#${p}f)"`}><path d="M100 104L94 120L104 132L98 146M70 140L80 156L74 172M132 138L122 160L130 176"/></g>
  ${baMir(`<path d="M60 40L50 6L72 30ZM74 30L72 0L86 24Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.4"/>`)}<path d="M92 24L100 -2L108 24Z" fill="url(#${p}v)" stroke="${C.d}" stroke-width="1.4"/>
  <path d="M100 20L140 32L150 64L136 104L100 118L64 104L50 64L60 32Z" fill="url(#${p}b)" stroke="${C.d}" stroke-width="2.4"/>
  <path d="M60 32L80 52L100 20L120 52L140 32M80 52L50 64M120 52L150 64M80 52L100 62L120 52" stroke="${C.l}" stroke-width="1.1" opacity=".5" fill="none"/>
  <path d="M62 38L86 30L78 46Z" fill="#fff" opacity=".22"/>
  ${baMir(`<path d="M56 60L96 74L94 80L58 70Z" fill="${C.d}"/>`+baEye(p,78,80,9,5,16,dead,'n'))}
  <path d="M74 96L126 96L118 112L82 112Z" fill="url(#${p}m)"/>
  ${baTeeth(p,76,124,96,10,false,7)}${baTeeth(p,84,116,112,6,true,5)}
  ${baMir(`<path d="M66 104L70 122L74 106Z" fill="${C.l}" opacity=".85"/>`)}`}
];
function bossInfo(){const wk=bossWk(),cid=P.clan&&P.clan.id||'',[y,m,d]=wk.split('-').map(Number),n=Math.round(Date.UTC(y,m-1,d)/6048e5),N=BOSSART.length;
  const ki=((n+(cid?bossHash(cid)%N:0))%N+N)%N,A=BOSSART[ki],C=A.C;
  return{wk,seed:bossHash(wk+'|'+cid),kind:ki,name:A.name,title:A.title,pal:[C.m,C.d,C.g,C.l]}}
function bossSVG(b,dead){const k=((+b.kind||0)%BOSSART.length+BOSSART.length)%BOSSART.length,A=BOSSART[k],p='bm'+k+(dead?'x':'');
  return`<svg viewBox="0 0 200 200" class="bsvg ${dead?'dead':''}" aria-hidden="true">${baDefs(p,A.C)}<ellipse cx="100" cy="195" rx="74" ry="6" fill="#000" opacity=".4"/><g class="bsbd">${A.art(p,dead,A.C)}</g></svg>`}
