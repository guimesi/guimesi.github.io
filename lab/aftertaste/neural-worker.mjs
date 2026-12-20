/* Model + index live inside the worker. No inference endpoint, no API key.
 * Model: intfloat/multilingual-e5-small (MIT), Xenova ONNX conversion.
 * The 8-bit weights are about 118 MB, plus tokenizer and runtime. */
import {corpus,catalogSignature,modelName,vectorSize} from './neural.mjs?v=hybrid2';
const revision='761b726dd34fb83930e26aab4e9ac3899aa1fa78';
const docs=corpus();
const cacheName='aftertaste-e5-v1';
const cacheUrl=new URL('./.neural-index-'+revision+'-'+catalogSignature()+'.bin',self.location.href).href;
let extractor,indexPromise,queue=Promise.resolve();
const progress=(stage,done=0,total=0)=>self.postMessage({kind:'progress',stage,done,total});
async function model(){
 if(!extractor){
  progress('model');
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;
  env.useBrowserCache=true;
  if(env.backends?.onnx?.wasm)env.backends.onnx.wasm.numThreads=1;
  extractor=await pipeline('feature-extraction',modelName,{revision,dtype:'q8',device:'wasm',progress_callback:p=>{if(p.status==='progress'&&p.total)progress('download',p.loaded,p.total)}});
 }
 return extractor;
}
function valid(a){if(a.length!==docs.length*vectorSize||!a.every(Number.isFinite))return false;for(let i=0;i<docs.length;i++){let n=0;for(let k=0;k<vectorSize;k++)n+=a[i*vectorSize+k]**2;if(Math.abs(n-1)>.01)return false;}return true;}
async function loadIndex(){
 try{const cache=await caches.open(cacheName),response=await cache.match(cacheUrl);if(response){const a=new Float32Array(await response.arrayBuffer());if(valid(a))return a;}}catch{}
 const pipe=await model();
 const a=new Float32Array(docs.length*vectorSize);
 for(let i=0;i<docs.length;i+=8){
  const batch=docs.slice(i,i+8);
  const t=await pipe(batch.map(m=>'passage: '+m.text),{pooling:'mean',normalize:true});
  if(t.dims?.[0]!==batch.length||t.dims?.[1]!==vectorSize||!t.data.every(Number.isFinite))throw Error('Invalid embedding shape');
  a.set(t.data,i*vectorSize);progress('index',i+batch.length,docs.length);
 }
 if(!valid(a))throw Error('Invalid catalog embeddings');
 try{const cache=await caches.open(cacheName);await cache.put(cacheUrl,new Response(a.buffer));}catch{}
 return a;
}
async function search(requests){
 if(!requests.length)return {};
 if(!requests.every(r=>typeof r.text==='string'&&r.text.length&&Number.isFinite(r.weight)&&r.weight>0))throw Error('Invalid query');
 indexPromise ||= loadIndex().catch(err=>{indexPromise=null;throw err});
 const a=await indexPromise,pipe=await model();
 progress('query');
 const t=await pipe(requests.map(r=>'query: '+r.text),{pooling:'mean',normalize:true});
 if(t.dims?.[0]!==requests.length||t.dims?.[1]!==vectorSize||!t.data.every(Number.isFinite))throw Error('Invalid query embeddings');
 const weights=requests.reduce((n,r)=>n+r.weight,0),scores={};
 for(let i=0;i<docs.length;i++){
  let score=0;
  for(let j=0;j<requests.length;j++){
   let dot=0;for(let k=0;k<vectorSize;k++)dot+=a[i*vectorSize+k]*t.data[j*vectorSize+k];
   score+=requests[j].weight*dot/weights;
  }
  scores[docs[i].id]=score;
 }
 return scores;
}
self.onmessage=({data})=>{
 const {id,requests}=data;
 queue=queue.then(async()=>{try{const scores=await search(requests);self.postMessage({kind:'result',id,scores});}catch(e){self.postMessage({kind:'error',id,message:String(e?.message||e)});}});
};
