// Three student-facing additions, all read-only on top of the existing engine:
//  1) on phones the profile + QR card moves below the question bank (CSS order only);
//  2) a search box at the top of the question bank that finds any question by a word;
//  3) every chapter / lab card shows "Continue where you left off" and the last score
//     instead of always starting from the beginning.
// No question text, answers, order or saved progress is modified.
(function(){try{
var T=function(e,a){return typeof L!=='undefined'&&L=='ar'?a:e};
var st=document.createElement('style');
st.textContent=
 '@media(max-width:819px){.lay{grid-template-areas:"hero" "bnr" "main" "side" "rate"}.lay>#fqr{grid-area:rate}}'
+'.fqx{flex:0 0 100%;display:block;margin-top:8px;line-height:1.4}'
+'.fqcx{display:block;font-size:12.5px;font-weight:800;color:#0e7c86}'
+'.fqls{display:block;font-size:12.5px;font-weight:800;color:#15803d}'
+'.fqsrch{margin:0 0 16px}'
+'.fqsrch .fqsl{display:block;font-size:13px;font-weight:700;color:var(--mute);margin:0 2px 7px}'
+'.fqsrch input{width:100%;box-sizing:border-box;padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:15px}'
+'.fqsrch input:focus{outline:none;border-color:var(--acc)}'
+'.fqres{margin-top:10px}'
+'.fqcnt{font-size:12.5px;font-weight:600;color:var(--mute);margin:8px 2px}'
+'.fqres details{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:0 12px;margin-bottom:8px}'
+'.fqres summary{cursor:pointer;padding:11px 2px;font-size:14.5px;line-height:1.45;color:var(--ink)}'
+'.fqres .fqk{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:var(--acc);border-radius:999px;padding:3px 9px;margin-inline-end:7px;vertical-align:1px}'
+'.fqres .fqo{display:block;padding:8px 10px;border-radius:9px;margin:6px 0;font-size:14px;border:1px solid var(--line);color:var(--ink)}'
+'.fqres .fqo.ok{border-color:#16a34a;background:color-mix(in srgb,#16a34a 13%,transparent);font-weight:600}'
+'.fqres .fqo b{display:inline-block;min-width:16px}'
+'.fqres .fqrs{display:block;font-size:11.5px;font-weight:700;color:#15803d;margin:2px 0 10px}';
document.head.appendChild(st);

var ME=null;
function ready(){if(window.__fqRoleP){window.__fqRoleP().then(function(c){if(c&&c.username){ME=c;deco();fill()}}).catch(function(){})}else setTimeout(ready,500)}
function ld(){if(!ME)return{};try{return JSON.parse(localStorage.getItem('fq_prog_v1_'+ME.username)||'{}')}catch(e){return{}}}
function isA(x){return Object.prototype.toString.call(x)==='[object Array]'}
function lzHas(k){var d=window.LZD&&window.LZD[k];return !d||(window.lzLoaded&&window.lzLoaded(k))}
function score(key,p){var b=BANK[key];if(!b||!p||!p.a)return null;var n=0,c=0,ld=lzHas(key),meta=window.LZD&&window.LZD[key];
 var tot=ld?b.length:(meta?meta.n:b.length);
 Object.keys(p.a).forEach(function(i){var q=b[Number(i)];if(!q){n++;return}n++;var cor=q.a;
  if(isA(cor)?cor.indexOf(Number(p.a[i]))>=0:Number(p.a[i])===Number(cor))c++});
 return {n:n,c:ld?c:null,t:tot}}

// ---------- 3) continue + last score on each card ----------
function deco(){
 if(typeof BANK==='undefined')return;
 var A=ld();
 document.querySelectorAll('button.card').forEach(function(b){
  var m=(b.getAttribute('onclick')||'').match(/^start\((.+)\)$/);if(!m)return;
  var key=(m[1]||'').replace(/['"]/g,''),p=A[key],s=p&&!p.del?score(key,p):null;
  var pill=b.querySelector('.st.go');
  var line=b.querySelector('.fqx');
  var live=s&&s.n>0&&(!p.fin||s.c===null), fin=s&&p.fin&&s.n>0&&s.c!==null;
  if(!live&&!fin){if(line)line.remove();if(pill)pill.textContent=(typeof t==='function')?t('start'):'Start';return}
  var sig=(live?'c':'s')+s.c+'/'+s.t+'/'+s.n;
  if(line&&line.getAttribute('data-s')===sig)return;
  if(!line){line=document.createElement('span');line.className='fqx';var fq=b.querySelector('.fqst');if(fq)b.insertBefore(line,fq);else b.appendChild(line)}
  line.setAttribute('data-s',sig);
  line.innerHTML=live
   ?'<span class="fqcx">'+T('Continue where you left off · '+s.n+' of '+s.t+' answered','كمّل من حيث وقفت · '+s.n+' من '+s.t+' تمت الإجابة')+'</span>'
   :'<span class="fqls">'+T('Last score '+s.c+' / '+s.t,'آخر نتيجة '+s.c+' / '+s.t)+'</span>';
  if(pill)pill.textContent=live?T('Continue','كمّل'):((typeof t==='function')?t('start'):'Start');
 });
}

// ---------- 3b) tapping a card with saved progress really resumes ----------
var _start=window.start;
if(typeof _start==='function')window.start=start=function(n){
 var fresh=(n===undefined||n===null);
 var key=String(fresh?cur:n);
 var bkey=key.split('|')[0];
 if(!fresh&&window.lzGate&&!lzHas(bkey))return window.lzGate(bkey,function(){window.start(n)});
 var p=fresh?null:ld()[key];
 var out=_start.apply(this,arguments);
 if(p&&!p.del&&!p.fin&&p.a&&Object.keys(p.a).length>0&&typeof D!=='undefined'&&D&&D.length){
  try{
   ans=[];Object.keys(p.a).forEach(function(i){ans[Number(i)]=p.a[i]});
   try{if(p.f&&p.f.length)fl=p.f.slice()}catch(e){}
   var q=Number(p.qi||0);if(!(q>=0&&q<D.length))q=0;
   try{if(typeof p.left==='number'&&p.left>0)left=p.left}catch(e){}
   try{done=ans[q]!==undefined}catch(e){}
   if(typeof window.qgo==='function')window.qgo(q);else render();
   scrollTo(0,0);
  }catch(e){console.error('resume',e)}
 }
 return out;
};
function gateSec(){try{
 if(typeof window.openSec==='function'&&!window.openSec.__lzg){
  var o=window.openSec;
  var w=function(b){var bk=String(b).split('|')[0];
   if(window.lzGate&&!lzHas(bk))return window.lzGate(bk,function(){window.openSec(b)});
   return o.apply(this,arguments)};
  w.__lzg=1;window.openSec=openSec=w;return true}
}catch(e){console.error('lzsec',e)}return false}

// ---------- 2) search the question bank ----------
var LABEL={'R':'Renal block','F':'FND block 111','C':'CVP block 112'};
function setName(k){
 if(LABEL[k])return T(LABEL[k],LABEL[k]);
 if(/^L\d+$/.test(k))return T('Lab '+k.slice(1),'لاب '+k.slice(1));
 if(/^\d+$/.test(k))return T('Chapter '+k,'الفصل '+k);
 var p=k.split('|');
 if(p.length>1)return setName(p[0])+' · '+p[1];
 return k;
}
var IDX={};
function idxFor(k,b){
 var c=IDX[k];if(c&&c.arr===b)return c.list;
 var list=[];b.forEach(function(item,i){if(!item||!item.q)return;
  list.push({i:i,item:item,hay:(item.q+' '+(item.o||[]).join(' ')).toLowerCase()})});
 IDX[k]={arr:b,list:list};return list;
}
function scan(q){
 var out=[],ql=q.toLowerCase(),seen=0;
 Object.keys(BANK).forEach(function(k){
  if(k.indexOf('|')>0)return;
  var b=BANK[k];if(!isA(b))return;
  var list=idxFor(k,b);
  for(var n=0;n<list.length;n++){var e=list[n];
   if(e.hay.indexOf(ql)<0)continue;seen++;
   if(out.length<40)out.push({k:k,i:e.i,item:e.item});
  }
 });
 return {list:out,total:seen};
}
function draw(q){
 var box=document.getElementById('fqres');if(!box)return;
 if(!q||q.length<2){box.innerHTML='';return}
 var miss=(window.lzMissing?window.lzMissing():[]);
 if(miss.length)miss.forEach(function(k){window.lzLoad(k).then(function(){if(LASTQ===q)draw(q)})});
 var note=miss.length?'<p class="fqcnt">'+T('Loading the rest of the question banks so they can be searched too…','بنجهّز باقي بنوك الأسئلة عشان تتفحص كمان…')+'</p>':'';
 var r=scan(q);
 if(!r.total){box.innerHTML=miss.length?note:'<p class="fqcnt">'+T('No question matches that word.','مفيش سؤال فيه الكلمة دي.')+'</p>';return}
 var h='<p class="fqcnt">'+T(r.total+' matching question'+(r.total==1?'':'s'),r.total+' سؤال مطابق')+(r.total>40?T(' · first 40 shown',' · أول 40 ظاهر'):'')+'</p>';
 r.list.forEach(function(x){
  var qq=x.item,o=qq.o||[],cor=qq.a;
  var opts=o.map(function(txt,j){
   var ok=isA(cor)?cor.indexOf(j)>=0:j===Number(cor);
   return '<span class="fqo'+(ok?' ok':'')+'"><b>'+'ABCDE'[j]+'.</b> '+txt+(ok?' ✓':'')+'</span>';
  }).join('');
  h+='<details><summary><span class="fqk">'+setName(x.k)+' · '+T('Q','س')+' '+(x.i+1)+'</span>'+qq.q+'</summary>'+opts
   +'<span class="fqrs">'+T('Correct answer','الإجابة الصحيحة')+': '+'ABCDE'[isA(cor)?cor[0]:cor]+'</span></details>';
 });
 box.innerHTML=h+note;
}
var LASTQ='',FOC=false;
function fill(){
 if(typeof v==='undefined'||v!=='home')return;
 var main=document.querySelector('.mainc');if(!main)return;
 if(document.getElementById('fqsearch'))return;
 var host=main.querySelector('details.g')||main.querySelector('h3');
 if(!host)return;
 var d=document.createElement('div');d.className='fqsrch';
 d.innerHTML='<span class="fqsl">'+T('Search the question bank','ابحث في بنك الأسئلة')+'</span>'
  +'<input id="fqsearch" type="search" autocomplete="off" placeholder="'+T('Type a word, e.g. mitral or epithelium','اكتب كلمة، مثال: mitral أو epithelium')+'">'
  +'<div class="fqres" id="fqres"></div>';
 host.parentNode.insertBefore(d,host);
 var inp=d.querySelector('input');
 inp.value=LASTQ;
 inp.addEventListener('focus',function(){FOC=true});
 inp.addEventListener('blur',function(){FOC=false});
 inp.addEventListener('input',function(){LASTQ=inp.value.trim();draw(LASTQ)});
 if(LASTQ)draw(LASTQ);
 if(FOC){try{inp.focus();inp.setSelectionRange(LASTQ.length,LASTQ.length)}catch(e){}}
}
// ---------- 4) Arabic question counter reads left-to-right ----------
function ltr(h){return String(h).replace(/(\d+)\s*\/\s*(\d+)/g,'<span dir="ltr" style="unicode-bidi:isolate">$1 / $2</span>')
 .replace(/(\d+):(\d\d)/g,'<span dir="ltr" style="unicode-bidi:isolate">$1:$2</span>')}
try{
 var _q=window.quiz;if(typeof _q==='function')window.quiz=quiz=function(){var h=_q.apply(this,arguments);return (typeof L!=='undefined'&&L=='ar')?ltr(h):h};
 var _rs=window.res;if(typeof _rs==='function')window.res=res=function(){var h=_rs.apply(this,arguments);return (typeof L!=='undefined'&&L=='ar')?ltr(h):h};
}catch(e){console.error('bidi',e)}

function fixScore(){
 if(typeof L==='undefined'||L!=='ar')return;
 document.querySelectorAll('#app p').forEach(function(p){
  var h=p.innerHTML;if(h.indexOf('درجتك')<0||h.indexOf('unicode-bidi')>=0)return;
  p.innerHTML=h.replace(/(\d+)\s*\/\s*(\d+)/g,'<span dir="ltr" style="unicode-bidi:isolate">$1 / $2</span>');
 });
}
try{
 var _app=document.getElementById('app');
 if(_app&&window.MutationObserver){
  var _moBusy=false;
  var _mo=new MutationObserver(function(){
   if(_moBusy)return;
   try{
    if(typeof v!=='undefined'&&v=='home'&&!document.getElementById('fqsearch')){
     _moBusy=true;fill();_moBusy=false;
    }
   }catch(e){_moBusy=false}
  });
  _mo.observe(_app,{childList:true,subtree:true});
 }
}catch(e){console.error('mo',e)}
ready();
var _gs=setInterval(function(){if(gateSec())clearInterval(_gs)},200);
setInterval(function(){try{deco();fill();fixScore();gateSec()}catch(e){}},1500);
if(typeof v!=='undefined'&&v=='home'){deco();fill()}
}catch(e){console.error('continue/search',e)}})();
