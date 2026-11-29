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
function summ(){
 try{
  if(v!=='res'||document.getElementById('fqsum'))return;
  var app=document.getElementById('app');if(!app)return;
  var el=[].slice.call(app.querySelectorAll('*')).filter(function(e){return e.children.length==0&&/^\s*\d+\s*\/\s*\d+\s*$/.test(e.textContent)})[0];
  if(!el)return;
  var m=el.textContent.match(/(\d+)\s*\/\s*(\d+)/),X=+m[1],N=+m[2],a=0;
  for(var i=0;i<D.length;i++)if(ans[i]!==undefined)a++;
  var Y=Math.max(0,a-X),Z=Math.max(0,N-a);
  var p=document.createElement('p');p.id='fqsum';p.style.cssText='font-size:1.05rem;font-weight:600;margin:8px 0 14px;line-height:1.7';
  p.innerHTML=ar()?('أجبت <span style="color:#15803d">'+X+' صح</span>، <span style="color:#b91c1c">'+Y+' غلط</span>، '+Z+' بدون إجابة.<br>درجتك: '+X+' / '+N):('You answered <span style="color:#15803d">'+X+' correct</span>, <span style="color:#b91c1c">'+Y+' wrong</span>, '+Z+' unanswered.<br>Your score: '+X+' / '+N);
  el.parentNode.insertBefore(p,el.nextSibling);
 }catch(e){}
}
function boot(){var a=document.getElementById('app');if(!a){setTimeout(boot,300);return}
 new MutationObserver(function(){if(!document.getElementById('fqfin'))add();summ()}).observe(a,{childList:true,subtree:true});add();summ()}
boot();
// Phone: keep the floating Admin/Logout bar from covering the page bottom
try{var ps=document.createElement('style');ps.textContent='body:has(#fqb){padding-bottom:72px}';document.head.appendChild(ps)}catch(e){}
// Owner/admin progress never counts: clear any local progress whenever the owner leaves a quiz
try{var _ro=window.render;if(typeof _ro==='function'){window.render=render=function(){try{if(window.__fqrole==='owner'&&v!=='quiz'){var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('fq_prog_v1_')===0)ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)})}}catch(e){}return _ro.apply(this,arguments)}}}catch(e){}
}catch(e){console.error('fin',e)}})();
