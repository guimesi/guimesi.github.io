// Babel — one-step cooperative signaling game.
// Run in a browser or import in Node. No training data or dependencies needed.
export function randomStream(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function softmax(row) {
  const max = Math.max(...row);
  const weights = row.map(x => Math.exp(x - max));
  const sum = weights.reduce((a,b) => a+b);
  return weights.map(w => w / sum);
}

export function sample(probs, rng) {
  let value = rng();
  for (let i = 0; i < probs.length; i++) {
    value -= probs[i];
    if (value < 0) return i;
  }
  return probs.length - 1;
}

// REINFORCE gradient of log π(choice) times advantage, for a softmax policy.
function update(row, probs, choice, reward) {
  const step = 0.16 * (reward - 1/3);
  for (let i=0; i<row.length; i++) {
    row[i] += step * (Number(i === choice) - probs[i]);
  }
}

export const EPISODES = 2400;
export const STRIDE = 20;
export function train(k, seed) {
  if (![1,2,3].includes(k)) throw Error('Use 1, 2 or 3 symbols.');
  const rng = randomStream(seed);
  // Rows of logits start at zero, so all choices are equally likely.
  const sender = Array.from({length:3}, () => Array(k).fill(0));
  const receiver = Array.from({length:k}, () => [0,0,0]);
  const history = [];
  for (let episode=0; episode<=EPISODES; episode++) {
    if (episode % STRIDE === 0) {
      history.push({episode, speak:sender.map(softmax), listen:receiver.map(softmax)});
    }
    if (episode === EPISODES) break;
    const goal = Math.floor(3*rng());
    const p = softmax(sender[goal]);
    const message = sample(p, rng);
    const q = softmax(receiver[message]);
    const action = sample(q, rng);
    const reward = Number(action === goal);
    update(sender[goal], p, message, reward);
    update(receiver[message], q, action, reward);
  }
  return history;
}

// Noise replaces the signal by a uniform draw (possibly the same symbol).
// Marginalizing the channel gives the action probabilities for each sent symbol.
export function channel(listen, noise) {
  const mean = [0,1,2].map(a => listen.reduce((s,row)=>s+row[a],0)/listen.length);
  return listen.map(row=>row.map((p,a)=>p*(1-noise)+mean[a]*noise));
}

// Exact expected reward on a uniform goal distribution. No rollout variance.
export function success(speak, listen, noise=0) {
  const decoded = channel(listen,noise);
  return speak.reduce((sum,row,g)=>sum+row.reduce(
    (s,p,m)=>s+p*decoded[m][g],0)/3,0);
}

export function trial(speak, listen, noise, rng, fixedGoal=null) {
  const goal = fixedGoal ?? Math.floor(3*rng());
  const sent = sample(speak[goal],rng);
  const received = rng()<noise ? Math.floor(rng()*listen.length) : sent;
  const action = sample(listen[received],rng);
  return {goal,sent,received,action,correct:goal===action};
}
