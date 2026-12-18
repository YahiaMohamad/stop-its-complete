/* ====== ⚡ سرعة البرق · حرف جديد كل سؤال: كل سؤال بحرف عشوائي مختلف وخانة مختلفة ======
   بتبدأ بـ30 ثانية. كل إجابة صح = +6 ثواني ونقطة، والغلط بيخصم 4 ثواني. عندك 3 «عدّي». الوقت يخلص = الجيم خلص. */
let LC=null;
/* «حرف جديد كل سؤال» بقى اختيار جوه سرعة البرق */
function letterCh(){P.set.ltmix=true;save();lightning()}
function lcStart(){bump('lcGames');bump('lightGames');LC={end:Date.now()+30000,ok:0,n:0,skips:3,last:'',seen:[],L:'',c:''};lcNext()}
function lcPick(){const cs=dictCats();for(let t=0;t<60;t++){const L=goodLetter(8,LC.L);const ok=cs.filter(c=>c!==LC.c&&wordsFor(c,L).length>=6&&!LC.seen.includes(c+'|'+L));if(!ok.length)continue;const c=freshPick(ok,c=>wC(c)*wQ(c,L));LC.seen.push(c+'|'+L);return{L,c}}return{L:'ب',c:'animal'}}
function lcNext(){if(Date.now()>=LC.end)return lcEnd();const q=lcPick();LC.L=q.L;LC.c=q.c;LC.n++;lcAsk()}
function lcAsk(){const top=`<div class="card lctop"><div class="row sp"><b>⚡ ${LC.ok}</b><span class="lcsk">${'⏭'.repeat(LC.skips)}<i>${'⏭'.repeat(3-LC.skips)}</i></span>${LC.last?`<span class="small">${LC.last}</span>`:''}</div></div>`;
  quickQ({L:LC.L,cat:LC.c,deadline:LC.end,skip:LC.skips>0,top,cards:false,done:r=>{
    if(r.timeout)return lcEnd();
    if(r.ok){LC.ok++;LC.end+=6000;LC.last='✅ +6 ثواني';return lcNext()}
    if(r.skip){LC.skips--;LC.last='⏭ عدّيتها'+sugTxt(r);return lcNext()}
    LC.end-=4000;LC.last='❌ −4 ثواني'+sugTxt(r);if(Date.now()>=LC.end)return lcEnd();lcAsk()}})}
function lcEnd(){stopTimers();QQ=null;markPlayed();const s=LC.ok,best=(P.st||{}).lcBest||0,rec=s>best;maxSt('lcBest',s);bump('lcPts',s);bump('lightPts',s*10);const c=s*8;addCoins(c);P.xp+=s*15;save();checkAch();
  show(`<div class="card center"><h2>${rec&&s?'🏆 رقم قياسي جديد!':'⏰ خلص الوقت!'}</h2><div class="big">${s}</div><p class="mute">إجابة صح بحروف مختلفة · أعلى نتيجة: ${P.st.lcBest}</p><p>+${c} عملة · +${s*15} XP</p>
  <div class="grid2"><button class="btn y" data-act="lcgo">🔁 تاني!</button><button class="btn g" data-act="lightning">⚡ سرعة البرق</button></div></div>`,'lcend');if(rec&&s)try{burst(document.querySelector('main .card'),50,{r:180})}catch(e){}}
Object.assign(A,{letterch:()=>letterCh(),lcgo:()=>lcStart(),ltmode:k=>{P.set.ltmix=k==='mix';save();keep(lightning)}});
