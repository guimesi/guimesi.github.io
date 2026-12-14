import {docs,gold} from './corpus.mjs';
const stop=new Set('o a os as um uma umas e ou qual quais que de da dos das do em na no nas nos quanto quanta quantos quantas vai sera ha esta isso sua seu suas por para pela como tem pode podem ficou eh foi se com um uma the a an and or of to how much many whereat what which for its is on at will it in has have does can do this are there from with we was by about selene missao mission lua moon'.split(' '));
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export const terms=s=>(norm(s).match(/[a-z0-9]+/g)||[]).filter(x=>!stop.has(x));
export const size=24;
export const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
export function embed(tokens,params){
 const x=new Float64Array(size);
 for(const w of tokens){
  const v=Object.hasOwn(params,w)?params[w]:null;
  if(v)for(let i=0;i<size;i++)x[i]+=v[i];
 }
 const len=Math.sqrt(dot(x,x))||1;
 return x.map(a=>a/len);
}
export function prepare(en,params){
 const list=docs(en).map(d=>{
  const tokens=terms(d.title+' '+d.body);
  return {...d,tokens,v:embed(tokens,params)};
 });
 const mean=list.reduce((s,x)=>s+x.tokens.length,0)/list.length;
 const vocab=new Set(list.flatMap(d=>d.tokens));
 const idf=new Map(Array.from(vocab,w=>{
  const df=list.filter(d=>d.tokens.includes(w)).length;
  return [w,Math.log(1+(list.length-df+.5)/(df+.5))];
 }));
 return {en,list,params,mean,idf};
}
function retrieve(part,ctx,config){
 const query=[...new Set(terms(part))],v=embed(query,ctx.params);
 const pool=ctx.list.filter(d=>!config.current||!d.old).map(d=>{
  let bm=0;
  for(const x of query){
   const f=d.tokens.filter(w=>w===x).length;
   if(f)bm+=ctx.idf.get(x)*(f*2.2)/(f+1.2*(.25+.75*d.tokens.length/ctx.mean));
  }
  return {...d,bm,sim:dot(d.v,v)};
 });
 // Positions with equal scores share a rank.
 for(const d of pool){
  const rank=k=>1+pool.filter(x=>x[k]>d[k]+1e-8).length;
  d.lex=rank('bm');d.dense=rank('sim');
  d.rrf=(d.bm>0?1/(12+d.lex):0)+(d.sim>=.39?1/(12+d.dense):0);
  d.score=config.mode==='bm'?d.bm:config.mode==='dense'?d.sim:d.rrf;
  d.support=config.mode==='bm'?d.bm>0:d.sim>=.39;
 }
 const unsupported=/\b(quem|who|comanda|commander|comandante|cost|costs|price|budget|preco|custa|custou|custo|orcamento|quando|when|data|date|hora de partida|nome dos|nomes|names|temperatura|temperature|why|motivo|porque|peso do rover|weight of the rover|salary|salario)\b/.test(norm(part));
 pool.sort((a,b)=>b.score-a.score||(config.mode==='hybrid'?b.sim-a.sim:0)||a.id.localeCompare(b.id));
 const selected=pool.find(x=>x.support);
 return {part,pool,unsupported,chosen:!unsupported&&selected&&selected.score>0?selected.id:null};
}
function realize(doc,en){
 const value=String(doc.value).replace('.',en?'.':',');
 const match=doc.body.includes(value)&&doc.plan.includes('{x}');
 if(!match)return null;
 return {id:doc.id,value:doc.value,answer:doc.plan.replace('{x}',value)};
}
export function ask(question,ctx,config){
 const parts=question.split(/\s+(?:e|and)\s+(?=(?:qual|quant|como|que|onde|em |a que|what|how|which|where|when|who|a |o |sua |its |seu |quao|por que|ainda|quem|quando|até|qualquer|que |velocidade|dura|quão|aonde))|[?;!]+/i).map(x=>x.trim()).filter(Boolean);
 if(!parts.length)parts.push('');
 const runs=parts.map(part=>retrieve(part,ctx,config));
 // Round-robin by rank keeps both halves of a compound question represented.
 const ranking=[];
 for(let rank=0;rank<runs[0].pool.length;rank++)for(let part=0;part<runs.length;part++){
  const d=runs[part].pool[rank];
  if(d.score>0&&(config.mode==='bm'||d.support)&&!ranking.some(x=>x.id===d.id))ranking.push({...d,part});
 }
 const top=ranking.slice(0,config.k),answers=[],unanswered=[];
 for(const r of runs){
  const doc=top.find(d=>d.id===r.chosen);
  const output=doc?realize(doc,ctx.en):null;
  if(!output){unanswered.push(r.part);continue}
  if(!answers.some(x=>x.id===output.id))answers.push(output);
 }
 return {answers,unanswered,runs,ranking,top};
}
export function evaluate(ctx,config){
 let recall=0,mrr=0,n=0,abstain=0,unknown=0,correct=0;
 const checks=gold.map(([pt,en,want])=>{
  const question=ctx.en?en:pt,r=ask(question,ctx,config);
  const ids=Object.keys(want),found=r.top.filter(d=>ids.includes(d.id)),rank=r.ranking.findIndex(d=>ids.includes(d.id))+1;
  if(ids.length){recall+=found.length/ids.length;mrr+=rank?1/rank:0;n++}
  else{unknown++;abstain+=Number(!r.answers.length)}
  const ok=r.answers.length===ids.length&&r.answers.every(a=>a.value===want[a.id])&&(!ids.length||!r.unanswered.length);
  if(ok)correct++;
  return {question,want,ok,got:r.answers.map(a=>a.id),hit:found.length};
 });
 return {recall:recall/n,mrr:mrr/n,abstain,unknown,correct,n,checks};
}
