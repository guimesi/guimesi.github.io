import fs from 'node:fs';
import assert from 'node:assert/strict';
import {prepare,ask,evaluate} from './engine.mjs';
import {gold} from './corpus.mjs';
const vec=JSON.parse(fs.readFileSync(new URL('./vectors.json',import.meta.url)));
for(const en of [0,1]){
 const ctx=prepare(en,vec), c={mode:'hybrid',k:3,current:true};
 const b=evaluate(ctx,c);
 console.log(en?'EN':'PT',b.correct,'/',b.checks.length,'recall',b.recall);
 assert.equal(b.correct,14);
 assert.equal(ask(gold[0][en],ctx,{...c,k:1}).answers.length,1);
 assert.equal(ask(gold[2][en],ctx,c).answers.length,0);
 assert.equal(ask(gold[1][en],ctx,{...c,current:false}).answers[0].id,'VEH-02');
 for(const mode of ['bm','dense','hybrid'])for(const current of [false,true])for(const k of [1,2,3,4,5])for(const row of gold){
  const res=ask(row[en],ctx,{mode,current,k});
  assert.ok(res.top.length<=k);
  assert.ok(res.top.every(x=>Number.isFinite(x.score)&&(!current||!x.old)));
  for(const a of res.answers)assert.ok(res.top.some(x=>x.id===a.id&&x.body.includes(String(a.value).replace('.',en?'.':','))));
 }
}
console.log('All tests passed');