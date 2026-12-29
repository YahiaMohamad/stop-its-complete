function daily(){
  if(P.daily[today()]!=null){show(`<div class="card center"><h2>★ التحدي اليومي</h2><p class="mute" style="margin:4px 0 12px">لعبته النهارده وجبت <b>${P.daily[today()]}</b> نقطة.</p>${cdRing('لحد التحدي الجديد',1)}<button class="btn g w" style="margin-top:14px" data-act="home">الرئيسية</button></div>`,'dailyLocked');return cdTick()}
  const r=mulberry(+today().replace(/-/g,'')),pool=CATS.filter(c=>c.d&&!c.lock).map(c=>c.id),cs=[];
  while(cs.length<6){const c=pool[Math.floor(r()*pool.length)];if(!cs.includes(c))cs.push(c)}
  const easy=LETTERS.filter(l=>!HARD.includes(l)),L=easy[Math.floor(r()*easy.length)];
  G={noWheel:true,mode:'daily',day:today(),players:[{name:P.name,avatar:P.avatar,photo:P.photo,me:true}],cats:cs,time:60,rounds:1,letters:[L],r:-1,ans:[],res:[],ov:[],got:[],turn:0,done:false,meI:0};
  show(`<div class="card center"><h2>التحدي اليومي</h2><p>حرف واحد و6 خانات و60 ثانية. الكل بيلعب نفس التحدي النهارده.</p><div class="chips" style="justify-content:center">${cs.map(c=>`<span class="badge off">${esc(catOf(c).name)}</span>`).join('')}</div><button class="btn w y" style="margin-top:14px" data-act="next">ابدأ</button></div>`,'daily');
}

/* ====== الأونلاين (PeerJS: WebRTC مجاني مفتوح المصدر) ====== */
const NET={tmpCats:[],peer:null,status:'off',err:'',host:false,inLobby:false,conns:[],lobby:[],hostConn:null,dl:null,starting:null,inviting:null};
const PFX='stopic-';
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function ensurePeer(){
  if(NET.peer&&NET.status==='on')return Promise.resolve(NET.peer);
  if(NET.starting)return NET.starting;
  NET.status='wait';netUI();
  NET.starting=(async()=>{
    if(!window.Peer){try{await loadScript('https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js')}catch(e){await loadScript('https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js')}}
    return await new Promise((res,rej)=>{
      const p=new window.Peer(PFX+shortId().toLowerCase(),{debug:0});
      const to=setTimeout(()=>{try{p.destroy()}catch(e){}rej({type:'timeout'})},15000);
      p.on('open',()=>{clearTimeout(to);NET.peer=p;NET.status='on';netUI();res(p)});
      p.on('error',err=>{if(NET.status!=='on'){clearTimeout(to);rej(err)}else onPeerErr(err)});
      p.on('connection',onIncoming);
      p.on('disconnected',()=>{if(NET.status==='on'){NET.status='wait';netUI();setTimeout(()=>{try{p.reconnect()}catch(e){}},1500)}});
    })})().then(p=>{NET.starting=null;NET.retryN=0;return p},e=>{NET.starting=null;NET.status='fail';NET.err=(e&&e.type)||'error';netUI();
    if(P.name&&(NET.retryN||0)<6){const n=NET.retryN=(NET.retryN||0)+1;clearTimeout(NET.rt);NET.rt=setTimeout(()=>{if(NET.status!=='on')ensurePeer().then(socialRetry).catch(()=>{})},[4,8,15,30,60,120][n-1]*1000)}throw e});
  return NET.starting;
}
function netUI(){const e=$('#netst');if(!e)return;const s=NET.status;
  e.innerHTML=s==='on'?`<span class="dot on"></span> متصل · كودك <b dir="ltr">${shortId()}</b>`:s==='wait'?`<span class="dot"></span> جاري الاتصال…`:s==='fail'?`<span class="dot fail"></span> تعذّر الاتصال (${esc(NET.err)}). اتأكد من الإنترنت. <button class="lnk" data-act="retry">حاول تاني</button>`:`<span class="dot"></span> غير متصل`}
function onPeerErr(err){
  if(err.type==='peer-unavailable'){if(NET.inviting){toast('صاحبك مش متصل دلوقتي');queueNote(NET.invF);NET.invF=null;NET.inviting=null}else if(NET.joining){NET.joining=null;toast('مفيش غرفة بالكود ده أو المضيف قفل');online()}}
  else if(err.type==='unavailable-id'){toast('حسابك مفتوح على جهاز تاني')}
}
const netAll=m=>NET.conns.forEach(c=>{try{if(c.open)c.send(m)}catch(e){}});
const netSend=m=>{try{NET.hostConn&&NET.hostConn.open&&NET.hostConn.send(m)}catch(e){}};
function netStop(){const m={t:'stop',r:G.r,name:P.name};NET.host?netAll(m):netSend(m)}
function onIncoming(conn){
  conn.on('open',()=>{const m=conn.metadata||{};
    if(m.kind==='join'){if(NET.host&&NET.inLobby&&!NET.bt&&NET.lobby.length<7)hostBind(conn);else{conn.send({t:'deny',why:'الغرفة مقفولة أو اللعب بدأ'});setTimeout(()=>conn.close(),600)}}
    else if(String(m.kind||'').startsWith('clan_')){onClan(m);setTimeout(()=>{try{conn.close()}catch(e){}},800)}
    else if(m.kind==='freq'||m.kind==='facc'){onSocial(conn,m);setTimeout(()=>{try{conn.close()}catch(e){}},800)}
    else if(m.kind==='ping'){if(P.frLost&&Date.now()-P.frLost<60*864e5&&fidOk(String(m.id||''))&&!P.fr.some(f=>f.id===m.id))addFriendAuto(m.name,String(m.id),m.avatar,'رجع لقائمة أصدقائك ✓');try{conn.send({t:'pong',ph:myPhS(),avatar:P.avatar,frame:curFrame(),busy:!!(G&&G.playing)})}catch(e){}setTimeout(()=>{try{conn.close()}catch(e){}},900)}
    else if(m.kind==='chalnote'){onChalNote(m);setTimeout(()=>{try{conn.close()}catch(e){}},800)}
    else if(m.kind==='invite'){if(G&&G.playing){conn.send({t:'deny',why:P.name+' في مباراة دلوقتي'});return setTimeout(()=>conn.close(),600)}
      /* الاتنين بعتوا تحدي لبعض في نفس الوقت: واحد بس يبقى المضيف (عشان محدش يتحط ضيف غصب عنه) */
      if(NET.inviting&&NET.invF&&NET.invF.f&&fidOk(String(m.id||''))&&NET.invF.f.id===m.id){if(String(P.id)<String(m.id)){try{conn.close()}catch(e){}return}try{NET.inviting.close()}catch(e){}NET.inviting=null;NET.invF=null;toast('⚔ '+str(m.name,18)+' كان بيتحداك في نفس اللحظة، دخلنا غرفته');NET.wantLobby=1;return clientBind(conn)}
      ask(`${str(m.name,18)} بيتحداك! ⚔`,'عايز تدخل غرفته وتلعبوا دلوقتي؟',()=>{/* وافقت على التحدي: أي ماتش قديم أو رسالة نتيجة بتتقفل، وبتدخل الغرفة على طول */NET.wantLobby=1;try{stopTimers()}catch(e){}G=null;document.querySelectorAll('.cover.mres').forEach(c=>c.remove());clientBind(conn);if(NET.linfo&&NET.lobby.length){NET.wantLobby=0;clientLobby()}},'يلا','مش دلوقتي',()=>{conn.send({t:'deny',why:P.name+' مش فاضي دلوقتي'});setTimeout(()=>conn.close(),600)});{const cv=[...document.querySelectorAll('.cover.askc')].pop();if(cv){cv.classList.remove('askc');cv.classList.add('invc')}conn.on('close',()=>{if(cv&&cv.isConnected&&!NET.hostConn){cv.remove();toast('الدعوة اتلغت')}})}}
  });
}
function hostBind(conn){if(!NET.conns.includes(conn))NET.conns.push(conn);conn.on('data',d=>hostMsg(conn,d));conn.on('close',()=>dropClient(conn))}
function dropClient(conn){if(conn&&conn.__gone)return;try{conn.__gone=1}catch(e){}NET.conns=NET.conns.filter(c=>c!==conn);if(typeof CH!=='undefined'&&CH&&CH.par&&CH.par.host)setTimeout(chCheck,150);const gone=NET.lobby.find(p=>p.cid===conn.peer);NET.lobby=NET.lobby.filter(p=>p.cid!==conn.peer);
  if(gone)toast(gone.name+' خرج');if(NET.inLobby){netAll(lobbyMsg());if(SCR==='lobby')lobby()}
  else if(G&&G.mode==='online'){const i=G.players.findIndex(p=>p.cid===conn.peer);if(i>0){G.players[i].left=true;G.got[G.r]&&G.got[G.r].add(i);oppGoneMark(i);leftTell(i,G.players[i].name);checkAll();if(SCR==='review')rdyCheck()}}
  else if(SB&&SB.online&&!SB.ended){const i=SB.players.findIndex(p=>p.cid===conn.peer);if(i>0){SB.players[i].left=1;leftTell(i,SB.players[i].name);if(SCR==='sb'){const e=document.querySelectorAll('.sbtop .opp')[i];if(e)e.classList.add('gone')}}}
  oppGone(conn)}
/* 🚪 الخصم خرج في نص الجيم: منستناش دوره، والجيم اللي بالدور بيخلص لصالحك، وبنعلّم عليه «خرج» */
function oppGone(conn){try{const nm=(conn&&conn.bot&&conn.bot.name)||'خصمك';
  if(WD&&WD.duel&&WDD&&WDD.online&&WDD.host&&!WDD.left&&!NET.conns.some(c=>c.open))wdNet({t:'wdbye'});
  if(GX&&GX.online&&NET.host&&GX.win==null&&!NET.conns.some(c=>c.open)){clearInterval(GX.tm);clearInterval(GX.ptm);GX.players[1-GX.meI].left=1;toast('🚪 خصمك خرج… الماتش ليك');gxEnd({w:GX.meI,line:null})}
 }catch(e){console.error(e)}}
function oppGoneMark(i){try{const b=$('#op'+i);if(b){const o=b.closest('.opp');if(o){o.classList.add('gone');b.textContent='🚪 خرج'}}}catch(e){}}
const lobbyMsg=()=>({t:'lobby',...roomInfo(),players:[{name:P.name,avatar:P.avatar,host:true,id:P.id,ph:myPhS()}].concat(NET.lobby.map(p=>({name:p.name,avatar:p.avatar,id:p.id,ph:p.ph||''}))),cats:resolveCatsPreview(),time:P.set.time,rounds:P.set.rounds});
/* إعدادات الغرفة الحقيقية حسب اللعبة اللي المضيف مختارها: بتتبعت للضيوف وبتتحدث مع أي تغيير */
const CATSM=['classic','uniq'];
function roomInfo(){const s=P.set,m=MODEN[s.omode]?s.omode:'classic',L=[],nm=c=>catOf(c).name;
  if(CATSM.includes(m)||m==='rmix'){L.push(m!=='rmix'&&s.catMode==='manual'?'الخانات: '+s.cats.map(nm).join('، '):'الخانات: عشوائي ('+s.rcount+')');
    if(CATSM.includes(m)&&s.catMode==='manual'&&s.rounds>1)L.push(s.catsR==='first'?'خانات المضيف في الجولة الأولى، والباقي عشوائي':'نفس الخانات في كل الجولات');
    L.push(s.notime?'من غير وقت':s.time==='auto'?'وقت تلقائي':s.time+' ث');L.push(s.rounds+(+s.rounds===1?' جولة':' جولات'))}
  else if(CHM.includes(m)){const l=chcList(m);L.push(l.length?'الخانة: '+l.map(nm).join('، ')+(l.length>1?' (كل جولة واحدة منهم)':''):'الخانة: عشوائي');if(m==='wd'){const r=+s.wdr||3;L.push(l.length||s.wdrR===false?r+(r===1?' جولة':' جولات'):'عدد الجولات عشوائي')}}
  else if(GXK[m]){L.push('صعوبة الأسئلة: '+(DIFF[s.diff]||DIFF.mid)[0]);const T=GXT.includes(s.gxt)?s.gxt:20;L.push(T?T+' ث للإجابة':'من غير وقت')}
  else if(DUG[m]){const r=String(s.duR||'r');L.push(r==='r'?'عدد الجولات عشوائي':r+(r==='1'?' جولة':' جولات'));L.push('صعوبة الأسئلة: '+(DIFF[s.diff]||DIFF.mid)[0])}
  else if(m==='chain')L.push(s.chnt?'من غير وقت':'بالوقت');
  else if(m==='rescue')L.push('14 سؤال · الأسرع يكسب');
  return{mode:m,mname:MODEN[m],info:L}}
const chcList=m=>{const v=(P.set.chc||{})[m],ok=chCats(m);return(Array.isArray(v)?v:v?[v]:[]).filter(c=>ok.includes(c)).slice(0,m==='wd'?8:1)};
/* بنبعت للضيوف الإعدادات الجديدة لما تتغير بس */
function roomPush(){if(!NET.host||!NET.inLobby||!(NET.conns||[]).length)return;const m=lobbyMsg(),k=JSON.stringify(m);if(k===NET.lsent)return;NET.lsent=k;netAll(m)}
var RSOPT=0;/* RSOPT: الاختيارات بس (من غير عنوان اللعبة) لصفحة إعدادات الغرفة */
function roomOptsHTML(){RSOPT=1;try{return roomSetHTML()}finally{RSOPT=0}}
function roomSetHTML(){const s=P.set,m=MODEN[s.omode]?s.omode:'classic',ch=(a,v,t,on)=>`<button class="chip ${on?'on':''}" data-act="rset" data-arg="${a}:${v}">${t}</button>`,info=roomInfo().info.filter(t=>!/في كل الجولات|والباقي عشوائي/.test(t));
  let x='';
  if(CATSM.includes(m)&&s.catMode==='manual'&&s.rounds>1)x+=`<b style="display:block;margin-top:8px">خاناتك:</b><div class="chips" style="margin-top:6px">${ch('catsR','same','📌 نفس خاناتي كل الجولات',s.catsR!=='first')}${ch('catsR','first','🔀 خاناتي في الأولى والباقي عشوائي',s.catsR==='first')}</div>`;
  if(GXK[m])x+=`<b style="display:block;margin-top:8px">صعوبة الأسئلة:</b><div class="chips" style="margin-top:6px">${Object.entries(DIFF).map(([k,v])=>ch('diff',k,v[0],s.diff===k)).join('')}</div><b style="display:block;margin-top:8px">وقت الإجابة:</b><div class="chips" style="margin-top:6px">${GXT.map(t=>ch('gxt',t,t?t+' ث':'من غير وقت',(GXT.includes(s.gxt)?s.gxt:20)===t)).join('')}</div>`;
  if(DUG[m])x+=`<b style="display:block;margin-top:8px">عدد الجولات:</b><div class="chips" style="margin-top:6px">${[['r','🔀 عشوائي'],['1','1'],['2','2'],['3','3'],['5','5']].map(([k,t])=>ch('duR',k,t,String(s.duR||'r')===k)).join('')}</div><b style="display:block;margin-top:8px">صعوبة الأسئلة:</b><div class="chips" style="margin-top:6px">${Object.entries(DIFF).map(([k,v])=>ch('diff',k,v[0],s.diff===k)).join('')}</div>`;
  if(RSOPT)return (x?`<div class="card small">${x.replace(/^<b style="display:block;margin-top:8px">/,'<b style="display:block">')}</div>`:'')+chSetHTML();
  const ed=CATSM.includes(m)||m==='rmix'||m==='oneb'?' <button class="lnk" data-act="setup" data-arg="online">تعديل الخانات والوقت</button>':'';
  return`<div class="card small"><div class="row sp"><b>${MODEN[m]}</b><button class="lnk" data-act="setup" data-arg="online">تغيير اللعبة</button></div>${CHM.includes(m)||GXK[m]||DUG[m]?'':`<p class="mute" style="margin:6px 0 0">${info.map(esc).join(' · ')}${ed}</p>`}${x}</div>${chSetHTML()}`}
const resolveCatsPreview=()=>P.set.catMode==='manual'?P.set.cats.map(c=>catOf(c).name):['عشوائي ('+P.set.rcount+')'];
function hostMsg(conn,d){if(!d||typeof d!=='object')return;if(pzNetMsg(d,conn))return;if(d.t==='leave'){try{dropClient(conn)}catch(e){}try{conn.close()}catch(e){}return}if(d.t==='again'&&MODEN[d.mode]){const m=d.mode;ask('🔁 '+str(d.name,18)+' عايز يلعب '+MODEN[m],'يلا نبدأ على طول؟',()=>frAgain(m),'يلا','لأ');return}if(d.t==='again'){if(G&&G.mode==='online'&&SCR==='final')ask('🔁 '+str(d.name,18)+' عايز يلعب تاني','نرجع الغرفة ونبدأ جولة جديدة بنفس الناس؟',()=>A.lobbyback(),'يلا','لأ');return}if(d.t==='rdy'){if(G&&G.mode==='online'&&+d.r===G.r){NET.rdy=NET.rdy||{};NET.rdy[conn.peer]=G.r;const pl=(G.players||[]).find(p=>p.cid===conn.peer)||{};G.rdyN=G.rdyN||{};G.rdyN[G.r]=(G.rdyN[G.r]?G.rdyN[G.r]+'، ':'')+(pl.name||'صاحبك');if(SCR==='review'&&!rdyCheck())keep(review)}return}if(d.t==='vreq'){if(G&&G.mode==='online')voteStart(+d.r,+d.i,String(d.c||''));return}if(d.t==='vans'){voteAns(+d.me,!!d.yes);return}if(d.t==='chres'){chGot(conn,d);return}if(wdNet(d))return;if(oaNet(d))return;if(gxHostMsg(conn,d))return;if(duHostMsg(conn,d))return;if(sbHostMsg(conn,d))return;
  if(d.t==='hello'){if(!NET.inLobby)return;if(NET.inviting===conn)NET.inviting=null;NET.lobby=NET.lobby.filter(p=>p.cid!==conn.peer);NET.lobby.push({ph:phOk(d.ph)?d.ph:'',photo:phOk(d.ph)?d.ph:'',cats:(Array.isArray(d.cats)?d.cats:[]).filter(x=>typeof x==='string'&&CPACK[x]).slice(0,40),id:fidOk(d.id)&&d.id!==P.id?d.id:'',name:str(d.name,18)||'لاعب',avatar:AVS.includes(d.avatar)||TIER[d.avatar]||/^[rbkmlx]:\d{1,2}$/.test(d.avatar||'')?d.avatar:'🙂',cid:conn.peer});netAll(lobbyMsg());try{conn.send(wordsPack())}catch(e){}if(fidOk(d.id)&&!NET.rm)addFriendAuto(d.name,d.id,d.avatar,'دخل غرفتك وبقيتوا أصحاب 🤝');if(NET.rm){rmMaybeBegin();return}if(SCR==='lobby')lobby();toast(str(d.name,18)+' دخل الغرفة')}
  else if(d.t==='words')mergeWords(d)
  else if(d.t==='deny'){toast(str(d.why,60));NET.inviting=null;dropClient(conn);conn.close()}
  else if(d.t==='ans'&&G&&G.mode==='online'&&d.r===G.r){const i=G.players.findIndex(p=>p.cid===conn.peer);if(i<1||G.res[G.r])return;const a={};G.cats.forEach(c=>a[c]=str(d.a&&d.a[c],40));G.ans[G.r][i]=a;G.got[G.r].add(i);if(SCR==='wait')waitScreen();checkAll()}
  else if(d.t==='prog'&&G&&d.r===G.r){const i=G.players.findIndex(p=>p.cid===conn.peer);if(i>0){const n=Math.max(0,Math.min(99,+d.n||0));netAll({t:'prog',r:G.r,i,n});setProg(i,n)}}
  else if(d.t==='stop'&&G&&d.r===G.r){netAll({t:'stop',r:G.r,name:str(d.name,18)});if(G.playing)endTurn('remote',str(d.name,18))}
}
/* كل البني آدمين اللي لسه موجودين دوسوا «جاهز» (الكمبيوتر مبيدوسش، فميتستناش) */
function rdyCheck(){const h=NET.conns.filter(c=>!c.bot),r=NET.rdy||{};if(!h.length||G.vote||!h.every(c=>r[c.peer]===G.r))return false;nextAct();return true}
function setProg(i,n){if(G&&G.players[i]&&G.players[i].left)return;const e=$('#op'+i);if(e)e.textContent=Math.max(0,Math.min(n|0,G.cats.length))+'/'+G.cats.length}
function checkAll(){if(G&&G.mode==='online'&&NET.host&&!G.res[G.r]&&G.players.every((p,i)=>p.left||G.got[G.r].has(i)))finishOnlineRound()}
function finishOnlineRound(){if(!G||G.mode!=='online'||!NET.host||G.res[G.r])return;G.players.forEach((p,i)=>{if(i)G.got[G.r].add(i)});if(G.playing){endTurn('time');return}if(G.verifying)return;G.verifying=true;clearTimeout(NET.dl);afterRound(()=>{G.verifying=false;if(G.res[G.r])return;score(G.r);sendRes();review()})}
const sendRes=()=>netAll({t:'res',r:G.r,ans:G.ans[G.r],res:G.res[G.r],secret:G.secret&&G.secret[G.r]||null});
function clientBind(conn){if(NET.host){netAll({t:'deny',why:'المضيف قفل الغرفة'});NET.conns=[];NET.inLobby=false}NET.host=false;NET.hostConn=conn;conn.on('data',clientMsg);conn.on('close',()=>{if(NET.hostConn===conn){NET.hostConn=null;toast('الاتصال بالمضيف اتقطع');if(!(G&&G.done))home()}});
  conn.send({t:'hello',ph:myPhS(),name:P.name,avatar:P.avatar,id:P.id,cats:((P.own||{}).cat||[]).slice(0,40)});conn.send(wordsPack());NET.lobby=[];clientLobby()}
function clientMsg(d){if(!d||typeof d!=='object')return;if(pzNetMsg(d))return;if(leftGot(d))return;/* المضيف رجع للغرفة أو بدأ ماتش جديد: رسالة نتيجة الماتش اللي فات تختفي عند الضيف */if(d.t==='lobbyBack'||/start$/.test(String(d.t||'')))document.querySelectorAll('.cover.mres').forEach(c=>c.remove());/* لو الضيف خرج من الغرفة خلاص، ميتسحبش لماتش جديد من اتصال قديم لسه مفتوح */if(!NET.hostConn&&/start$/.test(String(d.t||'')))return;if(oaNet(d))return;if(d.t==='vote'){votePrompt(d);return}if(d.t==='vdone'){toast(d.ok?`🗳 الأغلبية قبلت «${str(d.w,40)}» ✓`:`🗳 الأغلبية رفضت «${str(d.w,40)}»`);return}if(d.t==='chstart'){const L=str(d.L,1);if(!LETTERS.includes(L))return;NET.lobby=(d.players||[]).map(p=>({name:str(p.name,18),avatar:str(p.avatar,8),id:fidOk(p.id)?p.id:''}));addRecent(NET.lobby.filter((p,i)=>i!==(+d.you||1)));CH={chain:0,score:0,lives:3,L,words:[],cat:null,nt:!!d.nt,par:{host:false,meI:+d.you||1}};return chNext('🔗 سباق سلسلة: الأطول يكسب')}
  if(d.t==='chfin'){const meI=d.you!=null?+d.you:(CH&&CH.par&&CH.par.meI)||1;return chShowFin(d.res||[],meI)}
  if(wdNet(d))return;
  if(gxNet(d))return;
  if(duNet(d))return;
  if(sbClientMsg(d))return;
  if(d.t==='words')mergeWords(d);
  else if(d.t==='lobby'){NET.lobby=(d.players||[]).slice(0,8).map(p=>({name:str(p.name,18),avatar:str(p.avatar,8),host:!!p.host,id:fidOk(p.id)?p.id:'',ph:phOk(p.ph)?p.ph:'',photo:phOk(p.ph)?p.ph:''}));const h=NET.lobby.find(p=>p.host);if(h&&NET.joinCode&&!NET.rm&&h.id==='SC-'+NET.joinCode){addFriendAuto(h.name,h.id,h.avatar,'بقى صاحبك 🤝');NET.joinCode=null}NET.linfo=d;/* رسالة الغرفة بتيجي بس والمضيف في الغرفة (يعني مفيش ماتش شغال)، فالضيف لازم يبقى في الغرفة هو كمان */if(true){NET.wantLobby=0;document.querySelectorAll('.cover.mres').forEach(c=>c.remove());clientLobby()}}
  else if(d.t==='deny'){toast(str(d.why,60));NET.joining=null;if(NET.bt){btOff();btScreen()}else online()}
  else if(d.t==='start'){const cs=(d.cats||[]).map(c=>str(c,40)).slice(0,40);
    (d.custom||[]).forEach(c=>{if(!catOf(c.id).d&&!P.customCats.some(x=>x.id===c.id)&&!CATS.some(x=>x.id===c.id))NET.tmpCats.push({id:str(c.id,30),name:str(c.name,24)})});
    G={mode:'online',uniq:!!d.uniq,players:(d.players||[]).map((p,j)=>({name:str(p.name,18),avatar:str(p.avatar,8),id:fidOk(p.id)?p.id:'',photo:j===+d.you?(P.photo||''):(phOk(p.ph)?p.ph:'')})),cats:cs,time:Math.max(10,Math.min(600,+d.time||60)),rounds:Math.max(1,Math.min(9,+d.rounds||1)),letters:(d.letters||[]).map(l=>str(l,1)),rc:Array.isArray(d.rc)?d.rc.slice(0,9).map(a=>(Array.isArray(a)?a:cs).map(c=>str(c,40)).slice(0,40)):null,mix:Array.isArray(d.mix)?d.mix.slice(0,9).map((m,k)=>{const o={};((Array.isArray(d.rc)&&Array.isArray(d.rc[k]))?d.rc[k].map(c=>str(c,40)):cs).forEach(c=>{o[c]=str((m||{})[c],1)||'ا'});return o}):null,r:-1,ans:[],res:[],ov:[],got:[],turn:0,done:false,meI:+d.you||1,nt:!!d.nt};
    G.players[G.meI].me=true;addRecent(G.players.filter((p,i)=>i!==G.meI));nextRound()}
  else if(d.t==='round'&&G&&d.r===G.r+1){G.r=d.r-1;nextRound()}
  else if(d.t==='stop'&&G&&d.r===G.r&&G.playing)endTurn('remote',str(d.name,18))
  else if(d.t==='prog'&&G&&d.r===G.r&&d.i!==G.meI)setProg(+d.i,+d.n);
  else if(d.t==='res'&&G&&d.r>=0&&d.r<G.rounds){if(d.secret&&d.secret.c){G.secret=G.secret||[];G.secret[d.r]={c:str(d.secret.c,30),w:str(d.secret.w,40)}}G.r=d.r;G.ans[d.r]=d.ans;G.res[d.r]=d.res;const wasP=G.playing;if(G.playing){G.playing=false;stopTimers()}if(!wasP&&SCR==='review')keep(review);else review()}
  else if(d.t==='final'&&G)final();
  else if(d.t==='lobbyBack'){finSave();G=null;clientLobby()}
}
function online(){
  show(`<h2 style="margin-bottom:6px">أونلاين</h2><p class="small mute" style="margin-top:0">العب مع صحابك مباشرة من موبايلاتكم في أي مكان.</p>
  <div class="card small" id="netst"></div>
  <div class="banx"><button type="button" class="rmban" data-act="rmpick"><span class="rmbi">${RIVSVG}</span><span><b>منافس عشوائي</b><small>لاعب يواجهك دلوقتي</small></span><span class="rmlive"><i></i>أونلاين</span></button>
  <button type="button" class="rmban btb" data-act="btgo"><span class="rmbi">${BTSVG}</span><span><b>بلوتوث</b><small>صحابك جنبك من غير نت</small></span><span class="btoff">من غير نت</span></button></div>
  <div class="card"><h3 style="margin-bottom:8px">اعمل غرفة</h3><p class="small mute" style="margin-top:0">إنت المضيف: بتختار الخانات والوقت، وأصحابك يدخلوا بكود غرفتك.</p><button class="btn w y" data-act="setup" data-arg="online">إنشاء غرفة</button></div>
  <div class="card"><h3 style="margin-bottom:8px">ادخل غرفة صاحبك</h3><div class="row" style="flex-wrap:nowrap"><input type="text" id="jc" placeholder="كود الغرفة" maxlength="12" dir="ltr" style="flex:1;text-transform:uppercase"><button class="btn b" data-act="join">ادخل</button></div></div>`,'online');
  netUI();ensurePeer().catch(()=>{});
}
async function createRoom(){
  try{await ensurePeer()}catch(e){return toast('مفيش اتصال بالإنترنت، جرّب تاني')}
  if(NET.bt||NET.rm||!NET.host||!NET.inLobby){NET.conns.forEach(c=>{try{c.close()}catch(e){}});NET.conns=[];NET.lobby=[]}btOff();NET.rm=null;
  NET.host=true;NET.inLobby=true;NET.hostConn=null;lobby();
}
/* إعدادات الغرفة للألعاب اللي بخانة واحدة (حزّر فزّر، لوحة وسباق الماراثون): عشوائي كامل، أو تختار الخانة بنفسك (وعدد الجولات في حزّر فزّر) */
var CHC='';const CHM=['wd','one','oneb'];
const chCats=m=>m==='wd'?Object.keys(wdPool()):dictCats();
function chSetHTML(){const m=P.set.omode;if(!CHM.includes(m))return'';const l=chcList(m),ok=l.length>0,nm=l.map(c=>catOf(c).name);
  return`<div class="card small"><b>${m==='wd'?'الخانات':'الخانة'}:</b><div class="chips" style="margin-top:6px"><button class="chip ${ok?'':'on'}" data-act="chcset" data-arg="">🔀 عشوائي كامل</button><button class="chip ${ok?'on':''}" data-act="chcpick">📌 ${ok?(l.length>2?l.length+' خانات':esc(nm.join(' و '))):m==='wd'?'اختار خانات (لحد 8)':'اختار خانة'}</button></div>
   ${m==='wd'?`<b style="display:block;margin-top:8px">الجولات:</b><div class="chips" style="margin-top:6px">${ok?'':`<button class="chip ${P.set.wdrR!==false?'on':''}" data-act="wdrset" data-arg="r">🔀 عشوائي</button>`}${[1,3,5].map(n=>`<button class="chip ${(ok||P.set.wdrR===false)&&(+P.set.wdr||3)===n?'on':''}" data-act="wdrset" data-arg="${n}">${n}</button>`).join('')}</div>`:''}
   <p class="mute" style="margin:6px 0 0">${ok?(l.length>1?'كل جولة هتيجي في خانة عشوائية من دول: '+esc(nm.join('، ')):'كل الجولات هتبقى في خانة «'+esc(nm[0])+'» والحرف/الكلمة عشوائي'):'الخانة'+(m==='wd'?' وعدد الجولات بيتختاروا':' بتتختار')+' عشوائي'}</p></div>`}
function lobby(){if(NET.bt)return btLobby();
  const msg=`تعالى العب معايا Stop! It's Complete 🛑✅\nافتح اللعبة ← أونلاين ← ادخل غرفة، والكود: ${shortId()}`;
  const s=P.set;
  show(`<div class="card center"><div class="small mute">كود الغرفة</div><div class="code">${shortId()}</div><div class="grid2" style="margin-top:10px"><button class="btn g sm" data-act="copyid">نسخ</button><a class="btn k sm" href="${esc(wa(msg))}" target="_blank" rel="noopener">ابعته واتساب</a></div></div>
  <div class="card small" id="netst"></div>
  <div class="card"><h3 style="margin-bottom:8px">اللاعبين (${NET.lobby.length+1}/8)</h3>
   <ul class="lb"><li>${avHTML(P,'s')}<b style="flex:1">${esc(P.name)}</b><span class="badge">المضيف</span></li>${NET.lobby.map(p=>`<li><span class="av s">${avP(p)}</span><b style="flex:1">${esc(p.name)}</b>${p.bt?`<span class="badge">${DIFF[p.bt][0]}</span>`:'<span class="dot on"></span>'}</li>`).join('')}</ul>
   ${thHuman()?'':'<p class="small mute">مستنيين حد يدخل بالكود…</p>'}
   ${P.fr.length?`<h3 style="margin:12px 0 6px">ادعي صاحب</h3><div class="chips">${P.fr.map((f,i)=>`<button class="chip" data-act="invite" data-arg="${i}">⚔ ${esc(f.name)}</button>`).join('')}</div>`:''}</div>
  ${thirdCard()}${roomSetHTML()}
  <div class="grid2"><button class="btn y" data-act="hoststart" ${thHuman()&&!room3Bad()?'':'disabled'}>ابدأ المباراة</button><button class="btn g" data-act="leave">قفل الغرفة</button></div>`,'lobby');
  netUI();roomPush();
}
function hostStart(){/* لعبة جديدة: ننضّف بواقي الماتش اللي فات (نتيجة سلسلة متأخرة، تايمرز) عشان متظهرش فجأة */try{if(CH&&CH.par)CH=null;NET.chres=null}catch(e){}
  if(!NET.lobby.length)return;if(room3Stop()){NET.inLobby=true;return lobby()}
  if(P.set.omode==='chain'){NET.inLobby=false;addRecent(NET.lobby);const pl=NET.chpl=G0players(),L=goodLetter(10),nt=!!P.set.chnt;NET.chres={};NET.conns.forEach(c=>{const i=pl.findIndex(p=>p.cid===c.peer);if(i>0)try{c.send({t:'chstart',L,nt,you:i,players:pl.map(p=>({name:p.name,avatar:p.avatar,id:p.id,ph:p.me?myPhS():(p.ph||'')}))})}catch(e){}});CH={chain:0,score:0,lives:3,L,words:[],cat:null,nt,par:{host:true}};return chNext('🔗 سباق سلسلة: الأطول يكسب')}
  /* قدام لاعب عشوائي: مستوى الأسئلة بيتنوع (أغلبه صعب، وساعات أسطوري أو متوسط أو سهل) بدل ما يبقى دايمًا مستواك المحفوظ */
  {const m=P.set.omode,l=CHM.includes(m)?chcList(m):[];CHC=!NET.rm&&l.length?(m==='wd'?l:l[0]):'';if(m==='wd'&&!NET.rm&&!CHC&&P.set.wdrR!==false){const w0=P.set.wdr;P.set.wdr=rnd([1,3,3,5]);setTimeout(()=>{P.set.wdr=w0;save()},50)}}
  if(NET.rm&&NET.host){const d0=P.set.diff,r=Math.random();P.set.diff=r<.45?'hard':r<.67?'mid':r<.82?'legend':r<.95?'easy':'beg';setTimeout(()=>{P.set.diff=d0;save()},50)}
  if(GXK[P.set.omode]){P.set.gxk=P.set.omode;return gxStart(true)}
  if(DUG[P.set.omode])return duStart(P.set.omode,'online');
  if(P.set.omode==='wd')return wdDuelStart(true);
  if(DUELK.includes(P.set.omode)){NET.inLobby=false;NET.pendSc=rnd(SCN).id;addRecent(NET.lobby);const pl=G0players();NET.conns.forEach(c=>{const i=pl.findIndex(p=>p.cid===c.peer);if(i>0)try{c.send({t:'sbstart',players:pl.map(p=>({name:p.name,avatar:p.avatar,id:p.id,ph:p.me?myPhS():(p.ph||'')})),you:i,total:P.set.omode==='rescue'?14:SBN,kind:P.set.omode,sc:NET.pendSc})}catch(e){}});return sbStart(true)}
  XCAT=new Set((NET.lobby||[]).flatMap(p=>p.cats||[]));let cs;try{cs=P.set.omode==='oneb'?oneBoard(oneCat()):resolveCats()}finally{XCAT=null}const time=resolveTime(cs),rounds=P.set.rounds,mf=P.set.catMode==='manual'&&P.set.catsR==='first'&&['classic','uniq'].includes(P.set.omode||'classic'),rc=(P.set.omode==='rmix'||P.set.omode==='oneb'||mf||(P.set.catMode==='random'&&['classic','uniq'].includes(P.set.omode||'classic')))?(()=>{const a=[cs];for(let k=1;k<rounds;k++){XCAT=new Set((NET.lobby||[]).flatMap(p=>p.cats||[]));try{a.push(P.set.omode==='oneb'||P.set.catMode==='random'||mf?mixCats(a[k-1]):cs.slice())}finally{XCAT=null}}return a})():null,rmx=rc&&(P.set.omode==='rmix'||P.set.omode==='oneb')?rc.map(c=>{const m=mixLetters(c);c.forEach(x=>{try{useMark(x,m[x])}catch(e){}});return m}):null,letters=rmx?rmx.map((m,k)=>m[rc[k][0]]):pickLetters(rounds);
  const players=[{name:P.name,avatar:P.avatar,photo:P.photo,me:true}].concat(NET.lobby.map(p=>({...p})));
  NET.inLobby=false;addRecent(NET.lobby);
  G={mode:'online',uniq:P.set.omode==='uniq',secretOff:P.set.secret!==true,mix:rmx,rc,players,cats:cs,time,rounds,letters,r:-1,ans:[],res:[],ov:[],got:[],turn:0,done:false,meI:0,nt:!!P.set.notime};
  const custom=[...new Set((rc||[cs]).flat())].filter(c=>P.customCats.some(x=>x.id===c)).map(c=>({id:c,name:catOf(c).name}));
  NET.conns.forEach(c=>{const i=players.findIndex(p=>p.cid===c.peer);if(i>0)try{c.send({t:'start',players:players.map((p,j)=>({name:p.name,avatar:p.avatar,id:j?p.id:P.id,ph:j?(p.ph||''):myPhS()})),cats:cs,custom,time,rounds,letters,mix:rmx,rc,you:i,uniq:G.uniq,nt:G.nt})}catch(e){}});
  nextRound();
}
function clientLobby(){
  const L=NET.linfo;
  show(`<div class="card center"><h2>إنت في الغرفة ✓</h2><p class="mute">مستنيين المضيف يبدأ المباراة…</p></div>
  <div class="card"><h3 style="margin-bottom:8px">اللاعبين</h3><ul class="lb">${NET.lobby.map(p=>`<li><span class="av s">${avP(p)}</span><b style="flex:1">${esc(p.name)}</b>${p.host?'<span class="badge">المضيف</span>':''}</li>`).join('')||'<li class="mute">جاري التحميل…</li>'}</ul>
  </div>${L&&L.mname?`<div class="card small"><b style="font-size:1.05em">${esc(L.mname)}</b>${(L.info||[]).length?`<ul class="rinfo">${L.info.slice(0,6).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<p class="mute" style="margin:6px 0 0">المضيف هو اللي بيختار الإعدادات، وأي تغيير بيظهر هنا على طول</p></div>`:L?`<div class="card small"><p class="mute" style="margin:0">الخانات: ${(L.cats||[]).map(esc).join('، ')} · ${L.time==='auto'?'وقت تلقائي':esc(L.time)+' ث'} · ${esc(L.rounds)} جولات</p></div>`:''}
  <button class="btn g w" data-act="leave">خروج</button>`,'clobby');
}
async function joinRoom(code){
  code=String(code||'').trim().toUpperCase().replace(/^SC-/,'');if(code.length<4)return toast('اكتب كود الغرفة');
  if(code===shortId())return toast('ده كودك إنت');
  try{await ensurePeer()}catch(e){return toast('مفيش اتصال بالإنترنت، جرّب تاني')}
  show(`<div class="card center" style="margin-top:20px"><div class="sign spin" style="font-size:80px">…</div><h2>بندخلك الغرفة…</h2></div>`,'joining');
  const c=NET.peer.connect(PFX+code.toLowerCase(),{metadata:{kind:'join'},reliable:true});NET.joining=c;NET.joinCode=code;
  c.on('open',()=>{NET.joining=null;clientBind(c)});
  setTimeout(()=>{if(NET.joining===c){NET.joining=null;try{c.close()}catch(e){}toast('مقدرناش نوصل للغرفة');online()}},12000);
}
async function invite(i){
  const f=P.fr[+i];if(!f)return;
  try{await ensurePeer()}catch(e){return toast('مفيش اتصال، ابعتله تحدي بكود بدل كده')}
  if(NET.rm||!NET.host||!NET.inLobby)await createRoom();
  const c=NET.peer.connect(PFX+f.id.replace('SC-','').toLowerCase(),{metadata:{kind:'invite',name:P.name,id:P.id},reliable:true});NET.inviting=c;
  c.on('open',()=>{hostBind(c);toast('الدعوة وصلت لـ'+f.name+'، مستنيين رده')});
  setTimeout(()=>{if(NET.inviting===c){NET.inviting=null;if(!c.open){toast(f.name+' مش متاح دلوقتي');queueNote(NET.invF);NET.invF=null}}},12000);
}
/* أي ماتش سرعة لسه عنده «أول سؤال جاي» متأجل: لو اتساب كان بيطلع فوق اللعبة الجديدة */
function sbDrop(){if(SB){clearTimeout(SB.tm);SB=null}}
function leave(){finSave();sbDrop();
  if(NET.host){netAll({t:'deny',why:'المضيف قفل الغرفة'});setTimeout(()=>NET.conns.forEach(c=>{try{c.close()}catch(e){}}),300)}else if(NET.hostConn){try{NET.hostConn.close()}catch(e){}}
  clearTimeout(NET.dl);NET.rm=null;if(NET.bt)setTimeout(btOff,700);NET.host=false;NET.inLobby=false;NET.conns=[];NET.lobby=[];NET.hostConn=null;G=null;home();
}

/* ====== الأصدقاء والتحديات ====== */
function openCode(){
  const o=dec($('#cin').value);if(!o)return toast('الكود ده مش صحيح');
  if(o.k==='c'){if(o.id===P.id)return toast('ده تحديك إنت 😄');
    const cats=(o.c||[]).map(c=>str(c,30)).filter(c=>CATS.some(x=>x.id===c)||P.customCats.some(x=>x.id===c));if(!cats.length)return toast('الكود ناقص');
    if(!P.fr.some(f=>f.id===o.id)&&/^SC-[A-Z0-9]{4,8}$/.test(o.id||'')){P.fr.push({name:str(o.n,18),id:o.id});save()}
    const ch={cid:str(o.cid,12),n:str(o.n,18),s:+o.s||0,id:fidOk(o.id)?o.id:''};
    ask(`${ch.n} بيتحداك! ⚔`,`جاب ${ch.s} نقطة في ${(o.L||[]).length} جولات و${cats.length} خانات. هتلعب نفس الحروف والخانات. جاهز؟`,()=>newGame('chal',{cats,time:Math.max(10,Math.min(600,+o.t||60)),rounds:(o.L||[]).length||1,letters:(o.L||[]).map(l=>str(l,1)),chal:ch}),'يلا');
  }else if(o.k==='r'){const e=P.ch.find(c=>c.cid===o.cid);if(!e)return toast('الرد ده مش على تحدي عندك');if(e.theirs!=null)return toast('الرد ده اتسجل قبل كده');
    e.vs=str(o.n,18);e.theirs=+o.s||0;e.o=e.mine>e.theirs?'win':e.mine<e.theirs?'loss':'draw';h2hAdd(o.id,e.o==='win'?'w':e.o==='loss'?'l':'d');
    if(e.o==='win'){P.wins++;P.xp+=40;addCoins(10);bump('chalWins')}else if(e.o==='loss')P.losses++;
    if(!P.fr.some(f=>f.id===o.id)&&/^SC-[A-Z0-9]{4,8}$/.test(o.id||''))P.fr.push({name:e.vs,id:o.id});save();
    checkAch();toast(e.o==='win'?`كسبت ${e.vs}! (${e.mine} ضد ${e.theirs})`:e.o==='loss'?`${e.vs} كسبك (${e.theirs} ضد ${e.mine})`:'تعادل!');friends()}
  else toast('الكود ده مش صحيح');
}

/* ====== الترتيب ====== */
let BTAB='g';
/* لوحة الترتيب كلها حقيقية: الأسبوع (العالم)، الأفضل XP (العالم)، وأصحابي */
const bTabs=()=>`<div class="chips" style="margin-bottom:12px">${[['g','🌍 الأسبوع'],['a','🏆 الأفضل (XP)'],['f','👥 أصحابي']].map(([k,t])=>`<button class="chip ${BTAB===k?'on':''}" data-act="btab" data-arg="${k}">${t}</button>`).join('')}</div>`;
const lbRow=(p,i)=>`<li class="${p.id===P.id?'me':''}" data-act="pinfo" data-arg="${p.id===P.id?'me':esc(p.id||'')}"><span class="n">${i<3?['🥇','🥈','🥉'][i]:i+1}</span><span class="av s">${p.id===P.id?avP(P):phOf(p)||avOk(p.avatar)?avP(p):'🙂'}</span><b style="flex:1">${esc(str(p.name,18))}</b><span class="small mute">م${+p.lv||1}</span><b>${+p.v||0}</b></li>`;
function board(){if(BTAB!=='a'&&BTAB!=='f')BTAB='g';if(BTAB==='g')return worldBoard();if(BTAB==='f')return frBoard();
  const L=WB&&WB.all;show(`<h2 style="margin-bottom:12px">لوحة الترتيب</h2>${bTabs()}
  ${L?`${WB.allMe?`<div class="card wbh"><p style="margin:0">ترتيبك على العالم: <b>${WB.allMe}</b> من ${WB.allN}</p></div>`:''}<div class="card"><ol class="lb">${L.map(lbRow).join('')}</ol></div>`
   :WB&&WB.top?`<div class="card small mute">الترتيب بالـXP الكلي بيتجهز على السيرفر، ولحد ما يخلص ده ترتيب الأسبوع:</div><div class="card"><ol class="lb">${WB.top.map(lbRow).join('')}</ol></div>`
   :BFAIL||(WB&&!WB.top&&!WB.all)?`<div class="card center"><p class="mute">مقدرناش نجيب الترتيب دلوقتي — اتأكد من النت.</p><button class="btn y" data-act="btab" data-arg="a">🔄 جرّب تاني</button></div>`:`<div class="card center mute">⏳ بنجيب الترتيب…</div>`}`,'board');
  if((!WB||Date.now()-WBat>120000)&&!BFAIL){Promise.race([wbFetch(true),new Promise(r=>setTimeout(r,12000))]).then(()=>{if(!WB||(!WB.top&&!WB.all))BFAIL=1;if(SCR==='board'&&BTAB==='a')keep(board)}).catch(()=>{BFAIL=1;if(SCR==='board'&&BTAB==='a')keep(board)})}}
let BFAIL=0;
let FRB={};
function frBoard(){const fr=(P.fr||[]).filter(f=>f&&f.id).slice(0,30);
  const rows=[{id:P.id,name:P.name,avatar:P.avatar,lv:lvl(P.xp).n,v:wkTrack()}].concat(fr.map(f=>{const j=FRB[f.id];return{id:f.id,name:j&&j.name||f.name,avatar:j&&j.avatar||f.avatar||'',lv:j?j.lv:0,v:j?+j.wxp||0:-1}})).sort((a,b)=>b.v-a.v);
  show(`<h2 style="margin-bottom:12px">لوحة الترتيب</h2>${bTabs()}<p class="small mute" style="margin-top:0">XP الأسبوع ده بينك وبين أصحابك.</p>
  ${fr.length?`<div class="card"><ol class="lb">${rows.map((p,i)=>p.v<0?lbRow({...p,v:'…'},i).replace('<b>0</b>','<b>…</b>'):lbRow(p,i)).join('')}</ol></div>`:`<div class="card center mute">لسه معندكش أصحاب. ضيف صاحبك من «أصدقائي».</div>`}`,'board');
  const need=fr.filter(f=>!FRB[f.id]||Date.now()-FRB[f.id].at>300000);if(need.length)Promise.all(need.map(f=>pFetch(f.id).then(j=>{if(j)FRB[f.id]=j}))).then(()=>{if(SCR==='board'&&BTAB==='f')keep(frBoard)})}

/* ====== الحساب ====== */
/* صورة شخصية صغيرة (حوالي 3 كيلو) بتتبعت للاعيبة التانيين عشان يشوفوا صورتك بدل آخر أفاتار */
const phOk=x=>typeof x==='string'&&x.length<16000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x);
function phThumb(src,cb){try{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(im,0,0,64,64);cb(c.toDataURL('image/jpeg',.62))};im.src=src}catch(e){}}
const phSig=x=>x?String(x.length)+':'+String(x).slice(-24):'';function phFix(){try{if(P.photo&&(!P.phs||P.phsOf!==phSig(P.photo)))phThumb(P.photo,t=>{P.phs=t;P.phsOf=phSig(P.photo);save()});if(!P.photo&&P.phs){delete P.phs;delete P.phsOf;save()}}catch(e){}}
setTimeout(phFix,1200);setInterval(phFix,20000);
function loadPhoto(f,done){if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,200,200);P.photo=c.toDataURL('image/jpeg',.82);phThumb(P.photo,t=>{P.phs=t;save()});save();done&&done()};im.src=rd.result};rd.readAsDataURL(f)}
function rareOk(x){if(P.bought.includes(x.e))return true;if(x.price)return false;return(!x.lv||lvl(P.xp).n>=x.lv)&&(!x.ach||P.ach.includes(x.ach))}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='upa')loadPhoto(e.target.files[0],()=>{toast('صورتك اتحطت ✓');drawMe();keep(avatars)})});
function avatars(){shop(SHOPT)}
function avatarsHTML(){
  const L=lvl(P.xp).n,TM={rare:'r',epic:'e',legend:'l',myth:'m',cosmic:'x'};
  const premCard=x=>{const own=rareOk(x),lock=x.lv&&L<x.lv,on=own&&P.avatar===x.e&&!P.photo;return`<button type="button" class="sitem t-${TM[x.tier]||'r'} ${on?'on':''} ${x.leg?'lgx':''}" data-act="rare" data-arg="${x.e}"><span class="stier">${TIERN[x.tier]}</span><div class="spv"><span class="av l t-${x.tier}">${avIn(x.e)}</span></div><b class="sname">${esc(x.n)}</b>${own?`<span class="sbtn ${on?'eq':'use'}">${on?'✓ مستخدم':'استخدم'}</span>`:x.price&&!lock?`<span class="sbtn"><i class="gem"></i>${x.price.toLocaleString('en')}</span>`:`<span class="sbtn eq">🔒 ${x.ach&&!x.price?esc(achName(x.ach)||''):'مستوى '+x.lv}</span>`}</button>`};
  const pick=(list,cls,fs)=>`<div class="avs avd">${list.map(a=>`<button data-act="pickav" data-arg="${a}" class="${!P.photo&&a===P.avatar?'on':''}"><span class="av ${cls||'t-legend'}" style="width:100%;height:100%${fs?';font-size:'+fs:''}">${avIn(a)}</span></button>`).join('')}</div>`;
  return(`<div class="avhero"><div class="avhav">${avHTML(P,'l')}</div><div class="avhtx"><small>${P.photo?'صورتك الشخصية':'الأفاتار الحالي'}</small><b>${esc(P.name||'')}</b><label class="sbtn use" style="cursor:pointer">📷 حط صورتك<input type="file" id="upa" accept="image/*" hidden></label></div></div>
  <div class="slist" style="margin-bottom:16px"><div class="srow dk"><span class="sric">🔒</span><div class="srtx"><b>الأقفاص</b><small>🔑 ${P.keys||0} مفتاح · ${(P.cgot||[]).length}/${CAGE.length} حيوان اتحرر</small></div><button type="button" class="sbtn" data-act="cages">افتح</button></div>
   <div class="srow dk"><span class="sric">💪</span><div class="srtx"><b>كروت القوة</b><small>${Object.keys(CARDS).length} كروت بتتشترى من قسم المساعدات</small></div><button type="button" class="sbtn use" data-act="shopt" data-arg="boost">⚡ روح</button></div></div>
  ${shopSec('👑 أسياد الكارت المجهول',`${(P.cav||[]).length}/${CL.length} · واحد حصري مضمون كل ${CLEVERY} كروت مجهولة، ومبيتباعش`,`<div class="avs avd clset">${CL.map((_,i)=>{const a='c:'+i,own=(P.cav||[]).includes(a);return own?`<button data-act="pickav" data-arg="${a}" class="${!P.photo&&a===P.avatar?'on':''}" title="${esc(clName(i))}"><span class="av t-myth" style="width:100%;height:100%">${avIn(a)}</span></button>`:`<span class="cllock" title="لسه">👑</span>`}).join('')}</div>`)}
  ${(P.mav||[]).length?shopSec(MYSTSVG+' أفاتارات الكارت المجهول القديمة','',pick(P.mav)):''}
  <div class="ssec avrare">${rareCard()}</div>
  ${shopSec('👑 أفاتارات الأساطير','رسومات أصلية حصرية · كل واحدة أجمد وأغلى من اللي قبلها',`<div class="sgrid">${PREM.filter(x=>x.leg).map(premCard).join('')}</div>`)}
  ${shopSec('🌟 أفاتارات مميزة','بعضها بالمستوى أو الإنجازات، والباقي بالعملات',`<div class="sgrid">${PREM.filter(x=>!x.leg).map(x=>{const own=rareOk(x),lock=x.lv&&L<x.lv,on=own&&P.avatar===x.e&&!P.photo;
    return`<button type="button" class="sitem t-${TM[x.tier]||'r'} ${on?'on':''}" data-act="rare" data-arg="${x.e}"><span class="stier">${TIERN[x.tier]}</span><div class="spv"><span class="av l t-${x.tier}">${x.e}</span></div><b class="sname">${esc(x.n)}</b>${own?`<span class="sbtn ${on?'eq':'use'}">${on?'✓ مستخدم':'استخدم'}</span>`:x.price&&!lock?`<span class="sbtn"><i class="gem"></i>${x.price.toLocaleString('en')}</span>`:`<span class="sbtn eq">🔒 ${x.ach&&!x.price?esc(achName(x.ach)||''):'مستوى '+x.lv}</span>`}</button>`}).join('')}</div>`)}
  ${(P.lav||[]).length?shopSec('🛣 أفاتارات المستويات','حصرية',pick(P.lav)):''}
  ${(P.bav||[]).length?shopSec('🎁 أفاتارات الصناديق','حصرية',pick(P.bav)):''}
  ${(P.sav||[]).length?shopSec('🏆 أفاتارات المواسم','حصرية',pick(P.sav,'t-season','28px')):''}
  ${gShopHTML()}
  ${(()=>{const L=seasonPast().slice().reverse();return L.length?shopSec('🏆 أفاتارات مواسم فاتت','موسمها خلص ومحدش هيكسبها تاني من الموسم. اللي كسبته بيبقى معاك، والباقي تقدر تشتريه',`<div class="sgrid">${L.map(([a,n])=>{const own=(P.sav||[]).includes(a),on=P.avatar===a&&!P.photo;return`<button type="button" class="sitem t-m${own?' own':''}" data-act="buysav" data-arg="${a}"><span class="stier">${own?'معاك ✓':'موسم فات'}</span><div class="spv"><span class="av l t-season">${avIn(a)}</span></div><b class="sname">${esc(n)}</b><span class="sbtn">${on?'✓ لابسه':own?'استخدمه':`<i class="gem"></i>${SZBUY.toLocaleString('en')}`}</span></button>`}).join('')}</div>`):''})()}
  ${AVG.map(([g,list])=>shopSec(g,'مجانًا',`<div class="avs avd">${list.map(a=>`<button data-act="pickav" data-arg="${a}" class="${!P.photo&&a===P.avatar?'on':''}">${a}</button>`).join('')}</div>`)).join('')}`);
}
function achs(){
  const groups=[...new Set(ACHS.map(a=>a.grp))],done=P.ach.filter(id=>ACHS.some(a=>a.id===id)).length;
  const rd=(P.achR||[]).filter(id=>ACHS.some(a=>a.id===id)),rsum=rd.reduce((t,id)=>t+(ACHS.find(a=>a.id===id)||{c:0}).c,0);
  show(`<div class="row sp" style="margin-bottom:6px"><h2>الإنجازات</h2><span class="badge k">${done}/${ACHS.length}</span></div><p class="small mute" style="margin-top:0">كل إنجاز بيديك عملات و XP — استلمها بإيدك.</p>${rd.length?`<button type="button" class="btn y achall" data-act="achall">🎁 اجمع هدايا الإنجازات (${rd.length}) · +${rsum} عملة</button>`:''}
  ${groups.map(g=>{const list=ACHS.filter(a=>a.grp===g),v=stat(list[0].st);return`<div class="card"><h3 style="margin-bottom:8px">${list[0].ic} ${g}</h3>${list.map(a=>{const ok=P.ach.includes(a.id),pc=Math.min(100,Math.round(v/a.n*100));return`<div class="ach ${ok?'on':''}"><span class="achic ${ok?'on':''}">${ok?a.ic:'🔒'}</span><div style="flex:1"><b>${esc(a.name)}</b><div class="small mute">${esc(a.desc)}</div>${ok?'':`<div class="bar" style="height:7px;margin-top:4px"><i style="width:${pc}%"></i></div><div class="small mute">${Math.min(v,a.n)}/${a.n}</div>`}</div>${ok&&(P.achR||[]).includes(a.id)?`<button type="button" class="btn sm y achget" data-act="achget" data-arg="${a.id}">🎁 +${a.c}</button>`:`<span class="coin">${ok?'✓':'+'+a.c}</span>`}</div>`}).join('')}</div>`}).join('')}`,'achs');
}

/* ====== الألوان ====== */
