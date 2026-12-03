/* محاكي Firebase (compat) للاختبار: Auth مجهول + Firestore بسيط (set/add/delete/onSnapshot)،
   والداتا محفوظة عند سكريبت الاختبار ومشتركة بين كل اللاعبين عن طريق window.__fbOp */
(function(){
  let user=null;const subs={};let sseq=0;
  const op=o=>window.__fbOp(JSON.stringify(o)).then(r=>{const j=JSON.parse(r);if(j.err){const e=new Error(j.err);e.code=j.err;throw e}return j});
  const uidNow=()=>user&&user.uid;
  class DocRef{constructor(path){this.path=path;this.id=path.split('/').pop()}
    set(data){return op({op:'set',path:this.path,data,uid:uidNow()})}delete(){return op({op:'del',path:this.path,uid:uidNow()})}
    collection(c){return new ColRef(this.path+'/'+c)}}
  class ColRef{constructor(path){this.path=path}doc(id){return new DocRef(this.path+'/'+(id||Math.random().toString(36).slice(2)))}
    add(data){const d=this.doc();return d.set(data).then(()=>d)}
    onSnapshot(cb,err){const sid='s'+(++sseq);subs[sid]={cb,err};op({op:'listen',col:this.path,sid,uid:uidNow()}).catch(e=>err&&err(e));return()=>{delete subs[sid];op({op:'unlisten',sid}).catch(()=>{})}}}
  window.__fbSnap=s=>{const m=JSON.parse(s),sub=subs[m.sid];if(!sub)return;sub.cb({docChanges:()=>m.changes.map(c=>({type:c.type,doc:{id:c.id,data:()=>c.data,ref:new DocRef(c.path)}}))})};
  const auth={get currentUser(){return user},onAuthStateChanged(cb){setTimeout(()=>cb(user),0);return()=>{}},
    signInAnonymously(){user={uid:'u'+Math.random().toString(36).slice(2,10),isAnonymous:true};return Promise.resolve({user})}};
  const db={collection:p=>new ColRef(p),doc:p=>new DocRef(p)};
  window.firebase={apps:[],initializeApp(c){this.apps.push(c);return{}},app(){return{}},auth:()=>auth,firestore:()=>db};window.__fakeFirebase=true;
})();
