import {movies,picks} from './collection.mjs?v=metadata5';
import {metadataSearch} from './film-metadata.mjs?v=metadata5';
import {index,labels,genres,tone,norm,has,spotlight} from './engine.mjs?v=metadata5';
import {parseDiscovery as parse,blankDiscovery as blank,matchesDiscovery as match,rankDiscovery as rank,scoreDiscovery as score,themeLabels,themeKeys,filmThemes} from './discovery.mjs?v=facets1';
import {createNeuralClient,denseRequests,denseKey,fuseDense} from './neural.mjs?v=facets1';
import {facts} from './neighbors.mjs';
import {filmCard,densityMarkup,normalizeDensity} from './editorial-ui.mjs?v=screening1';
import {facetKeys,facetField,facetLabel,facetOptions,emptyFacets} from './catalog-filters.mjs?v=facets1';
import {research} from './study.mjs?v=facets1';
import {examples, references, sessions, limits, compare} from './scenarios.mjs?v=metadata5';
const $=id=>document.getElementById(id);
const ui=(a,b)=>en?b:a;
const svg={
 heart:'M20.8 5.7c-2.7-2.8-6.7-2.2-8.8.3C9.9 3.5 5.9 2.9 3.2 5.7.6 8.4 2 12.6 4 14.8L12 22l8-7.2c2-2.2 3.4-6.4.8-9.1Z',
 spark:'M10 4c1.2 6.3 2.2 7.6 8 9-5.8 1.2-6.8 2.3-8 9-1.3-6.7-2.4-7.8-8-9 5.6-1.4 6.7-2.7 8-9ZM19 1v6m-3-3h6',
 book:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
 close:'M6 6l12 12M6 18 18 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
 tune:'M3 7h5m4 0h9M3 17h9m4 0h5M8 4v6m8 4v6',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
 smile:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 14q4 5 8 0M9 9v1m6-1v1',
 eye:'M2 12q10-15 20 0-10 15-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 safe:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5ZM8.7 11.5l2.5 2.5 4.5-5',
 dice:'M8 2l12 4q3 1 2 4l-4 10q-1 3-4 2L3 18q-2-1-1-4L6 4q.5-2 2-2ZM9 7h.4M15 17h.4M12 12h.4',
 plus:'M4 12h16m-8-8v16',check:'M4 12l5 5L20 6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',film:'M3 4h18v16H3ZM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4'
};
const ic=(s,active=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(active?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(s==='dice'?2:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+svg[s]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const title=m=>esc(en?m.en:m.pt);
const avatar='<img src="../../assets/favicon-8bit.png" alt="" width="32" height="32" class="pixel">';
const badge='<a class="tasteSeal" href="#taste">'+avatar+'<span>Guilherme’s Taste</span></a>';
const runtime=m=>m.min?m.min+' min':ui('Minissérie','Miniseries');
const tagsFor=m=>m.tags.filter(k=>k!=='end'&&k!=='couple');
const altTitle=m=>m.en!==m.pt?esc(en?m.pt:m.en):'';

const formatLabels={
 feature:['Longa-metragem','Feature film'],short:['Curta-metragem','Short film'],
 miniseries:['Minissérie','Miniseries'],special:['Especial','Special'],episode:['Episódio de TV','TV episode'],'short-length':['Curta duração','Short length'],
 'feature-length':['Longa duração','Feature length']
};
function localizedCode(code,type){
 const special={
  CSK:['Tchecoslováquia','Czechoslovakia'],SU:['União Soviética','Soviet Union'],cmn:['Mandarim','Mandarin'],
  nan:['Taiwanês','Taiwanese'],kvk:['Língua de sinais coreana','Korean Sign Language'],
  zxx:['Sem diálogo falado','No spoken dialogue'],yue:['Cantonês','Cantonese']
 };
 if(special[code])return special[code][+en];
 try{return new Intl.DisplayNames([ui('pt-BR','en')],{type}).of(code)||code}catch{return code}
}
function catalogFacts(m){
 const i=m.info;
 const row=(name,value)=>value?'<div><dt>'+esc(name)+'</dt><dd>'+esc(value)+'</dd></div>':'';
 const list=keys=>keys.map(label).join(' · ');
 const factRows=[
  row(ui('Título original','Original title'),i.originalTitle),
  row(ui('Direção','Director'),i.director),
  row(ui('País / região','Country / region'),i.countries.map(v=>localizedCode(v,'region')).join(' · ')),
  row(ui('Idioma(s) catalogado(s)','Cataloged language(s)'),i.languages.map(v=>localizedCode(v,'language')).join(' · ')),
  row(ui('Formato','Format'),formatLabels[i.format||i.lengthBand]?.[+en]),
  row(ui('Gêneros','Genres'),list(i.genres)),
  row(ui('Atmosfera','Mood'),list(i.mood)),
  row(ui('Temas','Themes'),[...new Set([...i.themes.map(label),...filmThemes(m).map(themeLabel)])].join(' · ')),
  row(ui('Estilo','Style'),list(i.style))
 ].join('');
 const missing=i.note?'':'<p class="catalog-pending">'+ui('Nota editorial ainda não disponível. O perfil acima usa os atributos já catalogados.','Editorial note not available yet. The profile above uses the existing catalog attributes.')+'</p>';
 const source=i.source?'<a class="catalog-source" href="'+esc(i.source)+'" target="_blank" rel="noopener noreferrer">'+ui('Referência dos metadados','Metadata reference')+' ↗</a>':'';
 const editorialRef=i.editorialReference&&i.editorialReference!==i.source?'<a class="catalog-source" href="'+esc(i.editorialReference)+'" target="_blank" rel="noopener noreferrer">'+ui('Referência editorial','Editorial reference')+' ↗</a>':'';
 const manualNote=i.editorial?'<p class="catalog-pending">'+ui('Ficha com informações editoriais compiladas manualmente; alguns campos ainda precisam de conferência.','Manually compiled editorial information; some fields still need verification.')+'</p>':'';
 const dataNote=i.metadataMatch?'<p class="catalog-pending">'+ui('Dados cruzados com base externa; países e idiomas podem estar incompletos.','Matched to an external dataset; country and language lists may be incomplete.')+'</p>':'';
 const provenance=missing+manualNote+dataNote+source+editorialRef;
 return '<section class="catalog-facts"><div class="detail-kicker">'+ui('O FILME','THE FILM')+'</div><h3>'+ui('Ficha do filme','Film profile')+'</h3><dl>'+factRows+'</dl>'+(provenance?'<details class="fact-provenance"><summary>'+ui('Fontes e limitações dos dados','Sources and data limitations')+'</summary>'+provenance+'</details>':'')+'</section>';
}

// Use original artwork when available and a local fallback on network errors.
const filmsByPoster=new Map(movies.filter(m=>m.img).map(m=>[m.img,m]));
function poster(m){
 return m.img||fallbackPoster(m);
}
document.addEventListener('error',({target})=>{
 if(!(target instanceof HTMLImageElement))return;
 const film=filmsByPoster.get(target.getAttribute('src'));
 if(film)target.src=fallbackPoster(film);
},true);

function fallbackPoster(m){
 const palettes=[['#ebc496','#c03f29','#2a2437'],['#201938','#ec7254','#f6d599'],['#8cb2ad','#184452','#f4dec4'],['#25191d','#b9283b','#eeb38d'],['#ebdbbf','#336577','#b43936'],['#151f30','#5964ac','#ffe3a3'],['#23362d','#f5ab74','#e6e2bf']];
 const [paper,ink,other]=palettes[(m.id*11+m.year)%palettes.length];
 const title=en?m.en:m.pt,lines=[''];
 for(const word of title.split(' ')){
  if(lines.at(-1).length+word.length>16&&lines.at(-1))lines.push('');
  lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
 }
 const max=Math.max(...lines.map(v=>v.length));
 const size=Math.min(39,376/Math.max(1,max),125/lines.length);
 const art=[
 '<circle cx="150" cy="132" r="97" fill="'+other+'"/>'+Array.from({length:12},(_,i)=>'<path d="M22 '+(117+i*11)+' Q146 '+(i*13+55)+' 278 '+(i*11+142)+'" stroke="'+ink+'" stroke-width="7" fill="none"/>').join(''),
 '<path d="M0 225 103 36l97 189Z" fill="'+other+'"/><path d="M75 230 205 26 325 230Z" fill="'+ink+'"/><circle cx="203" cy="132" r="40" fill="'+paper+'"/>',
 Array.from({length:12},(_,i)=>'<ellipse cx="150" cy="137" rx="53" ry="107" fill="none" stroke="'+(i%2?ink:other)+'" stroke-width="4" transform="rotate('+(i*15)+' 150 137)"/>').join(''),
 '<circle cx="103" cy="126" r="79" fill="'+ink+'"/><circle cx="203" cy="165" r="77" fill="'+other+'"/><path d="M122 146q7-41 43-51 25 56-33 103Z" fill="'+paper+'"/>',
 Array.from({length:13},(_,i)=>'<path d="M'+(16+i*21)+' 226 v-'+(56+Math.round(126*Math.abs(Math.sin(i*.32+m.id))))+'" stroke="'+(i%3?ink:other)+'" stroke-width="14"/>').join('')];
 const xml=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="300" height="450" fill="'+paper+'"/>'+art[m.id%art.length]+'<g fill="'+(['#8cb2ad','#ebc496','#ebdbbf'].includes(paper)?'#182239':'#fff0d7')+'" font-family="Georgia,serif" text-anchor="middle">'+lines.map((l,i)=>'<text x="150" y="'+(334+(i-(lines.length-1)/2)*size)+'" font-size="'+size+'" font-weight="bold">'+xml(l)+'</text>').join('')+'<text x="150" y="422" font-family="monospace" font-size="15" letter-spacing="3">'+m.year+' · '+String(m.id).padStart(2,'0')+'</text></g></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const label=k=>labels[k]?.[+en]||k;
const themeLabel=k=>themeLabels[k]?.[+en]||k;
const defaults={likes:[],seen:[],saved:[]};
let pref=defaults,en=false;
try{
 const stored=JSON.parse(localStorage.getItem('aftertaste-v1')||'{}');
 for(const k of Object.keys(defaults))if(Array.isArray(stored[k]))pref[k]=[...new Set(stored[k].filter(i=>index.has(i)))];
}catch{}
en=document.documentElement.lang==='en';
let cardDensity='editorial';
try{cardDensity=normalizeDensity(localStorage.getItem('aftertaste-card-density'))}catch{}
document.documentElement.dataset.cardDensity=cardDensity;
let sample=0,text=examples[0][+en],q=parse(text),list=[],offset=0,draft,where='discover',current=0,notice;
let neuralEnabled=false,neuralClient=null,neuralScores=null,neuralReadyKey='',neuralPendingKey='',neuralStatus='off',neuralProgress=null,neuralGeneration=0;
const size=()=>matchMedia('(max-width:620px)').matches?4:matchMedia('(max-width:940px)').matches?6:5;
function msg(t){
 clearTimeout(notice);$('toast').textContent=t;$('toast').classList.add('visible');
 notice=setTimeout(()=>$('toast').classList.remove('visible'),2200);
}
function setNav(){
 const names=[['discover',ui('Descobrir','Discover')],['taste','Guilherme’s Taste'],['profile',ui('Meu gosto','My taste')],['saved',ui('Minha lista','Watchlist')],['project',ui('O projeto','Project')]];
 for(const [id,name] of names){
   const el=$(id+'Nav');el.textContent=name;
   if(id==='taste')el.insertAdjacentHTML('afterbegin',avatar);
   if(where===id)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
   if(id==='saved'&&pref.saved.length)el.innerHTML+=' <small>'+pref.saved.length+'</small>';
 }
}
function densityControl(){return densityMarkup(cardDensity,en)}
function setDensity(value){
 cardDensity=normalizeDensity(value);
 document.documentElement.dataset.cardDensity=cardDensity;
 try{localStorage.setItem('aftertaste-card-density',cardDensity)}catch{}
 document.querySelectorAll('[data-density]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.density===cardDensity)));
}
function translate(){
 document.documentElement.lang=ui('pt-BR','en');
 $('pt').setAttribute('aria-pressed',!en);$('en').setAttribute('aria-pressed',en);
 $('heroKicker').textContent=ui('SALA DE DESCOBERTA','THE DISCOVERY ROOM');
 $('searchKicker').textContent=ui('SUA PRÓXIMA SESSÃO','YOUR NEXT SCREENING');
 $('searchMode').textContent=ui('Busca em linguagem natural','Natural-language search');
 $('headline').innerHTML=ui('Que filme combina<br><em>com você hoje?</em>','What are you in<br><em>the mood for?</em>');
 $('heroIntro').textContent=ui('Descubra um filme para o que você quer sentir hoje.','Find a film for the way you want to feel tonight.');
 $('heroMetrics').innerHTML='<span><strong>'+movies.length+'</strong>'+ui(' títulos',' titles')+'</span><span><strong>'+picks.size+'</strong>'+ui(' escolhas pessoais',' personal picks')+'</span>';
 $('resultsKicker').textContent=ui('A SELEÇÃO DA NOITE','THE EVENING EDIT');
 $('resultsView').innerHTML=densityControl();
 $('bottomPrev').innerHTML=ic('prev')+ui('Anteriores','Previous');
 $('bottomNext').innerHTML=ui('Próximos','Next')+ic('next');
 $('query').placeholder=ui('Conte o que quer assistir e o que prefere evitar…','Tell me what you want to watch and what to avoid…');
 $('query').setAttribute('aria-label',ui('Descreva o filme que quer ver','Describe what you want to watch'));
 $('query').value=text;
 $('erase').innerHTML=ic('close');$('erase').setAttribute('aria-label',ui('Limpar texto','Clear text'));
 $('sample').innerHTML=ic('dice')+ui('Outro exemplo','Another idea');
 $('submit').innerHTML=ic('spark')+ui('Recomendar','Find films');
 $('filter').innerHTML=ic('tune')+ui('Ajustar','Refine');
 $('previous').innerHTML=ic('prev');$('previous').setAttribute('aria-label',ui('Filmes anteriores','Previous films'));
 $('next').innerHTML=ic('next');$('next').setAttribute('aria-label',ui('Mais filmes','More films'));
 $('resultsTitle').textContent=ui('Para a sua noite','Tonight’s picks');
 $('privateNote').innerHTML=ic('safe')+ui('Sem spoilers','Spoiler-free');
 $('creditLine').textContent=ui('Pôsteres via MetaHub · Dados de MovieLens, IMDb e Cinemeta.','Posters via MetaHub · Data from MovieLens, IMDb and Cinemeta.');
 $('credits').textContent=ui('Créditos e condições de uso ↗','Credits and terms ↗');
 $('info').textContent=ui('Como funciona','How it works');
 updateNeuralControl();
 $('close').innerHTML=ic('close');$('close').setAttribute('aria-label',ui('Fechar','Close'));
}
function chip(code,name,group){
 const ico=group==='refs'?'film':({rom:'heart',end:'smile',light:'sun',time:'clock',ref:'film'})[code]||'check';
 return '<button class="chip" data-remove="'+group+':'+code+'" aria-label="'+ui('Remover ','Remove ')+name+'">'+ic(ico)+name+ic('close')+'</button>';
}
function renderChips(){
 const c=[];
 for(const id of q.refs)c.push(chip(id,title(index.get(id)),'refs'));
 for(const k of [...q.must.filter(k=>k!=='end'),...q.want,...q.must.filter(k=>k==='end')]){
   c.push(chip(k,label(k),q.must.includes(k)?'must':'want'));
 }
 if(q.novelty!==1)c.push(chip('mode',q.novelty===2?ui('Surpreenda-me','Surprise me'):ui('Familiar','Familiar'),'mode'));
 if(q.limit)c.push(chip('time',ui('Até ','Up to ')+q.limit+' min','time'));
 if(q.after||q.before)c.push(chip('year',[q.after||'…',q.before||'…'].join('–'),'year'));
 for(const k of q.avoid)c.push(chip(k,ui('Sem ','No ')+label(k).toLowerCase(),'avoid'));
 for(const k of q.themeWant)c.push(chip(k,themeLabel(k),'themeWant'));
 for(const k of q.themeAvoid)c.push(chip(k,ui('Evitar tema: ','Avoid theme: ')+themeLabel(k),'themeAvoid'));
 for(const k of facetKeys){const v=q.facets?.[k];if(v)c.push(chip(k,esc(facetLabel(k,v,en)),'facet'));}
 if(q.terms.length||q.denseText)c.push(chip('words',ui('Texto livre','Text match'),'terms'));
 $('chips').innerHTML=c.slice(0,4).join('')+(c.length>4?'<button id="moreTags">+'+(c.length-4)+'</button>':'');
}
function save(){
 try{localStorage.setItem('aftertaste-v1',JSON.stringify(pref))}catch{msg(ui('Alterações válidas só nesta sessão.','Changes apply to this session only.'))}
 setNav();
}
function toggle(key,id){
 const add=!pref[key].includes(id);
 if(add)pref[key].push(id);else pref[key]=pref[key].filter(i=>i!==id);
 save();
 if(key==='saved')msg(add?ui('Salvo na sua lista','Saved to watchlist'):ui('Removido da lista','Removed from watchlist'));
}
function cards(rows,context='discover'){
 return rows.map(({m,parts},i)=>{
  const selected=pref.saved.includes(m.id);
  const tags=[...new Set([...(parts||[]),...(context==='discover'?q.must.filter(k=>hasTag(m,k)):[]),...m.tags])].filter(k=>k!=='end'&&k!=='couple').map(label);
  return filmCard(m,{english:en,saved:selected,curated:picks.has(m.id),tags,posterURL:poster(m),duration:runtime(m),badgeHTML:badge,bookmarkHTML:ic('book',selected),featured:context==='discover'&&offset===0&&i===0});
 }).join('');
}
const hasTag=has;
function updateNeuralControl(){
 const btn=$('neuralToggle'),status=$('neuralStatus');if(!btn||!status)return;
 $('engineSummary').textContent=neuralEnabled?ui('Motor de busca · Embeddings ativos','Search engine · Embeddings enabled'):ui('Motor de busca · Opções avançadas','Search engine · Advanced options');
 btn.textContent=neuralEnabled?ui('Desativar embeddings','Disable embeddings'):ui('Ativar embeddings (experimental)','Enable embeddings (experimental)');
 btn.setAttribute('aria-pressed',String(neuralEnabled));
 const p=neuralProgress;
 status.textContent=neuralStatus==='off'?ui('Opcional: baixa um modelo de cerca de 118 MB (+ runtime e tokenizer).','Optional: downloads a ~118 MB model (+ runtime and tokenizer).'):neuralStatus==='error'?ui('Modelo indisponível. Busca híbrida mantida. Ative novamente para tentar.','Model unavailable. Hybrid results retained. Enable again to retry.'):neuralStatus==='empty'?ui('Descreva o que procura ou escolha um filme de referência.','Describe what you want or choose a reference film.'):neuralStatus==='ready'?ui('Embeddings ativos · resultados combinados','Embeddings active · fused results'):p?.stage==='index'?ui('Indexando catálogo: ','Indexing catalog: ')+p.done+'/'+p.total:p?.stage==='download'?ui('Baixando arquivos do modelo… ','Downloading model files… ')+Math.floor(p.done/p.total*100)+'%':p?.stage==='query'?ui('Calculando afinidade neural…','Computing neural affinity…'):ui('Preparando modelo local…','Preparing local model…');
}
function disableNeural(error=false){
 neuralEnabled=false;neuralGeneration++;const client=neuralClient;neuralClient=null;client?.close();
 neuralScores=null;neuralPendingKey='';neuralReadyKey='';neuralProgress=null;neuralStatus=error?'error':'off';updateNeuralControl();
}
function useNeural(rows){
 if(!neuralEnabled||!rows.length)return rows;
 const requests=denseRequests(q,pref,en),key=denseKey(requests);
 if(!requests.length){neuralStatus='empty';updateNeuralControl();return rows}
 if(neuralScores&&neuralReadyKey===key){neuralStatus='ready';updateNeuralControl();return fuseDense(rows,neuralScores);}
 if(neuralPendingKey){neuralStatus='loading';updateNeuralControl();return rows}
 neuralPendingKey=key;neuralStatus='loading';neuralProgress=null;updateNeuralControl();
 const generation=neuralGeneration;
 neuralClient.search(requests).then(scores=>{
  if(generation!==neuralGeneration||!neuralEnabled)return;
  neuralPendingKey='';neuralReadyKey=key;neuralScores=scores;neuralProgress=null;neuralStatus='ready';updateNeuralControl();
  if(where==='discover'){if(denseKey(denseRequests(q,pref,en))===key)offset=0;renderResults();}
 }).catch(()=>{if(generation===neuralGeneration){disableNeural(true);if(where==='discover')renderResults();}});
 return rows;
}
function renderResults(reset=false){
 if(reset)queryError(false);
 list=useNeural(spotlight(rank(q,pref),size()));
 if(reset||offset>=list.length)offset=0;
 const n=size();
 offset=Math.floor(offset/n)*n;
 $('results').classList.toggle('has-lead',offset===0&&list.length>0);
 $('results').innerHTML=cards(list.slice(offset,offset+n));
 $('previous').disabled=!offset;$('next').disabled=offset+n>=list.length;
 $('pageLabel').textContent=list.length?(offset+1)+'–'+Math.min(offset+n,list.length)+' '+ui('de','of')+' '+list.length:'';
 $('resultsTitle').textContent=list.length?ui('Para a sua noite','Tonight’s picks'):ui('Nenhum filme com essa combinação','No films with that combination');
 const curated=list.filter(row=>picks.has(row.m.id)).length;
 $('resultsContext').textContent=list.length?ui(list.length+' títulos · '+curated+' da seleção pessoal',list.length+' titles · '+curated+' personal picks'):ui('Tente uma nova combinação de filtros.','Try a different combination of filters.');
 $('resultsPaging').hidden=list.length<=n;
 $('bottomPrev').disabled=!offset;$('bottomNext').disabled=offset+n>=list.length;
 $('bottomPage').textContent=list.length?ui('Página ','Page ')+(Math.floor(offset/n)+1)+' / '+Math.ceil(list.length/n):'';
 document.querySelector('.turn').hidden=list.length<=n;
 $('privateNote').hidden=!list.length;
 const note=$('queryNote');note.innerHTML='';
 if(!list.length){
   note.innerHTML=ui('Mantive suas restrições. Experimente remover um filtro ou mudar a duração.','Your limits are still in place. Try removing a filter or changing the runtime.')+' <button data-refine>'+ui('Rever filtros','Edit filters')+'</button>';
 }else if(q.themeWant.length&&!list.some(r=>r.semantic?.themeMatches?.length)){
   note.textContent=ui('Não encontrei correspondências temáticas explícitas. Exibindo os melhores resultados disponíveis dentro dos filtros.','No explicit thematic matches found. Showing the best available films within your filters.');
 }else if(!q.detected){
   note.innerHTML=ui('Não reconheci um pedido específico. Estas sugestões usam seu perfil e a seleção editorial.','No specific request detected. These picks use your taste and editorial selections.')+' <button data-refine>'+ui('Escolher filtros','Choose filters')+'</button>';
 }
 if(q.themeWant.includes('hope')&&list.length){const p=document.createElement('p');p.className='small';p.textContent=ui('Esperança é um tema ou uma atmosfera, não uma garantia de final feliz.','Hope is a theme or mood, not a guarantee of a happy ending.');note.appendChild(p)}
 renderChips();
}
function show(html,layout='filter'){
 $('content').innerHTML=html;
 const dlg=$('popup');dlg.dataset.layout=layout;
 dlg.setAttribute('aria-labelledby','modalTitle');
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
 $('close').focus({preventScroll:true});
}
function details(id){
 current=id;
 const m=index.get(id);
 const active=where==='discover'&&list.find(r=>r.m.id===id);
 const x=active||score(m,blank(),{likes:pref.likes.filter(v=>v!==id)});
 const related=x.aff[0];
 const overlap=[...new Set([...(active?q.must:[]),...x.parts])].filter(k=>k!=='end'&&k!=='couple');
 const mood=overlap.map(label).join(' · ');
 const common=related?.common.slice(0,3).map(t=>label(t).toLowerCase()).join(', ');
 const paragraph=related&&common?ui('Em comum com ','In common with ')+'<b>'+title(index.get(related.id))+'</b> — '+common+'.':'';
 const shared=related?.n?ui(related.n+' pessoas deram nota 4 ou mais aos dois filmes no MovieLens.',related.n+' MovieLens viewers rated both films at least 4 out of 5.'):'';
 const signal=shared||(related?ui('A comparação deste par usa os atributos dos filmes.','This pair is compared using film attributes alone.'):active?ui('A ordem combina filtros, clima, afinidade textual e a seleção editorial. Marque favoritos em Meu gosto para personalizar a lista.','The order combines filters, mood, textual affinity and editorial picks. Choose favorites in My taste to personalize future picks.'):ui('Marque este filme como favorito para incluí-lo nas próximas comparações.','Add this film to your favorites to include it in future comparisons.'));
 const semantic=x.semantic;
 const themeReason=active&&semantic?.themeMatches?.length?'<p>'+ui('Temas reconhecidos no pedido: ','Themes matched in your request: ')+esc(semantic.themeMatches.map(themeLabel).join(' · '))+'</p>':'';
 const wordReason=active&&semantic?.matchedWords?.length?'<p>'+ui('Termos em comum com a descrição: ','Words shared with the description: ')+esc(semantic.matchedWords.join(' · '))+'</p>':'';
 const refReason=active&&semantic?.reference?.themes?.length?'<p>'+ui('Afinidade temática com ','Thematic affinity with ')+'<b>'+title(index.get(semantic.reference.id))+'</b> — '+esc(semantic.reference.themes.map(themeLabel).join(' · '))+'</p>':'';
 const facetReason=active&&facetKeys.some(k=>q.facets?.[k])?'<p>'+ui('Filtros de catálogo atendidos: ','Catalog filters matched: ')+esc(facetKeys.filter(k=>q.facets?.[k]).map(k=>facetLabel(k,q.facets[k],en)).join(' · '))+'</p>':'';
 const neuralReason=active&&Number.isFinite(semantic?.neural)?'<p>'+ui('Embeddings: posição '+semantic.neuralRank+' na ordenação neural dos candidatos; combinada com a busca híbrida.','Embeddings: rank '+semantic.neuralRank+' among eligible candidates in neural retrieval; fused with hybrid retrieval.')+'</p>':'';
 const action=(k,ico,a,b)=>'<button class="border" data-act="'+k+'" aria-pressed="'+pref[k].includes(id)+'">'+ic(ico,pref[k].includes(id)&&ico!=='eye')+(pref[k].includes(id)?b:a)+'</button>';
 show('<div class="detail-hero details"><div class="detail-art"><img class="modalposter" decoding="async" referrerpolicy="no-referrer" src="'+esc(poster(m))+'" alt="" width="300" height="450"></div><section class="detail-heading"><div class="eyebrow">'+m.year+' · '+runtime(m)+(m.info.format&&formatLabels[m.info.format]?' · '+esc(formatLabels[m.info.format][+en]):'')+'</div><h2 id="modalTitle">'+title(m)+'</h2>'+
  (m.info.director?'<p class="direct">'+ui('Direção de ','Directed by ')+esc(m.info.director)+'</p>':'')+
  (altTitle(m)?'<p class="alternate-title">'+altTitle(m)+'</p>':'')+
  (m.info.note?'<p class="detail-synopsis">'+esc(m.info.note[+en])+'</p>':'')+(picks.has(m.id)?badge:'')+
  '<div class="detail-primary"><button class="gold" data-similar>'+ic('spark')+ui('Mais como este','More like this')+'</button><a href="https://www.imdb.com/title/'+esc(m.imdb)+'/" target="_blank" rel="noopener noreferrer">IMDb ↗</a></div></section></div>'+
  '<div class="buttons detail-actions">'+action('saved','book',ui('Salvar','Save'),ui('Na lista','Saved'))+
  action('likes','heart',ui('Gosto desse','I like this'),ui('Favorito','Favorite'))+
  action('seen','eye',ui('Já vi','Seen'),ui('Visto','Watched'))+'</div>'+
  '<div class="detail-body">'+catalogFacts(m)+
  '<section class="why"><div class="detail-kicker">'+ui('O ENCONTRO','THE CONNECTION')+'</div><h3>'+ui('Por que este filme?','Why this film?')+'</h3><div class="pillrow">'+(mood||tagsFor(m).slice(0,5).map(label).join(' · '))+'</div>'+
  (paragraph?'<p>'+paragraph+'</p>':'')+themeReason+wordReason+refReason+neuralReason+facetReason+
  '<p>'+signal+'</p><p class="small">'+(active&&q.limit?ui('Dentro do limite de ','Within your ')+q.limit+ui(' minutos. ',' minute limit. '):'')+
  (active&&q.must.includes('end')?ui('O filtro de desfecho foi respeitado.','Your ending filter is applied.'):'')+'</p></section></div>','film');
}
function filters(){
 const input=$('query').value.trim();draft=input!==text?{...parse(input),facets:{...emptyFacets(),...q.facets}}:structuredClone(q);show('<div class="eyebrow">Aftertaste</div><h2 id="modalTitle">'+ui('Ajustar a sessão','Refine tonight’s picks')+'</h2><div id="editor"></div><div class="filterEnd"><button data-clear>'+ui('Limpar tudo','Reset all')+'</button><button class="gold" data-apply id="apply"></button></div>');
 updateEditor();
}
function facetControls(draft){
 const active=facetKeys.filter(k=>draft.facets[k]).length;
 const fields=facetKeys.map(key=>{
  const options=facetOptions(key,en);
  return '<label>'+esc(facetField(key,en))+'<select data-catalog-facet="'+key+'"><option value="">'+ui('Todos','Any')+'</option>'+options.map(o=>'<option value="'+esc(o.value)+'" '+(o.value===draft.facets[key]?'selected':'')+'>'+esc(o.label)+' · '+o.count+'</option>').join('')+'</select></label>';
 }).join('');
 return '<details class="catalog-filter-panel" '+(active?'open':'')+'><summary>'+ui('Catálogo e curadoria','Catalog and curation')+(active?' · '+active:'')+'</summary><p class="small">'+ui('Combine filtros obrigatórios de catálogo. Dados ausentes só entram quando não há filtro específico ou quando você seleciona “Não informado”. Os totais de cada opção referem-se ao catálogo inteiro.','Combine required catalog filters. Missing facts match only when no specific filter is set or when you select “Not cataloged”. Option totals refer to the entire catalog.')+'</p><div class="tunegrid">'+fields+'</div><button type="button" class="option" data-clearfacets>'+ui('Limpar filtros de catálogo','Clear catalog filters')+'</button></details>';
}
function updateEditor(){
 draft.facets={...emptyFacets(),...draft.facets};
 const group=(title,keys,set)=>'<fieldset><legend>'+title+'</legend>'+keys.map(k=>'<button class="option" data-option="'+set+':'+k+'" aria-pressed="'+draft[set].includes(k)+'">'+(set.startsWith('theme')?themeLabel(k):label(k))+'</button>').join('')+'</fieldset>';
 $('editor').innerHTML='<p class="small">'+ui('Gêneros e limites são obrigatórios. Clima e temas ajudam a ordenar. Evitar um tema exclui correspondências detectadas nas descrições, não garante ausência do assunto.','Genres and limits are required. Mood and themes help rank films. Avoiding a theme excludes detected matches, not a guarantee of absence.')+'</p>'+
  facetControls(draft)+
  group(ui('Gêneros e temas','Genres and themes'),genres,'must')+
  group(ui('Clima da sessão','Mood and pace'),[...tone,'talk','visual','travel','friends','city','nostalgia'],'want')+
  '<details><summary>'+ui('Temas da história','Story themes')+'</summary>'+group(ui('Buscar temas','Prefer themes'),themeKeys,'themeWant')+group(ui('Evitar temas detectados','Avoid detected themes'),themeKeys,'themeAvoid')+'</details>'+
  ((draft.terms.length||draft.denseText)?'<p class="small">'+ui('Texto livre: ','Text match: ')+esc(draft.terms.join(' · ')||draft.denseText)+' <button class="option" data-dropwords>'+ui('Remover','Remove')+'</button></p>':'')+
  group(ui('Preferências obrigatórias','Required preferences'),['end','couple','classic','modern'],'must')+
  group(ui('Evitar','Avoid'),[...new Set(['horror','sad','dark','tense','rom','drama','slow','animation','romcom',...draft.avoid])],'avoid')+
  '<div class="tunegrid"><label>'+ui('Duração máxima (min)','Max runtime (min)')+'<input type="number" min="1" max="999" id="duration" value="'+(draft.limit||'')+'" placeholder="'+ui('Sem limite','Any length')+'"></label>'+
  '<label>'+ui('Exploração','Discovery')+'<select id="novel">'+[ui('Familiar','Familiar'),ui('Equilibrada','Balanced'),ui('Surpreenda-me','Surprise me')].map((v,i)=>'<option value="'+i+'" '+(i===draft.novelty?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div>'+
  (draft.after||draft.before?'<button class="option" data-unset="era">'+[draft.after||'…',draft.before||'…'].join('–')+ic('close')+'</button>':'')+
  [...draft.refs,...draft.blocked].map(i=>'<button class="option" data-unset="'+i+'">'+(draft.blocked.includes(i)?ui('Excluir','Exclude'):ui('Referência','Reference'))+' · '+title(index.get(i))+ic('close')+'</button>').join('');
 $('duration').oninput=e=>{draft.limit=Math.min(999,Math.max(0,Math.floor(+e.target.value)));if(e.target.value)e.target.value=draft.limit||'';countMatches()};
 $('novel').onchange=e=>draft.novelty=+e.target.value;
 $('editor').querySelectorAll('[data-catalog-facet]').forEach(el=>{el.onchange=()=>{draft.facets[el.dataset.catalogFacet]=el.value;countMatches();}});
 countMatches();
}
function countMatches(){
 const n=movies.filter(m=>match(m,draft)&&![...draft.refs,...pref.seen,...pref.likes].includes(m.id)).length;
 $('apply').textContent=ui('Ver '+n+' filme'+(n===1?'':'s'),'Show '+n+' film'+(n===1?'':'s'));
}
function profile(){
 $('sub').innerHTML='<div class="eyebrow">Aftertaste</div><h1>'+ui('Meu gosto','My taste')+'</h1><p class="summary">'+ui('Marque os filmes de que você gosta. Eles orientam as recomendações futuras. Favoritos e filmes vistos ficam fora das próximas sessões.','Pick films you like to shape future recommendations. Favorites and watched films stay out of new suggestions.')+'</p><div class="searchbox">'+ic('search')+'<input id="find" type="search" aria-label="'+ui('Buscar filme','Find a film')+'" placeholder="'+ui('Buscar por título ou direção','Search by title or director')+'"></div><div id="pinned"></div><div class="chooser" id="profileGrid"></div>';
 $('find').oninput=profileGrid;profileGrid();
}
function profileGrid(){
 const v=norm($('find').value);
 $('pinned').innerHTML='<div class="minirow">'+['likes','seen'].map(k=>'<button class="option" data-show="'+k+'">'+(k==='likes'?ui('Favoritos','Favorites'):ui('Vistos','Watched'))+' · '+pref[k].length+'</button>').join('')+'<button class="option" data-show="all">'+ui('Todos','All')+' · '+movies.length+'</button></div>';
 const show=$('profileGrid').dataset.show||'all';
 const found=movies.filter(m=>(show==='all'||pref[show].includes(m.id))&&norm(metadataSearch(m)).includes(v));
 $('profileGrid').innerHTML=found.map(m=>'<div class="rowPick"><button data-film="'+m.id+'"><img loading="lazy" referrerpolicy="no-referrer" src="'+poster(m)+'" alt=""><span>'+title(m)+'<small>'+m.year+'</small></span></button>'+['likes','seen'].map((k,j)=>'<button aria-label="'+(j?ui('Visto','Seen'):ui('Favorito','Favorite'))+' · '+title(m)+'" data-pref="'+k+':'+m.id+'" aria-pressed="'+pref[k].includes(m.id)+'">'+ic(j?'eye':'heart',!j&&pref[k].includes(m.id))+'</button>').join('')+'</div>').join('')||'<p>'+ui('Nenhum filme encontrado.','No films found.')+'</p>';
 $('pinned').querySelector('[data-show="'+show+'"]').setAttribute('aria-pressed',true);
}
let tasteSearch='',tasteGenre='',tastePage=0;
const tasteMovies=movies.filter(m=>picks.has(m.id));
function taste(){
 const searchLabel=ui('Título, direção ou ano','Title, director or year');
 const genreLabel=ui('Todos os gêneros','All genres');
 $('sub').innerHTML='<section class="curation"><div class="tasteHead">'+avatar+'<div><h1>Guilherme’s <em>Taste</em></h1>'+
 '<p>'+ui('Uma seleção pessoal de '+picks.size+' títulos. Escolha um para descobrir outros com algo em comum.','A personal selection of '+picks.size+' titles. Pick one to discover others like it.')+'</p></div></div>'+
 '<div class="shelfTools"><label class="searchbox">'+ic('search')+'<input type="search" id="tasteFind" aria-label="'+searchLabel+'" placeholder="'+searchLabel+'"></label>'+
 '<select id="tasteGenre" aria-label="'+ui('Filtrar por gênero','Filter by genre')+'"><option value="">'+genreLabel+'</option>'+
 genres.filter(g=>tasteMovies.some(m=>has(m,g))).sort((a,b)=>label(a).localeCompare(label(b))).map(g=>'<option value="'+g+'">'+label(g)+'</option>').join('')+'</select>'+
 '<div class="turn"><small role="status" id="tasteCount"></small><button id="tastePrev" aria-label="'+ui('Página anterior','Previous page')+'">'+ic('prev')+'</button><button id="tasteNext" aria-label="'+ui('Próxima página','Next page')+'">'+ic('next')+'</button></div></div>'+
 '<div class="collection-toolbar"><span>'+ui('Explorar a coleção','Explore the collection')+'</span>'+densityControl()+'</div><div id="tasteGrid" class="films"></div></section>';
 $('tasteFind').value=tasteSearch;$('tasteGenre').value=tasteGenre;
 $('tasteFind').oninput=e=>{tasteSearch=e.target.value;tastePage=0;tasteGrid()};
 $('tasteGenre').onchange=e=>{tasteGenre=e.target.value;tastePage=0;tasteGrid()};
 $('tastePrev').onclick=()=>{tastePage--;tasteGrid()};
 $('tasteNext').onclick=()=>{tastePage++;tasteGrid()};
 tasteGrid();
}
function tasteGrid(){
 const term=norm(tasteSearch);
 const first=[130,37,30,20,45];
 const found=tasteMovies.filter(m=>(!tasteGenre||has(m,tasteGenre))&&norm(metadataSearch(m)).includes(term))
 .sort((a,b)=>((first.indexOf(a.id)+1)||99)-((first.indexOf(b.id)+1)||99)||(en?a.en:a.pt).localeCompare(en?b.en:b.pt,en?'en':'pt-BR'));
 const n=size()*2;
 tastePage=Math.max(0,Math.min(tastePage,Math.ceil(found.length/n)-1));
 const start=tastePage*n;
 $('tasteCount').textContent=found.length?(start+1)+'–'+Math.min(found.length,start+n)+ui(' de ',' of ')+found.length:ui('Nenhum resultado','No matches');
 $('tastePrev').disabled=!start;$('tasteNext').disabled=start+n>=found.length;
 $('tasteGrid').innerHTML=cards(found.slice(start,start+n).map(m=>({m})),'taste')||'<p class="noMatch">'+ui('Nenhum título encontrado. Tente outro nome ou gênero.','No matches. Try a different title or genre.')+'</p>';
}
function library(){
 $('sub').innerHTML='<div class="eyebrow">Aftertaste</div><h1>'+ui('Minha lista','Watchlist')+'</h1><p class="summary">'+ui('Salvos neste navegador. Use o marcador para adicionar ou remover filmes.','Saved in this browser. Use the bookmark to add or remove films.')+'</p>'+(pref.saved.length?'<div class="collection-toolbar"><span>'+pref.saved.length+ui(' títulos salvos',' saved titles')+'</span>'+densityControl()+'</div><div class="films">'+cards([...pref.saved].reverse().map(id=>({m:index.get(id)})),'saved')+'</div>':'<a href="#discover" class="gold">'+ui('Escolher um filme','Find a film')+'</a>');
}
// Share the comparison using only preset IDs. Free text and saved films stay local.
const optionFromURL=(key,choices)=>{
 const value=Number(new URL(location.href).searchParams.get(key));
 return choices.includes(value)?value:choices[0];
};
let reference=optionFromURL('film',references),sessionChoice=optionFromURL('intent',sessions.map((_,i)=>i)),minutes=optionFromURL('minutes',limits);
function syncComparison(){
 const url=new URL(location.href);
 for(const [key,value,initial] of [['film',reference,references[0]],['intent',sessionChoice,0],['minutes',minutes,0]]){
  if(value===initial)url.searchParams.delete(key);else url.searchParams.set(key,value);
 }
 history.replaceState(history.state,'',url);
}
function comparison(){
 const selector=(id,caption,choices,current)=>'<label>'+caption+'<select id="'+id+'">'+
  choices.map(([value,name])=>'<option value="'+value+'" '+(value===current?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';
 const runtime=[ui('Sem limite extra','No extra limit'),ui('Até 1h45','Up to 1h 45m'),ui('Até 1h30','Up to 1h 30m')];
 $('compare').innerHTML='<div class="tunegrid">'+
  selector('reference',ui('Filme de referência','Reference film'),references.map(id=>[id,title(index.get(id))]),reference)+
  selector('intent',ui('Hoje eu quero','Tonight I want'),sessions.map((s,i)=>[i,s[+en]]),sessionChoice)+'</div>'+
  '<div id="timeCaps" class="minirow" role="group" aria-label="'+ui('Duração máxima','Runtime limit')+'">'+
  limits.map((limit,i)=>'<button class="option" data-minutes="'+limit+'">'+runtime[i]+'</button>').join('')+'</div>'+
  '<div aria-live="polite" aria-atomic="true"><div id="compareLists"></div><p id="changeNote"></p></div>';
 function refresh(){
  reference=+$('reference').value;sessionChoice=+$('intent').value;
  for(const button of $('timeCaps').children)button.setAttribute('aria-pressed',+button.dataset.minutes===minutes);
  const {before,requested,after}=compare(reference,sessionChoice,minutes,en?'en':'pt');
  const column=(name,matches)=>{
   const rows=matches.slice(0,3).map(({m})=>'<li><img loading="lazy" alt="" referrerpolicy="no-referrer" src="'+poster(m)+'"><span>'+title(m)+'<small>'+m.year+' · '+m.min+' min</small></span></li>').join('');
   return '<div><h3>'+name+'</h3><small>'+matches.length+(matches.length===1?ui(' candidato',' candidate'):ui(' candidatos',' candidates'))+'</small><ol>'+rows+'</ol></div>';
  };
  $('compareLists').innerHTML=column(ui('Só a referência','Reference only'),before)+column(ui('Com o pedido de hoje','With tonight’s request'),after);
  const first=requested[0]?.m;
  let note='';
  if(!after.length)note=ui('Nenhum filme atende a todos os filtros. Tente um limite maior ou outro pedido.','No film fits every filter. Try a longer runtime or a different request.');
  else if(minutes&&first.min>minutes)note=ui(first.pt+' liderava a lista, mas dura '+first.min+' min. Com o limite de '+minutes+' min, '+after[0].m.pt+' passa para o primeiro lugar.',first.en+' was first, but runs for '+first.min+' min. With a '+minutes+'-minute limit, '+after[0].m.en+' moves into first place.');
  else if(minutes)note=ui(first.pt+' continua em primeiro porque cabe no limite de '+minutes+' min.',first.en+' still ranks first because it fits the '+minutes+'-minute limit.');
  $('changeNote').textContent=note;$('changeNote').hidden=!note;
 }
 $('timeCaps').onclick=event=>{
  const button=event.target.closest('button[data-minutes]');
  if(!button)return;
  minutes=+button.dataset.minutes;
  refresh();syncComparison();
 };
 $('reference').onchange=$('intent').onchange=()=>{refresh();syncComparison()};
 refresh();
}
function page(top=true){
 if($('popup').open)$('popup').close();
 where=location.hash.slice(1);if(!['taste','profile','saved','project'].includes(where))where='discover';
 setNav();$('discover').hidden=where!=='discover';$('sub').hidden=where==='discover';
 if(where==='discover')renderResults();else if(where==='taste')taste();else if(where==='profile')profile();else if(where==='saved')library();else {$('sub').innerHTML=research(en,facts);comparison()}
 if(top)window.scrollTo(0,0);
}
function goResults(){
 if(matchMedia('(max-width:800px)').matches||$('choices').getBoundingClientRect().top>innerHeight*.65)$('choices').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function queryError(invalid){
 const input=$('query');
 if(invalid)input.setAttribute('aria-invalid','true');
 else input.removeAttribute('aria-invalid');
 $('queryError').textContent=invalid?ui('Escreva um título ou o que quer sentir. Você também pode usar um exemplo.','Enter a film title or a mood, or try an example.'):'';
}
$('query').oninput=()=>queryError(false);
function execute(){
 const typed=$('query').value.trim();
 queryError(!typed);
 if(!typed){$('query').focus();return}
 if(text!==typed)q={...parse(typed),facets:{...emptyFacets(),...q.facets}};
 text=typed;renderResults(true);goResults();
}
$('queryForm').onsubmit=e=>{e.preventDefault();execute()};
$('query').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('queryForm').requestSubmit()}};
$('erase').onclick=()=>{queryError(false);$('query').value='';$('query').focus()};
$('sample').onclick=()=>{sample=(sample+1)%examples.length;$('query').value=examples[sample][+en];text=$('query').value;q={...parse(text),facets:{...emptyFacets(),...q.facets}};renderResults(true)};
$('filter').onclick=filters;
$('neuralToggle').onclick=()=>{if(neuralEnabled){disableNeural();renderResults(true);return}try{const generation=++neuralGeneration;neuralEnabled=true;neuralStatus='loading';neuralClient=createNeuralClient(p=>{if(neuralEnabled&&generation===neuralGeneration){neuralProgress=p;updateNeuralControl()}});renderResults(true)}catch{disableNeural(true);renderResults()}};
$('previous').onclick=()=>{offset=Math.max(0,offset-size());renderResults()};
$('next').onclick=()=>{if(offset+size()<list.length)offset+=size();renderResults()};
$('bottomPrev').onclick=()=>{if(offset>0){offset=Math.max(0,offset-size());renderResults();$('choices').scrollIntoView({block:'start',behavior:'auto'})}};
$('bottomNext').onclick=()=>{if(offset+size()<list.length){offset+=size();renderResults();$('choices').scrollIntoView({block:'start',behavior:'auto'})}};
$('info').onclick=()=>{location.hash='project';if(where==='project')window.scrollTo(0,0)};
$('close').onclick=()=>$('popup').close();
$('popup').onclick=e=>{if(e.target===$('popup')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
const similarText=m=>ui('Um filme parecido com '+m.pt,'A film similar to '+m.en);
for(const l of ['pt','en'])$(l).onclick=()=>{
 let dirty=$('query').value!==text;let val=$('query').value;
 const ref=q.refs.length===1&&index.get(q.refs[0]);
 const generated=ref&&text===similarText(ref);
 en=l==='en';if(generated)text=similarText(ref);
 const preset=examples.find(x=>x.includes(text));if(preset)text=preset[+en];
 try{localStorage.setItem('aftertaste-lang',l)}catch{}
 const url=new URL(location.href);url.pathname=new URL(l==='en'?'en.html':'index.html',url).pathname;window.history.replaceState(null,'',url);
 translate();if(dirty)$('query').value=val;
 if($('query').hasAttribute('aria-invalid'))queryError(true);
 page(false);
};
document.addEventListener('click',event=>{
 if(event.target.closest('.tasteSeal')&&$('popup').open)$('popup').close();
 const b=event.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.density!==undefined){setDensity(d.density);return}
 if(d.film)details(+d.film);
 else if(d.mark){
  toggle('saved',+d.mark);
  if(where==='saved')library();else{
   const active=pref.saved.includes(+d.mark);
   b.setAttribute('aria-pressed',active);b.innerHTML=ic('book',active);
   b.setAttribute('aria-label',(active?ui('Remover da lista','Remove from watchlist'):ui('Salvar na lista','Save to watchlist'))+' · '+title(index.get(+d.mark)));
  }
 }else if(d.act){
   const id=current;toggle(d.act,id);
   if(where==='profile')profileGrid();else if(where==='saved')library();else if(where==='taste')tasteGrid();else renderResults();
   if(where==='saved'&&!pref.saved.includes(id))$('popup').close();else{details(id);$('content').querySelector('[data-act="'+d.act+'"]').focus({preventScroll:true})}
 }else if(d.similar!==undefined){
   const m=index.get(current);$('popup').close();
   text=similarText(m);$('query').value=text;queryError(false);
   q={...blank(),facets:{...emptyFacets(),...q.facets}};q.refs=[m.id];q.novelty=0;q.detected=true;offset=0;
   if(where==='discover'){renderResults();$('choices').scrollIntoView()}else location.hash='discover';
 }else if(d.pref){
   const [field,id]=d.pref.split(':');toggle(field,+id);profileGrid();
   $('profileGrid').querySelector('[data-pref="'+d.pref+'"]')?.focus({preventScroll:true});
 }else if(d.show){$('profileGrid').dataset.show=d.show;profileGrid()}
 else if(d.refine!==undefined||b.id==='moreTags')filters();
 else if(d.remove){
   const [field,k]=d.remove.split(':');
   if(field==='refs')q.refs=q.refs.filter(id=>id!==+k);else if(field==='mode')q.novelty=1;else if(field==='time')q.limit=0;else if(field==='year'){q.after=0;q.before=0}else if(field==='terms')q.terms=[];else if(field==='facet')q.facets[k]='';else q[field]=q[field].filter(x=>x!==k);
   if(field!=='facet')q.denseText='';
   renderResults(true);
 }else if(d.option){
   const [field,k]=d.option.split(':');const add=!draft[field].includes(k);
   for(const f of (field.startsWith('theme')?['themeWant','themeAvoid']:['must','want','avoid']))draft[f]=draft[f].filter(x=>x!==k);
   if(add)draft[field].push(k);draft.denseText='';updateEditor();
   $('editor').querySelector('[data-option="'+d.option+'"]')?.focus({preventScroll:true});
 }else if(d.unset){
   if(d.unset==='era'){draft.before=0;draft.after=0}else{for(const f of ['blocked','refs'])draft[f]=draft[f].filter(id=>id!==+d.unset)}
   updateEditor();
 }else if(d.clearfacets!==undefined){draft.facets=emptyFacets();updateEditor();}
 else if(d.dropwords!==undefined){draft.terms=[];draft.denseText='';updateEditor()}
 else if(d.clear!==undefined){draft=blank();updateEditor()}
 else if(d.apply!==undefined){text=$('query').value.trim();q=draft;q.detected=true;$('popup').close();renderResults(true);goResults()}
});
window.addEventListener('hashchange',()=>page());
let lastSize=size();window.addEventListener('resize',()=>{if(lastSize!==size()){lastSize=size();if(where==='discover')renderResults(true);else if(where==='taste')tasteGrid()}});
translate();page();
