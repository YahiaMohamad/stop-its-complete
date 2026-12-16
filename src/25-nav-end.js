function bnavDraw(){let n=document.getElementById('bnav');if(!n){n=document.createElement('nav');n.id='bnav';n.setAttribute('aria-label','التنقل');document.body.appendChild(n)}
  const on=!!P.name&&BNSHOW.has(SCR);document.body.classList.toggle('hasnav',on);n.hidden=!on;if(!on)return;
  n.innerHTML=BNAV.map(([a,ic,t,s])=>`<button type="button" data-act="${a}" class="${s.includes(SCR)?'on':''}"><span>${ic}</span><b>${t}</b>${a==='home'&&(P.gift&&P.gift.last!==today()||!mystLeft())?'<i></i>':''}</button>`).join('')}
Object.assign(A,{uniqhub:()=>uniqHub(),playhub:()=>playHub(),tdt:k=>{TDT=k;document.querySelectorAll('.tdtabs button').forEach(b=>b.classList.toggle('on',b.dataset.arg===k));document.querySelectorAll('.tdp').forEach(p=>p.hidden=p.dataset.tp!==k)}});

if(P.name&&P.welcomed===undefined){P.welcomed=1;save()}
setTimeout(()=>{try{comebackCheck()}catch(e){}},2600);document.addEventListener('visibilitychange',()=>{if(!document.hidden)try{if(P.lastSeen&&P.lastSeen!==today())comebackCheck()}catch(e){}});
home();
if(P.name){ensurePeer().then(socialRetry).catch(()=>{});setInterval(()=>{if(NET.status==='on')socialRetry()},90000);setTimeout(inboxPull,2500);setTimeout(()=>fbInit().then(socialRetry).catch(()=>{}),1500);setInterval(()=>{if(!document.hidden){inboxPull();if(NET.status!=='on')socialRetry()}},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(inboxPull,800)});cloudPull();cloudFlush();setTimeout(clanStatSend,4000)}
/* مفيش Service Worker تاني: الملفات جوه التطبيق نفسه */
if(window.__fakePeer)window.__ev=s=>eval(s); /* للاختبارات الآلية بس */
/* حارس ضد التعليق: لو حصل خطأ والجيم وقف (مفيش سؤال شغال ولا وقت بيعد) نرجّعك بدل ما الشاشة تفضل واقفة */
{const chk=e=>{const at=SCR;setTimeout(()=>{try{if(SCR!==at)return;const stuck=(at==='quick'&&!QQ&&!TIMER&&!document.querySelector('.objbar'))||(at==='quick'&&!$('#qi'));if(stuck)gameCrash(e)}catch(_){}},2500)};
 window.addEventListener('error',ev=>chk(ev.error||ev.message));window.addEventListener('unhandledrejection',ev=>chk(ev.reason))}
})();
</script>
</body>
</html>
