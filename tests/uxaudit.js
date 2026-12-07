/* فحص تجربة المستخدم أوتوماتيك (Playwright مفتوح المصدر): بيلف على الشاشات بمقاسين وخطين ويطلع المشاكل بأساميها
   التشغيل: (cd www && python3 -m http.server 8766 &) ; node tests/uxaudit.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8766/index.html';
const SCR=['home','playhub','shop','shopt:hot','shopt:box','settings','friends','notebook','rules','marathon','arena','uniqhub','rescue','chain','lightning','wordle','gx','pals','journey','profile','board','avatars','train','mix','bots','local','teams','online','genie','daily','road'];
const chk=()=>{const out=[],W=innerWidth,vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0.05};
  const lbl=e=>(e.innerText||e.getAttribute('aria-label')||e.className||e.tagName).toString().trim().replace(/\s+/g,' ').slice(0,40);
  if(document.documentElement.scrollWidth>W+2)out.push(['الصفحة بتتحرك بالعرض (حاجة خارجة برة الشاشة)','عرض '+document.documentElement.scrollWidth]);
  const els=[...document.querySelectorAll('main *, header *')].filter(vis);
  for(const e of els){const r=e.getBoundingClientRect();if(r.right>W+3||r.left<-3){if(!e.closest('.scroll,.ftabs,[style*="overflow"],.hscroll,.chips')&&getComputedStyle(e).position!=='fixed')out.push(['عنصر خارج الشاشة',lbl(e)])}}
  const btn=[...document.querySelectorAll('main button, main a.btn, main .chip, main [data-act]')].filter(vis);
  for(const b of btn){const r=b.getBoundingClientRect();if((r.height<30||r.width<30)&&!b.closest('.wdkb'))out.push(['زرار صغير صعب يتداس',lbl(b)+' '+Math.round(r.width)+'×'+Math.round(r.height)]);
    if(b.scrollWidth>b.clientWidth+3&&getComputedStyle(b).overflow!=='visible')out.push(['كلام مقصوص جوه زرار',lbl(b)])}
  for(let i=0;i<btn.length;i++)for(let j=i+1;j<btn.length;j++){const a=btn[i],b=btn[j];if(a.contains(b)||b.contains(a))continue;const r=a.getBoundingClientRect(),q=b.getBoundingClientRect();const ix=Math.min(r.right,q.right)-Math.max(r.left,q.left),iy=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(ix>6&&iy>6)out.push(['زراير راكبة على بعض',lbl(a)+' ↔ '+lbl(b)])}
  for(const t of [...document.querySelectorAll('main h1,main h2,main h3,main b,main label,main p')].filter(vis)){if(t.scrollWidth>t.clientWidth+3&&/hidden|clip/.test(getComputedStyle(t).overflow+getComputedStyle(t).textOverflow))out.push(['نص مقصوص',lbl(t)])}
  return out};
(async()=>{const b=await chromium.launch();const all={};
 for(const [w,fs] of [[360,3],[412,1]]){const p=await (await b.newContext({viewport:{width:w,height:760}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(/peerjs|script\.google|wiki|fonts\.g|gstatic/,r=>r.abort());
  await p.addInitScript(fs=>{localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'محمد عبد الرحمن',id:'SC-TEST01',welcomed:1,coins:99999,xp:30000,tutSeen:1,fr:[{id:'SC-FRND01',name:'يحيى',av:'🐙'}],set:{time:60,rounds:3,catMode:'random',rcount:5,cats:[],opp:2,diff:'mid',fs}}))},fs);
  await p.goto(URL);await p.waitForTimeout(1800);
  for(const s of SCR){const [a,g]=s.split(':');errs.length=0;
   await p.evaluate(([a,g])=>{document.querySelectorAll('.cover').forEach(c=>c.remove());const b=document.createElement('button');b.dataset.act=a;if(g)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(900);
   let res=[];try{res=await p.evaluate(chk)}catch(e){res=[['خطأ في الفحص',e.message]]}
   errs.forEach(e=>res.push(['خطأ برمجي (Console)',e.slice(0,80)]));
   for(const [n,d] of res){const k=s+' | '+n;(all[k]=all[k]||new Set()).add(d+(w===360?' [موبايل صغير/خط كبير]':''))}}
  await p.close()}
 const keys=Object.keys(all).sort();let n=0;for(const k of keys){n++;console.log(n+'. '+k+' — '+[...all[k]].slice(0,3).join(' · '))}
 console.log('المجموع: '+keys.length);await b.close()})();
