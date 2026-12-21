/* ====== 🐞 مراقب الأخطاء + «فيه مشكلة هنا» + مراقب التعليق ======
   أي خطأ أو تعليق بيحصل وإنت بتلعب بيتبعت لوحده للسيرفر (نوع bug) ومعاه آخر حاجات عملتها وصورة صغيرة للشاشة.
   بوت على GitHub بيسحبهم كل ساعة لفرع reports، والمطور بيشوفهم ويقرر يصلّح إيه. */
const BUG={trail:[],lastScr:'',freeze:{k:'',t:0,v:'',sent:''}};
function bugTrail(t){try{BUG.trail.push(new Date().toTimeString().slice(0,8)+' '+String(t).slice(0,60));if(BUG.trail.length>20)BUG.trail.shift()}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(b)bugTrail('دوس '+b.dataset.act+(b.dataset.arg?':'+b.dataset.arg:''))},true);
setInterval(()=>{if(typeof SCR!=='undefined'&&SCR!==BUG.lastScr){BUG.lastScr=SCR;bugTrail('شاشة '+SCR)}},500);
/* صورة الشاشة: بننسخ الصفحة جوه SVG ونرسمها على كانفاس صغير (JPEG خفيف) */
async function bugShot(){try{const W=innerWidth,H=innerHeight,sc=Math.min(1,360/W),de=document.documentElement;
  const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n');
  const bd=document.body.cloneNode(true);bd.querySelectorAll('script,iframe,video,audio,#pzb,.cover,#toast').forEach(e=>e.remove());
  const src=[...document.body.querySelectorAll('input,textarea')],dst=[...bd.querySelectorAll('input,textarea')];src.forEach((x,i)=>{if(dst[i]){if(x.tagName==='TEXTAREA')dst[i].textContent=x.value;else dst[i].setAttribute('value',x.value)}});
  const attrs=[...de.attributes].filter(a=>a.name!=='style').map(a=>`${a.name}="${esc(a.value)}"`).join(' ');
  const wr=document.createElement('div');wr.className='__b '+document.body.className;wr.dataset.scr=SCR||'';while(bd.firstChild)wr.appendChild(bd.firstChild);
  const inner=new XMLSerializer().serializeToString(wr);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" ${attrs} style="width:${W}px;height:${H}px;overflow:hidden;position:relative;background:var(--bg,#fff8ec)"><style>${css}*{animation:none!important;transition:none!important}.__b{position:absolute;inset:0;top:${-scrollY}px;margin:0}</style>${inner}</div></foreignObject></svg>`;
  const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const c=document.createElement('canvas');c.width=Math.round(W*sc);c.height=Math.round(H*sc);const x=c.getContext('2d');x.scale(sc,sc);x.drawImage(img,0,0);return c.toDataURL('image/jpeg',.55)}catch(e){BUG.shotErr=String(e&&e.message||e.type||e);return''}}
/* إرسال: نفس الخطأ مرة واحدة في اليوم، وبحد أقصى 15 بلاغ تلقائي في اليوم */
function bugQ(){P.bugq=(P.bugq||[]).filter(x=>!x.sent).slice(-12);return P.bugq}
async function bugSend(kind,text,o={}){try{const sig=kind+'|'+String(text).slice(0,140),d=today();P.bugd=P.bugd&&P.bugd.d===d?P.bugd:{d,n:0,s:{}};
  if(!o.user){if(P.bugd.s[sig]||P.bugd.n>=15)return;P.bugd.s[sig]=1;P.bugd.n++}
  const shot='';/* الأخطاء التلقائية من غير صورة شاشة */
  bugQ().push({kind,text:String(text).slice(0,1500),scr:SCR,trail:BUG.trail.slice(-15).join('\n'),shot:shot.length<110000?shot:'',t:new Date().toISOString(),sent:false});save();bugFlush()}catch(e){}}
/* السيرفر لازم يكون النسخة اللي بتحفظ البلاغات (14 وأحدث). لو لسه قديم، بنبعت البلاغ كملاحظة عشان ميضيعش ويوصل الشيت برضو */
let BUGSRV=null;async function bugSrv(){if(BUGSRV!==null)return BUGSRV;try{const j=await (await fetch(CLOUD_URL+'?bugs=1&since=9e15')).json();BUGSRV=!!(j&&j.ok&&Array.isArray(j.bugs))}catch(e){BUGSRV=false}return BUGSRV}
async function bugFlush(){if(!CLOUD_URL||!navigator.onLine)return;const nw=await bugSrv(),ver=APPVER+'.'+(typeof LIVEV!=='undefined'?LIVEV:'');
  for(const x of bugQ()){const ok=nw?await cloudPost({type:'bug',...x,id:P.id,name:P.name,ver,lv:lvl(P.xp).n,ua:navigator.userAgent.slice(0,150)})
    :await cloudPost({type:'feedback',kind:x.kind,text:(x.text+'\n— آخر خطوات —\n'+x.trail).slice(0,1000),scr:x.scr,id:P.id,name:P.name,ver:String(ver).slice(0,10),ua:navigator.userAgent.slice(0,150)});if(ok)x.sent=true}save()}
setTimeout(bugFlush,8000);window.addEventListener('online',()=>setTimeout(bugFlush,2000));
const bugMsg=e=>{try{return String(e&&(e.stack||e.message)||e).slice(0,900)}catch(_){return'?'}};
window.addEventListener('error',ev=>{const m=bugMsg(ev.error||ev.message);if(/ResizeObserver|Script error|extension:\/\//.test(m))return;bugSend('🐞 خطأ تلقائي',m+(ev.filename?'\n@ '+ev.filename+':'+ev.lineno:''))});
window.addEventListener('unhandledrejection',ev=>{const m=bugMsg(ev.reason);if(/AbortError|Failed to fetch|NetworkError|Load failed|timeout/i.test(m))return;bugSend('🐞 خطأ تلقائي',m)});
/* مراقب التعليق: جيم شغال، مفيش توقيف ولا رسالة مفتوحة، والساعة واقفة على نفس الرقم 8 ثواني (وهي مش صفر) = تعليق */
setInterval(()=>{try{if(PZ.on&&!document.querySelector('.cover.pzc'))bugSend('🧊 تعليق','صفحة التوقيف اتشالت والجيم متوقف في '+SCR);if(document.hidden||PZ.on||document.querySelector('.cover'))return(BUG.freeze.t=0);const lv=typeof liveGame==='function'?liveGame():'';if(!lv)return(BUG.freeze.t=0);
  const ck=document.querySelector('#qclk,#clk,.clock');const v=ck?ck.textContent.trim():'';if(!/[1-9]/.test(v))return(BUG.freeze.t=0);
  /* كارت «تجميد الوقت» بيوقف الساعة 10 ثواني بقصد: مش تعليق */
  if(ck&&ck.classList.contains('frz'))return(BUG.freeze.t=0);
  const k=SCR+'|'+v;if(k!==BUG.freeze.k){BUG.freeze.k=k;BUG.freeze.t=Date.now();return}
  if(Date.now()-BUG.freeze.t>8000&&BUG.freeze.sent!==k){BUG.freeze.sent=k;const m=`الساعة واقفة على ${v} في ${SCR} (${lv}) · QQ=${!!QQ} TIMER=${!!TIMER} G.playing=${!!(G&&G.playing)}`+(pzNet()?' · '+netState():'');bugSend('🧊 تعليق',m);if(pzNet())pzSend({t:'dbg',m})}}catch(e){}},1000);
/* «فيه مشكلة هنا»: من فقاعة الملاحظات. بيبعت صورة الشاشة اللي كنت فيها + كلامك + آخر حاجات عملتها */
async function bugReport(){const shot=await bugShot();const d=document.createElement('div');d.className='cover bugc';
  d.innerHTML=`<div class="card bugcard"><div class="bugh"><span class="bugi">🐞</span><div><b>فيه مشكلة في الشاشة دي؟</b><small>هنبعت صورة الشاشة وكلامك للمطور</small></div></div>
   ${shot?`<img class="bugimg" src="${shot}" alt="صورة الشاشة">`:''}
   <textarea id="bugt" maxlength="600" placeholder="إيه اللي حصل؟ (مثلًا: الوقت وقف ومش بيقبل إجابة)" style="direction:rtl;font-size:16px"></textarea>
   <div class="grid2" style="margin-top:10px"><button class="btn y" data-b="send">🚀 ابعت</button><button class="btn g" data-b="x">إلغاء</button></div></div>`;
  document.body.appendChild(d);d.addEventListener('click',async e=>{const b=e.target.closest('[data-b]');if(e.target===d||(b&&b.dataset.b==='x'))return d.remove();if(!b)return;
   const t=d.querySelector('#bugt').value.trim();if(t.length<3)return toast('اكتب في كلمتين إيه اللي حصل');d.remove();
   bugQ().push({kind:'📸 بلاغ من لاعب',text:t,scr:BUG.lastScr2||SCR,trail:BUG.trail.slice(-15).join('\n'),shot:shot.length<110000?shot:'',t:new Date().toISOString(),sent:false});save();await bugFlush();toast('شكرًا! البلاغ وصل للمطور ✓')})}
