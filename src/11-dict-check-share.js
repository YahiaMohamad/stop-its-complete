const CSYN={sick:['امراض','مرض','اعراض','عرض'],grain:['حبوب','بقوليات','عطاره','مكسرات'],bird:['طيور','طائر','طير'],insect:['حشرات','حشره'],color:['الوان','لون'],egplayer:['لاعب مصري','لاعبين مصريين'],fish:['اسماك','سمك','سي فود','مأكولات بحريه'],club:['نادي','اندية','فريق'],capital:['عاصمه','عواصم'],egplace:['مكان في مصر','اماكن'],instrument:['اله موسيقيه','الات'],body:['عضو','الجسم'],game:['لعبه','العاب'],tool:['اداه','عده','ادوات'],lang:['لغه','لغات'],country:['بلد','دوله','بلاد','دول'],city:['مدينه','مدن'],gov:['محافظه'],animal:['حيوان','حيوانات'],plant:['نبات','نباتات','شجره','زرع'],food:['اكله','اكل','طبخه','وجبه'],boy:['ولد','اسم ولد','اسماء اولاد','راجل'],girl:['بنت','اسم بنت','اسماء بنات'],job:['مهنه','وظيفه','شغلانه'],object:['جماد'],fruit:['فاكهه','فواكه'],veg:['خضار','خضروات','خضره'],sweet:['حلويات','حلوى','حلو'],drink:['مشروب','مشروبات'],juice:['عصير'],cheese:['جبنه','جبن'],spice:['توابل','بهارات'],bakery:['مخبوزات','مخبوز'],breakfast:['فطار','افطار'],carbrand:['عربيه','عربيات','سيارات','ماركه عربيات'],brand:['ماركه','ماركات'],techbrand:['موبايلات','اجهزه'],player:['لاعب','لاعب كوره'],actor:['ممثل'],singer:['مطرب','مغني','مغنيه'],movie:['فيلم','افلام'],series:['مسلسل'],sport:['رياضه'],cartoon:['كرتون','شخصيه كرتونيه'],celeb:['مشهور','شخصيه مشهوره'],invention:['اختراع'],book:['كتاب'],kitchen:['مطبخ','حاجه في المطبخ'],house:['البيت','حاجه في البيت'],school:['المدرسه'],popular:['اكله شعبيه','شعبيه']};
function wordQ(q){const nq=' '+norm(q).replace(/[؟?!.,،«»"]/g,' ').replace(/\s+/g,' ')+' ';
  let L=null;const m=nq.match(/(?:بحرف|بالحرف|حرف)\s+([^\s]+)/)||nq.match(/(?:يبدا|تبدا|بيبدا|بتبدا|اوله|اولها)\s+ب?([^\s]+)/);
  if(m){const t=m[1].replace(/^ال(?=..)/,'');L=LNAME[m[1]]||LNAME[t]||LNAME['ال'+t]||(t.length===1&&LETTERS.includes(t)?t:null)}
  if(!L){const one=nq.match(/\sب?([ا-ي])\s/);if(one&&LETTERS.includes(one[1])&&/(بحرف|حرف|يبدا|تبدا)/.test(nq))L=one[1]}
  if(!L)return null;let best=null,bl=0;
  for(const c of CATS.filter(c=>c.d&&catOn(c))){const names=[norm(c.name)].concat(CSYN[c.id]||[]);for(const n of names){const k=norm(n);if(k.length>=2&&nq.includes(' '+k+' ')||nq.includes(' '+k)&&k.length>=4){if(k.length>bl){bl=k.length;best=c.id}}}}
  return best?{c:best,L}:{c:null,L}}
function helpWords(w){const c=catOf(w.c),g=gnState(),gk=w.c+'|'+w.L;const ws=wordsFor(w.c,w.L);
  if(!ws.length)return{a:`🤷 مفيش إجابة في القاموس لـ«${c.name}» بحرف «${showL(w.L)}». دي من الخانات اللي ممكن تبقى ملهاش إجابة بالحرف ده.`,act:['🧞 جني الحروف','genie']};
  let okq=g.seen.includes(gk);if(!okq&&g.n<gnLim()){g.seen.push(gk);g.n++;okq=true;save()}
  if(!okq)return{a:`🧞 خلصت بحث الجني النهارده (${gnLim()} بحث). تقدر تشتري بحث زيادة من المتجر. بس أقدر أقولك إن فيه ${ws.length} إجابة لـ«${c.name}» بحرف «${showL(w.L)}» 😉 جرّب بكرة.`,act:null};
  const sh=shuffle(ws).slice(0,12);GQ={c:w.c,L:w.L};
  return{a:`🧞 ${c.name} بحرف «${showL(w.L)}» (فيه ${ws.length} إجابة في القاموس):\n${sh.join(' · ')}${ws.length>12?'\n…ومن غيرهم كتير.':''}\n\nفاضلك ${gnLim()-g.n} بحث النهارده.`,act:['🧞 افتح الجني','genie'],words:true}}
function helpAnswer(q){const nq=norm(q),tq=toks(q);
  const wq=wordQ(q);if(wq){if(wq.c)return helpWords(wq);return{a:`عايز كلمات بحرف «${showL(wq.L)}» في أنهي خانة؟ قولّي مثلًا: «حيوان بحرف ${showL(wq.L)}» أو «اسم بنت بحرف ${showL(wq.L)}».`,act:['🧞 جني الحروف','genie']}}
  const on=/(شغل|فعل|افتح|حط|اعمل)/.test(nq),off=/(اقفل|الغي|طفي|شيل|وقف|بطل)/.test(nq);
  if((on||off)&&/(مظلم|دارك|ليلي|اسود|غامق)/.test(nq)){P.pal=off?'auto':'dark';save();applyPal();return{a:off?'رجّعت الألوان للكلاسيك ✓':'شغّلت الألوان الغامقة ✓ تقدر تختار نمط تاني من الألوان.',act:['🎨 الألوان','themes']}}
  if((on||off)&&/(صغيرين|اطفال)/.test(nq)){P.kids=!off;save();applyKids();return{a:P.kids?'شغّلت نظام الصغيرين ✓':'قفلت نظام الصغيرين ✓',act:['⚙️ الإعدادات','settings']}}
  if((on||off)&&/(صعبه|ثذضظ)/.test(nq)){P.set.hard=!off;save();return{a:P.set.hard?'شغّلت الحروف الصعبة ✓':'قفلت الحروف الصعبة ✓',act:null}}
  const sc=KB.map(([ks,a,act])=>{let s=0;for(const k of ks){let nk=norm(k);if(!nk.includes(' ')&&nk.startsWith('ال')&&nk.length>3)nk=nk.slice(2);if(nk.includes(' ')){if(nq.includes(nk))s+=3;continue}for(const t of tq){if(t===nk)s+=3;else if(t.length>=3&&(t.startsWith(nk)||nk.startsWith(t)))s+=2;else if(t.length>=4&&lev(t,nk)<=1)s+=1.5}}return{s,a,act}}).sort((x,y)=>y.s-x.s);
  if(sc[0].s<6)return{a:sc[0].s>=3?sc[0].a:'🤷 مش لاقي إجابة للسؤال ده في معلومات اللعبة. جرّب تسأل بطريقة تانية، أو ابعته للمطور من زرار 💬.',act:sc[0].s>=3?sc[0].act:null,more:true};
  return{a:sc[0].a,act:sc[0].act,also:sc.slice(1,3).filter(x=>x.s>=2&&x.s>=sc[0].s*.6).map(x=>x.a)}}

/* ====== أسئلة مقترحة + المساعد الذكي ====== */
const HSUG=['حيوان بحرف الطاء','إزاي ألعب صفّها؟','إزاي ألعب حزّر فزّر؟','إزاي النقط بتتحسب؟','شغّل الألوان الغامقة','إزاي ألعب مع صاحبي أونلاين؟','إيه هي المهام اليومية؟','إزاي أرجّع تقدمي على موبايل تاني؟','فين الكود السري بتاعي؟','إزاي أجاوب بالصوت؟','إزاي أكبّر الخط؟','الترتيب العالمي بيشتغل إزاي؟','إيه جوايز آخر الأسبوع؟','إيه هو طريق المستويات؟','إزاي أحرر حيوان من القفص؟','ليه رحلة الخريطة مقفولة؟','إيه هي الإجابة النادرة؟','إزاي التصويت على الإجابات؟','إزاي أشارك نتيجتي على واتساب؟','إيه الفرق بين المستويات في الكمبيوتر؟','إزاي ألعب من غير وقت؟','الجني بيعمل إيه؟','إزاي أكسب عملات كتير؟','إيه هي الكلمة السرية؟','إزاي أعمل عشيرة؟','اقترحلي حيوان بحرف الظاء','إيه أصعب مود في اللعبة؟'];
let HSI=0;function hSugg(){const a=[];for(let k=0;k<6;k++)a.push(HSUG[(HSI+k)%HSUG.length]);return a}
/* رد أوسع محلي: بيجمع أقرب كذا معلومة ويكتبها كلام بني آدم، ومايقولش «معنديش» */
function hWide(q){const nq=norm(q),tq=toks(q).filter(t=>t.length>=3);
  const sc=KB.map(([ks,a,act])=>{let s=0;for(const k of ks){const nk=norm(k);for(const t of tq){if(t===nk)s+=3;else if(t.startsWith(nk)||nk.startsWith(t))s+=2;else if(t.length>=4&&lev(t,nk)<=1)s+=1}}return{s,a}}).filter(x=>x.s>=2).sort((x,y)=>y.s-x.s).slice(0,3);
  const md=MODES.map(m=>{let s=0;for(const t of tq)if(norm(m.n).includes(t))s+=3;return{m,s}}).filter(x=>x.s).sort((x,y)=>y.s-x.s)[0];
  const op=['خليني أشرحلك بالراحة 👇','بص يا سيدي، الموضوع ببساطة كده:','تمام، هقولك اللي أعرفه بالتفصيل:'][Math.floor(Math.random()*3)];
  const parts=[];if(md)parts.push(`«${md.m.n}»: `+md.m.rules.slice(0,4).join(' '));sc.forEach(x=>{if(!parts.some(p=>p.includes(x.a.slice(0,30))))parts.push(x.a)});
  if(parts.length)return op+'\n\n'+parts.map(p=>'• '+p).join('\n\n')+'\n\nلو قصدك حاجة تانية، قولّي اسم اللعبة أو الشاشة اللي إنت فيها وأنا أكمّلك.';
  return `سؤالك حلو بس محتاج تفصيلة صغيرة عشان أجاوبك صح 🙂\nقولّي إنت بتسأل عن أنهي حاجة: لعبة معيّنة (زي صفّها أو حزّر فزّر أو المليون)، ولا المتجر والعملات، ولا الأصحاب واللعب أونلاين، ولا الإعدادات؟\nولو عايز كلمات، اكتب مثلًا «حيوان بحرف الميم».`}
const aiCtx=()=>'ملحوظة: لو اللاعب سأل عن كلمات بحرف معين في خانة، قوله يكتب «الخانة بحرف كذا» عشان الجني يدوّر في القاموس. رد زي صاحب بيشرح لصاحبه بالمصري، بالتفصيل في 3-6 جمل. ولو مش متأكد، اشرح أقرب حاجة تعرفها من القواعد دي واسأله سؤال توضيحي، ومتألفش معلومات مش موجودة. متقولش «معنديش إجابة».\n\n'+MODES.map(m=>`# ${m.n}\n- `+m.rules.join('\n- ')).join('\n\n')+'\n\n# أسئلة شائعة\n'+KB.map(k=>'- '+k[1]).join('\n');
async function aiAsk(q){if(!CLOUD_URL)return null;try{const j=await Promise.race([cloudCall({type:'ai',q,name:P.name,id:P.id,ctx:aiCtx().slice(0,14000)}),new Promise(r=>setTimeout(()=>r(null),18000))]);if(j&&j.ok&&j.a&&!/^(🤷\s*)?(معنديش|مش عارف|لا أعرف|لا اعرف|مش متأكد)/.test(String(j.a).trim()))return j.a;return j&&j.err==='limit'?'⚠️ خلصت أسئلتك للمساعد الذكي النهارده، جرّب بكرة.':null}catch(e){return null}}
let HLOG=[];
function help(){show(`<div class="hhero"><div class="hbot"><span>🤖</span><i></i></div><div class="hhx"><h2>المساعد</h2><small><b class="hdot"></b>جاهز · اسأل عن قاعدة، إعداد، كلمات بحرف، أو قوله «شغّل الألوان الغامقة»</small></div></div>
  <div class="hqk">${[['rules','📜','القواعد'],['tutlist','🎬','الشرح'],['genie','🧞','الجني'],['avatars','🛍','المتجر']].map(([a,i,t])=>`<button data-act="${a}"><span>${i}</span>${t}</button>`).join('')}</div>
  <div class="chat hchat" id="chat">${HLOG.length?HLOG.map(m=>m.html).join(''):`<div class="msg bot">أهلًا ${esc(P.name)} 👋 أنا مساعد اللعبة. اسألني بأي طريقة، أو اختار سؤال من تحت.</div>`}</div>
  <div class="hsug">${hSugg().map(x=>`<button class="chip" data-act="hask" data-arg="${x}">${x}</button>`).join('')}<button class="chip hmo" data-act="hmore">🔄 غيرهم</button></div>
  <form id="hf" class="hform"><input type="text" id="hq" placeholder="اكتب سؤالك…" autocomplete="off"><button aria-label="إرسال">➤</button></form>`,'help');
  $('#hf').addEventListener('submit',e=>{e.preventDefault();const q=$('#hq').value.trim();if(q)hAsk(q)});const c=$('#chat');c.scrollTop=c.scrollHeight}
function hAsk(q,forceAI){const r=forceAI?{a:'',more:true}:helpAnswer(q);const actBtn=r.act?`<button class="btn k sm" data-act="hgo" data-arg="${r.act[1]}" style="margin-top:6px">${r.act[0]}</button>`:'';
  if(!forceAI)HLOG.push({html:`<div class="msg me">${esc(q)}</div>`});
  if(r.more&&!CLOUD_URL)r.a=hWide(q);if(r.more&&CLOUD_URL){const id='ai'+Date.now();HLOG.push({id,html:`<div class="msg bot ai" id="${id}"><span class="tdots" aria-label="بيكتب"><i></i><i></i><i></i></span></div>`});HLOG=HLOG.slice(-30);help();
    aiAsk(q).then(a=>{const m=HLOG.find(x=>x.id===id);const txt=a||hWide(q);
      if(m)m.html=`<div class="msg bot ai">${a?'<span class="aitag">🤖 المساعد الذكي</span>':''}${esc(txt).replace(/\n/g,'<br>')}${!a&&actBtn?'<br>'+actBtn:''}</div>`;if(SCR==='help')keep(help)});return}
  HLOG.push({html:`<div class="msg bot">${esc(r.a).replace(/\n/g,'<br>')}${(r.also||[]).map(x=>`<div class="small mute" style="margin-top:6px">وكمان: ${esc(x)}</div>`).join('')}${actBtn?'<br>'+actBtn:''}${CLOUD_URL&&!r.words?`<br><button class="lnk" data-act="haskai" data-arg="${esc(q)}">🤖 عايز رد أوسع من المساعد الذكي؟</button>`:''}</div>`});HLOG=HLOG.slice(-30);help();setTimeout(()=>{const i=$('#hq');if(i)i.focus({preventScroll:true})},50)}

/* ====== السحابة: الملاحظات + قاموس اللاعبين المشترك (Google Sheets عن طريق Apps Script) ====== */
const CLOUD_URL='https://script.google.com/macros/s/AKfycby38iuBVsC4xpjyaZYuJVR_C0ZaF1B-eXteV_3Jp6o-t5Piu9Mb_WE7aosDAiriT3bCcg/exec';// رابط Apps Script بعد النشر (/exec)
const APPVER='1.0';
async function cloudPost(obj){if(!CLOUD_URL)return false;try{await fetch(CLOUD_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(obj)});return true}catch(e){return false}}
async function cloudFlush(){if(!CLOUD_URL)return;
  const fq=(P.fbq||[]).filter(x=>!x.sent);for(const x of fq){if(await cloudPost({type:'feedback',...x,name:P.name,id:P.id,ver:APPVER,ua:navigator.userAgent.slice(0,120)}))x.sent=true}
  const wq=(P.wq||[]).filter(x=>!x.sent).slice(0,80);if(wq.length&&await cloudPost({type:'words',id:P.id,name:P.name,words:wq}))wq.forEach(x=>x.sent=true);
  P.wq=(P.wq||[]).filter(x=>!x.sent).slice(-300);save()}
async function cloudPull(){if(!CLOUD_URL)return;if(P.cloudAt&&Date.now()-P.cloudAt<6*36e5)return;
  try{const r=await fetch(CLOUD_URL+'?words=1');const j=await r.json();const w=j.words||{};let n=0;P.shared={};
    for(const c in w){if(!catOf(c))continue;P.shared[c]=(w[c]||[]).slice(0,3000).map(x=>String(x).slice(0,40));n+=P.shared[c].length}P.cloudAt=Date.now();save();if(n)console.log('shared words',n)}catch(e){}}
/* كل كلمة بتتقبل (اعتراض، بحث، قبول اللاعبين) بتتسجل وتتشارك */
function reportWord(c,word){const k=key(word);if(!k||k.length<2)return;botQ(c,word,'objection');P.wq=P.wq||[];if(!P.wq.some(x=>x.c===c&&x.k===k))P.wq.push({c,k,w:String(word).trim().slice(0,40),how:'objection'});save();try{cloudFlush()}catch(e){}}
function shareWord(c,word,how){const k=key(word);if(!k||k.length<2||CLOSED.has(cbase(c))||!(catOf(c)||{}).d)return;if(how==='objection'||how==='appeal'){P.myObj=P.myObj||[];const d0=(catOf(c)||{}).d;if(!P.myObj.some(x=>x.k===k&&x.d===d0)){P.myObj.push({k,w:String(word).trim(),d:d0,c,t:Date.now()});P.myObj=P.myObj.slice(-60)}}if(how!=='players')botQ(c,word,how);P.learned[c]=P.learned[c]||[];if(!P.learned[c].includes(k))P.learned[c].push(k);
  P.wq=P.wq||[];if(!P.wq.some(x=>x.c===c&&x.k===k))P.wq.push({c,k,w:String(word).trim().slice(0,40),how});save();cloudFlush()}
/* تبادل القاموس مباشرة مع اللاعبين اللي بتلعب معاهم أونلاين */
const wordsPack=()=>{const out={};for(const c in P.learned){const l=P.learned[c].slice(-300);if(l.length)out[c]=l}return{t:'words',learned:out}};
function mergeWords(d){if(!d||typeof d.learned!=='object')return;let n=0;for(const c in d.learned){if(!CATS.some(x=>x.id===c))continue;const arr=Array.isArray(d.learned[c])?d.learned[c].slice(0,300):[];
  P.learned[c]=P.learned[c]||[];arr.forEach(k=>{k=String(k).slice(0,40);if(k.length>=2&&!P.learned[c].includes(k)){P.learned[c].push(k);n++}})}if(n){save();toast(`📚 اتضاف ${n} كلمة جديدة لقاموسك من صحابك`)}}

/* ====== الملاحظات والشكاوى ====== */
function feedback(){const q=P.fbq||[];const d=document.createElement('div');d.className='cover';
  d.innerHTML=`<div class="card"><h3>💬 ملاحظتك للمطور</h3><p class="small mute" style="margin:4px 0 10px">شكوى، اقتراح، مشكلة، أو كلمة اترفضت غلط. بتوصل للمطور على طول.</p>
  <button type="button" class="bugbtn" id="fbbug"><span>🐞</span><div><b>فيه مشكلة في الشاشة دي؟</b><small>ابعت صورتها للمطور في ثانية</small></div><i>‹</i></button>
  <div class="chips" id="fbk">${['اقتراح','شكوى','مشكلة تقنية','كلمة اترفضت غلط','تانية'].map((k,i)=>`<button class="chip ${i?'':'on'}" data-k="${k}">${k}</button>`).join('')}</div>
  <textarea id="fbt" maxlength="800" placeholder="اكتب ملاحظتك هنا…" style="direction:rtl;margin-top:10px;font-size:16px"></textarea>
  <input type="text" id="fbc" maxlength="60" placeholder="رقمك أو إيميلك لو عايز رد (اختياري)" style="margin-top:8px">
  <div class="grid2" style="margin-top:12px"><button class="btn y" id="fbs">إرسال</button><button class="btn g" id="fbx">إلغاء</button></div>
  ${q.length?`<p class="small mute" style="margin:10px 0 0">بعت قبل كده ${q.length} ملاحظة${q.some(x=>!x.sent)?` (${q.filter(x=>!x.sent).length} مستنية تتبعت)`:''}</p>`:''}</div>`;
  document.body.appendChild(d);let kind='اقتراح';
  d.querySelector('#fbk').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;kind=b.dataset.k;d.querySelectorAll('#fbk .chip').forEach(x=>x.classList.toggle('on',x===b))};
  d.querySelector('#fbx').onclick=()=>d.remove();
  d.querySelector('#fbbug').onclick=()=>{d.remove();bugReport()};
  d.querySelector('#fbs').onclick=async()=>{const t=d.querySelector('#fbt').value.trim();if(t.length<3)return toast('اكتب ملاحظتك الأول');
    P.fbq=P.fbq||[];P.fbq.push({kind,text:t,contact:d.querySelector('#fbc').value.trim(),d:new Date().toISOString(),sent:false,scr:SCR});save();d.remove();
    if(CLOUD_URL){await cloudFlush();toast('شكرًا! ملاحظتك اتبعتت ✓')}else toast('شكرًا! ملاحظتك اتحفظت وهتتبعت أول ما الاستلام يتفعّل')};
  setTimeout(()=>d.querySelector('#fbt').focus({preventScroll:true}),60)}

/* ====== الأصدقاء: طلبات، آخر اللاعبين، حذف ====== */
const fidOk=id=>/^SC-[A-Z0-9]{4,8}$/.test(id||'');
function addFriendAuto(name,id,avatar,why){if(!fidOk(id)||id===P.id)return false;const f=P.fr.find(x=>x.id===id);if(f){f.name=str(name,18)||f.name;if(avatar)f.av=str(avatar,8);save();return false}
  P.fr.push({name:str(name,18)||'صاحب',id,av:str(avatar||'',8),since:today()});P.freq=(P.freq||[]).filter(x=>x.id!==id);P.fout=(P.fout||[]).filter(x=>x.id!==id);save();checkAch();if(why)toast(`🤝 ${str(name,18)} ${why}`);return true}
function addRecent(list){P.recent=P.recent||[];list.forEach(p=>{if(!fidOk(p.id)||p.id===P.id)return;P.recent=P.recent.filter(x=>x.id!==p.id);P.recent.unshift({name:str(p.name,18),id:p.id,av:str(p.avatar||'',8),d:today()});const ph=p.photo||p.ph;if(ph&&phOk(ph))phReg(p.id,ph)});P.recent=P.recent.slice(0,10);if(P.fakes)Object.keys(P.fakes).forEach(k=>{if(!P.recent.some(x=>x.id===k))delete P.fakes[k]});save()}
async function sendSocial(id,meta){let ok=false;if(meta.kind!=='clan_stat'&&navigator.onLine&&await fbSend(id,meta))return true;
  try{await ensurePeer();ok=await new Promise(res=>{let done=false;const c=NET.peer.connect(PFX+id.replace('SC-','').toLowerCase(),{metadata:{...meta,name:P.name,id:P.id,avatar:P.avatar},reliable:true});
    c.on('open',()=>{done=true;setTimeout(()=>{try{c.close()}catch(e){}},1500);res(true)});c.on('error',()=>{});setTimeout(()=>{if(!done){try{c.close()}catch(e){}res(false)}},7000)})}catch(e){}
  if(ok)return true;if(meta.kind==='clan_stat')return false;return await mailSend(id,meta)}
/* ====== 🔥 Firebase (Firestore): طلبات الصداقة والرسايل بتوصل لحظيًا حتى لو صاحبك قافل ====== */
const FBCFG={apiKey:'AIzaSyDYzqZcnmf7Ox15ZOxf-p-KHTsZDo58_zw',authDomain:'analytics-10d59.firebaseapp.com',projectId:'analytics-10d59',storageBucket:'analytics-10d59.firebasestorage.app',messagingSenderId:'628266476423',appId:'1:628266476423:web:2ef6fc038326ddfb88a922'};
const FBV='10.12.2';let FB=null,FBP=null;
let FBB=null;function fbBase(){if(FBB)return FBB;FBB=(async()=>{if(!window.firebase||!window.firebase.firestore){const g='https://www.gstatic.com/firebasejs/'+FBV+'/';await loadScript(g+'firebase-app-compat.js');await loadScript(g+'firebase-auth-compat.js');await loadScript(g+'firebase-firestore-compat.js')}
  const fb=window.firebase;if(!(fb.apps&&fb.apps.length))fb.initializeApp(FBCFG);return fb})().catch(e=>{FBB=null;throw e});return FBB}
/* أول ما الموبايل يفتح، فايربيز بياخد وقت يرجّع الدخول المحفوظ (جوجل). لازم نستناه قبل أي حاجة، وإلا بندخل كضيف ونضيّع حساب جوجل */
let FBAR=null;function fbAuthReady(auth){if(FBAR)return FBAR;FBAR=new Promise(res=>{let d=0;const off=auth.onAuthStateChanged(u=>{if(d)return;d=1;try{off()}catch(e){}res(u)});setTimeout(()=>{if(!d){d=1;res(auth.currentUser)}},15000)});return FBAR}
function fbInit(){if(FB)return Promise.resolve(FB);if(FBP)return FBP;if(!P.name||!fidOk(P.id||''))return Promise.reject('noid');
  FBP=(async()=>{const fb=await fbBase();const auth=fb.auth();
    let u=auth.currentUser||await fbAuthReady(auth);u=auth.currentUser||u;if(!u)u=(await auth.signInAnonymously()).user
    const db=fb.firestore();if(!P.fbk||String(P.fbk).length<20){P.fbk=Array.from(crypto.getRandomValues(new Uint8Array(18))).map(b=>b.toString(36).padStart(2,'0')).join('').slice(0,28);save()}
    await db.collection('claims').doc(P.id).set({uid:u.uid,k:P.fbk});
    FB={db,uid:u.uid};fbListen();return FB})().catch(e=>{FBP=null;FB=null;console.warn('[firebase]',e&&e.code||e);throw e});return FBP}
function fbListen(){if(!FB||FB.unsub)return;FB.unsub=FB.db.collection('inbox').doc(P.id).collection('msgs').onSnapshot(s=>{s.docChanges().forEach(ch=>{if(ch.type!=='added')return;const x=ch.doc.data()||{};
    try{const m={...(x.data||{}),kind:x.kind,id:x.from,name:x.name,avatar:x.avatar};if(fidOk(String(m.id||''))){if(m.kind==='freq'||m.kind==='facc')onSocial(null,m);else if(String(m.kind).startsWith('clan_'))onClan(m);else if(m.kind==='chalnote')onChalNote(m);else if(m.kind==='h2h')onH2H(m)}}catch(e){}
    ch.doc.ref.delete().catch(()=>{})})},e=>{console.warn('[firebase listen]',e&&e.code);if(FB)FB.unsub=null})}
async function fbSend(id,meta){try{const f=await Promise.race([fbInit(),new Promise((_,r)=>setTimeout(()=>r('timeout'),9000))]);const data=JSON.parse(JSON.stringify(meta||{}));delete data.name;delete data.id;delete data.avatar;
  await f.db.collection('inbox').doc(id).collection('msgs').add({from:P.id,name:str(P.name,18),avatar:String(P.avatar||''),kind:String(meta.kind||''),data,t:Date.now()});return true}catch(e){return false}}

/* 📬 صندوق الرسائل في السحابة: الطلب بيوصل حتى لو صاحبك قافل اللعبة */
async function mailSend(id,meta){if(!CLOUD_URL||!navigator.onLine)return false;try{const j=await cloudCall({type:'mail',to:id,from:P.id,name:P.name,avatar:P.avatar,kind:meta.kind,data:meta});return !!(j&&j.ok)}catch(e){return false}}
let MBBUSY=0;async function inboxPull(){if(!CLOUD_URL||!P.name||!P.id||MBBUSY||!navigator.onLine)return;MBBUSY=1;try{const j=await cloudCall({type:'inbox',id:P.id,since:P.mbAt||0});
  if(j&&j.ok){(j.msgs||[]).forEach(x=>{try{const m={...(x.data||{}),kind:x.kind,id:x.from,name:x.name,avatar:x.avatar};
    if(m.kind==='freq'||m.kind==='facc')onSocial(null,m);else if(String(m.kind).startsWith('clan_'))onClan(m);else if(m.kind==='chalnote')onChalNote(m);else if(m.kind==='h2h')onH2H(m);else if(m.kind==='refbonus')onRefBonus(m)}catch(e){}
    P.mbAt=Math.max(P.mbAt||0,x.t||0)});save()}}catch(e){}MBBUSY=0}
async function requestFriend(id,name){const up=String(id||'').toUpperCase().replace(/\s/g,''),mm=up.match(/SC-([A-Z0-9]{4,8})(?![A-Z0-9])/)||up.match(/^(?:SC)?([A-Z0-9]{4,8})$/);id=mm?'SC-'+mm[1]:up;if(!fidOk(id))return toast('الكود شكله SC-XXXXXX');if(id===P.id)return toast('ده كودك إنت');
  if(P.fr.some(f=>f.id===id))return toast('ده صاحبك أصلًا');P.fout=P.fout||[];if(!P.fout.some(x=>x.id===id))P.fout.push({id,name:str(name,18)||'',d:today()});save();FTAB='req';friends();toast('⏳ بنبعت الطلب…');
  const ok=await sendSocial(id,{kind:'freq'});const o=P.fout.find(x=>x.id===id);if(o){o.sent=ok;save()}toast(ok?'📨 طلب الصداقة وصل! مستنيين يوافق':'📨 الطلب اتسجل وهيتبعت أول ما يفتح اللعبة');if(SCR==='friends')friends()}
async function socialRetry(){const pend=(P.fout||[]).filter(x=>!x.sent),acc=(P.facq||[]);
  for(const q of (P.squeue||[]).slice()){if(await sendSocial(q.id,q.meta)){P.squeue=P.squeue.filter(x=>x!==q);save()}}
  if(!pend.length&&!acc.length)return;
  for(const o of pend){if(await sendSocial(o.id,{kind:'freq'})){o.sent=true;save()}}
  for(const a of acc.slice()){if(await sendSocial(a.id,{kind:'facc'})){P.facq=P.facq.filter(x=>x.id!==a.id);save()}}}
function onSocial(conn,m){const id=String(m.id||''),name=str(m.name,18);if(!fidOk(id))return;
  if(m.kind==='freq'){if(P.fr.some(f=>f.id===id)){sendSocial(id,{kind:'facc'});return}P.freq=P.freq||[];if(!P.freq.some(x=>x.id===id))P.freq.unshift({id,name,av:str(m.avatar||'',8),d:today()});save();toast(`🤝 طلب صداقة من ${name}`);if(SCR==='friends')friends();else if(SCR==='home')home()}
  if(m.kind==='facc'){addFriendAuto(name,id,m.avatar,'قبل طلب صداقتك ✓');if(SCR==='friends')friends()}}
function acceptReq(id){const r=(P.freq||[]).find(x=>x.id===id);if(!r)return;addFriendAuto(r.name,r.id,r.av,'بقى صاحبك ✓');P.facq=P.facq||[];P.facq.push({id});save();friends();socialRetry()}
let FTAB='list';
function friends(){
  const share=`ضيفني في Stop! It's Complete 🛑✅ كودي: ${P.id}`,rq=(P.freq||[]),out=(P.fout||[]),rc=(P.recent||[]);
  const tabs=[['list','أصدقائي',P.fr.length],['req','الطلبات',rq.length],['recent','لعبت معاهم',rc.length],['add','إضافة',0],['chal','التحديات',0]];
  let body='';
  if(FTAB==='list')body=P.fr.length?`<div class="fgrid">${P.fr.map(friendCard).join('')}</div><p class="small mute">اضغط «تحدي» واختار نوع اللعب، وصاحبك بتوصله دعوة فورًا لو متصل.</p>`:`<div class="card center"><div style="font-size:48px">${FRSVG}</div><p>لسه مفيش أصدقاء.</p><button class="btn y" data-act="ftab" data-arg="add">ضيف صاحب</button></div>`;
  if(FTAB==='req')body=`${rq.length?rq.map(r=>`<div class="fcard"><span class="av l">${r.av?avIn(r.av):'🙂'}</span><div class="fmain"><b>${esc(r.name)}</b><span class="small mute" dir="ltr">${esc(r.id)}</span><span class="small">عايز يبقى صاحبك</span></div><div class="fact"><button class="btn k sm" data-act="facc" data-arg="${esc(r.id)}">✓ قبول</button><button class="btn g sm" data-act="frej" data-arg="${esc(r.id)}">✕ رفض</button></div></div>`).join(''):'<div class="card center mute">مفيش طلبات جديدة</div>'}
   ${out.length?`<h3 class="sec">طلبات إنت بعتها</h3>${out.map(o=>`<div class="fcard sm"><div class="fmain"><b>${esc(o.name||o.id)}</b><span class="small mute">${o.sent?'وصل، مستني يوافق':'هيتبعت أول ما يفتح اللعبة'}</span></div><button class="btn g sm" data-act="fcancel" data-arg="${esc(o.id)}">إلغاء</button></div>`).join('')}`:''}`;
  if(FTAB==='recent')body=rc.length?rc.map(p=>{const fr=P.fr.some(f=>f.id===p.id),pend=out.some(o=>o.id===p.id);return`<div class="fcard"><button type="button" class="av l rcav" data-act="pinfo" data-arg="r:${esc(p.id)}" aria-label="بيانات ${esc(p.name)}">${phOf({id:p.id})?avP({id:p.id,avatar:p.av}):p.av?avIn(p.av):'🙂'}</button><div class="fmain"><button type="button" class="lnk rcnm" data-act="pinfo" data-arg="r:${esc(p.id)}"><b>${esc(p.name)}</b></button><span class="small mute">لعبتوا مع بعض ${esc(p.d)}</span><span class="small">${h2hTxt(p.id)}</span></div><div class="fact">${fr?'<span class="badge k">صاحبك ✓</span>':pend?'<span class="badge off">الطلب اتبعت</span>':`<button class="btn y sm" data-act="freqto" data-arg="${esc(p.id)}|${esc(p.name)}">➕ طلب صداقة</button>`}</div></div>`}).join(''):'<div class="card center mute">لما تلعب أونلاين مع حد هيظهر هنا</div>';
  if(FTAB==='add')body=`<div class="card"><h3 style="margin-bottom:8px">➕ ابعت طلب صداقة</h3><div class="grid2"><input type="text" id="fn" placeholder="اسمه (اختياري)" maxlength="18"><input type="text" id="fi" placeholder="كوده SC-XXXXXX أو الرسالة كلها" maxlength="80" dir="ltr" style="text-transform:uppercase"></div><button class="btn y w" style="margin-top:10px" data-act="addfriend">ابعت الطلب</button>
   <p class="small mute" style="margin:8px 0 0">صاحبك هيوصله الطلب ويوافق عليه. ولو دخلت غرفة أونلاين بكوده، بتبقوا أصحاب على طول.</p></div>`;
  if(FTAB==='chal')body=`<div class="card"><h3 style="margin-bottom:6px">اتحدّى أي حد في أي وقت</h3><p class="small mute" style="margin-top:0">العب وخد كود تبعته على واتساب، وصاحبك يلعب نفس الحروف والخانات وقت ما يفضى.</p><button class="btn k w" data-act="setup" data-arg="chal">اعمل تحدي بكود</button></div>
   <div class="card"><h3 style="margin-bottom:8px">عندك كود تحدي أو رد؟</h3><textarea id="cin" placeholder="الصق هنا الرسالة أو الكود اللي بيبدأ بـ SIC1-"></textarea><button class="btn y w" style="margin-top:10px" data-act="opencode">افتح</button></div>
   ${P.ch.length?`<div class="card"><h3 style="margin-bottom:8px">سجل التحديات</h3><ul class="hist">${P.ch.slice(0,15).map(c=>`<li><span>${esc(c.vs)}<br><span class="small mute">إنت ${c.mine}${c.theirs!=null?' · هو '+c.theirs:''}</span></span><span class="${c.o==='win'?'w':c.o==='loss'?'l':'mute'}">${{win:'فوز',loss:'خسارة',draw:'تعادل',wait:'مستني'}[c.o]}</span></li>`).join('')}</ul></div>`:''}`;
  show(`<div class="fhead"><div class="row" style="flex-wrap:nowrap">${avHTML(P,'l')}<div style="flex:1"><h2>أصدقائي</h2><div class="code" style="font-size:20px">${P.id}</div></div></div>
   <div class="row" style="margin-top:10px"><button class="btn g sm" data-act="copypid">📋 نسخ كودي</button><a class="btn k sm" href="${esc(wa(share))}" target="_blank" rel="noopener">واتساب</a><span class="small" id="netst"></span></div></div>
   ${refCard()}
  <div class="ftabs">${tabs.map(([k,n,c])=>`<button class="ftab ${FTAB===k?'on':''}" data-act="ftab" data-arg="${k}">${n}${c?`<i>${c}</i>`:''}</button>`).join('')}</div>${body}`,'friends');
  netUI();ensurePeer().then(socialRetry).catch(()=>{});setTimeout(refreshPres,150);
}

/* ====== تنويع الحروف ====== */
/* ====== التنويع الذكي: كل حرف وخانة وسؤال (خانة+حرف) ليه «عمر» من آخر مرة اتسأل،
   واللي بقاله فترة أطول أو عمره ما اتسأل فرصته أكبر بكتير (وزن = (العمر+1)^1.5) ====== */
function FRm(){if(!P.frs||typeof P.frs!=='object'||!P.frs.L){P.frs={n:0,L:{},C:{},Q:{}};try{const m=JSON.parse(localStorage.getItem('sic_frs')||'null');if(m&&m.L&&m.Q&&m.n>0)P.frs=m}catch(e){}}return P.frs}
/* اللي عمره ما اتسأل بياخد وزن عادي (زي سؤال اتسأل من 400 سؤال) مش أكبر وزن خالص:
   قبل كده أي خانة جديدة (زي الأمراض) كانت بتكسح وتيجي كل شوية لأن كل حروفها «جديدة» */
function freshW(map,k){const t=map[k];const age=t==null?400:FRm().n-t;return Math.pow(Math.max(0,Math.min(age,3000))+1,1.5)}
const BRANDF=new Set(['brand','carbrand','techbrand','fashbrand','foodbrand']),PLACEF=new Set(['country','capital','city','egplace']);
const famNear=c=>{const f=FRm();return (BRANDF.has(c)&&f.bf!=null&&f.n-f.bf<3)||(PLACEF.has(c)&&f.pf!=null&&f.n-f.pf<2)};
const wL=l=>freshW(FRm().L,l)*(FRm().ll===l?.02:1),wC=c=>freshW(FRm().C,c)*(FRm().lc===cbase(c)?.02:1)*(famNear(c)?0.01:1)*(c==='movie'||c==='book'?.7:1)*(c==='tool'?.45:1),/* الأفلام والكتب صعبين: بيتسألوا أقل بـ30% */wQ=(c,l)=>Math.pow(freshW(FRm().Q,c+'|'+l),2);/* تربيع: السؤال اللي اتسأل قريب فرصته شبه صفر لحد ما الأقدم منه يخلص */
function freshPick(arr,wf){if(!arr||!arr.length)return undefined;const w=arr.map(x=>Math.max(1e-6,wf(x)||0));let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
function freshOrder(arr,wf){const a=arr.slice(),out=[];while(a.length){const x=freshPick(a,wf);out.push(x);a.splice(a.indexOf(x),1)}return out}
/* «اتسأل قريب»: نفس الخانة والحرف، أو خانة شبهها بنفس الحرف في نفس الجيم (ماركة موبايل وماركة تجارية بحرف واحد = نفس الإجابة) */
function qRecent(c,L){c=cbase(c);const f=FRm(),t=f.Q[c+'|'+L];if(t!=null&&f.n-t<2500)return true;try{for(const g of CCLASH){if(!g.includes(c))continue;for(const x of g){if(x===c)continue;const u=f.Q[x+'|'+L];if(u!=null&&f.n-u<30)return true}}}catch(e){}return false}
const noClash=l=>{const o=[];for(const c of l)if(!o.some(x=>catClash(x,c)))o.push(c);return o.length>=6?o:l};
function useMark(c,L){if(c)c=cbase(c);const f=FRm();f.n++;if(c)f.lc=c;if(L)f.ll=L;if(BRANDF.has(c))f.bf=f.n;if(PLACEF.has(c))f.pf=f.n;if(L)f.L[L]=f.n;if(c)f.C[c]=f.n;if(c&&L){f.Q[c+'|'+L]=f.n;const ks=Object.keys(f.Q);if(ks.length>4000)ks.sort((a,b)=>f.Q[a]-f.Q[b]).slice(0,ks.length-3500).forEach(k=>delete f.Q[k])}if(f.n%10===0)try{localStorage.setItem('sic_frs',JSON.stringify(f))}catch(e){}}
/* حروف الجيم العادي: «شنطة» فيها كل الحروف بترتيب عشوائي، وكل جيم بيسحب منها لحد ما تخلص وبعدين تتملي تاني.
   كده كل حرف لازم ييجي مرة قبل ما أي حرف يتكرر (قبل كده حروف زي الميم كانت بتستخدم كتير في الألعاب السريعة فكانت بتتأخر هنا) */
function freshLetters(n,pool){const out=[];if(!Array.isArray(P.lbag))P.lbag=[];
  for(let i=0;i<n;i++){let bag=P.lbag.filter(l=>pool.includes(l)&&!out.includes(l));if(!bag.length){bag=shuffle(pool.filter(l=>!out.includes(l)));if(!bag.length)bag=pool.slice()}const l=bag[0];out.push(l);P.lbag=bag.slice(1).concat(P.lbag.filter(x=>!pool.includes(x)))}
  save();return out}

/* ====== قدرات خاصة جديدة (أغلى) ====== */
Object.assign(CARDS,{shield:['🛡','درع التكرار','إجاباتك المكررة بتتحسب فريدة الجولة دي',100],spy:['🕵️','الجاسوس','يكشفلك إجابة كتبها خصمك (الكمبيوتر)',120],secret:['🤫','همسة السر','يقولك خانة الكلمة السرية وأول حرفين',110],freezeOpp:['🥶','تجميد الخصم','الكمبيوتر يقف 20 ثانية ومش يقدر يضغط Stop',100],rewind:['⏳','آلة الزمن','الوقت يرجع من الأول',130]});
const SPECIAL=['shield','spy','secret','freezeOpp','rewind'];

/* ====== الكلمة السرية ====== */
function pickSecret(r){if(!G||G.secretOff)return;const L=G.letters[r];const cs=shuffle(G.cats.filter(c=>catOf(c).d&&wordsFor(c,G.mix?G.mix[r][c]:L).length>=3));if(!cs.length)return;
  const c=cs[0],LL=G.mix?G.mix[r][c]:L,w0=wordsFor(c,LL),w1=w0.filter(x=>!/\s/.test(x)),w=w1.length>=4?w1:w0;G.secret=G.secret||[];G.secret[r]={c,w:w[Math.floor(Math.random()**1.4*Math.min(w.length,35))]}}
/* «شبت» و«شبت أخضر» نفس الكلمة: لو واحدة كلمة واحدة وهي أول كلمة في التانية تتحسب */
const secTok=s=>String(s||'').trim().split(/\s+/),secretHit=(r,c,a)=>{const s=G.secret&&G.secret[r];if(!s||s.c!==c||!a)return false;if(key(a)===key(s.w))return true;const A=secTok(a),S=secTok(s.w);return(A.length===1||S.length===1)&&key(A[0])===key(S[0])&&key(A[0]).length>=3};
const secretBanner=r=>{const s=G.secret&&G.secret[r];if(!s)return'';const hits=G.players.filter((p,i)=>secretHit(r,s.c,G.ans[r][i]&&G.ans[r][i][s.c])).map(p=>esc(p.name));
  return`<div class="card secretb"><b>🤫 الكلمة السرية في «${esc(catOf(s.c).name)}» كانت: <span class="disp" style="font-size:24px">${esc(s.w)}</span></b><div class="small">${hits.length?'🎉 عرفها: '+hits.join('، ')+' (+50)':'محدش عرفها المرة دي'}</div></div>`};

/* ====== صناديق الفوز ====== */
const BOXR=[['تنين الحروف','#2b0f3a','#7c4dff','tuft','big','muzzle','spots'],['العنقاء','#3a0d0d','#ff7043','point','big','nose','sun'],['الغريفين','#1a237e','#ffca28','tuft','big','bill','white'],['ذئب القمر','#0d1b2a','#90a4ae','point','big','muzzle','white'],['أسد الكريستال','#004d40','#80deea','round','big','muzzle','ring'],['قط النيون','#1a0033','#ff4fd8','point','huge','nose','stripes'],['روبوت الحروف','#212121','#b0bec5','tiny','big','flat','scales'],['يونيكورن الذهب','#3e2723','#ffd54f','long','big','muzzle','fluff']];
BOXR.forEach((_,i)=>{TIER['b:'+i]='legend'});
/* أفاتار حصري: أول 8 كل 10 فوز (لحد 80)، وبعد كده أفاتار أسطوري جديد كل 25 فوز لحد 500 فوز (17 أفاتار ملهمش تكرار). بعد 500: صناديق عملات وكروت */
const boxAvAt=m=>m<=16?(m%2===0?m/2-1:-1):(m>=20&&m%5===0&&8+(m-20)/5<BOXR.length?8+(m-20)/5:-1);
const boxInfo=m=>({coins:40+m*30,xp:20+m*8,cards:1+Math.floor(m/2),special:m%2===0,av:boxAvAt(m),big:m%4===0||m===100});
/* اللي فتح صناديق قبل التعديل وجاله أفاتار متكرر: بياخد الأفاتارات الجديدة اللي من حقه على طول */
function boxAvMig(){if(P.bavm2)return;P.bavm2=1;P.bav=P.bav||[];const add=[];for(let m=1;m<=(P.boxes||0);m++){const a=boxAvAt(m);if(a>=0&&!P.bav.includes('b:'+a)){P.bav.push('b:'+a);add.push(BOXR[a][0])}}if(add.length){save();setTimeout(()=>toast('🎁 خدت أفاتارات جديدة من صناديقك اللي فاتت: '+add.join('، ')),1500)}}
/* صناديق الفوز بتتحسب من الفوز ضد الكمبيوتر أو أونلاين عشوائي بس، مش من اللعب مع صحابك (عشان محدش يتفق مع صاحبه يخسر له ويفتح صناديق).
   P.bw: عداد الفوز ده. أول مرة بيبدأ من عدد مرات الفوز القديمة، عشان محدش يخسر صناديق كانت من حقه. */
const bwInit=()=>{if(P.bw==null)P.bw=P.wins||0;return P.bw};
function boxWin(ok){bwInit();if(ok)P.bw++}
const boxAvail=()=>Math.floor(bwInit()/5)-(P.boxes||0);
function boxes(){boxAvMig();const got=P.boxes||0,next=(got+1)*5;
  show(`<div class="row sp" style="margin-bottom:6px"><h2>🎁 صناديق الفوز</h2><span class="badge k">${bwInit()} فوز</span></div>
  <p class="small mute" style="margin-top:0">صندوق كل 5 انتصارات، وكل صندوق أكبر من اللي قبله. أول 80 فوز فيهم أفاتار حصري كل 10، وبعد كده أفاتار أسطوري جديد كل 25 فوز لحد 500 فوز، وكل 20 فوز جايزة ضخمة.</p>
  ${boxAvail()>0?`<div class="card center boxready"><div class="bigbox">🎁</div><h3>عندك ${boxAvail()} صندوق جاهز!</h3><button class="btn y w" data-act="openbox">افتح الصندوق</button></div>`:`<div class="card center"><div class="bigbox" style="filter:grayscale(.6)">🎁</div><p>فاضلك <b>${next-bwInit()}</b> فوز على الصندوق الجاي</p><p class="small mute" style="margin-top:4px">بيتحسب الفوز على الكمبيوتر أو في الأونلاين العشوائي بس، مش مع صحابك</p><div class="bar"><i style="width:${(bwInit()%5)/5*100}%"></i></div></div>`}
  <div class="card"><h3 style="margin-bottom:8px">الجوايز الجاية</h3>${Array.from({length:8},(_,j)=>{const m=got+1+j,b=boxInfo(m);return`<div class="frow ${j===0&&boxAvail()>0?'ok':''}"><span class="av" style="font-size:26px">${b.av>=0?avIn("b:"+b.av):'🎁'}</span><div style="flex:1"><b>بعد ${m*5} فوز</b><div class="small mute">${b.coins} عملة · ${b.cards} كارت${b.special?' (منهم قدرة خاصة)':''}${b.av>=0?' · أفاتار حصري: '+BOXR[b.av][0]:''}${b.big?' · 💎 جايزة ضخمة':''}</div></div></div>`}).join('')}</div>`,'boxes')}
function openBox(){if(boxAvail()<=0)return;const m=(P.boxes||0)+1,b=boxInfo(m);P.boxes=m;addCoins(b.coins);P.xp+=b.xp;let extra=b.big?300:0;if(extra)addCoins(extra);
  P.cards=P.cards||{};const got=[];for(let i=0;i<b.cards;i++){const pool=i===0&&b.special?SPECIAL:Object.keys(CARDS);const k=rnd(pool);P.cards[k]=(P.cards[k]||0)+1;got.push(CARDS[k][0]+' '+CARDS[k][1])}
  if(b.big){['shield','rewind'].forEach(k=>{P.cards[k]=(P.cards[k]||0)+1;got.push(CARDS[k][0]+' '+CARDS[k][1])})}
  let av='';if(b.av>=0){const id='b:'+b.av;P.bav=P.bav||[];if(!P.bav.includes(id))P.bav.push(id);av=id}save();checkAch();
  const it=[];if(av)it.push({av,t:BOXR[b.av][0],n:'أفاتار '+BOXR[b.av][0]+' (حصري)'});it.push({ic:'🪙',t:'+'+(b.coins+extra),n:(b.coins+extra)+' عملة'},{ic:'⭐',t:'+'+b.xp+' XP',n:b.xp+' XP'});got.forEach(g=>{const [ic,...nm]=g.split(' ');it.push({ic,t:nm.join(' '),n:'كارت '+nm.join(' ')})});
  boxFX({title:'صندوق الفوز رقم '+m,big:b.big||!!av,items:it,
   btns:(av?[['استخدم الأفاتار','y',()=>{P.avatar=av;P.photo='';save();boxes()}]]:[]).concat([['تمام','g',boxes]])})}

/* ====== سجل المواجهات ====== */
function h2hAdd(id,res){if(!fidOk(id))return;P.h2h=P.h2h||{};const h=P.h2h[id]=P.h2h[id]||{w:0,l:0,d:0};h[res]++;save();h2hSync(id,1)}
/* سجل المواجهات بيتسجل على كل موبايل لوحده، فلو ماتش ضاع عند واحد فيهم (فصل/علّق) الرقمين بيختلفوا.
   الحل: كل موبايل بيبعت للتاني سجله، والتاني بياخد الأكبر في كل خانة (مكسبي = خسارتك)، فالاتنين بيبقوا نفس الأرقام */
const H2HS={};
function h2hSync(id,force){if(!fidOk(id)||id===P.id)return;const h=(P.h2h||{})[id];if(!h||!(h.w+h.l+h.d))return;if(!force&&H2HS[id])return;H2HS[id]=1;
  clearTimeout(H2HS['t'+id]);H2HS['t'+id]=setTimeout(()=>{try{fbSend(id,{kind:'h2h',w:h.w|0,l:h.l|0,d:h.d|0})}catch(e){}},force?4000:1500)}
function onH2H(m){const id=m.id;if(!fidOk(id))return;P.h2h=P.h2h||{};const h=P.h2h[id]=P.h2h[id]||{w:0,l:0,d:0},tw=Math.min(9999,+m.w|0),tl=Math.min(9999,+m.l|0),td=Math.min(9999,+m.d|0);
  const nw=Math.max(h.w,tl),nl=Math.max(h.l,tw),nd=Math.max(h.d,td);if(nw!==h.w||nl!==h.l||nd!==h.d){h.w=nw;h.l=nl;h.d=nd;save();try{document.querySelectorAll('[data-h2h="'+id+'"]').forEach(e=>e.textContent=h2hTxt(id))}catch(e){}}
  /* لو عندي أرقام أكبر من اللي وصلتني، أرجّعله سجلي عشان يتظبط عنده هو كمان */
  if(h.w>tl||h.l>tw||h.d>td)h2hSync(id,1)}
const h2hTxt=id=>{h2hSync(id);const h=(P.h2h||{})[id];if(!h||!(h.w+h.l+h.d))return'لسه ملعبتوش مع بعض';return`🏆 كسبته ${h.w} · 💔 كسبك ${h.l}${h.d?' · 🤝 تعادل '+h.d:''}`};

/* ====== معركة السرعة ====== */
let SB=null;
