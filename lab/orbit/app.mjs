import {prepare,ask,evaluate} from './engine.mjs';
import {gold} from './corpus.mjs';
const $=id=>document.getElementById(id);
let en=new URL(location.href).searchParams.get('lang')==='en';
const t=(a,b)=>en?b:a;
const num=(x,d=2)=>Number(x.toFixed(d)).toLocaleString(en?'en-US':'pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(p,d=1)=>p>0&&p<.0005?t('&lt;0,1%','&lt;0.1%'):num(p*100,d)+'%';
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths={code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16',reset:'M3 11a9 9 0 1 1 1.4 6M3 4v7h7',swap:'M4 7h16l-4-4M20 17H4l4 4',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',close:'M6 6l12 12M18 6 6 18',page:'M4 2h11l5 5v15H4zM14 2v6h6M8 12h8M8 16h6',check:'M4 12l5 5L20 6',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',stack:'M2 6l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',eye:'M2 12Q12-4 22 12Q12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const options=(a,sel)=>a.map((x,i)=>'<option value="'+i+'" '+(sel===i?'selected':'')+'>'+x+'</option>').join('');
function header(tabs,current){
 document.documentElement.lang=en?'en':'pt-BR';
 $('home').href=t('../../#lab','../../en.html#lab');$('home').setAttribute('aria-label',t('Voltar ao portfólio','Back to portfolio'));
 const appName=location.pathname.split('/').filter(Boolean).at(-2);
 $('pt').setAttribute('aria-pressed',!en);$('en').setAttribute('aria-pressed',en);
 $('source').innerHTML=icon('code')+t('Código, dados e testes','Code, data and tests');
 $('menu').innerHTML=tabs.map(([key,name])=>'<a href="#'+key+'" '+(current===key?'aria-current="page"':'')+'>'+name+'</a>').join('')+'<a href="'+$('source').getAttribute('href')+'" download>'+icon('code')+t('Código','Code')+'</a>';
}
function boot(){
 for(const id of ['pt','en'])$(id).onclick=()=>{
  if(en===(id==='en'))return;
  en=id==='en';const u=new URL(location.href);u.searchParams.set('lang',id);history.replaceState(null,'',u);render(true)
 };
 addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
 $('loading').hidden=true;$('app').hidden=false;render();
}

let emb,ctx,example=0,query='',last,config={mode:'hybrid',current:true,k:3};
const modes=['hybrid','bm','dense'];
const modeNames=()=>t(['Híbrida','BM25','Vetorial'],['Hybrid','BM25','Vector']);
const fmtDate=s=>new Date(s+'T12:00:00Z').toLocaleDateString(t('pt-BR','en-GB'),{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});
function setup(){
 $('eyebrow').innerHTML='<i></i>'+t('Missão Selene · Arquivo simulado','Selene mission · Simulated archive');
 $('title').textContent=t('Pergunte ao arquivo lunar','Ask the lunar archive');
 $('search').setAttribute('aria-label',t('Buscar','Search'));$('search').innerHTML=icon('search')+t('Buscar','Search');
 $('query').setAttribute('aria-label',t('Pergunta sobre a missão','Question about the mission'));
 $('query').placeholder=t('Faça uma pergunta sobre a missão','Ask about the mission');
 $('query').value=query;fit();
 $('prompts').innerHTML=[0,1,2,11].map((i,j)=>'<button data-test="'+i+'" aria-pressed="'+(example===i)+'">'+t(['Pouso e duração','Autonomia','Custo da missão','Rover e velocidade'],['Landing & stay','Rover range','Mission cost','Range & speed'])[j]+'</button>').join('');
}
function controls(){
 return '<div class="config"><div class="seg" role="group" aria-label="'+t('Busca','Retrieval')+'">'+modes.map((m,i)=>'<button data-mode="'+m+'" aria-pressed="'+(config.mode===m)+'">'+modeNames()[i]+'</button>').join('')+'</div>'+
 '<label class="limit">Top K <span class="pick"><select aria-label="Top K" id="k">'+[1,2,3,4,5].map(i=>'<option '+(i===config.k?'selected':'')+'>'+i+'</option>').join('')+'</select></span></label>'+
 '<label class="recent"><input type="checkbox" id="current" '+(config.current?'checked':'')+'>'+t('Só versões vigentes','Current revisions only')+'</label></div>';
}
const badges=d=>'<span class="id">'+d.id+'</span>'+(d.old?'<span class="old">'+t('Superado','Superseded')+'</span>':'');
function showResults(visible){
 for(const id of ['report','trace'])$(id).hidden=!visible;
}
function runCurrent(){
 const input=$('query').value.trim();
 if(!input){showResults(false);return}
 if(input!==query){query=input;example=-1;setup()}
 report();
}
function report(){
 showResults(true);
 const r=last=ask(query,ctx,config);
 const has=r.answers.length>0,miss=r.unanswered.length>0,stale=r.answers.some(a=>r.top.find(d=>d.id===a.id)?.old);
 const state=stale?t('Fonte superada','Superseded source'):has?(miss?t('Resposta parcial','Partial answer'):t('Com fontes','Sourced')):t('Sem evidência','No evidence');
 const show=has?r.answers.map(a=>'<span>'+text(a.answer)+' <button class="cite" data-doc="'+a.id+'" aria-label="'+t('Abrir fonte ','Open source ')+a.id+'">['+(r.top.findIndex(d=>d.id===a.id)+1)+']</button></span>').join(' '):t('Os registros disponíveis não sustentam uma resposta.','The available records do not support an answer.');
 const tip=stale?t('Uma revisão mais nova substituiu esta fonte. Ative “Só versões vigentes” e compare.','A newer revision replaced this source. Turn on “Current revisions only” to compare.'):miss?(has?t('Faltou evidência para “','Missing evidence for “')+text(r.unanswered.join(' · '))+'”. ':'')+(r.runs.some(x=>x.chosen&&!r.top.some(d=>d.id===x.chosen))?t('Aumente o Top K para incluir mais fontes.','Increase Top K to include more sources.'):config.mode==='bm'?t('Experimente a busca híbrida para incluir termos relacionados.','Try hybrid search for related terms.'):t('Consulte os temas disponíveis no acervo.','Browse the available topics in Documents.')):t('Abra uma referência para comparar a resposta com o boletim original.','Open a citation to compare the answer with the original bulletin.');
 $('answer').innerHTML='<div class="headrow"><h2>'+t('Resposta','Answer')+'</h2><span class="state '+(!has||stale||miss?'warn':'')+'">'+(has&&!miss&&!stale?icon('check'):icon('eye'))+state+'</span></div><p class="reply">'+show+'</p><p class="tip">'+tip+'</p><div class="method">'+icon('stack')+t('Geração por regras · Sem LLM externo','Rule-based generation · No external LLM')+'</div>';
 $('sources').innerHTML='<div class="headrow"><h2>'+t('Fontes recuperadas','Retrieved sources')+'</h2><span class="count">'+r.top.length+' / '+ctx.list.filter(d=>!config.current||!d.old).length+'</span></div>'+
 (r.top.length?r.top.map((d,i)=>'<button class="file" data-doc="'+d.id+'"><span class="num">'+(i+1)+'</span><span><b>'+d.title+'</b><small>'+d.id+' &nbsp;·&nbsp; '+fmtDate(d.date)+'</small></span>'+(d.old?'<span class="old">'+t('Superado','Old')+'</span>':icon('page'))+'</button>').join(''):'<p class="tip">'+t('Nenhum trecho atingiu o critério de recuperação.','No passage met the retrieval criteria.')+'</p>')+
 '<a href="#docs">'+t('Consultar os 13 boletins','Browse all 13 bulletins')+'</a>';
 const titles=t(['Trecho','BM25','Cosseno','RRF'],['Passage','BM25','Cosine','RRF']);
 $('trace').innerHTML='<div class="headrow"><h2>'+t('Como a busca chegou aqui?','How did retrieval work?')+'</h2><a href="#eval">'+t('Avaliar a busca','Evaluate search')+'</a></div><p>'+t('O motor separa perguntas compostas e intercala os resultados. Top K limita o número total de fontes entregues ao gerador.','The engine splits compound questions and interleaves results. Top K limits the total number of sources passed to the generator.')+'</p><div class="traces">'+r.runs.map(run=>{
 const score=t('Pergunta','Query');
 return '<div class="part"><h3>'+text(run.part||'—')+'</h3><table><thead><tr>'+titles.map((x,i)=>'<th class="'+(['','bm','dense','hybrid'][i]===config.mode?'active':'')+'">'+x+'</th>').join('')+'</tr></thead><tbody>'+run.pool.slice(0,3).map(x=>'<tr><td><button data-doc="'+x.id+'">'+x.id+'</button></td><td>'+num(x.bm)+'</td><td>'+num(x.sim)+'</td><td>'+num(x.rrf,3)+'</td></tr>').join('')+'</tbody></table><small>'+(run.chosen?t('Melhor trecho compatível · ','Best supported match · ')+run.chosen:run.unsupported?t('A pergunta pede um atributo fora do acervo.','The requested attribute is outside the collection.'):t('Sem correspondência suficiente.','No adequate match.'))+'</small></div>';
 }).join('')+'</div><details><summary>'+t('Método e limites','Method and limitations')+'</summary>'+method()+'</details>';
}
function method(){
 return '<p>'+t('Cada boletim é um trecho. BM25 pontua termos em comum com k₁ = 1,2 e b = 0,75. A busca vetorial usa a similaridade de cosseno entre somas normalizadas de vetores de 24 dimensões, treinados com títulos, trechos e paráfrases dos dez temas.','Each bulletin is one chunk. BM25 scores matching terms with k₁ = 1.2 and b = 0.75. Vector search uses cosine similarity over normalized sums of 24-dimensional embeddings trained on titles, passages and paraphrases for ten topics.')+'</p><p>'+t('A busca híbrida combina posições com Reciprocal Rank Fusion. Cada lista contribui com 1 / (12 + posição) se houver correspondência lexical ou cosseno de pelo menos 0,39, respectivamente. Nos modos vetorial e híbrido, só entram no contexto trechos que passam esse limite de cosseno.','Hybrid search combines ranks using Reciprocal Rank Fusion. Each list contributes 1 / (12 + rank) for a lexical match or a cosine of at least 0.39, respectively. In vector and hybrid modes only passages meeting the cosine threshold can enter context.')+'</p><p>'+t('O gerador preenche uma frase por tópico com o valor estruturado de cada fonte selecionada e verifica a presença desse valor no trecho. Perguntas sobre atributos ausentes, como custos, são filtradas por regras. Vocabulário incomum e perguntas ambíguas podem produzir resultados incorretos. Nenhum dado sai do navegador.','The generator fills a sentence for each topic using the structured value from the selected source and verifies that the value occurs in the text. Rules filter requests for missing attributes such as costs. Unfamiliar wording and ambiguous questions can yield incorrect results. All computation runs in the browser.')+'</p>';
}
function library(){
 $('other').innerHTML='<div class="intro"><h1>'+t('Boletins da missão','Mission bulletins')+'</h1><p>'+t('13 documentos fictícios. As três versões superadas estão disponíveis para testar conflitos.','13 fictional documents. Three superseded versions are available to test conflicts.')+'</p></div><div class="shelf">'+ctx.list.map(d=>'<button class="doc" data-doc="'+d.id+'"><div class="headrow">'+badges(d)+'</div><h3>'+d.title+'</h3><p>'+d.body+'</p><small>'+fmtDate(d.date)+'</small></button>').join('')+'</div>';
}
function benchmark(){
 const r=evaluate(ctx,config);
 const labels=t(['Recall@'+config.k,'MRR','Respostas corretas','Abstenções corretas'],['Recall@'+config.k,'MRR','Correct answers','Correct abstentions']);
 const vals=[pct(r.recall),num(r.mrr,3),r.correct+' / '+r.checks.length,r.abstain+' / '+r.unknown];
 $('outcome').innerHTML='<div class="metrics">'+labels.map((x,i)=>'<div><span>'+x+'</span><b>'+vals[i]+'</b></div>').join('')+'</div><p>'+t('Recall e MRR usam as 11 perguntas com resposta. Recall mede a fração média de fontes esperadas entre as primeiras K. MRR mede a média do inverso da posição da primeira fonte correta na lista completa.','Recall and MRR use 11 answerable questions. Recall measures the average fraction of expected sources in the first K results. MRR averages the reciprocal rank of the first correct source in the full list.')+'</p><p>'+t('Uma resposta só conta como correta quando todas as fontes e valores coincidem com o gabarito, ou quando o sistema se abstém corretamente. Em português, regras explícitas bloqueiam as perguntas sobre o custo e o comando da missão. Para o horário do lançamento, nenhum trecho atende ao critério de busca. O teste sintético cobre os mesmos temas do treino.','An answer is correct only when all source IDs and values match the reference or the system correctly abstains. In English, the questions about cost, crew command and launch time all trigger explicit rules. These synthetic checks cover the same topics as training.')+'</p>'+
 '<div class="checks">'+r.checks.map((c,i)=>'<button class="case" data-test="'+i+'"><span class="'+(c.ok?'pass':'fail')+'">'+icon(c.ok?'check':'close')+'</span><span>'+text(c.question)+'<small>'+t('Esperado','Expected')+' · '+(Object.keys(c.want).join(', ')||t('Sem resposta','Abstain'))+'</small></span><small>'+t('Obtido','Actual')+' · '+(c.got.join(', ')||t('Sem resposta','Abstain'))+'</small></button>').join('')+'</div><details><summary>'+t('Detalhes do método','Method details')+'</summary>'+method()+'</details>';
}
function inspect(id){
 const d=ctx.list.find(x=>x.id===id);
 const modal=$('inspector');
 const v=String(d.value).replace('.',t(',','.'));
 modal.innerHTML='<div class="headrow">'+badges(d)+'<button class="x" aria-label="'+t('Fechar','Close')+'">'+icon('close')+'</button></div><h2 id="docname">'+d.title+'</h2><small>'+t('Publicado em ','Released ')+fmtDate(d.date)+'</small><p>'+d.body.replace(v,'<mark>'+v+'</mark>')+'</p>'+(d.old?'<button class="btn" data-doc="'+d.old+'">'+t('Ver versão atual','Open current version')+' · '+d.old+'</button>':'<span class="state">'+icon('check')+t('Versão vigente','Current version')+'</span>');
 modal.querySelector('.x').onclick=()=>modal.close();
 if(!modal.open)modal.showModal();
}
function render(change=false){
 if(!ctx||change)ctx=prepare(en,emb);
 if(example>=0)query=gold[example][+en];
 const page=['#eval','#docs'].includes(location.hash)?location.hash.slice(1):'lab';
 header([['lab',t('Buscar','Search')],['docs',t('Acervo','Documents')],['eval',t('Avaliação','Evaluation')]],page);
 $('askpage').hidden=page!=='lab';$('other').hidden=page==='lab';
 $('config').innerHTML='';$('other').innerHTML='';
 if(page==='lab'){setup();$('config').innerHTML=controls();report()}
 if(page==='docs')library();
 if(page==='eval'){
  $('other').innerHTML='<div class="intro"><h1>'+t('Avaliação automática','Automatic evaluation')+'</h1><p>'+t('Compare as configurações em 14 perguntas. Selecione uma linha para repetir o teste no buscador.','Compare configurations across 14 questions. Select any row to inspect the search.')+'</p></div>'+controls()+'<div id="outcome" aria-live="polite"></div>';benchmark();
 }
}
function fit(){const q=$('query');q.style.height='auto';q.style.height=Math.max(44,Math.min(168,q.scrollHeight+3))+'px';q.style.overflowY=q.scrollHeight>168?'auto':'hidden'}
function listeners(){
 $('query').oninput=()=>{fit();showResults($('query').value.trim()===query)};
 $('query').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('ask').requestSubmit()}};
 addEventListener('resize',fit);document.fonts.ready.then(fit);
 $('ask').onsubmit=e=>{
  e.preventDefault();const val=$('query').value.trim();if(!val){$('query').focus();return}
  query=val;example=-1;setup();report();
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const {test,doc,mode}=b.dataset;
  if(test!==undefined){
   example=+test;
   if(location.hash!=='#lab')location.hash='lab';else render();
  }
  if(doc)inspect(doc);
  if(mode){
   config.mode=mode;
   document.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.mode===mode));
   if(location.hash==='#eval')benchmark();else runCurrent();
  }
 });
 document.addEventListener('change',e=>{
  if(e.target.id==='current')config.current=e.target.checked;
  else if(e.target.id==='k')config.k=+e.target.value;
  else return;
  if(location.hash==='#eval')benchmark();else runCurrent();
 });
}
fetch('./vectors.json').then(r=>r.json()).then(p=>{emb=p;listeners();boot()}).catch(e=>{$('loading').hidden=false;$('loading').textContent='Recarregue para tentar novamente. / Reload to retry.';console.error(e)});