// per-account year lock: fq001-fq100 keep Foundation year (UPP) open and 1st year locked;
// fq101-fq200 keep 1st year open and Foundation (UPP) locked. Self-contained patch.
(function(){
try{
T.ar.ylk='مش متاح لحسابك';
T.en.ylk='Not available on your account';
var st=document.createElement('style');
st.textContent='.ylkw{margin:4px 0 12px}'
+'.ylkh{display:inline-flex;align-items:center;gap:6px;margin:0 0 8px;padding:3px 12px;border-radius:20px;background:var(--warnbg);color:var(--warn);font:600 13px \'Readex Pro\',sans-serif}'
+'.ylkh svg{width:13px;height:13px;fill:currentColor;flex:none}'
+'.ylk{opacity:.5;filter:grayscale(.8);pointer-events:none;user-select:none}'
+'.ylk *{cursor:default!important}'
+'@media (prefers-color-scheme:dark){.ylk{opacity:.45}}';
document.head.appendChild(st);
function yearLock(u){
 u=String(u||'').toLowerCase();
 var m=/^fq0*(\d{1,3})$/.exec(u);
 if(!m)return null;
 var n=parseInt(m[1],10);
 if(n>=1&&n<=100)return 'fy';
 if(n>=101&&n<=200)return 'upp';
 return null;
}
window.__fqYearLock=null;
function lbl(){var d=document.createElement('div');d.className='ylkh';d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v3H9V7a3 3 0 0 1 3-3z"/></svg>';d.appendChild(document.createTextNode(t('ylk')));return d}
function applyDom(){
 var lk=window.__fqYearLock;if(!lk)return;
 var app=document.getElementById('app');if(!app||app.querySelector('.ylkw'))return;
 var ds=app.querySelectorAll('details.g'),need=(lk=='fy')?t('fy'):t('upp'),target=null;
 for(var i=0;i<ds.length;i++){
  var s=(ds[i].querySelector('summary')||{}).textContent||'';
  if(s.indexOf(need)>-1&&s.length<60){target=ds[i];break}
 }
 if(!target)return;
 var w=document.createElement('div');w.className='ylkw';
 var bx=document.createElement('div');bx.className='ylk';bx.setAttribute('inert','');bx.setAttribute('aria-disabled','true');
 target.parentNode.insertBefore(w,target);
 w.appendChild(lbl());bx.appendChild(target);w.appendChild(bx);
}
function setLock(lk){
 if(lk===window.__fqYearLock)return;
 window.__fqYearLock=lk;
 try{if(typeof render==='function')render()}catch(e){}
}
var _r=window.render;
if(typeof _r==='function')window.render=render=function(){_r.apply(this,arguments);applyDom()};
var lastT=null;
function tick(){
 var t=null;try{t=localStorage.getItem('fq_token')}catch(e){}
 if(t&&t!==lastT&&typeof window.__fqRoleP==='function'){
  lastT=t;
  window.__fqRoleP().then(function(c){if(c&&c.username)setLock(yearLock(c.username))});
 }
 applyDom();
 setTimeout(tick,700);
}
tick();
}catch(e){console.error('yearlock',e)}
})();
// loads the voice mute toggle (speaker button next to the language button)
try{var _fqms=document.createElement('script');_fqms.src='3-39-mute.js';document.head.appendChild(_fqms)}catch(e){}
