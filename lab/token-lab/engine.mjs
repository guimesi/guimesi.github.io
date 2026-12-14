// Character-level BPE trained on the current sample. Pairs never cross word boundaries.
export function tokenize(text,limit=64){
 const spans=text.match(/\s+|[\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}\s]/gu)||[];
 const chars=[...new Set([...text])].sort();
 const ids=new Map(chars.map((c,i)=>[c,i]));
 let groups=spans.map(word=>Array.from(word));
 const steps=[];
 for(;;){
  const counts=new Map();
  for(const word of groups)for(let i=1;i<word.length;i++){
   const a=word[i-1],b=word[i],key=ids.get(a)+'-'+ids.get(b);
   if(!counts.has(key))counts.set(key,{a,b,n:0});
   counts.get(key).n++;
  }
  const pairs=[...counts.values()].filter(p=>p.n>1).sort((a,b)=>b.n-a.n);
  const tokens=groups.flat();
  steps.push({tokens,pairs:pairs.slice(0,5),size:ids.size});
  if(!pairs.length||steps.length>limit)break;
  const {a,b}=pairs[0],merged=a+b;
  if(!ids.has(merged))ids.set(merged,ids.size);
  groups=groups.map(word=>{
   const out=[];
   for(let i=0;i<word.length;i++){
    if(word[i]===a&&word[i+1]===b){out.push(merged);i++}
    else out.push(word[i]);
   }
   return out;
  });
 }
 return {ids,steps};
}
// Distributional vectors count neighbors up to two positions away, excluding spaces.
export function neighbors(tokens,focus){
 const terms=tokens.filter(s=>s.trim());
 const vectors=new Map(terms.map(t=>[t,new Map()]));
 terms.forEach((w,i)=>{
  for(let j=Math.max(0,i-2);j<=Math.min(i+2,terms.length-1);j++)if(i!==j){
   const m=vectors.get(w),t=terms[j];m.set(t,(m.get(t)||0)+1);
  }
 });
 const v=vectors.get(focus);
 if(!v)return {context:[],similar:[]};
 const length=x=>Math.hypot(...x.values());
 const similar=[];
 for(const [t,u] of vectors){
  if(t===focus)continue;
  let dot=0;for(const [k,n] of v)dot+=n*(u.get(k)||0);
  if(dot)similar.push([t,Math.min(1,dot/(length(u)*length(v)))]);
 }
 return {context:[...v].sort((a,b)=>b[1]-a[1]),similar:similar.sort((a,b)=>b[1]-a[1])};
}
