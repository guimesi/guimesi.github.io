import {benchmarkCases} from './benchmark-cases.mjs';
import {movies} from './collection.mjs?v=metadata5';
import {parse as baselineParse,rank as baselineRank,spotlight} from './engine.mjs?v=metadata5';
import {parseDiscovery,rankDiscovery} from './discovery.mjs?v=facets1';
export const K=10;
export function metrics(rows,relevant,k=K){
 const set=new Set(relevant),top=rows.slice(0,k).map(r=>r.m||r),hits=top.map(m=>Number(set.has(m.imdb)));
 const h=hits.reduce((a,b)=>a+b,0);
 const dcg=hits.reduce((s,x,i)=>s+x/Math.log2(i+2),0);
 const idcg=Array.from({length:Math.min(k,set.size)},(_,i)=>1/Math.log2(i+2)).reduce((a,b)=>a+b,0);
 let diversity=0,pairs=0;
 for(let i=0;i<top.length;i++)for(let j=0;j<i;j++){
  const A=new Set(top[i].tags.filter(x=>!['end','couple'].includes(x))),B=new Set(top[j].tags.filter(x=>!['end','couple'].includes(x)));
  const inter=[...A].filter(x=>B.has(x)).length,union=new Set([...A,...B]).size;
  diversity+=1-(union?inter/union:0);pairs++;
 }
 return {precision:h/k,recall:set.size?h/set.size:0,ndcg:idcg?dcg/idcg:0,diversity:pairs?diversity/pairs:0};
}
export function evaluate(){
 const rows=[];
 for(const c of benchmarkCases)for(const lang of ['pt','en']){
  const text=c[lang],a=spotlight(baselineRank(baselineParse(text)),5),b=spotlight(rankDiscovery(parseDiscovery(text)),5);
  rows.push({id:c.id,lang,baseline:metrics(a,c.relevant),hybrid:metrics(b,c.relevant),baselineTop:a.slice(0,K).map(r=>r.m.imdb),hybridTop:b.slice(0,K).map(r=>r.m.imdb)});
 }
 const mean=method=>Object.fromEntries(['precision','recall','ndcg','diversity'].map(k=>[k,rows.reduce((s,r)=>s+r[method][k],0)/rows.length]));
 return {k:K,queries:rows.length,intents:benchmarkCases.length,catalog:movies.length,baseline:mean('baseline'),hybrid:mean('hybrid'),rows};
}
