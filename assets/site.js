(function(){'use strict';
var d=document,h=d.documentElement,W=window,each=function(s,f){Array.prototype.forEach.call(d.querySelectorAll(s),f)};
h.classList.add('js');
var reduce=!!(W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches);
d.addEventListener('visibilitychange',function(){h.classList.toggle('paused',d.hidden)});
var top=d.querySelector('.top'),mb=top&&top.querySelector('.menu');
if(mb){mb.hidden=false;mb.addEventListener('click',function(){var o=top.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')})}
if(!reduce&&'IntersectionObserver' in W){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
var vh=W.innerHeight||800,n=0;each('main h2,main .intro,.grid>*,.tiles>*,.frieze,.sweep,.mosaic,.doc,.ai',function(el){if(el.getBoundingClientRect().top>vh){el.classList.add('rv');var pc=el.parentNode.classList;if(pc.contains('grid')||pc.contains('tiles'))el.style.transitionDelay=((n++)%4)*70+'ms';io.observe(el)}})}
var M=function searchMatch(items, q, max) {
  var words = String(q || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; });
  if (!words.length) return [];
  var out = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i] || {};
    var title = String(it.title || '').toLowerCase();
    var hay = title + ' ' + String(it.line || '').toLowerCase() + ' ' + (it.engines || []).join(' ').toLowerCase() + ' ' + (it.tags || []).join(' ').toLowerCase();
    var score = 0, ok = true;
    for (var k = 0; k < words.length; k++) {
      if (hay.indexOf(words[k]) < 0) { ok = false; break; }
      score += title.indexOf(words[k]) >= 0 ? 3 : 1;
    }
    if (ok) out.push([score, i]);
  }
  out.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
  return out.slice(0, max || 40).map(function (x) { return items[x[1]]; });
};
var data=null,pend=[];
function load(rt,cb){if(data)return cb(data);pend.push(cb);if(pend.length>1)return;fetch(rt+'search.json').then(function(r){return r.json()}).then(function(j){data=j.items||[];var p=pend;pend=[];p.forEach(function(f){f(data)})}).catch(function(){var p=pend;pend=[];p.forEach(function(f){f(null)})})}
function note(o,t){var l=d.createElement('li');l.className='meta';l.textContent=t;o.appendChild(l)}
function show(o,list,q){o.textContent='';if(list===null){note(o,'Search could not load.');return}if(!list.length){note(o,'Nothing matches '+q+'.');return}
list.forEach(function(it){var l=d.createElement('li'),a=d.createElement('a');a.href=it.url;if(it.cover){var im=d.createElement('img');im.src=it.cover;im.alt='';im.width=63;im.height=50;im.loading='lazy';a.appendChild(im)}
var s=d.createElement('span');s.textContent=it.title;var m=d.createElement('small');m.textContent=it.line;s.appendChild(d.createElement('br'));s.appendChild(m);a.appendChild(s);l.appendChild(a);o.appendChild(l)})}
each('form[data-root]',function(f){var i=f.querySelector('input'),o=f.querySelector('.sr');if(!i||!o||!W.fetch)return;f.hidden=false;var rt=f.getAttribute('data-root'),small=f.classList.contains('tsearch');
function run(){var q=i.value.trim();if(!q){o.textContent='';return}load(rt,function(x){show(o,x===null?null:M(x,q,small?8:40),q)})}
i.addEventListener('input',run);f.addEventListener('submit',function(e){e.preventDefault();run()});
if(small){d.addEventListener('click',function(e){if(!f.contains(e.target))o.textContent=''});i.addEventListener('keydown',function(e){if(e.key==='Escape'){o.textContent='';i.blur()}})}
else{var p=new URLSearchParams(location.search).get('q');if(p){i.value=p;run()}}});
var hero=d.querySelector('.hero'),cv=hero&&hero.querySelector('canvas.embers');
if(cv&&!reduce&&cv.getContext){var g=cv.getContext('2d'),P=[],N=60,vis=true,w=0,hh=0,raf=0,dpr=Math.min(W.devicePixelRatio||1,2);
function size(){w=cv.clientWidth;hh=cv.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(hh*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
function spawn(p,first){p.x=Math.random()*w;p.y=first?Math.random()*hh:hh+12;p.r=.6+Math.random()*1.9;p.vy=.22+Math.random()*.75;p.vx=(Math.random()-.5)*.3;p.a=.3+Math.random()*.6;p.t=Math.random()*6.283;return p}
size();for(var k=0;k<N;k++)P.push(spawn({},true));
function frame(){raf=0;if(!vis||d.hidden)return;g.clearRect(0,0,w,hh);g.globalCompositeOperation='lighter';
for(var k=0;k<N;k++){var p=P[k];p.t+=.018;p.y-=p.vy;p.x+=p.vx+Math.sin(p.t)*.28;if(p.y<-12||p.x<-12||p.x>w+12)spawn(p,false);var f=Math.max(0,Math.min(1,p.y/(hh*.55)))*p.a,R=p.r*4.5;
var gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,R);gr.addColorStop(0,'rgba(255,205,120,'+f+')');gr.addColorStop(.35,'rgba(240,150,60,'+(f*.5)+')');gr.addColorStop(1,'rgba(240,120,40,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,R,0,6.283);g.fill()}
raf=requestAnimationFrame(frame)}
function go(){if(!raf&&vis&&!d.hidden)raf=requestAnimationFrame(frame)}
W.addEventListener('resize',size);d.addEventListener('visibilitychange',go);
if('IntersectionObserver' in W)new IntersectionObserver(function(es){vis=es[0].isIntersecting;go()}).observe(hero);go()}
d.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.zoom'):null;if(!a)return;e.preventDefault();
var b=d.createElement('div'),im=d.createElement('img'),src=a.querySelector('img');b.className='lb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Enlarged image');b.tabIndex=-1;
im.src=a.getAttribute('href');im.alt=src?src.alt:'';b.appendChild(im);
function close(){if(b.parentNode)b.parentNode.removeChild(b);d.removeEventListener('keydown',key);a.focus()}function key(ev){if(ev.key==='Escape')close()}
b.addEventListener('click',close);d.addEventListener('keydown',key);d.body.appendChild(b);b.focus()});
function nf(i){if(!i||i.nf||(i.getAttribute('src')||'').indexOf('img.itch.zone')<0)return;i.nf=1;var t=i.alt||'',p=i.parentNode,k;
if(t.indexOf('Cover image of ')===0)t=t.slice(15);k=t.lastIndexOf(', a');if(k>0)t=t.slice(0,k);k=t.indexOf(':');if(k>0)t=t.slice(0,k);k=t.indexOf(' - ');if(k>0)t=t.slice(0,k);k=t.indexOf(' — ');if(k>0)t=t.slice(0,k);
if(!t||!p){i.style.visibility='hidden';return}
var s=d.createElement('span');s.textContent=t;
if(p.classList&&p.classList.contains('th')){p.classList.add('tool');p.replaceChild(s,i)}
else{s.className='th tool nf';p.replaceChild(s,i);if(p.classList&&p.classList.contains('zoom')){p.classList.remove('zoom');p.removeAttribute('href')}}}
d.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG')nf(t)},true);
each('img',function(i){if(i.complete&&i.naturalWidth===0)nf(i)});
var SM=function shouldMeasure(nav, tz) {
  var n = nav || {};
  if (n.globalPrivacyControl === true) return false;
  if (n.doNotTrack === '1') return false;
  if (typeof tz !== 'string' || !tz) return false;
  if (tz.indexOf('Europe/') === 0) return false;
  var eu = ['Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Faroe', 'Arctic/Longyearbyen'];
  for (var i = 0; i < eu.length; i++) if (tz === eu[i]) return false;
  return true;
};
var tz;try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
if(SM(navigator,tz)){W.dataLayer=W.dataLayer||[];W.gtag=function(){W.dataLayer.push(arguments)};W.gtag('js',new Date());W.gtag('config','G-GL04453D72');var gs=d.createElement('script');gs.async=true;gs.src='https://www.googletagmanager.com/gtag/js?id=G-GL04453D72';d.head.appendChild(gs)}
})();
