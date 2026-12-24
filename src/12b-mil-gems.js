/* ===== 💠 جواهر المليون =====
   السلم بيتحسب بـ«الجواهر» لحد 1,000,000 جوهرة، وفي آخر الجيم بتتحول لعملات اللعبة بنفس قيمة السلم القديم (MLAD، أقصاها 3000).
   ML.bank بيفضل بالعملات في كل الحسابات، والجواهر للعرض بس، فمستحيل الرقمين يختلفوا */
const MLGEM=[100,200,300,500,1000,2000,4000,8000,16000,32000,64000,125000,250000,500000,1000000];
const milN=n=>Number(n||0).toLocaleString('en-US');
const milGemOf=c=>{const i=MLAD.indexOf(+c);return i<0?0:MLGEM[i]};
const milTxt=c=>milN(milGemOf(c))+' جوهرة';
const gemIc=(s=22)=>`<svg class="mgem" viewBox="0 0 40 40" width="${s}" height="${s}" aria-hidden="true"><path d="M11 5H29L38 16L20 36L2 16Z" fill="#7c3aed"/><path d="M11 5L14 16L20 5ZM29 5L26 16L20 5Z" fill="#ddd6fe"/><path d="M20 5L14 16H26Z" fill="#a78bfa"/><path d="M2 16H14L20 36Z" fill="#6d28d9"/><path d="M38 16H26L20 36Z" fill="#4c1d95"/><path d="M14 16H26L20 36Z" fill="#8b5cf6"/><path d="M11 5H29L38 16L20 36L2 16Z" fill="none" stroke="#ffd54f" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
/* كارت التحويل في شاشة النهاية: الجواهر بتنزل لصفر والعملات بتطلع، زي تحويل المفاتيح لعملات */
const milConv=c=>c?`<div class="mconv" id="mconv" data-c="${+c}"><div class="mcj">${gemIc(38)}<b id="mcj">${milN(milGemOf(c))}</b><small>جوهرة</small></div><div class="mca">⬇</div><div class="mcc"><span>🪙</span><b id="mcc">0</b><small>عملة</small></div></div>`:`<div class="big mgold mcz">0 ${gemIc(40)}</div>`;
function milConvGo(){const el=$('#mconv');if(!el)return;const c=+el.dataset.c,g=milGemOf(c),J=$('#mcj'),C=$('#mcc');
  const end=()=>{if(!el.isConnected)return;J.textContent=milN(g);C.textContent=milN(c);el.classList.remove('go');el.classList.add('fin')};
  if(RM())return end();
  setTimeout(()=>{if(!el.isConnected)return;el.classList.add('go');for(let i=0;i<9;i++){const f=document.createElement('i');f.className='mcf';f.textContent='🪙';f.style.cssText=`--x:${Math.round((Math.random()-.5)*120)}px;animation-delay:${i*150}ms`;el.appendChild(f)}
    const t0=performance.now(),T=1700;const step=t=>{if(!el.isConnected)return;const k=Math.min(1,Math.max(0,(t-t0)/T)),e=1-Math.pow(1-k,2);J.textContent=milN(Math.round(g*(1-e)));C.textContent=milN(Math.round(c*e));if(k<1)requestAnimationFrame(step);else end()};requestAnimationFrame(step);
    /* لو الموبايل وقّف الأنيميشن (الشاشة اتقفلت مثلًا) الرقم النهائي بيظهر برضه */setTimeout(end,T+900)},900)}
