// Finish exam button: always reachable in every exam (chapters and Lab Mocks). Display only.
// Two-tap confirm inside the page (no native dialog, which can freeze some browsers).
(function(){try{
function ar(){return typeof L!=='undefined'&&L=='ar'}
var armed=0,tmr=null;
function label(b,un){
 if(!armed)b.textContent=ar()?'إنهاء الاختبار وعرض النتيجة':'Finish exam & see score';
 else b.textContent=(ar()?'اضغط مرة أخرى للتأكيد':'Tap again to confirm')+(un>0?' · '+un+(ar()?' بدون إجابة':' unanswered'):'');
}
function left(){var n=0;for(var i=0;i<D.length;i++)if(ans[i]===undefined)n++;return n}
function add(){
 try{
  if(v!=='quiz'||(typeof endv!=='undefined'&&endv)){armed=0;return}
  if(document.getElementById('fqfin'))return;
  var nb=[].slice.call(document.querySelectorAll('#app button')).filter(function(b){return /nextq/.test(b.getAttribute('onclick')||'')})[0];
  if(!nb)return;
  var host=nb.parentNode;
  var b=document.createElement('button');b.id='fqfin';b.className='btn';
  b.style.cssText='width:100%;margin-top:10px;background:#b91c1c;color:#fff';
  label(b,0);
  b.onclick=function(){
   if(!armed){armed=1;label(b,left());clearTimeout(tmr);tmr=setTimeout(function(){armed=0;var x=document.getElementById('fqfin');if(x)label(x,0)},6000);return}
   armed=0;clearTimeout(tmr);window.finish();
  };
  host.parentNode.insertBefore(b,host.nextSibling);
 }catch(e){}
}
function boot(){var a=document.getElementById('app');if(!a){setTimeout(boot,300);return}
 new MutationObserver(function(){if(!document.getElementById('fqfin'))add()}).observe(a,{childList:true,subtree:true});add()}
boot();
}catch(e){console.error('fin',e)}})();
