// brand voice - plays Dr AO's recorded site name ("Faisal Q by Dr AO") when the header brand at the very top is pressed
// same pipeline as the card voice: one pre-rendered 1.75x clip (natural pitch, denoised, leading/trailing silence trimmed)
// decoded into memory while the page loads, audio unlocked on the first touch, so the sound starts on the press itself.
// Silent unless the brand button is pressed.
(function(){
var SRC='voice3/3-brand-175.mp3';
var AC=null,BUF=null,AB=null,SRCND=null,LOADING=false,PRIMED=false,PLAYS=0,TRIES=0;
function ctx(){
 if(AC)return AC;
 try{
  var C=window.AudioContext||window.webkitAudioContext;
  if(!C)return null;
  try{AC=new C({latencyHint:'interactive'})}catch(e){AC=new C()}
 }catch(e2){AC=null}
 return AC;
}
function decode(){
 var c=ctx();if(!c||!AB||BUF)return;
 try{
  var p=c.decodeAudioData(AB.slice(0),function(b){BUF=b},function(){});
  if(p&&p.then)p.then(function(b){BUF=b},function(){});
 }catch(e){}
}
function load(){
 if(LOADING||BUF)return;LOADING=true;
 try{
  fetch(SRC,{cache:'force-cache'}).then(function(r){return r.arrayBuffer()}).then(function(ab){AB=ab;LOADING=false;decode()}).catch(function(){LOADING=false});
 }catch(e){LOADING=false}
}
function prime(){
 var c=ctx();if(!c)return;
 try{if(c.state!=='running')c.resume()}catch(e){}
 if(!PRIMED){
  PRIMED=true;
  try{var b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}
 }
 if(!BUF){if(AB)decode();else load();}
}
function play(){
 var c=ctx();if(!c)return false;
 if(!BUF){
  if(TRIES++<8){if(AB)decode();else load();setTimeout(play,200)}
  return true;
 }
 TRIES=0;
 try{
  if(c.state!=='running'){try{c.resume()}catch(e){}}
  if(SRCND){try{SRCND.stop()}catch(e){}}
  var s=c.createBufferSource();
  s.buffer=BUF;s.connect(c.destination);
  s.start(0);
  SRCND=s;PLAYS++;
  return true;
 }catch(e){return false}
}
var UNLOCK=['touchstart','touchend','pointerdown','mousedown','keydown'];
function unlock(){for(var i=0;i<UNLOCK.length;i++)document.removeEventListener(UNLOCK[i],unlock,true);prime()}
for(var i=0;i<UNLOCK.length;i++)document.addEventListener(UNLOCK[i],unlock,true);
try{window.__brandVoice={state:function(){return{ac:AC?AC.state:null,buf:!!BUF,ab:!!AB,plays:PLAYS,primed:PRIMED}},ctx:ctx,buf:function(){return BUF}}}catch(e){}
load();
document.addEventListener('click',function(e){
 try{
  var el=e.target.closest&&e.target.closest('button.brand,.brand');
  if(!el)return;
  if(!play()){prime()}
 }catch(x){}
},true);
})();
