/* compat guard: some patch files re-eval a function's own source with (0,eval).
   Once another patch has wrapped res, that source is an anonymous "function(){...}",
   which is a SyntaxError at statement position - it used to abort 8-fnd-data.js and
   1-sec.js completely, so the FND block card and the year/section lists vanished.
   Accept it as an expression, and keep window.res in sync when that is what it is. */
(function(){try{
var E=window.eval;
window.eval=function(s){
 if(typeof s==='string'&&/^\s*function\s*\(/.test(s)){
  var fn=(0,E)('('+s+')');
  try{if(typeof fn==='function'&&/\bcur\b/.test(s))window.res=fn}catch(e){}
  return fn;
 }
 return (0,E)(s);
};
}catch(e){}})();
// patch: multi-key answers, notes, reading section
const NOTES={"142": "Booklet key: A (or none). Checked: PAH and penicillin are organic anions secreted mainly in the proximal tubule, and the distal tubule secretes K+ and H+. Of the four options only A is a secreted substance, so A is the best answer.", "161": "Booklet key: D (the booklet shows it with a typing error). Checked: with no ADH, the thick ascending limb dilutes the fluid and has the lowest osmolality, so D is correct.", "281": "Booklet key: C (B could also be correct according to Dr. Olena slides). Checked: pelvic splanchnic nerves carry the parasympathetic supply that contracts the detrusor, so damage causes difficulty in urination (retention). C is the correct answer.", "398": "Booklet key: A+B. Checked: thin limbs of the loop of Henle are simple squamous and the thick ascending limb is simple cuboidal, and counter-current multiplication involves both. A and B are both accepted as correct.", "428": "Booklet key: A & E (double keyed). Checked: the inner medulla (and its tip, the papilla) contains only thin limbs of the loop of Henle. A and E are both accepted as correct.", "568": "Booklet key: C or D (double keyed). Checked: WT1 is needed for the metanephric mesenchyme to respond to the ureteric bud, so a knockdown in embryonic life gives a reduced kidney (hypoplasia or agenesis). C is the correct answer.", "672": "Booklet key: B & E. Checked: strictly the bladder base in females lies against the vagina and cervix. The booklet double keys B and E, so both B and E are accepted as correct."},ALT={"398": 1, "428": 4, "672": 4};
for(const k in NOTES)BR[k].x=NOTES[k];
// punctuation only: booklet question 1's stem ends with three stray backticks
BR[0].q=BR[0].q.replace(/\s*`+\s*$/,'');for(const k in ALT)BR[k].b=ALT[k];
BR[398].o[1]='Transitional epithelium';delete BR[398].b;BR[398].x='Booklet key: A+B. Checked: the active salt transport that drives the counter-current multiplier happens in the thick ascending limb, which is simple cuboidal. A is the correct answer.';
BR[428].o[4]='Medullary rays';delete BR[428].b;BR[428].x='Booklet key: A & E. Checked: the inner medulla contains only thin limbs of the loop of Henle. A is the correct answer.';
BR[672].o[4]='Pubic symphysis';delete BR[672].b;BR[672].x='Booklet key: B & E. Checked: of the options, the rectum is the structure that lies behind the female bladder (separated by the vagina and cervix). B is the correct answer.';
BR.forEach(q=>{delete q.x});
function oka(q,j){return j===q.a||(q.b!==undefined&&j===q.b)}
function nt(q){return `<div class="nt" dir="ltr"><b>Note:</b> ${q.x}</div>`}
const _st=document.createElement('style');_st.textContent='.nt{background:var(--warnbg);color:var(--warn);border-radius:10px;padding:10px 14px;margin:10px 0;font-size:15px;line-height:1.6}.rdimg{width:100%;display:block;border:1px solid var(--line);border-radius:8px;margin:8px 0 18px;background:#fff}.rdh{margin:22px 0 4px}';document.head.appendChild(_st);
function quiz(){const k=rem[0],q=D[k],a=D.length-rem.length+(done?1:0);const c=j=>done?(oka(q,j)?'ok':(j==ans[k]?'bad':'')):'';
const top=`<div class="tb"><span class="tm">⏱ <b id="clk"${left<60?' class="low"':''}>${clk()}</b></span><button class="pz" onclick="pz()">${paused?t('resume'):t('pause')}</button></div>`;
if(paused)return top+`<div class="pzb"><p>${t('paused')}</p><button class="btn" onclick="pz()">${t('resume')}</button></div>`;
return top+`<div class="prog"><div style="width:${a/D.length*100}%"></div></div><p class="mute">${t('q')} ${k+1} / ${D.length} · ${a} ${t('ansd')}</p><div class="qt" dir="ltr"><h2>${q.q}</h2>${q.i?`<img src="${q.i}" style="max-width:100%;border-radius:8px">`:''}${q.o.map((o,j)=>`<button class="opt ${c(j)}" onclick="pick(${j})" ${done?'disabled':''}><b>${'ABCDE'[j]}.</b><span>${o}</span></button>`).join('')}</div>${done&&q.x?nt(q):''}${done?`<button class="btn" onclick="next()">${rem.length==1?t('fin'):t('next')}</button>`:(rem.length>1?`<button class="btn alt" onclick="skip()">${t('skip')}</button>`:'')}`}
function rv(k){const q=D[k],p=ans[k];return `<div class="rv qt" dir="ltr"><p class="mute">${t('q')} ${k+1}${p===undefined?' · '+t('na'):''}</p><h2>${q.q}</h2>${q.i?`<img src="${q.i}" style="max-width:100%;border-radius:8px">`:''}${q.o.map((o,j)=>`<div class="opt ${oka(q,j)?'ok':(j===p?'bad':'')}"><b>${'ABCDE'[j]}.</b><span>${o}</span>${oka(q,j)?`<i class="tag">✓ ${t('corr')}</i>`:(j===p?`<i class="tag">${t('your')}</i>`:'')}</div>`).join('')}${q.x?nt(q):''}</div>`}
function res(){const w=D.map((q,k)=>k).filter(k=>!oka(D[k],ans[k])),sc=D.length-w.length;
return `<p class="mute">${cur=='R'?RN:t('ch')+' '+cur} · ${t('res')}${timeup?' · '+t('up'):''}</p><p class="score">${sc} / ${D.length}</p><p class="mute">${t('used')}: ${Math.floor(used/60)}:${String(used%60).padStart(2,'0')}</p><button class="btn" onclick="start()">${t('again')}</button><button class="btn alt" onclick="go('home')">${t('home')}</button>${w.length?`<h3>${t('rev')} (${w.length})</h3>`+w.map(rv).join(''):`<p>${t('none')}</p>`}`}
const RD=[["1-rd01.jpg", "s", 191, 194], ["2-rd02.jpg", "s", 195, 198], ["3-rd03.jpg", "s", 199, 202], ["4-rd04.jpg", "s", 203, 206], ["5-rd05.jpg", "s", 207, 210], ["6-rd06.jpg", "s", 211, 214], ["7-rd07.jpg", "s", 215, 218], ["8-rd08.jpg", "s", 219, 222], ["9-rd09.jpg", "s", 223, 226], ["10-rd10.jpg", "s", 227, 227], ["11-rd11.jpg", "o", 228, 231], ["12-rd12.jpg", "o", 232, 235], ["13-rd13.jpg", "o", 236, 239], ["14-rd14.jpg", "o", 240, 243], ["15-rd15.jpg", "o", 244, 247], ["16-rd16.jpg", "o", 248, 251], ["17-rd17.jpg", "o", 252, 255], ["18-rd18.jpg", "o", 256, 259], ["19-rd19.jpg", "o", 260, 263], ["20-rd20.jpg", "o", 264, 267], ["21-rd21.jpg", "o", 268, 271], ["22-rd22.jpg", "o", 272, 275], ["23-rd23.jpg", "o", 276, 279], ["24-rd24.jpg", "o", 280, 283], ["25-rd25.jpg", "o", 284, 287], ["26-rd26.jpg", "o", 288, 291], ["27-rd27.jpg", "o", 292, 294]];
function read(){const ar=L=='ar',pg=ar?'صفحات':'pages';let o=`<button class="btn alt" onclick="go('home')">${t('home')}</button><h1>Renal block - SAQ &amp; OSPE (reading)</h1><p class="mute">${ar?'قراءة فقط. صفحات من البوكليت بالترتيب. اضغط على الصورة لفتحها كبيرة.':'Reading only. Booklet pages in their original order. Tap an image to open it full size.'}</p>`;let s='';for(const r of RD){if(r[1]!=s){s=r[1];o+=`<h2 class="rdh">${s=='s'?'SAQ':'OSPE'}</h2>`}o+=`<p class="mute">${pg} ${r[2]}${r[3]>r[2]?' - '+r[3]:''}</p><a href="${r[0]}" target="_blank"><img class="rdimg" loading="lazy" src="${r[0]}" alt="${pg} ${r[2]}-${r[3]}"></a>`}return o}
FY.push(['Renal block 123 - SAQ & OSPE (reading)','book','read']);
const _fyc=fyc;fyc=function(x){if(x[2]=='read')return `<button class="card" onclick="go('read')"><span class="cl">${ico('book')}<span><b>${x[0]}</b><br><span class="mute">SAQ + OSPE · ${RD.length>0?'104 pages':''}</span></span></span><span class="st go">${t('start')}</span></button>`;return _fyc(x)};
function render(){const d=document.documentElement;d.lang=L;d.dir=L=='ar'?'rtl':'ltr';$('#lang').textContent=L=='ar'?'English':'العربية';contact();$('#app').innerHTML=v=='home'?home():'<div class="nw">'+{quiz,res,read}[v]()+'</div>'}
render();
