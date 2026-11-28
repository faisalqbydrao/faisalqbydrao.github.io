// neon contact banner between the bio card and the question cards (AR/EN), self-contained patch
(function(){
try{
T.ar.bnr='للشرح تواصل مع دكتور AO اضغط هنا';
T.en.bnr='For explanations, contact Dr AO - tap here';
var st=document.createElement('style');
st.textContent='.lay{grid-template-areas:"hero" "side" "bnr" "main"}'
+'.lay>.bnr{grid-area:bnr}'
+'.bnr{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;padding:15px 18px;border-radius:14px;background:#3dff5f;color:#052d10;border:1.5px solid #19c840;font:700 clamp(15px,4.6vw,19px) \'Readex Pro\',sans-serif;text-decoration:none;text-align:center;animation:bnrp 1.7s ease-in-out infinite}'
+'.bnr svg{width:22px;height:22px;fill:currentColor;flex:none}'
+'@keyframes bnrp{0%,100%{opacity:1;box-shadow:0 0 18px 3px rgba(61,255,95,.75),0 0 42px 8px rgba(61,255,95,.35)}50%{opacity:.45;box-shadow:0 0 4px 1px rgba(61,255,95,.25)}}'
+'@media(min-width:820px){.lay{grid-template-areas:"hero side" "bnr side" "main side";grid-template-rows:auto auto 1fr}}'
+'@media (prefers-reduced-motion:reduce){.bnr{animation:none!important}}';
document.head.appendChild(st);
window.bnr=function(){var d=PHONE.replace(/\D/g,''),w='https://wa.me/'+d+'?text='+encodeURIComponent(t('bkm'));return '<a class="bnr" href="'+w+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+WAP+'"/></svg><span>'+t('bnr')+'</span></a>'};
var _h=window.home;
window.home=home=function(){
 var h=_h();
 return h.replace('</aside>','</aside>'+window.bnr());
};
if(typeof v!=='undefined'&&v=='home')render();
}catch(e){console.error('banner',e)}
})();
