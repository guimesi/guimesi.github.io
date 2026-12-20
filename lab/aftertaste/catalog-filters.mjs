/* Hard metadata filters use existing catalog facts, not text guesses.
 * Missing facts never satisfy a specific selection. Unknown is explicit.
 * A selected value must be present; different facets combine by AND. */
import {movies,picks} from './collection.mjs?v=metadata5';
export const facetKeys=['director','country','language','decade','format','curation'];
export const emptyFacets=()=>Object.fromEntries(facetKeys.map(k=>[k,'']));
const unknown='__unknown__';
export const formatNames={feature:['Longa-metragem','Feature film'],short:['Curta-metragem','Short film'],miniseries:['Minissérie','Miniseries'],special:['Especial','Special'],episode:['Episódio de TV','TV episode'],'tv-movie':['Filme para TV','TV movie'],'feature-length':['Longa duração (formato não confirmado)','Feature length (format unconfirmed)'],'short-length':['Curta duração (formato não confirmado)','Short length (format unconfirmed)'],[unknown]:['Formato e duração não informados','Unknown format and length']};
const fieldNames={director:['Direção','Director'],country:['País / região','Country / region'],language:['Idioma catalogado','Cataloged language'],decade:['Década','Decade'],format:['Formato / duração','Format / length'],curation:['Curadoria','Curation']};
export function facetField(key,en){return fieldNames[key]?.[+en]||key;}
const clean=s=>String(s||'').trim();
const keyOf=s=>clean(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
function values(m,key){
 const i=m.info||{};
 if(key==='director')return [...new Set(clean(i.director||m.dir).split(/,\s*|\s+&\s+|\s+and\s+/).map(clean).filter(Boolean).map(keyOf))];
 if(key==='country')return i.countries||[];
 if(key==='language')return i.languages||[];
 if(key==='decade')return m.year?[String(Math.floor(m.year/10)*10)]:[];
 if(key==='format')return [i.format||i.lengthBand||unknown];
 if(key==='curation')return [picks.has(m.id)?'taste':'other'];
 return [];
}
const directorNames=new Map();
for(const m of movies)for(const name of clean(m.info?.director||m.dir).split(/,\s*|\s+&\s+|\s+and\s+/).map(clean).filter(Boolean)){if(!directorNames.has(keyOf(name)))directorNames.set(keyOf(name),name);}
const localCodes={CSK:['Tchecoslováquia','Czechoslovakia'],SU:['União Soviética','Soviet Union'],cmn:['Mandarim','Mandarin'],nan:['Taiwanês','Taiwanese'],kvk:['Língua de sinais coreana','Korean Sign Language'],zxx:['Sem diálogo falado','No spoken dialogue'],yue:['Cantonês','Cantonese']};
function codeName(code,type,en){
 if(localCodes[code])return localCodes[code][+en];
 try{return new Intl.DisplayNames([en?'en':'pt-BR'],{type}).of(code)||code;}catch{return code;}
}
export function facetLabel(key,value,en){
 if(key==='format')return formatNames[value]?.[+en]||value;
 if(value===unknown)return en?'Not cataloged':'Não informado';
 if(key==='director')return directorNames.get(value)||value;
 if(key==='country'||key==='language')return codeName(value,key==='country'?'region':'language',en);
 if(key==='decade')return en?value+'s':'Anos '+value;
 if(key==='curation')return value==='taste'?'Guilherme’s Taste':en?'Other titles':'Fora da seleção';
 return value;
}
export function matchesFacets(m,facets={}){
 return facetKeys.every(k=>{const selected=facets[k];if(!selected)return true;const v=values(m,k);return selected===unknown?!v.length||v.includes(unknown):v.includes(selected);});
}
export function facetOptions(key,en,pool=movies){
 const counts=new Map();
 for(const m of pool){const v=values(m,key);for(const x of new Set(v.length?v:[unknown]))counts.set(x,(counts.get(x)||0)+1);}
 return [...counts].map(([value,count])=>({value,count,label:facetLabel(key,value,en)})).sort((a,b)=>key==='decade'?Number(a.value)-Number(b.value):a.value===unknown?1:b.value===unknown?-1:a.label.localeCompare(b.label,en?'en':'pt-BR'));
}
