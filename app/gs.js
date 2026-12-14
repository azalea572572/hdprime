/* 흥덕프라임 · 깃허브 화면 다리 (12-14) · 앱스 스크립트 화면에서 쓰던 google.script.run 을 그대로 쓰게 흉내
   화면은 깃허브에서 바로 뜨고, 일은 앱(앱스 스크립트)에 POST 로 부탁 → 서버 [530] doPost 가 같은 api 함수를 부름
   앱 주소(배포 ID)는 이 저장소에 적지 않음 · 홈 아이콘(껍데기)이 기기에 적어 둔 것(hp_a)을 씀 */
(function(){
  var Q={}; try{ new URLSearchParams(location.search).forEach(function(v,k){ Q[k]=v; }); }catch(e){}
  window.HPQ=Q;
  var D=location.href.replace(/[?#].*$/,'').replace(/[^\/]*$/,'');
  window.HPG=function(p){ return D+p+'.html'; };
  var A=''; try{ if(Q.a&&/^[A-Za-z0-9_-]{20,}$/.test(Q.a)) localStorage.setItem('hp_a',Q.a); A=localStorage.getItem('hp_a')||''; }catch(e){ A=Q.a||''; }
  var EX='https://script.google.com/macros/s/'+A+'/exec';
  window.HPEX=EX;
  var MAP={tpad:'tpad',nbg:'nb',tgate:'tgate',kgate:'kgate'};
  /* 서버가 돌려준 앱스 스크립트 화면 주소 → 깃허브 화면 주소 (열쇠 주소·자료실은 그대로) */
  function fix(u){
    if(typeof u!=='string'||u.indexOf('https://script.google.com/macros/s/')!==0||u.indexOf('/exec?')<0) return u;
    var q=u.slice(u.indexOf('?')+1).split('#')[0], P=new URLSearchParams(q), pg=MAP[P.get('action')]||(P.has('tv')?'tv':'');
    if(!pg||P.get('key')) return u; return HPG(pg)+'?'+q;
  }
  window.HPFIX=fix;
  function walk(x,d){ if(d>6||x==null) return x; if(typeof x==='string') return fix(x);
    if(Array.isArray(x)){ for(var i=0;i<x.length;i++) x[i]=walk(x[i],d+1); return x; }
    if(typeof x==='object'){ for(var k in x) if(Object.prototype.hasOwnProperty.call(x,k)) x[k]=walk(x[k],d+1); } return x; }
  function post(f,a){
    return fetch(EX,{method:'POST',body:JSON.stringify({f:f,a:a}),redirect:'follow'})
      .then(function(r){ if(!r.ok) throw new Error('서버 '+r.status); return r.json(); })
      .then(function(o){ if(o&&o.err) throw new Error(o.err); return walk(o?o.r:null,0); })
      ;
  }
  window.HPPOST=post;
  function R(s,f,u){ return new Proxy({},{get:function(_,k){
    if(k==='withSuccessHandler') return function(h){ return R(h,f,u); };
    if(k==='withFailureHandler') return function(h){ return R(s,h,u); };
    if(k==='withUserObject') return function(o){ return R(s,f,o); };
    if(typeof k!=='string') return undefined;
    return function(){ var a=[].slice.call(arguments); post(k,a).then(function(r){ if(s) s(r,u); },function(e){ if(f) f(e,u); }); };
  }}); }
  window.google={script:{run:R(null,null,undefined),
    url:{getLocation:function(cb){ cb({hash:location.hash.replace(/^#/,''),parameter:Q,parameters:{}}); }},
    host:{close:function(){},setHeight:function(){},setWidth:function(){}}}};
})();
