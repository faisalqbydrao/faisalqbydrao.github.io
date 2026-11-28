// card voice: plays Dr AO's recorded card name when a card or menu header is tapped (cards only, not questions)
(function(){
var VK={'foundation-upp':1,'hsf1-chapters':1,'hsf1-labs':1,'hsf2-chapters':1,'hsf2-labs':1,'first-year':1,'fnd-block-111':1,'cvp-block-112':1,'renal-block-123':1,'anatomy':1,'histology':1,'embryology':1,'physiology':1,'biochemistry':1,'hematology':1,'all-questions':1};
[1,4,6,7,8,9,10,11,12,14].forEach(function(n){VK['chapter-'+n]=1});
for(var i=1;i<=8;i++)VK['lab-'+i]=1;
var NM={'FND block 111':'fnd-block-111','CVP block 112':'cvp-block-112','Renal block 123':'renal-block-123','All questions':'all-questions','Anatomy':'anatomy','Histology':'histology','Embryology':'embryology','Physiology':'physiology','Biochemistry':'biochemistry','Hematology':'hematology'};
function key(el){
 var s=el.tagName=='SUMMARY'?el.textContent.replace(/\s+/g,' ').trim():((el.querySelector('b')||{}).textContent||'').replace(/\s+/g,' ').trim();
 if(!s)return null;
 if(el.tagName=='SUMMARY'){
  if(/UPP/.test(s))return 'foundation-upp';
  if(/^HSF 1 Chapters$/.test(s))return 'hsf1-chapters';
  if(/^HSF 1 Labs$/.test(s))return 'hsf1-labs';
  if(/^HSF 2 Chapters$/.test(s))return 'hsf2-chapters';
  if(/^HSF 2 Labs$/.test(s))return 'hsf2-labs';
  if(s=='1st year'||s=='السنة الأولى')return 'first-year';
  return null}
 var m=s.match(/^(Chapter|الفصل)\s*(\d+)$/);if(m)return 'chapter-'+m[2];
 m=s.match(/^(Lab|لاب)\s*(\d+)$/);if(m)return 'lab-'+m[2];
 return NM[s]||null}
var au=null,FM={"anatomy": "1-anatomy.mp3", "all-questions": "2-all-questions.mp3", "biochemistry": "3-biochemistry.mp3", "chapter-1": "4-chapter-1.mp3", "chapter-10": "5-chapter-10.mp3", "chapter-11": "6-chapter-11.mp3", "chapter-12": "7-chapter-12.mp3", "chapter-14": "8-chapter-14.mp3", "chapter-4": "9-chapter-4.mp3", "chapter-6": "10-chapter-6.mp3", "chapter-7": "11-chapter-7.mp3", "chapter-8": "12-chapter-8.mp3", "chapter-9": "13-chapter-9.mp3", "cvp-block-112": "14-cvp-block-112.mp3", "embryology": "15-embryology.mp3", "first-year": "16-first-year.mp3", "fnd-block-111": "17-fnd-block-111.mp3", "foundation-upp": "18-foundation-upp.mp3", "hematology": "19-hematology.mp3", "histology": "20-histology.mp3", "hsf1-chapters": "21-hsf1-chapters.mp3", "hsf1-labs": "22-hsf1-labs.mp3", "hsf2-chapters": "23-hsf2-chapters.mp3", "hsf2-labs": "24-hsf2-labs.mp3", "lab-1": "25-lab-1.mp3", "lab-2": "26-lab-2.mp3", "lab-3": "27-lab-3.mp3", "lab-4": "28-lab-4.mp3", "lab-5": "29-lab-5.mp3", "lab-6": "30-lab-6.mp3", "lab-7": "31-lab-7.mp3", "lab-8": "32-lab-8.mp3", "physiology": "33-physiology.mp3", "renal-block-123": "34-renal-block-123.mp3"};
document.addEventListener('click',function(e){
 try{
  var el=e.target.closest&&e.target.closest('summary,.card');
  if(!el||(el.tagName=='SUMMARY'&&!el.parentNode.classList.contains('g')))return;
  var k=key(el);if(!k||!VK[k])return;
  if(au){au.pause()}
  au=new Audio('voice/'+FM[k]);
  var p=au.play();if(p&&p.catch)p.catch(function(){});
 }catch(x){}
},true);
})();

document.addEventListener('click',function(e){try{var b=e.target.closest&&e.target.closest('#lang');if(!b)return;var w=/^English/.test(b.textContent.trim())?'2-langen.mp3':'1-langar.mp3';if(window.__la)window.__la.pause();window.__la=new Audio('voice/'+w);var p=window.__la.play();if(p&&p.catch)p.catch(function(){})}catch(x){}},true);
