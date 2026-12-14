// Tiny autoregressive decoder. Each training example ends at the causal query.
// One attention head, token and position embeddings, residuals and a tanh MLP.
// All parameters, including Q/K/V, receive gradients from next-token loss.
export const words=[
 ['o','filme','trem','show','começa','termina','em','paris','roma','viena','lisboa','são_paulo','londres','.'],
 ['the','film','train','show','starts','ends','in','paris','rome','vienna','lisbon','são_paulo','london','.']
];
export const sentences=[];
for(let noun=1;noun<=3;noun++)for(const verb of [4,5]){
 for(const city of [5+2*noun,5+2*noun,6+2*noun])sentences.push([0,noun,verb,6,city,13]);
}
const samples=sentences.flatMap(s=>s.slice(1).map((y,i)=>[s.slice(0,i+1),y]));
export const softmax=(x,temp=1)=>{
 const max=Math.max(...x),a=x.map(v=>Math.exp((v-max)/temp)),z=a.reduce((u,v)=>u+v,0);
 return a.map(v=>v/z);
};
export function decoder(seed=19){
 const D=12,V=words[0].length,scale=1/Math.sqrt(D);
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const zeros=n=>Array(n).fill(0),matrices=[];
 const mat=(n,d=D)=>{
  const m=Array.from({length:n},()=>zeros(d).map(()=>scale*(2*rnd()-1)));
  m.g=m.map(()=>zeros(d));m.u=m.map(()=>zeros(d));m.v=m.map(()=>zeros(d));matrices.push(m);return m;
 };
 const E=mat(V),P=mat(8),Q=mat(D),K=mat(D),B=mat(D),F=mat(D),G=mat(D),W=mat(V);
 const dot=(a,b)=>{let sum=0;for(let i=0;i<a.length;i++)sum+=a[i]*b[i];return sum};
 const add=(a,b)=>a.map((v,i)=>v+b[i]);
 const inc=(a,b,r=1)=>{for(let i=0;i<a.length;i++)a[i]+=r*b[i]};
 const mul=(M,x)=>M.map(row=>dot(row,x));
 function backward(M,x,dy){
  const dx=zeros(D);
  for(let i=0;i<M.length;i++){inc(M.g[i],x,dy[i]);inc(dx,M[i],dy[i])}
  return dx;
 }
 function pass(prefix,y,temp=1){
  const ids=prefix.slice(-8),end=ids.length-1;
  const x=ids.map((v,j)=>add(E[v],P[j])),q=mul(Q,x[end]);
  const keys=x.map(v=>mul(K,v)),values=x.map(v=>mul(B,v));
  const a=softmax(keys.map(k=>dot(q,k)*scale)),h=x[end].slice();
  values.forEach((v,i)=>inc(h,v,a[i]));
  const f=mul(F,h).map(Math.tanh),z=add(h,mul(G,f));
  const prob=softmax(mul(W,z),temp);
  if(y===undefined)return {prob,attention:a};
  const loss=-Math.log(Math.max(1e-12,prob[y]));
  prob[y]-=1;
  const dz=backward(W,z,prob),df=backward(G,f,dz);
  const dh=add(dz,backward(F,h,df.map((v,i)=>v*(1-f[i]*f[i]))));
  const da=values.map(v=>dot(v,dh)),avg=dot(a,da);
  const dq=zeros(D),dx=x.map(()=>zeros(D));inc(dx[end],dh);
  for(let j=0;j<x.length;j++){
   const ds=a[j]*(da[j]-avg)*scale;
   inc(dq,keys[j],ds);
   inc(dx[j],backward(K,x[j],q.map(v=>v*ds)));
   inc(dx[j],backward(B,x[j],dh.map(v=>v*a[j])));
  }
  inc(dx[end],backward(Q,x[end],dq));
  ids.forEach((id,j)=>{inc(E.g[id],dx[j]);inc(P.g[j],dx[j])});
  return loss;
 }
 let steps=0;
 function train(count=1){
  for(let t=0;t<count;t++){
   for(const [p,y] of samples)pass(p,y);
   steps++;
   const rate=.024*Math.sqrt(1-.999**steps)/(1-.9**steps);
   for(const M of matrices)for(let i=0;i<M.length;i++)for(let j=0;j<D;j++){
    const g=M.g[i][j]/samples.length;
    const u=M.u[i][j]=.9*M.u[i][j]+.1*g;
    const v=M.v[i][j]=.999*M.v[i][j]+.001*g*g;
    M[i][j]-=rate*u/(Math.sqrt(v)+1e-8);
    M.g[i][j]=0;
   }
  }
 }
 const loss=()=>samples.reduce((s,[p,y])=>s-Math.log(Math.max(1e-12,pass(p).prob[y])),0)/samples.length;
 return {train,loss,predict:(ids,temp=1)=>pass(ids,undefined,temp),get steps(){return steps}};
}
