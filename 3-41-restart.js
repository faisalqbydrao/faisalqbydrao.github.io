// Restart button on every question screen: solve this chapter / mock again from the beginning.
// Self-contained patch; loads last. Two taps: the first arms it, the second starts over
// through the engine's own start(), so answers, flags, question order and the timer reset.
(function(){
try{
var ar=function(){return typeof L!=='undefined'&&L=='ar'};
var st=document.createElement('style');
st.textContent='.rst{font:inherit;font-size:13px;font-weight:700;line-height:1;padding:7px 11px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--mute);cursor:pointer;white-space:nowrap;margin-inline-start:6px;display:inline-flex;align-items:center;gap:5px}'
+'.rst:hover,.rst:focus-visible{color:var(--acc);border-color:var(--acc)}'
+'.rst.arm{color:#b91c1c;border-color:#b91c1c;background:#fef2f2}'
+'.rst svg{width:13px;height:13px;fill:currentColor;flex:none}'
+'.rsth{font-size:11.5px;font-weight:600;color:var(--mute);margin:6px 2px 0;line-height:1.4;text-align:end}'
+'.tb .tm{margin-inline-end:auto}';
document.head.appendChild(st);
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>';
function lab(a){return a?(ar()?'متأكد؟':'Sure?'):(ar()?'من الأول':'Restart')}
function hint(){return ar()?'اضغط مرتين للبدء من الأول':'Tap twice to restart'}
function draw(b,a){b.innerHTML=ICON+'<span>'+lab(a)+'</span>';b.setAttribute('aria-label',lab(a));b.title=lab(a)}
function tap(b){
 if(b.dataset.arm==='1'){
  clearTimeout(b.tm);b.dataset.arm='0';b.classList.remove('arm');draw(b,0);
  try{if(typeof start==='function')start()}catch(e){console.error('restart',e)}
  return;
 }
 b.dataset.arm='1';b.classList.add('arm');draw(b,1);
 clearTimeout(b.tm);b.tm=setTimeout(function(){b.dataset.arm='0';b.classList.remove('arm');draw(b,0)},4000);
}
function barOf(c){var e=c;for(var i=0;i<5&&e;i++){if(e.classList&&e.classList.contains('tb'))return e;e=e.parentNode}return (c.parentNode&&c.parentNode.parentNode)||null}
function place(){
 if(typeof v==='undefined'||v!=='quiz')return;
 var c=document.getElementById('clk');if(!c)return;
 var bar=barOf(c);if(!bar||!bar.parentNode)return;
 var b=document.getElementById('rstBtn');
 if(!b){b=document.createElement('button');b.id='rstBtn';b.type='button';b.className='rst';b.onclick=function(){tap(b)};draw(b,0)}
 if(b.parentNode!==bar)bar.appendChild(b);
 var h=document.getElementById('rstHint');
 if(!h){h=document.createElement('div');h.id='rstHint';h.className='rsth'}
 h.textContent=hint();
 if(h.previousSibling!==bar)bar.parentNode.insertBefore(h,bar.nextSibling);
}
var _r=window.render;
if(typeof _r==='function')window.render=function(){var o=_r.apply(this,arguments);try{place()}catch(e){}return o};
setInterval(function(){try{if(typeof v!=='undefined'&&v==='quiz'&&!document.getElementById('rstBtn'))place()}catch(e){}},1200);
place();
}catch(e){console.error('restart patch',e)}
})();
