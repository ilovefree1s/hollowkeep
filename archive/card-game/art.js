/* Hollowkeep pixel art: every sprite is drawn in code on a small grid, shaded from the top-left, then outlined. */
(function(){
const OUT='#0b0910';
const RP={
  steel:['#46546c','#8a99b3','#c6d2e2','#f6faff'],gold:['#8a5612','#d49a2a','#f4d05c','#fff6c0'],
  skin:['#9a5a3c','#d89a6e','#f2c8a0','#ffe4c8'],leather:['#3a2214','#6e4426','#9a683c','#bf8a56'],
  green:['#173222','#2c5f3e','#4a9058','#7cc07a'],purple:['#2a1450','#55289a','#8552cc','#b890f4'],
  red:['#54121a','#9e242a','#d8483a','#ff8a66'],bone:['#8a8068','#d4cab0','#f2ecd8','#ffffff'],
  ghoul:['#28452e','#588a4a','#8cc06a','#c0e890'],fur:['#34200f','#684226','#94663c','#b88858'],
  stone:['#302c3c','#5a5568','#868194','#b4afc4'],ghost:['#1a2850','#38569a','#6a98d8','#c4eaff'],
  blue:['#1c2c66','#3858b8','#6c92e8','#a8c4ff'],dark:['#07060c','#15111e','#241d32','#352c48'],
  cyan:['#1c6c7c','#3cb8c8','#8cf0f0','#e8ffff'],ember:['#8a2410','#e0602e','#f8a848','#fff0a0'],
  pink:['#8a4050','#c8708a','#f0a0b0','#ffd0d8'],
  iron:['#232a38','#55627a','#93a1b6','#dfe7f2'],black:['#0c0b10','#24222b','#45424f','#7c7889'],blood:['#2c060a','#641018','#a0221f','#dc4a34'],
  pale:['#77747c','#bdb8b4','#e9e4da','#ffffff'],rot:['#333d32','#627458','#90a47c','#b9c79c'],char:['#121116','#27252d','#423f4b','#625e6e'],
  drag:['#1c3858','#487caa','#8cc0e0','#e6f9ff'],belly:['#6c8698','#b0c6d2','#dce9f0','#ffffff'],memb:['#0c1a2e','#1a3452','#2a4e76','#46789e'],
  ice:['#22405a','#5088ae','#94c6e2','#e2f7ff'],snowfur:['#74828e','#b4c0c8','#e6eef2','#ffffff'],frostbone:['#647c8c','#b0c8d4','#e2f0f6','#ffffff'],frozen:['#284454','#5a8aa0','#98c4d6','#dcf2fa'],zcloth:['#1c2a36','#3c5262','#607c8e'],
  linen:['#5a4a30','#a08a5c','#d0bc8a','#f0e2b8'],wolf:['#1a1a22','#3a3a48','#626276','#9898ae'],sand:['#3a1c0c','#7a3c16','#b4642a','#e49a50'],
  spider:['#0c0a10','#262030','#463c56','#6e6286'],snake:['#123a1a','#2a7632','#58b44c','#a6e67e'],leaf:['#102a12','#265a20','#4a9032','#8ace5e'],
  petal:['#5a1030','#a8205a','#e0508a','#ffa0c0'],crab:['#5a1410','#a8301c','#e05a34','#ffa070'],kraken:['#260c2a','#5a1a56','#923882','#d678be'],sea:['#0a2440','#1a4c7c','#4888bc','#b8e0f8']
};
const SC=2,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hash=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v)};
let VEC=true;const VK=6;
const INK=r=>dk(typeof r==='string'?r:r[0],.62);
const V={
  cel(c,path,r,size,ink){const g=c.g;
    if(typeof r==='string'){g.fillStyle=r;path(0,0);g.fill();return}
    g.save();path(0,0);g.clip();g.fillStyle=r[0];g.fillRect(-4,-4,200,200);
    const s=Math.max(.35,Math.min(1.5,size*.13));
    g.fillStyle=r[2];path(-s,-s);g.fill();g.fillStyle=r[1];path(-s+s*.5,-s+s*.5);g.fill();
    g.restore();
    if(ink&&!c.noInk){g.strokeStyle=INK(r);g.lineWidth=size<2.5?.22:.34;path(0,0);g.stroke()}},
  set(c,x,y,col){if(!col)return;const g=c.g;g.fillStyle=col;g.beginPath();g.arc(Math.round(x)+.5,Math.round(y)+.5,.58,0,7);g.fill()},
  dot(c,x,y,col){if(!col)return;const g=c.g;g.fillStyle=col;g.beginPath();g.arc(x/SC+.25,y/SC+.25,.32,0,7);g.fill()},
  rect(c,x,y,w,h,col){if(!col)return;c.g.fillStyle=col;c.g.fillRect(x,y,w,h)},
  box(c,x,y,w,h,r){const g=c.g,rad=Math.min(w,h)*.2;V.cel(c,(dx,dy)=>{g.beginPath();if(g.roundRect)g.roundRect(x+dx,y+dy,w,h,rad);else g.rect(x+dx,y+dy,w,h)},r,Math.min(w,h),true)},
  ell(c,cx,cy,rx,ry,r){if(!r)return;const g=c.g,X=cx+.5,Y=cy+.5,RX=rx+.3,RY=ry+.3;
    V.cel(c,(dx,dy)=>{g.beginPath();g.ellipse(X+dx,Y+dy,RX,RY,0,0,7)},r,Math.min(RX,RY)*2,Math.min(RX,RY)>1.2);
    if(typeof r!=='string'&&r[3]&&Math.min(RX,RY)>2.2){g.fillStyle=r[3];g.globalAlpha=.7;g.beginPath();g.ellipse(X-RX*.4,Y-RY*.45,RX*.26,RY*.17,-.6,0,7);g.fill();g.globalAlpha=1}},
  line(c,x0,y0,x1,y1,col,th){if(!col)return;const g=c.g;g.strokeStyle=col;g.lineWidth=th===2?2:1;g.beginPath();g.moveTo(Math.round(x0)+.5,Math.round(y0)+.5);g.lineTo(Math.round(x1)+.5,Math.round(y1)+.5);g.stroke()},
  poly(c,pts,r){if(!r)return;const g=c.g,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),sz=Math.min(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys));
    V.cel(c,(dx,dy)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]+dx,p[1]+dy):g.moveTo(p[0]+dx,p[1]+dy));g.closePath()},r,sz,true)}
};
function brush(g,W,H,n,seed,atop){let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;g.save();if(atop)g.globalCompositeOperation='source-atop';g.lineCap='round';
  for(let i=0;i<n;i++){const x=rnd()*W,y=rnd()*H,len=W*(.02+rnd()*.06),an=-.5+rnd()*1.0;g.strokeStyle=rnd()>.5?'rgba(255,255,255,'+(.03+rnd()*.05)+')':'rgba(0,0,0,'+(.04+rnd()*.07)+')';g.lineWidth=W*(.006+rnd()*.016);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*len,y+Math.sin(an)*len);g.stroke()}g.restore()}
function vfinish(o,plain){
  const src=o.c.cv,W=src.width,H=src.height;if(plain&&!o.shadow)return src.toDataURL();
  const pg=src.getContext('2d');pg.save();pg.setTransform(1,0,0,1,0,0);if(!plain){brush(pg,W,H,120,W+H,true);pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(40,70,90,.10)';pg.fillRect(0,0,W,H)}pg.restore();
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  if(o.shadow){g.fillStyle='rgba(0,0,0,.42)';g.beginPath();g.ellipse((o.shadow[0]+.5)*VK,(o.shadow[1]+.5)*VK,o.shadow[2]*VK,o.shadow[3]*VK*1.7,0,0,7);g.fill()}
  if(!plain){const sil=document.createElement('canvas');sil.width=W;sil.height=H;const sg=sil.getContext('2d');sg.drawImage(src,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#0c0910';sg.fillRect(0,0,W,H);
    const t=VK*.5;for(let k=0;k<12;k++){const an=k/12*6.283;g.drawImage(sil,Math.cos(an)*t,Math.sin(an)*t)}}
  g.globalAlpha=o.alpha||1;g.drawImage(src,0,0);return cv.toDataURL();
}
function C(w,h){if(VEC){const cv=document.createElement('canvas');cv.width=w*VK;cv.height=h*VK;const g=cv.getContext('2d');g.scale(VK,VK);g.lineJoin='round';g.lineCap='round';return{v:1,w:w*SC,h:h*SC,cv,g,d:[]}}return{w:w*SC,h:h*SC,d:new Array(w*h*SC*SC).fill(0)}}
function fset(c,x,y,col){if(col&&x>=0&&y>=0&&x<c.w&&y<c.h)c.d[y*c.w+x]=col}
function set(c,x,y,col){if(c.v)return V.set(c,x,y,col);x=Math.round(x)*SC;y=Math.round(y)*SC;for(let j=0;j<SC;j++)for(let i=0;i<SC;i++)fset(c,x+i,y+j,col)}
function clr(c,x,y){if(c.v)return c.g.clearRect(x,y,1,1);x*=SC;y*=SC;for(let j=0;j<SC;j++)for(let i=0;i<SC;i++)if(x+i<c.w&&y+j<c.h)c.d[(y+j)*c.w+x+i]=0}
function rect(c,x,y,w,h,col){if(c.v)return V.rect(c,x,y,w,h,col);const x0=Math.round(x*SC),y0=Math.round(y*SC),x1=Math.round((x+w)*SC),y1=Math.round((y+h)*SC);for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++)fset(c,i,j,col)}
function box(c,x,y,w,h,r){if(c.v)return V.box(c,x,y,w,h,r);const x0=x*SC,y0=y*SC,W=w*SC,H=h*SC;for(let j=0;j<H;j++)for(let i=0;i<W;i++){let col=r[1];
  if(i>=W-2||j>=H-2)col=r[0];else if(j===0||i===0)col=r[3]||r[2];else if(j===1||i===1)col=r[2];else if(i+j<(W+H)*.3&&BAY[(i&3)+((j&3)<<2)]<4)col=r[2];else if(i+j>(W+H)*.72&&BAY[(i&3)+((j&3)<<2)]<4)col=r[0];
  fset(c,x0+i,y0+j,col)}}
function ell(c,cx,cy,rx,ry,r){if(!r)return;if(c.v)return V.ell(c,cx,cy,rx,ry,r);const X=(cx+.5)*SC-.5,Y=(cy+.5)*SC-.5,RX=rx*SC+.5,RY=ry*SC+.5;
  for(let y=Math.floor(Y-RY);y<=Math.ceil(Y+RY);y++)for(let x=Math.floor(X-RX);x<=Math.ceil(X+RX);x++){
    const nx=(x-X)/RX,ny=(y-Y)/RY;if(nx*nx+ny*ny>1)continue;
    if(typeof r==='string'){fset(c,x,y,r);continue}
    const v=-(nx*.65+ny*.75)+(BAY[(x&3)+((y&3)<<2)]/15-.5)*.22;fset(c,x,y,v>.78&&r[3]?r[3]:v>.28?r[2]:v<-.38?r[0]:r[1]);
  }
}
function line(c,x0,y0,x1,y1,col,th){
  if(c.v)return V.line(c,x0,y0,x1,y1,col,th);
  x0=Math.round(x0*SC);y0=Math.round(y0*SC);x1=Math.round(x1*SC);y1=Math.round(y1*SC);const b=SC*(th===2?2:1);
  const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;
  for(;;){for(let j=0;j<SC;j++)for(let i=0;i<b;i++)fset(c,x0+i,y0+j,col);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}
}
function fillPoly(pts){const s=new Set(),ys=pts.map(p=>p[1]);
  for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++){const yc=y+.5,xs=[];
    for(let i=0;i<pts.length;i++){const A=pts[i],B=pts[(i+1)%pts.length];if((A[1]<=yc&&B[1]>yc)||(B[1]<=yc&&A[1]>yc))xs.push(A[0]+(yc-A[1])/(B[1]-A[1])*(B[0]-A[0]))}
    xs.sort((p,q)=>p-q);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.ceil(xs[k]-.5);x<xs[k+1]-.5;x++)s.add(x*4096+y)}
  return s}
function poly(c,pts,r){
  if(c.v)return V.poly(c,pts,r);
  const s=fillPoly(pts.map(p=>[p[0]*SC,p[1]*SC])),H=(x,y)=>s.has(x*4096+y);
  for(const k of s){const x=Math.floor(k/4096),y=k-x*4096;let col=r;
    if(typeof r!=='string'){col=r[1];if(!H(x-1,y)||!H(x,y-1))col=r[2];else if(!H(x+1,y)||!H(x,y+1)||!H(x+2,y)||!H(x,y+2))col=r[0];else if(BAY[(x&3)+((y&3)<<2)]<2&&(!H(x-3,y)||!H(x,y-3)))col=r[2]}
    fset(c,x,y,col)}
}
function dk(hex,t){if(typeof hex!=='string'||hex[0]!=='#'||hex.length!==7)return OUT;const n=parseInt(hex.slice(1),16),m=(v,o)=>Math.round(v*(1-t)+o*t);
  return '#'+((1<<24)+(m(n>>16,9)<<16)+(m((n>>8)&255,7)<<8)+m(n&255,14)).toString(16).slice(1)}
function outline(c){if(c.v)return;const o=c.d.slice(),w=c.w;for(let y=0;y<c.h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(c.d[i])continue;
  const L=x>0&&c.d[i-1],U=y>0&&c.d[i-w],Rt=x<w-1&&c.d[i+1],D=y<c.h-1&&c.d[i+w],n=D||Rt||L||U;if(!n)continue;o[i]=(D||Rt)&&!(L||U)?dk(n,.66):dk(n,.88)}c.d=o}
const FAM={steel:'m',iron:'m',black:'m',gold:'m',fur:'h',wolf:'h',snowfur:'h',drag:'s',snake:'s',ghoul:'s',rot:'s',frozen:'s',kraken:'s',crab:'s',sand:'s',
  blood:'c',purple:'c',green:'c',char:'c',red:'c',linen:'c',zcloth:'c',ghost:'c',memb:'c',stone:'k',ice:'k',bone:'k',frostbone:'k',leather:'k',leaf:'k',belly:'k',spider:'h'};
function texture(c){
  if(c.v)return;
  const map={};for(const k in FAM){const r=RP[k];for(let i=0;i<r.length;i++)if(!(r[i] in map))map[r[i]]=[k,i]}
  for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++){const i=y*c.w+x,m=map[c.d[i]];if(!m)continue;const r=RP[m[0]],f=FAM[m[0]];let k=m[1];const h=hash(x,y);
    if(f==='m'){if(k>0&&k<3&&(x+y*2)%26<2)k++;else if(k===1&&h<.05)k=0}
    else if(f==='h'){const hh=hash(x,y>>1);if(hh<.14&&k>0)k--;else if(hh>.86&&k<2)k++}
    else if(f==='s'){const xo=(x+((y>>2)&1)*2)&3;if((y&3)===0&&xo===0&&k>0)k--;else if((y&3)===3&&xo===0&&k<2)k++;else if((y&3)===0&&xo===1&&k>0&&k<3)k--}
    else if(f==='c'){const t=Math.sin(x*.52+m[0].length*1.7+Math.sin(y*.11)*1.2);if(t>.9&&k>0)k--;else if(t<-.93&&k<2)k++}
    else{if(h<.05&&k>0)k--;else if(h>.965&&k<2)k++}
    c.d[i]=r[k];
  }
}
function paint(g,c,ox,oy,from,to){for(let y=from;y<to;y++)for(let x=0;x<c.w;x++){const col=c.d[y*c.w+x];if(col){g.fillStyle=col;g.fillRect(ox+x,oy+y,1,1)}}}
function shade(g,c,shadow,ox){if(!shadow)return;g.fillStyle='rgba(0,0,0,.5)';const X=(shadow[0]+.5)*SC,Y=(shadow[1]+.5)*SC,RX=shadow[2]*SC,RY=shadow[3]*SC;
  for(let y=Math.floor(Y-RY);y<=Y+RY;y++)for(let x=Math.floor(X-RX);x<=X+RX;x++){const nx=(x-X)/RX,ny=(y-Y)/RY;if(nx*nx+ny*ny<=1&&y<c.h)g.fillRect(ox+x,y,1,1)}}
function toURL(c,shadow,alpha){
  if(c.v)return vfinish({c,shadow,alpha},true);
  const cv=document.createElement('canvas');cv.width=c.w;cv.height=c.h;const g=cv.getContext('2d');
  shade(g,c,shadow,0);g.globalAlpha=alpha||1;paint(g,c,0,0,0,c.h);return cv.toDataURL();
}
function toStrip(c,shadow,alpha,float){
  const cv=document.createElement('canvas');cv.width=c.w*2;cv.height=c.h;const g=cv.getContext('2d');
  shade(g,c,shadow,0);shade(g,c,shadow,c.w);g.globalAlpha=alpha||1;paint(g,c,0,0,0,c.h);
  if(float){paint(g,c,c.w,2,0,c.h-2)}else{const sp=Math.round(c.h*.66);paint(g,c,c.w,0,sp,c.h);paint(g,c,c.w,1,0,sp)}
  return cv.toDataURL();
}
const fin=(c,shadow,alpha)=>({c,shadow,alpha});
const finish=o=>{if(o.c.v)return vfinish(o);outline(o.c);return toURL(o.c,o.shadow,o.alpha)};
const FL={frost:true};
function chain(c,pts,r0,r1,r){c.noInk=1;try{chain0(c,pts,r0,r1,r)}finally{c.noInk=0}}
function chain0(c,pts,r0,r1,r){let tot=0;const seg=[];for(let i=0;i+1<pts.length;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);tot+=d}let acc=0;for(let i=0;i<seg.length;i++){const n=Math.max(1,Math.ceil(seg[i]*1.5));for(let k=0;k<=n;k++){const t=k/n,g=(acc+seg[i]*t)/tot,rad=r0+(r1-r0)*g;ell(c,pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t,rad,rad,r)}acc+=seg[i]}}
const S=RP.steel,G=RP.gold,SK=RP.skin,L=RP.leather;

const DRAW={
fighter(){const c=C(32,32),I=RP.iron,Bl=RP.blood,K=RP.black;
  poly(c,[[9,13],[23,13],[25,28],[7,28]],[Bl[0],Bl[0],Bl[1]]);
  box(c,11,22,4,7,I);box(c,17,22,4,7,I);rect(c,11,25,4,1,I[0]);rect(c,17,25,4,1,I[0]);
  rect(c,10,28,6,2,I[0]);rect(c,10,28,6,1,I[1]);rect(c,16,28,6,2,I[0]);rect(c,16,28,6,1,I[1]);
  box(c,10,13,12,9,I);
  poly(c,[[13,14],[19,14],[19,24],[16,26],[13,24]],Bl);rect(c,15,15,2,7,K[0]);rect(c,14,17,4,1,K[0]);
  rect(c,10,21,3,1,L[0]);rect(c,19,21,3,1,L[0]);
  ell(c,10,14,3.2,2.8,I);ell(c,21.5,14,3.2,2.8,I);
  for(const x of[7,8,9,10,11,12,19,20,21,22,23,24])set(c,x,12,x%2?'#e6eef2':'#b4c0c8');for(const x of[8,10,21,23])set(c,x,11,'#ffffff');
  box(c,11,2,10,10,I);rect(c,11,2,10,1,I[3]);rect(c,12,6,8,1,K[0]);rect(c,15,4,2,7,K[0]);rect(c,13,9,1,2,K[1]);rect(c,18,9,1,2,K[1]);rect(c,11,11,10,1,I[0]);
  box(c,22,15,4,3,I);
  rect(c,25,2,2,14,S[2]);rect(c,26,3,1,13,S[1]);rect(c,25,2,1,8,S[3]);set(c,25,1,S[3]);
  rect(c,23,16,6,1,I[0]);set(c,23,16,I[2]);rect(c,25,17,2,3,L[1]);rect(c,25,20,2,1,I[2]);
  poly(c,[[3,14],[12,14],[12,22],[7.5,28],[3,22]],Bl);rect(c,3,14,9,1,I[1]);
  rect(c,7,16,1,9,G[1]);rect(c,5,18,5,1,G[1]);set(c,7,18,G[3]);set(c,4,16,I[2]);set(c,10,16,I[2]);
  return fin(c,[16,30,10,1.6])},
rogue(){const c=C(32,32),Gn=RP.char,Bl=RP.blood;
  poly(c,[[10,12],[22,12],[27,28],[5,28]],[Gn[0],Gn[0],Gn[1]]);
  box(c,12,22,3,7,L);box(c,17,22,3,7,L);rect(c,11,28,5,2,RP.dark[1]);rect(c,16,28,5,2,RP.dark[1]);rect(c,11,28,5,1,RP.dark[3]);rect(c,16,28,5,1,RP.dark[3]);
  box(c,11,13,10,10,L);line(c,12,14,19,21,L[0]);line(c,13,14,20,21,L[3]);
  rect(c,11,21,10,1,RP.dark[1]);rect(c,15,21,2,1,S[1]);set(c,13,17,S[2]);set(c,17,15,S[2]);
  box(c,8,14,3,6,Gn);box(c,21,14,3,6,Gn);rect(c,8,20,3,2,SK[1]);rect(c,21,20,3,2,SK[1]);
  ell(c,15.5,7.5,5.5,5.5,[Gn[0],Gn[2],Gn[3]]);poly(c,[[18,2],[22,1],[21,6]],Gn);
  ell(c,15.5,8.6,3.3,3.2,RP.dark[0]);rect(c,13,10,6,2,Bl[1]);rect(c,13,10,6,1,Bl[2]);
  rect(c,13,8,2,1,'#f6f2d0');rect(c,17,8,2,1,'#f6f2d0');
  poly(c,[[9,12],[22,12],[24,15],[7,15]],[Gn[0],Gn[2],Gn[3]]);for(let x=9;x<23;x++)set(c,x,12,x%2?'#e6eef2':'#b4c0c8');set(c,11,11,'#ffffff');set(c,20,11,'#ffffff');
  line(c,8,22,4,27,S[2]);line(c,9,22,5,27,S[1]);set(c,3,28,S[3]);rect(c,8,21,3,1,S[0]);
  rect(c,22,10,1,10,S[2]);rect(c,23,11,1,9,S[1]);set(c,22,9,S[3]);rect(c,20,20,5,1,S[0]);
  return fin(c,[16,30,10,1.6])},
wizard(){const c=C(32,32),Bl=RP.blood,K=RP.black,Pa=RP.pale;
  poly(c,[[11,14],[21,14],[25,30],[7,30]],Bl);
  rect(c,15,15,2,14,K[0]);rect(c,8,29,17,1,K[1]);
  for(const p of[[10,26],[12,28],[20,26],[22,28],[11,22],[21,23]])set(c,p[0],p[1],Bl[3]);
  poly(c,[[8,13],[23,13],[25,17],[6,17]],K);set(c,15,14,G[2]);set(c,16,14,G[2]);
  ell(c,9.5,18.5,3,3.2,Bl);ell(c,22,18.5,3,3.2,Bl);
  rect(c,10,21,12,1,L[0]);rect(c,18,22,2,2,RP.bone[1]);set(c,18,22,RP.bone[2]);
  ell(c,15.5,8,6,6,K);poly(c,[[13,2],[16,-1],[19,2]],K);
  ell(c,15.5,9.6,3.4,3.8,Pa);rect(c,13,9,2,1,'#200408');rect(c,17,9,2,1,'#200408');set(c,13,9,'#ff3020');set(c,18,9,'#ff3020');
  set(c,13,10,Bl[2]);set(c,13,11,Bl[2]);set(c,18,10,Bl[2]);set(c,18,11,Bl[2]);set(c,18,12,Bl[1]);
  rect(c,14,12,3,1,'#4a0a0e');
  rect(c,6,19,3,2,Pa[1]);
  ell(c,6,13,3,3,[Bl[1],Bl[2],Bl[3],'#ffd8c8']);set(c,6,17,Bl[2]);set(c,6,18,Bl[1]);set(c,3,9,Bl[3]);set(c,9,9,Bl[2]);set(c,2,13,Bl[2]);set(c,10,14,Bl[3]);
  rect(c,26,8,1,22,K[2]);rect(c,27,8,1,22,K[0]);rect(c,23,19,3,2,Pa[1]);
  poly(c,[[26.5,0],[29.5,4],[26.5,8],[23.5,4]],[Bl[1],Bl[2],Bl[3]]);set(c,26,3,'#ffd8c8');set(c,30,1,Bl[3]);set(c,23,7,Bl[2]);
  return fin(c,[16,30.5,10,1.4])},
rat(){const c=C(32,32),F=RP.snowfur,K=RP.pink;
  line(c,6,24,2,22,K[1]);line(c,2,22,1,18,K[1]);line(c,1,18,3,14,K[1]);line(c,3,14,6,13,K[2]);
  ell(c,9,23,5,5,F);ell(c,15,23,8,5,F);ell(c,23,21,5,4.4,F);ell(c,27.5,23,3,2,[F[1],F[2],F[3],F[3]]);
  set(c,30,22,K[2]);set(c,30,23,K[1]);
  ell(c,20.5,16,2,3,F);set(c,20,16,K[1]);set(c,21,17,K[1]);ell(c,24.5,16.5,1.6,2.4,F);set(c,24,17,K[1]);
  rect(c,24,20,2,2,'#200808');set(c,24,20,'#ff4030');set(c,25,20,'#ffb090');
  set(c,27,25,'#fff');set(c,28,25,'#fff');set(c,28,26,'#fff');
  rect(c,8,27,4,2,K[1]);rect(c,16,27,4,2,K[1]);rect(c,22,26,3,2,K[1]);set(c,11,28,K[2]);set(c,19,28,K[2]);set(c,24,27,K[2]);
  line(c,10,18,18,18,F[3]);set(c,13,19,F[3]);set(c,7,20,F[3]);
  line(c,29,21,31,19,F[3]);line(c,29,24,31,25,F[3]);
  return fin(c,[16,29.5,11,1.6])},
skel(){const c=C(32,32),B=RP.frostbone,D=RP.dark;
  ell(c,15.5,7,5,5,B);rect(c,12,6,3,3,D[0]);rect(c,17,6,3,3,D[0]);set(c,13,7,'#8cf0f0');set(c,18,7,'#8cf0f0');
  set(c,15,9,D[0]);set(c,16,9,D[0]);
  box(c,13,11,6,2,B);set(c,14,12,D[0]);set(c,16,12,D[0]);set(c,18,12,D[0]);set(c,14,11,B[2]);
  rect(c,10,14,12,7,D[1]);rect(c,15,13,2,11,B[1]);rect(c,15,13,1,11,B[2]);
  for(const y of[14,16,18,20]){const w=y===20?8:12,x=y===20?12:10;rect(c,x,y,w,1,B[1]);set(c,x,y,B[2]);set(c,x+1,y,B[2]);set(c,x+w-1,y,B[0])}
  ell(c,9.5,14,1.6,1.6,B);ell(c,22,14,1.6,1.6,B);
  box(c,11,23,10,2,B);set(c,15,24,D[0]);set(c,16,24,D[0]);
  line(c,9,15,7,21,B[1]);line(c,7,21,8,25,B[2]);set(c,7,26,B[2]);set(c,9,26,B[2]);set(c,8,26,B[1]);
  line(c,22,15,24,20,B[1]);rect(c,24,20,2,2,B[2]);
  line(c,13,25,12,29,B[1],2);line(c,18,25,19,29,B[1],2);rect(c,10,29,4,1,B[2]);rect(c,18,29,4,1,B[2]);
  line(c,25,21,29,6,S[1]);line(c,26,21,30,6,S[2]);set(c,30,5,S[3]);set(c,27,14,'#8a4a22');set(c,28,10,'#8a4a22');
  rect(c,23,19,5,1,L[2]);
  poly(c,[[2,16],[8,16],[8,22],[5,26],[2,22]],[L[0],L[1],L[2]]);set(c,5,20,S[2]);set(c,4,18,L[0]);set(c,6,23,L[0]);
  if(FL.frost){for(const p of[[7,27],[7,28],[24,22],[24,23],[11,21],[20,21],[20,22],[13,13],[18,13]])set(c,p[0],p[1],'#c8ecfa');rect(c,12,2,6,1,'#ffffff')}
  return fin(c,[16,30,9,1.5])},
zombie(){const c=C(32,32),Z=RP.frozen,K=RP.black,B=RP.bone,Cl=RP.zcloth;
  box(c,11,22,4,8,L);box(c,17,22,4,7,L);rect(c,10,29,6,1,Z[1]);rect(c,17,28,6,2,Z[1]);set(c,22,28,Z[2]);set(c,11,26,Z[1]);set(c,18,25,Z[1]);
  box(c,10,13,12,10,Cl);for(const x of[10,13,15,19,21])set(c,x,23,'#3c5262');
  rect(c,16,15,5,6,'#3a0a0c');for(const y of[15,17,19])rect(c,16,y,5,1,B[1]);set(c,17,16,'#a0221f');set(c,19,18,'#a0221f');set(c,18,20,'#a0221f');
  ell(c,14.5,8,5,5,Z);
  rect(c,11,7,3,2,K[0]);rect(c,16,7,2,2,K[0]);set(c,12,8,'#c8ffff');set(c,16,8,'#c8ffff');set(c,12,7,'#3cb8c8');set(c,17,7,'#3cb8c8');
  rect(c,12,11,6,2,'#2a0608');set(c,12,11,B[2]);set(c,14,11,B[2]);set(c,16,11,B[2]);set(c,13,12,B[1]);set(c,17,12,'#a0221f');set(c,15,13,'#a0221f');set(c,15,14,'#7a1418');
  set(c,12,3,K[1]);set(c,11,4,K[1]);set(c,14,2,K[1]);rect(c,16,3,3,2,'#7a1418');set(c,17,3,RP.pink[2]);set(c,18,4,RP.pink[1]);
  line(c,9,14,7,21,Z[1],2);rect(c,6,21,3,3,Z[2]);set(c,6,24,Z[3]);set(c,8,24,Z[3]);set(c,8,17,'#7a1418');
  line(c,21,14,27,15,Z[2]);line(c,21,15,27,16,Z[1]);line(c,21,16,27,17,Z[0]);rect(c,27,14,3,3,Z[2]);set(c,30,14,Z[3]);set(c,30,16,Z[3]);set(c,31,15,Z[3]);
  rect(c,21,13,2,4,Cl[1]);set(c,11,18,'#7a1418');set(c,12,19,'#7a1418');set(c,28,18,'#7a1418');set(c,28,20,'#7a1418');
  if(FL.frost){rect(c,11,3,5,1,'#f0faff');set(c,10,4,'#f0faff');set(c,12,2,'#f0faff');
  poly(c,[[6,10],[10,8],[12,13],[7,15]],RP.ice);set(c,8,10,'#ffffff');
  for(const p of[[22,18],[22,19],[24,18],[24,19],[24,20],[26,18],[28,17],[28,18],[28,19],[30,17],[13,14],[13,15],[7,25],[7,26]])set(c,p[0],p[1],'#c8ecfa');
  for(const p of[[11,15],[20,22],[12,26],[19,24],[14,20]])set(c,p[0],p[1],'#f0faff')}
  return fin(c,[16,30.5,10,1.4])},
cult(){const c=C(32,32),R=RP.blood,D=RP.dark;
  poly(c,[[10,13],[22,13],[26,30],[6,30]],R);
  rect(c,15,14,2,15,R[0]);rect(c,7,29,19,1,G[0]);
  rect(c,10,20,12,1,L[3]);set(c,14,21,L[3]);set(c,14,22,L[3]);set(c,14,23,L[2]);
  ell(c,9.5,17,3,3.6,R);ell(c,22.5,17,3,3.6,R);
  ell(c,15.5,8,6,6,R);poly(c,[[14,2],[17,-1],[19,3]],R);
  ell(c,15.5,9.2,3.6,3.8,D[0]);
  rect(c,13,9,2,1,'#ffb040');rect(c,17,9,2,1,'#ffb040');set(c,13,9,'#fff0a0');set(c,17,9,'#fff0a0');
  poly(c,[[13,15],[16,13],[19,15],[16,18]],G);set(c,15,15,R[3]);set(c,16,15,R[2]);
  rect(c,23,19,3,2,SK[1]);
  line(c,24,18,25,14,S[2]);line(c,25,14,24,10,S[2]);line(c,24,10,26,6,S[2]);set(c,26,5,S[3]);set(c,25,15,S[1]);
  rect(c,22,18,5,1,G[1]);
  rect(c,6,19,3,2,SK[1]);rect(c,5,21,5,1,G[1]);rect(c,6,22,3,3,RP.bone[1]);rect(c,6,22,1,3,RP.bone[2]);
  set(c,7,18,RP.ember[2]);set(c,7,17,RP.ember[3]);set(c,7,16,RP.ember[1]);set(c,8,17,RP.ember[1]);
  for(let x=7;x<26;x++)set(c,x,28,x%2?'#e6eef2':'#b4c0c8');for(const p of[[11,5],[12,4],[19,4],[20,5],[10,7],[21,7]])set(c,p[0],p[1],'#e6eef2');
  return fin(c,[16,30.5,10,1.4])},
wraith(){const c=C(32,32),W=RP.ghost,D=RP.dark;
  for(let y=11;y<30;y++){const t=(y-11)/19,hw=7.5-t*4+Math.sin(y*.9)*1.1,cx=15.5+Math.sin(y*.45)*1.6;
    for(let x=Math.round(cx-hw);x<=Math.round(cx+hw);x++){const u=(x-cx)/hw;if((y>24)&&((x+y)%3===0))continue;set(c,x,y,u<-.45?W[2]:u>.45?W[0]:W[1])}}
  ell(c,15.5,8,6.5,6.5,W);poly(c,[[11,3],[15,0],[20,3]],W);
  ell(c,15.5,9.5,4,4.6,D[0]);
  rect(c,12,9,3,2,RP.cyan[1]);rect(c,17,9,3,2,RP.cyan[1]);set(c,13,9,RP.cyan[3]);set(c,18,9,RP.cyan[3]);set(c,12,10,RP.cyan[2]);set(c,17,10,RP.cyan[2]);
  rect(c,14,13,4,1,RP.cyan[0]);
  poly(c,[[8,13],[23,13],[25,17],[6,17]],W);
  line(c,7,16,3,21,W[1],2);line(c,24,16,28,21,W[1],2);
  for(const p of[[2,22],[1,24],[3,24],[4,23],[2,25]])set(c,p[0],p[1],W[3]);
  for(const p of[[29,22],[30,24],[28,24],[27,23],[29,25]])set(c,p[0],p[1],W[3]);
  set(c,5,7,RP.cyan[2]);set(c,27,10,RP.cyan[2]);set(c,24,4,RP.cyan[1]);set(c,8,27,RP.cyan[1]);set(c,23,26,RP.cyan[2]);
  return fin(c,[15.5,31,6,1],.94)},
garg(){const c=C(32,32),T=RP.ice,D=RP.dark;
  poly(c,[[11,13],[1,3],[0,12],[2,21],[9,19]],[T[0],T[0],T[1]]);poly(c,[[21,13],[31,3],[32,12],[30,21],[23,19]],[T[0],T[0],T[1]]);
  line(c,10,13,2,5,T[2]);line(c,10,14,1,13,T[1]);line(c,10,15,3,20,T[1]);
  line(c,21,13,29,5,T[2]);line(c,21,14,30,13,T[1]);line(c,21,15,28,20,T[1]);
  ell(c,11,26,3.4,3.4,T);ell(c,20.5,26,3.4,3.4,T);
  rect(c,7,29,6,1,T[2]);rect(c,19,29,6,1,T[2]);for(const x of[7,9,11,19,21,23])set(c,x,30,'#fff');
  ell(c,15.5,19,6.5,7,T);
  line(c,13,17,18,17,T[0]);line(c,13,20,18,20,T[0]);set(c,15,18,T[0]);set(c,16,19,T[0]);
  box(c,8,16,3,8,T);box(c,21,16,3,8,T);rect(c,8,24,3,1,T[3]);rect(c,21,24,3,1,T[3]);
  ell(c,15.5,9,5,4.4,T);
  line(c,12,6,9,1,T[2]);line(c,13,6,10,1,T[1]);line(c,19,6,22,1,T[2]);line(c,18,6,21,1,T[1]);
  rect(c,12,8,3,2,D[0]);rect(c,17,8,3,2,D[0]);set(c,13,9,'#ff4028');set(c,18,9,'#ff4028');set(c,13,8,'#ffb080');set(c,18,8,'#ffb080');
  rect(c,13,11,6,2,D[0]);set(c,13,11,'#fff');set(c,18,11,'#fff');set(c,15,12,'#f0e8c0');set(c,16,12,'#f0e8c0');
  line(c,18,14,20,18,T[0]);if(FL.frost){set(c,11,21,'#ffffff');set(c,12,22,'#ffffff');set(c,19,23,'#ffffff');set(c,9,18,'#ffffff');for(const p of[[2,21],[2,22],[29,21],[29,22],[12,14],[19,14]])set(c,p[0],p[1],'#e2f7ff')}
  return fin(c,[15.5,30.5,10,1.4])},
fknight(){const c=C(32,32),K=RP.black,Bl=RP.blood;
  poly(c,[[8,12],[24,12],[27,30],[5,30]],[K[0],K[0],K[1]]);for(const x of[6,7,10,14,18,22,25])clr(c,x,29);for(const x of[6,11,21,25,26])clr(c,x,28);
  box(c,11,22,4,7,K);box(c,17,22,4,7,K);rect(c,10,28,6,2,K[0]);rect(c,10,28,6,1,K[2]);rect(c,16,28,6,2,K[0]);rect(c,16,28,6,1,K[2]);
  box(c,10,12,12,10,K);rect(c,15,13,2,8,Bl[1]);rect(c,13,15,6,1,Bl[1]);set(c,15,15,Bl[3]);set(c,16,15,Bl[3]);
  rect(c,10,21,12,1,Bl[0]);
  ell(c,9.5,13,3.6,3,K);ell(c,22,13,3.6,3,K);line(c,7,11,5,7,K[3]);line(c,24,11,26,7,K[3]);
  box(c,6,15,4,6,K);rect(c,6,21,4,2,K[2]);
  box(c,11,2,10,10,K);rect(c,12,6,8,2,'#1a0204');rect(c,13,6,2,1,'#ff3020');rect(c,17,6,2,1,'#ff3020');set(c,13,7,'#ff9070');set(c,17,7,'#ff9070');
  rect(c,15,8,2,4,K[0]);set(c,13,10,K[0]);set(c,18,10,K[0]);
  line(c,11,3,8,0,RP.bone[1]);line(c,10,4,7,1,RP.bone[0]);line(c,20,3,23,0,RP.bone[1]);line(c,21,4,24,1,RP.bone[0]);
  rect(c,26,0,3,17,S[1]);rect(c,26,0,1,17,S[2]);rect(c,28,1,1,16,S[0]);set(c,27,4,Bl[2]);set(c,27,5,Bl[2]);set(c,27,9,Bl[2]);set(c,26,12,Bl[1]);set(c,28,13,Bl[2]);
  rect(c,23,17,9,1,K[3]);rect(c,27,18,1,4,L[1]);set(c,27,22,Bl[2]);
  box(c,22,15,4,3,K);
  if(FL.frost){rect(c,7,10,5,1,'#e8f4fa');rect(c,20,10,5,1,'#e8f4fa');rect(c,12,2,8,1,'#c8dce8');for(const p of[[24,18],[24,19],[30,18],[30,19],[30,20],[6,23],[9,23],[9,24]])set(c,p[0],p[1],'#c8ecfa')}
  return fin(c,[16,30.5,11,1.4])},
whelp(){const c=C(32,32),D=RP.drag,Be=RP.belly,M=RP.memb,K=RP.black;
  poly(c,[[12,15],[2,4],[1,13],[4,19],[9,17]],M);line(c,12,15,2,5,D[1]);line(c,12,16,2,13,D[1]);
  poly(c,[[20,15],[30,4],[31,13],[28,19],[23,17]],M);line(c,20,15,30,5,D[1]);line(c,20,16,30,13,D[1]);
  for(let i=0;i<10;i++){const t=i/9;ell(c,21+t*9,27-t*5+Math.sin(t*3)*1.5,2.6-t*1.8,2.6-t*1.8,D)}set(c,31,21,D[3]);
  ell(c,11.5,26,3.4,3.4,D);ell(c,20,26,3.4,3.4,D);rect(c,9,29,5,1,D[2]);rect(c,18,29,5,1,D[2]);for(const x of[9,11,13,18,20,22])set(c,x,30,'#fff');
  ell(c,16,21,6,7,D);ell(c,16,23,3.4,4.6,Be);for(const y of[20,22,24,26])line(c,14,y,18,y,Be[0]);
  ell(c,16,14,3,3,D);ell(c,16,9,4.8,4.2,D);ell(c,16,12.4,3,2.2,[D[1],D[2],D[3],D[3]]);
  set(c,15,12,K[0]);set(c,17,12,K[0]);
  rect(c,12,8,2,2,'#061420');rect(c,18,8,2,2,'#061420');set(c,12,8,'#e8ffff');set(c,19,8,'#e8ffff');set(c,13,9,'#3cb8c8');set(c,18,9,'#3cb8c8');
  line(c,13,6,10,2,RP.bone[1]);line(c,19,6,22,2,RP.bone[1]);
  set(c,14,14,'#fff');set(c,16,14,'#fff');set(c,18,14,'#fff');set(c,15,15,RP.cyan[2]);set(c,16,16,RP.cyan[3]);set(c,17,15,RP.cyan[1]);
  return fin(c,[16,30.5,10,1.4])},
dragon(){const c=C(64,48),D=RP.drag,Be=RP.belly,M=RP.memb,K=RP.black,E=RP.cyan;
  const mir=p=>p.map(q=>[63-q[0],q[1]]),wing=[[25,24],[7,2],[1,10],[0,22],[5,20],[8,29],[13,25],[17,32],[22,28]];
  poly(c,wing,M);poly(c,mir(wing),M);
  for(const t of[[7,2],[0,22],[8,29],[17,32]]){line(c,25,24,t[0],t[1],D[1]);line(c,38,24,63-t[0],t[1],D[0])}
  line(c,25,24,7,2,D[2]);line(c,7,2,6,0,RP.bone[1]);line(c,56,2,57,0,RP.bone[1]);
  for(let i=0;i<16;i++){const t=i/15,r=3.8-t*2.9;ell(c,40+t*20,41-Math.sin(t*2.6)*7+t*2,r,r,D)}
  poly(c,[[59,35],[63,31],[63,39]],D);
  ell(c,22,39,6,6,D);ell(c,41,39,6,6,D);
  rect(c,17,44,9,2,D[1]);rect(c,37,44,9,2,D[1]);rect(c,17,44,9,1,D[2]);rect(c,37,44,9,1,D[2]);for(const x of[17,20,23,26,37,40,43,46])set(c,x,46,'#fff');
  ell(c,31.5,32,10,11,D);ell(c,31.5,34,6,9,Be);
  for(let y=27;y<43;y+=2){const hw=6*Math.sqrt(Math.max(0,1-Math.pow((y-34)/9,2)));if(hw>1.5)line(c,31.5-hw+1,y,31.5+hw-1,y,Be[0])}
  ell(c,21.5,30,3,4,D);ell(c,41.5,30,3,4,D);for(const x of[20,22,24,40,42,44])set(c,x,35,'#fff');
  for(let i=0;i<6;i++)ell(c,31.5,24-i*1.6,5-i*.3,3,D);
  ell(c,31.5,12,7.5,6.5,D);
  for(const sg of[-1,1]){line(c,31.5+sg*5,8,31.5+sg*10,0,RP.bone[1],2);line(c,31.5+sg*7,11,31.5+sg*13,6,RP.bone[0])}
  rect(c,25,10,5,1,D[0]);rect(c,34,10,5,1,D[0]);
  rect(c,26,11,3,2,'#061420');rect(c,35,11,3,2,'#061420');set(c,26,11,'#e8ffff');set(c,27,11,'#8cf0f0');set(c,36,11,'#e8ffff');set(c,37,11,'#8cf0f0');set(c,27,12,'#3cb8c8');set(c,36,12,'#3cb8c8');
  ell(c,31.5,17,5,4,[D[1],D[2],D[3],D[3]]);set(c,29,16,K[0]);set(c,34,16,K[0]);set(c,29,15,E[2]);set(c,34,15,E[2]);
  rect(c,27,20,10,2,'#061420');rect(c,28,20,8,1,E[1]);rect(c,30,20,4,1,E[3]);
  for(const x of[27,29,31,33,35])set(c,x,19,'#fff');for(const x of[28,30,32,34,36])set(c,x,22,'#fff');
  for(const p of[[31,4],[32,4],[31,3],[32,2]])set(c,p[0],p[1],D[3]);
  for(const p of[[24,28],[26,31],[23,34],[38,29],[39,33],[37,37],[20,37],[43,38]])set(c,p[0],p[1],D[3]);
  return fin(c,[32,46.5,24,1.5])},

wolf(){const c=C(32,32),W=RP.wolf;
  poly(c,[[2,14],[8,16],[8,21],[1,22]],W);
  box(c,6,22,3,8,W);box(c,10,23,3,7,[W[0],W[0],W[1]]);box(c,18,22,3,8,W);box(c,21,23,3,7,[W[0],W[0],W[1]]);
  rect(c,6,29,4,1,W[2]);rect(c,18,29,4,1,W[2]);rect(c,10,29,4,1,W[1]);rect(c,21,29,4,1,W[1]);
  ell(c,9,19,4.6,5,W);ell(c,14.5,19,8,5,W);ell(c,20.5,16,4.6,5.4,W);ell(c,24.5,12,4.6,4.2,W);
  poly(c,[[26,10],[31,13],[31,15],[26,16]],W);set(c,31,13,'#0a0810');set(c,30,13,'#0a0810');
  poly(c,[[21,9],[22,3],[24,8]],W);poly(c,[[24,8],[26,3],[27,9]],W);set(c,22,6,RP.pink[0]);set(c,26,6,RP.pink[0]);
  rect(c,25,11,2,1,'#ffb020');set(c,26,11,'#fff0a0');
  rect(c,27,16,4,1,'#2a0608');set(c,27,16,'#fff');set(c,29,16,'#fff');set(c,30,15,'#fff');set(c,28,17,'#a0221f');set(c,29,18,'#a0221f');
  for(const p of[[18,11],[16,12],[20,10],[14,13],[11,13],[8,14],[22,13]])set(c,p[0],p[1],W[3]);
  line(c,11,22,17,23,W[0]);
  return fin(c,[15,30.5,12,1.4])},
bandit(){const c=C(32,32),Cl=RP.linen,Bl=RP.blood,I=RP.iron;
  box(c,11,22,4,7,[L[0],'#54452c','#7c6842']);box(c,17,22,4,7,[L[0],'#54452c','#7c6842']);rect(c,10,28,6,2,RP.dark[1]);rect(c,16,28,6,2,RP.dark[1]);rect(c,10,28,6,1,RP.dark[3]);rect(c,16,28,6,1,RP.dark[3]);
  box(c,10,13,12,10,L);for(const x of[10,12,14,17,19,21])set(c,x,13,RP.fur[3]);rect(c,10,21,12,1,RP.dark[1]);rect(c,15,21,2,1,I[2]);line(c,11,14,20,20,L[0]);
  box(c,7,14,3,7,SK);box(c,22,14,3,7,SK);rect(c,7,18,3,1,L[0]);rect(c,22,18,3,1,L[0]);
  ell(c,15.5,8,4.8,4.8,SK);poly(c,[[10,8],[11,2],[20,2],[21,8],[18,6],[13,6]],[Cl[0],Cl[1],Cl[2]]);
  rect(c,12,10,8,3,Bl[1]);rect(c,12,10,8,1,Bl[2]);rect(c,13,8,2,1,RP.dark[0]);rect(c,17,8,2,1,RP.dark[0]);line(c,18,6,19,9,Bl[0]);
  rect(c,25,5,1,17,L[2]);rect(c,26,5,1,17,L[0]);poly(c,[[27,3],[31,1],[32,7],[31,11],[27,9]],S);set(c,30,4,Bl[2]);set(c,31,6,Bl[2]);set(c,29,8,Bl[1]);
  ell(c,6,20,4.8,4.8,[L[0],L[1],L[2],L[3]]);ell(c,6,20,1.6,1.6,I);line(c,2,20,10,20,L[0]);line(c,6,16,6,24,L[0]);ell(c,6,20,1.6,1.6,I);
  return fin(c,[16,30,10,1.6])},
warlord(){const c=C(48,48),I=RP.iron,K=RP.black,Bl=RP.blood,Fu=RP.fur;
  poly(c,[[9,16],[39,16],[44,45],[4,45]],Fu);
  box(c,16,34,7,11,I);box(c,25,34,7,11,I);rect(c,14,43,10,3,K[1]);rect(c,14,43,10,1,K[3]);rect(c,24,43,10,3,K[1]);rect(c,24,43,10,1,K[3]);rect(c,16,38,7,1,I[0]);rect(c,25,38,7,1,I[0]);
  box(c,13,17,22,18,I);poly(c,[[20,18],[28,18],[28,37],[24,41],[20,37]],Bl);
  ell(c,24,24,2.6,2.6,K);rect(c,23,26,3,2,K[0]);set(c,23,24,Bl[3]);set(c,25,24,Bl[3]);
  rect(c,13,32,22,2,L[0]);rect(c,22,32,4,2,G[1]);
  box(c,6,22,6,12,I);box(c,36,22,6,12,I);rect(c,6,30,6,4,I[2]);rect(c,36,30,6,4,I[2]);rect(c,6,33,6,1,I[0]);rect(c,36,33,6,1,I[0]);
  ell(c,10.5,19,6,5,I);ell(c,37.5,19,6,5,I);
  for(const sx of[[6,15,4,9],[11,14,11,8],[42,15,44,9],[37,14,37,8]])line(c,sx[0],sx[1],sx[2],sx[3],I[3],2);
  for(let x=15;x<33;x++){set(c,x,15,x%2?'#e6eef2':'#b4c0c8');set(c,x,16,x%3?'#b4c0c8':'#74828e')}
  box(c,18,2,12,13,I);rect(c,18,2,12,1,I[3]);rect(c,20,8,8,2,K[0]);set(c,21,8,'#ff3020');set(c,22,8,'#ff9070');set(c,26,8,'#ff3020');set(c,27,8,'#ff9070');rect(c,23,5,2,9,I[2]);
  for(const p of[[20,12],[21,13],[26,12],[27,13]])set(c,p[0],p[1],K[1]);
  line(c,18,6,13,4,RP.bone[1],2);line(c,13,4,10,-1,RP.bone[1],2);line(c,30,6,35,4,RP.bone[0],2);line(c,35,4,37,-1,RP.bone[0],2);
  rect(c,41,8,2,36,L[1]);rect(c,43,8,1,36,L[0]);
  box(c,36,0,12,10,K);rect(c,36,0,2,10,S[1]);rect(c,46,0,2,10,S[0]);rect(c,38,4,8,2,K[3]);set(c,37,3,Bl[2]);set(c,37,6,Bl[2]);set(c,36,8,Bl[1]);set(c,39,10,Bl[2]);set(c,39,11,Bl[1]);
  return fin(c,[24,46.5,19,1.5])},
scorpion(){const c=C(32,32),Sc=RP.sand,D=RP.dark;
  for(let i=0;i<4;i++){line(c,9+i*3,22,5+i*3,25,Sc[1]);line(c,5+i*3,25,4+i*3,29,Sc[0]);line(c,12+i*3,23,14+i*3,26,Sc[1]);line(c,14+i*3,26,15+i*3,29,Sc[0])}
  chain(c,[[7,20],[4,16],[4,11],[7,7],[11,5],[15,6]],2.6,1.6,Sc);poly(c,[[15,4],[21,8],[16,9]],[D[0],D[1],D[2]]);set(c,21,9,'#8cf040');set(c,21,10,'#5cb030');
  ell(c,14,21,7.5,4.2,Sc);for(const x of[9,12,15,18])line(c,x,18,x,24,Sc[0]);ell(c,21,20.5,4,3.6,Sc);
  line(c,23,19,26,15,Sc[1],2);ell(c,27.5,12.5,3.2,3.2,Sc);poly(c,[[27,12],[31,10],[31,13]],D[0]);
  line(c,23,22,27,23,Sc[1],2);ell(c,29,24.5,2.8,2.8,Sc);poly(c,[[29,24],[32,23],[32,26]],D[0]);
  set(c,21,19,'#ff4030');set(c,23,19,'#ff4030');set(c,22,20,D[0]);
  return fin(c,[15,30.5,12,1.4])},
pharaoh(){const c=C(48,48),Li=RP.linen,Bn=RP.blue,D=RP.dark,Gr=['#2c7a1c','#6cc040','#c0f080'];
  poly(c,[[15,22],[33,22],[40,46],[8,46]],Li);
  band(c,y=>y>=50&&y<92&&y%6===0,v=>v===Li[1],Li[0]);
  rect(c,22,24,4,21,G[1]);rect(c,22,24,1,21,G[2]);for(const y of[27,32,37,42])set(c,24,y,Bn[2]);rect(c,9,44,31,1,G[1]);rect(c,8,45,33,1,G[0]);
  ell(c,9,32,4,5.4,Li);ell(c,39,32,4,5.4,Li);line(c,6,31,12,33,Li[0]);line(c,36,31,42,33,Li[0]);
  ell(c,24,23.5,11,4,G);for(let x=14;x<35;x+=2)set(c,x,24,Bn[1]);for(let x=16;x<33;x+=2)set(c,x,26,RP.red[2]);
  poly(c,[[15,6],[33,6],[36,22],[30,22],[30,12],[18,12],[18,22],[12,22]],G);
  band(c,y=>y>=14&&y<44&&(y&3)<2,(v,x)=>x>=24&&x<72&&G.includes(v),Bn[1]);
  ell(c,24,13.5,6,6.6,Li);ell(c,24,7,8.6,4,G);for(let x=17;x<32;x+=3)rect(c,x,5,1,4,Bn[1]);
  rect(c,20,12,3,2,D[0]);rect(c,26,12,3,2,D[0]);set(c,21,12,'#8cf040');set(c,27,12,'#8cf040');set(c,21,13,'#2c7a1c');set(c,27,13,'#2c7a1c');
  rect(c,21,17,6,1,D[1]);for(const x of[22,24,26])set(c,x,17,Li[0]);line(c,19,15,21,16,Li[0]);line(c,29,15,27,16,Li[0]);
  rect(c,23,1,2,6,G[2]);set(c,23,1,'#ff3020');set(c,24,2,G[3]);rect(c,22,3,4,1,G[1]);
  rect(c,22,20,3,5,Bn[1]);rect(c,22,20,1,5,Bn[2]);rect(c,22,25,3,1,G[2]);
  rect(c,4,10,2,36,G[1]);rect(c,4,10,1,36,G[2]);for(let y=14;y<44;y+=5)rect(c,4,y,2,2,Bn[1]);
  line(c,5,10,8,6,G[2]);line(c,8,6,11,7,G[2]);line(c,11,7,11,10,G[1]);
  rect(c,3,30,4,3,Li[2]);rect(c,39,36,4,3,Li[2]);
  poly(c,[[39,34],[41,26],[43,31],[44,28],[45,35]],Gr);set(c,41,31,'#ffffff');set(c,42,33,'#ffffff');set(c,46,24,Gr[1]);set(c,38,23,Gr[2]);
  ell(c,24,30,2.4,2.4,Bn);set(c,23,29,Bn[3]);
  return fin(c,[24,46.5,17,1.5])},
spider(){const c=C(32,32),Sp=RP.spider,R=RP.red;
  const legs=[[[12,16],[8,8],[2,14]],[[11,18],[5,12],[1,20]],[[11,21],[5,18],[2,26]],[[12,24],[7,23],[5,30]]];
  for(const l of legs){for(const m of[0,1]){const f=x=>m?31-x:x;line(c,f(l[0][0]),l[0][1],f(l[1][0]),l[1][1],Sp[2],2);line(c,f(l[1][0]),l[1][1],f(l[2][0]),l[2][1],Sp[1]);set(c,f(l[1][0]),l[1][1],Sp[3])}}
  ell(c,15.5,22,6.6,6.6,Sp);rect(c,15,20,2,2,R[2]);rect(c,14,22,4,1,R[1]);rect(c,15,23,2,2,R[2]);for(const p of[[11,19],[20,19],[12,25],[19,25]])set(c,p[0],p[1],Sp[3]);
  ell(c,15.5,13.5,4.6,4,Sp);
  for(const p of[[13,12],[18,12]]){set(c,p[0],p[1],'#ff4030');set(c,p[0],p[1]-1,'#ffb090')}for(const p of[[14,10],[17,10],[12,14],[19,14],[14,14],[17,14]])set(c,p[0],p[1],'#c02018');
  line(c,14,16,13,19,RP.bone[2]);line(c,17,16,18,19,RP.bone[2]);set(c,13,20,'#8cf040');set(c,18,20,'#8cf040');
  return fin(c,[15.5,30.5,9,1.2])},
snake(){const c=C(32,32),Sn=RP.snake,Be=['#6a5a18','#b8a030','#e0d060','#f8f0a0'];
  line(c,25,25,30,21,Sn[1],2);set(c,31,20,Be[2]);set(c,31,19,Be[1]);
  ell(c,16,26.5,11.5,3.8,Sn);ell(c,15,22.5,8.5,3.4,Sn);
  for(const p of[[8,26],[12,27],[16,27],[20,27],[24,26],[10,22],[14,23],[18,23]]){set(c,p[0],p[1],Sn[0]);set(c,p[0]+1,p[1]-1,Sn[3])}
  chain(c,[[12,20],[11,15],[13,10]],3.2,3,Sn);
  ell(c,14.5,9.5,6.4,5.4,Sn);ell(c,14.5,11,3.4,4,Be);for(const y of[9,11,13])line(c,12,y,17,y,Be[0]);
  ell(c,15.5,5.5,3.6,3.2,Sn);rect(c,13,5,2,1,'#ffe040');set(c,14,5,'#0a0810');rect(c,17,5,2,1,'#ffe040');set(c,17,5,'#0a0810');
  set(c,14,8,'#fff');set(c,17,8,'#fff');set(c,14,9,'#fff');set(c,17,9,'#fff');line(c,16,8,16,11,R0());set(c,15,12,R0());set(c,17,12,R0());
  function R0(){return RP.red[2]}
  set(c,9,8,Sn[3]);set(c,20,8,Sn[0]);
  return fin(c,[16,30.5,12,1.2])},
vine(){const c=C(32,32),V=RP.leaf,Pk=RP.petal;
  for(const f of[[6,30],[11,31],[21,31],[26,30]])line(c,16,26,f[0],f[1],V[0],2);
  chain(c,[[16,27],[14,22],[17,17],[16,13]],3,2.4,V);
  poly(c,[[14,23],[5,19],[8,26]],V);poly(c,[[18,21],[27,17],[25,25]],V);line(c,13,23,7,21,V[0]);line(c,19,21,25,19,V[0]);
  line(c,14,17,7,12,V[1],2);line(c,7,12,3,6,V[1],2);line(c,3,6,6,3,V[2]);for(const p of[[9,15],[5,10],[3,8]])set(c,p[0],p[1],V[3]);
  line(c,18,17,25,13,V[1],2);line(c,25,13,28,7,V[1],2);line(c,28,7,25,4,V[2]);for(const p of[[22,16],[27,11],[29,9]])set(c,p[0]+1,p[1],V[3]);
  ell(c,16,7.5,7.5,5,V);ell(c,16,13,6,2.6,V);
  poly(c,[[9,9],[23,9],[21,13],[11,13]],[Pk[0],Pk[1],Pk[1]]);
  for(const x of[10,12,14,16,18,20,22])set(c,x,9,'#fff');for(const x of[11,13,15,17,19,21])set(c,x,12,'#f0e8c0');set(c,15,11,Pk[3]);set(c,16,11,Pk[3]);
  set(c,12,6,'#ffe040');set(c,20,6,'#ffe040');set(c,12,5,'#fff0a0');set(c,20,5,'#fff0a0');for(const p of[[15,4],[17,5],[10,7],[22,7]])set(c,p[0],p[1],Pk[2]);
  return fin(c,[16,31,9,1])},
hydra(){const c=C(48,48),Sn=RP.snake,Be=['#6a5a18','#b8a030','#e0d060','#f8f0a0'],R=RP.red;
  ell(c,24,41,19,5.4,Sn);ell(c,23,35,14,5,Sn);
  for(let x=8;x<42;x+=4){set(c,x,41,Sn[0]);set(c,x+1,40,Sn[3]);if(x>12&&x<36){set(c,x,35,Sn[0]);set(c,x+1,34,Sn[3])}}
  for(const m of[0,1]){const f=x=>m?47-x:x;
    chain(c,[[f(13),33],[f(7),26],[f(8),18]],3,2.4,Sn);ell(c,f(8.5),15,4,3.4,Sn);
    set(c,f(7),14,'#ffe040');set(c,f(10),14,'#ffe040');set(c,f(7),18,'#fff');set(c,f(10),18,'#fff');line(c,f(8),18,f(6),22,R[2]);
    set(c,f(5),12,RP.bone[1]);set(c,f(4),11,RP.bone[1]);set(c,f(12),12,RP.bone[1]);set(c,f(13),11,RP.bone[1])}
  chain(c,[[24,33],[23,25],[24,18]],5,4.4,Sn);
  ell(c,24,15,11,9,Sn);ell(c,24,17,5.6,7,Be);for(let y=12;y<24;y+=2){const hw=5.6*Math.sqrt(Math.max(0,1-Math.pow((y-17)/7,2)));if(hw>1.5)line(c,24-hw+1,y,24+hw-1,y,Be[0])}
  for(const p of[[15,12],[32,12],[14,17],[33,17],[17,8],[30,8]]){set(c,p[0],p[1],Sn[3]);set(c,p[0],p[1]+1,Sn[0])}
  ell(c,24,8,5.6,5,Sn);
  rect(c,20,7,3,2,'#281400');rect(c,25,7,3,2,'#281400');set(c,20,7,'#ffe040');set(c,21,7,'#ffb020');set(c,26,7,'#ffe040');set(c,27,7,'#ffb020');
  rect(c,21,11,6,2,'#2a0608');for(const x of[21,26]){set(c,x,11,'#fff');set(c,x,12,'#fff');set(c,x,13,'#fff')}set(c,23,11,'#fff');set(c,24,11,'#fff');
  line(c,24,12,24,16,R[2]);set(c,23,17,R[2]);set(c,25,17,R[2]);
  for(const sg of[-1,1]){line(c,24+sg*4,4,24+sg*7,-1,RP.bone[1],2)}poly(c,[[22,4],[24,0],[26,4]],G);set(c,24,3,R[2]);
  set(c,21,13,'#8cf040');set(c,21,14,'#8cf040');set(c,26,14,'#5cb030');
  return fin(c,[24,46.5,20,1.5])},
crab(){const c=C(32,32),Cr=RP.crab,D=RP.dark;
  for(let i=0;i<3;i++){line(c,9+i*2,23,5+i*2,26,Cr[1]);line(c,5+i*2,26,3+i*2,30,Cr[0]);line(c,22-i*2,23,26-i*2,26,Cr[1]);line(c,26-i*2,26,28-i*2,30,Cr[0])}
  line(c,8,19,4,14,Cr[1],2);line(c,23,19,27,15,Cr[1],2);
  ell(c,5,9,4.4,4.4,Cr);poly(c,[[4,8],[1,3],[6,6]],D[0]);set(c,3,6,'#fff');set(c,5,7,'#fff');
  ell(c,27.5,11,3.6,3.6,Cr);poly(c,[[28,10],[31,6],[27,8]],D[0]);
  ell(c,15.5,20.5,9.5,6,Cr);for(const p of[[10,18],[14,17],[19,18],[22,20],[12,22],[18,23]])set(c,p[0],p[1],Cr[3]);for(const p of[[8,21],[16,20],[21,23]])set(c,p[0],p[1],'#d8d0c0');
  line(c,12,15,12,11,Cr[1]);line(c,19,15,19,11,Cr[1]);ell(c,12,9.5,1.6,1.6,RP.bone);ell(c,19,9.5,1.6,1.6,RP.bone);set(c,12,10,D[0]);set(c,19,10,D[0]);
  rect(c,14,24,4,1,D[0]);set(c,13,25,D[1]);set(c,18,25,D[1]);
  return fin(c,[15.5,30.5,12,1.2])},
kraken(){const c=C(64,48),Kr=RP.kraken,Su=['#7a4a6a','#c89ab4','#f0d0e0'],Se=RP.sea;
  for(const m of[0,1]){const f=x=>m?63-x:x;
    chain(c,[[f(15),46],[f(10),34],[f(9),22],[f(13),13],[f(19),12],[f(21),17]],4,1.6,Kr);
    chain(c,[[f(4),46],[f(2),36],[f(4),27],[f(1),20]],3.2,1.2,Kr);
    for(const p of[[12,38],[11,32],[11,26],[13,19],[16,15]])set(c,f(p[0]),p[1],Su[1]);for(const p of[[4,40],[4,33],[5,28]])set(c,f(p[0]),p[1],Su[1])}
  ell(c,31.5,17,11,14,Kr);ell(c,31.5,30,13.5,10,Kr);
  for(const p of[[26,8],[35,6],[29,13],[38,13],[24,18],[33,19],[36,22],[27,24]]){set(c,p[0],p[1],Kr[3]);set(c,p[0]+1,p[1]+1,Kr[0])}
  for(const ex of[24,36]){rect(c,ex-1,27,7,5,Kr[0]);ell(c,ex+2,29.5,3,2.2,['#a87a10','#f0c020','#fff090','#ffffff']);rect(c,ex+2,28,1,4,'#0a0810')}
  line(c,23,25,29,26,Kr[0]);line(c,40,25,34,26,Kr[0]);
  for(const tx of[26,30,34,38])line(c,tx,37,tx+(tx<32?-1:1),42,Kr[1],2);
  for(let x=0;x<64;x++){const w=Math.round(Math.sin(x*.5)*1.2);rect(c,x,42+w,1,6-w,Se[1]);set(c,x,42+w,x%3?Se[2]:Se[3]);if((x+3)%5===0)set(c,x,45,Se[0])}
  for(const fx of[3,4,14,15,16,47,48,49,59,60])set(c,fx,41,'#ffffff');
  return fin(c)},

/* 16px icons */
i_fight(){const c=C(16,16);line(c,4,11,12,3,S[2]);line(c,5,12,13,4,S[1]);set(c,13,2,S[3]);set(c,12,2,S[3]);set(c,13,3,S[3]);
  line(c,2,9,6,13,G[1]);line(c,3,9,7,13,G[2]);line(c,2,13,4,11,L[2]);set(c,1,14,G[2]);return fin(c)},
i_elite(){const c=C(16,16),B=RP.bone,D=RP.dark;ell(c,7.5,6,5,5,B);box(c,5,10,6,3,B);rect(c,4,5,3,3,D[0]);rect(c,9,5,3,3,D[0]);set(c,5,6,'#ff4a30');set(c,10,6,'#ff4a30');set(c,7,9,D[0]);set(c,8,9,D[0]);set(c,6,12,D[0]);set(c,8,12,D[0]);set(c,10,12,D[0]);
  line(c,3,2,1,0,B[1]);line(c,12,2,14,0,B[1]);return fin(c)},
i_rest(){const c=C(16,16),E=RP.ember;poly(c,[[4,12],[5,6],[7,8],[8,2],[10,7],[11,5],[12,12]],E);poly(c,[[6,12],[7,9],[8,6],[9,9],[10,12]],[E[2],E[3],E[3]]);
  line(c,2,13,13,14,L[1]);line(c,2,14,13,12,L[2]);set(c,8,1,E[2]);set(c,12,3,E[1]);return fin(c)},
i_shop(){const c=C(16,16);for(const y of[11,8,5]){rect(c,3,y,10,3,G[0]);rect(c,3,y,2,3,G[1]);ell(c,7.5,y,5,1.8,G)}set(c,7,5,G[0]);set(c,8,5,G[0]);set(c,5,4,G[3]);return fin(c)},
i_chest(){const c=C(16,16);box(c,2,7,12,7,L);poly(c,[[2,7],[4,3],[12,3],[14,7]],[L[0],L[1],L[2]]);rect(c,2,7,12,1,G[1]);rect(c,7,6,2,4,G[2]);set(c,7,8,G[0]);rect(c,3,13,10,1,L[0]);return fin(c)},
i_card(){const c=C(16,16);box(c,4,1,9,14,RP.blue);rect(c,6,4,5,4,RP.dark[1]);set(c,8,6,G[2]);rect(c,6,10,5,1,RP.blue[3]);rect(c,6,12,4,1,RP.blue[3]);ell(c,4,2,1.8,1.8,G);return fin(c)},
i_hpup(){const c=C(16,16);ell(c,5,6,3.4,3.4,G);ell(c,10.5,6,3.4,3.4,G);poly(c,[[2,7],[14,7],[8,14]],[G[0],G[1],G[1]]);rect(c,7,5,2,6,'#fff6c0');rect(c,5,7,6,2,'#fff6c0');return fin(c)},
i_relic(){const c=C(16,16),Y=RP.cyan;poly(c,[[8,1],[14,6],[8,15],[2,6]],[Y[0],Y[1],Y[2]]);poly(c,[[8,1],[11,6],[8,15],[5,6]],[Y[1],Y[2],Y[3]]);line(c,2,6,14,6,Y[0]);set(c,6,4,'#fff');return fin(c)},
i_boss(){const c=C(16,16);rect(c,2,8,12,4,G[1]);rect(c,2,8,12,1,G[2]);rect(c,2,11,12,1,G[0]);poly(c,[[2,8],[2,3],[5,8]],G);poly(c,[[6,8],[8,1],[10,8]],G);poly(c,[[11,8],[14,3],[14,8]],G);
  set(c,8,10,RP.red[2]);set(c,7,10,RP.red[1]);set(c,4,10,RP.cyan[2]);set(c,11,10,RP.cyan[2]);set(c,8,1,G[3]);return fin(c)},
i_event(){const c=C(16,16),Y=RP.cyan;line(c,5,4,7,2,Y[2]);line(c,7,2,9,2,Y[2]);line(c,9,2,11,4,Y[2]);line(c,11,4,11,6,Y[1]);line(c,11,6,8,9,Y[1]);rect(c,8,9,1,2,Y[1]);rect(c,7,13,2,2,Y[2]);
  for(const p of[[5,4],[6,3],[10,3],[11,5],[10,7],[9,8]])set(c,p[0]+1,p[1],Y[1]);set(c,7,13,Y[3]);return fin(c)},
/* card art */
a_sword(){const c=C(16,16);line(c,3,12,12,3,S[2]);line(c,4,13,13,4,S[1]);set(c,13,2,S[3]);set(c,12,2,S[3]);set(c,13,3,S[3]);line(c,2,9,6,13,G[1]);line(c,1,13,3,11,L[2]);
  set(c,9,1,'#fff');set(c,14,7,'#fff');return fin(c)},
a_dagger(){const c=C(16,16);line(c,6,9,12,3,S[2]);set(c,13,2,S[3]);line(c,4,8,8,12,G[1]);line(c,3,13,5,11,L[2]);line(c,10,13,14,9,RP.green[2]);set(c,14,8,RP.green[3]);return fin(c)},
a_blood(){const c=C(16,16),R=RP.blood;poly(c,[[8,1],[12,9],[11,13],[8,15],[5,13],[4,9]],[R[1],R[2],R[3]]);set(c,7,7,'#ffd8c8');set(c,6,9,'#ffd8c8');set(c,2,4,R[2]);set(c,13,3,R[3]);set(c,14,12,R[2]);return fin(c)},
a_shield(){const c=C(16,16);poly(c,[[3,2],[13,2],[13,9],[8,15],[3,9]],RP.iron);rect(c,7,3,2,10,RP.blood[2]);rect(c,4,6,8,2,RP.blood[2]);set(c,7,6,RP.blood[3]);return fin(c)},
a_fire(){const c=C(16,16),E=RP.ember;poly(c,[[3,14],[4,7],[6,9],[8,1],[11,7],[12,5],[13,14]],E);poly(c,[[6,14],[7,10],[8,7],[10,11],[10,14]],[E[2],E[3],E[3]]);return fin(c)},
a_bolt(){const c=C(16,16),Y=RP.cyan;poly(c,[[9,0],[4,8],[7,8],[5,15],[12,6],[9,6],[11,0]],[Y[1],Y[2],Y[3]]);return fin(c)},
a_frost(){const c=C(16,16),Y=RP.ghost;line(c,8,1,8,14,Y[3]);line(c,2,4,13,11,Y[2]);line(c,13,4,2,11,Y[2]);for(const p of[[6,2],[10,2],[6,13],[10,13],[2,6],[13,6],[2,9],[13,9]])set(c,p[0],p[1],Y[3]);set(c,8,8,'#fff');return fin(c)},
a_poison(){const c=C(16,16),N=RP.ghoul;poly(c,[[8,1],[12,9],[11,13],[8,15],[5,13],[4,9]],N);set(c,7,7,N[3]);set(c,6,9,N[3]);set(c,9,11,RP.dark[0]);set(c,7,11,RP.dark[0]);return fin(c)},
a_eye(){const c=C(16,16);ell(c,7.5,8,6.5,4,RP.bone);ell(c,7.5,8,2.6,3,RP.gold);ell(c,7.5,8,1,1.6,RP.dark[0]);set(c,6,7,'#fff');return fin(c)},
a_wind(){const c=C(16,16),Gn=RP.green;line(c,1,5,10,5,Gn[3]);line(c,10,5,12,3,Gn[3]);line(c,3,8,13,8,Gn[2]);line(c,13,8,14,10,Gn[2]);line(c,1,11,8,11,Gn[3]);line(c,8,11,10,13,Gn[3]);return fin(c)},
a_heart(){const c=C(16,16),R=RP.red;ell(c,5,6,3.4,3.4,R);ell(c,10.5,6,3.4,3.4,R);poly(c,[[2,7],[14,7],[8,14]],[R[0],R[1],R[1]]);set(c,4,4,'#fff');return fin(c)},
a_skull(){return DRAW.i_elite()},
a_coin(){return DRAW.i_shop()},
a_star(){const c=C(16,16),P=RP.blood;poly(c,[[8,0],[10,6],[15,7],[11,10],[12,15],[8,12],[4,15],[5,10],[1,7],[6,6]],[P[1],P[2],P[3]]);set(c,8,7,'#fff');return fin(c)},
a_horn(){const c=C(16,16);poly(c,[[1,6],[4,5],[13,2],[14,12],[4,9],[1,9]],G);line(c,5,10,6,14,L[2]);set(c,15,5,'#fff');set(c,15,8,'#fff');return fin(c)},
a_moon(){const c=C(16,16),M=RP.ghost;poly(c,[[9,1],[5,3],[3,7],[4,11],[8,14],[12,14],[9,12],[7,9],[7,5]],[M[1],M[2],M[3]]);set(c,13,3,'#fff');set(c,14,9,M[3]);set(c,12,6,M[2]);return fin(c)}
};
function band(c,rows,test,col){for(let y=0;y<c.h;y++)if(rows(y))for(let x=0;x<c.w;x++){const i=y*c.w+x;if(c.d[i]&&test(c.d[i],x,y))c.d[i]=col}}
const cache={};

const HD={
fighter(c,f){const I=RP.iron,K=RP.black;
  for(const x of[24,27,36,39])f(x,21,K[0]);for(const x of[25,28,35,38])f(x,23,K[1]);
  for(const p of[[23,5],[40,5],[23,20],[40,20],[23,12],[40,12]])f(p[0],p[1],I[3]);
  for(let y=5;y<22;y++)f(22,y,I[3]);for(let x=24;x<40;x+=2)f(x,4,'#ffffff');
  for(let y=6;y<30;y+=2)f(50,y,'#ffffff');f(51,3,'#ffffff');f(50,4,'#ffffff');
  for(const p of[[8,30],[22,30],[8,42],[22,42],[15,52]])f(p[0],p[1],RP.gold[2]);
  for(let y=30;y<50;y+=3)f(7,y,RP.blood[3]);
  for(const p of[[22,47],[30,47],[34,47],[42,47],[23,51],[35,51]])f(p[0],p[1],I[3])},
rogue(c,f){
  f(26,16,'#ffffff');f(27,16,'#1a0a0a');f(28,16,'#f6f2d0');f(34,16,'#ffffff');f(35,16,'#1a0a0a');f(36,16,'#f6f2d0');
  for(let x=26;x<38;x++)f(x,15,'#0a0810');f(26,17,'#0a0810');f(37,17,'#0a0810');
  for(let x=27;x<37;x+=2)f(x,22,RP.blood[3]);for(let x=26;x<38;x+=3)f(x,21,RP.blood[0]);
  for(let y=20;y<40;y+=2)f(44,y,'#ffffff');for(const p of[[26,30],[30,34],[34,38],[38,42]])f(p[0],p[1],RP.gold[1])},
wizard(c,f){const Bl=RP.blood,Pa=RP.pale;
  for(const x of[26,27,34,35]){f(x,17,'#0a0408')}f(26,18,'#ff5040');f(27,18,'#ffd0c0');f(35,18,'#ff5040');f(36,18,'#ffd0c0');f(26,19,'#8a1018');f(36,19,'#8a1018');
  for(let y=20;y<25;y++){f(27,y,Bl[2]);f(36,y,Bl[2])}f(28,24,'#3a0608');f(30,25,'#3a0608');f(33,25,'#3a0608');f(31,24,Pa[0]);f(32,24,Pa[0]);
  for(const p of[[30,21],[33,21]])f(p[0],p[1],Pa[0]);
  f(10,23,'#ffffff');f(11,22,'#ffffff');f(11,23,'#ffd8c8');f(14,30,Bl[3]);f(9,31,Bl[2]);for(const p of[[12,36],[12,38],[13,40]])f(p[0],p[1],Bl[2]);
  f(52,4,'#ffffff');f(53,5,'#ffd8c8');f(51,6,'#ffffff');
  for(let y=34;y<58;y+=4){f(20+((y>>2)&1),y,Bl[3]);f(44-((y>>2)&1),y+2,Bl[0])}for(let x=18;x<48;x+=3)f(x,57,RP.gold[1])},
zombie(c,f){f(24,15,'#0a0810');f(25,15,'#0a0810');f(32,15,'#0a0810');for(const x of[24,26,28,30,32,34])f(x,22,'#f2ecd8');for(const x of[25,29,33])f(x,25,'#d4cab0');f(27,23,'#5a0e16');f(31,24,'#5a0e16');
  for(const p of[[22,10],[30,7],[36,12]])f(p[0],p[1],'#0a0810')},
skel(c,f){for(const x of[28,30,32,34,36])f(x,25,'#0a0810');f(30,9,'#0a0810');f(31,8,'#0a0810');f(34,6,'#0a0810');for(const p of[[26,12],[27,13],[36,12],[37,13]])f(p[0],p[1],'#ffffff')},
dragon(c,f){const D=RP.drag;
  for(const ex of[52,70]){f(ex,22,'#ffffff');f(ex+1,22,'#061420');f(ex+2,23,'#061420');f(ex+3,22,'#e8ffff');for(let x=ex-1;x<ex+6;x++)f(x,20,'#0a1830')}
  for(const x of[54,58,62,66,70])for(let y=37;y<40;y++)f(x,y,y===39?'#b0c6d2':'#ffffff');for(const x of[56,60,64,68,72])f(x,45,'#ffffff');
  for(let y=50;y<86;y+=4)for(let x=46;x<82;x+=4){if(Math.abs(x-63)>13){f(x+((y>>2)&1)*2,y,D[3]);f(x+((y>>2)&1)*2+1,y+1,D[0])}}
  for(const p of[[62,6],[63,4],[64,2],[65,5],[61,9],[66,9]])f(p[0],p[1],D[3]);
  f(58,31,'#e8ffff');f(68,31,'#e8ffff');f(59,29,'#8cf0f0');f(69,29,'#8cf0f0')},
warlord(c,f){const I=RP.iron;for(let y=6;y<28;y+=2)f(37,y,I[3]);for(const p of[[38,24],[40,26],[52,24],[54,26],[38,22],[56,22]])f(p[0],p[1],'#0a0810');
  f(42,16,'#ffffff');f(52,16,'#ffffff');f(43,17,'#ffd0b0');f(53,17,'#ffd0b0');for(let x=40;x<58;x+=2)f(x,14,'#0a0810');
  for(const p of[[28,36],[66,36],[28,60],[66,60],[30,48],[64,48]])f(p[0],p[1],I[3]);for(let x=74;x<94;x+=4)f(x,3,'#7c7889');for(const p of[[76,12],[80,16],[84,10]])f(p[0],p[1],'#a0221f')},
pharaoh(c,f){f(42,24,'#ffffff');f(43,25,'#0a0810');f(54,24,'#ffffff');f(55,25,'#0a0810');for(let x=40;x<46;x++)f(x,23,'#14306a');for(let x=52;x<58;x++)f(x,23,'#14306a');f(39,25,'#14306a');f(58,25,'#14306a');
  for(let x=30;x<68;x+=3)f(x,46,'#fff6c0');for(let x=31;x<67;x+=3)f(x,50,'#8a5612');f(47,3,'#fff6c0');f(48,5,'#ff8a66')},
hydra(c,f){for(const ex of[40,52]){f(ex+1,14,'#ffffff');f(ex+2,15,'#0a0810');f(ex+2,14,'#0a0810')}for(let x=18;x<80;x+=4){f(x,80+((x>>2)&1),'#a6e67e');f(x+1,84,'#123a1a')}
  for(const x of[42,44,50,52,54])f(x,24,'#ffffff');f(43,27,'#8cf040');f(53,28,'#8cf040')},
kraken(c,f){for(const ex of[48,72]){f(ex+2,56,'#ffffff');f(ex+3,56,'#ffffff');f(ex+2,57,'#fff090')}for(let k=0;k<26;k++){const x=44+Math.round(hash(k,3)*40),y=10+Math.round(hash(k,9)*50);f(x,y,k%2?'#d678be':'#260c2a')}
  for(let x=0;x<128;x+=3)f(x,84+Math.round(Math.sin(x*.3)*1.5),'#ffffff')},
wolf(c,f){f(52,22,'#fff8c0');f(51,22,'#ffb020');f(53,23,'#0a0810');for(const x of[54,57,60])f(x,33,'#ffffff');f(60,26,'#3a0a10');for(let k=0;k<18;k++)f(14+k*2,27+((k*7)%5),'#9898ae')},
spider(c,f){for(const p of[[26,23],[36,23]])f(p[0],p[1],'#ffffff');for(let k=0;k<10;k++)f(22+k*2,38+((k*5)%9),'#6e6286')},
mummy(c,f){},
};
const VAR={
  mummy:{base:'zombie',frost:false,rp:{frozen:RP.linen,zcloth:['#4a3c26','#8a7650','#b8a276']},post(c){const Li=RP.linen;band(c,y=>y%6===0,v=>v===Li[1]||v===Li[2]||v==='#8a7650',Li[0]);set(c,12,8,'#ffe040');set(c,16,8,'#ffe040');set(c,12,7,'#a87a10');set(c,17,7,'#a87a10');line(c,7,24,6,28,Li[2]);line(c,29,17,28,21,Li[2])}},
  drowned:{base:'zombie',frost:false,rp:{frozen:['#1c3c3a','#3f7a70','#78b4a0','#c0e8d0'],zcloth:['#161c2c','#303c5a','#52648c']},post(c){const W='#2c7a3c',W2='#58b44c';line(c,10,5,8,14,W);line(c,9,9,7,16,W2);line(c,18,6,21,11,W);line(c,22,17,23,22,W);line(c,26,17,26,21,W2);for(const p of[[12,16],[13,20],[19,13],[12,26]])set(c,p[0],p[1],'#d8d0c0');for(const p of[[8,25],[8,27],[29,18],[29,20],[16,14]])set(c,p[0],p[1],'#4888bc')}},
  corsair:{base:'skel',frost:false,rp:{frostbone:RP.bone},post(c){const R=RP.blood;rect(c,10,2,11,3,R[1]);rect(c,10,2,11,1,R[2]);set(c,13,3,'#e8e0cc');set(c,17,4,'#e8e0cc');poly(c,[[21,3],[25,5],[22,7]],[R[0],R[1],R[2]]);rect(c,17,6,3,3,'#0a0810');line(c,12,5,20,6,'#0a0810');set(c,13,7,'#ff5a3a');rect(c,14,12,4,1,RP.gold[2])}},
  dustwraith:{base:'wraith',rp:{ghost:['#4a3418','#8a6a34','#c4a060','#f0d8a0'],cyan:['#8a4a10','#e08a20','#ffc040','#fff0a0']}},
  fallen:{base:'fknight',frost:false},
  idol:{base:'garg',frost:false,rp:{ice:['#2a3428','#56644e','#869478','#b4c0a4']},post(c){for(const p of[[11,21],[12,22],[19,23],[9,18],[3,10],[4,11],[27,9],[28,10],[14,5],[15,5],[20,26],[10,27],[13,16],[18,21]])set(c,p[0],p[1],p[0]%2?'#4a9032':'#8ace5e');set(c,13,9,'#8cf040');set(c,18,9,'#8cf040')}},
  sanddrake:{base:'whelp',rp:{drag:['#5a3010','#a8642a','#dc9c4c','#f8d890'],belly:['#7a6030','#c4a460','#e8d49a','#fff4d0'],memb:['#2e1808','#5a3214','#844c20','#aa6a30'],cyan:RP.ember}},
  seadrake:{base:'whelp',rp:{drag:['#0e3a3c','#1c7a78','#4cbcb0','#b0f0e0'],belly:['#5a7a70','#a8c8b8','#d8f0e0','#ffffff'],memb:['#06201f','#0e3c3a','#185c58','#2a807a']}}
};
/* hand-drawn figures: flowing shapes on a 100x100 board, flat colour, one shadow, ink line */
const INKC='#120c14';
function spl(g,pts,dx,dy,sharp){dx=dx||0;dy=dy||0;const n=pts.length;g.beginPath();
  if(sharp){pts.forEach((p,i)=>i?g.lineTo(p[0]+dx,p[1]+dy):g.moveTo(p[0]+dx,p[1]+dy));g.closePath();return}
  for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];if(i===0)g.moveTo(p1[0]+dx,p1[1]+dy);
    g.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6+dx,p1[1]+(p2[1]-p0[1])/6+dy,p2[0]-(p3[0]-p1[0])/6+dx,p2[1]-(p3[1]-p1[1])/6+dy,p2[0]+dx,p2[1]+dy)}
  g.closePath()}
function part(g,pts,col,o){o=o||{};const s=o.s==null?2.2:o.s,h=o.h==null?.9:o.h;
  if(!o.noInk){spl(g,pts,0,0,o.sharp);g.strokeStyle=INKC;g.lineWidth=o.ink||1.7;g.lineJoin='round';g.stroke()}
  g.save();spl(g,pts,0,0,o.sharp);g.clip();g.fillStyle=col[1];g.fillRect(-10,-10,130,130);
  spl(g,pts,-s,-s,o.sharp);g.fillStyle=col[2];g.fill();spl(g,pts,-s+h,-s+h,o.sharp);g.fillStyle=col[0];g.fill();g.restore()}
function stroke(g,pts,col,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=col;g.lineWidth=w||1;g.lineCap='round';g.lineJoin='round';g.stroke()}
function curve(g,pts,col,w){const n=pts.length;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=0;i<n-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(n-1,i+2)];g.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}g.strokeStyle=col;g.lineWidth=w||1;g.lineCap='round';g.stroke()}
function dot(g,x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()}
function glow(g,x,y,r,col){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
const PA={steel:['#7b899e','#3c4759','#c6d2e0'],dsteel:['#525f73','#283040','#8090a6'],crim:['#8e1f24','#4a0d14','#cc463c'],cape:['#64151b','#310910','#8e242a'],gold:['#d6a638','#86580f','#f6de8c'],
  furw:['#cfd6dc','#8793a0','#ffffff'],leath:['#6e4a2c','#382312','#9c6e46'],blade:['#b9c6d4','#69778c','#f4f9ff'],
  zskin:['#7aaec2','#39657b','#c2e6f1'],zshirt:['#4b6176','#243547','#7c93a7'],zleg:['#5b4737','#2d2117','#86725c'],ice:['#a6d7ee','#4c8bb2','#f1fbff'],
  wfur:['#4b4e5e','#20222c','#8a8ea6'],wdark:['#30323c','#14151b','#575a6b'],wbelly:['#6a6d7e','#34363f','#a4a8bd']};
const CUSTOM={
fighter(g){const P=PA;
  part(g,[[40,30],[30,33],[19,47],[9,68],[13,87],[23,79],[29,89],[38,77],[45,60],[47,40]],P.cape,{s:3});
  curve(g,[[36,36],[24,56],[18,80]],'#310910',1);curve(g,[[42,44],[34,64],[30,84]],'#310910',1);
  part(g,[[41,58],[49,60],[46,74],[42,85],[45,91],[45,94],[30,94],[29,90],[34,86],[35,72]],P.dsteel);
  part(g,[[27,26],[31,23.5],[15,2.5],[11.5,2],[12,5.5]],P.blade,{sharp:1,s:1.2,h:.5,ink:1.4});
  stroke(g,[[28,24],[14,5]],'#69778c',.6);
  part(g,[[33,32],[39,37],[31,47],[24,43]],P.steel);
  part(g,[[24,43],[31,46],[35,31],[28,27]],P.steel);
  stroke(g,[[22.5,22],[35,30]],INKC,4.2);stroke(g,[[22.5,22],[35,30]],P.gold[0],2.4);stroke(g,[[23,21.6],[34,28.6]],P.gold[2],.7);
  dot(g,32.5,32.5,2.4,INKC);dot(g,32.5,32.5,1.5,P.gold[0]);
  part(g,[[26,25],[33,29],[31,34],[25,31]],P.dsteel,{s:1});
  part(g,[[38,32],[56,30],[62,38],[60,54],[54,62],[42,62],[36,52],[35,40]],P.steel,{s:3});
  curve(g,[[40,46],[48,49],[59,46]],'#3c4759',.9);curve(g,[[41,54],[48,56],[58,53]],'#3c4759',.7);
  part(g,[[40,58],[57,57],[59,73],[53,79],[49,74],[44,79],[38,73]],P.crim,{s:2.6});
  stroke(g,[[48.5,61],[48.5,73]],'#1a0c10',2.2);stroke(g,[[44,65.5],[53.5,65]],'#1a0c10',2.2);
  stroke(g,[[38,58],[59,57]],INKC,3.6);stroke(g,[[38.5,58],[58.5,57]],P.leath[0],2.2);dot(g,48.5,57.6,1.9,INKC);dot(g,48.5,57.6,1.2,P.gold[0]);
  part(g,[[50,61],[60,62],[63,76],[60,87],[68,90.5],[69,94],[52,94],[51,88],[52,76]],P.steel);
  part(g,[[53,71],[60,69],[64,74],[61,79],[54,79]],P.steel,{s:1.4});
  stroke(g,[[52,89],[66,90]],'#3c4759',.8);stroke(g,[[30,90],[44,90.5]],'#283040',.8);
  part(g,[[60,36],[78,37],[81,53],[74,71],[66,78],[58,61],[56,45]],P.crim,{s:3.2,ink:2});
  g.save();spl(g,[[60,36],[78,37],[81,53],[74,71],[66,78],[58,61],[56,45]]);g.clip();stroke(g,[[68,34],[67,80]],P.gold[1],3.4);stroke(g,[[54,50],[84,50.5]],P.gold[1],3.4);stroke(g,[[68,34],[67,80]],P.gold[0],2.2);stroke(g,[[54,50],[84,50.5]],P.gold[0],2.2);stroke(g,[[67.3,36],[66.5,76]],P.gold[2],.6);g.restore();
  spl(g,[[60,36],[78,37],[81,53],[74,71],[66,78],[58,61],[56,45]]);g.strokeStyle=P.steel[2];g.lineWidth=.9;g.stroke();
  for(const p of[[61.5,39.5],[76.5,40.5],[78.5,53],[66.5,74],[59,58]])dot(g,p[0],p[1],.9,P.steel[2]);
  part(g,[[29,30],[36,25],[44,27],[46,35],[41,41],[32,40]],P.steel,{s:2.4});
  curve(g,[[31,34],[38,31],[45,33]],'#3c4759',.8);dot(g,34,29,.8,P.steel[2]);dot(g,42,30,.8,P.steel[2]);
  part(g,[[36,29],[41,26.5],[47,27.5],[53,26.5],[59,28],[62,32],[57,35.5],[50,34.5],[44,36],[38,34]],P.furw,{s:1.4,h:.5});
  for(const p of[[40,31],[45,32.5],[50,31],[55,32.5],[58,30.5]])stroke(g,[[p[0],p[1]],[p[0]-.8,p[1]+2.2]],'#8793a0',.6);
  part(g,[[48,9],[45,2],[35,2],[25,9],[20,16],[28,13],[34,12],[40,13]],P.crim,{s:1.8});
  curve(g,[[44,5],[34,6],[25,12]],'#4a0d14',.7);
  part(g,[[40,11],[56,9.5],[60.5,14],[59.5,27],[55,31.5],[43,32],[38.5,27],[38,15]],P.steel,{s:3});
  stroke(g,[[44.5,19],[59.5,17.8]],INKC,2.6);stroke(g,[[52.5,12.5],[52,29.5]],INKC,2.2);
  stroke(g,[[40.5,12.5],[57,11]],P.steel[2],.8);
  for(const p of[[46,24],[46.5,27],[56.5,23.5],[56.5,26.5]])dot(g,p[0],p[1],.75,INKC);
  dot(g,48,18.6,.7,'#ffb070');dot(g,56,18.1,.7,'#ffb070');
  stroke(g,[[40,23],[40.3,28]],P.steel[2],.7);
  return{shadow:[47,95,26,3.2]}},
zombie(g){const P=PA;
  part(g,[[58,40],[65,42],[67,60],[65,73],[60,73],[58,58]],P.zskin,{s:1.8});
  for(const dx of[0,2.2,4.4])stroke(g,[[60.5+dx,73],[60+dx,77.5]],'#e6eef2',.9);
  part(g,[[52,62],[60,62],[62,78],[60,89],[67,92.5],[67,94.5],[54,94.5],[52,80]],[P.zleg[1],'#1c140e',P.zleg[0]]);
  if(ZF){part(g,[[55,30],[61,16],[65,27],[72,20],[70,37],[58,40]],P.ice,{sharp:1,s:1.6,ink:1.4});
  stroke(g,[[61,18],[62,34]],'#f1fbff',.6);stroke(g,[[71,22],[66,35]],'#f1fbff',.6)}
  part(g,[[39,35],[55,29],[64,37],[65,56],[59,67],[46,67],[40,57],[36,45]],P.zshirt,{s:3});
  part(g,[[43,47],[52,45],[56,52],[53,60],[45,60],[41,54]],['#5a1420','#2c0810','#7e2230'],{s:1.2,ink:1.2});
  for(const y of[49,52.5,56])curve(g,[[43.5,y+1],[48.5,y-.6],[54,y+.6]],'#e6eef2',1.1);
  for(const p of[[40,66],[44,70],[49,67],[53,71],[58,67]])stroke(g,[[p[0],66],[p[0]+.6,p[1]+2]],P.zshirt[1],1.4);
  part(g,[[42,62],[52,64],[50,78],[46,89],[48,94.5],[33,94.5],[33,90.5],[40,88],[40,76]],P.zleg);
  stroke(g,[[41,80],[49,81]],P.zleg[1],.8);for(const dx of[0,3,6])stroke(g,[[34+dx,91.5],[33.4+dx,94]],'#2d2117',.6);
  part(g,[[43,33],[47,40],[33,49],[15,45],[11,47.5],[6,43],[8,37],[14,38],[30,40]],P.zskin,{s:2});
  for(const f of[[6,43,1.5,45.5],[7,40.5,2,40],[8,37.5,3.5,35]])stroke(g,[[f[0],f[1]],[f[2],f[3]]],'#e6eef2',1.1);
  if(ZF)for(const ic of[[17,45.5,7],[23,47,9],[29,48.5,6]]){part(g,[[ic[0]-1.3,ic[1]],[ic[0]+1.3,ic[1]],[ic[0],ic[1]+ic[2]]],P.ice,{sharp:1,s:.5,h:.3,ink:.9})}
  part(g,[[38,32],[46,30],[49,36],[44,41],[38,39]],P.zshirt,{s:1.4});
  part(g,[[25,19],[37,13],[46,19],[47,32],[41,39],[30,39],[23,31]],P.zskin,{s:2.6});
  if(ZF)part(g,[[27,15],[36,11],[45,15],[44,19],[36,16],[28,20]],P.furw,{s:1,h:.4,ink:1.1});
  part(g,[[27,24],[32,22.5],[33.5,27],[29,28.5]],['#0c1016','#0c1016','#0c1016'],{ink:.8});part(g,[[36,22.5],[41.5,22],[42,27],[37,27.5]],['#0c1016','#0c1016','#0c1016'],{ink:.8});
  glow(g,30.5,25.5,5,'rgba(140,240,255,.55)');glow(g,39,24.8,5,'rgba(140,240,255,.55)');dot(g,30.5,25.5,1.3,'#d8ffff');dot(g,39,24.8,1.3,'#d8ffff');
  part(g,[[27,31.5],[40,32.5],[39,37],[29,36]],['#1a0a10','#1a0a10','#1a0a10'],{ink:1});
  for(const x of[28.5,31,33.5,36,38.5])stroke(g,[[x,32],[x+.2,33.8]],'#e6eef2',1.1);for(const x of[30,33,36])stroke(g,[[x,36.4],[x,35]],'#c9d4da',1);
  stroke(g,[[34,29],[34.6,30.4]],'#39657b',.9);curve(g,[[25,29],[26.5,33],[29,37]],'#39657b',.7);
  stroke(g,[[39,37],[39.6,41]],'#5a1420',.9);if(ZF){dot(g,48,50,1,'#f1fbff');dot(g,61,46,.9,'#f1fbff');dot(g,45,74,.9,'#f1fbff');dot(g,56,84,.8,'#f1fbff');
  curve(g,[[20,30],[13,28],[8,31]],'rgba(210,245,255,.55)',1.4);curve(g,[[19,34],[13,34],[9,36.5]],'rgba(210,245,255,.4)',1.1)}
  return{shadow:[50,95.5,24,3]}},
wolf(g){const P=PA;
  part(g,[[82,48],[93,35],[98,43],[91,56],[85,59]],P.wfur,{s:1.8});
  part(g,[[70,62],[78,62],[80,78],[77,89],[81,94.5],[68,94.5],[70,80]],P.wdark);
  part(g,[[38,62],[45,62],[44,80],[47,94.5],[34,94.5],[36,84]],P.wdark);
  part(g,[[30,45],[46,38],[66,40],[82,46],[87,58],[80,68],[62,71],[44,70],[30,62]],P.wfur,{s:3.4});
  for(const t of[[44,39],[50,38],[56,38.5],[62,39.5],[68,41],[74,43]])part(g,[[t[0]-2.4,t[1]+1.5],[t[0]+1,t[1]-5.5],[t[0]+2.6,t[1]+1.5]],P.wfur,{sharp:1,s:.8,h:.4,ink:1.1});
  curve(g,[[40,66],[54,68.5],[72,66]],P.wbelly[0],1.6);
  part(g,[[66,52],[80,50],[87,62],[82,76],[84,89],[89,94.5],[74,94.5],[74,82],[66,70]],P.wfur,{s:2.6});
  curve(g,[[70,56],[78,60],[80,70]],'#20222c',.8);
  part(g,[[26,58],[36,58],[36,76],[34,89],[39,94.5],[24,94.5],[26,84],[24,70]],P.wfur,{s:2});
  for(const fx of[26,29,32,35])stroke(g,[[fx,92],[fx-.4,94.5]],'#14151b',.6);for(const fx of[76,79,82,85])stroke(g,[[fx,92],[fx-.4,94.5]],'#14151b',.6);
  part(g,[[23,36],[40,29],[49,40],[45,56],[30,61],[19,50]],P.wfur,{s:3});
  for(const t of[[30,33.5,-3,-5],[36,31,-1,-6],[42,32.5,2,-5],[46,38,4,-3]])part(g,[[t[0]-2,t[1]+2],[t[0]+t[2],t[1]+t[3]],[t[0]+2.4,t[1]+2]],P.wfur,{sharp:1,s:.8,h:.4,ink:1.1});
  for(const t of[[24,54],[29,58],[35,58.5]])stroke(g,[[t[0],t[1]],[t[0]-1.2,t[1]+3.5]],'#20222c',.9);
  part(g,[[24,35],[26,21],[32,33]],P.wdark,{sharp:1,s:1,ink:1.3});part(g,[[29,34.5],[34.5,22.5],[37,35.5]],P.wfur,{sharp:1,s:1.2,ink:1.3});
  stroke(g,[[33.5,27],[33.5,33]],'#6e3a44',1.1);
  part(g,[[2.5,45],[9,39.5],[18,32.5],[30,32],[35,42],[30,52],[19,52.5],[11,50],[4.5,49.5]],P.wfur,{s:2.4});
  part(g,[[5,49.5],[12,49.6],[20,51.5],[17,57.5],[10,57],[6,54]],['#1c0a0e','#1c0a0e','#3a1018'],{ink:1.1,s:.6});
  for(const tx of[[7,49.8,1.9],[10,49.9,2.3],[13,50.2,2],[16,50.8,1.7]])part(g,[[tx[0]-.9,tx[1]],[tx[0]+.9,tx[1]],[tx[0],tx[1]+tx[2]+.8]],['#f2f2ea','#c9c9bd','#ffffff'],{sharp:1,s:.3,h:.2,ink:.6});
  for(const tx of[[9,57,1.7],[12.5,57.3,1.6]])part(g,[[tx[0]-.8,tx[1]],[tx[0]+.8,tx[1]],[tx[0],tx[1]-tx[2]-.6]],['#f2f2ea','#c9c9bd','#ffffff'],{sharp:1,s:.3,h:.2,ink:.6});
  part(g,[[1.5,44.5],[4.5,42.6],[6.2,45],[3.6,47]],['#0c0a10','#0c0a10','#3a3844'],{ink:.8,s:.5});
  stroke(g,[[14.5,39.5],[24,36.2]],INKC,1.6);
  part(g,[[16.5,40.6],[23,38.2],[23.4,41.2],[18,42.6]],['#ffc428','#c8780c','#fff3a8'],{ink:.9,s:.6});stroke(g,[[20.4,39.4],[20.6,42]],'#120c14',1.1);glow(g,20.2,40.6,5.5,'rgba(255,190,60,.4)');
  curve(g,[[9,41.5],[12,43.5],[15,43.6]],'#20222c',.8);curve(g,[[24,46],[28,48],[31,47]],'#20222c',.7);
  stroke(g,[[11,57],[10.4,62]],'rgba(210,225,235,.7)',.8);dot(g,14,55.5,.9,'#7e1c22');dot(g,8,53.5,.7,'#7e1c22');
  return{shadow:[54,95.5,36,3]}}
};
Object.assign(PA,{char:['#3a3944','#1a1920','#62606f'],skin:['#d6a078','#96603e','#f0c8a2'],black:['#2a2630','#121016','#4c4756'],pale:['#cfc9c4','#8a8488','#f4efe8'],linen:['#b5a47a','#6e6040','#ddd0a8'],
  cloth:['#6a5a3c','#342c1c','#94825c'],wood:['#7a5230','#3e2814','#a67848'],barmor:['#3b3944','#17161c','#6a6777'],bone:['#ddd6c0','#8f8770','#fbf7ea'],fbone:['#cfe0ea','#7d98a8','#f6fcff'],
  ghost:['#4d6db0','#243a6e','#8fb2e6'],dust:['#a8854a','#5c4322','#d8ba82'],drag:['#6fa8d0','#2f5f8c','#c4e4f6'],dbelly:['#cfdde6','#8499a8','#ffffff'],dmemb:['#2f5078','#162a44','#4c78a4'],
  sdrag:['#c98a40','#7a4a18','#f0c47c'],sbelly:['#e6d09a','#a08850','#fff2c8'],smemb:['#7a4a20','#3e2410','#a66c34'],tdrag:['#3fa89c','#1a5c58','#8fe0d0'],tbelly:['#cfeadf','#7fa898','#f4fff8'],tmemb:['#1a5a58','#0c2e2e','#2e8480'],
  gice:['#8fc4e2','#3f7fa8','#e2f6ff'],gmoss:['#7f8c74','#3c4638','#b3c0a6'],sand:['#b4642a','#6a3412','#e49a50'],spid:['#3a3346','#17131e','#655c78'],snk:['#3f9a40','#1c5424','#84d070'],sbel:['#d0bc50','#8a7420','#f2e490'],
  leaf:['#3f8a30','#1c4a1a','#7cc058'],petal:['#c83a70','#6a1438','#f080a8'],crab:['#d0502e','#7a2414','#f69468'],krak:['#8a3880','#46184a','#c878be'],ksuck:['#e0b8d0','#a07890','#fff0f8'],sea:['#2a5c90','#12305a','#6c9ccc'],
  rpink:['#d890a0','#8a4a5c','#f6c4cc'],rfur:['#dfe5ea','#93a0ac','#ffffff'],nem:['#2c58b0','#14306a','#6c98e8'],sfire:['#6cc040','#2c7a1c','#c8f890'],dark:['#0c0a10','#0c0a10','#0c0a10']});
let ZF=true;
const circ=(cx,cy,rx,ry,n)=>{const o=[];n=n||8;for(let i=0;i<n;i++){const a=i/n*6.283;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*(ry||rx)])}return o};
function istroke(g,pts,col,w,cv){(cv?curve:stroke)(g,pts,INKC,w+1.7);(cv?curve:stroke)(g,pts,col,w)}
function eye(g,x,y,r,col,gl){if(gl)glow(g,x,y,r*4,gl);dot(g,x,y,r,col)}
function teeth(g,x0,x1,y,h,n,col){for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n,w=Math.abs(x1-x0)/n*.42;part(g,[[x-w,y],[x+w,y],[x,y+h]],[col||'#f2f2ea','#c9c9bd','#ffffff'],{sharp:1,s:.3,h:.2,ink:.6})}}
const withPal=(pal,frost,fn,extra)=>g=>{const keep={},was=ZF;for(const k in pal){keep[k]=PA[k];PA[k]=pal[k]}ZF=frost;let o;try{o=fn(g)}finally{ZF=was;for(const k in keep)PA[k]=keep[k]}if(extra)extra(g);return o};
const zbase=CUSTOM.zombie;
CUSTOM.mummy=withPal({zskin:PA.linen,zshirt:['#9a8a62','#54482c','#c8b88c'],zleg:['#8a7a56','#4a4028','#b8a880']},false,zbase,g=>{
  for(const l of[[[26,22],[46,24]],[[25,29],[46,31]],[[38,44],[64,42]],[[38,52],[65,50]],[[40,60],[62,59]],[[41,72],[50,73]],[[42,82],[49,83]],[[53,72],[62,73]],[[14,40],[30,42]],[[20,39],[34,43]]])stroke(g,l,'#54482c',.8);
  eye(g,30.5,25.5,1.4,'#ffe040','rgba(255,220,60,.55)');eye(g,39,24.8,1.4,'#ffe040','rgba(255,220,60,.55)');curve(g,[[60,58],[66,66],[64,76]],'#b5a47a',1.4);curve(g,[[30,46],[28,54],[31,60]],'#b5a47a',1.4)});
CUSTOM.drowned=withPal({zskin:['#5fa090','#2a5a52','#a8dcc8'],zshirt:['#34446a','#161e36','#5a6e9c'],zleg:['#3a3a48','#1a1a22','#5e5e70']},false,zbase,g=>{
  for(const w of[[[34,14],[30,24],[32,34]],[[44,18],[50,28],[48,38]],[[58,36],[62,48],[60,58]],[[24,44],[22,52],[25,58]],[[40,64],[38,72]]])curve(g,w,'#2c7a3c',1.6);
  for(const w of[[[36,13],[34,22]],[[60,40],[63,50]]])curve(g,w,'#58b44c',.8);for(const p of[[44,52],[56,44],[46,80],[36,26]])dot(g,p[0],p[1],1.1,'#d8d0c0');for(const p of[[16,47],[16.4,50.5],[30,50],[62,75],[62.4,78.5]])dot(g,p[0],p[1],.8,'#6cb4e0')});
CUSTOM.zombie=g=>{ZF=true;return zbase(g)};
CUSTOM.rogue=g=>{const P=PA;
  part(g,[[40,26],[30,32],[20,50],[13,74],[19,85],[27,77],[33,86],[42,70],[47,48]],P.char,{s:3});curve(g,[[36,36],[26,56],[20,78]],'#1a1920',1);
  part(g,[[40,60],[48,62],[45,74],[37,82],[35,90],[40,94.5],[23,94.5],[25,88],[31,78],[34,68]],[P.leath[1],'#1c1009',P.leath[0]]);
  part(g,[[27,51],[30.5,54],[17,67],[14.5,64.5]],P.blade,{sharp:1,s:.8,h:.4,ink:1.2});
  part(g,[[36,37],[42,41],[34,55],[27,52]],P.char,{s:1.6});dot(g,29.5,53.5,2.6,INKC);dot(g,29.5,53.5,1.8,P.skin[0]);
  part(g,[[38,34],[54,32],[60,40],[57,56],[50,63],[40,62],[35,52],[35,42]],P.leath,{s:2.8});
  stroke(g,[[40,37],[56,56]],INKC,3.4);stroke(g,[[40,37],[56,56]],P.cloth[0],2);for(const p of[[44,42],[49,48],[54,54]])dot(g,p[0],p[1],.8,P.blade[2]);
  stroke(g,[[37,58],[56,57]],INKC,3.4);stroke(g,[[37.5,58],[55.5,57]],P.black[0],2);dot(g,46,57.5,1.5,P.blade[0]);
  part(g,[[48,60],[58,61],[67,72],[64,86],[73,91],[73,94.5],[56,94.5],[56,86],[57,76],[50,72]],P.leath,{s:2.2});
  stroke(g,[[56,87],[66,88.5]],P.leath[1],.9);stroke(g,[[25,89],[36,90]],'#1c1009',.9);
  part(g,[[42,15],[33,9],[28,16],[37,22]],P.char,{s:1.4});
  part(g,[[40,14],[52,8.5],[62,13],[65,26],[58,34.5],[46,35],[38.5,28]],P.char,{s:3});
  part(g,[[48,17.5],[60,16.5],[62.5,26],[56,31.5],[48,29.5]],P.dark,{ink:.8});
  part(g,[[47,26.5],[61.5,25],[62.5,31],[56,35.5],[47,33.5]],P.crim,{s:1.4});curve(g,[[49,29],[55,30.5],[61,28.5]],'#4a0d14',.7);
  for(const e of[[52,21.8],[58.3,21.2]]){stroke(g,[[e[0]-1.6,e[1]+.2],[e[0]+1.6,e[1]-.3]],'#f6f2d0',1.3);dot(g,e[0]+.3,e[1],.6,'#1a0a0a')}
  part(g,[[34,32],[46,29.5],[60,30.5],[63.5,37],[52,40.5],[38,40]],[P.char[2],P.char[0],'#8a8898'],{s:1.4});
  for(const x of[38,42,46,50,54,58])stroke(g,[[x,38.6],[x-.6,41.4]],'#cfd6dc',1.2);
  part(g,[[54,36],[60.5,39.5],[67,48],[60,50.5]],P.char,{s:1.4});part(g,[[60,46],[66,43.5],[76,39.5],[78,45],[66,51.5]],P.char,{s:1.4});
  dot(g,78.5,42.5,2.8,INKC);dot(g,78.5,42.5,2,P.skin[0]);
  part(g,[[77,39],[80.5,42.5],[94.5,29.5],[93,27.5]],P.blade,{sharp:1,s:.8,h:.4,ink:1.2});stroke(g,[[75.5,38],[82,44.5]],INKC,3);stroke(g,[[75.5,38],[82,44.5]],P.gold[0],1.6);
  return{shadow:[46,95.5,27,3]}};
CUSTOM.wizard=g=>{const P=PA;
  istroke(g,[[29,96],[33,10]],'#3a2c34',2.2);glow(g,33.5,7,14,'rgba(240,60,50,.45)');
  part(g,[[33.5,-1],[39,7],[33.5,15],[28,7]],[P.crim[2],P.crim[0],'#ffc0b0'],{sharp:1,s:1.4,h:.6,ink:1.3});
  part(g,[[40,30],[56,28],[63,40],[67,60],[75,90],[71,95.5],[30,95.5],[26,90],[34,62],[36,42]],P.crim,{s:3.4});
  curve(g,[[49,40],[50,66],[52,94]],'#310910',1.3);curve(g,[[41,50],[36,72],[33,92]],'#4a0d14',1);curve(g,[[60,52],[66,74],[70,92]],'#4a0d14',1);
  for(const x of[32,38,44,50,56,62,68])dot(g,x,92.5,.9,P.gold[0]);for(const p of[[44,62],[57,70],[42,80],[60,84]])stroke(g,[[p[0]-1.3,p[1]],[p[0]+1.3,p[1]],[p[0],p[1]+2.2]],P.crim[2],.7);
  stroke(g,[[36,58],[66,58]],INKC,3.2);stroke(g,[[36.5,58],[65.5,58]],P.leath[0],1.8);part(g,[[56,60],[60,60],[60.5,64],[58,65.5],[55.5,64]],P.bone,{s:.6,ink:.9});
  part(g,[[38,34],[44.5,40],[38,55],[30,53],[30,44]],P.crim,{s:1.8});dot(g,32,49.5,3,INKC);dot(g,32,49.5,2.2,P.pale[0]);
  part(g,[[36,28],[48,25.5],[60,26.5],[64.5,34],[52,38.5],[38,37.5]],P.black,{s:1.6});dot(g,49,33,1.5,P.gold[0]);
  part(g,[[46,9],[52,-1],[57,8]],P.black,{sharp:1,s:1,ink:1.3});
  part(g,[[40,10],[50,4.5],[60,8.5],[64.5,20],[60,30.5],[48,32],[39.5,26]],P.black,{s:2.8});
  part(g,[[49,13.5],[59,13],[61.5,22],[57.5,29.5],[50.5,28.5],[47,21]],P.pale,{s:1.6,ink:1.1});
  for(const e of[[52.4,19.4],[57.8,19]]){dot(g,e[0],e[1],1.6,'#1a0408');eye(g,e[0],e[1],.9,'#ff5040','rgba(255,60,40,.5)');stroke(g,[[e[0],e[1]+1.6],[e[0]-.2,e[1]+6]],P.crim[0],.9)}
  stroke(g,[[52,25.6],[56.5,25.3]],'#3a0608',.9);stroke(g,[[50.5,17],[54,17.6]],'#3a343a',.8);stroke(g,[[56,17.4],[59.5,16.6]],'#3a343a',.8);
  part(g,[[56,34],[64,35.5],[77,44],[79,52.5],[68,52.5],[58,44.5]],P.crim,{s:1.8});
  part(g,[[76.5,44],[82,41.5],[84.5,47],[79,50.5]],P.pale,{s:.8,ink:1.1});
  glow(g,87,31,15,'rgba(240,50,40,.5)');part(g,circ(87,31,6.2,6.2,10),[P.crim[2],P.crim[0],'#ffd0c0'],{s:1.8,h:.8,ink:1.3});dot(g,84.6,28.6,1.1,'#ffe6dc');
  for(const d of[[87,39,1.4],[86.6,43,1],[94,24,1.2],[79,25,1],[92,38,.9],[96,31,.8]])dot(g,d[0],d[1],d[2],P.crim[2]);
  return{shadow:[50,96,26,3]}};
CUSTOM.bandit=g=>{const P=PA;
  istroke(g,[[70,31],[63.5,4]],P.wood[0],2);part(g,[[63,3],[52,1],[47,9.5],[53.5,15],[65,12.5]],P.blade,{s:1.4,ink:1.4});dot(g,52,8,1,'#7e1c22');dot(g,55.5,11.5,.8,'#7e1c22');stroke(g,[[50,4.5],[49,12]],'#f4f9ff',.6);
  part(g,[[58,34],[66,32],[73,22],[67,17.5],[60,26]],P.skin,{s:1.6});stroke(g,[[62,24],[69,27]],P.leath[1],1.2);
  part(g,[[54,60],[62,60],[65,76],[63,88],[70,92],[70,94.5],[54,94.5],[54,80]],[P.cloth[1],'#1c160c',P.cloth[0]]);
  part(g,[[40,34],[58,32],[64.5,42],[62,58],[54,64.5],[42,64],[36,54],[36,42]],P.leath,{s:3});
  for(const x of[40,44.5,49,53.5,58])stroke(g,[[x,33.4],[x-.8,37]],P.furw[0],1.5);stroke(g,[[42,38],[58,58]],P.leath[1],1.3);
  stroke(g,[[37,60],[62,59]],INKC,3.6);stroke(g,[[37.5,60],[61.5,59]],P.black[0],2.2);dot(g,48,59.6,1.5,P.blade[0]);
  part(g,[[40,61],[50,62.5],[48,78],[44,88],[47,94.5],[30,94.5],[30,91],[38,88],[38,76]],P.cloth,{s:2});stroke(g,[[31,91.5],[44,92]],P.cloth[1],.8);
  part(g,[[36,17],[48,12.5],[56,18],[56.5,30],[50,35.5],[40,35.5],[34,28]],P.skin,{s:2.4});
  part(g,[[34,19],[40,10],[52,8.5],[58.5,16],[57,23],[46,17.5],[37,21]],P.linen,{s:1.6});
  part(g,[[34.5,27],[55.5,27],[55.5,33],[48,37.5],[39,36.5]],P.crim,{s:1.4});
  stroke(g,[[37.5,21.5],[42.5,23.2]],INKC,1.5);stroke(g,[[46,23.2],[51,21.6]],INKC,1.5);dot(g,40.4,24.6,.9,INKC);dot(g,48.4,24.6,.9,INKC);stroke(g,[[51.5,19],[53,26]],'#7e1c22',.8);
  part(g,circ(27,51,13.5,13.5,10),P.wood,{s:2.6,ink:2});for(const a of[0,1,2,3]){const an=a*.785+.3;stroke(g,[[27+Math.cos(an)*12.5,51+Math.sin(an)*12.5],[27-Math.cos(an)*12.5,51-Math.sin(an)*12.5]],P.wood[1],.8)}
  part(g,circ(27,51,4.4,4.4,8),P.steel,{s:1.2,ink:1.2});for(const a of[0,1,2,3,4,5,6,7])dot(g,27+Math.cos(a*.785)*11,51+Math.sin(a*.785)*11,.8,P.steel[2]);
  return{shadow:[46,95.5,25,3]}};
CUSTOM.cult=g=>{const P=PA;
  part(g,[[42,32],[58,32],[64,48],[71,90],[67,95.5],[31,95.5],[27,90],[36,50]],P.crim,{s:3.4});curve(g,[[50,40],[49,68],[48,94]],'#310910',1.3);curve(g,[[40,54],[35,76],[32,92]],'#4a0d14',1);
  for(const x of[31,36,41,46,51,56,61,66])stroke(g,[[x,93],[x-.5,96]],P.furw[0],1.6);
  stroke(g,[[37,56],[64,56]],INKC,3);stroke(g,[[37.5,56],[63.5,56]],P.linen[0],1.6);curve(g,[[44,56.5],[43,64],[45,70]],P.linen[0],1.3);
  part(g,[[58,36],[66,36],[77,44],[75,53],[64,49]],P.cape,{s:1.6});part(g,[[72.5,33],[78,33],[78.5,46],[72.5,46]],P.bone,{s:.8,ink:1.1});glow(g,75.3,28,8,'rgba(255,170,60,.5)');part(g,[[73.6,32],[75.3,24.5],[77.4,32]],[P.gold[2],P.gold[0],'#fff6d0'],{s:.4,ink:.8});
  part(g,[[48,8.5],[55,-1],[59,9.5]],P.cape,{sharp:1,s:1,ink:1.3});
  part(g,[[38,14],[50,7],[62,14],[64.5,28],[58,36.5],[44,36.5],[35.5,28]],P.cape,{s:3});
  part(g,[[41.5,18],[56,17],[58.5,28],[52,33.5],[44,32.5],[39.5,26]],P.dark,{ink:.9});
  for(const e of[[45,24],[52.5,23.6]]){eye(g,e[0],e[1],1.2,'#ffc040','rgba(255,170,40,.6)');stroke(g,[[e[0]-1.6,e[1]],[e[0]+1.6,e[1]-.2]],'#fff0a0',.8)}
  part(g,[[46,43],[50,39.5],[54,43],[50,47.5]],P.gold,{sharp:1,s:.8,ink:1.1});dot(g,50,43.4,1,P.crim[2]);
  part(g,[[42,36],[36,32],[24,25.5],[19.5,32],[30,42.5],[40,44.5]],P.cape,{s:1.8});dot(g,21,28.5,2.8,INKC);dot(g,21,28.5,2,P.skin[0]);
  curve(g,[[20.5,27],[23,21],[17,15],[19,8],[14,2]],INKC,3);curve(g,[[20.5,27],[23,21],[17,15],[19,8],[14,2]],P.blade[0],1.5);curve(g,[[20,26],[22.3,21],[16.6,15]],P.blade[2],.5);
  stroke(g,[[17.5,25.6],[24.5,29.6]],INKC,2.8);stroke(g,[[17.5,25.6],[24.5,29.6]],P.gold[0],1.5);
  return{shadow:[49,96,24,3]}};
const knightE=frost=>g=>{const P=PA,A=P.barmor;
  part(g,[[56,30],[68,34],[81,52],[89,76],[83,89],[75,80],[69,91],[61,76],[54,56]],[A[1],'#0b0a0e',A[0]],{s:3});
  part(g,[[54,60],[62,60],[65.5,76],[63,88],[71,92],[71,94.5],[55,94.5],[55,80]],[A[1],'#0b0a0e',A[0]]);
  part(g,[[40,32],[58,30],[64.5,40],[62,56],[55,63.5],[43,63.5],[36.5,54],[36,40]],A,{s:3});
  stroke(g,[[49,36],[49,54]],P.crim[0],2.4);stroke(g,[[43.5,42],[54.5,42]],P.crim[0],2.4);stroke(g,[[48.4,37],[48.4,53]],P.crim[2],.6);
  part(g,[[42,59],[58,58],[60.5,72],[50,77],[39.5,72]],A,{s:2});stroke(g,[[50,60],[50,75]],A[1],.9);
  part(g,[[40,62],[50,63],[49,78],[46,88],[49,94.5],[31,94.5],[31,91],[39,88],[38,76]],A,{s:2});part(g,[[39,73],[47,72],[49.5,77],[46,81],[39.5,80.5]],A,{s:1.2});
  part(g,[[34,36],[39,29],[46,30],[47,37],[42,42],[35,41]],A,{s:1.8});
  part(g,[[52,34],[58,25.5],[68,27],[71,36],[65,43],[55,42]],A,{s:2.6});
  for(const s of[[58,27,56,18],[64,26.5,65,17],[69,30,74,23]])part(g,[[s[0]-1.8,s[1]+1],[s[0]+1.8,s[1]+1],[s[2],s[3]]],A,{sharp:1,s:.6,ink:1.1});
  istroke(g,[[40,14],[33,9],[30,0]],P.bone[0],2.2,1);istroke(g,[[57,14],[64,9],[67,0]],P.bone[1],2.2,1);
  part(g,[[40,10.5],[56,10],[59.5,16],[58.5,29],[53,33.5],[43,33.5],[38,28],[38,15]],A,{s:3});
  stroke(g,[[40.5,20.5],[55.5,20]],'#1a0204',3);glow(g,44,20.4,6,'rgba(255,50,30,.6)');glow(g,51,20.2,6,'rgba(255,50,30,.6)');dot(g,44,20.4,1.1,'#ff7050');dot(g,51,20.2,1.1,'#ff7050');
  stroke(g,[[47.5,23],[47.5,32]],'#0b0a0e',1.6);for(const p of[[42,26],[42.5,29],[53,26],[52.5,29]])dot(g,p[0],p[1],.7,'#0b0a0e');stroke(g,[[40.5,12.5],[56,12]],A[2],.8);
  part(g,[[23.5,44],[28.5,41.5],[9.5,4.5],[5,3.5],[5,9]],[ '#8f9aac','#4c5668','#d2dbe6'],{sharp:1,s:1.3,h:.5,ink:1.5});stroke(g,[[24.5,41],[8,7]],'#4c5668',.6);
  for(const p of[[12,13],[16,22],[14.5,17]])dot(g,p[0],p[1],1,'#7e1c22');
  stroke(g,[[19,48.5],[33,40]],INKC,4);stroke(g,[[19,48.5],[33,40]],A[2],2.2);istroke(g,[[26,45],[33,57]],P.leath[0],1.8);dot(g,33.6,58,2.4,INKC);dot(g,33.6,58,1.5,P.crim[0]);
  part(g,[[42,36],[36,39],[27,43],[25,50],[34,51],[44,45]],A,{s:1.8});part(g,[[24,43.5],[30,42],[32,48.5],[26.5,51]],A,{s:1});
  if(frost){part(g,[[53,30],[58,25],[68,26.5],[70,31],[62,29.5]],P.furw,{s:.8,h:.4,ink:1});part(g,[[39.5,11.5],[48,8.5],[57,11],[52,12.5],[44,12.5]],P.furw,{s:.6,h:.3,ink:.9});
    for(const ic of[[20,50,5],[24,48,7],[30,45,5]])part(g,[[ic[0]-1.1,ic[1]],[ic[0]+1.1,ic[1]],[ic[0],ic[1]+ic[2]]],P.ice,{sharp:1,s:.4,h:.2,ink:.8});for(const p of[[62,50],[46,68],[60,84],[44,48]])dot(g,p[0],p[1],.9,'#f1fbff')}
  return{shadow:[52,95.5,30,3.2]}};
CUSTOM.fknight=knightE(true);CUSTOM.fallen=knightE(false);
const ratD=(F)=>g=>{const P=PA;
  curve(g,[[80,84],[93,78],[96,62],[88,52]],INKC,4.2);curve(g,[[80,84],[93,78],[96,62],[88,52]],P.rpink[0],2.4);
  part(g,[[30,62],[44,50],[62,48],[78,58],[84.5,74],[78,88],[60,92.5],[40,90.5],[30,80]],F,{s:3.2});
  part(g,[[62,62],[76,60],[84.5,72],[80,88],[66,91],[59.5,78]],F,{s:2.2});curve(g,[[66,66],[76,70],[77,82]],F[1],.8);
  for(const t of[[46,50.5],[52,49],[58,48.6],[64,49.6],[70,52.5]])part(g,[[t[0]-1.8,t[1]+1.4],[t[0]+.6,t[1]-4],[t[0]+2,t[1]+1.4]],F,{sharp:1,s:.6,h:.3,ink:1});
  part(g,[[33,87],[41,86],[45,91],[43,94.5],[32,94.5]],P.rpink,{s:.9,ink:1.2});part(g,[[66,88],[75,87.5],[79,92],[77,94.5],[65,94.5]],P.rpink,{s:.9,ink:1.2});
  part(g,circ(36,55,5.4,6,8),F,{s:1.4});dot(g,36.5,55.5,2.8,P.rpink[0]);part(g,circ(29.5,52,5.6,6.4,8),F,{s:1.4});dot(g,30,52.6,3,P.rpink[0]);
  part(g,[[6,72],[14,61],[24,55],[35,57],[40,64],[38,76],[27,82.5],[14,81]],F,{s:2.4});
  dot(g,6.4,72,1.8,INKC);dot(g,6.4,72,1.1,P.rpink[0]);
  eye(g,22.5,66,1.9,'#ff4030','rgba(255,60,40,.5)');dot(g,22.1,65.5,.6,'#ffd0c0');stroke(g,[[18,62.5],[26,63.6]],INKC,1.3);
  part(g,[[10.5,78.5],[13,78.8],[12,84.5]],['#fbf7ea','#c9c9bd','#fff'],{sharp:1,s:.3,ink:.7});part(g,[[14,79.2],[16.5,79.6],[15.4,84.6]],['#fbf7ea','#c9c9bd','#fff'],{sharp:1,s:.3,ink:.7});
  for(const w of[[[9,73],[1,69]],[[9,75],[0,76]],[[10,77],[2,82]]])stroke(g,w,'rgba(230,236,240,.75)',.5);
  part(g,[[24,82],[31,80],[33,86],[29,90.5],[22,89]],P.rpink,{s:.9,ink:1.2});for(const x of[23,25.5,28])stroke(g,[[x,89],[x-.6,92]],'#fbf7ea',.8);
  return{shadow:[52,95.5,34,3]}};
CUSTOM.rat=ratD(PA.rfur);
const skelD=(B,o)=>g=>{const P=PA,bn=(pts,w)=>{istroke(g,pts,B[0],w);for(const p of[pts[0],pts[pts.length-1]])dot(g,p[0],p[1],w*.72,B[2])};
  bn([[60,38],[70,31]],2.4);bn([[70,31],[72,19]],2.2);
  part(g,[[70.5,19.5],[74.5,21.5],[86.5,2.5],[84,.5]],['#9aa2ae','#5a6270','#d2dae4'],{sharp:1,s:1,h:.4,ink:1.3});for(const p of[[77,14],[81,8]])dot(g,p[0],p[1],1,'#8a4a22');
  stroke(g,[[67.5,17.5],[77,22.5]],INKC,3.4);stroke(g,[[67.5,17.5],[77,22.5]],P.gold[1],1.8);
  bn([[54,63],[58,77]],2.6);bn([[58,77],[56,90]],2.3);bn([[46,63],[42,77]],2.6);bn([[42,77],[44,90]],2.3);
  part(g,[[52,89],[60,89],[64,93.5],[52,94.5]],B,{s:.8,ink:1.2});part(g,[[40,89],[48,89],[48,94.5],[35,94.5],[36,91.5]],B,{s:.8,ink:1.2});
  part(g,[[41,57.5],[59,57.5],[61,64],[50,68.5],[39,64]],B,{s:1.4});dot(g,50,62.5,1.5,'#14121a');
  part(g,[[38,36],[62,36],[64.5,50],[56,58.5],[44,58.5],[35.5,50]],['#1c1822','#1c1822','#2c2834'],{ink:1.2,s:1});
  istroke(g,[[50,34],[50,58]],B[0],2.2);for(const y of[39,43.5,48,52.5]){const w=y>50?9:12;curve(g,[[50-w,y+1.5],[50,y-.6],[50+w,y+1.5]],INKC,2.9);curve(g,[[50-w,y+1.5],[50,y-.6],[50+w,y+1.5]],B[0],1.5)}
  dot(g,38.5,37.5,3,INKC);dot(g,38.5,37.5,2.2,B[2]);dot(g,61.5,37.5,3,INKC);dot(g,61.5,37.5,2.2,B[2]);
  bn([[39,38],[30,48]],2.4);bn([[30,48],[23,46.5]],2.1);
  part(g,[[10,37],[29,35],[32,51],[22,67],[11,54]],P.wood,{s:2.2,ink:1.9});stroke(g,[[20,37],[21,64]],P.wood[1],.8);part(g,circ(20.5,48,3.4,3.4,8),P.steel,{s:1,ink:1.1});for(const p of[[13,40],[27,39],[28.5,50],[14,53]])dot(g,p[0],p[1],.8,P.steel[2]);
  part(g,[[38,10],[50,5.5],[60,10],[62.5,22],[56,28],[54.5,33.5],[44,33.5],[42,28],[35.5,22]],B,{s:2.6});
  part(g,circ(43.5,19,3.6,4,8),P.dark,{ink:.8});part(g,circ(53.5,19,3.6,4,8),P.dark,{ink:.8});
  if(o.eye){eye(g,43.5,19.4,1.2,o.eye,o.glow);eye(g,53.5,19.4,1.2,o.eye,o.glow)}
  part(g,[[47.5,24.5],[49.5,24.5],[48.5,27.5]],P.dark,{sharp:1,ink:.5});stroke(g,[[43,29],[55.5,29]],INKC,1.1);for(const x of[45,47.5,50,52.5])stroke(g,[[x,27.6],[x,32.6]],INKC,.8);
  curve(g,[[38,14],[41,17],[39,22]],B[1],.7);
  if(o.frost){part(g,[[38.5,11],[48,7],[58.5,10.5],[52,11.5],[44,12]],P.furw,{s:.6,h:.3,ink:.9});for(const ic of[[31,50,5],[26,48.5,6],[62,40,5]])part(g,[[ic[0]-1,ic[1]],[ic[0]+1,ic[1]],[ic[0],ic[1]+ic[2]]],P.ice,{sharp:1,s:.4,h:.2,ink:.8})}
  if(o.pirate){part(g,[[36,13],[49,7],[62,12],[63,17],[49,13],[36.5,18]],P.crim,{s:1.4});part(g,[[61,13],[70,10],[72,15],[66,16]],P.crim,{s:.8,ink:1.1});part(g,[[62,15.5],[69,18],[67,22.5],[62,19]],P.cape,{s:.8,ink:1.1});
    part(g,circ(53.5,19,4.2,4.4,8),P.dark,{ink:.9});stroke(g,[[38,15],[60,22]],INKC,1.2);dot(g,43.5,19.4,1.1,'#ff5a3a');stroke(g,[[47.5,27.6],[47.5,32.4]],P.gold[0],1.6)}
  return{shadow:[49,95.5,25,3]}};
CUSTOM.skel=skelD(PA.fbone,{eye:'#b8ffff',glow:'rgba(140,240,255,.55)',frost:true});CUSTOM.corsair=skelD(PA.bone,{pirate:true});
const wraithD=(Gh,ec,eg)=>g=>{const P=PA;
  glow(g,50,50,44,eg.replace(/[\d.]+\)$/,'.14)'));
  part(g,[[60,36],[70,38],[81,48],[77,55],[64,49]],Gh,{s:1.6});for(const f of[[80,50,86,48],[80,52,87,54],[78,54,83,59]])stroke(g,[[f[0],f[1]],[f[2],f[3]]],P.pale[2],1.1);
  part(g,[[40,30],[58,28],[66,40],[70,60],[77,79],[67,74],[64.5,91],[56.5,78],[50,95],[44,78],[36,89],[36,70],[30,56],[34,40]],Gh,{s:3.6});
  curve(g,[[46,40],[44,62],[46,84]],Gh[1],1.1);curve(g,[[56,40],[60,60],[62,82]],Gh[1],1.1);curve(g,[[38,48],[36,62],[38,78]],Gh[1],.8);
  part(g,[[36,14],[48,6],[60,12],[64.5,26],[58,36.5],[44,36.5],[33.5,28]],Gh,{s:3});
  part(g,[[40,17],[54,15.5],[58,26],[52,33],[43,32],[38,25]],P.dark,{ink:.9});
  for(const e of[[44,23.5],[51.5,23]]){glow(g,e[0],e[1],7,eg);part(g,[[e[0]-2.2,e[1]-.6],[e[0]+2.2,e[1]-1.2],[e[0]+1.4,e[1]+1.4],[e[0]-1.4,e[1]+1.6]],[ec,ec,'#ffffff'],{s:.4,ink:.4})}
  part(g,[[40,36],[30,33.5],[16,40],[13.5,48.5],[28,48.5],[40,46.5]],Gh,{s:1.8});
  for(const f of[[14,42,5,37],[13,45,3,44],[14,47.5,5,51],[17,48.5,10,54]])stroke(g,[[f[0],f[1]],[f[2],f[3]]],P.pale[2],1.2);
  for(const w of[[[24,70],[18,78],[22,88]],[[78,66],[84,76],[80,88]],[[30,20],[24,14],[26,6]]])curve(g,w,eg.replace(/[\d.]+\)$/,'.45)'),1.4);
  for(const p of[[22,60],[82,40],[72,16],[28,84],[74,88]])dot(g,p[0],p[1],.9,ec);
  return{shadow:[50,97,16,2]}};
CUSTOM.wraith=wraithD(PA.ghost,'#b8ffff','rgba(120,230,255,.6)');CUSTOM.dustwraith=wraithD(PA.dust,'#ffd060','rgba(255,170,50,.6)');
const drakeD=(D,Be,M,br)=>g=>{const P=PA;
  part(g,[[56,38],[70,10],[85,5],[93,22],[86,30],[90,41],[78,42],[66,47]],M,{s:2.2});for(const r of[[58,38,84,8],[58,38,90,24],[58,38,86,38]])stroke(g,[[r[0],r[1]],[r[2],r[3]]],D[1],1);
  part(g,[[68,74],[84,69],[94.5,77],[97,89],[90,82],[80,84.5],[70,86]],D,{s:1.8});part(g,[[94,84],[99,92],[92,91]],D,{sharp:1,s:.5,ink:1});
  part(g,[[40,48],[56,42],[70,50],[76.5,66],[70,84],[54,90.5],[40,84],[33.5,68]],D,{s:3.2});
  part(g,[[37,60],[47,56],[54,66],[52,82],[42,85],[35.5,72]],Be,{s:1.6,ink:1.1});for(const y of[62,67,72,77,82])curve(g,[[38,y],[45,y-1.4],[52,y+.6]],Be[1],.8);
  for(const t of[[52,43],[58,43.6],[64,46],[69,50]])part(g,[[t[0]-2,t[1]+1.4],[t[0]+1.4,t[1]-4.6],[t[0]+2.4,t[1]+1.6]],D,{sharp:1,s:.6,h:.3,ink:1});
  part(g,[[58,66],[72,64],[78.5,78],[74,90],[81,94.5],[62,94.5],[60,84],[54,76]],D,{s:2.2});for(const x of[64,68,72,76])stroke(g,[[x,92],[x-.6,95]],'#fbf7ea',1);
  part(g,[[36,58],[44,60],[42,74],[36,80.5],[29.5,82],[28,78],[34,72]],D,{s:1.4});for(const f of[[29.5,82,26,84.5],[28.6,80,24.6,80.5],[29,78,25.5,76.5]])stroke(g,[[f[0],f[1]],[f[2],f[3]]],'#fbf7ea',1);
  part(g,[[42,50],[36,40],[30,30],[40,26],[48,36],[52,47]],D,{s:2});
  istroke(g,[[36,20],[41,13],[47,9]],P.bone[0],1.8,1);istroke(g,[[31,19.5],[35,12],[40,7]],P.bone[1],1.6,1);
  part(g,[[9,30],[21,20],[36,18],[42.5,26],[38,36.5],[24,40.5],[11,38.5]],D,{s:2.4});
  part(g,[[10,35.5],[24,35.8],[30,38],[22,41.5],[12,40.5]],['#1c0a0e','#1c0a0e','#3a1018'],{ink:1,s:.5});teeth(g,11.5,24,35.6,2.4,5);
  dot(g,11.5,31.6,.8,INKC);stroke(g,[[22.5,24.6],[31,23]],INKC,1.5);part(g,[[23.5,26],[29.5,24.6],[30,28],[25,29.4]],['#f4fbff','#9ac8dc','#fff'],{s:.4,ink:.8});stroke(g,[[26.8,25.4],[27,28.6]],INKC,1.1);
  glow(g,4,39,10,br);for(const w of[[[10,38],[4,38],[0,35]],[[10,40],[3,42],[0,46]]])curve(g,w,br.replace(/[\d.]+\)$/,'.8)'),1.3);
  part(g,[[54,42],[60,16],[73,3],[67,22],[73,30],[63,34],[64,45]],M,{s:1.8});stroke(g,[[56,42],[72,6]],D[1],1);stroke(g,[[57,42],[71,29]],D[1],.9);
  for(const p of[[62,58],[68,70],[46,48],[60,80]])dot(g,p[0],p[1],.9,D[2]);
  return{shadow:[56,95.5,30,3]}};
CUSTOM.whelp=drakeD(PA.drag,PA.dbelly,PA.dmemb,'rgba(150,235,255,.55)');CUSTOM.sanddrake=drakeD(PA.sdrag,PA.sbelly,PA.smemb,'rgba(255,170,50,.55)');CUSTOM.seadrake=drakeD(PA.tdrag,PA.tbelly,PA.tmemb,'rgba(120,220,255,.5)');
const gargD=(T,mossy)=>g=>{const P=PA,Td=[T[1],dk(T[1],.4),T[0]];
  part(g,[[58,30],[76,8],[90,14],[92.5,34],[82,32],[84.5,45],[70,42]],Td,{s:2.2});for(const r of[[60,32,76,10],[60,32,90,16],[60,33,90,33]])stroke(g,[[r[0],r[1]],[r[2],r[3]]],T[0],1);
  part(g,[[44,32],[30,8],[14,12],[9.5,31],[20,30],[17.5,43],[34,42]],Td,{s:2.2});for(const r of[[42,33,30,10],[42,33,14,14],[42,34,12,30]])stroke(g,[[r[0],r[1]],[r[2],r[3]]],T[0],1);
  part(g,[[36,44],[52,38],[66,44],[70.5,62],[64,78],[48,82.5],[36,76],[31.5,60]],T,{s:3.2});curve(g,[[44,50],[52,53],[60,50]],T[1],1);curve(g,[[46,60],[52,62],[58,60]],T[1],.9);
  part(g,[[58,64],[72,62],[78.5,76],[74,90],[81,94.5],[60,94.5],[58,80]],T,{s:2.2});part(g,[[28,66],[40,64],[44.5,78],[42,90],[47,94.5],[25,94.5],[26,80]],T,{s:2.2});
  part(g,[[45,56],[53,56],[53,80],[50,93],[40,93],[43,78]],T,{s:1.6});
  for(const x of[27,31,35,41,45,49,63,67,71,75])stroke(g,[[x,92.5],[x-.6,95.5]],'#fbf7ea',1);
  istroke(g,[[38,22],[32,14],[31,5]],T[2],2,1);istroke(g,[[55,21],[62,14],[63,5]],T[0],2,1);
  part(g,[[33,27],[27,21],[34,31]],T,{sharp:1,s:.6,ink:1});part(g,[[59,27],[66,21],[58,31]],T,{sharp:1,s:.6,ink:1});
  part(g,[[34,22],[46,16],[58,22],[60.5,34],[52,42.5],[40,42.5],[31.5,34]],T,{s:2.6});
  stroke(g,[[36,25.5],[44,28.6]],INKC,2);stroke(g,[[56,25.5],[48,28.6]],INKC,2);
  for(const e of[[40.5,30],[51.5,30]])eye(g,e[0],e[1],1.5,mossy?'#b8ff60':'#ff6048',mossy?'rgba(150,255,70,.55)':'rgba(255,60,40,.55)');
  part(g,[[40,35.5],[52,35.5],[50,39.5],[42,39.5]],P.dark,{ink:.8});teeth(g,40.5,51.5,35.4,2.8,4);
  for(const c of[[[52,46],[56,54],[53,60]],[[38,66],[34,74]],[[64,68],[68,78]]])curve(g,c,T[1],.8);
  for(const p of(mossy?[[40,47],[58,58],[34,70],[66,82],[48,74],[22,20],[80,18]]:[[42,48],[60,56],[36,72],[68,84]]))dot(g,p[0],p[1],mossy?1.5:1,mossy?'#6cb040':'#f1fbff');
  if(!mossy)for(const ic of[[14,31,6],[86,33,6],[20,43,4]])part(g,[[ic[0]-1,ic[1]],[ic[0]+1,ic[1]],[ic[0],ic[1]+ic[2]]],P.ice,{sharp:1,s:.4,h:.2,ink:.8});
  return{shadow:[52,95.5,30,3]}};
CUSTOM.garg=gargD(PA.gice,false);CUSTOM.idol=gargD(PA.gmoss,true);
CUSTOM.scorpion=g=>{const P=PA,S=P.sand;
  for(let i=0;i<4;i++){istroke(g,[[46+i*7,78],[42+i*8,86],[40+i*9,95]],S[1],1.8);}
  const seg=[[76,70,7.5],[86,58,7],[88,43,6.4],[81,29,5.8],[68,22,5.2],[56,25,4.6]];for(const s of seg)part(g,circ(s[0],s[1],s[2],s[2],8),S,{s:1.8});
  part(g,[[52,22],[38,30],[51,31.5]],[P.black[0],P.black[1],P.black[2]],{sharp:1,s:.8,ink:1.3});eye(g,37,32.5,1.3,'#a8ff50','rgba(150,255,70,.6)');dot(g,36.6,36,.8,'#a8ff50');
  part(g,[[40,66],[58,60],[74,64],[80.5,76],[72,86.5],[52,88.5],[37.5,82]],S,{s:3});for(const x of[50,58,66,73])curve(g,[[x,62.5],[x+1.6,74],[x-.6,87]],S[1],1);
  for(let i=0;i<4;i++){istroke(g,[[44+i*7,82],[38+i*8,88],[34+i*9,95.5]],S[0],2);}
  part(g,[[26,70],[38,62],[46.5,70],[44,82.5],[32,84.5]],S,{s:2});eye(g,31,70,1.1,'#ff5040','rgba(255,60,40,.5)');eye(g,35,67.6,1.1,'#ff5040','rgba(255,60,40,.5)');
  istroke(g,[[30,74],[22,70],[17,64]],S[0],3.2,1);part(g,[[3,58],[13,51.5],[22,58],[20,68.5],[10,70.5]],S,{s:2});part(g,[[2,60],[12,62.5],[5,66]],P.dark,{sharp:1,ink:.8});
  istroke(g,[[32,80],[24,84],[17,84]],S[0],3,1);part(g,[[1.5,82],[10,75.5],[18.5,80],[18,90.5],[8,92.5]],S,{s:2});part(g,[[1,84],[10,85.5],[4,89]],P.dark,{sharp:1,ink:.8});
  return{shadow:[50,96,36,2.6]}};
CUSTOM.spider=g=>{const P=PA,S=P.spid;
  const legs=[[[40,50],[26,26],[8,44]],[[38,56],[18,40],[3,62]],[[38,62],[18,58],[6,82]],[[40,68],[26,72],[18,95]]];
  for(const l of legs)for(const m of[0,1]){const f=p=>[m?100-p[0]:p[0],p[1]];istroke(g,[f(l[0]),f(l[1])],S[2],2.6);istroke(g,[f(l[1]),f(l[2])],S[0],2);dot(g,f(l[1])[0],l[1][1],1.9,S[2])}
  part(g,circ(50,68,19,19,10),S,{s:3.6});part(g,[[47,58],[53,58],[51,66],[56,70],[50,80],[44,70],[49,66]],P.crim,{s:.8,ink:1});
  for(const p of[[36,60],[62,58],[38,78],[63,76]])curve(g,[[p[0],p[1]],[p[0]+1.4,p[1]+3]],S[2],.8);
  part(g,circ(50,42,13,11.5,9),S,{s:2.8});
  for(const e of[[44,40,2.1],[56,40,2.1]])eye(g,e[0],e[1],e[2],'#ff4838','rgba(255,60,40,.55)');for(const e of[[47.5,35,1.2],[52.5,35,1.2],[40,44.5,1.1],[60,44.5,1.1],[46,45.5,.9],[54,45.5,.9]])dot(g,e[0],e[1],e[2],'#d02820');
  for(const m of[-1,1]){part(g,[[50+m*2,50],[50+m*6,50.5],[50+m*4.4,60]],P.bone,{sharp:1,s:.5,ink:1});eye(g,50+m*4.4,62,1,'#a8ff50','rgba(150,255,70,.5)')}
  return{shadow:[50,96.5,30,2.4]}};
CUSTOM.snake=g=>{const P=PA,S=P.snk,Y=P.sbel;
  curve(g,[[78,86],[90,80],[94,68]],INKC,4.6);curve(g,[[78,86],[90,80],[94,68]],S[0],3);dot(g,94.4,66,2,Y[0]);dot(g,94.8,62.6,1.5,Y[1]);
  part(g,[[18,84],[40,74],[66,76],[85,84],[78,93.5],[50,95.5],[25,93.5]],S,{s:2.8});
  part(g,[[30,76],[46,66],[66,68],[75,76],[62,82.5],[40,82.5]],S,{s:2.4});
  for(const p of[[30,86],[42,88],[54,89],[66,88],[76,86],[42,75],[54,74],[64,75]])part(g,[[p[0]-2.4,p[1]],[p[0],p[1]-2.2],[p[0]+2.4,p[1]],[p[0],p[1]+2.2]],[S[1],S[1],S[2]],{sharp:1,ink:.5,s:.5});
  part(g,[[44,71],[40,52],[40,36],[52,34],[56,52],[58,71]],S,{s:2.4});
  part(g,[[29,34],[35,14],[48,7.5],[61,14],[67,34],[58,47],[38,47]],S,{s:3});
  part(g,[[39,22],[48,17.5],[57,22],[59,36],[48,45],[37,36]],Y,{s:1.6,ink:1.1});for(const y of[25,29.5,34,38.5])curve(g,[[40,y+1],[48,y-.6],[57,y+1]],Y[1],.9);
  part(g,[[28,21],[39,12],[52,14],[54.5,24],[44,30.5],[31,29]],S,{s:2.2});
  stroke(g,[[35,17.6],[42,19]],INKC,1.4);part(g,[[36,19.4],[41.5,19.6],[41,22.6],[36.4,22.2]],['#ffe040','#c8900c','#fff8b0'],{s:.4,ink:.8});stroke(g,[[38.8,19.6],[38.8,22.6]],INKC,1);
  part(g,[[29,26],[40,27],[36,31.5],[30,30.5]],['#1c0a0e','#1c0a0e','#3a1018'],{ink:.9,s:.4});teeth(g,30,34,26.4,3.4,2);
  curve(g,[[31,29],[24,31],[18,29]],P.crim[2],1.1);stroke(g,[[18,29],[14,26.5]],P.crim[2],.9);stroke(g,[[18,29],[14.5,32]],P.crim[2],.9);dot(g,31,35,.9,'#a8ff50');
  return{shadow:[50,96,36,2.6]}};
CUSTOM.vine=g=>{const P=PA,L=P.leaf,K=P.petal;
  for(const f of[[20,96],[34,97],[66,97],[80,96]])istroke(g,[[50,84],[(50+f[0])/2,88],[f[0],f[1]]],L[1],2.4,1);
  part(g,[[44,86],[40,70],[46,56],[44,44],[56,44],[58,56],[54,70],[58,86]],L,{s:2.4});
  part(g,[[42,72],[22,60],[14,66],[24,78],[38,82]],L,{s:1.8});curve(g,[[40,76],[28,70],[18,66]],L[1],.9);
  part(g,[[58,66],[78,54],[86,60],[78,72],[62,76]],L,{s:1.8});curve(g,[[60,70],[72,64],[82,60]],L[1],.9);
  istroke(g,[[44,52],[28,44],[18,30],[10,16],[16,6]],L[0],3.2,1);for(const p of[[30,45],[20,33],[12,20]])part(g,[[p[0]-1.6,p[1]+1],[p[0]-4.4,p[1]-3],[p[0]+1,p[1]-1.6]],L,{sharp:1,s:.5,ink:.9});
  istroke(g,[[56,52],[72,44],[82,30],[90,16],[84,6]],L[0],3.2,1);for(const p of[[70,45],[80,33],[88,20]])part(g,[[p[0]+1.6,p[1]+1],[p[0]+4.4,p[1]-3],[p[0]-1,p[1]-1.6]],L,{sharp:1,s:.5,ink:.9});
  part(g,[[28,40],[40,44],[60,44],[72,40],[66,50],[50,54],[34,50]],L,{s:2});
  part(g,[[26,26],[36,12],[50,8],[64,12],[74,26],[72,38],[50,34],[28,38]],L,{s:3.2});
  part(g,[[28,36],[50,32],[72,36],[66,46],[50,48],[34,46]],K,{s:1.4,ink:1.2});teeth(g,29.5,70.5,35,4.4,8);for(let i=0;i<6;i++){const x=37+i*5.2;part(g,[[x-1.6,46.4],[x+1.6,46.4],[x,42.4]],['#f2f2ea','#c9c9bd','#fff'],{sharp:1,s:.3,ink:.6})}
  for(const e of[[38,22],[62,22]]){eye(g,e[0],e[1],2.2,'#ffe040','rgba(255,220,60,.55)');stroke(g,[[e[0],e[1]-2],[e[0],e[1]+2]],INKC,1)}
  for(const p of[[46,14],[56,16],[32,28],[68,28],[50,24]])dot(g,p[0],p[1],1.6,K[2]);dot(g,44,52,1,'#a8ff50');dot(g,45,56,.8,'#a8ff50');
  return{shadow:[50,97,28,2.4]}};
CUSTOM.crab=g=>{const P=PA,Cr=P.crab;
  for(let i=0;i<3;i++)for(const m of[0,1]){const f=x=>m?100-x:x;istroke(g,[[f(34-i*2),74],[f(22-i*4),80],[f(14-i*4),95]],Cr[1],2.4,1)}
  for(const m of[0,1]){const f=x=>m?100-x:x;istroke(g,[[f(30),64],[f(18),54],[f(16),42]],Cr[0],3.6,1)}
  part(g,[[2,32],[10,20],[24,20],[30,32],[24,44],[10,44]],Cr,{s:2.6});part(g,[[4,30],[17,22],[14,33]],P.dark,{sharp:1,ink:.9});teeth(g,7,15,24.6,2.4,3);
  part(g,[[72,36],[78,26],[90,26],[96,36],[90,46],[78,46]],Cr,{s:2.2});part(g,[[94,34],[83,28],[86,38]],P.dark,{sharp:1,ink:.9});
  part(g,[[20,70],[30,56],[50,52],[70,56],[80,70],[72,84],[50,88],[28,84]],Cr,{s:3.6});
  for(const p of[[34,64],[46,60],[58,62],[66,70],[40,74],[56,76]])dot(g,p[0],p[1],1.5,Cr[2]);for(const p of[[30,72],[52,68],[68,78]])dot(g,p[0],p[1],1.2,'#e8dcc8');
  for(const x of[40,60]){istroke(g,[[x,56],[x,42]],Cr[0],2);part(g,circ(x,39,4.2,4.2,8),P.bone,{s:1,ink:1.2});dot(g,x+.4,39.6,1.8,INKC);dot(g,x-.4,38.6,.6,'#fff')}
  part(g,[[42,78],[58,78],[55,83],[45,83]],P.dark,{ink:.9});
  return{shadow:[50,96,34,2.6]}};
CUSTOM.blade=g=>{const P=PA,K=P.black,Kd=['#1c1a22','#0b0a0e','#34323c'];
  part(g,[[56,28],[70,30],[87,44],[97,70],[89,87],[81,76],[75,89],[66,74],[58,54]],Kd,{s:3.4});curve(g,[[64,36],[78,56],[84,80]],'#0b0a0e',1.1);curve(g,[[60,44],[70,62],[72,82]],'#0b0a0e',1);
  part(g,[[58,36],[66,40],[70.5,52],[64,55],[58,46]],K,{s:1.6});
  part(g,[[56,60],[64,60],[74,76],[80,90],[87,94.5],[72,94.5],[66,80],[56,70]],Kd,{s:2});
  part(g,[[42,32],[58,30],[63.5,40],[61,56],[54,63.5],[44,63.5],[38,54],[38,40]],K,{s:3});curve(g,[[44,38],[50,50],[49,62]],'#111016',.9);
  stroke(g,[[39,58],[61,57]],INKC,3.4);stroke(g,[[39.5,58],[60.5,57]],Kd[0],2);part(g,[[47,55.6],[52,55.6],[52,60],[47,60]],P.blade,{s:.6,ink:1});
  part(g,[[42,60],[52,62],[46,74],[36,82],[34,90],[39,94.5],[21,94.5],[23,88],[30,78],[36,68]],K,{s:2.2});
  stroke(g,[[24,88.5],[35,89.5]],K[2],.9);stroke(g,[[72,90],[82,91]],Kd[2],.9);
  part(g,[[36,30],[48,27.5],[60,28.5],[63,34],[52,37.5],[39,37]],Kd,{s:1.4});dot(g,49,33,1.5,P.blade[0]);
  part(g,[[38,16],[49,10.5],[59,14],[61,25],[56,32.5],[45,33],[37,26]],P.skin,{s:2.2});
  part(g,[[37.5,16],[45,8],[57,8],[64.5,15],[65.5,27],[60.5,32.5],[59,22],[54,15.5],[46,14.5],[40.5,18.5]],Kd,{s:1.6});curve(g,[[47,10],[56,12],[62,20]],'#34323c',.8);
  stroke(g,[[39,19.4],[44.5,21]],INKC,1.5);stroke(g,[[47,21],[52.5,19.6]],INKC,1.5);dot(g,42.4,22.6,.9,INKC);dot(g,49.8,22.2,.9,INKC);
  curve(g,[[40.6,23.6],[39.2,26.4],[41,27.4]],P.skin[1],.9);stroke(g,[[42.5,29.6],[48,29.2]],'#5a2e1e',1);
  stroke(g,[[52.5,22.5],[54,28]],'#96603e',.7);for(const p of[[43,31.4],[46,32],[49,31.6],[51.5,30.4],[40.5,29.6]])dot(g,p[0],p[1],.45,'#6e4a34');
  part(g,[[24,40.4],[24,43.8],[2,46.4],[0,44.8]],P.blade,{sharp:1,s:.9,h:.4,ink:1.3});stroke(g,[[23,41.4],[4,45]],'#f4f9ff',.5);
  part(g,[[42,36],[36,33.5],[25,39.5],[27,46.5],[40,44.5]],K,{s:1.6});
  stroke(g,[[25.5,36.5],[26.5,48]],INKC,3.4);stroke(g,[[25.5,36.5],[26.5,48]],P.blade[0],1.8);dot(g,29,42.6,2.8,INKC);dot(g,29,42.6,2,Kd[2]);
  return{shadow:[54,95.5,34,3]}};
const CSIZE={warlord:[48,48],pharaoh:[48,48],hydra:[48,48],kraken:[64,48],dragon:[64,48]};
CUSTOM.warlord=g=>{const P=PA,A=P.steel,F=['#6a4a2c','#34220f','#96703f'];
  part(g,[[84,48],[104,54],[122,84],[132,124],[124,140],[112,128],[104,142],[92,120],[82,88]],F,{s:4});for(const c of[[[98,62],[108,92],[112,130]],[[90,70],[98,104],[100,134]]])curve(g,c,F[1],1.4);
  part(g,[[80,92],[94,92],[98,118],[94,136],[106,142],[106,146],[82,146],[82,122]],P.dsteel,{s:2.6});
  istroke(g,[[112,84],[104,14]],P.wood[0],3.4);part(g,[[86,2],[120,2],[122,24],[88,26]],P.barmor,{s:3,ink:2.2});part(g,[[84,4],[90,4],[92,24],[86,25]],P.blade,{s:1,ink:1.4});part(g,[[116,3],[122,3],[124,23],[118,24]],P.blade,{s:1,ink:1.4});
  for(const p of[[90,22],[92,27],[96,16],[112,25],[110,30]])dot(g,p[0],p[1],1.5,'#7e1c22');stroke(g,[[96,7],[114,7]],P.barmor[2],1);
  part(g,[[52,46],[86,44],[98,62],[94,88],[82,100],[58,100],[46,84],[44,60]],A,{s:5});curve(g,[[52,70],[70,75],[92,70]],A[1],1.3);
  part(g,[[60,52],[80,51],[82,96],[70,106],[58,96]],P.crim,{s:2.6});part(g,circ(70,68,5.4,5.8,8),P.dark,{ink:1});eye(g,67.6,67.4,1.1,'#ff6048','rgba(255,60,40,.5)');eye(g,72.4,67.4,1.1,'#ff6048','rgba(255,60,40,.5)');part(g,[[67,73],[73,73],[72,78],[68,78]],P.dark,{ink:.8});
  stroke(g,[[46,90],[96,88]],INKC,5.4);stroke(g,[[47,90],[95,88]],P.leath[0],3.4);part(g,[[66,86],[76,86],[76,93],[66,93]],P.gold,{s:1,ink:1.3});
  part(g,[[56,94],[72,96],[70,120],[64,136],[70,146],[42,146],[42,140],[54,136],[54,116]],A,{s:3});part(g,[[52,112],[66,110],[70,118],[64,125],[53,124]],A,{s:1.8});
  part(g,[[86,54],[98,58],[108,76],[104,92],[94,90],[90,72]],A,{s:2.2});part(g,[[98,82],[110,78],[116,88],[108,96],[98,94]],A,{s:1.6});
  part(g,[[76,50],[86,36],[104,38],[110,52],[100,64],[82,64]],A,{s:3.6});for(const s of[[84,40,80,26],[94,37,96,22],[104,42,112,30]])part(g,[[s[0]-2.6,s[1]+2],[s[0]+2.6,s[1]+2],[s[2],s[3]]],A,{sharp:1,s:.8,ink:1.3});
  part(g,[[30,56],[40,40],[56,40],[62,54],[54,66],[36,66]],A,{s:3.2});for(const s of[[38,44,30,30],[48,40,46,25]])part(g,[[s[0]-2.6,s[1]+2],[s[0]+2.6,s[1]+2],[s[2],s[3]]],A,{sharp:1,s:.8,ink:1.3});
  part(g,[[32,62],[44,64],[44,86],[38,98],[26,96],[28,78]],A,{s:2.4});part(g,[[24,92],[38,92],[40,104],[30,110],[22,104]],A,{s:1.8});
  part(g,[[50,44],[62,40],[78,40],[92,44],[86,52],[70,50],[56,52]],P.furw,{s:1.8,h:.6});for(const x of[56,62,68,74,80,86])stroke(g,[[x,46],[x-1,50.5]],'#8793a0',.8);
  istroke(g,[[56,20],[44,14],[38,0]],P.bone[0],3.4,1);istroke(g,[[84,19],[96,13],[102,0]],P.bone[1],3.4,1);
  part(g,[[56,12],[82,10],[88,18],[87,40],[80,47],[60,48],[53,40],[53,19]],A,{s:4.4});
  stroke(g,[[57,27],[86,26]],'#14060a',4.4);for(const e of[[65,26.8],[78,26.4]])eye(g,e[0],e[1],1.6,'#ff7050','rgba(255,50,30,.6)');
  stroke(g,[[71,14],[70.4,45]],A[2],1.6);stroke(g,[[72.4,14],[71.8,45]],A[1],1.2);for(const p of[[60,35],[61,40],[81,34.6],[80.6,39.6]])dot(g,p[0],p[1],1.1,INKC);stroke(g,[[57,15],[82,13.4]],A[2],1.1);
  return{shadow:[76,147,46,4.4]}};
CUSTOM.pharaoh=g=>{const P=PA,Li=P.linen,N=P.nem;
  istroke(g,[[22,146],[26,32]],P.gold[0],3.2);for(let y=44;y<140;y+=16)stroke(g,[[24.6-(y-32)*.034,y],[24.4-(y-32)*.034,y+5]],N[0],3.4);
  curve(g,[[26,32],[30,20],[40,18],[44,26],[40,32]],INKC,5);curve(g,[[26,32],[30,20],[40,18],[44,26],[40,32]],P.gold[0],3);
  part(g,[[52,70],[94,68],[104,96],[118,140],[112,147],[34,147],[30,140],[42,98]],Li,{s:4.6});
  for(let y=82;y<146;y+=9)curve(g,[[40-(y-82)*.12,y],[74,y+3],[110+(y-82)*.1,y-1]],Li[1],1.1);
  part(g,[[68,74],[80,74],[84,146],[66,146]],P.gold,{s:1.6,ink:1.4});for(const y of[86,102,118,134])part(g,circ(75,y,2.6,2.6,6),N,{s:.8,ink:.9});
  part(g,[[36,80],[52,74],[58,84],[50,104],[34,106],[28,94]],Li,{s:2.4});for(const l of[[[32,90],[54,84]],[[31,98],[52,94]]])stroke(g,l,Li[1],.9);part(g,[[18,94],[30,92],[32,102],[20,104]],Li,{s:1.2,ink:1.3});
  part(g,[[92,74],[108,80],[122,96],[118,108],[104,104],[94,90]],Li,{s:2.4});for(const l of[[[98,80],[110,98]],[[104,82],[118,100]]])stroke(g,l,Li[1],.9);
  part(g,[[116,100],[128,98],[130,110],[120,112]],Li,{s:1.2,ink:1.3});
  glow(g,126,82,22,'rgba(130,255,70,.5)');part(g,[[118,98],[120,80],[126,66],[130,80],[134,74],[136,98],[128,104]],P.sfire,{s:2,ink:1.3});part(g,[[123,96],[126,82],[130,96]],[ '#e8ffd0','#c8f890','#ffffff'],{s:.6,ink:.5});for(const p of[[114,70],[138,62],[124,56]])dot(g,p[0],p[1],1.3,P.sfire[2]);
  part(g,[[44,76],[60,66],[88,66],[104,76],[94,88],[72,92],[52,88]],P.gold,{s:2.4});for(let x=50;x<100;x+=6){dot(g,x,79,1.6,N[0]);dot(g,x+3,84.6,1.3,P.crim[2])}
  part(g,[[46,24],[102,24],[112,72],[94,72],[92,42],[56,42],[54,72],[36,72]],P.gold,{s:3.4,ink:2});
  g.save();spl(g,[[46,24],[102,24],[112,72],[94,72],[92,42],[56,42],[54,72],[36,72]]);g.clip();for(let y=26;y<74;y+=7){stroke(g,[[30,y],[58,y+1]],N[0],3);stroke(g,[[90,y+1],[118,y]],N[0],3)}g.restore();
  part(g,[[56,30],[74,22],[92,30],[95,50],[88,64],[74,68],[60,64],[53,50]],Li,{s:3.2});
  for(const e of[[65,44],[83,44]]){part(g,[[e[0]-5,e[1]-1],[e[0],e[1]-3.4],[e[0]+5,e[1]-1],[e[0],e[1]+3]],P.dark,{ink:1});eye(g,e[0],e[1],1.6,'#a8ff50','rgba(130,255,70,.6)');stroke(g,[[e[0]-7,e[1]-4.4],[e[0]+6,e[1]-5.4]],N[1],1.5)}
  stroke(g,[[66,58],[82,58]],INKC,1.4);for(const x of[69,74,79])stroke(g,[[x,56.4],[x,59.6]],INKC,.9);curve(g,[[57,50],[61,56],[60,62]],Li[1],1);curve(g,[[91,50],[87,56],[88,62]],Li[1],1);stroke(g,[[56,36],[92,37]],Li[1],.9);
  part(g,[[70,64],[78,64],[77,82],[71,82]],N,{s:1,ink:1.3});stroke(g,[[70.6,82.6],[77.4,82.6]],P.gold[0],2.4);
  part(g,[[44,28],[56,10],[74,4],[92,10],[104,28],[92,32],[74,26],[56,32]],P.gold,{s:3});g.save();spl(g,[[44,28],[56,10],[74,4],[92,10],[104,28],[92,32],[74,26],[56,32]]);g.clip();for(let x=50;x<102;x+=9)stroke(g,[[x,2],[x-2+(x-74)*.1,34]],N[0],3);g.restore();
  istroke(g,[[74,24],[74,8],[78,2]],P.gold[2],2.6,1);part(g,circ(78.6,2.6,2.6,2.6,6),P.crim,{s:.8,ink:1});eye(g,79,2.2,.7,'#ffd0c0');
  return{shadow:[74,147.5,46,4]}};
CUSTOM.hydra=g=>{const P=PA,S=P.snk,Y=P.sbel;
  part(g,[[14,128],[40,112],[80,110],[116,116],[138,130],[128,144],[76,148],[26,144]],S,{s:4.4});part(g,[[30,116],[56,100],[90,100],[112,108],[104,122],[62,126],[38,124]],S,{s:3.6});
  for(let x=24;x<132;x+=11)part(g,[[x-3,134],[x,131],[x+3,134],[x,137]],[S[1],S[1],S[2]],{sharp:1,ink:.5,s:.5});for(let x=44;x<106;x+=11)part(g,[[x-3,113],[x,110],[x+3,113],[x,116]],[S[1],S[1],S[2]],{sharp:1,ink:.5,s:.5});
  const head=(nk,hx,hy,sc,front)=>{part(g,nk,S,{s:3});
    const H=[[-16,2],[-6,-9],[8,-10],[15,-2],[12,8],[-2,12],[-14,9]].map(p=>[hx+p[0]*sc,hy+p[1]*sc]);part(g,H,S,{s:2.6*sc});
    stroke(g,[[hx-9*sc,hy-3.4*sc],[hx+1*sc,hy-1.6*sc]],INKC,1.6*sc);part(g,[[hx-7*sc,hy-1.6*sc],[hx-.4*sc,hy-1*sc],[hx-1*sc,hy+2.6*sc],[hx-6.4*sc,hy+2*sc]],['#ffe040','#c8900c','#fff8b0'],{s:.4,ink:.8});stroke(g,[[hx-3.6*sc,hy-1.2*sc],[hx-3.6*sc,hy+2.4*sc]],INKC,1.1*sc);glow(g,hx-3.6*sc,hy+.6*sc,7*sc,'rgba(255,210,60,.4)');
    part(g,[[hx-15*sc,hy+6*sc],[hx-2*sc,hy+7*sc],[hx-6*sc,hy+12.6*sc],[hx-13.4*sc,hy+11*sc]],['#1c0a0e','#1c0a0e','#3a1018'],{ink:1,s:.5});teeth(g,hx-14*sc,hx-4*sc,hy+6.4*sc,3.6*sc,3);
    curve(g,[[hx-12*sc,hy+10*sc],[hx-20*sc,hy+13*sc],[hx-26*sc,hy+10*sc]],P.crim[2],1.2*sc);dot(g,hx-11*sc,hy+15*sc,1*sc,'#a8ff50');
    istroke(g,[[hx+6*sc,hy-9*sc],[hx+12*sc,hy-16*sc]],P.bone[0],1.8*sc);istroke(g,[[hx+11*sc,hy-5*sc],[hx+19*sc,hy-10*sc]],P.bone[1],1.6*sc)};
  head([[96,112],[110,92],[116,66],[108,52],[124,48],[132,66],[126,96],[114,116]],112,44,.84);
  head([[36,114],[28,92],[20,68],[26,50],[40,52],[40,70],[46,94],[52,114]],30,42,.84);
  part(g,[[58,112],[54,86],[56,60],[64,44],[84,44],[90,60],[90,88],[86,112]],S,{s:3.4});
  part(g,[[60,62],[72,52],[84,62],[86,88],[72,104],[60,88]],Y,{s:2.2,ink:1.3});for(let y=62;y<98;y+=6)curve(g,[[61,y+1.4],[72,y-1],[84,y+1.4]],Y[1],1.1);
  part(g,[[46,56],[54,26],[72,16],[90,26],[98,56],[86,70],[58,70]],S,{s:4});
  head([[64,58],[60,44],[64,34],[82,34],[84,46],[82,58]],70,26,1.2);
  part(g,[[64,13],[71,2],[78,13]],P.gold,{sharp:1,s:1,ink:1.3});dot(g,71,9.4,1.4,P.crim[2]);
  return{shadow:[76,147.5,56,4]}};
CUSTOM.kraken=g=>{const P=PA,K=P.krak,U=P.ksuck;
  const tent=(pts,w0,w1)=>{const n=pts.length;for(let i=0;i<n-1;i++){const a=pts[i],b=pts[i+1],ww=w0+(w1-w0)*i/(n-1);stroke(g,[a,b],INKC,ww*2+2.2)}for(let i=0;i<n-1;i++){const a=pts[i],b=pts[i+1],ww=w0+(w1-w0)*i/(n-1);stroke(g,[a,b],K[1],ww*2);stroke(g,[[a[0]-ww*.3,a[1]-ww*.3],[b[0]-ww*.3,b[1]-ww*.3]],K[0],ww*1.4)}
    for(let i=1;i<n-1;i++)dot(g,pts[i][0]+2,pts[i][1]+1,Math.max(.9,(w0+(w1-w0)*i/(n-1))*.36),U[0])};
  for(const m of[0,1]){const f=p=>[m?200-p[0]:p[0],p[1]];
    tent([[30,140],[22,116],[20,92],[26,70],[38,54],[52,48],[60,56],[58,66]].map(f),8,2.4);tent([[10,142],[4,122],[6,104],[14,90],[10,76]].map(f),6,2);tent([[58,142],[52,122],[54,104],[62,92]].map(f),7,3)}
  part(g,[[70,62],[76,26],[100,8],[124,26],[130,62],[122,88],[78,88]],K,{s:5.4});
  part(g,[[58,96],[66,74],[100,66],[134,74],[142,96],[134,122],[100,130],[66,122]],K,{s:5});
  for(const p of[[84,24],[108,18],[92,38],[118,40],[78,54],[104,56],[114,66],[86,72]]){dot(g,p[0],p[1],2.2,K[2]);dot(g,p[0]+1.4,p[1]+1.4,1.2,K[1])}
  stroke(g,[[70,82],[92,86]],INKC,2.6);stroke(g,[[130,82],[108,86]],INKC,2.6);
  for(const ex of[82,118]){part(g,[[ex-11,96],[ex,88],[ex+11,96],[ex,104]],['#f0c020','#a87a10','#fff6a0'],{s:1.4,ink:1.6});part(g,[[ex-1.6,89.6],[ex+1.6,89.6],[ex+1.6,102.4],[ex-1.6,102.4]],P.dark,{ink:.6});dot(g,ex-4,93,1.4,'#ffffff');glow(g,ex,96,16,'rgba(255,210,60,.35)')}
  for(const tx of[78,90,102,114,124])tent([[tx,120],[tx+(tx<100?-3:3),132],[tx+(tx<100?-1:1),144]],4,2);
  for(let x=0;x<200;x+=2){const w=Math.sin(x*.16)*2.4;stroke(g,[[x,134+w],[x,150]],P.sea[0],2.4)}for(let x=0;x<200;x+=2){const w=Math.sin(x*.16)*2.4;dot(g,x,134+w,1.3,x%6?P.sea[2]:'#ffffff')}
  for(let x=6;x<200;x+=16)curve(g,[[x,142],[x+5,140.6],[x+10,142]],P.sea[1],1);
  for(const fx of[8,12,28,34,56,62,138,146,166,172,188,194])dot(g,fx,131.6,1.7,'#ffffff');
  return{}};
CUSTOM.dragon=g=>{const P=PA,D=P.drag,Be=P.dbelly,M=P.dmemb;
  const wing=(m)=>{const f=p=>[m?200-p[0]:p[0],p[1]];part(g,[[84,72],[58,24],[30,4],[8,26],[4,60],[18,56],[24,82],[40,74],[52,96],[66,86]].map(f),M,{s:4,ink:2.2});
    for(const t of[[30,6],[6,58],[24,80],[52,94]]){const a=f([84,72]),b=f(t);stroke(g,[a,b],D[1],2.2);stroke(g,[[a[0],a[1]-1],[b[0],b[1]-1]],D[0],1)}
    istroke(g,[f([84,72]),f([58,24]),f([30,4])],D[0],3.4,1);part(g,[f([30,4]),f([24,-4]),f([34,2])],P.bone,{sharp:1,s:.5,ink:1.1})};
  wing(1);wing(0);
  part(g,[[124,126],[150,118],[176,124],[192,112],[196,96],[188,108],[176,112],[152,104],[128,108]],D,{s:3});part(g,[[194,98],[200,86],[190,90]],D,{sharp:1,s:.8,ink:1.2});
  for(const t of[[140,108],[152,105],[164,108],[176,112]])part(g,[[t[0]-3,t[1]+2],[t[0]+1,t[1]-6],[t[0]+4,t[1]+2]],D,{sharp:1,s:.7,ink:1.1});
  part(g,[[50,118],[62,104],[80,104],[86,120],[80,136],[86,146],[52,146],[54,134]],D,{s:3});part(g,[[114,104],[132,104],[146,118],[142,134],[148,146],[114,146],[120,136]],D,{s:3});
  for(const x of[56,63,70,77,118,125,132,139])stroke(g,[[x,142],[x-1,147.4]],'#fbf7ea',1.7);
  part(g,[[68,82],[84,66],[116,66],[132,82],[136,110],[122,136],[78,136],[64,110]],D,{s:5.4});
  part(g,[[82,86],[100,78],[118,86],[122,110],[112,132],[88,132],[78,110]],Be,{s:2.6,ink:1.4});for(let y=88;y<130;y+=7)curve(g,[[82,y+2],[100,y-1.6],[118,y+2]],Be[1],1.2);
  part(g,[[60,84],[72,80],[78,92],[74,106],[64,110],[58,98]],D,{s:2.2});part(g,[[122,92],[128,80],[140,84],[142,98],[136,110],[126,106]],D,{s:2.2});
  for(const x of[60,65,70,130,135,140])stroke(g,[[x,107],[x-.6,113]],'#fbf7ea',1.5);
  part(g,[[84,74],[86,52],[92,40],[110,40],[114,52],[116,74]],D,{s:3.4});
  for(const h of[[-1,[[86,26],[70,14],[62,-2]],[[82,34],[66,28],[56,18]]],[1,[[114,26],[130,14],[138,-2]],[[118,34],[134,28],[144,18]]]]){istroke(g,h[1],h[0]<0?P.bone[0]:P.bone[1],3.6,1);istroke(g,h[2],P.bone[1],2.6,1)}
  part(g,[[76,36],[84,18],[100,12],[116,18],[124,36],[118,52],[82,52]],D,{s:4.4});
  for(const p of[[96,12],[100,6],[104,12]])part(g,[[p[0]-2.4,p[1]+3],[p[0],p[1]-5],[p[0]+2.4,p[1]+3]],D,{sharp:1,s:.6,ink:1});
  stroke(g,[[78,30],[94,35]],INKC,3);stroke(g,[[122,30],[106,35]],INKC,3);
  for(const e of[[87,37],[113,37]]){part(g,[[e[0]-6,e[1]-.4],[e[0],e[1]-3],[e[0]+6,e[1]-.4],[e[0],e[1]+3.4]],['#e8ffff','#7cc8dc','#ffffff'],{s:.7,ink:1.2});stroke(g,[[e[0],e[1]-2.6],[e[0],e[1]+3]],INKC,1.6);glow(g,e[0],e[1],12,'rgba(150,240,255,.5)')}
  part(g,[[84,50],[90,42],[110,42],[116,50],[114,62],[100,66],[86,62]],[D[2],D[0],'#eefaff'],{s:2.6});dot(g,94,49,1.5,INKC);dot(g,106,49,1.5,INKC);glow(g,94,47,6,'rgba(150,240,255,.5)');glow(g,106,47,6,'rgba(150,240,255,.5)');
  part(g,[[84,60],[116,60],[112,72],[100,76],[88,72]],['#0a1c2c','#0a1c2c','#16384e'],{ink:1.3,s:.8});glow(g,100,68,12,'rgba(150,240,255,.6)');part(g,[[92,66],[108,66],[104,72],[96,72]],['#bff4ff','#6cc8e0','#ffffff'],{s:.8,ink:.5});
  teeth(g,85,115,60.4,5,7);for(let i=0;i<5;i++){const x=90+i*5;part(g,[[x-1.7,73],[x+1.7,73],[x,68.6]],['#f2f2ea','#c9c9bd','#fff'],{sharp:1,s:.3,ink:.6})}
  for(const p of[[72,96],[128,100],[76,118],[124,122],[90,58],[110,58],[70,128],[132,128]])dot(g,p[0],p[1],1.6,D[2]);
  for(const w of[[[92,78],[86,90],[80,96]],[[108,78],[114,90],[120,96]]])curve(g,w,'rgba(200,245,255,.5)',1.6);
  return{shadow:[100,147.5,74,4.4]}};

function customURL(name){
  const sz=CSIZE[name]||[32,32],S=384,W=Math.round(S*sz[0]/32),H=Math.round(S*sz[1]/32),cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.scale(S/100,S/100);g.lineJoin='round';g.lineCap='round';
  const o=CUSTOM[name](g);g.setTransform(1,0,0,1,0,0);brush(g,W,H,150,S+name.length*13,true);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(40,70,90,.09)';g.fillRect(0,0,W,H);
  const out=document.createElement('canvas');out.width=W;out.height=H;const og=out.getContext('2d');
  if(o&&o.shadow){og.fillStyle='rgba(0,0,0,.42)';og.beginPath();og.ellipse(o.shadow[0]*S/100,o.shadow[1]*S/100,o.shadow[2]*S/100,o.shadow[3]*S/100,0,0,7);og.fill()}
  og.drawImage(cv,0,0);return out.toDataURL();
}

const FLOAT={wraith:1,dustwraith:1};
function build(name){
  const v=VAR[name],base=v?v.base:name,keep={},was=FL.frost;
  if(v){for(const k in (v.rp||{})){keep[k]=RP[k];RP[k]=v.rp[k]}if(v.frost===false)FL.frost=false}
  const o=DRAW[base]();
  if(!/^[ai]_/.test(name))texture(o.c);
  if(HD[base])HD[base](o.c,(x,y,col)=>o.c.v?V.dot(o.c,x,y,col):fset(o.c,x,y,col));
  for(const k in keep)RP[k]=keep[k];FL.frost=was;
  if(v&&v.post)v.post(o.c);outline(o.c);return o;
}
const built={};const B=name=>built[name]||(built[name]=build(name));
window.spr=function(name){if(CUSTOM[name])return cache[name]||(cache[name]=customURL(name));return cache[name]||(cache[name]=(o=>o.c.v?vfinish(o,/^[ai]_/.test(name)&&false):toURL(o.c,o.shadow,o.alpha))(B(name)))};
window.isFloat=n=>!!FLOAT[n];
window.sprA=function(name){const k='A_'+name;return cache[k]||(cache[k]=(o=>toStrip(o.c,o.shadow,o.alpha,FLOAT[name]))(B(name)))};
window.sprSize=function(name){if(CUSTOM[name])return CSIZE[name]||[32,32];const o=B(name);return[o.c.w/SC,o.c.h/SC]};

/* d20 faces */
window.dieArt=function(kind){
  const key='die_'+kind;if(cache[key])return cache[key];
  const r={gold:['#7a4a0c','#c88a1c','#f0c040','#fff0a8'],crit:['#b07a10','#f4c838','#fff09a','#ffffff'],fumble:['#4a0e10','#8e1c20','#c8382e','#f08070'],foe:['#2c2446','#544a80','#8a80b8','#c4bce8']}[kind];
  const c=C(24,24);
  poly(c,[[12,1],[22,6.5],[22,17.5],[12,23],[2,17.5],[2,6.5]],r[1]);
  poly(c,[[12,1],[22,6.5],[18,8],[12,4]],r[2]);poly(c,[[12,1],[2,6.5],[6,8],[12,4]],r[3]);
  poly(c,[[2,6.5],[6,8],[5,17],[2,17.5]],r[2]);poly(c,[[22,6.5],[18,8],[19,17],[22,17.5]],r[0]);
  poly(c,[[5,17],[19,17],[12,23]],r[0]);poly(c,[[2,17.5],[5,17],[12,23]],r[1]);
  poly(c,[[12,4],[19,17],[5,17]],r[2]);
  line(c,12,4,5,17,r[3]);line(c,12,4,19,17,r[1]);line(c,5,17,19,17,r[0]);
  return cache[key]=finish(fin(c));
};


/* torch strip: 4 frames side by side, each 16x24 */
window.torchArt=function(){
  if(cache.torch)return cache.torch;
  const c=C(64,24),E=RP.ember;
  const flames=[[[4,15],[5,9],[7,11],[8,3],[10,9],[11,7],[12,15]],[[4,15],[4,8],[6,10],[9,4],[10,10],[12,6],[12,15]],[[4,15],[6,7],[7,11],[7,2],[10,8],[11,9],[12,15]],[[4,15],[5,10],[6,6],[8,5],[9,10],[12,8],[12,15]]];
  const cores=[[[6,15],[7,11],[8,8],[10,12],[10,15]],[[6,15],[7,10],[9,9],[10,13],[10,15]],[[6,15],[7,12],[7,7],[9,11],[10,15]],[[6,15],[8,9],[9,11],[10,12],[10,15]]];
  const sparks=[[[9,1],[4,5]],[[11,2],[5,4]],[[6,0],[12,4]],[[10,0],[3,6]]];
  for(let f=0;f<4;f++){const o=f*16,sh=p=>p.map(q=>[q[0]+o,q[1]]);
    poly(c,sh(flames[f]),E);poly(c,sh(cores[f]),[E[2],E[3],E[3]]);
    for(const s of sparks[f])set(c,s[0]+o,s[1],E[2]);
    rect(c,5+o,15,6,2,S[1]);rect(c,5+o,15,6,1,S[2]);rect(c,4+o,15,1,2,S[0]);rect(c,11+o,15,1,2,S[0]);
    poly(c,[[6+o,17],[10+o,17],[9+o,23],[7+o,23]],[L[0],L[1],L[2]]);
  }
  // outline each frame independently so frames never bleed into each other
  outline(c);
  return cache.torch=toURL(c);
};

/* frozen dungeon hall for fights */
window.wall=function(v){
  v=v||0;
  const W=160,H=96,cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const g=cv.getContext('2d');g.scale(2,2);let s=11+v*53;
  const rnd=()=>(s=(s*16807)%2147483647)/2147483647,px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  px(0,0,W,H,'#060b13');
  const tones=['#0f1924','#13202d','#182838','#1e3144','#11202f'];
  for(let r=0;r<8;r++)for(let c=-1;c<11;c++){const bx=c*16+(r%2?8:0),by=r*8,v=rnd();
    px(bx,by,15,7,tones[Math.floor(v*tones.length)]);px(bx,by,15,1,'rgba(200,240,255,.10)');px(bx,by+6,15,1,'rgba(0,0,0,.4)');
    if(v>.88){px(bx+3,by+2,2,1,'#060b13');px(bx+4,by+3,3,1,'#060b13');px(bx+6,by+4,1,1,'#060b13')}
    if(v<.22){px(bx+1,by,6+Math.floor(v*30),1,'#a8d0e2');px(bx+2,by+1,3,1,'#6c9cb4');if(v<.1)px(bx+9,by+1,2,1,'#a8d0e2')}}
  // alcoves filled with blue ice
  for(const ax of[40,80,120]){const hw=11;
    for(let y=14;y<64;y++){let w=hw;if(y<26){const t=(26-y)/12;w=Math.round(hw*Math.sqrt(Math.max(0,1-t*t)))}
      if(w<=0)continue;px(ax-w,y,w*2,1,'#0b1826');px(ax-w,y,2,1,'#1c3a54');px(ax-w-1,y,1,1,'#6aa0c0');px(ax+w,y,1,1,'#081018')}
    for(let x=-hw;x<hw;x++){const t=x/hw,y=Math.round(26-12*Math.sqrt(Math.max(0,1-t*t)));px(ax+x,y-1,1,1,'#8cc0dc');if(x%4===0){const l=2+Math.floor(rnd()*6);px(ax+x,y,1,l,'#c8ecfa');px(ax+x,y+l,1,1,'#6aa0c0')}}
    for(const sx of[-6,-1,5]){px(ax+sx,30+Math.floor(rnd()*6),1,26,'#142c42')}px(ax-4,34,1,10,'#2a5674');px(ax+3,44,1,12,'#2a5674');px(ax-7,50,2,1,'#3c7498');
  }
  // something frozen in the middle alcove
  for(let y=-5;y<=5;y++)for(let x=-4;x<=4;x++)if(x*x/16+y*y/25<=1)px(80+x,36+y,1,1,'#050a12');
  px(74,41,12,20,'#050a12');px(72,43,2,12,'#050a12');px(86,43,2,9,'#050a12');px(78,35,1,1,'#8cf0f0');px(82,35,1,1,'#8cf0f0');
  // pillars
  for(const p of[0,148]){px(p,0,12,64,'#182838');px(p,0,2,64,'#3a5c78');px(p+10,0,2,64,'#0a141e');px(p-1,8,14,3,'#3a5c78');px(p-1,11,14,1,'#0a141e');px(p-1,58,14,6,'#223648');px(p-1,58,14,1,'#5a88a8');
    px(p+4,14,1,30,'#28445c');px(p+5,20,1,12,'#5a88a8');px(p-1,7,14,1,'#e2f7ff');for(const ix of[1,5,9]){const l=3+Math.floor(rnd()*5);px(p+ix,12,1,l,'#c8ecfa')}}
  // icicles along the ceiling
  for(let x=14;x<146;x+=3){if(rnd()<.3)continue;const l=2+Math.floor(rnd()*9);px(x,0,2,l,'#9cc8dc');px(x,0,1,l+1,'#e2f7ff');px(x+1,l,1,1,'#5a88a8')}
  // chains and frost-bitten banners
  for(let y=0;y<22;y+=3){px(60,y,1,2,'#6a8496');px(100,y,1,2,'#6a8496')}px(59,22,3,3,'#4c6474');px(99,22,3,3,'#4c6474');
  for(const bx of[54,94]){px(bx,25,13,1,'#3a5c78');px(bx+1,26,11,20,'#4e0d12');px(bx+1,26,2,20,'#6e141a');px(bx+10,26,2,20,'#2c060a');px(bx+2,46,3,3,'#4e0d12');px(bx+7,46,4,2,'#4e0d12');px(bx+5,46,1,1,'#4e0d12');px(bx+5,30,3,9,'#0c0b10');px(bx+3,33,7,2,'#0c0b10');
    px(bx,24,13,1,'#e2f7ff');px(bx+1,26,4,1,'#c8ecfa');px(bx+8,26,3,1,'#c8ecfa');px(bx+2,27,1,2,'#c8ecfa');px(bx+9,27,1,3,'#c8ecfa');px(bx+3,49,1,2,'#c8ecfa');px(bx+8,48,1,2,'#c8ecfa')}
  // torch glow baked into the wall
  for(const tx of[20,140]){const gr=g.createRadialGradient(tx,22,2,tx,22,46);gr.addColorStop(0,'rgba(240,130,60,.40)');gr.addColorStop(.5,'rgba(200,80,40,.13)');gr.addColorStop(1,'rgba(200,80,40,0)');g.fillStyle=gr;g.fillRect(tx-46,0,92,70)}
  // floor of black ice
  px(0,64,W,H-64,'#0b1722');px(0,64,W,1,'#8cc0dc');px(0,65,W,1,'#050a12');
  let y=67,gap=3;while(y<H){px(0,y,W,1,'#16293a');y+=gap;gap+=2}
  for(let i=-8;i<=8;i++){const x0=80+i*12,x1=80+i*30;g.strokeStyle='#16293a';g.lineWidth=1;g.beginPath();g.moveTo(x0+.5,66);g.lineTo(x1+.5,H);g.stroke()}
  for(const ax of[40,80,120])for(let j=0;j<10;j++)px(ax-8+j*2,67+j*2,1,2+j,'rgba(110,170,210,.10)');
  for(let i=0;i<50;i++){const fx=Math.floor(rnd()*W),fy=67+Math.floor(rnd()*(H-67));px(fx,fy,2+Math.floor(rnd()*4),1,rnd()>.6?'#24425a':'#070e16')}
  for(const tx of[20,140]){const gr=g.createRadialGradient(tx,66,1,tx,66,40);gr.addColorStop(0,'rgba(240,130,60,.20)');gr.addColorStop(1,'rgba(240,130,60,0)');g.fillStyle=gr;g.fillRect(tx-40,64,80,32)}
  // snow drifts and blood on the ice
  const drift=(cx,cy,rx,ry)=>{for(let yy=-ry;yy<=0;yy++)for(let xx=-rx;xx<=rx;xx++)if(xx*xx/(rx*rx)+yy*yy/(ry*ry)<=1)px(cx+xx,cy+yy,1,1,yy<-ry*.5||xx<-rx*.4?'#e6f4fa':'#a8c4d4')};
  drift(13,68,13,5);drift(149,69,12,5);drift(4,96,18,7);drift(150,96,22,8);drift(84,96,12,3);
  for(const b of[[46,78,9],[104,84,7],[70,72,5]]){px(b[0],b[1],b[2],1,'#5a0e16');px(b[0]+1,b[1]+1,b[2]-3,1,'#3a0a10');px(b[0]+2,b[1]-1,2,1,'#5a0e16')}
  px(30,72,4,1,'#e2f0f6');px(29,71,1,1,'#e2f0f6');px(34,71,1,1,'#e2f0f6');px(126,76,3,2,'#94c6e2');px(127,75,2,1,'#e2f7ff');
  const vg=g.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(3,6,12,.5)');vg.addColorStop(.35,'rgba(3,6,12,0)');vg.addColorStop(1,'rgba(3,6,12,.25)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  return grain(cv,v);
};

/* hit effects: 4-frame strips */
window.fxArt=function(kind){
  const key='fx_'+kind;if(cache[key])return cache[key];
  const c=C(128,32),pal={slash:['#fff6c0','#ffffff','#d49a2a'],claw:['#ff8a66','#ffffff','#a0221f'],blood:['#dc4a34','#ffd8c8','#641018'],frost:['#8cf0f0','#ffffff','#3cb8c8'],crit:['#f4d05c','#ffffff','#d49a2a'],block:['#94c6e2','#ffffff','#5088ae'],fire:['#f8a848','#fff0a0','#e0602e']}[kind];
  for(let fr=0;fr<4;fr++){const ox=fr*32;
    if(kind==='slash'){const a0=-2.5,a1=a0+[1.2,2.3,3.1,3.1][fr],s0=fr===3?a0+2.2:a0;for(let t=s0;t<a1;t+=.03){const u=(t-a0)/3.1,th=2.6*Math.sin(Math.PI*u)*(fr===3?.5:1);ell(c,ox+16+Math.cos(t)*11,16+Math.sin(t)*11,th+.4,th+.4,pal[2]);}
      for(let t=s0;t<a1;t+=.03){const u=(t-a0)/3.1,th=1.7*Math.sin(Math.PI*u)*(fr===3?.4:1);ell(c,ox+16+Math.cos(t)*11,16+Math.sin(t)*11,th,th,fr<2?pal[1]:pal[0])}}
    else if(kind==='claw'){const L=[.35,.7,1,1][fr];for(const o of[-7,0,7]){const x0=24+o*.6,y0=4+o*.4+Math.abs(o)*.3;if(fr<3||o===0){line(c,ox+x0,y0,ox+x0-18*L,y0+20*L,pal[2],2);line(c,ox+x0,y0,ox+x0-17*L,y0+19*L,fr<2?pal[1]:pal[0])}}}
    else if(kind==='block'){const r=5+fr*2.5;for(let t=0;t<6.28;t+=.08){if(fr>1&&Math.floor(t*3)%2)continue;ell(c,ox+16+Math.cos(t)*r,16+Math.sin(t)*r,1-fr*.15,1-fr*.15,fr<2?pal[1]:pal[0])}if(fr<2){rect(c,ox+15,10,2,12,pal[1]);rect(c,ox+10,15,12,2,pal[1])}}
    else{const n=kind==='crit'?8:10,r=3+fr*3.6;if(fr===0)ell(c,ox+16,16,5,5,pal[1]);if(fr===1)ell(c,ox+16,16,3,3,pal[1]);
      for(let k=0;k<n;k++){const t=k/n*6.283+(kind==='crit'?0:hash(k,7)),rr=r*(kind==='crit'?1:.7+hash(k,2)*.6),sz=Math.max(.5,2.2-fr*.5);
        if(kind==='crit'){line(c,ox+16+Math.cos(t)*rr*.4,16+Math.sin(t)*rr*.4,ox+16+Math.cos(t)*rr,16+Math.sin(t)*rr,fr<2?pal[1]:pal[0],fr<3?2:1)}
        else{ell(c,ox+16+Math.cos(t)*rr,16+Math.sin(t)*rr+fr*fr*.3,sz,sz,k%3?pal[0]:pal[2]);if(fr<2)set(c,ox+16+Math.cos(t)*rr,16+Math.sin(t)*rr,pal[1])}}}
  }
  return cache[key]=toURL(c);
};
/* ambient particle tiles */
window.ambArt=function(kind){
  const key='amb_'+kind;if(cache[key])return cache[key];
  const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');let s=kind.length*7+1;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const n={ember:26,sand:70,firefly:12,rain:46}[kind];
  for(let i=0;i<n;i++){const x=Math.floor(rnd()*128),y=Math.floor(rnd()*128);
    if(kind==='ember'){g.fillStyle=rnd()>.5?'#ffb050':'#f0602a';g.fillRect(x,y,rnd()>.7?2:1,rnd()>.7?2:1)}
    else if(kind==='sand'){g.fillStyle='rgba(240,200,140,'+(.25+rnd()*.5)+')';g.fillRect(x,y,2+Math.floor(rnd()*5),1)}
    else if(kind==='firefly'){g.fillStyle='rgba(220,240,120,.22)';g.fillRect(x-2,y-2,5,5);g.fillStyle='rgba(230,250,140,.5)';g.fillRect(x-1,y-1,3,3);g.fillStyle='#f8ffb0';g.fillRect(x,y,1,1)}
    else{g.fillStyle='rgba(170,210,240,'+(.3+rnd()*.4)+')';for(let k=0;k<5;k++)g.fillRect(x-k,y+k*2,1,2)}}
  return cache[key]=cv.toDataURL();
};
function paintify(cv,v){v=v||0;const W=cv.width*2,H=cv.height*2,o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d');g.imageSmoothingEnabled=true;if(v%2){g.translate(W,0);g.scale(-1,1)}
  const t=document.createElement('canvas');t.width=Math.round(cv.width/2.5);t.height=Math.round(cv.height/2.5);const tg=t.getContext('2d');tg.imageSmoothingEnabled=true;tg.drawImage(cv,0,0,t.width,t.height);
  g.drawImage(t,0,0,W,H);g.globalAlpha=.5;g.drawImage(cv,0,0,W,H);g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);
  const tint=(op,col,al)=>{g.globalCompositeOperation=op;g.globalAlpha=al;g.fillStyle=col;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1};
  if(v===1){tint('multiply','#7f95d0',.7);tint('screen','#101830',.5)}
  else if(v===2){tint('soft-light','#ffb060',.8);tint('multiply','#ffe0c0',.35)}
  else if(v===3){tint('saturation','#808080',.55);const fg=g.createLinearGradient(0,0,0,H);fg.addColorStop(0,'rgba(200,210,220,.05)');fg.addColorStop(.62,'rgba(200,210,220,.34)');fg.addColorStop(1,'rgba(200,210,220,.08)');g.fillStyle=fg;g.fillRect(0,0,W,H)}
  else if(v===4){tint('multiply','#c05a5a',.6);tint('soft-light','#ff3020',.35)}
  g.globalAlpha=.5;brush(g,W,H,420,cv.width*3+7+v*11,false);g.globalAlpha=1;
  const vg=g.createRadialGradient(W/2,H*.55,H*.25,W/2,H*.55,W*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  return o.toDataURL('image/jpeg',.88)}
function grain(cv,v){if(VEC)return paintify(cv,v);const g=cv.getContext('2d'),im=g.getImageData(0,0,cv.width,cv.height),d=im.data;
  for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){const i=(y*cv.width+x)*4,n=(hash(x,y)-.5)*16+((BAY[(x&3)+((y&3)<<2)]/15)-.5)*6;d[i]=Math.max(0,Math.min(255,d[i]+n));d[i+1]=Math.max(0,Math.min(255,d[i+1]+n));d[i+2]=Math.max(0,Math.min(255,d[i+2]+n))}
  g.putImageData(im,0,0);return cv.toDataURL()}
/* region backdrops */
function mk(v){const W=160,H=96,cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const g=cv.getContext('2d');g.scale(2,2);let s=17+(v||0)*131;
  const o={W,H,cv,g,rnd:()=>(s=(s*16807)%2147483647)/2147483647,px(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}};
  o.sky=(cols,bottom)=>{cols.forEach((col,i)=>{const y0=Math.floor(i*bottom/cols.length),y1=Math.floor((i+1)*bottom/cols.length);o.px(0,y0,W,y1-y0+1,col);if(i<cols.length-1)for(let x=0;x<W;x+=2){o.px(x,y1-1,1,1,cols[i+1]);o.px(x+1,y1-3,1,1,cols[i+1])}})};
  o.disc=(cx,cy,r,a,b,c2)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){if(x*x+y*y>r*r)continue;const v=-(x*.6+y*.7)/r;o.px(cx+x,cy+y,1,1,v>.35?a:v>-.2?b:c2)}};
  o.glow=(x,y,r,col)=>{const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
  o.vig=()=>{const vg=g.createLinearGradient(0,0,0,H);vg.addColorStop(0,'rgba(3,4,8,.45)');vg.addColorStop(.35,'rgba(3,4,8,0)');vg.addColorStop(1,'rgba(3,4,8,.3)');g.fillStyle=vg;g.fillRect(0,0,W,H)};
  return o}
const BG={
plains(v){const o=mk(v),{px,rnd,W,H}=o;
  o.sky(['#0a0c14','#12121c','#1e1620','#321a20','#4e2220','#74301e','#a0481c','#c8681e'],60);
  for(let i=0;i<24;i++)px(Math.floor(rnd()*W),Math.floor(rnd()*22),1,1,'#8a8698');
  o.glow(118,58,40,'rgba(255,150,50,.35)');
  for(let x=0;x<W;x++){const h=8+Math.round(5*Math.sin(x*.05+1)+3*Math.sin(x*.13));px(x,60-h,1,h+4,'#1a1218')}
  for(const hs of[[100,50],[110,52],[122,49],[132,53],[90,54]]){px(hs[0],hs[1],7,8,'#0a080c');for(let j=0;j<4;j++)px(hs[0]-1+j,hs[1]-1-j,9-j*2,1,'#0a080c');px(hs[0]+2,hs[1]+3,2,2,'#ffb040');
    for(let j=0;j<5;j++)px(hs[0]+1+Math.round(Math.sin(j+hs[0])*1.5),hs[1]-4-j*2,2+(j%2),2,j<2?'#ff8a30':'#f04a1c')}
  for(const sm of[[103,40],[124,38],[112,30]])for(let j=0;j<14;j++)px(sm[0]+Math.round(Math.sin(j*.5+sm[0])*3)+j,sm[1]-j*2,4+(j%3),2,'rgba(20,16,22,.55)');
  px(24,26,2,36,'#08070a');px(24,26,16,2,'#08070a');px(24,30,5,1,'#08070a');px(27,28,1,3,'#08070a');px(38,28,1,8,'#3a3028');px(36,36,5,7,'#08070a');px(37,34,3,3,'#08070a');
  for(const b of[[60,14],[66,18],[52,20],[140,16],[146,12]]){px(b[0],b[1],1,1,'#08070a');px(b[0]-2,b[1]-1,2,1,'#08070a');px(b[0]+1,b[1]-1,2,1,'#08070a')}
  px(0,60,W,H-60,'#14150e');px(0,60,W,1,'#2e3018');
  for(let y=62;y<H;y+=2)for(let x=(y%4);x<W;x+=3+Math.floor(rnd()*4))px(x,y,1+Math.floor(rnd()*3),1,rnd()>.5?'#1e2212':'#0e100a');
  for(let i=0;i<46;i++){const x=Math.floor(rnd()*W),y=62+Math.floor(rnd()*32);px(x,y-2,1,3,'#34401c');px(x+1,y-1,1,2,'#22280f');px(x-1,y-1,1,2,'#4a5a24')}
  for(let j=0;j<34;j++){const y=62+j,w=6+j*.9;px(80-w/2+Math.sin(j*.3)*3,y,w,1,'#241c14')}
  for(const sp of[[14,56,-1],[150,54,1],[58,58,1]]){for(let j=0;j<16;j++)px(sp[0]+Math.round(j*.2*sp[2]),sp[1]+j,1,1,'#5a4a36');px(sp[0],sp[1]-2,1,2,'#b8c4d0')}
  px(142,60,1,-16,'#5a4a36');for(let j=0;j<9;j++)px(143,44+j,7-Math.round(j*.5)-(j%2),1,j<2?'#7a1418':'#5e1016');
  px(44,80,6,2,'#55627a');px(45,79,4,1,'#93a1b6');px(108,74,5,1,'#d4cab0');px(112,73,1,1,'#d4cab0');for(const b of[[70,88,7],[120,84,6]]){px(b[0],b[1],b[2],1,'#4a0c10')}
  o.vig();return grain(o.cv,v)},
desert(v){const o=mk(v),{px,rnd,W,H}=o;
  o.sky(['#0c0a1c','#161030','#2a1640','#4a1c48','#7a2a44','#b0443a','#dc7030','#f4a43c'],58);
  for(let i=0;i<30;i++)px(Math.floor(rnd()*W),Math.floor(rnd()*20),1,1,'#b8a8c8');
  o.disc(80,58,22,'#fff0b0','#ffd060','#f8a030');o.glow(80,56,60,'rgba(255,170,60,.30)');
  const pyr=(cx,by,h,col,lit)=>{for(let j=0;j<h;j++){const w=j+1;px(cx-w,by-h+j,w*2,1,col);px(cx-w,by-h+j,Math.max(1,Math.round(w*.55)),1,lit)}};
  pyr(34,58,26,'#3a1c28','#5a2a30');pyr(58,58,15,'#2c1622','#44202a');pyr(128,58,20,'#3a1c28','#5a2a30');
  for(let x=0;x<W;x++){const h=6+Math.round(4*Math.sin(x*.04+2)+2*Math.sin(x*.11));px(x,62-h,1,h+2,'#6a3420');px(x,62-h,1,1,'#b0603a')}
  px(0,62,W,H-62,'#3c2414');
  for(let x=0;x<W;x++){const h=5+Math.round(4*Math.sin(x*.035)+2*Math.sin(x*.09+1));px(x,70-h,1,H,'#4a2c18');px(x,70-h,1,1,'#8a5630')}
  for(let y=72;y<H;y+=3)for(let x=0;x<W;x++){if(Math.sin(x*.25+y*.7)>.55)px(x,y+Math.round(Math.sin(x*.08)*1.5),1,1,'#2e1c0e');else if(Math.sin(x*.25+y*.7)<-.8)px(x,y,1,1,'#64401f')}
  for(const p of[0,146]){px(p,10,14,54,'#5a3a24');px(p,10,3,54,'#8a6038');px(p+11,10,3,54,'#2c1a10');px(p-1,8,16,3,'#8a6038');px(p-1,60,16,5,'#6a4628');for(let y=16;y<58;y+=8){px(p+3,y,8,1,'#2c1a10');px(p+5,y+3,2,2,'#2c1a10')}}
  px(20,34,9,30,'#5a3a24');px(20,34,2,30,'#8a6038');px(19,32,11,2,'#8a6038');px(26,40,3,2,'#2c1a10');px(131,44,10,20,'#5a3a24');px(131,44,2,20,'#8a6038');for(let j=0;j<4;j++)px(131+j*2,43-j%2,2,1,'#5a3a24');
  px(52,78,5,3,'#d4cab0');px(53,77,3,1,'#f2ecd8');px(53,79,1,1,'#0a0810');px(55,79,1,1,'#0a0810');px(58,80,6,1,'#d4cab0');px(104,86,7,1,'#d4cab0');px(106,85,1,3,'#d4cab0');px(109,85,1,3,'#d4cab0');
  o.vig();return grain(o.cv,v)},
jungle(v){const o=mk(v),{px,rnd,W,H,g}=o;
  px(0,0,W,H,'#04100a');
  for(let i=0;i<9;i++){const x=Math.floor(rnd()*W),w=4+Math.floor(rnd()*7);px(x,0,w,66,'#081a10');px(x,0,1,66,'#0e2a18')}
  for(const sh of[[30,22],[86,16],[124,26]]){g.fillStyle='rgba(150,230,140,.07)';g.beginPath();g.moveTo(sh[0],0);g.lineTo(sh[0]+sh[1],0);g.lineTo(sh[0]+sh[1]-26,70);g.lineTo(sh[0]-30,70);g.fill()}
  for(let y=30;y<64;y++){let w=18;if(y<42){const t=(42-y)/12;w=Math.round(18*Math.sqrt(Math.max(0,1-t*t)))}px(80-w-3,y,(w+3)*2,1,'#1c2a20');px(80-w-3,y,2,1,'#36503a');px(80-w,y,w*2,1,'#030806')}
  px(60,26,40,5,'#1c2a20');px(60,26,40,1,'#36503a');for(const x of[64,72,86,94])px(x,28,3,2,'#030806');px(74,46,3,3,'#8cf040');px(83,46,3,3,'#8cf040');px(75,47,1,1,'#fff');px(84,47,1,1,'#fff');px(76,54,8,2,'#0a140c');
  for(const m of[[62,31,5],[90,29,7],[58,50,3],[99,44,4],[70,26,6]]){px(m[0],m[1],m[2],2,'#2e6a2a');px(m[0]+1,m[1]+2,m[2]-2,1,'#1c4a1c')}
  for(const t of[[0,20],[136,24],[40,9],[112,10]]){px(t[0],0,t[1],68,'#0c1c12');px(t[0],0,2,68,'#1c3a22');px(t[0]+t[1]-3,0,3,68,'#050c08');for(let y=4;y<64;y+=6+Math.floor(rnd()*5))px(t[0]+3+Math.floor(rnd()*(t[1]-7)),y,2,3,'#07120b');
    for(let j=0;j<8;j++)px(t[0]-j,66-j*.2+j,t[1]+j*2,1,'#0c1c12')}
  for(let i=0;i<70;i++){const x=Math.floor(rnd()*W),y=Math.floor(rnd()*16),r=3+Math.floor(rnd()*5);for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++)if(xx*xx+yy*yy<=r*r)px(x+xx,y+yy*.6,1,1,yy<0&&xx<0?'#1c4a22':i%3?'#0e2c16':'#143a1c')}
  for(let i=0;i<16;i++){const x=6+Math.floor(rnd()*150),l=14+Math.floor(rnd()*34);for(let y=0;y<l;y++){px(x+Math.round(Math.sin(y*.25+i)*1.5),y,1,1,'#1c4a22');if(y%5===2)px(x+Math.round(Math.sin(y*.25+i)*1.5)+1,y,2,1,'#3a8a34')}}
  for(const e of[[26,44],[128,38],[148,52],[8,50]]){px(e[0],e[1],1,1,'#ffe040');px(e[0]+3,e[1],1,1,'#ffe040')}
  for(let i=0;i<18;i++){const x=Math.floor(rnd()*W),y=20+Math.floor(rnd()*50);px(x,y,1,1,'#e8f080');o.glow(x,y,4,'rgba(220,240,120,.25)')}
  px(0,66,W,H-66,'#07140c');px(0,66,W,1,'#1c3a22');
  for(let y=68;y<H;y+=2)for(let x=(y%3);x<W;x+=2+Math.floor(rnd()*5))px(x,y,1+Math.floor(rnd()*3),1,rnd()>.5?'#0c2012':'#040a06');
  for(let i=0;i<22;i++){const x=Math.floor(rnd()*W),y=70+Math.floor(rnd()*24),sg=rnd()>.5?1:-1;for(let j=0;j<7;j++){px(x+j*sg,y-j+Math.round(j*j*.12),2,1,j<3?'#1c5a22':'#3a8a34')}for(let j=0;j<5;j++)px(x-j*sg,y-j+Math.round(j*j*.15),2,1,'#143a1c')}
  for(const r of[[20,74,40],[110,82,34]])for(let j=0;j<r[2];j++)px(r[0]+j,r[1]+Math.round(Math.sin(j*.2)*2),1,2,'#1a140c');
  px(60,84,3,2,'#e0508a');px(61,83,1,1,'#ffa0c0');px(132,76,3,2,'#e0508a');px(22,90,3,2,'#f0c020');
  o.vig();return grain(o.cv,v)},
sea(v){const o=mk(v),{px,rnd,W,H,g}=o;
  o.sky(['#03050c','#050a16','#081222','#0c1c30','#10283e','#16344a'],44);
  for(let i=0;i<50;i++)px(Math.floor(rnd()*W),Math.floor(rnd()*36),1,1,rnd()>.7?'#ffffff':'#6c8cac');
  o.disc(122,14,8,'#f6fcff','#cfe2ee','#93b0c4');o.glow(122,14,26,'rgba(190,230,255,.25)');
  for(const cl of[[10,22,60],[96,28,50]])for(let x=0;x<cl[2];x++){const h=1+Math.round(2*Math.abs(Math.sin(x*.21+cl[1])));px(cl[0]+x,cl[1]-h,1,h+1,'rgba(4,10,20,.8)')}
  px(0,44,W,20,'#0a2038');px(0,44,W,1,'#3c6c98');
  for(let y=46;y<62;y+=2)for(let x=(y*3)%7;x<W;x+=5+Math.floor(rnd()*6))px(x,y,2+Math.floor(rnd()*4),1,y<52?'#1c4468':'#2c5c88');
  for(let y=45;y<62;y++){const w=3+(y-45)*.5;px(122-w/2+Math.round(Math.sin(y*1.3)*2),y,w,1,'rgba(200,230,255,.35)')}
  px(40,36,12,6,'#04070c');px(38,41,16,3,'#04070c');px(45,22,1,16,'#04070c');for(let j=0;j<7;j++)px(46,24+j*2,6-j%3,1,'rgba(160,200,220,.25)');px(39,26,6,9,'rgba(160,200,220,.18)');px(44,34,1,1,'#8cf0f0');
  // mast, rigging, sail
  px(26,0,6,64,'#2c1c12');px(26,0,2,64,'#4a301c');px(31,0,1,64,'#140c08');for(let y=8;y<60;y+=14){px(25,y,8,2,'#55627a')}
  px(6,8,46,3,'#2c1c12');px(6,8,46,1,'#4a301c');for(let j=0;j<10;j++){const w=44-Math.abs(j-2)*2;px(29-w/2,11+j,w,1,j<2?'#c8c0a8':j<7?'#a8a088':'#7a7460')}for(const x of[12,20,38,46])px(x,10,1,12,'#5a4a36');
  g.strokeStyle='#3a2c20';g.lineWidth=1;for(const l of[[29,2,0,58],[29,2,74,60],[29,6,6,60],[29,6,58,60]]){g.beginPath();g.moveTo(l[0]+.5,l[1]);g.lineTo(l[2]+.5,l[3]);g.stroke()}
  for(let j=0;j<9;j++){px(8+j*2.4,58-j*6,Math.round(21-j*2.3),1,'#3a2c20')}
  // lantern
  px(134,0,1,20,'#3a2c20');px(131,20,7,2,'#55627a');px(132,22,5,6,'#f8a848');px(133,23,3,4,'#fff0a0');px(131,28,7,1,'#55627a');o.glow(134,25,34,'rgba(250,160,70,.38)');
  // rail and deck
  px(0,56,W,2,'#4a301c');px(0,56,W,1,'#7a5230');px(0,58,W,1,'#140c08');for(let x=4;x<W;x+=12){px(x,58,3,7,'#3a2416');px(x,58,1,7,'#5a3a22')}
  px(0,64,W,H-64,'#241610');px(0,64,W,1,'#6a4628');px(0,65,W,1,'#0c0806');
  for(let i=-9;i<=9;i++){const x0=80+i*11,x1=80+i*28;g.strokeStyle='#120a06';g.beginPath();g.moveTo(x0+.5,66);g.lineTo(x1+.5,H);g.stroke()}
  for(let i=0;i<60;i++){const x=Math.floor(rnd()*W),y=67+Math.floor(rnd()*28);px(x,y,2+Math.floor(rnd()*5),1,rnd()>.5?'#32201a':'#1a100a')}
  let yy=70,gp=5;while(yy<H){for(let x=(yy*7)%23;x<W;x+=23)px(x,yy,1,1,'#0c0806');yy+=gp;gp+=2}
  o.glow(134,70,36,'rgba(250,160,70,.16)');
  px(142,52,14,14,'#3a2416');px(142,52,14,1,'#6a4628');px(142,57,14,1,'#55627a');px(142,62,14,1,'#55627a');px(142,52,2,14,'#5a3a22');
  px(8,74,16,3,'#5a4a36');px(8,74,16,1,'#8a7a5c');for(let j=0;j<6;j++)px(10+j*2,77+j,2,1,'#5a4a36');px(60,88,10,1,'rgba(72,136,188,.5)');px(96,78,7,1,'rgba(72,136,188,.5)');
  o.vig();return grain(o.cv,v)}
};
window.bg=function(id,v){v=v||0;const k='bg_'+id+'_'+v;return cache[k]||(cache[k]=id==='pole'?wall(v):BG[id](v))};

/* drifting snow tile */
window.snowArt=function(){
  if(cache.snow)return cache.snow;
  const cv=document.createElement('canvas');cv.width=64;cv.height=64;const g=cv.getContext('2d');let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<26;i++){g.fillStyle=rnd()>.5?'#ffffff':'rgba(220,240,255,.7)';g.fillRect(Math.floor(rnd()*64),Math.floor(rnd()*64),1,1)}
  return cache.snow=cv.toDataURL();
};

/* title scene: the keep at the top of the world */
window.keepArt=function(){
  if(cache.keep)return cache.keep;
  const W=160,H=100,cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const g=cv.getContext('2d');g.scale(2,2);let s=5;
  const rnd=()=>(s=(s*16807)%2147483647)/2147483647,px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const sky=['#02040a','#040812','#060e1c','#081626','#0a1e30','#0d2838','#103240'];
  sky.forEach((col,i)=>{const y0=Math.floor(i*H*.72/sky.length),y1=Math.floor((i+1)*H*.72/sky.length);px(0,y0,W,y1-y0+1,col);
    if(i<sky.length-1)for(let x=0;x<W;x+=2){px(x,y1-1,1,1,sky[i+1]);px(x+1,y1-3,1,1,sky[i+1])}});
  for(let i=0;i<90;i++){const x=Math.floor(rnd()*W),y=Math.floor(rnd()*56);px(x,y,1,1,rnd()>.75?'#ffffff':'#6c8cac')}
  // aurora
  for(let x=0;x<W;x++){
    const ray=.55+.45*Math.sin(x*.9)*Math.sin(x*.23+1);
    let y0=Math.round(10+7*Math.sin(x*.045)+3*Math.sin(x*.13+1)),h=Math.round(14+7*Math.sin(x*.08+2));
    for(let j=0;j<h;j++){const al=.62*(1-j/h)*ray;px(x,y0+j,1,1,j<3?'rgba(190,255,220,'+al+')':'rgba(70,230,160,'+al+')')}
    y0=Math.round(24+6*Math.sin(x*.06+3)+3*Math.sin(x*.17));h=Math.round(10+5*Math.sin(x*.1));
    for(let j=0;j<h;j++){const al=.4*(1-j/h)*ray;px(x,y0+j,1,1,'rgba(60,190,210,'+al+')')}
    y0=Math.round(4+4*Math.sin(x*.07+5));h=7;
    for(let j=0;j<h;j++){const al=.32*(1-j/h)*ray;px(x,y0+j,1,1,'rgba(190,110,230,'+al+')')}
  }
  // moon
  const mx=112,my=30,mr=17;
  for(let y=-mr;y<=mr;y++)for(let x=-mr;x<=mr;x++){const d=x*x+y*y;if(d>mr*mr)continue;const v=-(x*.6+y*.7)/mr;px(mx+x,my+y,1,1,v>.35?'#f6fcff':v>-.2?'#cfe2ee':'#93b0c4')}
  for(const cr of[[105,25,3],[118,37,4],[120,23,2],[107,37,2]])for(let y=-cr[2];y<=cr[2];y++)for(let x=-cr[2];x<=cr[2];x++)if(x*x+y*y<=cr[2]*cr[2])px(cr[0]+x,cr[1]+y,1,1,x+y<0?'#86a4b8':'#a9c4d6');
  const halo=g.createRadialGradient(mx,my,mr,mx,my,mr+26);halo.addColorStop(0,'rgba(190,230,255,.26)');halo.addColorStop(1,'rgba(190,230,255,0)');g.fillStyle=halo;g.fillRect(mx-50,my-50,100,100);
  for(const cl of[[0,40,60],[92,46,68]]){for(let x=0;x<cl[2];x++){const h=1+Math.round(2*Math.abs(Math.sin(x*.21+cl[1])));px(cl[0]+x,cl[1]-h,1,h+1,'rgba(4,10,20,.8)')}}
  // ice mountains
  for(let x=0;x<W;x++){const h=16+Math.round(8*Math.abs(Math.sin(x*.06))+5*Math.sin(x*.19+2));px(x,74-h,1,h+30,'#12283c');px(x,74-h,1,Math.max(1,Math.round(h*.22)),'#a8cce0');px(x,74-h,1,1,'#f0faff')}
  // the dragon crossing the moon
  const fp=(pts,col)=>{const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.ceil(Math.max(...ys));y++){const yc=y+.5,xs=[];for(let i=0;i<pts.length;i++){const A=pts[i],B=pts[(i+1)%pts.length];if((A[1]<=yc&&B[1]>yc)||(B[1]<=yc&&A[1]>yc))xs.push(A[0]+(yc-A[1])/(B[1]-A[1])*(B[0]-A[0]))}xs.sort((p,q)=>p-q);for(let q=0;q+1<xs.length;q+=2)for(let x=Math.ceil(xs[q]-.5);x<xs[q+1]-.5;x++)px(x,y,1,1,col)}};
  const DK='#03060c';
  fp([[96,31],[104,28],[116,27],[120,29],[114,32],[102,33]],DK);
  fp([[104,29],[96,10],[103,16],[106,12],[110,19],[113,15],[114,28]],DK);fp([[110,29],[124,13],[124,20],[128,18],[122,29]],DK);
  fp([[119,28],[126,25],[131,26],[133,28],[130,29],[126,28],[121,31]],DK);px(130,24,1,2,DK);px(132,25,1,1,DK);
  fp([[97,31],[88,35],[82,34],[80,36],[84,37],[90,37],[99,33]],DK);fp([[80,36],[77,33],[78,38]],DK);
  px(108,33,1,3,DK);px(114,32,1,3,DK);px(131,27,1,1,'#8cf0f0');px(134,28,3,1,'rgba(200,240,255,.6)');px(137,29,2,1,'rgba(200,240,255,.35)');
  // the keep, capped with snow
  const K='#03050a',K2='#0c1826',SN='#e6f4fa';
  const tower=(x,y,w,roof)=>{px(x,y,w,100-y,K);px(x,y,1,100-y,K2);for(let i=0;i<w;i+=3){px(x+i,y-2,2,2,K);px(x+i,y-3,2,1,SN)}
    if(roof){for(let j=0;j<roof;j++){const ww=Math.max(1,Math.round(w*(1-j/roof))),rx=x+Math.floor((w-ww)/2);px(rx,y-2-j,ww,1,K);px(rx,y-2-j,Math.max(1,Math.ceil(ww*.4)),1,j>roof*.3?SN:'#a8c4d4')}}
    for(let i=1;i<w;i+=4)px(x+i,y+1,1,2+(i%3),'#9cc8dc')};
  tower(48,40,22,0);tower(34,50,12,9);tower(72,46,11,8);tower(22,60,9,0);tower(86,58,10,6);tower(55,28,8,10);
  px(18,66,84,34,K);for(let i=18;i<102;i+=4){px(i,64,2,2,K);px(i,63,2,1,SN)}
  for(let i=20;i<100;i+=5)px(i,67,1,2+(i%4),'#9cc8dc');
  for(const w of[[52,48],[62,52],[58,34],[38,58],[76,54],[90,66],[26,68],[56,60],[64,44]]){px(w[0],w[1],1,2,'#8cf0f0');px(w[0],w[1]-1,1,1,'#3cb8c8')}
  // the gate
  for(let y=0;y<14;y++){const w=y<5?Math.round(5*Math.sqrt(1-Math.pow((5-y)/5,2))):5;px(60-w,78+y,w*2,1,'#2c060a')}
  px(58,84,4,8,'#a0221f');px(59,86,2,6,'#ff8a66');
  const gl=g.createRadialGradient(60,88,1,60,88,18);gl.addColorStop(0,'rgba(240,80,50,.42)');gl.addColorStop(1,'rgba(240,80,50,0)');g.fillStyle=gl;g.fillRect(40,68,40,32);
  // snowfields, graves, a dead tree
  for(let x=0;x<W;x++){const h=7+Math.round(5*Math.sin(x*.045+1)+2*Math.sin(x*.21));px(x,H-h,1,h,'#b9d2e0');px(x,H-h,1,2,'#f4fbff');for(let y=H-h+4;y<H;y+=2)if((x+y)%4===0)px(x,y,1,1,'#86a6ba')}
  for(let y=90;y<100;y++){const w=Math.round((y-88)*.9);px(60-w,y,w*2,1,'rgba(160,34,31,.28)')}
  for(const gv of[[112,84],[124,86],[136,83],[10,86]]){px(gv[0],gv[1],4,7,'#0a121c');px(gv[0]+1,gv[1]-1,2,1,'#0a121c');px(gv[0],gv[1]-1,4,1,SN);px(gv[0]+1,gv[1]-2,2,1,SN)}
  px(146,60,2,32,'#0a121c');g.strokeStyle='#0a121c';g.lineWidth=1;
  for(const b of[[147,70,139,60],[147,66,155,56],[147,76,153,70],[139,60,136,61],[155,56,158,52],[142,64,141,57]]){g.beginPath();g.moveTo(b[0]+.5,b[1]+.5);g.lineTo(b[2]+.5,b[3]+.5);g.stroke()}
  px(139,59,3,1,SN);px(153,55,3,1,SN);px(150,69,3,1,SN);
  for(const b of[[84,18],[72,14]]){px(b[0],b[1],1,1,K);px(b[0]-2,b[1]-1,2,1,K);px(b[0]+1,b[1]-1,2,1,K)}
  return cache.keep=grain(cv);
};
})();
