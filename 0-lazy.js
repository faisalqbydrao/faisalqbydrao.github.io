// Item 1: the two heavy question banks (Foundation year, 885 questions, and CVP, 755)
// are no longer downloaded with the page. Each one downloads the first time a student
// opens it, behind a loading card, with a retry if the connection drops.
// The rest of the site, all question text, answers, order and progress are untouched.
(function(){try{
var D={F:{src:'8-fnd-d.js?v=1',n:885,en:'Foundation year',ar:'السنة الأولى'},C:{src:'1-cvp-d.js?v=1',n:755,en:'CVP block',ar:'CVP block'}};
window.LZD=D;
var ST={},PEND={},AFTER={},CUR=null;
var css=document.createElement('style');
css.textContent=
 '.lzm{position:fixed;inset:0;background:rgba(6,22,40,.5);display:flex;align-items:center;justify-content:center;z-index:9999;padding:22px}'
+'.lzm .lzc{background:var(--card,#fff);color:var(--ink,#0b2a4a);border-radius:16px;padding:22px 20px;max-width:330px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.32)}'
+'.lzm b{display:block;font-size:16px;margin:0 0 10px}'
+'.lzm p{font-size:13.5px;line-height:1.55;color:var(--mute,#5b6b7d);margin:0 0 14px}'
+'.lzbar{height:6px;border-radius:999px;background:rgba(14,124,134,.16);overflow:hidden;margin:0 0 14px}'
+'.lzbar i{display:block;height:100%;width:45%;border-radius:999px;background:var(--acc,#0e7c86);animation:lzsl 1.1s ease-in-out infinite}'
+'@keyframes lzsl{0%{margin-inline-start:-45%}100%{margin-inline-start:100%}}'
+'.lzb{display:inline-block;padding:10px 20px;border-radius:10px;border:0;background:var(--acc,#0e7c86);color:#fff;font:inherit;font-weight:700;cursor:pointer}';
document.head.appendChild(css);

function T(e,a){return (typeof L!=='undefined'&&L=='ar')?a:e}
function has(k){return ST[k]===2}
window.lzLoaded=has;
window.lzMissing=function(){var a=[];Object.keys(D).forEach(function(k){if(!has(k))a.push(k)});return a};

function card(k,err){
 var old=document.getElementById('lzm');if(old)old.remove();
 var d=document.createElement('div');d.id='lzm';d.className='lzm';
 var nm=D[k]?T(D[k].en,D[k].ar):'';
 d.innerHTML='<div class="lzc"><b>'+T('Opening '+nm,'بنجهّز '+nm)+'</b>'
  +(err?'':'<div class="lzbar"><i></i></div>')
  +'<p>'+(err
    ?T('The questions did not download. Check the connection and try again.','الأسئلة مانزلتش. اتأكد من النت وجرّب تاني.')
    :T('Downloading '+D[k].n+' questions. This happens once; after that they stay saved on your phone.','بنزّل '+D[k].n+' سؤال. دي مرة واحدة بس وبعد كده بتتحفظ على تليفونك.'))
  +'</p>'
  +(err?'<button class="lzb" onclick="lzRetry()">'+T('Try again','جرّب تاني')+'</button>':'')
  +'</div>';
 document.body.appendChild(d);
}
function hide(){var o=document.getElementById('lzm');if(o)o.remove()}

function load(k){
 if(has(k))return Promise.resolve();
 if(PEND[k])return PEND[k];
 ST[k]=1;
 PEND[k]=new Promise(function(res,rej){
  var s=document.createElement('script');s.src=D[k].src;
  s.onload=function(){
   ST[k]=2;
   try{var d=window[k==='F'?'FND_D':'CVP_D'];if(d){BANK[k]=d;if(window.__mkBank)window.__mkBank(k)}}catch(e){console.error('lzset',e)}
   try{if(typeof render==='function')render()}catch(e){}
   res();
  };
  s.onerror=function(){ST[k]=3;PEND[k]=null;rej(new Error('net'))};
  document.head.appendChild(s);
 });
 return PEND[k];
}
window.lzLoad=function(k){return load(k)};
window.lzRetry=function(){var k=CUR;if(!k)return;ST[k]=0;PEND[k]=null;window.lzGate(k,AFTER[k]||function(){})};
window.lzGate=function(k,fn){
 CUR=k;if(fn)AFTER[k]=fn;
 if(!D[k]||has(k)){if(fn)fn();return}
 if(ST[k]!==3)card(k);
 load(k).then(function(){hide();try{if(fn)fn()}catch(e){console.error('lzgo',e)}})
  .catch(function(){card(k,1)});
};
}catch(e){console.error('lazy',e)}})();
