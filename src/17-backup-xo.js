function backup(){const b=P.bk||{};
  const sn=P.scodeNew;if(sn){P.scodeNew=0;save()}
  const nat=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
  show(`${gCard()}<div class="card gbk"><div class="row" style="flex-wrap:nowrap;gap:12px"><span class="gbki"><svg viewBox="0 0 48 48" width="30" height="30"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg></span>
   <div><b>محفوظ على حساب جوجل بتاعك</b><small class="mute" style="display:block">أندرويد بياخد نسخة مشفّرة من تقدمك على حساب جوجل لوحده (وإنت بتشحن وعلى واي فاي). لما تنزّل اللعبة على موبايل جديد بنفس الحساب، تقدمك بيرجع لوحده.${nat?'':' (على الموبايل بس)'}</small>
   <small class="mute" style="display:block;margin-top:4px">لو مش شغال: الإعدادات ← جوجل ← النسخ الاحتياطي ← «النسخ الاحتياطي بواسطة Google One» يبقى شغّال. والكود اللي تحت شغال دايمًا كاحتياطي تاني.</small></div></div></div>
  <div class="card idc"><h3>🆔 حسابك محفوظ تلقائيًا</h3><p class="small mute" style="margin:2px 0 8px">بالرقم والكود دول ترجّع كل تقدمك على أي موبايل. احفظهم في مكان آمن.</p>
   <div class="idr"><span>رقم اللاعب</span><b dir="ltr">${esc(P.id||'')}</b><button class="lnk" data-act="cpy" data-arg="${esc(P.id||'')}">نسخ</button></div>
   <div class="idr ${sn?'new':''}"><span>الكود السري${sn?' <i class="nb">جديد</i>':''}</span><b dir="ltr" id="scv">${P.scode?'••••••':'⏳ بيتعمل…'}</b>${P.scode?`<button class="lnk" data-act="scshow">إظهار</button><button class="lnk" data-act="cpy" data-arg="${esc(P.scode)}">نسخ</button>`:''}</div></div>
  <div class="card center"><div style="font-size:48px">☁️</div><h2>النسخة الاحتياطية</h2><p class="small mute" style="margin:4px 0 0">احفظ كل تقدمك (المستوى والعملات والأفاتارات والإنجازات) باسم وكود سري، وترجّعه على أي موبايل حتى لو مسحت اللعبة.</p>${b.at?`<p class="small" style="margin:8px 0 0">✅ آخر حفظ: ${new Date(b.at).toLocaleString('ar-EG')} باسم <b>${esc(b.name)}</b></p>`:''}</div>
  <div class="card"><label class="small" for="bkn">رقم اللاعب (SC-…) أو اسم النسخة</label><input type="text" id="bkn" maxlength="30" value="${esc(b.name||P.name||'')}" autocomplete="off">
   <label class="small" for="bkc" style="margin-top:8px;display:block">الكود السري</label><input type="password" id="bkc" maxlength="24" autocomplete="off" inputmode="text">
   <p class="small mute" style="margin:6px 0 0">⚠️ احفظ الاسم والكود في مكان آمن، من غيرهم مش هتقدر ترجّع تقدمك.</p>
   <div class="grid2" style="margin-top:12px"><button class="btn y" data-act="bksave">☁️ احفظ نسخة</button><button class="btn b" data-act="bkload">📥 رجّع نسخة</button></div></div>
  <button class="btn g w" data-act="settings">رجوع</button>`,'backup')}
async function bkSave(){if(!$('#bkn'))return backup();const n=$('#bkn').value.trim(),c=$('#bkc').value;if(n.length<3)return toast('الاسم قصير');if(c.length<4)return toast('الكود السري لازم 4 حروف على الأقل');if(!CLOUD_URL)return toast('مش متاح دلوقتي');
  toast('☁️ بنحفظ…');try{const h=await sha(n.toLowerCase()+'|'+c);const j=await cloudCall({type:'backup',name:n,h,id:P.id,data:JSON.stringify(P)});
   if(j.ok){P.bk={name:n,at:Date.now()};save();bump('backups');toast('✅ اتحفظت نسختك');keep(backup)}else toast(j.err==='taken'?'الاسم ده متاخد بكود تاني، اختار اسم تاني':j.err==='big'?'البيانات كبيرة أوي':'معرفتش أحفظ، جرّب تاني')}catch(e){toast('مفيش إنترنت؟ جرّب تاني')}}
async function bkLoad(){if(!$('#bkn'))return backup();const n=$('#bkn').value.trim(),c=$('#bkc').value.trim();if(n.length<3||c.length<4)return toast('اكتب الرقم أو الاسم والكود السري');if(!CLOUD_URL)return toast('مش متاح دلوقتي');
  toast('📥 بندوّر…');try{const isId=/^(SC-)?[A-Z0-9]{6}$/i.test(n);let url;if(isId){const id=(n.toUpperCase().startsWith('SC-')?n:'SC-'+n).toUpperCase();url=CLOUD_URL+'?restore=1&id='+encodeURIComponent(id)+'&code='+encodeURIComponent(c)}else{const h=await sha(n.toLowerCase()+'|'+c);url=CLOUD_URL+'?restore=1&name='+encodeURIComponent(n)+'&h='+h}const r=await fetch(url,{cache:'no-store'});const j=await r.json();
   if(!j.ok)return toast(j.err==='code'?'الكود السري غلط':'مفيش نسخة بالاسم ده');let d=null;try{d=JSON.parse(j.data)}catch(e){}if(!d||!d.name)return toast('النسخة بايظة');
   ask(`ترجّع نسخة «${n}»؟`,`مستوى ${lvl(d.xp||0).n} · ${d.coins||0} عملة · ${d.wins||0} فوز. تقدمك الحالي على الموبايل ده هيتبدل بيها.`,()=>{P=sanitize(d);if(P._sig&&P._sig!==_sig(P))P.tamper=(P.tamper||0)+1;P.bk={name:n,at:Date.now()};save();toast('✅ رجعت نسختك');setTimeout(()=>location.reload(),600)},'رجّعها','لا')}catch(e){toast('مفيش إنترنت؟ جرّب تاني')}}
/* ====== 🔐 تسجيل الدخول بحساب جوجل (زي التطبيقات الحديثة: بتختار حسابك من القايمة، من غير باسورد) ======
 * على الموبايل: Credential Manager بتاع أندرويد (بلجن SocialLogin) → توكن جوجل → Firebase Auth.
 * تقدمك بيتحفظ في Firestore في gsave/{uid} (محدش يقدر يقراه غيرك)، وبيرجع لوحده على أي موبايل تدخل منه بنفس الحساب. */
const GCID='628266476423-of422eiocj556rm6scr4ckurfb1nn7dm.apps.googleusercontent.com';// لو اتحط هنا بيتستخدم، وإلا بنجيبه أوتوماتيك من إعدادات Firebase أول ما تفعّل جوجل
const isNat=()=>!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const GLOGO='<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
async function gCid(){if(GCID)return GCID;try{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);const r=await fetch('https://www.googleapis.com/identitytoolkit/v3/relyingparty/getProjectConfig?key='+FBCFG.apiKey,{signal:c.signal});clearTimeout(t);const j=await r.json();
  const g=(j.idpConfig||[]).find(x=>/google/i.test(x.provider||'')&&x.enabled!==false&&x.clientId);if(g){P.gcid=g.clientId;save();return g.clientId}}catch(e){}return P.gcid||''}
let GBUSY=0;
async function gLogin(onb){if(GBUSY)return;if(!navigator.onLine)return toast('محتاج إنترنت عشان تدخل بجوجل');GBUSY=1;gBtnBusy(1);
  try{const fb=await fbBase(),auth=fb.auth();let user=null,tok=null;
    if(isNat()){const SL=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SocialLogin;if(!SL){toast('نزّل آخر نسخة من اللعبة (APK) عشان الدخول بجوجل يشتغل');return}
      const cid=await gCid();if(!cid){toast('الدخول بجوجل لسه متفعّلش في السيرفر، جرّب بعدين');return}
      await SL.initialize({google:{webClientId:cid,mode:'online'}});const r=await SL.login({provider:'google',options:{}});/* من غير scopes: الإضافي منها محتاج تعديل في MainActivity وكان سبب فشل الدخول */tok=r&&r.result&&(r.result.idToken||(r.result.credential&&r.result.credential.idToken));if(!tok)throw new Error('notoken')}
    const prov=new fb.auth.GoogleAuthProvider(),cred=tok?fb.auth.GoogleAuthProvider.credential(tok):null;
    try{const cu=auth.currentUser;if(cu&&cu.isAnonymous)user=(cred?await cu.linkWithCredential(cred):await cu.linkWithPopup(prov)).user;else user=(cred?await auth.signInWithCredential(cred):await auth.signInWithPopup(prov)).user}
    catch(e){if(/credential-already-in-use|email-already-in-use|provider-already-linked/.test(e.code||'')){user=(await auth.signInWithCredential(e.credential||cred)).user}else throw e}
    const gp=(user.providerData||[]).find(x=>x.providerId==='google.com')||user;P.gacc={uid:user.uid,email:gp.email||user.email||'',name:gp.displayName||user.displayName||'',photo:gp.photoURL||'',at:0};save();
    if(FB){FB.uid=user.uid;try{await FB.db.collection('claims').doc(P.id).set({uid:user.uid,k:P.fbk})}catch(e){}}
    const db=fb.firestore();let doc=null;try{doc=await db.collection('gsave').doc(user.uid).get()}catch(e){}
    const d=doc&&doc.exists?(()=>{try{return JSON.parse(doc.data().d)}catch(e){return null}})():null;
    if(d&&d.name&&(onb||d.id!==P.id||(d.xp||0)>(P.xp||0))){const acc=P.gacc;
      ask(`لقينا تقدمك على الحساب ده 🎉`,`«${d.name}» · مستوى ${lvl(d.xp||0).n} · ${d.coins||0} عملة · ${d.wins||0} فوز.${onb?'':' تقدمك الحالي على الموبايل ده هيتبدل بيه.'}`,()=>{P=sanitize(d);if(P._sig&&P._sig!==_sig(P))P.tamper=(P.tamper||0)+1;P.gacc={...acc,at:Date.now()};P.welcomed=P.welcomed||1;save();toast('✅ رجع تقدمك');setTimeout(()=>location.reload(),600)},'رجّعه',onb?'لا، ابدأ من الأول':'لا، خلّي اللي هنا');
      if(!onb)return}
    if(onb){if(!d){const nm=$('#nm');if(nm&&!nm.value)nm.value=String(P.gacc.name||'').split(' ')[0].slice(0,18);toast('✅ دخلت بجوجل — اختار اسمك وابدأ، وتقدمك هيتحفظ على حسابك')}return}
    await gSave(1);toast('✅ دخلت بحساب جوجل وتقدمك اتحفظ');if(SCR==='backup')keep(backup)}
  catch(e){const m=String(e&&(e.code||e.message||e)||'');console.warn('[google]',m);
    if(/cancel|12501|popup-closed|user.?cancel|dismiss/i.test(m))toast('اتلغى');else if(/operation-not-allowed|configuration|10:|developer|invalid-credential|unauthorized/i.test(m))toast('الدخول بجوجل لسه مش متظبط في السيرفر — جرّب بعدين');else toast('معرفتش أدخل بجوجل، جرّب تاني ('+m.slice(0,60)+')')}
  finally{GBUSY=0;gBtnBusy(0)}}
function gBtnBusy(b){document.querySelectorAll('.gsin').forEach(x=>{x.disabled=!!b;x.classList.toggle('busy',!!b)})}
let GSV=0,GLAST='',GNEED=0;
async function gSave(force){if(!P.gacc||!P.gacc.uid||!navigator.onLine||GSV)return false;const dat=JSON.stringify(P);const sig=dat.length+'|'+P.xp+'|'+P.coins+'|'+P.games;if(!force&&sig===GLAST)return true;GSV=1;
  try{const fb=await fbBase(),auth=fb.auth();await fbAuthReady(auth);const u=auth.currentUser;if(!u||u.uid!==P.gacc.uid){GNEED=1;return false}GNEED=0;let d=dat;if(d.length>900000){const o=JSON.parse(d);['wdu','recent','dxl','sentk','qh','log'].forEach(k=>delete o[k]);d=JSON.stringify(o)}
    await fb.firestore().collection('gsave').doc(u.uid).set({d,at:Date.now(),xp:P.xp||0,name:String(P.name||'').slice(0,18)});GLAST=sig;P.gacc.at=Date.now();try{localStorage.setItem(SK,JSON.stringify(P))}catch(e){}return true}
  catch(e){console.warn('[gsave]',e&&e.code||e);return false}finally{GSV=0}}
async function gOut(){ask('تسجّل خروج من جوجل؟','تقدمك هيفضل على الموبايل ده، والنسخة اللي على حسابك هتفضل محفوظة.',async()=>{try{await gSave(1)}catch(e){}try{const fb=await fbBase();await fb.auth().signOut();if(isNat()&&Capacitor.Plugins.SocialLogin)Capacitor.Plugins.SocialLogin.logout({provider:'google'}).catch(()=>{})}catch(e){}FB=null;FBP=null;delete P.gacc;save();toast('اتسجّل الخروج');keep(backup)},'اخرج','لا')}
const gCard=()=>P.gacc?`<div class="card gacc"><div class="row" style="flex-wrap:nowrap;gap:12px">${P.gacc.photo?`<img src="${esc(P.gacc.photo)}" alt="" referrerpolicy="no-referrer">`:`<span class="gbki">${GLOGO}</span>`}<div style="min-width:0;flex:1"><b>متسجّل بحساب جوجل</b><small class="mute" dir="ltr" style="display:block;overflow:hidden;text-overflow:ellipsis">${esc(P.gacc.email||P.gacc.name||'')}</small><small class="mute" style="display:block">${GNEED?'⚠️ دوس «احفظ دلوقتي» مرة عشان نأكد حسابك':(P.gacc.at?'☁️ آخر حفظ '+nbAgo(P.gacc.at):'⏳ لسه هيتحفظ')+' · بيتحفظ لوحده'}</small></div></div>
  <div class="grid2" style="margin-top:10px"><button class="btn y sm" data-act="gsave">☁️ احفظ دلوقتي</button><button class="btn g sm" data-act="gout">تسجيل خروج</button></div></div>`
 :`<div class="card gacc"><b style="display:block;margin-bottom:4px">احفظ تقدمك على حساب جوجل</b><small class="mute" style="display:block;margin-bottom:10px">من غير باسورد ولا كود: اختار حسابك وخلاص، ولو غيّرت الموبايل ادخل بنفس الحساب وكل حاجة ترجع.</small>${gBtn()}</div>`;
const gBtn=(onb)=>`<button type="button" class="gsin" data-act="glogin" data-arg="${onb?1:''}">${GLOGO}<span>الدخول بحساب جوجل</span></button>`;
Object.assign(A,{glogin:a=>gLogin(a==='1'),gsave:async()=>{if(!navigator.onLine)return toast('محتاج إنترنت عشان تحفظ');toast('☁️ بنحفظ…');if(await gSave(1)){toast('✅ اتحفظ على حساب جوجل');if(SCR==='backup')keep(backup);return}
   /* الدخول بجوجل اتمسح من الموبايل: بنأكد الحساب بنفس الزرار ونحفظ على طول، من غير ما تخرج وتدخل */if(GNEED)return gLogin(false);toast('معرفتش أحفظ، جرّب تاني كمان شوية')},gout:()=>gOut()});
setInterval(()=>{if(P.gacc&&!document.hidden)gSave()},4*6e4);document.addEventListener('visibilitychange',()=>{if(document.hidden&&P.gacc)gSave()});setTimeout(()=>{if(P.gacc)gSave()},20000);
Object.assign(A,{scshow:()=>{const e=$('#scv');if(e)e.textContent=e.textContent.includes('•')?P.scode:'••••••'},cpy:t=>{try{navigator.clipboard.writeText(t);toast('📋 اتنسخ')}catch(e){toast(t)}},backup:()=>backup(),bksave:()=>bkSave(),bkload:()=>bkLoad()});
Object.assign(A,{haskai:q=>hAsk(q,true),hmore:()=>{HSI=(HSI+6)%HSUG.length;keep(help)}});
/* ====== 🔥 صفّها! (إكس أو 3×3 + بينجو 4×4) ======
   لوحة مربعات، كل مربع فيه خانة وحرف (كل مربع بحرف مختلف). كل لاعب في دوره يختار المربع اللي عايزه ويجاوب:
   صح = المربع بتاعه · غلط = تقدر تعترض (ضد الكمبيوتر بتتحسب، وضد صاحبك هو اللي يوافق) · لو غلط فعلًا المحاولة بتروح والمربع بيفضل فاضي والدور بيروح للتاني.
   ضد الكمبيوتر، أو صاحبك على نفس الموبايل، أو صاحبك أونلاين، وبمستويات صعوبة للأسئلة في كل الحالات */
let GX=null;
const GXK={xo:{n:3,name:'إكس أو 3×3',ic:'❌⭕',win:3},bingo:{n:4,name:'بينجو 4×4',ic:'🎯',win:4}};
const GXN='صفّها!';
const GXBAND={beg:[18,999],easy:[12,999],mid:[6,40],hard:[3,9],legend:[2,4]}/* أقل حاجة كلمتين في القاموس: سؤال ملوش إجابة (زي خضار بحرف ض) مبيجيش أبدًا */;
const GXT=[10,20,30,0];
const GXSN={techbrand:'موبايلات وأجهزة',fashbrand:'ماركة لبس',foodbrand:'ماركة أكل',carbrand:'ماركة عربيات',brand:'ماركة',player:'لاعب كورة',celeb:'شخص مشهور',cartoon:'كرتون',breakfast:'فطار',kitchen:'في المطبخ',school:'في المدرسة',street:'في الشارع',sea:'في البحر',house:'في البيت',expensive:'حاجة غالية',travel:'في السفر',bag:'في الشنطة',space:'في الفضاء',popular:'أكلة شعبية',wear:'بيتلبس',fly:'بيطير',sound:'ليه صوت',fear:'بيخوّف',daily:'يومي',red:'لونه أحمر',need:'مقدرش أستغنى عنه'};
const gxShort=c=>{if(GXSN[c])return GXSN[c];const n=catOf(c).name||'';return n.replace(/^(اسم|نوع|شيء) /,'')};
function gxLines(n){const L=[];for(let i=0;i<n;i++){L.push([...Array(n)].map((_,j)=>i*n+j));L.push([...Array(n)].map((_,j)=>j*n+i))}L.push([...Array(n)].map((_,j)=>j*n+j));L.push([...Array(n)].map((_,j)=>j*n+(n-1-j)));return L}
/* سؤال جديد: خانة مش مستخدمة في اللوحة + حرف مش مستخدم في اللوحة + مش متسأل قريب */
function gxQ(diff,avoidC,avoidL){const [mn,mx]=GXBAND[diff]||GXBAND.mid;const all=dictCats(),cats0=all.filter(c=>!(avoidC||[]).includes(c)),cl=cats0.filter(c=>!(avoidC||[]).some(x=>catClash(x,c))),cats=cl.length>=6?cl:cats0;/* خانات شبه بعض (أكلة وأكلة شعبية) مبيجوش في نفس اللوحة عشان إجابة واحدة متنفعش للاتنين */
  for(let pass=0;pass<3;pass++)for(let t=0;t<60;t++){const c=freshPick(cats.length?cats:all,wC);
    let ls=LETTERS.filter(l=>(diff==='hard'||diff==='legend'||!HARD.includes(l))&&!(pass<2&&(avoidL||[]).includes(l))&&(k=>k>=mn&&k<=mx)(wordsFor(c,l).length));
    if(pass===0)ls=ls.filter(l=>!qRecent(c,l));
    if(ls.length){const L=freshPick(ls,l=>wL(l)*wQ(c,l));useMark(c,L);return{c,L}}}
  /* مالقيناش سؤال في مستوى الصعوبة بالظبط: أي خانة تانية (مش دايمًا نفس الخانات المشهورة) */
  const ok=all.filter(c=>!(avoidC||[]).includes(c)&&LETTERS.some(l=>wordsFor(c,l).length>=3)),c=freshPick(ok.length?ok:['animal','country','food'],wC),L=rnd(LETTERS.filter(l=>wordsFor(c,l).length>=3));useMark(c,L);return{c,L}}
function gxBoard(kind,diff){const n=GXK[kind].n,cells=[],uc=[],ul=[];for(let i=0;i<n*n;i++){const q=gxQ(diff,uc,ul);uc.push(q.c);ul.push(q.L);cells.push({c:q.c,L:q.L,o:-1,w:'',f:0})}save();return cells}

/* ---------- الشاشة الأولى ---------- */
function gx(kind){kind=GXK[kind]?kind:(P.set.gxk||'xo');P.set.gxk=kind;const m=['bot','local','online'].includes(P.set.gxm)?P.set.gxm:'bot',d=DIFF[P.set.diff]?P.set.diff:'mid',T=GXT.includes(P.set.gxt)?P.set.gxt:20;
  const tab=k=>`<button type="button" class="gxtab ${kind===k?'on':''}" data-act="gxk" data-arg="${k}"><span>${gxMini(k)}</span><b>${GXK[k].name}</b><small>${k==='xo'?'3 ورا بعض تكسب':'4 ورا بعض تكسب'}</small></button>`;
  const op=(k,ic,t,sub)=>`<button type="button" class="mopt ${m===k?'on':''}" data-act="gxm" data-arg="${k}"><span class="i">${ic}</span><b>${t}</b><small>${sub}</small></button>`;
  show(`<div class="gxhero"><div class="gxlogo">${gxLogo()}</div><div><h2>${GXN}</h2><p class="small mute" style="margin:2px 0 0">كل مربع فيه خانة وحرف. في دورك اختار المربع اللي عايزه وجاوب صح ياخد علامتك، وصفّ مربعاتك ورا بعض قبل منافسك.</p></div></div>
  <div class="gxtabs">${tab('xo')}${tab('bingo')}</div>
  <div class="card"><div class="mhub" style="margin-top:0"><div class="mlab">هتلعب ضد مين؟</div><div class="mopts">${op('bot','🤖','الكمبيوتر','5 مستويات')}${op('local','📱','صاحبك جنبك','نفس الموبايل')}${op('online','🌐','صاحبك أونلاين','من موبايله')}</div>
  ${m==='local'?`<div class="mlab">اسم صاحبك</div><input type="text" id="gxp2" maxlength="16" value="${esc(P.set.gxp2||'')}" placeholder="مثلًا: أحمد" autocomplete="off">`:''}
  <div class="mlab">صعوبة الأسئلة${m==='bot'?' ومستوى الكمبيوتر':''}</div><div class="seg">${Object.entries(DIFF).map(([k,v])=>`<button type="button" class="${d===k?'on':''}" data-act="gxd" data-arg="${k}">${v[0]}</button>`).join('')}</div>
  <p class="small mute" style="margin:6px 0 0">${{beg:'🙂 أسئلة سهلة جدًا وليها إجابات كتير.',easy:'😊 أسئلة سهلة.',mid:'🤔 أسئلة متوسطة.',hard:'😬 أسئلة صعبة إجاباتها قليلة.',legend:'🔥 أصعب أسئلة في اللعبة: كل مربع ليه إجابة أو اتنين بس!'}[d]}</p>
  <div class="mlab">وقت كل إجابة</div><div class="seg">${GXT.map(t=>`<button type="button" class="${T===t?'on':''}" data-act="gxt" data-arg="${t}">${t?t+' ث':'من غير وقت'}</button>`).join('')}</div>
  <button class="btn y w gob" data-act="gxgo">${m==='bot'?'🤖 يلا ضد الكمبيوتر':m==='local'?'📱 يلا نلعب':'🌐 اختار صاحبك'}</button></div></div>`,'gx')}
const gxLogo=()=>`<svg viewBox="0 0 64 64" class="gxlg"><defs><linearGradient id="gxlgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcc33"/><stop offset="1" stop-color="#ff5a3c"/></linearGradient></defs><rect x="2" y="4" width="60" height="58" rx="16" fill="#1c1330"/><rect x="2" y="2" width="60" height="56" rx="16" fill="url(#gxlgG)"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${9+c*16}" y="${8+r*16}" width="13" height="13" rx="4" fill="${r===c?'#fff':'rgba(255,255,255,.35)'}"/>`).join('')).join('')}<path d="M12 11L53 52" stroke="#1c1330" stroke-width="4.5" stroke-linecap="round" opacity=".85"/></svg>`;
const gxMini=k=>k==='xo'?`<svg viewBox="0 0 30 30" class="gxmi"><path d="M10 0V30M20 0V30M0 10H30M0 20H30" stroke="currentColor" stroke-width="1.6" opacity=".45"/><path d="M2.5 2.5L7.5 7.5M7.5 2.5L2.5 7.5M12.5 12.5L17.5 17.5M17.5 12.5L12.5 17.5" stroke="#ff4d6d" stroke-width="2.2" stroke-linecap="round"/><circle cx="25" cy="5" r="3" fill="none" stroke="#3d8bff" stroke-width="2.2"/><circle cx="15" cy="25" r="3" fill="none" stroke="#3d8bff" stroke-width="2.2"/></svg>`
 :`<svg viewBox="0 0 30 30" class="gxmi">${[...Array(16)].map((_,i)=>`<rect x="${(i%4)*7.5+.6}" y="${Math.floor(i/4)*7.5+.6}" width="6.3" height="6.3" rx="1.6" fill="${[0,5,10,15].includes(i)?'#ffb300':[2,7].includes(i)?'#3d8bff':'currentColor'}" opacity="${[0,5,10,15,2,7].includes(i)?1:.22}"/>`).join('')}</svg>`;

/* ---------- بداية اللعبة ---------- */
function gxStart(online,ex){const kind=ex?ex.kind:(P.set.gxk||'xo'),diff=ex?ex.diff:(DIFF[P.set.diff]?P.set.diff:'mid'),T=ex?ex.T:(GXT.includes(P.set.gxt)?P.set.gxt:20);
  const me={name:P.name,avatar:P.avatar,photo:P.photo,id:P.id,me:true};let players,meI=0,local=false;
  if(ex){players=ex.players;meI=ex.you}else if(online){const o=G0players()[1]||{name:'صاحبك',avatar:'🙂'};players=[me,{name:o.name,avatar:o.avatar,id:o.id,cid:o.cid,ph:o.ph||'',photo:o.photo||o.ph||''}]}
  else if(P.set.gxm==='local'){local=true;const n2=str(P.set.gxp2||'',16)||'صاحبك';players=[me,{name:n2,avatar:AVS[(AVS.indexOf(P.avatar)+5)%AVS.length]||'🙂',local:true}]}
  else{const b=makeBots(1,diff)[0];players=[me,{name:b.name,avatar:b.avatar,bot:true,acc:b.acc}]}
  GX={kind,n:GXK[kind].n,diff,T,online:!!online,local,host:online?NET.host:true,players,meI,cells:ex?ex.cells:gxBoard(kind,diff),turn:ex?ex.first:(Math.random()<.5?0:1),phase:'pick',sel:-1,win:null,line:null,id:Date.now()};
  GX.lines=gxLines(GX.n);
  if(online&&NET.host&&!ex){GX.xo=P.eq.xo||'classic';NET.inLobby=false;addRecent(NET.lobby);NET.conns.forEach(c=>{if(c.peer!==GX.players[1].cid)return;try{c.send({t:'gxstart',kind,diff,T,cells:GX.cells.map(x=>({c:x.c,L:x.L})),first:GX.turn,xo:P.eq.xo||'classic',you:1,players:GX.players.map(p=>({name:p.name,avatar:p.avatar,id:p.id,ph:p.me?myPhS():(p.ph||"")}))})}catch(e){}})}
  bump(kind==='xo'?'xoGames':'bingoGames');save();gxDraw(true);gxTurn(true)}
/* اللاعب اللي عليه الدور بيلعب من الموبايل ده؟ */
const gxHere=()=>{if(!GX)return false;const p=GX.players[GX.turn];return GX.online?GX.turn===GX.meI:!p.bot};
/* ⏳ 30 ثانية لاختيار المربع، وبعدها الدور بيروح للخصم (لوحدك، أونلاين، بلوتوث، عشوائي) */
const GXPICK=30;
function gxPickT(){clearInterval(GX.ptm);if(!GX||GX.win!=null||GX.phase!=='pick')return;const id=GX.id,t=GX.turn,n=GX.pn||0;GX.pdl=Date.now()+GXPICK*1000;
  GX.ptm=setInterval(()=>{if(!GX||GX.id!==id||GX.phase!=='pick'||GX.turn!==t||(GX.pn||0)!==n||GX.win!=null){clearInterval(GX&&GX.ptm);return}
    const left=Math.max(0,GX.pdl-Date.now()),e=$('#gxpk');if(e){e.textContent=`⏳ ${Math.ceil(left/1000)}`;e.classList.toggle('warn',left<8000)}
    if(left<=0&&gxHere()){clearInterval(GX.ptm);gxPass()}
    /* التاني مختارش ومفيش أي رسالة وصلت بعد وقته بـ10 ثواني: الدور يتنقل بدل ما الماتش يعلق */
    else if(GX.online&&!gxHere()&&Date.now()-GX.pdl>10000){clearInterval(GX.ptm);gxPass(false,1)}},250)}
function gxPass(remote,dog){if(!GX||GX.phase!=='pick'||GX.win!=null)return;const who=GX.players[GX.turn],mine=!remote&&(!GX.online||GX.turn===GX.meI);GX.pn=(GX.pn||0)+1;GX.turn=1-GX.turn;
  if(GX.online&&!remote)gxSendR({t:'gxpass',id:GX.id,pn:GX.pn});toast(mine&&!GX.local?'⏰ وقتك خلص — الدور راح لخصمك':'⏰ '+esc(who.name)+' اتأخر — الدور اتنقل');gxTurn()}
function gxTurn(first){if(!GX||GX.win!=null)return;GX.phase='pick';GX.sel=-1;gxDraw();gxPickT();
  const p=GX.players[GX.turn];
  if(GX.local&&!first)gxBanner(`دور ${esc(p.name)}`,GX.turn);
  if(!GX.online&&p.bot){setTimeout(()=>{if(GX&&GX.phase==='pick'&&GX.players[GX.turn]===p)gxBotPick()},900+Math.random()*900)}}
function gxBanner(t,i){const b=document.createElement('div');b.className='gxban p'+i;b.innerHTML=`<span>${t}</span>`;document.body.appendChild(b);setTimeout(()=>b.remove(),1300)}

/* ---------- الرسم ---------- */
/* علامات صفّها أونلاين: الاتنين بيشوفوا نفس العلامات، والأغلى من اختيارات الاتنين هي اللي بتتلعب */
const xoPick=(a,b)=>{const A=XOK[a],B=XOK[b];if(!A)return B?b:'classic';if(!B)return a;return B.p>A.p?b:a};
function gxMark(o,anim){const XS=GX&&GX.online&&GX.xo&&XOK[GX.xo]||eqd('xo');if(GX.kind==='xo'&&XS.x)return`<span class="gxem p${o} ${anim?'draw':''}">${o===0?XS.x:XS.o}</span>`;if(GX.kind==='xo')return o===0?`<svg viewBox="0 0 60 60" class="gxx ${anim?'draw':''}"><path d="M15 15L45 45"/><path d="M45 15L15 45"/></svg>`:`<svg viewBox="0 0 60 60" class="gxo ${anim?'draw':''}"><circle cx="30" cy="30" r="16"/></svg>`;
  return`<span class="gxstamp p${o} ${anim?'draw':''}"><span class="av s">${avP(GX.players[o])}</span></span>`}
function gxHead(){return`<div class="gxhd">${GX.players.map((p,i)=>`<div class="gxpl p${i} ${GX.turn===i&&GX.win==null?'now':''} ${GX.win===i?'won':''}">
   <div class="gxav">${i===(GX.local?0:GX.meI)?avHTML(P,'s'):`<span class="av s">${avP(p)}</span>`}<i class="gxring" id="gxr${i}"></i></div>
   <div class="gxpn"><b>${esc(i===GX.meI&&!GX.local?p.name+' (إنت)':p.name)}${p.bot&&!/🤖/.test(p.name)?' 🤖':''}</b><small>${GX.kind==='xo'?(eqd('xo').x?`<span>${i===0?eqd('xo').x:eqd('xo').o}</span>`:i===0?'<span class="cx">✕</span>':'<span class="co">◯</span>'):'<span class="dot p'+i+'"></span>'} ${GX.cells.filter(c=>c.o===i).length} مربع</small></div></div>`).join('<div class="gxvs">VS</div>')}</div>`}
function gxDraw(first){if(!GX)return;const n=GX.n,here=gxHere(),pick=GX.phase==='pick'&&here&&GX.win==null,who=GX.players[GX.turn];
  const cell=(x,i)=>{const taken=x.o!==-1;return`<button type="button" class="gxc ${taken?'own p'+x.o+(x.fresh?' fresh':''):''} ${GX.sel===i?'sel':''} ${pick&&!taken?'can':''} ${GX.line&&GX.line.includes(i)?'wl':''} ${x.f?'tried':''}" data-act="gxpick" data-arg="${i}" ${pick&&!taken?'':'tabindex="-1"'} style="--i:${i}">
    <span class="gxf"><span class="gxL">${showL(x.L)}</span><span class="gxC">${esc(gxShort(x.c))}</span>${x.f?'<i class="gxtr">✕</i>':''}</span>
    <span class="gxb">${taken?gxMark(x.o,x.fresh):''}${taken&&x.w?`<small class="gxw">${esc(x.w)}</small>`:''}</span></button>`};
  const nm=GX.local||!here?esc(who.name):'';
  const st=GX.win!=null?'':GX.phase==='pick'?(here?`👆 ${GX.local?'دور '+nm+': ':'دورك: '}اختار المربع اللي عايزه <b class="gxpk" id="gxpk">⏳ ${Math.max(0,Math.ceil(((GX.pdl||Date.now()+GXPICK*1000)-Date.now())/1000))}</b>`:`⏳ دور ${esc(who.name)}… بيختار مربع <b class="gxpk" id="gxpk"></b>`):(here?`✍️ ${GX.local?nm+' ':''}جاوب`:`🤔 ${esc(who.name)} بيجاوب…`);
  show(`<div class="gxwrap ${GX.kind}">${gxHead()}<p class="gxst" id="gxst">${st}</p>
   <div class="gxstage"><div class="gxboard n${n} ${first?'intro':''}" style="--n:${n}">${GX.cells.map(cell).join('')}<svg class="gxline" id="gxline" viewBox="0 0 ${n*100} ${n*100}" preserveAspectRatio="none"></svg></div></div>
   <div id="gxpanel"></div>
   <div class="row sp" style="margin-top:10px"><span class="small mute">${GXN} · ${DIFF[GX.diff][0]} · ${GX.T?GX.T+' ث للإجابة':'من غير وقت'}</span><span class="row" style="gap:14px"><button class="lnk" data-act="gxdraw">🤝 تعادل</button><button class="lnk" data-act="gxquit">🏳 انسحاب</button></span></div></div>`,'gxplay');
  GX.cells.forEach(c=>c.fresh=false);if(GX.line)gxDrawLine(GX.line);if(GX.phase==='ans')gxPanel()}

/* ---------- الاختيار والإجابة ---------- */
function gxSelect(i,remote,sc,de){if(!GX||GX.win!=null||GX.phase!=='pick'||!GX.cells[i]||GX.cells[i].o!==-1)return;
  if(!remote&&!gxHere())return;if(remote&&sc!=null&&+sc!==(GX.sc||0)+1)return;
  GX.sc=(GX.sc||0)+1;GX.sel=i;GX.phase='ans';GX.ansT0=Date.now();GX.dl=GX.T?Date.now()+GX.T*1000:0;
  /* الوقت واحد عند الاتنين: اللي بيختار بيبعت نهاية الوقت بساعة السيرفر (tnow)، والتاني بيحسب منها بدل ما يبدأ من لحظة ما الرسالة وصلته */
  if(GX.T&&remote&&+de>0){const left=+de-tnow();if(left>-3000&&left<=GX.T*1000+1500)GX.dl=Date.now()+Math.max(0,left)}
  GX.chk=0;if(GX.online&&!remote)gxSendR({t:'gxsel',i,id:GX.id,sc:GX.sc,de:GX.T?tnow()+GX.T*1000:0});
  gxDraw();if(GX.players[GX.turn].bot&&!GX.online)gxBotAnswer();else gxTimer()}
function gxPanel(){const pn=$('#gxpanel');if(!pn||GX.sel<0)return;const x=GX.cells[GX.sel],here=gxHere(),who=GX.players[GX.turn];
  pn.innerHTML=`<div class="gxq ${here?'me':'op'}"><div class="gxqh"><span class="gxqL">${showL(x.L)}</span><div style="flex:1"><small class="mute">${here?(GX.local?esc(who.name)+': اكتب':'اكتب'):esc(who.name)+' بيكتب'} كلمة بحرف «${showL(x.L)}»</small><b>${esc(catOf(x.c).name)}</b></div><span class="gxclk" id="gxclk">${GX.T?GX.T:'∞'}</span></div>
   ${GX.T?'<div class="tbar"><i id="gxtb" style="width:100%"></i></div>':''}
   ${here?`<form id="gxf" class="row" style="margin-top:10px;flex-wrap:nowrap" autocomplete="off"><input type="text" id="gxi" maxlength="30" enterkeyhint="done" style="flex:1" placeholder="إجابتك…"><button class="btn y" type="submit">✓</button></form>`:`<div class="gxtyping" id="gxty"><i></i><i></i><i></i></div>`}</div>`;
  if(here){$('#gxf').addEventListener('submit',e=>{e.preventDefault();const a=$('#gxi').value.trim();if(a)gxAnswer(a)});setTimeout(()=>{const i=$('#gxi');if(i)i.focus({preventScroll:true})},80);try{micAttach()}catch(e){}}}
function gxTimer(){clearInterval(GX.tm);if(!GX.T)return;const T=GX.T*1000,id=GX.id,sel=GX.sel;
  GX.tm=setInterval(()=>{if(!GX||GX.id!==id||GX.phase!=='ans'||GX.sel!==sel){clearInterval(GX&&GX.tm);return}const left=Math.max(0,GX.dl-Date.now()),c=$('#gxclk'),b=$('#gxtb'),r=$('#gxr'+GX.turn);
    if(c&&!GX.busy)c.textContent=Math.ceil(left/1000);if(b)b.style.width=(left/T*100)+'%';if(r)r.style.setProperty('--p',(left/T*100).toFixed(1));
    const q=$('.gxq');if(q)q.classList.toggle('warn',left<4000);
    if(left<=0&&!GX.busy&&gxHere()){clearInterval(GX.tm);gxResolve(false,'',true)}
    /* لو دور التاني ووقته خلص من 10 ثواني ومفيش أي رد وصل: نعتبره الوقت خلص عليه بدل ما الماتش يعلق */
    else if(GX.online&&!gxHere()&&Date.now()-GX.dl>(GX.chk?16000:8000)){clearInterval(GX.tm);gxResolve(false,'',true)}
    /* وقته خلص عندك ولسه مفيش رد: نقول إننا مستنيين بدل ما الصفر يبان كإنه لسه بيكتب */
    else if(left<=0&&GX.online&&!gxHere()&&!GX.chk&&c&&c.textContent!=='⏳'){c.textContent='⏳';const ty=$('#gxty');if(ty)ty.outerHTML='<div class="gxtyping" id="gxty" style="width:auto;padding:0 12px">⏰ الوقت خلص… مستنيين الرد</div>'}},100)}
/* التحقق: القاموس + القواميس القريبة + البحث الذكي (كل المصادر) زي باقي الأوضاع */
async function gxAnswer(a){if(!GX||GX.phase!=='ans'||!gxHere()||GX.busy)return;GX.busy=1;clearInterval(GX.tm);if(GX.online)gxSend({t:'gxchk',id:GX.id,w:String(a).slice(0,30)});const x=GX.cells[GX.sel],inp=$('#gxi');if(inp)inp.readOnly=true;
  let v=validate(x.c,a,x.L);const d=catOf(x.c).d;
  if(v.s==='no'&&v.obj&&d){const c=$('#gxclk');if(c)c.textContent='🔎';const ok=await Promise.race([smartCheck(x.c,a,x.L),new Promise(r=>setTimeout(()=>r(null),9000))]);if(ok){v=validate(x.c,a,x.L);bump('webFinds')}}
  if(GX)GX.busy=0;if(!GX||GX.phase!=='ans')return;
  if(v.s==='ok'){const n=wordsFor(x.c,x.L).length;if(n>=1&&n<=2){const pz=rarePrize();bump('rareAns');setTimeout(()=>toast('💎 إجابة نادرة! '+pz),400)}return gxResolve(true,v.canon||a)}
  if(v.s==='no'&&v.obj&&d)return gxObjBar(a,v);
  gxResolve(false,a,false,v.why)}
/* شريط الاعتراض: الحكم الذكي بيراجع، ولو غلط فعلًا المحاولة بتروح */
function gxObjBar(a,v){const pn=$('.gxq');if(!pn)return gxResolve(false,a);GX.busy=1;const x=GX.cells[GX.sel],id=GX.id,sel=GX.sel;
  const bar=document.createElement('div');bar.className='objbar';bar.innerHTML=`<span class="objm">❌ «${esc(a)}» اتحسبت غلط</span><div class="objbtns"><button type="button" class="objx">✋ اعتراض</button><button type="button" class="objgo">كمّل ›</button></div><i class="objt"></i>`;
  pn.appendChild(bar);let gone=false;const go=(ok,w)=>{if(gone)return;gone=true;clearTimeout(tm);bar.remove();if(GX)GX.busy=0;if(GX&&GX.id===id&&GX.sel===sel)gxResolve(ok,w||a)};const tm=setTimeout(()=>go(false),5200);
  bar.querySelector('.objgo').onclick=()=>go(false);
  bar.querySelector('.objx').onclick=async e=>{clearTimeout(tm);bar.classList.add('busy');e.currentTarget.textContent='⚖️ بنحكّم…';bar.querySelector('.objgo').disabled=true;
    if(!GX.local&&!GX.online){bump('objections');reportWord(x.c,a);try{shareWord(x.c,a,'objection')}catch(z){}toast('✅ حسبناهالك، وبعتناها تتراجع عشان تتضاف للقاموس');return go(true,a)}
    reportWord(x.c,a);const j=await oppApprove({w:a,c:x.c,local:GX.local,who:GX.players[GX.turn].name,on:GX.players[1-GX.turn].name});
    if(j){bump('objections');toast(j==='to'?'⏱ خصمك مردش، فاتحسبتلك وبعتناها تتراجع':'✅ خصمك وافق، واتحسبت وبعتناها تتراجع');go(true,a)}else{toast('❌ خصمك قال متنفعش (وبعتناها تتراجع برضه)');go(false)}}}
function gxResolve(ok,w,timeout){if(!GX||GX.phase!=='ans')return;clearInterval(GX.tm);const i=GX.sel,x=GX.cells[i],who=GX.turn;let nc=null;
  const msg={t:'gxres',i,ok:!!ok,w:String(w||'').slice(0,30),nc,id:GX.id,to:!!timeout};
  if(GX.online)gxSendR(msg);gxApply(msg,who)}
function gxApply(m,who){const x=GX.cells[m.i];if(!x)return;GX.phase='done';
  try{const pl=GX.players[who];if(!m.ok&&pl&&(GX.online?who!==GX.meI:(pl.bot||GX.local))){const w=String(m.w||'').trim();setTimeout(()=>toast(w?`❌ ${pl.name} كتب «${w}» واتحسبت غلط`:(m.to?`⏰ ${pl.name} الوقت خلص عليه`:`🤷 ${pl.name} ماعرفش يجاوب`)),350)}}catch(e){}
  if(m.ok){x.o=who;x.w=m.w;x.fresh=true;x.f=0}else x.f=(x.f||0)+1;
  gxDraw();const el=document.querySelectorAll('.gxc')[m.i];if(!m.ok&&el)el.classList.add('bad');if(m.ok&&el)okFX(el);
  const nm=who===GX.meI&&!GX.local?'إنت':GX.players[who].name;
  const st=$('#gxst');if(st)st.innerHTML=m.ok?`✅ ${nm==='إنت'?'إجابتك':esc(nm)}: <b>${esc(m.w)}</b>`:`${m.to?'⏰ الوقت خلص':nm==='إنت'?'❌ مجاوبتش صح':'❌ '+esc(nm)+' مجاوبش صح'} · المربع لسه فاضي${m.nc?' · واتغير سؤاله':''}`;
  if(who===0&&!GX.players[0].bot){qStat(x.c,!!m.ok,Date.now()-(GX.ansT0||Date.now()));if(m.ok)bump('gxOk')}
  setTimeout(()=>{if(!GX)return;if(!m.ok&&m.nc){x.c=m.nc.c;x.L=m.nc.L;x.f=0}const w=gxCheck();if(w)return gxEnd(w);GX.turn=1-GX.turn;gxTurn()},m.ok?1150:1500)}
function gxCheck(){const C=GX.cells;for(const ln of GX.lines){const o=C[ln[0]].o;if(o!==-1&&ln.every(k=>C[k].o===o))return{w:o,line:ln}}
  const cnt=o=>C.filter(c=>c.o===o).length;
  /* مفيش فوز بعدد المربعات (اللي بيبدأ بيحل أكتر، فده كان ظلم).
     صاحب اللعبة: متعملش تعادل لوحدها لو مفيش خط ممكن. الماتش بيكمّل لحد ما اللوحة تتملى، أو الاتنين يتفقوا على تعادل من الزرار. */
  if(C.every(c=>c.o!==-1))return{w:-1,line:null,full:true};
  if(gxBlocked()&&!GX.blkTold){GX.blkTold=1;setTimeout(()=>{if(GX&&GX.win==null)toast('🤝 مفيش خط ممكن يكمل لحد… كمّلوا، أو اتفقوا على تعادل من زرار «تعادل»')},400)}
  return null}
const gxBlocked=()=>!GX.lines.some(ln=>new Set(ln.map(k=>GX.cells[k].o).filter(o=>o!==-1)).size<2);
function gxDrawLine(ln){const s=$('#gxline');if(!s||!ln)return;const n=GX.n,cs=document.querySelectorAll('.gxc'),sr=s.getBoundingClientRect();
  const p=k=>{const r=cs[k]&&cs[k].getBoundingClientRect();if(!r||!sr.width)return[(k%n)*100+50,Math.floor(k/n)*100+50];return[(r.left+r.width/2-sr.left)/sr.width*n*100,(r.top+r.height/2-sr.top)/sr.height*n*100]},a=p(ln[0]),b=p(ln[ln.length-1]);
  s.innerHTML=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="gxl p${GX.cells[ln[0]].o}"/>`}

/* ---------- النهاية ---------- */
function gxEnd(r){clearInterval(GX.tm);markPlayed();GX.win=r.w;GX.line=r.line;GX.phase='end';GX.sel=-1;if(GX.online&&NET.host)netAll({t:'gxend',w:r.w,line:r.line,id:GX.id});
  gxDraw();const won=r.w===GX.meI,draw=r.w===-1,loc=GX.local;const mult={beg:.6,easy:.8,mid:1,hard:1.4,legend:2}[GX.diff]||1;
  const coins=loc?Math.round((draw?10:won?25:10)*mult):Math.round((won?(GX.kind==='xo'?40:60):draw?15:8)*mult),xp=Math.round((won?60:20)*mult);addCoins(coins);P.xp+=xp;P.games++;if(won&&!loc){P.wins++;if(!GX.online)bump('botWins');boxWin(!GX.online||!!NET.rm);bump(GX.kind==='xo'?'xoWins':'bingoWins')}
  const op=GX.players[1-GX.meI];if(!loc)matchRec(GX.kind||'gx',won?'win':draw?'draw':'loss',won?1:0,[op]);if(GX.online&&NET.rm){bump('rmGames');if(won)bump('rmWins')}save();drawMe();checkAch();
  const host=$('.gxstage');if(host&&(won||loc&&!draw))burst(host,70,{r:220});
  const gid=GX.id;setTimeout(()=>{if(!GX||GX.id!==gid||SCR!=='gxplay')return;const wn=draw?null:GX.players[r.w];const d=document.createElement('div');d.className='cover gxres mres';
    const title=draw?'تعادل!':loc?`${esc(wn.name)} كسب! 🎉`:won?'كسبت!':esc(wn.name)+' كسب';
    d.innerHTML=`<div class="card center"><div class="gxtro ${won||loc&&!draw?'w':draw?'d':'l'}">${draw?'🤝':won||loc?'🏆':'😤'}</div><h2>${title}</h2>
     <p class="mute">${r.agreed?'اتفقتوا تنهوا الماتش تعادل 🤝':r.stuck?'المربعات الفاضية محدش عرف يجاوبها، فالماتش تعادل.':r.blocked?'مفيش خط ممكن يكمل لحد، فالماتش تعادل.':draw?'اللوحة اتملت من غير خط.':'صفّها '+(GX.kind==='xo'?'3':'4')+' ورا بعض 🔥'}</p>
     <p><span class="badge k">+${coins} عملة</span> <span class="badge">+${xp} XP</span></p>
     <div class="grid2">${GX.online?(onPost()?'':NET.host?'<button class="btn y" data-act="lobbyback">ماتش تاني</button>':(NET.hostConn&&NET.hostConn.open&&!NET.rm?'<button class="btn y" data-act="toroom">🏠 الغرفة</button>':''))+'<button class="btn g" data-act="leave"'+(onPost()?' style="grid-column:1/-1"':'')+'>خروج</button>':`<button class="btn y" data-act="gxagain">ماتش تاني</button><button class="btn g" data-act="gxhome">رجوع</button>`}</div>${GX.online&&onPost()?'<div style="text-align:start;margin-top:10px">'+postCard(GX.kind)+'</div>':''}</div>`;
    d.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)d.remove()});document.body.appendChild(d)},1500)}

/* ---------- الكمبيوتر ---------- */
function gxBotChance(c,L){const p=GX.players[GX.turn],n=wordsFor(c,L).length;return Math.max(.12,Math.min(.97,(p.acc||.6)*(n>=12?1.08:n>=6?.95:n>=3?.8:.62)))}
function gxBotPick(){const C=GX.cells,me=GX.turn,op=1-me,free=C.map((c,i)=>i).filter(i=>C[i].o===-1);if(!free.length)return;
  const smart={beg:.25,easy:.45,mid:.7,hard:.88,legend:.97}[GX.diff]||.7;let best=free[0],bv=-1e9;
  for(const i of free){let v=0;for(const ln of GX.lines){if(!ln.includes(i))continue;const mine=ln.filter(k=>C[k].o===me).length,his=ln.filter(k=>C[k].o===op).length;
      if(his===0)v+=Math.pow(mine+1,2.4)*(mine===ln.length-1?6:1);if(mine===0)v+=Math.pow(his,2.3)*(his===ln.length-1?4.5:.8)}
    v*=.55+gxBotChance(C[i].c,C[i].L);v+=Math.random()*(1-smart)*14;if(v>bv){bv=v;best=i}}
  if(Math.random()>smart)best=rnd(free);gxSelect(best,true)}
function gxBotAnswer(){const x=GX.cells[GX.sel],ok=Math.random()<gxBotChance(x.c,x.L),ws=wordsFor(x.c,x.L);const id=GX.id,sel=GX.sel;
  const T=GX.T?GX.T*1000:20000,t=Math.min(T-900,1600+Math.random()*Math.min(4500,T*.4));gxTimer();
  setTimeout(()=>{if(!GX||GX.id!==id||GX.sel!==sel||GX.phase!=='ans')return;
    const w=ok?rnd(ws.slice(0,40)):(Math.random()<.6?(()=>{const o=dictCats().filter(z=>z!==x.c).map(z=>wordsFor(z,x.L)).flat().filter(z=>validate(x.c,z,x.L).s!=='ok');return o.length?rnd(o):''})():'');const ty=$('#gxty');if(ty)ty.innerHTML=`<b class="gxbw">${w?esc(w)+(ok?'':' ✗'):'🤷 مش عارف'}</b>`;
    setTimeout(()=>{if(GX&&GX.id===id&&GX.sel===sel&&GX.phase==='ans')gxResolve(ok,w,false)},650)},t)}

/* ---------- أونلاين ---------- */
const gxSend=m=>{if(NET.host)netAll(m);else netSend(m)};
/* الحركات المهمة بتتبعت 3 مرات: لو رسالة ضاعت في النت، الماتش ميعلقش عند التاني. التكرار بيتجاهل لوحده */
const gxSendR=m=>{gxSend(m);const id=GX&&GX.id;[1200,3500].forEach(t=>setTimeout(()=>{if(GX&&GX.id===id&&GX.online&&GX.win==null)gxSend(m)},t))};
function gxNet(d){if(!d||(!GX&&d.t!=='gxstart'))return false;
  if(d.t==='gxstart'){const cells=(d.cells||[]).slice(0,16).map(x=>({c:str(x.c,30),L:str(x.L,1),o:-1,w:'',f:0}));if(!GXK[d.kind]||cells.length!==GXK[d.kind].n**2)return true;
    gxStart(true,{kind:d.kind,diff:DIFF[d.diff]?d.diff:'mid',T:GXT.includes(+d.T)?+d.T:20,cells,first:+d.first?1:0,you:1,players:(d.players||[]).slice(0,2).map((p,j)=>({name:str(p.name,18),avatar:str(p.avatar,8),id:fidOk(p.id)?p.id:'',photo:j===(+d.you||1)?(P.photo||''):(phOk(p.ph)?p.ph:'')}))});addRecent(GX.players.filter((p,i)=>i!==GX.meI));if(GX){GX.xo=xoPick(str(d.xo,20),P.eq.xo||'classic');gxSend({t:'gxskin',xo:P.eq.xo||'classic'});try{gxDraw()}catch(e){}}return true}
  if(!GX.online)return false;
  if(d.t==='gxskin'){GX.xo=NET.host?xoPick(GX.xo||P.eq.xo||'classic',str(d.xo,20)):str(d.xo,20);if(NET.host&&GX.xo!==d.xo)gxSend({t:'gxskin',xo:GX.xo});try{gxDraw()}catch(e){}return true}
  if(d.t==='gxsel'){if(GX.turn!==GX.meI)gxSelect(+d.i,true,d.sc,d.de);return true}
  /* خصمك بعت إجابته وبيتأكد منها: نكتب كده بدل العداد اللي وقف على صفر */
  if(d.t==='gxchk'){if(GX&&GX.phase==='ans'&&GX.turn!==GX.meI&&+d.id===+GX.id){GX.chk=1;const c=$('#gxclk');if(c)c.textContent='🔎';const ty=$('#gxty');if(ty)ty.outerHTML=`<div class="gxtyping" id="gxty" style="width:auto;padding:0 12px">🔎 بيتأكد من «${esc(str(d.w,30))}»…</div>`}return true}
  if(d.t==='gxpass'){if(GX.phase==='pick'&&GX.turn!==GX.meI&&(d.pn==null||+d.pn===(GX.pn||0)+1))gxPass(true);return true}
  if(d.t==='gxres'){if(GX.turn===GX.meI||GX.phase!=='ans'||+d.i!==GX.sel)return true;const nc=d.nc&&d.nc.c?{c:str(d.nc.c,30),L:str(d.nc.L,1)}:null;gxApply({i:+d.i,ok:!!d.ok,w:str(d.w,30),nc,to:!!d.to},GX.turn);return true}
  if(d.t==='gxend')return true;
  if(d.t==='gxdro'){if(GX.win==null&&+d.id===+GX.id)ask('🤝 '+GX.players[1-GX.meI].name+' عايز ينهي الماتش تعادل','موافق؟',()=>{if(!GX||GX.win!=null)return;gxSend({t:'gxdra',ok:1,id:GX.id});gxEnd({w:-1,line:null,agreed:true})},'🤝 موافق','لأ نكمّل',()=>{if(GX)gxSend({t:'gxdra',ok:0,id:GX.id})});return true}
  if(d.t==='gxdra'){if(GX.win==null&&+d.id===+GX.id&&GX.dro){GX.dro=0;if(+d.ok)gxEnd({w:-1,line:null,agreed:true});else toast('✋ خصمك عايز يكمّل')}return true}
  if(d.t==='gxquit'){if(GX.win!=null)return true;toast('🏳 '+GX.players[1-GX.meI].name+' انسحب');gxEnd({w:GX.meI,line:null});return true}
  return false}
function gxHostMsg(conn,d){if(!d||!String(d.t||'').startsWith('gx'))return false;return gxNet(d)}

Object.assign(A,{
  gx:()=>gx(),gxk:k=>{if(!GXK[k])return;P.set.gxk=k;save();keep(()=>gx(k))},gxm:m=>{if(!['bot','local','online'].includes(m))return;P.set.gxm=m;save();keep(()=>gx())},gxd:k=>{if(!DIFF[k])return;P.set.diff=k;save();keep(()=>gx())},gxt:t=>{P.set.gxt=+t;save();keep(()=>gx())},
  gxgo:()=>{const k=P.set.gxk||'xo';const i=$('#gxp2');if(i){P.set.gxp2=i.value.trim().slice(0,16);save()}if(P.set.gxm==='online')return friendPick(k);gxStart(false)},
  gxpick:i=>gxSelect(+i),gxagain:()=>gxStart(false),gxhome:()=>{GX=null;gx()},
  gxdraw:()=>gxDrawOffer(),
  gxquit:()=>(!GX||GX.win!=null)?(GX=null,home()):ask('انسحاب؟',GX&&GX.local?'الماتش هيخلص.':'لو انسحبت المنافس هيكسب الماتش.',()=>{if(!GX)return home();if(GX.online)gxSend({t:'gxquit'});clearInterval(GX.tm);GX=null;home()})});

/* ====== 🧩 حزّر فزّر (وردل بالعربي) ======
   خانة من خانات القاموس + مربعات فاضية بعدد حروف الكلمة. خمّن الكلمة:
   🟩 حرف صح في مكانه · 🟨 حرف موجود بس في مكان تاني · 🟥 حرف مش موجود. 6 محاولات، مفتوحة طول اليوم */
let WD=null,WDSOLO=null;/* WDSOLO: كلمة اللعب لوحدك اللي كانت شغالة قبل ما تدخل مبارزة، عشان ترجعلها زي ما هي */
const WDK=['ض ص ث ق ف غ ع ه خ ح ج','ش س ي ب ل ا ت ن م ك ط','ذ ء ؤ ر ى ة و ز ظ د'].map(r=>r.split(' '));
const WDLP={'ا':['أ','إ','آ'],'ي':['ئ'],'ى':['ئ'],'و':['ؤ'],'ء':['ئ','ؤ','أ','إ'],'ه':['ة'],'ة':['ه']};
const WDN='حزّر فزّر';
const wdNorm=w=>String(w||'').replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').trim();
const wdLetters=w=>[...String(w||'').replace(/[\u064B-\u065F\u0670ـ]/g,'').replace(/ٱ/g,'ا').trim()];
const WDH={rev:['🔍','اكشف حرف','بيحط حرف صح في مكانه',250],kill:['🧹','شيل 6 حروف غلط','بيلوّن في الكيبورد 6 حروف مش في الكلمة',150],more:['➕','محاولة زيادة','بتاخد سطر سابع (مرة واحدة)',300]};
const WDC=['animal','fish','bird','insect','tool','sick','capital','color','body','fruit','veg','food','sweet','drink','juice','country','city','gov','boy','girl','job','object','plant','kitchen','house','school','sport','bakery','spice','wear','popular','breakfast'];
/* الكلمات النادرة (زي «سمسطا») متجيش غير كل فين وفين: أول القايمة هو الأشهر */
/* حزّر فزّر: الكلمات المعروفة بس (أول 70 في كل قاموس). الكلمات النادرة زي «تدرج» و«تاتا» نادرًا جدًا */const WDCOM=70;
/* كل الخانات اللي ليها قاموس بتشارك (حتى اللي في المتجر: آلة موسيقية، عضو، لون، مرض، لاعب...)، الكلمات من 3 لـ6 حروف ومن غير «ال» في أولها */
let WDPOOL=null;
function wdPool(){if(WDPOOL)return WDPOOL;WDPOOL={};for(const c of CATS){if(!c.d||!D[c.d])continue;
  const ok=String(D[c.d]).split('،').map(x=>x.trim()).slice(0,260).map((w,i)=>[w,i,wdLetters(w).length]).filter(([w,,n])=>!/\s/.test(w)&&/^[ء-يً-ٟ]+$/.test(w)&&!/^ال/.test(w)&&n>=3&&n<=6);
  if(ok.filter(x=>x[2]<=5).length>=6)WDPOOL[c.id]=ok}return WDPOOL}
/* الكلمة متتكررش تاني ولو في خانة تانية (تونس في بلد وعاصمة)، والمبارزات بتتسجل هي كمان */
function wdUse(c,w){P.wdu=(P.wdu||[]).concat(c+'|'+wdNorm(w)).slice(-6000)}
function wdPick(duel){const pl=wdPool(),usedW=new Set((P.wdu||[]).map(x=>x.slice(x.indexOf('|')+1)));const cl=duel&&CHC?(Array.isArray(CHC)?CHC:[CHC]).filter(c=>pl[c]):[],pool=cl.length?cl:Object.keys(pl);const rareP=duel?.02:.04;
  /* حوالي 15% من الكلمات 6 حروف، والباقي من 3 لـ5. ومفيش كلمتين 6 حروف ورا بعض (ولا اتنين في نفس المبارزة) */
  const last6=(P.wdl||0)>=6||!!(duel&&WDD&&WDD.had6);let six=!last6&&Math.random()<.17;
  /* كل الخانات بتيجي بالتساوي تقريبًا، واللي اتسألت قريب بتستنى دورها */const fr=FRm(),wU=c=>Math.max(.05,Math.min(1,(fr.n-((fr.C||{})[c]??-1e9))/40));
  for(let t=0;t<400;t++){if(t===200)six=false;const c=freshPick(pool,wU);const okI=(pl[c]||[]).filter(([w,,n])=>(six?n===6:n<=5)&&!usedW.has(wdNorm(w)));
    if(!okI.length)continue;const com=okI.filter(x=>x[1]<WDCOM),rare=okI.filter(x=>x[1]>=WDCOM);
    /* الخانة دي كلماتها المعروفة خلصت: نروح لخانة تانية بدل ما نجيب كلمة غريبة */if(!com.length&&t<300&&Math.random()<.9)continue;
    const src=(com.length&&(Math.random()>=rareP||!rare.length))?com:rare.length?rare:com;const w=rnd(src)[0];useMark(c,null);const ans=wdLetters(w);P.wdl=ans.length;if(duel&&WDD&&ans.length>=6)WDD.had6=1;return{c,w,ans}}
  /* الكلمات خلصت في الخانات دي: قبل كده كنا بنمسح كل التاريخ فالكلمات القديمة ترجع على طول (واسط اتكررت بعد كام يوم).
     دلوقتي بنفتح بس أقدم نص من كلمات الخانات دي، والباقي يفضل محجوز */
  const inP=x=>pool.includes(x.slice(0,x.indexOf('|'))),mine=(P.wdu||[]).filter(inP),drop=new Set(mine.slice(0,Math.ceil(mine.length/2)));
  if(!drop.size){P.wdu=[];}else P.wdu=P.wdu.filter(x=>!drop.has(x));WDRK=(WDRK||0)+1;if(WDRK>3){WDRK=0;P.wdu=[]}const r=wdPick(duel);WDRK=0;return r}
let WDRK=0;
/* «حزّر فزّر» من الرئيسية = اللعب لوحدك دايمًا: لو كان فيه مبارزة أونلاين شغالة بنقفلها ونبلّغ صاحبك، وبنرجّع كلمتك اللي كنت فيها */
function wordle(){if(WD&&WD.duel){clearInterval(WD.ttm);if(WDD&&WDD.online&&!WDD.over)try{gxSend({t:'wdbye'})}catch(e){}WD=WDSOLO;WDSOLO=null;WDD=null}if(!WD||WD.done)wdNew();else wdDraw()}
function wdNew(){if(WD&&WD.duel)clearInterval(WD.ttm);WDD=null;WDSOLO=null;const q=wdPick();WD={c:q.c,w:q.w,ans:q.ans,n:q.ans.length,rows:[],cur:Array(q.ans.length).fill(''),pos:0,max:6,keys:{},done:false,win:false,rev:{},more:false};
  wdUse(q.c,q.w);save();wdDraw(true)}
const wdEq=c=>({'ة':'ه','ى':'ي','ئ':'ي','ؤ':'و','أ':'ا','إ':'ا','آ':'ا'}[c]||c);

/* 🤝 تعادل بالاتفاق: لو الماتش اتعقد ومحدش عارف يحل. أونلاين خصمك لازم يوافق، والكمبيوتر بيوافق لو مش كسبان */
function gxDrawOffer(){if(!GX||GX.win!=null)return;const C=GX.cells,cnt=o=>C.filter(c=>c.o===o).length;
  if(GX.local)return ask('🤝 تنهوا الماتش تعادل؟','الاتنين موافقين؟',()=>{if(GX&&GX.win==null)gxEnd({w:-1,line:null,agreed:true})},'تعادل','نكمّل');
  if(!GX.online){const bot=1-GX.meI;return ask('🤝 تعرض تعادل على الكمبيوتر؟','',()=>{if(!GX||GX.win!=null)return;if(!gxBlocked()&&cnt(bot)>cnt(GX.meI)+1)return toast('🤖 '+GX.players[bot].name+' رفض… شايف إنه كسبان');gxEnd({w:-1,line:null,agreed:true})},'اعرض','لأ')}
  if(GX.dro&&Date.now()-GX.dro<20000)return toast('⏳ مستنيين رد خصمك على التعادل');
  GX.dro=Date.now();gxSend({t:'gxdro',id:GX.id});toast('🤝 بعتنا لخصمك إنك عايز تعادل…')}
