/* Presentation only: no ranking, catalog mutations or network calls. */
export function escapeHTML(value){
 return String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
export const normalizeDensity=value=>value==='posters'?'posters':'editorial';
export function densityMarkup(density,english){
 const names=english?['Editorial','Posters']:['Editorial','Cartazes'];
 return '<div class="view-switch" role="group" aria-label="'+(english?'Card view':'Exibição dos cartões')+'">'+['editorial','posters'].map((value,i)=>'<button type="button" data-density="'+value+'" aria-pressed="'+(normalizeDensity(density)===value)+'">'+names[i]+'</button>').join('')+'</div>';
}
export function filmCard(m,{english=false,saved=false,curated=false,tags=[],posterURL='',duration='',badgeHTML='',bookmarkHTML='',featured=false}={}){
 const e=escapeHTML,t=e(english?m.en:m.pt),id=e(m.id);
 const note=m.info?.note?.[+english];
 const director=m.info?.director;
 const open=english?'Open ':'Abrir ';
 const save=english?(saved?'Remove from watchlist':'Save to watchlist'):(saved?'Remover da lista':'Salvar na lista');
 const tagMarkup=tags.slice(0,3).map(k=>'<span>'+e(k)+'</span>').join('');
 const leadClass=featured?' film-lead':'';
 const leadLabel=featured?'<div class="lead-kicker"><span class="lead-number">01</span>'+ (english?'FIRST PICK':'PRIMEIRA SUGESTÃO')+'</div>':'';
 const leadAction=featured?'<button type="button" class="lead-open" data-film="'+id+'">'+(english?'Explore film':'Explorar filme')+' <span aria-hidden="true">↗</span></button>':'';
 return '<article class="film'+leadClass+'"><div class="poster"><button type="button" class="cover" data-film="'+id+'" aria-label="'+open+t+'"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+e(posterURL)+'" width="300" height="450" alt=""></button>'+
 (curated?badgeHTML:'')+'<button type="button" class="mark" aria-pressed="'+saved+'" data-mark="'+id+'" aria-label="'+save+' · '+t+'">'+bookmarkHTML+'</button></div>'+
 '<div class="film-copy">'+leadLabel+'<button type="button" class="filmname" data-film="'+id+'">'+t+'</button><div class="meta"><span>'+e(m.year)+'</span><i aria-hidden="true"></i><span>'+e(duration)+'</span></div>'+
 (director?'<p class="card-director">'+e(director)+'</p>':'')+(tagMarkup?'<p class="card-profile">'+tagMarkup+'</p>':'')+(note?'<p class="card-note">'+e(note)+'</p>':'')+leadAction+'</div></article>';
}
