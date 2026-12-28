(function(){
var d=document,h=d.documentElement,q=function(s){return Array.prototype.slice.call(d.querySelectorAll(s))};
function lang(l){h.dataset.l=l;h.lang=l;q('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===l))});try{localStorage.setItem('lang',l)}catch(e){}}
q('[data-lang]').forEach(function(b){b.onclick=function(){lang(b.dataset.lang)}});
var s;try{s=localStorage.getItem('lang')}catch(e){}
if(s==='tg'||(!s&&/^tg/.test(navigator.language||'')))lang('tg');
q('[data-f]').forEach(function(b){b.onclick=function(){var f=b.dataset.f;
q('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
q('[data-k]').forEach(function(x){x.hidden=f!=='all'&&x.dataset.k!==f})}});
var stop=d.querySelector('.stop'),paused=false;
function motion(p){paused=p;q('.an').forEach(function(i){i.src='g/'+i.dataset.n+(p?'-still':'')+'.webp'});
stop.querySelector('.en').textContent=p?'Play animations':'Pause animations';stop.querySelector('.tg').textContent=p?'Аниматсияро фаъол кун':'Аниматсияро боздор'}
stop.onclick=function(){motion(!paused)};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)motion(true);
})();
