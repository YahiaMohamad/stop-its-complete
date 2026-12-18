/* ===== 🗡️ أساطير المتجر: أقوى أفاتارين في اللعبة (g:0 و g:1) =====
   تصميم خاص باللعبة (مش منسوخ من أي لعبة تانية). كلهم ذكور ومفيش أي حاجة دينية.
   رسمة واقعية بعناصر قليلة عشان الملامح تبان (صاحب اللعبة طلب كده): راس قريبة، خلفية بسيطة، وتفصيلة أو اتنين بس.
   g:0 زهران سارق التيجان: قرد فروته دهبي، لص مطلوب من العصور القديمة (60,000)
   g:1 جرّاح قبطان سفينة الأشباح: قرش قرصان بعين خضرا مسكونة (50,000) */
const GLEG=[['زهران سارق التيجان',60000],['جرّاح قبطان سفينة الأشباح',50000]];
/* صاحب اللعبة بياخد زهران ببلاش (رقم اللاعب بتاعه) */
const GOWN=['SC-LEYOJ4'];
const gF=n=>(+n).toFixed(1);
/* رقم عشوائي ثابت (نفس الرسمة كل مرة) */
const gR=s=>{let x=s>>>0||1;return()=>((x=Math.imul(x^x>>>15,1|x)+0x6D2B79F5|0,x^=x+Math.imul(x^x>>>7,61|x),((x^x>>>14)>>>0)/4294967296))};
/* شعر: خصل رفيعة طالعة من المركز لبرّه */
function gFur(cx,cy,r0,r1,n,cols,seed,sx=1,sy=1){const r=gR(seed);let s='';for(let i=0;i<n;i++){const a=r()*Math.PI*2,rr=r0+r()*(r1-r0),L=3+r()*7*(rr/r1),d=Math.atan2(Math.sin(a)*.75+.45,Math.cos(a)),bend=(r()-.5)*.6,x=cx+Math.cos(a)*rr*sx,y=cy+Math.sin(a)*rr*sy,x2=x+Math.cos(d+bend)*L,y2=y+Math.sin(d+bend)*L,mx=x+Math.cos(d)*L*.55,my=y+Math.sin(d)*L*.55;
  s+=`<path d="M${gF(x)} ${gF(y)}Q${gF(mx)} ${gF(my)} ${gF(x2)} ${gF(y2)}" stroke="${cols[Math.floor(r()*cols.length)]}" stroke-width="${gF(.35+r()*.75)}" opacity="${gF(.45+r()*.5)}"/>`}return`<g fill="none" stroke-linecap="round">${s}</g>`}
function gMonkey(){const p='gm';return`<defs>
<radialGradient id="${p}B" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#4a2c0e"/><stop offset=".6" stop-color="#1c0f05"/><stop offset="1" stop-color="#050302"/></radialGradient>
<radialGradient id="${p}F" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#e3a21e"/><stop offset=".85" stop-color="#9a5e08"/><stop offset="1" stop-color="#4a2a02"/></radialGradient>
<radialGradient id="${p}S" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#9a7a6a"/><stop offset=".45" stop-color="#6a4c40"/><stop offset="1" stop-color="#2a1a14"/></radialGradient>
<linearGradient id="${p}N" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1a14"/><stop offset=".3" stop-color="#7a5c50"/><stop offset=".5" stop-color="#b0907e"/><stop offset=".7" stop-color="#7a5c50"/><stop offset="1" stop-color="#2a1a14"/></linearGradient>
<radialGradient id="${p}E" cx=".4" cy=".38" r=".62"><stop offset="0" stop-color="#ffe6a0"/><stop offset=".35" stop-color="#ff9a12"/><stop offset=".8" stop-color="#a83a02"/><stop offset="1" stop-color="#3a1000"/></radialGradient>
<radialGradient id="${p}K" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}T" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".7" stop-color="#e8d9a8"/><stop offset="1" stop-color="#a8925a"/></linearGradient>
<linearGradient id="${p}Z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c0"/><stop offset=".4" stop-color="#ffc02a"/><stop offset=".75" stop-color="#8a5404"/><stop offset="1" stop-color="#ffe07a"/></linearGradient>
<linearGradient id="${p}C" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a0a0e"/><stop offset="1" stop-color="#1a0204"/></linearGradient>
<radialGradient id="${p}V" cx=".5" cy=".38" r=".6"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0800" stop-opacity=".75"/></radialGradient>
<filter id="${p}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
<rect width="100" height="100" fill="url(#${p}B)"/>
<ellipse cx="50" cy="52" rx="47" ry="46" fill="#3a2204"/>
<ellipse cx="50" cy="50" rx="43" ry="42" fill="url(#${p}F)"/>
${gFur(50,50,26,44,420,['#fff0b0','#ffd257','#e2a11c','#b8740a','#7a4606'],11)}
${gFur(50,50,20,30,160,['#fff3c4','#ffd866','#d8961a'],23)}
<ellipse cx="50" cy="50" rx="44" ry="43" fill="url(#${p}V)"/>
<ellipse cx="13" cy="47" rx="6" ry="8" fill="#5a3a2a"/><ellipse cx="13.6" cy="47.5" rx="3.2" ry="5" fill="#2a160e"/>
<ellipse cx="87" cy="47" rx="6" ry="8" fill="#5a3a2a"/><ellipse cx="86.4" cy="47.5" rx="3.2" ry="5" fill="#2a160e"/>
<circle cx="86.5" cy="56.5" r="3.4" fill="none" stroke="url(#${p}Z)" stroke-width="1.5"/>
<path d="M27 40C27 30 38 27 50 30C62 27 73 30 73 40C73 50 66 54 62 60L60 80C58 86 42 86 40 80L38 60C34 54 27 50 27 40Z" fill="url(#${p}S)"/>
${gFur(50,58,22,27,90,['#ffe08a','#e2a11c','#fff0b0'],41,1,.9)}
<ellipse cx="39" cy="45" rx="9.5" ry="7.5" fill="url(#${p}K)"/><ellipse cx="61" cy="45" rx="9.5" ry="7.5" fill="url(#${p}K)"/>
<ellipse cx="39.5" cy="45.5" rx="4.6" ry="3.6" fill="url(#${p}E)"/><ellipse cx="60.5" cy="45.5" rx="4.6" ry="3.6" fill="url(#${p}E)"/>
<circle cx="39.5" cy="45.6" r="1.7" fill="#0a0400"/><circle cx="60.5" cy="45.6" r="1.7" fill="#0a0400"/>
<circle cx="38.2" cy="44.6" r=".8" fill="#fff"/><circle cx="59.2" cy="44.6" r=".8" fill="#fff"/><path d="M34.4 43.4Q40 41 45.2 46L45.2 41L34.4 41Z" fill="#3a241c"/><path d="M65.6 43.4Q60 41 54.8 46L54.8 41L65.6 41Z" fill="#3a241c"/>
<path d="M27.5 39.5Q37 34.5 49 43Q39 40.5 29.5 42.6ZM72.5 39.5Q63 34.5 51 43Q61 40.5 70.5 42.6Z" fill="#1a0c06"/><path d="M29 38.6Q38 33.6 48.6 41.4" stroke="#b89a84" stroke-width=".8" fill="none" opacity=".5"/><path d="M71 38.6Q62 33.6 51.4 41.4" stroke="#b89a84" stroke-width=".8" fill="none" opacity=".5"/>

<path d="M45 48L43 70L44.6 78M55 48L57 70L55.4 78" stroke="#1e120c" stroke-width="1.3" fill="none" opacity=".75"/>
<path d="M46.5 44C47 56 46 68 46 76C48 78.5 52 78.5 54 76C54 68 53 56 53.5 44C51.5 41.8 48.5 41.8 46.5 44Z" fill="url(#${p}N)"/>
<path d="M41 56Q42 64 42.4 72M59 56Q58 64 57.6 72M38.5 58Q39 63 39.6 67M61.5 58Q61 63 60.4 67" stroke="#2a1a14" stroke-width=".8" fill="none" opacity=".7"/>
<path d="M44 77.5Q46.5 74.5 48.6 77.2Q46.4 78.8 44 77.5ZM56 77.5Q53.5 74.5 51.4 77.2Q53.6 78.8 56 77.5Z" fill="#0e0604"/>
<path d="M36 81Q50 76 64 81Q61 93 50 94Q39 93 36 81Z" fill="#2a0306"/>
<path d="M36 81Q50 77.5 64 81" stroke="#4a2a22" stroke-width="1.6" fill="none"/>
<path d="M39.5 81.4L41.4 91.5L43.6 80.6Z" fill="url(#${p}T)"/><path d="M60.5 81.4L58.6 91.5L56.4 80.6Z" fill="url(#${p}T)"/>
<path d="M45 80.2l1.2 2.4 1.2-2.6M48.6 79.9l1.4 2.4 1.4-2.4M52.6 79.9l1.2 2.6 1.2-2.4" fill="#efe2b8"/>
<path d="M43.5 93.2l1.4-4.6 1.6 4.4ZM53.5 93.2l1.6-4.4 1.4 4.6Z" fill="#d8c48e"/>
<path d="M57 31L66 58" stroke="#e8b0a0" stroke-width="1.5" stroke-linecap="round" opacity=".9"/><path d="M57 31L66 58" stroke="#5a1a14" stroke-width=".5" stroke-linecap="round" transform="translate(.7 .2)"/>
<path d="M10 100Q14 88 30 88Q40 96 50 96Q60 96 70 88Q86 88 90 100Z" fill="url(#${p}C)"/>
<path d="M30 88Q40 96 50 96Q60 96 70 88" stroke="#8a1a1e" stroke-width="1" fill="none"/>
<ellipse cx="50" cy="50" rx="50" ry="50" fill="none" stroke="#000" stroke-width="8" opacity=".35" filter="url(#${p}b)"/>`}
function gShark(){const p='gs';return`<defs>
<radialGradient id="${p}B" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#1c6a7a"/><stop offset=".5" stop-color="#0a2c3a"/><stop offset="1" stop-color="#020a10"/></radialGradient>
<linearGradient id="${p}K" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e5466"/><stop offset=".45" stop-color="#7a92a4"/><stop offset=".62" stop-color="#cdd7de"/><stop offset="1" stop-color="#f2f4f2"/></linearGradient>
<radialGradient id="${p}H" cx=".5" cy=".25" r=".6"><stop offset="0" stop-color="#9ab0c0" stop-opacity=".7"/><stop offset="1" stop-color="#9ab0c0" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}M" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#2a0408"/><stop offset="1" stop-color="#6a1420"/></radialGradient>
<linearGradient id="${p}T" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#cfc6a8"/></linearGradient>
<radialGradient id="${p}E" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f4fff0"/><stop offset=".35" stop-color="#3dff8e"/><stop offset="1" stop-color="#03401c"/></radialGradient>
<radialGradient id="${p}G" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3dff8e" stop-opacity=".8"/><stop offset="1" stop-color="#3dff8e" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}O" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#5a6a78"/><stop offset=".3" stop-color="#0a0c10"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="${p}Z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c0"/><stop offset=".4" stop-color="#ffc02a"/><stop offset=".75" stop-color="#8a5404"/><stop offset="1" stop-color="#ffe07a"/></linearGradient>
<filter id="${p}b"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
<rect width="100" height="100" fill="url(#${p}B)"/>
<g opacity=".18">${[[30,-8],[46,-3],[62,6],[74,-12]].map(([x,w])=>`<path d="M${x} 0L${x+12} 0L${x+w+30} 100L${x+w} 100Z" fill="#8ff4ff"/>`).join('')}</g>
${(()=>{const r=gR(5);let s='';for(let i=0;i<22;i++)s+=`<circle cx="${gF(r()*100)}" cy="${gF(r()*100)}" r="${gF(.3+r()*.7)}" fill="#bff6ff" opacity="${gF(.3+r()*.5)}"/>`;return s})()}
<path d="M50 14C66 14 82 28 86 48C89 64 82 80 70 92L30 92C18 80 11 64 14 48C18 28 34 14 50 14Z" fill="url(#${p}K)"/>
<path d="M50 14C66 14 82 28 86 48C89 64 82 80 70 92L30 92C18 80 11 64 14 48C18 28 34 14 50 14Z" fill="url(#${p}H)"/>
<path d="M50 16C56 16 60 26 59 40C58 48 54 52 50 52C46 52 42 48 41 40C40 26 44 16 50 16Z" fill="#dfe8ee" opacity=".18"/><path d="M15 56Q24 50 34 56Q42 52 50 54Q58 52 66 56Q76 50 85 56" stroke="#5a7084" stroke-width="1.2" fill="none" opacity=".5"/>
${(()=>{const r=gR(9);let s='';for(let i=0;i<12;i++){const x=38+r()*24,y=22+r()*12;s+=`<circle cx="${gF(x)}" cy="${gF(y)}" r="${gF(.25+r()*.35)}" fill="#1c2a36" opacity=".7"/>`}return s})()}
<path d="M42.5 27Q44.5 25.5 46 27.5M57.5 27Q55.5 25.5 54 27.5" stroke="#16222c" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<path d="M38 22L44 33M41 20.5L46.5 30.5M60 24l-5 9" stroke="#e8eef2" stroke-width=".6" opacity=".6"/>
<circle cx="76" cy="47" r="8" fill="url(#${p}G)"/>
<path d="M70 46Q76 41.5 82 46.5Q76 50.5 70 46Z" fill="url(#${p}E)"/><ellipse cx="76" cy="46.3" rx="1" ry="2.6" fill="#002a10"/><circle cx="74.8" cy="45" r=".7" fill="#fff"/>
<path d="M18 46.5Q24 41.5 30 46Q24 50.5 18 46.5Z" fill="url(#${p}O)"/><circle cx="22.6" cy="45" r=".8" fill="#cfe0ea" opacity=".8"/>
<path d="M19 38L31 54" stroke="#e7d8cc" stroke-width="1.3" stroke-linecap="round"/><path d="M19.8 38.4L31.8 54.4" stroke="#5a2a24" stroke-width=".45"/>
<path d="M22 55Q50 47 78 55Q74 86 50 92Q26 86 22 55Z" fill="url(#${p}M)"/>
<path d="M22 55Q50 47 78 55" stroke="#b84a58" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M26 77Q50 92 74 77" stroke="#9a2a38" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"/>
${(()=>{let s='';for(let i=0;i<11;i++){const t=i/10,x=25+t*50,y=55.6-Math.sin(t*Math.PI)*7.4,h=7.5-Math.abs(t-.5)*5,w=2.3-Math.abs(t-.5)*.8;s+=`<path d="M${gF(x-w)} ${gF(y)}L${gF(x+.2)} ${gF(y+h)}L${gF(x+w)} ${gF(y)}Z" fill="url(#${p}T)" stroke="#8a7e66" stroke-width=".25"/>`}return s})()}
${(()=>{let s='';for(let i=0;i<9;i++){const t=i/8,x=31+t*38,y=59.5-Math.sin(t*Math.PI)*5,h=4.2-Math.abs(t-.5)*2;s+=`<path d="M${gF(x-1.4)} ${gF(y)}L${gF(x)} ${gF(y+h)}L${gF(x+1.4)} ${gF(y)}Z" fill="#b8ae94" opacity=".8"/>`}return s})()}
${(()=>{let s='';for(let i=0;i<9;i++){const t=i/8,x=30+t*40,y=78+Math.sin(t*Math.PI)*6.4,h=6-Math.abs(t-.5)*4;s+=`<path d="M${gF(x-1.7)} ${gF(y)}L${gF(x)} ${gF(y-h)}L${gF(x+1.7)} ${gF(y)}Z" fill="url(#${p}T)" stroke="#8a7e66" stroke-width=".25"/>`}return s})()}
<path d="M14 60q3 6 2 13M16.5 58q3 6 2 13M19 57q3 6 2 12M86 60q-3 6-2 13M83.5 58q-3 6-2 13M81 57q-3 6-2 12" stroke="#2c3e4e" stroke-width=".9" fill="none" opacity=".7"/>
<g transform="rotate(-10 50 20)"><path d="M30 18Q50 0 70 18Q62 22 50 21Q38 22 30 18Z" fill="#0b0c10"/><path d="M22 21Q50 9 78 21Q66 30 50 28Q34 30 22 21Z" fill="#15171e"/><path d="M22 21Q34 30 50 28Q66 30 78 21" stroke="url(#${p}Z)" stroke-width="1.3" fill="none"/></g>
<path d="M18 100Q22 92 32 92L50 98L68 92Q78 92 82 100Z" fill="#0c1430"/><path d="M32 92L50 98L68 92" stroke="url(#${p}Z)" stroke-width="1.2" fill="none"/>
<ellipse cx="50" cy="50" rx="50" ry="50" fill="none" stroke="#000" stroke-width="8" opacity=".35" filter="url(#${p}b)"/>`}
const GART=[gMonkey,gShark];
GART.forEach((_,i)=>TIER['g:'+i]='cosmic');
const gOwn=a=>(P.gav||[]).includes(a);
/* صاحب اللعبة: زهران بيوصله ببلاش مرة واحدة */
function gOwnerGift(){if(!P||!P.id||!GOWN.includes(P.id)||gOwn('g:0'))return;P.gav=(P.gav||[]).concat('g:0');save();setTimeout(()=>{try{toast('🗡️ '+GLEG[0][0]+' اتضاف لأفاتاراتك ببلاش')}catch(e){}},1500)}
function gShopHTML(){return shopSec('🗡️ أساطير المتجر','أقوى أفاتارات في اللعبة، ومش بتيجي من صناديق ولا مواسم',`<div class="sgrid">${GLEG.map(([n,pr],i)=>{const a='g:'+i,own=gOwn(a),on=P.avatar===a&&!P.photo;return`<button type="button" class="sitem t-m${own?' own':''}" data-act="buygav" data-arg="${a}"><span class="stier">${own?'معاك ✓':'كوني'}</span><div class="spv"><span class="av l t-cosmic">${avIn(a)}</span></div><b class="sname">${esc(n)}</b><span class="sbtn">${on?'✓ لابسه':own?'استخدمه':`<i class="gem"></i>${pr.toLocaleString('en')}`}</span></button>`}).join('')}</div>`)}
function buyGav(a){const i=+String(a).slice(2),x=GLEG[i];if(!/^g:\d+$/.test(a)||!x)return;P.gav=P.gav||[];
  if(gOwn(a)){P.avatar=a;P.photo='';save();return keep(avatars)}
  if(P.coins<x[1])return toast('محتاج '+x[1].toLocaleString('en')+' عملة، معاك '+P.coins.toLocaleString('en'));
  ask('تشتري '+x[0]+'؟',`أفاتار كوني · هيتخصم ${x[1].toLocaleString('en')} عملة.`,()=>{if(P.coins<x[1]||gOwn(a))return;P.coins-=x[1];P.gav.push(a);save();checkAch();keep(avatars);setTimeout(()=>ask('اشتريت '+x[0]+'! 🎉','تحب تلبسه دلوقتي؟',()=>{P.avatar=a;P.photo='';save();keep(avatars)},'استخدمه','بعدين'),250)},'اشتري')}
