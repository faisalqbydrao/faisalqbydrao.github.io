// Restart button on every question screen: solve this chapter / mock again from the beginning.
// Self-contained patch. Loads after the exam engine; wraps render() to keep a small button
// in the timer bar, and calls the engine's own start() (a fresh run) after a confirm.
(function(){
try{
var ar=function(){return typeof L!=='undefined'&&L=='ar'};
var st=document.createElement('style');
st.textContent='.rst{font:inherit;font-size:13px;font-weight:700;line-height:1;padding:7px 11px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--mute);cursor:pointer;white-space:nowrap;margin-inline-start:6px;display:inline-flex;align-items:center;gap:5px;vertical-align:middle}'
+'.rst:hover,.rst:focus-visible{color:var(--acc);border-color:var(--acc)}'
+'.rst svg{width:13px;height:13px;fill:currentColor;flex:none}';
document.head.appendChild(st);
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>';
function lab(){return ar()?'من الأول':'Restart'}
function ask(){return ar()?'هتبدأ من الأول؟ إجاباتك الحالية هتتمسح.':'Start again from the beginning? Your current answers will be cleared.'}
function restart(){
 if(!confirm(ask()))return;
 try{if(typeof start==='function')start()}catch(e){console.error('restart',e)}
}
function barOf(c){
 var e=c;
 for(var i=0;i<5&&e;i++){
  if(e.classList&&e.classList.contains('tb'))return e;
  e=e.parentNode;
 }
 return (c.parentNode&&c.parentNode.parentNode)||c.parentNode||null;
}
function place(){
 if(typeof v==='undefined'||v!=='quiz')return;
 var c=document.getElementById('clk');
 if(!c)return;
 var bar=barOf(c);
 if(!bar)return;
 var b=document.getElementById('rstBtn');
 if(!b){
  b=document.createElement('button');
  b.id='rstBtn';b.type='button';b.className='rst';
  b.onclick=restart;
 }
 b.innerHTML=ICON+'<span>'+lab()+'</span>';
 b.setAttribute('aria-label',lab());
 b.title=lab();
 if(b.parentNode!==bar)bar.appendChild(b);
}
var _r=window.render;
if(typeof _r==='function'){
 window.render=function(){var o=_r.apply(this,arguments);try{place()}catch(e){}return o};
}
setInterval(function(){
 try{if(typeof v!=='undefined'&&v==='quiz'&&!document.getElementById('rstBtn'))place()}catch(e){}
},1200);
place();
}catch(e){console.error('restart patch',e)}
})();
