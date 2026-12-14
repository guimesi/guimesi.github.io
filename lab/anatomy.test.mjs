import assert from 'node:assert/strict';
import {decoder,words,sentences} from './mini-gpt/engine.mjs';
import {tokenize,neighbors} from './token-lab/engine.mjs';
for(const s of ['o cinema de paris. o cinema de roma.', 'the film. the film.', 'éééé 👋 😃', 'aabbccaabb', '   ', 'a','', '<script>\n<script>']){
 const {steps,ids}=tokenize(s);
 assert.equal(steps[0].tokens.length,[...s].length);
 for(const [i,step] of steps.entries()){
  assert.equal(step.tokens.join(''),s);
  if(i)assert(step.tokens.length<steps[i-1].tokens.length);
  assert(step.tokens.every(k=>ids.has(k)&&ids.get(k)<step.size));
  for(const w of step.tokens)assert(neighbors(step.tokens,w).similar.every(([,a])=>a>0&&a<=1));
 }
}
assert.deepEqual(tokenize('aaaa').steps[1].tokens,['aa','aa']);
assert(neighbors(['a','b','c','a','d','c'],'b').similar.length);
const model=decoder();
assert.equal(model.loss(),decoder().loss());
assert.equal(words[1].length,14);assert.equal(sentences.length,18);
assert(model.loss()>2);model.train(40);assert(model.loss()<.55);
for(const n of [1,2,3])for(const v of [4,5]){
 const context=[0,n,v,6];
 const {prob,attention}=model.predict(context);
 for(const a of [prob,attention])assert(Math.abs(a.reduce((x,y)=>x+y)-1)<1e-8);
 const id=5+2*n;
 assert.equal(prob.indexOf(Math.max(...prob)),id);
 assert(prob[id]+prob[id+1]>.96);
 assert(model.predict(context,.5).prob[id]>model.predict(context,2).prob[id]);
 assert(model.predict([...context,id]).prob[13]>.98);
}
model.train(80);assert(model.loss()<.5);
console.log('BPE reconstruction, counts, cosine, training, probabilities, temperature and generation passed.');
