// Admin-only counter: how many distinct student accounts have ever logged in.
// Shown inside the Admin panel (which only the owner/admin can open). Excludes owner/admin accounts.
// Also counts every page open as one visit (server-side total) and shows the total in the same box.
(function(){
try{
  var SB='https://ckltdtdrektkjupjywgd.supabase.co/rest/v1/rpc/',KY='sb_publishable_uzJ-tolS1O9xkr8SKC_EjQ_G5Tonit3';
  function rpc(n,a){return fetch(SB+n,{method:'POST',keepalive:true,headers:{apikey:KY,'Content-Type':'application/json'},body:JSON.stringify(a||{})}).then(function(r){return r.json()})}
  // Count only student opens/logins (server checks the token belongs to fq001..fq200).
  function tok(){try{return localStorage.getItem('fq_token')}catch(e){return null}}
  function lv(t){try{rpc('log_visit',{t:t}).catch(function(){})}catch(e){}}
  (function(){var t=tok(); if(t){lv(t);return}
    var iv=setInterval(function(){var x=tok(); if(x){clearInterval(iv);lv(x)}},1000);})();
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
    var vc=a.querySelector('#fqvis');
    if(!vc){
      vc=document.createElement('div'); vc.id='fqvis';
      vc.style.cssText=c.style.cssText; vc.style.marginTop='0'; vc.textContent='Total site visits: ...';
      c.parentNode.insertBefore(vc,l);
      var tk=null; try{tk=localStorage.getItem('fq_token')}catch(e){}
      rpc('admin_visits',{t:tk}).then(function(r){ if(r&&r.ok)vc.textContent='Total site visits: '+r.n; else vc.textContent='Total site visits: unavailable'}).catch(function(){vc.textContent='Total site visits: unavailable'});
    }
    var txt='Student accounts that have logged in: '+n;
    if(c.textContent!==txt)c.textContent=txt;
  }
  new MutationObserver(function(){
    var a=document.getElementById('fqa'); if(a)upd(a);
  }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){console.error('admincount',e)}
})();
