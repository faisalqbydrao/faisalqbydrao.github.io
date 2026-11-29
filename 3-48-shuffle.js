// Random order of questions and of answer choices, per session, display only.
// Data, positions, saved progress and correct answers are untouched: every button still sends its
// original option index, and progress stays keyed by the original question position.
// Lab Mock A/B are not shuffled.
(function(){
try{
  if(window.__fqShuf)return; window.__fqShuf=1;
  var perms={};
  function isMock(){try{return String(cur)==='MA'||String(cur)==='MB'}catch(e){return false}}
  function shuf(n){var a=[],i,j,t;for(i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}return a}
  function curIdx(){var c=[].slice.call(document.querySelectorAll('.qg .qn')),i;for(i=0;i<c.length;i++)if(c[i].classList.contains('cu'))return i;return -1}
  function answered(){var n=0,k;for(k=0;k<D.length;k++)if(ans[k]!==undefined)n++;return n}
  var _nq=window.nextq;
  window.nextq=function(){
    if(isMock()||typeof D==='undefined'||!D||!D.length)return _nq.apply(this,arguments);
    var ci=curIdx(),un=[],k;
    for(k=0;k<D.length;k++)if(ans[k]===undefined&&k!==ci)un.push(k);
    if(!un.length)return _nq.apply(this,arguments);
    window.qgo(un[Math.floor(Math.random()*un.length)]);
  };
  var _s=window.start;
  window.start=start=function(n){
    perms={};
    var r=_s.apply(this,arguments);
    try{
      if(v==='quiz'&&!isMock()&&answered()===0&&curIdx()<=0&&D&&D.length>1){
        window.qgo(Math.floor(Math.random()*D.length));
      }
    }catch(e){}
    return r;
  };
  function tweak(){
    if(v!=='quiz'||isMock()||typeof D==='undefined'||!D||!D.length)return;
    var k=curIdx(); if(k<0)return;
    var opts=[].slice.call(document.querySelectorAll('#app .opt'));
    if(opts.length>1&&!opts[0].getAttribute('data-fqs')){
      var key=String(cur)+'|'+k;
      if(!perms[key]||perms[key].length!==opts.length)perms[key]=shuf(opts.length);
      var p=perms[key],par=opts[0].parentNode,anchor=opts[opts.length-1].nextSibling,L_='ABCDEF';
      p.forEach(function(orig,pos){
        var b=opts[orig];b.setAttribute('data-fqs','1');
        par.insertBefore(b,anchor);
        var lb=b.querySelector('b'); if(lb)lb.textContent=L_[pos]+'.';
      });
    }
    var m=document.querySelector('#app p.mute');
    if(m){
      var a=answered(),shown=Math.min(D.length,ans[k]!==undefined?Math.max(a,1):a+1);
      m.innerHTML=m.innerHTML.replace(/(\d+)(\s*\/\s*\d+)/,shown+'$2');
    }
  }
  var _r=window.render;
  window.render=render=function(){var r=_r.apply(this,arguments);try{tweak()}catch(e){console.error('shuf',e)}return r};
}catch(e){console.error('shuffle',e)}
})();
