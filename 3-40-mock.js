// Mock exams: Lab Mock A / Lab Mock B under HSF 1 Labs, Mock Exam A/B/C under HSF 1 Chapters.
// 70 questions, 90 minutes each, no instant feedback, exam closes when the time ends. Self-contained patch.
(function(){
try{
var META={MA:{t:'Lab Mock A',src:'3-39-mock-a-data.js',v:'MOCKA'},MB:{t:'Lab Mock B',src:'3-39-mock-b-data.js',v:'MOCKB'},
XA:{t:'Mock Exam A',src:'3-39-chmock-a-data.js',v:'CHMOCKA'},XB:{t:'Mock Exam B',src:'3-39-chmock-b-data.js',v:'CHMOCKB'},
XC:{t:'Mock Exam C',src:'3-39-chmock-c-data.js',v:'CHMOCKC'}};
var TOTAL=90*60;
var loading={};
function mk(k){return META[String(k)]||null}
window.__fqIsMock=function(k){return !!mk(k)};
var ar=function(){return typeof L!=='undefined'&&L=='ar'};
var st=document.createElement('style');
st.textContent='.opt.sel{border-color:var(--acc)!important;background:color-mix(in srgb,var(--acc) 14%,var(--card))!important}'
+'.opt.sel b{color:var(--acc)}'
+'.mklk{margin:10px 0 0;padding:10px 14px;border-radius:10px;background:var(--warnbg);color:var(--warn);font-weight:700;line-height:1.6}';
document.head.appendChild(st);
function load(k,cb){
 if(BANK[k])return cb();
 if(loading[k])return;
 loading[k]=1;
 var m=mk(k),s=document.createElement('script');
 s.src=m.src;
 s.onload=function(){
  var data=window[m.v]||[],imgs=window[m.v+'_IMGS']||{};
  data.forEach(function(q){if(q.i&&imgs[q.i])q.i=imgs[q.i]});
  BANK[k]=data;loading[k]=0;cb();
 };
 s.onerror=function(){
  loading[k]=0;
  var d=document.createElement('div');d.className='mklk';
  d.textContent=ar()?'مش قادر أحمّل الامتحان. اعمل تحديث للصفحة وجرب تاني.':'Could not load the exam. Please refresh the page and try again.';
  var a=document.getElementById('app');if(a)a.insertBefore(d,a.firstChild);
 };
 document.head.appendChild(s);
}
function curIdx(){
 var c=document.querySelectorAll('.qg .qn');
 for(var i=0;i<c.length;i++)if(c[i].classList.contains('cu'))return i;
 return -1;
}
try{if(typeof L1!=='undefined'&&L1.indexOf('MA')<0){L1.push('MA');L1.push('MB')}}catch(e){}
try{if(typeof CH!=='undefined'&&CH.indexOf('XA')<0){CH.push('XA');CH.push('XB');CH.push('XC')}}catch(e){}
var _lab=lab;
window.lab=lab=function(n){
 var m=mk(n);
 if(!m)return _lab(n);
 var k=String(n),nq=(BANK[k]&&BANK[k].length)||70;
 return '<button class="card" onclick="start(\''+k+'\')"><span class="cl">'+ico('flask')+'<span><b>'+m.t+'</b><br><span class="mute">'+nq+' '+t('qs')+' · 90 '+(ar()?'دقيقة':'min')+'</span></span></span><span class="st go">'+t('start')+'</span></button>';
};
var _chc=chc;
window.chc=chc=function(n){
 var m=mk(n);
 if(!m)return _chc(n);
 var k=String(n),nq=(BANK[k]&&BANK[k].length)||70;
 return '<button class="card" onclick="start(\''+k+'\')"><span class="cl">'+ico('flask')+'<span><b>'+m.t+'</b><br><span class="mute">'+nq+' '+t('qs')+' · 90 '+(ar()?'\u062f\u0642\u064a\u0642\u0629':'min')+'</span></span></span><span class="st go">'+t('start')+'</span></button>';
};
var _start=start;
window.start=start=function(n){
 var k=(n===undefined||n===null)?cur:n;
 if(mk(k)&&!BANK[k]){load(String(k),function(){start(k)});return}
 _start(n);
 if(mk(cur)&&left===D.length*60){left=TOTAL;runT()}
};
var _runT=runT;
window.runT=runT=function(){
 if(!mk(cur))return _runT();
 stopT();tick0=Date.now();
 tmr=setInterval(function(){
  var n=Date.now(),d=(n-tick0)/1000;tick0=n;
  if(paused||v!='quiz')return;
  left-=d;
  var e=$('#clk');
  if(left<=0){left=0;timeup=true;if(e){e.textContent=clk();e.className='low ot'}finish();return}
  if(e){e.textContent=clk();e.className=left<60?'low':''}
 },500);
};
var _pick=pick;
window.pick=pick=function(j){
 if(!mk(cur))return _pick(j);
 if(paused||timeup)return;
 var k=curIdx();
 if(k<0)return;
 ans[k]=j;render();
};
var _quiz=quiz;
window.quiz=quiz=function(){
 var h=_quiz.apply(this,arguments);
 if(!mk(cur)||typeof h!=='string')return h;
 h=h.replace(/class="opt (ok|bad)"/g,'class="opt sel"').replace(/ disabled/g,'');
 h=h.replace(/<button class="pz"[^>]*>[^<]*<\/button>/,'');
 return h;
};
var Q=window.__fqmk={mk:mk,TOTAL:TOTAL,ar:ar,keys:Object.keys(META)};
var _res=res;window.__fqmk._res=_res;
window.res=res=function(){
 var m=window.__fqmk.mk(cur);
 if(!m)return window.__fqmk._res();
 used=Math.round(window.__fqmk.TOTAL-left);
 var h=window.__fqmk._res();
 var cl=(typeof t==='function')?t('ch'):'Chapter';
 (window.__fqmk.keys||[]).forEach(function(kk){h=h.replace(new RegExp(cl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s+'+kk+'\\b'),m.t)});
 if(window.timeup)h=h.replace(/<button class="btn" onclick="start\(\)">[^<]*<\/button>/,'<p class="mklk">'+(window.__fqmk.ar()?'الوقت خلص والامتحان اتقفل. تم تسليم إجاباتك تلقائيًا.':'Time is up and the exam is closed. Your answers were submitted automatically.')+'</p>');
 return h;
};
var _render=render;window.__fqmk._render=_render;
window.render=render=function(){
 window.__fqmk._render.apply(this,arguments);
 if(window.__fqmk.mk(cur))setTimeout(function(){var b=document.querySelector('.fqban');if(b)b.remove()},0);
};
if(typeof v!=='undefined'&&v=='home')render();
}catch(e){console.error('mock',e)}
})();
