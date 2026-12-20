/* فحص وضوح الكلام: لكل الصفحات المهمة × كل الألوان، بيحسب التباين بين لون الكلام ولون الخلفية الفعلي (WCAG) */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'online','fakepeer.js'),'utf8');
const PALS=(process.env.PALS||'auto,mint,lav,sand,sky,candy,ocean,dark,navy,forest,sunset,royal,black').split(',');
const SCREENS=[['home','home()'],['play','playHub()'],['settings','settings()'],['friends',"P.fr=[{id:'SC-AAAA22',name:'يحيى محمد',avatar:'🦊'},{id:'SC-AAAA33',name:'عمر',avatar:'🐼'}];friends()"],['recent',"P.recent=[{id:'SC-AAAA44',name:'كريم',av:'🐯',d:'2026-12-01'}];FTAB='recent';friends()"],
 ['shop','shop()'],['rules','rules()'],['wordle','wordle()'],['mil',"milStart2()"],['milaud',"milStart2();setTimeout(()=>A.milaud&&A.milaud(),300)"],['gx',"gxStart(false)"],['pals','pals()'],['bt',"btScreen('classic')"],['boss','bossScreen()'],['account','profile()'],['milend',"P.mil=P.mil||{};P.mil[today()]={n:2};ML={i:14,bank:3000,day:today()};milEnd2('win')"],['milendlose',"P.mil=P.mil||{};P.mil[today()]={n:2};ML={i:3,bank:0,day:today()};milEnd2('lose')"],['milwait',"P.mil=P.mil||{};P.mil[today()]={n:2};mil()"],['shopav',"shop('av')"],['shopcat',"shop('cat')"],['online','online()'],['help','help()']];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google|api\.github|raw\.github|jsdelivr|wikidata|wikipedia/,r=>r.abort());await p.addInitScript(FP);
 await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى',id:'SC-AAAA11',welcomed:1,tutSeen:1,xp:3000,games:5,coins:5000,lastSeen:'2099-01-01'}))});
 await p.goto(URL);await p.waitForTimeout(3500);const out={};let total=0;
 for(const pal of PALS){await p.evaluate(pal=>__ev(`P.pal='${pal}';applyPal()`),pal);
  for(const [n,code] of SCREENS.filter(([n])=>!process.env.ONLY||process.env.ONLY.split(',').includes(n))){try{await p.evaluate(c=>{document.querySelectorAll('.cover').forEach(x=>x.remove());__ev(c)},code)}catch(e){continue}await p.waitForTimeout(450);
   const bad=await p.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;let [r,g,b,a=1]=m.map(Number);if(/^color\(/.test(c)){r*=255;g*=255;b*=255}const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return{l:.2126*f(r)+.7152*f(g)+.0722*f(b),a}};
     const bgOf=el=>{for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none'){const m=cs.backgroundImage.match(/rgba?\([^)]+\)/);if(m){const g=lum(m[0]);if(g&&g.a>.6)return g.l}return null}const c=lum(cs.backgroundColor);if(c&&c.a>.85)return c.l}return lum(getComputedStyle(document.body).backgroundColor).l};
     const res=[];document.querySelectorAll('main *, .cover *, #bnav *').forEach(el=>{if(!el.childNodes.length)return;const t=[...el.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent.trim()).join('');if(!t||!/[؀-ۿA-Za-z0-9]/.test(t))return;
       const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity<.4)return;let o=1;for(let e=el;e;e=e.parentElement){o*=+getComputedStyle(e).opacity}if(o<.4)return;
       const fg=lum(cs.color);if(!fg||fg.a<.3)return;const bg=bgOf(el);if(bg==null)return;const cr=(Math.max(fg.l,bg)+.05)/(Math.min(fg.l,bg)+.05);
       if(cr<2.6)res.push(t.slice(0,24)+' ['+(el.className||el.tagName).toString().slice(0,30)+'] '+cr.toFixed(1))});return res.slice(0,12)});
   if(bad.length){out[pal+'/'+n]=bad;total+=bad.length}}}
 for(const k in out)console.log('✗ '+k+': '+out[k].join(' | '));console.log('\nمشاكل وضوح: '+total);await b.close();process.exit(total?1:0)})();
