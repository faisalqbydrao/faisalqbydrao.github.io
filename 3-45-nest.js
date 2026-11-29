// Nested lists on the home page: year > block > subject > question set,
// everything collapsed by default. The block groups (details.g.bk) already exist;
// this fills each one with an "All questions" card plus one collapsible per subject
// (BANK 'F|Anatomy' style keys). Read-only: no answers, order or progress are touched.
// It waits for the page engine, so it works no matter when this file lands.
(function(){try{
var T=function(e,a){return typeof L!=='undefined'&&L=='ar'?a:e};
var FIRST=1,HT=0; // HT: user tapped a bar since the home screen was entered
document.addEventListener('click',function(e){try{if(e.target&&e.target.closest&&e.target.closest('details.g>summary'))HT=1}catch(x){}},true);
var st=document.createElement('style');
st.textContent='details.g.fqsub{background:transparent!important;border:1px dashed var(--line)!important;border-radius:10px;margin:8px 0;padding:0 10px}'
+'details.g.fqsub>summary{color:var(--ink)!important;font-weight:600;font-size:14.5px;padding:8px 2px}'
+'details.g.fqsub>button.card{margin:2px 0 10px}';
document.head.appendChild(st);
function subs(k){var r=[];Object.keys(BANK||{}).forEach(function(x){if(x.indexOf(k+'|')===0)r.push(x)});return r}
function mk(key,label,n){
 return '<button class="card" onclick="start(\''+key+'\')"><span class="cl">'+ico('book')
 +'<span><b>'+label+'</b><br><span class="mute">'+n+' '+t('qs')+'</span></span></span>'
 +'<span class="st go">'+t('start')+'</span></button>';
}
function build(){
 if(typeof BANK==='undefined'||typeof ico!=='function'||typeof t!=='function')return;
 document.querySelectorAll('details.g.bk').forEach(function(g){
  if(g.getAttribute('data-nest'))return;
  var bc=null,bk=null;
  g.querySelectorAll('button.card').forEach(function(b){
   var m=(b.getAttribute('onclick')||'').match(/openSec\('([A-Z])'\)/);
   if(m){bc=b;bk=m[1]}
  });
  if(!bc)return;
  var s=subs(bk);
  if(!s.length)return;
  var all=0;s.forEach(function(k){all+=(BANK[k]||[]).length});
  bc.setAttribute('onclick','start(\''+bk+'\')');
  var bt=bc.querySelector('b');if(bt)bt.textContent=T('All questions','كل الأسئلة');
  var mu=bc.querySelector('.mute');if(mu)mu.textContent=all+' '+t('qs');
  var html='';
  s.forEach(function(k){var nm=k.split('|')[1],n=(BANK[k]||[]).length;
   html+='<details class="g fqsub"><summary>'+nm+' · '+n+'</summary>'+mk(k,nm,n)+'</details>'});
  g.insertAdjacentHTML('beforeend',html);
  g.setAttribute('data-nest','1');
 });
 if(FIRST&&document.querySelectorAll('details.g.bk[data-nest]').length){
  FIRST=0;
  document.querySelectorAll('details.g').forEach(function(d){d.open=false});
 }
}
function hook(){
 if(typeof render!=='function'||render.__fqnest)return false;
 var _r=render;
 var w=function(){_r.apply(this,arguments);try{if(v=='home'){build();if(!HT)document.querySelectorAll('details.g').forEach(function(d){d.open=false})}else HT=0}catch(e){}};
 w.__fqnest=1;
 window.render=render=w;
 return true;
}
setInterval(function(){try{hook();if(typeof v!=='undefined'&&v=='home')build()}catch(e){}},1500);
hook();
if(typeof v!=='undefined'&&v=='home')build();
}catch(e){console.error('nest',e)}})();
