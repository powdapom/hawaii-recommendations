/* Language switch, map projection and a small parallax engine shared by all five designs. */
(()=>{
const R=document.documentElement,K=window.KIT={};
K.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* both languages live in the page; CSS shows one */
K.t=(en,ja,tag='span')=>`<${tag} class="en" lang="en">${en}</${tag}><${tag} class="ja" lang="ja">${ja}</${tag}>`;
K.pair=(a,tag)=>K.t(a[0],a[1],tag);
K.maps=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.en.replace(/[‘’]/g,"'")+', Oahu, Hawaii');
K.cnt=(n,ja)=>ja?(n>=10000?(n/10000).toFixed(1).replace('.0','')+'万':n.toLocaleString('en-US'))+'件':n>=1000?(n/1000).toFixed(1).replace('.0','')+'k reviews':n+' reviews';
const set=l=>{R.dataset.l=l;R.lang=l;try{localStorage.setItem('oahu-lang',l)}catch{}document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));dispatchEvent(new CustomEvent('lang',{detail:l}));dispatchEvent(new Event('resize'))};
let sv;try{sv=localStorage.getItem('oahu-lang')}catch{}
R.dataset.l=sv||(/^ja/i.test(navigator.language||'')?'ja':'en');R.lang=R.dataset.l;
K.lang=()=>R.dataset.l;
/* web-mercator frame used by every vector map: 1000 x 818 */
const my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360)),T=my(21.735),k=1000/(.67*Math.PI/180);
K.xy=([la,lo])=>[(lo+158.30)/.67*1000,(T-my(la))*k];
K.still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const items=[],progs=[],subs=[];let vh=innerHeight,tick=0;
K.onScroll=f=>subs.push(f);
const top=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const measure=()=>{vh=innerHeight;for(const o of items){o.y=o.svg?0:top(o.e)+o.e.offsetHeight/2}for(const o of progs){o.y=top(o.e);o.h=o.e.offsetHeight}run()};
const run=()=>{tick=0;const s=scrollY;
 if(!K.still)for(const o of items){const d=s+vh/2-o.y;if(Math.abs(d)>vh*1.9&&o.done)continue;o.done=Math.abs(d)>vh*1.9;o.e.style.translate=`${(d*o.x).toFixed(1)}px ${(d*o.p).toFixed(1)}px`;if(o.r)o.e.style.rotate=(o.r0+d*o.r).toFixed(2)+'deg'}
 for(const o of progs){const p=Math.max(0,Math.min(1,(s-o.y)/Math.max(1,o.h-vh))),q=Math.max(0,Math.min(1,(s+vh-o.y)/(o.h+vh)));o.e.style.setProperty('--p',p.toFixed(4));o.e.style.setProperty('--q',q.toFixed(4));if(o.f)o.f(p,q)}
 for(const f of subs)f(s,vh)};
const ask=()=>{if(!tick)tick=requestAnimationFrame(run)};
/* data-p: vertical drift per scrolled px, data-x: sideways drift, data-r: degrees per px */
K.scan=(root=document)=>{root.querySelectorAll('[data-p],[data-x],[data-r]').forEach(e=>items.push({e,p:+e.dataset.p||0,x:+e.dataset.x||0,r:+e.dataset.r||0,r0:+e.dataset.r0||0}))};
K.prog=(e,f)=>progs.push({e,f});
K.go=()=>{K.scan();document.querySelectorAll('[data-lang]').forEach(b=>{b.onclick=()=>set(b.dataset.lang);b.setAttribute('aria-pressed',b.dataset.lang===R.dataset.l)});
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',measure);addEventListener('load',measure);document.fonts&&document.fonts.ready.then(measure);new ResizeObserver(measure).observe(document.body);measure()};
})();
