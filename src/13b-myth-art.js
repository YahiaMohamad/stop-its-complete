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
/* ===== 🏆 أفاتارات المواسم (s:0 … s:11) =====
   بورتريه نص جسم: الراس دايمًا راكبة على رقبة/ياقة/كتاف مرسومة تحتها، فمفيش راس طايرة.
   كل رسمة 100×100، ألوان متدرّجة + ظل + عيون منوّرة + خلفية بمشهد. كلهم ذكور ومفيش فكرة مكررة من أفاتارات تانية. */
const saF=n=>(+n).toFixed(1);
const saMir=s=>s+`<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
const saO=(c,w)=>`stroke="${c}" stroke-width="${w||1}" stroke-linejoin="round" stroke-linecap="round"`;
const saStp=a=>a.map((c,i)=>`<stop offset="${saF(i/(a.length-1))}" stop-color="${c}"/>`).join('');
function saDefs(p,o){const cl=o.cl||o.sk;return`<defs>
<radialGradient id="${p}B" cx=".5" cy=".4" r=".78">${saStp(o.bg)}</radialGradient>
<radialGradient id="${p}K" cx=".36" cy=".28" r=".85">${saStp(o.sk)}</radialGradient>
<linearGradient id="${p}M" x1="0" y1="0" x2="0" y2="1">${saStp(o.sk)}</linearGradient>
<linearGradient id="${p}C" x1="0" y1="0" x2="0" y2="1">${saStp(cl)}</linearGradient>
<radialGradient id="${p}Q" cx=".36" cy=".28" r=".85">${saStp(cl)}</radialGradient>
<linearGradient id="${p}A" x1="0" y1="0" x2="0" y2="1">${saStp(['#fff6c8','#f4bf3a','#b07410','#6a3e04'])}</linearGradient>
<linearGradient id="${p}N" x1="0" y1="0" x2="1" y2="1">${saStp(['#fffbea','#e6d6b0','#9a845a'])}</linearGradient>
<linearGradient id="${p}T" x1="0" y1="0" x2="0" y2="1">${saStp(['#f2f6fc','#9aa6ba','#3a4252','#1a1e28'])}</linearGradient>
<radialGradient id="${p}G" cx=".5" cy=".5" r=".6">${saStp(['#fffbd8','#ffd23a','#ff6a00'])}</radialGradient>
<radialGradient id="${p}E" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${o.eye[0]}"/><stop offset="1" stop-color="${o.eye[1]}"/></radialGradient>
<radialGradient id="${p}H" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${o.eye[0]}" stop-opacity=".9"/><stop offset="1" stop-color="${o.eye[0]}" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}D" cx=".4" cy=".3" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<radialGradient id="${p}V" cx=".5" cy=".46" r=".72"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<radialGradient id="${p}W" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${o.glow||'#fff'}" stop-opacity=".75"/><stop offset="1" stop-color="${o.glow||'#fff'}" stop-opacity="0"/></radialGradient>
</defs><rect width="100" height="100" fill="url(#${p}B)"/>`}
const saSh=(p,d)=>`<path d="${d}" fill="url(#${p}D)"/>`;
const saEnd=p=>`<rect width="100" height="100" fill="url(#${p}V)"/>`;
const saSt=(pts,c,o)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r||.8}" fill="${c||'#fff'}" opacity="${o||.85}"/>`).join('');
/* عين منوّرة. k: s شق طولي · h شق عرضي · r بؤبؤ مدوّر · n من غير بؤبؤ */
function saEye(p,x,y,rx,ry,rot,k){const m=Math.min(rx,ry);return`<g transform="rotate(${rot||0} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${saF(rx*2.4)}" ry="${saF(ry*2.8)}" fill="url(#${p}H)" opacity=".7"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${p}E)"/>`+
 (k==='s'?`<ellipse cx="${x}" cy="${y}" rx="${saF(rx*.16)}" ry="${saF(ry*.86)}" fill="#100404"/>`:k==='h'?`<rect x="${saF(x-rx*.5)}" y="${saF(y-ry*.18)}" width="${saF(rx)}" height="${saF(ry*.36)}" rx="${saF(ry*.18)}" fill="#100404"/>`:k==='r'?`<circle cx="${x}" cy="${y}" r="${saF(m*.5)}" fill="#100404"/>`:'')+
 `<ellipse cx="${saF(x-rx*.32)}" cy="${saF(y-ry*.36)}" rx="${saF(rx*.22)}" ry="${saF(ry*.2)}" fill="#fff" opacity=".9"/></g>`}
function saJag(cx,cy,rx,ry,a0,a1,n,amp){let s='';for(let i=0;i<=n*2;i++){const t=a0+(a1-a0)*i/(n*2),o=i%2?amp:0;s+=(i?'L':'M')+saF(cx+Math.cos(t)*(rx+o))+' '+saF(cy+Math.sin(t)*(ry+o))}return s+'Z'}
function saPt(P,t){const u=1-t;return[u*u*u*P[0]+3*u*u*t*P[2]+3*u*t*t*P[4]+t*t*t*P[6],u*u*u*P[1]+3*u*u*t*P[3]+3*u*t*t*P[5]+t*t*t*P[7]]}
/* شكل مدبّب على منحنى بيزييه (قرن / ريشة / خصلة / غصن) */
function saTp(P,w0,w1,n){n=n||14;const L=[],R=[];for(let i=0;i<=n;i++){const t=i/n,a=saPt(P,Math.max(0,t-.02)),b=saPt(P,Math.min(1,t+.02)),c=saPt(P,t);let dx=b[0]-a[0],dy=b[1]-a[1];const q=Math.hypot(dx,dy)||1;dx/=q;dy/=q;const w=(w0+(w1-w0)*t)/2;L.push([c[0]-dy*w,c[1]+dx*w]);R.push([c[0]+dy*w,c[1]-dx*w])}
 const f=q=>saF(q[0])+' '+saF(q[1]);return'M'+L.map(f).join('L')+'L'+R.reverse().map(f).join('L')+'Z'}
const saShoulders=(p,f,y)=>`<path d="M2 100C4 ${y+10} 22 ${y} 50 ${y}C78 ${y} 96 ${y+10} 98 100Z" fill="${f}"/>${saSh(p,`M2 100C4 ${y+10} 22 ${y} 50 ${y}C78 ${y} 96 ${y+10} 98 100Z`)}`;

const MYS=[
 /* 0 */ ['أنوبيس حارس المقابر',p=>{const head='M50 22C63 22 69 32 67 44C66 52 60 58 57 66C55 73 54 80 50 81C46 80 45 73 43 66C40 58 34 52 33 44C31 32 37 22 50 22Z',
  nem='M29 36C29 27 38 23 50 23C62 23 71 27 71 36L78 68L90 100L10 100L22 68Z';
  return saDefs(p,{bg:['#3050b0','#14205a','#04081c'],sk:['#6a6a8c','#2a2a40','#08080e'],eye:['#ffd23a','#b86a00']})+
  `<circle cx="50" cy="40" r="34" fill="url(#${p}A)" opacity=".22"/><circle cx="50" cy="40" r="34" fill="none" stroke="#ffd86a" stroke-width=".8" opacity=".5"/>
  ${saSt([[10,10],[22,20,.6],[90,12],[84,28,.6],[8,40,.6],[94,46,.7]],'#fff4c0')}
  <path d="M0 84L20 60L40 84ZM60 84L82 54L100 76V84Z" fill="#0a1236" opacity=".9"/>
  <clipPath id="${p}n"><path d="${nem}"/></clipPath><path d="${nem}" fill="#1d4fc0"/><g clip-path="url(#${p}n)">${[...Array(16)].map((_,i)=>`<path d="M0 ${30+i*5}H100" stroke="url(#${p}A)" stroke-width="2.2"/>`).join('')}</g>${saSh(p,nem)}
  <path d="M41 58L59 58L61 86L39 86Z" fill="url(#${p}M)"/>
  <path d="M6 100C10 86 28 80 50 80C72 80 90 86 94 100Z" fill="url(#${p}A)" ${saO('#5a3404',.8)}/>
  <path d="M13 100C17 90 32 85 50 85C68 85 83 90 87 100" stroke="#1e5bd6" stroke-width="3" fill="none"/><path d="M21 100C25 94 36 91 50 91C64 91 75 94 79 100" stroke="#c8302a" stroke-width="2.4" fill="none"/>
  ${[...Array(11)].map((_,i)=>{const a=Math.PI*(1.1+i*.08);return`<circle cx="${saF(50+Math.cos(a)*38)}" cy="${saF(104+Math.sin(a)*21)}" r="1.1" fill="#fff6c8"/>`}).join('')}
  ${saMir(`<path d="M36 40L30 3Q39 13 47 30Z" fill="url(#${p}K)" ${saO('#000',.8)}/><path d="M36.6 34L32.4 10Q38.5 17 43.5 29Z" fill="url(#${p}A)"/><path d="M37 32L34 14" stroke="#6a3e04" stroke-width=".8"/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#000',.9)}/>${saSh(p,head)}
  <path d="M50 42C53 54 54 66 52 77L48 77C46 66 47 54 50 42Z" fill="#fff" opacity=".09"/>
  ${saMir(`<path d="M36 41Q43 37.5 48 43" stroke="#000" stroke-width="1.6" fill="none" opacity=".7"/>`+saEye(p,42.5,46.5,4.4,2.3,16,'r')+`<path d="M37.5 44.6Q43 41.6 48 47M38.6 48.2L33.4 51.2" ${saO('url(#'+p+'A)',1.1)} fill="none"/>`)}
  <ellipse cx="50" cy="78.4" rx="3.4" ry="2.2" fill="#050508"/><ellipse cx="49" cy="77.6" rx="1.1" ry=".6" fill="#fff" opacity=".5"/>
  <path d="M44 31Q50 28 56 31L55 34Q50 32 45 34Z" fill="url(#${p}A)"/>`+saEnd(p)}],

 /* 1 */ ['الأوني',p=>{const head='M50 20C68 20 78 32 78 48C78 60 74 70 66 78C60 82 40 82 34 78C26 70 22 60 22 48C22 32 32 20 50 20Z';
  return saDefs(p,{bg:['#ffb04a','#c8240e','#2a0402'],sk:['#ff9a7a','#d8301e','#5a0806'],eye:['#ffe14a','#c07a00']})+
  `<path d="${saJag(50,60,40,44,Math.PI,Math.PI*2,9,10)}" fill="#ffda5a" opacity=".35"/><path d="${saJag(50,60,34,38,Math.PI,Math.PI*2,8,9)}" fill="#ff7a1a" opacity=".45"/>
  <g transform="rotate(22 80 52)"><rect x="75" y="2" width="12" height="96" rx="5" fill="url(#${p}T)" ${saO('#0a0a10',.9)}/>${[10,20,30,40].map(y=>`<circle cx="78.5" cy="${y}" r="1.6" fill="url(#${p}A)"/><circle cx="83.5" cy="${y+5}" r="1.6" fill="url(#${p}A)"/>`).join('')}</g>
  ${saShoulders(p,`url(#${p}M)`,72)}
  <path d="M4 92C24 76 62 80 94 100L70 100C56 90 34 88 12 98Z" fill="#f5a623" ${saO('#5a2a04',.7)}/>${[18,30,42,54,66,78].map((x,i)=>`<path d="M${x} ${83+i*1.6}q3 4 1 9" stroke="#1a0a04" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')}
  <path d="M40 66L60 66L62 80L38 80Z" fill="url(#${p}M)"/>
  <path d="${saJag(50,40,30,24,Math.PI*.95,Math.PI*2.05,10,8)}" fill="#1a0808"/>
  ${saMir(`<path d="M23 46L11 38L22 60Z" fill="url(#${p}K)" ${saO('#3a0404',.8)}/><circle cx="16" cy="54" r="2.6" fill="none" stroke="url(#${p}A)" stroke-width="1.3"/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#3a0404',1)}/>${saSh(p,head)}
  <path d="M27 36L32 26L37 34L43 23L50 31L57 23L63 34L68 26L73 36Q64 29 50 29Q36 29 27 36Z" fill="#1a0808"/>
  ${saMir(`<path d="${saTp([40,28,34,18,30,8,36,-1],7,1.5)}" fill="url(#${p}N)" ${saO('#5a4428',.7)}/><path d="M33 21Q36.5 22 39.5 20.5M32.3 15Q35 16 37.6 14.4" stroke="#8a744a" stroke-width=".7" fill="none"/>`)}
  ${saMir(`<path d="M28 42L47 46.5L45.5 51L30 47.5Z" fill="#3a0404"/>`+saEye(p,38.5,51,4.8,3.2,10,'r'))}
  <path d="M44 56Q50 52.5 56 56Q59 62 54.5 63.5Q50 60.5 45.5 63.5Q41 62 44 56Z" fill="#a81c10"/>
  <path d="M33 66Q50 62 67 66Q64 79 50 80Q36 79 33 66Z" fill="#2a0404"/>${[...Array(6)].map((_,i)=>`<path d="M${37+i*4.4} 65.6l2.2 3.4l2.2 -3.4Z" fill="#fffbea"/>`).join('')}
  ${saMir(`<path d="M37 78Q34 68 38.5 59Q40.5 68 42.5 77Z" fill="url(#${p}N)" ${saO('#5a4428',.6)}/>`)}
  ${saMir(`<path d="M30 58Q33 62 33 66" stroke="#8a1008" stroke-width=".9" fill="none"/>`)}`+saEnd(p)}],

 /* 2 */ ['التنجو',p=>{const head='M50 24C64 24 72 34 71 48C70 60 62 70 50 72C38 70 30 60 29 48C28 34 36 24 50 24Z';
  return saDefs(p,{bg:['#ffe0a0','#f0784a','#3a1430'],sk:['#ff8a7a','#d62a2a','#6a0a10'],eye:['#fff2a0','#d08a00'],cl:['#ffffff','#e8e2d4','#8a8272']})+
  `<circle cx="50" cy="44" r="18" fill="#fff4d0" opacity=".55"/>
  <path d="M0 76L18 56L30 66L46 48L62 66L76 54L100 74V100H0Z" fill="#6a2a5a" opacity=".7"/><path d="M0 84L22 68L40 80L60 66L80 80L100 70V100H0Z" fill="#3a1438" opacity=".85"/>
  ${saMir([...Array(6)].map((_,i)=>{const a=Math.PI*(1.04+i*.085),L=40+i*1.6;return`<path d="${saTp([34,74,34+Math.cos(a)*L*.4,74+Math.sin(a)*L*.4-3,34+Math.cos(a)*L*.8,74+Math.sin(a)*L*.8,34+Math.cos(a)*L,74+Math.sin(a)*L],13,2,12)}" fill="${i%2?'#1c1c2a':'#2e2e44'}" ${saO('#06060c',.7)}/><path d="M34 74L${saF(34+Math.cos(a)*L*.9)} ${saF(74+Math.sin(a)*L*.9)}" stroke="#5a5a78" stroke-width=".6" opacity=".7"/>`}).join(''))}
  ${saShoulders(p,`url(#${p}C)`,76)}
  <path d="M40 76L50 94L60 76Z" fill="#3a2a2a"/>${[[28,86],[37,92],[63,92],[72,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" fill="#ff8a1a" ${saO('#8a3a04',.6)}/><circle cx="${x-1.3}" cy="${y-1.3}" r="1.3" fill="#ffd08a"/>`).join('')}
  <path d="M42 64L58 64L60 80L40 80Z" fill="url(#${p}M)"/>
  ${saMir([0,1,2,3].map(i=>`<path d="${saTp([33-i*.6,34+i*3,25-i*2,48+i*3,22-i,66+i*2,26+i*2,86-i*2],5,1,10)}" fill="${i%2?'#e4ded2':'#fafaf6'}" ${saO('#8a8272',.5)}/>`).join(''))}
  <path d="${head}" fill="url(#${p}K)" ${saO('#4a0408',1)}/>${saSh(p,head)}
  <path d="M43 25L57 25L59 18L50 11L41 18Z" fill="#141418" ${saO('#000',.6)}/><path d="M43 25L57 25" stroke="#ff8a1a" stroke-width="1.2"/>
  ${saMir(`<path d="M29 43Q37 33 48 42Q40 39.5 29.5 47Z" fill="#fafafa" ${saO('#9a948a',.5)}/>`+saEye(p,39.5,47.5,4,2.4,12,'r'))}
  <path d="M36 62C40 72 44 84 50 94C56 84 60 72 64 62C58 68 42 68 36 62Z" fill="url(#${p}C)" ${saO('#8a8272',.6)}/>
  <path d="M41 61Q34 65 29 73Q39 66 50 64Q61 66 71 73Q66 65 59 61Q50 58.5 41 61Z" fill="#fafafa" ${saO('#9a948a',.5)}/>
  <path d="M47 45C50 45 54 46 56.5 49.5L77 65C79 67 77 70.5 73.5 69.5L51.5 59.5C47.5 57.5 45.5 53 47 45Z" fill="url(#${p}K)" ${saO('#4a0408',.9)}/><path d="M53 50L72 64" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"/>`+saEnd(p)}],

 /* 3 */ ['الوندِيجو',p=>{const sk='M50 22C64 22 70 30 68 42C67 48 62 52 60 58C58 68 56 77 50 84C44 77 42 68 40 58C38 52 33 48 32 42C30 30 36 22 50 22Z',
  ant=`<path d="M40 28C32 22 22 20 14 8" stroke="#2a2014" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 28C32 22 22 20 14 8" stroke="url(#${p}N)" stroke-width="3.4" fill="none" stroke-linecap="round"/>
   ${[[30,22.5,28,10],[22,17,16,4],[35,25,40,12],[18,13,6,12]].map(([a,b,c,d])=>`<path d="M${a} ${b}Q${(a+c)/2-1} ${(b+d)/2} ${c} ${d}" stroke="#2a2014" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M${a} ${b}Q${(a+c)/2-1} ${(b+d)/2} ${c} ${d}" stroke="url(#${p}N)" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}`;
  return saDefs(p,{bg:['#3e5450','#162224','#040808'],sk:['#fffbee','#d8ccae','#6a5c42'],eye:['#c8faff','#1aa0c8'],glow:'#7ae8ff'})+
  `<circle cx="80" cy="16" r="9" fill="#e8f0e8" opacity=".75"/><circle cx="77" cy="14" r="2" fill="#c8d4c8" opacity=".6"/>
  <path d="M8 100L9 60L6 52M9 64L14 56M90 100L91 66L96 58M91 70L86 62" stroke="#0a1210" stroke-width="1.6" fill="none"/>
  <ellipse cx="50" cy="50" rx="30" ry="34" fill="url(#${p}W)" opacity=".35"/>
  ${saMir(ant)}
  <path d="M2 100L5 84L11 87L15 76L21 81L27 70L35 75L43 65L50 70L57 65L65 75L73 70L79 81L85 76L89 87L95 84L98 100Z" fill="#1c1814"/>
  <path d="M30 100L33 90L38 94L42 84L46 92L50 82L54 92L58 84L62 94L67 90L70 100Z" fill="#2c2620"/>
  <path d="M44 62L56 62L58 80L42 80Z" fill="#2c2620"/>
  ${saMir(`<path d="M33 38L24 33L32 44Z" fill="url(#${p}K)" ${saO('#2a2014',.6)}/>`)}
  <path d="${sk}" fill="url(#${p}K)" ${saO('#2a2014',1)}/>${saSh(p,sk)}
  ${saMir(`<path d="M35.5 40C39.5 35.5 47 38.5 47 45.5C46.5 51 40 52.5 36.5 49.5C33.5 46.5 33.5 42 35.5 40Z" fill="#050404"/>`+saEye(p,41.5,45,1.7,1.7,0,'n'))}
  <path d="M50 60C47 62 46 68 48.6 71.5L50 69.5L51.4 71.5C54 68 53 62 50 60Z" fill="#0a0806"/>
  <path d="M44 76H56" stroke="#2a2014" stroke-width=".7"/>${[...Array(6)].map((_,i)=>`<rect x="${44.4+i*1.9}" y="76" width="1.5" height="${i%2?3.4:4}" rx=".4" fill="#f4ecd4" stroke="#2a2014" stroke-width=".35"/>`).join('')}
  <path d="M57 25L59 31L55.5 35L57.5 40M42 27L40.5 31" stroke="#6a5c42" stroke-width=".6" fill="none"/>
  <path d="M0 92Q25 86 50 94T100 90V100H0Z" fill="#c8d4d0" opacity=".14"/>`+saEnd(p)}],

 /* 4 */ ['حارس الغابة',p=>{const head='M50 20C64 20 72 30 72 46C72 60 66 72 58 80L42 80C34 72 28 60 28 46C28 30 36 20 50 20Z';
  return saDefs(p,{bg:['#c8ec8a','#3e8a2e','#0a2410'],sk:['#c89a6a','#6e4626','#2a160a'],eye:['#e2ff7a','#4aa010'],glow:'#e8ff9a'})+
  `${[18,40,62].map(x=>`<path d="M${x} 0L${x+12} 0L${x+34} 100L${x+20} 100Z" fill="#fff" opacity=".08"/>`).join('')}
  ${saSt([[12,60,1],[88,56,1.2],[20,80,.8],[82,82,.9],[8,30,.8],[92,36,.8]],'#f4ff8a',.9)}
  ${[[50,16,22,'#2e6a1e'],[28,24,15,'#2e6a1e'],[72,24,15,'#2e6a1e'],[40,12,13,'#3e8a2a'],[62,12,13,'#3e8a2a'],[18,34,10,'#3e8a2a'],[82,34,10,'#3e8a2a'],[50,6,11,'#5aaa3a'],[32,16,8,'#5aaa3a'],[70,16,8,'#5aaa3a']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
  ${saSt([[34,10,1.6],[62,6,1.4],[22,28,1.5],[80,28,1.5],[48,2,1.2],[72,18,1.3]],'#ffe0f0',1)}
  ${saShoulders(p,`url(#${p}M)`,74)}
  ${[16,26,36,64,74,84].map(x=>`<path d="M${x} 100C${x+2} 92 ${x-2} 86 ${x+1} 80" stroke="#2a160a" stroke-width="1" fill="none" opacity=".7"/>`).join('')}
  <path d="M41 64L59 64L60 80L40 80Z" fill="url(#${p}M)"/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#1e0e04',1)}/>${saSh(p,head)}
  ${['M36 26C34 36 34 44 36 52','M64 26C66 36 66 44 64 52','M44 22C42 28 43 32 45 36','M60 56C62 62 61 68 58 74','M38 58C38 64 40 70 42 74'].map(d=>`<path d="${d}" stroke="#3a2210" stroke-width=".8" fill="none" opacity=".8"/>`).join('')}
  <path d="M30 40Q40 33 50 40Q60 33 70 40L68.5 45Q60 38.5 50 44.5Q40 38.5 31.5 45Z" fill="#3a2210"/>
  ${saMir(`<ellipse cx="40.5" cy="48" rx="6.2" ry="4.4" fill="#120804"/>`+saEye(p,40.5,48,3.3,2.3,0,'n'))}
  <path d="M48 45Q50 56 46.5 62Q50 64.5 53.5 62Q50 56 52 45Z" fill="#8a5a32" ${saO('#2a160a',.5)}/>
  <path d="M42 67Q50 71 58 67Q55 73 50 74Q45 73 42 67Z" fill="#120804"/>
  ${[[36,66,34,92],[40,70,40,96],[44,72,45,90],[50,73,50,98],[56,72,55,92],[60,70,61,95],[64,66,66,90],[33,62,28,84],[67,62,72,86]].map(([a,b,c,d],i)=>`<path d="${saTp([a,b,a+(i%2?2:-2),(b+d)/2,c+(i%2?-2:2),d-6,c,d],3.6,.8,8)}" fill="${['#6aa02a','#4a7a1a','#8ac03a'][i%3]}"/>`).join('')}
  <ellipse cx="22" cy="82" rx="6" ry="3.4" fill="#e0402a"/><rect x="21" y="83" width="2.2" height="5" fill="#f4ead0"/>${saSt([[20,81,.8],[24,82,.7]],'#fff',1)}`+saEnd(p)}],

 /* 5 */ ['الساتير',p=>{const head='M50 26C64 26 71 36 70 50C69 62 62 72 50 74C38 72 31 62 30 50C29 36 36 26 50 26Z',
  horn=`<path d="M36 30C28 18 12 20 11 34C10 46 22 52 29 45C34 40 29 33 24 36" stroke="#4a3418" stroke-width="7.6" fill="none" stroke-linecap="round"/><path d="M36 30C28 18 12 20 11 34C10 46 22 52 29 45C34 40 29 33 24 36" stroke="#e8d6aa" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M36 30C28 18 12 20 11 34C10 46 22 52 29 45C34 40 29 33 24 36" stroke="#9a845a" stroke-width="6" fill="none" stroke-dasharray=".7 2.4"/>`;
  return saDefs(p,{bg:['#fff0b8','#e0a040','#5a2e0a'],sk:['#f8cfa4','#c8855a','#5a2e14'],eye:['#a8ff6a','#2a8a0a']})+
  `${saSt([[10,14,2.4],[88,20,3],[16,60,1.8],[86,64,2.2],[50,6,1.6]],'#fff6c8',.45)}
  ${saMir([[6,4],[4,20],[8,74],[4,90]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3.4" transform="rotate(${30+i*25} ${x} ${y})" fill="#5a8a2a" opacity=".8"/>`).join(''))}
  ${saShoulders(p,`url(#${p}M)`,76)}
  <path d="M56 76C70 78 86 86 92 100L66 100C64 90 60 82 52 78Z" fill="#c8945a" ${saO('#5a3414',.6)}/>${saSt([[66,86,1.6],[74,92,1.4],[62,94,1.2],[80,96,1.5],[70,80,1.1]],'#5a3414',.9)}
  <path d="M42 62L58 62L60 80L40 80Z" fill="url(#${p}M)"/>
  <g transform="translate(8 74) rotate(-12)">${[0,1,2,3,4,5].map(i=>`<rect x="${i*3.6}" y="${i*1.4}" width="3.2" height="${24-i*2.2}" rx="1.2" fill="#c89a4a" ${saO('#5a3a14',.5)}/>`).join('')}<rect x="-1" y="9" width="23" height="2.4" fill="#8a2a1a"/></g>
  ${saMir(horn)}
  ${saMir(`<path d="M31 48L15 43.5L28.5 55Z" fill="url(#${p}K)" ${saO('#5a2e14',.6)}/><path d="M28 49L19 46L27 52.5Z" fill="#e88a8a" opacity=".7"/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#5a2e14',.9)}/>${saSh(p,head)}
  ${[[31,35,6.4],[36,27.5,6.6],[44,23,6.6],[52,22,6.8],[60,24,6.4],[66.5,29,6],[70,37,5.4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4a2a14"/><path d="M${x-r*.5} ${y}a${r*.5} ${r*.5} 0 1 1 ${r*.7} ${r*.3}" stroke="#7a4a24" stroke-width=".8" fill="none"/>`).join('')}
  ${[[36,32,-30],[44,28,-10],[52,27,10],[60,28,25],[67,33,45]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="1.7" transform="rotate(${r} ${x} ${y})" fill="#4aa02a" ${saO('#1e5a0a',.5)}/>`).join('')}
  ${saMir(`<path d="M34 42.5Q40 38 46.5 41.5" stroke="#3a1e0a" stroke-width="1.6" fill="none"/>`+saEye(p,40.5,47,3.8,2.6,0,'h'))}
  <path d="M48 50Q50 57 46.5 59Q50 61 53.5 59Q50 57 52 50" stroke="#8a4a24" stroke-width=".9" fill="none"/>
  <path d="M40 63Q50 69 60 63Q56 69.5 50 69.5Q44 69.5 40 63Z" fill="#4a1408"/><path d="M42.5 64.3Q50 67.6 57.5 64.3" stroke="#fff" stroke-width="1.3" fill="none"/>
  <path d="M42 68Q50 73 58 68Q56 79 50 86Q44 79 42 68Z" fill="#4a2a14"/>`+saEnd(p)}],

 /* 6 */ ['اللاماسو',p=>{const head='M50 30C62 30 68 38 67 50C66 58 60 64 50 66C40 64 34 58 33 50C32 38 38 30 50 30Z',
  wing=[...Array(8)].map((_,i)=>{const a=Math.PI*(1.03+i*.068),L=48+i*1.4,x0=32,y0=66,ex=x0+Math.cos(a)*L,ey=y0+Math.sin(a)*L;return`<path d="${saTp([x0,y0,x0+Math.cos(a)*L*.35,y0+Math.sin(a)*L*.35,x0+Math.cos(a)*L*.75,y0+Math.sin(a)*L*.75,ex,ey],9,3,10)}" fill="${i%2?'#c8862a':'#f0bc4e'}" ${saO('#5a3006',.6)}/><path d="M${x0} ${y0}L${saF(x0+Math.cos(a)*L*.92)} ${saF(y0+Math.sin(a)*L*.92)}" stroke="#7a4a0a" stroke-width=".6"/>`}).join('')+
   `<path d="M34 70C24 66 18 58 16 48C22 52 28 54 34 54Z" fill="url(#${p}A)" ${saO('#5a3006',.6)}/>${[0,1,2].map(i=>`<path d="M${33-i*5} ${66-i*4}q-2 -4 -6 -3" stroke="#7a4a0a" stroke-width=".7" fill="none"/>`).join('')}`;
  return saDefs(p,{bg:['#3e70e0','#163486','#040c30'],sk:['#eec496','#b47a4a','#4a2410'],eye:['#ffd86a','#8a4a04'],cl:['#d8303a','#981822','#3a0408']})+
  `${[[12,12],[88,12],[50,4],[10,52],[90,52]].map(([x,y])=>`<g transform="translate(${x} ${y})" opacity=".5">${[0,45,90,135].map(r=>`<ellipse rx="3" ry=".9" transform="rotate(${r})" fill="#ffd86a"/>`).join('')}</g>`).join('')}
  ${saMir(wing)}
  ${saShoulders(p,`url(#${p}C)`,78)}
  ${[...Array(9)].map((_,i)=>`<circle cx="${14+i*9}" cy="${96-Math.sin(Math.PI*i/8)*8}" r="1.8" fill="url(#${p}A)"/>`).join('')}
  ${saMir(`<path d="M31 38C27 52 26 68 29 82L39 80L37 46Z" fill="#2a1608"/>${[50,58,66,74].map(y=>`<circle cx="32.5" cy="${y}" r="1.8" fill="none" stroke="#6a4424" stroke-width=".7"/>`).join('')}`)}
  ${saMir(`<path d="M34 44L22 39.5Q23.5 48 33.5 51Z" fill="url(#${p}K)" ${saO('#4a2410',.6)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#4a2410',.9)}/>${saSh(p,head)}
  <path d="M33.5 33L35.5 13L64.5 13L66.5 33Q50 29 33.5 33Z" fill="url(#${p}A)" ${saO('#5a3006',.8)}/>
  ${[25,19].map(y=>`<path d="M35 ${y+3}Q50 ${y-4} 65 ${y+3}" stroke="#6a3e04" stroke-width="1.5" fill="none"/>`).join('')}
  <rect x="34.6" y="10.5" width="30.8" height="3.4" rx="1" fill="#1e3ea8"/>${saSt([[38,12.2,.8],[44,12.2,.8],[50,12.2,.8],[56,12.2,.8],[62,12.2,.8]],'#ffd86a',1)}
  <path d="M35 33Q50 29 65 33" stroke="#2a1608" stroke-width="2.6" fill="none"/>
  ${saMir(`<path d="M36 43Q42 40 48 43" stroke="#2a1608" stroke-width="1.8" fill="none"/>`+saEye(p,42,47.5,3.6,2.2,0,'r')+`<path d="M38 47.5H46" stroke="#2a1608" stroke-width=".6" opacity=".6"/>`)}
  <path d="M49 47L47 56Q50 58 53 56L51 47" stroke="#8a5430" stroke-width=".9" fill="none"/>
  <path d="M36 55C40 63 46 65.5 50 65.5C54 65.5 60 63 64 55L66 93C60 97 40 97 34 93Z" fill="#2a1608" ${saO('#120804',.6)}/>
  ${[68,74,80,86,91].map((y,j)=>[...Array(7)].map((_,i)=>`<circle cx="${38+i*4+(j%2)*2-1}" cy="${y}" r="1.6" fill="none" stroke="#7a5030" stroke-width=".7"/>`).join('')).join('')}
  <path d="M40 59Q50 55.5 60 59Q56 62 50 60.5Q44 62 40 59Z" fill="#1a0c04"/>`+saEnd(p)}],

 /* 7 */ ['التاراسك',p=>{const head='M50 30C66 30 76 42 74 56C73 66 64 74 50 76C36 74 27 66 26 56C24 42 34 30 50 30Z',shell='M4 74C4 32 26 12 50 12C74 12 96 32 96 74Z';
  return saDefs(p,{bg:['#8ab05a','#2a4a2a','#060e08'],sk:['#d4ec8a','#6a9a2a','#1a3a0a'],eye:['#ff8a1a','#a01a00'],cl:['#b08a3a','#6a4a1a','#241606']})+
  `<path d="M0 86Q25 80 50 86T100 84V100H0Z" fill="#0a1a14" opacity=".8"/>${[6,12,88,94].map(x=>`<path d="M${x} 100Q${x-1} 84 ${x+2} 70" stroke="#2a4a1a" stroke-width="1.4" fill="none"/>`).join('')}
  <path d="${shell}" fill="url(#${p}Q)" ${saO('#140c02',1)}/>${saSh(p,shell)}
  ${[[50,24],[30,34],[70,34],[18,54],[82,54],[40,46],[60,46]].map(([x,y])=>`<path d="M${x-7} ${y}L${x-3.5} ${y-6}L${x+3.5} ${y-6}L${x+7} ${y}L${x+3.5} ${y+6}L${x-3.5} ${y+6}Z" fill="#000" opacity=".18" ${saO('#2a1a06',.6)}/>`).join('')}
  ${[...Array(11)].map((_,i)=>{const a=Math.PI*(1.04+i*.092),x=50+Math.cos(a)*44,y=74+Math.sin(a)*60;const tx=50+Math.cos(a)*54,ty=74+Math.sin(a)*72;return`<path d="M${saF(x-Math.sin(a)*3)} ${saF(y+Math.cos(a)*3)}L${saF(tx)} ${saF(ty)}L${saF(x+Math.sin(a)*3)} ${saF(y-Math.cos(a)*3)}Z" fill="url(#${p}N)" ${saO('#3a2a14',.5)}/>`}).join('')}
  <path d="M18 100C20 84 34 78 50 78C66 78 80 84 82 100Z" fill="#d8c070" ${saO('#5a4a14',.7)}/>${[86,93].map(y=>`<path d="M22 ${y}H78" stroke="#8a7030" stroke-width=".8"/>`).join('')}<path d="M50 80V100" stroke="#8a7030" stroke-width=".8"/>
  <path d="M37 60L63 60L67 84L33 84Z" fill="url(#${p}M)"/>${[66,72,78].map(y=>`<path d="M38 ${y}Q50 ${y+2.5} 62 ${y}" stroke="#2a4a0a" stroke-width=".8" fill="none"/>`).join('')}
  ${saMir(`<path d="${saTp([35,38,28,30,22,22,13,22],6,1.4)}" fill="url(#${p}N)" ${saO('#3a2a14',.6)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#142a04',1)}/>${saSh(p,head)}
  ${[[42,36],[50,34],[58,36],[36,42],[64,42],[46,40],[54,40]].map(([x,y])=>`<path d="M${x-2.4} ${y}A2.4 2.4 0 0 1 ${x+2.4} ${y}" stroke="#2a5a0a" stroke-width=".7" fill="none"/>`).join('')}
  <path d="M46 33L50 25L54 33Z" fill="url(#${p}N)" ${saO('#3a2a14',.5)}/>
  ${saMir(`<path d="M29 44L48 47L46.5 51.5L31 50Z" fill="#1a3006"/>`+saEye(p,39,52,4.4,3,14,'s'))}
  <path d="M35 60Q50 55 65 60Q63 71 50 80Q37 71 35 60Z" fill="url(#${p}N)" ${saO('#3a2a14',.9)}/><path d="M50 61V79" stroke="#6a5430" stroke-width=".6"/>
  <ellipse cx="46" cy="63" rx="1.2" ry=".8" fill="#2a1a06"/><ellipse cx="54" cy="63" rx="1.2" ry=".8" fill="#2a1a06"/>
  ${saMir(`<path d="M36 64Q40 72 47 76" stroke="#1a3006" stroke-width="1.2" fill="none"/>`)}`+saEnd(p)}],

 /* 8 */ ['فارس اليقطين',p=>{const pk='M50 30C70 28 80 40 80 54C80 70 68 80 50 80C32 80 20 70 20 54C20 40 30 28 50 30Z';
  return saDefs(p,{bg:['#6a3aa0','#22103e','#06020e'],sk:['#ffc85a','#f07a10','#7a2a04'],eye:['#fff6a0','#ff7a00'],glow:'#ffb02a'})+
  `<circle cx="50" cy="42" r="32" fill="#f6eccf" opacity=".92"/><circle cx="38" cy="30" r="4" fill="#d8ccae" opacity=".5"/><circle cx="66" cy="56" r="5" fill="#d8ccae" opacity=".4"/>
  ${[[14,16,1],[84,12,.8],[88,34,.7]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-3 -3 -7 -1Q-5 0 -5 2Q-2 0 0 2Q2 0 5 2Q5 0 7 -1Q3 -3 0 0Z" fill="#0a0414"/>`).join('')}
  <path d="M12 100C12 72 18 44 30 32C36 25 44 22 50 22C56 22 64 25 70 32C82 44 88 72 88 100Z" fill="#170c26" ${saO('#000',.8)}/>
  ${saMir(`<path d="M2 100C2 86 10 78 24 76C34 75 39 82 39 90L37 100Z" fill="url(#${p}T)" ${saO('#0a0a12',.8)}/><path d="M5 92C9 85 18 82 28 83" stroke="#fff" stroke-width="1" opacity=".3" fill="none"/>${[[12,86],[22,82],[32,84]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="url(#${p}A)"/>`).join('')}`)}
  <path d="M38 76L62 76L61 100L39 100Z" fill="#3a3448"/>${[80,85,90,95].map(y=>`<path d="M39 ${y}H61" stroke="#5a5468" stroke-width=".8" stroke-dasharray="1.2 .8"/>`).join('')}
  <ellipse cx="50" cy="56" rx="36" ry="30" fill="url(#${p}W)" opacity=".45"/>
  <path d="${pk}" fill="url(#${p}K)" ${saO('#5a1e02',1)}/>
  ${['M50 30C40 40 40 70 50 80','M50 30C60 40 60 70 50 80','M38 31C26 42 26 70 38 79','M62 31C74 42 74 70 62 79'].map(d=>`<path d="${d}" stroke="#b04a08" stroke-width="1.1" fill="none" opacity=".8"/>`).join('')}${saSh(p,pk)}
  <path d="M47 31C46 24 48 18 54 14C55.5 18 53 24 54 31Z" fill="#4a6a1a" ${saO('#1a2a04',.7)}/><path d="M54 18C60 14 64 18 60 22" stroke="#4a6a1a" stroke-width="1.2" fill="none"/>
  ${saMir(`<path d="M31 47L44 42L42 53Z" fill="url(#${p}G)" ${saO('#5a1e02',.7)}/>`)}
  <path d="M47.5 56L50 51L52.5 56Z" fill="url(#${p}G)"/>
  <path d="M29 60L35 63L37 58.5L43 63.5L47 58.5L50 63L53 58.5L57 63.5L63 58.5L65 63L71 60Q63 75 50 75Q37 75 29 60Z" fill="url(#${p}G)" ${saO('#5a1e02',.7)}/>`+saEnd(p)}],

 /* 9 */ ['الكونت مصاص الدماء',p=>{const head='M50 24C63 24 69 34 68 48C67 60 60 70 50 74C40 70 33 60 32 48C31 34 37 24 50 24Z';
  return saDefs(p,{bg:['#e0404a','#5a0610','#120004'],sk:['#f6f0f6','#cac2d6','#5a5070'],eye:['#ff4a4a','#8a0000'],cl:['#e0283a','#8a0a18','#2a0208']})+
  `<circle cx="50" cy="38" r="30" fill="#ff7a6a" opacity=".45"/>
  ${[[16,18,1],[82,14,.9],[86,40,.7],[12,44,.7]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0Q-3 -3 -7 -1Q-5 0 -5 2Q-2 0 0 2Q2 0 5 2Q5 0 7 -1Q3 -3 0 0Z" fill="#1a0006"/>`).join('')}
  <path d="M0 84L8 84L8 70L12 62L16 70L16 84L84 84L84 66L88 56L92 66L92 84L100 84V100H0Z" fill="#1a0006"/>
  ${saMir(`<path d="M44 78C34 70 22 56 10 28C22 36 31 42 37 46C39 58 41 68 46 78Z" fill="url(#${p}C)" ${saO('#14040a',1)}/>`)}
  ${saShoulders(p,'#0e0a12',76)}
  <path d="M42 77L50 97L58 77Z" fill="#f4f0f4" ${saO('#8a8494',.5)}/><path d="M45 80Q50 84 55 80M46 85Q50 88 54 85" stroke="#b8b0c0" stroke-width=".7" fill="none"/><circle cx="50" cy="82" r="2.6" fill="#c8102a" ${saO('#ffd86a',.7)}/>
  <path d="M43 62L57 62L58 80L42 80Z" fill="url(#${p}M)"/>
  ${saMir(`<path d="M33.5 44L21 32L32 57Z" fill="url(#${p}K)" ${saO('#3a3048',.7)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#2a2034',.9)}/>${saSh(p,head)}
  ${saMir(`<ellipse cx="38" cy="58" rx="4" ry="6" fill="#5a4a70" opacity=".18"/>`)}
  <path d="M32 46C30 30 38 20 50 20C62 20 70 30 68 46C66 37 62 31 56 31L50 41L44 31C38 31 34 37 32 46Z" fill="#120c18" ${saO('#000',.6)}/><path d="M38 26Q46 22 54 23" stroke="#5a4a7a" stroke-width="1" fill="none"/>
  ${saMir(`<path d="M36 42L47 45.5" stroke="#120c18" stroke-width="1.8" stroke-linecap="round"/>`+saEye(p,41,48.5,3.8,2.2,8,'s'))}
  <path d="M50 49L48.5 57Q50 58.5 51.5 57" stroke="#8a8098" stroke-width=".8" fill="none"/>
  <path d="M42 62.5Q50 65.5 58 62.5" stroke="#6a0a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  ${saMir(`<path d="M44.2 63L45.3 68L46.6 63.6Z" fill="#fff" ${saO('#8a8098',.3)}/>`)}`+saEnd(p)}],

 /* 10 */ ['سلطعون الساموراي',p=>{const body='M10 76C10 56 28 44 50 44C72 44 90 56 90 76C90 88 72 97 50 97C28 97 10 88 10 76Z',claw='M6 38C1 24 7 10 18 10C27 10 29 19 24 25L15.5 22.5L22.5 31C20 37.5 12 41 6 38Z';
  return saDefs(p,{bg:['#3ac0d8','#0a4a6a','#021422'],sk:['#ffa878','#e0401a','#6a0e04'],eye:['#fff3a0','#d08a00']})+
  `${[[14,12,3],[22,24,1.6],[84,10,2.4],[90,26,1.4],[78,34,1]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e0faff" stroke-width=".6" opacity=".55"/>`).join('')}
  <path d="M0 92Q50 84 100 92V100H0Z" fill="#e8c890" opacity=".5"/>
  ${saMir(`<path d="M4 100Q2 86 8 72Q10 84 8 100" fill="#2a8a4a"/>`+[0,1,2].map(i=>`<path d="${saTp([22,82+i*4,14,84+i*5,8,88+i*5,2,96+i*2],3.4,1.4,8)}" fill="url(#${p}M)" ${saO('#4a0a02',.5)}/>`).join(''))}
  ${saMir(`<path d="${saTp([24,66,21,58,20,52,20,44],6,4.4,8)}" fill="url(#${p}M)" ${saO('#4a0a02',.7)}/><g transform="translate(5 9)"><path d="${claw}" fill="url(#${p}K)" ${saO('#4a0a02',.8)}/><path d="M9 20Q12 14 18 14" stroke="#fff" stroke-width="1.2" opacity=".4" fill="none"/></g>`)}
  <path d="${body}" fill="url(#${p}K)" ${saO('#4a0a02',1)}/>${saSh(p,body)}
  ${saSt([[20,74,1.4],[26,84,1.2],[80,74,1.4],[74,84,1.2],[34,90,1],[66,90,1]],'#8a1a06',.7)}
  <g transform="translate(50 52) scale(.86) translate(-50 -50)"><path d="M24 52L30 44L70 44L76 52L72 57L28 57Z" fill="#1c1c2c" ${saO('#000',.7)}/>${[48,52].map(y=>`<path d="M27 ${y+2}H73" stroke="#c8202a" stroke-width=".9"/>`).join('')}
  <path d="M30 46C30 31 40 25 50 25C60 25 70 31 70 46Z" fill="#22223a" ${saO('#000',.8)}/><path d="M36 34Q44 28 52 28" stroke="#fff" stroke-width="1.2" opacity=".25" fill="none"/>
  <path d="M29 46H71" stroke="url(#${p}A)" stroke-width="2.2"/>
  <path d="M34 22C38 9 46 6 50 16C54 6 62 9 66 22C60 14 54 14 50 22C46 14 40 14 34 22Z" fill="url(#${p}A)" ${saO('#6a3e04',.6)}/><circle cx="50" cy="26" r="2.4" fill="url(#${p}A)" ${saO('#6a3e04',.5)}/></g>
  ${saMir(`<path d="M40 64V58" stroke="#a82a0e" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="61.5" r="4.4" fill="#2a0a04"/>`+saEye(p,40,61.5,3.8,3.8,0,'h')+`<path d="M33 57.5Q40 55 46.5 59.5" stroke="#6a0e04" stroke-width="1.6" fill="none"/>`)}
  <path d="M36 73Q43 68.5 50 72.5Q57 68.5 64 73Q58 76.5 50 75Q42 76.5 36 73Z" fill="#3a0802"/>
  <path d="M44 80Q50 78 56 80" stroke="#6a0e04" stroke-width="1" fill="none"/>`+saEnd(p)}],

 /* 11 */ ['الفرعون المومياء',p=>{const head='M50 26C63 26 70 36 69 50C68 62 61 72 50 74C39 72 32 62 31 50C30 36 37 26 50 26Z';
  return saDefs(p,{bg:['#d89a34','#5a3008','#140802'],sk:['#f8eed4','#cbb88a','#5e4c2c'],eye:['#8aff9a','#0a8a3a'],glow:'#ffcf6a'})+
  `${[[12,18],[82,22],[14,58],[86,60]].map(([x,y],i)=>`<g transform="translate(${x} ${y})" stroke="#2a1404" stroke-width="1.2" fill="none" opacity=".35">${['<path d="M0 -6a3 3.4 0 1 0 0.1 0M0 1V9M-4 3H4"/>','<path d="M-5 0Q0 -5 5 0Q0 4 -5 0M0 -1.5a1.5 1.5 0 1 0 .1 0M0 2L-1 7"/>','<path d="M-4 -6V6M0 -6V6M4 -6V6M-6 6H6"/>','<path d="M-5 4Q-5 -4 0 -6Q5 -4 5 4M-5 4H5"/>'][i]}</g>`).join('')}
  <ellipse cx="50" cy="44" rx="34" ry="32" fill="url(#${p}W)" opacity=".4"/>
  ${saShoulders(p,`url(#${p}M)`,76)}
  <clipPath id="${p}s"><path d="M2 100C4 86 22 76 50 76C78 76 96 86 98 100Z"/></clipPath><g clip-path="url(#${p}s)">${[...Array(9)].map((_,i)=>`<path d="M0 ${70+i*4}L100 ${80+i*4}" stroke="#8a7a54" stroke-width=".7"/>`).join('')}</g>
  <path d="M42 62L58 62L60 80L40 80Z" fill="url(#${p}M)"/><path d="M41 68L59 66M41 74L59 72" stroke="#8a7a54" stroke-width=".6"/>
  <path d="M10 100L32 84L40 86L22 100Z" fill="url(#${p}K)" ${saO('#5e4c2c',.6)}/><path d="M90 100L68 84L60 86L78 100Z" fill="url(#${p}K)" ${saO('#5e4c2c',.6)}/>
  <path d="M40 100L30 72Q28 64 34 64Q38 64 37 68" stroke="#1e3ea8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 100L30 72Q28 64 34 64Q38 64 37 68" stroke="url(#${p}A)" stroke-width="3" fill="none" stroke-dasharray="2 2"/>
  <path d="M60 100L70 74" stroke="url(#${p}A)" stroke-width="2.6" stroke-linecap="round"/>${[0,1,2].map(i=>`<path d="M70 74Q${74+i*3} ${78+i} ${75+i*4} ${86+i*2}" stroke="#1e3ea8" stroke-width="1.6" fill="none"/>`).join('')}
  <path d="${head}" fill="url(#${p}K)" ${saO('#3a2c14',.9)}/>
  <clipPath id="${p}h"><path d="${head}"/></clipPath><g clip-path="url(#${p}h)">${[...Array(12)].map((_,i)=>`<path d="M20 ${30+i*4.2}L80 ${27+i*4.2+(i%2?3:0)}" stroke="#8a7a54" stroke-width=".7"/>`).join('')}</g>${saSh(p,head)}
  <path d="M33 44Q50 40 67 44L67 52Q50 48 33 52Z" fill="#140a04"/>
  ${saMir(saEye(p,42,47.6,3.4,1.9,0,'n'))}
  <path d="M44 63Q50 61.5 56 63" stroke="#2a1c0a" stroke-width="1.4" fill="none"/>
  <path d="M46 71L54 71L55 87Q50 89 45 87Z" fill="url(#${p}A)" ${saO('#5a3006',.6)}/>${[75,79,83].map(y=>`<path d="M45.5 ${y}H54.5" stroke="#1e3ea8" stroke-width="1.2"/>`).join('')}
  
  <path d="M31.5 37C29 23 36 8 50 6C64 8 71 23 68.5 37Q50 31 31.5 37Z" fill="#1e3ea8" ${saO('#0a1a5a',.9)}/>
  ${[[40,16],[46,14],[54,14],[60,16],[37,23],[43,21],[50,20],[57,21],[63,23],[37,30],[44,28],[56,28],[63,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="url(#${p}A)"/>`).join('')}
  <path d="M38 12Q46 8 54 9" stroke="#fff" stroke-width="1.2" opacity=".25" fill="none"/>
  <path d="M31.5 37Q50 31 68.5 37" stroke="url(#${p}A)" stroke-width="2" fill="none"/>
  <path d="M48 35C45 29 46.5 24 50 21C53.5 24 55 29 52 35Z" fill="url(#${p}A)" ${saO('#5a3006',.6)}/><circle cx="50" cy="25" r="1" fill="#c8202a"/>`+saEnd(p)}],
];
function baDotsMa(pts,c){return pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".55"/>`).join('')}
/* بنضيف أفاتارات الصناديق الجديدة لنفس قائمة صناديق الفوز */
/* ===== أفاتارات المواسم الجديدة (من s:11 لـ s:23) — كلهم ذكور ومفيش فكرة متكررة ===== */
const saBat=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s||1})" d="M0 0Q-3 -3 -7 -1Q-5 0 -5 2Q-2 0 0 2Q2 0 5 2Q5 0 7 -1Q3 -3 0 0Z" fill="#0a0614"/>`;
const MYS2=[
 /* 11 */ ['الجارجويل',p=>{const head='M50 26C66 26 74 36 73 50C72 62 64 72 50 74C36 72 28 62 27 50C26 36 34 26 50 26Z',
  wing=`<path d="M36 62C24 46 12 34 2 10C9 20 13 23 17 23C15 29 18 33 23 33C21 39 25 43 29 43C29 49 33 53 37 55Z" fill="url(#${p}M)" ${saO('#1a1e26',.9)}/><path d="M36 60L17 23M33 56L23 33M34 57L29 43" stroke="#2a2e38" stroke-width=".9" fill="none"/>`;
  return saDefs(p,{bg:['#7a8aac','#2a3450','#080c18'],sk:['#d4d8e0','#7e8494','#262a34'],eye:['#ffb02a','#c83a00']})+
  `<circle cx="76" cy="20" r="11" fill="#eef0f6" opacity=".8"/>
  <path d="M0 100V72L6 72L6 58L9 52L12 58L12 72L20 72L20 64L24 56L28 64L28 76H72V64L76 56L80 64L80 72L88 72L88 58L91 52L94 58L94 72L100 72V100Z" fill="#141a2a"/>
  ${saMir(wing)}
  ${saShoulders(p,`url(#${p}M)`,74)}${saSt([[22,86,1.6],[30,92,1.2],[74,88,1.4],[66,94,1.1]],'#4a6a3a',.7)}
  <path d="M40 64L60 64L62 80L38 80Z" fill="url(#${p}M)"/>
  ${saMir(`<path d="M28.5 44L9 33L26 57Z" fill="url(#${p}K)" ${saO('#262a34',.8)}/><path d="${saTp([38,29,33,19,26,14,21,21],5.5,1.2)}" fill="url(#${p}M)" ${saO('#262a34',.7)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#262a34',1)}/>${saSh(p,head)}
  ${saMir(`<path d="M29 44L48 48.5L46.5 52.5L31 50.5Z" fill="#3a3e4a"/>`+saEye(p,39,51.5,4,2.6,12,'s'))}
  <path d="M45.5 55Q50 53 54.5 55L53.5 61Q50 63 46.5 61Z" fill="#5a606e"/><circle cx="48" cy="59.5" r=".9" fill="#1a1e26"/><circle cx="52" cy="59.5" r=".9" fill="#1a1e26"/>
  <path d="M34 64Q50 71 66 64Q62 73 50 75Q38 73 34 64Z" fill="#14161c"/>${[[38,66,1],[44,68,1],[56,68,-1],[62,66,-1]].map(([x,y])=>`<path d="M${x-1.6} ${y-.6}L${x} ${y+3.6}L${x+1.6} ${y-.6}Z" fill="#f4f0e8"/>`).join('')}
  <path d="M58 30L56 36L59.5 40L57 45M40 68L37 73M64 56L67 60" stroke="#3a3e4a" stroke-width=".7" fill="none"/>
  ${saSt([[36,32,2.2],[63,36,1.6],[70,48,1.4]],'#5a7a3a',.65)}`+saEnd(p)}],

 /* 12 */ ['ملك الهياكل',p=>{const cr='M50 22C66 22 74 34 72 50C71 58 66 62 64 66L36 66C34 62 29 58 28 50C26 34 34 22 50 22Z';
  return saDefs(p,{bg:['#6a46a0','#221236','#06030c'],sk:['#fffbee','#ddd2b6','#6a5c42'],eye:['#8aff9a','#0a8a3a'],glow:'#7aff9a',cl:['#7a2ab0','#3e0e6a','#14031f']})+
  `<ellipse cx="50" cy="48" rx="34" ry="36" fill="url(#${p}W)" opacity=".35"/>${saSt([[12,16],[88,14],[8,44,.6],[92,40,.7],[20,30,.5]],'#c8ffd0',.7)}
  ${saShoulders(p,`url(#${p}C)`,76)}
  <path d="M8 100C10 86 26 78 40 78L44 86L36 100ZM92 100C90 86 74 78 60 78L56 86L64 100Z" fill="#f6f2ec" ${saO('#8a8478',.5)}/>${saSt([[18,88,1.1],[26,84,1],[22,95,1],[82,88,1.1],[74,84,1],[78,95,1]],'#1a1a1a',1)}
  <circle cx="50" cy="88" r="4.4" fill="url(#${p}A)" ${saO('#6a3e04',.6)}/><circle cx="50" cy="88" r="2" fill="#2aff8a"/>
  ${[66,71,76].map(y=>`<rect x="45" y="${y}" width="10" height="4" rx="1.6" fill="url(#${p}K)" ${saO('#6a5c42',.5)}/>`).join('')}
  <path d="M38 64L62 64L60.5 76Q50 80 39.5 76Z" fill="url(#${p}K)" ${saO('#4a3e2a',.9)}/>
  ${[...Array(7)].map((_,i)=>`<rect x="${41.2+i*2.6}" y="64.6" width="2.2" height="4.6" rx=".6" fill="#fffbea" stroke="#6a5c42" stroke-width=".35"/>`).join('')}
  <path d="${cr}" fill="url(#${p}K)" ${saO('#4a3e2a',1)}/>${saSh(p,cr)}
  ${[...Array(7)].map((_,i)=>`<rect x="${41.2+i*2.6}" y="61.6" width="2.2" height="4.4" rx=".6" fill="#fffbea" stroke="#6a5c42" stroke-width=".35"/>`).join('')}
  ${saMir(`<path d="M34 42C38 37.5 47 39 47 46C46.5 52 40 53.5 36 50.5C33 48 32.5 44.5 34 42Z" fill="#060806"/>`+saEye(p,40.8,46.2,2.1,2.1,0,'n'))}
  <path d="M50 52C47.6 54 47 57.5 48.8 59.6L50 58.4L51.2 59.6C53 57.5 52.4 54 50 52Z" fill="#0a0806"/>
  <path d="M60 28L62 34L58.5 38M38 30L36 35" stroke="#6a5c42" stroke-width=".7" fill="none"/>
  <path d="M30 31L32 13L39 22L44.5 8L50 19L55.5 8L61 22L68 13L70 31Q50 26 30 31Z" fill="url(#${p}A)" ${saO('#6a3e04',.8)}/>
  <path d="M30.5 31Q50 26 69.5 31" stroke="#6a3e04" stroke-width="2.4" fill="none"/><circle cx="50" cy="24" r="2.6" fill="#2aff8a" ${saO('#0a5a2a',.5)}/><circle cx="39.5" cy="26" r="1.7" fill="#e0283a"/><circle cx="60.5" cy="26" r="1.7" fill="#e0283a"/>
  ${saSt([[32,13,1.2],[44.5,8,1.2],[55.5,8,1.2],[68,13,1.2]],'#fff6c8',1)}`+saEnd(p)}],

 /* 13 */ ['قرصان الأشباح',p=>{const head='M50 30C62 30 69 38 68 50C67 60 61 68 50 70C39 68 33 60 32 50C31 38 38 30 50 30Z';
  return saDefs(p,{bg:['#36a890','#0c3e3e','#020e10'],sk:['#e8fff8','#7ae0c8','#0e4a42'],eye:['#f0fff8','#2affc0'],glow:'#6affd8',cl:['#2a3a4a','#141e2a','#05080e']})+
  `<path d="M70 0V70M70 10Q90 18 96 34Q84 30 70 34M70 40Q86 46 92 58Q82 56 70 58" stroke="#062420" stroke-width="2" fill="#0a2e2a" opacity=".85"/>
  <path d="M0 88Q20 82 40 88T80 86T100 88V100H0Z" fill="#bff8ea" opacity=".16"/>
  <ellipse cx="50" cy="52" rx="30" ry="34" fill="url(#${p}W)" opacity=".3"/>
  ${saShoulders(p,`url(#${p}C)`,76)}
  <path d="M40 76L50 100L60 76" stroke="url(#${p}A)" stroke-width="2" fill="none"/>${[84,90,96].map(y=>`<circle cx="${50+(y-76)*.42}" cy="${y}" r="1.2" fill="url(#${p}A)"/><circle cx="${50-(y-76)*.42}" cy="${y}" r="1.2" fill="url(#${p}A)"/>`).join('')}
  ${saMir(`<path d="M8 86Q14 76 28 78L30 84Q18 82 10 90Z" fill="url(#${p}A)" ${saO('#6a3e04',.5)}/>${[0,1,2,3].map(i=>`<path d="M${11+i*4.6} ${87-i*1.6}v5" stroke="url(#${p}A)" stroke-width="1.2"/>`).join('')}`)}
  <path d="M43 62L57 62L58 80L42 80Z" fill="url(#${p}M)" opacity=".9"/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#0a3a34',.9)}/>${saSh(p,head)}
  <path d="M34 56C34 70 40 82 46 92C48 96 52 96 54 92C60 82 66 70 66 56C60 64 54 66 50 66C46 66 40 64 34 56Z" fill="#c8fff0" opacity=".9" ${saO('#5ac8b0',.6)}/>
  ${[[40,70,36,90],[46,72,44,96],[54,72,56,96],[60,70,64,90]].map(([a,b,c,d])=>`<path d="M${a} ${b}Q${a-3} ${(b+d)/2} ${c} ${d}" stroke="#7ad8c4" stroke-width=".8" fill="none"/>`).join('')}
  <path d="M44 92Q40 98 34 99M56 92Q60 98 66 99" stroke="#c8fff0" stroke-width="1.4" fill="none" opacity=".6" stroke-linecap="round"/>
  <path d="M41 60Q50 57 59 60Q55 63 50 62Q45 63 41 60Z" fill="#9af0dc"/>
  ${saEye(p,58.5,47.5,3.6,2.4,-8,'n')}<path d="M54 42.5L63 44" stroke="#0a3a34" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M35 38L66 56" stroke="#08100e" stroke-width="1.4"/><ellipse cx="41.5" cy="47.5" rx="5.6" ry="4.6" fill="#08100e"/><path d="M38.5 45.5Q41.5 44 44.5 45.5" stroke="#2a3a38" stroke-width=".7" fill="none"/>
  <path d="M34 34C36 18 64 18 66 34Z" fill="#101418" ${saO('#000',.8)}/>
  <path d="M14 36Q50 12 86 36Q76 31 68 35Q50 27 32 35Q24 31 14 36Z" fill="#161c22" ${saO('#000',.8)}/><path d="M14 36Q50 12 86 36" stroke="url(#${p}A)" stroke-width="1.6" fill="none"/>
  <g transform="translate(50 26)"><circle r="3.4" fill="#f4f0e8"/><circle cx="-1.2" cy="-.4" r=".9" fill="#101418"/><circle cx="1.2" cy="-.4" r=".9" fill="#101418"/><path d="M-4.5 3.5L4.5 6.5M4.5 3.5L-4.5 6.5" stroke="#f4f0e8" stroke-width="1.2"/></g>`+saEnd(p)}],

 /* 14 */ ['روح العاصفة',p=>{const cl=(pts,f)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('');
  const head=[[50,40,17],[36,44,12],[64,44,12],[40,30,11],[60,30,11],[50,24,11],[34,56,11],[66,56,11],[50,58,16],[42,66,10],[58,66,10]],
   body=[[14,92,14],[30,84,14],[50,82,15],[70,84,14],[86,92,14],[6,100,10],[94,100,10],[50,96,14],[38,74,9],[62,74,9]];
  return saDefs(p,{bg:['#6a7aaa','#222c4e','#060a18'],sk:['#eef2fa','#9aa6c0','#3a4460'],eye:['#f4fcff','#3ac8ff'],glow:'#8ad8ff'})+
  `${[[10,8,18,30,12,30,22,52],[84,4,78,24,86,24,76,48]].map(([a,b,c,d,e,f,g,h])=>`<path d="M${a} ${b}L${c} ${d}L${e} ${f}L${g} ${h}" stroke="#bfeaff" stroke-width="1.6" fill="none" opacity=".7"/>`).join('')}
  <ellipse cx="50" cy="50" rx="36" ry="38" fill="url(#${p}W)" opacity=".35"/>
  <g>${cl(body,'#3a4460')}</g><g transform="translate(0 -1.6)">${cl(body,`url(#${p}K)`)}</g>
  <g>${cl(head,'#3a4460')}</g><g transform="translate(0 -1.4)">${cl(head,`url(#${p}K)`)}</g>
  ${saSh(p,'M22 40C22 18 78 18 78 40C78 66 64 76 50 76C36 76 22 66 22 40Z')}
  <path d="M22 88L30 80L28 86L36 80M78 88L70 80L72 86L64 80" stroke="#ffe66a" stroke-width="1.4" fill="none"/>
  <path d="M33 41L47 45.5L45.5 49.5L34 46.5ZM67 41L53 45.5L54.5 49.5L66 46.5Z" fill="#2a3450"/>
  ${saMir(saEye(p,40.5,50,4.4,2.8,10,'n'))}
  <path d="M38 60Q50 56 62 60Q60 70 50 72Q40 70 38 60Z" fill="#141c34"/><path d="M42 61L47 66L45 62L52 68L50 63L57 66L58 61" stroke="#fff6a0" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
  <path d="M60 14L56 24L61 24L54 38" stroke="#fff6a0" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M60 14L56 24L61 24L54 38" stroke="#fff" stroke-width=".8" fill="none"/>`+saEnd(p)}],

 /* 15 */ ['عملاق الحمم',p=>{const head='M50 18L64 22L74 34L76 50L70 66L60 76L40 76L30 66L24 50L26 34L36 22Z';
  const crack=d=>`<path d="${d}" stroke="#ff7a1a" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#ffe46a" stroke-width=".9" fill="none" stroke-linejoin="round"/>`;
  return saDefs(p,{bg:['#ffa04a','#9a2206','#1a0402'],sk:['#6e5e56','#2e2420','#0a0604'],eye:['#fff6a0','#ff6a00'],glow:'#ff7a1a'})+
  `<path d="M0 74L22 44L32 50L40 34L50 28L60 34L68 50L78 44L100 74V100H0Z" fill="#2a0a04" opacity=".85"/><path d="M44 30Q50 14 56 30" fill="#ff8a2a" opacity=".8"/>${saSt([[46,10,1.6],[54,6,1.2],[58,16,1.1],[40,18,1]],'#ffd06a',.9)}
  <ellipse cx="50" cy="56" rx="36" ry="34" fill="url(#${p}W)" opacity=".4"/>
  <path d="M2 100L6 84L16 78L28 74L40 76L50 72L60 76L72 74L84 78L94 84L98 100Z" fill="url(#${p}M)" ${saO('#000',.9)}/>
  ${crack('M10 92L18 86L24 90L32 82M90 92L82 86L76 90L68 82M44 88L50 80L56 88')}
  <path d="${head}" fill="url(#${p}K)" ${saO('#000',1)}/>${saSh(p,head)}
  ${saMir(`<path d="M36 22L32 8L42 20Z" fill="url(#${p}M)" ${saO('#000',.7)}/><path d="M28 32L18 24L27 38Z" fill="url(#${p}M)" ${saO('#000',.7)}/>`)}<path d="M46 19L50 6L54 19Z" fill="url(#${p}M)" ${saO('#000',.7)}/>
  ${crack('M50 20L48 30L53 36L49 42M30 40L36 46L33 52M70 40L64 46L67 52M40 70L44 64M60 70L56 64')}
  <path d="M29 42L47 46L46 50.5L31 48Z M71 42L53 46L54 50.5L69 48Z" fill="#120a06"/>
  ${saMir(saEye(p,39.5,51,4.2,2.6,10,'n'))}
  <path d="M37 60L44 58L50 61L56 58L63 60L60 70L50 73L40 70Z" fill="url(#${p}G)" ${saO('#000',.8)}/><path d="M40 61L42 65L45 60.5L48 65L50 61.5L52 65L55 60.5L58 65L60 61" stroke="#3a1a0a" stroke-width="1" fill="none"/>`+saEnd(p)}],

 /* 16 */ ['ساحر الحروف',p=>{const head='M50 34C61 34 67 42 66 52C65 60 59 66 50 67C41 66 35 60 34 52C33 42 39 34 50 34Z';
  return saDefs(p,{bg:['#5a4ac0','#1c1258','#05031a'],sk:['#f8d4b0','#d09a70','#6a3a1e'],eye:['#bff0ff','#2a8aff'],glow:'#8ab8ff',cl:['#3a5ad8','#1a2a8a','#080e3a']})+
  `${saSt([[10,12],[22,6,.6],[86,8],[92,26,.7],[8,36,.6],[16,60,.6],[90,58,.6]],'#fff4c0')}
  ${[['أ',14,28,10,-15],['ب',84,40,9,12],['ج',20,72,8,8],['د',80,74,8,-10]].map(([c,x,y,s,r])=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="#ffd86a" opacity=".85" text-anchor="middle" transform="rotate(${r} ${x} ${y})">${c}</text>`).join('')}
  <path d="M84 100L90 44" stroke="#6a3e1e" stroke-width="3.2" stroke-linecap="round"/><circle cx="90.5" cy="40" r="6" fill="url(#${p}W)"/><circle cx="90.5" cy="40" r="3.6" fill="#bff0ff" ${saO('#2a8aff',.8)}/>
  ${saShoulders(p,`url(#${p}C)`,76)}${saSt([[18,90,1.2],[28,84,1],[72,86,1.2],[80,94,1],[62,94,1]],'#ffd86a',.9)}
  <path d="M30 80L36 74L50 84L64 74L70 80L50 92Z" fill="#14206a" ${saO('#ffd86a',.6)}/>
  <path d="M43 62L57 62L58 80L42 80Z" fill="url(#${p}M)"/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#5a2e14',.8)}/>${saSh(p,head)}
  <path d="M35 58C36 72 42 88 50 99C58 88 64 72 65 58C60 64 54 66 50 66C46 66 40 64 35 58Z" fill="#f4f4f6" ${saO('#a0a0aa',.6)}/>${[[42,70,44,86],[50,68,50,94],[58,70,56,86]].map(([a,b,c,d])=>`<path d="M${a} ${b}Q${a-2} ${(b+d)/2} ${c} ${d}" stroke="#c8c8d2" stroke-width=".7" fill="none"/>`).join('')}
  <path d="M40 58Q50 54 60 58Q56 62 50 61Q44 62 40 58Z" fill="#fafafc" ${saO('#a0a0aa',.5)}/>
  ${saMir(`<path d="M36 44Q41 39.5 47.5 43.5Q41 42 36.5 46.5Z" fill="#fafafc" ${saO('#a0a0aa',.5)}/>`+saEye(p,41.5,48.5,3,1.9,6,'r'))}
  <path d="M48.5 49L47.5 55Q50 56.5 52.5 55" stroke="#9a5a34" stroke-width=".9" fill="none"/>
  <path d="M26 40Q50 30 74 40Q66 44 50 42Q34 44 26 40Z" fill="#1a2a8a" ${saO('#080e3a',.8)}/>
  <path d="M33 39C36 26 42 12 52 2C54 10 60 16 66 18C58 22 62 30 67 39Q50 33 33 39Z" fill="url(#${p}C)" ${saO('#080e3a',.8)}/>
  <path d="M33.5 38Q50 32.5 66.5 38" stroke="#ffd86a" stroke-width="2" fill="none"/>
  <path d="M51 22a4.4 4.4 0 1 0 3.4 6.6a3.4 3.4 0 1 1 -3.4 -6.6Z" fill="#ffd86a"/>${saSt([[44,30,.9],[60,28,.8],[48,14,.8]],'#ffd86a',1)}`+saEnd(p)}],

 /* 17 */ ['الفايكنج',p=>{const head='M50 32C62 32 68 40 67 52C66 60 60 66 50 68C40 66 34 60 33 52C32 40 38 32 50 32Z';
  return saDefs(p,{bg:['#9abcd8','#2e5070','#0a1622'],sk:['#f8cca4','#c8855a','#5a2e14'],eye:['#c8f4ff','#1a7aa8'],cl:['#a8784a','#6a4422','#24140a']})+
  `<path d="M0 70L16 44L26 54L40 36L54 52L66 40L82 56L100 42V100H0Z" fill="#3a5a78" opacity=".7"/><path d="M16 44L20 50L24 48L26 54M40 36L44 44L48 42L54 52M66 40L70 46L74 45L82 56" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>
  <g transform="rotate(-24 22 60)"><rect x="20.4" y="30" width="3.2" height="70" rx="1.4" fill="#6a3e1e"/><path d="M22 32C12 30 8 40 10 50C14 46 18 44 22 44Z" fill="url(#${p}T)" ${saO('#1a1e28',.7)}/></g>
  <path d="M2 100L4 84L10 86L14 76L20 80L26 72L34 76L42 70L50 74L58 70L66 76L74 72L80 80L86 76L90 86L96 84L98 100Z" fill="url(#${p}C)"/>
  <path d="M30 100C32 88 40 80 50 80C60 80 68 88 70 100Z" fill="#5a6070"/>${[84,88,92,96].map(y=>`<path d="M34 ${y}H66" stroke="#3a3e4a" stroke-width=".8" stroke-dasharray="1.4 .8"/>`).join('')}
  <path d="M43 62L57 62L58 80L42 80Z" fill="url(#${p}M)"/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#5a2e14',.8)}/>${saSh(p,head)}
  ${saMir(`<path d="M41 62C38 72 38 84 40 96L46 96C44 84 44 72 45 64Z" fill="#c8501a" ${saO('#6a2a0a',.6)}/>${[72,80,88].map(y=>`<rect x="${39.6+(y-72)*.02}" y="${y}" width="6" height="2.4" rx="1" fill="url(#${p}A)"/>`).join('')}`)}
  <path d="M36 56C38 66 44 70 50 70C56 70 62 66 64 56C60 62 56 63 50 63C44 63 40 62 36 56Z" fill="#d0601e"/>
  <path d="M39 60Q44 56 50 58.5Q56 56 61 60Q56 62.5 50 61Q44 62.5 39 60Z" fill="#b84a14"/>
  ${saMir(`<path d="M37 45.5L47 47" stroke="#8a3a10" stroke-width="2" stroke-linecap="round"/>`+saEye(p,42,50,3,1.9,4,'r')+`<path d="M39 53.5L43 56" stroke="#2a4ab0" stroke-width="1.2" opacity=".7"/>`)}
  <path d="M33 44C32 28 40 22 50 22C60 22 68 28 67 44Q50 38 33 44Z" fill="url(#${p}T)" ${saO('#14161e',.9)}/><path d="M33 44Q50 38 67 44" stroke="#8a6a3a" stroke-width="3" fill="none"/>${saSt([[38,42.6,.9],[44,41,.9],[50,40.6,.9],[56,41,.9],[62,42.6,.9]],'#d8c08a',1)}
  <path d="M48.5 40L51.5 40L51 54L49 54Z" fill="url(#${p}T)" ${saO('#14161e',.6)}/>
  ${saMir(`<path d="${saTp([35,34,26,30,18,22,20,8],6,1.2)}" fill="url(#${p}N)" ${saO('#5a4428',.7)}/>`)}`+saEnd(p)}],

 /* 18 */ ['الدب المدرّع',p=>{const head='M50 28C66 28 76 40 75 54C74 66 64 76 50 77C36 76 26 66 25 54C24 40 34 28 50 28Z';
  return saDefs(p,{bg:['#dceaf6','#56789a','#0e1a2a'],sk:['#d8a478','#86502c','#2a1408'],eye:['#ffd86a','#8a4a04']})+
  `${saSt([[10,10,1],[24,22,.8],[80,12,1.1],[90,30,.9],[14,44,.8],[86,50,.8],[60,6,.8]],'#fff',.9)}
  <path d="M0 80Q30 72 60 78T100 74V100H0Z" fill="#eef4fa" opacity=".7"/>
  ${saShoulders(p,`url(#${p}M)`,74)}
  ${saMir(`<path d="M2 100C2 86 10 76 26 74C36 73 40 80 40 88L38 100Z" fill="url(#${p}T)" ${saO('#14161e',.9)}/><path d="M6 90C10 82 18 79 28 80" stroke="#fff" stroke-width="1" opacity=".35" fill="none"/>${[[12,86],[22,81],[32,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="url(#${p}A)"/>`).join('')}`)}
  <path d="M38 72L62 72L64 82L36 82Z" fill="url(#${p}M)"/>
  ${saMir(`<circle cx="29" cy="33" r="8" fill="url(#${p}K)" ${saO('#2a1408',.8)}/><circle cx="29" cy="33" r="4.2" fill="#5a2e14"/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#2a1408',1)}/>${saSh(p,head)}
  <path d="M33 40C34 26 66 26 67 40Q50 34 33 40Z" fill="url(#${p}T)" ${saO('#14161e',.9)}/><path d="M48 28L50 14L52 28Z" fill="url(#${p}T)" ${saO('#14161e',.7)}/><path d="M33 40Q50 34 67 40" stroke="url(#${p}A)" stroke-width="1.6" fill="none"/>
  ${saMir(`<path d="M25 46L34 44L33 58L25 55Z" fill="url(#${p}T)" ${saO('#14161e',.7)}/>`)}
  <path d="M38 58C38 50 62 50 62 58C62 70 56 74 50 74C44 74 38 70 38 58Z" fill="#e8c49a" ${saO('#5a2e14',.6)}/>
  ${saMir(saEye(p,43.5,47.5,2.6,2,0,'r'))}
  <path d="M45 55Q50 52 55 55Q54 59 50 60Q46 59 45 55Z" fill="#1a0c06"/><ellipse cx="48.5" cy="55" rx="1.4" ry=".7" fill="#fff" opacity=".4"/>
  <path d="M43 65Q50 61 57 65Q54 71 50 71Q46 71 43 65Z" fill="#3a0c06"/><path d="M44.5 65.2L45.6 68L46.8 65M55.5 65.2L54.4 68L53.2 65" fill="#fff"/>
  <path d="M58 32L64 46M60 32L66 44" stroke="#4a1a0a" stroke-width="1" opacity=".7"/>`+saEnd(p)}],

 /* 19 */ ['الخرتيت المحارب',p=>{const head='M50 26C64 26 72 36 72 50C72 62 66 72 58 78L42 78C34 72 28 62 28 50C28 36 36 26 50 26Z';
  return saDefs(p,{bg:['#ffcf80','#b06a2a','#2a1406'],sk:['#c8c4bc','#76726a','#26241f'],eye:['#ffb84a','#8a3a00']})+
  `<circle cx="50" cy="56" r="26" fill="#fff0b0" opacity=".55"/><path d="M0 78L100 78V100H0Z" fill="#5a3010" opacity=".6"/>
  ${[[10,78,8],[90,78,7]].map(([x,y,h])=>`<path d="M${x} ${y}V${y-h*2}M${x-6} ${y-h*2}Q${x} ${y-h*3} ${x+6} ${y-h*2}Z" stroke="#2a1406" stroke-width="1.4" fill="#2a1406"/>`).join('')}
  ${saShoulders(p,`url(#${p}M)`,74)}
  ${saMir(`<path d="M4 100C4 86 12 78 26 76C34 76 38 82 38 90L36 100Z" fill="url(#${p}A)" ${saO('#5a3006',.8)}/>${[[12,88],[22,82],[30,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#5a3006"/>`).join('')}`)}
  ${[...Array(9)].map((_,i)=>`<circle cx="${34+i*4}" cy="${86+Math.sin(Math.PI*i/8)*4}" r="2" fill="${i%2?'#e04a2a':'#f4ecd4'}" ${saO('#3a1a0a',.4)}/>`).join('')}
  <path d="M40 70L60 70L62 82L38 82Z" fill="url(#${p}M)"/>
  ${saMir(`<path d="M31 36L24 22L36 32Z" fill="url(#${p}K)" ${saO('#26241f',.8)}/><path d="M30.5 33L27 26L33 31Z" fill="#c88a7a"/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#26241f',1)}/>${saSh(p,head)}
  ${['M32 40Q40 44 48 40','M52 40Q60 44 68 40','M34 66Q42 70 46 76','M66 66Q58 70 54 76','M36 56Q40 60 44 58','M64 56Q60 60 56 58'].map(d=>`<path d="${d}" stroke="#4a4640" stroke-width=".9" fill="none"/>`).join('')}
  ${saMir(`<path d="M34 46L42 48" stroke="#c8301a" stroke-width="2.2" stroke-linecap="round"/><path d="M33 50L41 52" stroke="#c8301a" stroke-width="2.2" stroke-linecap="round"/>`+saEye(p,40,46,2.4,1.7,8,'r'))}
  <path d="${saTp([50,70,50,62,52,54,57,46],13,1.6)}" fill="url(#${p}N)" ${saO('#5a4428',.8)}/><path d="${saTp([50,54,50,50,51,46,53,42],7,1.2)}" fill="url(#${p}N)" ${saO('#5a4428',.7)}/>
  <ellipse cx="43" cy="71" rx="1.8" ry="1.1" fill="#26241f"/><ellipse cx="57" cy="71" rx="1.8" ry="1.1" fill="#26241f"/>
  <circle cx="50" cy="74" r="3.6" fill="none" stroke="url(#${p}A)" stroke-width="1.6"/>`+saEnd(p)}],

 /* 20 */ ['السايكلوب',p=>{const head='M50 22C68 22 78 34 78 50C78 64 68 76 50 78C32 76 22 64 22 50C22 34 32 22 50 22Z';
  return saDefs(p,{bg:['#9ccbe8','#3a6a8c','#0c1a26'],sk:['#f0b494','#b8664c','#4a1a10'],eye:['#fff','#2a7a3a'],cl:['#a87a4a','#6a4422','#24140a']})+
  `<path d="M0 72L14 56L24 60L34 50L44 60L0 100ZM100 66L86 52L74 58L64 54L56 62L100 100Z" fill="#2a4a5a" opacity=".8"/><path d="M0 88Q30 80 60 86T100 84V100H0Z" fill="#1a3a4a"/>
  <path d="M2 100L4 84L10 86L14 76L20 80L26 72L34 76L42 70L50 74L58 70L66 76L74 72L80 80L86 76L90 86L96 84L98 100Z" fill="url(#${p}C)"/>${saSt([[20,90,1.6],[32,84,1.4],[68,84,1.4],[80,90,1.6]],'#3a2410',.8)}
  <path d="M40 70L60 70L62 82L38 82Z" fill="url(#${p}M)"/>
  ${saMir(`<path d="M23 50C16 46 14 56 20 60C22 61 23 58 23 56Z" fill="url(#${p}K)" ${saO('#4a1a10',.7)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#4a1a10',1)}/>${saSh(p,head)}
  <path d="M30 34Q50 26 70 34" stroke="#c88a6a" stroke-width="1" fill="none" opacity=".7"/>
  <path d="M30 38Q50 30 70 38L68 43Q50 36 32 43Z" fill="#3a1a0a"/>
  <ellipse cx="50" cy="48" rx="12" ry="8.6" fill="#fffdf6" ${saO('#4a1a10',1)}/>${['M39 46L43 47','M40 51L43.5 50','M61 46L57 47','M60 51L56.5 50'].map(d=>`<path d="${d}" stroke="#e05050" stroke-width=".5"/>`).join('')}
  <circle cx="50" cy="48" r="6" fill="url(#${p}E)"/><circle cx="50" cy="48" r="3" fill="#0a0a0a"/><circle cx="48" cy="46" r="1.4" fill="#fff"/>
  <path d="M38.5 44Q50 38 61.5 44" stroke="#8a3a20" stroke-width="1.4" fill="none"/>
  <path d="M46 56Q44 64 47 66Q50 68 53 66Q56 64 54 56" fill="#d88a6c" ${saO('#4a1a10',.6)}/>
  <path d="M36 68Q50 76 64 68Q60 74 50 75Q40 74 36 68Z" fill="#3a0c06"/><rect x="42" y="68.6" width="4" height="3.4" rx=".8" fill="#fffbea"/><rect x="51" y="69" width="4.6" height="3.6" rx=".8" fill="#fffbea"/>`+saEnd(p)}],

 /* 21 */ ['محارب الكشكشة',p=>{const head='M50 32C60 32 66 40 65 52C64 62 58 72 50 76C42 72 36 62 35 52C34 40 40 32 50 32Z';
  const frill=[...Array(13)].map((_,i)=>{const a=Math.PI*(.92+i*.097),x=50+Math.cos(a)*36,y=54+Math.sin(a)*34;return[x,y]});
  return saDefs(p,{bg:['#a8de78','#2a6e3e','#06180c'],sk:['#c8f07a','#4e9e2e','#123a08'],eye:['#ffe24a','#c07a00'],cl:['#8a5a2a','#5a3416','#1e1006']})+
  `${[[6,4,30],[18,0,40],[86,0,36],[94,6,26]].map(([x,y,h])=>`<path d="M${x} ${y}Q${x+6} ${y+h/2} ${x-2} ${y+h}" stroke="#1e4a1e" stroke-width="3" fill="none"/>`).join('')}
  <path d="M84 100L64 10" stroke="#6a3e1e" stroke-width="2.6"/><path d="M64 10L61 20L66 18Z" fill="url(#${p}T)" ${saO('#14161e',.6)}/>
  <path d="M${frill.map(([x,y])=>saF(x)+' '+saF(y)).join('L')}L50 62Z" fill="#ff7a2a" ${saO('#7a1a04',.8)}/>
  <path d="${saJag(50,54,30,28,Math.PI*.92,Math.PI*2.08,12,0)}" fill="#ffc84a" opacity=".55"/>
  ${frill.map(([x,y])=>`<path d="M50 56L${saF(x)} ${saF(y)}" stroke="#7a1a04" stroke-width="1"/>`).join('')}
  ${saShoulders(p,`url(#${p}C)`,76)}${[0,1,2,3,4,5,6].map(i=>`<path d="M${16+i*11} ${84+Math.abs(3-i)*1.6}l4 4l-4 4l-4 -4Z" fill="url(#${p}A)"/>`).join('')}
  <path d="M42 64L58 64L60 80L40 80Z" fill="url(#${p}M)"/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#123a08',1)}/>${saSh(p,head)}
  ${[[44,38],[50,36],[56,38],[41,44],[59,44],[47,42],[53,42]].map(([x,y])=>`<path d="M${x-2.2} ${y}A2.2 2.2 0 0 1 ${x+2.2} ${y}" stroke="#2a6a12" stroke-width=".7" fill="none"/>`).join('')}
  <path d="M36 40Q50 34 64 40L63 44Q50 38.5 37 44Z" fill="url(#${p}A)" ${saO('#6a3e04',.6)}/>
  ${saMir(`<path d="M37 47L47 49.5" stroke="#123a08" stroke-width="1.6" stroke-linecap="round"/>`+saEye(p,42,52,3.4,2.6,10,'s'))}
  <ellipse cx="47.5" cy="66" rx="1" ry=".6" fill="#123a08"/><ellipse cx="52.5" cy="66" rx="1" ry=".6" fill="#123a08"/>
  <path d="M41 70Q50 74 59 70" stroke="#123a08" stroke-width="1.2" fill="none"/>`+saEnd(p)}],

 /* 22 */ ['الضفدع الملك',p=>{const head='M50 38C70 38 80 48 80 58C80 70 66 78 50 78C34 78 20 70 20 58C20 48 30 38 50 38Z';
  return saDefs(p,{bg:['#b8ecd4','#2a8a6a','#06241c'],sk:['#c4f48a','#5aa83a','#1a4a12'],eye:['#fff6a0','#c8a000'],cl:['#d8303a','#981822','#3a0408']})+
  `${[[16,88,8],[84,86,7],[8,70,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.4}" ry="${r*.6}" fill="#2a7a4a"/><path d="M${x} ${y}L${x+r*1.4} ${y-1}" stroke="#1a5a3a" stroke-width=".8"/>`).join('')}
  ${saSt([[14,20,1.4],[86,16,1.2],[24,40,1],[78,36,1.1],[90,56,1]],'#f4ff8a',.9)}
  ${saShoulders(p,`url(#${p}C)`,76)}
  <path d="M10 100C12 88 26 80 40 80L44 88L36 100ZM90 100C88 88 74 80 60 80L56 88L64 100Z" fill="#f8f6f2" ${saO('#8a8478',.5)}/>${saSt([[20,90,1.1],[28,86,1],[24,96,1],[80,90,1.1],[72,86,1],[76,96,1]],'#1a1a1a',1)}
  <path d="M40 80Q50 74 60 80L58 92Q50 96 42 92Z" fill="#e8f8b0" ${saO('#5aa83a',.5)}/>
  <path d="${head}" fill="url(#${p}K)" ${saO('#1a4a12',1)}/>${saSh(p,head)}
  ${saMir(`<circle cx="36" cy="42" r="10" fill="url(#${p}K)" ${saO('#1a4a12',1)}/><circle cx="36" cy="42" r="7" fill="url(#${p}E)"/><rect x="31" y="40.8" width="10" height="2.6" rx="1.3" fill="#100404"/><ellipse cx="33.6" cy="39" rx="1.8" ry="1.2" fill="#fff"/><path d="M27 36Q36 30 45 36" stroke="#1a4a12" stroke-width="1.4" fill="none"/>`)}
  <circle cx="64" cy="42" r="8.6" fill="none" stroke="url(#${p}A)" stroke-width="1.4"/><path d="M72 46Q76 56 74 66" stroke="url(#${p}A)" stroke-width=".7" fill="none"/>
  <path d="M30 62Q50 72 70 62" stroke="#1a4a12" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M66 61Q70 60 72 63" stroke="#1a4a12" stroke-width="1.4" fill="none"/>
  <ellipse cx="46" cy="54" rx="1.3" ry=".8" fill="#1a4a12"/><ellipse cx="54" cy="54" rx="1.3" ry=".8" fill="#1a4a12"/>
  ${saMir(`<ellipse cx="28" cy="64" rx="4" ry="2.4" fill="#ff8a8a" opacity=".45"/>`)}
  <g transform="rotate(-10 50 30)"><path d="M38 34L38 22L43 27L50 18L57 27L62 22L62 34Z" fill="url(#${p}A)" ${saO('#6a3e04',.7)}/><circle cx="50" cy="29" r="2" fill="#d8303a"/><circle cx="43" cy="31" r="1.2" fill="#2a8aff"/><circle cx="57" cy="31" r="1.2" fill="#2a8aff"/></g>`+saEnd(p)}],

 /* 23 */ ['فارس الجاغوار',p=>{const head='M50 40C61 40 67 48 66 58C65 66 59 72 50 74C41 72 35 66 34 58C33 48 39 40 50 40Z',jag='M22 50C20 30 34 16 50 16C66 16 80 30 78 50C72 44 62 41 50 41C38 41 28 44 22 50Z';
  return saDefs(p,{bg:['#4ac8a8','#0a5a4a','#021a14'],sk:['#dca070','#a0603a','#3a1a0a'],eye:['#ffd23a','#a86a00'],cl:['#ffc24a','#e0901a','#6a3a04']})+
  `<path d="M0 90L14 90L14 78L24 78L24 66L34 66L34 56L66 56L66 66L76 66L76 78L86 78L86 90L100 90V100H0Z" fill="#06362c" opacity=".85"/>
  ${saMir([...Array(6)].map((_,i)=>{const a=Math.PI*(1.06+i*.07),L=40;return`<path d="${saTp([50,44,50+Math.cos(a)*L*.4,44+Math.sin(a)*L*.4,50+Math.cos(a)*L*.8,44+Math.sin(a)*L*.8,50+Math.cos(a)*L,44+Math.sin(a)*L],6,1.6,10)}" fill="${['#1aa86a','#1a7ac8','#2ac88a'][i%3]}" ${saO('#043a24',.5)}/>`}).join(''))}
  ${saShoulders(p,`url(#${p}C)`,76)}${saSt([[16,88,1.8],[26,82,1.6],[22,95,1.5],[36,90,1.3],[84,88,1.8],[74,82,1.6],[78,95,1.5],[64,90,1.3]],'#5a3006',.85)}
  ${[...Array(11)].map((_,i)=>`<circle cx="${30+i*4}" cy="${82+Math.sin(Math.PI*i/10)*6}" r="2" fill="#2ac88a" ${saO('#0a5a3a',.5)}/>`).join('')}
  <path d="M42 66L58 66L60 82L40 82Z" fill="url(#${p}M)"/>
  ${saMir(`<circle cx="34" cy="60" r="3" fill="url(#${p}A)" ${saO('#6a3e04',.5)}/>`)}
  <path d="${head}" fill="url(#${p}K)" ${saO('#3a1a0a',.9)}/>${saSh(p,head)}
  ${saMir(`<path d="M37 60L45 62M38 64L45 65" stroke="#e0302a" stroke-width="1.4" stroke-linecap="round"/>`+saEye(p,43,55,2.8,1.8,6,'r')+`<path d="M38.5 51.5L47 53" stroke="#1a0a04" stroke-width="1.6" stroke-linecap="round"/>`)}
  <path d="M48.5 56L47.5 62Q50 63.5 52.5 62" stroke="#6a3a1e" stroke-width=".9" fill="none"/><path d="M45 67Q50 69 55 67" stroke="#5a2a14" stroke-width="1.2" fill="none"/>
  <path d="${jag}" fill="url(#${p}Q)" ${saO('#5a3006',1)}/>${saSh(p,jag)}
  ${saSt([[32,34,1.6],[40,26,1.8],[60,26,1.8],[68,34,1.6],[50,22,1.5],[30,44,1.3],[70,44,1.3]],'#5a3006',.9)}
  ${saMir(`<path d="M31 26L28 14L38 22Z" fill="url(#${p}Q)" ${saO('#5a3006',.7)}/>`+`<ellipse cx="40" cy="33" rx="3.6" ry="2" fill="#fff6a0" ${saO('#5a3006',.6)}/><ellipse cx="40" cy="33" rx=".8" ry="1.8" fill="#1a0a04"/>`)}
  <path d="M45 34Q50 31 55 34L53 37Q50 38 47 37Z" fill="#3a1a0a"/>
  ${saMir(`<path d="M38 44L40 50.5L42 44.5Z" fill="#fffbea" ${saO('#5a4428',.4)}/>`)}`+saEnd(p)}],
];

/* ===== صناديق الفوز: إعادة رسم 7 أفاتارات (نفس الأسامي عشان اللي معاه يفضل معاه) ===== */
const BXN={
 2: p=>{const head='M50 22C64 22 72 32 71 46C70 54 64 60 58 62L42 62C36 60 30 54 29 46C28 32 36 22 50 22Z',
   wing=[...Array(7)].map((_,i)=>{const a=Math.PI*(1.05+i*.07),L=44+i*1.4,x0=30,y0=72;return`<path d="${saTp([x0,y0,x0+Math.cos(a)*L*.35,y0+Math.sin(a)*L*.35,x0+Math.cos(a)*L*.75,y0+Math.sin(a)*L*.75,x0+Math.cos(a)*L,y0+Math.sin(a)*L],9,2.6,10)}" fill="${i%2?'#d8b06a':'#f4dca0'}" ${saO('#6a4a1a',.6)}/>`}).join('');
   return saDefs(p,{bg:['#4a7ad8','#1a3488','#060e30'],sk:['#ffffff','#e6e2dc','#8a8478'],eye:['#ffcf4a','#b06a00'],cl:['#f0c070','#c08a3a','#5a3a10']})+
   `${saSt([[12,12],[88,10],[50,4,.6],[8,40,.6],[92,44,.7]],'#fff4c0')}${saMir(wing)}
   ${saShoulders(p,`url(#${p}C)`,74)}${[22,32,42,58,68,78].map(x=>`<path d="M${x} 100C${x+2} 92 ${x-1} 86 ${x+1} 80" stroke="#8a5a2a" stroke-width=".9" fill="none" opacity=".7"/>`).join('')}
   <path d="M34 60C36 72 44 82 50 84C56 82 64 72 66 60Z" fill="url(#${p}K)" ${saO('#8a8478',.6)}/>${[66,72,78].map(y=>`<path d="M${40+(y-60)*.3} ${y}Q50 ${y+3} ${60-(y-60)*.3} ${y}" stroke="#c8c2b8" stroke-width=".8" fill="none"/>`).join('')}
   ${saMir(`<path d="M34 30L28 14L40 26Z" fill="url(#${p}K)" ${saO('#8a8478',.7)}/>`)}
   <path d="${head}" fill="url(#${p}K)" ${saO('#8a8478',.9)}/>${saSh(p,head)}
   ${[[36,36],[44,32],[56,32],[64,36],[40,52],[60,52]].map(([x,y])=>`<path d="M${x-3} ${y}Q${x} ${y+2.4} ${x+3} ${y}" stroke="#d0cac0" stroke-width=".7" fill="none"/>`).join('')}
   ${saMir(`<path d="M33 41L47 44.5L45.5 48L34 45.5Z" fill="#3a3430"/>`+saEye(p,40.5,46,3.4,2.6,10,'r'))}
   <path d="M43 50Q50 46 57 50Q58 58 54 64Q51 70 48 71Q49 64 46 60Q42 56 43 50Z" fill="url(#${p}A)" ${saO('#6a3e04',.8)}/><path d="M46 60Q50 61 54 58" stroke="#6a3e04" stroke-width=".8" fill="none"/><ellipse cx="47.5" cy="52.5" rx="1" ry=".7" fill="#6a3e04"/>`+saEnd(p)},
 5: p=>{const head='M50 30C64 30 72 40 71 54C70 64 62 72 50 74C38 72 30 64 29 54C28 40 36 30 50 30Z',
   neon=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${(w||1.4)*3}" fill="none" opacity=".25" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="${w||1.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
   return saDefs(p,{bg:['#3a1460','#14062a','#040108'],sk:['#3a3a50','#1c1c2a','#08080e'],eye:['#9affff','#00b8d8'],glow:'#ff2bd6'})+
   `${[[4,30,14,60],[18,20,12,72],[70,26,14,66],[86,14,12,78]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0c0618"/>${[...Array(5)].map((_,i)=>`<rect x="${x+3}" y="${y+6+i*9}" width="${w-6}" height="3" fill="${i%2?'#ff2bd6':'#2ae8ff'}" opacity=".45"/>`).join('')}`).join('')}
   <ellipse cx="50" cy="56" rx="32" ry="30" fill="url(#${p}W)" opacity=".35"/>
   ${saShoulders(p,'#14141e',76)}${neon('M6 98C10 86 26 78 42 78M94 98C90 86 74 78 58 78','#2ae8ff',1.2)}
   <path d="M42 64L58 64L60 80L40 80Z" fill="#14141e"/>
   ${saMir(`<path d="M31 42L26 18L44 33Z" fill="url(#${p}K)"/>`+neon('M31 42L26 18L44 33','#ff2bd6',1.3)+`<path d="M31.5 36L28.5 23L39 32Z" fill="#ff2bd6" opacity=".35"/>`)}
   <path d="${head}" fill="url(#${p}K)"/>${neon(head,'#ff2bd6',1.4)}
   ${saMir(saEye(p,41,51,4.4,3,8,'s'))}
   <path d="M47.5 58L52.5 58L50 61Z" fill="#ff2bd6"/>${neon('M50 61Q47 65 43 64M50 61Q53 65 57 64','#ff2bd6',.9)}
   ${saMir(neon('M38 60L22 58M38 63L23 65','#2ae8ff',.7))}
   <path d="M30 34Q50 28 70 34" stroke="#2ae8ff" stroke-width="2.6" fill="none"/><path d="M28 36V46M72 36V46" stroke="#2ae8ff" stroke-width="5" stroke-linecap="round"/>${neon('M28 36V46M72 36V46','#9affff',1)}`+saEnd(p)},
 6: p=>{const head='M30 34C30 24 38 20 50 20C62 20 70 24 70 34L70 60C70 68 64 72 50 72C36 72 30 68 30 60Z',scr='M35 36H65V58Q65 63 60 63H40Q35 63 35 58Z';
   return saDefs(p,{bg:['#4ab8e8','#14507a','#04142a'],sk:['#f4f8fc','#a8b4c4','#3a4454'],eye:['#9affc8','#00c870'],glow:'#5affb0'})+
   `${[...Array(6)].map((_,i)=>`<path d="M0 ${12+i*16}H100" stroke="#7ad8ff" stroke-width=".4" opacity=".25"/><path d="M${10+i*16} 0V100" stroke="#7ad8ff" stroke-width=".4" opacity=".25"/>`).join('')}
   ${saShoulders(p,`url(#${p}K)`,76)}<rect x="40" y="84" width="20" height="10" rx="2" fill="#1a2030"/>${[0,1,2].map(i=>`<circle cx="${45+i*5}" cy="89" r="1.6" fill="${['#ff4a4a','#ffd23a','#5affb0'][i]}"/>`).join('')}
   ${saMir(`<circle cx="20" cy="86" r="2" fill="#5a6474"/>`)}
   <rect x="42" y="66" width="16" height="14" rx="2" fill="url(#${p}M)" ${saO('#3a4454',.7)}/>${[69,73,77].map(y=>`<path d="M42 ${y}H58" stroke="#5a6474" stroke-width=".8"/>`).join('')}
   <path d="M50 20V10" stroke="#5a6474" stroke-width="2"/><circle cx="50" cy="8" r="3.4" fill="#ff4a4a"/><circle cx="50" cy="8" r="6" fill="#ff4a4a" opacity=".25"/>
   ${saMir(`<rect x="24" y="40" width="7" height="16" rx="3" fill="url(#${p}M)" ${saO('#3a4454',.7)}/>`)}
   <path d="${head}" fill="url(#${p}K)" ${saO('#3a4454',1)}/>${saSh(p,head)}${saSt([[34,26,1.1],[66,26,1.1],[34,67,1.1],[66,67,1.1]],'#7a8494',1)}
   <path d="${scr}" fill="#0a1a1a" ${saO('#000',.8)}/><ellipse cx="50" cy="49" rx="13" ry="12" fill="url(#${p}W)" opacity=".4"/>
   ${saMir(`<rect x="38.5" y="42" width="7" height="5" rx="1.6" fill="#5affb0"/><rect x="39.5" y="43" width="2" height="1.6" fill="#fff" opacity=".8"/>`)}
   <path d="M42 54Q50 59 58 54" stroke="#5affb0" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <path d="M33 28H67" stroke="#fff" stroke-width="1.4" opacity=".4"/>
   <text x="50" y="69.5" font-size="4.6" font-weight="900" fill="#3a4454" text-anchor="middle">أ ب ج</text>`+saEnd(p)},
 16: p=>{const neck=(P,w0,w1)=>saTp(P,w0,w1,16),hd=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -10C9 -10 13 -4 12 3C11 9 6 12 0 13C-6 12 -11 9 -12 3C-13 -4 -9 -10 0 -10Z" fill="url(#${p}K)" ${saO('#0a2a0a',1.1)}/><path d="M-10 -6L-14 -14L-6 -9ZM10 -6L14 -14L6 -9Z" fill="url(#${p}N)" ${saO('#3a2a14',.6)}/><path d="M-9 -3L-2 -1M9 -3L2 -1" stroke="#0a2a0a" stroke-width="1.6" stroke-linecap="round"/>${saEye(p,-5,1,2.4,1.5,10,'s')}${saEye(p,5,1,2.4,1.5,-10,'s')}<path d="M-6 7Q0 11 6 7Q4 12 0 12.4Q-4 12 -6 7Z" fill="#2a0404"/><path d="M-4 7.6L-3.2 10.4L-2.4 7.9M4 7.6L3.2 10.4L2.4 7.9" fill="#fff"/></g>`;
   return saDefs(p,{bg:['#5a8a6a','#1a3a2a','#040e08'],sk:['#8adc6a','#2e7a2a','#0a2a0a'],eye:['#ffe24a','#c07a00']})+
   `<path d="M0 84Q25 78 50 84T100 82V100H0Z" fill="#0a1a12" opacity=".8"/>${saSt([[12,14,1],[88,10,1],[8,40,.7],[94,44,.7]],'#c8ffd0',.6)}
   <path d="M6 100C8 84 26 74 50 74C74 74 92 84 94 100Z" fill="url(#${p}M)" ${saO('#0a2a0a',1)}/>${saSh(p,'M6 100C8 84 26 74 50 74C74 74 92 84 94 100Z')}
   ${[[30,88],[40,84],[50,82],[60,84],[70,88],[36,94],[50,92],[64,94]].map(([x,y])=>`<path d="M${x-3} ${y}A3 3 0 0 1 ${x+3} ${y}" stroke="#1a5a1a" stroke-width=".8" fill="none"/>`).join('')}
   <path d="${neck([30,82,24,64,14,50,20,34],13,8)}" fill="url(#${p}M)" ${saO('#0a2a0a',1)}/><path d="${neck([70,82,76,64,86,50,80,34],13,8)}" fill="url(#${p}M)" ${saO('#0a2a0a',1)}/>
   <path d="${neck([50,82,48,66,52,50,50,36],15,10)}" fill="url(#${p}M)" ${saO('#0a2a0a',1)}/>
   ${['M22 70Q26 66 30 70','M80 70Q76 66 72 70','M45 70Q50 66 55 70','M45 58Q50 54 55 58'].map(d=>`<path d="${d}" stroke="#d8f0a0" stroke-width="1" fill="none" opacity=".7"/>`).join('')}
   ${hd(20,30,.92,-14)}${hd(80,30,.92,14)}${hd(50,28,1.12,0)}`+saEnd(p)},
 19: p=>{const head='M60 16C70 18 74 30 70 40C68 46 64 50 60 54L46 58C38 59 26 59 19 55C16 53 16 48 20 47C28 46 36 44 41 40C40 28 48 15 60 16Z',neck='M48 52C58 54 68 52 70 48C74 62 72 76 74 100L42 100C42 86 40 70 48 52Z';
   return saDefs(p,{bg:['#3ad0e0','#0a5a8a','#021a2e'],sk:['#9af4e4','#2aa8a8','#0a3a4a'],eye:['#fff6a0','#d08a00'],glow:'#8afff0'})+
   `${[[14,16,2.6],[24,30,1.4],[86,22,2],[90,40,1.2],[78,8,1]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e0faff" stroke-width=".6" opacity=".6"/>`).join('')}
   ${[0,1,2,3].map(i=>`<path d="M${i*28} 0L${i*28+14} 0L${i*28+36} 100L${i*28+22} 100Z" fill="#fff" opacity=".06"/>`).join('')}
   <path d="M0 92Q50 86 100 92V100H0Z" fill="#e8d4a0" opacity=".45"/>${saMir(`<path d="M6 100Q2 84 8 70Q12 84 10 100" fill="#2a8a5a"/>`)}
   ${[...Array(7)].map((_,i)=>`<path d="${saTp([64+i*.6,22+i*10,74+i,20+i*10,82+i,24+i*10,88,30+i*10],8,1.4,10)}" fill="${i%2?'#ff9a6a':'#ffc08a'}" ${saO('#a8401a',.6)}/>`).join('')}
   <path d="${neck}" fill="url(#${p}M)" ${saO('#0a3a4a',1)}/>${[62,70,78,86,94].map(y=>`<path d="M${44+(y-60)*.05} ${y}Q58 ${y+3} ${72} ${y-1}" stroke="#0a5a6a" stroke-width=".8" fill="none"/>`).join('')}
   <path d="M46 62C40 70 40 82 44 92" stroke="#d8fff4" stroke-width="2" fill="none" opacity=".35"/>
   <path d="${head}" fill="url(#${p}K)" ${saO('#0a3a4a',1)}/>${saSh(p,head)}
   ${[[52,24],[58,24],[64,30],[48,40],[56,44]].map(([x,y])=>`<path d="M${x-2.4} ${y}A2.4 2.4 0 0 1 ${x+2.4} ${y}" stroke="#1a7a7a" stroke-width=".7" fill="none"/>`).join('')}
   ${saEye(p,56,33,3.6,2.8,-10,'r')}<path d="M50 28.5L60 29" stroke="#0a3a4a" stroke-width="1.5" stroke-linecap="round"/>
   <ellipse cx="22" cy="50" rx="1" ry=".7" fill="#0a3a4a"/><path d="M20 55Q30 57 40 55" stroke="#0a3a4a" stroke-width=".9" fill="none"/>
   <path d="M56 17L52 4L64 15Z" fill="url(#${p}K)" ${saO('#0a3a4a',.8)}/><path d="${saTp([62,17,63,10,66,5,70,2],4,.8)}" fill="url(#${p}N)" ${saO('#5a4428',.6)}/>`+saEnd(p)},
 21: p=>{const body='M50 20C70 20 82 34 82 54C82 76 68 94 50 96C32 94 18 76 18 54C18 34 30 20 50 20Z';
   return saDefs(p,{bg:['#4a2a9a','#180a48','#04020e'],sk:['#9a7ae8','#5a3ab0','#1a0c4a'],eye:['#fff6a0','#ff9a00'],glow:'#c8a8ff'})+
   `${saSt([[8,10],[18,24,.6],[90,12],[84,30,.6],[6,52,.6],[94,60,.6],[12,84,.7],[90,88,.7]],'#fff4c0')}
   <path d="M86 16a8 8 0 1 0 6 13a6.4 6.4 0 1 1 -6 -13Z" fill="#ffe8a0"/>
   <path d="M2 82Q30 72 50 80Q70 72 98 82V100H2Z" fill="#2a1a0a"/><path d="M2 82Q30 72 50 80Q70 72 98 82" stroke="#5a3a1a" stroke-width="2" fill="none"/>
   ${saMir(`<path d="M22 50C10 58 8 76 14 92L30 86C24 74 24 62 26 54Z" fill="url(#${p}M)" ${saO('#1a0c4a',.8)}/>${[60,68,76,84].map(y=>`<path d="M${14+(y-60)*.05} ${y}Q20 ${y+3} ${26} ${y-1}" stroke="#2a1a6a" stroke-width=".8" fill="none"/>`).join('')}`)}
   <path d="${body}" fill="url(#${p}K)" ${saO('#1a0c4a',1)}/>${saSh(p,body)}
   <path d="M34 62C34 52 66 52 66 62C66 80 58 90 50 92C42 90 34 80 34 62Z" fill="#c8b0ff" opacity=".5"/>${saSt([[44,66,.9],[54,70,.8],[48,76,.9],[58,80,.7],[42,82,.7],[50,86,.8],[56,62,.7]],'#fff',1)}
   ${[[40,68],[50,72],[60,68],[45,80],[55,80]].map(([x,y])=>`<path d="M${x-3.4} ${y}Q${x} ${y+3} ${x+3.4} ${y}" stroke="#3a2a8a" stroke-width=".8" fill="none"/>`).join('')}
   ${saMir(`<path d="M30 26L22 8L40 22Z" fill="url(#${p}K)" ${saO('#1a0c4a',.9)}/>`)}
   ${saMir(`<circle cx="37" cy="44" r="11" fill="#2a1a6a" ${saO('#1a0c4a',.8)}/><circle cx="37" cy="44" r="9" fill="#e8dcff"/>`+saEye(p,37,44,7,7,0,'')+`<circle cx="37" cy="44" r="3.4" fill="#100404"/><path d="M37 41.4L37.8 43.2L39.6 44L37.8 44.8L37 46.6L36.2 44.8L34.4 44L36.2 43.2Z" fill="#fff6a0"/>`)}
   <path d="M46 50L54 50L50 58Z" fill="url(#${p}A)" ${saO('#6a3e04',.7)}/>
   ${saMir(`<path d="M8 82L20 82L22 86" stroke="url(#${p}A)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)}`+saEnd(p)},
 23: p=>{const cara='M50 40C64 40 72 50 72 62C72 74 62 82 50 82C38 82 28 74 28 62C28 50 36 40 50 40Z',
   arm=`<path d="${saTp([34,66,24,62,18,54,16,44],6,4.4,8)}" fill="url(#${p}M)" ${saO('#3a1a04',.8)}/><path d="M8 40C2 30 6 20 14 18C22 18 24 26 20 32L14 30L18 38C16 42 12 44 8 40Z" fill="url(#${p}K)" ${saO('#3a1a04',.9)}/><path d="M9 26Q12 21 16 21" stroke="#fff" stroke-width="1" opacity=".4" fill="none"/>`;
   return saDefs(p,{bg:['#8a4a9a','#2e1240','#0a0410'],sk:['#ffb05a','#c0501a','#3a1004'],eye:['#ff4a4a','#8a0000'],glow:'#ffd86a'})+
   `<circle cx="22" cy="22" r="9" fill="#ffe8b0" opacity=".85"/>${saSt([[70,8],[86,16,.6],[10,46,.6],[92,52,.6]],"#fff4c0")}<path d="M0 80Q20 70 40 78T80 74T100 76V100H0Z" fill="#7a3a1a"/><path d="M0 90Q30 84 60 90T100 88V100H0Z" fill="#5a2a12"/>
   <path d="M50 76C80 74 92 50 84 26C80 14 68 8 60 12" stroke="#4a1a04" stroke-width="10.4" fill="none" stroke-linecap="round"/><path d="M50 76C80 74 92 50 84 26C80 14 68 8 60 12" stroke="url(#${p}M)" stroke-width="8" fill="none" stroke-linecap="round"/>
   ${[0,1,2,3,4,5].map(i=>{const t=.12+i*.15,x=(1-t)**3*50+3*(1-t)**2*t*80+3*(1-t)*t*t*92+t**3*84,y=(1-t)**3*76+3*(1-t)**2*t*74+3*(1-t)*t*t*50+t**3*26;return`<circle cx="${saF(x)}" cy="${saF(y)}" r="1" fill="#4a1a04"/>`}).join('')}
   <path d="M60 12C54 10 48 14 48 20C52 18 56 18 58 20Z" fill="url(#${p}N)" ${saO('#3a1a04',.7)}/><circle cx="48" cy="20" r="4" fill="url(#${p}W)"/>
   ${saMir(arm)}
   ${saMir([0,1,2].map(i=>`<path d="${saTp([32,72+i*4,24,74+i*5,16,80+i*5,10,90+i*2],3.4,1.4,8)}" fill="url(#${p}M)" ${saO('#3a1a04',.5)}/>`).join(''))}
   <path d="${cara}" fill="url(#${p}K)" ${saO('#3a1a04',1)}/>${saSh(p,cara)}
   ${[64,70,76].map(y=>`<path d="M${32+(y-60)*.4} ${y}Q50 ${y+3} ${68-(y-60)*.4} ${y}" stroke="#8a3a0a" stroke-width=".9" fill="none"/>`).join('')}
   ${saMir(saEye(p,43,52,2.6,2.2,0,'n')+`<circle cx="37" cy="48" r="1.4" fill="#ff4a4a"/>`)}
   ${saMir(`<path d="M44.5 57Q46 60 48 63L49 59Z" fill="url(#${p}N)" ${saO('#3a1004',.6)}/>`)}<path d="M38 50L46 53M62 50L54 53" stroke="#3a1004" stroke-width="1.4" stroke-linecap="round"/>`+saEnd(p)},
};
MYB.forEach(([n,f],i)=>{const k=BOXR.length;BOXR.push([n,'#000','#fff','point','big','nose','plain']);BART[k]=()=>f('mb'+k);TIER['b:'+k]='legend'});
/* الرسومات الجديدة لصناديق الفوز بتاخد مكان القديمة بنفس الرقم (اللي معاه الأفاتار بيفضل معاه) */
for(const k in BXN)BART[k]=()=>BXN[k]('bx'+k);
/* المومياء اتشالت (فكرتها شبه وحش الأسبوع «منخت») ومكانها الجارجويل، وبعدها 12 أفاتار لمواسم 2027 */
MYS.splice(11,1,...MYS2);
const SART=MYS.map(([n,f],i)=>()=>f('ms'+i));MYS.forEach((_,i)=>TIER['s:'+i]='season');
