import {train,success,randomStream,trial,STRIDE,EPISODES} from './model.mjs';
import {createWorld,jewelIcon,waveSvg} from './world.mjs';
import {results} from './results.mjs';
import {mountLab} from './lab.mjs?v=demo2';
import {mountStudy} from './project.mjs?v=demo2';
const $=id=>document.getElementById(id);
const icons={
 chart:'<path d="M3 3v18h18M7 16v-5m5 5V5m5 11V8"/>',
 archive:'<path d="M4 4h16a1 1 0 0 1 1 1v3H3V5a1 1 0 0 1 1-1ZM5 8v12h14V8m-9 4h4"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10m6-10v10"/>',
 wave:'<path d="M2 10v4m4-8v12m4-15v18m4-14v10m4-8v6m4-5v4"/>',
 flask:'<path d="M9 3h6m-5 0v7L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2l-6-9V3M8 14h8"/>',
 shuffle:'<path d="M3 5h3c5 0 6 14 11 14h4m-4-4 4 4-4 4M3 19h3c1.8 0 3-2.1 4.2-4.6M14 9c1-2 2.1-4 3.5-4H21m-4-4 4 4-4 4"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 pulse:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
 wand:'<path d="M4 21 2 19 15 6l3 3zm8-12 3 3M5 4v6M2 7h6m11 6v6m-3-3h6M19 1v4m-2-2h4"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 repeat:'<path d="M3 11a9 9 0 1 1 1 6M3 5v6h6"/>',
 book:'<path d="M12 6c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v15"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 undo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 step:'<path d="m5 5 10 7-10 7V5z" fill="currentColor"/><path d="M19 5v14" stroke-width="2.6"/>',
 sliders:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',
 pause:'<rect x="5" y="4" rx="1" width="4" height="16" stroke="none" fill="currentColor"/><rect x="14" y="4" rx="1" width="4" height="16" stroke="none" fill="currentColor"/>',
 play:'<path d="M6 4v16l13-8z" fill="currentColor"/>',
 mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6"/>',
 sound:'<path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',
 expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',
 shrink:'<path d="M4 8h4V4m12 4h-4V4M4 16h4v4m8 0v-4h4"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>'
};
const icon=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=icon(e.dataset.ic));
const copy={
 en:{
 about:'How it works',code:'Source code',question:'Can two agents invent a <em>language?</em>',intro:'Only the speaker sees the target. Can the listener find the right crystal from a single signal?',
 target:'Target',speaker:'Speaker',listener:'Listener',other:'Listener B',control:'Experiment',reset:'Reset',stage:'Training stage',stages:['Untrained','Learning','Trained'],symbols:'Vocabulary size',noise:'Signal noise',swap:'Swap listener',rate:'This pair’s accuracy',dict:'Signal dictionary',dictHelp:'Pick a crystal to set the next target.',foot:'Multi-agent reinforcement learning',
 play:'Play',pause:'Pause',step:'Finish round and pause',speeds:'Playback speed',mute:'Mute',sound:'Enable sound',expand:'Expand simulation',shrink:'Exit expanded view',round:'Round',ok:'Match',miss:'Miss',close:'Close',names:['Ruby','Emerald','Amber'],tie:'No favorite',choice:'Set target',plot:'Expected success as training progresses',signal:'Signal',sent:'sent',received:'received',chose:'Listener chose',
 hints:{
 stage:'Choose a saved point in training. The agents start with equal probabilities, learn for 500 episodes in the middle setting and finish at 2,400. The animation samples the selected policies without updating them.',
 symbols:'The speaker chooses one of these symbols on each turn. Changing the vocabulary loads a pair trained from scratch with that number of symbols. With only two signals, even a perfect code can distinguish at most two of the three equally likely targets.',
 noise:'On this percentage of rounds, the channel replaces the signal with a random symbol. Sometimes it draws the same one. An orange bubble marks a changed signal. Training always happens on a clean channel.',
 swap:'Keep the original speaker and bring in a listener from another independently trained pair. Both pairs have the same task, but they may have assigned different meanings to the signals.',
 rate:'The success rate is the exact chance of a match across three equally likely targets, including the current noise and partner. It is independent of the rounds you watch or choose. The curve shows this rate over 2,400 training episodes. The dot marks the selected stage and the dashed line shows random guessing at 33.3%.'}
 },
 pt:{
 about:'Como funciona',code:'Código-fonte',question:'Dois agentes podem inventar uma <em>língua?</em>',intro:'Só o emissor vê o alvo. Será que o ouvinte consegue encontrar o cristal certo com um único sinal?',
 target:'Alvo',speaker:'Emissor',listener:'Ouvinte',other:'Ouvinte B',control:'Experimento',reset:'Restaurar',stage:'Etapa do treino',stages:['Início','Aprendendo','Treinados'],symbols:'Nº de sinais',noise:'Ruído no sinal',swap:'Trocar ouvinte',rate:'Acerto desta dupla',dict:'Dicionário de sinais',dictHelp:'Escolha o cristal que será o próximo alvo.',foot:'Aprendizado por reforço multiagente',
 play:'Iniciar',pause:'Pausar',step:'Concluir rodada e pausar',speeds:'Velocidade',mute:'Desligar som',sound:'Ligar som',expand:'Ampliar simulação',shrink:'Sair da tela ampliada',round:'Rodada',ok:'Acerto',miss:'Erro',close:'Fechar',names:['Rubi','Esmeralda','Âmbar'],tie:'Sem preferência',choice:'Definir alvo',plot:'Probabilidade de acerto ao longo do treino',signal:'Sinal',sent:'enviado',received:'recebido',chose:'O ouvinte escolheu',
 hints:{
 stage:'Escolha um ponto do treino. Os agentes começam com probabilidades iguais. A etapa intermediária mostra os agentes após 500 episódios e a última, após 2.400. A animação usa as estratégias da etapa escolhida sem alterar o treino.',
 symbols:'Em cada rodada, o emissor escolhe um dos sinais disponíveis. Ao mudar a quantidade, você observa outra dupla treinada do zero com esse vocabulário. Com dois sinais, até um código perfeito distingue no máximo dois dos três alvos equiprováveis.',
 noise:'Nessa porcentagem das rodadas, um sorteio substitui o sinal enviado. Há chance de sair o mesmo símbolo. Um balão laranja indica que o sinal mudou. Os agentes sempre treinam sem ruído.',
 swap:'Mantenha o emissor e traga o ouvinte de outra dupla, treinada separadamente. As duas duplas têm a mesma tarefa, mas podem ter atribuído significados diferentes aos sinais.',
 rate:'A taxa de acerto é a probabilidade exata de sucesso para três alvos igualmente prováveis, com o ruído e o ouvinte atuais. Escolher um alvo ou ver mais rodadas não altera a taxa. A curva mostra essa probabilidade ao longo de 2.400 episódios. O ponto marca a etapa atual e a linha tracejada indica o acaso, com 33,3%.'}
 }
};
let lang=document.documentElement.lang==='en'?'en':'pt';
let t=copy[lang];
let inLab=false,inProject=false;
const pt=()=>lang==='pt';
const pct=v=>(v*100).toFixed(v>0&&v<.01?2:1).replace('.',pt()?',':'.')+'%';
const gemIcons=[0,1,2].map(jewelIcon);
const modelPairs=[1,2,3].map(k=>[train(k,1),train(k,3)]);
const checkpoints=[0,500/STRIDE,EPISODES/STRIDE];
const draw=createWorld($('scene'));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let sound=false,audio,expanded=false,playing=!reduced,speed=1,stage=2,k=3,noise=0,swap=false;
let speak,listen,run,rng=randomStream(610),round=0,u=0;
let locationX=299,from=299,clock=0;
const positions=[195,310,424];
function nameButton(id,title){
  $(id).setAttribute('aria-label',title);$(id).title=title;
}
function setIcon(id,key){
  $(id).innerHTML='<i>'+icon(key)+'</i>';nameButton(id,t[key]);
}
function soundFX(id,ok){
  if(!sound||!audio)return;
  const stream=ok===undefined?[[440,660],[554,440],[330,554,740]][id]:(ok?[660,880]:[392,294]);
  stream.forEach((freq,index)=>{
    const at=audio.currentTime+.095*index,osc=audio.createOscillator(),vol=audio.createGain();
    osc.type='sine';osc.frequency.value=freq;
    vol.gain.setValueAtTime(.0001,at);vol.gain.exponentialRampToValueAtTime(.04,at+.012);
    vol.gain.exponentialRampToValueAtTime(.0001,at+.17);
    osc.connect(vol);vol.connect(audio.destination);osc.start(at);osc.stop(at+.18);
  });
}
function activeGroup(id,index){
  [...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
}
function options(id,labels,fn){
  const parent=$(id);
  parent.setAttribute('role','group');parent.setAttribute('aria-label',t[id]);
  parent.replaceChildren();
  labels.forEach((l,i)=>{const b=document.createElement('button');b.textContent=l;
    b.onclick=()=>{fn(i);activeGroup(id,i)};parent.append(b)});
}
function updatePlay(){
  const key=playing?'pause':'play';
  $('play').innerHTML='<i>'+icon(key)+'</i>'+t[key];
}
function renderPlot(values){
  const chart=$('plot'),index=checkpoints[stage],points=values.map((v,i)=>[5+i/(values.length-1)*174,54-48*v]);
  const trace=points.map(p=>p.join(',')).join(' '),[x,y]=points[index];
  const c=values[index]>.8?'#6ae5be':values[index]<.25?'#ff9190':'#be9eff';
  chart.setAttribute('aria-label',t.plot+' · '+pct(values[index]));
  chart.innerHTML='<defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+c+'" stop-opacity=".24"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient></defs>'+
    '<path d="M5,57 L'+trace+' L179,57 Z" fill="url(#fill)"/><path d="M4 38H180" stroke="#686274" stroke-dasharray="4 4"/>'+
    '<polyline points="'+trace+'" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linejoin="round"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="'+c+'" stroke="#18151d" stroke-width="1.5"/>';
  $('score').textContent=pct(values[index]);
}
const {n,metrics}=results.replication;
function comparison(){
  const panel=$('comparison');
  panel.hidden=k!==3||stage!==2||noise!==0;
  if(panel.hidden)return;
  const count=n.toLocaleString(pt()?'pt-BR':'en-US');
  const mean=pt()?'Média de '+count+' comparações':'Mean over '+count+' comparisons';
  const values=pct(metrics.self_a.mean)+' → '+pct(metrics.direct.mean);
  const why=pt()?'O ouvinte B associa cada sinal a outro cristal. Por isso, acerta menos que ao acaso ('+pct(1/3)+').':
    'Listener B maps every signal to a different crystal, so accuracy falls below chance ('+pct(1/3)+').';
  panel.innerHTML='<div>'+mean+' <b>'+values+'</b></div>'+(swap?'<p>'+why+'</p>':'');
}
function readout(){
  comparison();
  const key=pt()?'Cada cartão mostra o sinal preferido do emissor para aquele alvo e a chance de ele enviá-lo. ':'Each card shows the speaker’s preferred signal for that target and how often it sends it. ';
  const a=success(speak,listen,noise);
  let note='';
  if(stage===0)note=pt()?'No início, todos os sinais disponíveis têm a mesma chance.':'At the start, all available signals are equally likely.';
  else if(k===1||noise===1)note=pt()?'O ouvinte perdeu a informação sobre o alvo. O acerto cai para um em três.':'The listener has no information about the target. It can only match one in three on average.';
  else if(swap)note=pt()?'A dupla original acertaria '+pct(success(speak,modelPairs[k-1][0][checkpoints[stage]].listen,noise))+'. Com o ouvinte B, a chance é de '+pct(a)+'.':'The original pair would match '+pct(success(speak,modelPairs[k-1][0][checkpoints[stage]].listen,noise))+' of targets. With listener B the rate is '+pct(a)+'.';
  else if(k===2)note=pt()?'Dois alvos precisam compartilhar o mesmo sinal preferido.':'Two targets have to share a favorite signal.';
  else if(noise>0)note=pt()?'O ruído altera o que chega ao ouvinte.':'Noise changes what reaches the listener.';
  else note=pt()?'Experimente trocar o ouvinte e observe a taxa de acerto.':'Try swapping the listener and watch the success rate.';
  $('readout').textContent=key+note;
}
function dictionary(){
  const rows=$('entries');rows.replaceChildren();
  speak.forEach((p,j)=>{
    const best=Math.max(...p),idx=p.indexOf(best),tie=k>1&&p.every(v=>v===best);
    const b=document.createElement('button');b.className='entry';
    const tag=tie?t.tie:String.fromCharCode(65+idx);
    b.innerHTML='<img alt="" src="'+gemIcons[j]+'"><span class="name">'+t.names[j]+'</span><span class="signal">'+(tie?'':waveSvg(idx))+tag+'</span><small>'+pct(best)+'</small>';
    b.setAttribute('aria-label',t.choice+' '+t.names[j]+'. '+(tie?tag:t.signal+' '+tag)+' '+pct(best));
    b.onclick=()=>{newRound(j,true);if($('world').getBoundingClientRect().top<0)$('simulation').scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});};
    rows.append(b);
  });
}
function refreshModel(newTrial=true,keepDict=false){
  const [a,b]=modelPairs[k-1],others=swap?b:a,idx=checkpoints[stage];
  speak=a[idx].speak;listen=others[idx].listen;
  renderPlot(a.map((p,i)=>success(p.speak,others[i].listen,noise)));
  if(!keepDict)dictionary();
  readout();
  $('swap').setAttribute('aria-checked',swap);
  $('receiver').textContent=swap?t.other:t.listener;$('receiver').classList.toggle('alt',swap);
  $('noise').value=noise*100;$('noise').style.setProperty('--level',Math.round(noise*100)+'%');
  $('noiseLabel').textContent=Math.round(noise*100)+'%';
  activeGroup('stage',stage);activeGroup('symbols',k-1);activeGroup('speeds',[1,2,4].indexOf(speed));
  if(newTrial){round=0;newRound(null,false);}
}
for(const [j,x] of positions.entries()){
  const btn=document.createElement('button');
  btn.id='gem'+j;
  btn.className='pick';
  btn.style.left=x/4.8+'%';
  btn.onclick=()=>newRound(j,true);
  $('world').append(btn);
}
function labelRound(){
  $('round').textContent=t.round+' '+String(round).padStart(2,'0');
  $('goalGem').src=gemIcons[run.goal];$('targetName').textContent=t.names[run.goal];
  $('feedback').textContent=run.correct?'✓ '+t.ok:'× '+t.miss;
  $('feedback').classList.toggle('miss',!run.correct);
  $('feedback').style.left=positions[run.action]/4.8+'%';
  $('sceneDescription').textContent=t.target+' '+t.names[run.goal]+'. '+t.signal+' '+t.sent+' '+String.fromCharCode(run.sent+65)+', '+t.received+' '+String.fromCharCode(run.received+65)+'. '+t.chose+' '+t.names[run.action]+'.';
}
function renderFrame(){
  const pos=draw(run,reduced?630:clock,u,swap,from,reduced);
  locationX=pos.x*4.8;
  $('receiver').style.left='min('+pos.x+'%, calc(100% - 40px))';$('receiver').style.top='calc('+pos.y+'% - var(--label-shift, 0px))';
  $('feedback').hidden=u<.76;
}
function newRound(goal=null,manual=false){
  from=locationX;
  round++;run=trial(speak,listen,noise,rng,goal);
  u=playing ? .01 : .9;
  labelRound();renderFrame();
  if(manual&&!playing)soundFX(0,run.correct);
}
function language(){
  t=copy[lang];document.documentElement.lang=pt()?'pt-BR':'en';
  $('pt').setAttribute('aria-pressed',pt());$('en').setAttribute('aria-pressed',!pt());
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  $('question').innerHTML=t.question;
  positions.forEach((x,j)=>nameButton('gem'+j,t.choice+' · '+t.names[j]));
  for(const id of ['about','source','step','close'])nameButton(id,id==='source'?t.code:t[id]);
  document.querySelectorAll('.hint[data-hint]').forEach(e=>{
    const name=e.dataset.hint; e.setAttribute('aria-label',t.about+' · '+t[name]);
    e.onclick=()=>show(t[name],'<p>'+t.hints[name]+'</p>');
  });
  options('stage',t.stages,i=>{stage=i;refreshModel()});
  options('symbols',[1,2,3],i=>{k=i+1;refreshModel()});
  options('speeds',['1×','2×','4×'],i=>{speed=[1,2,4][i]});
  setIcon('expand',expanded?'shrink':'expand');
  setIcon('mute',sound?'mute':'sound');updatePlay();
  refreshModel(false);if(run){labelRound();renderFrame();}
}
for(const id of ['en','pt'])$(id).onclick=()=>{
  lang=id;try{localStorage.setItem('babel-lang',lang)}catch{}
  const url=new URL(location.href);url.pathname=new URL(lang==='en'?'en.html':'index.html',url).pathname;
  history.replaceState(null,'',url);language();translateNav();if(inLab)lab.render();if(inProject)study.render();
};
$('swap').onclick=()=>{swap=!swap;refreshModel()};
$('noise').oninput=e=>{noise=Number(e.target.value)/100;refreshModel(true,true)};
$('play').onclick=()=>{playing=!playing;updatePlay()};
$('step').onclick=()=>{
  playing=false;updatePlay();
  if(u>=.76)newRound();else {u=.9;renderFrame()}
  soundFX(0,run.correct);
};
$('mute').onclick=()=>{
  if(!window.AudioContext)return;
  if(!audio)audio=new AudioContext();
  audio.resume();sound=!sound;setIcon('mute',sound?'mute':'sound');if(sound)soundFX(run.sent);
};
$('expand').onclick=()=>{
  expanded=!expanded;
  $('simulation').classList.toggle('expanded',expanded);
  for(const el of document.querySelectorAll('header,.intro,.settings,.dictionary,footer'))el.inert=expanded;
  setIcon('expand',expanded?'shrink':'expand');
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&expanded)$('expand').click();
  if(e.code==='Space'&&!inProject&&!e.repeat&&!$('modal').open&&e.target===document.body){e.preventDefault();$(inLab?'labPause':'play').click()}
});
$('reset').onclick=()=>{
  k=3;stage=2;noise=0;swap=false;speed=1;locationX=299;
  rng=randomStream(610);playing=!reduced;updatePlay();refreshModel();
};
function show(title,html){
  $('modalTitle').textContent=title;$('content').innerHTML=html;
  if(!$('modal').open)$('modal').showModal();
  $('modal').scrollTop=0;
}
$('close').onclick=()=>$('modal').close();
$('modal').addEventListener('click',e=>{if(e.target===$('modal')){
  const r=$('modal').getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close();
}});
$('about').onclick=()=>{
  if(inProject)return study.about();
  if(inLab)return lab.explain();
  const self=pct(metrics.self_a.mean),cross=pct(metrics.direct.mean);
  const html=pt()?
  '<p>O emissor vê um dos três cristais e escolhe um sinal. O ouvinte recebe somente esse sinal e escolhe um cristal. Os dois recebem um ponto se acertarem e zero se errarem.</p>'+
  '<h3>Experimente trocar o ouvinte</h3><p>Com três sinais, agentes treinados e nenhum ruído, ative a troca. Os dois ouvintes aprenderam a tarefa com parceiros diferentes. Eles podem discordar sobre o significado de cada símbolo.</p>'+
  '<h3>Como aprendem</h3><p>Cada agente ajusta uma tabela de probabilidades com o algoritmo REINFORCE. A recompensa é compartilhada. Ninguém informa aos agentes qual sinal usar para cada cristal. O treino acontece no seu navegador.</p><p>'+t.hints.stage+' '+t.hints.rate+'</p>'+
  '<h3>O resultado se repete?</h3><p>A simulação usa as sementes 1 e 3. O emissor costuma enviar B para o rubi, mas o ouvinte B entende âmbar. Os outros dois sinais também mudam de significado. Em <b>1.000 comparações</b> com três sinais, 2.400 episódios e sem ruído, a média foi de <b>'+self+'</b> com o parceiro original e <b>'+cross+'</b> com outro parceiro. A replicação compara as sementes de 1.001 a 2.000 com as de 2.001 a 3.000, na mesma ordem.</p>'+
  '<h3>Limites do experimento</h3><p>É um código simples de símbolos. O cenário ilustra a escolha do modelo. Os agentes não aprendem a andar nem a construir frases.</p>':
  '<p>The speaker sees one of three crystals and picks a signal. The listener receives only that signal and picks a crystal. Both earn one point for a match and zero for a miss.</p>'+
  '<h3>Try swapping the listener</h3><p>Use three signals, trained agents and zero noise. Flip the switch. Each listener learned with a different partner, so they can disagree about what each signal means.</p>'+
  '<h3>How they learn</h3><p>Each agent updates a table of probabilities with the REINFORCE algorithm. Both use the same reward. Nobody tells them which signal goes with which crystal. Training runs in your browser.</p><p>'+t.hints.stage+' '+t.hints.rate+'</p>'+
  '<h3>Does the result generalize?</h3><p>The simulation uses seeds 1 and 3. The speaker usually sends B for ruby, but listener B reads it as amber. The other two signals also change meaning. Across <b>1,000 comparisons</b> with three signals, 2,400 episodes and zero noise, the mean success rate was <b>'+self+'</b> with the original partner and <b>'+cross+'</b> with an independent partner. Replication pairs seeds 1,001 through 2,000 with seeds 2,001 through 3,000 in order.</p>'+
  '<h3>Scope</h3><p>This is a simple signaling code. The landscape illustrates the listener’s choice. The agents learn neither locomotion nor sentence structure.</p>';
  show(t.about,html);
};
$('source').onclick=async()=>{
  if(inProject)return study.source();
  if(inLab)return lab.source();
  show(pt()?'Código do modelo':'Model source', '<p>'+(pt()?'O mesmo módulo JavaScript que treina os agentes nesta página pode ser usado em Node.js. O treino usa taxa de aprendizado de 0,16, referência de recompensa de 1/3 e sementes 1 e 3.':'The JavaScript module that trains these agents also runs in Node.js. Training uses a learning rate of 0.16, a reward baseline of 1/3 and seeds 1 and 3.')+'</p><a class="primary" download="model.mjs" href="./model.mjs">'+(pt()?'Baixar módulo':'Download module')+'</a><pre id="codeView" tabindex="0"></pre>');
  try{
    const res=await fetch('./model.mjs');if(!res.ok)throw Error();
    const code=await res.text();if($('codeView'))$('codeView').textContent=code;
  }catch{if($('codeView'))$('codeView').remove()}
};
const lab=mountLab({getCopy:()=>t,pt,show,waveSvg,gemIcons,icon,reduced,soundFX,
  soundOn:()=>sound,toggleSound:()=>$('mute').click()});
const study=mountStudy({pt,show,gemIcons,icon,reduced,history:modelPairs[2],names:()=>t.names});
function translateNav(){
  $('simTab').querySelector('span').textContent=pt()?'Simulação':'Simulation';
  $('projectTab').querySelector('span').textContent=pt()?'Projeto':'Project';
  const current=inLab?'lab':inProject?'project':'simulation';
  for(const [tab,name] of [['simTab','simulation'],['labTab','lab'],['projectTab','project']]){
    const link=$(tab),url=new URL(location.href);
    url.searchParams.delete('case');url.hash='';
    url.searchParams.set('mode',name);url.pathname=new URL(lang==='en'?'en.html':'index.html',url).pathname;
    link.href=url.href;
    if(current===name)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title=inLab?'Translation Lab · Babel':inProject?(pt()?'O projeto Babel · Guilherme Oliveira':'The Babel project · Guilherme Oliveira'):'Babel · Guilherme Oliveira';
}
function selectMode(){
  if(expanded)$('expand').click();
  if($('modal').open)$('modal').close();
  const url=new URL(location.href);
  inLab=url.searchParams.get('mode')==='lab';
  inProject=url.searchParams.get('mode')==='project';
  $('simulationView').hidden=inLab||inProject;$('labView').hidden=!inLab;
  $('projectView').hidden=!inProject;
  translateNav();
  if(inProject)study.render();
  if(inLab)lab.enter({k,stage,noise},url.searchParams.get('case'));
}
function navigate(event,link){
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
  event.preventDefault();
  if(link.getAttribute('aria-current'))return;
  history.pushState(null,'',link.href);selectMode();
  window.scrollTo(0,0);
  const heading=$(inLab?'labQuestion':inProject?'projectHeading':'question');
  heading.tabIndex=-1;heading.focus({preventScroll:true});
}
for(const id of ['simTab','labTab','projectTab'])$(id).onclick=event=>navigate(event,$(id));
$('projectView').onclick=event=>{
  const link=event.target.closest('a[data-route]');
  if(link)navigate(event,link);
};
window.addEventListener('popstate',()=>{
  const l=location.pathname.endsWith('/en.html')?'en':'pt';
  if(l&&['en','pt'].includes(l)&&l!==lang){lang=l;language()}
  selectMode();
});
language();newRound();selectMode();
let last=0;
function animate(now){
  if(!last)last=now;
  const delta=Math.min(now-last,80);
  if(document.hidden||$('modal').open){last=now}
  else if(inProject){if(delta>=1000/25){last=now;study.frame(delta)}}
  else if(inLab){if(delta>=1000/30){last=now;lab.frame(delta)}}
  else if(!playing){last=now}
  else if(delta>=1000/40){
    last=now;clock+=delta;
    const start=u;u+=delta*speed/4200;
    if(start<.12&&u>=.12)soundFX(run.sent);
    if(start<.76&&u>=.76)soundFX(0,run.correct);
    if(u>=1)newRound();
    else renderFrame();
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
