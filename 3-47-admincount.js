// Admin-only counter: how many distinct student accounts have ever logged in.
// Shown inside the Admin panel (which only the owner/admin can open). Excludes owner/admin accounts.
(function(){
try{
  var EX=['abdulsalam','hady.holaiel','yarayara','ahmed.othman'];
  function upd(a){
    var l=a.querySelector('#fql'); if(!l)return;
    var rows=l.querySelectorAll('tr'); if(rows.length<2)return;
    var n=0;
    for(var i=1;i<rows.length;i++){
      var td=rows[i].querySelectorAll('td'); if(td.length<2)continue;
      var raw=td[0].textContent;
      var u=raw.replace(/\(owner\)/g,'').replace(/\[disabled\]/g,'').trim().toLowerCase();
      var owner=/\(owner\)/.test(raw);
      var ll=td[1].textContent.trim();
      if(ll&&!owner&&EX.indexOf(u)<0)n++;
    }
    var c=a.querySelector('#fqcnt');
    if(!c){
      c=document.createElement('div'); c.id='fqcnt';
      c.style.cssText='margin:6px 0 10px;padding:10px 12px;border-radius:10px;background:#ecfeff;border:1px solid #67e8f9;font:600 14px system-ui,sans-serif;color:#0f172a';
      l.parentNode.insertBefore(c,l);
    }
    var txt='Student accounts that have logged in: '+n;
    if(c.textContent!==txt)c.textContent=txt;
  }
  new MutationObserver(function(){
    var a=document.getElementById('fqa'); if(a)upd(a);
  }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){console.error('admincount',e)}
})();
