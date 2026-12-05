// «فيديوهات الشرح»: two folders on the home page.
//  1) Explanation videos for 1st year: one ad card per block (FND 111, CVP 112, Renal 123).
//  2) Explanation videos for HSF1: one ad card per chapter.
// Each card: poster image (tap to enlarge), name under it, WhatsApp CTA under that.
// Read-only addition: no question, answer, order, login or progress code is touched.
(function(){try{
// >>> The CTA destination lives here — one value, swap it to change every button <<<
var FQV_WA='201019711572'; // wa.me number for «اضغط هنا لطلب الفيديوهات ومعرفة السعر»

function ar(){return typeof L!=='undefined'&&L=='ar'}
function T(e,a){return ar()?a:e}
var WAICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
var ICOV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="15" height="14" rx="3"/><path d="M17.5 10.5l4-2.5v8l-4-2.5"/></svg>';
var ICOB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/></svg>';

var HSF1CH=[1,4,6,7,8,9,10,11,12,14];
function chapterCards(){return HSF1CH.map(function(n){
 return {img:'ad-hsf1-ch'+n+'.jpg',en:'Chapter '+n,ar:'الفصل '+n,tag:'Chapter '+n+' (HSF 1)'};
})}
var BLOCKS=[
 {img:'ad-blk-fnd.jpg',en:'FND block 111',ar:'بلوك FND 111'},
 {img:'ad-blk-cvp.jpg',en:'CVP block 112',ar:'بلوك CVP 112'},
 {img:'ad-blk-renal.jpg',en:'Renal block 123',ar:'بلوك Renal 123'}
];

function msg(tag){return 'مرحبًا دكتور AO، أريد فيديوهات شرح «'+tag+'» ومعرفة السعر.'}
function cardHTML(x){
 return '<div class="fqv-card"><img class="fqv-shot" src="'+x.img+'" alt="'+x.en+'" loading="lazy" data-full="'+x.img+'">'
 +'<div class="fqv-name">'+T(x.en,x.ar)+'</div>'
 +'<div class="fqv-hint">'+T('Tap the poster to see it larger','اضغط على الصورة لتكبيرها')+'</div>'
 +'<a class="fqv-cta" href="https://wa.me/'+FQV_WA+'?text='+encodeURIComponent(msg(x.tag||x.en))+'" target="_blank" rel="noopener">'+WAICON
 +'<span>'+T('Tap here to order the videos & see the price','اضغط هنا لطلب الفيديوهات ومعرفة السعر')+'</span></a></div>';
}
function folder(id,icon,title,cards,openFlag){
 return '<details class="g v" id="'+id+'"><summary class="gs"><span class="ci">'+icon+'</span><span>'+title+'</span></summary>'
 +'<div class="fqv-wrap"><div class="fqv-grid">'+cards.map(cardHTML).join('')+'</div></div></details>';
}
var HSF2CH=[18,19,20,21,22,23,24,26,28]; // HSF 2 chapters, from the page's own list
var HSF2LAB=[1,2,3,4,5,6,7,8,9,10];       // HSF 2 labs
function slotCard(en,arName){
 return '<div class="fqv-card"><div class="fqv-slot">'+T('Soon','قريبًا')+'</div>'
 +'<div class="fqv-name">'+T(en,arName)+'</div></div>';
}
function hsf2chCards(){return HSF2CH.map(function(n){
 return {img:'ad-hsf2-ch'+n+'.jpg',en:'Chapter '+n,ar:'الفصل '+n,tag:'Chapter '+n+' (HSF 2)'};
})}
function hsf2HTML(){
 var ch=hsf2chCards().map(cardHTML).join('');
 var lab=HSF2LAB.map(function(n){return slotCard('Lab '+n,'لاب '+n)}).join('');
 return '<details class="g v" id="fqvhsf2"><summary class="gs"><span class="ci">'+ICOV+'</span><span>'+T('Explanation videos for HSF2','فيديوهات الشرح · HSF2')+'</span></summary>'
 +'<div class="fqv-wrap">'
 +'<div class="fqv-gh">'+T('HSF 2 · Chapters','HSF 2 · الفصول')+'</div><div class="fqv-grid">'+ch+'</div>'
 +'<div class="fqv-gh">'+T('HSF 2 · Labs','HSF 2 · اللابات')+'</div><div class="fqv-grid">'+lab+'</div>'
 +'</div></details>';
}
function yearHTML(open){return folder('fqv1y',ICOV,T('Explanation videos for 1st year','فيديوهات شرح للسنة الأولى'),BLOCKS,open)}
function labCards(){return [1,2,3,4,5,6,7,8].map(function(n){
 return {img:'ad-hsf1-lab'+n+'.jpg',en:'Lab '+n,ar:'لاب '+n,tag:'Lab '+n+' (HSF 1)'};
})}
function hsfHTML(open){
 var ch=chapterCards().map(cardHTML).join('');
 var lab=labCards().map(cardHTML).join('');
 return '<details class="g v" id="fqvhsf1"><summary class="gs"><span class="ci">'+ICOV+'</span><span>'+T('Explanation videos for HSF1','فيديوهات الشرح · HSF1')+'</span></summary>'
 +'<div class="fqv-wrap">'
 +'<div class="fqv-gh">'+T('HSF 1 · Chapters','HSF 1 · الفصول')+'</div><div class="fqv-grid">'+ch+'</div>'
 +'<div class="fqv-gh">'+T('HSF 1 · Labs','HSF 1 · اللابات')+'</div><div class="fqv-grid">'+lab+'</div>'
 +'</div></details>';
}

var st=document.createElement('style');
st.textContent=
 'details.g.v{--c:#2ee06b}'
+'.fqv-wrap{padding:4px 2px 10px}'
+'.fqv-gh{margin:14px 2px 8px;font-weight:700;font-size:14px;color:var(--mute)}'
+'.fqv-slot{width:100%;aspect-ratio:910/1600;border:1.5px dashed var(--line);border-radius:9px;display:flex;align-items:center;justify-content:center;background:#f7fafb;color:var(--mute);font-size:13px}'
+'.fqv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:12px}'
+'@media(min-width:700px){.fqv-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}}'
+'.fqv-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:8px}'
+'.fqv-card img{width:100%;border-radius:9px;display:block;aspect-ratio:910/1600;object-fit:cover;background:#0a142e}'
+'.fqv-shot{cursor:zoom-in}'
+'.fqv-name{text-align:center;font-weight:700;font-size:15px;color:#12263a}'
+'.fqv-hint{margin-top:-2px;font-size:11.5px;color:var(--mute);text-align:center}'
+'.fqv-cta{display:flex;align-items:center;justify-content:center;gap:7px;background:linear-gradient(90deg,#ecc987,#f7d677 45%,#ecc987);color:#12233d;border-radius:10px;padding:9px 6px;font-size:12.5px;font-weight:700;text-decoration:none;text-align:center;line-height:1.35}'
+'.fqv-cta svg{width:17px;height:17px;fill:#12233d;flex:none}'
+'.fqv-cta:active{filter:brightness(.94)}'
+'#fqv-lb{position:fixed;inset:0;background:rgba(6,14,30,.95);display:none;align-items:center;justify-content:center;z-index:2147483000;padding:10px;cursor:zoom-out}'
+'#fqv-lb.on{display:flex}'
+'#fqv-lb img{max-width:100%;max-height:90vh;width:auto;height:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)}'
+'#fqv-lb .fqv-lb-x{position:absolute;top:12px;right:12px;background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:999px;width:40px;height:40px;font-size:19px;line-height:1;cursor:pointer}'
+'#fqv-lb .fqv-lb-t{position:absolute;bottom:8px;left:0;right:0;text-align:center;color:#e7eefc;font-size:12.5px;opacity:.85}';
document.head.appendChild(st);

// --- big view: tap any poster to open it full screen ---
function lb(){
 var o=document.getElementById('fqv-lb');
 if(o)return o;
 o=document.createElement('div');o.id='fqv-lb';
 o.innerHTML='<img alt=""><button type="button" class="fqv-lb-x" aria-label="close">\u2715</button><div class="fqv-lb-t"></div>';
 document.body.appendChild(o);
 return o;
}
function openLB(src,alt){
 var o=lb();var im=o.querySelector('img');
 im.src=src;im.alt=alt||'';
 o.querySelector('.fqv-lb-t').textContent=T('Tap anywhere to close','اضغط في أي مكان للإغلاق');
 o.classList.add('on');
 document.documentElement.style.overflow='hidden';
}
function closeLB(){
 var o=document.getElementById('fqv-lb');
 if(!o)return;
 o.classList.remove('on');
 o.querySelector('img').removeAttribute('src');
 document.documentElement.style.overflow='';
}
document.addEventListener('click',function(e){
 var t=e.target;if(!t)return;
 if(t.id==='fqv-lb'||(t.parentNode&&t.parentNode.id==='fqv-lb'&&t.tagName!=='BUTTON')){closeLB();return;}
 if(t.classList&&t.classList.contains('fqv-lb-x')){closeLB();return;}
 if(t.classList&&t.classList.contains('fqv-shot')){openLB(t.getAttribute('data-full')||t.src,t.alt);}
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.keyCode===27)closeLB()});

// --- placement: two independent folders, both kept open state across re-renders ---
var OPEN={fqv1y:false,fqvhsf1:false,fqvhsf2:false};
function keepOpen(el,id){
 el.open=!!OPEN[id];
 el.addEventListener('toggle',function(){OPEN[id]=el.open});
}
function place(){
 if(typeof v==='undefined'||v!=='home')return;
 var mc=document.querySelector('.mainc');if(!mc)return;
 var have=document.getElementById('fqv1y')&&document.getElementById('fqvhsf1')&&document.getElementById('fqvhsf2');
 if(have&&have.isConnected)return; // already placed: never rebuild
 var els=[['fqvhsf1',hsfHTML(OPEN.fqvhsf1)],['fqvhsf2',hsf2HTML()],['fqv1y',yearHTML(OPEN.fqv1y)]];
 // top level on the home page: after the 1st-year card, before the rating box when it is there
 var anchor=null;
 for(var i=0;i<mc.children.length;i++){
  var c=mc.children[i];
  if(/Rate DR AO|قيم موقع/.test(c.textContent||'')){anchor=c;break;}
 }
 els.forEach(function(pair){
  var el=html(pair[1]);
  if(pair[0]!=='fqvhsf2')keepOpen(el,pair[0]);
  if(anchor&&anchor.parentNode===mc)mc.insertBefore(el,anchor);else mc.appendChild(el);
 });
}
function html(s){var d=document.createElement('div');d.innerHTML=s;return d.firstChild}
function hook(){
 if(typeof render!=='function'||render.__fqv)return typeof render==='function';
 var _r=render;var w=function(){_r.apply(this,arguments);try{place()}catch(e){}};w.__fqv=1;
 window.render=render=w;return true;
}
setInterval(function(){try{hook();place()}catch(e){}},1500);
hook();place();
}catch(e){console.error('fqvideos',e)}})();
