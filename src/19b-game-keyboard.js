/* ===== ⌨️ كيبورد اللعبة الثابت =====
   نفس كيبورد حزّر فزّر (وبنفس ثيم المتجر) تحت في كل خانات الإجابة. كيبورد الموبايل مبيفتحش خالص،
   فمفيش قفل وفتح ولا سكرول غريب كل ما تجاوب أو تدوس على خانة تانية: تدوس على الخانة وتكتب من تحت على طول.
   GKA: خانات الإجابة في الألعاب (الكيبورد ظاهر طول ما هي على الشاشة)
   GKF: خانات تانية فيها إجابة (سؤال اليوم وتجارب الشرح): الكيبورد بيظهر لما تدوس عليها بس */
const GKA='#qi,#sbi,#gxi,#aui,#tgi,#dui,#fa,input[data-cat]:not(.tryin)',GKF='#qa,input.tryin',GKS=GKA+','+GKF;
let GKT=null,GKR=0,GKDEL=0,GKLR=null;
const gkOn=()=>!(P.set&&P.set.nativeKb);
const gkVis=e=>e&&e.isConnected&&!e.disabled&&e.getClientRects().length>0&&!e.closest('[hidden]');
function gkHTML(){const k=eqd('kb'),kb=c=>`<button type="button" tabindex="-1" class="wdk ${WDLP[c]?'lp':''}" data-gk="${c}" data-arg="${c}">${c}${WDLP[c]?`<i class="lpd">${WDLP[c][0]}</i>`:''}</button>`;
  return`<div class="wdkb ${P.eq&&P.eq.kb&&P.eq.kb!=='classic'?'kbs':''}" style="--ka:${k.a};--kb2:${k.b};--ks:${k.s};--kf:${k.f}">${WDK.map((r,i)=>`<div class="wdkr">${r.map(kb).join('')}${i===2?`<button type="button" tabindex="-1" class="wdk bk" data-gk="del" aria-label="مسح"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 5h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H8l-6-7z"/><path d="M11 9l6 6M17 9l-6 6"/></svg></button>`:''}</div>`).join('')}
   <div class="wdkr wdkr4"><button type="button" tabindex="-1" class="wdk sp" data-gk="sp">مسافة</button><button type="button" tabindex="-1" class="wdk wide ok" data-gk="ok" aria-label="إدخال">إدخال <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M10 6l-6 6 6 6"/></svg></button></div></div>`}
/* الخانة اللي هنكتب فيها: اللي واقف عليها، وإلا آخر واحدة دوست عليها، وإلا أول خانة فاضية */
function gkTarget(){const a=document.activeElement;if(a&&a.matches&&a.matches(GKS)&&gkVis(a))return GKT=a;if(gkVis(GKT))return GKT;
  const all=[...document.querySelectorAll(GKA)].filter(gkVis);return GKT=all.find(x=>!x.value)||all[0]||null}
function gkSync(){GKR=0;const on=gkOn(),inp=[...document.querySelectorAll(GKS)];
  inp.forEach(i=>{if(on){if(i.getAttribute('inputmode')!=='none'){i.dataset.im=i.getAttribute('inputmode')||'';i.setAttribute('inputmode','none')}}else if(i.dataset.im!=null){i.dataset.im?i.setAttribute('inputmode',i.dataset.im):i.removeAttribute('inputmode');delete i.dataset.im}});
  const a=document.activeElement,show=on&&!document.querySelector('.cover')&&(inp.some(i=>i.matches(GKA)&&gkVis(i))||(a&&a.matches&&a.matches(GKF)&&gkVis(a)));
  let el=$('#gkb');
  if(!show){if(el&&!el.hidden){el.hidden=true;document.body.classList.remove('gkon')}return}
  const sk=(P.eq&&P.eq.kb||'classic')+(document.documentElement.dataset.dark!=null?'d':'');
  if(!el){el=document.createElement('div');el.id='gkb';document.body.appendChild(el);gkBind(el)}
  if(el.dataset.sk!==sk){el.innerHTML=gkHTML();el.dataset.sk=sk}
  const was=el.hidden;el.hidden=false;document.body.classList.add('gkon');const h=el.offsetHeight;if(was||h!==+el.dataset.h){el.dataset.h=h;document.body.style.setProperty('--gkh',h+'px')}
  /* أول ما الكيبورد يظهر بس بنظبط المكان. خانة سؤال جديد في نفس المكان متعملش سكرول (ده كان النطّ مع كل سؤال) */
  const t=gkTarget();if(t&&(was||t!==GKLR)){const w0=was,hh=!was&&Date.now()-HOLDT<600;GKLR=t;if(!hh)requestAnimationFrame(()=>requestAnimationFrame(()=>gkReveal(t,w0)))}}
/* خانة الكتابة لازم تبقى باينة فوق الكيبورد (ومعاها السؤال لو فيه مكان)، وتحت الشريط اللي فوق */
function gkTopLim(){let b=0;for(const e of document.body.children){if(e.id==='gkb'||e.hidden)continue;const cs=getComputedStyle(e);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;const r=e.getBoundingClientRect();if(r.top<=2&&r.height<innerHeight/3)b=Math.max(b,r.bottom)}return b+8}
function gkScroller(e){for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){if(x.scrollHeight>x.clientHeight+2&&/(auto|scroll)/.test(getComputedStyle(x).overflowY))return x}return document.scrollingElement||document.documentElement}
function gkReveal(t,force){const kb=$('#gkb');if(!t||!gkVis(t)||!kb||kb.hidden)return;
  const top=gkTopLim(),bot=kb.getBoundingClientRect().top-10,ir=t.getBoundingClientRect(),box=t.closest('.gxq,.qq,.qcard,.card,form')||t,r=box.getBoundingClientRect();
  if(!force&&ir.top>=top&&ir.bottom<=bot)return;
  let dy=0;if(r.bottom>bot)dy=r.bottom-bot;if(r.top-dy<top)dy=Math.max(ir.bottom-bot,0)||(ir.top<top?ir.top-top:0);if(ir.top-dy<top)dy=ir.top-top;
  if(Math.abs(dy)>2)gkScroller(t).scrollBy({top:dy,behavior:'smooth'})}
const gkSoon=()=>{if(!GKR)GKR=requestAnimationFrame(gkSync)};
function gkIns(t,s){const v=t.value,a=t.selectionStart??v.length,b=t.selectionEnd??a;if(t.maxLength>0&&v.length-(b-a)+s.length>t.maxLength)return;
  t.value=v.slice(0,a)+s+v.slice(b);try{t.setSelectionRange(a+s.length,a+s.length)}catch(e){}t.dispatchEvent(new Event('input',{bubbles:true}))}
function gkBack(t){const v=t.value;let a=t.selectionStart??v.length,b=t.selectionEnd??a;if(a===b){if(!a)return;a--}
  t.value=v.slice(0,a)+v.slice(b);try{t.setSelectionRange(a,a)}catch(e){}t.dispatchEvent(new Event('input',{bubbles:true}))}
/* إدخال: نفس اللي بيحصل لما تدوس Enter في كيبورد الموبايل (الخانة اللي بعدها في الجولة، أو إرسال الإجابة) */
function gkEnter(t){const ev=new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true});if(!t.dispatchEvent(ev))return;
  const f=t.form;if(f){try{f.requestSubmit()}catch(e){f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))}return}
  const b=t.parentElement&&t.parentElement.querySelector('button[data-act]');if(b)b.click()}
function gkType(c){const t=gkTarget();if(!t||t.readOnly)return;if(document.activeElement!==t)try{t.focus({preventScroll:true})}catch(e){}
  if(c==='del')gkBack(t);else if(c==='ok')gkEnter(t);else gkIns(t,c==='sp'?' ':c);if(c!=='ok')gkReveal(t)}
/* أقرب زرار لمكان الصباع: الضغطة في الفراغ بين الزراير أو على طرف الشاشة بتروح للزرار اللي جنبها، زي كيبورد الموبايل */
function gkKeyAt(el,x,y,sel){let best=null,bd=1e9;for(const k of el.querySelectorAll(sel||'[data-gk]')){const r=k.getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),d=dx*dx+dy*dy*2.2;if(d<bd){bd=d;best=k}if(!d)break}return bd<=34*34?best:null}
function gkBind(el){
  /* الزرار مياخدش الفوكس من الخانة. الحرف بيتكتب لما الصباع يترفع، ولو الصباع اتزحلق لزرار جنبه بيتكتب اللي اترفع عليه (زي كيبورد الموبايل)،
     ومفيش ضغطة بتضيع. كل صباع لوحده فالكتابة بصباعين سريعة */
  const down=new Map(),dn=(b,on)=>b&&b.classList.toggle('dn',on);
  el.addEventListener('pointerdown',e=>{e.preventDefault();const b=gkKeyAt(el,e.clientX,e.clientY);if(!b)return;
    const old=down.get(e.pointerId);if(old)dn(old,false);down.set(e.pointerId,b);dn(b,true);try{el.setPointerCapture(e.pointerId)}catch(x){}
    if(b.dataset.gk==='del'){gkType('del');clearTimeout(GKDEL);const rep=()=>{gkType('del');GKDEL=setTimeout(rep,60)};GKDEL=setTimeout(rep,380)}});
  el.addEventListener('pointermove',e=>{const b=down.get(e.pointerId);if(!b||b.dataset.gk==='del'||WDLPS)return;const k=gkKeyAt(el,e.clientX,e.clientY);if(k&&k!==b&&k.dataset.gk!=='del'){dn(b,false);dn(k,true);down.set(e.pointerId,k)}});
  el.addEventListener('pointerup',e=>{const b=down.get(e.pointerId);down.delete(e.pointerId);clearTimeout(GKDEL);dn(b,false);if(!b||b.dataset.gk==='del'||WDLPS)return;ghostArm(e.clientX,e.clientY);gkType(b.dataset.gk)});
  /* لو الموبايل لغى اللمسة (مثلاً اتحسبت سحبة) بنكتب الحرف برضه بدل ما يضيع */
  el.addEventListener('pointercancel',e=>{const b=down.get(e.pointerId);down.delete(e.pointerId);clearTimeout(GKDEL);dn(b,false);if(b&&b.dataset.gk!=='del'&&b.dataset.gk!=='ok'&&!WDLPS)gkType(b.dataset.gk)});
  el.addEventListener('mousedown',e=>e.preventDefault());
  el.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.matches&&t.matches(GKS)){GKT=t;/* اللعبة هي اللي نقلت التركيز لسؤال جديد، مش اللاعب: الصفحة تفضل مكانها، وأول حرف يتكتب بيظهر الخانة */if(Date.now()-HOLDT>600)requestAnimationFrame(()=>gkReveal(t))}gkSoon()});
document.addEventListener('focusout',()=>setTimeout(gkSoon,30));
/* بنراجع الكيبورد لما الصفحة تتغير بس، مش مع كل عداد وقت أو فقاعة حرف */
const gkMut=rs=>{for(const r of rs){if(r.target.closest&&r.target.closest('#gkb'))continue;for(const n of [...r.addedNodes,...r.removedNodes])if(n.nodeType===1&&!n.classList.contains('wdpv')&&!n.classList.contains('wdlpop'))return gkSoon()}};
try{new MutationObserver(gkMut).observe(document.body,{childList:true,subtree:true})}catch(e){}
/* خانات الإجابة الجديدة بتاخد inputmode=none قبل ما تاخد الفوكس، عشان كيبورد الموبايل ميطلعش فوق كيبورد اللعبة ولو للحظة */
function gkMark(r){if(!gkOn())return;try{(r||document).querySelectorAll(GKS).forEach(i=>{if(i.getAttribute('inputmode')!=='none'){i.dataset.im=i.getAttribute('inputmode')||'';i.setAttribute('inputmode','none')}})}catch(e){}}
{const _f=HTMLInputElement.prototype.focus;HTMLInputElement.prototype.focus=function(o){try{if(gkOn()&&this.matches(GKS))gkMark(this.parentElement||document)}catch(e){}return _f.call(this,o)}}
/* بين الأسئلة: الخانة ممكن تختفي ثانية (مين خد النقطة) وترجع. بنمسك الفوكس في خانة مخفية لحد ما خانة السؤال الجاي تظهر،
   فكيبورد الموبايل (لو كيبورد اللعبة مقفول) ميقفلش ويفتح ويعمل سكرول مع كل سؤال */
function kbHold(keep,mn){const pick=()=>[...mn.querySelectorAll('input[type=text]')].find(i=>!i.readOnly&&!i.disabled&&i.offsetParent),t0=Date.now(),scr=SCR;
  const go=()=>{const a=document.activeElement;if(a&&a!==keep&&a!==document.body){keep.remove();return}const ni=pick();
    if(ni){gkMark(mn);ni.focus({preventScroll:true});keep.remove();if(!gkOn())setTimeout(()=>kbNatReveal(ni),250);return}
    if(SCR!==scr&&!GSCR.includes(SCR)||Date.now()-t0>9000||!keep.isConnected){keep.blur();keep.remove();return}setTimeout(go,120)};go()}
/* كيبورد الموبايل: لو الخانة استخبت ورا الكيبورد نزوّقها لفوق مرة واحدة من غير حركة ناعمة */
function kbNatReveal(t){try{const vv=window.visualViewport,h=vv?vv.height+vv.offsetTop:innerHeight,r=t.getBoundingClientRect();if(r.bottom>h-8)window.scrollBy(0,r.bottom-h+16);else if(r.top<70)window.scrollBy(0,r.top-80)}catch(e){}}
