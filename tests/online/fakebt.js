/* محاكي البلوتوث للاختبار: نفس واجهة البلجن StopBT بالظبط، والرسايل بتعدّي بين الصفحات عن طريق سكريبت الاختبار. */
(function(){
  const L={};const on=(t,f)=>{(L[t]=L[t]||[]).push(f);return Promise.resolve({remove(){}})};const emit=(t,x)=>(L[t]||[]).forEach(f=>{try{f(x)}catch(e){console.error('[fakebt]',e)}});
  const me='AA:'+Math.random().toString(16).slice(2,10).toUpperCase();let hosting=false,seq=0;const links={};/* id -> {cid,to} */const byCid={};
  const name=()=>{try{return 'موبايل '+(JSON.parse(localStorage.getItem('stop_its_complete_v2')).name||'')}catch(e){return 'موبايل'}};
  const out=m=>{try{window.__fpSend(JSON.stringify(Object.assign({bt:1,from:me},m)))}catch(e){}};
  const orig=window.__fpRecv;window.__fpRecv=s=>{const m=JSON.parse(s);if(!m.bt)return orig&&orig(s);if(m.to&&m.to!==me)return;
    if(m.t==='scanq'&&hosting)out({t:'adv',to:m.from,name:name()});
    else if(m.t==='adv')emit('btFound',{addr:m.from,name:m.name,paired:false,host:true});
    else if(m.t==='conn'){if(!hosting)return out({t:'nack',to:m.from,cid:m.cid});const id='b'+(++seq);links[id]={cid:m.cid,to:m.from};byCid[m.cid]=id;out({t:'ack',to:m.from,cid:m.cid});emit('btConn',{id,name:m.name})}
    else if(m.t==='ack'||m.t==='nack'){const w=pend[m.cid];if(w){delete pend[m.cid];w(m.t==='ack')}}
    else if(m.t==='data'){const id=byCid[m.cid];if(id&&links[id])emit('btData',{id,data:m.data})}
    else if(m.t==='close'){const id=byCid[m.cid];if(id&&links[id]){delete links[id];delete byCid[m.cid];emit('btClose',{id})}}};
  const pend={};
  window.__fakeBT={addListener:on,
    state:async()=>({supported:true,enabled:true,name:name(),perm:true}),perms:async()=>({ok:true}),enable:async()=>({ok:true}),discoverable:async()=>({ok:true}),
    host:async()=>{hosting=true;return{name:name()}},stopHost:async()=>{hosting=false},
    scan:async()=>{out({t:'scanq'});setTimeout(()=>emit('btScanEnd',{}),1500);return{paired:[],ok:true}},stopScan:async()=>{},
    connect:({addr})=>new Promise((res,rej)=>{const cid=me+'#'+(++seq);pend[cid]=ok=>{if(!ok)return rej(new Error('no'));const id='b'+(++seq);links[id]={cid,to:addr};byCid[cid]=id;res({id,name:'موبايل'})};out({t:'conn',to:addr,cid,name:name()});setTimeout(()=>{if(pend[cid]){delete pend[cid];rej(new Error('timeout'))}},3000)}),
    send:async({id,data})=>{const l=links[id];if(!l)throw new Error('gone');out({t:'data',to:l.to,cid:l.cid,data})},
    close:async({id})=>{const l=links[id];if(!l)return;delete links[id];delete byCid[l.cid];out({t:'close',to:l.to,cid:l.cid})},
    closeAll:async()=>{hosting=false;Object.keys(links).forEach(id=>window.__fakeBT.close({id}))}};
})();
