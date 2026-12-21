/* ===== 🔗 الكلمات اللي اتكتبت لازقة في بعض =====
   «رانجروفر» = «رينج روفر»، «لاندكروزر» = «لاند كروزر». لو الكلمة اترفضت ومفيهاش مسافة، بنجرّب نحط مسافة في كل مكان
   ولو أي تقسيمة طلعت صح بنقبلها. ده بيحصل بس بعد الرفض، فمش بيبطّأ الإجابات العادية. */
{const _val=validate;validate=function(cid,ans,L){const r=_val.apply(this,arguments);try{
  const w=String(ans||'').trim();if(!r||r.s!=='no'||/\s/.test(w)||[...w].length<6)return r;const ch=[...w];
  for(let i=2;i<=ch.length-2;i++){const r2=_val.call(this,cid,ch.slice(0,i).join('')+' '+ch.slice(i).join(''),L);if(r2&&r2.s==='ok')return Object.assign({},r2,{note:r2.note||('صُححت إلى «'+(r2.canon||'')+'»')})}}catch(e){}return r}}
