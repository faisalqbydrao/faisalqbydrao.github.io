// voice mute toggle - small speaker button next to the language button.
// When muted, none of Dr AO's recorded voices play anywhere on the site (cards, menus, site title, language toggle).
// It gates the browser's audio playback entry points (Web Audio buffer start + HTMLAudio play), so every
// recorded-voice path is covered without touching the voice scripts. The muted icon shows in red.
// The choice is remembered on the device (localStorage fq_mute).
(function(){
var KEY='fq_mute';
function muted(){try{return localStorage.getItem(KEY)=='1'}catch(e){return false}}
window.__fqMuted=muted;
var BLOCKED=0;
try{
 var _start=AudioBufferSourceNode.prototype.start;
 AudioBufferSourceNode.prototype.start=function(){if(muted()){BLOCKED++;return}return _start.apply(this,arguments)};
}catch(e){}
try{
 if(window.Audio&&Audio.prototype&&Audio.prototype.play){
  var _play=Audio.prototype.play;
  Audio.prototype.play=function(){if(muted()){BLOCKED++;return Promise.resolve()}return _play.apply(this,arguments)};
 }
}catch(e){}
var IC_ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';
var IC_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M16 9l6 6M22 9l-6 6"/></svg>';
function quiet(){[window.__cardVoice,window.__brandVoice].forEach(function(x){try{var c=x&&x.ctx&&x.ctx();if(c&&c.suspend)c.suspend()}catch(e){}})}
function wake(){[window.__cardVoice,window.__brandVoice].forEach(function(x){try{var c=x&&x.ctx&&x.ctx();if(c&&c.resume)c.resume()}catch(e){}})}
var btn=document.createElement('button');
btn.className='lang';
btn.id='fqmute';
btn.type='button';
btn.style.cssText='display:inline-flex;align-items:center;justify-content:center;padding:6px 12px;flex:none';
function paint(){
 var m=muted();
 btn.innerHTML=m?IC_OFF:IC_ON;
 btn.style.color=m?'var(--bad)':'';
 btn.setAttribute('aria-pressed',m?'true':'false');
 var lb=m?'Unmute voice · \u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0635\u0648\u062a':'Mute voice · \u0643\u062a\u0645 \u0627\u0644\u0635\u0648\u062a';
 btn.setAttribute('aria-label',lb);btn.title=lb;
}
btn.addEventListener('click',function(e){
 e.stopPropagation();
 try{localStorage.setItem(KEY,muted()?'0':'1')}catch(x){}
 paint();
 if(muted())quiet();else wake();
});
function place(){
 var l=document.getElementById('lang');
 if(l&&l.parentNode&&!document.getElementById('fqmute')){l.parentNode.insertBefore(btn,l.nextSibling);paint();return true}
 return !!document.getElementById('fqmute');
}
if(!place()){
 var n=0,h=setInterval(function(){if(place()||++n>40)clearInterval(h)},250);
}
paint();
window.__fqMute={state:function(){return{muted:muted(),placed:!!document.getElementById('fqmute'),blocked:BLOCKED}}};
})();
