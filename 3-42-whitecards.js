// Stage 1: every item card (chapters, labs, mocks, blocks, subjects) is plain white with a
// neutral border - no per-subject / per-block colour tints. The menu boxes keep their colours.
// CSS only; no question content, order or answers are touched.
(function(){
try{
var st=document.createElement('style');
st.textContent='.card,.card.off,details .card,details.g .card,details.g.a .card,details.g.b .card,details.g.c .card,details.g.d .card,details.g.bk .card,details.y1 .card,details.y1 button.card,button.card'
+'{background:var(--card)!important;border:1px solid var(--line)!important;color:inherit!important}'
+'.card:hover{border-color:var(--acc)!important}'
+'.card.off{opacity:.75}';
document.head.appendChild(st);
}catch(e){console.error('whitecards',e)}
})();
