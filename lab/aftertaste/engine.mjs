import {movies,picks} from './collection.mjs?v=metadata3';
import {coLikes} from './neighbors.mjs';

export const index=new Map(movies.map(m=>[m.id,m]));
export const labels={
 doc:['Documentário','Documentary'],war:['Guerra','War'],western:['Faroeste','Western'],sport:['Esporte','Sport'],
 rom:['Romance','Romance'],com:['Comédia','Comedy'],drama:['Drama','Drama'],scifi:['Ficção científica','Sci-fi'],thrill:['Suspense','Thriller'],mystery:['Mistério','Mystery'],crime:['Crime','Crime'],action:['Ação','Action'],horror:['Terror','Horror'],animation:['Animação','Animation'],fantasy:['Fantasia','Fantasy'],adventure:['Aventura','Adventure'],family:['Família','Family'],music:['Música','Music'],br:['Brasil','Brazil'],
 light:['Leve','Light'],warm:['Aconchegante','Cozy'],inspire:['Inspirador','Inspiring'],tender:['Delicado','Tender'],sad:['Melancólico','Melancholic'],tense:['Tenso','Tense'],dark:['Sombrio','Dark'],odd:['Inusitado','Offbeat'],quiet:['Contemplativo','Contemplative'],fast:['Ritmo rápido','Fast-paced'],slow:['Ritmo lento','Slow-paced'],city:['Vida urbana','City life'],talk:['Bons diálogos','Dialogue'],nostalgia:['Nostalgia','Nostalgia'],travel:['Viagem','Travel'],friends:['Amizade','Friendship'],visual:['Fotografia','Cinematography'],end:['Final feliz','Happy ending'],classic:['Clássico','Classic'],modern:['Desde 2010','Since 2010'],couple:['Casal se forma','New couple'],romcom:['Comédia romântica','Romantic comedy'],reflect:['Para refletir','Thought-provoking']
};
export const genres=Object.keys(labels).slice(0,19);
export const tone=[...Object.keys(labels).slice(19,29),'reflect'];
export function norm(s){
 return s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
}
const extras={2:['harry e sally','when harry met sally'],4:['amelie poulain'],11:['10 coisas que odeio em voce'],14:['pride and prejudice'],20:['se meu apartamento falasse'],26:['singing in the rain'],30:['vertigo'],45:['fa yeung nin wa'],53:['brilho eterno'],56:['la la land'],57:['500 dias com ela'],69:['grand budapest hotel'],76:['senhor dos aneis','lord of the rings','lotr'],95:['seven'],108:['central do brasil'],110:['wall e','walle'],130:['portrait of a lady on fire','portrait de la jeune fille en feu','retrato de uma jovem em chamas'],134:['plus one'],141:['os rejeitados']};
const names=movies.flatMap(m=>[...new Set([m.en,m.pt,...(extras[m.id]||[])].map(norm))].filter(Boolean)
 .flatMap(t=>[[t+' '+m.year,m.id],[t,m.id]])).sort((a,b)=>b[0].length-a[0].length);
const ambiguous=new Set(['after','fall','smile','yesterday','nope','sorria','friends','adolescence','adolescencia']);
const patterns={
 reflect:'(?:me |te |nos )?(?:deix[ea]|deixem|deixam) pensando|(?:me |nos )?(?:faca|facam|faz|fazer) (?:pensar|refletir)|(?:para|pra) (?:pensar(?! (?:na|no|nas|nos|em) )|refletir)|reflexiv[oa]s?|thought provoking|makes? (?:me|you|us) think|something to think about|(?:keeps?|leaves?|gets?) (?:me|you|us) thinking|food for thought',
 doc:'documentario[s]?|documentary|documentaries',war:'guerra|war',western:'faroeste|western[s]?',sport:'esporte[s]?|sport[s]?',
 rom:'romcom|rom com|romance[s]?|romantica[s]?|romantico[s]?|romantic|amor|apaixonar|love story|love again|believe in love|fall in love|casal|comedia romantica',
 com:'romcom|rom com|comedia[s]?|comedy|comedies|engracado|engracada|divertido|rir|dar risada[s]?|funny|laugh|hilario|hilarious|humor',
 drama:'drama[s]?|dramatic[oa]?|dramatic',thrill:'suspense|thriller[s]?|suspenseful',mystery:'misterio|mystery|detetive|investigacao|detective|whodunit|plot twist|reviravolta[s]?|mind bending|quebra cabeca',crime:'crime|policial|criminoso|gangster',action:'acao|action|adrenalina',horror:'terror|horror|scary|assustador|sustos?',scifi:'ficcao(?: cientifica)?|sci fi|scifi|science fiction|futurista|espaco|space',animation:'animacao|animado|desenho|animation|animated|anime|animes',fantasy:'fantasia|fantasy|magic[oa]|magical',adventure:'aventura|aventuras|adventure',family:'familia|family|criancas|kids|children',music:'musica[l]?|musicais|music|musicals?',br:'brasil|brasileir[oa]s?|nacional|brazilian|brazil',
 light:'leve[s]?|levinho|leveza|light|lighthearted|light hearted|easy watch|desligar|relaxar|relaxing|relax|sem drama pesado',
 warm:'quentinho|acolhedor|aconchegante|abraco|conforto|confortavel|comfort|cozy|cosy|comforting|feel good|feelgood|heartwarming|bem estar|feliz|sorriso|happy',
 inspire:'esperanca|esperancoso|hope|hopeful|uplifting|inspirador[a]?|inspiring|motiva[a-z]+|otimista|animar',
 tender:'delicad[oa]|sensivel|tender|carinhoso|sweet|fofo|gentle|doce',sad:'melancolia|melancholy|melancolic[oa]|melancholic|triste[s]?|sad|chorar|cry|crying|sofrer|heartbreak|heartbreaking|chore|destrua|agridoce|bittersweet',tense:'tenso|tensa|tensao|intens[ao]|tense|intense|edge of my seat|prenda|gripping|aflitivo',dark:'pesad[oa]|sombrio|sombria|dark|perturbador|heavy|violent[oa]?|violencia|violence',odd:'estranho|estranha|diferente|inusitad[oa]|offbeat|weird|unusual|surreal|fora do comum',quiet:'calm[ao]|tranquilo|tranquila|contemplativ[oa]|quiet|calm|reflective|introspectivo|meditativo|contemplative',fast:'agil|acelerad[oa]|ritmo rapido|fast paced|fast|eletrizante|dinamico|frenetico',slow:'lent[oa]|devagar|slow|slow paced|slow burn|sem pressa|desacelerar',city:'cidade|city|urbano|urbana|metropole|nova york|new york',talk:'dialogos?|conversas?|dialogue|conversation[s]?|banter|talky',friends:'amigos|amizade|amigas|friendship|friends',nostalgia:'nostalgia|nostalgic[oa]?|infancia|nostalgic',travel:'viagem|viajar|estrada|travel|road trip',visual:'fotografia|visual|visualmente|cinematography|aesthetic|visually',
 classic:'classic[oa]s?|antig[oa]s?|cinema antigo|old movies|classic[s]?|old hollywood',modern:'modern[oa]?|recente[s]?|recent|contemporary',
 couple:'casal se forma|se apaixonam|formacao do casal|forme o casal|formasse o casal|friends to lovers|fall in love|viram um casal|casal se formando'
};
const arc=new Set([1,2,4,6,7,8,10,11,13,14,21,22,24,26,29,45,53,54,55,56,57,74,110,130,133,134]);
// Editorial mood, separate from pace. Only affects requests that mention it,
// so it cannot alter genre filters or the reference experiment's similarities.
const reflective=new Set([
 '12 Angry Men','Vertigo','Tokyo Story','Paris, Texas','Wings of Desire','In the Mood for Love',
 'Before Sunrise','Before Sunset','Before Midnight','Eternal Sunshine of the Spotless Mind',
 'Her','Interstellar','Arrival','Inception','The Matrix','Ex Machina','2001: A Space Odyssey',
 'Memento','The Prestige','Get Out','City of God','The Second Mother','Moonlight','Whiplash',
 'Blade Runner 2049','Parasite','Portrait of a Lady on Fire','Past Lives','Perfect Days','Aftersun',
 '8½','Akira','Anatomy of a Fall','Annihilation','Being John Malkovich','Bicycle Thieves',
 'Blade Runner','Citizen Kane','Drive My Car','La Jetée','Persona','Poor Things','Snowpiercer',
 'The Seventh Seal','The Substance','Twelve Monkeys','V for Vendetta','Woman in the Dunes'
]);
export const has=(m,k)=>k==='reflect'?reflective.has(m.en):k==='romcom'?m.tags.includes('rom')&&m.tags.includes('com'):k==='classic'?m.year<1980:k==='modern'?m.year>=2010:k==='couple'?arc.has(m.id)||m.tags.includes('couple'):m.tags.includes(k);
export const blank=()=>({must:[],want:[],avoid:[],refs:[],blocked:[],limit:0,after:0,before:0,novelty:1,detected:false});
const neg=/(?:^| )(?:sem|nada de|evitar|evite|nao gosto de|nao quero|nao tenha|nao seja|menos|no|avoid|not|nothing|without|dont want|dont like|nao curto)(?: (?:nenhum|nenhuma|de|um|uma|muito|algo|nada|filmes?|que|me|faca|a|any|that|will|a film|too|to|something|more|movies?)){0,4} $/;
const distinct=a=>Array.from(new Set(a));
export function parse(text){
 const q=blank();
 let s=' '+norm(text)+' ';
 // "no" is a Portuguese preposition as well as an English negation.
 s=s.replace(/\bno (brasil|espaco|futuro|passado|estilo|ritmo|clima|amor|natal)\b/g,'em $1');
 for(const [name,id] of names){
  const token=' '+name+' ';
  const at=s.indexOf(token);
  if(at<0)continue;
  const before=s.slice(0,at+1);
  if((name.length<=3||ambiguous.has(name))&&!/(?:like|love|amei|adoro|tipo|de|como|filme|vi|movie|gosto|inspirado em|similar to) $/.test(before)&&s.trim()!==name)continue;
  if(neg.test(before)||/(?:ja vi|assisti|already seen|watched|odeio) $/.test(before))q.blocked.push(id);
  else q.refs.push(id);
  s=s.split(token).join(' ');
 }
 q.refs=distinct(q.refs);q.blocked=distinct(q.blocked);
 const happy=/\b(?:sem (?:um )?(?:fim|final|desfecho) (?:triste|tragico|amargo|ruim)|nada de (?:final triste|tragedia)|(?:nao quero|sem) (?:um )?(?:romance tragico|tragedia|sofrer|chorar|final tragico|final triste)|nao (?:me )?(?:faca|quero) chorar|nao termine mal|termine bem|acabe bem|happily ever after|sem finais tristes|no sad endings?|no tragic ending|nothing tragic|dont want to cry|without a sad ending|ends well)\b/g;
 if(/\b(?:sem final feliz|no happy endings?|nao quero final feliz)\b/.test(s)){
  q.avoid.push('end');s=s.replace(/\b(?:sem final feliz|no happy endings?|nao quero final feliz)\b/g,' ');
 }
 s=s.replace(/\b(?:sem|nada de|nao quero|no|without|avoid|not a) (?:uma? |a )?(?:comedia romantica|romantic comedy|rom com|romcom)\b/g,()=>{q.avoid.push('romcom');return ' '});
 s=s.replace(/\b(?:sem drama pesado|nothing heavy|sem nada pesado|nada pesado)\b/g,()=>{q.avoid.push('dark','tense','horror');return ' '});
 s=s.replace(/\b(?:sem terror (?:ou|e|nem) suspense|no horror or thrillers?)\b/g,()=>{q.avoid.push('thrill','horror');return ' '});
 s=s.replace(happy,()=>{q.must.push('end');return ' '});
 s=s.replace(/\b(?:(?:desfecho|fim|final) feliz|finais felizes|happy endings?|felizes para sempre)\b/g,()=>{q.must.push('end');return ' '});
 s=s.replace(/\b(?:sem (?:tristeza|sofrimento)|nada triste|nothing sad|not sad|no tears|nao quero nada triste|sem nenhuma tristeza)\b/g,()=>{q.avoid.push('sad');return ' '});
 if(/\b(?:sair da zona|surpreenda|surprise me|fora da bolha|experimentar|algo novo|inesperado|explore)\b/.test(s))q.novelty=2;
 if(/\b(?:mais do mesmo|parecido|similar to|familiar|parecido com)\b/.test(s))q.novelty=0;
 if(/\b(?:acreditar (?:em|no) amor|believe in love)\b/.test(s)){q.must.push('rom');q.want.push('warm','tender');}
 // Match the whole duration, including compact forms like 1h45min.
 const length=s.match(/\b(\d{1,3}|uma|duas|one|two|three|tres)\s*(?:(h(?:oras?|ours?|rs?)?)(?:\s*(?:(?:(?:e|and)\s+)?([0-5]?\d)(?:\s*(?:minutos?|minutes?|mins?|m))?|(e meia|and a half)))?|minutos?|minutes?|mins?)\b/);
 if(length){
  const n=Number(length[1])||({uma:1,duas:2,one:1,two:2,three:3,tres:3})[length[1]]||0;
  const minutes=length[2]?60*n+(length[4]?30:Number(length[3]||0)):n;
  const strict=/(?:menos de|under|less than|shorter than) $/.test(s.slice(0,length.index));
  q.limit=Math.max(1,minutes-Number(strict));
 }else if(/\b(?:curto|curtinho|short movie|short film)\b/.test(s))q.limit=100;
 const decade=s.match(/\b(?:anos |decada de |the )((?:19|20)?[2-9]0|2000|2010)s?\b(?!\s*(?:min|hora|h\b))/)||s.match(/\b((?:19|20)?[2-9]0|2000|2010)s\b/);
 if(decade){let y=Number(decade[1]);if(y<100)y+=1900;q.after=y;q.before=y+9;}
 const pre=s.match(/\b(?:antes de|before) ((?:19|20)\d\d)\b/),post=s.match(/\b(?:depois de|after|desde|since) ((?:19|20)\d\d)\b/);
 if(pre){q.before=+pre[1]-1;q.after=0}
 if(post){q.after=+post[1]+(/desde|since/.test(post[0])?0:1);q.before=0}
 for(const [k,re] of Object.entries(patterns)){
  const reg=new RegExp('\\b(?:'+re+')\\b','g');
  for(const m of s.matchAll(reg)){
   const prefix=s.slice(0,m.index);
   if(neg.test(prefix)||(k==='reflect'&&/\bnao $/.test(prefix)))q.avoid.push(k);
   else if(genres.includes(k)||['classic','modern','couple'].includes(k))q.must.push(k);
   else q.want.push(k);
  }
 }
 if(q.must.includes('couple'))q.must.push('rom');

 for(const k of ['avoid','want','must'])q[k]=distinct(q[k]);
 q.must=q.must.filter(k=>!q.avoid.includes(k));
 q.want=q.want.filter(k=>!q.avoid.includes(k));
 q.detected=!!(q.must.length+q.want.length+q.avoid.length+q.refs.length+q.limit+q.blocked.length+q.after+q.before+Math.abs(q.novelty-1));
 return q;
}
export function match(m,q){
 return q.must.every(k=>has(m,k))&&!q.avoid.some(k=>has(m,k))&&(!q.limit||(m.min>0&&m.min<=q.limit))&&(!q.after||m.year>=q.after)&&(!q.before||m.year<=q.before)&&!q.blocked.includes(m.id);
}
const features=m=>m.tags.filter(k=>k!=='end'&&k!=='couple');
const pos=new Map(movies.map((m,i)=>[m.id,i]));
const similarities=movies.map(()=>new Float64Array(movies.length).fill(-1));
function likeness(a,b){
 const i=pos.get(a.id),j=pos.get(b.id);
 if(similarities[i][j]>=0)return similarities[i][j];
 const a1=features(a),b1=features(b);
 const common=a1.filter(x=>b1.includes(x));
 return similarities[i][j]=similarities[j][i]=common.length/Math.sqrt(a1.length*b1.length);
}
export function score(m,q,profile){
 const aff=distinct([...q.refs,...profile.likes]).map(i=>index.get(i)).filter(Boolean).map(f=>{
   const [collab,n]=coLikes[Math.min(f.id,m.id)+'-'+Math.max(f.id,m.id)]||[0,0];
   const content=likeness(m,f);
   return {id:f.id,common:features(m).filter(k=>f.tags.includes(k)),collab,n,content,value:n ? .7*content+.3*collab : content};
 }).sort((a,b)=>b.value-a.value);
 const parts=q.want.filter(k=>has(m,k));
 const mood=q.want.length?parts.length/q.want.length:0;
 const familiar=aff.length?aff.slice(0,3).reduce((s,a)=>s+a.value,0)/Math.min(3,aff.length):0;
 const base=[2,4,10,14,133,8,1,45,26,128,80,131,107,123,22,11,66,43,117,134,75];
 const prior=base.includes(m.id)?1-base.indexOf(m.id)/base.length:.04;
 const wt=aff.length?[.62,.38,.18][q.novelty]:0;
 const value=(q.want.length?1-wt:0)*mood+wt*familiar+.045*prior;
 return {m,aff,parts,mood,familiar,value};
}
export function rank(q,profile={likes:[],seen:[]},pool=movies){
 const avoid=new Set([...profile.seen,...profile.likes,...q.refs]);
 const candidates=pool.filter(m=>match(m,q)&&!avoid.has(m.id)).map(m=>score(m,q,profile));
 const ordered=[];
 const penalty=[.015,.095,.34][q.novelty];
 // Keep a five-item window per candidate instead of rescoring all five neighbors.
 const windows=new Map(candidates.map(c=>[c,new Float64Array(5)]));
 while(candidates.length){
  const last=ordered.at(-1)?.m;
  let best=-Infinity,idx=0;
  candidates.forEach((c,i)=>{
    const w=windows.get(c);
    if(last)w[(ordered.length-1)%5]=likeness(last,c.m)+(last.dir&&last.dir===c.m.dir ? .3 : 0);
    const near=Math.max(w[0],w[1],w[2],w[3],w[4]);
    const v=c.value-penalty*near;
    if(v>best){idx=i;best=v}
  });
  ordered.push(candidates.splice(idx,1)[0]);
 }
 return ordered;
}

// Only mix already eligible candidates. A personal pick can take a slot
// among near ties, never at the cost of a better match for the requested mood.
export function spotlight(rows,width){
 const items=rows.slice(),selected=new Set();
 for(let start=0;start<items.length;start+=width){
  const end=Math.min(start+width,items.length),page=items.slice(start,end);
  const eligible=row=>picks.has(row.m.id)&&(!page[0].parts.length||row.mood>=page[0].mood);
  const found=page.filter(eligible).slice(0,2);
  if(!found.length){
   const threshold=page.at(-1).value-.05;
   const next=items.findIndex((row,i)=>i>=end&&row.value>=threshold&&eligible(row));
   if(next>=0){
    const [pick]=items.splice(next,1);
    items.splice(Math.min(start+2,end-1),0,pick);
    found.push(pick);
   }
  }
  for(const item of found)selected.add(item.m.id);
 }
 return items.map(row=>({...row,highlight:selected.has(row.m.id)}));
}
