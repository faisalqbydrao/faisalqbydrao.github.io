// Instant tap tones in normal chapters: a pleasant "ding" for a correct answer, a short low tone for a wrong one.
// Generated in the page with WebAudio (no files, no voice). Silent when the header sound button is muted.
// Mocks are skipped. Display/audio only: answers, order and progress are untouched.
(function(){
try{
  if(window.__fqTones)return;
  var info=window.__fqTones={n:0,last:'',skipped:''};
  var ctx=null;
  function muted(){try{return typeof window.__fqMuted==='function'?window.__fqMuted():localStorage.getItem('fq_mute')=='1'}catch(e){return false}}
  function ac(){
    if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}
    if(ctx.state==='suspended'&&ctx.resume)ctx.resume();
    return ctx;
  }
  function note(c,f,t0,dur,type,vol,f2){
    var o=c.createOscillator(),g=c.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t0);
    if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
    g.gain.setValueAtTime(0.0001,t0);
    g.gain.exponentialRampToValueAtTime(vol,t0+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
    o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+dur+0.03);
  }
  function tone(ok){
    if(muted()){info.skipped='muted';return}
    var c=ac();if(!c)return;
    var t=c.currentTime+0.005;
    if(ok){note(c,1318.5,t,0.32,'sine',0.20);note(c,1975.5,t+0.09,0.42,'sine',0.16)}
    else{note(c,233,t,0.26,'sawtooth',0.10,150);note(c,175,t+0.12,0.3,'square',0.07,110)}
    info.n++;info.last=ok?'ding':'fail';info.skipped='';
  }
  function isMock(){try{return window.__fqIsMock?window.__fqIsMock(cur):(String(cur)==='MA'||String(cur)==='MB')}catch(e){return false}}
  function curIdx(){var c=[].slice.call(document.querySelectorAll('.qg .qn')),i;for(i=0;i<c.length;i++)if(c[i].classList.contains('cu'))return i;return -1}
  var _p=window.pick;
  window.pick=pick=function(j){
    try{
      var k=curIdx();
      if(k>=0&&!isMock()&&(typeof paused==='undefined'||!paused)&&typeof ans!=='undefined'&&ans[k]===undefined&&typeof D!=='undefined'&&D&&D[k]){
        var q=D[k],A=[].concat(q.a),ok=A.indexOf(j)>=0||(q.b!==undefined&&j===q.b);
        tone(ok);
      }
    }catch(e){}
    return _p.apply(this,arguments);
  };
}catch(e){console.error('tones',e)}
})();
