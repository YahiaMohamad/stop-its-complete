/* فحص التصميم: بيلف على كل الشاشات بمقاسات موبايل مختلفة وحجم خط كبير، ويدوّر على:
   نص متقصوص أو خارج من مكانه، عناصر راكبة على بعض، وحاجات طالعة برا الشاشة. */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8766/index.html';
const SCREENS=(process.env.SCREENS||'').split(',').filter(Boolean);
const ALL=['home','playhub','lochub','setup:solo','setup:bots','setup:local','setup:teams','setup:mix','setup:online','setup:train','cats:home','wordle','gx','chain','lightning','uniqhub','rescue','mil','daily','arena','genie','notebook','cages','boxes','frames','profile','board','achs','themes','settings','backup','clan','friends','season','road','rules','help','tutlist','tut:basics','tut:shop','tut:gx','journey',
 'shopt:hot','shopt:boxes','shopt:boost','shopt:wheel','shopt:fx','shopt:box','shopt:xo','shopt:kb','shopt:clan','shopt:cats','shopt:av','play:bots','play:journey','gxplay','menu'];
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const out=[];
 for(const [w,fs] of [[360,1],[390,1],[390,3]]){
  const ctx=await b.newContext({viewport:{width:w,height:800}});const p=await ctx.newPage();await p.route(/peerjs|script\.google|wiki|fonts\.g/,r=>r.abort());
  await p.addInitScript(fs=>{localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'محمد عبد الرحمن',id:'SC-TEST01',welcomed:1,coins:12345,xp:4200,tutSeen:1,keys:4,wins:7,
    cards:{freeze:3,time:3,swap:1,reveal:2,double:3,shield:1,spy:1,secret:2,freezeOpp:2,rewind:1},inv:{pick:2,shield:1},set:{fs:String(fs),time:60,rounds:1,catMode:'random',rcount:5,cats:[],opp:2,diff:'mid'},
    fr:[{name:'سارة',id:'SC-SARA01',av:'🐼',since:'x'}]}))},fs);
  await p.goto(URL);await p.waitForTimeout(1500);
  for(const sc of (SCREENS.length?SCREENS:ALL)){const [a,g]=sc.split(':');
   try{await p.evaluate(()=>{document.querySelectorAll('.cover,.msheet-wrap').forEach(c=>c.remove())});
    if(a==='play'){await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='home';document.body.appendChild(b);b.click();b.remove()});
      if(g==='journey'){await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='journey';document.body.appendChild(b);b.click();b.remove()});await p.waitForTimeout(300);await p.evaluate(()=>{const n=document.querySelector('.node.cur,.node');n&&n.click()});await p.waitForTimeout(400);await p.evaluate(()=>{const s=document.querySelector('[data-act=jgo],[data-act=jstart],.btn.y');s&&s.click()})}
      else{await p.evaluate(()=>{for(const [a,g] of [['setup','bots'],['start']]){const b=document.createElement('button');b.dataset.act=a;if(g)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()}})}
      for(let i=0;i<30&&!(await p.$('#f'));i++){const w=await p.$('.w3.spinning');if(w)await w.click().catch(()=>{});await p.waitForTimeout(300)}await p.waitForTimeout(900)}
    else if(a==='gxplay'){await p.evaluate(()=>{for(const [a,g] of [['gx'],['gxm','bot'],['gxgo']]){const b=document.createElement('button');b.dataset.act=a;if(g)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()}});await p.waitForTimeout(1200)}
    else{await p.evaluate(([a,g])=>{const b=document.createElement('button');b.dataset.act=a;if(g)b.dataset.arg=g;document.body.appendChild(b);b.click();b.remove()},[a,g]);await p.waitForTimeout(700)}
    const issues=await p.evaluate(()=>{const R=[],W=innerWidth,seen=new Set();const vis=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05&&e.getClientRects().length};
      const name=e=>(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')||e.tagName.toLowerCase();
      const txt=e=>(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,40);
      const sheet=document.querySelector('.msheet');const root=document.querySelector('.cover .card')||sheet||document.querySelector('main');const els=(sheet?[...sheet.querySelectorAll('*')]:[...root.querySelectorAll('*')].concat([...document.querySelectorAll('#bnav *,.top *')])).filter(vis);
      for(const e of els){if(e.closest('details:not([open]) > :not(summary)'))continue;if(e.closest('svg')||e.closest('.pwfoil,.okp,.flyL,.wheelbox,.cer,.b3x,.stg'))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const s=getComputedStyle(e);
        const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
        if(own&&e.scrollWidth>e.clientWidth+2&&s.overflowX!=='auto'&&s.overflowX!=='scroll'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)){const k='cut|'+name(e);if(!seen.has(k)){seen.add(k);R.push(['نص متقصوص',name(e),txt(e)])}}
        if(own&&(r.right>W+1||r.left<-1)&&!e.closest('.stabs,.tdtabs,.rgch,.hsug,.wdmodes,.opps,.cards,.gtabs,.chips.scroll,.lgrid')){const k='out|'+name(e);if(!seen.has(k)){seen.add(k);R.push(['برا الشاشة',name(e),txt(e)+' ('+Math.round(r.left)+'→'+Math.round(r.right)+')'])}}}
      // نصوص راكبة على بعض: أي عنصرين بنص مختلفين متداخلين
      const T=els.filter(e=>e.getClientRects().length<2&&!e.closest('details:not([open]) > :not(summary)')&&!e.closest('.pvfx,.lblv,svg')&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!e.closest('.okp,.flyL'));
      for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j];if(a.contains(b)||b.contains(a))continue;const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
        const ix=Math.min(ra.right,rb.right)-Math.max(ra.left,rb.left),iy=Math.min(ra.bottom,rb.bottom)-Math.max(ra.top,rb.top);
        if(ix>4&&iy>4&&ix*iy>0.25*Math.min(ra.width*ra.height,rb.width*rb.height)){const fa=getComputedStyle(a).position==='fixed'||a.closest('#bnav,.top,#fbb'),fb=getComputedStyle(b).position==='fixed'||b.closest('#bnav,.top,#fbb');if(fa||fb)continue;
          const k='ov|'+name(a)+'|'+name(b);if(!seen.has(k)){seen.add(k);R.push(['راكبين على بعض',name(a)+' ↔ '+name(b),txt(a)+' ↔ '+txt(b)])}}}
      if(document.documentElement.scrollWidth>W+1)R.push(['الصفحة أعرض من الشاشة','',document.documentElement.scrollWidth+'']);return R});
    issues.forEach(x=>out.push([w+'px'+(fs>1?' خط كبير':''),sc,...x]))}catch(e){out.push([w,sc,'خطأ في الفحص',e.message.split('\n')[0]])}}
  await ctx.close()}
 const g={};out.forEach(r=>{const k=r[1]+' | '+r[2]+' | '+r[3];(g[k]=g[k]||[]).push(r[0])});
 Object.entries(g).forEach(([k,v])=>console.log(k+'  ['+[...new Set(v)].join(', ')+']  '+(out.find(r=>r[1]+' | '+r[2]+' | '+r[3]===k)[4]||'')));
 console.log('\nإجمالي المشاكل: '+Object.keys(g).length);await b.close()})();
