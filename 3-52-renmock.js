// Renal block mocks: Mock A and Mock B, 100 questions each, 130 minutes.
// Same behaviour as the HSF 1 mocks (3-40-mock.js): no feedback while solving,
// the timer closes the exam when it ends, score and review list at the end.
// The two cards sit inside the Renal block group on the home screen.
// Nothing here touches an existing question, answer, order or saved progress.
(function(){
try{
if(window.__fqRenMock)return;
window.__fqRenMock=1;

var MIN=130;
var META={RNA:{t:'Mock A',src:'3-52-renmock-a-data.js',v:'RNMOCKA'},RNB:{t:'Mock B',src:'3-52-renmock-b-data.js',v:'RNMOCKB'}};
var loading={};
function mk(k){return META[String(k)]||null}
var ar=function(){return typeof L!=='undefined'&&L=='ar'};

// other patches ask this to decide "is this a mock?" (no option shuffle, no tap tones)
var _isMock=window.__fqIsMock;
window.__fqIsMock=function(k){
 try{return (typeof _isMock==='function'&&_isMock(k))||!!mk(k)}catch(e){return !!mk(k)}
};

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
  var data=window[m.v]||[];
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

// ---- the two cards, inside the Renal block group ----
function card(k){
 var m=mk(k),n=(BANK[k]&&BANK[k].length)||100;
 return '<button class="card" data-fqrn="1" onclick="start(\''+k+'\')"><span class="cl">'+ico('flask')
  +'<span><b>'+m.t+'</b><br><span class="mute">'+n+' '+t('qs')+' · '+MIN+' '+(ar()?'دقيقة':'min')+'</span></span></span>'
  +'<span class="st go">'+t('start')+'</span></button>';
}
function paint(){
 if(typeof v==='undefined'||v!=='home')return;
 if(typeof ico!=='function'||typeof t!=='function')return;
 var g=document.querySelector('details.g.bk.bR');
 if(!g||g.querySelector('[data-fqrn]'))return;
 var firstSub=g.querySelector('details.fqsub');
 var host=document.createElement('div');
 host.innerHTML=card('RNA')+card('RNB');
 while(host.firstChild){
  var node=host.firstChild;
  host.removeChild(node);
  if(firstSub)g.insertBefore(node,firstSub);else g.appendChild(node);
 }
}

// ---- exam engine, same rules as the other mocks ----
var _start=window.start;
window.start=start=function(n){
 var k=(n===undefined||n===null)?cur:n;
 if(mk(k)&&!BANK[k]){load(String(k),function(){start(k)});return}
 _start(n);
 if(mk(cur)&&left===D.length*60){left=MIN*60;runT()}
};

var _runT=window.runT;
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

var _pick=window.pick;
window.pick=pick=function(j){
 if(!mk(cur))return _pick(j);
 if(paused||timeup)return;
 var k=curIdx();
 if(k<0)return;
 ans[k]=j;
 render();
};

var _quiz=window.quiz;
window.quiz=quiz=function(){
 var h=_quiz.apply(this,arguments);
 if(!mk(cur)||typeof h!=='string')return h;
 h=h.replace(/class="opt (ok|bad)"/g,'class="opt sel"').replace(/ disabled/g,'');
 return h;
};

// The result screen is wrapped through window.__fqrn on purpose: another patch
// re-evaluates this function's own source in global scope, so it must only use
// globals and window properties, never closure variables.
var Q=window.__fqrn={mk:mk,MIN:MIN};
Q._res=window.res;
window.res=res=function(){
 var m=window.__fqrn.mk(cur);
 if(!m)return window.__fqrn._res();
 var rtl=(typeof L!=='undefined'&&L=='ar');
 try{used=Math.max(0,Math.round(window.__fqrn.MIN*60-left))}catch(e){}
 var h=window.__fqrn._res();
 try{h=h.replace(/(Chapter|\u0627\u0644\u0641\u0635\u0644)\s*RN[AB]\b/g,m.t)}catch(e){}
 if(timeup){
  h='<p class="mklk">'+(rtl?'الوقت خلص والامتحان اتقفل. تم تسليم إجاباتك تلقائيًا.':'Time is up and the exam is closed. Your answers were submitted automatically.')+'</p>'+h;
 }
 return h;
};

var _render=window.render;
if(typeof _render==='function')window.render=render=function(){
 var o=_render.apply(this,arguments);
 try{paint()}catch(e){}
 return o;
};
setInterval(function(){try{paint()}catch(e){}},1500);
paint();
}catch(e){console.error('renmock',e)}
})();
