function skinPool(maxP,minT){const order='crelmx';const out=[];for(const k in SKINS)for(const id in SKINS[k]){const it=SKINS[k][id];if(!it.ex&&it.p>0&&it.p<=maxP&&order.indexOf(it.t)>=order.indexOf(minT||'c')&&!P.own[k].includes(id))out.push([k,id])}return out}
function giveSkin(k,id){shopInit();if(!P.own[k].includes(id))P.own[k].push(id)}
const SKN={wheel:'عجلة',fx:'تأثير',box:'صندوق',pack:'كيس',xo:'علامات',kb:'كيبورد',clan:'شعار'};
function openShopBox(id){shopInit();const B=SHOPBOX[id];if(!B)return;if(P.coins<B.p)return toast(`محتاج ${B.p} عملة`);P.coins-=B.p;bump('boxesBought');
  const it=[];const add=(ic,t,n)=>it.push({ic,t,n:n||t});const r=Math.random();
  if(id==='basic'){
    if(r<.005){addCoins(10000);P.keys=(P.keys||0)+8;add('💰','+10000','10000 عملة');add('🔑','+8','8 مفاتيح');const sp=skinPool(7000,'e');if(sp.length){const [k,s]=rnd(sp);giveSkin(k,s);add('🌟',SKINS[k][s].n,SKN[k]+' '+SKINS[k][s].n)}}
    else if(r<.05){const c=2000+Math.floor(Math.random()*1500);addCoins(c);P.keys=(P.keys||0)+4;P.xp+=200;add('🪙','+'+c,c+' عملة');add('🔑','+4','4 مفاتيح');add('⭐','+200 XP')}
    else if(r<.3){const c=500+Math.floor(Math.random()*600);addCoins(c);P.keys=(P.keys||0)+2;const ck=rnd(Object.keys(CARDS));P.cards=P.cards||{};P.cards[ck]=(P.cards[ck]||0)+2;add('🪙','+'+c,c+' عملة');add('🔑','+2','مفتاحين');add(CARDS[ck][0],'كارتين',CARDS[ck][1]+' ×2')}
    else{const c=80+Math.floor(Math.random()*260);addCoins(c);add('🪙','+'+c,c+' عملة');if(Math.random()<.5){P.keys=(P.keys||0)+1;add('🔑','+1','مفتاح')}else{const ck=rnd(Object.keys(CARDS));P.cards=P.cards||{};P.cards[ck]=(P.cards[ck]||0)+1;add(CARDS[ck][0],'كارت',CARDS[ck][1])}}}
  else{const big=id==='cosmic';/* نص المرات العملات أكتر من تمنه، والنص التاني أقل بحاجة بسيطة */const up=Math.random()<.5,pr=B.p,c=Math.round((up?pr*(1.02+Math.random()*.4):pr*(.7+Math.random()*.27))/10)*10;addCoins(c);const kk=big?6+Math.floor(Math.random()*5):3+Math.floor(Math.random()*4);P.keys=(P.keys||0)+kk;
    P.cards=P.cards||{};Object.keys(CARDS).slice(0,big?5:3).forEach(ck=>{P.cards[ck]=(P.cards[ck]||0)+1});add('🪙','+'+c,c+' عملة');add('🔑','+'+kk,kk+' مفاتيح');add('💪',big?'5 كروت':'3 كروت');
    const sp=skinPool(big?14000:3500,big?'e':'r');if(sp.length){const [k,s]=rnd(sp);giveSkin(k,s);add(TIERS[SKINS[k][s].t]&&'🌟',SKINS[k][s].n,SKN[k]+' '+SKINS[k][s].n+' ('+TIERS[SKINS[k][s].t][0]+')')}else{addCoins(big?3000:1000);add('💰','+'+(big?3000:1000),'تعويض: عملات')}
    if(big){P.xp+=300;add('⭐','+300 XP')}}
  save();drawMe();boxFX({title:B.n,kind:SBK[id],emb:id==='basic'?null:id==='legend'?'♛':'☄',big:id!=='basic',items:it,btns:[['تمام 👌','y',()=>shop(SHOPT)]]})}
/* ---- الشراء ---- */
function buySkin(k,id){shopInit();const it=SKINS[k]&&SKINS[k][id];if(!it)return;if(owns(k,id)){if(k==='clan'&&!P.clan)return toast('اعمل عشيرة الأول عشان تحط الشعار');P.eq[k]=id;if(k==='clan'&&P.clan)P.clan.logo=id;save();toast('✓ استخدمت '+it.n);return keep(()=>shop(SHOPT))}
  if(P.coins<it.p)return toast(`محتاج ${it.p} عملة`);ask(`تشتري «${it.n}»؟`,`${TIERS[it.t][0]} · ${it.p} عملة`,()=>{P.coins-=it.p;P.own[k].push(id);bump('skinsBought');save();drawMe();toast('🎉 بقى بتاعك: '+it.n+' · دوس «استخدم» عشان تلبسه');keep(()=>shop(SHOPT))},'اشتري','لأ')}
/* حدود الشراء اليومي: محاولة واحدة زيادة في المليون، وبحثين زيادة للجني */
const BOOSTCAP={milx:1,gnx:2};const boostToday=k=>k==='milx'?((P.mil||{})[today()]||{}).x||0:k==='gnx'?gnState().x||0:0;
function buyBoost(k,silent){const b=BOOST[k];if(!b)return;if(BOOSTCAP[k]&&boostToday(k)>=BOOSTCAP[k])return toast(k==='milx'?'🔒 اشتريت المحاولة الزيادة بتاعة النهارده — ارجع بكرة':'🔒 اشتريت البحثين الزيادة بتوع النهارده — ارجع بكرة');if(P.coins<b[3])return toast(`محتاج ${b[3]} عملة`);P.coins-=b[3];P.inv=P.inv||{};
  if(k==='dxp'){P.dxpU=Math.max(tnow(),P.dxpU||0)+3600e3;P._lx=P.xp}
  else if(k==='gnx'){const g=gnState();g.x=(g.x||0)+1}
  else if(k==='milx'){P.mil=P.mil||{};const t=P.mil[today()]||{n:milPlays()};t.x=(t.x||0)+1;P.mil[today()]=t}
  else if(k==='jun'){P.jlock=0;P.jpend=0}
  else P.inv[k]=(P.inv[k]||0)+1;
  bump('boostsBought');save();drawMe();toast(`${b[0]} ${b[1]} ✓`);if(!silent)keep(()=>shop(SHOPT))}
function buyCat(id){shopInit();const p=CPACK[id];if(!p)return;if(P.own.cat.includes(id))return toast('الخانة دي مفتوحة عندك ✓');if(P.coins<p[2])return toast(`محتاج ${p[2]} عملة`);
  ask(`تفتح خانة «${p[1]}»؟`,`${p[2]} عملة · بقاموس خاص بيها وبتشتغل في كل الألعاب`,()=>{P.coins-=p[2];P.own.cat.push(id);if(!P.set.cats.includes(id))P.set.cats.push(id);bump('catsBought');save();drawMe();toast('🔓 اتفتحت خانة «'+p[1]+'»');keep(()=>shop(SHOPT))},'افتحها','لأ')}
/* ---- رسومات المعاينة ---- */
const wheelMini=s=>`<svg viewBox="-50 -50 100 100" class="pvw ${s.cls||''}"><circle r="48" fill="${s.rim[1]}"/><circle r="44" fill="${s.rim[2]}"/>${[...Array(12)].map((_,i)=>{const a0=(i*30-90)*Math.PI/180,a1=((i+1)*30-90)*Math.PI/180;return`<path d="M0 0L${(Math.cos(a0)*42).toFixed(1)} ${(Math.sin(a0)*42).toFixed(1)}A42 42 0 0 1 ${(Math.cos(a1)*42).toFixed(1)} ${(Math.sin(a1)*42).toFixed(1)}Z" fill="${s.seg[i%4]}"/>`}).join('')}${[...Array(12)].map((_,i)=>{const a=(i*30-75)*Math.PI/180;return`<circle cx="${(Math.cos(a)*46).toFixed(1)}" cy="${(Math.sin(a)*46).toFixed(1)}" r="1.8" fill="${s.bulb}"/>`}).join('')}<circle r="12" fill="${s.hub[1]}" stroke="${s.hub[2]}" stroke-width="3"/><text y="5" text-anchor="middle" font-size="13" font-family="Lalezar,LalezarL" fill="${s.hub[2]}">ق</text></svg>`;
const PTN={stripe:'repeating-linear-gradient(45deg,rgba(255,255,255,.24) 0 7px,transparent 7px 16px)',dots:'radial-gradient(circle,rgba(255,255,255,.4) 2.2px,transparent 2.8px) 0 0/13px 13px',check:'repeating-conic-gradient(rgba(255,255,255,.16) 0 25%,transparent 0 50%) 0 0/18px 18px',zig:'linear-gradient(135deg,rgba(255,255,255,.22) 25%,transparent 25%) -9px 0/18px 18px,linear-gradient(225deg,rgba(255,255,255,.22) 25%,transparent 25%) -9px 0/18px 18px',stars:'radial-gradient(circle,rgba(255,255,255,.7) 1.2px,transparent 1.8px) 0 0/16px 16px,radial-gradient(circle,rgba(255,255,255,.45) 1px,transparent 1.6px) 8px 8px/16px 16px'};
/* 🎁 رسومات الصناديق والأكياس في المتجر: صندوق 3D مقفول (غطا + جسم + قاعدة) وكيس فويل بلحامات مستقيمة، ولكل واحد زخرفته الخاصة */
const shd=(h,t)=>{h=String(h||'#888').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);let r=n>>16,g=n>>8&255,b=n&255;const f=t<0?0:255,p=Math.abs(t);r=Math.round(r+(f-r)*p);g=Math.round(g+(f-g)*p);b=Math.round(b+(f-b)*p);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
let ARTN=0;
const FRONT='matrix(1 .2069 0 1 20 57)',SIDE='matrix(1 -.4615 0 1 78 69)',TOP='matrix(1 .203 1 -.4615 17 47)',LFRONT='matrix(1 .203 0 1 17 47)',LSIDE='matrix(1 -.4615 0 1 81 60)';
function boxArt(id,s,emb,part){const u='ba'+(++ARTN),a=s.a,b=s.b,r=s.r,dk=shd(b,-.25),lt=shd(a,.35);
  let fm='',sm='',tm='',bow=1,rib=1,ex='';
  const studs=(w,h,c)=>{let o='';for(let x=6;x<w;x+=10)for(let y=6;y<h;y+=10)o+=`<circle cx="${x}" cy="${y}" r="1.1" fill="${c}"/>`;return o};
  if(id==='pirate'){rib=0;bow=0;fm=[9,18,27,36].map(y=>`<path d="M0 ${y}H58" stroke="${dk}" stroke-width="1.2"/>`).join('')+`<rect x="0" y="0" width="7" height="43" fill="#9ca3af"/><rect x="51" y="0" width="7" height="43" fill="#9ca3af"/>${[6,21,37].map(y=>`<circle cx="3.5" cy="${y}" r="1.3" fill="#4b5563"/><circle cx="54.5" cy="${y}" r="1.3" fill="#4b5563"/>`).join('')}<rect x="22" y="2" width="14" height="17" rx="2.5" fill="#d6d3d1" stroke="#57534e"/><circle cx="29" cy="9" r="2.3" fill="#292524"/><path d="M28 10.5h2l.8 5h-3.6z" fill="#292524"/>`;
    sm=[9,18,27,36].map(y=>`<path d="M0 ${y}H26" stroke="${shd(dk,-.2)}" stroke-width="1"/>`).join('')+`<rect x="19" y="0" width="7" height="43" fill="#6b7280"/>`;
    tm=[8,16,24,32,40,48,56].map(x=>`<path d="M${x} 0V26" stroke="${dk}" stroke-width="1"/>`).join('')+`<rect x="0" y="0" width="5" height="26" fill="#9ca3af"/><rect x="59" y="0" width="5" height="26" fill="#9ca3af"/>`}
  else if(id==='ice'){fm=`<path d="M0 0L14 0 10 9 6 4 3 12 0 6Z M30 0h20l-4 7-3-4-4 9-3-6-3 4z" fill="#fff" opacity=".85"/><g stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".9" transform="translate(14 28)"><path d="M0-8V8M-7-4L7 4M-7 4L7-4"/><path d="M-2-6L0-8 2-6M-2 6L0 8 2 6"/></g><path d="M44 30l3-6 3 6-3 6z" fill="#e0f2fe"/>`;
    tm=`<path d="M4 4l10 3-6 5zM44 15l9-2-3 8z" fill="#fff" opacity=".7"/>`;ex=`<g fill="#e0f2fe" stroke="#7dd3fc" stroke-width=".6">${[22,32,44,60,70].map((x,i)=>`<path d="M${x} ${51+((x-17)*.203)}l2.2 ${6+i%3*3} 2.2-${6+i%3*3}z"/>`).join('')}</g>`}
  else if(id==='emerald'){fm=studs(58,43,'#fbbf24')+`<g transform="translate(29 23)"><path d="M0-12L10-4 6 10H-6L-10-4Z" fill="#34d399" stroke="#fbbf24" stroke-width="1.6"/><path d="M0-12L4-4 0 10-4-4Z M-10-4H10" stroke="#065f46" stroke-width=".8" fill="#6ee7b7" opacity=".8"/></g>`;sm=studs(26,43,'#d97706')}
  else if(id==='void'){bow=0;rib=0;fm=`<rect x="3" y="3" width="52" height="37" rx="3" fill="none" stroke="${shd(a,.2)}" stroke-width="1.2"/><path d="M3 21.5H55" stroke="#a5b4fc" stroke-width="1.6"/><circle cx="29" cy="21.5" r="6" fill="#0f172a" stroke="#a5b4fc" stroke-width="1.6"/><circle cx="29" cy="21.5" r="2.6" fill="#a5b4fc"><animate attributeName="opacity" values="1;.35;1" dur="2s" repeatCount="indefinite"/></circle>${[[6,6],[52,6],[6,37],[52,37]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#cbd5e1"/>`).join('')}`;
    sm=`<path d="M0 21.5H26" stroke="#a5b4fc" stroke-width="1.4"/><rect x="4" y="5" width="18" height="10" rx="2" fill="none" stroke="${shd(b,.3)}"/>`;tm=`<path d="M0 13H64M32 0V26" stroke="#a5b4fc" stroke-width="1.4"/><circle cx="32" cy="13" r="4" fill="#0f172a" stroke="#a5b4fc"/>`}
  else if(id==='orichal'){fm=`<g fill="none" stroke="#fde047" stroke-width="1.3" stroke-linecap="round"><path d="M4 6q6 6 0 12q6 6 0 12q6 6 0 12"/><path d="M54 6q-6 6 0 12q-6 6 0 12q-6 6 0 12"/></g><g transform="translate(29 22)"><circle r="8" fill="#fde047" stroke="#7c2d12" stroke-width="1"/>${Array.from({length:12},(_,k)=>`<path d="M0-9.5L1.4-13H-1.4Z" fill="#fde047" transform="rotate(${k*30})"/>`).join('')}<circle r="3.2" fill="#f97316"/></g>`;tm=`<g fill="none" stroke="#fde047" stroke-width="1.1"><path d="M6 13q8-8 16 0t16 0 16 0"/></g>`}
  else if(id==='candy'){fm=Array.from({length:8},(_,k)=>`<path d="M${k*9-10} 43L${k*9+8} 0" stroke="${r}" stroke-width="3.5" opacity=".55"/>`).join('')+`<circle cx="12" cy="30" r="4" fill="#fde047" stroke="#fff"/><circle cx="46" cy="12" r="3.4" fill="#a78bfa" stroke="#fff"/>`;sm=Array.from({length:5},(_,k)=>`<path d="M${k*8-6} 43L${k*8+6} 0" stroke="${r}" stroke-width="3" opacity=".45"/>`).join('');bow=2}
  else if(id==='pharaoh'){rib=0;bow=4;/* حجر رملي منقوش: جعران مجنّح أزرق في النص، وشريط هيروغليفي فوق وتحت، وخرطوش على الجنب، وهرم دهب على الغطا */
    const gl=(y)=>[4,12,20,28,36,44,52].map((x,k)=>k%3===0?`<circle cx="${x}" cy="${y+3}" r="1.9" fill="none" stroke="#7c4a12" stroke-width=".8"/><circle cx="${x}" cy="${y+3}" r=".6" fill="#7c4a12"/>`:k%3===1?`<path d="M${x-2} ${y+3}q2-3 4 0q-2 2-4 0z" fill="none" stroke="#7c4a12" stroke-width=".8"/><circle cx="${x}" cy="${y+3}" r=".7" fill="#7c4a12"/>`:`<path d="M${x-1.8} ${y+5}l1.8-4.4 1.8 4.4" fill="none" stroke="#7c4a12" stroke-width=".9"/>`).join('');
    fm=`<rect x="0" y="0" width="58" height="7" fill="#d4a656"/><rect x="0" y="36" width="58" height="7" fill="#d4a656"/>${gl(.5)}${gl(36.5)}
     <g transform="translate(29 22)"><path d="M-22 9L-14-1-6 9Z M6 9L14-1 22 9Z" fill="#d4a656" stroke="#92400e" stroke-width=".8" stroke-linejoin="round"/>
     <ellipse cy="1.5" rx="7" ry="8.5" fill="#1d4ed8" stroke="#0b2a6b" stroke-width="1"/><path d="M-6.4-1Q0 1.5 6.4-1" fill="none" stroke="#0b2a6b" stroke-width=".9"/><path d="M-3 3q3 2.5 6 0" fill="none" stroke="#93c5fd" stroke-width=".8" opacity=".8"/><ellipse cy="-8" rx="3.6" ry="2.4" fill="#1d4ed8" stroke="#0b2a6b"/><circle cy="-13" r="3.2" fill="#ef4444" stroke="#92400e" stroke-width=".7"/><path d="M-6.5 5q-3 1-3.5 4M6.5 5q3 1 3.5 4" fill="none" stroke="#0b2a6b" stroke-width="1" stroke-linecap="round"/></g>`;
    sm=`<ellipse cx="13" cy="21.5" rx="7" ry="15" fill="#f5d99a" stroke="#92400e" stroke-width="1.4"/><path d="M8 37.5h10" stroke="#92400e" stroke-width="1.6"/><path d="M10 13q1.5-2 3 0t3 0M11 22q2-3 4 0q-2 2-4 0zM10.5 30l2.5-5 2.5 5" stroke="#7c4a12" stroke-width=".9" fill="none"/>`;
    tm=`<rect x="0" y="0" width="64" height="26" fill="none" stroke="#c99a46" stroke-width="2.4"/><path d="M8 13h48" stroke="#c99a46" stroke-width=".8" stroke-dasharray="2 2"/>`}
  else if(id==='nebula'){const st=(w,h,n,sd)=>Array.from({length:n},(_,k)=>{const x=(k*37+sd)%w,y=(k*23+sd*3)%h;return`<circle cx="${x}" cy="${y}" r="${k%4?.7:1.3}" fill="#fff"/>`}).join('');
    fm=`<ellipse cx="30" cy="22" rx="24" ry="9" fill="#22d3ee" opacity=".25" transform="rotate(-18 30 22)"/><ellipse cx="30" cy="22" rx="14" ry="4" fill="#f0abfc" opacity=".45" transform="rotate(-18 30 22)"/>`+st(58,43,14,5);sm=st(26,43,6,3);tm=st(64,26,9,7)}
  else if(id==='royal'){fm=`<rect x="0" y="0" width="58" height="43" fill="none" stroke="${r}" stroke-width="3"/><rect x="4" y="4" width="50" height="35" fill="none" stroke="${r}" stroke-width=".8" opacity=".7"/>`+[[4,4],[54,4],[4,39],[54,39]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${r}"/>`).join('');sm=`<rect width="26" height="43" fill="none" stroke="${r}" stroke-width="2.4"/>`;tm=`<rect width="64" height="26" fill="none" stroke="${r}" stroke-width="2.4"/>`}
  else if(id==='cosmic'){const st=(w,h,n,sd)=>Array.from({length:n},(_,k)=>`<circle cx="${(k*37+sd)%w}" cy="${(k*23+sd*3)%h}" r="${k%4?.7:1.3}" fill="#fff"/>`).join('');rib=0;bow=3;
    fm=`<ellipse cx="30" cy="22" rx="26" ry="10" fill="#7c3aed" opacity=".35" transform="rotate(-14 30 22)"/>`+st(58,43,16,4)+`<rect x="26" y="0" width="6" height="43" fill="${r}" opacity=".9"/><rect x="28" y="0" width="2" height="43" fill="#fff"/>`;sm=st(26,43,7,2)+`<rect x="11" y="0" width="4" height="43" fill="${r}" opacity=".8"/>`;tm=st(64,26,10,6)+`<rect x="0" y="11" width="64" height="4" fill="${r}"/><rect x="30" y="0" width="4" height="26" fill="${r}"/>`}
  else{fm=`<path d="M0 0L58 43" stroke="#fff" stroke-width="10" opacity=".08"/>`;}
  const frontRib=rib?`<rect x="25" y="0" width="8" height="43" fill="${r}"/><rect x="25" y="0" width="2" height="43" fill="#fff" opacity=".35"/>`:'',sideRib=rib?`<rect x="10" y="0" width="6" height="43" fill="${shd(r,-.18)}"/>`:'';
  const topRib=rib?`<rect x="0" y="9.5" width="64" height="7" fill="${shd(r,.1)}"/><rect x="28.5" y="0" width="7" height="26" fill="${shd(r,.1)}"/>`:'';
  const lfRib=rib?`<rect x="28" y="0" width="8" height="10" fill="${shd(r,-.05)}"/>`:'',lsRib=rib?`<rect x="10" y="0" width="6" height="10" fill="${shd(r,-.25)}"/>`:'';
  const bowS=bow===4?`<g transform="translate(62 46)"><path d="M-14 2L0-16 14 2Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/><path d="M0-16L14 2 4 4Z" fill="#d97706"/><path d="M-9-4h11M-5-9h7" stroke="#92400e" stroke-width=".7"/><path d="M-4-16.5l4-4 4 4z" fill="#fef3c7"/></g>`:bow===3?`<g transform="translate(62 45)"><circle cy="-6" r="9" fill="${r}" opacity=".35"/><circle cy="-6" r="5.5" fill="#fff" stroke="${r}" stroke-width="2"/><path d="M-12-6h24M0-18V6" stroke="${r}" stroke-width="1" opacity=".7"/></g>`:bow===2?`<g transform="translate(62 44)"><circle cy="-13" r="9" fill="#fff" stroke="${r}" stroke-width="2"/><path d="M0-13m-6 0a6 6 0 1 0 12 0a4 4 0 1 0-8 0a2 2 0 1 0 4 0" fill="none" stroke="${b}" stroke-width="1.8"/><path d="M0-4V3" stroke="#fde68a" stroke-width="2.4"/></g>`
    :bow?`<g transform="translate(62 45)"><path d="M0 0C-6-12-22-12-18-3-16 2-6 2 0 0Z" fill="${r}" stroke="${shd(r,-.35)}" stroke-width="1.2"/><path d="M0 0C6-12 22-12 18-3 16 2 6 2 0 0Z" fill="${shd(r,-.08)}" stroke="${shd(r,-.35)}" stroke-width="1.2"/><path d="M-3 1l-7 11 4-1 2 4 4-12zM3 1l6 11-4-1-1 4-4-12z" fill="${shd(r,-.15)}"/><ellipse cx="0" cy="-.5" rx="4" ry="3.2" fill="${shd(r,.15)}" stroke="${shd(r,-.35)}" stroke-width="1"/><path d="M-12-6q-3-2-2-4" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/></g>`:'';
  const defs=`<defs><linearGradient id="${u}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shd(a,.12)}"/><stop offset="1" stop-color="${a}"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${dk}"/></linearGradient><clipPath id="${u}cf"><rect width="58" height="43"/></clipPath><clipPath id="${u}cs"><rect width="26" height="43"/></clipPath><clipPath id="${u}ct"><rect width="64" height="26"/></clipPath></defs>
  `,body=`<ellipse cx="62" cy="111" rx="50" ry="7" fill="#000" opacity=".18"/>
  <path d="M20 57L78 69 78 112 20 100Z" fill="url(#${u}f)"/><g transform="${FRONT}" clip-path="url(#${u}cf)">${fm}${frontRib}${emb!=null&&emb!==''?`<circle cx="29" cy="21.5" r="10.5" fill="#fffaf0" stroke="${shd(r,-.3)}" stroke-width="2"/><text x="29" y="${String(emb).length>2?25:26}" text-anchor="middle" font-size="${String(emb).length>2?9:12}" font-family="Lalezar,LalezarL,sans-serif" fill="${shd(b,-.3)}">${esc(String(emb))}</text>`:''}</g>
  <path d="M78 69L104 57 104 100 78 112Z" fill="url(#${u}s)"/><g transform="${SIDE}" clip-path="url(#${u}cs)">${sm}${sideRib}</g>
  <path d="M20 100L78 112 104 100" fill="none" stroke="${dk}" stroke-width="1.4" stroke-linejoin="round"/><path d="M78 69V112" stroke="${dk}" stroke-width=".8" opacity=".6"/>
  `,lid=`<path d="M17 57L81 70 81 60 17 47Z" fill="${shd(a,-.05)}"/><g transform="${LFRONT}">${lfRib}</g><path d="M17 57L81 70" stroke="#000" stroke-width="1" opacity=".22"/>
  <path d="M81 70L107 58 107 48 81 60Z" fill="${shd(b,-.12)}"/><g transform="${LSIDE}">${lsRib}</g>
  <path d="M17 47L43 35 107 48 81 60Z" fill="${lt}"/><g transform="${TOP}" clip-path="url(#${u}ct)">${tm}${topRib}</g><path d="M17 47L43 35 107 48" fill="none" stroke="#fff" stroke-width="1" opacity=".45"/>${ex}${bowS}`;
  const S=(c,x)=>`<svg class="${c}" viewBox="0 0 124 124" aria-hidden="true">${defs}${x}</svg>`;
  /* منظر من قدّام (لأنيميشن الفتح): نفس الزخرفة بس الصندوق مستقيم، والغطا باين من فوق شوية */
  if(part==='front'){const embS=emb!=null&&emb!==''?`<circle cx="29" cy="21.5" r="10.5" fill="#fffaf0" stroke="${shd(r,-.3)}" stroke-width="2"/><text x="29" y="${String(emb).length>2?25:26}" text-anchor="middle" font-size="${String(emb).length>2?9:12}" font-family="Lalezar,LalezarL,sans-serif" fill="${shd(b,-.3)}">${esc(String(emb))}</text>`:'';
    const F='matrix(1.379 0 0 1.163 22 62)',LF='matrix(1.375 0 0 1.2 18 50)',TP='matrix(1 0 0 .385 30 40)',d2=defs.replace('</defs>',`<clipPath id="${u}tp"><path d="M18 50L30 40H94L106 50Z"/></clipPath></defs>`),S2=x=>`<svg class="bxp" viewBox="0 0 124 124" aria-hidden="true">${d2}${x}</svg>`;
    const fb=`<ellipse cx="62" cy="114" rx="46" ry="5" fill="#000" opacity=".2"/><path d="M22 62H102V109Q102 112 99 112H25Q22 112 22 109Z" fill="url(#${u}f)"/><g transform="${F}" clip-path="url(#${u}cf)">${fm}${frontRib}${embS}</g>
      <path d="M95 62V112" stroke="#000" stroke-width="9" opacity=".09"/><path d="M27 62V112" stroke="#fff" stroke-width="3" opacity=".14"/><path d="M22 109Q22 112 25 112H99Q102 112 102 109V62M22 62V109" fill="none" stroke="${dk}" stroke-width="1.4"/>`;
    const fl=`<path d="M18 50L30 40H94L106 50Z" fill="${lt}"/><g clip-path="url(#${u}tp)"><g transform="${TP}">${tm}${topRib}</g></g><path d="M18 50L30 40H94L106 50" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
      <path d="M18 50H106V60Q106 62 104 62H20Q18 62 18 60Z" fill="${shd(a,-.06)}"/><g transform="${LF}">${lfRib}</g><path d="M18 62H106" stroke="#000" stroke-width="1.2" opacity=".28"/><path d="M18 50H106V62H18Z" fill="none" stroke="${dk}" stroke-width="1"/>${bowS}`;
    const hole=`<path d="M22 62L32 54H92L102 62Z" fill="${shd(b,-.62)}"/><path d="M32 54H92" stroke="${shd(b,-.3)}" stroke-width="2"/><path d="M22 62L32 54M102 62L92 54" stroke="${shd(b,-.45)}" stroke-width="1.2"/>`;
    return{rear:S2(hole),fore:S2(fb),lid:S2(fl)}}
  if(part){const hole=`<path d="M20 57L46 45 104 57 78 69Z" fill="${shd(b,-.6)}"/><path d="M20 57L46 45 104 57" fill="none" stroke="${shd(b,-.3)}" stroke-width="3"/><path d="M46 45V58L20 57M46 58L104 57" stroke="${shd(b,-.45)}" stroke-width="1.2" fill="none"/>`;
    return{rear:S('bxp',hole),fore:S('bxp',body),lid:S('bxp',lid)}}
  return S('bxart',body+lid)}
const BXKIND={day:['classic',{a:'#ff5a4f',b:'#a9201a',r:'#f2c230'}],ms:['classic',{a:'#34d3bd',b:'#0b5e57',r:'#fff1c2'}],lv:['classic',{a:'#4c6ef5',b:'#16216b',r:'#ffc94a'}],
  wood:['pirate',{a:'#c98a55',b:'#6b3b1a',r:'#4b4f58'}],royal:['royal',{a:'#9b5cf6',b:'#3a0a6b',r:'#ffd45a'}],cosmic:['cosmic',{a:'#3c3a9e',b:'#0b0828',r:'#2ee6ff'}],big:['classic',{a:'#9b6bff',b:'#3d1d9a',r:'#ffd45a'}]};
/* أي صندوق في اللعبة: لو له نوع (هدية يوم، مهام، صندوق مشترى) بشكله، وإلا الصندوق اللي إنت لابسه */
function boxSpec(kind,big){if(kind&&BXKIND[kind])return BXKIND[kind];const e=P.eq&&P.eq.box;if(e&&e!=='classic'&&BOXK[e])return[e,BOXK[e]];return big?BXKIND.big:['classic',BOXK.classic]}
function packPat(id,s,u){const a=s.a,b=s.b,r=s.r,pt=s.pt||'';let pat='';
  const W=60,H=78;
  if(id==='kraft')pat=Array.from({length:26},(_,k)=>`<path d="M${(k*17)%W} ${(k*29)%H}l${3+k%4} ${k%2?1:-1}" stroke="#6b4f3a" stroke-width=".6" opacity=".5"/>`).join('')+`<path d="M0 30Q30 36 60 28M0 34Q30 40 60 32" stroke="#e7d7c1" stroke-width="1.4" fill="none"/><path d="M44 29q4-5 7 0q-4 3-7 0zM51 29q4-5 7 0q-4 3-7 0z" fill="none" stroke="#e7d7c1" stroke-width="1.2"/>`;
  else if(id==='ice')pat=`<g fill="#fff" opacity=".35"><path d="M0 0L22 0 8 20Z"/><path d="M60 10L40 0 60 0Z"/><path d="M0 50L16 78 0 78Z"/><path d="M60 60L44 78 60 78Z"/></g><g fill="#fff" opacity=".15"><path d="M22 0L40 0 30 26Z"/><path d="M8 20L30 26 0 50Z"/></g>`;
  else if(id==='emerald'){for(let y=0;y<H;y+=10)for(let x=(y/10)%2?5:0;x<W;x+=10)pat+=`<path d="M${x} ${y-4}l4.3 2.5v5l-4.3 2.5-4.3-2.5v-5z" fill="none" stroke="#34d399" stroke-width=".7" opacity=".6"/>`}
  else if(id==='void')pat=Array.from({length:16},(_,k)=>`<circle cx="${(k*23)%W}" cy="${(k*41)%H}" r="${k%5?.6:1.2}" fill="#fff"/>`).join('')+`<path d="M58 6L20 44" stroke="url(#${u}m)" stroke-width="3.5" stroke-linecap="round"/><circle cx="20" cy="44" r="4" fill="#a5b4fc"/><circle cx="20" cy="44" r="2" fill="#fff"/>`;
  else if(id==='orichal')pat=`<g fill="none" stroke="#fde047" stroke-width="1" opacity=".8"><path d="M4 10q8 8 0 16q8 8 0 16q8 8 0 16q8 8 0 16"/><path d="M56 10q-8 8 0 16q-8 8 0 16q-8 8 0 16q-8 8 0 16"/></g>`;
  else if(id==='nebula')pat=`<ellipse cx="30" cy="38" rx="30" ry="12" fill="#f0abfc" opacity=".3" transform="rotate(-30 30 38)"/><ellipse cx="30" cy="38" rx="18" ry="5" fill="#22d3ee" opacity=".35" transform="rotate(-30 30 38)"/>`+Array.from({length:14},(_,k)=>`<circle cx="${(k*19+3)%W}" cy="${(k*31+5)%H}" r="${k%4?.6:1.3}" fill="#fff"/>`).join('');
  else if(pt==='stripe')pat=Array.from({length:10},(_,k)=>`<path d="M${k*12-30} ${H}L${k*12+20} 0" stroke="${r}" stroke-width="4" opacity=".55"/>`).join('');
  else if(pt==='dots'){for(let y=4;y<H;y+=10)for(let x=(y/10|0)%2?8:3;x<W;x+=10)pat+=`<circle cx="${x}" cy="${y}" r="2.2" fill="${r}" opacity=".8"/>`}
  else if(pt==='check'){for(let y=0;y<H;y+=10)for(let x=((y/10)%2)*10;x<W;x+=20)pat+=`<rect x="${x}" y="${y}" width="10" height="10" fill="${r}" opacity=".35"/>`}
  else if(pt==='zig')pat=[10,24,38,52,66].map(y=>`<path d="M0 ${y}${Array.from({length:10},(_,k)=>` L${k*6+3} ${y+(k%2?4:-4)}`).join('')} L60 ${y}" fill="none" stroke="${r}" stroke-width="2" opacity=".6"/>`).join('');
  else if(pt==='stars')pat=Array.from({length:9},(_,k)=>`<text x="${(k*21+6)%56}" y="${(k*17+12)%74}" font-size="${k%3?7:10}" fill="#fff" opacity=".7">★</text>`).join('');
  else pat=Array.from({length:12},(_,k)=>`<path d="M30 38L${30+40*Math.cos(k*Math.PI/6)} ${38+40*Math.sin(k*Math.PI/6)}" stroke="#fff" stroke-width="5" opacity=".06"/>`).join('');
  return pat}
function packArt(id,s){const u='pa'+(++ARTN),a=s.a,b=s.b,r=s.r,pt=s.pt||'';const pat=packPat(id,s,u),W=60,H=78;
  const crimp=(y)=>`<rect x="28" y="${y}" width="${W+4}" height="11" rx="2" fill="${shd(b,-.12)}"/><rect x="28" y="${y}" width="${W+4}" height="11" rx="2" fill="url(#${u}c)"/>`;
  return`<svg class="pkart" viewBox="0 0 124 124" aria-hidden="true"><defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shd(a,.1)}"/><stop offset="1" stop-color="${b}"/></linearGradient>
   <pattern id="${u}c" width="2.6" height="11" patternUnits="userSpaceOnUse"><rect width="1.3" height="11" fill="#000" opacity=".18"/></pattern>
   <linearGradient id="${u}sh" x1="0" y1="0" x2="1" y2="0"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <linearGradient id="${u}m" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5b4fc" stop-opacity="0"/><stop offset="1" stop-color="#a5b4fc"/></linearGradient>
   <clipPath id="${u}k"><path d="M30 20Q27 60 30 102H92Q95 60 92 20Z"/></clipPath></defs>
  <ellipse cx="62" cy="114" rx="44" ry="5" fill="#000" opacity=".16"/>
  <g transform="rotate(-14 26 80)"><rect x="6" y="46" width="38" height="54" rx="5" fill="${shd(b,-.1)}" stroke="${r}" stroke-width="2.5"/><rect x="11" y="51" width="28" height="44" rx="3" fill="url(#${u}g)"/><circle cx="25" cy="73" r="7" fill="#fff"/><text x="25" y="77" text-anchor="middle" font-size="10" fill="${b}">★</text></g>
  <path d="M30 20Q27 60 30 102H92Q95 60 92 20Z" fill="url(#${u}g)"/><g clip-path="url(#${u}k)"><g transform="translate(31 22)">${pat}</g><rect x="27" y="18" width="70" height="86" fill="url(#${u}sh)"><animate attributeName="x" values="-10;60;-10" dur="4s" repeatCount="indefinite"/></rect></g>
  <path d="M30 20Q27 60 30 102M92 20Q95 60 92 102" fill="none" stroke="#000" stroke-width="1" opacity=".18"/>
  ${crimp(11)}${crimp(100)}<path d="M28 13.5l4 3-4 3" fill="#fff" opacity=".85"/>
  <circle cx="61" cy="56" r="14" fill="${shd(b,-.35)}" stroke="${r}" stroke-width="2.5"/><text x="61" y="63" text-anchor="middle" font-size="20" font-family="Lalezar,LalezarL,sans-serif" fill="${r}">?</text>
  <rect x="43" y="77" width="36" height="11" rx="5.5" fill="${shd(b,-.35)}" opacity=".85"/><text x="61" y="85.5" text-anchor="middle" font-size="8" font-weight="900" letter-spacing="1" fill="${r}" font-family="Lalezar,LalezarL,sans-serif">STOP</text></svg>`}
const boxMini=(s,pack,id)=>{if(!id){for(const [k,v] of Object.entries(pack?PACKK:BOXK))if(v===s)id=k}return pack?packArt(id||'classic',s):boxArt(id||'classic',s)};
const kbMini=s=>`<div class="pvkb" style="--a:${s.a};--b:${s.b};--s:${s.s};--f:${s.f}">${['ح','ز','ر'].map(x=>`<span>${x}</span>`).join('')}</div>`;
const xoMini=s=>`<div class="pvxo"><span class="x">${s.x||'✕'}</span><span class="o">${s.o||'◯'}</span></div>`;
function clanEmb(id,sz){const s=CLK[id];if(!s)return'';const g='cg'+id;return`<svg viewBox="0 0 100 110" width="${sz||64}" height="${(sz||64)*1.1}" class="cemb t-${s.t}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.g[0]}"/><stop offset="1" stop-color="${s.g[1]}"/></linearGradient></defs><path d="M50 4L92 18V52C92 78 72 96 50 106C28 96 8 78 8 52V18Z" fill="url(#${g})" stroke="${s.g[1]}" stroke-width="3"/><path d="M50 14L82 25V52C82 72 67 86 50 94C33 86 18 72 18 52V25Z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>${'cmx'.includes(s.t)?'':`<path d="M30 10L50 0L70 10" fill="none" stroke="${s.g[0]}" stroke-width="3"/>`}<text x="50" y="66" text-anchor="middle" font-size="34">${s.e}</text></svg>`}
/* ---- شاشة المتجر ---- */
let SHOPT='hot';
const SHOPTABS=[['hot','⭐','مميز'],['boxes','🎁','صناديق'],['boost','⚡','مساعدات'],['wheel','🎡','العجلات'],['fx','🌟','تأثيرات'],['box','📦','صناديق وأكياس'],['xo','❌⭕','صفّها'],['kb','⌨️','الكيبورد'],['clan','🛡','العشيرة'],['cats','🗂','خانات جديدة'],['av','🦊','الأفاتارات']];
function skinCard(k,id){const it=SKINS[k][id],own=owns(k,id),on=P.eq[k]===id;const pv=k==='wheel'?wheelMini(it):k==='fx'?`<div class="pvfx f-${id}"><b>${it.ic}</b>${(it.parts||[]).slice(0,3).map((x,i)=>`<i style="--i:${i};color:${(it.col||['#fff'])[i%(it.col||['#fff']).length]}">${x}</i>`).join('')}</div>`:k==='box'?boxMini(it):k==='pack'?boxMini(it,1):k==='kb'?kbMini(it):k==='xo'?xoMini(it):clanEmb(id,64);
  return`<button type="button" class="sitem t-${it.t} ${it.ex?'ex':''} ${own?'own':''} ${on?'on':''}" data-act="buyskin" data-arg="${k}|${id}"><span class="stier">${TIERS[it.t][0]}</span>${it.ex?'<span class="sex">حصري</span>':''}<div class="spv">${pv}</div><b class="sname">${esc(it.n)}</b><span class="sbtn ${own?(on?'eq':'use'):''}">${on?'✓ مستخدم':own?'استخدم':it.p?`<i class="gem"></i>${it.p.toLocaleString('en')}`:'مجاني'}</span></button>`}
function shopSec(t,sub,body){return`<div class="ssec"><div class="ssh"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${body}</div>`}
function shop(t){shopInit();SHOPT=SHOPTABS.some(x=>x[0]===t)?t:SHOPT||'hot';const T=SHOPT;
  const grid=k=>`<div class="sgrid">${Object.keys(SKINS[k]).map(id=>skinCard(k,id)).join('')}</div>`;
  const boxes=`<div class="sbig">${Object.entries(SHOPBOX).map(([id,b])=>`<button type="button" class="sbox t-${b.t}" data-act="sbox" data-arg="${id}"><span class="stier">${TIERS[b.t][0]}</span><div class="sbic">${boxArt(BXKIND[SBK[id]][0],BXKIND[SBK[id]][1],id==='basic'?null:id==='legend'?'♛':'☄')}</div><b>${b.n}</b><small>${b.d}</small><span class="sbtn"><i class="gem"></i>${b.p.toLocaleString('en')}</span></button>`).join('')}</div>`;
  const boost=`<div class="slist">${Object.entries(BOOST).map(([k,b])=>{const st=k==='dxp'&&dxpOn()?`⏳ شغّال · ${mmss((P.dxpU||0)-tnow())}`:k==='shield'||k==='pick'?`معاك ${invN(k)}`:k==='gnx'?`بحث النهارده: ${gnState().n}/${gnLim()}`:k==='milx'?`محاولات النهارده: ${milPlays()}/${milMax()}`:k==='jun'?(jLockLeft()>0?'🔒 الرحلة مقفولة':'الرحلة مفتوحة'):'';
    return`<div class="srow"><span class="sric">${b[0]}</span><div class="srtx"><b>${b[1]}</b><small>${b[2]}</small>${st?`<em>${st}</em>`:''}</div><button type="button" class="sbtn" data-act="sboost" data-arg="${k}" ${k==='jun'&&jLockLeft()<=0?'disabled':''}><i class="gem"></i>${b[3]}</button></div>`}).join('')}
</div>`;
  const PWC={freeze:['#7dd3fc','#1e3a8a'],time:['#fcd34d','#9a3412'],swap:['#86efac','#14532d'],reveal:['#fde68a','#a16207'],double:['#f9a8d4','#831843'],shield:['#cbd5e1','#334155'],spy:['#c4b5fd','#2e1065'],secret:['#5eead4','#134e4a'],freezeOpp:['#a5f3fc','#155e75'],rewind:['#fdba74','#7c2d12']};
  const pcards=`<div class="pwgrid">${Object.entries(CARDS).map(([k,c],i)=>{const n=(P.cards||{})[k]||0,cl=PWC[k]||['#e9d5ff','#4c1d95'];return`<button type="button" class="pwc" data-act="buycard" data-arg="${k}" style="--c1:${cl[0]};--c2:${cl[1]};--d:${i*.37}s"><i class="pwfoil"></i><span class="pwno">${String(i+1).padStart(2,'0')}</span>${n?`<span class="pwcnt">×${n}</span>`:''}<span class="pwart"><i class="pwring"></i><b dir="ltr">${c[0]}</b></span><span class="pwname">${c[1]}</span><small class="pwdesc">${c[2]}</small><span class="sbtn"><i class="gem"></i>${c[3]}</span></button>`}).join('')}</div>`;
  const catsH=`<div class="slist">${Object.entries(CPACK).map(([id,p])=>{const own=P.own.cat.includes(id),ws=(D[id]||'').split('،');return`<div class="srow cat ${own?'own':''}"><span class="sric">${p[0]}</span><div class="srtx"><b>${p[1]}</b><small>${ws.length} كلمة · مثلًا: ${esc(shuffle(ws.slice(0,40)).slice(0,3).join('، '))}</small>${own?((P.catOff||[]).includes(id)?'<em style="color:var(--bad)">🔒 مقفولة بإيدك — مش هتظهر في أي لعبة</em>':'<em>✓ مفتوحة وموجودة في اختيار الخانات</em>'):''}</div>${own?`<button type="button" class="sbtn ${(P.catOff||[]).includes(id)?'':'g'}" data-act="catoff" data-arg="${id}">${(P.catOff||[]).includes(id)?'🔓 افتحها':'🔒 اقفلها'}</button>`:`<button type="button" class="sbtn" data-act="buycat" data-arg="${id}"><i class="gem"></i>${p[2]}</button>`}</div>`}).join('')}</div>`;
  const exAll=[];for(const k in SKINS)for(const id in SKINS[k])if(SKINS[k][id].ex)exAll.push([k,id]);
  const hot=shopSec('💎 حصري في المتجر','مش بتطلع من الصناديق، بتتشري من هنا بس',`<div class="sgrid">${exAll.map(([k,id])=>skinCard(k,id)).join('')}</div>`)+shopSec('🎁 الصناديق','جوايز وسكنات نادرة',boxes)+shopSec('⚡ مساعدات سريعة','',`<div class="slist">${['dxp','shield','pick'].map(k=>{const b=BOOST[k];return`<div class="srow"><span class="sric">${b[0]}</span><div class="srtx"><b>${b[1]}</b><small>${b[2]}</small></div><button type="button" class="sbtn" data-act="sboost" data-arg="${k}"><i class="gem"></i>${b[3]}</button></div>`}).join('')}</div>`)+shopSec('🌌 الأغلى في المتجر','',`<div class="sgrid">${[['wheel','nebula'],['fx','nova'],['box','nebula'],['clan','sun']].map(([k,id])=>skinCard(k,id)).join('')}</div>`);
  const body=T==='hot'?hot:T==='boxes'?shopSec('🎁 الصناديق','كل ما الصندوق أغلى الجوايز أضخم',boxes):T==='boost'?shopSec('⚡ المساعدات','',boost)+shopSec('💪 كروت القوة','بتستخدمها وإنت بتلعب · دوس على الكارت عشان تشتريه',pcards):T==='wheel'?shopSec('🎡 سكنات عجلة الحروف','شكل العجلة اللي بتلف وتختار الحرف',grid('wheel')):T==='fx'?shopSec('🌟 تأثيرات الإجابة الصح','بتظهر لما تجاوب صح في الألعاب السريعة وصفّها وحزّر فزّر',grid('fx')):
   T==='box'?shopSec('📦 شكل صندوق الهدايا','',grid('box'))+shopSec(MYSTSVG+' شكل كيس الكارت','',grid('pack')):T==='xo'?shopSec('❌⭕ علامات صفّها','بدل X وO',grid('xo')):T==='kb'?shopSec('⌨️ ألوان كيبورد حزّر فزّر','',grid('kb')):T==='clan'?shopSec('🛡 شعارات العشيرة',P.clan?'الشعار بيظهر جنب اسم عشيرتك':'اعمل عشيرة عشان تستخدم الشعار',grid('clan')):T==='cats'?shopSec('🗂 خانات جديدة','كل خانة بقاموس خاص بيها وبتشتغل في كل الألعاب',catsH):'<div class="avtab">'+avatarsHTML()+'</div>';
  show(`<div class="shopw"><div class="shead"><div><h2>🛍 المتجر</h2><small>${dxpOn()?'<span class="dxpb">⚡×2 XP شغّال</span>':'اصرف عملاتك على حاجات جامدة'}</small></div><div class="swal"><i class="gem"></i><b>${P.coins.toLocaleString('en')}</b></div></div>
   <div class="stabs">${SHOPTABS.map(([k,ic,n])=>`<button type="button" class="${T===k?'on':''}" data-act="shopt" data-arg="${k}"><span>${ic}</span>${n}</button>`).join('')}</div><div class="sbody">${body}</div></div>`,'avatars');
  try{const o=document.querySelector('.stabs .on');if(o)o.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}
const gnLim=()=>GLIM+((gnState().x)||0);
const milMax=()=>2+(((P.mil||{})[today()]||{}).x||0);
Object.assign(A,{shopt:t=>{SHOPT=t;shop(t);window.scrollTo(0,0)},buyskin:a=>{const [k,id]=String(a).split('|');buySkin(k,id)},sbox:id=>ask(`تفتح «${SHOPBOX[id].n}»؟`,`${SHOPBOX[id].p} عملة`,()=>openShopBox(id),'افتحه','لأ'),sboost:k=>buyBoost(k),buycat:id=>buyCat(id),
  ubuy:k=>{buyBoost(k,true);if(k==='milx')mil();else if(k==='jun')journey();else if(k==='gnx')genie()},usepick:()=>usePick()});

/* ====== 📜 قواعد + شرح + أسئلة الإضافات الجديدة ====== */
(function(){try{
 const M=id=>MODES.find(m=>m.id===id),add=(id,a)=>{const m=M(id);if(m)a.forEach(r=>{if(!m.rules.includes(r))m.rules.push(r)})};
 add('basics',['✋ كارت «اختار الحرف»: بدل ما العجلة تختار، إنت تختار الحرف بنفسك. بيشتغل لوحدك وضد الكمبيوتر وفي التدريب.','🌟 لو اشتريت تأثير للإجابة الصح من المتجر، بيظهر كل ما تجاوب صح في أي لعبة.']);
 add('mil',['💰 لو محاولات النهارده خلصت، تقدر تشتري محاولة زيادة بـ800 عملة من الزرار اللي تحت العداد أو من المتجر.']);
 add('journey',['🔓 لو الرحلة مقفولة تقدر تفكّها على طول بـ250 عملة من الزرار اللي تحت العداد.']);
 add('chain',['🛡 درع السلسلة: لو معاك درع وغلطت، بيحميك مرة واحدة في السلسلة ومبتخسرش روح. بيتشترى من المتجر بـ300.']);
 add('levels',['⚡ دبل XP: من المتجر بـ400، ولمدة ساعة كل الـXP اللي بتكسبه بيتضاعف.']);
 add('gx',['🎨 تقدر تغيّر شكل علامات X وO من المتجر: نار وميه، نجمة وقمر، برق وتلج، وغيرهم.']);
 add('wd',['⌨️ تقدر تغيّر ألوان الكيبورد من المتجر، وألوان الأخضر والأصفر والأحمر بتفضل زي ما هي عشان متتلخبطش.']);
 add('cages',['🧞 لو الجني خلّص الـ10 بحث بتوع النهارده، تقدر تشتري بحث زيادة بـ100 عملة.']);
 const sh=M('shop');
 if(sh){sh.n='المتجر والسكنات والمساعدات';sh.rules=[
  '🛍 المتجر فيه 11 قسم: مميز، صناديق، مساعدات، العجلات، التأثيرات، الصناديق والكروت، صفّها، الكيبورد، العشيرة، الخانات، والأفاتارات.',
  '💎 كل سكن ليه ندرة: عادي ← نادر ← ملحمي ← أسطوري ← خرافي ← كوني. كل ما الندرة تعلى الشكل يبقى أجمد والسعر أغلى.',
  '🎡 سكنات عجلة الحروف بتغيّر شكل العجلة اللي بتلف وتختار الحرف، من «نحاس عتيق» 300 لحد «دوامة الألوان» 12000.',
  '🌟 تأثيرات الإجابة الصح: شرارات، كونفيتي، لهب، برق، زمرد، ونوفا 10000. بتظهر في كل الألعاب.',
  '📦 شكل صندوق الهدايا وكيس الكارت بيتغيّر في كل مرة تفتح صندوق أو كارت.',
  '🔁 أي سكن اشتريته بيفضل بتاعك على طول، وتقدر ترجع لأي واحد منهم بزرار «استخدم».',
  '🎁 صندوق الحظ (300): غالبًا جوايز عادية، وأحيانًا جوايز ضخمة جدًا. الأسطوري (2000) فيه سكن نادر مضمون، والكوني (6000) فيه سكن ملحمي أو أعلى مضمون.',
  '⚡ المساعدات: دبل XP ساعة (400)، درع السلسلة (300)، كارت اختار الحرف (150)، بحث زيادة للجني (100)، محاولة زيادة في المليون (800)، وفك قفل الرحلة (250).',
  '🗂 الخانات المقفولة: كل خانة بـ500 عملة وليها قاموس خاص وبحث ذكي، وبعد ما تفتحها بتظهر في اختيار الخانات والمساعد والجني.',
  '🛡 شعارات العشيرة من 300 لـ38000، وبتظهر جنب اسم عشيرتك لكل الأعضاء.',
  'كروت القوة: تجميد الوقت، وقت إضافي، تبديل الحرف، كشف إجابة، دبل النقط وغيرهم.',
  '📒 دفتر كلماتي بيحفظ كل إجابة نموذجية شفتها، و🧞 الجني بيديك 10 بحث في اليوم.'];
  const dk=h=>()=>`<div class="mock tshop">${h}</div>`;
  const W=['copper','emerald','nebula'].map(k=>WSK[k]),T=k=>`<span class="ttier t-${k}">${TIERS[k][0]}</span>`;
  sh.vars=[{n:'🧭 الأساسيات',base:1,steps:sh.steps||[]},
   {n:'🎨 السكنات',steps:[
    ['الندرة','كل سكن ليه ندرة، وكل ما تعلى الشكل يبقى أجمد والسعر أغلى.',dk(`<div class="trow">${['c','r','e','l','m','x'].map(T).join('')}</div>`)],
    ['عجلة الحروف','شكل العجلة اللي بتلف في كل جولة.',dk(`<div class="trow">${W.map(wheelMini).join('')}</div>`)],
    ['تأثير الإجابة الصح','بيطلع حوالين إجابتك لما تبقى صح.',dk(`<div class="trow">${['spark','flame','nova'].map(k=>`<div class="pvfx"><b>${FXK[k].ic||'🌟'}</b>${(FXK[k].parts||['🌟']).slice(0,3).map((p,i)=>`<i style="--i:${i}">${p}</i>`).join('')}</div>`).join('')}</div>`)],
    ['الصندوق والكيس','شكل صندوق الهدايا وكيس الكارت.',dk(`<div class="trow">${boxMini(BOXK.emerald)}${boxMini(PACKK.nebula,1)}</div>`)],
    ['صفّها والكيبورد','علامات X وO في صفّها، وألوان كيبورد حزّر فزّر.',dk(`<div class="trow">${xoMini(XOK.astro)}${kbMini(KBK.neon)}</div>`)],
    ['استخدم','أي حاجة اشتريتها بتفضل بتاعك، وتبدّل بينهم بزرار «استخدم».',dk(`<div class="trow"><span class="sbtn use">استخدم</span><span class="sbtn eq">✓ مستخدم</span></div>`)]]},
   {n:'🎁 الصناديق',steps:Object.values(SHOPBOX).map(b=>[b.n+' · '+b.p,b.d,dk(`<div class="trow"><span style="font-size:54px">${b.ic}</span>${T(b.t)}</div>`)])},
   {n:'⚡ المساعدات',steps:Object.entries(BOOST).map(([k,b])=>[b[1],b[2]+(k==='milx'||k==='jun'||k==='gnx'?'. وبتلاقيها كمان تحت العداد لما يكون مقفول.':'.'),dk(`<div class="trow"><span style="font-size:42px">${b[0]}</span><span class="sbtn"><i class="gem"></i>${b[3]}</span></div>`)])},
   {n:'🗂 الخانات',steps:[['خانات مقفولة','فيه خانات جديدة مقفولة بقفل 🔒، وكل واحدة بـ500 عملة.',dk(`<div class="trow" style="flex-wrap:wrap">${Object.values(CPACK).map(p=>`<span class="chip lockc">🔒 ${p[1]}</span>`).join('')}</div>`)],
    ['قاموس خاص','كل خانة ليها قاموس خاص وبحث ذكي يتأكد من إجاباتك.',dk(`<div class="trow"><span class="chip">⚽ الأهلي</span><span class="chip">🏛 القاهرة</span><span class="chip">🎻 كمان</span></div>`)],
    ['بعد ما تفتحها','بتظهر في اختيار الخانات وفي الجني والمساعد زي أي خانة.',dk(`<div class="trow"><span class="chip on">✓ نادي كرة قدم</span></div>`)]]}];
  sh.steps=sh.vars[0].steps}
 if(!M('clan')){const k=MODES.findIndex(m=>m.id==='arena'||m.id==='friends');MODES.splice(k>=0?k+1:MODES.length,0,{id:'clan',ic:'🛡',n:'العشيرة',
  rules:['اعمل عشيرة بـ50 عملة وسمّيها واختار لها رمز، أو اطلب تدخل عشيرة بكودها.','صاحب العشيرة بيوافق على طلبات الانضمام وبيبعت دعوات.','كل الأعضاء بيشوفوا بعض وإحصائياتهم.','🛡 تقدر تشتري شعار جاهز من المتجر (من 300 لـ50000)، وبيظهر في صفحة العشيرة وعلى زرارها في الرئيسية.'],
  steps:[['اعمل عشيرة','اسم من اختيارك ورمز، بـ50 عملة.',()=>mkx.chips(['🛡 اعمل عشيرة','🔑 ادخل بكود'])],['الأعضاء','ضيف صحابك أو وافق على طلباتهم.',()=>mkx.list(['تست (صاحب العشيرة)','صاحبي','صاحبتي'])],['الشعار','اشتري شعار جاهز من المتجر وكل الأعضاء يشوفوه.',()=>`<div class="mock tshop"><div class="trow">${['copper','emerald','phoenix','sun'].map(k=>clanEmb(k,52)).join('')}</div></div>`]]});TUTGO.clan=()=>clanScreen()}
 TUTGO.shop=()=>shop('hot');
 KB.unshift(
  [['سكن','سكنات','شكل العجله','عجله الحروف','لون العجله'],'🎡 سكنات عجلة الحروف في 🛍 المتجر ← «العجلات»: من «نحاس عتيق» 300 لحد «دوامة الألوان» 12000، وكل واحدة أجمد من اللي قبلها.',['🎡 سكنات العجلة','shopt:wheel']],
  [['تاثير','تاثيرات','احتفال','الاجابه الصح','شرارات','كونفيتي'],'🌟 تأثيرات الإجابة الصح في المتجر ← «تأثيرات»: بتطلع حوالين إجابتك كل ما تجاوب صح في أي لعبة.',['🌟 التأثيرات','shopt:fx']],
  [['شكل الصندوق','شكل الكارت','كيس الكارت','شكل الكيس'],'📦 شكل صندوق الهدايا وكيس الكارت بيتغيّروا من المتجر ← «صناديق وكروت»، وبيظهروا كل مرة تفتح صندوق أو كارت.',['📦 الأشكال','shopt:box']],
  [['علامات','اكس او','ايموجي','علامه صفها'],'❌⭕ علامات صفّها بتتغيّر من المتجر ← «صفّها»: نار وميه، نجمة وقمر، برق وتلج، تاج وجوهرة، وكوكب ومذنّب.',['❌⭕ العلامات','shopt:xo']],
  [['كيبورد','لوحه المفاتيح','الوان الكيبورد'],'⌨️ ألوان كيبورد حزّر فزّر من المتجر ← «الكيبورد»، وألوان الأخضر والأصفر والأحمر بتفضل زي ما هي.',['⌨️ الكيبورد','shopt:kb']],
  [['صندوق الحظ','اشتري صندوق','الصندوق الاسطوري','صندوق النيزك','صندوق كوني'],'🎁 صندوق الحظ (300) غالبًا جوايز عادية وأحيانًا ضخمة جدًا. الأسطوري (2000) فيه سكن نادر مضمون، والكوني (6000) فيه سكن ملحمي أو أعلى.',['🎁 الصناديق','shopt:boxes']],
  [['دبل اكس بي','دبل xp','xp مضاعف','اكس بي مضاعف','ضاعف','دبل','xp','اكس بي'],'⚡ دبل XP بـ400 من المتجر ← «مساعدات»: لمدة ساعة كل الـXP اللي بتكسبه بيتضاعف.',['⚡ المساعدات','shopt:boost']],
  [['درع','درع السلسله'],'🛡 درع السلسلة بـ300: لو غلطت في السلسلة بيحميك مرة ومبتخسرش روح.',['🛡 المساعدات','shopt:boost']],
  [['اختار الحرف','كارت اختار','اختار حرف'],'✋ كارت اختار الحرف بـ150: في جولة لوحدك أو ضد الكمبيوتر أو التدريب، دوس «استخدم كارت اختار الحرف» تحت العجلة واختار الحرف بنفسك.',['✋ المساعدات','shopt:boost']],
  [['بحث زياده','الجني خلص','الجني تعب','بحث اضافي'],'🧞 لو الجني خلّص الـ10 بحث، تقدر تشتري بحث زيادة بـ100 من تحت رسالة الجني أو من المتجر.',['🧞 المساعدات','shopt:boost']],
  [['محاوله زياده','محاوله تالته','المليون خلص','محاولات المليون','مليون','خلص','خلصت','زياده'],'💰 لو محاولات المليون خلصت، اشتري محاولة زيادة بـ800 من الزرار اللي تحت العداد أو من المتجر.',['💰 المساعدات','shopt:boost']],
  [['فك القفل','فك قفل','افتح الرحله','فك الرحله'],'🔓 لو الرحلة مقفولة، فكّها على طول بـ250 من الزرار اللي تحت العداد.',['🔓 المساعدات','shopt:boost']],
  [['شعار','شعار العشيره','لوجو','رمز العشيره'],'🛡 شعارات العشيرة الجاهزة في المتجر ← «العشيرة»، من 300 لـ50000، وبتظهر لكل الأعضاء.',['🛡 الشعارات','shopt:clan']],
  [['خانات مقفوله','خانه مقفوله','باكات','باكه','قفل','نادي','عاصمه','اله موسيقيه','عضو','اداه'],'🗂 فيه خانات جديدة مقفولة: نادي كرة قدم، عاصمة، مكان في مصر، آلة موسيقية، عضو في الجسم، لعبة، وأداة. كل واحدة بـ500 وليها قاموس خاص.',['🗂 الخانات','shopt:cats']],
  [['ندره','نادر','ملحمي','اسطوري','خرافي','كوني','الفرق'],'💎 الندرة من الأقل للأعلى: عادي ← نادر ← ملحمي ← أسطوري ← خرافي ← كوني. كل ما تعلى الشكل أجمد والسعر أغلى.',['🛍 المتجر','shopt:hot']],
  [['متجر','اشتري','اصرف','عملات كتير','فلوسي'],'🛍 في المتجر تصرف عملاتك على سكنات العجلة والتأثيرات والصناديق والمساعدات والخانات الجديدة وشعارات العشيرة.',['🛍 المتجر','shopt:hot']]);
 KB.forEach(e=>{if(e[0].includes('الرحله مقفوله')&&!/250/.test(e[1]))e[1]+=' ولو مش عايز تستنى، فكّها بـ250 عملة من الزرار اللي تحت العداد.'});
 HSUG.push('إزاي أغيّر شكل العجلة؟','إيه اللي في صندوق الحظ؟','دبل XP بيعمل إيه؟','إزاي أفتح خانة مقفولة؟','إزاي أحط شعار للعشيرة؟','إيه هو درع السلسلة؟','المليون خلص أعمل إيه؟','إيه الفرق بين نادر وأسطوري؟');
 const og=A.hgo;A.hgo=x=>{if(String(x).startsWith('shopt:'))return shop(x.slice(6));return og(x)};
}catch(e){console.error(e)}})();

/* ====== 🧩 مبارزة حزّر فزّر (على نفس الموبايل أو أونلاين) ====== */
let WDD=null;
function wdDuelOpen(){document.querySelectorAll('.cover.askc').forEach(c=>c.remove());const d=document.createElement('div');d.className='cover askc';
  d.innerHTML=`<div class="card"><h3>👥 مبارزة على نفس الموبايل</h3><p class="small mute" style="margin:4px 0 10px">نفس الكلمة ليكم انتو الاتنين، وكل واحد يخمّن في دوره على نفس اللوحة. اللي يحلّها الأول ياخد الجولة.</p>
  <input type="text" id="wdp2" maxlength="16" placeholder="اسم صاحبك" value="${esc(P.set.gxp2||'')}"><div class="seg" style="margin:10px 0">${[3,5].map(n=>`<button type="button" data-wr="${n}" class="${(P.set.wdr||3)===n?'on':''}">${n} جولات</button>`).join('')}</div>
  <div class="grid2"><button class="btn y" data-wgo="1">يلا نبدأ</button><button class="btn g" data-wx="1">إلغاء</button></div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{const r=e.target.closest('[data-wr]');if(r){P.set.wdr=+r.dataset.wr;d.querySelectorAll('[data-wr]').forEach(b=>b.classList.toggle('on',b===r));return}
    if(e.target===d||e.target.closest('[data-wx]')){d.remove();return}
    if(e.target.closest('[data-wgo]')){P.set.gxp2=str(($('#wdp2')||{}).value||'',16).trim();save();d.remove();wdDuelStart(false)}})}
function wdDuelStart(online,ex){if(!online)CHC='';if(WD&&!WD.duel&&!WD.done)WDSOLO=WD;if(WD&&WD.duel)clearInterval(WD.ttm);const me={name:P.name,avatar:P.avatar,id:P.id,me:true};let pl,meI=0;
  if(ex){pl=ex.players;meI=ex.you}
  else if(online){const o=G0players()[1]||{name:'صاحبك',avatar:'🙂'};pl=[me,{name:o.name,avatar:o.avatar,id:o.id,cid:o.cid,ph:o.ph||'',photo:o.photo||o.ph||''}];NET.inLobby=false;addRecent(NET.lobby)}
  else pl=[me,{name:P.set.gxp2||'صاحبك',avatar:AVS[(AVS.indexOf(P.avatar)+5)%AVS.length]||'🙂'}];
  WDD={online:!!online,host:online?!!NET.host:true,pl,meI,R:ex?ex.R:(P.set.wdr||3),rnd:0,sc:[0,0],first:Math.random()<.5?0:1,over:false};bump('wdDuels');save();
  wdDuelRound(ex)}
