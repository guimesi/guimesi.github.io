// Babel · two signaling conventions, one-to-one translations.
// All ids use 0, 1, 2, corresponding to signals A, B, C and ruby, emerald, amber.
import {randomStream, sample} from './model.mjs';

const ids=[0,1,2];
export const maps = Object.freeze(['ABC','ACB','BAC','BCA','CAB','CBA']
  .map(s=>Object.freeze(Array.from(s,x=>'ABC'.indexOf(x)))));
export const notation = map => map.map(n=>'ABC'[n]).join('');

function index(x) {
  if (!ids.includes(x)) throw new RangeError('Expected an integer from 0 to 2.');
}
function probability(value) {
  if (!Number.isFinite(value) || value<0 || value>1) throw new RangeError('Invalid probability.');
}
function checkPolicy(rows) {
  if (!Array.isArray(rows) || rows.length!==3) throw new RangeError('Three rows required.');
  for(const row of rows) {
    if (!Array.isArray(row) || row.length!==3) throw new RangeError('Three signals required.');
    row.forEach(probability);
    if (Math.abs(row.reduce((a,b)=>a+b,0)-1)>1e-10) throw new Error('Non-normalized row.');
  }
}
function checkMap(map) {
  if (!Array.isArray(map) || map.length!==3 || new Set(map).size!==3)
    throw new RangeError('A translation must be a permutation.');
  map.forEach(index);
}
function checkMixture(choices) {
  if (!Array.isArray(choices) || !choices.length) throw new RangeError('Missing translation.');
  let total=0;
  for(const {map,weight} of choices) { checkMap(map);probability(weight);total+=weight; }
  if(Math.abs(total-1)>1e-10)throw new RangeError('Weights must sum to one.');
}

export function collectClues(left,right,hidden,seed) {
  checkPolicy(left); checkPolicy(right); index(hidden);
  if (!Number.isSafeInteger(seed)) throw new RangeError('Invalid seed.');
  const rng=randomStream(seed);
  return ids.filter(g=>g!==hidden).map(g=>({
    goal:g, signals:[sample(left[g],rng),sample(right[g],rng)]
  }));
}

// No target ids, policies or test results enter the fitting procedure.
export function fit(pairs) {
  if(!Array.isArray(pairs)||pairs.length===0) throw new RangeError('Provide paired observations.');
  for(const pair of pairs) {
    if(!Array.isArray(pair)||pair.length!==2) throw new TypeError('Expected pairs of signals.');
    index(pair[0]);index(pair[1]);
  }
  const votes=maps.map(p=>pairs.filter(([s,t])=>p[s]===t).length);
  const count=Math.max(...votes);
  const winners=maps.filter((_,i)=>votes[i]===count);
  return {count,choices:winners.map(map=>({map,weight:1/winners.length}))};
}

// A fixed translation is a mixture with one component.
export function fixed(map) {
  checkMap(map);
  return [{map,weight:1}];
}

// Evaluation uses fresh independent emissions. The noisy channel acts AFTER translation.
// Each target gets its own noise term. It equals 1/3 only after averaging all targets.
export function evaluateTranslation(speaker,listener,choices,targets=ids,noise=0) {
  checkPolicy(speaker);checkPolicy(listener);checkMixture(choices);probability(noise);
  if (!Array.isArray(targets)||!targets.length||new Set(targets).size!==targets.length)
    throw new RangeError('Expected a nonempty set of targets.');
  targets.forEach(index);
  const byGoal=ids.map(g=>{
    const chance=listener.reduce((a,row)=>a+row[g]/3,0);
    const clean=choices.reduce((sum,{map,weight})=>sum+
      weight*speaker[g].reduce((a,p,s)=>a+p*listener[map[s]][g],0),0);
    return (1-noise)*clean+noise*chance;
  });
  return {byGoal,mean:targets.reduce((v,g)=>v+byGoal[g],0)/targets.length,
    global:byGoal.reduce((s,v)=>s+v,0)/3};
}

// One illustrative draw. The UI displays it separately from the expected rates.
export function translatedTrial(speaker,listener,choices,goal,noise,rng) {
  checkPolicy(speaker);checkPolicy(listener);checkMixture(choices);index(goal);probability(noise);
  const {map}=choices[sample(choices.map(c=>c.weight),rng)];
  const sent=sample(speaker[goal],rng);
  const translated=map[sent];
  const received=rng()<noise?Math.floor(3*rng()):translated;
  const action=sample(listener[received],rng);
  return {goal,map,sent,translated,received,action,correct:goal===action};
}
