// Rate-the-site section (bottom of the home page) + owner-only Messages panel.
// Students: pick 1-5 stars (counts visible to every logged-in user) and send a private note.
// Owner: red "Messages" button next to Admin/Logout with an unread badge; notes are readable only by the owner.
// All data goes through SECURITY DEFINER rpc functions; no question, answer, order or progress is touched.
(function(){try{
var SB='https://ckltdtdrektkjupjywgd.supabase.co/rest/v1/rpc/',KY='sb_publishable_uzJ-tolS1O9xkr8SKC_EjQ_G5Tonit3';
function tok(){try{return localStorage.getItem('fq_token')}catch(e){return null}}
function rpc(n,a,k){k=k||0;return fetch(SB+n,{method:'POST',headers:{apikey:KY,'Content-Type':'application/json'},body:JSON.stringify(a||{})}).then(function(r){return r.json()}).catch(function(e){if(k>=2)throw e;return new Promise(function(r){setTimeout(r,700)}).then(function(){return rpc(n,a,k+1)})})}
function ar(){return typeof L!=='undefined'&&L=='ar'}
function T(e,a){return ar()?a:e}
var st=document.createElement('style');
st.textContent='#fqr{margin:26px 0 18px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink)}'
+'#fqr h3{margin:0 0 4px;font-size:1.1rem}#fqr .rs{font-size:12.5px;color:var(--mute);margin:0 0 10px}'
+'#fqr .rr{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin:5px 0;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--ink);font:inherit;cursor:pointer;text-align:start}'
+'#fqr .rr:disabled{cursor:default;opacity:.9}#fqr .rr.on{border-color:var(--acc);background:rgba(14,124,134,.12)}'
+'#fqr .rr .sx{color:#f59e0b;letter-spacing:2px;font-size:17px;white-space:nowrap;direction:ltr}#fqr .rr .sx i{color:#cbd5e1;font-style:normal}'
+'#fqr .rr .rl{display:flex;flex-direction:column;gap:1px}#fqr .rr .lb{font-size:13px;font-weight:700;color:var(--ink)}'
+'#fqr .rr .ct{margin-inline-start:auto;font-weight:700;color:var(--mute);white-space:nowrap}'
+'#fqr textarea{width:100%;box-sizing:border-box;min-height:84px;margin-top:12px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;resize:vertical}'
+'#fqr .sd{margin-top:8px;padding:9px 18px;border:0;border-radius:10px;background:var(--acc);color:#fff;font:inherit;font-weight:700;cursor:pointer}#fqr .sd:disabled{opacity:.6}'
+'#fqr .ms{font-size:13px;margin-top:6px;min-height:18px}'
+'#fqb .fqn{background:#dc2626!important;opacity:1!important;position:relative;font-weight:700}'
+'#fqb .fqn b{display:inline-block;min-width:18px;height:18px;line-height:18px;margin-inline-start:6px;padding:0 5px;border-radius:9px;background:#fff;color:#dc2626;font-size:12px;text-align:center;box-sizing:border-box}'
+'#fqn{position:fixed;inset:0;z-index:2147483600;background:#000a;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#0f172a}'
+'#fqn .box{width:min(600px,94vw);max-height:88vh;overflow:auto;background:#fff;border-radius:12px;padding:14px}'
+'#fqn .it{border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin:8px 0}#fqn .it.nw{border-color:#dc2626;background:#fef2f2}'
+'#fqn .it .hd{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:#475569;margin-bottom:4px}'
+'#fqn .it p{margin:0;white-space:pre-wrap;word-break:break-word;font-size:15px}'
+'#fqn button{padding:6px 10px;border:0;border-radius:8px;background:#334155;color:#fff;cursor:pointer;font-size:13px}';
document.head.appendChild(st);
var S=window.__fqrS=window.__fqrS||{c:null,mine:null,owner:false,sent:0,busy:0};
var LB={5:['Excellent','ممتاز'],4:['Very good','جيد جدا'],3:['Good','جيد'],2:['Fair','مقبول'],1:['Poor','ضعيف']};
function setMsg(t,c){S.msg=[t,c];var m=document.getElementById('fqrm');if(m){m.style.color=c;m.textContent=t}}
function render(){
 var sec=document.getElementById('fqr');if(!sec)return;
 var c=S.c||{1:0,2:0,3:0,4:0,5:0},h='';
 h+='<h3>'+T('Rate DR AO site','قيم موقع DR AO')+'</h3>';
 h+='<div class="rs">'+(S.owner?T('Owner view: ratings from students','عرض المالك: تقييمات الطلاب'):T('Tap your rating. You can change it any time.','اضغط على تقييمك. تقدر تغيره في أي وقت.'))+'</div>';
 for(var n=5;n>=1;n--){
  var s='';for(var i=1;i<=5;i++)s+=i<=n?'★':'<i>★</i>';
  h+='<button type="button" class="rr'+(S.mine===n?' on':'')+'" data-n="'+n+'"'+(S.owner?' disabled':'')+'><span class="rl"><span class="lb">'+LB[n][ar()?1:0]+'</span><span class="sx">'+s+'</span></span><span class="ct">'+(c[n]||0)+'</span></button>';
 }
 if(!S.owner){
  h+='<textarea id="fqrt" maxlength="1000" placeholder="'+T('Write a note for Dr A.O (private, only he can read it)','اكتب ملاحظة للدكتور (خاصة، هو بس اللي يقراها)')+'"></textarea>';
  h+='<button type="button" class="sd" id="fqrs">'+T('Send','إرسال')+'</button><div class="ms" id="fqrm"></div>';
 }
 sec.dir=ar()?'rtl':'ltr';sec.innerHTML=h;
 var t2=document.getElementById('fqrt');if(t2&&S.draft)t2.value=S.draft;
 var m2=document.getElementById('fqrm');if(m2&&S.msg){m2.style.color=S.msg[1];m2.textContent=S.msg[0]}
}
var rt=0;
function load(){var t=tok();
 if(!t){if(rt++<1200)setTimeout(load,250);return}
 rpc('rating_summary',{t:t}).then(function(r){if(r&&r.ok){S.c=r.c;S.mine=r.mine;S.owner=!!r.owner;rt=0;render()}else if(rt++<40){setTimeout(load,2000)}}).catch(function(){if(rt++<40)setTimeout(load,2500)})
}
function mount(){
 try{
  if(typeof v==='undefined'||v!=='home'){return}
  if(document.getElementById('fqr'))return;
  var lay=document.querySelector('#app .lay')||document.getElementById('app');if(!lay)return;
  var sec=document.createElement('section');sec.id='fqr';lay.appendChild(sec);
  sec.oninput=function(ev){if(ev.target.id==='fqrt')S.draft=ev.target.value};
  sec.onclick=function(ev){
   var b=ev.target.closest&&ev.target.closest('.rr');
   if(b&&!S.owner){var n=+b.dataset.n,t=tok();S.mine=n;render();rpc('rate_site',{t:t,s:n}).then(function(){load()}).catch(function(){});return}
   if(ev.target.id==='fqrs'){
    var ta=document.getElementById('fqrt'),txt=(ta.value||'').trim();S.msg=null;
    if(!txt){setMsg(T('Write something first.','اكتب ملاحظتك الأول.'),'#b91c1c');return}
    var btn=ev.target;btn.disabled=true;
    rpc('send_feedback',{t:tok(),b:txt}).then(function(r){
     ev.target.disabled=false;
     if(r&&r.ok){S.draft='';var t3=document.getElementById('fqrt');if(t3)t3.value='';setMsg(T('Sent. Thank you!','تم الإرسال. شكرا ليك!'),'#15803d')}
     else{setMsg(r&&r.error==='limit'?T('You reached the message limit.','وصلت للحد الأقصى من الرسائل.'):T('Could not send. Try again.','تعذر الإرسال. حاول تاني.'),'#b91c1c')}
    }).catch(function(){ev.target.disabled=false;setMsg(T('Connection error.','مشكلة في الاتصال.'),'#b91c1c')});
   }
  };
  render();load();
 }catch(e){}
}
// ---- owner-only Messages button
var badge=0;
function setBadge(n){badge=n;var b=document.querySelector('#fqb .fqn');if(!b)return;b.innerHTML='Messages'+(n>0?'<b>'+(n>99?'99+':n)+'</b>':'')}
function ensureBtn(){
 var bar=document.getElementById('fqb');if(!bar||document.querySelector('#fqb .fqn'))return;
 // the gate script adds an Admin button only for the owner
 var isOwner=[].some.call(bar.querySelectorAll('button'),function(x){return x.textContent==='Admin'});
 if(!isOwner)return;
 var b=document.createElement('button');b.className='fqn';b.type='button';
 var lg=[].filter.call(bar.querySelectorAll('button'),function(x){return x.textContent==='Logout'})[0];
 bar.insertBefore(b,lg||null);setBadge(badge);b.onclick=openPanel;poll();
}
function poll(){var t=tok();if(!t)return;rpc('admin_feedback_count',{t:t}).then(function(r){if(r&&r.ok)setBadge(r.n)}).catch(function(){})}
setInterval(function(){if(document.querySelector('#fqb .fqn')&&!document.hidden)poll()},60000);
function openPanel(){
 var t=tok(),a=document.createElement('div');a.id='fqn';
 a.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;align-items:center"><b>Messages from students</b><button id="fqnx">Close</button></div><div id="fqnl" style="margin-top:6px;font-size:14px">...</div></div>';
 document.body.appendChild(a);
 a.onclick=function(ev){if(ev.target===a||ev.target.id==='fqnx')a.remove()};
 rpc('admin_feedback',{t:t}).then(function(r){
  var l=document.getElementById('fqnl');if(!l)return;
  if(!r||!r.ok){l.textContent='Could not load.';return}
  if(!r.rows.length){l.textContent='No messages yet.';return}
  l.textContent='';
  r.rows.forEach(function(x){
   var it=document.createElement('div');it.className='it'+(x.r?'':' nw');
   var hd=document.createElement('div');hd.className='hd';
   var u=document.createElement('span');u.textContent=x.u+(x.r?'':'  (new)');
   var d=document.createElement('span');try{d.textContent=new Date(x.at).toLocaleString()}catch(e){d.textContent=x.at}
   hd.appendChild(u);hd.appendChild(d);
   var p=document.createElement('p');p.textContent=x.b;p.dir='auto';
   var del=document.createElement('button');del.textContent='Delete';del.style.cssText='margin-top:6px;background:#dc2626';
   del.onclick=function(){if(!confirm('Delete this message?'))return;rpc('admin_feedback_del',{t:t,i:x.id}).then(function(){it.remove()})};
   it.appendChild(hd);it.appendChild(p);it.appendChild(del);l.appendChild(it);
  });
  rpc('admin_feedback_read',{t:t}).then(function(){setBadge(0)});
 }).catch(function(){var l=document.getElementById('fqnl');if(l)l.textContent='Could not load.'});
}
function tick(){mount();ensureBtn()}
function boot(){var a=document.getElementById('app');if(!a){setTimeout(boot,300);return}
 new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});
 var _l=typeof L!=='undefined'?L:null;
 setInterval(function(){try{if(typeof L!=='undefined'&&L!==_l){_l=L;render()}}catch(e){}},700);
 tick()}
boot();
}catch(e){console.error('rating',e)}
})();
