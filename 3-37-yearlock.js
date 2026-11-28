// per-account year lock: fq001-fq100 keep Foundation year (UPP) open and 1st year locked;
// fq101-fq200 keep 1st year open and Foundation (UPP) locked. Self-contained patch.
(function(){
try{
T.ar.ylk='مش متاح لحسابك';
T.en.ylk='Not available on your account';
var st=document.createElement('style');
st.textContent='.ylkw{margin:6px 0 10px}'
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
function lbl(){return '<div class="ylkh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v3H9V7a3 3 0 0 1 3-3z"/></svg>'+t('ylk')+'</div>'}
function wrap(s){return '<div class="ylkw">'+lbl()+'<div class="ylk" inert aria-disabled="true">'+s+'</div></div>'}
var _h=window.home;
window.home=home=function(){
 var h=_h();
 var lk=window.__fqYearLock;
 if(!lk)return h;
 if(lk=='fy'){
  var i=h.indexOf('<details class="g e"');
  if(i<0)return h;
  var j=h.indexOf('</details>',i);
  if(j<0)return h;
  j+='</details>'.length;
  return h.slice(0,i)+wrap(h.slice(i,j))+h.slice(j);
 }
 var a=h.indexOf('<h3>'+t('upp')+'</h3>'),b=h.indexOf('<div style="height:18px">');
 if(a<0||b<0||b<a)return h;
 return h.slice(0,a)+wrap(h.slice(a,b))+h.slice(b);
};
var _s=window.start;
window.start=start=function(n){
 var lk=window.__fqYearLock;
 if(lk=='fy'&&n==='R'){return}
 if(lk=='upp'&&typeof n=='number'&&(CH.indexOf(n)>-1||CH2.indexOf(n)>-1)){return}
 return _s.apply(this,arguments);
};
var _g=window.go;
window.go=go=function(x){
 var lk=window.__fqYearLock;
 if(lk=='fy'&&x=='readc'){return}
 return _g.apply(this,arguments);
};
function setLock(lk){
 if(lk===window.__fqYearLock)return;
 window.__fqYearLock=lk;
 if(typeof v!=='undefined'&&v=='home')render();
}
var lastT=null;
function tick(){
 var t=null;try{t=localStorage.getItem('fq_token')}catch(e){}
 if(t&&t!==lastT&&typeof window.__fqRoleP==='function'){
  lastT=t;
  window.__fqRoleP().then(function(c){if(c&&c.username)setLock(yearLock(c.username))});
 }
 setTimeout(tick,800);
}
tick();
if(typeof v!=='undefined'&&v=='home')render();
}catch(e){console.error('yearlock',e)}
})();
