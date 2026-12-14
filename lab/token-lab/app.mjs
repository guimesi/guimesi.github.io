import {tokenize,neighbors} from './engine.mjs';
const $=id=>document.getElementById(id);
const en=new URL(location.href).searchParams.get('lang')==='en',lang=en?'en':'pt';
const t=(a,b)=>en?b:a;
document.documentElement.lang=t('pt-BR','en');
$(lang).setAttribute('aria-current','page');
$('home').href='../../'+t('','en.html')+'#lab';
$('source').textContent=t('Código e testes','Code and tests')+' ↗';
const forward=(slug,name)=>{
 $('continue').href='../'+slug+'/index.html?lang='+lang;
 $('continue').textContent=name+' →';
};
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=(n,d=1)=>n.toLocaleString(lang,{minimumFractionDigits:d,maximumFractionDigits:d});
const bars=(rows,fn,max=1)=>rows.map(([key,value])=>'<div class="line"><div><span>'+esc(key)+'</span><b>'+fn(value)+'</b></div><div class="bar"><i style="width:'+Math.min(100,100*value/max)+'%"></i></div></div>').join('');

forward('attention-lab','Attention Lab');
$('question').textContent=t('Por que uma palavra pode virar vários tokens? Edite a frase e acompanhe cada fusão.','Why can one word become several tokens? Edit the sentence and watch each merge.');
const example=t('o cinema de paris. o cinema de roma. o céu de paris. o céu de roma.','the cinema in paris. the cinema in rome. the sky in paris. the sky in rome.');
$('lab').innerHTML=`<div class="stack"><section class="panel">
<h2>${t('01 / Texto de treino','01 / Training text')}</h2>
<textarea id="text" rows="3" maxlength="380" aria-label="${t('Seu texto','Your text')}" spellcheck="false"></textarea>
<div class="metrics" id="metrics"></div>
<label class="row" for="step">${t('Fusões de pares','Pair merges')} <b id="position"></b></label>
<input type="range" id="step" min="0" value="0">
<div class="buttons"><button id="back">← ${t('Voltar','Back')}</button><button id="merge" class="primary">${t('Fundir próximo par','Merge next pair')} →</button><button id="last">${t('Ir ao fim','Jump to end')}</button><button id="reset">${t('Exemplo','Example')}</button></div>
<div class="rail"><h2>02 / Tokens</h2><div class="tokens" id="tokens"></div></div>
<p class="note">${t('Clique em um token para ver seu ID e seus vizinhos. Os pontos centrais representam espaços.','Select a token to see its ID and neighbors. Centered dots stand for spaces.')}</p></section></div>
<div class="stack"><section class="panel"><h2>${t('Próxima fusão','Next merge')}</h2><div id="pairs"></div><p class="note" id="merges"></p></section>
<section class="panel"><h2>${t('03 / Vetor de contexto','03 / Context vector')}</h2>
<div id="context" aria-live="polite"></div>
<details><summary>${t('Como é calculado?','How does it work?')}</summary><p>${t('O BPE começa com caracteres e junta o par mais frequente dentro das palavras. Empates seguem a ordem do texto. Cada edição treina outro vocabulário local. O vetor conta vizinhos até duas posições de cada lado, ignorando espaços. A similaridade usa o cosseno desses vetores de contagem. Em um Transformer, os embeddings são aprendidos durante o treino.','BPE starts with characters and merges the most frequent pair within words. Ties follow text order. Each edit trains a new local vocabulary. The vector counts neighbors within two positions on each side, ignoring spaces. Similarity is the cosine between those count vectors. In a Transformer, embeddings are learned during training.')}</p></details>
</section></div>`;
let state,at,focus;
const metric=(v,l)=>'<div class="metric"><strong>'+v+'</strong><small>'+l+'</small></div>';
function details(){
 const {tokens}=state.steps[at],{context,similar}=neighbors(tokens,focus);
 for(const b of $('tokens').querySelectorAll('button'))b.setAttribute('aria-pressed',tokens[+b.dataset.i]===focus);
 $('context').innerHTML=focus?'<strong>'+esc(focus)+'</strong> <b class="mono">ID '+state.ids.get(focus)+'</b>'+
 '<p class="note">'+t('Vizinhos mais frequentes','Top neighbors')+'</p>'+
 (context.length?bars(context.slice(0,4),x=>x,context[0][1]):'—')+
 '<p class="note">'+t('Contextos parecidos · cosseno','Similar contexts · cosine')+'</p>'+
 (similar.length?bars(similar.slice(0,3),x=>fmt(x,2)):'—'):t('Digite uma palavra para começar.','Type a word to begin.');
}
function render(){
 const {steps,ids}=state,{tokens,pairs,size}=steps[at],max=steps.length-1;
 $('position').textContent=at+' / '+max;
 $('step').max=max;$('step').value=at;$('step').disabled=!max;
 $('back').disabled=!at;$('last').disabled=$('merge').disabled=at===max;
 $('metrics').innerHTML=metric(steps[0].tokens.length,t('Caracteres','Characters'))+metric(tokens.length,'Tokens')+metric(size,t('Vocabulário','Vocabulary'));
 $('tokens').innerHTML=tokens.map((v,i)=>v.trim()?'<button class="token" data-color="'+ids.get(v)%4+'" data-i="'+i+'" aria-pressed="false">'+esc(v)+'</button>':'<span class="space">'+v.replace(/\n/g,'↵').replace(/\s/g,'·')+'</span>').join('');
 const p=pairs[0];
 $('pairs').innerHTML=p?bars(pairs.map(({a,b,n})=>[a+' + '+b,n]),x=>x+'×',p.n):t('Não há mais pares repetidos.','No repeated pairs remain.');
 $('merges').textContent=p?(at<max?p.a+' + '+p.b+' → '+p.a+p.b:t('Limite de 64 fusões.','64-merge limit.')):'';
 if(!tokens.includes(focus))focus=tokens.find(v=>v.trim()&&v.length>1)||tokens.find(v=>v.trim());
 details();
}
function start(sample){
 if(sample)$('text').value=example;
 state=tokenize($('text').value);focus=null;at=sample?Math.min(6,state.steps.length-1):0;render();
}
$('tokens').onclick=e=>{const b=e.target.closest('button');if(b){focus=state.steps[at].tokens[+b.dataset.i];details()}};
$('step').oninput=e=>{at=+e.target.value;render()};
$('text').oninput=()=>start(false);
$('merge').onclick=()=>{at++;render()};$('back').onclick=()=>{at--;render()};
$('last').onclick=()=>{at=state.steps.length-1;render()};$('reset').onclick=()=>start(true);
start(true);
