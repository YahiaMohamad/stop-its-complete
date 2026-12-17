/* ====== 💰 إشعار «محاولاتك في المليون رجعت» الساعة 12 بالليل ======
   لو لعبت المليون النهارده، أول ما تقفل اللعبة بنجدول إشعار واحد الساعة 12:00 بالليل (بتوقيت موبايلك). */
const MILNID=770012;
const milLN=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
async function milNoteAsk(){try{const LN=milLN();if(!LN||P.milNoteAsked)return;P.milNoteAsked=1;save();await LN.requestPermissions()}catch(e){}}
async function milNoteSched(){try{const LN=milLN();if(!LN||P.set.milNote===false)return;if(!milPlays())return;const p=await LN.checkPermissions();if(p.display!=='granted')return;
  const n=new Date(),at=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,5);
  try{await LN.cancel({notifications:[{id:MILNID}]})}catch(e){}
  await LN.schedule({notifications:[{id:MILNID,title:'💰 مين هيكسب المليون',body:'محاولاتك رجعت! يلا ادخل وجرّب تكسب المليون النهارده',schedule:{at,allowWhileIdle:true}}]})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)milNoteSched()});
{const _m=milStart2;milStart2=function(){milNoteAsk();return _m.apply(this,arguments)}}
