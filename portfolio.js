'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const en=document.documentElement.lang==='en';
 const tr=(pt,eng)=>en?eng:pt;
 const route=new URL(location.href);
 const pref=route.searchParams.get('lang');
 const wanted=pref==='en'||pref==='pt'?pref==='en':en;
 if(wanted!==en || (wanted&&/\/(?:en|index)\.html$/.test(route.pathname))){
  const next=new URL(wanted?'./':'pt.html',route);
  route.searchParams.delete('lang');next.search=route.search;next.hash=route.hash;
  location.replace(next.href);return;
 }
 if(pref==='en'||pref==='pt'){
  route.searchParams.delete('lang');history.replaceState(history.state,'',route);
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
 // Draw only while visible. Manual controls also work while paused.
 const shape=$('shape'),motion=$('animate'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const small=matchMedia('(max-width: 720px)').matches;
 if(small){shape.width=720;shape.height=584}
 const surface=(width,height)=>{const c=document.createElement('canvas');c.width=width;c.height=height;return c;};
 const paint=parametric(shape,surface),clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 let paused=reduce.matches,visible=true,time=0,last=0,frame=0;
 let yaw=0,pitch=0,zoom=1,x=0,y=0,tx=0,ty=0,drag=null;
 const zoomIn=$('shape-in'),zoomOut=$('shape-out');
 function draw(){paint(time,yaw+x,pitch+y,zoom)}
 function requestDraw(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0;
  if(!visible||document.hidden)return;
  const delta=now-last;
  if(paused||delta>=(small?76:51)){
   last=now;
   if(!paused)time+=Math.min(delta,100)*.00056;
   x=paused?tx:x+.14*(tx-x);y=paused?ty:y+.14*(ty-y);
   draw();
  }
  if(!paused)requestDraw();
 }
 function resume(){
  cancelAnimationFrame(frame);frame=0;last=performance.now();
  const label=paused?tr('Retomar animação','Resume animation'):tr('Pausar animação','Pause animation');
  motion.title=label;motion.setAttribute('aria-label',label);motion.classList.toggle('off',paused);
  requestDraw();
 }
 function updateZoom(next){
  zoom=clamp(next,.7,1.18);
  zoomOut.disabled=zoom<=.7;zoomIn.disabled=zoom>=1.18;requestDraw();
 }
 function resetView(){yaw=pitch=x=y=tx=ty=0;updateZoom(1)}
 function rotate(dx,dy){yaw=(yaw+dx)%(2*Math.PI);pitch=clamp(pitch+dy,-1.2,1.2);requestDraw()}
 zoomOut.onclick=()=>updateZoom(zoom-.12);
 zoomIn.onclick=()=>updateZoom(zoom+.12);
 $('shape-reset').onclick=resetView;
 motion.onclick=()=>{paused=!paused;resume()};
 shape.addEventListener('pointerdown',ev=>{
  if(!ev.isPrimary||ev.button!==0)return;
  drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
  shape.setPointerCapture(ev.pointerId);shape.classList.add('dragging');
  tx=ty=x=y=0;requestDraw();
 });
 shape.addEventListener('pointermove',ev=>{
  const r=shape.getBoundingClientRect();
  if(!r.width||!r.height)return;
  if(drag&&drag.id===ev.pointerId){
   rotate((ev.clientX-drag.x)/r.width*4.5,(ev.clientY-drag.y)/r.height*4);
   drag.x=ev.clientX;drag.y=ev.clientY;
  }else if(!drag&&ev.pointerType!=='touch'&&!reduce.matches){
   tx=((ev.clientX-r.x)/r.width-.5)*.48;ty=((ev.clientY-r.y)/r.height-.5)*.32;requestDraw();
  }
 });
 function endDrag(ev){
  if(!drag||drag.id!==ev.pointerId)return;
  drag=null;shape.classList.remove('dragging');
  if(shape.hasPointerCapture(ev.pointerId))shape.releasePointerCapture(ev.pointerId);
  requestDraw();
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])shape.addEventListener(event,endDrag);
 shape.addEventListener('pointerleave',()=>{if(!drag){tx=ty=0;requestDraw()}});
 shape.addEventListener('dblclick',resetView);
 shape.addEventListener('keydown',ev=>{
  switch(ev.key){
   case 'ArrowLeft':rotate(-.16,0);break;
   case 'ArrowRight':rotate(.16,0);break;
   case 'ArrowUp':rotate(0,-.16);break;
   case 'ArrowDown':rotate(0,.16);break;
   case '+':case '=':updateZoom(zoom+.12);break;
   case '-':updateZoom(zoom-.12);break;
   case 'Home':resetView();break;
   default:return;
  }
  ev.preventDefault();
 });
 reduce.addEventListener('change',()=>{paused=reduce.matches;tx=ty=x=y=0;resume()});
 document.addEventListener('visibilitychange',resume);
 draw();resume();
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(shape);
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
