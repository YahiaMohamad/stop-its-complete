/* محاكي PeerJS للاختبار: نفس واجهة PeerJS بالظبط، بس الرسايل بتعدّي عن طريق سكريبت الاختبار (window.__fpSend / window.__fpRecv)
   بدل WebRTC. ده بيخلينا نشغّل لاعبين حقيقيين (صفحتين منفصلتين) ونختبر كل منطق الأونلاين في اللعبة. */
(function(){
  const EV=()=>{const h={};return{on(t,f){(h[t]=h[t]||[]).push(f);return this},off(t,f){h[t]=(h[t]||[]).filter(x=>x!==f)},emit(t,...a){(h[t]||[]).slice().forEach(f=>{try{f(...a)}catch(e){console.error('[fakepeer handler]',e)}})}}};
  const peers={},conns={};let seq=0;
  const send=m=>{try{window.__fpSend(JSON.stringify(m))}catch(e){}};
  class Conn{constructor(peer,remote,cid,metadata){Object.assign(this,EV());this.provider=peer;this.peer=remote;this.cid=cid;this.metadata=metadata||{};this.open=false;this.reliable=true;conns[cid]=this}
    send(data){if(!this.open)return;send({t:'data',cid:this.cid,to:this.peer,from:this.provider.id,data:JSON.parse(JSON.stringify(data))})}
    close(){if(this._closed)return;this._closed=true;const was=this.open;this.open=false;send({t:'close',cid:this.cid,to:this.peer});delete conns[this.cid];if(was)setTimeout(()=>this.emit('close'),0)}}
  class Peer{constructor(id){Object.assign(this,EV());this.id=id;this.open=false;this.destroyed=false;this.disconnected=false;peers[id]=this;
      send({t:'reg',id});setTimeout(()=>{if(this.destroyed)return;if(this._taken){this.emit('error',{type:'unavailable-id',message:'ID taken'});return}this.open=true;this.emit('open',id)},60)}
    connect(remote,opt){const cid=this.id+'#'+(++seq)+'#'+Date.now();const c=new Conn(this,remote,cid,(opt||{}).metadata);c._pending=setTimeout(()=>{if(!c.open){delete conns[cid];this.emit('error',{type:'peer-unavailable',message:'Could not connect to peer '+remote})}},1500);
      send({t:'conn',cid,from:this.id,to:remote,metadata:c.metadata});return c}
    reconnect(){this.disconnected=false}destroy(){this.destroyed=true;this.open=false;delete peers[this.id];send({t:'unreg',id:this.id});Object.values(conns).forEach(c=>{if(c.provider===this)c.close()})}
    disconnect(){this.disconnected=true}}
  window.__fpRecv=s=>{const m=JSON.parse(s);
    if(m.t==='reg'){if(peers[m.id]){send({t:'taken',id:m.id})}return}
    if(m.t==='taken'){const p=peers[m.id];if(p&&!p.open)p._taken=true;return}
    if(m.t==='conn'){const p=peers[m.to];if(!p||!p.open||p.destroyed)return;const c=new Conn(p,m.from,m.cid,m.metadata);p.emit('connection',c);send({t:'ack',cid:m.cid,to:m.from});setTimeout(()=>{c.open=true;c.emit('open')},20);return}
    if(m.t==='ack'){const c=conns[m.cid];if(!c)return;clearTimeout(c._pending);c.open=true;setTimeout(()=>c.emit('open'),20);return}
    if(m.t==='data'){const c=conns[m.cid];if(c&&c.open&&c.provider.id===m.to)c.emit('data',m.data);return}
    if(m.t==='close'){const c=conns[m.cid];if(!c)return;const was=c.open;c.open=false;c._closed=true;delete conns[m.cid];if(was)c.emit('close');return}};
  window.Peer=Peer;window.__fakePeer=true;window.__fpPeers=peers;window.__fpConns=conns;
})();
