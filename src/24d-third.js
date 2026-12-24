/* ====== 👥 لاعب تالت ======
   1) في غرفة الصحاب (أونلاين وبلوتوث): المضيف يضيف كمبيوتر بمستوى من الخمسة. بيلعب بنفس رسايل الأونلاين (rmBotAgent)، فمفيش حسابات منفصلة ليه.
   2) في المنافس العشوائي: مباراة ثلاثية (R.n===3).
   الألعاب اللي بالدور بين اتنين (BTDUO) حساباتها كلها «أنا والتاني»، فمينفعش يدخلها تالت. */
const M3=Object.keys(MODEN).filter(k=>!BTDUO.includes(k));
const room3Bad=()=>NET.host&&NET.lobby.length>1&&BTDUO.includes(P.set.omode||'classic');
const thBot=()=>(NET.lobby||[]).find(p=>p.bt);
const thHuman=()=>(NET.lobby||[]).some(p=>!p.bt);
const THSPD={beg:1.5,easy:1.25,mid:1.05,hard:.88,legend:.76};
/* قبل البداية: لعبة لاتنين والغرفة فيها تلاتة = حد هيفضل برّه، والكمبيوتر لوحده مش غرفة صحاب */
function room3Stop(){if(NET.rm)return false;if(room3Bad()&&!NET.bt){toast('«'+MODEN[P.set.omode]+'» لاتنين بس. اختار لعبة تنفع لتلاتة');return true}
  if(room3Bad()&&thBot()){toast('اللعبة دي لاتنين بس. شيل الكمبيوتر أو غيّر اللعبة');return true}
  if(NET.lobby.length&&!thHuman()){toast('لازم صاحبك يدخل الأول');return true}return false}
function thirdCard(){if(!NET.host||NET.rm)return'';const b=thBot(),k=MODEN[P.set.omode]?P.set.omode:'classic';
  if(BTDUO.includes(k))return NET.lobby.length>1?`<div class="card small th3"><b style="color:var(--red)">⚠️ ${MODEN[k]} لاتنين بس</b><p class="mute" style="margin:6px 0 10px">إنتوا ${NET.lobby.length+1} في الغرفة، فاختار لعبة تنفعكم كلكم${b?' أو شيل الكمبيوتر':''}.</p><div class="grid2"><button class="btn y sm" data-act="setup" data-arg="online">غيّر اللعبة</button>${b?'<button class="btn g sm" data-act="thirdx">شيل الكمبيوتر</button>':''}</div></div>`:'';
  if(NET.bt&&!b&&NET.lobby.length+1>=btMax())return'';
  return`<div class="card th3"><h3 style="margin-bottom:4px">🤖 كمبيوتر يلعب معاكم</h3><p class="small mute" style="margin:0 0 8px">${b?'مستواه دلوقتي: <b>'+DIFF[b.bt][0]+'</b>. دوس على مستوى تاني تغيّره.':'لاعب زيادة غير صحابك، واختار مستواه:'}</p>
  <div class="chips">${Object.entries(DIFF).map(([d,v])=>`<button class="chip ${b&&b.bt===d?'on':''}" data-act="third" data-arg="${d}">${v[0]}</button>`).join('')}${b?'<button class="chip" data-act="thirdx">✕ شيله</button>':''}</div></div>`}
function thirdOff(){const b=thBot();if(!b)return;const c=NET.conns.find(x=>x.peer===b.cid);if(c){c.__gone=1;try{c.close()}catch(e){}}NET.conns=NET.conns.filter(x=>x!==c);NET.lobby=NET.lobby.filter(p=>p!==b)}
const roomDraw=()=>{if(SCR==='lobby')keep(()=>lobby());netAll(lobbyMsg())};
function thirdAdd(d){if(!DIFF[d]||!NET.host||!NET.inLobby||NET.rm)return;const old=thBot();
  if(!old&&NET.lobby.length+1>=(NET.bt?btMax():8))return toast('الغرفة كاملة');
  const used=[P.name].concat(NET.lobby.map(p=>p.name)).join(' '),nm=old?old.name:(shuffle(BOTN).find(n=>!used.includes(n))||BOTN[0])+' 🤖',av=old?old.avatar:rnd(BOTAV);thirdOff();
  const o={room:1,id:'',cats:[],name:nm,avatar:av,lv:1,acc:DIFF[d][1],err:DIFF[d][2],spd:THSPD[d],stopP:{beg:.1,easy:.2,mid:.35,hard:.5,legend:.6}[d],dk:d,leaveP:0},vc=rmVConn(o);
  hostBind(vc);NET.lobby.push({ph:'',photo:'',cats:[],id:'',name:nm,avatar:av,cid:vc.peer,bt:d});roomDraw()}
/* خروج لاعب في نص ماتش فيه تلاتة: الباقيين لازم يشوفوا إنه خرج */
function leftTell(i,nm){netAll({t:'lft',i,name:nm})}
function leftGot(d){if(!d||d.t!=='lft')return false;const i=+d.i;if(G&&G.mode==='online'&&G.players[i]&&i!==G.meI){G.players[i].left=true;oppGoneMark(i)}else if(SB&&SB.online&&SB.players[i]){SB.players[i].left=1;const e=document.querySelectorAll('.sbtop .opp')[i];if(e)e.classList.add('gone')}toast('🚪 '+str(d.name,18)+' خرج');return true}

/* ---------- المباراة الثلاثية العشوائية ---------- */
const rm3Slot=(R,k)=>R.el&&R.el.querySelector(`[data-s="${k}"]`);
function rm3Put(R,o,k){const x=rm3Slot(R,k);if(!x||x.dataset.got)return;x.dataset.got=1;const s=x.querySelector('.rmslot');s.classList.add('stop');setTimeout(()=>{s.innerHTML=`<div class="rmcard"><span class="av l">${avP(o)}</span></div>`;s.classList.add('got');x.querySelector('.rmon').textContent=o.name;x.querySelector('.rmol').textContent=o.lv?'⭐ مستوى '+o.lv:''},380);
  const b=R.el.querySelector('[data-rmx]');if(b)b.remove();const t=R.el.querySelector('.rmnn');if(t)t.remove();clearInterval(R.ck);
  const all=[0,1].every(q=>rm3Slot(R,q).dataset.got),m=$('#rmmsg');if(m)m.textContent=all?'اكتملت! استعدوا 🔥':'لقينا واحد، فاضل لاعب كمان…';if(all)R.el.classList.add('found');return all}
function rm3Host(R){if(R.g)return;R.found=true;R.g=[];NET.conns.forEach(x=>{try{x.close()}catch(e){}});NET.conns=[];NET.lobby=[];NET.hostConn=null;NET.host=true;NET.inLobby=true;NET.rm={kind:R.kind,n:3,host:true,t:Date.now()}}
function rm3Bot(){let o,k=0;do o=fakeOpp();while(NET.lobby.concat((RMQ&&RMQ.g)||[]).some(p=>p.name===o.name||p.avatar===o.avatar)&&++k<12);rmFakeSave(o);const vc=rmVConn(o);hostBind(vc);setTimeout(()=>{if(vc.open)hostMsg(vc,{t:'hello',name:o.name,avatar:o.avatar,id:o.id,cats:o.cats||[]})},60);return o}
function rm3Add(R,o){R.g.push(o);const full=rm3Put(R,o,R.g.length-1);clearTimeout(R.ft);if(!full){R.ft=setTimeout(()=>{if(RMQ===R&&R.live)rm3Add(R,rm3Bot())},R.real?4500+Math.random()*4000:1200+Math.random()*3200);return}
  if(R.hold)setTimeout(()=>{try{R.hold&&R.hold.destroy()}catch(e){}R.hold=null},1500);
  setTimeout(()=>{if(RMQ!==R||!NET.rm)return;NET.rm.ready=true;rmMaybeBegin();
    /* حد من اللي اتقبلوا موصلش الغرفة: نكمّل بلاعب غيره بدل ما الباقيين يستنوا */
    setTimeout(()=>{const r=NET.rm;if(RMQ===R&&r&&!r.started)while(NET.lobby.length+(R.xt||0)<2){R.xt=(R.xt||0)+1;rm3Bot()}},9000)},1900)}
function rm3Join(R,c,m){if(R.g&&R.g.length>=2||NET.rm&&NET.rm.started){try{c.send({t:'mmno'})}catch(e){}return setTimeout(()=>{try{c.close()}catch(e){}},400)}
  rm3Host(R);R.real=1;try{c.send({t:'mmok',code:shortId(),...rmMe()})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},1500);
  rm3Add(R,{name:str(m.name,18)||'لاعب',avatar:avOk(m.avatar)?m.avatar:'🙂',lv:Math.max(1,Math.min(100,+m.lv||1))})}
/* عند الضيف: التالت بيظهر أول ما المضيف يضمّه للغرفة */
function rm3Peek(R){if(R.n!==3||!R.jn||!R.el||!R.el.isConnected||!NET.lobby||NET.lobby.length<3)return;const o=NET.lobby.find(p=>!p.host&&p.id!==P.id);if(o)rm3Put(R,o,1)}
Object.assign(A,{third:d=>thirdAdd(d),thirdx:()=>{thirdOff();roomDraw()},rm3:k=>rmOpen(k||'any',3),
  locbot:d=>{syncLoc();P.set.locBot=DIFF[d]?d:'';save();keep(()=>setup(MODE))}});
