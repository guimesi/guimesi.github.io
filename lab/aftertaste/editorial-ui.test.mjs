import assert from 'node:assert/strict';
import {movies,picks} from './collection.mjs?v=metadata5';
import {labels} from './engine.mjs?v=metadata5';
import {filmCard,densityMarkup,normalizeDensity,escapeHTML} from './editorial-ui.mjs?v=screening1';
assert.equal(movies.length,605);assert.equal(picks.size,196);
assert.equal(normalizeDensity('posters'),'posters');assert.equal(normalizeDensity(null),'editorial');assert.equal(normalizeDensity('unknown'),'editorial');
assert.equal(escapeHTML('<"x"&\'y\'>'),'&lt;&quot;x&quot;&amp;&#39;y&#39;&gt;');
let cards=0;
for(const english of [false,true]){
 for(const density of ['posters','editorial']){
  const markup=densityMarkup(density,english);
  assert.equal((markup.match(/aria-pressed="true"/g)||[]).length,1);
  assert(markup.includes('data-density="'+density+'" aria-pressed="true"'));
 }
 for(const m of movies)for(const saved of [false,true]){
  const html=filmCard(m,{english,saved,curated:picks.has(m.id),tags:m.tags.filter(k=>!['end','couple'].includes(k)).map(k=>labels[k]?.[+english]||k),posterURL:m.img,duration:m.min?m.min+' min':'Miniseries',badgeHTML:'<a class="tasteSeal" href="#taste">TEST_BADGE</a>',bookmarkHTML:'<svg aria-hidden="true"></svg>'});
  assert(html.includes('data-film="'+m.id+'"')&&html.includes('data-mark="'+m.id+'"'));
  assert(html.includes('TEST_BADGE')===picks.has(m.id));
  assert(html.includes('aria-pressed="'+saved+'"'));
  assert(html.includes(escapeHTML(english?m.en:m.pt)));
  assert(html.includes(escapeHTML(m.info.note[+english])));
  assert(html.includes('class="film-copy"')&&html.includes('class="card-note"')&&html.includes('class="meta"'));
  cards++;
 }
}
const evil={id:1,en:'"><script>bad()</script>',pt:'a',year:2020,info:{note:['a','<img src=x onerror=bad()>'],director:'<b>x</b>'}};
const html=filmCard(evil,{english:true,posterURL:'x" onerror="bad()',tags:['<script>x</script>'],duration:'<p>100</p>'});
assert(!html.includes('<script>')&&!html.includes('<img src=x')&&!html.includes('src="x" onerror='));
console.log(cards,'bilingual film-card states; density controls, escaping, membership and saved state OK');

for(const english of [false,true]){
 const m=movies[0],html=filmCard(m,{english,featured:true,curated:picks.has(m.id),posterURL:m.img,duration:m.min+' min',badgeHTML:'TEST_BADGE'});
 assert(html.includes('class="film film-lead"')&&html.includes('class="lead-kicker"')&&html.includes('class="lead-open"'));
 assert(html.includes('data-film="'+m.id+'"')&&html.includes('TEST_BADGE')===picks.has(m.id));
 assert(!filmCard(m,{english}).includes('class="lead-open"'));
}
console.log('Lead card is optional, bilingual and preserves the original film ID and curation.');
