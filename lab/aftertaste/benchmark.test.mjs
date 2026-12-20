import assert from 'node:assert/strict';
import {evaluate,metrics} from './benchmark.mjs';
import {benchmarkResults} from './benchmark-results.mjs';
const a={imdb:'a',tags:['rom']},b={imdb:'b',tags:['com']};
const m=metrics([a,b],['a'],2);
assert.equal(m.precision,.5);assert.equal(m.recall,1);assert.equal(m.ndcg,1);assert.equal(m.diversity,1);
assert.deepEqual(evaluate(),benchmarkResults);
console.log('Diagnostic benchmark: 12 paired intents / 24 queries; reproducible sparse results');
