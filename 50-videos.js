// «فيديوهات الشرح»: one folder on the home page with an ad card for every chapter and lab.
// Each card: poster image, chapter/lab name under it, and a WhatsApp CTA button under that.
// Read-only addition: no question, answer, order, login or progress code is touched.
(function(){try{
// >>> The CTA destination lives here — one value, swap it to change every button <<<
var FQV_WA='201019711572'; // wa.me number for «اضغط هنا لطلب الفيديوهات ومعرفة السعر»

function ar(){return typeof L!=='undefined'&&L=='ar'}
function T(e,a){return ar()?a:e}
var WAICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
// [image file, English name, Arabic name, key used in the prefilled WhatsApp message]
var HSF1CH=[1,4,6,7,8,9,10,11,12,14];
function cards(term,list,prefix){var r=[];list.forEach(function(n){
 var en=term[0]+' '+n,arN=term[1]+' '+n;
 r.push({img:'ad-'+prefix+'-'+term[2]+n+'.jpg',en:en,ar:arN,tag:en+' ('+prefix.toUpperCase().replace('HSF','HSF ')+')'});
});return r}
var BLOCKS=[
 {img:'ad-blk-fnd.jpg',en:'FND block 111',ar:'بلوك FND 111'},
 {img:'ad-blk-cvp.jpg',en:'CVP block 112',ar:'بلوك CVP 112'},
 {img:'ad-blk-renal.jpg',en:'Renal block 123',ar:'بلوك Renal 123'}
];
var GROUPS=[
 {h:['HSF 1 · Chapters','HSF 1 · الفصول'],c:cards(['Chapter','الفصل','ch'],HSF1CH,'hsf1')}
];
function msg(tag){return 'مرحبًا دكتور AO، أريد طلب فيديوهات شرح «'+tag+'» ومعرفة السعر.'}
function cardHTML(x){
 var nm=T(x.en,x.ar);
 return '<div class="fqv-card"><img class="fqv-shot" src="'+x.img+'" alt="'+x.en+'" loading="lazy" data-full="'+x.img+'">'
 +'<div class="fqv-name">'+nm+'</div>'
 +'<div class="fqv-hint">'+T('Tap the poster to see it larger','اضغط على الصورة لتكبيرها')+'</div>'
 +'<a class="fqv-cta" href="https://wa.me/'+FQV_WA+'?text='+encodeURIComponent(msg(x.tag))+'" target="_blank" rel="noopener">'+WAICON+'<span>'+T('Tap here to order the videos & see the price','اضغط هنا لطلب الفيديوهات ومعرفة السعر')+'</span></a></div>';
}
function blockHTML(x){
 var nm=T(x.en,x.ar);
 return '<div class="fqv-card"><img class="fqv-shot" src="'+x.img+'" alt="'+x.en+'" loading="lazy" data-full="'+x.img+'">'
 +'<div class="fqv-name">'+nm+'</div>'
 +'<div class="fqv-hint">'+T('Tap the poster to see it larger','اضغط على الصورة لتكبيرها')+'</div>'
 +'<a class="fqv-cta" href="https://wa.me/'+FQV_WA+'?text='+encodeURIComponent('مرحبًا دكتور AO، أريد فيديوهات شرح «'+x.en+'» ومعرفة السعر.')+'" target="_blank" rel="noopener">'+WAICON+'<span>'+T('Tap here to order the videos & see the price','اضغط هنا لطلب الفيديوهات ومعرفة السعر')+'</span></a></div>';
}
function sectionHTML(){
 var g='';
 GROUPS.forEach(function(gr){
  g+='<div class="fqv-gh">'+T(gr.h[0],gr.h[1])+'</div><div class="fqv-grid">'+gr.c.map(cardHTML).join('')+'</div>';
 });
 return '<details class="g v" id="fqvideos"><summary class="gs"><span class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="15" height="14" rx="3"/><path d="M17.5 10.5l4-2.5v8l-4-2.5"/></svg></span><span>'+T('Explanation videos for HSF1','فيديوهات الشرح · HSF1')+'</span></summary><div class="fqv-wrap"><details class="fqv-yb"><summary>'+T('Explanation videos for 1st year','فيديوهات شرح للسنة الأولى')+'</summary><div class="fqv-blocks">'+BLOCKS.map(blockHTML).join('')+'</div></details>'+g+'</div></details>';
}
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
var st=document.createElement('style');
st.textContent=
 'details.g.v{--c:#b8860b}'
+'.fqv-wrap{padding:4px 2px 10px}'
+'.fqv-yb{margin:2px 2px 10px;border:1px solid rgba(184,134,11,.45);background:linear-gradient(180deg,#fdf7e8,#fbf0d8);border-radius:12px;overflow:hidden}'
+'.fqv-yb>summary{cursor:pointer;list-style:none;padding:11px 12px;color:#12233a;text-align:center;font-weight:700;font-size:14.5px;display:flex;align-items:center;justify-content:center;gap:8px}'
+'.fqv-yb>summary::-webkit-details-marker{display:none}'
+'.fqv-yb>summary::after{content:"\\25BE";font-size:12px;color:#9a6d12;transition:transform .2s}'
+'.fqv-yb[open]>summary::after{transform:rotate(180deg)}'
+'.fqv-blocks{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;padding:4px 10px 12px}'
+'.fqv-gh{margin:14px 2px 8px;font-weight:700;font-size:14px;color:var(--mute)}'
+'.fqv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:12px}'
+'@media(min-width:700px){.fqv-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}}'
+'.fqv-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:8px}'
+'.fqv-card img{width:100%;border-radius:9px;display:block;aspect-ratio:910/1600;object-fit:cover;background:#0a142e}'
+'\n.fqv-shot{cursor:zoom-in}'
+'.fqv-hint{margin-top:-2px;font-size:11.5px;color:var(--mute);text-align:center}'
+'#fqv-lb{position:fixed;inset:0;background:rgba(6,14,30,.95);display:none;align-items:center;justify-content:center;z-index:2147483000;padding:10px;cursor:zoom-out}'
+'#fqv-lb.on{display:flex}'
+'#fqv-lb img{max-width:100%;max-height:90vh;width:auto;height:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)}'
+'#fqv-lb .fqv-lb-x{position:absolute;top:12px;right:12px;background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:999px;width:40px;height:40px;font-size:19px;line-height:1;cursor:pointer}'
+'#fqv-lb .fqv-lb-t{position:absolute;bottom:8px;left:0;right:0;text-align:center;color:#e7eefc;font-size:12.5px;opacity:.85}'
+'.fqv-name{text-align:center;font-weight:700;font-size:15px;color:#12263a}'
+'.fqv-cta{display:flex;align-items:center;justify-content:center;gap:7px;background:linear-gradient(90deg,#ecc987,#f7d677 45%,#ecc987);color:#12233d;border-radius:10px;padding:9px 6px;font-size:12.5px;font-weight:700;text-decoration:none;text-align:center;line-height:1.35}'
+'.fqv-cta svg{width:17px;height:17px;fill:#12233d;flex:none}'
+'.fqv-cta:active{filter:brightness(.94)}';
document.head.appendChild(st);
var FQV_OPEN=false;
function place(){
 if(typeof v==='undefined'||v!=='home')return;
 var mc=document.querySelector('.mainc');if(!mc)return;
 var old=document.getElementById('fqvideos');
 if(old&&old.isConnected)return; // already placed: never rebuild (keeps the folder open)
 var el=html(sectionHTML());
 el.open=FQV_OPEN;
 el.addEventListener('toggle',function(){FQV_OPEN=el.open});
 var r=document.getElementById('fqr');
 if(r&&r.parentNode)r.parentNode.insertBefore(el,r);else mc.appendChild(el);
}
function html(s){var d=document.createElement('div');d.innerHTML=s;return d.firstChild}
function hook(){
 if(typeof render!=='function'||render.__fqv)return typeof render==='function';
 var _r=render;var w=function(){_r.apply(this,arguments);try{place()}catch(e){}};w.__fqv=1;
 window.render=render=w;return true;
}
setInterval(function(){try{hook();place()}catch(e){}},1500);
document.addEventListener('toggle',function(e){var t=e.target;if(t&&t.id==='fqvideos')FQV_OPEN=t.open},true);
hook();place();
}catch(e){console.error('fqvideos',e)}})();
