import {index,labels,parse,rank,match,blank,spotlight} from './engine.mjs?v=metadata4';
import {movies,picks} from './collection.mjs?v=metadata4';
import {examples,compare,references,sessions,limits} from './scenarios.mjs';
import {research} from './study.mjs';
import {facts} from './neighbors.mjs';
import {datasetMetadata,editorialMetadata,supplementalMetadata,metadataCoverage,metadataSearch} from './film-metadata.mjs?v=metadata4';
import {tasteEditorial} from './taste-editorial.mjs?v=metadata4';
import assert from 'node:assert/strict';
assert.equal(movies.length,605);assert.equal(index.size,movies.length);
assert.equal(new Set(movies.map(m=>m.imdb)).size,605);
assert.equal(picks.size,196); for(const id of picks)assert(index.has(id));
for(const m of movies) {
 assert(m.tags.length&&m.en&&m.pt&&m.img);
 for(const t of m.tags)assert(labels[t],m.en+':'+t);
 assert(!match(m,{...blank(),limit:1}));
}
const coverage=metadataCoverage(movies);
assert.equal(coverage.total,605);assert.equal(coverage.profiles,605);
assert.equal(coverage.matched,Object.keys(datasetMetadata).length);
assert.equal(coverage.matched,297);
assert.equal(coverage.editorial,Object.keys(editorialMetadata).length+Object.keys(tasteEditorial).length+Object.keys(supplementalMetadata).length);
assert.equal(Object.keys(tasteEditorial).length,107);
assert.equal(Object.keys(supplementalMetadata).length,121);
assert.equal(coverage.notes,355);
for(const [id,entry] of Object.entries(supplementalMetadata)){
 const m=movies.find(movie=>movie.imdb===id);
 assert(m&&!picks.has(m.id)&&entry.note.length===2&&entry.note.every(s=>s.length>40));
 assert.equal(m.info.note[0],entry.note[0]);
 assert.equal(m.info.note[1],entry.note[1]);
 assert(m.info.originalTitle&&m.info.originalTitle!=='='&&m.info.director&&m.info.countries.length&&m.info.languages.length);
}
assert.equal(coverage.directors,468);
for(const [id,entry] of Object.entries(tasteEditorial)){
 const m=movies.find(movie=>movie.imdb===id);
 assert(m&&picks.has(m.id)&&entry.note.every(s=>s.length>40));
 if(entry.reference)assert(entry.reference.startsWith('https://'));
}
assert(movies.filter(m=>picks.has(m.id)).every(m=>m.info.note&&m.info.director));
assert.equal(movies.find(m=>m.imdb==='tt7277634').info.format,'episode');
assert.equal(movies.find(m=>m.imdb==='tt8465676').info.format,'special');
for(const id of Object.keys(datasetMetadata))assert(movies.some(m=>m.imdb===id));
assert(movies.every(m=>m.info&&(!m.info.note||(m.info.note.length===2&&m.info.note.every(v=>typeof v==='string'&&v.length>0)))));
for(const m of movies){
 const i=m.info;
 assert.equal(i.decade,Math.floor(m.year/10)*10);
 assert.equal(i.ending,m.tags.includes('end')?'happy':null);
 for(const group of [i.genres,i.mood,i.themes,i.style,i.origin])assert(group.every(k=>m.tags.includes(k)&&k!=='end'&&k!=='couple'));
 if(i.metadataMatch){assert(i.source.startsWith('https://'));assert(['tmdb-id','tmdb-title-year','imdb-id'].includes(i.metadataMatch));}
 if(m.min==null)assert.equal(i.format,'miniseries');
 if(!i.metadataMatch&&!i.editorial){assert.equal(i.originalTitle,null);assert.equal(i.countries.length,0);assert.equal(i.languages.length,0);}
}
const late=movies.find(m=>m.imdb==='tt0041154');
assert.equal(late.info.director,'Yasujiro Ozu');assert(late.info.originalTitle);assert(metadataSearch(late).includes(late.info.originalTitle));
assert.equal(movies.find(m=>m.imdb==='tt0056119').info.format,'short');
assert.equal(movies.find(m=>m.imdb==='tt9059760').info.format,'miniseries');
for(const lang of [false,true])assert(research(lang,facts).includes('605'));
const selected=[...picks];
let count=0;
for(const [pt,en] of examples){
 const a=parse(pt), b=parse(en); 
 assert.deepEqual(a,b);
 for(const s of [pt,en])for(const width of [4,5,6]){
 const q=parse(s), rows=spotlight(rank(q),width);
 for(let offset=0;offset<rows.length;offset+=width){
  const page=rows.slice(offset,offset+width),h=page.filter(r=>r.highlight);
  assert(h.length<=2&&h.every(row=>picks.has(row.m.id)));
  if(!offset)assert(h.length>0,s);
  assert(page.every(r=>match(r.m,q)&&!q.refs.includes(r.m.id)));count++;
 }
 assert.equal(new Set(rows.map(row=>row.m.id)).size,rows.length);
 }
}
const reflect=parse('Adoro Blade Runner e quero algo tenso, de ficção científica, que me deixe pensando');
assert.deepEqual(reflect,parse('I love Blade Runner and want tense sci-fi that makes me think'));
assert.equal(index.get(reflect.refs[0]).en,'Blade Runner');
assert.deepEqual(reflect.want,['reflect','tense']);
assert.deepEqual(reflect.must,['scifi']);
assert.deepEqual(parse('sem filmes que me façam pensar').avoid,['reflect']);
assert.deepEqual(parse('nothing thought-provoking').avoid,['reflect']);
assert.deepEqual(parse('um filme contemplativo').want,['quiet']);
assert.deepEqual(parse('something that leaves me thinking').want,['reflect']);
const reflecting=rank(reflect);
assert(reflecting.length&&reflecting[0].parts.includes('reflect'));
assert(reflecting.every(r=>r.m.tags.includes('scifi')&&!reflect.refs.includes(r.m.id)));
assert(reflecting.some(r=>!r.parts.includes('reflect'))); // a preference, not a constraint
const profile={seen:selected.slice(0,75),likes:selected.slice(75)};
const hidden=spotlight(rank(blank(),profile),5);
assert.equal(hidden.length,409);assert(!hidden.some(row=>row.highlight||picks.has(row.m.id)));
assert.deepEqual(rank(parse('comédia com até 1 minuto')),[]);
for(const [t,name] of [['filme como Ainda Estou Aqui',"I'm Still Here"],['Depois de 2010, como Duna','Dune'],['Algo parecido com Retrato de uma jovem em chamas','Portrait of a Lady on Fire'],['como Medianeras','Sidewalls']])assert.equal(index.get(parse(t).refs[0])?.en,name);
assert.equal(parse('a thriller after 2001').after,2002);
assert.equal(parse('a thriller after 2001').refs.length,0);
for(const ref of references)for(const i of sessions.keys())for(const m of limits){
 const a=compare(ref,i,m,'en'), b=compare(ref,i,m,'pt');
 assert.equal(a.before.length,94);
 assert(a.after.every(r=>r.m.id<1000&&(!m||r.m.min<=m)));
 assert.deepEqual(a.after.map(r=>r.m.id),b.after.map(r=>r.m.id));
}
console.log(count,'result pages / 605 films / 196 selections /',references.length*sessions.length*limits.length,'bilingual comparisons OK');
