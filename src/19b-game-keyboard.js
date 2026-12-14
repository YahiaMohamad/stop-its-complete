/* ===== ⌨️ كيبورد اللعبة الثابت =====
   نفس كيبورد حزّر فزّر (وبنفس ثيم المتجر) تحت في كل خانات الإجابة. كيبورد الموبايل مبيفتحش خالص،
   فمفيش قفل وفتح ولا سكرول غريب كل ما تجاوب أو تدوس على خانة تانية: تدوس على الخانة وتكتب من تحت على طول.
   GKA: خانات الإجابة في الألعاب (الكيبورد ظاهر طول ما هي على الشاشة)
   GKF: خانات تانية فيها إجابة (سؤال اليوم وتجارب الشرح): الكيبورد بيظهر لما تدوس عليها بس */
const GKA='#qi,#sbi,#gxi,#aui,#tgi,#dui,#fa,input[data-cat]:not(.tryin)',GKF='#qa,input.tryin',GKS=GKA+','+GKF;
let GKT=null,GKR=0,GKDEL=0;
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
  const was=el.hidden;el.hidden=false;document.body.classList.add('gkon');const h=el.offsetHeight;if(was||h!==+el.dataset.h){el.dataset.h=h;document.body.style.setProperty('--gkh',h+'px')}}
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
  if(c==='del')gkBack(t);else if(c==='ok')gkEnter(t);else gkIns(t,c==='sp'?' ':c);}
function gkBind(el){
  /* الزرار مياخدش الفوكس من الخانة، والحرف بيتكتب أول ما الصباع يترفع (زي كيبورد الموبايل)، وكل صباع لوحده فالكتابة بصباعين سريعة */
  const down=new Map();
  el.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-gk]');e.preventDefault();if(!b)return;down.set(e.pointerId,b);
    if(b.dataset.gk==='del'){gkType('del');clearTimeout(GKDEL);const rep=()=>{gkType('del');GKDEL=setTimeout(rep,60)};GKDEL=setTimeout(rep,380)}});
  el.addEventListener('pointerup',e=>{const b=down.get(e.pointerId);down.delete(e.pointerId);clearTimeout(GKDEL);if(!b||b.dataset.gk==='del'||(WDLPS&&WDLPS.k===b))return;
    const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.closest('[data-gk]')!==b&&!b.contains(t))return;gkType(b.dataset.gk)});
  el.addEventListener('pointercancel',e=>{down.delete(e.pointerId);clearTimeout(GKDEL)});
  el.addEventListener('mousedown',e=>e.preventDefault());
  el.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.matches&&t.matches(GKS))GKT=t;gkSoon()});
document.addEventListener('focusout',()=>setTimeout(gkSoon,30));
/* بنراجع الكيبورد لما الصفحة تتغير بس، مش مع كل عداد وقت أو فقاعة حرف */
const gkMut=rs=>{for(const r of rs){if(r.target.closest&&r.target.closest('#gkb'))continue;for(const n of [...r.addedNodes,...r.removedNodes])if(n.nodeType===1&&!n.classList.contains('wdpv')&&!n.classList.contains('wdlpop'))return gkSoon()}};
try{new MutationObserver(gkMut).observe(document.body,{childList:true,subtree:true})}catch(e){}
