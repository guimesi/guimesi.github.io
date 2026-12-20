import assert from 'node:assert/strict';
import {movies,picks} from './collection.mjs?v=metadata5';
import {index,parse as legacyParse,match as legacyMatch,rank as legacyRank,spotlight} from './engine.mjs?v=metadata5';
import {examples} from './scenarios.mjs?v=metadata5';
import {parseDiscovery,blankDiscovery,matchesDiscovery,rankDiscovery,scoreDiscovery,filmThemes,themeKeys,discoveryCoverage} from './discovery.mjs?v=hybrid2';
const coverage=discoveryCoverage();
assert.equal(coverage.documents,605);
assert.equal(coverage.concepts,36);
assert(coverage.terms>4000&&coverage.withThemes>=500);
assert.equal(picks.size,196);
const themes=[
 ['Um filme sobre solidão e luto, sem terror, até 2 horas.','A film about loneliness and grief, no horror, up to two hours.',['loneliness','grief']],
 ['Memória e identidade, sem luto.','Memory and identity, without grief.',['memory','identity']],
 ['Um filme sobre arte e ambição.','A film about art and ambition.',['art','work']],
 ['Quero um filme sobre classe social e desigualdade.','I want a film about social class and inequality.',['class']],
 ['Amor impossível e saudade.','Impossible love and longing.',['forbidden','longing']],
 ['Um filme sobre obsessão e perfeccionismo.','A film about obsession and perfectionism.',['obsession']],
 ['Dilemas morais e justiça.','Moral dilemmas and justice.',['moral','justice']],
 ['Um filme sobre tecnologia e identidade.','A film about technology and identity.',['identity','technology']]
];
const profile={likes:[movies.find(m=>m.imdb==='tt0112471').id],seen:[movies.find(m=>m.imdb==='tt0053604').id]};
const sample='Quero um filme com a solidão de Paris, Texas, a fotografia de In the Mood for Love, mas que termine com alguma esperança.';
const combined=parseDiscovery(sample);
assert.equal(combined.refs.length,2);assert(combined.themeWant.includes('loneliness')&&combined.themeWant.includes('hope'));
assert(!combined.terms.includes('texas')&&!combined.terms.includes('mood'));
assert(!combined.denseText.includes('paris')&&!combined.denseText.includes('texas')&&!combined.denseText.includes('in the mood for love'));
assert(!parseDiscovery('Algo como (500) Days of Summer, sobre memória.').denseText.includes('500'));
assert(!parseDiscovery('Memória sem luto.').denseText.includes('luto'));
const negated=parseDiscovery('Um filme sobre memória, sem luto.');
assert(negated.themeWant.includes('memory')&&negated.themeAvoid.includes('grief'));
assert(!negated.terms.includes('luto'));
const happy=parseDiscovery('Um romance leve sem final triste.');
assert(happy.must.includes('end')&&happy.must.includes('rom')&&!happy.themeWant.includes('grief'));
assert(!filmThemes(movies.find(m=>m.imdb==='tt0451279')).includes('loneliness'),'Physical isolation is not emotional loneliness');
const q0=blankDiscovery();
assert.deepEqual(rankDiscovery(q0).map(r=>r.m.id),legacyRank(q0).map(r=>r.m.id));
let count=0;
for(const [pt,en,expected] of themes){
 for(const text of [pt,en]){
  const q=parseDiscovery(text);
  for(const key of expected)assert(q.themeWant.includes(key),text+': '+key);
  const a=rankDiscovery(q);
  assert(a.length&&a.slice(0,10).some(r=>r.semantic?.themeMatches.length),text);
  const b=rankDiscovery(q,profile);
  assert(b.every(r=>!profile.likes.includes(r.m.id)&&!profile.seen.includes(r.m.id)));
  count+=2;
 }
}
for(const text of [...examples.flat(),...themes.flatMap(row=>row.slice(0,2)),sample,'Um filme sobre memória, sem luto.','A romantic comedy under 90 minutes, no sad endings.','Sem luto e sem guerra.']){
 const q=parseDiscovery(text),old=legacyParse(text);
 for(const k of ['must','want','avoid','refs','blocked','limit','after','before','novelty'])assert.deepEqual(q[k],old[k],text+': '+k);
 const rows=rankDiscovery(q,profile);
 assert.equal(new Set(rows.map(r=>r.m.id)).size,rows.length);
 assert(rows.every(r=>Number.isFinite(r.value)&&legacyMatch(r.m,q)&&matchesDiscovery(r.m,q)&&!q.refs.includes(r.m.id)&&!profile.likes.includes(r.m.id)&&!profile.seen.includes(r.m.id)),text);
 for(const r of rows)assert(!(q.themeAvoid||[]).some(k=>filmThemes(r.m).includes(k)));
 for(const width of [4,5,6]){const lit=spotlight(rows,width);assert.equal(new Set(lit.map(r=>r.m.id)).size,rows.length);assert(lit.every(r=>matchesDiscovery(r.m,q)&&(!r.highlight||picks.has(r.m.id))));}
 count++;
}
for(const m of movies){assert(filmThemes(m).every(k=>themeKeys.includes(k)));const x=scoreDiscovery(m,combined,profile);assert(Number.isFinite(x.value)&&x.semantic.lexical>=0&&x.semantic.lexical<=1);}
console.log(count,'hybrid query/profile checks; 605 documents; 36 themes; strict filters and personal picks OK');
