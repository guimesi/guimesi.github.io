import {createStudyWorld} from './world.mjs';
import {results} from './results.mjs';
import {EPISODES,STRIDE,success} from './model.mjs';

const $=id=>document.getElementById(id);
const mostLikely=row=>row.indexOf(Math.max(...row));

export function mountStudy({pt,show,gemIcons,icon,reduced,history,names}){
  const ui=(en,br)=>pt()?br:en;
  const count=n=>n.toLocaleString(pt()?'pt-BR':'en-US');
  const fmt=v=>(v*100).toFixed(1).replace('.',ui('.',','));
  const pct=v=>fmt(v)+'%';
  const ic=key=>'<i>'+icon(key)+'</i>';
  const image=id=>'<img src="'+gemIcons[id]+'" alt="">';
  const link=(mode,text,key,style='outline',preset='')=>'<a class="'+style+'" data-route href="?mode='+mode+'&amp;lang='+ui('en','pt')+(preset?'&amp;case='+preset:'')+'">'+ic(key)+text+'</a>';
  const pack=()=>'<a class="primary" href="https://github.com/guimesi/babel/archive/refs/heads/main.zip" download>'+ic('archive')+ui('Download experiment','Baixar experimento')+'</a>';
  const csv=()=>'<a class="outline" href="https://github.com/guimesi/babel/raw/d9c4bddaeb06fa696b82f74a2985bbbb444f52f2/results/replication.csv" download>'+ic('table')+ui('Replication CSV','CSV da replicação')+'</a>';
  const meter=(key,text)=>'<div class="study-tag">'+ic(key)+text+'</div>';
  const options=(id,title,items)=>'<div class="options" id="'+id+'" role="group" aria-label="'+title+'">'+items.map(name=>'<button>'+name+'</button>').join('')+'</div>';
  const connect=(id,index,change)=>{
    const buttons=[...$(id).children];
    const select=i=>buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
    buttons.forEach((b,i)=>b.onclick=()=>{select(i);change(i)});
    select(index);
  };
  let cohort=0,scope=0,episode=EPISODES,agent=0,paused=reduced,elapsed=930,draw;
  const [pairA,pairB]=history;
  const message=mostLikely(pairA.at(-1).speak[0]);
  const received=mostLikely(pairB.at(-1).listen[message]);
  const signal='ABC'[message];

  function frame(delta){
    if(paused||!draw||window.scrollY>850)return;
    elapsed+=delta;draw(elapsed,0,message,received);
  }
  function motionButton(){
    const el=$('artMotion');
    el.innerHTML=ic(paused?'play':'pause');
    el.title=paused?ui('Animate the scene','Animar a cena'):ui('Pause the scene','Pausar a cena');
    el.setAttribute('aria-label',el.title);
  }
  function render(){
    const {distinct_symbols:separate,collision}=results.replication.diagnostics;
    const tell=pt()?
      'Um robô envia o sinal '+signal+' para indicar o rubi. O outro entende que é o âmbar. Os dois aprenderam a jogar com parceiros diferentes.':
      'One robot sends signal '+signal+' for ruby. The other reads it as amber. Each learned to play with a different partner.';
    const hypothesis=pt()?
      'Cada pista mostra os sinais que as duas duplas usam para o mesmo cristal. A hipótese era que, com duas pistas, o tradutor conseguiria deduzir o sinal do terceiro cristal sem treinar os agentes de novo.':
      'Each clue shows what both pairs send for the same crystal. I tested whether two clues would let a translator infer the signal for the third crystal without retraining the agents.';
    const mechanics=pt()?
      'Só o emissor vê o cristal. Ele escolhe um sinal entre A, B e C. O ouvinte recebe esse sinal e escolhe um dos três cristais. Se acertar, ambos ganham um ponto. Se errar, ficam com zero.':
      'Only the speaker sees the crystal. It chooses A, B or C. The listener sees the signal and chooses one of three crystals. Both earn one point for a match and zero for a miss.';
    const method=pt()?
      'Cada agente guarda uma tabela de probabilidades. A cada rodada, o algoritmo <b>REINFORCE</b> usa a recompensa para ajustar as chances das escolhas que os dois acabaram de fazer.':
      'Each agent keeps a table of probabilities. After each round, <b>REINFORCE</b> uses their shared reward to update the odds of the choices they just made.';
    const fail=pt()?
      'Às vezes um emissor prefere o mesmo sinal para dois cristais. Quando isso acontece, mesmo uma boa tradução pode deixar o ouvinte em dúvida.':
      'Sometimes a speaker favors the same signal for two crystals. When that happens, even the best translation can leave the listener guessing.';
    const collisionRow=(key,group)=>'<div class="collision-line"><div><strong>'+key+'</strong><span>'+group.n+ui(' comparisons',' comparações')+'</span></div><b>'+pct(group.held_2)+'</b></div>';
    $('projectView').innerHTML=`
      <div class="study-hero">
        <div class="art-wrap" aria-hidden="true"><canvas id="studyArt"></canvas></div>
        <div class="hero-writing">
          ${meter('wave',ui('Multi-agent reinforcement learning','Aprendizado por reforço multiagente'))}
          <h1 id="projectHeading">${ui('One signal,','Um sinal,')}<br><em>${ui('two meanings.','dois sentidos.')}</em></h1>
          <p>${tell}</p>
          <div class="study-actions">
            ${link('simulation',ui('Run simulation','Abrir simulação'),'play','primary')}
            ${link('lab','Translation Lab','flask')}
          </div>
        </div>
        <button class="square" id="artMotion"></button>
      </div>
      <section class="study-part results-part" aria-labelledby="studyQuestion">
        <div class="study-copy">
          ${meter('flask',ui('Hypothesis','Hipótese'))}
          <h2 id="studyQuestion">${ui('Are two clues enough?','Duas pistas bastam?')}</h2>
          <p id="studyIntro"></p>
          <p>${hypothesis}</p>
          <button class="study-text" id="designLink">${ic('book')}${ui('Read the study design','Ver desenho do experimento')}</button>
        </div>
        <figure class="results-chart panel">
          <div class="chart-header">
            <h3>${ui('Mean accuracy','Acerto médio')}</h3>
            ${options('studySample',ui('Sample','Amostra'),[ui('Replication','Replicação'),ui('Pilot','Piloto')])}
          </div>
          <div class="chart-scope">
            ${options('studyScope',ui('Test targets','Cristais de teste'),[ui('Outside the clues','Fora das pistas'),ui('All crystals','Todos os cristais')])}
          </div>
          <div id="studyData" aria-live="polite" aria-atomic="true"></div>
          <figcaption id="studyCaption"></figcaption>
        </figure>
      </section>
      <section class="study-part process-part" aria-labelledby="processTitle">
        <div class="study-copy">
          ${meter('sliders',ui('Architecture','Arquitetura'))}
          <h2 id="processTitle">${ui('How a code takes shape','Como nasce o código')}</h2>
          <p>${mechanics}</p><p>${method}</p>
          <p>${ui('Move the slider back to the first episode. Watch a preference emerge in each row as training progresses.','Volte ao início do treino e avance aos poucos. Veja quando cada linha da tabela começa a mostrar uma preferência.')}</p>
        </div>
        <div class="policy-widget panel">
          <div class="chart-header">
            <h3>${ui('Learned probabilities','Probabilidades')}</h3>
            ${options('whichPolicy',ui('Agent','Agente'),[ui('Speaker','Emissor'),ui('Listener','Ouvinte')])}
          </div>
          <div id="policyGrid"></div>
          <div class="policy-control"><label for="episodeRange">${ui('Episode','Episódio')}</label><output id="episodeNum" for="episodeRange"></output></div>
          <input type="range" min="0" max="${EPISODES}" step="${STRIDE}" value="${episode}" id="episodeRange">
          <div class="episode-labels"><span>0</span><span>${count(EPISODES)}</span></div>
          <div class="policy-total"><span>${ui('Pair accuracy · seed 1','Acerto da dupla · semente 1')}</span><strong id="policyRate"></strong></div>
        </div>
      </section>
      <section class="study-part failure-part" aria-labelledby="failureTitle">
        <div class="study-copy">
          ${meter('pulse',ui('Exploratory analysis','Análise exploratória'))}
          <h2 id="failureTitle">${ui('When two crystals share a signal','Quando o sinal se repete')}</h2>
          <p>${fail}</p>
          <p>${ui('This happened in '+collision.n+' of the 1,000 comparisons. On those runs, translating with two clues left accuracy near chance on the third crystal.','Isso aconteceu em '+collision.n+' das 1.000 comparações. Nesses casos, mesmo com duas pistas, o acerto no terceiro cristal ficou perto do acaso.')}</p>
          ${link('lab',ui('Try the collision case','Testar a colisão'),'flask','outline','collision')}
        </div>
        <div class="collision-comparison">
          <h3>${ui('Accuracy on the third crystal','Acerto no terceiro cristal')}</h3>
          ${collisionRow(ui('Distinct signals','Sinais distintos'),separate)}
          ${collisionRow(ui('Signal collision','Colisão de sinais'),collision)}
          <p>${ui('The replication includes both groups. A collision means at least one speaker favors the same signal for two or more crystals.','A replicação inclui os dois grupos. Há colisão se pelo menos um emissor prefere o mesmo sinal para dois ou mais cristais.')}</p>
        </div>
      </section>
      <section class="study-end" aria-labelledby="reproduceTitle">
        <div class="study-copy">
          ${meter('code',ui('Code and data','Código e dados'))}
          <h2 id="reproduceTitle">${ui('Reproduce the experiment','Reproduza o experimento')}</h2>
          <p>${ui('Run the study offline with Python 3.10 or later. The package includes the protocol, code, tests and all 1,100 comparisons.','Rode o estudo offline com Python 3.10 ou superior. O pacote inclui protocolo, código, testes e as 1.100 comparações.')}</p>
          <div class="study-actions">${pack()}${csv()}</div>
        </div>
        <div class="command-block">
          <div>${ic('code')}<span>${ui('Inside the extracted folder','Na pasta descompactada')}</span></div>
          <pre tabindex="0">python -m unittest -v
python experiment.py --out reproduction
python diagnose.py reproduction</pre>
        </div>
      </section>`;
    draw=createStudyWorld($('studyArt'));
    draw(elapsed,0,message,received);
    motionButton();
    $('artMotion').onclick=()=>{paused=!paused;motionButton()};
    $('designLink').onclick=about;
    connect('studySample',cohort,i=>{cohort=i;chart()});
    connect('studyScope',scope,i=>{scope=i;chart()});
    connect('whichPolicy',agent,i=>{agent=i;policy()});
    $('episodeRange').oninput=e=>{episode=+e.target.value;policy()};
    chart();policy();
  }

  function chart(){
    const data=cohort?results.pilot:results.replication;
    const m=data.metrics, labels=pt()?['Sem tradução','Uma pista','Duas pistas','Três pistas']:['No translation','One clue','Two clues','Three clues'];
    const sample=cohort?ui('In the pilot','No piloto'):ui('In the replication','Na replicação');
    $('studyIntro').innerHTML=sample+(pt()?
      ', o acerto médio foi de <b>'+pct(m.self_a.mean)+'</b> com o parceiro original. Ao trocar o ouvinte por um de outra dupla, o acerto caiu para <b>'+pct(m.direct.mean)+'</b>, perto do acaso.':
      ', the original pairs averaged <b>'+pct(m.self_a.mean)+'</b> accuracy. Swapping in a listener from another pair brought accuracy down to <b>'+pct(m.direct.mean)+'</b>, close to chance.');
    const keys=scope?['direct','all_1','all_2','all_3']:['direct','held_1','held_2'];
    const bars=keys.map((key,index)=>{
      const mean=m[key].mean;
      return '<div class="study-bar"><span>'+labels[index]+'</span><div class="rail" aria-hidden="true"><div style="width:'+mean*100+'%"></div></div><b>'+pct(mean)+'</b></div>';
    }).join('');
    const unit=ui(' pp',' p.p.');
    const gain=scope?m.h3:m.h2;
    const ci=gain.ci95.map(fmt).join('–');
    const label=scope?ui('Second clue vs. one clue','Duas pistas vs. uma'):ui('Two clues vs. no translation','Duas pistas vs. sem tradução');
    const cap=scope?ui('Each rate averages all three crystals, including the ones used as clues.','A média inclui os três cristais, inclusive os usados como pistas.'):
      ui('The test excludes the crystals shown to the translator. Both pairs saw all three in training.','O teste exclui os cristais usados como pistas. As duplas viram os três durante o treino.');
    $('studyData').innerHTML='<div class="study-bars">'+bars+'</div><div class="study-gain"><strong>+'+fmt(gain.mean)+unit+'</strong><div>'+label+'<span>'+ui('95% CI ','IC de 95% ')+ci+unit+'</span></div></div>';
    $('studyCaption').textContent=count(data.n)+ui(' comparisons. ',' comparações. ')+cap;
  }

  function policy(){
    const {speak,listen}=pairA[episode/STRIDE];
    const crystals=names().map((n,i)=>image(i)+n);
    const symbols=['A','B','C'];
    const [rows,cols,grid]=agent?[symbols,crystals,listen]:[crystals,symbols,speak];
    const caption=agent?ui('Probability of choosing each crystal given a signal','Chance de escolher cada cristal ao receber um sinal'):ui('Probability of sending each signal given a crystal','Chance de enviar cada sinal ao ver um cristal');
    $('policyGrid').innerHTML='<table><caption>'+caption+'</caption><thead><tr><th scope="col">'+(agent?ui('Signal','Sinal'):ui('Crystal','Cristal'))+'</th>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map((label,r)=>'<tr><th scope="row">'+label+'</th>'+grid[r].map(n=>'<td style="--shade:'+(0.075+n*.43)+'">'+pct(n)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    $('policyRate').textContent=pct(success(speak,listen));
    $('episodeNum').textContent=count(episode);
    $('episodeRange').style.setProperty('--level',episode/EPISODES*100+'%');
  }

  function about(){
    const data=results.replication.metrics;
    const text=pt()?[
      ['Treino independente','Cada comparação começa com duas duplas. Cada agente aprende uma tabela 3 × 3 com probabilidades calculadas por softmax. Os valores antes da softmax começam em zero. O treino usa REINFORCE, taxa de aprendizado de 0,16, recompensa de 0 ou 1 e referência de 1/3. São 2.400 episódios sem ruído por dupla, com três alvos equiprováveis.'],
      ['Troca de ouvinte','Depois do treino, as tabelas ficam fixas. O emissor da primeira dupla passa a enviar sinais para o ouvinte da segunda. O exemplo da capa usa as escolhas mais prováveis das sementes 1 e 3. A tabela interativa mostra a dupla da semente 1.'],
      ['Tradução com duas pistas','Para cada um de dois cristais, coletamos um sinal de cada emissor. O tradutor recebe só esses dois pares de sinais e testa as seis permutações das letras. Vence a que atende a mais pistas. Em caso de empate, cada vencedora recebe o mesmo peso.'],
      ['Teste no terceiro cristal','Medimos o acerto esperado com novas emissões. Para cada comparação, calculamos a média sobre as três escolhas do cristal de teste e todas as pistas possíveis, ponderadas por sua probabilidade. A referência é a média sem tradução. A métrica global usa os três cristais. O ganho global da segunda pista foi de '+fmt(data.h3.mean)+' pontos percentuais.'],
      ['Amostras e incerteza','O piloto reuniu 100 comparações. A replicação usou 1.000 novas comparações, com sementes de 1.001 a 2.000 e de 2.001 a 3.000, na mesma ordem. Cada intervalo de confiança usa os percentis de 10.000 reamostragens bootstrap de comparações inteiras. O ganho principal usa a diferença dentro de cada comparação. O protocolo é local, sem pré-registro externo.'],
      ['O que isso permite concluir','O resultado mede coordenação em um jogo com três símbolos. A tradução depende de exemplos dos dois emissores para os mesmos alvos. O estudo não avalia compreensão de linguagem natural nem testa cristais inéditos para os agentes.']
    ]:[
      ['Independent training','Each comparison starts with two pairs. Each agent learns a 3 × 3 table of softmax probabilities, starting with zero logits. Training uses REINFORCE with a learning rate of 0.16, a shared 0 or 1 reward and a 1/3 baseline. Each pair trains for 2,400 episodes with three equally likely targets and a clean channel.'],
      ['Swapping listeners','After training, both policies stay fixed. The first speaker sends messages to the second listener. The cover shows the most likely choices for seeds 1 and 3. The interactive table uses seed 1.'],
      ['Two-clue translation','Each of two crystals gives one signal from each speaker. The translator sees only the two pairs of signals and tests all six letter permutations. It keeps the codes matching the most clues, giving tied codes equal weight.'],
      ['Testing on the third crystal','We evaluate fresh messages. Within each comparison we average across all three choices of held-out crystal and all possible clues, weighted by their probability. The baseline is direct communication. Overall accuracy includes all three crystals. The second clue raised overall accuracy by '+fmt(data.h3.mean)+' percentage points.'],
      ['Samples and uncertainty','The pilot included 100 comparisons. Replication used 1,000 new comparisons pairing seeds 1,001 through 2,000 with 2,001 through 3,000 in order. Each 95% interval uses the percentiles of 10,000 bootstrap resamples of whole comparisons. The main gain uses within-comparison differences. The protocol was documented locally without external preregistration.'],
      ['Scope','This study measures coordination in a three-symbol game. Translation relies on messages from both speakers for shared targets. The task tests neither natural language understanding nor targets that are new to the agents.']
    ];
    show(ui('Study design','Desenho do experimento'),text.map(([h,p])=>'<h3>'+h+'</h3><p>'+p+'</p>').join(''));
  }
  function source(){
    show(ui('Project source','Código do projeto'),'<p>'+ui('The simulation and the translator run locally in JavaScript. The archive also contains the independent Python implementation and the complete results.','A simulação e o tradutor rodam localmente em JavaScript. O pacote inclui também a implementação independente em Python e os resultados completos.')+'</p><div class="study-actions">'+pack()+csv()+'</div><h3>'+ui('Browser modules','Módulos da demo')+'</h3><div class="study-actions"><a class="outline" href="./model.mjs" download>model.mjs</a><a class="outline" href="./translation.mjs" download>translation.mjs</a></div>');
  }
  return {frame,render,source,about};
}