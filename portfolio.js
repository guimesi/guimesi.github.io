'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const en=document.documentElement.lang==='en';
 const tr=(pt,eng)=>en?eng:pt;
 const pref=new URLSearchParams(location.search).get('lang');
 if((pref==='en'&&!en)||(pref==='pt'&&en)){
  location.replace((en?'./':'en.html')+location.hash);return;
 }
 // Restore the launch point only when returning to the same card and layout.
 const originKey='lab:origin';
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if(!a || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || a.target==='_blank')return;
  const match=a.pathname.match(/\/lab\/([a-z-]+)\/(?:index|en)\.html$/);
  if(a.origin!==location.origin || !match)return;
  const card=a.id==='research-demo'?a:$('demo-'+match[1]);
  if(!card)return;
  const top=Math.round(card.getBoundingClientRect().top);
  try {
   sessionStorage.setItem(originKey,JSON.stringify({id:card.id,top,width:innerWidth,en}));
  } catch {}
 });
 window.addEventListener('pageshow',event=>{
  let origin;
  try {
   origin=JSON.parse(sessionStorage.getItem(originKey));
   sessionStorage.removeItem(originKey);
  } catch { return }
  if(event.persisted || !origin || location.hash!=='#'+origin.id || origin.en!==en ||
     innerWidth!==origin.width ||
     performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
  const card=$(origin.id);
  if(!card || !Number.isFinite(origin.top) || origin.top>=innerHeight || origin.top+card.offsetHeight<=0)return;
  const y=scrollY;
  document.fonts.ready.then(()=>requestAnimationFrame(()=>{
   if(location.hash==='#'+origin.id && scrollY===y)
    scrollBy({top:card.getBoundingClientRect().top-origin.top,behavior:'instant'});
  }));
 });
 const menu=$('menu'),nav=$('main-nav');
 function toggle(open){
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
 }
 menu.onclick=event=>{
  const open=menu.getAttribute('aria-expanded')==='false';
  toggle(open);
  if(open&&event.detail===0)nav.querySelector('a').focus();
 };
 document.addEventListener('click',ev=>{if(!menu.contains(ev.target))toggle(false)});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
 nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)&&e.relatedTarget!==menu)toggle(false)});
 document.querySelectorAll('.lang a').forEach(a=>{
  const href=a.getAttribute('href');
  function update(){a.href=href+location.hash}
  update();window.addEventListener('hashchange',update);
 });
 const sections=Array.from(nav.querySelectorAll('a')).map(link=>[link,$(link.hash.slice(1))]);
 function current(){
  let active=null;
  for(const [link,section] of sections)if(section.getBoundingClientRect().top<=innerHeight*.35)active=link;
  if(scrollY+innerHeight>=document.body.scrollHeight-4)active=sections.at(-1)[0];
  for(const [link] of sections)if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 }
 addEventListener('scroll',current,{passive:true});current();
 let toast;
 $('copy').onclick=async()=>{
   const email=document.querySelector('.email a');
   try {
    await navigator.clipboard.writeText(email.textContent);
    $('copy').classList.add('done');
    $('toast').textContent=tr('E-mail copiado','Email copied');
   } catch {
    const range=document.createRange();range.selectNodeContents(email);
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    $('toast').textContent=tr('Endereço selecionado para copiar','Email selected for copying');
   }
   clearTimeout(toast);toast=setTimeout(()=>{$('copy').classList.remove('done');$('toast').textContent=''},2400);
 };
 // Stop drawing below the fold. Gentle pointer parallax never blocks scrolling.
 const shape=$('shape'),motion=$('animate'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const small=matchMedia('(max-width: 720px)').matches;
 if(small){shape.width=720;shape.height=584}
 const surface=(width,height)=>{const c=document.createElement('canvas');c.width=width;c.height=height;return c;};
 const paint=parametric(shape,surface);
 let paused=reduce.matches,visible=true,time=0,last=0,frame,x=0,y=0,tx=0,ty=0;
 function tick(now){
  if(paused||!visible||document.hidden)return;
  const delta=now-last;
  if(delta>=(small?76:51)){
    last=now;time+=Math.min(delta,100)*.00056;
    x+=.09*(tx-x);y+=.09*(ty-y);
    paint(time,x,y);
  }
  frame=requestAnimationFrame(tick);
 }
 function resume(){
  cancelAnimationFrame(frame);
  last=performance.now();frame=requestAnimationFrame(tick);
  const label=paused?tr('Retomar animação','Resume animation'):tr('Pausar animação','Pause animation');
  motion.title=label;motion.setAttribute('aria-label',label);motion.classList.toggle('off',paused);
 }
 motion.onclick=()=>{paused=!paused;resume()};
 shape.onpointermove=ev=>{
  if(ev.pointerType==='touch'||paused)return;
  const r=shape.getBoundingClientRect();
  tx=((ev.clientX-r.x)/r.width-.5)*.42;ty=((ev.clientY-r.y)/r.height-.5)*.28;
 };
 shape.onpointerleave=()=>{tx=0;ty=0};
 reduce.addEventListener('change',()=>{paused=reduce.matches;resume()});
 document.addEventListener('visibilitychange',resume);
 paint();resume();
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(shape);
 // The cover uses the same scene renderer as the Babel study.
 import('./lab/babel/world.mjs').then(({createStudyWorld})=>{
  const draw=createStudyWorld($('babel-art'));
  draw(1170,0,1,2);
 }).catch(()=>{$('babel-art').classList.add('failed')});
})();
for (const button of document.querySelectorAll('[data-study]')) {
 const modal=document.getElementById(button.getAttribute('aria-controls'));
 button.addEventListener('click',()=>{modal.showModal();modal.scrollTop=0});
 modal.querySelector('.dismiss').addEventListener('click',()=>modal.close());
 modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
}
