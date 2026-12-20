import {index,labels,parse,rank,match,blank,spotlight} from './engine.mjs?v=demo2';
import {movies,picks} from './collection.mjs';
import {examples,compare,references,sessions,limits} from './scenarios.mjs';
import {research} from './study.mjs';
import {facts} from './neighbors.mjs';
import assert from 'node:assert/strict';
assert.equal(movies.length,606);assert.equal(index.size,movies.length);
assert.equal(new Set(movies.map(m=>m.imdb)).size,606);
assert.equal(picks.size,197); for(const id of picks)assert(index.has(id));
for(const m of movies) {
 assert(m.tags.length&&m.en&&m.pt&&m.img);
 for(const t of m.tags)assert(labels[t],m.en+':'+t);
 assert(!match(m,{...blank(),limit:1}));
}
for(const lang of [false,true])assert(research(lang,facts).includes('606'));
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
console.log(count,'result pages / 606 films / 197 selections /',references.length*sessions.length*limits.length,'bilingual comparisons OK');
