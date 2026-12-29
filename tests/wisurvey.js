/* مسح واسع: أنهي كلمات ملهاش صورة في «تعرف إيه عن…» (بيشتغل من GitHub بس، يدوي من workflow «Word pictures survey») */
const { chromium } = require('playwright');
const CATS=(process.env.CATS||'sweet,food,drink,juice,fruit,veg,bakery,grain,animal,bird,fish,insect').split(','),MAX=+(process.env.MAX||40);
(async()=>{const b=await chromium.launch();const jobs=[];const mk=async()=>{const p=await b.newPage();await p.addInitScript(()=>{window.__fakePeer=function(){}});await p.route('**/script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));
 await p.goto('http://localhost:8766/index.html');await p.waitForTimeout(2500);await p.fill('#nm','قمر');await p.click('[data-act=create]');await p.waitForTimeout(600);return p};
const P=[];for(let i=0;i<1;i++)P.push(await mk());
for(const c of CATS){const l=await P[0].evaluate(c=>String(window.SIC_WORDS[c]||'').split('،').filter(w=>/^[\u0621-\u064A]{3,7}$/.test(w)),c);const st=Math.max(1,l.length/MAX);for(let i=0;i<l.length;i+=st)jobs.push([l[Math.floor(i)],c])}
for(const w of (process.env.WORDS||'').split(',').filter(Boolean))jobs.unshift([w,CATS[0]]);const res={};let k=0;await Promise.all(P.map(async p=>{while(k<jobs.length){const [w,c]=jobs[k++];const r=await p.evaluate(async([w,c])=>{const x=await __ev(`wordInfo(${JSON.stringify(w)},${JSON.stringify(c)})`);return x?{f:x.img?__ev('wiFile('+JSON.stringify(x.img)+')'):'',t:x.t.slice(0,45)}:null},[w,c]).catch(e=>null);
 const o=res[c]=res[c]||{n:0,ok:0,no:[]};o.n++;if(r&&r.f){o.ok++;console.log('IMG',c,w,'|',r.f,'|',r.t)}else o.no.push(w+(r?'':'*'));await new Promise(z=>setTimeout(z,2500))}}));
for(const c in res)console.log(`SURVEY ${c}: ${res[c].ok}/${res[c].n} من غير صورة: ${res[c].no.join('،')}`);await b.close()})();
