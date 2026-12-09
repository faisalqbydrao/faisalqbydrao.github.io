// Per-card progress: "solved X of Y" + green/red bar on every question card.
// Read-only: uses the saved answers already in localStorage (fq_prog_v1_<username>,
// written by 2-prog.js) and compares them with BANK[key][i].a. Never writes progress.
(function(){try{
var T=function(e,a){return typeof L!=='undefined'&&L=='ar'?a:e};
var MOCK={MA:{s:'3-39-mock-a-data.js',v:'MOCKA',n:70},MB:{s:'3-39-mock-b-data.js',v:'MOCKB',n:70},
XA:{s:'3-39-chmock-a-data.js',v:'CHMOCKA',n:70},XB:{s:'3-39-chmock-b-data.js',v:'CHMOCKB',n:70},XC:{s:'3-39-chmock-c-data.js',v:'CHMOCKC',n:70}};
var ME=null,LOD={};
var st=document.createElement('style');
st.textContent='.card:has(.fqst){flex-wrap:wrap}'
+'.fqst{flex:0 0 100%;display:block;margin-top:9px}'
+'.fqstl{display:block;text-align:right;font-size:13px;font-weight:700;color:#5d6f7e;margin:0 0 6px;line-height:1.4}'
+'.fqs1,.fqs2{display:block}.fqs2{font-size:12px;font-weight:700;margin-top:1px}.fqc{color:#15803d}.fqw{color:#b91c1c}'
+'.fqbar{display:flex;width:100%;height:10px;border-radius:999px;overflow:hidden;background:#fff;border:1px solid #cbd5e1}'
+'.fqbar i{display:block;height:100%;width:0;transition:width .35s}'
+'.fqok{background:#16a34a}.fqno{background:#dc2626}'
+'.pbar,.ptr{display:none!important}';
document.head.appendChild(st);
function ld(){if(!ME)return{};try{return JSON.parse(localStorage.getItem('fq_prog_v1_'+ME.username)||'{}')}catch(e){return{}}}
function isA(x){return Object.prototype.toString.call(x)==='[object Array]'}
function stt1(key,A){var p=A[key];if(!p||p.del||!p.a)return{n:0,c:0,w:0};
 var b=BANK[key],n=0,c=0;
 Object.keys(p.a).forEach(function(i){var q=b&&b[Number(i)];if(b&&!q)return;n++;
  if(q){var cor=q.a;if(isA(cor)?cor.indexOf(Number(p.a[i]))>=0:Number(p.a[i])===Number(cor))c++}});
 return{n:n,c:c,w:n-c}}
function subs(key){var r=[];Object.keys(BANK).forEach(function(x){if(x.indexOf(key+'|')===0)r.push(x)});return r}
function stt(key,A){var s=subs(key);if(!s.length)return stt1(key,A);
 var t={n:0,c:0,w:0};s.forEach(function(k){var o=stt1(k,A);t.n+=o.n;t.c+=o.c;t.w+=o.w});return t}
function tot(key){var s=subs(key);if(s.length){var n=0;s.forEach(function(k){n+=(BANK[k]||[]).length});return n}
 return (BANK[key]&&BANK[key].length)||(MOCK[key]&&MOCK[key].n)||0}
function load(k){if(LOD[k]||BANK[k])return;var m=MOCK[k];if(!m)return;LOD[k]=1;
 var s=document.createElement('script');s.src=m.s;
 s.onload=function(){var d=window[m.v]||[],im=window[m.v+'_IMGS']||{};
  d.forEach(function(q){if(q.i&&im[q.i])q.i=im[q.i]});if(d.length)BANK[k]=d;LOD[k]=0;deco()};
 s.onerror=function(){LOD[k]=0};document.head.appendChild(s)}
function paint(card,key,A){
 var T0=tot(key);if(!T0)return;
 var s=stt(key,A),box=card.querySelector('.fqst');
 var lbl=T('Solved '+s.n+' / '+T0,'تم حل '+s.n+' / '+T0),sub='<span class="fqc">'+s.c+' '+T('correct','صح')+'</span> · <span class="fqw">'+s.w+' '+T('wrong','غلط')+'</span>';
 var wc=Math.round(s.c*1000/T0)/10, ww=Math.round(s.w*1000/T0)/10;
 var sig=lbl+'|'+s.c+'|'+s.w+'|'+wc+'|'+ww;
 if(!box){box=document.createElement('span');box.className='fqst';card.appendChild(box)}
 if(box.getAttribute('data-s')===sig)return;
 box.setAttribute('data-s',sig);
 box.innerHTML='<span class="fqstl"><span class="fqs1">'+lbl+'</span><span class="fqs2">'+sub+'</span></span><span class="fqbar"><i class="fqok" style="width:'+wc+'%"></i><i class="fqno" style="width:'+ww+'%"></i></span>';
}
function tidy(){document.querySelectorAll('button.card .mute').forEach(function(m){
 var t=m.textContent.replace(/\s*·\s*\d+\s*\/\s*\d+\s*(solved|تم حلها)\s*$/,'');if(t!==m.textContent)m.textContent=t})}
function deco(){
 if(!ME)return;var A=ld();
 document.querySelectorAll('button.card').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/^(start|openSec)\((.+)\)$/);if(!m)return;
  var key=(m[2]||'').replace(/['"]/g,'');
  if(MOCK[key]&&!BANK[key]){var p=A[key];if(p&&!p.del&&Object.keys(p.a||{}).length)load(key)}
  try{paint(b,key,A)}catch(e){}});
 try{tidy()}catch(e){}
}
var _r=render;window.render=render=function(){_r.apply(this,arguments);try{if(v=='home'||v=='sec')deco()}catch(e){}};
function ready(){if(window.__fqRoleP){window.__fqRoleP().then(function(c){if(c&&c.username){ME=c;if(typeof v!=='undefined'&&(v=='home'||v=='sec'))deco()}}).catch(function(){})}else setTimeout(ready,400)}
ready();
setInterval(function(){try{if(ME&&typeof v!=='undefined'&&(v=='home'||v=='sec'))deco()}catch(e){}},4000);
if(typeof v!=='undefined'&&(v=='home'||v=='sec'))deco();
}catch(e){console.error('progbar',e)}})();
