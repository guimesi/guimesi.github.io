import {decoder,words,sentences} from './engine.mjs';
import {reference} from './reference.mjs';
const $=id=>document.getElementById(id);
const en=document.documentElement.lang==='en',lang=en?'en':'pt';
const t=(a,b)=>en?b:a;
document.documentElement.lang=t('pt-BR','en');
$(lang).setAttribute('aria-current','page');
$('home').href='../../'+t('pt.html','')+'#lab';
$('source').textContent=t('Código e testes','Code and tests')+' ↗';
const forward=(slug,name)=>{
 $('continue').href='../'+slug+'/'+t('index.html','en.html');
 $('continue').textContent=name+' →';
};
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=(n,d=1)=>n.toLocaleString(lang,{minimumFractionDigits:d,maximumFractionDigits:d});
const bars=(rows,fn,max=1)=>rows.map(([key,value])=>'<div class="line"><div><span>'+esc(key)+'</span><b>'+fn(value)+'</b></div><div class="bar"><i style="width:'+Math.min(100,100*value/max)+'%"></i></div></div>').join('');

forward('inside-the-black-box','Inside the Black Box');
const vocab=words[+en].map(w=>w.replace('_',' '));
$('question').textContent=t('Como um Transformer aprende a completar uma frase? Treine o modelo, troque o sujeito e veja as probabilidades mudarem.','How does a Transformer learn to finish a sentence? Train the model, change the subject and watch the probabilities shift.');
const options=ids=>ids.map(i=>'<option value="'+i+'">'+vocab[i]+'</option>').join('');
$('lab').innerHTML=`<div class="stack"><section class="panel">
<h2>${t('01 / Treinar o modelo','01 / Train the model')}</h2>
<div class="metrics"><div class="metric"><strong id="epoch"></strong><small>${t('Épocas','Epochs')}</small></div>
<div class="metric"><strong id="loss"></strong><small>${t('Perda no treino','Training loss')}</small></div>
<div class="metric"><strong>18</strong><small>${t('Frases','Sentences')}</small></div></div>
<p class="note" id="progress"></p>
<svg id="plot" aria-describedby="progress" preserveAspectRatio="none" viewBox="0 0 500 100" role="img" aria-label="${t('Perda por época','Loss by epoch')}"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".3"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".01"/></linearGradient></defs><path d="M0 5H500 M0 50H500 M0 95H500" stroke="#ffffff22"/><path id="reference" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/><path id="area" fill="url(#fill)"/><path id="curve" fill="none" stroke="var(--accent)" stroke-width="2.5"/></svg>
<div class="buttons"><button id="train" class="primary"></button><button id="advance">+ 10 ${t('épocas','epochs')}</button><button id="reset">${t('Reiniciar','Reset')}</button></div>
<details><summary>${t('Ver o conjunto de treino','View training data')}</summary><p>${t('Cada linha aparece uma ou duas vezes. A cidade depende do sujeito e o verbo varia. A repetição altera a probabilidade aprendida.','Each line occurs once or twice. The city depends on the subject and the verb varies. Repetition changes the learned probability.')}</p><div id="samples"></div></details>
</section><section class="panel"><h2>${t('02 / Mudar o contexto','02 / Change the context')}</h2>
<div id="output">${vocab[0]} <select id="noun" aria-label="${t('Sujeito','Subject')}">${options([1,2,3])}</select> <select id="verb" aria-label="${t('Verbo','Verb')}">${options([4,5])}</select> ${vocab[6]} <b id="city">…</b></div>
<div class="buttons"><button id="draw" class="primary">${t('Gerar token','Sample token')}</button><button id="clear">${t('Limpar','Clear')}</button></div>
<p class="note" id="hint"></p></section></div>
<div class="stack"><section class="panel"><h2>${t('03 / Próximo token','03 / Next token')}</h2>
<div id="distribution"></div>
<label class="row" for="temp">${t('Temperatura','Temperature')} <b id="degree"></b></label>
<input type="range" min="0.2" max="2" step="0.1" value="1" id="temp">
<p class="note">${t('As seis maiores probabilidades entre 14 tokens. Aumente a temperatura para dar mais chances às alternativas.','The six highest probabilities among 14 tokens. Raise the temperature to give alternatives a better chance.')}</p>
<div class="rail"><h2>${t('Atenção na última posição','Last-position attention')}</h2><div id="attention"></div></div>
<details><summary>${t('Dentro do modelo','Inside the model')}</summary><p>${t('Um decodificador causal com 12 dimensões, uma cabeça de atenção e uma rede com ativação tanh aprende todos os pesos no seu navegador. Cada época usa 90 prefixos para prever um token por vez, com entropia cruzada e Adam. A curva mede aprendizado nas próprias frases de treino. O vocabulário é fechado.','A 12-dimensional causal decoder with one attention head and a tanh network learns all weights in your browser. Each epoch uses 90 prefixes to predict one token at a time with cross-entropy and Adam. The curve measures fit to the training sentences. The vocabulary is closed.')}</p></details>
</section></div>`;
const corpus=new Map();
for(const row of sentences){
 const s=row.slice(0,-1).map(i=>vocab[i]).join(' ')+'.';
 corpus.set(s,(corpus.get(s)||0)+1);
}
$('samples').innerHTML=[...corpus].map(([s,n])=>'<p class="note">'+n+'× '+s+'</p>').join('');
let model,history,frame=0,draws=[],prob;
const pct=x=>fmt(x*100)+'%';
function predict(){
 const ids=[0,+$('noun').value,+$('verb').value,6],temp=+$('temp').value;
 $('degree').textContent=fmt(temp);
 const out=model.predict(ids.concat(draws),temp);prob=out.prob;
 $('distribution').innerHTML=bars(prob.map((p,i)=>[vocab[i],p]).sort((a,b)=>b[1]-a[1]).slice(0,6),pct);
 $('attention').innerHTML=bars(out.attention.map((v,i)=>[vocab[ids.concat(draws)[i]],v]),pct);
 $('city').textContent=draws.length?draws.map(i=>vocab[i]).join(' ').replaceAll(' .','.'): '…';
 $('draw').disabled=draws.at(-1)===13||draws.length>=4;
 $('clear').disabled=!draws.length;
 $('hint').textContent=model.steps<20?t('O modelo ainda pode sortear palavras sem sentido. Treine até 40 épocas e compare.','The model may still sample nonsensical words. Train to 40 epochs and compare.'):t('Cada token sorteado entra no contexto do seguinte. A geração para no ponto final ou após quatro tokens.','Each sampled token joins the next context. Generation stops at a period or after four tokens.');
}
const horizon=reference.length-1;
function curve(values,end){
 return values.map((v,i)=>(1+498*i/end)+','+(97-92*v/3)).join(' L');
}
$('reference').setAttribute('d','M'+curve(reference,horizon));
function update(){
 $('epoch').textContent=model.steps;$('loss').textContent=fmt(history.at(-1),3);
 const xy=curve(history,Math.max(horizon,model.steps));
 const preview=model.steps<horizon;
 $('reference').style.display=preview?'':'none';
 const end=preview?horizon:model.steps;
 const label=preview?t('Prévia','Preview'):t('Seu treino','Your run');
 const loss=preview?reference.at(-1):history.at(-1);
 $('progress').textContent=label+' · '+end+t(' épocas',' epochs')+' · '+fmt(history[0],3)+' → '+fmt(loss,3);
 $('curve').setAttribute('d','M'+xy+(model.steps?'':'h3'));
 $('area').setAttribute('d','M1 98L'+xy+'V98Z');
 $('train').textContent=frame?t('Pausar','Pause'):t('Treinar','Train')+' +40';
 $('train').disabled=model.steps>=120;$('advance').disabled=!!frame||model.steps>=120;
 predict();
}
function step(){model.train();history.push(model.loss())}
function stop(){cancelAnimationFrame(frame);frame=0}
function reset(){stop();model=decoder();history=[model.loss()];draws=[];update()}
$('train').onclick=()=>{
 if(frame){stop();update();return}
 draws=[];const target=Math.min(model.steps+40,120);
 function tick(){step();frame=model.steps<target?requestAnimationFrame(tick):0;update()}
 frame=requestAnimationFrame(tick);update();
};
$('reset').onclick=reset;
$('advance').onclick=()=>{draws=[];for(let i=0;i<10&&model.steps<120;i++)step();update()};
$('draw').onclick=()=>{let x=Math.random(),i=0;while(i<prob.length-1&&x>=prob[i])x-=prob[i++];draws.push(i);predict()};
$('noun').onchange=$('verb').onchange=$('clear').onclick=()=>{draws=[];predict()};
$('temp').oninput=predict;
reset();
