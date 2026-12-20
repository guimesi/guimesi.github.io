import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decoder} from './mini-gpt/engine.mjs';
import {reference} from './mini-gpt/reference.mjs';
import {train,success} from './babel/model.mjs';
import {results} from './babel/results.mjs';
import {evaluateTranslation,fixed,maps,notation} from './babel/translation.mjs';
import {integrated} from './inside-the-black-box/model.mjs';

const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const net=decoder();
assert.equal(reference.length,41);
for(const [epoch,value] of reference.entries()){
 if(epoch)net.train();
 assert.equal(+net.loss().toFixed(3),value,'MiniGPT epoch '+epoch);
}

const pair=seed=>train(3,seed).at(-1);
const [a,b]=[1,3].map(pair);
const best=row=>row.indexOf(Math.max(...row));
assert.deepEqual(a.speak.map(best),[1,2,0]);
assert.deepEqual(a.speak.map(row=>best(b.listen[best(row)])),[2,0,1]);
assert.equal((100*success(a.speak,a.listen)).toFixed(1),'98.6');
const direct=success(a.speak,b.listen);
assert.equal((100*direct).toFixed(2),'0.64');
assert(Math.abs(success(a.speak,b.listen,1)-1/3)<1e-9);
const translated=code=>evaluateTranslation(a.speak,b.listen,fixed(maps.find(map=>notation(map)===code)),[2]).global;
assert(Math.abs(translated('ABC')-direct)<1e-9);
assert.equal((100*translated('BCA')).toFixed(1),'98.7');

// Recompute the independent replication, not the two illustrative seeds.
const {n,metrics}=results.replication;
assert.equal(n,1000);
let own=0,other=0;
for(let seed=1001;seed<=2000;seed++){
 const left=pair(seed),right=pair(seed+1000);
 own+=success(left.speak,left.listen);
 other+=success(left.speak,right.listen);
}
assert(Math.abs(own/n-metrics.self_a.mean)<1e-9);
assert(Math.abs(other/n-metrics.direct.mean)<1e-9);
for(const [file,sep] of [['pt.html',','],['index.html','.']]){
 const home=read('../'+file).split('id="study-babel"')[1].split('</dialog>')[0];
 const means=[own,other].map(sum=>(sum*100/n).toFixed(1).replace('.',sep)+'%').join(' → ');
 assert(home.includes(means));
 assert(home.includes((direct*100).toFixed(2).replace('.',sep)+'%'));
 for(const slug of ['attention-lab','orbit','inside-the-black-box','agent-autopsy']){
  const link=read(slug+'/'+file).match(/<a [^>]*href="https:\/\/github.com\/guimesi\/[^"]+"[^>]*>/)[0];
  assert(link.includes('guimesi/'+slug+'"')&&!link.includes('download'),link);
 }
 const search=read('aftertaste/'+file);
 assert.match(search,/<form id="queryForm"[^>]*novalidate/);
 assert(search.includes('aria-describedby="queryError"')&&search.includes('href="NOTICE.txt"'));
}
const model=JSON.parse(read('inside-the-black-box/weights.json'));
const words='o filme não é ruim'.split(' ');
const {grad,residual}=integrated(model,words,-1,768);
assert.equal(words[best(grad)],'não');
assert(Math.abs(residual)<.02);
console.log('Babel simulation, translation and 1,000 comparisons, 41 MiniGPT losses, attribution and bilingual links OK');
