// Item 1: the two heavy question banks (Foundation year, 885 questions, and CVP, 755)
// are not downloaded with the page. Each one downloads the first time a student opens
// it, then stays in memory for the session. Nothing is shown while it loads except a
// thin silent line at the top of the screen; if the download fails that line turns into
// one quiet "tap to retry" strip and nothing else.
(function(){try{
var D={F:{src:'8-fnd-d.js?v=1',n:885,en:'Foundation year',ar:'السنة الأولى'},C:{src:'1-cvp-d.js?v=1',n:755,en:'CVP block',ar:'CVP block'}};
window.LZD=D;
var ST={},PEND={},AFTER={},CUR=null;
var css=document.createElement('style');
css.textContent=
 '#lzb{position:fixed;top:0;left:0;right:0;height:3px;z-index:9999;pointer-events:none;background:transparent;overflow:hidden}'
+'#lzb i{display:block;height:100%;width:45%;background:var(--acc,#0e7c86);opacity:.85;animation:lzsl 1.1s ease-in-out infinite}'
+'@keyframes lzsl{0%{margin-inline-start:-45%}100%{margin-inline-start:100%}}'
+'#lzb.err{height:auto;pointer-events:auto;cursor:pointer;background:var(--card,#fff);border-bottom:1px solid var(--line,#e3e8ee);box-shadow:0 2px 10px rgba(0,0,0,.06)}'
+'#lzb.err i{display:none}'
+'#lzb.err span{display:block;text-align:center;font-size:12.5px;font-weight:600;color:var(--mute,#5b6b7d);padding:9px 12px}';
document.head.appendChild(css);

function T(e,a){return (typeof L!=='undefined'&&L=='ar')?a:e}
function has(k){return ST[k]===2}
window.lzLoaded=has;
window.lzMissing=function(){var a=[];Object.keys(D).forEach(function(k){if(!has(k))a.push(k)});return a};

function bar(){var o=document.getElementById('lzb');if(o)o.remove();
 var d=document.createElement('div');d.id='lzb';d.innerHTML='<i></i>';document.body.appendChild(d);return d}
function failBar(k){
 var d=document.getElementById('lzb')||bar();
 d.className='err';d.innerHTML='<span>'+T('Connection lost · tap to retry','النت قطع · اضغط للمحاولة تاني')+'</span>';
 d.onclick=function(){d.className='';d.innerHTML='<i></i>';d.onclick=null;ST[k]=0;PEND[k]=null;window.lzGate(k,AFTER[k]||function(){})};
}
function hide(){var o=document.getElementById('lzb');if(o)o.remove()}

function load(k){
 if(has(k))return Promise.resolve();
 if(PEND[k])return PEND[k];
 ST[k]=1;
 PEND[k]=new Promise(function(res,rej){
  var s=document.createElement('script');s.src=D[k].src;
  s.onload=function(){
   ST[k]=2;
   try{var d=window[k==='F'?'FND_D':'CVP_D'];if(d){BANK[k]=d;if(window.__mkBank)window.__mkBank(k)}}catch(e){console.error('lzset',e)}
   try{if(window.__fqCvpFix)window.__fqCvpFix()}catch(e){}
   try{if(typeof render==='function')render()}catch(e){}
   res();
  };
  s.onerror=function(){ST[k]=3;PEND[k]=null;rej(new Error('net'))};
  document.head.appendChild(s);
 });
 return PEND[k];
}
window.lzLoad=function(k){return load(k)};
window.lzGate=function(k,fn){
 CUR=k;if(fn)AFTER[k]=fn;
 if(!D[k]||has(k)){if(fn)fn();return}
 if(ST[k]!==3)bar();
 load(k).then(function(){hide();try{if(fn)fn()}catch(e){console.error('lzgo',e)}})
  .catch(function(){failBar(k)});
};
// start the download on touch-down so the wait is usually invisible
document.addEventListener('pointerdown',function(e){
 try{
  var el=e.target&&e.target.closest?e.target.closest('[onclick]'):null;if(!el)return;
  var m=(el.getAttribute('onclick')||'').match(/(?:openSec|start)\(\s*['"]?([A-Z])/);
  if(m&&D[m[1]]&&!has(m[1]))load(m[1]);
 }catch(err){}
},true);
}catch(e){console.error('lazy',e)}})();
