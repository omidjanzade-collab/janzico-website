(function(){
var d=document;
d.addEventListener('click',function(e){d.querySelectorAll('details.pop[open]').forEach(function(p){if(!p.contains(e.target)||e.target.closest('details.pop div a'))p.open=false})});
d.addEventListener('keydown',function(e){if(e.key==='Escape')d.querySelectorAll('details.pop[open]').forEach(function(p){p.open=false;p.firstElementChild.focus()})});
var m=d.querySelector('.map');if(m)d.querySelectorAll('.markets li').forEach(function(l,i){var t=[m.querySelectorAll('.way')[i],m.querySelectorAll('.pin')[i]];['mouseenter','mouseleave'].forEach(function(e,k){l.addEventListener(e,function(){m.classList.toggle('pick',!k);t.forEach(function(q){q&&q.classList.toggle('on',!k)})})})});
var n=navigator.connection||{};
if(window.fetch&&window.IntersectionObserver&&!n.saveData&&!/2g|3g/.test(n.effectiveType||'')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('load',function(){d.querySelectorAll('video[data-src]').forEach(function(v){
var got=0,ready=0,see=0,off=0,p=v.nextElementSibling;
p.onclick=function(){off=!off;p.classList.toggle('off',off);off?v.pause():v.play()};
new IntersectionObserver(function(e){see=e[0].isIntersecting;if(ready){see&&!off?v.play().catch(function(){}):v.pause();return}
if(!see||got)return;got=1;fetch(v.dataset.src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){v.muted=true;v.src=URL.createObjectURL(b);return v.play()}).then(function(){v.className='on';ready=1;p.hidden=false;if(!see)v.pause()}).catch(function(){})}).observe(v)})});
var f=d.getElementById('f');if(!f||!window.fetch)return;
f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button'),s=f.querySelector('.said');b.disabled=true;b.setAttribute('aria-busy','true');
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;s.textContent=f.dataset.ok;s.className='full said ok';f.reset()}).catch(function(){s.textContent=f.dataset.err;s.className='full said bad'}).then(function(){s.hidden=false;b.disabled=false;b.removeAttribute('aria-busy')})});
})();
