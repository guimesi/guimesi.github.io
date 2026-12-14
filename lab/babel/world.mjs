import {randomStream} from './model.mjs';
const W=480,H=246;
const rr=Math.round;
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const xs=[195,310,424];
const surface=(w,h)=>{
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c;
};
function rect(g,color,x,y,w=1,h=1){
  g.fillStyle=color;g.fillRect(rr(x),rr(y),rr(w),rr(h));
}
function glow(g,x,y,r,color,power=.45){
  g.save();g.globalAlpha*=power;
  let grd=g.createRadialGradient(x,y,0,x,y,r);
  grd.addColorStop(0,color);grd.addColorStop(.36,color+'88');grd.addColorStop(1,color+'00');
  rect(g,grd,x-r,y-r,r*2,r*2);
  g.restore();
}
function sparkle(g,x,y,c,n=2){
  rect(g,c,x,y-n,1,n*2+1);rect(g,c,x-n,y,n*2+1);
}
function line(g,c,x1,y1,x2,y2){
  const n=Math.max(1,Math.abs(x2-x1),Math.abs(y2-y1));
  for(let i=0;i<=n;i++)rect(g,c,x1+(x2-x1)*i/n,y1+(y2-y1)*i/n);
}
function pine(g,x,y,h,c,rand){
  let w=h*(.107+rand()*.11);
  for(let i=0;i<h;i++){
    const radius=rr(w*(i/h)**.88*(.32+.68*(i%(h/4))/(h/4))*(.72+rand()*.6));
    rect(g,c,x-radius,y-h+i,radius*2+1);
  }
  rect(g,c,x-1,y-h*.45,2,h*.56);
}
function sky(lab=false){
  const buf=surface(W,H),g=buf.getContext('2d'),rand=randomStream(48);
  const colors=['#121131','#292056','#543783','#9053ab','#de79b3','#ffb699','#d575aa'];
  const bg=g.createLinearGradient(0,0,0,158);
  [0,.23,.44,.62,.76,.9,1].forEach((k,i)=>bg.addColorStop(k,colors[i]));
  rect(g,bg,0,0,W,H);
  glow(g,237,138,134,'#ff8d83',.42);
  glow(g,93,50,112,'#4e45cb',.28);
  // Stepped wisps of stardust behind the mountains.
  for(let j=0;j<4900;j++){
    const x=rand()*W,y=70-x*.17+((rand()+rand()+rand())-1.5)*28+Math.sin(x/60)*6;
    rect(g,rand()<.45?'#a877ff0a':'#c1a3ff0b',x,y,rand()*7+1,1);
  }
  for(let i=0;i<435;i++){
    const x=rand()*W,y=rand()**1.25*108;
    if(i%35===0){glow(g,x,y,6,'#cba9ff',.35);sparkle(g,x,y,'#ffdafa',i%2?1:2);}
    else rect(g,['#9988dd','#c997d4','#fff1e1','#8774be','#ffeadc'][i%5],x,y);
  }
  for(const [x,y,len] of [[155,38,22],[317,68,12],[242,20,10]]){
    for(let j=0;j<len;j++){
      g.globalAlpha=1-j/len;
      rect(g,'#f6d4ff',x+j,y-j*.41,1.3);
    }
    g.globalAlpha=1;glow(g,x,y,7,'#ffdbf8',.25);
  }
  // A dithered crescent with a soft halo.
  const mx=lab==='study'?357:lab?318:386,my=lab==='study'?34:lab?37:49;
  glow(g,mx,my,50,'#edc6ff',.4);glow(g,mx,my,26,'#e9caff',.42);
  for(let y=-19;y<=19;y++) for(let x=-19;x<=19;x++){
    const d=Math.hypot(x,y),shadow=Math.hypot(x-9,y+7);
    if(d<18 && shadow>16.8){
      const crater=[[0,11,2],[4,13,1],[-12,-2,2],[-9,-6,1],[-7,8,3]].some(([a,b,r])=>Math.hypot(x-a,y-b)<r);
      rect(g,d>17.4?'#ffd5ef':crater?'#ecc0e9':(x+y>10?'#ffe0ef':'#fff0eb'),mx+x,my+y);
    }
  }
  // Layered stepped clouds.
  function cloud(x,y,w,h,body,rim){
    for(let i=0;i<14;i++){
      const dx=rand()-.5,dy=rr(h*(1-Math.abs(dx*1.65))*rand());
      const left=x+dx*w;
      const ww=w*(.14+.17*rand());
      rect(g,body,left,y-dy,ww,dy+1);
      rect(g,body,left-4,y-dy*.62,ww+7,dy*.62+1);
    }
    rect(g,rim,x-w*.51,y,w*.88,1);
    for(let j=0;j<8;j++)rect(g,rim,x+(rand()-.56)*w,y+rand()*4,rand()*w*.3,1);
  }
  cloud(11,57,135,16,'#493078','#6d4699');
  cloud(467,73,101,18,'#573782','#8554a5');
  cloud(73,90,173,13,'#9555a4','#e684bd');
  cloud(356,89,98,10,'#9255a7','#cf78b8');
  cloud(244,104,65,6,'#d477b0','#ffaecc');
  cloud(442,109,169,13,'#be62a9','#f388bc');
  cloud(140,116,111,10,'#d773aa','#ffabbb');
  for(let i=0;i<32;i++)rect(g,'#ffd4ca77',rand()*W,118+rand()*19,rand()*23+2,1);
  // Fractal ridges, with sunlit scree on west-facing slopes.
  const ridge=(keys,detail,base,light,shade)=>{
    const ys=[];
    for(let i=1;i<keys.length;i++){
      const [a,b]=keys[i-1],[d,e]=keys[i];
      const mid=(p,q,r,s,k)=>{
        if(r-p<=1){ys[p]=rr(q);return;}
        const x=(p+r)>>1,y=(q+s)/2+(rand()-.5)*k;
        mid(p,q,x,y,k*.64);mid(x,y,r,s,k*.64);
      };mid(a,b,d,e,detail);
    }
    for(let i=0;i<W;i++){
      const y=ys[i],sl=ys[Math.max(0,i-5)]-y;
      rect(g,base,i,y,1,H-y);
      if(light){
        const scale=Math.max(0,sl*(1+rand()*2));
        for(let j=0;j<scale;j++)rect(g,light,i-j*.53,y+j);
        if(sl<-2)rect(g,shade,i,y,1,rand()*7);
      }
    }
    return ys;
  };
  ridge([[0,108],[39,124],[88,98],[126,126],[164,102],[222,136],[264,119],[286,129],[351,98],[374,110],[428,80],[480,109]],13,'#9d5096','#e58ac0','#894a93');
  ridge([[0,78],[25,102],[55,93],[93,119],[126,106],[151,128],[166,122],[216,145],[235,143],[289,119],[305,127],[347,116],[369,123],[408,96],[434,107],[467,90],[480,100]],15,'#6d408d','#a661af','#5d3683');
  ridge([[0,91],[57,124],[90,121],[143,138],[193,159],[234,154],[263,150],[286,140],[327,139],[379,126],[410,131],[480,107]],12,'#49347b','#804c9d','#423176');
  // A narrow lake visible at the base of the valley.
  const lake=g.createLinearGradient(0,157,0,205);lake.addColorStop(0,'#c167a8');lake.addColorStop(1,'#3b2a6b');
  rect(g,lake,0,157,W,60);
  for(let i=0;i<280;i++)rect(g,i%3?'#f9a4d542':'#8157b766',rand()*W,158+rand()*47,1+rand()*17,1);
  for(const [offset,c,h] of [[0,'#392665',18],[13,'#291d53',27],[25,'#1b173e',39]]){
    for(let x=0;x<W;x++){
      const depth=Math.abs(x-244)/240;
      const y=177+offset-depth**1.35*54+7*Math.sin(x/44)+rand()*4;
      rect(g,c,x,y,1,H-y);
      if(rand()>.34)pine(g,x,y,rr((.25+depth)*(.24+rand())*h),c,rand);
    }
  }
  for(const [x,y,h] of [[4,149,85],[20,153,67],[34,152,48],[471,223,92],[456,216,69],[481,213,122],[153,212,38],[142,217,51]]){
    pine(g,x,y,h,'#14122f',rand);
  }
  // Foreground ledges.
  function ledge(a,b,y){
    rect(g,'#100f23',a,y,b-a,H-y);
    for(let x=a;x<b;x+=5){
      const height=7+rand()*16;
      rect(g,'#241a46',x,y,5,height);
      rect(g,'#42316d',x,y,5,rand()*10+3);
      if(rand()<.7)rect(g,'#191431',x,y+9,2,rand()*H);
      rect(g,'#61448d',x,y,6,rand()*5+1);
      rect(g,'#a46ec0',x,y,6,1);
    }
    for(let x=a;x<b;x++){
      const v=rand();
      if(v<.35)rect(g,v<.23?'#8155ae':'#be89d2',x,y-rand()*3,1,3);
      if(rand()<.13) {
        const h=rand()*7;
        line(g,'#654698',x,y,x+2,y-h);line(g,'#9364bc',x,y,x-2,y-h*.6);
        if(rand()<.44)rect(g,'#fac5bb',x+2,y-h,1.7,1.5);
      }
      if(rand()<.08) {
        const height=rand()*26;rect(g,'#41306d',x,y+4,1,height);
        for(let i=4;i<height;i+=4)rect(g,i%8?'#533974':'#392661',x-rand()*2,y+i,3,2);
      }
    }
  }
  if(lab){
    if(lab==='study'){
      ledge(0,227,179);ledge(339,480,179);
      for(let i=0;i<260;i++){
        const x=i%2?rand()*222:342+rand()*136;
        rect(g,['#392353','#291c46','#181337'][i%3],x,187+rand()*58,rand()*5+1,rand()*3+1);
      }
      return buf;
    }
    ledge(0,136,144);ledge(344,480,144);
    for(let j=0;j<82;j++) {
      const x=rand()*135;
      rect(g,'#38204d',j%2?x:W-x,151+rand()*30,rand()*4+1,rand()*3+1);
    }
    return buf;
  }
  ledge(0,128,144);ledge(123,480,216);
  for(let i=0;i<20;i++){
    const top=150+rand()*64;
    rect(g,'#181332',123,top,rand()*6,rand()*8);
  }
  for(let j=0;j<185;j++){
    let x=rand()*W,y=x<125?182+rand()*64:227+rand()*19;
    rect(g,['#34214f','#191732','#221839'][j%3],x,y,1+rand()*4,1+rand()*2);
  }
  for(const x of xs){
    rect(g,'#100d22',x-19,211,39,9);rect(g,'#393166',x-18,211,37,6);
    rect(g,'#7063a2',x-17,211,35,3);rect(g,'#241c43',x-15,211,31,2);
    rect(g,'#8478b6',x-14,210,29);
    rect(g,'#403666',x-20,216,41,2);rect(g,'#524a82',x-17,214,3,2);
  }
  return buf;
}
const palette=[
  ['#ff587d','#ffadc1','#fff1e8','#dd2859','#8e224a'],
  ['#31f6ca','#97ffdb','#f0fff5','#0bb99e','#058383'],
  ['#ffbc42','#ffdb78','#fffee0','#f38426','#ad5125']
];
const jewels=[
  ['.......2.......','......212......','.....21110.....','....2111000....','...211110000...','..21111000003..','.2111110000033.','211111100000033','010000000000333','.3000000000333.','..30000000333..','...300000333...','....3000333....','.....30333.....','......333......','.......4.......'],
  ['....2222222....','...211111110...','..21100000110..','.2110000000100.','211000000000100','210000000000000','210000000000003','210000000000003','210000000000003','100000000000033','.0030000000033.','..00333333333..','...003333333...','....3333333....'],
  ['.......2.......','......212......','......211......','.....21110.....','.....21110.....','....2111000....','....2111000....','...211100003...','...211000003...','..21100000033..','..21100000033..','.2110000000333.','.2100000000333.','210000000003333','100000000333333','333333333333334']
];
function sprite(g,rows,pal,x,y){
  rows.forEach((r,i)=>[...r].forEach((s,j)=>{if(s!=='.')rect(g,pal[s],x+j,y+i)}));
}
export function gem(g,id,x,y,halo=true){
  const pal=palette[id],rows=jewels[id];
  if(halo)glow(g,x,y,23,pal[0],.52);
  sprite(g,rows,pal,x-7,y-rr(rows.length/2));
  line(g,pal[2],x-3,y-2,x-1,y-4);
}
export function jewelIcon(id){
  const c=surface(19,20);gem(c.getContext('2d'),id,9,10,false);
  return c.toDataURL();
}
const outline='#16102e';
// Each shape is painted on the same low-resolution grid as the scenery.
function bot(g,x,y,side,t,swap,flying){
  const accent=side?(swap?'#ffaf56':'#48f7ef'):'#be8bff';
  const dark=side?(swap?'#dc5f2e':'#008dba'):'#744aec';
  const mid=side?(swap?'#fe8840':'#39dadd'):'#9a6fff';
  const colors=[outline,'#544782','#b3aadf','#deddfa','#fffcff',dark,mid,accent,'#141638','#38345b'];
  const flip=side?-1:1;
  g.save();g.translate(rr(x),rr(y));g.scale(flip,1);
  if(flying){
    glow(g,0,1,12,accent,.38);
    const length=rr(5+Math.sin(t*.024)*1.5);
    rect(g,dark,-4,-2,9,4);rect(g,mid,-3,-1,7,length);rect(g,'#ebffff',-2,-1,5,length-2);
    rect(g,accent,-1,length,3,2);
    rect(g,accent,0,length+2,1,1);
  }else{
    rect(g,outline,-10,-6,8,7);rect(g,outline,3,-6,8,7);
    rect(g,'#847abe',-9,-4,6,4);rect(g,'#bdb6eb',4,-4,6,4);
    rect(g,'#eeedff',-8,-4,5,2);rect(g,'#ffffff',5,-4,5,2);
  }
  sprite(g,[
    '...00000000000...',
    '..0222222222330..',
    '.012333333334430.',
    '.012334444444430.',
    '.012333333888830.',
    '.012333333577530.',
    '.012233333333230.',
    '..0122222222220..',
    '...01111111110...',
    '....000000000....'
  ],colors,-8,-13);
  if(flying){rect(g,colors[2],-5,-5,11,3);rect(g,outline,-6,-2,13,2);}
  for(const e of [-1,1]){
    const armY=rr(-12+Math.sin(t*.006+e)*1.3);
    rect(g,outline,e*10-3,armY,7,9);rect(g,'#c3bcea',e*10-2,armY+1,5,7);rect(g,colors[4],e*10-2,armY+1,5,3);rect(g,mid,e*10-2,armY+6,5,2);
  }
  g.translate(0,rr(Math.sin(t*.003)));
  rect(g,outline,-3,-39,3,9);rect(g,colors[2],-2,-38,1,6);
  rect(g,outline,-5,-40,7,5);rect(g,outline,-4,-41,5,7);rect(g,mid,-4,-39,5,3);rect(g,accent,-3,-40,3,4);
  rect(g,'#ffffff',-3,-39,2,2);
  glow(g,-2,-38,8,accent,.4);
  sprite(g,[
    '.....00000000000000000.....',
    '...002344444444444444300...',
    '..02344444444444444444330..',
    '.0234444444444444444444430.',
    '.0233444444444444444444430.',
    '012333444499999999999994330',
    '012333449988888888888889930',
    '012333498888888888888888930',
    '012333498888888888888888930',
    '012333388888888888888888830',
    '012333388888888888888888830',
    '012333388888888888888888830',
    '012333388888888888888888830',
    '012233388888888888888888830',
    '.0123339888888888888888890.',
    '.0122333998888888888889930.',
    '..01223333999999999999330..',
    '...012223333333333333220...',
    '....0012222222222222200....',
    '......000000000000000......'
  ],colors,-13,-32);
  sprite(g,['.0000.','057760','057760','057760','055560','055560','.0000.'],colors,-16,-24);
  const blink=t%4200<128;
  for(const eye of [-2,7]){
    glow(g,eye,-21,5,accent,.3);
    rect(g,accent,eye-1,blink?-20:-23,3,blink?1:5);
    if(!blink)rect(g,'#eaffff',eye,-23,1,2);
  }
  g.restore();
}
const waveforms=[[3,7,12,6,3,4,2],[2,6,11,4,11,6,2],[2,4,6,3,7,10,14]];
export function waveSvg(id){
  return '<svg viewBox="0 0 34 22" class="wave" aria-hidden="true">'+waveforms[id].map((v,i)=>'<rect fill="currentColor" rx="1.4" x="'+(1+i*4.8)+'" y="'+(11-v*.68)+'" width="2.8" height="'+v*1.36+'"/>').join('')+'</svg>';
}
function packet(g,x,y,id,distorted=false){
  x=rr(x); y=rr(y);
  const fill=distorted?'#ffc7ae':'#f6f2ff';
  rect(g,'#2d1a53',x-17,y-9,35,20);rect(g,'#2d1a53',x-14,y-12,29,25);
  rect(g,fill,x-16,y-8,33,17);rect(g,fill,x-14,y-10,29,21);
  for(let i=0;i<7;i++){
    const v=waveforms[id][i];rect(g,'#5732bc',x-10+i*3.25,y-v/2,2,v);
  }
}
export function createWorld(c){
  c.width=W;c.height=H;
  const bg=sky(),g=c.getContext('2d');g.imageSmoothingEnabled=false;
  return (trial,t,u,swap,restX,still)=>{
    const {goal,sent,received,action}=trial;
    const right=xs[action];
    const x=restX+(right-restX)*smooth((u-.43)/.32);
    const y=162+(still?0:Math.sin(t*.003)*2)-Math.sin(Math.PI*smooth((u-.43)/.32))*7;
    g.drawImage(bg,0,0);
    for(let i=0;i<22;i++){
      g.globalAlpha=.12+.8*Math.sin(t*.0016+i*74)**2;
      sparkle(g,(i*83+38)%W,(i*37+20)%85,'#fff5ed',i%3===0?1:0);
    }g.globalAlpha=1;
    for(let i=0;i<20;i++){
      const a=(i*49+t*.006)%W,b=169+i%6*10+Math.sin(i*76+t*.0021)*4;
      if(a<134)continue;
      glow(g,a,b,4,'#ffbd68',.23);rect(g,'#ffd79b',a,b);
    }
    for(let j=0;j<3;j++){
      const cx=xs[j],cy=rr(195+Math.sin(t*.0033+j)*1.4);
      const color=palette[j][0];
      rect(g,color,cx-9,211,19,2);
      glow(g,cx,209,14,color,.45);
      gem(g,j,cx,cy);
      if(j===goal){
        for(const i of [-1,1])for(const k of [-1,1]){
          const l=cx+i*15,h=cy+k*13;
          line(g,'white',l,h,l-4*i,h);line(g,'white',l,h,l,h-4*k);
        }
        sparkle(g,cx-10,cy-6,'#fff5de',1);
      }
      if(j===action && u>.75){
        const color=trial.correct?'#93ffda':'#ff869a';
        const p=clamp((u-.75)*5);
        glow(g,cx,196,30,color,.22*(1-p));
        for(let i=0;i<12;i++){
          let a=i*2.398,dist=13+15*p;
          g.globalAlpha=1-p;
          rect(g,color,cx+Math.cos(a)*dist,cy+Math.sin(a)*dist-9*p,2,2);
        }g.globalAlpha=1;
      }
    }
    const from=75,to=x, end=y-54;
    const point=p=>[from+(to-from)*p,83+(end-83)*p-26*Math.sin(Math.PI*p)];
    for(let i=0;i<1;i+=6/(to-from)){
      const [a,b]=point(i);rect(g,'#fff5ffcc',a,b,2,1);
    }
    const p=smooth((u-.12)/.29);
    const [a,b]=point(p);
    packet(g,75,83,sent);
    if(u>.13) {
      if(u<.41)glow(g,a,b,14,'#cf94ff',.5);
      if(a>92)packet(g,a,b,p<.52?sent:received,p>.52&&sent!==received);
    }
    bot(g,75,143,false,t,false,false);
    bot(g,x,y,true,t+1240,swap,true);
    return {x:x/W*100,y:(y-74)/H*100};
  };
}

// Both agents remain on their own ledge. While clues are visible they are two
// speakers. In a test the robot on the right becomes the second pair's listener.
export function createLabWorld(canvas) {
  const bg=sky(true),g=canvas.getContext('2d');
  canvas.width=W;canvas.height=178;
  g.imageSmoothingEnabled=false;
  return function paint(goal,clock,motion,testing) {
    g.drawImage(bg,0,0);
    const time=motion?clock:700;
    for(let i=0;i<29;i++) {
      g.globalAlpha=.16+.8*Math.sin(time*.00145+i*76)**2;
      sparkle(g,(i*83+38)%W,(i*37+20)%80,'#fff5fa',i%4?0:1);
    }
    g.globalAlpha=1;
    const cy=87+Math.sin(time*.0024)*2;
    for(const side of [-1,1]){
      for(let d=34;d<137;d+=6){
        const part=(d-34)/103;
        const y=cy+(72-cy)*part-13*Math.sin(Math.PI*part);
        rect(g,'#ffe5ffab',240+side*d,y,2,1);
      }
      const t=(time%1900)/1900;
      const u=testing?(side===1?t:1-t):t;
      const x=240+side*(34+103*u), y=cy+(72-cy)*u-13*Math.sin(Math.PI*u);
      const col=side===1?'#ffbe85':'#dec6ff';
      glow(g,x,y,9,col,.65);sparkle(g,x,y,'#fff8eb',2);
    }
    const color=palette[goal][0];
    glow(g,240,cy,60,color,.46);
    for(let i=0;i<10;i++){
      const a=2*Math.PI*i/10+time*.00018;
      const r=27+4*Math.cos(i*5+time*.003);
      sparkle(g,240+Math.cos(a)*r,cy+Math.sin(a)*r,'#fff0d9',i%3===0?1:0);
    }
    g.save();g.translate(240,rr(cy));g.scale(2,2);gem(g,goal,0,0);g.restore();
    bot(g,82,143,false,time,false,false);
    bot(g,398,143,true,time+1200,true,false);
  };
}

// The same three learned signals as the interactive simulation. Show the speaker's
// target and the second listener's most likely reading, with a pulse in transit.
export function createStudyWorld(canvas){
  const bg=sky('study');
  canvas.width=W;canvas.height=H;
  const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
  // Rasterize each sprite on a unit grid before nearest-neighbor scaling.
  const agentTile=surface(40,48),ctx=agentTile.getContext('2d');
  const gems=jewels.map((_,id)=>{
    const tile=surface(18,18);gem(tile.getContext('2d'),id,9,9,false);return tile;
  });
  function bubble(x,y,crystal){
    g.save();g.translate(x,rr(y));
    const base='#251937',paper='#fff6fb';
    for(const [c,k] of [[base,0],[paper,2]]){
      rect(g,c,-21+k,-15+k,43-k*2,31-k*2);
      rect(g,c,-18+k,-18+k,37-k*2,37-k*2);
      for(let i=0;i<7;i++)rect(g,c,-6+i,18+i-k,13-2*i);
    }
    g.drawImage(gems[crystal],-14,-13,28,28);g.restore();
  }
  function robot(x,side,t){
    ctx.clearRect(0,0,40,48);
    bot(ctx,20,46,side,t,side,false);
    g.drawImage(agentTile,x-30,109,60,72);
  }
  return (time,goal,message,answer)=>{
    g.drawImage(bg,0,0);
    for(let i=0;i<53;i++){
      g.globalAlpha=.12+.88*Math.sin(i*45+time*.00145)**2;
      sparkle(g,(i*83+38)%W,(i*37+20)%90,'#fff3ea',i%3?0:1);
    }
    g.globalAlpha=1;
    for(let i=0;i<35;i++){
      const x=190+(i*39+time*.006)%194,y=149+Math.sin(i+time*.002)*5+i%7*7;
      glow(g,x,y,5,'#ffcb88',.38);rect(g,'#ffdd9b',x,y,1,1);
    }
    const path=u=>[215+136*u,88-27*Math.sin(Math.PI*u)];
    for(let j=0;j<=30;j++){
      const [x,y]=path(j/30);rect(g,'#fff4fad9',x,y,2,1);
    }
    const [x,y]=path((time%2750)/2750);
    glow(g,x,y,11,'#fff0bb',.9);sparkle(g,x,y,'#fff9ee',2);
    const yoff=Math.sin(time*.002)*1.3;
    robot(191,false,time);robot(375,true,time+1470);
    bubble(191,87+yoff,goal);bubble(375,87-yoff,answer);
    glow(g,283,61,32,'#eee2ff',.35);
    rect(g,'#2b1949',263,53,41,17);rect(g,'#2b1949',266,50,35,23);
    rect(g,'#eee5ff',265,54,37,15);rect(g,'#eee5ff',267,52,33,19);
    for(let i=0;i<7;i++){
      const h=waveforms[message][i];rect(g,'#6840b3',268+2.8*i,61-h/2,2,h);
    }
    const letter=[['01110','10001','11111','10001','10001'],['11110','10001','11110','10001','11110'],['01111','10000','10000','10000','01111']][message];
    g.save();g.translate(289,56);g.scale(2,2);sprite(g,letter,['#eee5ff','#392069'],0,0);g.restore();
  };
}
