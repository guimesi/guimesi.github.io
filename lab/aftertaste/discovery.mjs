/* Local hybrid discovery v1. No neural model or third-party query API.
 * The original 95-film experiment stays in engine.mjs/scenarios.mjs.
 * Concept profiles are inferred from spoiler-avoiding bilingual editorial notes.
 */
import {movies} from './collection.mjs?v=metadata5';
import {emptyFacets,matchesFacets} from './catalog-filters.mjs?v=facets1';
import {index,norm,parse as parseLegacy,blank as blankLegacy,match as matchLegacy,score as scoreLegacy,rank as rankLegacy} from './engine.mjs?v=metadata5';
const definitions=[
 [
  "loneliness",
  "Solidão",
  "Loneliness",
  "solidao|solitari[oa]s?|isolamento emocional|isolamento social|alienacao|loneliness|lonely|solitude|emotional isolation|social isolation|alienation|solitary"
 ],
 [
  "grief",
  "Luto e perda",
  "Grief and loss",
  "luto|perdas?|enlutad[oa]s?|mourning|grief|grieving|loss|bereavement|viuv[oa]s?|widow(?:ed|er)?|bereaved"
 ],
 [
  "memory",
  "Memória e passado",
  "Memory and the past",
  "memorias?|lembrancas?|recordacoes?|reminiscencias?|passado|memory|memories|remember(?:ing)?|recollections?|the past"
 ],
 [
  "longing",
  "Saudade e desejo",
  "Longing",
  "saudade|anseios?|desejos? reprimidos?|longing|yearning|unfulfilled desire|unrequited love|amor nao correspondido|desejo nao realizado|unspoken desire|desire and distance"
 ],
 [
  "reunion",
  "Reencontros",
  "Reunions",
  "reencontr[oa]s?|reencontrar|reencontra(?:m|ndo)?|reaproximacao|reconectar|reconnect(?:s|ed|ing|ion)?|reunions?|reunite(?:s|d)?|former love|old love|amor antigo"
 ],
 [
  "identity",
  "Identidade e pertencimento",
  "Identity and belonging",
  "identidade|pertencimento|identidades|autoconhecimento|identity|identities|belonging|sense of self|self discovery|identidade pessoal|being oneself|be himself|be herself"
 ],
 [
  "growing",
  "Amadurecimento",
  "Coming of age",
  "amadurecimento|crescer|adolescencia|juventude|infancia|coming of age|growing up|adolescence|youth|childhood"
 ],
 [
  "class",
  "Classe e desigualdade",
  "Class and inequality",
  "classe social|classes sociais|diferencas? de classe|desigualdade|pobreza|privilegio|diferencas? sociais|social class|class differences|inequality|poverty|privilege|social differences|social standing|wealth gap|desigualdades|class divisions"
 ],
 [
  "autonomy",
  "Autonomia e liberdade",
  "Autonomy and freedom",
  "autonomia|liberdade|independencia|emancipacao|autonomy|freedom|independence|emancipation"
 ],
 [
  "relationships",
  "Relações e intimidade",
  "Relationships and intimacy",
  "intimidade|vinculos?|relacionamentos?|vida conjugal|casamento|relacoes afetivas|intimacy|relationships?|marriage|bonds"
 ],
 [
  "family",
  "Vínculos familiares",
  "Family bonds",
  "familia(?:res)?|pais e filhos|pai e filh[oa]|mae e filh[oa]|family|families|parent(?:s|hood)?|father and son|mother and daughter"
 ],
 [
  "friendship",
  "Amizade",
  "Friendship",
  "amizades?|amigos?|amigas?|friendships?|friends?|companheirismo"
 ],
 [
  "hope",
  "Esperança",
  "Hope",
  "esperanca|esperancos[oa]s?|otimismo|recomeco|hope(?:ful)?|optimism|new beginning|starting over|second chance|rebuilding hope|hopefulness"
 ],
 [
  "regret",
  "Arrependimento e escolhas",
  "Regret and choices",
  "arrependimento|remorso|culpa|escolhas?|regret|remorse|guilt|choices|missed opportunities|oportunidades perdidas|what might have been|lives they might have lived"
 ],
 [
  "art",
  "Arte e criação",
  "Art and creation",
  "arte|artista[s]?|criacao artistica|cinema|cineastas?|pintura|fotografos?|art(?:ists?)?|artistic creation|filmmaking|filmmakers?|painting|creative ambition|criatividade|creativity|creative work|artistic|artistica"
 ],
 [
  "music",
  "Música e expressão",
  "Music and expression",
  "musica|musicais|musicos?|banda|cantor(?:a|es|as)?|music(?:al|ians?)?|band|singers?|orchestra|orquestra"
 ],
 [
  "work",
  "Trabalho e ambição",
  "Work and ambition",
  "ambicao|trabalho|carreira|profissional|desemprego|ambition|career|workplace|unemployment|professional|ambicoes|ambicios[oa]s?|ambitious|working life|working world|livelihood"
 ],
 [
  "faith",
  "Fé e espiritualidade",
  "Faith and spirituality",
  "fe|religiao|religios[oa]s?|espiritualidade|faith|religion|religious|spirituality|spiritual"
 ],
 [
  "justice",
  "Justiça e responsabilidade",
  "Justice and accountability",
  "justica|responsabilidade moral|responsabilidade publica|consciencia|injustica|justice|injustice|moral responsibility|accountability|conscience"
 ],
 [
  "power",
  "Poder e controle",
  "Power and control",
  "poder|controle|autoridade|hierarquia|opressao|power|control|authority|hierarchy|oppression"
 ],
 [
  "society",
  "Sociedade e instituições",
  "Society and institutions",
  "sociedade|instituicoes?|preconceito|racismo|cultura de consumo|society|institutions?|prejudice|racism|consumer culture"
 ],
 [
  "technology",
  "Tecnologia e humanidade",
  "Technology and humanity",
  "tecnologia|inteligencia artificial|engenharia genetica|seres artificiais|technology|artificial intelligence|genetic engineering|artificial beings"
 ],
 [
  "time",
  "Tempo e passagem da vida",
  "Time and the passage of life",
  "passagem do tempo|envelhecimento|viaj(?:ar|em) no tempo|temporal|passage of time|aging|ageing|time travel|temporal|growing old|sense of time|passagem da vida|crossing time"
 ],
 [
  "dreams",
  "Sonho e realidade",
  "Dreams and reality",
  "sonhos?|fantasias?|imaginacao|percepcao|dreams?|fantasies|imagination|perception|reality and illusion"
 ],
 [
  "mortality",
  "Mortalidade",
  "Mortality",
  "mortalidade|morte|finitude|mortality|death|finite life"
 ],
 [
  "survival",
  "Sobrevivência",
  "Survival",
  "sobrevivencia|sobreviver|survival|survive|survivors?"
 ],
 [
  "war",
  "Guerra e consequências",
  "War and its aftermath",
  "guerra|ocupacao nazista|pos guerra|war|wartime|postwar|occupation"
 ],
 [
  "city",
  "Vida urbana",
  "Urban life",
  "cidade|metropole|urbana|urbano|city|urban|metropolis"
 ],
 [
  "journey",
  "Viagens e deslocamento",
  "Journeys and displacement",
  "viagens?|viajar|estrada|deslocamento|road trip|journey|travel|travels|displacement|voyage"
 ],
 [
  "moral",
  "Dilemas morais",
  "Moral dilemmas",
  "dilemas? mora(?:l|is)|escolhas? mora(?:l|is)|conviccoes?|moral dilemmas?|ethical dilemmas?|moral choices?|convictions"
 ],
 [
  "obsession",
  "Obsessão e perfeccionismo",
  "Obsession and perfectionism",
  "obsessao|obcecad[oa]s?|perfeicao|perfeccionismo|fixacao|obsession|obsessed|perfection(?:ism)?|fixation"
 ],
 [
  "compassion",
  "Compaixão e cuidado",
  "Compassion and care",
  "compaixao|solidariedade|cuidado|empatia|compassion|solidarity|caregiving|empathy"
 ],
 [
  "forbidden",
  "Amores impossíveis",
  "Impossible love",
  "amor impossivel|amores impossiveis|amor proibido|desejo proibido|impossible love|forbidden love|forbidden romance|amor impossivel de viver|unfulfilled love"
 ],
 [
  "existential",
  "Sentido da vida",
  "Meaning of life",
  "sentido da vida|existencial|existenciais|existencia|meaning of life|existential|existence|human condition|condicao humana"
 ],
 [
  "nature",
  "Natureza e meio ambiente",
  "Nature and environment",
  "natureza|floresta|meio ambiente|ecologia|climatica|nature|forest|environment|ecology|climate"
 ],
 [
  "sports",
  "Esporte e competição",
  "Sport and competition",
  "esporte|competicao|atleta|esportivo|sports?|competition|athlete"
 ]
];
export const themeLabels=Object.fromEntries(definitions.map(([k,pt,en])=>[k,[pt,en]]));
export const themeKeys=Object.keys(themeLabels);
const patterns=definitions.map(([k,pt,en,re])=>[k,new RegExp('\\b(?:'+re+')\\b','i')]);
const uniq=a=>[...new Set(a)];
const detectedThemes=s=>patterns.filter(([k,re])=>re.test(s)).map(([k])=>k);
const stop=new Set(('a o os as um uma uns umas de do da dos das e ou em no na nos nas para por com sem que qual quais como algo alguma algum quero queria gostaria gosto adoro filme filmes assistir ver hoje parecido sobre sinto sentir tenha tem seja muito mais menos ate entre pelo pela tambem seja final fim desfecho horas hora minutos minuto anos ano classico moderna moderno filme cinema movie movies film films i me my we us our want would like love looking for something about story stories historia historias tonight today watch show find give that this these those the an and or of to in on at by with without no not any some such be is are was were it its his her their have has had after before under over up down from into than just very more less hour hours minute minutes year years ending endings end similar type kind feel feeling mood drama romance romantic romantico romantica comedia comedy thriller suspense terror horror action acao ficcao scientific ciencia scientific science fiction fantasia fantasy adventure aventura animacao animation animation documentary documentario leve light warm aconchegante tenso tense dark sombrio sad triste contemplativo quiet visual cinematography fotografia rapido fast lento slow').split(' '));
const tokens=s=>norm(s).split(' ').filter(w=>w.length>=3&&!stop.has(w)&&!/^\d+$/.test(w));
// Additional thematic labels are a small editorial supplement, not independent labels for evaluation.
const editorialThemes={
 "loneliness": [
  "tt0087884",
  "tt0118694",
  "tt0112913",
  "tt0109424",
  "tt0335266",
  "tt1798709",
  "tt0053604",
  "tt0093191",
  "tt27503384",
  "tt14849194",
  "tt4034228",
  "tt14039582",
  "tt6412864",
  "tt11813216",
  "tt0046438",
  "tt19770238",
  "tt1235841",
  "tt4975722",
  "tt1856101",
  "tt0910970",
  "tt13833688",
  "tt0075314",
  "tt10293406",
  "tt0283283",
  "tt2245084",
  "tt28532006"
 ],
 "grief": [
  "tt4034228",
  "tt14039582",
  "tt19770238",
  "tt14849194",
  "tt14905854",
  "tt14961016",
  "tt28532006",
  "tt26600054",
  "tt2582846",
  "tt2245084",
  "tt6587046",
  "tt0338013",
  "tt2380307",
  "tt2194499",
  "tt5027774",
  "tt11020596"
 ],
 "memory": [
  "tt0087884",
  "tt0118694",
  "tt0381681",
  "tt13238346",
  "tt19770238",
  "tt14039582",
  "tt4034228",
  "tt2543164",
  "tt0056119",
  "tt0046438",
  "tt0095765",
  "tt0338013",
  "tt0102587",
  "tt0283283",
  "tt2194499",
  "tt27714581",
  "tt0134402",
  "tt1305806",
  "tt0421715",
  "tt13833688",
  "tt20862526",
  "tt11020596"
 ],
 "longing": [
  "tt0118694",
  "tt0037558",
  "tt13238346",
  "tt8613070",
  "tt0087884",
  "tt0381681",
  "tt0117905",
  "tt0335266",
  "tt0109424",
  "tt0112913",
  "tt6412864",
  "tt0283283",
  "tt0112579",
  "tt0034583",
  "tt1798709",
  "tt7277634",
  "tt9059760",
  "tt3783958"
 ],
 "forbidden": [
  "tt0118694",
  "tt0037558",
  "tt8613070",
  "tt0112579",
  "tt0034583",
  "tt4016934",
  "tt0040725"
 ],
 "reunion": [
  "tt0087884",
  "tt0381681",
  "tt13238346",
  "tt14039582",
  "tt27714581",
  "tt0117905",
  "tt7277634",
  "tt4034228"
 ],
 "hope": [
  "tt0053604",
  "tt0335266",
  "tt0109424",
  "tt0093191",
  "tt27503384",
  "tt14849194",
  "tt0140888",
  "tt0211915",
  "tt0097814",
  "tt0087884",
  "tt1235841",
  "tt0468795",
  "tt0111161",
  "tt0119217",
  "tt0021749",
  "tt0359950",
  "tt1675434",
  "tt0449059",
  "tt2380307",
  "tt2096673",
  "tt0112471"
 ],
 "class": [
  "tt0040522",
  "tt0053604",
  "tt0317248",
  "tt3742378",
  "tt6751668",
  "tt0120338",
  "tt0072684",
  "tt0195324",
  "tt9059760",
  "tt28607951",
  "tt4016934",
  "tt1706620",
  "tt0097564",
  "tt0144782",
  "tt0293007",
  "tt0245574",
  "tt3104988",
  "tt0101985"
 ],
 "identity": [
  "tt4975722",
  "tt0060827",
  "tt0166924",
  "tt0083658",
  "tt1856101",
  "tt1798709",
  "tt0133093",
  "tt0470752",
  "tt19770238",
  "tt0283283",
  "tt9059760",
  "tt1235841",
  "tt27503384",
  "tt5311514",
  "tt12299608",
  "tt2975590",
  "tt0367859"
 ],
 "art": [
  "tt0056801",
  "tt14039582",
  "tt8613070",
  "tt27714581",
  "tt0040725",
  "tt0947798",
  "tt2582802",
  "tt0045152",
  "tt0095765",
  "tt3783958",
  "tt0468795",
  "tt8465676",
  "tt14444726",
  "tt5776858",
  "tt0019760",
  "tt0247380",
  "tt7131622",
  "tt0043014"
 ],
 "work": [
  "tt0053604",
  "tt0195324",
  "tt0947798",
  "tt2582802",
  "tt0040725",
  "tt3783958",
  "tt14444726",
  "tt5776858",
  "tt1285016",
  "tt0469494",
  "tt32916440",
  "tt1059921",
  "tt1527793",
  "tt0040522",
  "tt0027977",
  "tt2872718"
 ],
 "time": [
  "tt0056119",
  "tt2543164",
  "tt0421715",
  "tt2194499",
  "tt0107048",
  "tt9484998",
  "tt19770238",
  "tt0046438",
  "tt27503384",
  "tt0112579",
  "tt13238346",
  "tt0381681",
  "tt6723592",
  "tt0114746",
  "tt0088763"
 ],
 "existential": [
  "tt0050976",
  "tt0093191",
  "tt27503384",
  "tt11813216",
  "tt0062622",
  "tt0083658",
  "tt1798709",
  "tt0087884",
  "tt0060827",
  "tt0058625",
  "tt0056801",
  "tt0247380",
  "tt0758758"
 ],
 "moral": [
  "tt0050083",
  "tt0047445",
  "tt0056058",
  "tt20215234",
  "tt27403986",
  "tt0452623",
  "tt1392214",
  "tt14961016",
  "tt15398776",
  "tt0108052",
  "tt0140888",
  "tt0120689",
  "tt0051201"
 ],
 "technology": [
  "tt0083658",
  "tt1856101",
  "tt1798709",
  "tt0133093",
  "tt0062622",
  "tt0470752",
  "tt2543164",
  "tt11858890",
  "tt0107290",
  "tt0770828",
  "tt12299608",
  "tt11286314"
 ],
 "obsession": [
  "tt0947798",
  "tt2582802",
  "tt0052357",
  "tt0482571",
  "tt0066122",
  "tt0254686",
  "tt14444726",
  "tt5776858",
  "tt2872718",
  "tt5727208",
  "tt0338751",
  "tt0443706"
 ],
 "relationships": [
  "tt0112471",
  "tt0381681",
  "tt2209418",
  "tt0118694",
  "tt13238346",
  "tt8613070",
  "tt0087884",
  "tt0046438",
  "tt0109424",
  "tt0335266",
  "tt1798709",
  "tt27503384",
  "tt0112579",
  "tt0037558",
  "tt0034583",
  "tt0053604",
  "tt0283283",
  "tt6412864",
  "tt9059760",
  "tt0060827",
  "tt27714581"
 ],
 "autonomy": [
  "tt8613070",
  "tt0283283",
  "tt4975722",
  "tt4016934",
  "tt3742378",
  "tt28607951",
  "tt0097814",
  "tt0245429",
  "tt14230458",
  "tt17526714"
 ],
 "growing": [
  "tt19770238",
  "tt4975722",
  "tt0095765",
  "tt0102587",
  "tt0096283",
  "tt0245429",
  "tt0097814",
  "tt0468795",
  "tt5311514",
  "tt9059760",
  "tt0088847",
  "tt1659337",
  "tt0147800",
  "tt0337563",
  "tt2584384",
  "tt0101985",
  "tt6587046"
 ],
 "regret": [
  "tt0087884",
  "tt0381681",
  "tt13238346",
  "tt0338013",
  "tt4034228",
  "tt14039582",
  "tt14849194",
  "tt19770238",
  "tt0112579",
  "tt0134402",
  "tt1305806",
  "tt0421715"
 ],
 "faith": [
  "tt0050976",
  "tt0019254",
  "tt20215234",
  "tt0197139",
  "tt0454876",
  "tt0095497",
  "tt14364480",
  "tt0070917"
 ],
 "justice": [
  "tt0050083",
  "tt0051201",
  "tt27403986",
  "tt14961016",
  "tt0134402",
  "tt0047445",
  "tt0056058",
  "tt0197139",
  "tt1305806",
  "tt5027774"
 ],
 "compassion": [
  "tt0040522",
  "tt0047445",
  "tt0140888",
  "tt27503384",
  "tt14849194",
  "tt0119217",
  "tt1675434",
  "tt2096673",
  "tt2245084",
  "tt13833688",
  "tt0120689",
  "tt0021749",
  "tt0111161"
 ],
 "sports": [
  "tt16426418",
  "tt32916440",
  "tt0405159",
  "tt2582802",
  "tt0075148",
  "tt3076658",
  "tt6343314",
  "tt11145118",
  "tt16311594",
  "tt1950186"
 ]
};
const tagThemes={"city":"city","friends":"friendship","family":"family","music":"music","nostalgia":"memory","travel":"journey","sport":"sports","war":"war"};
const explicitById=new Map();
for(const [theme,ids] of Object.entries(editorialThemes))for(const id of ids){if(!explicitById.has(id))explicitById.set(id,[]);explicitById.get(id).push(theme)}
const documents=movies.map(m=>{
 const note=(m.info?.note||m.blurb||[]).join(' ');
 return {m,words:tokens(note),themes:uniq([...detectedThemes(norm(note)),...m.tags.map(k=>tagThemes[k]).filter(Boolean),...(explicitById.get(m.imdb)||[])])};
});
const df=new Map();
for(const d of documents)for(const w of new Set(d.words))df.set(w,(df.get(w)||0)+1);
const idf=w=>Math.log(1+(documents.length-(df.get(w)||0)+.5)/((df.get(w)||0)+.5));
function vector(words){
 const counts=new Map();
 for(const w of words)if(df.has(w))counts.set(w,(counts.get(w)||0)+1);
 const v=new Map([...counts].map(([w,n])=>[w,(1+Math.log(n))*idf(w)]));
 const length=Math.sqrt([...v.values()].reduce((s,n)=>s+n*n,0));
 if(length)for(const [w,n] of v)v.set(w,n/length);
 return v;
}
function cosine(a,b){
 if(a.size>b.size)[a,b]=[b,a];
 let s=0;for(const [w,n] of a)s+=n*(b.get(w)||0);
 return Math.min(1,s);
}
const byId=new Map(documents.map((d,i)=>[d.m.id,{i,themeSet:new Set(d.themes),themes:d.themes,vector:vector(d.words)}]));
const themeCos=(a,b)=>a.size&&b.size?[...a].filter(k=>b.has(k)).length/Math.sqrt(a.size*b.size):0;
const cache=new Float32Array(movies.length*movies.length).fill(-1);
function textAffinity(a,b){
 const A=byId.get(a.id),B=byId.get(b.id);
 if(!A||!B)return 0;
 const p=A.i*movies.length+B.i;
 if(cache[p]>=0)return cache[p];
 const v=.65*cosine(A.vector,B.vector)+.35*themeCos(A.themeSet,B.themeSet);
 cache[p]=cache[B.i*movies.length+A.i]=v;return v;
}
function titleMasked(text,q){
 let s=norm(text);
 const names=uniq([...q.refs,...q.blocked].flatMap(id=>{const m=index.get(id);return m?[m.en,m.pt,m.info?.originalTitle].filter(Boolean).map(norm):[]})).sort((a,b)=>b.length-a.length);
 for(const name of names){const re=new RegExp('(^| )'+name.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'(?= |$)','g');s=s.replace(re,' ');}
 return s;
}
// Split contrasts and explicit positive transitions before detecting negative clauses.
// Negative text never contributes positive query words. Exclusions apply only
// to inferred theme tags, not a guarantee that the subject is absent from a film.
function clauses(text,q){
 let raw=String(text);
 const titles=uniq([...q.refs,...q.blocked].flatMap(id=>{const m=index.get(id);return m?[m.en,m.pt,m.info?.originalTitle].filter(Boolean):[]})).sort((a,b)=>b.length-a.length);
 for(const t of titles){const escaped=t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');raw=raw.replace(new RegExp('(?<![\\p{L}\\p{N}])'+escaped+'(?![\\p{L}\\p{N}])','giu'),' ');}
 const chunks=raw.split(/[.!?;\n,]+/i).flatMap(part=>part.split(/\b(?:mas|por[eé]m|contudo|but|however|yet|e com|and with)\b/i));
 const positive=[],negative=[];
 const marker=/\b(?:sem|nada de|evite|evitar|nao quero|nao gosto de|nao tenha|nao seja|no|without|avoid|nothing|not|dont want|dont like)\b/;
 for(const chunk of chunks){
  let s=titleMasked(chunk,q).replace(/\bno (brasil|espaco|futuro|passado|estilo|ritmo|clima|amor|natal)\b/g,'em $1');
  const hit=marker.exec(s);
  if(hit){positive.push(s.slice(0,hit.index));negative.push(s.slice(hit.index+hit[0].length));}
  else positive.push(s);
 }
 return {positive:positive.join(' '),negative:negative.join(' ')};
}
export const blankDiscovery=()=>({...blankLegacy(),themeWant:[],themeAvoid:[],terms:[],denseText:'',facets:emptyFacets()});
export function parseDiscovery(text){
 const q={...blankDiscovery(),...parseLegacy(text)};
 const {positive,negative}=clauses(text,q);
 q.themeAvoid=detectedThemes(negative);
 q.themeWant=detectedThemes(positive).filter(k=>!q.themeAvoid.includes(k));
 q.denseText=tokens(positive).length?positive.trim().slice(0,500):'';
 q.terms=uniq(tokens(positive)).filter(w=>df.has(w)&&idf(w)>1.2).sort((a,b)=>idf(b)-idf(a)).slice(0,10);
 q.detected=!!(q.detected||q.themeWant.length||q.themeAvoid.length||q.terms.length);
 return q;
}
export const filmThemes=m=>byId.get(m.id)?.themes||[];
export function matchesDiscovery(m,q){
 return matchLegacy(m,q)&&matchesFacets(m,q.facets)&&!(q.themeAvoid||[]).some(k=>byId.get(m.id)?.themeSet.has(k));
}
function tagSimilarity(a,b){
 const A=a.tags.filter(k=>k!=='end'&&k!=='couple'),B=b.tags.filter(k=>k!=='end'&&k!=='couple');
 return A.length&&B.length?A.filter(k=>B.includes(k)).length/Math.sqrt(A.length*B.length):0;
}
function scoreWith(m,q,profile,queryVector){
 const legacy=scoreLegacy(m,q,profile);
 const d=byId.get(m.id),requested=q.themeWant||[];
 const themeMatches=requested.filter(k=>d?.themeSet.has(k));
 const themeFit=requested.length?themeMatches.length/requested.length:0;
 const lexical=d?cosine(queryVector,d.vector):0;
 const matchedWords=d?[...queryVector].filter(([w])=>d.vector.has(w)).sort((a,b)=>b[1]*d.vector.get(b[0])-a[1]*d.vector.get(a[0])).map(([w])=>w).slice(0,5):[];
 const refs=uniq([...q.refs,...profile.likes]).map(id=>index.get(id)).filter(Boolean);
 const semanticRefs=refs.map(r=>({id:r.id,value:textAffinity(m,r),themes:(d?.themes||[]).filter(k=>byId.get(r.id)?.themeSet.has(k))})).sort((a,b)=>b.value-a.value);
 const refText=semanticRefs.length?semanticRefs.slice(0,3).reduce((s,r)=>s+r.value,0)/Math.min(3,semanticRefs.length):0;
 const signals=[];
 if(q.want.length)signals.push([legacy.mood,requested.length?.32:.45]);
 if(refs.length){const w=[.70,.38,.20][q.novelty]??.38;signals.push([legacy.familiar,w*.65],[refText,w*.35]);}
 if(requested.length)signals.push([Math.pow(themeFit,1.35),.72]);
 if(queryVector.size)signals.push([lexical,requested.length?.10:.34]);
 const sum=signals.reduce((s,[v,w])=>s+v*w,0),weight=signals.reduce((s,[v,w])=>s+w,0);
 const prior=legacy.value-(q.want.length?1-(refs.length?[.62,.38,.18][q.novelty]:0):0)*legacy.mood-(refs.length?[.62,.38,.18][q.novelty]:0)*legacy.familiar;
 return {...legacy,value:weight?sum/weight+prior:legacy.value,semantic:{themeMatches,themeFit,lexical,matchedWords,refText,reference:semanticRefs[0]||null}};
}
export function scoreDiscovery(m,q,profile={likes:[],seen:[]}){
 return scoreWith(m,q,profile,vector(q.terms||[]));
}
export function rankDiscovery(q,profile={likes:[],seen:[]},pool=movies){
 const queryVector=vector(q.terms||[]),hasSignals=queryVector.size||(q.themeWant||[]).length||q.refs.length||profile.likes.length;
 if(!hasSignals)return rankLegacy(q,profile,pool.filter(m=>matchesDiscovery(m,q)));
 const excluded=new Set([...q.refs,...profile.likes,...profile.seen]);
 const candidates=pool.filter(m=>!excluded.has(m.id)&&matchesDiscovery(m,q)).map(m=>scoreWith(m,q,profile,queryVector));
 const ordered=[],windows=new Map(candidates.map(c=>[c,new Float32Array(5)]));
 const penalty=[.015,.095,.30][q.novelty]??.095;
 while(candidates.length){
  const last=ordered.at(-1)?.m;
  let best=-Infinity,idx=0;
  for(let i=0;i<candidates.length;i++){
   const c=candidates[i],w=windows.get(c);
   if(last){const director=last.info?.director;w[(ordered.length-1)%5]=.70*tagSimilarity(last,c.m)+.30*textAffinity(last,c.m)+(director&&director===c.m.info?.director ? .18:0);}
   const value=c.value-penalty*Math.max(...w);
   if(value>best){best=value;idx=i;}
  }
  ordered.push(candidates.splice(idx,1)[0]);
 }
 return ordered;
}
export function discoveryCoverage(){return {documents:documents.length,terms:df.size,concepts:themeKeys.length,withThemes:documents.filter(d=>d.themes.length).length,editorialTitles:explicitById.size};}
