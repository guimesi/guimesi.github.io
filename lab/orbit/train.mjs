// A tiny supervised mean-pooling retrieval model, trained locally with cross-entropy.
// Only the bilingual bulletins and authored paraphrases are training inputs.
import {docs} from './corpus.mjs';
import {terms,dot,size} from './engine.mjs';
import fs from 'node:fs';
let state=804;
const rand=()=>(state=(1664525*state+1013904223)>>>0)/4294967296;
const vec=()=>Array.from({length:size},()=>(rand()-.5)*.14);
const fields=docs(0).filter(d=>!d.old).map(d=>d.field);
const batches=[];
for(const en of [false,true])for(const d of docs(en)){
 const target=fields.indexOf(d.field);
 for(const line of [d.title,d.body,...d.examples]){
  const sample=terms(line);
  if(!sample.length)continue;
  batches.push([sample,target]);
 }
}
const params=Object.create(null);
for(const [sample] of batches)for(const word of sample)params[word]??=vec();
const prototypes=fields.map(vec);
for(let epoch=0;epoch<160;epoch++){
 for(let i=batches.length-1;i>0;i--){
  const k=Math.floor(rand()*(i+1));[batches[i],batches[k]]=[batches[k],batches[i]];
 }
 for(const [tokens,target] of batches){
  const h=new Float64Array(size),g=new Float64Array(size),scale=1/Math.sqrt(tokens.length);
  for(const word of tokens)for(let j=0;j<size;j++)h[j]+=params[word][j]*scale;
  const exps=prototypes.map(v=>Math.exp(dot(h,v))),den=exps.reduce((s,x)=>s+x,0);
  for(let i=0;i<fields.length;i++){
   const d=(exps[i]/den-Number(target===i))*.14;
   for(let j=0;j<size;j++){g[j]+=d*prototypes[i][j];prototypes[i][j]-=d*h[j]}
  }
  for(const w of tokens)for(let j=0;j<size;j++)params[w][j]-=g[j]*scale;
 }
}
for(const word of Object.keys(params))params[word]=params[word].map(v=>+v.toFixed(6));
fs.writeFileSync(process.argv[2]||'vectors.json',JSON.stringify(params));
console.log('words, dimensions, training phrases',Object.keys(params).length,size,batches.length);
