(function(){try{var U='https://ckltdtdrektkjupjywgd.supabase.co/rest/v1/rpc/',KY='sb_publishable_uzJ-tolS1O9xkr8SKC_EjQ_G5Tonit3',of=window.fetch.bind(window),ca={t:null,p:null};
window.__fqRoleP=function(){var t=null;try{t=localStorage.getItem('fq_token')}catch(e){}if(!t)return Promise.resolve(null);if(ca.t===t&&ca.p)return ca.p;ca.t=t;
ca.p=of(U+'check',{method:'POST',headers:{apikey:KY,'Content-Type':'application/json'},body:JSON.stringify({t:t})}).then(function(r){return r.json()}).then(function(c){if(c&&c.ok){window.__fqrole=c.role;return{role:c.role,username:c.username}}ca.p=null;return null}).catch(function(){ca.p=null;return null});return ca.p};
window.fetch=function(u,o){var s=typeof u==='string'?u:(u&&u.url)||'',m=s.match(/\/rpc\/(save_prog|load_prog)$/);if(!m)return of(u,o);
return window.__fqRoleP().then(function(c){if(c&&c.role==='owner'){if(m[1]=='load_prog'){try{localStorage.removeItem('fq_prog_v1_'+c.username)}catch(e){}}
return new Response(JSON.stringify(m[1]=='load_prog'?{ok:true,rows:{}}:{ok:true}),{status:200,headers:{'Content-Type':'application/json'}})}return of(u,o)})}}catch(e){console.error('fqrole',e)}})();
(function(){
var URL_='https://ckltdtdrektkjupjywgd.supabase.co',KEY='sb_publishable_uzJ-tolS1O9xkr8SKC_EjQ_G5Tonit3',TK='fq_token';
function rpc(n,a){return fetch(URL_+'/rest/v1/rpc/'+n,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify(a)}).then(function(r){return r.json()});}
var role='';
function gate(){return document.getElementById('fqg');}
function unlock(){var g=gate();if(g)g.remove();try{if(document.documentElement.className.indexOf('fq-auth')<0)document.documentElement.className+=' fq-auth'}catch(e){}var w=document.querySelector('.w');if(w)w.style.visibility='visible';bar();}
function bar(){if(document.getElementById('fqb'))return;var d=document.createElement('div');d.id='fqb';
if(role==='owner'){var a=document.createElement('button');a.textContent='Admin';a.onclick=admin;d.appendChild(a);}
var o=document.createElement('button');o.textContent='Logout';o.onclick=function(){rpc('logout',{t:localStorage.getItem(TK)}).finally(function(){localStorage.removeItem(TK);location.reload();});};d.appendChild(o);
(document.body||document.documentElement).appendChild(d);}
function wire(){var g=gate();if(!g)return;
var f=g.querySelector('form');if(!f||f.__fqWired)return;f.__fqWired=1;
f.onsubmit=function(ev){ev.preventDefault();var e=document.getElementById('fqe');e.textContent='...';
rpc('login',{u:document.getElementById('fqu').value,p:document.getElementById('fqp').value}).then(function(r){if(r&&r.ok){localStorage.setItem(TK,r.token);role=r.role;unlock();}else e.textContent='Wrong username or password';}).catch(function(){e.textContent='Connection error, try again';});};}
function admin(){var t=localStorage.getItem(TK);var a=document.createElement('div');a.id='fqa';a.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between"><b>Accounts</b><button id="fqx">Close</button></div><div style="margin:10px 0"><input id="fqnu" placeholder="new username"><input id="fqnp" placeholder="password"><button id="fqad">Add / reset</button></div><div id="fqm" style="min-height:18px;font-size:13px"></div><div id="fql"></div></div>';document.body.appendChild(a);
document.getElementById('fqx').onclick=function(){a.remove()};
function load(){rpc('admin_list',{t:t}).then(function(r){if(!r.ok)return;var h='<table><tr><th>User</th><th>Last login</th><th></th></tr>';r.rows.forEach(function(x){h+='<tr><td>'+x.username+(x.is_owner?' (owner)':'')+(x.active?'':' [disabled]')+'</td><td>'+(x.last_login?x.last_login.slice(0,16).replace('T',' '):'')+'</td><td>'+(x.is_owner?'':'<button data-a="d" data-u="'+x.username+'" style="background:#dc2626">Delete account</button>')+'</td></tr>';});document.getElementById('fql').innerHTML=h+'</table>';});}
document.getElementById('fql').onclick=function(ev){var b=ev.target;if(b.tagName!=='BUTTON')return;var u=b.dataset.u;if(b.dataset.a==='d'){if(!confirm('Delete '+u+'?'))return;rpc('admin_delete',{t:t,u:u}).then(load);}else rpc('admin_set_active',{t:t,u:u,a:b.dataset.v==='true'}).then(load);};
document.getElementById('fqad').onclick=function(){rpc('admin_add',{t:t,u:document.getElementById('fqnu').value,p:document.getElementById('fqnp').value}).then(function(r){document.getElementById('fqm').textContent=r.ok?'Saved':'Failed (password min 6 chars)';document.getElementById('fqnp').value='';load();});};
load();}
function start(){wire();var t=null;try{t=localStorage.getItem(TK)}catch(e){}
if(!t)return;
rpc('check',{t:t}).then(function(r){if(r&&r.ok){role=r.role;unlock();}else{try{localStorage.removeItem(TK)}catch(e){}try{document.documentElement.className=document.documentElement.className.replace(/\s*fq-auth/,'')}catch(e){}}}).catch(function(){try{document.documentElement.className=document.documentElement.className.replace(/\s*fq-auth/,'')}catch(e){}});}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
