/* ====== الأقفاص ====== */

/* ====== أنيميشن الفتح ====== */
let FXT=[];const fxClear=()=>{FXT.forEach(clearTimeout);FXT=[]};const fxAt=(t,f)=>FXT.push(setTimeout(f,t));
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('lowfx');
function burst(host,n=40,o={}){if(RM())n=Math.min(n,8);const cs=o.colors||['#ffc233','#e0392b','#c6ff3d','#40c4ff','#ff4fd8','#ffffff'];for(let k=0;k<n;k++){const e=document.createElement('i');const a=Math.random()*Math.PI*2,d=70+Math.random()*(o.r||170);e.className='cf'+(o.coins&&k%3===0?' co':k%5===0?' st':'');
  e.style.cssText=`--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d-50).toFixed(0)}px;--r:${(Math.random()*900-450).toFixed(0)}deg;--c:${cs[k%cs.length]};--t:${(.9+Math.random()*.8).toFixed(2)}s;--w:${(5+Math.random()*7).toFixed(1)}px`;host.appendChild(e);setTimeout(()=>e.remove(),1900)}}
function fxShell(cls){fxClear();const d=document.createElement('div');d.className='cover cer '+cls;d.innerHTML=`<div class="stg"><div class="rays"></div></div><div class="cerout"></div><p class="small tapsk">اضغط عشان تكمّل</p>`;document.body.appendChild(d);return d}
/* النور اللي ورا الجوايز: في الآخر بنحرّك مركزه لنص الجوايز بالظبط (في كل الصناديق) */
function raysTo(d){try{const st=d.querySelector('.stg'),ry=st&&st.querySelector('.rays');if(!ry)return;const ics=[...st.querySelectorAll('.pit i,.pkcard,.cgw,.bigprize')].filter(e=>e.offsetParent&&getComputedStyle(e).opacity>.05);if(!ics.length)return;
  const z=parseFloat(getComputedStyle(st).zoom)||1;let l=1e9,t=1e9,r=-1e9,b=-1e9;ics.forEach(e=>{const q=e.getBoundingClientRect();l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});
  const ru=ry.getBoundingClientRect(),cur=(ry.style.translate||'0px 0px').split(' ').map(parseFloat),cx=(ru.left+ru.right)/2,cy=(ru.top+ru.bottom)/2;
  const dx=((l+r)/2-cx)/z+(cur[0]||0),dy=((t+b)/2-cy)/z+(cur[1]||0);ry.style.transition='opacity .5s,transform .7s cubic-bezier(.2,.9,.3,1)';ry.style.translate=`${dx.toFixed(1)}px ${dy.toFixed(1)}px`}catch(e){}}
/* في الآخر: الجوايز هي اللي بتنزل لنص النور بالظبط، والصندوق بيختفي بنعومة عشان ميحصلش تداخل (لو مفيش جوايز منفصلة، النور هو اللي بيروح للجايزة) */
/* مكان الجوايز على نص النور، بيتحسب قبل ما تطلع من الصندوق عشان تروح لمكانها النهائي على طول */
function pitsPlace(d){try{const st=d.querySelector('.stg'),ps=st&&st.querySelector('.pits');if(!ps)return false;const ics=[...ps.querySelectorAll('.pit i')].filter(e=>e.offsetParent);if(!ics.length)return false;
  let t=1e9,b=-1e9;ics.forEach(e=>{let y=0,n=e;while(n&&n!==ps){y+=n.offsetTop;n=n.offsetParent}t=Math.min(t,y);b=Math.max(b,y+e.offsetHeight)});
  /* جوايز كتير: بنصغّرها لحد ما تدخل في المسرح كلها، عشان متركبش على العنوان والكلام اللي تحت */
  const H=ps.scrollHeight,av=st.clientHeight-6,sc=H>av?Math.max(.55,av/H):1;const dy=sc<1?st.clientHeight/2-(ps.offsetTop+ps.offsetHeight/2):st.clientHeight/2-(ps.offsetTop+(t+b)/2);ps.style.transition='none';ps.style.transformOrigin='50% 50%';ps.style.scale=String(sc);ps.style.translate=`0px ${dy.toFixed(1)}px`;ps.style.zIndex=6;return true}catch(e){return false}}
function prizesDown(d){try{const st=d.querySelector('.stg'),box=st&&st.querySelector('.b3g,.pkg,.pkw');if(!box||!pitsPlace(d))return raysTo(d);
  box.style.transition='opacity .35s ease';box.style.opacity='0';box.style.pointerEvents='none'}catch(e){raysTo(d)}}
function fxOut(d,title,html,btns,note){prizesDown(d);requestAnimationFrame(()=>prizesDown(d));const o=d.querySelector('.cerout');o.innerHTML=`<h2 class="certi">${title}</h2><div class="cerhtml">${html}</div>${note?`<p class="small mute">${note}</p>`:''}<div class="cerbtns">${btns.map((b,k)=>`<button class="btn ${b[1]}" data-k="${k}">${b[0]}</button>`).join('')}</div>`;
  o.classList.add('in');d.classList.add('cdone');const t=d.querySelector('.tapsk');if(t)t.remove();o.querySelectorAll('[data-k]').forEach(x=>x.onclick=e=>{e.stopPropagation();fxClear();d.remove();btns[+x.dataset.k][2]()})}
/* الجوايز المتكررة بتتجمع في دايرة واحدة عليها ×العدد، عشان الجوايز الكتير متزحمش الشاشة وتركب على العنوان */
function pitsMerge(it){const m=[],ix={};(it||[]).forEach(x=>{const k=(x.av||x.ic||'')+'|'+(x.t||'')+'|'+(x.n||'');if(ix[k]!=null)m[ix[k]].c++;else{ix[k]=m.length;m.push({...x,c:1})}});return m}
function pitsHTML(it){it=pitsMerge(it);if(!it||!it.length)return'';const sm=it.length>8?' sm xs':it.length>4?' sm':'';return`<div class="pits${sm}">${it.map((x,k)=>`<div class="pit" style="--d:${(k*.12).toFixed(2)}s"><i>${x.av?`<span class="av t-legend">${avIn(x.av)}</span>`:x.ic}</i>${x.c>1?`<b class="pitc">×${x.c}</b>`:''}<small>${esc(x.t||'')}</small></div>`).join('')}</div>`}
const pitsTxt=it=>`<p class="pitxt">كسبت: ${pitsMerge(it).map(x=>`<b>${esc(x.n||x.t)}${x.c>1?' ×'+x.c:''}</b>`).join(' · ')}</p>`;
function boxFX(o){try{const need=keyNeed()-(P.keys||0);if(o.items&&need<=0&&o.items.some(it=>/🔑|🗝/.test(it.ic||'')))KCSKIP=Date.now();if(o.items&&need<=0)o.items=o.items.map(it=>/🔑|🗝/.test(it.ic||'')?{...it,ic:'🪙',t:'+'+((parseInt(String(it.t).replace(/\D/g,''))||1)*KEYC()),n:'مفاتيح اتحولت عملات'}:it)}catch(e){}const d=fxShell('bx b3x'+(o.big?' big':'')+(o.small?' sm':''));if(o.kind)d.classList.add('bsk','bk-'+o.kind);{const k=eqd('box');if(!o.kind&&P.eq&&P.eq.box&&P.eq.box!=='classic'){d.classList.add('bsk');d.style.cssText+=`;--ba:${k.a};--bb:${k.b};--br:${k.r}`}}const st=d.querySelector('.stg');
  const rib='<i class="b3rib"></i>';
  const [bid,bsp]=boxSpec(o.kind,o.big),bp=boxArt(bid,bsp,o.emb,'front');
  st.insertAdjacentHTML('beforeend',`<div class="b3g b3rear sv">${bp.rear}<div class="b3glow" style="--gc:${bid==='pirate'?'#ffd54f':bsp.r}"></div></div>${pitsHTML(o.items)}
   <div class="b3g b3fore sv">${bp.fore}<div class="b3lid">${bp.lid}</div></div><div class="b3floor"></div>`);
  const gs=st.querySelectorAll('.b3g'),pits=[...st.querySelectorAll('.pit')];let done=false;
  const cls=(c,on=true)=>gs.forEach(g=>g.classList.toggle(c,on));
  // كل جايزة بتبدأ من جوه الصندوق (نقطة الفتحة) وبتطلع لمكانها
  const aim=()=>{const sr=st.getBoundingClientRect(),z=parseFloat(getComputedStyle(st).zoom)||1,hx=sr.width/z/2+2,hy=st.querySelector('.b3g.sv')?200:172;
    pits.forEach((e,k)=>{const r=e.querySelector('i').getBoundingClientRect();const cx=(r.left+r.width/2-sr.left)/z,cy=(r.top+r.height/2-sr.top)/z;
      e.style.setProperty('--fx',(hx-cx).toFixed(1)+'px');e.style.setProperty('--fy',(hy-cy).toFixed(1)+'px');e.style.setProperty('--d',(k*.14).toFixed(2)+'s')})};
  const open=()=>{if(done)return;done=true;fxClear();cls('s1',false);pitsPlace(d);aim();cls('open');d.classList.add('lit');
    fxAt(950,()=>cls('glowup'));
    fxAt(1850,()=>{st.classList.add('bxhide');pits.forEach(e=>e.classList.add('b3in'));burst(st,o.big?60:36,{coins:true,r:o.big?210:160})});
    fxAt(2350+pits.length*140,()=>{st.classList.add('pfront');cls('gone')});fxAt(2950+pits.length*140,()=>d.classList.add('settle'));
    fxAt(3350+pits.length*140,()=>fxOut(d,o.title,o.html||pitsTxt(o.items),o.btns))};
  fxAt(620,()=>cls('s1'));fxAt(1250,open);d.addEventListener('click',open)}
function cardFX(o){const d=fxShell('cd pk'+(o.rare?' big':''));{const k=eqd('pack');if(P.eq&&P.eq.pack&&P.eq.pack!=='classic'){d.classList.add('psk');d.style.cssText+=`;--pa:${k.a};--pb:${k.b};--pr:${k.r}`;if(k.pt&&PTN[k.pt]){d.classList.add('ptn');d.style.setProperty('--ptn',PTN[k.pt])}}}const st=d.querySelector('.stg');
  const it0=(o.items||[])[0]||{};const icon=it0.av?`<span class="av t-legend">${avIn(it0.av)}</span>`:(it0.ic||'🎁');
  st.insertAdjacentHTML('beforeend',`<div class="p3w"><div class="p3 ${o.rare?'rare':''}">
    <div class="p3back"><i class="p3edge"></i></div><div class="p3mouth"></div><div class="p3glow"></div>
    <div class="p3prize"><div class="p3card"><i class="p3ic">${icon}</i><b class="p3sh"></b></div></div>
    <div class="p3front">${(()=>{try{const pid=(P.eq&&P.eq.pack)||"classic",ks=PACKK[pid]||PACKK.classic;return`<svg class="p3pat" viewBox="0 0 60 78" preserveAspectRatio="none" aria-hidden="true">${packPat(pid,ks,"fx")}</svg>`}catch(e){return""}})()}<span class="p3em"><span class="p3logo">?</span></span><b class="p3stop">STOP</b><i class="p3foil"></i><i class="p3lip"></i><i class="p3crimp b"></i></div>
    <div class="p3top"><i class="p3foil"></i><i class="p3crimp t"></i></div><div class="p3cut"><b></b><svg class="p3sc" viewBox="0 0 64 36" aria-hidden="true"><defs><linearGradient id="scB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9d3da"/><stop offset="1" stop-color="#7d8b95"/></linearGradient><linearGradient id="scH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a65"/><stop offset="1" stop-color="#d84315"/></linearGradient></defs><g class="scu"><path d="M33 16.2L4 16.6Q.5 17.2 3.5 18.4L33 19.4Z" fill="url(#scB)" stroke="#55626b" stroke-width=".7"/><path d="M33 17.4C38 15 40 11 43 8.5" fill="none" stroke="url(#scH)" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="50" cy="7.5" rx="8" ry="5.6" fill="none" stroke="url(#scH)" stroke-width="3.4"/></g><g class="scl"><path d="M33 16.6L4 18.6Q.5 19.4 3.5 20.2L33 19.8Z" fill="url(#scB)" stroke="#55626b" stroke-width=".7"/><path d="M33 18.6C38 21 40 25 43 27.5" fill="none" stroke="url(#scH)" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="50" cy="28.5" rx="8" ry="5.6" fill="none" stroke="url(#scH)" stroke-width="3.4"/></g><circle cx="33" cy="18" r="2.3" fill="#eceff1" stroke="#455a64" stroke-width=".9"/></svg></div><div class="p3shadow"></div>
  </div></div>${pitsHTML(o.items)}`);
  const pk=st.querySelector('.p3');let done=false;
  const out=()=>fxAt(900,()=>fxOut(d,o.title,`<p style="font-size:18px;margin:0">${o.txt}</p>`,o.btns,o.note));
  const fin=()=>{pk.classList.add('cut','open','rise','gone');d.classList.add('lit');st.querySelectorAll('.pit').forEach(e=>e.classList.add('in'));burst(st,o.rare?70:40,{r:o.rare?220:160});out()};
  const skip=()=>{if(done)return;done=true;fxClear();fin()};
  fxAt(950,()=>pk.classList.add('shk'));fxAt(1400,()=>{pk.classList.remove('shk');pk.classList.add('cut')});
  fxAt(2000,()=>pk.classList.add('open'));fxAt(2350,()=>pk.classList.add('rise'));
  fxAt(3050,()=>{d.classList.add('lit');burst(st,o.rare?60:34,{r:o.rare?200:150})});
  fxAt(3800,()=>{if(done)return;done=true;pk.classList.add('gone');fxAt(420,()=>st.querySelectorAll('.pit').forEach(e=>e.classList.add('in')));out()});
  d.addEventListener('click',skip)}
function cageBox(i,ok,big){return`<div class="cgw ${ok?'free':''} ${big?'big':''}"><span class="av l t-${TIER['k:'+i]}">${avIn('k:'+i)}</span>${ok?'<span class="cok">✓</span>':cageSVG(big)}</div>`}
function cageSVG(big){const bars=Array.from({length:9},(_,k)=>{const x=10+k*11.25;return`<path d="M${x.toFixed(1)} 36V118" />`}).join(''),dome=Array.from({length:7},(_,k)=>{const x=16.5+k*12.8;return`<path d="M55 9Q${x.toFixed(1)} 14 ${x.toFixed(1)} 36" />`}).join('');
  return`<svg class="cgsvg" viewBox="0 0 110 132" aria-hidden="true"><defs><linearGradient id="cgM" x1="0" x2="1"><stop offset="0" stop-color="#5d6b75"/><stop offset=".45" stop-color="#dfe6ea"/><stop offset="1" stop-color="#46525a"/></linearGradient><linearGradient id="cgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#f0bf2e"/><stop offset=".75" stop-color="#c98a00"/><stop offset="1" stop-color="#7a4d00"/></linearGradient><linearGradient id="cgS" x1="0" x2="1"><stop offset="0" stop-color="#6f7b83"/><stop offset=".4" stop-color="#eef3f6"/><stop offset="1" stop-color="#59656d"/></linearGradient><linearGradient id="kgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#f2c230"/><stop offset="1" stop-color="#8f5f00"/></linearGradient><clipPath id="kcl"><rect x="55.6" y="80" width="60" height="50"/></clipPath><radialGradient id="khg"><stop offset="0" stop-color="#fff7c2"/><stop offset="1" stop-color="#ffd54f" stop-opacity="0"/></radialGradient></defs>
   <g class="cgcage"><g fill="none" stroke-linecap="round"><g stroke="#4f5a61" stroke-width="3.8">${bars}</g><g stroke="#f1f5f7" stroke-width="1.2" opacity=".9" transform="translate(-.8 0)">${bars}</g></g><g class="cgbars" fill="none" stroke="url(#cgM)" stroke-width="3.4" stroke-linecap="round">${dome}</g><path d="M55 9Q8 12 6 36H104Q102 12 55 9Z" fill="none" stroke="url(#cgM)" stroke-width="2.2"/>
   <rect x="4" y="33" width="102" height="6" rx="3" fill="url(#cgM)" stroke="#2f383e" stroke-width=".8"/><rect x="4" y="74" width="102" height="4.5" rx="2" fill="url(#cgM)" stroke="#2f383e" stroke-width=".6"/><rect x="4" y="108" width="102" height="4.5" rx="2" fill="url(#cgM)" stroke="#2f383e" stroke-width=".6"/><circle cx="55" cy="6" r="4.5" fill="none" stroke="url(#cgM)" stroke-width="2.6"/>
   <rect x="1" y="116" width="108" height="12" rx="5" fill="#3a2a20"/><rect x="1" y="116" width="108" height="4" rx="2" fill="#6d4c41"/></g>
   <g class="cglock"><g class="cgsh"><path d="M47.6 98.5v-6.5a7.4 7.4 0 0 1 14.8 0v6.5" fill="none" stroke="#3d464c" stroke-width="4.4"/><path d="M47.6 98.5v-6.5a7.4 7.4 0 0 1 14.8 0v6.5" fill="none" stroke="url(#cgS)" stroke-width="3"/><path d="M49.4 93a5.6 5.6 0 0 1 4-4.6" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/></g>
   <rect x="43.5" y="97" width="23" height="18" rx="4.5" fill="url(#cgG)" stroke="#6b4600" stroke-width="1"/><rect x="45" y="98.4" width="20" height="2" rx="1" fill="#fff" opacity=".35"/><path d="M44.5 111.5h21" stroke="#6b4600" stroke-width=".6" opacity=".6"/>
   <circle class="kh" cx="55" cy="104" r="6" fill="url(#khg)" opacity="0"/><circle cx="55" cy="103.4" r="2.3" fill="#2a1800"/><path d="M53.9 104.4l-.7 4.6h3.6l-.7-4.6z" fill="#2a1800"/>
   ${big?`<g clip-path="url(#kcl)"><g class="kk"><path d="M46 103h31.5v2.6H46z" fill="url(#kgG)" stroke="#6b4600" stroke-width=".5"/><path d="M48 105.6v3.2h2.2v-1.6h1.8v2.4h2.4v-1.4h1.6v1.8h2v-4.4z" fill="url(#kgG)" stroke="#6b4600" stroke-width=".45"/><rect x="76.5" y="101.6" width="3" height="5.4" rx="1" fill="url(#kgG)" stroke="#6b4600" stroke-width=".5"/><circle cx="86.5" cy="104.3" r="7.2" fill="url(#kgG)" stroke="#6b4600" stroke-width=".7"/><circle cx="86.5" cy="104.3" r="2.6" fill="#1e0f30" stroke="#6b4600" stroke-width=".5"/><path d="M82.4 100.4a5 5 0 0 1 4.6-2.2" stroke="#fff" stroke-width="1.1" fill="none" opacity=".85"/><path d="M58 103.6h17" stroke="#fff" stroke-width=".5" opacity=".7"/></g></g><circle class="ksp" cx="55" cy="104" r="1" fill="#fff" opacity="0"/>`:''}</g></svg>`}
function cageFX(i){const c=CAGE[i],d=fxShell('cg');const st=d.querySelector('.stg');
  st.insertAdjacentHTML('beforeend',`${cageBox(i,false,true)}`);const w=st.querySelector('.cgw');let done=false;
  const fin=()=>{if(done)return;done=true;fxClear();w.classList.add('k1','k2','k3','k4');d.classList.add('lit');burst(st,60,{r:200});fxAt(500,()=>fxOut(d,'🔓 حررته!',`<h3 style="margin:2px 0 4px">${esc(c[0])}</h3><p class="small mute" style="margin:0">بقى عندك، تقدر تلبسه دلوقتي أو بعدين.</p>`,[['استخدمه','y',()=>{P.avatar='k:'+i;P.photo='';save();cages()}],['بعدين','g',cages]]))};
  fxAt(80,()=>w.classList.add('k1'));fxAt(1350,()=>w.classList.add('k2'));fxAt(1950,()=>w.classList.add('k3'));fxAt(2500,()=>{w.classList.add('k4');d.classList.add('lit');burst(st,60,{r:200});done=true;fxAt(650,()=>fxOut(d,'🔓 حررته!',`<h3 style="margin:2px 0 4px">${esc(c[0])}</h3><p class="small mute" style="margin:0">بقى عندك، تقدر تلبسه دلوقتي أو بعدين.</p>`,[['استخدمه','y',()=>{P.avatar='k:'+i;P.photo='';save();cages()}],['بعدين','g',cages]]))});
  d.addEventListener('click',fin)}
/* رسومات حيوانات الأقفاص */
/* رسومات أفاتارات صناديق الفوز (مرسومة بإيد، بدل الوشوش العامة) */
const LART=(()=>{const eye=(x,y,r=3.4,c='#1b1b1b')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.38}" fill="#fff"/>`;
const sh=d=>`<path d="${d}" fill="url(#rvH)"/>`,bg=(c,ex='')=>`<rect width="100" height="100" fill="${c}"/>${ex}<rect width="100" height="100" fill="url(#rvB)"/>`;
const stars=(pts,c='#fff')=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r||1.2}" fill="${c}" opacity=".85"/>`).join('');
const star=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1)}return`<path d="${d}Z" fill="${c}"/>`};
const A=[];
// 0 ثعلب النجوم
A.push(()=>bg('#1a237e',stars([[10,12],[88,10,1.6],[80,28],[16,30,.9],[90,46,.8],[8,52,1]])+star(84,18,3.2,'#fff59d')+star(14,20,2.4,'#fff59d'))+
`<path d="M24 46L18 14L44 32Z" fill="#ff7043"/><path d="M76 46L82 14L56 32Z" fill="#ff7043"/><path d="M25 40L22 21L38 33Z M75 40L78 21L62 33Z" fill="#3e2723" opacity=".55"/>
<path d="M50 28C70 28 82 42 82 56C82 66 74 74 62 80L50 88L38 80C26 74 18 66 18 56C18 42 30 28 50 28Z" fill="#ff7043"/>${sh('M50 28C70 28 82 42 82 56C82 66 74 74 62 80L50 88L38 80C26 74 18 66 18 56C18 42 30 28 50 28Z')}
<path d="M18 56C26 58 34 62 40 70L50 88L38 80C26 74 18 66 18 56Z M82 56C74 58 66 62 60 70L50 88L62 80C74 74 82 66 82 56Z" fill="#fff"/>
<path d="M50 54C56 54 60 62 58 72L50 88L42 72C40 62 44 54 50 54Z" fill="#fff"/>
<path d="M33 52Q39 46 45 52Q39 56 33 52Z" fill="#fff"/><path d="M67 52Q61 46 55 52Q61 56 67 52Z" fill="#fff"/>${eye(39.5,52,3.2,'#4a148c')}${eye(60.5,52,3.2,'#4a148c')}
<ellipse cx="50" cy="78" rx="4.2" ry="3" fill="#212121"/><path d="M50 81v3M46 85q4 3 8 0" stroke="#212121" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${star(50,40,4.5,'#fff59d')}`);
// 1 بومة الحكمة
A.push(()=>bg('#2a1a12',`<circle cx="80" cy="20" r="11" fill="#fff3c4"/><circle cx="84" cy="17" r="10" fill="#2a1a12"/>`+stars([[14,14],[26,8,.8],[90,40,.9],[10,40,.8]]))+
`<path d="M20 98C18 70 24 44 50 40C76 44 82 70 80 98Z" fill="#8d6e63"/>
<path d="M22 96C18 76 22 58 32 52C30 66 30 82 34 98Z" fill="#5d4037"/><path d="M78 96C82 76 78 58 68 52C70 66 70 82 66 98Z" fill="#5d4037"/>
<path d="M36 98C34 82 40 66 50 64C60 66 66 82 64 98Z" fill="#d7ccc8"/>
<path d="M42 74q3 3 6 0M52 74q3 3 6 0M40 82q3 3 6 0M48 82q3 3 6 0M56 82q3 3 6 0M44 90q3 3 6 0M52 90q3 3 6 0" stroke="#8d6e63" stroke-width="1.3" fill="none"/>
<path d="M50 14C70 14 80 26 80 40C80 54 68 64 50 64C32 64 20 54 20 40C20 26 30 14 50 14Z" fill="#8d6e63"/>${sh('M50 14C70 14 80 26 80 40C80 54 68 64 50 64C32 64 20 54 20 40C20 26 30 14 50 14Z')}
<path d="M24 26L18 6L36 18Z M76 26L82 6L64 18Z" fill="#5d4037"/>
<circle cx="37" cy="40" r="13" fill="#efebe9"/><circle cx="63" cy="40" r="13" fill="#efebe9"/>
<path d="M24 40a13 13 0 0 1 26 0M50 40a13 13 0 0 1 26 0" stroke="#5d4037" stroke-width="2" fill="none"/>
<circle cx="37" cy="40" r="8.5" fill="#ff9800"/><circle cx="63" cy="40" r="8.5" fill="#ff9800"/><circle cx="37" cy="40" r="5" fill="#1b1b1b"/><circle cx="63" cy="40" r="5" fill="#1b1b1b"/><circle cx="35" cy="38" r="1.8" fill="#fff"/><circle cx="61" cy="38" r="1.8" fill="#fff"/>
<path d="M46 46L50 58L54 46Q50 43 46 46Z" fill="#ffb300" stroke="#8d5a00" stroke-width="1"/>
<path d="M30 92h40v6H30Z" fill="#1565c0"/><path d="M30 92h40" stroke="#fff" stroke-width="1"/><path d="M38 88q-4 4 0 4M62 88q4 4 0 4" stroke="#ffb300" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M34 12L50 6L66 12L50 18Z" fill="#212121"/><path d="M44 15v4q6 3 12 0v-4" fill="#212121"/><path d="M64 12v8" stroke="#ffd54f" stroke-width="1.4"/><circle cx="64" cy="21" r="1.8" fill="#ffd54f"/>`);
// 2 دب القطب
A.push(()=>bg('#4fc3f7',`<path d="M0 82Q25 74 50 80T100 78V100H0Z" fill="#e1f5fe"/>`+stars([[12,16,1.6],[30,8,1.2],[70,12,1.4],[88,26,1.6],[20,40,1],[84,52,1.2]],'#fff'))+
`<circle cx="27" cy="30" r="10" fill="#fafafa"/><circle cx="73" cy="30" r="10" fill="#fafafa"/><circle cx="27" cy="30" r="5" fill="#cfd8dc"/><circle cx="73" cy="30" r="5" fill="#cfd8dc"/>
<path d="M50 24C70 24 82 38 82 56C82 74 68 86 50 86C32 86 18 74 18 56C18 38 30 24 50 24Z" fill="#fafafa" stroke="#b0bec5" stroke-width="1.2"/>${sh('M50 24C70 24 82 38 82 56C82 74 68 86 50 86C32 86 18 74 18 56C18 38 30 24 50 24Z')}
<ellipse cx="50" cy="68" rx="15" ry="12" fill="#eceff1"/>${eye(38,52,3.4)}${eye(62,52,3.4)}
<path d="M44 62Q50 58 56 62Q54 67 50 68Q46 67 44 62Z" fill="#212121"/><path d="M50 68v5M44 74q6 4 12 0" stroke="#212121" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="32" cy="64" rx="4" ry="2.4" fill="#f8bbd0" opacity=".7"/><ellipse cx="68" cy="64" rx="4" ry="2.4" fill="#f8bbd0" opacity=".7"/>
<path d="M30 22Q50 10 70 22L66 30Q50 22 34 30Z" fill="#e53935"/><circle cx="50" cy="13" r="4" fill="#fff"/><path d="M30 26Q50 18 70 26" stroke="#fff" stroke-width="3" fill="none"/>`);
// 3 نمر الذهب
A.push(()=>bg('#3e2400',`<circle cx="50" cy="50" r="44" fill="#ffb300" opacity=".18"/>`)+
`<path d="M24 34L22 18L38 26Z M76 34L78 18L62 26Z" fill="#ffb300" stroke="#5d3a00" stroke-width="1.5" stroke-linejoin="round"/><path d="M26 30L25 22L33 27Z M74 30L75 22L67 27Z" fill="#fff"/>
<path d="M50 22C72 22 84 38 84 54C84 72 70 86 50 86C30 86 16 72 16 54C16 38 28 22 50 22Z" fill="#ffb300"/>${sh('M50 22C72 22 84 38 84 54C84 72 70 86 50 86C30 86 16 72 16 54C16 38 28 22 50 22Z')}
<path d="M50 24L46 34L50 32L54 34Z M40 26L40 36 M60 26L60 36 M18 50L28 52L18 56 M82 50L72 52L82 56 M20 64L30 64 M80 64L70 64" stroke="#3e2400" stroke-width="3" fill="#3e2400" stroke-linecap="round"/>
<path d="M30 62C34 54 44 54 50 60C56 54 66 54 70 62C70 76 62 84 50 84C38 84 30 76 30 62Z" fill="#fff8e1"/>
<path d="M33 48Q39 42 46 48Q39 52 33 48Z" fill="#c6ff00"/><path d="M67 48Q61 42 54 48Q61 52 67 48Z" fill="#c6ff00"/><ellipse cx="39.5" cy="48" rx="1.6" ry="3.2" fill="#1b1b1b"/><ellipse cx="60.5" cy="48" rx="1.6" ry="3.2" fill="#1b1b1b"/>
<path d="M45 62L55 62L50 68Z" fill="#e91e63"/><path d="M50 68v4M44 75q6 4 12 0" stroke="#3e2400" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M36 68L22 66M36 72L22 74M64 68L78 66M64 72L78 74" stroke="#fff" stroke-width="1" opacity=".8"/>
<circle cx="40" cy="70" r=".9" fill="#3e2400"/><circle cx="37" cy="73" r=".9" fill="#3e2400"/><circle cx="60" cy="70" r=".9" fill="#3e2400"/><circle cx="63" cy="73" r=".9" fill="#3e2400"/>`);
// 4 تنين الياقوت
A.push(()=>bg('#2a0845',stars([[12,14],[86,16,1.4],[14,70,.9],[88,64]],'#ff8a80'))+
`<path d="M30 38L14 8L40 28Z M70 38L86 8L60 28Z" fill="#ffd54f" stroke="#b28704" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M18 50L6 44L16 58Z M82 50L94 44L84 58Z" fill="#c62828"/>
<path d="M50 22C70 22 82 36 80 54C79 64 74 72 68 78L62 92H38L32 78C26 72 21 64 20 54C18 36 30 22 50 22Z" fill="#e53935"/>${sh('M50 22C70 22 82 36 80 54C79 64 74 72 68 78L62 92H38L32 78C26 72 21 64 20 54C18 36 30 22 50 22Z')}
<path d="M42 24q8-12 16 0M36 30q4-6 8-2M64 30q-4-6-8-2" fill="#ff8a80"/>
<path d="M40 36q3 3 6 0M54 36q3 3 6 0M47 30q3 3 6 0M28 58q3 3 6 0M66 58q3 3 6 0" stroke="#8e0000" stroke-width="1.3" fill="none"/>
<path d="M34 66Q50 60 66 66Q68 82 50 88Q32 82 34 66Z" fill="#ffab91"/><ellipse cx="44" cy="71" rx="2" ry="1.4" fill="#4a0000"/><ellipse cx="56" cy="71" rx="2" ry="1.4" fill="#4a0000"/>
<path d="M30 48Q37 40 46 47Q38 53 30 48Z" fill="#fff59d"/><path d="M70 48Q63 40 54 47Q62 53 70 48Z" fill="#fff59d"/><ellipse cx="38.5" cy="47" rx="1.8" ry="3.6" fill="#4a148c"/><ellipse cx="61.5" cy="47" rx="1.8" ry="3.6" fill="#4a148c"/>
<path d="M28 42Q36 36 46 42M72 42Q64 36 54 42" stroke="#8e0000" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M42 80l2 5 2-5M54 80l2 5 2-5" fill="#fff"/>
<path d="M50 12l5 6-5 6-5-6Z" fill="#ff1744" stroke="#fff" stroke-width=".8"/><path d="M48 15l2-2 2 2" stroke="#fff" stroke-width=".8" fill="none"/>`);
// 5 الذئب الفضي
A.push(()=>bg('#0f1b2b',`<circle cx="78" cy="22" r="12" fill="#eceff1"/><circle cx="74" cy="20" r="2" fill="#cfd8dc"/><circle cx="82" cy="26" r="1.5" fill="#cfd8dc"/>`+stars([[14,12],[28,22,.8],[12,44,.9],[92,48,.8]]))+
`<path d="M26 44L22 10L44 30Z M74 44L78 10L56 30Z" fill="#90a4ae"/><path d="M28 38L26 18L38 30Z M72 38L74 18L62 30Z" fill="#37474f"/>
<path d="M50 26C70 26 80 40 80 54C80 66 72 74 64 80L50 92L36 80C28 74 20 66 20 54C20 40 30 26 50 26Z" fill="#90a4ae"/>${sh('M50 26C70 26 80 40 80 54C80 66 72 74 64 80L50 92L36 80C28 74 20 66 20 54C20 40 30 26 50 26Z')}
<path d="M50 26C58 26 62 34 60 44L56 58H44L40 44C38 34 42 26 50 26Z" fill="#546e7a"/>
<path d="M20 54Q30 62 40 64L50 92L36 80C28 74 20 66 20 54Z M80 54Q70 62 60 64L50 92L64 80C72 74 80 66 80 54Z" fill="#eceff1"/>
<path d="M44 58C46 64 54 64 56 58L58 72L50 90L42 72Z" fill="#eceff1"/>
<path d="M32 50Q39 44 46 50Q39 54 32 50Z" fill="#4fc3f7"/><path d="M68 50Q61 44 54 50Q61 54 68 50Z" fill="#4fc3f7"/><ellipse cx="39" cy="50" rx="1.6" ry="3" fill="#0d47a1"/><ellipse cx="61" cy="50" rx="1.6" ry="3" fill="#0d47a1"/>
<path d="M30 46L45 47M70 46L55 47" stroke="#263238" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="50" cy="76" rx="4.5" ry="3.2" fill="#212121"/><path d="M50 79v4M46 85q4 2 8 0" stroke="#212121" stroke-width="1.4" fill="none" stroke-linecap="round"/>`);
// 6 أسد الشمس
A.push(()=>bg('#e65100',Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return`<path d="M50 50L${(50+60*Math.cos(a-.12)).toFixed(1)} ${(50+60*Math.sin(a-.12)).toFixed(1)}L${(50+60*Math.cos(a+.12)).toFixed(1)} ${(50+60*Math.sin(a+.12)).toFixed(1)}Z" fill="#ffb300" opacity=".35"/>`}).join(''))+
Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;const x=50+33*Math.cos(a),y=54+33*Math.sin(a);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${i%2?'#bf360c':'#d84315'}"/>`}).join('')+
`<circle cx="50" cy="54" r="34" fill="#d84315"/><circle cx="30" cy="30" r="6" fill="#ffca28"/><circle cx="70" cy="30" r="6" fill="#ffca28"/><circle cx="30" cy="30" r="3" fill="#ff8f00"/><circle cx="70" cy="30" r="3" fill="#ff8f00"/>
<path d="M50 28C66 28 74 40 74 54C74 70 64 80 50 80C36 80 26 70 26 54C26 40 34 28 50 28Z" fill="#ffca28"/>${sh('M50 28C66 28 74 40 74 54C74 70 64 80 50 80C36 80 26 70 26 54C26 40 34 28 50 28Z')}
<path d="M38 62C40 56 46 56 50 60C54 56 60 56 62 62C62 72 56 78 50 78C44 78 38 72 38 62Z" fill="#fff8e1"/>
${eye(40,50,3.4,'#4e342e')}${eye(60,50,3.4,'#4e342e')}<path d="M34 44Q40 40 46 44M66 44Q60 40 54 44" stroke="#8d4e00" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M45 60L55 60L50 66Z" fill="#5d4037"/><path d="M50 66v3M45 71q5 4 10 0" stroke="#5d4037" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M36 16L42 26L50 14L58 26L64 16L62 30H38Z" fill="#fff176" stroke="#f9a825" stroke-width="1" stroke-linejoin="round"/><circle cx="50" cy="24" r="2" fill="#e53935"/>`);
// 7 عنقاء اللهب
A.push(()=>bg('#3a0606',`<circle cx="50" cy="58" r="40" fill="#ff6d00" opacity=".2"/>`+stars([[12,12,1],[88,14,1.2],[10,60,.9],[90,70,1]],'#ffcc80'))+
`<path d="M50 70C34 60 14 62 4 44C18 50 26 44 30 36C30 50 40 54 50 56Z" fill="#ff6d00"/><path d="M50 70C66 60 86 62 96 44C82 50 74 44 70 36C70 50 60 54 50 56Z" fill="#ff6d00"/>
<path d="M50 70C38 64 22 66 12 54C24 56 30 52 34 46C34 56 42 60 50 62Z M50 70C62 64 78 66 88 54C76 56 70 52 66 46C66 56 58 60 50 62Z" fill="#ffca28"/>
<path d="M40 98C38 86 42 80 50 76C58 80 62 86 60 98Z" fill="#ff3d00"/><path d="M44 98C44 90 46 86 50 84C54 86 56 90 56 98Z" fill="#ffca28"/>
<path d="M50 6C54 14 58 14 56 22C62 18 64 12 62 8C70 16 66 26 62 30L38 30C34 26 30 16 38 8C36 12 38 18 44 22C42 14 46 14 50 6Z" fill="#ffca28"/><path d="M50 12C53 18 54 22 52 28H48C46 22 47 18 50 12Z" fill="#fff59d"/>
<path d="M50 26C64 26 70 38 70 50C70 62 62 72 50 74C38 72 30 62 30 50C30 38 36 26 50 26Z" fill="#ff3d00"/>${sh('M50 26C64 26 70 38 70 50C70 62 62 72 50 74C38 72 30 62 30 50C30 38 36 26 50 26Z')}
<path d="M38 58C42 64 58 64 62 58C60 68 56 72 50 74C44 72 40 68 38 58Z" fill="#ffab40"/>
<path d="M36 44Q41 39 47 44Q41 48 36 44Z" fill="#fff59d"/><path d="M64 44Q59 39 53 44Q59 48 64 44Z" fill="#fff59d"/><circle cx="41.5" cy="44" r="2.2" fill="#1b1b1b"/><circle cx="58.5" cy="44" r="2.2" fill="#1b1b1b"/><circle cx="41" cy="43" r=".8" fill="#fff"/><circle cx="58" cy="43" r=".8" fill="#fff"/>
<path d="M44 51Q50 48 56 51L50 63Z" fill="#ffd54f" stroke="#e65100" stroke-width="1.2" stroke-linejoin="round"/><path d="M47 52.5L53 52.5" stroke="#e65100" stroke-width=".9"/>`);
// 8 يونيكورن الحروف
A.push(()=>bg('#ede7f6',`<text x="12" y="26" font-size="12" fill="#b39ddb" font-family="serif" font-weight="900">أ</text><text x="80" y="88" font-size="12" fill="#f48fb1" font-family="serif" font-weight="900">ب</text><text x="84" y="36" font-size="10" fill="#80cbc4" font-family="serif" font-weight="900">ت</text><text x="10" y="80" font-size="10" fill="#ffcc80" font-family="serif" font-weight="900">ث</text>`)+
`<path d="M58 30L66 2L70 32Z" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/><path d="M60 24L68 21M61 17L67 14M62 10L66 8" stroke="#f9a825" stroke-width="1.2"/>
<path d="M30 30C26 18 30 8 36 6C36 14 40 20 44 24Z" fill="#fff" stroke="#d1c4e9" stroke-width="1.2"/><path d="M33 22C32 16 34 12 36 11C36 16 38 19 40 21Z" fill="#f8bbd0"/>
<path d="M36 26C54 20 72 28 76 48C79 62 76 74 70 82C66 88 58 92 48 92C38 92 28 86 26 76C24 66 28 60 26 50C24 40 28 30 36 26Z" fill="#fff" stroke="#d1c4e9" stroke-width="1.2"/>${sh('M36 26C54 20 72 28 76 48C79 62 76 74 70 82C66 88 58 92 48 92C38 92 28 86 26 76C24 66 28 60 26 50C24 40 28 30 36 26Z')}
<path d="M38 26C26 30 18 42 20 56C14 50 12 40 16 32C20 24 30 22 38 26Z" fill="#f06292"/><path d="M34 30C22 38 18 52 22 66C16 60 12 50 14 42C16 34 24 28 34 30Z" fill="#ba68c8"/><path d="M30 36C20 48 20 62 26 76C18 70 16 58 18 50C20 42 24 38 30 36Z" fill="#4fc3f7"/><path d="M46 24C40 20 40 14 46 12C46 16 50 20 56 22Z" fill="#ffd54f"/>
<path d="M44 74C48 70 64 70 68 76C68 84 62 90 54 90C46 90 42 82 44 74Z" fill="#f3e5f5"/><ellipse cx="52" cy="80" rx="2" ry="1.4" fill="#9575cd"/><ellipse cx="62" cy="80" rx="2" ry="1.4" fill="#9575cd"/>
<path d="M42 50Q48 42 56 50Q48 54 42 50Z" fill="#1b1b1b"/><path d="M42 48L39 45M45 46L43 42M48 45L47 41" stroke="#1b1b1b" stroke-width="1.2" stroke-linecap="round"/><circle cx="51" cy="48.5" r="1.4" fill="#fff"/>
<ellipse cx="62" cy="62" rx="5" ry="3" fill="#f8bbd0" opacity=".7"/>`);
// 9 ملك STOP
A.push(()=>bg('#0d0d0d',`<circle cx="50" cy="56" r="42" fill="#ffd54f" opacity=".12"/>`+stars([[10,12,1.4],[90,10,1.2],[8,70,1],[92,76,1.3],[20,92,.8]],'#ffd54f'))+
`<path d="M50 30L68 38L76 56L68 74L50 82L32 74L24 56L32 38Z" fill="#e53935" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${sh('M50 30L68 38L76 56L68 74L50 82L32 74L24 56L32 38Z')}
<path d="M50 34L65 41L72 56L65 71L50 78L35 71L28 56L35 41Z" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
${eye(41,52,3.6)}${eye(59,52,3.6)}<path d="M35 46Q41 43 46 46M65 46Q59 43 54 46" stroke="#4a0000" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M40 62Q50 72 60 62Q50 66 40 62Z" fill="#4a0000"/><path d="M44 64Q50 68 56 64" stroke="#fff" stroke-width="1.6" fill="none"/>
<text x="50" y="76" font-size="7.5" text-anchor="middle" fill="#fff" font-weight="900" font-family="Arial,sans-serif" letter-spacing=".5">STOP</text>
<path d="M30 28L36 10L44 22L50 6L56 22L64 10L70 28Z" fill="#ffd54f" stroke="#b28704" stroke-width="1.2" stroke-linejoin="round"/><path d="M30 28H70V33H30Z" fill="#ffb300" stroke="#b28704" stroke-width="1"/>
<circle cx="50" cy="20" r="2.6" fill="#29b6f6"/><circle cx="38" cy="24" r="1.8" fill="#e53935"/><circle cx="62" cy="24" r="1.8" fill="#66bb6a"/><circle cx="36" cy="10" r="1.6" fill="#fff59d"/><circle cx="50" cy="6" r="1.8" fill="#fff59d"/><circle cx="64" cy="10" r="1.6" fill="#fff59d"/>`);
return A;})();

const BART=(()=>{const eye=(x,y,r=3.4,c='#1b1b1b')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.38}" fill="#fff"/>`;
const sh=d=>`<path d="${d}" fill="url(#rvH)"/>`,bg=(c,ex='')=>`<rect width="100" height="100" fill="${c}"/>${ex}<rect width="100" height="100" fill="url(#rvB)"/>`;
const stars=(pts,c='#fff')=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r||1.2}" fill="${c}" opacity=".85"/>`).join('');
const A=[];
// 0 تنين الحروف
A.push(()=>bg('#2b0f3a',stars([[12,14],[86,12,1.6],[78,30],[20,34,.9]])+`<text x="14" y="88" font-size="13" fill="#b388ff" opacity=".5" font-family="serif">ض</text><text x="80" y="84" font-size="11" fill="#b388ff" opacity=".5" font-family="serif">ج</text>`)+
`<path d="M30 36L20 12L40 30Z M70 36L80 12L60 30Z" fill="#ffd54f" stroke="#c49000" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M50 22C70 22 80 36 78 52C77 62 72 70 66 76L60 90H40L34 76C28 70 23 62 22 52C20 36 30 22 50 22Z" fill="#7c4dff"/>${sh('M50 22C70 22 80 36 78 52C77 62 72 70 66 76L60 90H40L34 76C28 70 23 62 22 52C20 36 30 22 50 22Z')}
<path d="M44 22l6-10 6 10Z M38 25l3-8 6 6Z M62 25l-3-8-6 6Z" fill="#b388ff"/>
<path d="M36 64Q50 58 64 64Q66 80 50 86Q34 80 36 64Z" fill="#b39ddb"/><circle cx="44" cy="70" r="2.2" fill="#311b92"/><circle cx="56" cy="70" r="2.2" fill="#311b92"/>
<path d="M30 48Q37 40 45 47Q38 52 30 48Z" fill="#fff"/><path d="M70 48Q63 40 55 47Q62 52 70 48Z" fill="#fff"/><ellipse cx="38.5" cy="47" rx="2.2" ry="3.4" fill="#ff1744"/><ellipse cx="61.5" cy="47" rx="2.2" ry="3.4" fill="#ff1744"/>
<path d="M28 42Q36 36 46 42M72 42Q64 36 54 42" stroke="#311b92" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M42 80l2 5 2-5M54 80l2 5 2-5" fill="#fff"/><text x="50" y="38" font-size="10" text-anchor="middle" fill="#ffd54f" font-weight="900" font-family="serif">ح</text>`);
// 1 العنقاء
A.push(()=>bg('#3a0d0d',`<circle cx="50" cy="56" r="40" fill="#ff7043" opacity=".18"/>`)+
`${[[-60,'#ff5722'],[-30,'#ff9800'],[0,'#ffc107'],[30,'#ff9800'],[60,'#ff5722']].map(([a,c])=>`<path d="M50 50Q46 28 50 6Q54 28 50 50Z" fill="${c}" transform="rotate(${a} 50 56)"/>`).join('')}
<path d="M18 78Q22 52 40 50Q30 66 34 84Z M82 78Q78 52 60 50Q70 66 66 84Z" fill="#ff5722"/><path d="M22 80Q26 62 38 58Q32 70 36 84Z M78 80Q74 62 62 58Q68 70 64 84Z" fill="#ffb300"/>
<ellipse cx="50" cy="60" rx="17" ry="22" fill="#ff8f00"/>${sh('M33 60a17 22 0 1 0 34 0a17 22 0 1 0-34 0')}
<path d="M38 70Q50 96 62 70Q56 78 50 78Q44 78 38 70Z" fill="#ffca28"/>
${eye(43,55,3,'#3e0000')}${eye(57,55,3,'#3e0000')}<path d="M38 50l8 2M62 50l-8 2" stroke="#3e0000" stroke-width="1.6" stroke-linecap="round"/>
<path d="M45 62L50 72L55 62Q50 59 45 62Z" fill="#fdd835" stroke="#e65100" stroke-width="1"/>`);
// 2 الغريفين
A.push(()=>bg('#1a237e',stars([[14,16],[84,20],[74,8,1]]))+
`<path d="M50 88C20 88 12 64 18 48C22 36 30 30 34 36C30 22 44 18 50 26C56 18 70 22 66 36C70 30 78 36 82 48C88 64 80 88 50 88Z" fill="#ffca28"/>${sh('M50 88C20 88 12 64 18 48C22 36 30 30 34 36C30 22 44 18 50 26C56 18 70 22 66 36C70 30 78 36 82 48C88 64 80 88 50 88Z')}
<path d="M28 36L30 18L40 30Z M72 36L70 18L60 30Z" fill="#fff8e1"/>
<path d="M50 28C64 28 72 40 70 54C68 66 60 72 50 72C40 72 32 66 30 54C28 40 36 28 50 28Z" fill="#fff8e1"/>${[[38,36],[50,32],[62,36],[34,48],[66,48]].map(([x,y])=>`<path d="M${x-3} ${y}q3 4 6 0" stroke="#d7ccc8" stroke-width="1.2" fill="none"/>`).join('')}
${eye(40,48,3.3,'#3e2723')}${eye(60,48,3.3,'#3e2723')}<path d="M34 43Q40 40 46 44M66 43Q60 40 54 44" stroke="#3e2723" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M42 55Q50 52 58 55Q58 62 50 74Q42 62 42 55Z" fill="#ffb300" stroke="#e65100" stroke-width="1.2" stroke-linejoin="round"/><path d="M50 74Q47 68 50 64" stroke="#e65100" stroke-width="1" fill="none"/>`);
// 3 ذئب القمر
A.push(()=>bg('#0d1b2a',`<circle cx="74" cy="24" r="14" fill="#eceff1"/><circle cx="70" cy="21" r="3" fill="#cfd8dc"/><circle cx="78" cy="28" r="2" fill="#cfd8dc"/>`+stars([[14,14],[24,30,.9],[44,10]]))+
`<path d="M24 22L36 44L18 50Z M76 22L64 44L82 50Z" fill="#78909c"/><path d="M27 28L34 43L23 46Z M73 28L66 43L77 46Z" fill="#37474f"/>
<path d="M50 30C68 30 82 44 80 60C78 76 64 90 50 92C36 90 22 76 20 60C18 44 32 30 50 30Z" fill="#90a4ae"/>${sh('M50 30C68 30 82 44 80 60C78 76 64 90 50 92C36 90 22 76 20 60C18 44 32 30 50 30Z')}
<path d="M50 52C60 52 66 62 64 74C62 84 56 90 50 90C44 90 38 84 36 74C34 62 40 52 50 52Z" fill="#eceff1"/>
<path d="M30 52Q38 46 46 54Q38 58 30 52Z M70 52Q62 46 54 54Q62 58 70 52Z" fill="#fff"/><circle cx="38.5" cy="52.5" r="2.6" fill="#29b6f6"/><circle cx="61.5" cy="52.5" r="2.6" fill="#29b6f6"/><circle cx="38.5" cy="52.5" r="1.1" fill="#01579b"/><circle cx="61.5" cy="52.5" r="1.1" fill="#01579b"/>
<path d="M45 70Q50 66 55 70Q50 76 45 70Z" fill="#263238"/><path d="M50 74v4M44 80Q50 84 56 80" stroke="#263238" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M50 36q-4 4 0 8q-2-4 0-8Z" fill="#e1f5fe"/><path d="M47 38a5 5 0 1 0 6 0a4 4 0 1 1-6 0Z" fill="#b3e5fc"/>`);
// 4 أسد الكريستال
A.push(()=>bg('#004d40',stars([[16,16,1.4],[84,14],[86,84]],'#a7ffeb'))+
`${Array.from({length:12},(_,k)=>{const a=k*30*Math.PI/180,x=50+Math.cos(a)*34,y=56+Math.sin(a)*34,x1=50+Math.cos(a-.26)*22,y1=56+Math.sin(a-.26)*22,x2=50+Math.cos(a+.26)*22,y2=56+Math.sin(a+.26)*22;return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${k%2?'#80deea':'#b2ebf2'}" stroke="#e0f7fa" stroke-width=".8"/>`}).join('')}
<path d="M50 34C64 34 72 46 70 58C68 72 60 80 50 80C40 80 32 72 30 58C28 46 36 34 50 34Z" fill="#ffd180"/>${sh('M50 34C64 34 72 46 70 58C68 72 60 80 50 80C40 80 32 72 30 58C28 46 36 34 50 34Z')}
${eye(42,52,3,'#00695c')}${eye(58,52,3,'#00695c')}<path d="M44 62Q50 58 56 62L50 68Z" fill="#6d4c41"/><path d="M50 68v4M45 74Q50 77 55 74" stroke="#6d4c41" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M40 40l4 4M60 40l-4 4" stroke="#e65100" stroke-width="1.4" stroke-linecap="round"/><path d="M47 38l3-5 3 5-3 3Z" fill="#e0f7fa" stroke="#00bcd4" stroke-width=".8"/>`);
// 5 قط النيون
A.push(()=>bg('#1a0033',`<path d="M0 82h100" stroke="#ff4fd8" stroke-width="1" opacity=".4"/><path d="M0 90h100" stroke="#22d3ee" stroke-width="1" opacity=".3"/>`)+
`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 70V30L40 44Q50 40 60 44L76 30V70Q76 86 50 86Q24 86 24 70Z" stroke="#ff4fd8" stroke-width="6" opacity=".25"/><path d="M24 70V30L40 44Q50 40 60 44L76 30V70Q76 86 50 86Q24 86 24 70Z" stroke="#ff4fd8" stroke-width="2.6"/>
<path d="M34 56Q40 50 46 56Q40 60 34 56Z M54 56Q60 50 66 56Q60 60 54 56Z" stroke="#22d3ee" stroke-width="2.2"/><path d="M40 52v8M60 52v8" stroke="#22d3ee" stroke-width="2"/>
<path d="M46 66L50 70L54 66" stroke="#ff4fd8" stroke-width="2.2"/><path d="M50 70Q46 76 42 73M50 70Q54 76 58 73" stroke="#ff4fd8" stroke-width="2"/>
<path d="M16 62H34M16 68L34 66M84 62H66M84 68L66 66" stroke="#faff00" stroke-width="1.6" opacity=".9"/></g>`);
// 6 روبوت الحروف
A.push(()=>bg('#212121',`<path d="M0 86h100V100H0Z" fill="#111"/>${[[10,20],[88,30],[14,70]].map(([x,y])=>`<rect x="${x}" y="${y}" width="3" height="3" fill="#455a64"/>`).join('')}`)+
`<path d="M50 14V24" stroke="#90a4ae" stroke-width="2.4"/><circle cx="50" cy="12" r="4" fill="#ff5252"/><circle cx="49" cy="11" r="1.4" fill="#ffcdd2"/>
<rect x="22" y="24" width="56" height="50" rx="12" fill="#b0bec5"/>${sh('M34 24h32a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H34a12 12 0 0 1-12-12V36a12 12 0 0 1 12-12Z')}
<rect x="16" y="40" width="7" height="18" rx="3" fill="#78909c"/><rect x="77" y="40" width="7" height="18" rx="3" fill="#78909c"/>
<rect x="29" y="32" width="42" height="22" rx="7" fill="#0b1e2b"/><text x="40" y="49" font-size="13" text-anchor="middle" fill="#00e5ff" font-weight="900" font-family="serif">ح</text><text x="60" y="49" font-size="13" text-anchor="middle" fill="#00e5ff" font-weight="900" font-family="serif">ر</text>
<rect x="36" y="60" width="28" height="8" rx="3" fill="#37474f"/>${[0,1,2,3].map(k=>`<rect x="${39+k*6}" y="61.5" width="3" height="5" fill="#90a4ae"/>`).join('')}
<rect x="30" y="76" width="40" height="12" rx="4" fill="#78909c"/><circle cx="38" cy="82" r="2" fill="#69f0ae"/><circle cx="62" cy="82" r="2" fill="#ffd740"/>`);
// 7 يونيكورن الذهب
A.push(()=>bg('#3e2723',stars([[14,16,1.4],[84,24],[20,40]],'#ffd54f'))+
`<path d="M58 24L70 2L64 28Z" fill="#ffd54f" stroke="#c49000" stroke-width="1"/><path d="M60 18l6-3M61 12l6-3M62 23l5-2" stroke="#c49000" stroke-width="1.2"/>
<path d="M30 40Q26 60 40 76L36 94H70L70 78Q84 72 84 58Q84 46 72 40Q64 30 50 32Q38 32 30 40Z" fill="#fafafa"/>${sh('M30 40Q26 60 40 76L36 94H70L70 78Q84 72 84 58Q84 46 72 40Q64 30 50 32Q38 32 30 40Z')}
<path d="M34 34Q20 44 22 66Q14 54 18 40Q22 28 34 26Q44 22 52 30Q42 28 34 34Z" fill="#ffca28"/><path d="M24 70Q16 62 20 50M28 78Q18 74 18 64" stroke="#ffb300" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M56 34L52 22L64 30Z" fill="#fafafa"/>
<path d="M70 52Q80 52 84 62Q80 70 72 68" fill="#f8bbd0"/><circle cx="80" cy="62" r="1.6" fill="#ad1457"/>
${eye(60,50,3.4,'#3e2723')}<path d="M54 45q6-4 12 0" stroke="#3e2723" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M62 58q4 2 6 0" stroke="#ec407a" stroke-width="1.2" fill="none"/>`);
return A;})();
const CART=(()=>{
const eye=(x,y,r=3.4,c='#1b1b1b')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.35}" fill="#fff"/>`;
const sh=d=>`<path d="${d}" fill="url(#rvH)"/>`;
const bg=(c,ex='')=>`<rect width="100" height="100" fill="${c}"/>${ex}<rect width="100" height="100" fill="url(#rvB)"/>`;
const fur=(pts,c,w=1.4)=>pts.map(([x,y,dx,dy])=>`<path d="M${x} ${y}q${dx/2} ${dy*0.6} ${dx} ${dy}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`).join('');
const waves=(y,c,o=.5)=>`<path d="M0 ${y}q8-5 16 0t16 0t16 0t16 0t16 0t16 0t16 0V100H0Z" fill="${c}" opacity="${o}"/>`;
const A=[];
// 0 mammoth
A.push(()=>{const b='#7b4a2c',d='#5a3219';return bg('#dcecf7',`<circle cx="18" cy="20" r="2" fill="#fff"/><circle cx="80" cy="14" r="1.6" fill="#fff"/><circle cx="66" cy="28" r="1.3" fill="#fff"/><path d="M0 86q30-8 60-2t40 0V100H0Z" fill="#fff"/>`)+
`<path d="M22 60q-6-30 18-40q12-8 24 0q20 6 16 34q-2 12-10 18H30q-8-4-8-12Z" fill="${b}"/>
<path d="M20 56q-8 4-8 14q2 10 12 10q4-10 2-20Z" fill="${d}"/><path d="M80 56q8 4 8 14q-2 10-12 10q-4-10-2-20Z" fill="${d}"/>
${sh('M22 60q-6-30 18-40q12-8 24 0q20 6 16 34q-2 12-10 18H30q-8-4-8-12Z')}
<path d="M40 22q10-10 20 0q-4-4-10-3q-6-1-10 3Z" fill="${d}"/>
${fur([[34,30,-3,5],[44,26,-2,6],[56,26,2,6],[66,30,3,5],[30,44,-3,5],[70,44,3,5]],d)}
<path d="M44 56q6-6 12 0v14q0 10 6 14q4 2 2 6q-6 2-10-4q-8-8-10-16Z" fill="${b}"/><path d="M44 56q6-6 12 0v14q0 10 6 14q4 2 2 6q-6 2-10-4q-8-8-10-16Z" fill="url(#rvH)"/>
${fur([[47,62,4,0],[47,68,5,0],[48,74,5,0]],d,1)}
<path d="M42 66q-12 6-16 20q-1 4 3 2q6-12 15-17Z" fill="#fff6e0" stroke="#cdbb95" stroke-width="1"/><path d="M58 66q12 6 16 20q1 4-3 2q-6-12-15-17Z" fill="#fff6e0" stroke="#cdbb95" stroke-width="1"/>
${eye(38,50,2.8)}${eye(62,50,2.8)}`});
// 1 dodo
A.push(()=>bg('#e8f5e9',`<path d="M0 84h100v16H0Z" fill="#a5d6a7"/>`)+
`<path d="M26 88q-8-24 6-40q2-20 16-24q16-2 18 14q2 10-4 18q14 6 12 22q-2 10-14 12H34q-6 0-8-2Z" fill="#9aa1a6"/>${sh('M26 88q-8-24 6-40q2-20 16-24q16-2 18 14q2 10-4 18q14 6 12 22q-2 10-14 12H34q-6 0-8-2Z')}
<path d="M30 60q8 8 18 6q10-2 16 6" stroke="#7f878c" stroke-width="2" fill="none"/>
<path d="M22 76q-10-6-8-14q8 0 12 8M24 82q-12 0-14-8q8-2 14 4" fill="#f5f5f5" stroke="#cfcfcf"/>
<path d="M60 26q10-2 22 4q8 4 6 12q-2 6-8 4q-2-4-6-6q-8-2-14-2Z" fill="#c5d16b"/><path d="M80 34q8 2 8 8q-1 4-6 4q-4-6-2-12Z" fill="#e6c12f"/><path d="M62 32q10-1 18 4" stroke="#8d9a3a" stroke-width="1.2" fill="none"/>
<path d="M50 18q6-4 10 2q-6 0-10-2Z" fill="#7f878c"/>${eye(56,30,2.6)}
<path d="M40 90l-2 6h8M54 90l2 6h-8" stroke="#e6c12f" stroke-width="3" fill="none" stroke-linecap="round"/>`);
// 2 thylacine
A.push(()=>{const b='#c9a26d',d='#5b3b1e';return bg('#fff1d6',`<path d="M0 80q50-10 100 0V100H0Z" fill="#d7b27a" opacity=".5"/>`)+
`<path d="M26 96q-4-26 10-36h30q14 10 10 36Z" fill="${b}"/>${[0,1,2].map(k=>`<path d="M${36+k*10} 66q2 10-2 22" stroke="${d}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join('')}
<path d="M30 24q-4-10 2-14q8 2 10 12Z" fill="${b}" stroke="${d}" stroke-width="1"/><path d="M70 24q4-10-2-14q-8 2-10 12Z" fill="${b}" stroke="${d}" stroke-width="1"/><path d="M33 22q-1-6 2-8q3 2 4 7Z M67 22q1-6-2-8q-3 2-4 7Z" fill="#f2b5a7"/>
<path d="M30 40q0-20 20-20t20 20q0 10-4 16q-4 16-16 18q-12-2-16-18q-4-6-4-16Z" fill="${b}"/>${sh('M30 40q0-20 20-20t20 20q0 10-4 16q-4 16-16 18q-12-2-16-18q-4-6-4-16Z')}
<path d="M40 52q10-4 20 0q0 14-10 20q-10-6-10-20Z" fill="#ead7b4"/><ellipse cx="50" cy="56" rx="4.5" ry="3" fill="#2b1b10"/><path d="M50 59v5M44 66q6 4 12 0" stroke="#2b1b10" stroke-width="1.3" fill="none"/>
${eye(41,40,3)}${eye(59,40,3)}<path d="M44 26l2 6M50 24v6M56 26l-2 6" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`});
// 3 quagga
A.push(()=>{const b='#8b5e3c';return bg('#f1f8e9',`<path d="M0 82q50-8 100 0V100H0Z" fill="#c5e1a5"/>`)+
`<path d="M44 96q-6-20 2-40l18-4q10 20 6 44Z" fill="${b}"/>
<path d="M36 18q6-8 12-2l-4 8Z" fill="${b}" stroke="#3b2414"/><path d="M58 16q6-6 10 2l-8 6Z" fill="${b}" stroke="#3b2414"/>
<path d="M44 22q16-6 22 8l2 20q0 16-8 26q-6 8-16 6q-10-2-12-12q2-20 2-30q2-14 10-18Z" fill="${b}"/>
${[0,1,2,3,4].map(k=>`<path d="M${40+k*1} ${30+k*7}q12 -3 26 ${-1+k}" stroke="#fff3e0" stroke-width="2.6" fill="none"/>`).join('')}
${sh('M44 22q16-6 22 8l2 20q0 16-8 26q-6 8-16 6q-10-2-12-12q2-20 2-30q2-14 10-18Z')}
<path d="M34 66q4-8 14-6q8 4 8 12q-2 8-12 8q-10-2-10-14Z" fill="#3b2414"/><ellipse cx="40" cy="70" rx="1.6" ry="2.4" fill="#000"/><ellipse cx="48" cy="72" rx="1.6" ry="2.4" fill="#000"/>
<path d="M66 24q8 10 6 28q6 12 2 34" stroke="#3b2414" stroke-width="5" fill="none" stroke-dasharray="2 2"/>${eye(54,40,3)}${eye(42,40,2.4)}
<path d="M56 96l4-16" stroke="#fff3e0" stroke-width="2" opacity=".6"/>`});
// 4 sea cow
A.push(()=>bg('#8fd3f4',`<path d="M0 30h100" stroke="#bdeaff" stroke-width="2" opacity=".6"/><circle cx="20" cy="22" r="2" fill="#e8f8ff" opacity=".8"/><circle cx="82" cy="30" r="3" fill="none" stroke="#e8f8ff"/><path d="M0 88h100v12H0Z" fill="#2f7fa8" opacity=".6"/>`)+
`<path d="M10 70q4-40 40-44q36 0 42 36q4 26-24 30H30q-20-2-20-22Z" fill="#6b7d86"/>${sh('M10 70q4-40 40-44q36 0 42 36q4 26-24 30H30q-20-2-20-22Z')}
<path d="M22 50q4 6 2 12M78 46q-2 8 2 14M40 32q6 4 14 0" stroke="#55656e" stroke-width="1.3" fill="none"/>
<path d="M30 66q20-12 40 0q4 14-20 18q-24-4-20-18Z" fill="#8a9aa2"/>${[[38,70],[44,68],[56,68],[62,70],[42,76],[58,76],[50,74]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#3d4a50"/>`).join('')}
<path d="M44 72q6-3 12 0" stroke="#3d4a50" stroke-width="1.6" fill="none"/><path d="M34 74l-8 2M34 72l-8-2M66 74l8 2M66 72l8-2" stroke="#3d4a50" stroke-width=".8"/>
${eye(36,52,2.2)}${eye(64,52,2.2)}<path d="M8 76q-6 6-2 14q6-6 8-12Z M92 76q6 6 2 14q-6-6-8-12Z" fill="#55656e"/>`);
// 5 moa
A.push(()=>bg('#e8f1e0',`<path d="M0 74q30-10 60-4t40-2V100H0Z" fill="#9ccc65" opacity=".6"/><path d="M8 72q4-16 8 0M84 70q3-12 6 0" stroke="#558b2f" stroke-width="2" fill="none"/>`)+
`<path d="M20 98q-6-30 20-36q20-4 34 10q10 14 2 26Z" fill="#6d4c33"/>${fur([[30,70,-2,8],[40,68,-1,9],[50,70,0,9],[60,72,1,8],[70,78,1,8],[26,84,-2,8]],'#4a2f1d',1.6)}${sh('M20 98q-6-30 20-36q20-4 34 10q10 14 2 26Z')}
<path d="M50 66q-4-26 4-44" stroke="#6d4c33" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M50 66q-4-26 4-44" stroke="#4a2f1d" stroke-width="2" fill="none" stroke-dasharray="1.5 4" opacity=".7"/>
<ellipse cx="56" cy="18" rx="9" ry="7" fill="#7a5638"/><path d="M63 16q10 0 14 4q-6 3-14 2Z" fill="#d9c7a0" stroke="#a08a5e"/>${eye(57,16,2.3)}`);
// 6 yeti
A.push(()=>bg('#dff3fb',`<path d="M0 60l18-22 14 14 18-26 20 22 14-14 16 22V100H0Z" fill="#fff" opacity=".7"/><circle cx="14" cy="16" r="1.5" fill="#fff"/><circle cx="84" cy="12" r="1.8" fill="#fff"/>`)+
`<path d="M16 100q-4-30 8-44q-4-26 26-34q30 8 26 34q12 14 8 44Z" fill="#f7fbff"/>${fur([[22,58,-4,6],[20,72,-4,6],[78,58,4,6],[80,72,4,6],[34,26,-3,4],[50,20,0,4],[66,26,3,4],[24,86,-3,6],[76,86,3,6]],'#c7d6e0',1.8)}${sh('M16 100q-4-30 8-44q-4-26 26-34q30 8 26 34q12 14 8 44Z')}
<path d="M32 46q18-12 36 0q4 20-18 30q-22-10-18-30Z" fill="#7d93a8"/>${eye(42,48,2.8,'#0b1a2a')}${eye(58,48,2.8,'#0b1a2a')}<path d="M38 43l8 2M62 43l-8 2" stroke="#3a4b5c" stroke-width="1.6"/>
<path d="M46 56q4 3 8 0" stroke="#3a4b5c" stroke-width="1.6" fill="none"/><path d="M40 62q10 8 20 0q-10 4-20 0Z" fill="#2a1b1b"/><path d="M43 62l2 4 2-3.5M57 62l-2 4-2-3.5" fill="#fff"/>`);
// 7 nessie
A.push(()=>bg('#6aa7a0',`<path d="M0 0h100v40H0Z" fill="#9ccfd0" opacity=".5"/><path d="M0 46l14-10 12 8 16-12 18 10 16-8 24 12V58H0Z" fill="#2f5d50"/>`)+
`${waves(64,'#24596a',1)}<path d="M66 70q6-14 14 0Z M84 70q4-9 9 0Z" fill="#2e7d5b"/>
<path d="M30 74q-6-30 6-46q8-10 18-8q10 2 10 10q-4 4-10 2q-6 0-8 10q-4 16 4 32Z" fill="#2e7d5b"/>${sh('M30 74q-6-30 6-46q8-10 18-8q10 2 10 10q-4 4-10 2q-6 0-8 10q-4 16 4 32Z')}
<path d="M36 40q4 2 4 8M34 52q4 2 4 8M34 64q4 2 4 8" stroke="#a5d6a7" stroke-width="2.4" fill="none" stroke-linecap="round"/>${eye(54,24,2.4)}<path d="M58 30q3 1 5-1" stroke="#1b4d36" stroke-width="1.2" fill="none"/>
${waves(78,'#1e4f5e',.9)}`);
// 8 chupacabra
A.push(()=>bg('#2b2a26',`<circle cx="78" cy="22" r="10" fill="#e9e2b6"/><circle cx="74" cy="20" r="2" fill="#cfc79a"/><path d="M0 86q50-10 100 0V100H0Z" fill="#4e4434"/>`)+
`<path d="M22 96q-2-28 10-40l-6-20q10 2 14 14q10-4 20 0q4-12 14-14l-6 20q12 12 10 40Z" fill="#6b7a52"/>${sh('M22 96q-2-28 10-40l-6-20q10 2 14 14q10-4 20 0q4-12 14-14l-6 20q12 12 10 40Z')}
${[0,1,2,3,4].map(k=>`<path d="M${38+k*6} ${46-(k==2?2:0)}l3-12 3 12Z" fill="#3c4a2a"/>`).join('')}
<path d="M34 64q16-6 32 0q0 16-16 22q-16-6-16-22Z" fill="#596846"/><path d="M38 76q12 6 24 0q-12 10-24 0Z" fill="#1a1208"/><path d="M42 77l2 5 2-4.5M58 77l-2 5-2-4.5" fill="#f5f5dc"/>
${eye(40,60,3.2,'#d50000')}${eye(60,60,3.2,'#d50000')}<path d="M34 55l10 3M66 55l-10 3" stroke="#2b3320" stroke-width="2"/><ellipse cx="46" cy="70" rx="1.2" ry="1.6" fill="#1a1208"/><ellipse cx="54" cy="70" rx="1.2" ry="1.6" fill="#1a1208"/>`);
// 9 roc
A.push(()=>bg('#ffe9b3',`<circle cx="20" cy="20" r="12" fill="#fff4d0"/><path d="M0 92q50-14 100 0V100H0Z" fill="#c8a165"/>`)+
`<path d="M10 70q10-30 40-26q-8 30-36 40Z" fill="#5d3b22"/><path d="M90 66q-10-30-40-22q8 30 36 38Z" fill="#5d3b22"/>
<path d="M30 100q-6-34 4-50q4-24 22-26q18 0 20 20q2 12-6 20q8 14 4 36Z" fill="#7a4f2e"/>${sh('M30 100q-6-34 4-50q4-24 22-26q18 0 20 20q2 12-6 20q8 14 4 36Z')}
<path d="M40 30q10-10 26-2q-8 4-14 2q-6-2-12 0Z" fill="#f2e6cf"/>${fur([[40,62,-3,6],[50,66,0,6],[60,62,3,6],[44,78,-3,6],[56,78,3,6]],'#4a2f1a',1.6)}
<path d="M66 38q14-2 18 8q2 8-6 10q0-6-4-8q-4-2-8-1Z" fill="#f5b900"/><path d="M66 46q6-1 10 2" stroke="#b07a00" stroke-width="1.2" fill="none"/>
${eye(60,38,3,'#2b1200')}<path d="M54 33l12 2" stroke="#3b220e" stroke-width="2.2" stroke-linecap="round"/>`);
// 10 kraken
A.push(()=>bg('#0f2436',`<circle cx="20" cy="18" r="2" fill="#3f6f8f"/><circle cx="76" cy="30" r="3" fill="none" stroke="#3f6f8f"/><circle cx="86" cy="18" r="1.6" fill="#3f6f8f"/>`)+
`${[[18,70,-14,10,0,26],[30,76,-6,16,-12,22],[44,78,-2,18,6,20],[58,78,2,18,-6,20],[70,76,8,14,14,22],[82,68,14,8,18,28]].map(([x,y,a,b,c,d])=>`<path d="M${x} ${y-10}q${a} ${b} ${c} ${d}" stroke="#b71c1c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x} ${y-10}q${a} ${b} ${c} ${d}" stroke="#ef9a9a" stroke-width="2" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>`).join('')}
<path d="M24 60q-4-44 26-48q30 4 26 48q-12 10-26 10q-14 0-26-10Z" fill="#d32f2f"/>${sh('M24 60q-4-44 26-48q30 4 26 48q-12 10-26 10q-14 0-26-10Z')}
<circle cx="40" cy="28" r="3" fill="#ef5350"/><circle cx="58" cy="22" r="2" fill="#ef5350"/><circle cx="62" cy="36" r="2.4" fill="#ef5350"/>
<ellipse cx="38" cy="50" rx="7" ry="6" fill="#ffecb3"/><ellipse cx="62" cy="50" rx="7" ry="6" fill="#ffecb3"/><rect x="34" y="48.5" width="8" height="3.4" rx="1.6" fill="#1b1b1b"/><rect x="58" y="48.5" width="8" height="3.4" rx="1.6" fill="#1b1b1b"/>`);
// 11 manticore
A.push(()=>bg('#4e342e',`<path d="M0 90q50-10 100 0V100H0Z" fill="#3e2723"/>`)+
`<path d="M84 96q14-40-6-62q-12-12-22-4" stroke="#8d1c1c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M56 30q-6-6-2-12q8 2 8 10Z" fill="#212121"/>
<path d="M8 40q10-14 26-4q-10 4-16 14Z" fill="#5d1f1f"/>
<circle cx="44" cy="58" r="30" fill="#e07b10"/>${[...Array(14)].map((_,k)=>{const a=k/14*Math.PI*2,x=44+Math.cos(a)*30,y=58+Math.sin(a)*30;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#b85c06"/>`}).join('')}
<path d="M28 56q0-18 16-18t16 18q0 18-16 20q-16-2-16-20Z" fill="#ffb74d"/>${sh('M28 56q0-18 16-18t16 18q0 18-16 20q-16-2-16-20Z')}
<path d="M36 64q8-4 16 0q0 8-8 10q-8-2-8-10Z" fill="#ffe0b2"/><path d="M41 63l3 3 3-3Z" fill="#4e342e"/><path d="M44 66v4M39 71q5 3 10 0" stroke="#4e342e" stroke-width="1.2" fill="none"/>
${eye(37,53,2.6)}${eye(51,53,2.6)}<path d="M33 49l7 2M55 49l-7 2" stroke="#8a4a00" stroke-width="1.6"/>`);
// 12 hydra
A.push(()=>bg('#16361b',`<path d="M0 84h100v16H0Z" fill="#2e5d2a"/>`)+
`${[[20,84,14,26,-14],[50,84,50,16,0],[80,84,86,26,14]].map(([x,y,hx,hy,t])=>`<path d="M${x} ${y+12}q${t*0.6} -30 ${hx-x} ${hy-y}" stroke="#2e7d32" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${x} ${y+12}q${t*0.6} -30 ${hx-x} ${hy-y}" stroke="#a5d6a7" stroke-width="3" fill="none" stroke-dasharray="2 5" stroke-linecap="round" opacity=".6"/>
<g transform="translate(${hx} ${hy}) rotate(${t})"><path d="M-10 2q0-12 10-12t10 12q-2 8-10 9q-8-1-10-9Z" fill="#43a047"/><path d="M-10 2q0-12 10-12t10 12q-2 8-10 9q-8-1-10-9Z" fill="url(#rvH)"/><path d="M-5 -9l-3-6 5 4M5 -9l3-6-5 4" fill="#1b5e20"/><path d="M-6 6q6 4 12 0" stroke="#1b3d1c" stroke-width="1.4" fill="none"/><path d="M0 9v4l-2 2M0 13l2 2" stroke="#e53935" stroke-width="1"/><circle cx="-4" cy="-1" r="2" fill="#ffeb3b"/><circle cx="4" cy="-1" r="2" fill="#ffeb3b"/><path d="M-4 -2.5v3M4 -2.5v3" stroke="#000" stroke-width="1"/></g>`).join('')}`);
// 13 leviathan
A.push(()=>bg('#0b3d66',`<circle cx="80" cy="16" r="2" fill="#6fb6e6"/><circle cx="14" cy="26" r="2.6" fill="none" stroke="#6fb6e6"/>`)+
`<path d="M-4 96q20-20 46-6q20 10 40-10" stroke="#1565c0" stroke-width="16" fill="none"/>
<path d="M16 66q2-30 34-40q30-4 40 20q-4 10-20 14q8 8 4 18q-30 6-58-12Z" fill="#29b6f6"/>${sh('M16 66q2-30 34-40q30-4 40 20q-4 10-20 14q8 8 4 18q-30 6-58-12Z')}
${[[30,40],[40,34],[50,30],[60,30]].map(([x,y])=>`<path d="M${x} ${y}l4-12 4 12Z" fill="#0277bd"/>`).join('')}
<path d="M47 58L91 46.5Q93.5 56 86 64Z" fill="#0d1b2a" stroke="#01579b" stroke-width="1.2" stroke-linejoin="round"/><path d="M60 60Q74 59 84 61" stroke="#c62828" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
${[0,1,2,3,4].map(k=>{const x=53+k*7.4,yu=58-(11.5/44)*(x-47),yl=58+(6/39)*(x-47);return`<path d="M${(x-2.8).toFixed(1)} ${(yu+.7).toFixed(1)}L${(x+2.8).toFixed(1)} ${(yu-.7).toFixed(1)}L${x.toFixed(1)} ${(yu+5.2).toFixed(1)}Z" fill="#fff"/>`+(k<4?`<path d="M${(x+1).toFixed(1)} ${(yl-.4).toFixed(1)}L${(x+6).toFixed(1)} ${(yl+.4).toFixed(1)}L${(x+3.5).toFixed(1)} ${(yl-4.6).toFixed(1)}Z" fill="#f1f5f9"/>`:'')}).join('')}
${[[28,52],[36,46],[40,58],[30,62]].map(([x,y])=>`<path d="M${x} ${y}q3-3 6 0" stroke="#0288d1" stroke-width="1.2" fill="none"/>`).join('')}
${eye(62,40,3.2,'#ffeb3b')}<path d="M62 37.5v5" stroke="#000" stroke-width="1.2"/><path d="M8 58q-8-4-6-14q8 2 10 10Z" fill="#0277bd"/>
${waves(86,'#082c4c',.85)}`);
// 14 chimera
A.push(()=>bg('#3a1660',`<path d="M0 90q50-10 100 0V100H0Z" fill="#251040"/>`)+
`<path d="M84 98q10-20-2-30q-8-6-2-14" stroke="#33691e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M80 52q-6-6 2-10q8 2 4 10Z" fill="#558b2f"/><circle cx="80" cy="47" r="1.2" fill="#ff1744"/>
<path d="M60 40q4-20 18-22q-2 10-8 14q8-2 12 4q-8 4-16 6Z" fill="#cfc4b2"/><path d="M66 22q4-12 14-10q-6 4-8 12Z M74 24q8-8 16-4q-8 2-12 8Z" fill="none" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>${eye(70,30,1.8)}<path d="M76 38q2 6-2 10" stroke="#a1887f" stroke-width="2" fill="none"/>
<circle cx="40" cy="60" r="28" fill="#f9a825"/>${[...Array(13)].map((_,k)=>{const a=k/13*Math.PI*2,x=40+Math.cos(a)*28,y=60+Math.sin(a)*28;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#c17900"/>`}).join('')}
<path d="M25 58q0-17 15-17t15 17q0 17-15 19q-15-2-15-19Z" fill="#ffcc80"/>${sh('M25 58q0-17 15-17t15 17q0 17-15 19q-15-2-15-19Z')}
<path d="M33 66q7-4 14 0q0 7-7 9q-7-2-7-9Z" fill="#fff3e0"/><path d="M37 65l3 3 3-3Z" fill="#4e342e"/><path d="M40 68v3M35 72q5 3 10 0" stroke="#4e342e" stroke-width="1.2" fill="none"/>${eye(34,55,2.4)}${eye(46,55,2.4)}`);
// 15 ice dragon
A.push(()=>bg('#d6f0fb',`<path d="M0 0h100v100H0Z" fill="url(#rvB)"/>${[[14,14],[84,22],[70,10],[24,40]].map(([x,y])=>`<path d="M${x-3} ${y}h6M${x} ${y-3}v6M${x-2} ${y-2}l4 4M${x+2} ${y-2}l-4 4" stroke="#fff" stroke-width="1"/>`).join('')}`)+
`<path d="M24 100q-4-30 10-44l-2-10q16-24 38-12q18 10 16 26q-2 10-12 14l-8 2q4 14 2 24Z" fill="#81d4fa"/>${sh('M24 100q-4-30 10-44l-2-10q16-24 38-12q18 10 16 26q-2 10-12 14l-8 2q4 14 2 24Z')}
<path d="M40 30q-14-12-12-26q8 8 18 18Z M56 26q-4-16 6-24q2 10 0 22Z" fill="#e1f5fe" stroke="#4fc3f7"/>
<path d="M58 48q14 0 28 2q-2 8-14 10q-10 2-18-2Z" fill="#4fc3f7"/><path d="M62 56l2 4 2-4M70 57l2 4 2-4" fill="#fff"/><circle cx="82" cy="49" r="1.2" fill="#01579b"/>
${eye(56,40,3,'#0d47a1')}<path d="M50 36l10-1" stroke="#01579b" stroke-width="2"/>${[[36,60],[34,70],[36,80],[30,90]].map(([x,y])=>`<path d="M${x} ${y}l-6-4 2 6Z" fill="#e1f5fe" stroke="#4fc3f7" stroke-width=".8"/>`).join('')}
<path d="M84 52q10 2 16-2M84 56q10 6 16 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`);
return A;})();


const CAGE=[['الماموث الصوفي','#e3f2fd','#8d6e63','round','n','long','fluff',5],['طائر الدودو','#fff8e1','#9e9e9e','none','big','bill','white',5],['النمر التسماني','#ffe0b2','#c49a6c','point','n','muzzle','stripes',6],['الكواجا','#f1f8e9','#a1887f','point','n','muzzle','stripes',6],
 ['بقرة البحر','#b3e5fc','#78909c','none','n','muzzle','whisk',7],['طائر الموا','#efebe9','#795548','none','big','bill','',7],['الييتي','#e0f7fa','#fafafa','tiny','big','muzzle','fluff',8],['نيسي','#004d40','#26a69a','none','big','nose','spots',8],
 ['التشوباكابرا','#263238','#558b2f','point','huge','flat','quills',9],['الرخ العملاق','#ffecb3','#6d4c41','tuft','big','bill','white',9],['الكراكن','#0d1b2a','#c62828','gill','huge','flat','spots',10],['المانتيكور','#3e2723','#ff8f00','round','big','muzzle','mask',10],
 ['الهيدرا','#1b5e20','#43a047','point','big','flat','scales',11],['الليفياثان','#01579b','#4fc3f7','gill','huge','muzzle','scales',12],['الكيميرا','#4a148c','#ffb300','tuft','big','muzzle','spots',13],['تنين الثلج','#e1f5fe','#81d4fa','tuft','big','muzzle','scales',15]];
CAGE.forEach((c,i)=>{TIER['k:'+i]=c[7]>=10?'legend':'epic'});
const keyPrice=()=>100+(lvl(P.xp).n-1)*25;
function cages(){const own=P.cgot||[],kp=keyPrice();
  show(`<div class="row sp" style="margin-bottom:6px"><h2>🔒 الأقفاص</h2><span class="badge k">🔑 ${P.keys||0}</span></div>
  <p class="small mute" style="margin-top:0">حيوانات نادرة ومنقرضة ومجهولة وأسطورية محبوسة. كل حيوان محتاج عدد مفاتيح عشان يخرج، وبعدها يبقى أفاتارك.</p>
  ${CAGE.every((c,i)=>(P.cgot||[]).includes(i))?`<div class="card center"><b>🎉 فتحت كل الأقفاص!</b><div class="small mute">مش محتاج مفاتيح تاني</div></div>`:`<div class="card row sp"><div><b>🔑 المفتاح بـ ${kp} عملة</b><div class="small mute">السعر بيزيد كل ما مستواك يعلى · معاك ${P.coins} عملة</div></div><div class="row"><button class="btn y sm" data-act="buykey" data-arg="1">اشتري 1</button><button class="btn b sm" data-act="buykey" data-arg="5">اشتري 5</button></div></div>`}
  <div class="cgrid">${CAGE.map((c,i)=>{const ok=own.includes(i),can=(P.keys||0)>=c[7];return`<div class="cage ${ok?'free':''}">${cageBox(i,ok)}<b>${esc(c[0])}</b>
   ${ok?`<button class="btn k sm" data-act="pickav" data-arg="k:${i}">${P.avatar==='k:'+i&&!P.photo?'✓ مستخدم':'استخدمه'}</button>`:`<button class="btn ${can?'y':'g'} sm" data-act="opencage" data-arg="${i}">🔑 × ${c[7]}</button>`}</div>`}).join('')}</div>`,'cages')}
