/* ===== ✋ تأكيد قبل أي شراء أو لبس في المتجر =====
   صاحب اللعبة طلب: مفيش حاجة تتشترى أو تتلبس من غير ما اللعبة تسأل الأول.
   اللي بيسأل لوحده من الأصل (شراء الأفاتارات النادرة والمواسم والأساطير والسكينات والصناديق) بنسيبه زي ما هو. */
function avNm(a){try{const x=PREM.find(r=>r.e===a);if(x)return x.n;const s=String(a||''),i=+s.slice(2);
  if(/^c:/.test(s))return clName(i);if(/^g:/.test(s))return(GLEG[i]||[])[0]||'';if(/^s:/.test(s))return((seasonAvs().find(z=>z[0]===s))||[])[1]||''}catch(e){}return''}
const cfmWear=(a,fn)=>{if(a===P.avatar&&!P.photo)return;const n=avNm(a);ask(n?`تلبس «${n}»؟`:'تلبس الأفاتار ده؟','هيبقى الأفاتار بتاعك قدام كل اللاعيبة.',fn,'البسه','لأ')};
{const W=(k,f)=>{const o=A[k];if(typeof o==='function')A[k]=a=>f(a,o)};
  W('pickav',(a,o)=>{if(/^c:/.test(a)&&!(P.cav||[]).includes(a))return;if(/^g:/.test(a)&&!gOwn(a))return;cfmWear(a,()=>o(a))});
  W('rare',(e,o)=>{const x=PREM.find(r=>r.e===e);if(x&&rareOk(x))return cfmWear(e,()=>o(e));o(e)});
  W('buysav',(a,o)=>{if((P.sav||[]).includes(a))return cfmWear(a,()=>o(a));o(a)});
  W('buygav',(a,o)=>{if(gOwn(a))return cfmWear(a,()=>o(a));o(a)});
  W('buyskin',(a,o)=>{const [k,id]=String(a).split('|');try{shopInit()}catch(e){}const it=SKINS[k]&&SKINS[k][id];if(it&&owns(k,id)){if((P.eq||{})[k]===id)return;return ask(`تستخدم «${it.n}»؟`,'هيتغيّر الشكل الحالي بيه.',()=>o(a),'استخدمه','لأ')}o(a)});
  W('sboost',(k,o)=>{const b=BOOST[k];if(!b)return;if(P.coins<b[3])return o(k);ask(`تشتري «${b[1]}»؟`,`${b[2]} · ${b[3]} عملة`,()=>o(k),'اشتري','لأ')});
  W('buycat',(id,o)=>{const p=CPACK[id];try{shopInit()}catch(e){}if(!p||(P.own&&P.own.cat||[]).includes(id)||P.coins<p[2])return o(id);ask(`تفتح خانة «${p[1]}»؟`,`${p[2]} عملة`,()=>o(id),'افتحها','لأ')});
  W('buycard',(k,o)=>{const c=CARDS[k];if(!c||P.coins<c[3])return o(k);ask(`تشتري «${c[1]}»؟`,`${c[2]} · ${c[3]} عملة`,()=>o(k),'اشتري','لأ')});
  W('buykey',(n,o)=>{const m=Math.max(1,+n||1),cost=keyPrice()*m;if(P.coins<cost)return o(n);ask(`تشتري ${m===1?'مفتاح':m+' مفاتيح'}؟`,`${cost} عملة`,()=>o(n),'اشتري','لأ')});
  W('frame',(i,o)=>{if(+i===+P.frame)return;ask('تلبس الإطار ده؟','هيظهر حوالين صورتك قدام كل اللاعيبة.',()=>o(i),'البسه','لأ')});
}
