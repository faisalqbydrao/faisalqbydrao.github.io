// card voice v2 - plays Dr AO's recorded card name when a card, menu header or the language toggle is tapped (cards only, not questions)
// v2: the clips are pre-rendered into one 1.75x sprite (natural pitch, leading silence trimmed) that is decoded into memory
// while the page loads, and audio is unlocked on the first touch, so the sound starts on the tap itself instead of after a media load.
(function(){
var SPRITE='voice3/2-cards-175.mp3';
// [start second, length second] of each clip inside the sprite
var SEG={
"all-questions": [0.335, 0.983],
"anatomy": [1.518, 0.793],
"biochemistry": [2.511, 1.000],
"cases-all-subjects": [3.711, 3.041],
"chapter-1": [6.952, 0.752],
"chapter-10": [7.904, 0.780],
"chapter-11": [8.884, 0.910],
"chapter-12": [9.994, 1.112],
"chapter-14": [11.306, 0.879],
"chapter-18": [12.385, 1.006],
"chapter-19": [13.591, 0.843],
"chapter-20": [14.633, 0.899],
"chapter-21": [15.733, 0.939],
"chapter-22": [16.872, 0.926],
"chapter-23": [17.998, 1.035],
"chapter-24": [19.233, 1.114],
"chapter-26": [20.548, 1.018],
"chapter-28": [21.766, 1.069],
"chapter-4": [23.034, 0.800],
"chapter-6": [24.034, 1.024],
"chapter-7": [25.259, 0.912],
"chapter-8": [26.371, 1.173],
"chapter-9": [27.744, 1.036],
"cvp-block-112": [28.980, 1.686],
"cvp-reading": [30.866, 3.309],
"embryology": [34.375, 0.692],
"first-year": [35.267, 0.941],
"fnd-block-111": [36.409, 1.584],
"fnd-reading": [38.192, 3.476],
"foundation-upp": [41.869, 1.632],
"hematology": [43.700, 1.145],
"histology": [45.045, 0.915],
"hsf1-chapters": [46.160, 1.708],
"hsf1-labs": [48.068, 1.859],
"hsf2-chapters": [50.127, 1.753],
"hsf2-labs": [52.079, 1.596],
"lab-1": [53.876, 0.735],
"lab-10": [54.810, 0.769],
"lab-2": [55.779, 1.065],
"lab-3": [57.044, 1.023],
"lab-4": [58.267, 0.961],
"lab-5": [59.428, 0.996],
"lab-6": [60.624, 0.983],
"lab-7": [61.807, 0.835],
"lab-8": [62.841, 1.045],
"lab-9": [64.086, 0.745],
"langar": [65.031, 1.320],
"langen": [66.551, 0.911],
"physiology": [67.662, 0.935],
"renal-block-123": [68.797, 1.533],
"renal-reading": [70.530, 2.753]
};
var FM={"biochemistry": "56-biochemistry.mp3", "all-questions": "54-all-questions.mp3", "anatomy": "55-anatomy.mp3", "chapter-1": "58-chapter-1.mp3", "cases-all-subjects": "57-cases-all-subjects.mp3", "chapter-10": "59-chapter-10.mp3", "chapter-11": "60-chapter-11.mp3", "chapter-12": "61-chapter-12.mp3", "chapter-14": "62-chapter-14.mp3", "chapter-18": "63-chapter-18.mp3", "chapter-19": "64-chapter-19.mp3", "chapter-20": "65-chapter-20.mp3", "chapter-21": "66-chapter-21.mp3", "chapter-22": "67-chapter-22.mp3", "chapter-23": "68-chapter-23.mp3", "chapter-24": "69-chapter-24.mp3", "chapter-26": "70-chapter-26.mp3", "chapter-28": "71-chapter-28.mp3", "chapter-4": "72-chapter-4.mp3", "chapter-6": "73-chapter-6.mp3", "chapter-7": "74-chapter-7.mp3", "chapter-8": "75-chapter-8.mp3", "chapter-9": "76-chapter-9.mp3", "cvp-block-112": "77-cvp-block-112.mp3", "cvp-reading": "78-cvp-reading.mp3", "embryology": "79-embryology.mp3", "first-year": "80-first-year.mp3", "fnd-block-111": "81-fnd-block-111.mp3", "fnd-reading": "82-fnd-reading.mp3", "foundation-upp": "83-foundation-upp.mp3", "hematology": "84-hematology.mp3", "histology": "85-histology.mp3", "hsf1-chapters": "86-hsf1-chapters.mp3", "hsf1-labs": "87-hsf1-labs.mp3", "hsf2-chapters": "88-hsf2-chapters.mp3", "hsf2-labs": "89-hsf2-labs.mp3", "lab-1": "90-lab-1.mp3", "lab-10": "91-lab-10.mp3", "lab-2": "92-lab-2.mp3", "lab-3": "93-lab-3.mp3", "lab-4": "94-lab-4.mp3", "lab-5": "95-lab-5.mp3", "lab-6": "96-lab-6.mp3", "lab-7": "97-lab-7.mp3", "lab-9": "99-lab-9.mp3", "lab-8": "98-lab-8.mp3", "langar": "100-langar.mp3", "langen": "101-langen.mp3", "physiology": "102-physiology.mp3", "renal-block-123": "103-renal-block-123.mp3", "renal-reading": "104-renal-reading.mp3"};
var NM={'FND block 111':'fnd-block-111','CVP block 112':'cvp-block-112','Renal block 123':'renal-block-123','All questions':'all-questions','Anatomy':'anatomy','Histology':'histology','Embryology':'embryology','Physiology':'physiology','Biochemistry':'biochemistry','Hematology':'hematology'};
function key(el){
 if(el.id=='lang')return /^English/.test(el.textContent.trim())?'langen':'langar';
 var s=el.tagName=='SUMMARY'?el.textContent.replace(/\s+/g,' ').trim():((el.querySelector('b')||{}).textContent||'').replace(/\s+/g,' ').trim();
 if(!s)return null;
 if(el.tagName=='SUMMARY'){
  if(/UPP/.test(s))return 'foundation-upp';
  if(/^HSF 1 Chapters$/.test(s))return 'hsf1-chapters';
  if(/^HSF 1 Labs$/.test(s))return 'hsf1-labs';
  if(/^HSF 2 Chapters$/.test(s))return 'hsf2-chapters';
  if(/^HSF 2 Labs$/.test(s))return 'hsf2-labs';
  if(s=='1st year'||s=='\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0623\u0648\u0644\u0649')return 'first-year';
  return null}
 var m=s.match(/^(Chapter|\u0627\u0644\u0641\u0635\u0644)\s*(\d+)$/);if(m)return 'chapter-'+m[2];
 m=s.match(/^(Lab|\u0644\u0627\u0628)\s*(\d+)$/);if(m)return 'lab-'+m[2];
 if(/^FND block 111 - /.test(s))return 'fnd-reading';
 if(/^CVP block 112 - /.test(s))return 'cvp-reading';
 if(/^Renal block 123 - /.test(s))return 'renal-reading';
 if(/^SAQ, TBL/.test(s))return 'cases-all-subjects';
 return NM[s]||null}
var AC=null,BUF=null,AB=null,SRC=null,FA=null,ELS={},LOADING=false,PRIMED=false;

function ctx(){
 if(AC)return AC;
 try{
  var C=window.AudioContext||window.webkitAudioContext;
  if(!C)return null;
  try{AC=new C({latencyHint:'interactive'})}catch(e){AC=new C()}
 }catch(e2){AC=null}
 return AC;
}
// v2: the clips are pre-rendered into one 1.75x sprite (natural pitch, leading silence trimmed) that is decoded into memory
// while the page loads, and audio is unlocked on the first touch, so the sound starts on the tap itself instead of after a media load.
(function(){
var SPRITE='voice3/2-cards-175.mp3';
// [start second, length second] of each clip inside the sprite
var SEG={
"all-questions": [0.335, 0.983],
"anatomy": [1.518, 0.793],
"biochemistry": [2.511, 1.000],
"cases-all-subjects": [3.711, 3.041],
"chapter-1": [6.952, 0.752],
"chapter-10": [7.904, 0.780],
"chapter-11": [8.884, 0.910],
"chapter-12": [9.994, 1.112],
"chapter-14": [11.306, 0.879],
"chapter-18": [12.385, 1.006],
"chapter-19": [13.591, 0.843],
"chapter-20": [14.633, 0.899],
"chapter-21": [15.733, 0.939],
"chapter-22": [16.872, 0.926],
"chapter-23": [17.998, 1.035],
"chapter-24": [19.233, 1.114],
"chapter-26": [20.548, 1.018],
"chapter-28": [21.766, 1.069],
"chapter-4": [23.034, 0.800],
"chapter-6": [24.034, 1.024],
"chapter-7": [25.259, 0.912],
"chapter-8": [26.371, 1.173],
"chapter-9": [27.744, 1.036],
"cvp-block-112": [28.980, 1.686],
"cvp-reading": [30.866, 3.309],
"embryology": [34.375, 0.692],
"first-year": [35.267, 0.941],
"fnd-block-111": [36.409, 1.584],
"fnd-reading": [38.192, 3.476],
"foundation-upp": [41.869, 1.632],
"hematology": [43.700, 1.145],
"histology": [45.045, 0.915],
"hsf1-chapters": [46.160, 1.708],
"hsf1-labs": [48.068, 1.859],
"hsf2-chapters": [50.127, 1.753],
"hsf2-labs": [52.079, 1.596],
"lab-1": [53.876, 0.735],
"lab-10": [54.810, 0.769],
"lab-2": [55.779, 1.065],
"lab-3": [57.044, 1.023],
"lab-4": [58.267, 0.961],
"lab-5": [59.428, 0.996],
"lab-6": [60.624, 0.983],
"lab-7": [61.807, 0.835],
"lab-8": [62.841, 1.045],
"lab-9": [64.086, 0.745],
"langar": [65.031, 1.320],
"langen": [66.551, 0.911],
"physiology": [67.662, 0.935],
"renal-block-123": [68.797, 1.533],
"renal-reading": [70.530, 2.753]
};
var FM={"biochemistry": "56-biochemistry.mp3", "all-questions": "54-all-questions.mp3", "anatomy": "55-anatomy.mp3", "chapter-1": "58-chapter-1.mp3", "cases-all-subjects": "57-cases-all-subjects.mp3", "chapter-10": "59-chapter-10.mp3", "chapter-11": "60-chapter-11.mp3", "chapter-12": "61-chapter-12.mp3", "chapter-14": "62-chapter-14.mp3", "chapter-18": "63-chapter-18.mp3", "chapter-19": "64-chapter-19.mp3", "chapter-20": "65-chapter-20.mp3", "chapter-21": "66-chapter-21.mp3", "chapter-22": "67-chapter-22.mp3", "chapter-23": "68-chapter-23.mp3", "chapter-24": "69-chapter-24.mp3", "chapter-26": "70-chapter-26.mp3", "chapter-28": "71-chapter-28.mp3", "chapter-4": "72-chapter-4.mp3", "chapter-6": "73-chapter-6.mp3", "chapter-7": "74-chapter-7.mp3", "chapter-8": "75-chapter-8.mp3", "chapter-9": "76-chapter-9.mp3", "cvp-block-112": "77-cvp-block-112.mp3", "cvp-reading": "78-cvp-reading.mp3", "embryology": "79-embryology.mp3", "first-year": "80-first-year.mp3", "fnd-block-111": "81-fnd-block-111.mp3", "fnd-reading": "82-fnd-reading.mp3", "foundation-upp": "83-foundation-upp.mp3", "hematology": "84-hematology.mp3", "histology": "85-histology.mp3", "hsf1-chapters": "86-hsf1-chapters.mp3", "hsf1-labs": "87-hsf1-labs.mp3", "hsf2-chapters": "88-hsf2-chapters.mp3", "hsf2-labs": "89-hsf2-labs.mp3", "lab-1": "90-lab-1.mp3", "lab-10": "91-lab-10.mp3", "lab-2": "92-lab-2.mp3", "lab-3": "93-lab-3.mp3", "lab-4": "94-lab-4.mp3", "lab-5": "95-lab-5.mp3", "lab-6": "96-lab-6.mp3", "lab-7": "97-lab-7.mp3", "lab-9": "99-lab-9.mp3", "lab-8": "98-lab-8.mp3", "langar": "100-langar.mp3", "langen": "101-langen.mp3", "physiology": "102-physiology.mp3", "renal-block-123": "103-renal-block-123.mp3", "renal-reading": "104-renal-reading.mp3"};
var NM={'FND block 111':'fnd-block-111','CVP block 112':'cvp-block-112','Renal block 123':'renal-block-123','All questions':'all-questions','Anatomy':'anatomy','Histology':'histology','Embryology':'embryology','Physiology':'physiology','Biochemistry':'biochemistry','Hematology':'hematology'};
function key(el){
 if(el.id=='lang')return /^English/.test(el.textContent.trim())?'langen':'langar';
 var s=el.tagName=='SUMMARY'?el.textContent.replace(/\s+/g,' ').trim():((el.querySelector('b')||{}).textContent||'').replace(/\s+/g,' ').trim();
 if(!s)return null;
 if(el.tagName=='SUMMARY'){
  if(/UPP/.test(s))return 'foundation-upp';
  if(/^HSF 1 Chapters$/.test(s))return 'hsf1-chapters';
  if(/^HSF 1 Labs$/.test(s))return 'hsf1-labs';
  if(/^HSF 2 Chapters$/.test(s))return 'hsf2-chapters';
  if(/^HSF 2 Labs$/.test(s))return 'hsf2-labs';
  if(s=='1st year'||s=='\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0623\u0648\u0644\u0649')return 'first-year';
  return null}
 var m=s.match(/^(Chapter|\u0627\u0644\u0641\u0635\u0644)\s*(\d+)$/);if(m)return 'chapter-'+m[2];
 m=s.match(/^(Lab|\u0644\u0627\u0628)\s*(\d+)$/);if(m)return 'lab-'+m[2];
 if(/^FND block 111 - /.test(s))return 'fnd-reading';
 if(/^CVP block 112 - /.test(s))return 'cvp-reading';
 if(/^Renal block 123 - /.test(s))return 'renal-reading';
 if(/^SAQ, TBL/.test(s))return 'cases-all-subjects';
 return NM[s]||null}
var AC=null,BUF=null,AB=null,SRC=null,FA=null,ELS={},LOADING=false,PRIMED=false;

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
  fetch(SPRITE,{cache:'force-cache'}).then(function(r){return r.arrayBuffer()}).then(function(ab){AB=ab;LOADING=false;decode()}).catch(function(){LOADING=false});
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
function fallback(k){
 try{
  if(!FM[k])return;
  var a=ELS[k];
  if(!a){a=ELS[k]=new Audio('voice2/'+FM[k]);a.preload='auto'}
  if(FA){try{FA.pause()}catch(e){}}
  FA=a;try{a.currentTime=0}catch(e){}
  a.playbackRate=1.75;a.preservesPitch=true;a.mozPreservesPitch=true;a.webkitPreservesPitch=true;
  var p=a.play();if(p&&p.catch)p.catch(function(){});
 }catch(x){}
}
function play(k){
 if(window.__fqMuted&&window.__fqMuted())return;
 var c=ctx();
 if(c&&BUF&&SEG[k]){
  try{
   if(c.state!=='running'){try{c.resume()}catch(e){}}
   if(SRC){try{SRC.stop()}catch(e){}}
   var s=c.createBufferSource();
   s.buffer=BUF;s.connect(c.destination);
   s.start(0,SEG[k][0],SEG[k][1]);
   SRC=s;
   return;
  }catch(e){}
 }
 fallback(k);
}
var UNLOCK=['touchstart','touchend','pointerdown','mousedown','keydown'];
function unlock(){for(var i=0;i<UNLOCK.length;i++)document.removeEventListener(UNLOCK[i],unlock,true);prime()}
for(var i=0;i<UNLOCK.length;i++)document.addEventListener(UNLOCK[i],unlock,true);
try{window.__cardVoice={seg:SEG,state:function(){return{ac:AC?AC.state:null,buf:!!BUF,ab:!!AB}},ctx:ctx,buf:function(){return BUF}}}catch(e){}
load();
document.addEventListener('click',function(e){
 try{
  var el=e.target.closest&&e.target.closest('#lang,summary,.card');
  if(!el||(el.tagName=='SUMMARY'&&!el.parentNode.classList.contains('g')))return;
  if(el.tagName=='SUMMARY'&&el.parentNode.open)return;
  var k=key(el);
  if(!k||(!SEG[k]&&!FM[k]))return;
  play(k);
 }catch(x){}
},true);
})();
