/* Experimental dense retrieval. Nothing downloads until the visitor opts in.
 * E5 cosine scores are fused by rank, not treated as calibrated probabilities. */
import {movies} from './collection.mjs?v=metadata5';
import {labels,index} from './engine.mjs?v=metadata5';
import {filmThemes,themeLabels} from './discovery.mjs?v=facets1';
export const modelName='Xenova/multilingual-e5-small';
export const vectorSize=384;
const uniq=a=>[...new Set(a)];
const pairs=(keys,dict,lang)=>uniq(keys).map(k=>dict[k]?.[lang]).filter(Boolean);
export function filmDocument(m){
 const tags=pairs(m.tags.filter(k=>!['end','couple'].includes(k)),labels,1);
 const themes=pairs(filmThemes(m),themeLabels,1);
 return [m.info.note[1],m.info.note[0],tags.join(', '),themes.join(', ')].filter(Boolean).join('. ');
}
export function denseRequests(q,profile={likes:[]},english=true){
 const lang=english?1:0;
 // The free-text field contains only the positive clause; edited controls invalidate it.
 const preference=[q.denseText||'',...pairs(q.must.filter(k=>!['end','couple','classic','modern'].includes(k)),labels,lang),...pairs(q.want,labels,lang),...pairs(q.themeWant||[],themeLabels,lang),...(q.terms||[])].filter(Boolean).join('. ').slice(0,750);
 const refs=uniq(q.refs).map(id=>index.get(id)).filter(Boolean).slice(0,3);
 const liked=uniq(profile.likes||[]).filter(id=>!q.refs.includes(id)).map(id=>index.get(id)).filter(Boolean).slice(-3);
 const out=[];
 if(preference)out.push({text:preference,weight:refs.length?.65:liked.length?.8:1});
 for(const m of refs)out.push({text:filmDocument(m),weight:(preference?.35:1)/refs.length});
 if(!refs.length)for(const m of liked)out.push({text:filmDocument(m),weight:(preference?.2:1)/liked.length});
 return out;
}
export function denseKey(requests){return JSON.stringify(requests)}
export function fuseDense(rows,scores,weight=.35){
 // Keep exactly the filtered candidate set. Missing scores mean fallback.
 if(!rows.length||!scores||!rows.every(r=>Number.isFinite(scores[r.m.id])))return rows;
 if(Math.max(...rows.map(r=>scores[r.m.id]))-Math.min(...rows.map(r=>scores[r.m.id]))<1e-6)return rows;
 const dense=[...rows].sort((a,b)=>scores[b.m.id]-scores[a.m.id]);
 const positions=new Map(dense.map((r,i)=>[r.m.id,i+1]));
 return rows.map((r,i)=>({...r,fusion:(1-weight)/(20+i+1)+weight/(20+positions.get(r.m.id)),semantic:{...r.semantic,neural:scores[r.m.id],neuralRank:positions.get(r.m.id)}})).sort((a,b)=>b.fusion-a.fusion);
}
export function createNeuralClient(onProgress=()=>{}){
 const worker=new Worker(new URL('./neural-worker.mjs?v=facets1',import.meta.url),{type:'module'});
 let seq=0,closed=false;
 const pending=new Map();
 const fail=err=>{for(const x of pending.values())x.reject(err);pending.clear();};
 worker.onmessage=({data})=>{
  if(data.kind==='progress'){onProgress(data);return}
  const entry=pending.get(data.id);if(!entry)return;
  pending.delete(data.id);
  if(data.kind==='error')entry.reject(new Error(data.message));else entry.resolve(data.scores);
 };
 worker.onerror=()=>{closed=true;fail(new Error('Neural worker unavailable'));worker.terminate();};
 return {
  search(requests){if(closed)return Promise.reject(new Error('Neural worker closed'));return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});worker.postMessage({id,requests})});},
  close(){closed=true;worker.terminate();fail(new Error('Neural search disabled'));}
 };
}
export function catalogSignature(){
 let h=2166136261;
 for(const m of movies){const s=m.imdb+'\n'+filmDocument(m);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);}
 return (h>>>0).toString(16);
}
export function corpus(){return movies.map(m=>({id:m.id,text:filmDocument(m)}));}
