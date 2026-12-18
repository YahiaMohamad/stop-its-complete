/* ===== 🗡️ أساطير المتجر: أقوى أفاتارين في اللعبة (g:0 و g:1) =====
   تصميم خاص باللعبة (مش منسوخ من أي لعبة تانية). كلهم ذكور ومفيش أي حاجة دينية.
   g:0 زهران سارق التيجان: قرد فروته دهبي، لص مطلوب من العصور القديمة (60,000)
   g:1 جرّاح قبطان سفينة الأشباح: قرش قرصان بعين خضرا مسكونة (50,000) */
const GLEG=[['زهران سارق التيجان',60000],['جرّاح قبطان سفينة الأشباح',50000]];
/* صاحب اللعبة بياخد زهران ببلاش (رقم اللاعب بتاعه) */
const GOWN=['SC-LEYOJ4'];
const gF=n=>(+n).toFixed(1);
/* لبدة مسنّنة حوالين الراس */
function gMane(cx,cy,r1,r2,n,seed){let d='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,k=((Math.sin((i+seed)*12.99)*437.5)%1+1)%1,r=i%2?r2+k*2:r1+k*3;d+=(i?'L':'M')+gF(cx+Math.cos(a)*r)+' '+gF(cy+Math.sin(a)*r)}return d+'Z'}
function gMonkey(){const p='gm';return`<defs>
<radialGradient id="${p}B" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#5a2a06"/><stop offset=".55" stop-color="#2a1004"/><stop offset="1" stop-color="#090302"/></radialGradient>
<linearGradient id="${p}P" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dfae"/><stop offset=".6" stop-color="#d9b46c"/><stop offset="1" stop-color="#9c7230"/></linearGradient>
<radialGradient id="${p}F" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff1a6"/><stop offset=".45" stop-color="#f0b51c"/><stop offset=".8" stop-color="#b8740a"/><stop offset="1" stop-color="#5e3502"/></radialGradient>
<linearGradient id="${p}S" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4422"/><stop offset="1" stop-color="#3a1a0a"/></linearGradient>
<radialGradient id="${p}M" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#e8b87a"/><stop offset="1" stop-color="#9a5e2c"/></radialGradient>
<radialGradient id="${p}E" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6c0"/><stop offset=".35" stop-color="#ff3b12"/><stop offset="1" stop-color="#6a0000"/></radialGradient>
<radialGradient id="${p}G" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff2a00" stop-opacity=".85"/><stop offset="1" stop-color="#ff2a00" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}H" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d42a2a"/><stop offset=".6" stop-color="#7a0c10"/><stop offset="1" stop-color="#3a0406"/></linearGradient>
<linearGradient id="${p}Z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7c8"/><stop offset=".35" stop-color="#ffcc3a"/><stop offset=".7" stop-color="#a86a08"/><stop offset="1" stop-color="#ffe58a"/></linearGradient>
<linearGradient id="${p}I" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa3ad"/><stop offset=".5" stop-color="#4a525c"/><stop offset="1" stop-color="#1c2026"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#${p}B)"/>
<g opacity=".14">${[...Array(18)].map((_,i)=>{const a=i*Math.PI/9,b=a+.09;return`<path d="M50 50L${gF(50+Math.cos(a)*80)} ${gF(50+Math.sin(a)*80)}L${gF(50+Math.cos(b)*80)} ${gF(50+Math.sin(b)*80)}Z" fill="#ffcf5a"/>`}).join('')}</g>
<g transform="rotate(-7 50 50)"><path d="M17 4L83 3L85 21L82 52L86 98L14 99L17 60L13 30Z" fill="url(#${p}P)" stroke="#5e3a12" stroke-width="1"/>
<path d="M17 4L83 3L85 21L82 52L86 98L14 99L17 60L13 30Z" fill="none" stroke="#3a1a04" stroke-width="3" opacity=".35"/>
<text x="50" y="14.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#7a0e0e" style="font-family:inherit">مطلوب</text>
<path d="M24 17H76" stroke="#7a0e0e" stroke-width=".8"/><circle cx="78" cy="9" r="3.2" fill="#9a1010"/><circle cx="78" cy="9" r="1.8" fill="none" stroke="#e85a5a" stroke-width=".6"/></g>
<g transform="translate(50 54) scale(.9) translate(-50 -50)">
<path d="${gMane(50,50,38,30,22,3)}" fill="#6e4205"/>
<path d="${gMane(50,50,35,28,22,7)}" fill="url(#${p}F)"/>
<g stroke="#8a5606" stroke-width=".7" opacity=".7" fill="none">${[...Array(16)].map((_,i)=>{const a=i*Math.PI/8+.2,r=27;return`<path d="M${gF(50+Math.cos(a)*r)} ${gF(50+Math.sin(a)*r)}l${gF(Math.cos(a)*5)} ${gF(Math.sin(a)*5)}"/>`}).join('')}</g>
<circle cx="20" cy="50" r="7.5" fill="url(#${p}S)"/><circle cx="20.5" cy="50" r="4" fill="#2a1006"/><circle cx="80" cy="50" r="7.5" fill="url(#${p}S)"/><circle cx="79.5" cy="50" r="4" fill="#2a1006"/>
<circle cx="80" cy="59" r="3.6" fill="none" stroke="url(#${p}Z)" stroke-width="1.6"/><circle cx="80" cy="62.6" r="1.2" fill="#ff2a3a"/>
<path d="M50 33C37 29 26 38 29 53C31 67 41 76 50 78C59 76 69 67 71 53C74 38 63 29 50 33Z" fill="url(#${p}S)"/>
<path d="M27 45Q50 38 73 45L73 54Q50 48 27 54Z" fill="#0c0b10"/><path d="M73 46Q82 41 90 38M73 50Q83 50 91 55" stroke="#0c0b10" stroke-width="3" stroke-linecap="round"/>
<circle cx="40" cy="49.5" r="8" fill="url(#${p}G)"/><circle cx="60" cy="49.5" r="8" fill="url(#${p}G)"/>
<ellipse cx="40" cy="49.5" rx="5" ry="3.2" fill="url(#${p}E)"/><ellipse cx="60" cy="49.5" rx="5" ry="3.2" fill="url(#${p}E)"/>
<ellipse cx="40" cy="49.5" rx=".9" ry="2.8" fill="#120000"/><ellipse cx="60" cy="49.5" rx=".9" ry="2.8" fill="#120000"/>
<circle cx="38.6" cy="48.4" r=".8" fill="#fff"/><circle cx="58.6" cy="48.4" r=".8" fill="#fff"/>
<path d="M31 43Q40 39 48 46Q40 42 33 45.5ZM69 43Q60 39 52 46Q60 42 67 45.5Z" fill="#1a0a04"/>
<path d="M30 42L40 41.5L48.5 46M70 42L60 41.5L51.5 46" stroke="#2a1306" stroke-width="2.6" stroke-linecap="round" fill="none"/>
<path d="M34.5 36L46 62" stroke="#e07a6c" stroke-width="1.7" stroke-linecap="round"/><path d="M36 41.5l3-1.2M38.5 47l3-1.2M41 53l3-1.2M43.5 58.5l3-1.2" stroke="#4a1a10" stroke-width=".7"/>
<ellipse cx="50" cy="63" rx="13" ry="10" fill="url(#${p}M)"/>
<path d="M46 57.5q1.5 1.6 2.6 0M51.4 57.5q1.1 1.6 2.6 0" stroke="#2a0e04" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path d="M38.5 65Q50 59.5 61.5 65Q57 74.5 50 75.5Q43 74.5 38.5 65Z" fill="#3a0406"/>
<path d="M41.6 65.4L43.4 72L45.2 64.4ZM58.4 65.4L56.6 72L54.8 64.4Z" fill="#fffbe8"/>
<path d="M46 64.3l1 2.4 1-2.6M49 64l1 2.4 1-2.4M52 64l1 2.6 1-2.4" fill="#fffbe8"/>
<path d="M44 74l1.4-4.6 1.4 4.8ZM53.2 74.2l1.4-4.8 1.4 4.6Z" fill="#f4ecd0"/>
<path d="M38.5 65Q50 59.5 61.5 65" stroke="#1a0202" stroke-width="1" fill="none"/>
<path d="M22 42Q23 16 50 14Q77 16 78 42Q66 29 50 29Q34 29 22 42Z" fill="url(#${p}H)"/>
<path d="M22 42Q34 29 50 29Q66 29 78 42" stroke="url(#${p}Z)" stroke-width="1.6" fill="none"/>
<path d="M26 31Q50 22 74 31" stroke="#3a0406" stroke-width=".8" fill="none" opacity=".6"/>
<path d="M77 34Q87 30 93 36Q88 38 84 37Q89 43 86 48Q82 42 76 40Z" fill="#9a1216"/>
<circle cx="50" cy="22.5" r="5" fill="url(#${p}Z)" stroke="#6a4004" stroke-width=".6"/>
<path d="M46.8 24.2L46.8 21L48.2 22.4L50 20.2L51.8 22.4L53.2 21L53.2 24.2Z" fill="#7a0e0e"/>
<path d="M30 80Q50 90 70 80L72 86Q50 97 28 86Z" fill="url(#${p}I)"/>${[33,41.5,50,58.5,67].map((x,i)=>`<circle cx="${x}" cy="${gF(84.5+(i===2?3:i%2?2.2:.3))}" r="1" fill="#d6dde4"/>`).join('')}
</g>
<g transform="translate(62 84) rotate(25)"><ellipse rx="3.6" ry="2.3" fill="none" stroke="#5a626c" stroke-width="1.5"/><ellipse cx="5.6" rx="3.6" ry="2.3" fill="none" stroke="#7a838e" stroke-width="1.5" transform="rotate(70 5.6 0)"/><path d="M9.5 -1.2l2.2-1.4M9.8 1.4l2.4.6" stroke="#9aa3ad" stroke-width="1"/></g>
<path d="M0 94Q50 82 100 94V100H0Z" fill="#160903"/><path d="M38 92Q50 88 62 92" stroke="url(#${p}Z)" stroke-width="1.4" fill="none"/>
<circle cx="13" cy="88" r="3.2" fill="url(#${p}Z)"/><circle cx="18.5" cy="91.5" r="2.6" fill="url(#${p}Z)"/><circle cx="86" cy="89" r="3" fill="url(#${p}Z)"/>`}
function gShark(){const p='gs';return`<defs>
<radialGradient id="${p}B" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#0f4a44"/><stop offset=".6" stop-color="#062420"/><stop offset="1" stop-color="#010807"/></radialGradient>
<linearGradient id="${p}K" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e6ee"/><stop offset=".45" stop-color="#7a95aa"/><stop offset="1" stop-color="#22364a"/></linearGradient>
<linearGradient id="${p}W" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f4ea"/><stop offset="1" stop-color="#b9c4c4"/></linearGradient>
<radialGradient id="${p}E" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f2fff0"/><stop offset=".35" stop-color="#3dff8e"/><stop offset="1" stop-color="#03401c"/></radialGradient>
<radialGradient id="${p}G" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3dff8e" stop-opacity=".9"/><stop offset="1" stop-color="#3dff8e" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}Z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7c8"/><stop offset=".35" stop-color="#ffcc3a"/><stop offset=".7" stop-color="#a86a08"/><stop offset="1" stop-color="#ffe58a"/></linearGradient>
<linearGradient id="${p}C" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5a"/><stop offset="1" stop-color="#070b1e"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#${p}B)"/>
<path d="M6 70L10 52L14 70M14 62H6M20 70L22 46L30 58L22 58M22 46V70M76 70L80 50L86 70M80 50V70M88 64L92 54L96 66" stroke="#2c6b5a" stroke-width="1" fill="none" opacity=".45"/>
<path d="M4 72Q50 66 96 72L90 76H10Z" fill="#0d3a33" opacity=".7"/>
${[[12,20,1.6],[86,16,1.3],[18,38,1],[84,36,1.8],[92,48,1],[8,30,.9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="url(#${p}G)" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r*.6}" fill="#c8ffd8"/>`).join('')}
<path d="M0 80Q22 74 40 82T80 80T100 78V100H0Z" fill="#3dff8e" opacity=".08"/>
<path d="M10 100Q12 84 30 80L50 86L70 80Q88 84 90 100Z" fill="url(#${p}C)"/>
<path d="M30 80L50 92L70 80" stroke="url(#${p}Z)" stroke-width="1.6" fill="none"/>
<path d="M12 92Q14 84 26 82L28 90Q20 90 12 92ZM88 92Q86 84 74 82L72 90Q80 90 88 92Z" fill="url(#${p}Z)"/>
${[0,1,2,3].map(i=>`<path d="M${14+i*3.4} ${91.5-i*.6}v4M${86-i*3.4} ${91.5-i*.6}v4" stroke="#ffd65a" stroke-width=".8"/>`).join('')}
<circle cx="50" cy="94" r="2.4" fill="url(#${p}Z)"/>
<path d="M24 70Q19 44 33 31Q50 21 67 31Q81 44 76 70Q63 83 50 83Q37 83 24 70Z" fill="url(#${p}K)"/>
<path d="M28 63Q50 86 72 63Q64 78 50 79Q36 78 28 63Z" fill="url(#${p}W)"/>
<path d="M24 60q3 4 2 9M27 57q3 4 2 9M30 55q3 4 2 8M76 60q-3 4-2 9M73 57q-3 4-2 9M70 55q-3 4-2 8" stroke="#1a2a3a" stroke-width="1" fill="none" opacity=".8"/>
<path d="M31 61Q50 54 69 61Q63 77 50 79Q37 77 31 61Z" fill="#2a060c"/>
<path d="M31 61Q50 54 69 61" fill="none" stroke="#5a0e18" stroke-width="1"/>
${[...Array(9)].map((_,i)=>{const x=33.5+i*4.1,y=60.2-Math.sin(i/8*Math.PI)*3.4;return`<path d="M${gF(x-1.9)} ${gF(y)}L${gF(x)} ${gF(y+5.2)}L${gF(x+1.9)} ${gF(y)}Z" fill="url(#${p}W)"/>`}).join('')}
${[...Array(7)].map((_,i)=>{const x=38+i*4,y=75.4+Math.sin(i/6*Math.PI)*1.8;return`<path d="M${gF(x-1.7)} ${gF(y)}L${gF(x)} ${gF(y-4.4)}L${gF(x+1.7)} ${gF(y)}Z" fill="#e8e6da"/>`}).join('')}
<path d="M36 64l1 2.6 1-2.6M62 64l1 2.6 1-2.6" fill="#d8d4c4"/>
<circle cx="65" cy="47" r="9" fill="url(#${p}G)"/><ellipse cx="65" cy="47" rx="5.2" ry="4" fill="url(#${p}E)"/><ellipse cx="65" cy="47" rx="1" ry="3.2" fill="#001a08"/><circle cx="63.6" cy="45.6" r=".9" fill="#fff"/>
<path d="M57 41Q65 37 73 42" stroke="#162232" stroke-width="2.4" stroke-linecap="round" fill="none"/>
<path d="M18 30L80 58" stroke="#141414" stroke-width="1.6"/>
<ellipse cx="35" cy="47" rx="6.4" ry="5.2" fill="#0d0d0f" stroke="url(#${p}Z)" stroke-width="1.2"/><circle cx="35" cy="47" r="1.3" fill="url(#${p}Z)"/>
<path d="M70 52l6 9M73 51l6 8.5M76 50.5l4.6 7" stroke="#c43a3a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M45 40l2 3M53 40l-2 3" stroke="#22364a" stroke-width="1" opacity=".6"/>
<path d="M14 35Q50 1 86 35Q70 25 50 29Q30 25 14 35Z" fill="#0b0b10"/>
<path d="M14 35Q30 25 50 29Q70 25 86 35" stroke="url(#${p}Z)" stroke-width="1.8" fill="none"/>
<path d="M22 27Q50 8 78 27" stroke="url(#${p}Z)" stroke-width=".7" fill="none" opacity=".7"/>
<path d="M50 11V24M45 15H55M44 21Q50 27 56 21" stroke="url(#${p}Z)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<circle cx="50" cy="10.5" r="1.8" fill="none" stroke="url(#${p}Z)" stroke-width="1.2"/>
<path d="M82 30Q90 24 94 30Q90 31 88 34" fill="#e9e3cf" opacity=".9"/>`}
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
