import assert from 'node:assert/strict';
import {movies,picks} from './collection.mjs?v=metadata5';
import {blankDiscovery,parseDiscovery,rankDiscovery,matchesDiscovery} from './discovery.mjs?v=facets1';
import {emptyFacets,facetKeys,facetLabel,facetOptions,matchesFacets} from './catalog-filters.mjs?v=facets1';
import {fuseDense} from './neural.mjs?v=facets1';
assert.equal(movies.length,605);assert.equal(picks.size,196);
const blank=blankDiscovery();
assert.deepEqual(blank.facets,emptyFacets());
assert.equal(movies.filter(m=>matchesFacets(m,blank.facets)).length,605);
for(const key of facetKeys){
 const opts=facetOptions(key,true);
 assert(opts.length>1);
 assert.equal(new Set(opts.map(o=>o.value)).size,opts.length);
 for(const o of opts){
  const selected={...emptyFacets(),[key]:o.value};
  assert.equal(movies.filter(m=>matchesFacets(m,selected)).length,o.count,key+' '+o.value);
  assert(facetLabel(key,o.value,false)&&facetLabel(key,o.value,true));
 }
}
assert.equal(movies.filter(m=>matchesFacets(m,{curation:'taste'})).length,196);
assert.equal(movies.filter(m=>matchesFacets(m,{curation:'other'})).length,409);
const cases=[
 {country:'JP',language:'ja'},
 {director:'billy wilder',decade:'1950'},
 {country:'BR',curation:'taste'},
 {format:'short'},
 {format:'miniseries'},
 {format:'episode'},
 {format:'special'},
 {format:'feature-length'},
 {language:'__unknown__'},
 {country:'__unknown__'},
 {country:'JP',language:'ja',decade:'1950',curation:'taste'}
];
for(const facets of cases){
 const q={...blankDiscovery(),facets:{...emptyFacets(),...facets}};
 const expected=movies.filter(m=>matchesDiscovery(m,q));
 const rows=rankDiscovery(q);
 assert.equal(rows.length,expected.length);
 assert(rows.length>0,JSON.stringify(facets));
 assert(rows.every(r=>matchesFacets(r.m,q.facets)));
 assert.equal(new Set(rows.map(r=>r.m.id)).size,rows.length);
 const scores=Object.fromEntries(rows.map((r,i)=>[r.m.id,i/(rows.length||1)]));
 const fused=fuseDense(rows,scores);
 assert.deepEqual(fused.map(r=>r.m.id).sort((a,b)=>a-b),rows.map(r=>r.m.id).sort((a,b)=>a-b));
}
const q=parseDiscovery('Um drama contemplativo até 120 minutos');
q.facets={...emptyFacets(),country:'JP',language:'ja',curation:'taste'};
const rows=rankDiscovery(q);
assert(rows.length&&rows.every(r=>r.m.min<=120&&r.m.info.countries.includes('JP')&&r.m.info.languages.includes('ja')&&picks.has(r.m.id)));
const likes=[rows[0].m.id];
assert(rankDiscovery(q,{likes,seen:[]}).every(r=>!likes.includes(r.m.id)));
assert.equal(rankDiscovery({...blankDiscovery(),facets:{...emptyFacets(),country:'__not_real__'}}).length,0);
console.log('Catalog facets: all option counts, 11 combinations, profile exclusion, hard constraints and dense fusion OK');
