import d from './data.mjs';
const $=id=>document.getElementById(id);
const ui=new URL(location.href),en=ui.searchParams.get('lang')==='en',t=(a,b)=>en?b:a;
const fmt=(x,n=4)=>x.toLocaleString(en?'en-US':'pt-BR',{minimumFractionDigits:n,maximumFractionDigits:n}),count=x=>fmt(x,0);
const titles=t(['Transferência','Metadados','Mascaramento','Sobreposição','Explicabilidade'],['Transfer','Metadata','Masking','Overlap','Explainability']);
const keys=['transfer','metadata','masking','overlap','explanations'];
const repos='https://github.com/guimesi/fake-news-ptbr-generalization/blob/'+d.hash+'/outputs/freeze/banca_2026-09/';
const methods=['LIME','Integrated Gradients','Attention Rollout'],pairs=[[0,1],[0,2],[1,2]];
let page=0,model=2,pair=0,scope=0,feature=1;
function initial(key,defaultValue,max){
 const v=ui.searchParams.get(key);if(!v||!/^\d+$/.test(v)||Number(v)>max)return defaultValue;
 return Number(v);
}
model=initial('model',2,2);scope=initial('scope',0,1);pair=initial('pair',0,2);feature=initial('feature',1,2);
document.documentElement.lang=en?'en':'pt-BR';
$('back').href=(en?'../../en.html':'../../')+'#research';
$('back').querySelector('span').textContent=t('Voltar ao portfólio','Back to portfolio');
$('intro').innerHTML='<div class="eyebrow">'+t('Pesquisa de mestrado · NLP','Master’s research · NLP')+'</div><h1>Shortcut Hunter<span>.</span></h1><p>'+t('O que um modelo aprende ao detectar notícias falsas? Explore cinco experimentos com notícias em português brasileiro.','What does a model learn when it detects fake news? Explore five experiments on Brazilian Portuguese news.')+'</p>';
const nav=document.querySelector('nav');
nav.setAttribute('aria-label',t('Experimentos','Experiments'));
nav.innerHTML=titles.map((title,i)=>'<a href="#'+keys[i]+'"><span>0'+(i+1)+'</span>'+title+'</a>').join('');
const controls=(key,label,items,selected)=>'<div class="control"><label for="'+key+'">'+label+'</label><select id="'+key+'">'+items.map((v,i)=>'<option value="'+i+'" '+(i===selected?'selected':'')+'>'+v+'</option>').join('')+'</select></div>';
const models=()=>controls('model',t('Classificador','Classifier'),d.models,model);
const f1=t('O F1 macro é a média do F1 das duas classes. Cada classe tem o mesmo peso. Quanto mais perto de 1, melhor.','Macro F1 averages the F1 scores of the two classes, giving each equal weight. Higher is better, up to 1.');
function bars(labels,data,selected,format=fmt){
 return '<div class="bars">'+labels.map((label,i)=>'<div class="bar '+(i===selected?'chosen':'')+'"><div><span>'+label+'</span><strong>'+format(data[i])+'</strong></div><div class="track"><i style="width:'+100*data[i]+'%"></i></div></div>').join('')+'</div>';
}
function slope(){
 const [a,b]=d.transfer[model],ya=44+(1-a)*412,yb=44+(1-b)*412;
 const ds=d.transfer.map(([i,j],k)=>k===model?'':'<path d="M55 '+(44+(1-i)*412)+' L426 '+(44+(1-j)*412)+'" stroke="#667978" stroke-width="2" stroke-dasharray="5 7" fill="none"/>').join('');
 return '<div class="axis"><span>FakeRecogna 2.0</span><span>Fake.br</span></div><svg class="slope" viewBox="0 0 480 256" role="img" aria-label="FakeRecogna 2.0 '+fmt(a)+' → Fake.br '+fmt(b)+'"><defs><linearGradient id="tone"><stop stop-color="#70ebcd"/><stop offset="1" stop-color="#ffc283"/></linearGradient></defs>'+
 [1,.9,.8,.7,.6].map(x=>'<line x1="39" x2="442" y1="'+(44+(1-x)*412)+'" y2="'+(44+(1-x)*412)+'" stroke="#3c4b50" stroke-dasharray="2 5"/><text x="0" y="'+(48+(1-x)*412)+'" font-size="13" fill="#a3b7b5">'+fmt(x,1)+'</text>').join('')+
 ds+'<path stroke="url(#tone)" stroke-width="4" d="M55 '+ya+' L426 '+yb+'"/>'+
 [[55,ya,a,'#70ebcd'],[426,yb,b,'#ffc283']].map(([x,y,v,c],i)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+c+'" stroke="#111a1b" stroke-width="3"/><text x="'+(i?475:44)+'" y="'+(y+(i?40:-20))+'" text-anchor="'+(i?'end':'start')+'" font-size="28" fill="'+c+'">'+fmt(v)+'</text>').join('')+
 '</svg><div class="legend">'+t('As linhas tracejadas mostram os outros dois modelos. Eixo de 0,6 a 1.','Dashed lines show the other two models. Axis ranges from 0.6 to 1.')+'</div>';
}
function make(question,sub,filters,metric,graphic,headline,insight,limit,refs,note=f1){
 $('view').innerHTML='<div class="spread"><div class="copy"><h2>'+question+'</h2><p>'+sub+'</p><div class="filters">'+filters+'</div></div>'+
 '<div class="figure"><div class="cap"><span>'+metric+'</span><span>0'+(page+1)+' / 05</span></div>'+graphic+'</div>'+
 '<div class="reading"><h3>'+headline+'</h3><p>'+insight+'</p><p class="limit">'+limit+'</p></div></div>'+
 '<div class="footnote">'+note+'</div><details><summary>'+t('Método e dados de origem','Method and source data')+'</summary><p>'+
 t('Os gráficos usam resultados salvos da minha dissertação na FEI. O artigo do ENIAC 2026 apresenta parte da pesquisa. Esta página compara medições, sem retreinar os modelos. Cada link abre uma tabela na versão exata do repositório usada aqui.','Charts use results archived for my FEI dissertation. The ENIAC 2026 paper covers part of that research. This page compares recorded measurements without retraining models. Each link opens a table at the exact repository revision used here.')+'</p>'+
 refs.map(i=>'<a href="'+repos+d.files[i]+'.csv" target="_blank" rel="noopener">'+d.files[i]+'.csv ↗</a>').join('')+'</details>';
}
function render(){
 document.querySelectorAll('.langs a').forEach(a=>{
  const u=new URL(a.href);
  for (const [k,v] of Object.entries({model,scope,pair,feature})) u.searchParams.set(k,v);
  a.href=u.href;
 });
 const metric=t('F1 macro','Macro F1');
 if(page===0){
  const [a,b]=d.transfer[model];
  make(t('O que acontece quando muda a fonte das notícias?','What happens when the news source changes?'),
  t('O treino usa o FakeRecogna 2.0. Compare o desempenho em 10.471 notícias de teste da mesma base e em 7.200 notícias do Fake.br, sem reajustar o modelo.','Training uses FakeRecogna 2.0. Compare 10,471 test articles from that dataset with 7,200 articles from Fake.br, without refitting the model.'),
  models(),metric+' · '+d.models[model],slope(),t('Queda de ','A drop of ')+fmt(100*(a-b),2)+' '+t('p.p.','percentage points'),
  t('No teste de origem, o BERTimbau supera a regressão logística. No Fake.br, a ordem se inverte. Selecione outro classificador para comparar.','BERTimbau beats logistic regression on the original test set. On Fake.br, the ranking reverses. Select another classifier to compare.'),
  t('A troca de base muda várias características ao mesmo tempo. A queda por si só não identifica qual delas afetou a previsão.','Changing datasets changes several properties at once. The drop alone cannot identify which property affected predictions.'),[0,1,4]);
 }else if(page===1){
  const names=t(['Ano e indicador de data ausente','Categoria','Categoria e ano'],['Year and missing date flag','Category','Category and year']);
  make(t('É preciso ler o texto para acertar?','Does a model need to read the news?'),
   t('Uma regressão logística recebe apenas os metadados escolhidos. Compare seu resultado ao de três redes neurais combinadas que recebem o texto das mesmas 10.471 notícias de teste.','A logistic regression uses only the selected metadata. Compare its score with a three-network ensemble that reads the same 10,471 test articles.'),
   controls('feature',t('Metadados disponíveis','Available metadata'),names,feature),metric+' · FakeRecogna 2.0',
   bars([names[feature],t('Texto · CNN + LSTM + ConvLSTM','Text · CNN + LSTM + ConvLSTM')],[d.meta[feature],d.meta[3]],0),
   t('Diferença de ','A gap of ')+fmt(d.meta[3]-d.meta[feature]),
   feature===0?t('Com o ano e a indicação de data ausente, a regressão fica bem atrás do modelo de texto. Experimente selecionar apenas a categoria.','Year and a missing-date flag leave the regression far behind the text model. Try selecting category alone.'):t('Só a categoria já permite quase igualar o resultado do ensemble. Acrescentar o ano não muda o F1 nas quatro casas decimais exibidas.','Category alone nearly matches the ensemble. Adding the year leaves F1 unchanged at four decimal places.'),
   t('Isso revela um atalho disponível na base. O resultado não prova que a rede neural usou essa informação.','This identifies a shortcut available in the dataset. It does not prove the neural network used it.'),[3,2]);
 }else if(page===2){
  const data=d.masking[model];
  make(t('As datas entregam a resposta?','Do dates give away the answer?'),
  t('O experimento mascara referências de tempo, como datas, meses e dias da semana. Compare o modelo original com o mesmo modelo diante do texto mascarado e com um novo treino sem essas pistas.','This experiment masks time references such as dates, months and weekdays. Compare the original model, the same model on masked articles and a new model trained on masked texts.'),
  models(),metric+' · FakeRecogna 2.0',bars(t(['Original','Máscara só no teste','Máscara no treino e no teste'],['Original','Mask at test time','Mask during training and testing']),data,1),
  t('No teste, o F1 cai ','At test time, F1 drops by ')+fmt(data[0]-data[1]),
  t('Com a máscara aplicada só no teste, a maior queda entre os três modelos é de 0,0043 no ensemble CNN + LSTM.','With masking at test time only, the largest drop among these models is 0.0043 for the CNN + LSTM ensemble.'),
  t('O efeito é pequeno neste teste. Outras pistas de época, como nomes de pessoas e eventos, podem permanecer no texto.','The effect is small here. Other time cues, such as names of people and events, may remain in the text.'),[4]);
 }else if(page===3){
  const [all,train,same,clean]=d.overlap;
  make(t('Quantas notícias o modelo já viu?','How many articles has the model seen?'),
  t('O FakeRecogna 2.0 tem duas versões das notícias. O treino usa a versão abstrativa. Compare os textos da versão extrativa com os de treino antes de tratá-los como dados novos.','FakeRecogna 2.0 provides two versions of news stories. Training uses the abstractive version. Compare the extractive version with training data before treating it as unseen.'),
  controls('scope',t('Critério de avaliação','Evaluation view'),t(['Auditar a sobreposição','Avaliar sem treino e validação'],['Audit overlap','Exclude training and validation']),scope)+(scope?models():''),
  scope?metric+' · '+d.models[model]:t('Versão extrativa · ','Extractive version · ')+count(all),
  scope?bars(t(['Teste da versão abstrativa','Extrativa sem originais de treino e validação'],['Abstractive test set','Extractive without training or validation originals']),d.clean[model],1):bars(t(['Original presente no treino','Texto idêntico ao de treino','Original fora do treino e da validação'],['Original present in training','Text identical to training text','Original outside training and validation']),[train/all,same/all,clean/all],1,x=>count(Math.round(all*x))+' · '+fmt(100*x,2)+'%'),
  scope?count(clean)+t(' notícias na avaliação filtrada',' articles in the filtered evaluation'):t('Metade dos textos é idêntica','Half the texts are identical'),
  scope?t('O F1 continua alto mesmo após o filtro. As duas versões compartilham o mesmo processo de coleta.','F1 stays high after filtering. Both versions share the same data collection process.'):t('Uma notícia pode ter o mesmo original e um resumo diferente. Por isso a auditoria separa correspondência de origem e igualdade do texto. As barras podem se sobrepor.','Two summaries can differ while referring to the same article. The audit separates shared originals from exact text matches. Bars may overlap.'),
  t('O risco de vazamento aparece ao usar toda a versão extrativa como teste externo. Isso não implica vazamento na divisão principal.','Leakage is a risk when treating the full extractive version as external test data. This does not imply leakage in the main split.'),[5,6],scope?f1:t('Cada percentual usa como denominador os 52.285 textos da versão extrativa.','Each percentage uses all 52,285 extractive texts as its denominator.'));
 }else{
  const names=pairs.map(([x,y])=>methods[x]+' × '+methods[y]);
  const [lo,mean,hi]=d.stats[pair];
  make(t('Os métodos destacam as mesmas palavras?','Do explanations highlight the same words?'),
   t('Para cada uma das 12 notícias, comparei as listas de até 20 palavras destacadas por dois métodos no BERTimbau. Selecione um par para conferir quanto as explicações variam.','For each of 12 news articles, I compared the lists of up to 20 words highlighted by two methods on BERTimbau. Select a pair to inspect the variation across articles.'),
   controls('pair',t('Métodos','Methods'),names,pair),
   t('Jaccard médio · 12 notícias','Mean Jaccard · 12 articles'),bars(names,d.means,pair),
   t('De ','From ')+fmt(lo)+t(' a ',' to ')+fmt(hi),
   t('Esse foi o intervalo observado para o par selecionado, com média de ','This is the observed range for the selected pair, with a mean of ')+fmt(mean)+'. '+t('O índice de Jaccard divide o número de palavras em comum pelo total de palavras distintas das duas listas.','The Jaccard index divides the number of shared words by the number of distinct words across the two lists.'),
   t('A amostra é pequena. Concordância entre explicações não comprova que as palavras causaram a decisão.','The sample is small. Agreement between methods does not establish that these words caused the decision.'),[7],t('O índice vai de 0, quando as listas não têm palavras em comum, a 1, quando contêm as mesmas palavras, independentemente da ordem.','The index ranges from 0 for disjoint lists to 1 for identical sets of words, regardless of order.'));
 }
}
function route(){
 page=Math.max(0,keys.indexOf(location.hash.slice(1)));
 [...nav.children].forEach((a,i)=>{if(i===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelectorAll('.langs a').forEach(a=>{a.hash=keys[page];if(a.lang===document.documentElement.lang)a.setAttribute('aria-current','true')});
 render();
}
$('view').addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='model')model=+value;
 else if(id==='feature')feature=+value;
 else if(id==='scope')scope=+value;
 else if(id==='pair')pair=+value;
 else return;
 render();$(id).focus({preventScroll:true});
});
window.addEventListener('hashchange',route);route();