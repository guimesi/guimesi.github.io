// Validate the static HTML that link unfurlers receive, before any JS runs.
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const base='https://guimesi.github.io/';
const read=p=>readFileSync(p,'utf8');
const local=url=>{
  assert(url.startsWith(base),url);
  return url.slice(base.length)||'index.html';
};
const tags=(s,re)=>[...s.matchAll(re)].map(m=>m[1]);
const pages=tags(read('sitemap.xml'),/<loc>([^<]+)<\/loc>/g);
assert(read('robots.txt').includes('Sitemap: '+base+'sitemap.xml'));
assert.equal(new Set(pages).size,20);
assert.equal(pages.length,20);
const images=new Set();
for(const url of pages){
 const file=local(url),src=read(file),head=src.split('</head>')[0];
 const home=!file.startsWith('lab/'),en=home?file==='index.html':file.endsWith('en.html');
 const ptURL=home?base+'pt.html':new URL('index.html',url).href;
 const enURL=home?base:new URL('en.html',url).href;
 const meta=key=>{
  const hits=tags(head,new RegExp('<meta (?:name|property)="'+key+'" content="([^"]+)"','g'));
  assert.equal(hits.length,1,file+' '+key);
  return hits[0];
 };
 const lang=en?'en':'pt-BR';
 assert(head.includes('<html lang="'+lang+'">'));
 assert(head.includes('<link rel="canonical" href="'+url+'">'));
 for(const [lc,target] of [['pt-BR',ptURL],['en',enURL],['x-default',home?enURL:ptURL]]){
  assert(pages.includes(target));
  assert(head.includes('<link rel="alternate" hreflang="'+lc+'" href="'+target+'">'),file+' '+lc);
 }
 assert.equal(meta('og:url'),url);
 assert.equal(meta('og:locale'),en?'en_US':'pt_BR');
 assert.equal(meta('twitter:card'),'summary_large_image');
 assert.equal(meta('og:description'),meta('description'));
 assert.equal(meta('og:title'),tags(head,/<title>(.+?)<\/title>/g)[0]);
 for(const key of ['title','description','image','image:alt'])assert.equal(meta('og:'+key),meta('twitter:'+key));
 const img=local(meta('og:image'));
 assert.equal(img,'assets/share/'+(home?'portfolio':file.split('/')[1])+'.jpg');
 const buf=readFileSync(img);
 const start=buf.indexOf(Buffer.from([255,192]));
 assert(start>=0,img);
 assert.deepEqual([buf.readUInt16BE(start+7),buf.readUInt16BE(start+5)],[1200,630]);
 assert.equal(meta('og:image:width'),'1200');
 assert.equal(meta('og:image:height'),'630');
 assert.equal(meta('og:image:type'),'image/jpeg');
 images.add(img);
 assert(!src.includes('?lang='),file);
 for(const resource of tags(src,/<(?:img|script)\b[^>]* src="([^"]+)"/g)){
  const path=local(new URL(resource,url).href.split('?')[0]);
  assert(statSync(path).size>0,path);
 }
 if(home){
  const json=JSON.parse(head.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  assert.equal(json['@type'],'ProfilePage');assert.equal(json.mainEntity['@type'],'Person');
  assert.equal(json.inLanguage,lang);
  const demos=new Set(tags(src,/href="(lab\/[^"]+\.html)"/g));
  assert.equal(demos.size,9);
  for(const p of demos)assert(p.endsWith(en?'/en.html':'/index.html')&&pages.includes(base+p));
  assert(!/luna\.png|cinema\.png/.test(src));
  for(const key of ['orbit','aftertaste'])for(const width of [480,800]){
   const p='assets/thumbs/'+key+'-'+width+'.webp';
   assert(src.includes(p)&&statSync(p).size<100000,p);
  }
 }
}
assert.equal(images.size,10);
assert.equal(read('en.html'),read('index.html'),'Legacy English entry stays in sync');
assert(read('assets/return.js').includes("en ? '../../' : '../../pt.html'"));
console.log('20 static pages, reciprocal locales, metadata, 10 social cards and thumbnail budgets OK');
