/* Phase 1: title-specific metadata verified against linked sources.
 * Editorial notes are original; country/language lists reflect the consulted editions.
 * Leave absent facts unknown, and never infer an ending from tone. */
const records = [
 [
  "tt0056801",
  "Federico Fellini",
  "Otto e mezzo",
  [
   "IT",
   "FR"
  ],
  [
   "it"
  ],
  "feature",
  "https://www.criterion.com/films/150-8",
  "Um cineasta sem direção para seu próximo filme se perde entre lembranças, fantasias e as exigências de quem o cerca.",
  "A filmmaker unable to move forward with his latest project slips between memory, fantasy and the demands of his entourage."
 ],
 [
  "tt0101985",
  "Edward Yang",
  null,
  [
   "TW"
  ],
  [
   "cmn",
   "nan"
  ],
  "feature",
  "https://www.criterion.com/films/28596-a-brighter-summer-day",
  "Em Taiwan nos anos 1960, a vida de um adolescente se entrelaça com amizades, conflitos familiares e um país em transformação.",
  "A teenager in 1960s Taiwan navigates friendships, family tensions and the uncertainty of a society in transition."
 ],
 [
  "tt0115940",
  "Éric Rohmer",
  null,
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/29650-a-tale-of-summer",
  "Nas férias à beira-mar, um jovem músico oscila entre três possibilidades amorosas e as próprias hesitações.",
  "During a seaside holiday, a young musician finds himself caught between three romantic possibilities and his own indecision."
 ],
 [
  "tt0092593",
  "Louis Malle",
  "Au revoir les enfants",
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/549-au-revoir-les-enfants",
  "Dois meninos constroem uma amizade num internato francês durante a ocupação nazista, onde a confiança adquire um peso inesperado.",
  "Two boys form a friendship at a French boarding school under Nazi occupation, where trust takes on unexpected significance."
 ],
 [
  "tt0061395",
  "Luis Buñuel",
  "Belle de jour",
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/27949-belle-de-jour",
  "Uma mulher casada mantém uma vida secreta que desafia as fronteiras entre convenção social, desejo e fantasia.",
  "A married woman leads a secret life that blurs the boundaries of social convention, desire and fantasy."
 ],
 [
  "tt0040522",
  "Vittorio De Sica",
  null,
  [
   "IT"
  ],
  [
   "it"
  ],
  "feature",
  "https://www.criterion.com/films/210-bicycle-thieves",
  "Pelas ruas da Roma do pós-guerra, um pai e seu filho procuram a bicicleta da qual depende seu sustento.",
  "A father and son wander through postwar Rome searching for the bicycle on which their livelihood depends."
 ],
 [
  "tt0060802",
  "Jiří Menzel",
  null,
  [
   "CSK"
  ],
  [
   "cs"
  ],
  "feature",
  "https://www.criterion.com/films/212",
  "Numa pequena estação ferroviária, os dilemas de um jovem aprendiz contrastam com a guerra que atravessa seu cotidiano.",
  "At a rural railway station, a young apprentice's personal dilemmas unfold against the shadow of wartime occupation."
 ],
 [
  "tt14039582",
  "Ryusuke Hamaguchi",
  null,
  [
   "JP"
  ],
  [
   "ja",
   "en",
   "ko",
   "kvk",
   "de",
   "cmn",
   "tl",
   "id",
   "ms"
  ],
  "feature",
  "https://www.criterion.com/films/32441-drive-my-car",
  "Durante os ensaios de uma peça em Hiroshima, um diretor de teatro e sua motorista encontram espaço para conversar sobre o luto.",
  "While rehearsing a play in Hiroshima, a theatre director and his driver find room to confront grief through conversation."
 ],
 [
  "tt0056058",
  "Masaki Kobayashi",
  null,
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.criterion.com/films/743-harakiri",
  "Um samurai sem senhor chega à residência de um clã, colocando em questão as ideias de honra e hierarquia.",
  "A masterless samurai arrives at a clan's estate, challenging its assumptions about honor and hierarchy."
 ],
 [
  "tt0056119",
  "Chris Marker",
  "La Jetée",
  [
   "FR"
  ],
  [
   "fr"
  ],
  "short",
  "https://www.criterion.com/films/329-la-jet-e",
  "Fotografias imóveis constroem uma ficção científica sobre a persistência das lembranças e a possibilidade de atravessar o tempo.",
  "Still photographs form a science-fiction meditation on the endurance of memory and the possibility of crossing time."
 ],
 [
  "tt0041154",
  "Yasujiro Ozu",
  "Banshun",
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.criterion.com/films/298-late-spring",
  "Uma filha e seu pai viúvo precisam lidar com as expectativas de casamento e com a possibilidade de uma nova vida familiar.",
  "A daughter and her widowed father must face expectations of marriage and the possibility of a changing family life."
 ],
 [
  "tt0058985",
  "Agnès Varda",
  "Le bonheur",
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/525-le-bonheur",
  "A aparente harmonia de uma família é confrontada pelo desejo de um homem por outra relação, sob cores luminosas e música clássica.",
  "A family's apparent harmony meets a man's desire for another relationship, framed by radiant colors and classical music."
 ],
 [
  "tt0022080",
  "Mário Peixoto",
  "Limite",
  [
   "BR"
  ],
  [
   "zxx"
  ],
  "feature",
  "https://www.criterion.com/films/28407-limite",
  "Três pessoas à deriva no mar revisitam suas vidas por meio de imagens, recordações e fragmentos do passado.",
  "Three people adrift at sea revisit their lives through images, memories and fragments of the past."
 ],
 [
  "tt0060827",
  "Ingmar Bergman",
  "Persona",
  [
   "SE"
  ],
  [
   "sv"
  ],
  "feature",
  "https://www.criterion.com/films/28491-persona",
  "Uma atriz que deixou de falar e a enfermeira que cuida dela se isolam numa ilha, onde suas identidades começam a se confundir.",
  "An actress who has stopped speaking and the nurse caring for her retreat to an island, where their identities begin to blur."
 ],
 [
  "tt0254686",
  "Michael Haneke",
  null,
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/28739-the-piano-teacher",
  "Uma professora de piano vive sob forte controle emocional até que a aproximação de um aluno altera o equilíbrio de sua rotina.",
  "A piano teacher lives under intense emotional pressure until a student's interest unsettles the balance of her daily life."
 ],
 [
  "tt0040725",
  "Michael Powell, Emeric Pressburger",
  "The Red Shoes",
  [
   "GB"
  ],
  [
   "en",
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/233-the-red-shoes",
  "Uma bailarina ascendente enfrenta as exigências de sua arte e a tensão entre ambição profissional e afeto.",
  "A rising ballerina confronts the demands of her art and the tension between creative ambition and affection."
 ],
 [
  "tt0058625",
  "Hiroshi Teshigahara",
  "Suna no onna",
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.criterion.com/films/826-woman-in-the-dunes",
  "Um entomologista em viagem passa a noite numa casa entre dunas, onde a rotina e o isolamento assumem uma dimensão inquietante.",
  "A traveling entomologist spends the night in a home among sand dunes, where routine and isolation take on unsettling dimensions."
 ],
 [
  "tt0047445",
  "Kenji Mizoguchi",
  null,
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.criterion.com/films/823-sansho-the-bailiff",
  "No Japão feudal, uma família separada pela injustiça precisa preservar a própria humanidade diante da opressão.",
  "In feudal Japan, a family torn apart by injustice struggles to preserve its humanity under oppression."
 ],
 [
  "tt0050976",
  "Ingmar Bergman",
  null,
  [
   "SE"
  ],
  [
   "sv"
  ],
  "feature",
  "https://www.criterion.com/films/173",
  "Um cavaleiro retorna das Cruzadas a uma terra assolada pela peste e confronta questões de fé, mortalidade e sentido.",
  "A knight returns from the Crusades to a plague-stricken land and confronts questions of faith, mortality and meaning."
 ],
 [
  "tt0247380",
  "Agnès Varda",
  null,
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/30368-the-gleaners-and-i",
  "Varda encontra pessoas que recolhem o que a sociedade descarta e reflete sobre consumo, envelhecimento e o próprio ato de filmar.",
  "Varda meets people who recover what others discard and reflects on consumption, aging and the act of filmmaking."
 ],
 [
  "tt0057012",
  "Stanley Kubrick",
  null,
  [
   "US",
   "GB"
  ],
  [
   "en"
  ],
  "feature",
  "https://www.criterion.com/films/28822",
  "A possibilidade de uma catástrofe nuclear expõe, pela sátira, o absurdo das instituições e dos jogos de poder da Guerra Fria.",
  "The threat of nuclear catastrophe becomes a satire of Cold War institutions, bureaucracy and the absurdity of power."
 ],
 [
  "tt0019254",
  "Carl Theodor Dreyer",
  null,
  [
   "FR"
  ],
  [
   "zxx"
  ],
  "feature",
  "https://www.criterion.com/films/228-the-passion-of-joan-of-arc",
  "O julgamento de Joana d'Arc é observado por primeiros planos que tornam palpável a tensão entre consciência individual e autoridade.",
  "Joan of Arc's trial unfolds through intimate close-ups that capture the tension between individual conscience and institutional authority."
 ],
 [
  "tt0051201",
  "Billy Wilder",
  "Witness for the Prosecution",
  [
   "US"
  ],
  [
   "en"
  ],
  "feature",
  "https://www.bfi.org.uk/film/4684f435-cd15-59ed-976d-898d8c720cab/witness-for-the-prosecution",
  "Um advogado assume a defesa de um acusado de assassinato, num drama de tribunal em que cada depoimento altera as suspeitas.",
  "A lawyer defends a man accused of murder in a courtroom drama where every testimony reshapes suspicion."
 ],
 [
  "tt0047478",
  "Akira Kurosawa",
  "Shichinin no samurai",
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.criterion.com/films/165-seven-samurai",
  "Uma aldeia ameaçada recruta sete guerreiros, dando origem a uma história sobre cooperação, coragem e a distância entre classes.",
  "A threatened village recruits seven warriors, beginning a story of cooperation, courage and the distance between social classes."
 ],
 [
  "tt0089881",
  "Akira Kurosawa",
  "Ran",
  [
   "JP",
   "FR"
  ],
  [
   "ja"
  ],
  "feature",
  "https://www.bfi.org.uk/film/83e5a91d-a298-5a21-9dee-e44ff79fec7d/ran",
  "Um senhor feudal divide seu domínio entre os filhos, num épico que reimagina Shakespeare por meio de rivalidade, cor e tragédia.",
  "A feudal lord divides his domain among his sons in an epic that reimagines Shakespeare through rivalry, color and tragedy."
 ],
 [
  "tt0043014",
  "Billy Wilder",
  "Sunset Boulevard",
  [
   "US"
  ],
  [
   "en"
  ],
  "feature",
  "https://www.bfi.org.uk/film/f43ad3dd-1b5b-5f19-aa10-5f29d8f33da2/sunset-blvd",
  "Um roteirista em dificuldades cruza o caminho de uma antiga estrela do cinema mudo, entre ilusões de fama e promessas de retorno.",
  "A struggling screenwriter crosses paths with a former silent-film star, amid illusions of fame and dreams of a comeback."
 ],
 [
  "tt0283283",
  "Hou Hsiao-hsien",
  "Qian xi man bo",
  [
   "TW",
   "FR"
  ],
  [
   "cmn",
   "ja",
   "en"
  ],
  "feature",
  "https://www.mfah.org/events/millennium-mambo",
  "Entre luzes de neon e música eletrônica, uma jovem atravessa noites de Taipei em busca de autonomia e pertencimento.",
  "Amid neon lights and electronic music, a young woman drifts through Taipei's nights in search of independence and belonging."
 ],
 [
  "tt0245574",
  "Alfonso Cuarón",
  "Y tu mamá también",
  [
   "MX"
  ],
  [
   "es"
  ],
  "feature",
  "https://www.criterion.com/films/28005-y-tu-mam-tambi-n",
  "Uma viagem de carro pelo México aproxima dois amigos e uma mulher mais velha, entre descobertas e tensões sociais.",
  "A road trip across Mexico brings two friends and an older woman together amid personal discoveries and social tensions."
 ],
 [
  "tt0117905",
  "Peter Ho-sun Chan",
  null,
  [
   "HK"
  ],
  [
   "yue"
  ],
  "feature",
  "https://www.filmarchive.gov.hk/en/web/hkfa/2026/peter-ho-sun-chan/pe-event-2026-peter-ho-sun-chan-fs-film01.html",
  "Dois recém-chegados a Hong Kong criam um vínculo enquanto tentam conciliar ambições, saudade e uma cidade em transformação.",
  "Two newcomers to Hong Kong develop a bond as they reconcile ambition, longing and life in a changing city."
 ],
 [
  "tt14561712",
  "Alice Rohrwacher",
  "La chimera",
  [
   "IT",
   "CH",
   "FR"
  ],
  [
   "it"
  ],
  "feature",
  "https://www.amka.ch/la-chimera-en/",
  "Um homem se junta a saqueadores de tumbas etruscas enquanto procura, nas marcas do passado, o vestígio de uma perda pessoal.",
  "A man joins Etruscan tomb raiders while searching the traces of the past for a personal loss."
 ],
 [
  "tt0468795",
  "Nobuhiro Yamashita",
  null,
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://miff.com.au/festival-archive/films/12389/linda-linda-linda",
  "Com poucos dias antes do festival escolar, uma banda de adolescentes recruta uma nova vocalista e aprende a tocar junta.",
  "With a school festival just days away, a teenage band recruits a new singer and learns how to play together."
 ],
 [
  "tt0102587",
  "Isao Takahata",
  null,
  [
   "JP"
  ],
  [
   "ja"
  ],
  "feature",
  "https://gkids.com/films/only-yesterday/",
  "Uma mulher de Tóquio visita o interior e revisita as lembranças da infância, repensando os desejos que moldaram sua vida adulta.",
  "A Tokyo woman visits the countryside and revisits childhood memories, reconsidering the dreams that shaped her adult life."
 ],
 [
  "tt0087884",
  "Wim Wenders",
  "Paris, Texas",
  [
   "DE",
   "FR",
   "US"
  ],
  [
   "en"
  ],
  "feature",
  "https://www.criterion.com/films/1502-pari",
  "Um homem que desapareceu tenta restabelecer os vínculos com sua família, atravessando paisagens que dão forma ao seu silêncio.",
  "A man who disappeared tries to reconnect with his family, crossing landscapes that give shape to his silence."
 ],
 [
  "tt8613070",
  "Céline Sciamma",
  null,
  [
   "FR"
  ],
  [
   "fr"
  ],
  "feature",
  "https://www.criterion.com/films/30469-portrait-of-a-lady-on-fire",
  "Uma pintora recebe a missão de retratar uma jovem sem que ela saiba, numa ilha onde o ato de observar se torna intimidade.",
  "A painter is commissioned to portray a young woman without her knowledge, on an island where observation becomes intimacy."
 ]
];

export const verifiedMetadata = Object.fromEntries(records.map(([imdb,director,originalTitle,countries,languages,format,source,pt,en])=>[imdb,{director,originalTitle,countries,languages,format,source,note:[pt,en]}]));
const groups={
 genres:['doc','war','western','sport','rom','com','drama','scifi','thrill','mystery','crime','action','horror','animation','fantasy','adventure','family','music'],
 mood:['light','warm','inspire','tender','sad','tense','dark','odd','quiet'],
 themes:['city','nostalgia','travel','friends','family','music'],
 style:['fast','slow','talk','visual'],
 origin:['br']
};
// Length categories are not claims about the production format. The null runtimes in the
// existing collection explicitly identify miniseries. A title-specific verified format wins.
export function enrichFilm(movie){
 const known=verifiedMetadata[movie.imdb];
 const grouped=Object.fromEntries(Object.entries(groups).map(([key,codes])=>[key,movie.tags.filter(tag=>codes.includes(tag))]));
 const lengthBand=movie.min==null?null:movie.min<40?'short-length':'feature-length';
 const format=known?.format||(movie.min==null?'miniseries':null);
 return {...movie,info:{
  ...grouped,format,lengthBand,decade:Math.floor(movie.year/10)*10,
  director:known?.director||movie.dir||null,
  originalTitle:known?.originalTitle||null,
  countries:known?.countries||[],
  languages:known?.languages||[],
  note:known?.note||movie.blurb||null,
  source:known?.source||null,
  // Editorial recommendation signals, deliberately NOT rendered in spoiler-free metadata.
  ending:movie.tags.includes('end')?'happy':null,
  couple:movie.tags.includes('couple')?true:null
 }};
}
export function metadataCoverage(movies){
 const count=predicate=>movies.filter(m=>predicate(m.info)).length;
 return {total:movies.length,profiles:count(i=>i.genres.length+i.mood.length+i.themes.length+i.style.length>0),
  directors:count(i=>!!i.director),notes:count(i=>!!i.note),countries:count(i=>i.countries.length>0),
  languages:count(i=>i.languages.length>0),originalTitles:count(i=>!!i.originalTitle),verified:count(i=>!!i.source)};
}
export function metadataSearch(m){
 return [m.en,m.pt,m.info.originalTitle,m.info.director,m.year].filter(v=>v!=null).join(' ');
}
