/* A sampled, twisted torus. Projection and point splats use a transparent canvas. */
(function(root){
const {cos,sin,sqrt,floor,abs,PI,max,min}=Math;
function parametric(canvas,makeSurface) {
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const scratch=makeSurface(w,h),g=scratch.getContext('2d');
 const im=g.createImageData(w,h), pix=im.data;
 const n=601,m=86,s=min(w/740,h/600),scale=s*105;
 const rings=Array.from({length:n},(_,i)=>{
   const t=2*PI*i/n;
   return [t,cos(t),sin(t),cos(2*t),sin(2*t),cos(3*t),sin(3*t)];
 });
 const strip=Array.from({length:m},(_,j)=>[cos(2*PI*j/m),sin(2*PI*j/m),.9+.28*cos(14*PI*j/m)+.16*sin(30*PI*j/m)]);
 let seed=792;
 function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const dust=Array.from({length:5100},()=>[rnd()*n|0,rnd()*m|0,rnd()**2*1.25,rnd(),rnd()]);
 const px=new Float32Array(n*m),py=new Float32Array(n*m);
 function spot(pos,u,red,green,blue){
  const a=pix[pos+3],v=u*255;
  if(a){
   const f=v/(v+a);
   pix[pos]+=f*(red+min(38,v*.12)-pix[pos]);pix[pos+1]+=f*(green+min(44,v*.14)-pix[pos+1]);pix[pos+2]+=f*(blue+8-pix[pos+2]);
   pix[pos+3]=a+v;
  }else{pix[pos]=red;pix[pos+1]=green;pix[pos+2]=blue;pix[pos+3]=v;}
 }
 function point(x,y,q,r,g,b){
   if(x<1||x>w-3||y<1||y>h-3)return;
   const xx=floor(x),yy=floor(y),dx=x-xx,dy=y-yy,at=(yy*w+xx)*4;
   spot(at,(1-dx)*(1-dy)*q,r,g,b);spot(at+4,dx*(1-dy)*q,r,g,b);
   spot(at+w*4,(1-dx)*dy*q,r,g,b);spot(at+w*4+4,dx*dy*q,r,g,b);
 }
 return function paint(time=0,horizontal=0,vertical=0,zoomFactor=1){
  pix.fill(0);ctx.clearRect(0,0,w,h);
  const xrot=1.14+.08*sin(time*.4)+vertical,yrot=-.21+.13*sin(.3*time)+horizontal,zrot=-.23+.12*sin(time*.2);
  const ax=cos(xrot),bx=sin(xrot),ay=cos(yrot),by=sin(yrot),az=cos(zrot),bz=sin(zrot);
  for(let i=0;i<n;i++){
   const [t,ct,st,c2,s2,c3,s3]=rings[i];
   const r=1.62+.14*sin(3*t+time*.33);
   const shift=1.02*sin(2*t-.62+.58*sin(time*.29))+.09*c3;
   const rad=.65+.12*cos(t*3+.6+time*.38);
   const twist=2*t+.35*sin(3*t+.4*time)+.18*time;
   const ca=cos(twist),sa=sin(twist);
   for(let j=0;j<m;j++){
    const [cu,su,band]=strip[j],co=cu*ca-su*sa,si=su*ca+cu*sa;
    const mx=r+rad*co,my=shift+rad*si*1.16;
    const x=mx*ct,y=mx*st;
    const yy=y*ax-my*bx,zz=y*bx+my*ax,xx=x*ay-zz*by,z=x*by+zz*ay;
    const zoom=scale*zoomFactor*(1+.04*z);
    const X=zoom*(az*xx-bz*yy)*1.21+w*.5,Y=zoom*(bz*xx+az*yy)+h*.5;
    const index=i*m+j;px[index]=X;py[index]=Y;
    const depth=min(1,max(.0,.5+.22*z));
    const light=.57+.43*depth;
    const hot=(.5+.5*sin(1*t-1.5+time*.28))*.62+.38*(si*.5+.5);
    const cool=.5+.5*cos(t+.65+time*.1);
    const red=(87+113*hot+34*(1-cool))*light;
    const green=(61+95*hot+95*cool)*light;
    const blue=236+19*depth;
    const power=(band+.23*cos(i*PI*24/n))*(.31+1.1*depth)*min(4,s*s*2.25);
    point(X,Y,power,red,green,blue);
   }
  }
  for(const [i,j,a,k,b] of dust){
    const idx=i*m+j;
    const radius=scale*zoomFactor*(a+.015)*.79;
    const x=px[idx]+radius*cos(b*2*PI+time*.34),y=py[idx]+radius*sin(b*2*PI+time*.35);
    point(x,y,(.09+.75*k)*s,157,154,255)
  }
  g.putImageData(im,0,0);
  ctx.save();
  ctx.globalAlpha=.62;ctx.filter='blur(6px)';ctx.drawImage(scratch,0,0);
  ctx.restore();
  ctx.drawImage(scratch,0,0);
 };
}
if(typeof module!=='undefined')module.exports=parametric;else root.parametric=parametric;
})(globalThis);