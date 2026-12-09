// Back arrow: one step back to the previous screen (Home button stays as is).
// Keeps a small history of screens. No question content, order, answers or progress is touched.
(function(){
try{
  if(window.__fqBack)return; window.__fqBack=1;
  var stack=[],skip=false,_go=window.go;
  var st=document.createElement('style');
  st.textContent='.fqback{display:inline-flex;align-items:center;gap:6px;margin:0 0 12px;margin-inline-end:8px;padding:9px 16px;border-radius:10px;border:1px solid #d5dfe5;background:#fff;color:#12263a;font:600 15px inherit;cursor:pointer;vertical-align:top}.fqback:hover{border-color:#0e7c86}';
  document.head.appendChild(st);
  function snap(){
    var d=[].slice.call(document.querySelectorAll('#app details')).map(function(x){return x.open});
    return {v:v,RB:window.RB,d:d,y:window.scrollY};
  }
  window.go=go=function(x){
    if(!skip){
      if(x==='home'){stack=[]}
      else if(x!==v&&!(v==='quiz'&&x==='res')&&!(v==='res'&&x==='quiz')){
        stack.push(snap()); if(stack.length>40)stack.shift();
      }
    }
    return _go.apply(this,arguments);
  };
  window.fqBack=function(){
    if(!stack.length)return;
    try{
      if(v==='quiz'&&isMock()&&!timeup){
        var arq=(typeof L!=='undefined'&&L=='ar');
        if(!window.confirm(arq?'متأكد إنك عايز تخرج من الامتحان؟':'Are you sure you want to leave the mock exam?'))return;
      }
    }catch(e){}
    var s=stack.pop(); if(!s)return;
    skip=true;
    try{ if(s.RB!==undefined)window.RB=s.RB; go(s.v); }finally{ skip=false; }
    function fix(){
      if(s.v==='home'){
        var ds=document.querySelectorAll('#app details');
        s.d.forEach(function(o,i){ if(ds[i])ds[i].open=o; });
      }
      window.scrollTo(0,s.y||0);
    }
    fix(); setTimeout(fix,80);
  };
  function isMock(){try{return window.__fqIsMock?window.__fqIsMock(cur):(String(cur)==='MA'||String(cur)==='MB')}catch(e){return false}}
  function addBtn(){
    if(v==='home'||!stack.length)return;
    var nw=document.querySelector('#app .nw'); if(!nw||nw.querySelector('.fqback'))return;
    var b=document.createElement('button');
    b.className='fqback'; b.type='button';
    var ar=(typeof L!=='undefined'&&L=='ar');
    b.setAttribute('aria-label',ar?'رجوع':'Back');
    b.textContent=ar?'→ رجوع':'← Back';
    b.onclick=function(){window.fqBack()};
    nw.insertBefore(b,nw.firstChild);
  }
  var _r=window.render;
  window.render=render=function(){ var r=_r.apply(this,arguments); addBtn(); fixSel(); return r; };
  // Mocks: highlight only the option the student chose (not the correct one too).
  function fixSel(){
    try{
      if(!isMock())return;
      var c=document.querySelectorAll('.qg .qn'),k=-1;
      for(var i=0;i<c.length;i++)if(c[i].classList.contains('cu')){k=i;break}
      if(k<0||typeof ans==='undefined'||ans[k]===undefined)return;
      var o=document.querySelectorAll('#app button.opt');
      for(var j=0;j<o.length;j++)if(j!==ans[k])o[j].classList.remove('sel');
    }catch(e){}
  }
  addBtn();
}catch(e){console.error('back',e)}
})();
