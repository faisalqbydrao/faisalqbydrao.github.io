// Day / night toggle in the top bar, next to the mute (sound) button.
// Switches the site's own light / dark palette by setting data-theme on <html>
// and remembers the choice on this device (localStorage fq_theme).
// No question content, order, answers or progress is touched.
(function(){try{
var K='fq_theme';
var T=function(e,a){return typeof L!=='undefined'&&L=='ar'?a:e};
var root=document.documentElement;
var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.8v2.1M12 19.1v2.1M4.7 12H2.6M21.4 12h-2.1M6.9 6.9 5.4 5.4M18.6 18.6l-1.5-1.5M17.1 6.9l1.5-1.5M5.4 18.6l1.5-1.5"></path></svg>';
var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M20.4 14.6A8.6 8.6 0 1 1 9.4 3.6a6.9 6.9 0 0 0 11 11z"></path></svg>';
function stored(){try{return localStorage.getItem(K)}catch(e){return null}}
function sys(){try{return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){return 'light'}}
function cur(){return root.getAttribute('data-theme')||sys()}
var s0=stored();if(s0==='dark'||s0==='light')root.setAttribute('data-theme',s0);
var st=document.createElement('style');
st.textContent='@media (max-width:480px){header .hr{gap:5px}#fqmute{padding:6px 6px!important}#fqtheme{padding:6px 6px!important}#lang{padding:6px 9px!important}}';
document.head.appendChild(st);
var b=document.createElement('button');
b.id='fqtheme';b.type='button';b.className='lang';
b.style.cssText='display:inline-flex;align-items:center;justify-content:center;padding:6px 12px;flex:0 0 auto;';
function upd(){
 var nx=cur()==='dark'?'light':'dark';
 b.innerHTML=nx==='dark'?MOON:SUN;
 var t=nx==='dark'?T('Switch to night mode','التبديل للوضع الليلي'):T('Switch to day mode','التبديل للوضع النهاري');
 b.title=t;b.setAttribute('aria-label',t);
 b.setAttribute('aria-pressed',cur()==='dark'?'true':'false');
}
b.onclick=function(){
 var nx=cur()==='dark'?'light':'dark';
 root.setAttribute('data-theme',nx);
 try{localStorage.setItem(K,nx)}catch(e){}
 upd();
};
function place(){
 var m=document.getElementById('fqmute');
 if(m&&m.parentNode){if(b.parentNode!==m.parentNode||b.previousSibling!==m)m.parentNode.insertBefore(b,m.nextSibling);upd();return true}
 var hr=document.querySelector('header .hr');
 if(hr){hr.appendChild(b);upd();return true}
 return false;
}
if(!place()){var n=0,iv=setInterval(function(){if(place()||++n>40)clearInterval(iv)},250)}
setInterval(function(){if(!document.getElementById('fqtheme'))place()},5000);
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(!stored())upd()})}catch(e){}
}catch(e){console.error('theme',e)}})();
