/* فحص الخط الكبير: أي كلام خارج من الإطار بتاعه (زرار/كارت/شريحة) في كل الصفحات المهمة، بكل أحجام الخط */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const URL=process.env.URL||'http://localhost:8766/index.html';
const FP=fs.readFileSync(path.join(__dirname,'online','fakepeer.js'),'utf8');
const SIZES=(process.env.FS||'1,2,3').split(',').map(Number);
const SCREENS=[['home','home()'],['play','playHub()'],['pals','pals()'],['shop','shop()'],['shopbox',"shop('boxes')"],['settings','settings()'],['account','profile()'],['cages','cages()'],['achs','achs()'],['road','road()'],['season','season()'],['boss','bossScreen()'],['online','online()'],['rm','A.rmpick()'],['bt',"btScreen('classic')"],['rules','rules()'],['wordle','wordle()'],['gx','gxStart(false)'],['mil','milStart2()'],['milladder',"milStart2();setTimeout(()=>{const b=document.querySelector('[data-act=milladder],.mlad,.milprize');b&&b.click()},200)"],['rescue','rescue()'],['journey','journey()'],['genie','genie()'],['friends','friends()'],['setup',"setup('bots')"],['duel',"duStart('auction','local')"],['tug',"duStop();DU=null;duStart('tug','local')"]];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+(process.env.W||360),height:800}});const p=await ctx.newPage();
 await p.route(/peerjs|cdnjs|unpkg|fonts\.g|gstatic|script\.google|api\.github|raw\.github|jsdelivr|wikidata|wikipedia|wiktionary/,r=>r.abort());await p.addInitScript(FP);
 await p.addInitScript(()=>{if(!localStorage.getItem('stop_its_complete_v2'))localStorage.setItem('stop_its_complete_v2',JSON.stringify({name:'يحيى محمد الكبير',id:'SC-AAAA11',welcomed:1,tutSeen:1,xp:23000,games:55,wins:30,coins:15986,keys:12,lastSeen:'2099-01-01',set:{gxp2:'عمر الشريف'}}))});
 await p.goto(URL);await p.waitForTimeout(3500);let total=0;
 for(const f of SIZES){await p.evaluate(f=>__ev(`P.set.fs=${f};applyView()`),f);
  for(const [n,code] of SCREENS){try{await p.evaluate(c=>{document.querySelectorAll('.cover').forEach(x=>x.remove());__ev(c)},code)}catch(e){console.log('skip',n,e.message.split('\n')[0].slice(0,80));continue}await p.waitForTimeout(500);
   const bad=await p.evaluate(()=>{const BOX='button,.btn,.chip,.card,.gcard,.hfc,.gmr,.dtile,.sbox,.sitem,.pcard,.palc,.rmban,.playbig,.lobby,.tdtabs button,.mlad li,.mlrow,.aubtns,.pghd,.gxc,.wdt,.today,.durow,.gmg,.shh,.seg,.stile,.tile,[class*="card"]';
     const res=[];document.querySelectorAll('main *, .cover *').forEach(el=>{const t=[...el.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent.trim()).join('');if(!t||!/[؀-ۿA-Za-z0-9]/.test(t))return;
       if(el.closest('svg'))return;/* لسه بيتحرك في مكانه (أنيميشن دخول): القياس وقتها غلط */for(let q=el,i=0;q&&i<4;q=q.parentElement,i++)if(q.getAnimations&&q.getAnimations().some(a=>a.playState==='running'&&a.effect&&a.effect.getTiming().iterations!==Infinity))return;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')return;
       /* استثناءات مقصودة: علامة (بادج) راكبة على الركن، أو قايمة بتتسحب بالعرض */
       if(cs.position==='absolute'&&/dot|badge|bdg|cnt/.test(String(el.className)))return;{let q=el.parentElement,sc=false;while(q&&q!==document.body){const c2=getComputedStyle(q);if(/auto|scroll/.test(c2.overflowX)&&q.scrollWidth>q.clientWidth+2){sc=true;break}q=q.parentElement}if(sc)return}/* قايمة بتتسكرول لوحدها جوه الكارت، وزرار الإلغاء ثابت تحتها */if(el.closest('.rmpc .rmpk')&&el.scrollHeight<=el.clientHeight+2&&el.scrollWidth<=el.clientWidth+2)return;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;
       // الكلام نفسه أعرض من مكانه
       const rg=document.createRange();rg.selectNodeContents(el);/* كلام بيتقصّ بـ«…» قصدًا: المهم مكان الخانة نفسها مش طول الكلام الأصلي */const tr=(cs.textOverflow==='ellipsis'&&cs.overflowX==='hidden'?el:rg).getBoundingClientRect();
       const box=el.parentElement&&el.parentElement.closest(BOX)||el.closest(BOX);if(!box||box===el&&!el.parentElement)return;const br=(box===el?box:box).getBoundingClientRect();
       const out=Math.max(br.left-tr.left,tr.right-br.right,br.top-tr.top,tr.bottom-br.bottom);
       const ov=(cs.overflow==='hidden'||cs.textOverflow==='ellipsis')?0:Math.max(0,el.scrollWidth-el.clientWidth);
       if(out>3||ov>3)res.push(t.slice(0,22)+' ['+(el.className||el.tagName).toString().slice(0,20)+'⊂'+(box.className||box.tagName).toString().slice(0,18)+'] '+Math.round(Math.max(out,ov))+'px')});return [...new Set(res)].slice(0,10)});
   if(bad.length){console.log(`✗ خط ${f} / ${n}: `+bad.join(' | '));total+=bad.length}}}
 console.log('\nكلام خارج من إطاره: '+total);await b.close();process.exit(total?1:0)})();
