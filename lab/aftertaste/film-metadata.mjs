import {catalogNotesB} from './catalog-notes-b.mjs?v=metadata5';
import {catalogNotesC} from './catalog-notes-c.mjs?v=metadata5';
import {catalogNotesA} from './catalog-notes-a.mjs?v=metadata5';
import {tasteEditorial} from './taste-editorial.mjs?v=metadata5';
/* Catalog enrichment. Facts from exact IMDb ID + year, or unique title/year
 * and compatible runtime where no external ID is available. Editorial entries
 * are manually compiled, not independently verified in full. Notes are original.
 * Unknown fields remain empty; no ending is inferred from mood. */
const manualRecords=[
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
  "Uma pintora recebe a missão de retratar uma jovem sem que ela saiba, numa ilha onde o ato de observar se torna intimidade.",
  "A painter is commissioned to portray a young woman without her knowledge, on an island where observation becomes intimacy."
 ]
];
export const editorialMetadata=Object.fromEntries(manualRecords.map(([imdb,director,originalTitle,countries,languages,format,pt,en])=>[imdb,{director,originalTitle,countries,languages,format,note:[pt,en]}]));
const datasetRecords=[
["tt0112471","Richard Linklater","Before Sunrise",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/76-before-sunrise"],
["tt0098635","Rob Reiner","When Harry Met Sally...",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/639-when-harry-met-sally"],
["tt0119738","P.J. Hogan",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0119738/"],
["tt0211915","Jean-Pierre Jeunet","Le Fabuleux Destin d'Amélie Poulain",["FR"],["fr"],"tmdb-title-year","https://www.themoviedb.org/movie/194-le-fabuleux-destin-d-amelie-poulain"],
["tt0314331","Richard Curtis","Love Actually",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/508-love-actually"],
["tt0108160","Nora Ephron","Sleepless in Seattle",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/858-sleepless-in-seattle"],
["tt0128853","Nora Ephron",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0128853/"],
["tt0125439","Roger Michell","Notting Hill",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/509-notting-hill"],
["tt0147800","Gil Junger",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0147800/"],
["tt1570728","Glenn Ficarra",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1570728/"],
["tt2194499","Richard Curtis",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt2194499/"],
["tt0414387","Joe Wright",null,["FR"],["en"],"imdb-id","https://www.imdb.com/title/tt0414387/"],
["tt0441773","Mark Osborne",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0441773/"],
["tt0053604","Billy Wilder","The Apartment",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/284-the-apartment"],
["tt0021749","Charlie Chaplin","City Lights",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/901-city-lights"],
["tt0025316","Frank Capra",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0025316/"],
["tt0046250","William Wyler","Roman Holiday",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/804-roman-holiday"],
["tt0045152","Stanley Donen, Gene Kelly","Singin' in the Rain",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/872-singin-in-the-rain"],
["tt0053291","Billy Wilder","Some Like It Hot",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/239-some-like-it-hot"],
["tt0034583","Michael Curtiz",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0034583/"],
["tt0037558","David Lean","Brief Encounter",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/851-brief-encounter"],
["tt0052357","Alfred Hitchcock","Vertigo",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/426-vertigo"],
["tt0047396","Alfred Hitchcock","Rear Window",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/567-rear-window"],
["tt0050083","Sidney Lumet","12 Angry Men",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/389-12-angry-men"],
["tt0038650","Frank Capra","It's a Wonderful Life",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1585-it-s-a-wonderful-life"],
["tt0087884","Wim Wenders","Paris, Texas",["DE"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/655-paris-texas"],
["tt0093191","Wim Wenders","Der Himmel über Berlin",["DE"],["de"],"tmdb-title-year","https://www.themoviedb.org/movie/144-der-himmel-uber-berlin"],
["tt0245429","Hayao Miyazaki","千と千尋の神隠し",["JP"],["ja"],"tmdb-title-year","https://www.themoviedb.org/movie/129"],
["tt0347149","Hayao Miyazaki",null,["JP"],["ja"],"imdb-id","https://www.imdb.com/title/tt0347149/"],
["tt0118694","Wong Kar-Wai","花樣年華",["HK"],["yue"],"tmdb-title-year","https://www.themoviedb.org/movie/843"],
["tt0335266","Sofia Coppola","Lost in Translation",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/153-lost-in-translation"],
["tt0381681","Richard Linklater","Before Sunset",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/80-before-sunset"],
["tt2209418","Richard Linklater",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2209418/"],
["tt0338013","Michel Gondry","Eternal Sunshine of the Spotless Mind",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/38-eternal-sunshine-of-the-spotless-mind"],
["tt1798709","Spike Jonze",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1798709/"],
["tt1022603","Marc Webb",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1022603/"],
["tt1605783","Woody Allen",null,["ES"],["en"],"imdb-id","https://www.imdb.com/title/tt1605783/"],
["tt0458352","David Frankel","The Devil Wears Prada",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/350-the-devil-wears-prada"],
["tt0359950","Ben Stiller",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0359950/"],
["tt0449059","Jonathan Dayton, Valerie Faris","Little Miss Sunshine",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/773-little-miss-sunshine"],
["tt2278388","Wes Anderson",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2278388/"],
["tt0446029","Edgar Wright",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0446029/"],
["tt0088763","Robert Zemeckis","Back to the Future",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/105-back-to-the-future"],
["tt0120737","Peter Jackson","The Lord of the Rings: The Fellowship of the Ring",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/120-the-lord-of-the-rings-the-fellowship-of-the-ring"],
["tt0093779","Rob Reiner",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0093779/"],
["tt0816692","Christopher Nolan",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0816692/"],
["tt1375666","Christopher Nolan",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1375666/"],
["tt0133093","Lana Wachowski, Lilly Wachowski","The Matrix",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/603-the-matrix"],
["tt3659388","Ridley Scott",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3659388/"],
["tt0062622","Stanley Kubrick","2001: A Space Odyssey",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/62-2001-a-space-odyssey"],
["tt0111161","Frank Darabont",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0111161/"],
["tt0114369","David Fincher","Se7en",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/807-se7en"],
["tt1130884","Martin Scorsese",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1130884/"],
["tt0482571","Christopher Nolan","The Prestige",["GB","US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1124-the-prestige"],
["tt2267998","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2267998/"],
["tt0078748","Ridley Scott","Alien",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/348-alien"],
["tt0317248","Fernando Meirelles","Cidade de Deus",["BR"],["pt"],"tmdb-title-year","https://www.themoviedb.org/movie/598-cidade-de-deus"],
["tt0140888","Walter Salles","Central do Brasil",["BR"],["pt"],"tmdb-title-year","https://www.themoviedb.org/movie/666-central-do-brasil"],
["tt3742378","Anna Muylaert",null,["BR"],["pt"],"imdb-id","https://www.imdb.com/title/tt3742378/"],
["tt0910970","Andrew Stanton",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0910970/"],
["tt2096673","Pete Docter",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2096673/"],
["tt0382932","Brad Bird",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0382932/"],
["tt2582802","Damien Chazelle",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2582802/"],
["tt0130827","Tom Tykwer","Lola rennt",["DE"],["de"],"tmdb-title-year","https://www.themoviedb.org/movie/104-lola-rennt"],
["tt1179933","Dan Trachtenberg",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1179933/"],
["tt0337563","Gary Winick",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0337563/"],
["tt0974661","Burr Steers",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0974661/"],
["tt0056801","Federico Fellini","8½",["IT"],["it"],"tmdb-title-year","https://www.themoviedb.org/movie/422-8"],
["tt0120623","John Lasseter",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0120623/"],
["tt0080339","Jerry Zucker, David Zucker, Jim Abrahams","Airplane!",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/813-airplane"],
["tt0094625","Katsuhiro Otomo","AKIRA",["JP"],["ja"],"tmdb-title-year","https://www.themoviedb.org/movie/149-akira"],
["tt0103639","Ron Clements, John Musker","Aladdin",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/812-aladdin"],
["tt0103644","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0103644/"],
["tt0118583","Jean-Pierre Jeunet",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0118583/"],
["tt0090605","James Cameron","Aliens",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/679-aliens"],
["tt0074119","Alan J. Pakula","All the President's Men",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/891-all-the-president-s-men"],
["tt0144084","Mary Harron","American Psycho",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1359-american-psycho"],
["tt0478970","Peyton Reed",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0478970/"],
["tt0078788","Francis Ford Coppola","Apocalypse Now",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/28-apocalypse-now"],
["tt2395427","Joss Whedon",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2395427/"],
["tt0072684","Stanley Kubrick",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt0072684/"],
["tt0096895","Tim Burton",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0096895/"],
["tt0372784","Christopher Nolan",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0372784/"],
["tt2975590","Zack Snyder",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2975590/"],
["tt0120601","Spike Jonze","Being John Malkovich",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/492-being-john-malkovich"],
["tt0061395","Luis Buñuel","Belle de jour",["FR"],["fr"],"tmdb-title-year","https://www.themoviedb.org/movie/649-belle-de-jour"],
["tt2245084","Don Hall",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2245084/"],
["tt0947798","Darren Aronofsky",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0947798/"],
["tt0083658","Ridley Scott","Blade Runner",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/78-blade-runner"],
["tt0118749","Paul Thomas Anderson",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0118749/"],
["tt3498820","Anthony Russo",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3498820/"],
["tt0458339","Joe Johnston",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0458339/"],
["tt1843866","Anthony Russo",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1843866/"],
["tt0317219","John Lasseter","Cars",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/920-cars"],
["tt0381061","Martin Campbell",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt0381061/"],
["tt0367594","Tim Burton","Charlie and the Chocolate Factory",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/118-charlie-and-the-chocolate-factory"],
["tt0033467","Orson Welles","Citizen Kane",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/15-citizen-kane"],
["tt0060802","Jiří Menzel","Ostře sledované vlaky",["CSK"],["cs"],"tmdb-title-year","https://www.themoviedb.org/movie/789-ostre-sledovane-vlaky"],
["tt3322364","Peter Landesman",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt3322364/"],
["tt3076658","Ryan Coogler",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3076658/"],
["tt1431045","Tim Miller",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1431045/"],
["tt1323594","Pierre Coffin",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1323594/"],
["tt0095016","John McTiernan","Die Hard",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/562-die-hard"],
["tt1853728","Quentin Tarantino",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1853728/"],
["tt0057012","Stanley Kubrick","Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/935-dr-strangelove-or-how-i-learned-to-stop-worrying-and-love-the-bomb"],
["tt1631867","Doug Liman",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1631867/"],
["tt0861739","José Padilha",null,["BR"],["pt"],"imdb-id","https://www.imdb.com/title/tt0861739/"],
["tt0120663","Stanley Kubrick","Eyes Wide Shut",["GB","US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/345-eyes-wide-shut"],
["tt0137523","David Fincher","Fight Club",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/550-fight-club"],
["tt0266543","Andrew Stanton","Finding Nemo",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/12-finding-nemo"],
["tt1632708","Will Gluck",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1632708/"],
["tt0093058","Stanley Kubrick","Full Metal Jacket",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/600-full-metal-jacket"],
["tt2713180","David Ayer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2713180/"],
["tt0172495","Ridley Scott","Gladiator",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/98-gladiator"],
["tt0099685","Martin Scorsese","GoodFellas",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/769-goodfellas"],
["tt0107048","Harold Ramis","Groundhog Day",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/137-groundhog-day"],
["tt2015381","James Gunn",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2015381/"],
["tt0295297","Chris Columbus","Harry Potter and the Chamber of Secrets",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/672-harry-potter-and-the-chamber-of-secrets"],
["tt0330373","Mike Newell","Harry Potter and the Goblet of Fire",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/674-harry-potter-and-the-goblet-of-fire"],
["tt0417741","David Yates","Harry Potter and the Half-Blood Prince",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/767-harry-potter-and-the-half-blood-prince"],
["tt0373889","David Yates","Harry Potter and the Order of the Phoenix",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/675-harry-potter-and-the-order-of-the-phoenix"],
["tt0241527","Chris Columbus","Harry Potter and the Philosopher's Stone",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/671-harry-potter-and-the-philosopher-s-stone"],
["tt0304141","Alfonso Cuarón","Harry Potter and the Prisoner of Azkaban",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/673-harry-potter-and-the-prisoner-of-azkaban"],
["tt0251127","Donald Petrie",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0251127/"],
["tt0480249","Francis Lawrence",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0480249/"],
["tt0268380","Chris Wedge","Ice Age",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/425-ice-age"],
["tt1255953","Denis Villeneuve",null,["CA"],["fr"],"imdb-id","https://www.imdb.com/title/tt1255953/"],
["tt0097576","Steven Spielberg","Indiana Jones and the Last Crusade",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/89-indiana-jones-and-the-last-crusade"],
["tt0087469","Steven Spielberg","Indiana Jones and the Temple of Doom",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/87-indiana-jones-and-the-temple-of-doom"],
["tt0361748","Quentin Tarantino",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0361748/"],
["tt0758758","Sean Penn",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0758758/"],
["tt0371746","Jon Favreau",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0371746/"],
["tt1228705","Jon Favreau",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1228705/"],
["tt1300854","Shane Black",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1300854/"],
["tt0073195","Steven Spielberg","Jaws",["AU","US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/578-jaws"],
["tt0107290","Steven Spielberg","Jurassic Park",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/329-jurassic-park"],
["tt0369610","Colin Trevorrow",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0369610/"],
["tt1250777","Matthew Vaughn",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt1250777/"],
["tt0266697","Quentin Tarantino","Kill Bill: Vol. 1",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/24-kill-bill-vol-1"],
["tt0378194","Quentin Tarantino","Kill Bill: Vol. 2",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/393-kill-bill-vol-2"],
["tt0320661","Ridley Scott","Kingdom of Heaven",["DE","ES","GB","US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1495-kingdom-of-heaven"],
["tt0056119","Chris Marker","La Jetée",["FR"],["fr"],"tmdb-title-year","https://www.themoviedb.org/movie/662-la-jetee"],
["tt0079470","Terry Jones","Life of Brian",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/583-life-of-brian"],
["tt0454876","Ang Lee",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0454876/"],
["tt2872732","Luc Besson",null,["FR"],["en"],"imdb-id","https://www.imdb.com/title/tt2872732/"],
["tt1392190","George Miller",null,["AU"],["en"],"imdb-id","https://www.imdb.com/title/tt1392190/"],
["tt0175880","Paul Thomas Anderson","Magnolia",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/334-magnolia"],
["tt0770828","Zack Snyder",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0770828/"],
["tt0377092","Mark Waters",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0377092/"],
["tt0119654","Barry Sonnenfeld","Men in Black",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/607-men-in-black"],
["tt0405159","Clint Eastwood","Million Dollar Baby",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/70-million-dollar-baby"],
["tt0181689","Steven Spielberg","Minority Report",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/180-minority-report"],
["tt0212346","Donald Petrie","Miss Congeniality",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1493-miss-congeniality"],
["tt0117060","Brian De Palma","Mission: Impossible",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/954-mission-impossible"],
["tt0027977","Charles Chaplin",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0027977/"],
["tt0198781","Pete Docter","Monsters, Inc.",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/585-monsters-inc"],
["tt1453405","Dan Scanlon",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1453405/"],
["tt0071853","Terry Jones, Terry Gilliam","Monty Python and the Holy Grail",["GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/762-monty-python-and-the-holy-grail"],
["tt0356910","Doug Liman","Mr. & Mrs. Smith",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/787-mr-mrs-smith"],
["tt0120762","Tony Bancroft",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0120762/"],
["tt0166924","David Lynch","Mulholland Drive",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1018-mulholland-drive"],
["tt0477347","Shawn Levy",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0477347/"],
["tt2872718","Dan Gilroy",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2872718/"],
["tt0477348","Ethan Coen",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0477348/"],
["tt0053125","Alfred Hitchcock","North by Northwest",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/213-north-by-northwest"],
["tt1411238","Ivan Reitman",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1411238/"],
["tt1670345","Louis Leterrier",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1670345/"],
["tt3110958","Jon M. Chu",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3110958/"],
["tt0364569","Park Chan-wook","올드보이",["KR"],["ko"],"tmdb-title-year","https://www.themoviedb.org/movie/670"],
["tt0064116","Sergio Leone","C'era una volta il West",["US","IT"],["it"],"tmdb-title-year","https://www.themoviedb.org/movie/335-c-era-una-volta-il-west"],
["tt1663662","Guillermo del Toro",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1663662/"],
["tt0060827","Ingmar Bergman","Persona",["SE"],["sv"],"tmdb-title-year","https://www.themoviedb.org/movie/797-persona"],
["tt0449088","Gore Verbinski",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0449088/"],
["tt0383574","Gore Verbinski","Pirates of the Caribbean: Dead Man's Chest",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/58-pirates-of-the-caribbean-dead-man-s-chest"],
["tt0325980","Gore Verbinski","Pirates of the Caribbean: The Curse of the Black Pearl",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/22-pirates-of-the-caribbean-the-curse-of-the-black-pearl"],
["tt0100405","Garry Marshall","Pretty Woman",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/114-pretty-woman"],
["tt0119698","Hayao Miyazaki","もののけ姫",["JP"],["ja"],"tmdb-title-year","https://www.themoviedb.org/movie/128"],
["tt1392214","Denis Villeneuve",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1392214/"],
["tt1446714","Ridley Scott",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1446714/"],
["tt0054215","Alfred Hitchcock","Psycho",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/539-psycho"],
["tt0110912","Quentin Tarantino","Pulp Fiction",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/680-pulp-fiction"],
["tt0082971","Steven Spielberg","Raiders of the Lost Ark",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/85-raiders-of-the-lost-ark"],
["tt0032976","Alfred Hitchcock","Rebecca",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/223-rebecca"],
["tt0086190","Richard Marquand",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0086190/"],
["tt1318514","Rupert Wyatt",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1318514/"],
["tt0075148","John G. Avildsen","Rocky",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1366-rocky"],
["tt0120815","Steven Spielberg","Saving Private Ryan",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/857-saving-private-ryan"],
["tt0108052","Steven Spielberg","Schindler's List",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/424-schindler-s-list"],
["tt0332379","Richard Linklater",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0332379/"],
["tt0267913","Raja Gosnell",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0267913/"],
["tt0117571","Wes Craven",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0117571/"],
["tt0047478","Akira Kurosawa","七人の侍",["JP"],["ja"],"tmdb-title-year","https://www.themoviedb.org/movie/346"],
["tt0988045","Guy Ritchie",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0988045/"],
["tt0126029","Andrew Adamson, Vicky Jenson","Shrek",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/808-shrek"],
["tt0298148","Andrew Adamson, Kelly Asbury, Conrad Vernon","Shrek 2",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/809-shrek-2"],
["tt0413267","Chris Miller","Shrek the Third",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/810-shrek-the-third"],
["tt3397884","Denis Villeneuve",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3397884/"],
["tt1074638","Sam Mendes",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt1074638/"],
["tt1010048","Danny Boyle",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt1010048/"],
["tt1706620","Joon-ho Bong",null,["KR"],["en"],"imdb-id","https://www.imdb.com/title/tt1706620/"],
["tt2379713","Sam Mendes",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt2379713/"],
["tt0811080","Lana Wachowski",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0811080/"],
["tt0145487","Sam Raimi","Spider-Man",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/557-spider-man"],
["tt0316654","Sam Raimi","Spider-Man 2",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/558-spider-man-2"],
["tt0413300","Sam Raimi","Spider-Man 3",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/559-spider-man-3"],
["tt1895587","Tom McCarthy",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1895587/"],
["tt0076759","George Lucas","Star Wars",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/11-star-wars"],
["tt0121765","George Lucas",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0121765/"],
["tt0121766","George Lucas",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0121766/"],
["tt0120915","George Lucas",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0120915/"],
["tt1386697","David Ayer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1386697/"],
["tt0043014","Billy Wilder","Sunset Boulevard",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/599-sunset-boulevard"],
["tt0829482","Greg Mottola",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0829482/"],
["tt0075314","Martin Scorsese","Taxi Driver",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/103-taxi-driver"],
["tt0103064","James Cameron",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0103064/"],
["tt0948470","Marc Webb",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0948470/"],
["tt1872181","Marc Webb",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1872181/"],
["tt0848228","Joss Whedon",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0848228/"],
["tt0338751","Martin Scorsese",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0338751/"],
["tt0056869","Alfred Hitchcock","The Birds",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/571-the-birds"],
["tt0258463","Doug Liman",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0258463/"],
["tt0112579","Clint Eastwood","The Bridges of Madison County",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/688-the-bridges-of-madison-county"],
["tt0010323","Robert Wiene","Das Cabinet des Dr. Caligari",["DE"],["de"],"tmdb-title-year","https://www.themoviedb.org/movie/234-das-cabinet-des-dr-caligari"],
["tt0363771","Andrew Adamson","The Chronicles of Narnia: The Lion, the Witch and the Wardrobe",["US","GB"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/411-the-chronicles-of-narnia-the-lion-the-witch-and-the-wardrobe"],
["tt0421715","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0421715/"],
["tt0468569","Christopher Nolan","The Dark Knight",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/155-the-dark-knight"],
["tt1345836","Christopher Nolan",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1345836/"],
["tt0077416","Michael Cimino",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt0077416/"],
["tt0407887","Martin Scorsese","The Departed",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1422-the-departed"],
["tt1666801","Ari Sandel",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1666801/"],
["tt0120917","Mark Dindal",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0120917/"],
["tt0080684","Irvin Kershner",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0080684/"],
["tt0070047","William Friedkin",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0070047/"],
["tt2582846","Josh Boone",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt2582846/"],
["tt1568346","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1568346/"],
["tt0068646","Francis Ford Coppola","The Godfather",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/238-the-godfather"],
["tt0071562","Francis Ford Coppola","The Godfather Part II",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/240-the-godfather-part-ii"],
["tt0099674","Francis Ford Coppola","The Godfather Part III",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/242-the-godfather-part-iii"],
["tt0120689","Frank Darabont","The Green Mile",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/497-the-green-mile"],
["tt1119646","Todd Phillips",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1119646/"],
["tt3460252","Quentin Tarantino",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3460252/"],
["tt0457939","Nancy Meyers","The Holiday",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1581-the-holiday"],
["tt1392170","Gary Ross",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1392170/"],
["tt1951264","Francis Lawrence",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1951264/"],
["tt1951265","Francis Lawrence",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1951265/"],
["tt1951266","Francis Lawrence",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1951266/"],
["tt0443543","Neil Burger","The Illusionist",["CZ","US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1491-the-illusionist"],
["tt2084970","Morten Tyldum",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt2084970/"],
["tt0800080","Louis Leterrier",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0800080/"],
["tt0317705","Brad Bird",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0317705/"],
["tt0095497","Martin Scorsese",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0095497/"],
["tt0110357","Roger Allers",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0110357/"],
["tt0056217","John Ford",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0056217/"],
["tt0110475","Chuck Russell","The Mask",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/854-the-mask"],
["tt0120616","Stephen Sommers","The Mummy",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/564-the-mummy"],
["tt0209163","Stephen Sommers",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0209163/"],
["tt0859163","Rob Cohen",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0859163/"],
["tt0019254","Carl Theodor Dreyer","La Passion de Jeanne d'Arc",["FR"],["fr"],"tmdb-title-year","https://www.themoviedb.org/movie/780-la-passion-de-jeanne-d-arc"],
["tt1659337","Stephen Chbosky",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1659337/"],
["tt0338348","Robert Zemeckis",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0338348/"],
["tt1663202","Alejandro G. Iñárritu",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1663202/"],
["tt0469494","Paul Thomas Anderson",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0469494/"],
["tt0265666","Wes Anderson",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0265666/"],
["tt1305806","Juan José Campanella",null,["AR"],["es"],"imdb-id","https://www.imdb.com/title/tt1305806/"],
["tt0050976","Ingmar Bergman","Det sjunde inseglet",["SE"],["sv"],"tmdb-title-year","https://www.themoviedb.org/movie/490-det-sjunde-inseglet"],
["tt4052882","Jaume Collet-Serra",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt4052882/"],
["tt0102926","Jonathan Demme",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0102926/"],
["tt1285016","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1285016/"],
["tt0088247","James Cameron","The Terminator",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/218-the-terminator"],
["tt0072271","Tobe Hooper",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0072271/"],
["tt2980516","James Marsh",null,["GB"],["en"],"imdb-id","https://www.imdb.com/title/tt2980516/"],
["tt0084787","John Carpenter","The Thing",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/1091-the-thing"],
["tt1259571","Chris Weitz",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1259571/"],
["tt0993846","Martin Scorsese",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0993846/"],
["tt0800369","Kenneth Branagh",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0800369/"],
["tt1981115","Alan Taylor",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1981115/"],
["tt0120338","James Cameron","Titanic",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/597-titanic"],
["tt0092099","Tony Scott","Top Gun",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/744-top-gun"],
["tt0114709","John Lasseter","Toy Story",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/862-toy-story"],
["tt0120363","John Lasseter","Toy Story 2",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/863-toy-story-2"],
["tt0435761","Lee Unkrich",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0435761/"],
["tt0114746","Terry Gilliam","Twelve Monkeys",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/63-twelve-monkeys"],
["tt1099212","Catherine Hardwicke",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1099212/"],
["tt0020530","Luis Buñuel","Un chien andalou",["FR"],["fr"],"tmdb-title-year","https://www.themoviedb.org/movie/626-un-chien-andalou"],
["tt0105695","Clint Eastwood","Unforgiven",["US"],["en"],"tmdb-title-year","https://www.themoviedb.org/movie/33-unforgiven"],
["tt0817230","Garry Marshall",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0817230/"],
["tt0434409","James McTeigue",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0434409/"],
["tt0409459","Zack Snyder",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0409459/"],
["tt0381707","Keenen Ivory Wayans",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0381707/"],
["tt0816711","Marc Forster",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0816711/"],
["tt0120903","Bryan Singer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0120903/"],
["tt3385516","Bryan Singer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt3385516/"],
["tt1877832","Bryan Singer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1877832/"],
["tt1270798","Matthew Vaughn",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1270798/"],
["tt0245574","Alfonso Cuarón","Y tu mamá también",["MX"],["es"],"tmdb-title-year","https://www.themoviedb.org/movie/1391-y-tu-mama-tambien"],
["tt0443706","David Fincher",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt0443706/"],
["tt1156398","Ruben Fleischer",null,["US"],["en"],"imdb-id","https://www.imdb.com/title/tt1156398/"]
];
export const datasetMetadata=Object.fromEntries(datasetRecords.map(([imdb,director,originalTitle,countries,languages,match,source])=>[imdb,{director,originalTitle,countries,languages,match,source}]));
export const supplementalMetadata=Object.fromEntries([...catalogNotesA,...catalogNotesB,...catalogNotesC].map(([imdb,director,countries,languages,originalTitle,format,reference,pt,en])=>[imdb,{director,countries,languages,originalTitle,format,reference,note:[pt,en]}]));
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
 const manual=editorialMetadata[movie.imdb], imported=datasetMetadata[movie.imdb], taste=tasteEditorial[movie.imdb], supplemental=supplementalMetadata[movie.imdb];
 const grouped=Object.fromEntries(Object.entries(groups).map(([key,codes])=>[key,movie.tags.filter(tag=>codes.includes(tag))]));
 const lengthBand=movie.min==null?null:movie.min<40?'short-length':'feature-length';
 const format=taste?.format||manual?.format||supplemental?.format||(movie.min==null?'miniseries':null);
 return {...movie,info:{
  ...grouped,format,lengthBand,decade:Math.floor(movie.year/10)*10,
  director:taste?.director||movie.dir||imported?.director||manual?.director||supplemental?.director||null,
  originalTitle:imported?.originalTitle||manual?.originalTitle||taste?.originalTitle||(supplemental?.originalTitle==='='?movie.en:supplemental?.originalTitle)||null,
  countries:manual?.countries||(imported?.countries?.length?imported.countries:taste?.countries)||supplemental?.countries||[],
  languages:manual?.languages||(imported?.languages?.length?imported.languages:taste?.languages)||supplemental?.languages||[],
  note:manual?.note||movie.blurb||taste?.note||supplemental?.note||null,
  source:imported?.source||null,
  editorialReference:taste?.reference||supplemental?.reference||null,
  metadataMatch:imported?.match||null,
  editorial:!!(manual||taste||supplemental),
  // Editorial recommendation signals, deliberately NOT rendered in spoiler-free metadata.
  ending:movie.tags.includes('end')?'happy':null,
  couple:movie.tags.includes('couple')?true:null
 }};
}
export function metadataCoverage(movies){
 const count=predicate=>movies.filter(m=>predicate(m.info)).length;
 return {total:movies.length,profiles:count(i=>i.genres.length+i.mood.length+i.themes.length+i.style.length>0),
  directors:count(i=>!!i.director),notes:count(i=>!!i.note),countries:count(i=>i.countries.length>0),
  languages:count(i=>i.languages.length>0),originalTitles:count(i=>!!i.originalTitle),matched:count(i=>!!i.metadataMatch),editorial:count(i=>i.editorial)};
}
export function metadataSearch(m){
 return [m.en,m.pt,m.info.originalTitle,m.info.director,m.year].filter(v=>v!=null).join(' ');
}
