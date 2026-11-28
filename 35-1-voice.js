// card voice: plays Dr AO's recorded card name when a card, menu header or the language toggle is tapped (cards only, not questions)
(function(){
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
var au=null, cache={};
Object.keys(FM).forEach(function(k){var a=new Audio('voice2/'+FM[k]);a.preload='auto';cache[k]=a;});
document.addEventListener('click',function(e){
 try{
  var el=e.target.closest&&e.target.closest('#lang,summary,.card');
  if(!el||(el.tagName=='SUMMARY'&&!el.parentNode.classList.contains('g')))return;
  var k=key(el);if(!k||!FM[k])return;
  if(au){au.pause()}
  au=cache[k];
  au.currentTime=0;
  au.playbackRate=1.5;
  au.preservesPitch=true;
  au.mozPreservesPitch=true;
  au.webkitPreservesPitch=true;
  var p=au.play();if(p&&p.catch)p.catch(function(){});
 }catch(x){}
},true);
})();
