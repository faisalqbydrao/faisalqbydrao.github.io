// Stage 1: every item card (chapters, labs, mocks, blocks, subjects) is plain white with a
// neutral border - no per-subject / per-block colour tints - in light AND dark theme.
// Text inside a card is forced to the light-theme ink so it stays readable on white.
// CSS only; no question content, order or answers are touched.
// It also loads 3-43-progbar.js (the "solved X of Y" line + green/red bar).
(function(){
try{
var st=document.createElement('style');
st.textContent=
'.card,.card.off,details .card,details.g .card,details.g.a .card,details.g.b .card,details.g.c .card,details.g.d .card,details.g.bk .card,details.y1 .card,details.y1 button.card,button.card'
+'{background:#fff!important;border:1px solid #d5dfe5!important;color:#12263a!important}'
+'.card b,.card .cl,.card .st:not(.go){color:#12263a!important}'
+'.card .mute{color:#5d6f7e!important}'
+'.card:hover{border-color:#0e7c86!important}'
+'.card.off{opacity:.75}'
+'details.g.bk .card,details.g.bk button.card,details.g.bk .card.off{border:1px solid #d5dfe5!important}';
document.head.appendChild(st);
}catch(e){console.error('whitecards',e)}
try{
['3-43-progbar.js?v=5','3-44-theme.js?v=4','3-45-nest.js?v=3','3-46-back.js?v=4','3-47-admincount.js?v=3','3-48-shuffle.js?v=3','3-49-tones.js?v=3','3-50-finish.js?v=4','3-51-rating.js?v=5','3-52-renmock.js?v=1'].forEach(function(src){
var s=document.createElement('script');s.src=src;document.head.appendChild(s)});
}catch(e){console.error('whitecards-load',e)}
})();
