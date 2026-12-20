import {train, STRIDE, EPISODES, randomStream} from './model.mjs';
import {maps,notation,fit,collectClues,fixed,evaluateTranslation,translatedTrial} from './translation.mjs';
import {createLabWorld} from './world.mjs';

const $=id=>document.getElementById(id);
const presets=[
  {seeds:[1,3],seed:37,hidden:2},
  {seeds:[1006,2006],seed:37,hidden:0}
];
const letters='ABC';

export function mountLab({getCopy,pt,show,waveSvg,gemIcons,icon,reduced,soundFX,soundOn,toggleSound}) {
  const say=(en,br)=>pt()?br:en;
  const names=()=>getCopy().names;
  const pct=v=>(100*v).toFixed(2).replace('.',pt()?',':'.')+'%';
  const ic=k=>'<i>'+icon(k)+'</i>';
  const img=g=>'<img src="'+gemIcons[g]+'" alt="">';
  const signal=(m,side='')=>'<span class="sig '+side+'">'+waveSvg(m)+'<b>'+letters[m]+'</b></span>';
  const question='<span class="unknown">?</span>';
  const labelled=(id,label,svg)=>{
    const el=$(id);el.title=label;el.setAttribute('aria-label',label);
    el.innerHTML=ic(svg);
  };
  let paint,lastSimKey='',k=3,stage=2,noise=0,scenario=0,config=presets[0];
  let a,b,clues,best,direct,answer=null,pick=0,selected=2,rng,example,paused=reduced;
  let time=0,roundTime=0,trialCount=0;
  const score=choices=>evaluateTranslation(a.speak,b.listen,choices,[config.hidden],noise);
  const enter=(sim,preset)=>{
    if(!paint)paint=createLabWorld($('labScene'));
    const signature=JSON.stringify(sim);
    if(preset==='collision'||preset==='classic'){
      lastSimKey=signature;
      selectScenario(preset==='collision'?1:0);
      return;
    }
    if(signature!==lastSimKey){
      lastSimKey=signature;({k,stage,noise}=sim);
      prepare();
    }
    render();
  };
  function prepare(){
    answer=null;pick=0;example=null;selected=config.hidden;trialCount=0;
    $('labAnnouncement').textContent='';
    if(k!==3)return;
    const idx=[0,500/STRIDE,EPISODES/STRIDE][stage];
    [a,b]=config.seeds.map(seed=>train(3,seed)[idx]);
    clues=collectClues(a.speak,b.speak,config.hidden,config.seed);
    best=fit(clues.map(o=>o.signals));
    direct=score(fixed(maps[0]));
    rng=randomStream(config.seed+586);
  }
  function reroll() {
    const r=crypto.getRandomValues(new Uint32Array(3));
    config={seeds:[1001+r[0]%1000,2001+r[0]%1000],seed:1+r[1]%9999,hidden:r[2]%3};
    scenario=2;
    prepare();render();
    $('labAnnouncement').textContent=say('New puzzle. Test crystal ','Novo desafio. Cristal de teste ')+names()[config.hidden];
  }
  function selectScenario(i) {
    if(i===2){reroll();return}
    config=presets[i];scenario=i;k=3;stage=2;noise=0;
    prepare();render();
  }
  function gameHeader() {
    $('labQuestion').innerHTML=say('Can you crack their <em>code?</em>','Consegue decifrar o <em>código?</em>');
    $('labIntro').textContent=say('Use two clues to translate one pair’s signals for the other.','Use duas pistas para traduzir os sinais de uma dupla para a outra.');
    if(k===3&&scenario===0&&stage===2){
      $('labIntro').textContent+=' '+say('In the classic puzzle, all three signals change meaning when you swap listeners.','No desafio clássico, os três sinais mudam de significado com a troca de ouvinte.');
    }
    $('shuffle').hidden=k!==3;
    $('shuffle').innerHTML=ic('shuffle')+say('New puzzle','Novo desafio');
    $('shuffle').onclick=reroll;
    $('labMain').hidden=k!==3;
    $('labBlocked').hidden=k===3;
    $('labSettings').hidden=k!==3;$('labNote').hidden=k!==3;
    if(k!==3){
      $('labBlocked').innerHTML='<h2>'+say('This puzzle needs three signals','O desafio exige três sinais')+'</h2><p>'+
        say('This puzzle compares all six ways to rearrange A, B and C. Start a three-signal round here and keep the simulation settings unchanged.',
        'O desafio compara as seis maneiras de reorganizar A, B e C. Você pode usar três sinais aqui e manter a configuração da simulação.')+
        '</p><button class="primary" id="useThree">'+say('Use three signals','Usar três sinais')+'</button>';
      $('useThree').onclick=()=>{k=3;prepare();render();$('pick0').focus({preventScroll:true})};
    }
  }
  function playExample(){
    example=translatedTrial(a.speak,b.listen,answer.choices,config.hidden,noise,rng);
    trialCount++;roundTime=0;selected=config.hidden;
    if(!paused)soundFX(example.sent);
  }
  function badges(){
    labelled('labSound',soundOn()?getCopy().mute:getCopy().sound,soundOn()?'sound':'mute');
    labelled('labPause',paused?getCopy().play:getCopy().pause,paused?'play':'pause');
  }
  $('labSound').onclick=()=>{toggleSound();badges()};
  $('labPause').onclick=()=>{paused=!paused;badges();renderScene()};
  function face(){
    const g=selected;
    const test=g===config.hidden;
    const trial=test&&answer;
    const row=clues.find(o=>o.goal===g);
    const s=trial?[example.sent,example.received]:row?.signals;
    $('leftWord').innerHTML=s?signal(s[0]):question;
    $('rightWord').innerHTML=s?signal(s[1]):question;
    $('labRole1').textContent=trial?say('Speaker 1','Emissor 1'):say('Pair 1','Dupla 1');
    $('labRole2').textContent=trial?say('Listener 2','Ouvinte 2'):say('Pair 2','Dupla 2');
    $('labGem').textContent=names()[g];
    const info=$('sceneInfo');
    if(trial){
      const changed=example.received!==example.translated;
      const msg=say('Example ','Exemplo ')+trialCount+' · '+notation(example.map)+' · '+
        (changed?say('Noise · ','Ruído · '):'')+
        (example.correct?say('Hit','Acerto'):say('Miss','Erro'))+' ('+names()[example.action]+')';
      info.innerHTML='<span class="'+(example.correct?'win':'loss')+'">'+msg+'</span><button id="another">'+ic('repeat')+say('Replay','Repetir')+'</button>';
      $('another').onclick=()=>{
        playExample();face();$('another').focus({preventScroll:true});
        $('labAnnouncement').textContent=$('sceneInfo').firstChild.textContent;
      };
    }else if(test){
      info.innerHTML=ic('flask')+'<span>'+say('Test crystal','Cristal de teste')+' <b>'+names()[g]+'</b>. '+say('Select a clue to see its signals.','Toque numa pista para ver os sinais.')+'</span>';
    }else{
      info.innerHTML=ic('pulse')+'<span>'+say('Both speakers saw the same crystal.','Os dois emissores viram o mesmo cristal.')+'</span>';
    }
    $('clueGrid').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',+button.dataset.goal===selected));
    renderScene();
  }
  function renderScene(){
    const active=selected===config.hidden&&Boolean(answer);
    paint(selected,time,!reduced,active);
    const animate=active&&!paused&&!reduced;
    $('rightWord').classList.toggle('waiting',animate&&roundTime<650);
    $('rightWord').classList.toggle('corrupted',active&&example.received!==example.translated);
  }
  function frame(dt){
    if(paused||k!==3||!paint)return;
    time+=dt;
    const prev=roundTime;roundTime+=dt;
    if(answer&&selected===config.hidden&&prev<650&&roundTime>=650)soundFX(0,example.correct);
    if(!reduced)renderScene();
  }
  function evidence(){
    $('clueTitle').innerHTML=ic('wave')+say('Signal clues','Pistas');
    $('labBefore').innerHTML=say('Before translation','Antes da tradução')+' <b>'+pct(direct.global)+'</b>';
    $('labBefore').title=say('Overall success with the new listener before translation','Acerto global com o novo ouvinte antes da tradução');
    const hidden=config.hidden;
    const grid=$('clueGrid');
    grid.innerHTML='<div class="clue-line col-names"><span>'+say('Crystal','Cristal')+'</span><span>'+say('Pair 1','Dupla 1')+'</span><span>'+say('Pair 2','Dupla 2')+'</span></div>';
    for(const {goal:g,signals:s} of [...clues,{goal:hidden}]){
      const button=document.createElement('button');
      button.className='clue-line'+(s?'':' reserved');
      button.dataset.goal=g;
      button.innerHTML='<span class="stone">'+img(g)+names()[g]+'</span>'+
        (s?signal(s[0],'one')+signal(s[1],'two'):'<span class="reserved-text">'+(answer?say('Test replay','Ver teste'):say('Reserved for test','Reservado para o teste'))+'</span>');
      button.setAttribute('aria-label',names()[g]+(s?say(', pair 1 ',', dupla 1 ')+letters[s[0]]+say(', pair 2 ',', dupla 2 ')+letters[s[1]]:
        say(', test crystal',', cristal de teste')));
      button.onclick=()=>{
        selected=g;
        if(s)soundFX(s[0]);
        else if(answer)playExample();
        face();
      };
      grid.append(button);
    }
    face();badges();
  }
  function choicesPanel(){
    const panel=$('solutionPanel');
    panel.innerHTML='<div class="row solve-top"><h2 id="solveTitle">'+ic('flask')+say('Your translation','Sua tradução')+'</h2>'+
      '<button class="hint" id="solveHelp">'+ic('info')+'</button></div>'+
      '<p class="solve-copy">'+say('Pick the signals that pair 2 uses in place of A, B and C, in that order.','Escolha os sinais que a dupla 2 usa no lugar de A, B e C, nessa ordem.')+'</p>'+
      '<div id="mapPreview"></div><div class="guess-list" id="guessList" role="group" aria-label="'+say('Translations','Traduções')+'"></div>'+
      '<div class="solve-actions"><button class="primary" id="tryMap">'+ic('play')+say('Test translation','Testar tradução')+'</button>'+
      '<button class="outline" id="autoFit">'+ic('wand')+say('Auto-fit','Automática')+'</button></div>';
    $('solveHelp').onclick=explain;
    $('solveHelp').setAttribute('aria-label',getCopy().about);
    for(const [i,map] of maps.entries()) {
      const btn=document.createElement('button');
      btn.className='guess';btn.id='pick'+i;
      btn.textContent=notation(map);
      btn.setAttribute('aria-label',notation(map));
      btn.onclick=()=>{pick=i;updateChoice()};
      $('guessList').append(btn);
    }
    $('tryMap').onclick=()=>submit(false);
    $('autoFit').onclick=()=>submit(true);
    updateChoice();
  }
  function updateChoice(){
    const current=maps[pick];
    $('mapPreview').innerHTML='<div><span>'+say('Pair 1','Dupla 1')+'</span><span>'+say('Pair 2','Dupla 2')+'</span></div>'+
      current.map((m,i)=>'<div>'+signal(i,'one')+signal(m,'two')+'</div>').join('');
    [...$('guessList').children].forEach((node,i)=>node.setAttribute('aria-pressed',i===pick));
  }
  function submit(auto){
    const choices=auto?best.choices:fixed(maps[pick]);
    const count=auto?best.count:clues.filter(c=>maps[pick][c.signals[0]]===c.signals[1]).length;
    answer={auto,choices,count,result:score(choices)};
    playExample();evidence();resultPanel();
    focusPanel();
  }
  function focusPanel(){
    const panel=$('solutionPanel');
    $('solveTitle').focus({preventScroll:true});
    const {bottom,top}=panel.getBoundingClientRect();
    if(top<0||bottom>window.innerHeight)panel.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
  }
  function resultPanel(){
    const {auto,result,count}=answer;
    const bestCodes=best.choices.map(o=>notation(o.map));
    const tied=bestCodes.length>1,optimal=count===best.count;
    const duplicate=tied&&best.count===2;
    const title=duplicate?say('Repeated clue','Pista repetida'):tied?say('Conflicting clues','Pistas conflitantes'):optimal?say('Both clues match','As duas pistas batem'):say('Check your translation','Revise a tradução');
    const label=auto?say('Automatic','Automática'):notation(maps[pick]);
    const match=say('Clues matched','Pistas atendidas')+' '+count+'/2';
    const col=v=>v>0.0000001?'win':v<-.0000001?'loss':'';
    const row=(name,base,current)=>'<div class="score-line"><span>'+name+'</span><span>'+pct(base)+'</span><strong class="'+col(current-base)+'">'+pct(current)+'</strong></div>';
    let note='';
    if(tied) {
      note=duplicate?
        say('Both rows give the same pair of signals. There are two ways to match the remaining letters.','As duas linhas mostram o mesmo par de sinais. Há duas formas de combinar as letras restantes.'):
        say('One pair sent the same signal for both crystals. The other sent different signals. No single code fits both clues.','Uma dupla usou o mesmo sinal para os dois cristais. A outra usou sinais diferentes. Nenhum código atende às duas pistas.');
      note+=say(' The best codes are ',' Os melhores códigos são ')+'<b>'+bestCodes.slice(0,-1).join(', ')+say(' and ',' e ')+bestCodes.at(-1)+'</b>. ';
      if(auto)note+=say('The table averages all tied codes. Each replay draws one.','A tabela traz a média dos códigos empatados. Cada exemplo sorteia um deles.');
    }else if(optimal){
      const unused1=[0,1,2].find(s=>!clues.some(c=>c.signals[0]===s));
      const unused2=best.choices[0].map[unused1];
      note=say('Only one match remains. Pair 1’s ','Só resta uma combinação. O sinal ')+
        '<b>'+letters[unused1]+'</b>'+say(' becomes pair 2’s ',' da dupla 1 vira ')+
        '<b>'+letters[unused2]+'</b>'+say('. The agents can still make mistakes.',' na dupla 2. Os agentes ainda podem errar.');
    }else{
      const {goal,signals}=clues.find(c=>maps[pick][c.signals[0]]!==c.signals[1]);
      note=say('Look at ','Confira a pista de ')+names()[goal]+'. '+say('Pair 1 sent ','A dupla 1 enviou ')+
        '<b>'+letters[signals[0]]+'</b>'+say(' and pair 2 sent ',' e a dupla 2 enviou ')+
        '<b>'+letters[signals[1]]+'</b>. '+say('Your code sends ','Sua tradução envia ')+
        '<b>'+letters[maps[pick][signals[0]]]+'</b>.';
    }
    $('solutionPanel').innerHTML='<h2 tabindex="-1" class="result-title" id="solveTitle">'+ic(optimal&&!tied?'check':'pulse')+title+'</h2>'+
      '<div class="verdict"><span>'+label+(auto&&!tied?' · '+bestCodes[0]:'')+'</span><span>'+match+'</span></div>'+
      '<div class="score-table"><div class="score-line score-head"><span>'+say('Success rate','Acerto')+'</span><span>'+say('Before','Antes')+'</span><span>'+say('After','Depois')+'</span></div>'+
      row(img(config.hidden)+names()[config.hidden],direct.mean,result.mean)+
      row(say('All crystals','Global'),direct.global,result.global)+'</div>'+
      '<p class="explanation">'+note+'</p>'+
      '<button class="detail-link" id="breakdown">'+ic('pulse')+say('See all probabilities','Ver todas as probabilidades')+'</button>'+
      '<div class="solve-actions"><button class="primary" id="retry">'+ic('undo')+say('Try again','Tentar de novo')+'</button><button class="outline" id="secondAction">'+
      (auto?ic('shuffle')+say('New puzzle','Novo desafio'):ic('wand')+say('Auto-fit','Automática'))+'</button></div>';
    $('retry').onclick=()=>{
      $('labAnnouncement').textContent='';
      answer=null;example=null;selected=config.hidden;choicesPanel();evidence();
      $('pick'+pick).focus({preventScroll:true});
      if($('clueGrid').getBoundingClientRect().top<0)$('clueGrid').scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
    };
    $('secondAction').onclick=()=>{if(auto){reroll();$('labView').scrollIntoView({block:'start'})}else submit(true)};
    $('breakdown').onclick=breakdown;
    $('labAnnouncement').textContent=title+'. '+names()[config.hidden]+' '+pct(result.mean)+'. '+say('Overall ','Global ')+pct(result.global);
  }
  function breakdown(){
    const columns=(cells)=>'<tr>'+cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
    const probs=answer.result;
    const list=(headers,rows)=>'<table class="probTable"><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(columns).join('')+'</tbody></table>';
    const compare=list([say('Crystal','Cristal'),say('Before','Antes'),say('After','Depois')],names().map((n,i)=>[n,pct(direct.byGoal[i]),pct(probs.byGoal[i])]));
    const ties=list([say('Best fits','Melhores'),names()[config.hidden],say('Overall','Global')],best.choices.map(({map})=>{
      const r=score(fixed(map));return [notation(map),pct(r.mean),pct(r.global)];
    }));
    const receive=list([say('Received','Recebido'),...names()],b.listen.map((row,i)=>[letters[i],...row.map(pct)]));
    show(say('Expected success','Probabilidades de acerto'),
      '<p>'+say('Before uses the new listener with no translation. After uses your selected translation. Each crystal counts equally in the overall rate.','Antes considera o novo ouvinte sem tradução. Depois usa a tradução selecionada. Cada cristal tem o mesmo peso na taxa global.')+'</p>'+compare+
      '<h3>'+say('Automatic fit','Ajuste automático')+'</h3><p>'+say('Each leading code receives a weight of ','Cada código com a maior pontuação recebe peso de ')+pct(best.choices[0].weight)+'.</p>'+ties+
      '<h3>'+say('Listener 2’s choices','Escolhas do ouvinte 2')+'</h3>'+receive+
      '<p>'+say('These probabilities come from the two trained policies. A replay is a single draw and can disagree with the most likely outcome.','As probabilidades vêm das estratégias dos agentes. Cada exemplo é um sorteio e pode divergir do resultado mais provável.')+'</p>');
  }
  function settings(){
    $('labSettings').innerHTML=
      '<div><span>'+say('Scenario','Cenário')+'</span><div id="scenarios" class="options"></div></div>'+
      '<div><span>'+getCopy().stage+'</span><div id="labStage" class="options"></div></div>'+
      '<div class="lab-noise"><label for="labNoise">'+getCopy().noise+'</label><output for="labNoise" id="labNoiseLabel"></output><input id="labNoise" type="range" min="0" max="100" step="1"></div>';
    function group(id,labels,active,action){
      const root=$(id);
      root.setAttribute('role','group');root.setAttribute('aria-label',root.previousElementSibling.textContent);
      labels.forEach((label,i)=>{
        const button=document.createElement('button');button.textContent=label;
        button.setAttribute('aria-pressed',active===i);button.onclick=()=>{
          if(active===i&&!(id==='scenarios'&&i===2))return;
          action(i);$(id).children[i].focus({preventScroll:true});
          if($('labMain').getBoundingClientRect().top<0)$('labMain').scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
        };root.append(button);
      });
    }
    group('scenarios',pt()?['Clássico','Colisão','Aleatório']:['Classic','Collision','Random'],scenario,selectScenario);
    group('labStage',getCopy().stages,stage,i=>{stage=i;prepare();render()});
    const slider=$('labNoise');
    const position=()=>{
      const str=Math.round(noise*100)+'%';
      $('labNoiseLabel').textContent=str;slider.style.setProperty('--level',str);
    };
    slider.value=Math.round(noise*100);position();
    slider.oninput=()=>{
      noise=Number(slider.value)/100;position();
      direct=score(fixed(maps[0]));
      if(answer){answer.result=score(answer.choices);resultPanel();playExample()}
      evidence();
    };
    $('labNote').innerHTML='<span>'+say('Training seeds ','Sementes de treino ')+config.seeds.join(' / ')+
      ' · '+say('Clue seed ','Semente das pistas ')+config.seed+' · '+[0,500,EPISODES][stage]+say(' episodes',' episódios')+
      '</span><button id="resetLab">'+ic('undo')+say('Reset lab','Restaurar laboratório')+'</button>';
    $('resetLab').onclick=()=>{selectScenario(0);$('labView').scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'})};
  }
  function render(){
    gameHeader();if(k!==3)return;
    evidence();settings();
    if(answer)resultPanel();else choicesPanel();
  }
  function explain(){
    const intro=pt()?
      '<p>Duas duplas treinaram separadamente. Agora o emissor 1 precisa se comunicar com o ouvinte 2. O percentual sem tradução é a chance de acerto nos três cristais depois dessa troca.</p>'+
      '<h3>Como ler as pistas</h3><p>Cada linha mostra o que os dois emissores enviaram ao ver o mesmo cristal. As letras identificam os sinais. As posições de um código correspondem a A, B e C da primeira dupla. Por exemplo, <b>CAB</b> troca A por C, B por A e C por B. Use cada letra uma vez.</p>'+
      '<h3>Teste e ajuste automático</h3><p>Escolha um código e teste no cristal que ficou fora das pistas. O modo automático compara as seis traduções e conta os pares de sinais que cada uma respeita. Se houver empate, a média dá o mesmo peso às vencedoras. A cena sorteia uma delas para ilustrar a rodada.</p>'+
      '<p>O cenário Colisão mostra como dois cristais podem compartilhar um sinal. A tradução pode falhar mesmo com as melhores pistas. Trocar a etapa refaz as pistas. O ruído é aplicado depois da tradução, só durante o teste.</p>'+
      '<h3>O resultado se repete?</h3><p>Com 1.000 comparações de duplas independentes, a taxa média no cristal reservado passou de <b>33,4% para 93,9%</b> com duas pistas. Usamos três sinais, 2.400 episódios e canal sem ruído. Esse cristal apareceu no treino das duplas, mas ficou fora da calibração do tradutor.</p>'+
      '<p>Esse teste usa um código de três símbolos e acesso às mensagens de ambos os emissores. O resultado não mede compreensão de linguagem natural.</p>':
      '<p>Two pairs trained separately. Speaker 1 must now communicate with listener 2. The untranslated rate is their chance of matching a target after the swap, averaged over all three crystals.</p>'+
      '<h3>Reading the clues</h3><p>Each row shows what both speakers sent for the same crystal. The letters name the signals. The positions in your translation correspond to A, B and C from the first pair. For instance, <b>CAB</b> turns A into C, B into A and C into B. Use each letter once.</p>'+
      '<h3>Testing and automatic fitting</h3><p>Pick a code to test on the crystal held out of the clues. Auto-fit checks all six translations and counts the clues each one satisfies. Ties get equal weight in the results. The animation draws one of those codes for each example.</p>'+
      '<p>In Collision, two crystals share a signal. Even the best fit can fail. Changing the training stage generates fresh clues. Noise affects only the test, after translation.</p>'+
      '<h3>Does the result generalize?</h3><p>Across 1,000 independent comparisons, two clues raised mean success on the held-out crystal from <b>33.4% to 93.9%</b>. Each pair trained for 2,400 episodes using three signals and no noise. The held-out crystal was part of training and excluded only from translator calibration.</p>'+
      '<p>This test uses a three-symbol code and requires examples from both speakers. It does not measure natural language understanding.</p>';
    show(say('How to translate','Como traduzir'),intro);
  }
  async function source(){
    const code=pt()?'O tradutor recebe apenas os pares de sinais. Para executar o código localmente, salve os dois módulos na mesma pasta.':'The translator takes only the paired signals. Save both modules in the same folder to run the code locally.';
    show(say('Translation source','Código do tradutor'),'<p>'+code+'</p><div class="codeLinks"><a class="primary" download="translation.mjs" href="./translation.mjs">translation.mjs</a><a class="outline" download="model.mjs" href="./model.mjs">model.mjs</a></div><pre id="translationSource" tabindex="0"></pre>');
    try{
      const res=await fetch('./translation.mjs');
      if(!res.ok)throw new Error();
      const data=await res.text();
      if($('translationSource'))$('translationSource').textContent=data;
    }catch{if($('translationSource'))$('translationSource').remove()}
  }
  return {enter,render,frame,source,explain};
}
