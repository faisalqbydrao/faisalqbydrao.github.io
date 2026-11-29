// Finish exam button: always reachable in every exam (chapters and Lab Mocks). Display only.
(function(){try{
var _r=window.render;
function ar(){return typeof L!=='undefined'&&L=='ar'}
function add(){
 try{
  if(v!=='quiz'||typeof endv!=='undefined'&&endv)return;
  if(document.getElementById('fqfin'))return;
  var nb=[].slice.call(document.querySelectorAll('#app button')).filter(function(b){return /nextq/.test(b.getAttribute('onclick')||'')})[0];
  if(!nb)return;
  var host=nb.parentNode;
  var b=document.createElement('button');b.id='fqfin';b.className='btn';
  b.style.cssText='width:100%;margin-top:10px;background:#b91c1c;color:#fff';
  b.textContent=ar()?'إنهاء الاختبار وعرض النتيجة':'Finish exam & see score';
  b.onclick=function(){
   var un=D.length-Object.keys(ans).filter(function(k){return ans[k]!==undefined}).length;
   var m=ar()?('سيتم إنهاء الاختبار.'+(un>0?' لديك '+un+' سؤال بدون إجابة.':'')+' هل تريد المتابعة؟'):('Finish the exam now?'+(un>0?' You have '+un+' unanswered question'+(un>1?'s':'')+'.':''));
   if(confirm(m))finish();
  };
  host.parentNode.insertBefore(b,host.nextSibling);
 }catch(e){}
}
window.render=render=function(){var r=_r.apply(this,arguments);setTimeout(add,0);return r};
}catch(e){console.error('fin',e)}})();
