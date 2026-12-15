/* ===== 🐉 أفاتارات الكائنات الأسطورية =====
   بنفس أسلوب رسم وحوش الأسبوع (تظليل، عيون منوّرة، خلفية بهالة). كل رسمة في مربع 100×100.
   MYB: أفاتارات صناديق الفوز بعد 80 فوز (b:8 … b:24) · MYS: أفاتارات المواسم (s:0 … s:11) */
const maF=n=>(+n).toFixed(1);
function maDefs(p,bg1,bg2,c,g,e){return`<defs><radialGradient id="${p}B" cx=".5" cy=".38" r=".78"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient>
<radialGradient id="${p}S" cx=".36" cy=".26" r=".95"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>
<linearGradient id="${p}L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
<radialGradient id="${p}G" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${g}" stop-opacity=".95"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}E" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".32" stop-color="${e||g}"/><stop offset="1" stop-color="${g}"/></radialGradient>
<linearGradient id="${p}H" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#b8a07a"/></linearGradient>
<linearGradient id="${p}Y" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f5b82e"/><stop offset="1" stop-color="#a86a08"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#${p}B)"/><circle cx="50" cy="52" r="46" fill="url(#${p}G)" opacity=".28"/>`}
const maMir=s=>s+`<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
/* عين منوّرة: k = s شق طولي · h شق عرضي · r بؤبؤ مدوّر · n من غير بؤبؤ */
function maEye(p,x,y,rx,ry,rot,k){const m=Math.min(rx,ry);return`<g transform="rotate(${rot||0} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${maF(rx*2.2)}" ry="${maF(ry*2.2)}" fill="url(#${p}G)" opacity=".8"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${p}E)"/>`+
  (k==='s'?`<ellipse cx="${x}" cy="${y}" rx="${maF(rx*.17)}" ry="${maF(ry*.88)}" fill="#120404"/>`:k==='h'?`<rect x="${maF(x-rx*.55)}" y="${maF(y-ry*.16)}" width="${maF(rx*1.1)}" height="${maF(ry*.32)}" rx="${maF(ry*.16)}" fill="#120404"/>`:k==='r'?`<circle cx="${x}" cy="${y}" r="${maF(m*.45)}" fill="#120404"/>`:'')+
  `<ellipse cx="${maF(x-rx*.33)}" cy="${maF(y-ry*.38)}" rx="${maF(rx*.22)}" ry="${maF(ry*.17)}" fill="#fff" opacity=".9"/></g>`}
const maHi=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".16"/>`;
const maSt=(pts,c)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r||.9}" fill="${c||'#fff'}" opacity=".85"/>`).join('');
function maTeeth(x0,x1,y,h,up,n){let s='';for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,m=(a+b)/2;s+=`<path d="M${maF(a)} ${y}L${maF(m)} ${maF(up?y-h:y+h)}L${maF(b)} ${y}Z" fill="#fffbea" stroke="#5a4630" stroke-width=".35"/>`}return s}
/* شكل مدبّب على منحنى (ديل / رقبة / مجس) */
function maTaper(P,w0,w1){return baTaper(P,w0,w1,14)}
const maJag=(cx,cy,rx,ry,a0,a1,n,amp)=>baJag(cx,cy,rx,ry,a0,a1,n,amp,1);
const maO=(c)=>`stroke="${c}" stroke-width="1.1" stroke-linejoin="round"`;

const MYB=[
 /* 8 مانتيكور */ ['المانتيكور',p=>maDefs(p,'#4a1a0c','#140503',['#ffcf7a','#d9822b','#6b2a0c'],'#ff3b1f','#ffd27a')+
  `<path d="${maJag(50,58,38,36,0,Math.PI*2,15,7)}" fill="#7a2e10" ${maO('#2a0c04')}/><path d="${maJag(50,58,31,30,0,Math.PI*2,14,5)}" fill="#b5531e"/>
  ${[.08,.2,.32,.44,.56,.68,.8,.9].map((t,i)=>{const [x,y]=baPt([80,92,100,50,86,8,40,12],t);return`<circle cx="${maF(x)}" cy="${maF(y)}" r="${maF(6-i*.45)}" fill="url(#${p}L)" ${maO('#3a1206')}/>`}).join('')}
  <path d="M40 12L28 6L34 18Z" fill="#ff3b1f" ${maO('#5a0a00')}/><circle cx="31" cy="10" r="4" fill="url(#${p}G)"/>
  <path d="M50 34C64 34 72 46 70 60C68 74 60 82 50 82C40 82 32 74 30 60C28 46 36 34 50 34Z" fill="url(#${p}S)" ${maO('#3a1206')}/>${maHi(43,42,9,4)}
  ${maMir(`<path d="M32 46Q40 42 47 50L46 53Q39 48 32 51Z" fill="#3a1206"/>`+maEye(p,40,54,5,3,14,'s'))}
  <path d="M45 63Q50 60 55 63L50 69Z" fill="#2a0c04"/><path d="M40 70Q50 66 60 70Q58 80 50 81Q42 80 40 70Z" fill="#2a0404"/>${maTeeth(41,59,70,4,false,5)}`],
 /* 9 الباسيليسك */ ['الباسيليسك',p=>maDefs(p,'#123a1a','#030d05',['#b6f09a','#3f9a3a','#0f3a14'],'#ffe23b','#fff7b0')+
  `<path d="M14 100C14 78 30 74 50 74C70 74 86 78 86 100Z" fill="url(#${p}L)" ${maO('#062010')}/>${[80,86,92].map(y=>`<path d="M26 ${y}Q50 ${y+6} 74 ${y}" stroke="#0f3a14" stroke-width="1" fill="none" opacity=".6"/>`).join('')}
  ${[[30,22,24,4],[40,16,36,2],[50,13,50,0],[60,16,64,2],[70,22,76,4]].map(([x,y,tx,ty])=>`<path d="M${x-4} ${y+10}L${tx} ${ty}L${x+4} ${y+10}Z" fill="url(#${p}Y)" ${maO('#6b4a06')}/>`).join('')}
  <path d="M50 22C72 22 82 40 78 56C74 70 62 80 50 82C38 80 26 70 22 56C18 40 28 22 50 22Z" fill="url(#${p}S)" ${maO('#062010')}/>${maHi(42,32,11,4)}
  <g stroke="#0f3a14" stroke-width=".8" fill="none" opacity=".5">${[[40,40],[50,36],[60,40],[45,48],[55,48]].map(([x,y])=>`<path d="M${x-3} ${y}q3 3 6 0"/>`).join('')}</g>
  ${maMir(`<path d="M26 46Q36 40 46 52L44 55Q36 47 26 50Z" fill="#062010"/>`+maEye(p,36,54,7,4.6,16,'s'))}
  ${maMir(`<ellipse cx="45" cy="70" rx="1.4" ry=".9" fill="#062010"/>`)}<path d="M50 80L50 92M50 92L46 98M50 92L54 98" stroke="#e5243b" stroke-width="2" stroke-linecap="round" fill="none"/>`],
 /* 10 أبو الهول الذهبي */ ['أبو الهول الذهبي',p=>maDefs(p,'#f2a24a','#5a1f2a',['#ffe2a8','#d39a44','#6b4314'],'#26e8d0','#c8fff6')+
  `<path d="M0 82L20 60L40 82Z" fill="#7a3a1c" opacity=".6"/><path d="M70 84L88 64L100 76V84Z" fill="#7a3a1c" opacity=".5"/><circle cx="80" cy="22" r="9" fill="#fff2b0" opacity=".8"/>
  <path d="M50 10C28 10 18 26 18 46L10 96L34 96L36 60L64 60L66 96L90 96L82 46C82 26 72 10 50 10Z" fill="url(#${p}Y)" ${maO('#6b4314')}/>
  <g stroke="#1d4fa0" stroke-width="3.2" fill="none">${[20,30,40].map(y=>`<path d="M${30-y*.2} ${y}H${70+y*.2}"/>`).join('')}<path d="M20 66L16 92M28 66L24 94M80 66L84 92M72 66L76 94"/></g>
  <path d="M34 34C34 24 42 22 50 22C58 22 66 24 66 34L67 62C66 76 58 84 50 84C42 84 34 76 33 62Z" fill="url(#${p}S)" ${maO('#6b4314')}/>${maHi(44,32,8,3)}
  ${maMir(`<path d="M34 44Q41 40 48 46" stroke="#3a2208" stroke-width="2.2" fill="none" stroke-linecap="round"/>`+maEye(p,41,50,4.6,2.8,0,'r')+`<path d="M36 50Q34 54 37 56" stroke="#1d4fa0" stroke-width="1.4" fill="none"/>`)}
  <path d="M47 58Q50 62 53 58" stroke="#6b4314" stroke-width="1.4" fill="none"/><path d="M43 68Q50 72 57 68" stroke="#6b4314" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M45 78H55L53 94H47Z" fill="url(#${p}Y)" ${maO('#6b4314')}/><path d="M46 82H54M46 86H54M47 90H53" stroke="#1d4fa0" stroke-width="1"/><path d="M46 14C46 6 54 6 54 14Z" fill="#26e8d0" ${maO('#0a5a50')}/>`],
 /* 11 تنين الجليد */ ['تنين الجليد',p=>maDefs(p,'#174a6a','#030b18',['#e8fbff','#6cc6ee','#14507a'],'#66f6ff','#e6ffff')+
  `${maSt([[12,14],[86,12],[90,40],[10,70],[80,88]],'#cff6ff')}
  ${maMir(`<path d="M36 34L14 6L22 4L42 30Z" fill="#dff8ff" ${maO('#3a7ca0')}/><path d="M30 26L20 12M34 30L26 22" stroke="#8fd4f0" stroke-width="1"/><path d="M26 54L8 46L24 62Z" fill="url(#${p}L)" ${maO('#14507a')}/>`)}
  <path d="M50 24C68 24 76 36 76 50C76 60 70 66 66 74C62 82 58 90 50 92C42 90 38 82 34 74C30 66 24 60 24 50C24 36 32 24 50 24Z" fill="url(#${p}S)" ${maO('#0d3a5a')}/>${maHi(42,32,10,4)}
  <path d="M44 26L50 14L56 26Z M46 36L50 28L54 36Z" fill="#dff8ff" ${maO('#3a7ca0')}/>
  ${maMir(`<path d="M28 44Q38 40 47 50L45 53Q38 46 28 48Z" fill="#0d3a5a"/>`+maEye(p,37,52,6,3.4,16,'s'))}
  ${maMir(`<ellipse cx="45" cy="74" rx="2" ry="1.2" fill="#0d3a5a"/>`)}<path d="M38 80Q50 86 62 80Q58 92 50 93Q42 92 38 80Z" fill="#0d2a44"/>${maTeeth(40,60,81,3.4,false,5)}
  <g fill="#cff6ff" opacity=".8"><circle cx="30" cy="94" r="2"/><circle cx="70" cy="95" r="1.6"/><circle cx="22" cy="88" r="1.2"/></g>`],
 /* 12 الليفياثان */ ['الليفياثان',p=>maDefs(p,'#0b4a5a','#02121c',['#8ff2e0','#1c9a9a','#063a44'],'#ffd23a','#fff4b0')+
  `<path d="M0 78Q12 72 24 78T48 78T72 78T100 78V100H0Z" fill="#06303e"/><path d="M0 86Q14 80 28 86T56 86T84 86T112 86V100H0Z" fill="#0a5060"/>
  <path d="${maTaper([60,98,74,70,66,40,50,30],24,16)}" fill="url(#${p}L)" ${maO('#042a30')}/>
  ${[0,1,2,3,4,5].map(i=>{const [x,y]=baPt([60,98,74,70,66,40,50,30],.1+i*.14);return`<path d="M${maF(x+8)} ${maF(y)}l10 -4l-6 8z" fill="#ff8a3a" ${maO('#5a1a04')}/>`}).join('')}
  <path d="M50 18C66 18 74 28 72 40C70 52 62 60 50 62C38 60 30 52 28 40C26 28 34 18 50 18Z" fill="url(#${p}S)" ${maO('#042a30')}/>${maHi(43,26,9,3.5)}
  ${maMir(`<path d="M30 30L20 18L36 26Z" fill="#ff8a3a" ${maO('#5a1a04')}/><path d="M30 34Q38 30 46 38L44 41Q37 35 30 38Z" fill="#042a30"/>`+maEye(p,38,40,5.6,3.6,12,'h'))}
  <path d="M38 52Q50 58 62 52Q58 62 50 63Q42 62 38 52Z" fill="#021a20"/>${maTeeth(40,60,53,3.6,false,6)}`],
 /* 13 الغول */ ['الغول',p=>maDefs(p,'#22304a','#050812',['#c2e6a0','#6e9a4a','#24401a'],'#ff3030','#ffb0b0')+
  `<circle cx="78" cy="20" r="11" fill="#f4f1d8"/><circle cx="74" cy="17" r="2.4" fill="#d8d4b4"/>${maSt([[14,12],[30,22,.7],[60,10]])}
  ${maMir(`<path d="M30 38C14 30 10 14 18 4C20 16 28 24 40 30Z" fill="url(#${p}H)" ${maO('#4a3a20')}/>`)}
  <path d="M50 26C72 26 82 42 80 58C78 74 66 88 50 90C34 88 22 74 20 58C18 42 28 26 50 26Z" fill="url(#${p}S)" ${maO('#14240c')}/>${maHi(42,36,11,4)}
  ${maMir(`<path d="M24 48Q36 42 47 54L45 57Q36 49 25 52Z" fill="#14240c"/>`+maEye(p,36,57,5.4,3.6,14,'r'))}
  <path d="M46 64Q50 62 54 64L52 70H48Z" fill="#24401a"/><path d="M32 74Q50 70 68 74Q64 88 50 89Q36 88 32 74Z" fill="#1a0606"/>
  ${maMir(`<path d="M36 76L34 64L41 75Z" fill="url(#${p}H)" ${maO('#4a3a20')}/>`)}${maTeeth(41,59,75,3,false,4)}`],
 /* 14 الرخ */ ['الرخ',p=>maDefs(p,'#2b3a6a','#060a1c',['#f4e6c8','#b8874a','#4a2c10'],'#7fd8ff','#e6faff')+
  `<path d="M12 10L20 30L14 30L22 48" stroke="#ffe25a" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M88 14L80 30L86 30L78 46" stroke="#ffe25a" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
  ${maMir(`<path d="M30 60C16 52 6 36 6 20C14 30 20 34 28 34C20 24 22 14 26 8C30 22 36 30 44 36Z" fill="url(#${p}L)" ${maO('#2a1606')}/>`)}
  <path d="M50 24C66 24 76 38 74 54C72 70 62 82 50 84C38 82 28 70 26 54C24 38 34 24 50 24Z" fill="url(#${p}S)" ${maO('#2a1606')}/>${maHi(43,32,9,4)}
  ${maMir(`<path d="M28 44Q38 38 46 48L45 51Q37 44 29 48Z" fill="#2a1606"/>`+maEye(p,37,50,5.6,4,10,'r'))}
  <path d="M40 58Q50 52 60 58Q60 70 50 86Q40 70 40 58Z" fill="url(#${p}Y)" ${maO('#6b4a06')}/><path d="M50 86Q46 76 50 70" stroke="#6b4a06" stroke-width="1" fill="none"/>`],
 /* 15 الكيلين */ ['الكيلين',p=>maDefs(p,'#5a1a1a','#160404',['#ffe9a8','#e0a030','#7a3a08'],'#5cff9a','#d6ffe6')+
  `${maMir(`<path d="M38 30C30 20 26 10 30 2M32 18L22 12M30 10L24 4M36 24L44 14" stroke="url(#${p}Y)" stroke-width="3.2" fill="none" stroke-linecap="round"/>`)}
  ${[...Array(9)].map((_,i)=>{const a=Math.PI*(.95+i*.14);return`<path d="M50 56L${maF(50+Math.cos(a)*44)} ${maF(56+Math.sin(a)*40)}L${maF(50+Math.cos(a+.12)*30)} ${maF(56+Math.sin(a+.12)*30)}Z" fill="${i%2?'#ff5a1f':'#ffb020'}" opacity=".9"/>`}).join('')}
  <path d="M50 28C66 28 74 40 72 54C70 66 64 74 60 84Q50 90 40 84C36 74 30 66 28 54C26 40 34 28 50 28Z" fill="url(#${p}S)" ${maO('#5a2a04')}/>${maHi(43,36,9,3.5)}
  <g stroke="#7a3a08" stroke-width=".8" fill="none" opacity=".55">${[[44,40],[56,40],[50,46],[40,64],[60,64]].map(([x,y])=>`<path d="M${x-3} ${y}q3 3 6 0"/>`).join('')}</g>
  ${maMir(`<path d="M30 48Q38 44 46 52L45 55Q38 49 31 52Z" fill="#5a2a04"/>`+maEye(p,38,55,5,3.2,12,'s')+`<path d="M44 78C36 82 26 80 18 88" stroke="#ffe9a8" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)}
  ${maMir(`<ellipse cx="45" cy="72" rx="2" ry="1.3" fill="#3a1a04"/>`)}`],
 /* 16 الهيدرا */ ['الهيدرا',p=>maDefs(p,'#2a1a4a','#07040f',['#d8b0ff','#6a3aa8','#220a44'],'#a6ff3a','#eaffc0')+
  `<path d="M10 100C14 84 30 78 50 78C70 78 86 84 90 100Z" fill="url(#${p}L)" ${maO('#14062a')}/>
  ${[[26,30,[40,98,30,70,22,56,26,36],-10],[74,30,[60,98,70,70,78,56,74,36],10],[50,18,[50,98,50,70,50,44,50,24],0]].map(([x,y,P,r])=>`<path d="${maTaper(P,18,12)}" fill="url(#${p}L)" ${maO('#14062a')}/>
   <g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y-11}C${x+12} ${y-11} ${x+14} ${y} ${x+10} ${y+8}Q${x} ${y+15} ${x-10} ${y+8}C${x-14} ${y} ${x-12} ${y-11} ${x} ${y-11}Z" fill="url(#${p}S)" ${maO('#14062a')}/>
   ${maEye(p,x-5,y-2,2.8,1.8,12,'s')}${maEye(p,x+5,y-2,2.8,1.8,-12,'s')}<path d="M${x-5} ${y+7}Q${x} ${y+10} ${x+5} ${y+7}" stroke="#14062a" stroke-width="1.2" fill="none"/>${maTeeth(x-4,x+4,y+7.6,2,false,3)}</g>`).join('')}`],
 /* 17 جولم الحروف */ ['جولم الحروف',p=>maDefs(p,'#4a4a52','#0c0c10',['#c8c2b4','#7d766a','#2e2a24'],'#ff8a1a','#ffe0a0')+
  `${maMir(`<path d="M6 100L10 70L26 62L32 100Z" fill="url(#${p}L)" ${maO('#1a1712')}/>`)}
  <path d="M28 18L72 18L80 40L76 72L62 88L38 88L24 72L20 40Z" fill="url(#${p}S)" ${maO('#1a1712')}/>
  <path d="M28 18L40 34L60 34L72 18M20 40L40 34M80 40L60 34M24 72L40 64L60 64L76 72M38 88L40 64M62 88L60 64" stroke="#2e2a24" stroke-width=".9" fill="none" opacity=".55"/>
  <path d="M46 40L42 52L50 58L46 70" stroke="url(#${p}G)" stroke-width="2.6" fill="none"/><path d="M46 40L42 52L50 58L46 70" stroke="#ffb050" stroke-width="1" fill="none"/>
  ${maMir(`<path d="M26 40L44 46L44 50L28 46Z" fill="#1a1712"/>`+maEye(p,36,50,5,2.6,6,'n'))}
  <path d="M36 72H64L60 80H40Z" fill="#120f0c"/><g fill="#ffb050" font-family="serif" font-weight="900" font-size="9" text-anchor="middle"><text x="34" y="30">ج</text><text x="66" y="30">ح</text><text x="50" y="27">خ</text></g>`],
 /* 18 ثعلب التسع ديول */ ['ثعلب التسع ديول',p=>maDefs(p,'#1a2a5a','#04081a',['#ffffff','#e8ecf6','#9aa6c4'],'#3ad0ff','#d6f6ff')+
  `${[...Array(9)].map((_,i)=>{const a=Math.PI*(1.02+i*.12),x=50+Math.cos(a)*42,y=64+Math.sin(a)*46;return`<path d="${maTaper([50,70,50+Math.cos(a)*20,64+Math.sin(a)*20,x-6,y,x,y],14,3)}" fill="url(#${p}S)" ${maO('#6a7aa4')}/><circle cx="${maF(x)}" cy="${maF(y)}" r="3.4" fill="url(#${p}G)"/>`}).join('')}
  ${maMir(`<path d="M34 46L26 18L46 36Z" fill="url(#${p}S)" ${maO('#6a7aa4')}/><path d="M33 40L29 24L41 35Z" fill="#e5304a" opacity=".8"/>`)}
  <path d="M50 34C64 34 72 46 70 58C68 68 58 80 50 86C42 80 32 68 30 58C28 46 36 34 50 34Z" fill="url(#${p}S)" ${maO('#6a7aa4')}/>
  ${maMir(`<path d="M34 52Q40 46 47 54" stroke="#e5304a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`+maEye(p,40,57,4.4,2.6,16,'s'))}
  <path d="M46 44L50 38L54 44L50 48Z" fill="#e5304a"/><ellipse cx="50" cy="80" rx="3" ry="2" fill="#2a2a3a"/>`],
 /* 19 حصان البحر الأسطوري */ ['حصان البحر الأسطوري',p=>maDefs(p,'#0a5a6a','#021a24',['#c8fff0','#2ec6b0','#0a4a4a'],'#ffe86a','#fffbd0')+
  `${maSt([[16,20,1.8],[84,30,1.2],[22,52,1],[80,60,1.6]],'#bffff5')}<path d="M0 90Q25 82 50 90T100 90V100H0Z" fill="#06404c"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${58+i*2} ${20+i*12}C${76+i*2} ${16+i*12} ${86} ${28+i*12} ${80} ${34+i*12}C${74} ${30+i*12} ${66+i} ${30+i*12} ${60+i*2} ${32+i*12}Z" fill="${i%2?'#ff8a5a':'#ffb07a'}" ${maO('#5a2a10')}/>`).join('')}
  <path d="M58 16C70 22 70 40 64 52C62 64 66 76 60 92L40 92C40 80 36 70 30 64C20 62 14 54 18 46C22 38 34 36 40 30C44 22 50 14 58 16Z" fill="url(#${p}S)" ${maO('#063a3a')}/>${maHi(46,28,7,3)}
  ${maEye(p,44,38,4.6,3,8,'r')}<path d="M36 34Q44 30 51 36" stroke="#063a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="50" rx="2" ry="1.4" fill="#063a3a"/><path d="M18 56Q26 60 34 56" stroke="#063a3a" stroke-width="1.2" fill="none"/>`],
 /* 20 طائر الرعد */ ['طائر الرعد',p=>maDefs(p,'#203a8a','#040a24',['#8ad0ff','#2a6ad8','#0a1a5a'],'#ffe25a','#fff8c0')+
  `${maMir(`<path d="M44 56C30 46 12 44 2 30C10 30 16 26 18 20C22 30 28 32 32 30C30 22 32 14 36 10C38 22 44 30 50 34Z" fill="url(#${p}L)" ${maO('#06103a')}/><path d="M10 34L22 40M18 24L28 36M34 16L38 32" stroke="#ffe25a" stroke-width="1.2" opacity=".8"/>`)}
  <path d="M50 26C62 26 70 36 68 50C66 62 60 72 50 76C40 72 34 62 32 50C30 36 38 26 50 26Z" fill="url(#${p}S)" ${maO('#06103a')}/>
  <path d="M50 30L44 16L50 22L56 12L54 26Z" fill="#ffe25a" ${maO('#6a4a04')}/>
  ${maMir(`<path d="M34 40Q41 36 47 44L46 47Q40 41 34 44Z" fill="#06103a"/>`+maEye(p,40,46,4.6,3,10,'r'))}
  <path d="M43 54Q50 50 57 54Q56 62 50 70Q44 62 43 54Z" fill="url(#${p}Y)" ${maO('#6a4a04')}/>
  <path d="M46 80L40 90L48 88L42 100" stroke="#ffe25a" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M58 78L54 86L60 86L56 96" stroke="#ffe25a" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`],
 /* 21 البومة الكونية */ ['البومة الكونية',p=>maDefs(p,'#2a1a5a','#05030f',['#d6b0ff','#6a3ac8','#1a0a44'],'#ff4fd8','#ffd0f6')+
  `${maSt([[10,12],[22,30,.6],[88,16],[80,40,.7],[14,80],[90,84,.6],[64,8]])}
  ${maMir(`<path d="M34 30L26 10L44 26Z" fill="url(#${p}L)" ${maO('#14062a')}/>`)}
  <path d="M50 22C74 22 84 42 82 62C80 82 66 96 50 96C34 96 20 82 18 62C16 42 26 22 50 22Z" fill="url(#${p}S)" ${maO('#14062a')}/>
  ${maSt([[30,74,.8],[60,82,.7],[70,70,.9],[40,88,.6],[50,72,.6]],'#ffe6ff')}
  ${maMir(`<circle cx="36" cy="50" r="13" fill="#14062a"/><circle cx="36" cy="50" r="11" fill="url(#${p}E)"/><circle cx="36" cy="50" r="6" fill="#0a0414"/><circle cx="33" cy="47" r="2" fill="#fff"/><path d="M30 52q6 3 12-2" stroke="#ff4fd8" stroke-width=".8" fill="none" opacity=".8"/>`)}
  <path d="M46 58L50 70L54 58Z" fill="url(#${p}Y)" ${maO('#6a4a04')}/>`],
 /* 22 الأسد المجنّح */ ['الأسد المجنّح',p=>maDefs(p,'#6a3a0a','#160a02',['#fff0c0','#e0a43a','#6a3a08'],'#fff07a','#fffbe0')+
  `${maMir(`<path d="M30 56C16 50 4 34 4 14C10 22 16 24 22 22C18 14 20 8 24 4C28 18 32 26 38 30Z" fill="#f6ead0" ${maO('#8a6a3a')}/><path d="M10 22Q18 30 24 30M18 12Q22 22 30 26" stroke="#c8a870" stroke-width=".9" fill="none"/>`)}
  <path d="${maJag(50,58,32,32,0,Math.PI*2,14,6)}" fill="#a85a14" ${maO('#3a1a04')}/>
  <path d="M50 36C62 36 70 46 68 58C66 72 58 80 50 82C42 80 34 72 32 58C30 46 38 36 50 36Z" fill="url(#${p}S)" ${maO('#5a3008')}/>${maHi(44,44,7,3)}
  ${maMir(`<path d="M34 50Q41 46 47 52L46 55Q40 50 34 53Z" fill="#3a1a04"/>`+maEye(p,41,56,4,2.6,10,'r'))}
  <path d="M45 64Q50 61 55 64L50 70Z" fill="#3a1a04"/><path d="M50 70V74M44 76Q50 79 56 76" stroke="#3a1a04" stroke-width="1.2" fill="none"/>
  <path d="M40 30L44 22L50 28L56 22L60 30Z" fill="url(#${p}Y)" ${maO('#6a4a04')}/>`],
 /* 23 عقرب الصحراء */ ['عقرب الصحراء',p=>maDefs(p,'#c46a2a','#3a1206',['#ffd28a','#c87a22','#4a2404'],'#ff2a2a','#ffc0c0')+
  `<path d="M0 84Q30 78 60 86T100 82V100H0Z" fill="#8a3a14" opacity=".7"/>
  ${[.06,.18,.3,.42,.54,.66,.78].map((t,i)=>{const [x,y]=baPt([60,70,92,56,84,10,52,16],t);return`<ellipse cx="${maF(x)}" cy="${maF(y)}" rx="${maF(6-i*.4)}" ry="${maF(5-i*.35)}" fill="url(#${p}L)" ${maO('#3a1a04')}/>`}).join('')}
  <path d="M52 16L40 10L46 22Z" fill="#ff2a2a" ${maO('#5a0404')}/>
  ${maMir(`<path d="M34 62C24 60 14 52 12 40" stroke="url(#${p}L)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 40C4 36 4 26 12 22C12 30 16 34 22 34C20 28 22 24 26 22C28 32 22 40 12 40Z" fill="url(#${p}S)" ${maO('#3a1a04')}/>`)}
  <path d="M50 52C64 52 70 62 68 72C66 82 58 88 50 88C42 88 34 82 32 72C30 62 36 52 50 52Z" fill="url(#${p}S)" ${maO('#3a1a04')}/>${maHi(44,58,7,3)}
  ${maEye(p,45,66,2.6,2.6,0,'r')}${maEye(p,55,66,2.6,2.6,0,'r')}${maEye(p,40,60,1.4,1.4,0,'n')}${maEye(p,60,60,1.4,1.4,0,'n')}
  ${maMir(`<path d="M42 80L38 92M38 84L30 94M46 82L46 96" stroke="#4a2404" stroke-width="2" stroke-linecap="round"/>`)}`],
 /* 24 ملك الحروف (500 فوز) */ ['ملك الحروف',p=>maDefs(p,'#3a0a5a','#0a0214',['#ffe9a0','#e2a12a','#5a2a04'],'#ff4a8a','#ffd0e0')+
  `${maSt([[12,14,1.2],[88,12,1.4],[8,50],[92,54],[20,88],[84,90]],'#ffe9a0')}
  ${maMir(`<path d="M30 60C16 54 4 38 6 18C12 28 20 30 26 28C22 20 24 12 30 8C32 22 38 30 44 34Z" fill="#7a1a3a" ${maO('#2a0414')}/><path d="M30 60L6 18M30 60L26 28M30 60L30 8" stroke="#ff8ab0" stroke-width=".8" opacity=".6"/>`)}
  ${maMir(`<path d="M36 36C26 30 22 18 26 8C30 18 36 24 44 28Z" fill="url(#${p}H)" ${maO('#5a4a30')}/>`)}
  <path d="M50 28C66 28 74 40 74 52C74 62 68 70 64 78C60 86 56 92 50 94C44 92 40 86 36 78C32 70 26 62 26 52C26 40 34 28 50 28Z" fill="url(#${p}S)" ${maO('#4a2004')}/>${maHi(43,38,9,3.5)}
  <path d="M32 30L36 14L43 24L50 8L57 24L64 14L68 30Z" fill="url(#${p}Y)" ${maO('#6a4204')}/><circle cx="50" cy="22" r="3.2" fill="#ff4a8a" ${maO('#5a0a2a')}/><circle cx="38" cy="25" r="1.8" fill="#4ad0ff"/><circle cx="62" cy="25" r="1.8" fill="#4ad0ff"/>
  ${maMir(`<path d="M30 46Q38 42 46 50L45 53Q38 47 31 50Z" fill="#4a2004"/>`+maEye(p,38,53,5.4,3.2,14,'s'))}
  ${maMir(`<ellipse cx="45" cy="74" rx="2" ry="1.3" fill="#3a1404"/>`)}<path d="M40 82Q50 88 60 82Q56 92 50 93Q44 92 40 82Z" fill="#2a0414"/>${maTeeth(42,58,83,3,false,5)}
  <text x="50" y="66" text-anchor="middle" font-family="serif" font-weight="900" font-size="11" fill="#ffe9a0" opacity=".9">ح</text>`],
];
const MYS=[
 /* 0 بيجاسوس */ ['بيجاسوس',p=>maDefs(p,'#3a4aa8','#0a0e2a',['#ffffff','#e2e8f6','#8a96c0'],'#7ae0ff','#e8fbff')+
  `${maSt([[10,12],[24,24,.7],[88,10],[92,36,.7],[8,60,.6],[70,8,.6]])}
  ${maMir(`<path d="M40 56C26 52 8 42 2 22C10 26 16 26 20 22C16 16 16 10 18 4C24 16 32 24 40 30Z" fill="url(#${p}S)" ${maO('#6a76a0')}/><path d="M8 26Q20 34 30 34M14 12Q22 24 34 28" stroke="#aab4d8" stroke-width=".9" fill="none"/>`)}
  <path d="M60 22C72 30 70 48 64 58C62 70 66 82 60 96L40 96C40 84 36 74 30 68C20 66 16 58 20 50C24 42 36 40 42 32C46 24 52 18 60 22Z" fill="url(#${p}S)" ${maO('#5a6690')}/>${maHi(48,32,7,3)}
  ${[0,1,2,3].map(i=>`<path d="M${58+i*2} ${22+i*12}C${72} ${20+i*12} ${76} ${30+i*12} ${70} ${36+i*12}C${66} ${32+i*12} ${62} ${32+i*12} ${58+i*2} ${34+i*12}Z" fill="${i%2?'#8ad8ff':'#c8f0ff'}" ${maO('#3a6a9a')}/>`).join('')}
  <path d="M52 24L58 6L58 26Z" fill="url(#${p}Y)" ${maO('#6a4a04')}/>${maEye(p,46,42,4.4,3,8,'r')}<path d="M38 38Q46 34 53 40" stroke="#3a4670" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="24" cy="54" rx="2" ry="1.4" fill="#3a4670"/>`],
 /* 1 السيكلوب */ ['السيكلوب',p=>maDefs(p,'#5a5a7a','#10101c',['#d8d0ea','#8a7ab0','#2e2448'],'#ffcf2a','#fff4b0')+
  `<path d="M50 4L44 26L56 26Z" fill="url(#${p}H)" ${maO('#5a4a30')}/>
  <path d="M50 20C72 20 84 38 82 58C80 78 66 92 50 94C34 92 20 78 18 58C16 38 28 20 50 20Z" fill="url(#${p}S)" ${maO('#1a1430')}/>${maHi(40,30,11,4)}
  ${maMir(`<ellipse cx="18" cy="56" rx="5" ry="9" fill="url(#${p}S)" ${maO('#1a1430')}/>`)}
  <path d="M28 36Q50 26 72 36L70 42Q50 34 30 42Z" fill="#1a1430"/>
  <ellipse cx="50" cy="50" rx="17" ry="12" fill="#1a1430"/>${maEye(p,50,50,15,10,0,'r')}
  <path d="M34 72Q50 66 66 72Q62 88 50 89Q38 88 34 72Z" fill="#14060a"/>${maTeeth(37,63,73,4,false,6)}${maTeeth(40,60,87,3,true,5)}`],
 /* 2 المينوتور */ ['المينوتور',p=>maDefs(p,'#7a2a1a','#1a0604',['#d8a07a','#8a4a2a','#2e1206'],'#ff2a2a','#ffc0b0')+
  `${maMir(`<path d="M32 36C18 34 4 24 4 6C12 18 20 22 34 24Z" fill="url(#${p}H)" ${maO('#5a4630')}/><path d="M26 40L12 34L24 48Z" fill="url(#${p}L)" ${maO('#2e1206')}/>`)}
  <path d="M50 22C68 22 78 36 76 52C76 62 72 68 70 78C66 90 58 94 50 94C42 94 34 90 30 78C28 68 24 62 24 52C22 36 32 22 50 22Z" fill="url(#${p}S)" ${maO('#2e1206')}/>${maHi(42,30,10,4)}
  <path d="${maJag(50,30,16,8,Math.PI,Math.PI*2,6,4)}" fill="#3a1606"/>
  ${maMir(`<path d="M28 44Q38 40 46 50L45 53Q38 46 29 48Z" fill="#2e1206"/>`+maEye(p,37,52,5,3,14,'r'))}
  <path d="M36 66C36 60 64 60 64 66C64 80 58 88 50 88C42 88 36 80 36 66Z" fill="#c88a6a" ${maO('#2e1206')}/>${maMir(`<ellipse cx="44" cy="72" rx="2.6" ry="3.4" fill="#2e1206"/>`)}
  <path d="M42 80A8 8 0 1 0 58 80" stroke="url(#${p}Y)" stroke-width="2.6" fill="none"/>`],
 /* 3 الوايفرن */ ['الوايفرن',p=>maDefs(p,'#1a5a2a','#031408',['#c8f59a','#4aa83a','#0f3a14'],'#ffb02a','#fff0b0')+
  `${maMir(`<path d="M34 50C20 40 6 40 2 26C8 26 12 22 12 16C16 24 22 24 26 20C26 12 30 8 34 6C34 20 40 30 46 36Z" fill="#2a6a2a" ${maO('#062a0a')}/><path d="M34 50L12 16M34 50L26 20M34 50L34 6" stroke="#9adf6a" stroke-width=".8" opacity=".6"/>`)}
  ${maMir(`<path d="M34 34L22 20L40 30Z" fill="#ffb02a" ${maO('#5a3a04')}/>`)}
  <path d="M50 26C64 26 72 36 72 48C72 58 68 62 66 70C62 82 58 90 50 92C42 90 38 82 34 70C32 62 28 58 28 48C28 36 36 26 50 26Z" fill="url(#${p}S)" ${maO('#062a0a')}/>${maHi(43,34,8,3.5)}
  ${[20,26,32].map(y=>`<path d="M47 ${y+8}L50 ${y}L53 ${y+8}Z" fill="#ffb02a" ${maO('#5a3a04')}/>`).join('')}
  ${maMir(`<path d="M31 46Q39 42 46 50L45 53Q38 47 32 50Z" fill="#062a0a"/>`+maEye(p,38,53,4.8,3,14,'s'))}
  ${maMir(`<ellipse cx="45" cy="74" rx="1.8" ry="1.2" fill="#062a0a"/>`)}<path d="M40 82Q50 87 60 82Q56 92 50 92Q44 92 40 82Z" fill="#0a1a06"/>${maTeeth(42,58,83,3,false,5)}`],
 /* 4 اليتي */ ['اليتي',p=>maDefs(p,'#8ab8d8','#1a3a5a',['#ffffff','#e2eef8','#94aac4'],'#2ad0ff','#d0f6ff')+
  `${maSt([[12,14,1.4],[84,18,1.2],[20,40,.9],[88,50,1.1],[10,76,1]],'#ffffff')}
  ${maMir(`<path d="M30 34C20 26 18 14 24 6C26 16 30 22 38 26Z" fill="url(#${p}H)" ${maO('#5a5a6a')}/>`)}
  <path d="${maJag(50,58,36,38,0,Math.PI*2,18,5)}" fill="url(#${p}S)" ${maO('#7a8aa4')}/>
  <path d="M50 38C62 38 68 48 66 60C64 72 58 80 50 82C42 80 36 72 34 60C32 48 38 38 50 38Z" fill="#6a8ac4" ${maO('#2a3a6a')}/>${maHi(45,44,6,2.6)}
  ${maMir(`<path d="M36 48Q42 44 48 52L47 55Q42 50 37 52Z" fill="#1a2a5a"/>`+maEye(p,42,55,4,2.6,12,'r'))}
  <path d="M46 62Q50 60 54 62L50 66Z" fill="#1a2a5a"/><path d="M38 70Q50 66 62 70Q58 82 50 82Q42 82 38 70Z" fill="#14182a"/>${maMir(`<path d="M41 71L43 80L45 71Z" fill="#fff"/>`)}`],
 /* 5 سلمندر النار */ ['سلمندر النار',p=>maDefs(p,'#7a1a04','#1a0402',['#ffd66a','#ff6a1a','#6a1404'],'#ffe23a','#fffbd0')+
  `${[...Array(11)].map((_,i)=>{const a=Math.PI*(1.05+i*.09);return`<path d="M50 50Q${maF(50+Math.cos(a)*30)} ${maF(52+Math.sin(a)*20)} ${maF(50+Math.cos(a)*46)} ${maF(52+Math.sin(a)*44)}Q${maF(50+Math.cos(a+.1)*26)} ${maF(52+Math.sin(a+.1)*26)} 50 50Z" fill="${i%2?'#ff9a1a':'#ff3a0a'}" opacity=".85"/>`}).join('')}
  <path d="M50 30C70 30 82 44 80 58C78 72 66 82 50 84C34 82 22 72 20 58C18 44 30 30 50 30Z" fill="url(#${p}S)" ${maO('#4a0e04')}/>${maHi(42,38,10,3.5)}
  ${baDotsMa([[36,42,2.6],[64,40,2.2],[30,62,2],[70,64,2.4],[50,38,1.6]],'#3a0a04')}
  ${maMir(`<path d="M26 50Q36 46 45 54L44 57Q36 51 27 54Z" fill="#4a0e04"/>`+maEye(p,36,57,6,4.6,6,'s'))}
  <path d="M30 70Q50 78 70 70" stroke="#3a0a04" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M48 74Q50 84 52 74" fill="#ff3a6a"/>`],
 /* 6 التنين الشرقي */ ['التنين الشرقي',p=>maDefs(p,'#8a1a1a','#1e0404',['#ff8a6a','#d62a1a','#5a0404'],'#ffe23a','#fffbd0')+
  `<path d="${maTaper([96,100,80,70,96,40,70,24],10,4)}" fill="url(#${p}L)" ${maO('#3a0404')}/>
  ${maMir(`<path d="M38 30C30 22 28 10 34 2M34 16L24 12M34 8L28 2" stroke="url(#${p}Y)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 72C20 74 8 70 2 80M30 66C18 62 10 64 4 58" stroke="#ffe08a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)}
  <path d="${maJag(50,52,30,24,Math.PI*.9,Math.PI*2.1,9,6)}" fill="url(#${p}Y)" ${maO('#6a4204')}/>
  <path d="M50 28C66 28 74 40 72 54C72 64 66 70 62 80C58 88 54 92 50 92C46 92 42 88 38 80C34 70 28 64 28 54C26 40 34 28 50 28Z" fill="url(#${p}S)" ${maO('#3a0404')}/>${maHi(43,36,9,3.5)}
  ${maMir(`<path d="M30 46Q38 42 46 50L45 53Q38 47 31 50Z" fill="#3a0404"/>`+maEye(p,38,53,5.2,3.4,12,'s')+`<ellipse cx="44" cy="76" rx="2" ry="1.4" fill="#3a0404"/>`)}
  <path d="M40 84Q50 90 60 84Q56 94 50 94Q44 94 40 84Z" fill="#2a0404"/>${maTeeth(42,58,85,2.6,false,5)}<circle cx="50" cy="40" r="3" fill="#4ad0ff" ${maO('#0a3a5a')}/>`],
 /* 7 الغرغول */ ['الغرغول',p=>maDefs(p,'#4a5260','#0c0e14',['#c4c8cc','#7a8088','#2a2e34'],'#b04aff','#ecd0ff')+
  `${maMir(`<path d="M34 50C22 40 8 40 2 24C8 26 12 22 14 16C16 24 22 24 26 22C24 14 28 8 32 4C34 18 40 28 46 34Z" fill="#3a3e46" ${maO('#14161a')}/><path d="M34 50L14 16M34 50L26 22M34 50L32 4" stroke="#8a909a" stroke-width=".8" opacity=".6"/>`)}
  ${maMir(`<path d="M34 34C28 24 30 12 36 6C36 16 38 22 44 28Z" fill="url(#${p}L)" ${maO('#14161a')}/>`)}
  <path d="M50 28C66 28 74 40 72 54C70 68 62 80 50 84C38 80 30 68 28 54C26 40 34 28 50 28Z" fill="url(#${p}S)" ${maO('#14161a')}/>
  <path d="M40 30L44 46L36 58M62 34L58 48" stroke="#2a2e34" stroke-width=".9" fill="none" opacity=".7"/>
  ${maMir(`<path d="M30 44Q38 40 46 50L45 53Q38 46 31 48Z" fill="#14161a"/>`+maEye(p,38,52,4.6,3,14,'n'))}
  <path d="M38 66Q50 62 62 66Q58 80 50 80Q42 80 38 66Z" fill="#0a0a0e"/>${maMir(`<path d="M41 67L43 76L45 67Z" fill="#c4c8cc"/>`)}`],
 /* 8 البيهموث */ ['البيهموث',p=>maDefs(p,'#4a3a1a','#100a04',['#c8b48a','#7a6436','#2a200a'],'#4aff8a','#d6ffe6')+
  `<path d="M0 88Q50 80 100 88V100H0Z" fill="#2a200a"/>
  ${maMir(`<path d="M28 44C14 40 6 26 10 12C14 22 22 28 32 32Z" fill="url(#${p}H)" ${maO('#4a3a20')}/>`)}
  <path d="M50 26C74 26 88 42 86 60C84 78 70 92 50 92C30 92 16 78 14 60C12 42 26 26 50 26Z" fill="url(#${p}S)" ${maO('#1a1404')}/>${maHi(40,36,12,4)}
  <path d="M50 46L44 20L56 20Z" fill="url(#${p}H)" ${maO('#4a3a20')}/>
  ${maMir(`<path d="M24 50Q34 46 42 54L41 57Q34 51 25 54Z" fill="#1a1404"/>`+maEye(p,33,57,4.4,2.8,10,'r'))}
  <path d="M30 68C30 62 70 62 70 68C70 82 62 88 50 88C38 88 30 82 30 68Z" fill="#9a8458" ${maO('#1a1404')}/>${maMir(`<ellipse cx="42" cy="72" rx="3" ry="2.2" fill="#1a1404"/><path d="M36 80L34 90L40 82Z" fill="#fffbea"/>`)}`],
 /* 9 سيربيروس */ ['سيربيروس',p=>maDefs(p,'#5a0a0a','#120202',['#7a6a6a','#3a2e2e','#120c0c'],'#ff5a1a','#ffd0a0')+
  `<path d="M0 88Q50 76 100 88V100H0Z" fill="#3a0606"/>${maSt([[20,90,1.4],[50,94,1.2],[80,92,1.6]],'#ff8a3a')}
  ${[[24,48,.78,-14],[76,48,.78,14],[50,46,1,0]].map(([x,y,s,r])=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r}) translate(-50 -50)">
   ${maMir(`<path d="M32 34L26 12L44 28Z" fill="url(#${p}S)" ${maO('#0a0606')}/>`)}<path d="M50 26C64 26 72 38 70 50C68 60 62 66 60 74C56 80 54 82 50 82C46 82 44 80 40 74C38 66 32 60 30 50C28 38 36 26 50 26Z" fill="url(#${p}S)" ${maO('#0a0606')}/>
   ${maMir(`<path d="M32 42Q39 38 46 46L45 49Q39 43 33 46Z" fill="#0a0606"/>`+maEye(p,39,48,4,2.6,14,'s'))}<path d="M44 66Q50 62 56 66L50 72Z" fill="#0a0606"/><path d="M40 74Q50 80 60 74Q56 84 50 84Q44 84 40 74Z" fill="#2a0404"/>${maTeeth(42,58,75,2.6,false,4)}</g>`).join('')}`],
 /* 10 الثعبان المريّش */ ['الثعبان المريّش',p=>maDefs(p,'#0a5a5a','#021414',['#b0ffb0','#2aa86a','#064a2a'],'#ffcf2a','#fffbd0')+
  `${[...Array(9)].map((_,i)=>{const a=Math.PI*(1.06+i*.11),c=['#ff3a3a','#ff9a1a','#ffe23a','#3ae06a','#2ab0ff','#8a5aff','#ff4fd8','#ff9a1a','#ff3a3a'][i];return`<path d="M50 50C${maF(50+Math.cos(a-.1)*30)} ${maF(52+Math.sin(a-.1)*30)} ${maF(50+Math.cos(a)*46)} ${maF(52+Math.sin(a)*46)} ${maF(50+Math.cos(a)*46)} ${maF(52+Math.sin(a)*46)}C${maF(50+Math.cos(a+.12)*44)} ${maF(52+Math.sin(a+.12)*40)} ${maF(50+Math.cos(a+.1)*24)} ${maF(52+Math.sin(a+.1)*24)} 50 50Z" fill="${c}" ${maO('#2a1a0a')}/>`}).join('')}
  <path d="${maTaper([30,100,30,84,66,90,60,72],16,12)}" fill="url(#${p}L)" ${maO('#042a1a')}/>
  <path d="M50 30C66 30 74 42 72 54C70 64 62 72 50 74C38 72 30 64 28 54C26 42 34 30 50 30Z" fill="url(#${p}S)" ${maO('#042a1a')}/>${maHi(43,37,8,3)}
  ${maMir(`<path d="M30 46Q38 42 46 50L45 53Q38 47 31 50Z" fill="#042a1a"/>`+maEye(p,38,53,5,3.2,12,'s'))}<path d="M50 72V82M50 82L46 88M50 82L54 88" stroke="#e5243b" stroke-width="1.8" stroke-linecap="round" fill="none"/>`],
 /* 11 الجعران الذهبي */ ['الجعران الذهبي',p=>maDefs(p,'#1a3a6a','#040a1a',['#fff3b0','#f5b82e','#7a4a04'],'#2ae0ff','#d6faff')+
  `<circle cx="50" cy="20" r="15" fill="#ff8a2a" opacity=".9"/><circle cx="50" cy="20" r="15" fill="url(#${p}G)" opacity=".4"/>${maSt([[12,12],[88,14],[10,50,.7],[90,56,.7]])}
  ${maMir(`<path d="M34 60L14 54L8 62M34 70L12 74L8 84M38 78L22 90L20 98" stroke="#4a2a04" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}
  <path d="M50 44C68 44 78 58 76 72C74 86 62 96 50 96C38 96 26 86 24 72C22 58 32 44 50 44Z" fill="url(#${p}Y)" ${maO('#4a2a04')}/><path d="M50 46V96" stroke="#4a2a04" stroke-width="1.4"/>
  <path d="M30 64Q50 56 70 64M28 76Q50 70 72 76" stroke="#7a4a04" stroke-width=".9" fill="none" opacity=".7"/><path d="M38 58L50 52L62 58L50 68Z" fill="#2ae0ff" ${maO('#0a4a5a')}/>
  <path d="M50 30C60 30 64 36 62 42C60 46 56 48 50 48C44 48 40 46 38 42C36 36 40 30 50 30Z" fill="url(#${p}S)" ${maO('#4a2a04')}/>
  ${maEye(p,44,40,2.8,2.2,0,'n')}${maEye(p,56,40,2.8,2.2,0,'n')}${maMir(`<path d="M42 32C38 26 38 20 42 16" stroke="#4a2a04" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)}`],
];
function baDotsMa(pts,c){return pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".55"/>`).join('')}
/* بنضيف أفاتارات الصناديق الجديدة لنفس قائمة صناديق الفوز */
MYB.forEach(([n,f],i)=>{const k=BOXR.length;BOXR.push([n,'#000','#fff','point','big','nose','plain']);BART[k]=()=>f('mb'+k);TIER['b:'+k]='legend'});
const SART=MYS.map(([n,f],i)=>()=>f('ms'+i));MYS.forEach((_,i)=>TIER['s:'+i]='season');
