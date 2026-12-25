(()=>{'use strict';
const $=id=>document.getElementById(id);
const G=10.72,KD=0.003,KS=0.0005,MPH=0.489;
const COURSES=/*M*/[{"id":"fox-creek","name":"Fox Creek","tee":"Gold tees","par":[4,4,3,4,5,4,4,3,5,4,3,5,4,3,4,4,4,4],"yds":[437,376,184,405,563,422,399,148,490,369,172,520,381,158,391,393,379,410],"hcp":[1,15,9,13,5,3,11,17,7,18,14,6,8,16,12,2,10,4],"yg":[433,370,171,395,542,421,388,147,489,367,170,509,379,160,390,398,370,404],"yw":[406,343,151,369,525,395,366,124,468,349,152,474,364,143,353,374,336,365],"yr":[355,310,124,305,432,342,330,98,402,308,113,421,260,127,308,321,300,322],"ct":"g","wa":"livonia","wn":"Livonia","grp":"Livonia"},{"id":"whispering-willows","name":"Whispering Willows","tee":"Middle tees","par":[5,4,4,4,3,4,3,4,4,4,4,4,4,4,3,5,3,4],"yds":[437,370,410,321,184,357,123,333,357,412,330,294,280,347,196,447,151,369],"hcp":[9,1,3,15,7,11,17,13,5,2,8,12,16,14,10,6,18,4],"yg":[481,361,442,351,196,384,135,350,385,448,356,316,307,377,211,482,164,396],"yw":[472,358,427,331,171,336,118,333,364,428,338,303,299,364,184,389,159,384],"yr":[452,355,382,282,133,319,99,220,320,435,298,240,278,316,143,373,137,329],"ct":"w","wa":"livonia","wn":"Livonia","grp":"Livonia"},{"id":"idyl-wyld","name":"Idyl Wyld","tee":"Middle tees","par":[4,4,3,4,4,3,5,4,4,4,4,4,3,4,4,5,3,4],"yds":[325,251,116,363,292,125,527,320,335,320,284,306,114,303,290,490,170,389],"hcp":[6,18,14,4,12,16,2,8,10,7,11,1,17,15,5,3,13,9],"yg":[359,277,121,398,231,69,442,350,367,356,314,322,125,334,321,394,167,432],"yw":[346,268,110,388,229,62,437,335,358,351,301,310,117,330,302,392,163,410],"yr":[328,260,100,335,227,56,432,321,349,325,207,264,108,327,266,389,159,281],"ct":"w","wa":"livonia","wn":"Livonia","grp":"Livonia"},{"id":"tullymore","name":"Tullymore","tee":"Blue tees","par":[5,4,4,3,3,4,3,5,4,4,4,3,5,4,3,5,4,5],"yds":[495,397,284,160,174,331,148,530,312,404,360,157,544,399,140,553,344,478],"hcp":[5,1,9,13,17,11,15,3,7,4,14,16,8,6,18,2,12,10],"yg":[535,405,313,205,182,337,186,539,337,414,364,183,553,404,164,560,375,491],"yw":[495,397,284,160,174,331,148,530,312,404,360,157,544,399,140,553,344,478],"yr":[400,328,206,85,106,241,104,451,190,309,265,120,462,292,90,456,217,346],"ct":"w","tn":{"g":"Black","w":"Blue","r":"Gold"},"tc":{"g":2776496},"wa":"stanwood","wn":"Stanwood","grp":"Stanwood \u00b7 Tullymore Golf Resort"},{"id":"st-ives","name":"St. Ives","tee":"Blue tees","par":[4,3,4,5,4,4,5,3,4,4,5,4,3,4,4,3,5,4],"yds":[404,153,399,510,312,324,476,143,315,346,487,368,179,402,346,134,534,415],"hcp":[3,13,5,1,11,17,7,15,9,14,12,8,16,2,10,18,6,4],"yg":[424,176,410,530,345,347,487,171,348,353,501,395,234,429,369,175,560,448],"yw":[404,153,399,510,312,324,476,143,315,346,487,368,179,402,346,134,534,415],"yr":[336,103,281,436,241,229,404,90,214,295,422,247,108,315,231,108,429,332],"ct":"w","tn":{"g":"Black","w":"Blue","r":"Gold"},"tc":{"g":2776496},"wa":"stanwood","wn":"Stanwood","grp":"Stanwood \u00b7 Tullymore Golf Resort"},{"id":"arcadia-bluffs","name":"Arcadia Bluffs","tee":"White tees","par":[5,3,5,4,5,3,4,4,3,4,5,4,3,4,5,4,3,4],"yds":[459,160,502,367,557,161,425,352,162,399,563,378,160,310,460,441,158,375],"hcp":[15,17,7,13,3,9,1,5,11,2,12,10,8,14,18,4,16,6],"yg":[498,182,524,410,578,190,434,389,196,424,594,430,190,340,470,459,170,435],"yw":[459,160,502,367,557,161,425,352,162,399,563,378,160,310,460,441,158,375],"yr":[355,124,372,279,439,80,350,295,134,359,465,293,98,245,358,342,129,307],"ct":"w","tn":{"g":"Blue","w":"White","r":"Red"},"tc":{"g":2776496},"wa":"arcadia","wn":"Arcadia","grp":"Arcadia \u00b7 Lake Michigan"},{"id":"arcadia-south","name":"Arcadia Bluffs South","tee":"White tees","par":[4,4,5,4,3,5,4,3,4,4,5,3,4,5,4,3,4,4],"yds":[370,295,539,420,180,474,329,128,398,381,530,150,385,491,314,215,353,428],"hcp":[9,15,7,1,3,13,11,17,5,10,12,14,2,16,18,4,8,6],"yg":[403,329,571,461,190,505,369,148,430,411,564,175,414,526,350,238,384,464],"yw":[370,295,539,420,180,474,329,128,398,381,530,150,385,491,314,215,353,428],"yr":[305,227,474,368,137,406,264,95,339,318,460,107,325,430,240,124,289,353],"ct":"w","tn":{"g":"Blue","w":"White","r":"Red"},"tc":{"g":2776496},"wa":"arcadia","wn":"Arcadia","grp":"Arcadia \u00b7 Lake Michigan"},{"id":"the-dream","name":"The Dream","tee":"White tees","par":[5,4,4,4,3,4,4,3,5,4,5,3,4,4,4,5,3,4],"yds":[410,343,354,388,152,365,316,165,476,304,470,155,361,304,343,371,165,358],"hcp":[5,10,11,3,15,9,12,17,1,14,2,18,8,13,6,4,16,7],"yg":[480,373,415,421,173,386,341,188,525,329,498,158,371,357,371,440,180,390],"yw":[410,343,354,388,152,365,316,165,476,304,470,155,361,304,343,371,165,358],"yr":[358,274,280,320,114,272,261,134,433,237,391,135,274,249,225,304,123,296],"ct":"w","tn":{"g":"Blue","w":"White","r":"Red"},"tc":{"g":2776496},"wa":"west-branch","wn":"West Branch","grp":"West Branch \u00b7 Dudes Only"},{"id":"the-nightmare","name":"The Nightmare","tee":"White tees","par":[4,3,4,4,3,5,4,5,4,4,5,3,4,3,4,4,4,5],"yds":[294,168,369,379,160,497,293,551,390,266,414,134,363,176,362,312,333,506],"hcp":[14,16,4,7,17,3,12,1,6,15,8,18,9,11,5,10,13,2],"yg":[327,198,422,419,175,524,312,572,405,286,442,147,397,196,378,329,359,530],"yw":[294,168,369,379,160,497,293,551,390,266,414,134,363,176,362,312,333,506],"yr":[206,100,210,291,112,422,230,497,336,201,377,90,287,112,269,252,287,448],"ct":"w","tn":{"g":"Blue","w":"White","r":"Red"},"tc":{"g":2776496},"wa":"west-branch","wn":"West Branch","grp":"West Branch \u00b7 Dudes Only"}]/*M*/;
let COURSE=COURSES[0];const GEO={};
const CLUBS=[['Driver',250,12,.0022],['3 Wood',228,13.5,.0023],['5 Wood',212,15,.0024],['4 Iron',197,16,.0025],['5 Iron',185,18,.0026],['6 Iron',173,20,.0027],['7 Iron',160,22,.0028],['8 Iron',148,25,.0029],['9 Iron',135,28,.003],['Pitching wedge',120,32,.0031],['Gap wedge',104,36,.0032],['Sand wedge',88,40,.0033],['Lob wedge',70,45,.0034],['Putter',0,0,0]]
 .map(a=>({n:a[0],c:a[1],la:a[2],kl:a[3],putt:a[0]==='Putter'}));
const PUTTER=CLUBS.length-1;
const SURF={green:{n:'Green',mu:.058,e:.26,keep:.5,lie:1,disp:1},fringe:{n:'Fringe',mu:.13,e:.3,keep:.55,lie:1,disp:1},fairway:{n:'Fairway',mu:.17,e:.34,keep:.6,lie:1,disp:1},tee:{n:'Tee',mu:.17,e:.34,keep:.6,lie:1,disp:1},rough:{n:'Rough',mu:.5,e:.16,keep:.35,lie:.86,disp:2},bunker:{n:'Bunker',mu:1.1,e:.03,keep:.1,lie:.76,disp:1.8},water:{n:'Water',mu:1,e:0,keep:0,lie:1,disp:1}};
const COLORS=['#f2c230','#d8412f','#4aa3df','#8bd16a','#e889c8','#f08a3c','#b79cf0','#59d1c2'];

/* ---------- helpers ---------- */
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash2(ix,iz,s){let h=Math.imul(ix,374761393)^Math.imul(iz,668265263)^Math.imul(s+1,1442695041);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
function vnoise(x,z,s){const ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);const a=hash2(ix,iz,s),b=hash2(ix+1,iz,s),c=hash2(ix,iz+1,s),d=hash2(ix+1,iz+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
function mkPoly(pts){const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,cum,len:cum[cum.length-1]};}
function polyAt(P,s){s=clamp(s,0,P.len);let i=1;while(i<P.pts.length-1&&P.cum[i]<s)i++;const a=P.pts[i-1],b=P.pts[i],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,t=(s-P.cum[i-1])/l;return{x:a[0]+dx*t,z:a[1]+dz*t,dx:dx/l,dz:dz/l};}
let _ps=0;
function polyDist(P,x,z){let best=1e9;for(let i=1;i<P.pts.length;i++){const a=P.pts[i-1],b=P.pts[i],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1;let t=((x-a[0])*dx+(z-a[1])*dz)/l2;t=t<0?0:t>1?1:t;const d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<best){best=d;_ps=P.cum[i-1]+Math.sqrt(l2)*t;}}return best;}
function subPoly(P,s0,s1){const a=polyAt(P,s0),b=polyAt(P,s1),o=[[a.x,a.z]];for(let i=1;i<P.pts.length-1;i++)if(P.cum[i]>s0&&P.cum[i]<s1)o.push(P.pts[i]);o.push([b.x,b.z]);return mkPoly(o);}
function ell(e,x,z){const dx=x-e.x,dz=z-e.z,c=Math.cos(e.rot),s=Math.sin(e.rot);return Math.hypot((dx*c+dz*s)/e.rx,(-dx*s+dz*c)/e.rz);}

/* ---------- hole model: real map geometry and elevation ---------- */
function prep(f){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<f.length;i+=2){a=Math.min(a,f[i]);c=Math.max(c,f[i]);b=Math.min(b,f[i+1]);d=Math.max(d,f[i+1]);}return{p:f,x0:a,z0:b,x1:c,z1:d};}
function pip(P,x,z){if(x<P.x0||x>P.x1||z<P.z0||z>P.z1)return false;const p=P.p;let inn=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])inn=!inn;return inn;}
function edgeD(P,x,z){const p=P.p;let b=1e9;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const dx=p[i]-p[j],dz=p[i+1]-p[j+1],l2=dx*dx+dz*dz||1;let t=((x-p[j])*dx+(z-p[j+1])*dz)/l2;t=t<0?0:t>1?1:t;const d=Math.hypot(x-p[j]-dx*t,z-p[j+1]-dz*t);if(d<b)b=d;}return b;}
async function loadGeo(id){
 if(GEO[id])return GEO[id];const r=await fetch('courses/'+id+'.json');if(!r.ok)throw new Error('course');const g=await r.json();
 for(const k of ['green','fairway','bunker','tee','water','bld','park','pitch'])g[k]=g[k].map(prep);g.house.forEach(h=>h.P=prep(h.p));g.cp=prep(g.poly);
 if(g.img)g.aerial=await new Promise(res=>{const im=new Image();im.onload=()=>res({im,m:g.img});im.onerror=()=>res(null);im.src='assets/aerial_'+id+'.jpg';});
 const bin=atob(g.grid.d),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);g.grid.h=new Int16Array(u.buffer);
 return GEO[id]=g;
}
const cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
function gridH(G,x,z){
 const fx=(x-G.x0)/G.s,fz=(z-G.z0)/G.s,ix=Math.floor(fx),iz=Math.floor(fz),tx=fx-ix,tz=fz-iz,h=G.h,nx=G.nx,nz=G.nz,x0=clamp(ix-1,0,nx-1),x1=clamp(ix,0,nx-1),x2=clamp(ix+1,0,nx-1),x3=clamp(ix+2,0,nx-1);
 const row=j=>{j=clamp(j,0,nz-1)*nx;return cr(h[j+x0],h[j+x1],h[j+x2],h[j+x3],tx);};
 return cr(row(iz-1),row(iz),row(iz+1),row(iz+2),tz)/100;
}
const TEES={g:['Gold',0xd4a514],w:['White',0xf2f2ee],r:['Red',0xc8322a]};
function teeName(c,t){return (c&&c.tn&&c.tn[t])||TEES[t][0];}
function yardFor(c,t,i){return t===c.ct?c.yds[i]:c['y'+t][i];}
function buildHole(idx){
 const geo=GEO[COURSE.id],hd=geo.holes[idx],C=mkPoly(hd.c);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of hd.c){a=Math.min(a,p[0]);c=Math.max(c,p[0]);b=Math.min(b,p[1]);d=Math.max(d,p[1]);}
 a=Math.min(a,hd.cup[0]);c=Math.max(c,hd.cup[0]);b=Math.min(b,hd.cup[1]);d=Math.max(d,hd.cup[1]);
 const bb={minX:a-95,maxX:c+95,minZ:b-95,maxZ:d+95},hit=P=>P.x1>bb.minX&&P.x0<bb.maxX&&P.z1>bb.minZ&&P.z0<bb.maxZ,F={};
 for(const k of ['green','fairway','bunker','tee','water','bld','park','pitch'])F[k]=geo[k].filter(hit);
 const H=(x,z)=>{let h=gridH(geo.grid,x,z);for(const B of geo.bunker)if(pip(B,x,z)){h-=Math.min(.4,edgeD(B,x,z)*.2);break;}return h;};
 const surf=(x,z)=>{for(const P of geo.water)if(pip(P,x,z))return'water';for(const P of geo.bunker)if(pip(P,x,z))return'bunker';for(const P of geo.green)if(pip(P,x,z))return'green';for(const P of geo.green)if(x>P.x0-4&&x<P.x1+4&&z>P.z0-4&&z<P.z1+4&&edgeD(P,x,z)<3.5)return'fringe';for(const P of geo.tee)if(pip(P,x,z))return'tee';for(const P of geo.fairway)if(pip(P,x,z))return'fairway';return'rough';};
 const inb=(x,z)=>x>bb.minX&&x<bb.maxX&&z>bb.minZ&&z<bb.maxZ,anyIn=(f,o)=>{for(let k=o;k<f.length;k+=2)if(inb(f[k],f[k+1]))return true;return false;};
 const houses=geo.house.filter(h=>hit(h.P)),marks=store.landmarks.filter(m=>m.course===COURSE.id&&inb(m.x,m.z));
 const tk=store.tee||'g',tp=(hd.tees&&hd.tees[tk])||hd.c[0],tee={x:tp[0],z:tp[1]};
 let trees=geo.trees.filter(t=>!houses.some(h=>pip(h.P,t[0],t[1]))).map(t=>({x:t[0],z:t[1],r:t[2],h:t[3],t:t[4],c:hash2(Math.round(t[0]),Math.round(t[1]),7),far:!inb(t[0],t[1])}));
 trees=trees.filter(t=>t.far||!((polyDist(C,t.x,t.z)<9&&_ps<95)||Math.hypot(t.x-tee.x,t.z-tee.z)<9||(Math.abs((t.x-tee.x)*(hd.c[1][1]-tee.z)-(t.z-tee.z)*(hd.c[1][0]-tee.x))/Math.hypot(hd.c[1][0]-tee.x,hd.c[1][1]-tee.z)<(Math.hypot(t.x-tee.x,t.z-tee.z)<95?8:7)&&(t.x-tee.x)*(hd.c[1][0]-tee.x)+(t.z-tee.z)*(hd.c[1][1]-tee.z)>0&&Math.hypot(t.x-tee.x,t.z-tee.z)<135)));
 for(const m of marks)if(m.type==='clear')trees=trees.filter(t=>Math.hypot(t.x-m.x,t.z-m.z)>14);
 for(const m of marks){const mk=(x,z,t,k)=>trees.push({x,z,r:4,h:17+hash2(Math.round(x*3),Math.round(z*3),k)*6,t,c:hash2(Math.round(x*5),Math.round(z*5),k+3),near:1});if(m.type==='oak')mk(m.x,m.z,1,1);else if(m.type==='pine')mk(m.x,m.z,0,2);else if(m.type==='grove')for(let k=0;k<6;k++){const a=k*1.05+hash2(k,Math.round(m.x),5),r=k?5+hash2(k,Math.round(m.z),6)*6:0;mk(m.x+Math.cos(a)*r,m.z+Math.sin(a)*r,1,k+4);}}
 return{idx,par:COURSE.par[idx],L:yardFor(COURSE,tk,idx),tk,tees:hd.tees,C,F,green:geo.green[hd.g],H,surf,cup:{x:hd.cup[0],z:hd.cup[1]},tee,bb,trees,paths:geo.path,houses,marks,inb,cp:geo.cp,aerial:geo.aerial,
  roads:geo.road.filter(r=>anyIn(r,2)),wires:geo.wire.filter(w=>anyIn(w,0)),poles:geo.pole.filter(q=>inb(q[0],q[1])),towers:geo.tower.filter(q=>inb(q[0],q[1])),benches:geo.bench.filter(q=>inb(q[0],q[1]))};
}
function paintHole(h){
 const W=h.bb.maxX-h.bb.minX,D=h.bb.maxZ-h.bb.minZ,s=Math.min(5,(h.maxPx||3072)/Math.max(W,D));
 const cv=document.createElement('canvas');cv.width=Math.round(W*s);cv.height=Math.round(D*s);const c=cv.getContext('2d');
 const X=x=>(x-h.bb.minX)*s,Z=z=>(z-h.bb.minZ)*s;
 const stripes=(a,b,p)=>{const t=document.createElement('canvas');t.width=t.height=Math.max(4,Math.round(p*s));const k=t.getContext('2d');k.fillStyle=a;k.fillRect(0,0,t.width,t.height);k.fillStyle=b;k.fillRect(0,0,t.width/2,t.height);return c.createPattern(t,'repeat');};
 const poly=P=>{c.beginPath();const p=P.p;for(let i=0;i<p.length;i+=2)i?c.lineTo(X(p[i]),Z(p[i+1])):c.moveTo(X(p[i]),Z(p[i+1]));c.closePath();};
 c.fillStyle='#45642c';c.fillRect(0,0,cv.width,cv.height);
 const A=h.aerial,al=v=>{c.globalAlpha=A?v:1;};if(A){const g=A.m,kx=A.im.width/(g.x1-g.x0),kz=A.im.height/(g.z1-g.z0);c.imageSmoothingQuality='high';c.drawImage(A.im,(h.bb.minX-g.x0)*kx,(h.bb.minZ-g.z0)*kz,W*kx,D*kz,0,0,cv.width,cv.height);}
 for(let i=0;i<(A?0:520);i++){const x=Math.random()*cv.width,y=Math.random()*cv.height,r=(6+Math.random()*24)*s;const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,['rgba(96,118,52,.30)','rgba(52,84,36,.32)','rgba(120,122,62,.16)'][i%3]);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r);}
 if(!A)for(const t of h.trees){const x=X(t.x)+t.r*s*.5,y=Z(t.z)+t.r*s*.4,r=t.r*s*2;const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(20,34,16,.30)');gr.addColorStop(1,'rgba(20,34,16,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r);}
 c.lineCap=c.lineJoin='round';
 if(!A){for(const P of h.F.pitch){poly(P);c.fillStyle='#6b8a44';c.fill();c.lineWidth=.6*s;c.strokeStyle='#d8d8c8';c.stroke();}
 for(const P of h.F.park){poly(P);c.fillStyle='#55585a';c.fill();}
 for(const r of h.roads){c.strokeStyle=r[1]?'#9d978a':r[0]<=2.6?'#a9a59b':'#56595b';c.lineWidth=r[0]*s;c.beginPath();for(let i=2;i<r.length;i+=2)i>2?c.lineTo(X(r[i]),Z(r[i+1])):c.moveTo(X(r[i]),Z(r[i+1]));c.stroke();if(r[0]>=8){c.strokeStyle='rgba(230,200,90,.7)';c.lineWidth=.25*s;c.stroke();}}
 for(const hs of h.houses){poly(hs.P);c.lineWidth=2*s;c.strokeStyle='rgba(30,34,24,.45)';c.stroke();c.fillStyle='#3a3a36';c.fill();}}
 al(.4);c.strokeStyle='#9d978a';c.lineWidth=2.4*s;for(const p of h.paths){c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(X(p[i]),Z(p[i+1])):c.moveTo(X(p[i]),Z(p[i+1]));c.stroke();}
 al(.45);const fs=stripes('#5f8c3b','#587f36',11);for(const P of h.F.fairway){poly(P);c.lineWidth=4*s;c.strokeStyle='#52762f';if(!A)c.stroke();c.fillStyle=fs;c.fill();}
 for(const P of h.F.tee){poly(P);c.fillStyle='#5f8f3d';c.fill();}
 al(.62);const gs=stripes('#6fa449','#699d45',4);for(const P of h.F.green){poly(P);c.lineWidth=7*s;c.strokeStyle='#5f8f3d';if(!A)c.stroke();c.fillStyle=gs;c.fill();}
 al(.8);for(const P of h.F.bunker){poly(P);c.lineWidth=1.8*s;c.strokeStyle='#4e6e30';c.stroke();c.fillStyle='#cfc199';c.fill();c.save();c.clip();c.lineWidth=5*s;c.strokeStyle='rgba(150,136,98,.55)';c.stroke();c.restore();}
 al(.7);for(const P of h.F.water){poly(P);c.lineWidth=4*s;c.strokeStyle='#3c5a2a';if(!A)c.stroke();c.globalAlpha=A?.9:1;c.fillStyle='#1c6bc2';c.fill();}
 al(1);if(!A)for(const P of h.F.bld){poly(P);c.fillStyle='#8d8a84';c.fill();}
 const n=document.createElement('canvas');n.width=n.height=128;const nc=n.getContext('2d'),im=nc.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}nc.putImageData(im,0,0);
 c.globalAlpha=.12;c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(n,'repeat');c.fillRect(0,0,cv.width,cv.height);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 h.tex=cv;h.ppy=s;
}

/* ---------- flight model ---------- */
function acc(vx,vy,vz,wx,wz,kl,side,o){const rx=vx-wx,rz=vz-wz,sp=Math.hypot(rx,vy,rz)||1e-6,hs=Math.hypot(rx,rz)||1e-6,hx=rx/hs,hz=rz/hs;
 o.x=-KD*sp*rx-kl*sp*hx*vy+side*KS*sp*hs*-hz;o.y=-G-KD*sp*vy+kl*sp*hs;o.z=-KD*sp*rz-kl*sp*hz*vy+side*KS*sp*hs*hx;}
const _a={x:0,y:0,z:0};
// Wind strength in flight. At 2 a 15 mph wind costs a driver about 28 yd into it and moves it about 30 yd across, in line with the usual rules of thumb.
const WINDK=1.75;
// Wind is lighter near the ground and stronger up high, so low chips and punches are barely touched and high shots get the most.
function windAt(h){return WINDK*clamp(Math.pow(Math.max(.2,h)/11,.3),.3,1.3);}
function flatCarry(speed,la,kl){const r=la*Math.PI/180;let x=0,y=0,vx=Math.cos(r)*speed,vy=Math.sin(r)*speed,dt=1/100;for(let i=0;i<2000;i++){acc(0,vy,vx,0,0,kl,0,_a);vx+=_a.z*dt;vy+=_a.y*dt;x+=vx*dt;y+=vy*dt;if(y<0)break;}return x;}
function speedFor(carry,la,kl){let lo=2,hi=140;for(let i=0;i<22;i++){const m=(lo+hi)/2;if(flatCarry(m,la,kl)<carry)lo=m;else hi=m;}return(lo+hi)/2;}

/* ---------- store ---------- */
const LS='livonia-golf.v1';
let store={golfers:[],rounds:[],cur:null,active:null,len:'18',course:'fox-creek',landmarks:[]};
try{const s=JSON.parse(localStorage.getItem(LS));if(s&&Array.isArray(s.golfers))store=Object.assign(store,s);}catch(e){}
COURSE=COURSES.find(c=>c.id===store.course)||COURSES[0];store.course=COURSE.id;if(store.cur&&!store.cur.course)store.cur.course='fox-creek';
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(store));}catch(e){}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let db=null,syncMsg='Scores are kept on this phone.';
// Public leaderboard for the public site (Supabase). The key below is the public "anon" key: it can only read the board and call the two posting functions.
const SB=window.claude?null:{u:'https://wbyfzfrigxnjmavuoddn.supabase.co',k:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndieWZ6ZnJpZ3huam1hdnVvZGRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2Mzc4NTQsImV4cCI6MjExMzIxMzg1NH0.XVlSg16mel17KPd9BP3ZWj5299zwt2c0SCN4ooOXsi4'};const PUB={};
async function sbf(path,body){const r=await fetch(SB.u+path,{method:body?'POST':'GET',headers:{apikey:SB.k,Authorization:'Bearer '+SB.k,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>null);if(!r.ok)throw new Error((j&&j.message)||'net');return j;}
async function pubPull(force){if(!SB||!COURSE)return;const id=COURSE.id,c=PUB[id];if(c&&(c.busy||(!force&&Date.now()-c.t<60e3)))return;PUB[id]={t:Date.now(),rows:c?c.rows:null,live:c?c.live:null,rec:c?c.rec:null,busy:true};try{const rows=await sbf('/rest/v1/rounds?course=eq.'+encodeURIComponent(id)+'&select=id,name,label,tee,diff,total,to_par,lvl,created_at&order=to_par.asc,created_at.asc&limit=300');let live=[];try{live=await sbf('/rest/v1/live?updated_at=gt.'+new Date(Date.now()-45*60e3).toISOString()+'&select=name,course,label,tee,diff,thru,holes,total,to_par,updated_at&order=updated_at.desc&limit=50');}catch(e){}let rec=[];try{rec=await sbf('/rest/v1/rounds?select=name,course,label,total,to_par,created_at&order=created_at.desc&limit=8');}catch(e){}PUB[id]={t:Date.now(),rows:Array.isArray(rows)?rows:[],live:Array.isArray(live)?live:[],rec:Array.isArray(rec)?rec:[]};}catch(e){PUB[id]={t:Date.now(),rows:c?c.rows:null,live:c?c.live:null,rec:c?c.rec:null,err:true};}renderHome();}
async function pubPost(rd){if(!SB)return;const g=store.golfers.find(x=>x.id===rd.golferId);if(!g)return;rd.pub=0;try{await pubReg(g);await sbf('/rest/v1/rpc/post_round',{p_player:g.pid,p_token:g.tok,p_course:rd.course,p_label:String(rd.label).replace(/^H/,''),p_tee:rd.tee||'g',p_diff:rd.diff||'std',p_rules:2,p_scores:rd.scores,p_to_par:rd.toPar});rd.pub=1;delete g.pubErr;pubProg(g,true);}catch(e){const m=String(e&&e.message);g.pubErr=/name_taken/.test(m)?'taken':/bad_name/.test(m)?'name':'net';if(g.pubErr!=='net')rd.pub=2;}save();pubPull(true);}
async function pubReg(g){if(!g.tok)g.tok=Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('');if(!g.pid){g.pid=await sbf('/rest/v1/rpc/register_player',{p_name:g.name,p_token:g.tok});save();}}
// Scores in progress: posted after every hole so the board can show "thru 5".
async function pubLive(clear){if(!SB)return;const cur=store.cur,g=cur&&store.golfers.find(x=>x.id===cur.golferId);if(!g||(clear&&!g.pid)||!COURSE||cur.course!==COURSE.id)return;try{await pubReg(g);const n=clear?0:cur.scores.length,tot=cur.scores.reduce((a,b)=>a+b,0);let par=0;for(let i=0;i<n;i++)par+=COURSE.par[cur.holes[0]+i];await sbf('/rest/v1/rpc/post_live',{p_player:g.pid,p_token:g.tok,p_course:cur.course,p_label:String(cur.label).replace(/^H/,''),p_tee:store.tee||'g',p_diff:DF(),p_thru:n,p_holes:cur.holes[1]-cur.holes[0],p_total:tot,p_to_par:tot-par});delete g.pubErr;}catch(e){const m=String(e&&e.message);if(/name_taken/.test(m))g.pubErr='taken';else if(/bad_name/.test(m))g.pubErr='name';}}
// Tee times and the waiting room (public site only).
let TT={t:0,rows:null},room=null,ttMsg='';const DNM={easy:'College',std:'Developmental',tour:'Tour'};
const meG=()=>store.golfers.find(g=>g.id===store.active),ttLink=id=>location.origin+location.pathname+'?tt='+id,ttWhen=d=>new Date(d).toLocaleString(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
async function ttPull(force){if(!SB||TT.busy||(!force&&Date.now()-TT.t<30e3))return;TT.busy=true;try{const rows=await sbf('/rest/v1/tee_times?at=gt.'+new Date(Date.now()-3*3600e3).toISOString()+'&select=id,host,course,tee,diff,label,at,started_at,tee_players(player_id,name,joined_at)&order=at.asc&limit=40');TT={t:Date.now(),rows:Array.isArray(rows)?rows:[]};}catch(e){TT={t:Date.now(),rows:TT.rows,err:true};}renderTee();if(room)roomUI();}
async function ttCall(fn,extra){const g=meG();if(!g)throw new Error('no_golfer');await pubReg(g);return sbf('/rest/v1/rpc/'+fn,Object.assign({p_player:g.pid,p_token:g.tok},extra));}
const TTE={name_taken:'That golfer name is already used by someone else. Add a golfer with a different name.',bad_name:'Golfer names can use up to 20 letters, numbers and spaces.',full:'That tee time is full.',no_golfer:'Add a golfer first.',bad_time:'Pick a time from now up to 90 days out.',too_many:'That’s a lot of tee times for one day. Try again tomorrow.',no_tee_time:'That tee time is gone.',not_host:'Only the golfer who booked it can do that.'};
function ttErr(e){const m=String(e&&e.message);for(const k in TTE)if(m.includes(k))return TTE[k];return 'Couldn’t reach the tee sheet. Try again.';}
async function ttDo(fn,extra,okMsg){ttMsg='Working…';renderTee();try{const r=await ttCall(fn,extra);ttMsg=okMsg||'';await ttPull(true);return r;}catch(e){ttMsg=ttErr(e);renderTee();return null;}}
function ttDesc(t){const c=COURSES.find(x=>x.id===t.course);return (c?c.name:t.course)+' · '+(t.label==='18'?'18 holes':lblOf(t.label))+' · '+teeName(c,t.tee)+' tees · '+(DNM[t.diff]||'');}
function ttShare(t){const url=ttLink(t.id),text='Tee time: '+ttWhen(t.at)+' at '+ttDesc(t).split(' · ')[0]+' on Livonia Golf. Join here:';if(navigator.share)navigator.share({title:'Livonia Golf tee time',text,url}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(text+' '+url).then(()=>{ttMsg='Invite link copied.';renderTee();},()=>{ttMsg=url;renderTee();});else{ttMsg=url;renderTee();}}
function ttCal(t){const z=d=>new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Livonia Golf//EN','BEGIN:VEVENT','UID:'+t.id+'@livonia-golf','DTSTAMP:'+z(Date.now()),'DTSTART:'+z(t.at),'DTEND:'+z(+new Date(t.at)+90*60e3),'SUMMARY:Livonia Golf tee time','DESCRIPTION:'+ttDesc(t).replace(/,/g,'\\,')+'\\n'+ttLink(t.id),'URL:'+ttLink(t.id),'END:VEVENT','END:VCALENDAR'].join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='tee-time.ics';document.body.append(a);a.click();a.remove();}
function renderTee(){const sec=$('teeSec');if(!sec)return;if(!SB){sec.hidden=true;return;}sec.hidden=false;const box=$('teeList'),g=meG(),want=new URLSearchParams(location.search).get('tt'),rows=TT.rows||[];box.textContent='';
 if(!rows.length)box.append(elx('p','empty',TT.rows?'No tee times booked yet. Pick a date and time below to start one.':TT.err?'The tee sheet isn’t reachable right now.':'Loading the tee sheet…'));
 const mk=(txt,cls,fn)=>{const b=elx('button','btn'+(cls?' '+cls:''),txt);b.type='button';b.onclick=fn;return b;};
 for(const t of rows){const ps=(t.tee_players||[]).slice().sort((a,b)=>a.joined_at<b.joined_at?-1:1),inIt=!!(g&&g.pid&&ps.some(p=>p.player_id===g.pid)),host=!!(g&&g.pid&&g.pid===t.host),d=elx('div','tt'+(inIt?' mine':'')+(want===t.id?' want':'')),acts=elx('div','acts');
  d.append(elx('h3','',ttWhen(t.at)),elx('p','',ttDesc(t)),elx('p','names',ps.map(p=>p.name).join(', ')+' · '+ps.length+' of 4'));
  if(inIt){acts.append(mk('Waiting room','go',()=>openRoom(t.id)),mk('Invite','',()=>ttShare(t)),mk('Calendar','',()=>ttCal(t)),mk(host?'Cancel':'Leave','',()=>{if(confirm(host?'Cancel this tee time for everyone?':'Leave this tee time?'))ttDo('leave_tee_time',{p_tee:t.id},host?'Tee time cancelled.':'You left the tee time.');}));}
  else if(ps.length<4)acts.append(mk(g?'Join as '+g.name:'Join','go',()=>ttDo('join_tee_time',{p_tee:t.id},'You’re in. Open the waiting room when it’s time.')));
  d.append(acts);box.append(d);if(want===t.id&&!renderTee.seen){renderTee.seen=1;setTimeout(()=>d.scrollIntoView({block:'center'}),300);}}
 const at=$('teeAt');if(!at.value){const n=new Date(Date.now()+3600e3);n.setMinutes(Math.ceil(n.getMinutes()/10)*10,0,0);at.value=new Date(+n-n.getTimezoneOffset()*60e3).toISOString().slice(0,16);}
 $('teeNote').textContent=ttMsg||(g?'Books '+COURSE.name+', '+(['18','F9','B9'].includes(store.len)?(store.len==='18'?'18 holes':lblOf(store.len)):'18 holes')+', '+teeName(COURSE,store.tee||'g')+' tees, '+DNM[DF()]+' for '+g.name+'. Up to four golfers. Change the course, tees or swing above first.':'Add a golfer above to book or join a tee time.');}
// A small client for Supabase Realtime: who is in the room, and messages between phones.
function rtJoin(topic,key,meta,on){const ws=new WebSocket(SB.u.replace('https','wss')+'/realtime/v1/websocket?apikey='+SB.k+'&vsn=1.0.0'),T='realtime:'+topic;let ref=0,hb=0;const send=(event,payload)=>{if(ws.readyState===1)ws.send(JSON.stringify({topic:T,event,payload,ref:String(++ref),join_ref:'1'}));};
 ws.onopen=()=>{send('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key},postgres_changes:[],private:false},access_token:SB.k});hb=setInterval(()=>{if(ws.readyState===1)ws.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:String(++ref)}));},25e3);};
 ws.onmessage=m=>{let d;try{d=JSON.parse(m.data);}catch(e){return;}if(d.topic!==T)return;if(d.event==='phx_reply'&&d.ref==='1'){if(d.payload&&d.payload.status==='ok'){send('presence',{type:'presence',event:'track',payload:meta});on('joined');}else on('closed');}else if(d.event==='presence_state')on('state',d.payload);else if(d.event==='presence_diff')on('diff',d.payload);else if(d.event==='broadcast')on('msg',d.payload);};
 ws.onclose=()=>{clearInterval(hb);on('closed');};ws.onerror=()=>{};
 return{say:(event,payload)=>send('broadcast',{type:'broadcast',event,payload:payload||{}}),track:m2=>send('presence',{type:'presence',event:'track',payload:m2}),close:()=>{clearInterval(hb);ws.onclose=null;try{ws.close();}catch(e){}}};}
function roomConn(id,g,meta){return rtJoin('tee-'+id,g.pid,meta(),(ev,p)=>{const G=gp&&gp.id===id?gp:room&&room.id===id?room:null;if(!G)return;const put=o=>{for(const k in o){const ms=o[k]&&o[k].metas;if(ms&&ms.length)G.here[k]=ms[ms.length-1];}};
  if(ev==='joined'){G.status='';if(G===gp)gpHello();}else if(ev==='closed'){if(G===gp){G.down=true;setTimeout(()=>{if(gp===G&&G.down)gpReconnect();},2500);}else G.status='Lost the connection. Close and reopen the waiting room.';}else if(ev==='state'){const keep={};if(G===gp)for(const b of gp.bots||[])keep[b.pid]=G.here[b.pid]||{};G.here=keep;put(p);}else if(ev==='diff'){for(const k in (p.leaves||{}))if(!(p.joins&&p.joins[k]))delete G.here[k];put(p.joins||{});}else if(ev==='msg'){if(G===gp)gpMsg(p.event,p.payload||{});else if(p.event==='start'){startTee(id);return;}}if(G===room)roomUI();});}
function openRoom(id){const g=meG();if(!g||!g.pid)return;closeRoom();room={id,here:{},ready:false,status:'Connecting…'};const meta=()=>({name:g.name,ready:room?room.ready:true,v:BUILD});
 room.rt=roomConn(id,g,meta);room.meta=meta;$('room').classList.add('show');roomUI();ttPull(true);room.iv=setInterval(()=>ttPull(true),20e3);}
function closeRoom(keep){if(!room)return;clearInterval(room.iv);if(room.rt&&!keep)room.rt.close();room=null;$('room').classList.remove('show');}
function roomUI(){if(!room)return;const t=(TT.rows||[]).find(x=>x.id===room.id),p=$('roomPaper'),g=meG();p.textContent='';const mk=(txt,cls,fn)=>{const b=elx('button',cls,txt);b.type='button';b.onclick=fn;return b;};
 if(!t){p.append(elx('h2','','Waiting room'),elx('p','',TT.rows?'This tee time was cancelled.':'Loading…'),mk('Close','btn alt',closeRoom));return;}
 const ps=(t.tee_players||[]).slice().sort((a,b)=>a.joined_at<b.joined_at?-1:1),host=g&&g.pid===t.host;
 p.append(elx('h2','','Waiting room'),elx('p','',ttWhen(t.at)+' · '+ttDesc(t)));
 for(let k=0;k<(room.bots||0);k++){const row=elx('div','who');row.append(elx('b','',BOTN[k]),elx('span','rdy','Practice partner · this phone only'));p._bots=p._bots||[];p._bots.push(row);}
 for(const q of ps){const h=room.here[q.player_id],row=elx('div','who'),b=elx('b','',q.name+(q.player_id===t.host?' (host)':''));row.append(b,elx('span',h&&h.ready&&(h.v||0)>=BUILD?'rdy':'',h?((h.v||0)<BUILD?'Needs to reload the page':h.ready?'Ready':'Here'):'Not here yet'));p.append(row);}
 if(p._bots){for(const r2 of p._bots)p.append(r2);p._bots=null;}
 if(room.status)p.append(elx('p','',room.status));
 if(t.started_at&&Date.now()-new Date(t.started_at)<4*3600e3&&!host){p.append(elx('p','','The round has started.'),mk('Tee off','btn',()=>startTee(t.id)));}
 else{p.append(mk(room.ready?'I’m not ready':'I’m ready','btn',()=>{room.ready=!room.ready;room.rt.track(room.meta());room.here[g.pid]=room.meta();roomUI();}));{const old=ps.filter(q=>room.here[q.player_id]&&(room.here[q.player_id].v||0)<BUILD).map(q=>q.name);if(old.length)p.append(elx('p','',old.join(', ')+' '+(old.length>1?'are':'is')+' on an older version. Ask them to reload the page before you start, or you won’t see each other.'));}
  if(host&&ps.length+(room.bots||0)<4)p.append(mk('Add a practice partner (bot)','btn alt',()=>{room.bots=(room.bots||0)+1;roomUI();}));
  if(host)p.append(mk('Start the round for everyone','btn',async()=>{try{await ttCall('start_tee_time',{p_tee:t.id});}catch(e){room.status=ttErr(e);roomUI();return;}room.rt.say('start',{});startTee(t.id);}));
  else p.append(elx('p','','The host starts the round. Your phone will tee off with everyone else.'));}
 p.append(mk('Invite','btn alt',()=>ttShare(t)),mk('Leave the waiting room','btn alt',closeRoom));}
// Everyone tees off on the same course, tees and swing setting. Each golfer plays their own ball for now.
function startTee(id){const t=(TT.rows||[]).find(x=>x.id===id),g=meG();if(!t||!g){closeRoom();return;}const c=COURSES.find(x=>x.id===t.course);if(!c){closeRoom();return;}
 const ps=(t.tee_players||[]).slice().sort((a,b)=>a.joined_at<b.joined_at?-1:1);gpEnd();gp={id,me:g.pid,g,order:ps.map(p=>p.player_id),names:Object.fromEntries(ps.map(p=>[p.player_id,p.name])),S:{},here:room&&room.id===id?room.here:{},ghost:{},rt:room&&room.id===id?room.rt:null,turn:null,since:Date.now(),lastP:0,bots:[]};for(let k=0;k<((room&&room.id===id&&room.bots)||0);k++){const pid='bot'+(k+1);gp.bots.push({pid,max:[205,235,220][k],busy:0});gp.order.push(pid);gp.names[pid]=BOTN[k];gp.here[pid]={name:BOTN[k]};}
 closeRoom(true);if(!gp.rt)gp.rt=roomConn(id,g,()=>({name:g.name,ready:true,v:BUILD}));
 COURSE=c;store.course=c.id;store.tee=t.tee;store.diff=t.diff;store.len=t.label;store.start=0;store.one=false;store.cur=null;save();renderHome();const G=gp;$('playBtn').click();gp=G;setTimeout(gpHello,600);}
// A practice group with bots only: nothing is booked and nothing leaves this phone.
function startBots(n){const g=meG();if(!g){ttMsg='Add a golfer above first.';renderTee();return;}gpEnd();const me=g.pid||'me';gp={id:'practice',me,g,order:[me],names:{[me]:g.name},S:{},here:{},ghost:{},rt:{say(){},close(){}},turn:null,since:Date.now(),lastP:0,bots:[]};for(let k=0;k<n;k++){const pid='bot'+(k+1);gp.bots.push({pid,max:[205,235,220][k],busy:0});gp.order.push(pid);gp.names[pid]=BOTN[k];gp.here[pid]={name:BOTN[k]};}store.cur=null;save();const G=gp;$('playBtn').click();gp=G;}
// ---- Group play: one ball each, taking turns. Farthest from the hole plays next; everyone moves to the next hole together.
const BUILD=4;let gp=null;const GPC=[0x6fc3ff,0xff8a5c,0xc79bff,0x7be0a0];
function gpMine(){return{pid:gp.me,h:hole?hole.idx:-1,n:st==='holed'?(store.cur&&store.cur.scores.length?store.cur.scores[store.cur.scores.length-1]:strokes):strokes,d:hole?+pinDist().toFixed(1):0,done:st==='holed',x:+ball.x.toFixed(1),y:+ball.y.toFixed(1),z:+ball.z.toFixed(1)};}
function gpSend(){if(gp&&hole&&strokes===0&&st!=='holed')gp.tee={h:hole.idx,x:ball.x,y:ball.y,z:ball.z};if(!gp||!gp.rt||!hole||tour)return;gp.rt.say('s',gpMine());gpUI();setTimeout(gpUI,60);}
function gpHello(){if(!gp||!gp.rt)return;gp.down=false;gp.rt.say('hello',{pid:gp.me});gpSend();}
function gpReconnect(){if(!gp)return;try{gp.rt&&gp.rt.close();}catch(e){}gp.rt=roomConn(gp.id,gp.g,()=>({name:gp.g.name,ready:true,v:BUILD}));}
function gpMsg(ev,p){if(!gp||!p||p.pid===gp.me)return;if(p.pid===gp.turn){gp.since=Date.now();if(ev==='s'&&p.n>0)gp.linger={pid:p.pid,until:Date.now()+2800};}if(ev==='hello')gpSend();else if(ev==='s'){gp.S[p.pid]=Object.assign({t:Date.now(),rx:p.x,rz:p.z},p);gpGhost(p.pid,p);}else if(ev==='p'){const o=gp.S[p.pid];if(o){o.x=p.x;o.y=p.y;o.z=p.z;o.fly=Date.now();}gpGhost(p.pid,p);}else if(ev==='w'){gp.av=gp.av||{};const a=gp.av[p.pid];if(a){a.sw=performance.now();a.slow=!!p.slow;}const o=gp.S[p.pid];if(o)o.fly=Date.now();}else if(ev==='bye'){delete gp.S[p.pid];delete gp.here[p.pid];gpGhost(p.pid,null);}gpUI();}
function gpGhost(pid,p){if(!scene)return;let m=gp.ghost[pid];if(!p){if(m)m.visible=false;return;}if(!m){m=gp.ghost[pid]=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshLambertMaterial({color:GPC[Math.max(0,gp.order.indexOf(pid))%4],emissive:0x222222}));m.position.set(p.x,p.y,p.z);scene.add(m);}m.userData.p=[p.x,p.y,p.z];}
function gpOthers(){return gp.order.filter(p=>p!==gp.me&&gp.S[p]&&gp.here[p]);}
// Whose turn on the hole I am on: among those not holed out, the ball farthest from the hole; ties go by the order on the tee.
function gpTurn(){if(!gp||!hole)return null;const h=hole.idx,c=[];if(st!=='holed')c.push({p:gp.me,d:pinDist()});for(const p of gpOthers()){const o=gp.S[p];if(o.h===h&&!o.done)c.push({p,d:o.d});}if(!c.length)return null;c.sort((a,b)=>(Math.abs(b.d-a.d)>.6?b.d-a.d:0)||gp.order.indexOf(a.p)-gp.order.indexOf(b.p));return c[0].p;}
function gpAllDone(){if(!gp||!hole)return true;return gpOthers().every(p=>{const o=gp.S[p];return o.h>hole.idx||(o.h===hole.idx&&o.done);});}
function gpHonors(){if(!gp||!hole)return;const h=hole.idx,sc=p=>p===gp.me?(store.cur.scores[store.cur.scores.length-1]||99):(gp.S[p]&&gp.S[p].h===h&&gp.S[p].done?gp.S[p].n:99),o=gp.order.slice();gp.order=o.map((p,i)=>[p,i]).sort((a,b)=>sc(a[0])-sc(b[0])||a[1]-b[1]).map(x=>x[0]);}
function gpMayHit(){if(!gp||tour)return true;const t=gpTurn();if(t!==gp.turn){gp.turn=t;gp.since=Date.now();}if(!t||t===gp.me)return !gpSettling();if(Date.now()-gp.since>75e3)return true;toast((gp.names[t]||'Partner')+' is away',1400);return false;}
function gpUI(){const e=$('gpBar'),sw=$('swing');if(!e)return;if(!gp||!running||!hole||tour||mode==='bar'){e.classList.remove('show');if(sw)sw.classList.remove('wait');return;}const t=gpTurn(),was=gp.turn;if(t!==was){gp.turn=t;gp.since=Date.now();if(st==='aim'&&was!==null){if(t===gp.me){setTimeout(()=>{if(gp&&st==='aim')toast('Your shot',1300);},gpSettling()?3000:0);if(navigator.vibrate)try{navigator.vibrate(60);}catch(_){}}else if(t)toast((gp.names[t]||'Partner')+' to play',1300);}}
 const mine=!t||t===gp.me,late=!mine&&Date.now()-gp.since>75e3;
 const setl=mine&&gpSettling();if(sw&&st==='aim'){sw.classList.toggle('wait',(!mine&&!late)||setl);sw.textContent=setl?'Your shot is next':mine?'Tap to swing':late?'Tap to play on':(gp.names[t]||'Partner')+' to play';}else if(sw)sw.classList.remove('wait');
 e.textContent='';const others=gp.order.filter(p=>p!==gp.me);for(const p of others){const s=gp.S[p],on=!!(s&&gp.here[p]),d=elx('div',on?'':'off'),dot=document.createElement('i');dot.style.background='#'+GPC[Math.max(0,gp.order.indexOf(p))%4].toString(16).padStart(6,'0');d.append(dot,document.createTextNode(gp.names[p]+' · '+(!on?(s?'offline':'connecting…'):s.h!==hole.idx?'hole '+(s.h+1):s.done?'in for '+s.n:(s.n?'lying '+s.n+' · ':'on the tee · ')+Math.round(s.d)+' yd')));e.append(d);}
 if(gp.down)e.append(elx('div','off','Reconnecting…'));e.className=others.length||gp.down?'show':'';}
function gpFrame(){if(!gp||!hole)return;const now=performance.now();if((st==='fly'||st==='roll')&&now-gp.lastP>130&&gp.rt){gp.lastP=now;gp.rt.say('p',{pid:gp.me,x:+ball.x.toFixed(1),y:+ball.y.toFixed(1),z:+ball.z.toFixed(1)});}
 for(const pid in gp.ghost){const m=gp.ghost[pid],o=gp.S[pid],u=m.userData.p;m.visible=!!(o&&u&&o.h===hole.idx&&(!o.done||(gp.linger&&gp.linger.pid===pid&&Date.now()<gp.linger.until))&&gp.here[pid]);if(!m.visible)continue;const k=.35;m.position.x+=(u[0]-m.position.x)*k;m.position.z+=(u[2]-m.position.z)*k;const bs=Math.max(.05,cam.position.distanceTo(m.position)*.0046);m.scale.setScalar(bs);m.position.y+=(u[1]+bs*.9-m.position.y)*k;}
 {const q=gpSettling();if(q!==gp.setl){gp.setl=q;gpUI();}}if(now-(gp.uiT||0)>1000){gp.uiT=now;gpUI();}gpBots();gpAvFrame();}
function gpBotTick(){}
// Practice partners: simulated golfers that live only on this phone, so group play can be tried alone.
const BOTN=['Bot Bogey','Bot Birdie','Bot Par'];
function gpBots(){if(!gp||!gp.bots||!hole||tour)return;const now=Date.now();for(const b of gp.bots){let s=gp.S[b.pid];
  if((!s||s.h<hole.idx)&&gp.tee&&gp.tee.h===hole.idx){gpMsg('s',{pid:b.pid,h:hole.idx,n:0,d:+Math.hypot(hole.cup.x-gp.tee.x,hole.cup.z-gp.tee.z).toFixed(1),done:false,x:gp.tee.x+1.5*(gp.bots.indexOf(b)+1),y:gp.tee.y,z:gp.tee.z});b.busy=0;continue;}
  if(!s||s.h!==hole.idx||s.done||b.busy)continue;if(gpTurn()!==b.pid||(st!=='aim'&&st!=='holed')){b.t0=b.seen=0;continue;}
  {const ready=gp.watchPid===b.pid&&!(gp.linger&&now<gp.linger.until);if(!b.t0)b.t0=now;if(ready&&!b.seen)b.seen=now;if(!((b.seen&&now-b.seen>(b.wait||2600))||now-b.t0>15000))continue;b.t0=b.seen=0;b.wait=2200+Math.random()*1600;}
  b.busy=1;setTimeout(()=>{if(!gp||!hole||!gp.S[b.pid]||gp.S[b.pid].h!==hole.idx){b.busy=0;return;}const o=gp.S[b.pid],dx=hole.cup.x-o.x,dz=hole.cup.z-o.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d,r=Math.random;let go,side,holeIt=false;
   if(d<1.4||(d<4&&r()<.6)||(d<10&&r()<.22)||o.n>=7){go=d;side=0;holeIt=true;}else if(d<30){go=d*(.86+r()*.22);side=(r()-.5)*d*.08;}else{go=Math.min(d,b.max)*(.84+r()*.2);side=(r()-.5)*go*.14;}
   const tx=o.x+ux*go-uz*side,tz=o.z+uz*go+ux*side,putt=d<30,T=putt?2100+go*70:3200+go*14;let t0=performance.now();const x0=o.x,z0=o.z,apex=putt?0:Math.min(34,go*.16);
   const stepB=()=>{if(!gp||!hole||!gp.S[b.pid]){b.busy=0;return;}const u=Math.min(1,(performance.now()-t0)/T),e=putt?1-(1-u)*(1-u):u,x=x0+(tx-x0)*e,z=z0+(tz-z0)*e,y=hole.H(x,z)+4*apex*u*(1-u);gpMsg('p',{pid:b.pid,x,y,z});
    if(u<1)return setTimeout(stepB,60);const nd=holeIt?0:Math.hypot(hole.cup.x-tx,hole.cup.z-tz);gpMsg('s',{pid:b.pid,h:hole.idx,n:o.n+1,d:+nd.toFixed(1),done:holeIt,x:tx,y:hole.H(tx,tz),z:tz});b.busy=0;};gpMsg('w',{pid:b.pid,slow:1});setTimeout(()=>{t0=performance.now();stepB();},putt?1220:1470);},60);}}
// A golfer figure for each partner, standing over their ball and swinging when they hit.
function gpAvFrame(){if(!gp||!hole||!scene)return;gp.av=gp.av||{};const now=performance.now();for(const pid of gp.order){if(pid===gp.me)continue;const o=gp.S[pid];let a=gp.av[pid];const show=!!(o&&o.h===hole.idx&&!o.done&&gp.here[pid]&&!fly);
  if(!a){if(!show)continue;const g=mkGolfer(GPC[Math.max(0,gp.order.indexOf(pid))%4]);g.updateMatrixWorld(true);const hp=g.userData.hd.getWorldPosition(new THREE.Vector3());a=gp.av[pid]={g,off:{x:hp.x+.075,z:hp.z},th:0,sw:0,bx:null};scene.add(g);}
  const mv=o&&o.fly&&Date.now()-o.fly<900;const lg=gp.linger&&gp.linger.pid===pid&&Date.now()<gp.linger.until;if(show&&(a.bx===null||(!mv&&!a.sw&&!lg))){if(a.bx!==null&&Math.hypot(a.bx-o.rx,a.bz-o.rz)>2)a.hide=now+1500;a.bx=o.rx;a.bz=o.rz;}const vis=show&&!(a.hide&&now<a.hide)&&(gp.watchPid?pid===gp.watchPid:Math.hypot(a.bx-ball.x,a.bz-ball.z)>6);a.g.visible=vis;if(!vis)continue;
  let dx=hole.cup.x-a.bx,dz=hole.cup.z-a.bz;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;const ry=Math.atan2(-dz,dx),c=Math.cos(ry),sn=Math.sin(ry),x=a.bx-(a.off.x*c+a.off.z*sn),z=a.bz-(-a.off.x*sn+a.off.z*c);a.g.position.set(x,hole.H(x,z),z);a.g.rotation.y=ry;
  const putt=d<30,A=putt?.38:2.25,T1=a.slow?(putt?.9:1.15):(putt?.42:.62),T2=a.slow?.32:.2;let tg=0;if(a.sw){const t=(now-a.sw)/1000;if(t<T1){const k=t/T1;tg=-A*(1-(1-k)*(1-k));}else if(t<T1+T2){const k=(t-T1)/T2;tg=-A*(1-k*k);}else tg=(putt?.5:2.5)*Math.min(1,(t-T1-T2)/.32);if(t>T1+T2+1.2&&!mv&&!lg)a.sw=0;}
  a.th+=(tg-a.th)*.45;const u=a.g.userData;u.arms.rotation.z=a.th;u.torso.rotation.y=a.th*.3;u.body.rotation.y=a.th*.08;u.head(putt?'putter':d>190?'wood':'iron');}}
// While a partner is away, watch from behind their ball and follow their shot.
function gpWatch(){const r=gpWatch0();if(gp){if(gp.watchPid&&!r)gp.backAt=Date.now()+1400;gp.watchPid=r?r.pid:null;}return r;}
function gpSettling(){return !!(gp&&(gp.watchPid||(gp.linger&&Date.now()<gp.linger.until)||(gp.backAt&&Date.now()<gp.backAt)));}
function gpWatch0(){const v3=THREE.Vector3;if(!gp||!hole||tour||fly||reading||(st!=='aim'&&st!=='holed'))return null;const lg=gp.linger&&Date.now()<gp.linger.until?gp.linger.pid:null,t=lg||gp.turn;if(!t||t===gp.me)return null;const o=gp.S[t],m=gp.ghost[t];if(!o||!m||o.h!==hole.idx||(o.done&&!lg)||!gp.here[t])return null;if(lg){const tp=camP?camP.clone():null;if(tp)return{pid:t,tp,tl:new v3(m.position.x,m.position.y,m.position.z)};}
 const mv=o.fly&&Date.now()-o.fly<900,gx=m.position.x,gz=m.position.z;let dx=hole.cup.x-o.rx,dz=hole.cup.z-o.rz;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;const putt=d<30;
 if(mv){const tx=gx-o.rx,tz=gz-o.rz,l=Math.hypot(tx,tz);if(l>3){dx=tx/l;dz=tz/l;}}
 let tp,tl;if(mv&&!putt){tp=new v3(gx-dx*13,0,gz-dz*13);tp.y=Math.max(hole.H(tp.x,tp.z)+2.2,m.position.y*.75+4);tl=new v3(gx,m.position.y,gz);}
 else if(putt){tp=new v3(o.rx-dx*5.5,0,o.rz-dz*5.5);tp.y=hole.H(tp.x,tp.z)+2.4;tl=mv?new v3(gx,m.position.y,gz):new v3(o.rx+dx*Math.min(14,d+2),hole.H(o.rx,o.rz),o.rz+dz*Math.min(14,d+2));}
 else{tp=new v3(o.rx-dx*8.5,0,o.rz-dz*8.5);tp.y=Math.max(hole.H(tp.x,tp.z)+1.4,hole.H(o.rx,o.rz)+3.1);tl=new v3(o.rx+dx*45,hole.H(o.rx,o.rz)+1.5,o.rz+dz*45);}
 return{pid:t,tp,tl};}
function gpEnd(){if(!gp)return;try{gp.rt&&gp.rt.say('bye',{pid:gp.me});}catch(e){}const G=gp;setTimeout(()=>{try{G.rt&&G.rt.close();}catch(e){}},300);for(const k in G.ghost){try{scene.remove(G.ghost[k]);}catch(e){}}for(const k in (G.av||{})){try{scene.remove(G.av[k].g);}catch(e){}}gp=null;const e=$('gpBar');if(e)e.classList.remove('show');}
async function pubProg(g,say){if(!SB||!g||!g.pid||!g.tok)return;try{const was=g.prog,p=await sbf('/rest/v1/rpc/player_progress',{p_player:g.pid,p_token:g.tok});if(p&&typeof p.xp==='number'){g.prog=p;save();if(say&&was){const d=p.xp-was.xp;if(d>0)setTimeout(()=>toast('+'+d+' XP'+(p.level>was.level?' · Level '+p.level+'!':''),3200),900);}renderHome();}}catch(e){}}
async function pubRetry(){if(!SB)return;for(const rd of store.rounds)if((rd.pub===0||rd.pub===2)&&Date.now()-rd.date<14*864e5)await pubPost(rd);}

const clean=o=>{const c=Object.assign({},o);delete c.pending;return c;};
async function pushPending(){if(!db)return;for(const [col,list] of [['golfers',store.golfers],['rounds',store.rounds],['landmarks',store.landmarks]])for(const it of list)if(it.pending){try{await db.doc(col+'/'+it.id).set(clean(it));delete it.pending;}catch(e){syncMsg='Scores are saved on this phone. Shared scores need edit access to this page.';}}save();}
async function pull(){if(!db)return;try{for(const col of ['golfers','rounds','landmarks']){const snap=await db.collection(col).get();const remote=snap.docs.map(d=>d.data()).filter(d=>d&&d.id);const live=!(snap.metadata&&snap.metadata.fromCache);const ids=new Set(remote.map(d=>d.id));let list=store[col];if(live)list=list.filter(x=>x.pending||ids.has(x.id));const have=new Set(list.map(x=>x.id));for(const d of remote)if(!have.has(d.id))list.push(Object.assign({},d));store[col]=list;}syncMsg='Scores sync with everyone who can open this page.';save();await pushPending();}catch(e){syncMsg='Scores are saved on this phone. Shared scores are not reachable right now.';}renderHome();}
async function initDb(){try{db=await(window.claude&&window.claude.use?window.claude.use('db'):null);}catch(e){db=null;}if(db){pull();try{const w=await db.doc('scores/current').get();if(w&&w.exists){const d=w.data();if(d&&d.t&&d.games&&!(SCORES&&SCORES.t>d.t))SCORES=d;}}catch(e){}for(const k in AREAS){try{const w=await db.doc(AREAS[k][2]).get();if(w&&w.exists){const d=w.data();if(d&&d.t&&!(WXA[k]&&WXA[k].t>d.t)){WXA[k]=d;renderHome();}}}catch(e){}}}}

/* ---------- weather ---------- */
const WXA={},AREAS={livonia:[42.43,-83.40,'weather/current'],'west-branch':[44.30,-84.33,'weather/west-branch'],stanwood:[43.58,-85.32,'weather/stanwood'],arcadia:[44.46,-86.24,'weather/arcadia']},lw=()=>WXA[(COURSE&&COURSE.wa)||'livonia']||null;let WX={cond:'clear',temp:70,wind:6,dir:250,wet:false,label:'Fair'};
const WXP={clear:{cond:'clear',temp:72,wind:6,dir:250},windy:{cond:'clear',temp:66,wind:19,dir:285},overcast:{cond:'overcast',temp:60,wind:9,dir:220},rain:{cond:'rain',temp:55,wind:12,dir:200}};
function resolveWx(){const m=store.wx||'live';let w=WXP[m];if(m==='live'){{const L_=lw();w=L_&&Date.now()-L_.t<6*3600e3?L_:null;}if(!w){WX=Object.assign({wet:false,label:'Fair (no recent live report)'},WXP.clear);return;}}
 WX=Object.assign({},w);WX.wet=w.cond==='rain'||w.cond==='snow';WX.label=Math.round(w.temp)+'°F '+({clear:'Clear',overcast:'Cloudy',rain:'Rain',snow:'Snow'}[w.cond]||'');}
function applyWx(){
 if(!R3)return;const c=WX.cond,k=c==='clear'?0:c==='overcast'?1:2;sunL.intensity=[1.5,.55,.3][k];hemiL.intensity=[.56,.95,.88][k];
 const fc=[0xc3d2dd,0xb4bbc0,0x9aa2a8][k];scene.fog.color.setHex(fc);scene.background.setHex(fc);scene.fog.near=[420,300,140][k];scene.fog.far=[3400,2400,1300][k];skyM.material.color.setHex([0xffffff,0x9ea4aa,0x7d848a][k]);
 rainM.visible=c==='rain';snowM.visible=c==='snow';
}
function wxFrame(dt){
 const M=rainM.visible?rainM:snowM.visible?snowM:null;if(!M)return;const a=M.geometry.attributes.position,rain=M===rainM,n=a.count,v=rain?26:2.6,wx=wind.x*.6,wz=wind.z*.6;
 M.position.set(cam.position.x,cam.position.y,cam.position.z);
 for(let i=0;i<n;i+=rain?2:1){let y=a.getY(i)-v*dt,x=a.getX(i)+wx*dt,z=a.getZ(i)+wz*dt;if(y<-12){y+=34;x=(Math.random()-.5)*70;z=(Math.random()-.5)*70;}a.setXYZ(i,x,y,z);if(rain)a.setXYZ(i+1,x+wx*.03,y+.75,z+wz*.03);}
 a.needsUpdate=true;
}

/* ---------- clubhouse ---------- */
const holesFor=l=>{const m=/^H(\d+)-(\d+)$/.exec(l||'');return m?[+m[1]-1,+m[2]]:l==='F9'?[0,9]:l==='B9'?[9,18]:[0,18];};
const lblOf=l=>{const m=/^H(\d+)-(\d+)$/.exec(l||'');return m?(m[1]===m[2]?'Hole '+m[1]:'Holes '+m[1]+'–'+m[2]):l==='F9'?'Front 9':l==='B9'?'Back 9':'18';};
function wantRound(){const n=+store.start||0,base=holesFor(store.len);if(!n)return{label:store.len,holes:base};const end=store.one?n:(store.len==='F9'&&n<=9?9:18),h=[n-1,end];return{label:h[0]===0&&h[1]===18?'18':h[0]===0&&h[1]===9?'F9':h[0]===9&&h[1]===18?'B9':'H'+n+'-'+end,holes:h};}
const parOf=(a,b)=>COURSE.par.slice(a,b).reduce((x,y)=>x+y,0);
const fmtPar=d=>d===0?'E':d>0?'+'+d:''+d;
function elx(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
const LB={tab:'top',len:'18',all:false};
function renderHome(){
 const cb=$('courses');cb.textContent='';let grp=null;for(const c of COURSES){if(c.grp!==grp){grp=c.grp;cb.append(elx('h3','grp',grp||''));}const on=c.id===COURSE.id,b=elx('button','course'+(on?' on':''));b.type='button';b.setAttribute('aria-pressed',on);const th=elx('span','th');th.style.backgroundImage='url(assets/th_'+c.id+'.jpg)';const d=elx('div');d.append(elx('h3','',c.name),elx('p','num','Par '+c.par.reduce((a,v)=>a+v,0)+' · '+c.par.reduce((a,v,i)=>a+yardFor(c,store.tee||'g',i),0).toLocaleString()+' yd · '+teeName(c,store.tee||'g')+' tees'));b.append(th,d,elx('span','tag',on?'Playing':'Select'));b.onclick=()=>{COURSE=c;store.course=c.id;save();renderHome();};cb.append(b);}
 {const h=$('hero');if(h){h.style.backgroundImage='linear-gradient(180deg,rgba(15,42,34,.25),rgba(15,42,34,.55) 55%,var(--spruce)),url(assets/hero_'+COURSE.id+'.jpg)';$('heroSub').textContent=COURSE.name+' · '+(COURSE.wn||'Livonia')+', Michigan';}}
 $('lbTitle').textContent=COURSE.name+' leaderboard';
 const box=$('golfers');box.textContent='';
 if(store.active&&!store.golfers.some(g=>g.id===store.active))store.active=null;
 if(!store.active&&store.golfers.length)store.active=store.golfers[0].id;
 for(const g of store.golfers){const row=elx('div','golfer'+(g.id===store.active?' on':''));const b=elx('button','pick');b.type='button';const dot=elx('span','dot');dot.style.background=COLORS.includes(g.color)?g.color:COLORS[0];b.append(dot,elx('span','nm',g.name));const n=store.rounds.filter(r=>r.golferId===g.id).length;b.append(elx('span','sub',(g.prog?'Lv '+g.prog.level+' · ':'')+(n?n+(n>1?' rounds':' round'):'No rounds')));b.onclick=()=>{store.active=g.id;save();renderHome();};const rm=elx('button','rm','×');rm.type='button';rm.setAttribute('aria-label','Remove '+g.name);rm.onclick=()=>{store.golfers=store.golfers.filter(x=>x.id!==g.id);if(db)db.doc('golfers/'+g.id).delete().catch(()=>{});save();renderHome();};row.append(b,rm);box.append(row);}
 $('noGolfers').style.display=store.golfers.length?'none':'';
 document.querySelectorAll('#wx button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===(store.wx||'live')));resolveWx();$('wxNote').textContent=(store.wx||'live')==='live'?(lw()&&Date.now()-lw().t<6*3600e3?((COURSE.wn||'Livonia')+' now: ')+WX.label+', wind '+Math.round(WX.wind)+' mph. Updated '+new Date(lw().t).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'.':'No live report for '+(COURSE.wn||'Livonia')+' in the last 6 hours, so rounds use fair weather.'):'Rounds use '+WX.label+', wind about '+WX.wind+' mph.';
 document.querySelectorAll('#fly button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.f==='1')===(store.autoFly!==false)));
 document.querySelectorAll('#scam button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===(store.shotCam||'tv')));
 document.querySelectorAll('#tee button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.t===(store.tee||'g'));b.textContent=teeName(COURSE,b.dataset.t);});
 {const e=$('lvl'),g=store.golfers.find(x=>x.id===store.active),p=g&&g.prog;if(e){if(SB&&p){const f=p.next?Math.max(0,Math.min(1,(p.xp-p.floor)/(p.next-p.floor))):1;e.style.display='block';e.textContent='';const t=elx('div','lvt','Level '+p.level+' · '+p.xp.toLocaleString()+' XP'+(p.next?' · '+(p.next-p.xp).toLocaleString()+' to level '+(p.level+1):' · top level')),bar=elx('div','lvb'),fill=elx('i','');fill.style.width=(f*100).toFixed(1)+'%';bar.append(fill);e.append(t,bar);}else if(SB&&g){e.style.display='block';e.textContent='Finish a round to start earning XP and levels.';}else e.style.display='none';}}
 document.querySelectorAll('#diff button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===(store.diff||'std')));$('diffNote').textContent={easy:'Wide sweet spot, slower marker, a little less scatter, no fat or thin shots. A good round is a few under par. Putts inside 2.5 ft are given.',std:'Every shot has some scatter and putts have to be read and paced. A well-played round is around par. Putts inside 1.5 ft are given.',tour:'More scatter, a narrower sweet spot with long clubs and bad lies, a faster marker. Par is a very good day. No given putts and no aim cue on the greens.'}[store.diff||'std']+(SB?' Earns '+({easy:'1×',std:'1.25×',tour:'1.6×'}[store.diff||'std'])+' XP.':'');
 document.querySelectorAll('#gfx button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===(store.gfx||'auto')));
 document.querySelectorAll('#len button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===store.len));
 const act=store.golfers.find(g=>g.id===store.active),pb=$('playBtn');pb.disabled=!act;
 const want=wantRound(),resume=store.cur&&act&&store.cur.golferId===act.id&&store.cur.course===COURSE.id&&store.cur.label===want.label;$('startHole').value=''+(+store.start||0);document.querySelectorAll('#span button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.o==='1')===!!store.one));$('span').style.display=+store.start?'':'none';$('startNote').textContent=+store.start?'This round plays '+lblOf(want.label).toLowerCase()+'.':'';
 {const so=$('startOver');if(so){so.style.display=resume&&store.cur.scores.length?'':'none';}}
 pb.textContent=!act?'Add a golfer to play':resume?'Resume round · hole '+(store.cur.holes[0]+store.cur.scores.length+1):'Tee off as '+act.name+(want.label==='18'?'':' · '+lblOf(want.label));
 const wrap=$('lbWrap'),pb_=SB&&PUB[COURSE.id],pub=pb_&&pb_.rows,DN=DNM;if(SB)pubPull();
 const kind=l=>l==='18'?'18':l==='F9'||l==='B9'?'9':'x',nk=n=>n.replace(/ · Lv \d+$| \(this phone only\)$/g,'').toLowerCase();
 const all=(pub?pub.map(r=>({name:r.name+(r.lvl?' · Lv '+r.lvl:''),label:/^\d+-\d+$/.test(r.label)?'H'+r.label:r.label,tee:r.tee,diff:r.diff,total:r.total,toPar:r.to_par,date:+new Date(r.created_at)})).concat(store.rounds.filter(r=>r.course===COURSE.id&&(r.pub===0||r.pub===2)).map(r=>Object.assign({},r,{name:r.name+' (this phone only)'}))):store.rounds.filter(r=>r.course===COURSE.id).slice());
 const has18=all.some(r=>kind(r.label)==='18'),has9=all.some(r=>kind(r.label)==='9');if(LB.len==='9'&&!has9)LB.len='18';if(LB.len==='18'&&!has18&&has9)LB.len='9';
 const best=[],seen={};for(const r of all.filter(r=>kind(r.label)===LB.len).sort((a,b)=>a.toPar-b.toPar||a.date-b.date)){const k=nk(r.name);if(seen[k])continue;seen[k]=1;best.push(r);}
 const lv=(pb_&&pb_.live)||[],rc=(pb_&&pb_.rec)||[];if(LB.tab==='live'&&!lv.length)LB.tab='top';if(LB.tab==='new'&&!rc.length)LB.tab='top';
 $('lbTitle').textContent=SB?'Public leaderboard · '+COURSE.name:'Leaderboard';wrap.textContent='';
 const seg=(items,cur,set)=>{const d=elx('div','seg lbseg');d.style.gridTemplateColumns='repeat('+items.length+',1fr)';for(const[k,t]of items){const b=elx('button','',t);b.type='button';b.setAttribute('aria-pressed',k===cur);b.onclick=()=>{set(k);renderHome();};d.append(b);}return d;};
 const tbl=(heads,rows)=>{const t=elx('table','lb num'),hr=elx('tr');heads.forEach((x,i)=>hr.append(elx('th',i>heads.length-3?'r':'',x)));t.append(hr);for(const c of rows){const tr=elx('tr');c.forEach((x,i)=>tr.append(elx('td',i>c.length-3?(i===c.length-1?'r tp'+(x[0]==='-'?' under':''):'r'):i===0&&heads[0]==='#'?'rk':'',x)));t.append(tr);}return t;};
 const cn=id=>(COURSES.find(c=>c.id===id)||{}).name||id,lb2=l=>lblOf(/^\d+-\d+$/.test(l)?'H'+l:l);
 if(SB&&(lv.length||rc.length)){const it=[['top','Top 5']];if(lv.length)it.push(['live','Playing now · '+lv.length]);if(rc.length)it.push(['new','Latest']);wrap.append(seg(it,LB.tab,k=>{LB.tab=k;LB.all=false;}));}
 if(LB.tab==='live')wrap.append(tbl(['Golfer','Round','Thru','To par'],lv.map(r=>[r.name,cn(r.course)+' · '+lb2(r.label),r.thru+' of '+r.holes,fmtPar(r.to_par)])));
 else if(LB.tab==='new')wrap.append(tbl(['Golfer','Course','Score','To par'],rc.slice(0,LB.all?8:5).map(r=>[r.name,cn(r.course)+' · '+lb2(r.label)+' · '+new Date(r.created_at).toLocaleDateString(undefined,{month:'short',day:'numeric'}),''+r.total,fmtPar(r.to_par)])));
 else{
  if(has18&&has9)wrap.append(seg([['18','18 holes'],['9','9 holes']],LB.len,k=>{LB.len=k;LB.all=false;}));
  if(!best.length)wrap.append(elx('p','empty',SB&&!pub&&!(pb_&&pb_.err)?'Loading the leaderboard…':'No finished rounds at '+COURSE.name+' yet. The first card in goes on top.'));
  else{const show=best.slice(0,LB.all?25:5);wrap.append(tbl(['#','Golfer','Score','To par'],show.map((r,i)=>[''+(i+1),r.name,''+r.total,fmtPar(r.toPar)])));
   {const t=wrap.lastChild,trs=t.querySelectorAll('tr');show.forEach((r,i)=>{const td=trs[i+1].children[1],sub=elx('span','lbsub',(LB.len==='9'?lblOf(r.label)+' · ':'')+(TEES[r.tee]||TEES.g)[0]+(r.diff&&DN[r.diff]?' · '+DN[r.diff]:'')+' · '+new Date(r.date).toLocaleDateString(undefined,{month:'short',day:'numeric'}));td.append(sub);});}
   wrap.append(elx('p','lbnote','Each golfer’s best '+(LB.len==='9'?'9-hole':'18-hole')+' round here.'));
   if(best.length>5){const b=elx('button','lbmore',LB.all?'Show top 5':'Show all '+Math.min(25,best.length)+' golfers');b.type='button';b.onclick=()=>{LB.all=!LB.all;renderHome();};wrap.append(b);}}}
 if(SB){const a=store.golfers.find(g=>g.id===store.active),e=a&&a.pubErr;syncMsg=e==='taken'?'The name “'+a.name+'” is already used by someone else on the public leaderboard, so that round was not posted. Add a golfer with a different name to post scores.':e==='name'?'“'+a.name+'” can’t go on the public leaderboard. Names can use up to 20 letters, numbers and spaces.':e==='net'?'Your last round is saved on this phone and will post when the leaderboard is reachable.':pub?'Everyone who plays on this site. Finished rounds post automatically under your golfer’s name.':pb_&&pb_.err?'The public leaderboard isn’t reachable right now. Showing rounds saved on this phone.':'Scores are kept on this phone.';}
 $('sync').textContent=syncMsg;
 if(SB){ttPull();renderTee();}
}
$('addForm').addEventListener('submit',e=>{e.preventDefault();const v=$('addName').value.trim().slice(0,20);if(!v)return;const g={id:uid(),name:v,color:COLORS[store.golfers.length%COLORS.length],pending:true};store.golfers.push(g);store.active=g.id;$('addName').value='';save();renderHome();pushPending();});
$('startHole').addEventListener('change',e=>{store.start=+e.target.value||0;save();renderHome();});
$('span').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.one=b.dataset.o==='1';save();renderHome();});
$('tee').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.tee=b.dataset.t;save();renderHome();});
$('diff').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.diff=b.dataset.d;save();renderHome();});
$('gfx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.gfx=b.dataset.g;save();renderHome();});
$('len').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.len=b.dataset.l;if(store.cur&&store.cur.label!==store.len)store.cur=null;save();renderHome();});
$('startOver').addEventListener('click',()=>{if(!store.cur)return;if(!confirm('Start over? This wipes the '+store.cur.scores.length+' finished hole(s) in your round in progress.'))return;store.cur=null;save();renderHome();});
$('playBtn').addEventListener('click',()=>{const act=store.golfers.find(g=>g.id===store.active);if(!act)return;const want=wantRound();if(!(store.cur&&store.cur.golferId===act.id&&store.cur.course===COURSE.id&&store.cur.label===want.label))store.cur={id:uid(),golferId:act.id,name:act.name,course:COURSE.id,label:want.label,holes:want.holes,scores:[]};save();startGame();});

/* ---------- 3D game ---------- */
let R3=null,skyM,sunL,hemiL,rainM,snowM,flowM=null,flowD=[],reading=false,scene,cam,hole=null,terrain,treeGrp,flagGrp,ballM,shadowM,aimLine,ring,tracer,slopeL;
const ball={x:0,y:0,z:0,vx:0,vy:0,vz:0};
let st='idle',aim=0,club=0,strokes=0,wind={x:0,z:0,mph:0},lie='tee',shot=null,last=0,acu=0,meter={pos:0,dir:1,p:0},camP=null,camL=null,running=false,maxPutt=10,pinD=0,treeHit=null,toastT=0;
function initGL(){
 if(R3)return true;
 try{R3=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});}catch(e){return false;}
 R3.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color(0xc9d6e0);scene.fog=new THREE.Fog(0xc3d2dd,420,3400);
 const sk=document.createElement('canvas');sk.width=2048;sk.height=512;const k=sk.getContext('2d'),gr=k.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#2f6db8');gr.addColorStop(.45,'#6fa3d8');gr.addColorStop(.8,'#b4cfe6');gr.addColorStop(1,'#d6e0e8');k.fillStyle=gr;k.fillRect(0,0,2048,512);
 const cr2=rng(91);for(let i=0;i<34;i++){const cx=cr2()*2048,cy=170+cr2()*290,sc=.35+(cy-170)/290*-.18+cr2()*.5,n=9+Math.floor(cr2()*9);for(let j=0;j<n;j++){const x=cx+(cr2()-.5)*230*sc,y=cy-cr2()*46*sc,r=(26+cr2()*46)*sc;for(const dx of [0,2048,-2048]){const g=k.createRadialGradient(x+dx,y,0,x+dx,y,r);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.6,'rgba(244,247,250,.22)');g.addColorStop(1,'rgba(240,244,248,0)');k.fillStyle=g;k.fillRect(x+dx-r,y-r,2*r,2*r);}}const g=k.createLinearGradient(0,cy,0,cy+30*sc);g.addColorStop(0,'rgba(120,140,165,.0)');g.addColorStop(1,'rgba(120,140,165,.10)');k.fillStyle=g;k.fillRect(cx-130*sc,cy,260*sc,30*sc);}
 const hz=k.createLinearGradient(0,400,0,512);hz.addColorStop(0,'rgba(201,214,224,0)');hz.addColorStop(1,'rgba(201,214,224,.95)');k.fillStyle=hz;k.fillRect(0,400,2048,112);
 const skt=new THREE.CanvasTexture(sk);skt.encoding=THREE.sRGBEncoding;skyM=new THREE.Mesh(new THREE.SphereGeometry(1450,40,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({map:skt,side:THREE.BackSide,fog:false,toneMapped:false,depthWrite:false}));scene.add(skyM);
 cam=new THREE.PerspectiveCamera(58,1,.2,1800);
 hemiL=new THREE.HemisphereLight(0xcfe3ff,0x5a6a3a,.56);scene.add(hemiL);
 {const rp=new Float32Array(1400*3),sp=new Float32Array(900*3);for(let i=0;i<rp.length;i+=3){rp[i]=(Math.random()-.5)*70;rp[i+1]=Math.random()*34-12;rp[i+2]=(Math.random()-.5)*70;}for(let i=0;i<sp.length;i+=3){sp[i]=(Math.random()-.5)*70;sp[i+1]=Math.random()*34-12;sp[i+2]=(Math.random()-.5)*70;}
 rainM=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(rp,3)),new THREE.LineBasicMaterial({color:0xdfe8f0,transparent:true,opacity:.45}));snowM=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(sp,3)),new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.9}));rainM.frustumCulled=snowM.frustumCulled=false;rainM.visible=snowM.visible=false;scene.add(rainM,snowM);}sunL=new THREE.DirectionalLight(0xfff0d8,1.5);sunL.castShadow=true;const sms=HQ()?4096:2048;sunL.shadow.mapSize.set(sms,sms);const sc=sunL.shadow.camera;sc.left=sc.bottom=-250;sc.right=sc.top=250;sc.near=10;sc.far=800;sunL.shadow.bias=-.0006;sunL.shadow.radius=2.5;scene.add(sunL,sunL.target);
 ballM=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x333333}));scene.add(ballM);
 shadowM=new THREE.Mesh(new THREE.CircleGeometry(1,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;scene.add(shadowM);
 aimLine=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(40*3),3)),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));aimLine.frustumCulled=false;scene.add(aimLine);
 {const g=new THREE.BufferGeometry(),N=48,ix=[];g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*2*3),3));for(let i=0;i<N-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(ix);putRib=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));putRib.frustumCulled=false;putRib.renderOrder=3;putRib.visible=false;scene.add(putRib);}
 ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.2,28),new THREE.MeshBasicMaterial({color:0xf2c230,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;scene.add(ring);
 tracer=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(900*3),3)),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));tracer.frustumCulled=false;scene.add(tracer);
 resize();window.addEventListener('resize',resize);return true;
}
function setLook(golf){R3.outputEncoding=golf?THREE.sRGBEncoding:THREE.LinearEncoding;R3.toneMapping=golf?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;R3.toneMappingExposure=.94;(golf?scene:bar.s).traverse(o=>{if(o.material)o.material.needsUpdate=true;});}
let _qg=null,_dt=null;
let TA=null;const HQ=()=>store.gfx==='high'||(store.gfx!=='std'&&window.matchMedia&&matchMedia('(pointer:fine)').matches);
async function loadTrees(){
 if(TA)return TA;const L=new THREE.TextureLoader(),tx=u=>new Promise((res,rej)=>L.load(u,t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=4;res(t);},undefined,rej));
 const [j,grass,...imp]=await Promise.all([fetch('assets/trees.json').then(r=>r.json()),tx('assets/grass.jpg'),...[0,1,2,3,4].map(i=>tx('assets/imp'+i+'.png'))]);
 grass.encoding=THREE.LinearEncoding;grass.wrapS=grass.wrapT=THREE.RepeatWrapping;_dt=grass;
 const names={},T={};for(const m of j){names['leaf_'+m.leaf+'.png']=1;names['bark_'+m.bark+'.jpg']=1;}await Promise.all(Object.keys(names).map(async n=>{T[n]=await tx('assets/'+n);}));
 const dec=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer);};
 const mk=(g,crown)=>{const P=dec(g.p,Int16Array),U=dec(g.u,Int16Array),n=P.length/3,pos=new Float32Array(n*3),uv=new Float32Array(n*2),nor=new Float32Array(n*3);for(let i=0;i<n*3;i++)pos[i]=P[i]/8000;for(let i=0;i<n*2;i++)uv[i]=U[i]/4000;
  if(g.n){const N=dec(g.n,Int8Array);for(let i=0;i<n*3;i++)nor[i]=N[i]/127;}else for(let i=0;i<n;i++){const x=pos[i*3]-crown[0],y=(pos[i*3+1]-crown[1])*.6+.12,z=pos[i*3+2]-crown[2],l=Math.hypot(x,y,z)||1;nor[i*3]=x/l;nor[i*3+1]=y/l;nor[i*3+2]=z/l;}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.BufferAttribute(uv,2));ge.setAttribute('normal',new THREE.BufferAttribute(nor,3));ge.setIndex(new THREE.BufferAttribute(dec(g.i,g.i32?Uint32Array:Uint16Array),1));return ge;};
 const mod=j.map(m=>{const lt=T['leaf_'+m.leaf+'.png'],bt=T['bark_'+m.bark+'.jpg'];bt.wrapS=bt.wrapT=THREE.RepeatWrapping;return{w:m.w,bg:mk(m.b),lg:mk(m.l,m.crown),bm:new THREE.MeshLambertMaterial({map:bt,color:0x8a8078}),lm:new THREE.MeshLambertMaterial({map:lt,alphaTest:m.alphaTest,side:THREE.DoubleSide,color:0xa9b29a}),ld:new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:lt,alphaTest:m.alphaTest})};});
 return TA={imp,mod};
}
function quadGeo(){
 if(_qg)return _qg;const P=[],U=[],N=[],I=[];for(let q=0;q<3;q++){const a=q*Math.PI/3,cx=Math.cos(a)*.5,cz=Math.sin(a)*.5,b=q*4;P.push(-cx,0,-cz,cx,0,cz,cx,1,cz,-cx,1,-cz);U.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)N.push(0,1,0);I.push(b,b+1,b+2,b,b+2,b+3);}
 _qg=new THREE.BufferGeometry();_qg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));_qg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));_qg.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));_qg.setIndex(I);return _qg;
}
function detailTex(){return _dt;}
function resize(){if(!R3)return;const w=$('game').clientWidth||innerWidth,h=$('game').clientHeight||innerHeight;R3.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?62:48;cam.updateProjectionMatrix();if(bar){bar.c.aspect=w/h;bar.c.fov=w<h?78:62;bar.c.updateProjectionMatrix();}if($('map').classList.contains('show'))drawMap();}
function groundMat(cv,W,D){const tx=new THREE.CanvasTexture(cv);tx.anisotropy=Math.min(8,R3.capabilities.getMaxAnisotropy());tx.encoding=THREE.sRGBEncoding;
 const tm=new THREE.MeshStandardMaterial({map:tx,roughness:1,metalness:0}),dsc=new THREE.Vector2(W/2.3,D/2.3);tm.onBeforeCompile=sh=>{sh.uniforms.dt={value:detailTex()};sh.uniforms.ds={value:dsc};sh.fragmentShader=sh.fragmentShader.replace('uniform float opacity;','uniform float opacity;uniform sampler2D dt;uniform vec2 ds;').replace('#include <map_fragment>','#include <map_fragment>\n vec4 dd=texture2D(dt,vUv*ds);float d2=texture2D(dt,vUv*ds*.11).g;diffuseColor.rgb*=mix(.70,1.26,dd.r)*mix(.84,1.14,d2);');};return tm;}
function mergeMesh(parts){let n=0;const gs=parts.map(p=>{const g=p.geo.index?p.geo.toNonIndexed():p.geo;g.applyMatrix4(p.m);n+=g.attributes.position.count;return g;}),pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),c=new THREE.Color();let o=0;
 gs.forEach((g,i)=>{const k=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);c.setHex(parts[i].color);for(let q=0;q<k;q++){col[(o+q)*3]=c.r;col[(o+q)*3+1]=c.g;col[(o+q)*3+2]=c.b;}o+=k;g.dispose();});
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('normal',new THREE.BufferAttribute(nor,3));ge.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(ge,new THREE.MeshLambertMaterial({vertexColors:true}));m.castShadow=true;m.frustumCulled=false;return m;}
let courseGrp=null;
// Coach's Corner as seen from the course: the bar wing, the rest of the clubhouse, chimney, wrap-around patio with fence and umbrellas.
// Built in metres to match the walk-around bar, then scaled to yards and set on the real clubhouse footprint.
function mkClubhouse(y0){
 const P=[],N=[],C=[],col=new THREE.Color(),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),nm=new THREE.Matrix3();
 const put=(geo,c,x,y,z,sx,sy,sz,ry)=>{const g=geo.index?geo.toNonIndexed():geo;q.setFromAxisAngle(v.set(0,1,0),ry||0);m4.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(sx,sy,sz));nm.getNormalMatrix(m4);col.setHex(c);const p=g.attributes.position,n=g.attributes.normal,a=new THREE.Vector3();
  for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i).applyMatrix4(m4);P.push(a.x,a.y,a.z);a.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(a.x,a.y,a.z);C.push(col.r,col.g,col.b);}};
 const ub=new THREE.BoxGeometry(1,1,1),cone=new THREE.ConeGeometry(1,1,8),cyl=new THREE.CylinderGeometry(1,1,1,6),B=(c,w,h,d,x,y,z,ry)=>put(ub,c,x,y,z,w,h,d,ry);
 const BR=0x9a5a44,RF=0x3a3a3c,TR=0xe9e4d6,GL=0xbcd3df,PV=0xa7a399,IR=0x16181a,UM=0x1f4fa3;
 B(BR,14.4,3.6,20.4,0,1.8,0);B(RF,15.6,.3,21.6,0,3.75,0);B(RF,11,.5,17,0,4.1,0);          // bar wing
 B(BR,23.6,4.4,19,20,2.2,-.5);B(RF,24.8,.3,20.2,20,4.55,-.5);B(RF,18,.6,14,20,4.95,-.5);  // rest of the clubhouse
 B(BR,1.5,6.2,1.3,0,3.1,-10.85);B(0x1d4a33,1.2,.55,.06,0,3.7,-11.53);                      // chimney and its sign
 for(let z=-7.2;z<=8.9;z+=1.6){B(TR,.08,1.9,1.45,-7.24,1.35,z);B(GL,.1,1.7,1.25,-7.26,1.35,z);}   // west windows
 for(const x of [-5.6,-4,-2.4,2.4,5.6]){B(TR,1.45,1.9,.08,x,1.35,-10.24);B(GL,1.25,1.7,.1,x,1.35,-10.26);}
 B(0x2a2f33,.1,2.2,1.3,-7.26,1.1,-8.8);B(0x2a2f33,1.3,2.2,.1,4,1.1,-10.26);B(0x2a2f33,2.4,2.3,.1,-2.5,1.15,10.26);   // doors
 B(0x1d4a33,.08,.7,5.4,-7.28,2.85,-3.5);B(0x1d4a33,5.2,.8,.08,3,3.0,10.28);                // signs
 B(PV,11.8,.08,17,-13.1,.04,-8.5);B(PV,15.2,.08,6.8,.4,.04,-13.6);B(PV,16.2,.08,4.3,.1,.04,12.35);   // patio and front walk
 const fence=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1),ry=Math.atan2(x2-x1,z2-z1);for(const y of [.35,1.15])B(IR,.05,.05,l,(x1+x2)/2,y,(z1+z2)/2,ry);const n=Math.round(l/1.1);for(let i=0;i<=n;i++)B(IR,.05,1.25,.05,x1+(x2-x1)*i/n,.62,z1+(z2-z1)*i/n);};
 fence(-19,-17,-19,0);fence(-19,0,-7.2,0);fence(-19,-17,8,-17);fence(8,-17,8,-10.2);
 for(const [x,z] of [[-10.5,-5.5],[-14.5,-3],[-15.5,-8.5],[-11,-13.5],[-16,-14],[-4,-14],[1.2,-13.2],[5.6,-14.5]]){B(IR,1.1,.06,1.1,x,.74,z,.5);put(cyl,IR,x,1.25,z,.035,2.5,.035);put(cone,UM,x,2.62,z,1.5,.6,1.5);for(const a of [0,1.57,3.14,4.71])B(IR,.42,.46,.42,x+Math.cos(a)*.95,.23,z+Math.sin(a)*.95);}
 for(const [x,z] of [[-18.5,-16.5],[-18.5,-.5],[7.5,-16.5]]){B(0x5a3d22,.9,.5,.9,x,.25,z);B(0xc0261e,.6,.2,.6,x,.6,z);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(C),3));
 const o=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));o.castShadow=true;o.receiveShadow=true;const G=new THREE.Group();G.add(o);
 const lab=(txt,w,h,x,y,z,ry,bg,fg)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const k=c.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,c.width,c.height);k.fillStyle=fg;k.font='700 '+Math.round(c.height*.52)+'px "Barlow Condensed","Arial Narrow",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(txt,256,c.height/2+2,490);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));p.position.set(x,y,z);p.rotation.y=ry;G.add(p);};
 lab("COACH'S CORNER",5.2,.62,-7.33,2.85,-3.5,-Math.PI/2,'#1d4a33','#f2c230');lab("COACH'S CORNER",1.15,.5,0,3.7,-11.57,Math.PI,'#1d4a33','#f2c230');lab('FOX CREEK GOLF COURSE',5,.7,3,3.0,10.33,0,'#1d4a33','#f2c230');
 G.scale.setScalar(1.0936);G.position.set(258,y0+.05,87);return G;
}
function buildCourse(){
 // everything seen from every hole: whole-course ground, all houses and buildings, water, poles, out-of-bounds stakes, the other pins
 const geo=GEO[COURSE.id];if(courseGrp&&courseGrp.cid===COURSE.id)return;if(courseGrp)dispose(courseGrp);
 const G=new THREE.Group();G.cid=COURSE.id;const gr=geo.grid,gH=(x,z)=>gridH(gr,x,z),W=(gr.nx-1)*gr.s,D=(gr.nz-1)*gr.s,bb={minX:gr.x0,maxX:gr.x0+W,minZ:gr.z0,maxZ:gr.z0+D},m4=new THREE.Matrix4();
 const F={};for(const k of ['green','fairway','bunker','tee','water','bld','park','pitch'])F[k]=geo[k];
 const bd={bb,F,trees:[],paths:geo.path,roads:geo.road,houses:geo.house,aerial:geo.aerial,maxPx:2048};paintHole(bd);
 const step=4,nx=Math.ceil(W/step),nz=Math.ceil(D/step),pos=new Float32Array((nx+1)*(nz+1)*3),uv=new Float32Array((nx+1)*(nz+1)*2),ix=new Uint32Array(nx*nz*6);let p=0,u=0,q=0;
 for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){const x=bb.minX+W*k/nx,z=bb.minZ+D*j/nz;pos[p++]=x;pos[p++]=gH(x,z)-.16;pos[p++]=z;uv[u++]=k/nx;uv[u++]=1-j/nz;}
 for(let j=0;j<nz;j++)for(let k=0;k<nx;k++){const a=j*(nx+1)+k,c=a+nx+1;ix[q++]=a;ix[q++]=c;ix[q++]=a+1;ix[q++]=a+1;ix[q++]=c;ix[q++]=c+1;}
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.BufferAttribute(uv,2));ge.setIndex(new THREE.BufferAttribute(ix,1));ge.computeVertexNormals();
 const gm=groundMat(bd.tex,W,D);gm.polygonOffset=true;gm.polygonOffsetFactor=2;gm.polygonOffsetUnits=2;const back=new THREE.Mesh(ge,gm);back.receiveShadow=true;G.add(back);
 const wallC=[0x8a5a44,0xb9ad98,0x9c9c98,0xd8d2c4,0x7d4b3a,0xa89a84],roofC=[0x3a3a3c,0x4a3f38,0x2f3438],parts=[],rx=new THREE.Matrix4().makeRotationX(-Math.PI/2),at=y=>new THREE.Matrix4().makeTranslation(0,y,0).multiply(rx);
 const shp=P=>{const sh=new THREE.Shape();for(let k=0;k<P.p.length;k+=2)k?sh.lineTo(P.p[k],-P.p[k+1]):sh.moveTo(P.p[k],-P.p[k+1]);return sh;};
 const V=THREE.Vector3,up=new V(0,1,0),ccx=(bb.minX+bb.maxX)/2,ccz=(bb.minZ+bb.maxZ)/2;
 const slab=(w,h,d,px,py,pz,dx,dz,nx,nz,color)=>parts.push({geo:new THREE.BoxGeometry(w,h,d),color,m:new THREE.Matrix4().makeBasis(new V(dx,0,dz),up,new V(nx,0,nz)).setPosition(px,py,pz)});
 const bldg=(P,kind)=>{const sh=shp(P),cx=(P.x0+P.x1)/2,cz=(P.z0+P.z1)/2,hv=hash2(Math.round(P.x0),Math.round(P.z0),3),two=kind==='house'&&hash2(Math.round(P.x1),Math.round(P.z1),8)<.45,hh=kind==='shed'||kind==='garage'?2.6:kind==='house'?(two?5.8:3.3):kind==='church'?7:kind==='club'?4.4:5,y=gH(cx,cz)-.4,ins=Math.min(Math.min(P.x1-P.x0,P.z1-P.z0)*.4,4);
  parts.push({geo:new THREE.ExtrudeGeometry(sh,{depth:hh,bevelEnabled:false}),color:kind==='club'?0x8a5a44:wallC[Math.floor(hv*6)],m:at(y)});
  parts.push({geo:new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:ins*.6,bevelSize:ins,bevelOffset:.45-ins,bevelSegments:1}),color:roofC[Math.floor(hv*17)%3],m:at(y+hh)});
  if(kind==='house')parts.push({geo:new THREE.BoxGeometry(.8,2.2,.8),color:0x7d4b3a,m:new THREE.Matrix4().makeTranslation(cx+(hv-.5)*3,y+hh+ins*.6,cz+(hv*7%1-.5)*3)});
  if(kind==='shed')return;
  // walls: one entry per footprint edge, with its outward direction
  const pp=P.p,E=[];for(let k=0,j=pp.length-2;k<pp.length;j=k,k+=2){const ax=pp[j],az=pp[j+1],ex=pp[k]-ax,ez=pp[k+1]-az,l=Math.hypot(ex,ez);if(l<2.2)continue;const dx=ex/l,dz=ez/l;let nx=dz,nz=-dx;if(pip(P,ax+ex/2+nx*.4,az+ez/2+nz*.4)){nx=-nx;nz=-nz;}E.push({ax,az,dx,dz,nx,nz,l});}
  if(!E.length)return;const longest=E.reduce((a,b)=>b.l>a.l?b:a),tl=Math.hypot(ccx-cx,ccz-cz)||1,tcx=(ccx-cx)/tl,tcz=(ccz-cz)/tl,facing=E.filter(e=>e.l>4).reduce((a,b)=>(!a||b.nx*tcx+b.nz*tcz>a.nx*tcx+a.nz*tcz)?b:a,null),front=E.filter(e=>e!==facing).reduce((a,b)=>(!a||b.l>a.l)?b:a,null)||longest;
  for(const e of E){const n=Math.max(0,Math.floor((e.l-1.2)/2.9)),o=(e.l-(n-1)*2.9)/2;
   for(let q=0;q<n;q++){const t=o+q*2.9,wx=e.ax+e.dx*t,wz=e.az+e.dz*t,mid=Math.abs(t-e.l/2)<1.3;
    for(const fy of two?[1.55,4.3]:[1.55]){
     if(mid&&fy<2&&e===front&&kind!=='garage'){slab(1.25,2.25,.07,wx+e.nx*.03,y+1.12,wz+e.nz*.03,e.dx,e.dz,e.nx,e.nz,0xe9e6dc);slab(1.02,2.05,.09,wx+e.nx*.04,y+1.05,wz+e.nz*.04,e.dx,e.dz,e.nx,e.nz,0x5a3324);continue;}
     if(kind==='garage'){if(mid&&e===longest)slab(2.7,2.2,.08,wx+e.nx*.04,y+1.1,wz+e.nz*.04,e.dx,e.dz,e.nx,e.nz,0xdcdcd6);continue;}
     slab(1.35,1.35,.06,wx+e.nx*.03,y+fy,wz+e.nz*.03,e.dx,e.dz,e.nx,e.nz,0xeeece4);slab(1.1,1.1,.08,wx+e.nx*.04,y+fy,wz+e.nz*.04,e.dx,e.dz,e.nx,e.nz,0x27384a);slab(1.1,.05,.1,wx+e.nx*.045,y+fy,wz+e.nz*.045,e.dx,e.dz,e.nx,e.nz,0xeeece4);}}}
  if(kind==='house'&&facing){const e=facing,w=Math.min(e.l*.7,6.5),d=3.4,mx=e.ax+e.dx*e.l/2,mz=e.az+e.dz*e.l/2,dk=0x8b6a47,px=mx+e.nx*d/2,pz=mz+e.nz*d/2,gy=gH(px,pz);
   slab(w,.16,d,px,y+.95,pz,e.dx,e.dz,e.nx,e.nz,dk);slab(w,.07,.08,mx+e.nx*d,y+1.95,mz+e.nz*d,e.dx,e.dz,e.nx,e.nz,dk);
   for(const sg of [-1,1]){slab(.08,.07,d,px+e.dx*sg*w/2,y+1.95,pz+e.dz*sg*w/2,e.dx,e.dz,e.nx,e.nz,dk);for(const dd of [d,.15])slab(.14,2.4,.14,mx+e.dx*sg*(w/2-.1)+e.nx*dd,y+.8,mz+e.dz*sg*(w/2-.1)+e.nz*dd,e.dx,e.dz,e.nx,e.nz,dk);}
   for(let q=-3;q<=3;q++)slab(.05,1,.05,mx+e.dx*q*w/7+e.nx*d,y+1.45,mz+e.dz*q*w/7+e.nz*d,e.dx,e.dz,e.nx,e.nz,dk);
   slab(1.2,.9,1.2,mx+e.nx*(d+.6),y+.45,mz+e.nz*(d+.6),e.dx,e.dz,e.nx,e.nz,dk);}
 };
 for(const hs of geo.house)bldg(hs.P,hs.k);const isCH=B=>COURSE.id==='fox-creek'&&Math.abs((B.x0+B.x1)/2-272)<30&&Math.abs((B.z0+B.z1)/2-87)<30;for(const B of geo.bld)if(!isCH(B))bldg(B,'club');if(COURSE.id==='fox-creek')G.add(mkClubhouse(gH(258,87)));
 if(parts.length)G.add(mergeMesh(parts));
 const L=c=>new THREE.MeshLambertMaterial({color:c}),ib=(g,mat,list,fn)=>{if(!list.length)return;const im=new THREE.InstancedMesh(g,mat,list.length);list.forEach((v,n)=>{fn(v);im.setMatrixAt(n,m4);});im.castShadow=true;im.frustumCulled=false;G.add(im);};
 ib(new THREE.CylinderGeometry(.14,.18,11,7),L(0x5a4634),geo.pole,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+5.5,v[1]));
 ib(new THREE.BoxGeometry(2.4,.14,.14),L(0x5a4634),geo.pole,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+10.3,v[1]));
 ib(new THREE.CylinderGeometry(.35,.7,34,8),L(0x8d9499),geo.tower,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+17,v[1]));
 ib(new THREE.BoxGeometry(1.7,.5,.55),L(0x6b4a2c),geo.bench,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+.25,v[1]));
 const wv=[];for(const w of geo.wire)for(let k=0;k+3<w.length;k+=2)wv.push(w[k],gH(w[k],w[k+1])+10.4,w[k+1],w[k+2],gH(w[k+2],w[k+3])+10.4,w[k+3]);
 if(wv.length){const wl=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(wv,3)),new THREE.LineBasicMaterial({color:0x222222,transparent:true,opacity:.7}));wl.frustumCulled=false;G.add(wl);}
 const stk=[],cp=geo.cp.p;for(let k=0,j=cp.length-2;k<cp.length;j=k,k+=2){const dx=cp[k]-cp[j],dz=cp[k+1]-cp[j+1],n=Math.max(1,Math.round(Math.hypot(dx,dz)/22));for(let v=0;v<n;v++)stk.push([cp[j]+dx*v/n,cp[j+1]+dz*v/n]);}
 ib(new THREE.BoxGeometry(.12,1.1,.12),new THREE.MeshBasicMaterial({color:0xffffff}),stk,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+.55,v[1]));
 const cups=geo.holes.map(h=>h.cup);ib(new THREE.CylinderGeometry(.05,.05,2.4,6),new THREE.MeshBasicMaterial({color:0xf5f5f0}),cups,v=>m4.makeTranslation(v[0],gH(v[0],v[1])+1.2,v[1]));
 ib(new THREE.BoxGeometry(.8,.5,.04),new THREE.MeshBasicMaterial({color:0xd8412f}),cups,v=>m4.makeTranslation(v[0]+.42,gH(v[0],v[1])+2.14,v[1]));G.userData.pins={ims:G.children.slice(-2),hid:-1};
 const wm=new THREE.MeshPhongMaterial({color:0x1c6bc2,specular:0xe6f2ff,shininess:160,side:THREE.DoubleSide,transparent:true,opacity:.94});
 for(const P of geo.water){const sh=new THREE.Shape();for(let k=0;k<P.p.length;k+=2)k?sh.lineTo(P.p[k],P.p[k+1]):sh.moveTo(P.p[k],P.p[k+1]);const wg=new THREE.ShapeGeometry(sh),pa=wg.attributes.position,na=wg.attributes.normal;let lv=1e9;for(let k=0;k<pa.count;k++)lv=Math.min(lv,gH(pa.getX(k),pa.getY(k)));for(let k=0;k<pa.count;k++){const x=pa.getX(k),z=pa.getY(k);pa.setXYZ(k,x,Math.min(gH(x,z),lv+.7)+.07,z);na.setXYZ(k,0,1,0);}const wmesh=new THREE.Mesh(wg,wm);wmesh.receiveShadow=true;wmesh.frustumCulled=false;G.add(wmesh);}
 if(geo.lake){const L=geo.lake,far=9000,lk=new THREE.Mesh(new THREE.PlaneGeometry(far,far*2),new THREE.MeshBasicMaterial({color:0x2a78c8,fog:false}));lk.rotation.x=-Math.PI/2;lk.position.set(L.x-far/2+1,L.y+.05,(bb.minZ+bb.maxZ)/2);lk.frustumCulled=false;G.add(lk);}
 scene.add(G);courseGrp=G;
}
function dispose(o){if(!o)return;scene.remove(o);o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map)m.material.map.dispose();m.material.dispose();}});}
function buildScene(i){
 buildCourse();
 dispose(terrain);dispose(treeGrp);dispose(flagGrp);dispose(slopeL);dispose(flowM);
 hole=buildHole(i);paintHole(hole);const b=hole.bb,step=2,nx=Math.ceil((b.maxX-b.minX)/step),nz=Math.ceil((b.maxZ-b.minZ)/step),W=b.maxX-b.minX,D=b.maxZ-b.minZ;
 const pos=new Float32Array((nx+1)*(nz+1)*3),uv=new Float32Array((nx+1)*(nz+1)*2),ix=new Uint32Array(nx*nz*6);let p=0,u=0,q=0;
 let minH=1e9;for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){const x=b.minX+W*k/nx,z=b.minZ+D*j/nz,hh=hole.H(x,z);if(hh<minH)minH=hh;pos[p++]=x;pos[p++]=hh;pos[p++]=z;uv[u++]=k/nx;uv[u++]=1-j/nz;}
 for(let j=0;j<nz;j++)for(let k=0;k<nx;k++){const a=j*(nx+1)+k,c=a+nx+1;ix[q++]=a;ix[q++]=c;ix[q++]=a+1;ix[q++]=a+1;ix[q++]=c;ix[q++]=c+1;}
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.BufferAttribute(uv,2));ge.setIndex(new THREE.BufferAttribute(ix,1));ge.computeVertexNormals();
 const tm=groundMat(hole.tex,W,D);
 terrain=new THREE.Mesh(ge,tm);terrain.receiveShadow=true;scene.add(terrain);
 // surrounding ground so the horizon is never empty
 const skirt=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),new THREE.MeshLambertMaterial({color:0x1d3312}));skirt.rotation.x=-Math.PI/2;skirt.position.set((b.minX+b.maxX)/2,minH-4,(b.minZ+b.maxZ)/2);terrain.add(skirt);
 treeGrp=new THREE.Group();const m4=new THREE.Matrix4(),col=new THREE.Color(),qq=new THREE.Quaternion(),upv=new THREE.Vector3(0,1,0),V3=THREE.Vector3,T=hole.trees;
 T.forEach(t=>{t.v=t.t?Math.floor(t.c*2.999):3+Math.floor(t.c*1.999);t.d=polyDist(hole.C,t.x,t.z);});
 T.forEach(t=>{if(t.near)t.d=-1;});let near=[],far=T;if(HQ()){const so=T.slice().sort((a,b)=>a.d-b.d);near=so.slice(0,240);far=so.slice(240);}
 const blob=(geo,list,fn)=>{if(!list.length)return;const im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),list.length);list.forEach((t,n)=>{fn(t,hole.H(t.x,t.z)-.3);im.setMatrixAt(n,m4);});im.castShadow=true;im.frustumCulled=false;treeGrp.add(im);};
 blob(new THREE.ConeGeometry(1,1,7),far.filter(t=>!t.t),(t,y)=>{m4.makeScale(t.r*.9,t.h*.85,t.r*.9).setPosition(t.x,y+t.h*.575,t.z);});
 blob(new THREE.IcosahedronGeometry(1,1),far.filter(t=>t.t),(t,y)=>{m4.makeScale(t.r*1.1,t.h*.3,t.r*1.1).setPosition(t.x,y+t.h*.62,t.z);});
 const place=(im,list,tint)=>{im.frustumCulled=false;list.forEach((t,n)=>{qq.setFromAxisAngle(upv,t.c*6.28);const wz=clamp(2.3*t.r/TA.mod[t.v].w,.42*t.h,1.1*t.h);m4.compose(new V3(t.x,hole.H(t.x,t.z)-.15,t.z),qq,new V3(wz,t.h,wz));im.setMatrixAt(n,m4);if(tint){const k=.8+((t.c*7)%1)*.2;col.setRGB(k,k,k*.95);im.setColorAt(n,col);}});treeGrp.add(im);};
 for(let v=0;v<5;v++){const fl=far.filter(t=>t.v===v),nl=near.filter(t=>t.v===v);
  if(fl.length)place(new THREE.InstancedMesh(quadGeo(),new THREE.MeshLambertMaterial({map:TA.imp[v],alphaTest:.4,side:THREE.DoubleSide}),fl.length),fl,true);
  if(nl.length){const M=TA.mod[v],bi=new THREE.InstancedMesh(M.bg,M.bm,nl.length),li=new THREE.InstancedMesh(M.lg,M.lm,nl.length);bi.castShadow=li.castShadow=true;li.customDepthMaterial=M.ld;place(bi,nl);place(li,nl);}}
 {const L=c=>new THREE.MeshLambertMaterial({color:c}),G=treeGrp;
  const put=(geo,mat,x,y,z,ry,sh)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);if(ry)o.rotation.y=ry;o.castShadow=sh!==false;G.add(o);return o;};
  if(hole.tees){const hd0=GEO[COURSE.id].holes[i].c[1];for(const k of ['g','w','r']){const t=hole.tees[k],dx=hd0[0]-t[0],dz=hd0[1]-t[1],l=Math.hypot(dx,dz)||1,px=-dz/l*2.2,pz=dx/l*2.2;for(const sg of [-1,1])put(new THREE.SphereGeometry(.075,10,8),L((COURSE.tc&&COURSE.tc[k])||TEES[k][1]),t[0]+px*sg,hole.H(t[0]+px*sg,t[1]+pz*sg)+.075,t[1]+pz*sg);}}
  const prism=(w,h,d)=>{const g=new THREE.CylinderGeometry(1,1,1,3,1,false,Math.PI/2);g.rotateX(Math.PI/2);g.scale(w/1.732,h/1.5,d);g.translate(0,h/3,0);return g;};
  for(const m of hole.marks){const y=hole.H(m.x,m.z),ry=m.rot||0,cs=Math.cos(ry),sn=Math.sin(ry);
   if(m.type==='flagpole'){put(new THREE.CylinderGeometry(.06,.09,9,8),L(0xd8dcdf),m.x,y+4.5,m.z);const fc=document.createElement('canvas');fc.width=96;fc.height=60;const k=fc.getContext('2d');for(let i=0;i<13;i++){k.fillStyle=i%2?'#f3f3f0':'#b22234';k.fillRect(0,i*60/13,96,60/13+1);}k.fillStyle='#2a3a6e';k.fillRect(0,0,40,32);k.fillStyle='#fff';for(let a=0;a<5;a++)for(let b=0;b<6;b++)k.fillRect(3+b*6.2,3+a*6,2,2);const ft=new THREE.CanvasTexture(fc);ft.encoding=THREE.sRGBEncoding;put(new THREE.PlaneGeometry(1.9,1.15),new THREE.MeshBasicMaterial({map:ft,side:THREE.DoubleSide}),m.x+cs*.98,y+8.3,m.z-sn*.98,ry);}
   else if(m.type==='powerbox'){put(new THREE.BoxGeometry(1.5,.12,1.1),L(0x9a9a94),m.x,y+.06,m.z,ry);put(new THREE.BoxGeometry(1.2,1.35,.8),L(0x2f4a3a),m.x,y+.78,m.z,ry);}
   else if(m.type==='shed'){put(new THREE.BoxGeometry(3.4,2.4,2.8),L(0xb9ad98),m.x,y+1.2,m.z,ry);put(prism(3.2,1.3,3.7),L(0x3a3a3c),m.x,y+2.4,m.z,ry+Math.PI/2);}
   else if(m.type==='house'){put(new THREE.BoxGeometry(11,3.4,8),L(0x8a5a44),m.x,y+1.7,m.z,ry);put(prism(9,2.6,11.6),L(0x3a3a3c),m.x,y+3.4,m.z,ry+Math.PI/2);}
   else if(m.type==='greenhouse'){put(new THREE.BoxGeometry(14,2.4,7),new THREE.MeshLambertMaterial({color:0xdfeee6,transparent:true,opacity:.75}),m.x,y+1.2,m.z,ry);put(prism(7.6,1.7,14.2),new THREE.MeshLambertMaterial({color:0xeaf5ef,transparent:true,opacity:.7}),m.x,y+2.4,m.z,ry+Math.PI/2);}
   else if(m.type==='fence'){put(new THREE.BoxGeometry(10,.08,.06),L(0x7a7f84),m.x,y+1.25,m.z,ry);put(new THREE.BoxGeometry(10,1.2,.03),new THREE.MeshLambertMaterial({color:0x8a9096,transparent:true,opacity:.35}),m.x,y+.62,m.z,ry,false);for(let q=-2;q<=2;q++)put(new THREE.CylinderGeometry(.04,.04,1.3,6),L(0x7a7f84),m.x+cs*q*2.5,y+.65,m.z-sn*q*2.5);}
   else if(m.type==='bell'){const wd=L(0x7a5a3a);put(new THREE.CylinderGeometry(.07,.08,1.45,8),wd,m.x,y+.72,m.z);put(new THREE.BoxGeometry(.55,.5,.05),wd,m.x-sn*.17,y+1.7,m.z-cs*.17,ry);for(const q of [-1,1])put(new THREE.BoxGeometry(.05,.5,.36),wd,m.x+cs*q*.26,y+1.7,m.z-sn*q*.26,ry);put(new THREE.BoxGeometry(.55,.05,.36),wd,m.x,y+1.47,m.z,ry);put(prism(.5,.22,.72),L(0x4a3626),m.x,y+1.95,m.z,ry);put(new THREE.CylinderGeometry(.04,.11,.2,10),new THREE.MeshLambertMaterial({color:0xc9a227,emissive:0x3a2c00}),m.x,y+1.72,m.z);put(new THREE.SphereGeometry(.03,6,5),L(0x3a2c00),m.x,y+1.6,m.z);}
   else if(m.type==='bench')put(new THREE.BoxGeometry(1.7,.5,.55),L(0x6b4a2c),m.x,y+.25,m.z,ry);
   else if(m.type==='flowers'){const fl=[];for(let a=0;a<60;a++)fl.push([m.x+(hash2(a,1,9)-.5)*5.5,m.z+(hash2(a,2,9)-.5)*3,a]);const im=new THREE.InstancedMesh(new THREE.SphereGeometry(.16,6,5),L(0xffffff),60);fl.forEach((q,n)=>{m4.makeTranslation(q[0],hole.H(q[0],q[1])+.3,q[1]);im.setMatrixAt(n,m4);col.setHSL([0,.08,.14,.83,.92][n%5],.85,.55);im.setColorAt(n,col);});im.frustumCulled=false;G.add(im);put(new THREE.BoxGeometry(6,.18,3.5),L(0x3b2a1c),m.x,y+.09,m.z,0,false);}}
 }
 scene.add(treeGrp);
 flagGrp=new THREE.Group();const cy=hole.H(hole.cup.x,hole.cup.z);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.4,6),new THREE.MeshBasicMaterial({color:0xf5f5f0}));pole.position.y=1.2;pole.castShadow=true;
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(.75,.5),new THREE.MeshBasicMaterial({color:0xd8412f,side:THREE.DoubleSide}));fl.position.set(.38,2.14,0);
 const cupM=new THREE.Mesh(new THREE.CircleGeometry(.1,18),new THREE.MeshBasicMaterial({color:0x101510}));cupM.rotation.x=-Math.PI/2;cupM.position.y=.02;
 flagGrp.add(pole,fl,cupM);flagGrp.userData.stick=[pole,fl];flagGrp.position.set(hole.cup.x,cy,hole.cup.z);scene.add(flagGrp);
 const sl=[],g=hole.green;for(let x=g.x0;x<=g.x1;x+=2.2)for(let z=g.z0;z<=g.z1;z+=2.2){if(!pip(g,x,z)||edgeD(g,x,z)<.8)continue;const gx=(hole.H(x+.3,z)-hole.H(x-.3,z))/.6,gz=(hole.H(x,z+.3)-hole.H(x,z-.3))/.6,m=Math.hypot(gx,gz);if(m<.004)continue;const l=Math.min(1.9,m*55),y=hole.H(x,z)+.06,x2=x-gx/m*l,z2=z-gz/m*l;const y2=hole.H(x2,z2)+.06,ux=-gx/m,uz=-gz/m,hl=Math.min(.45,l*.4);sl.push(x,y,z,x2,y2,z2,x2,y2,z2,x2-(ux*.8+uz*.6)*hl,y2,z2-(uz*.8-ux*.6)*hl,x2,y2,z2,x2-(ux*.8-uz*.6)*hl,y2,z2-(uz*.8+ux*.6)*hl);}
 slopeL=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(sl),3)),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.42}));scene.add(slopeL);
 flowD=[];{const g=hole.green;for(let x=g.x0;x<=g.x1;x+=1.7)for(let z=g.z0;z<=g.z1;z+=1.7){if(!pip(g,x,z)||edgeD(g,x,z)<.7)continue;const gx=(hole.H(x+.3,z)-hole.H(x-.3,z))/.6,gz=(hole.H(x,z+.3)-hole.H(x,z-.3))/.6,m=Math.hypot(gx,gz);if(m<.003)continue;flowD.push([x,z,-gx/m,-gz/m,m]);}}
 flowM=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(Math.max(1,flowD.length)*3),3)),new THREE.PointsMaterial({color:0xffffff,size:.22,transparent:true,opacity:.9,depthWrite:false}));flowM.frustumCulled=false;scene.add(flowM);
}
function loadHole(i){
 buildScene(i);cartReset(true);avInit();
 resolveWx();applyWx();const wr=rng(Date.now()&0xffff),mph=Math.max(0,Math.round(WX.wind*(.8+wr()*.4))),to=(WX.dir+180+(wr()-.5)*24)*Math.PI/180;wind={x:Math.sin(to)*mph*MPH,z:-Math.cos(to)*mph*MPH,mph};reading=false;
 strokes=0;ball.x=hole.tee.x;ball.z=hole.tee.z;ball.y=hole.H(ball.x,ball.z);camP=null;
 $('hHole').textContent='Hole '+(i+1);$('hInfo').textContent='Par '+hole.par+' · '+hole.L+' yd · Hcp '+COURSE.hcp[i];
 atRest(true);gpSend();
 if(store.autoFly!==false&&!tour)startFly();
}
const pinDist=()=>Math.hypot(hole.cup.x-ball.x,hole.cup.z-ball.z);
function atRest(first){
 st='aim';lie=first?'tee':hole.surf(ball.x,ball.z);ball.y=hole.H(ball.x,ball.z);pinD=pinDist();
 if(!first&&strokes>0&&!SIMTRIAL&&lie==='green'&&pinD*3<=(DIFFP.gim[DF()]||0)){strokes++;toast('Tap-in from '+(pinD*36<11.5?Math.round(pinD*36)+' in':(pinD*3).toFixed(1)+' ft'),1800);return holed(strokes);}
 const reach=CLUBS[0].c*SURF[lie].lie*1.02;let tx=hole.cup.x,tz=hole.cup.z;
 if(pinD>reach){polyDist(hole.C,ball.x,ball.z);const t=polyAt(hole.C,Math.min(hole.C.len,_ps+235));tx=t.x;tz=t.z;}
 aim=Math.atan2(tx-ball.x,tz-ball.z);const d=Math.hypot(tx-ball.x,tz-ball.z);
 if(lie==='green'||(lie==='fringe'&&pinD<18))club=PUTTER;else{club=0;for(let k=PUTTER-1;k>=0;k--)if(CLUBS[k].c*SURF[lie].lie>=d*.985){club=k;break;}if(first&&hole.par>3)club=0;}
 maxPutt=clamp(pinD*1.5,3,75);putP=0;ppull=null;putOn=false;tracer.geometry.setDrawRange(0,0);
 if(CLUBS[club].putt&&!SIM&&!putHint&&st==='aim'){putHint=true;toast('Pull back for pace, slide sideways for line. When the hole lights up, let go as the marker crosses the centre.',6000);}
 meter.pos=0;$('mFill').style.width='0';$('mMark').style.display='none';$('dMark').style.display='none';$('dirm').classList.remove('live');$('swing').textContent=CLUBS[club].putt?'Pull back to putt':'Tap to swing';$('swing').disabled=false;
 hud();
}
function clubMax(){return CLUBS[club].putt?maxPutt:CLUBS[club].c*(lie==='bunker'&&club>=9?.9:SURF[lie].lie);}
const mPct=p=>((p+.12)/1.24*100)+'%';
// Tags in the scene (distance and elevation on the pin, what the aim point lands on) and a slope grid coloured by steepness.
let gridL=null;const _tv=new THREE.Vector3();
function tagAt(e,x,y,z,html){if(!html){e.style.display='none';return;}_tv.set(x,y,z).project(cam);const c=R3.domElement,W=c.clientWidth,H=c.clientHeight,px=(_tv.x+1)/2*W,py=(1-_tv.y)/2*H;if(_tv.z>1||px<30||px>W-30||py<70||py>H-250){e.style.display='none';return;}if(e._h!==html){e._h=html;e.innerHTML=html;}e.style.display='block';e.style.left=px.toFixed(0)+'px';e.style.top=py.toFixed(0)+'px';}
function tagFrame(){const tp=$('tagPin'),ta=$('tagAim');if(!tp)return;const on=hole&&!fly&&!tour&&mode!=='bar'&&(st==='aim'||st==='m1'||st==='m2')&&!(gp&&gp.watchPid);if(!on){tp.style.display=ta.style.display='none';return;}
 const c=hole.cup,hc=hole.H(c.x,c.z),putt=CLUBS[club].putt,dy=hc-ball.y,ar=dy>0?'▲':'▼',el=putt?Math.round(Math.abs(dy)*36)+' in':Math.round(Math.abs(dy)*3)+' ft',has=putt?Math.abs(dy)*36>=1:Math.abs(dy)*3>=1;
 tagAt(tp,c.x,hc+(putt?1.1:3.4),c.z,'<b>'+(putt||(pinD<40&&(lie==='green'||lie==='fringe'))?(pinD*3).toFixed(pinD<4?1:0)+' ft':Math.round(pinD)+' yd')+'</b>'+(has?ar+' '+el:'level'));
 const rx=ring.position.x,rz=ring.position.z,left=Math.hypot(c.x-rx,c.z-rz);if(putt){ta.style.display='none';}else{const sf=hole.surf(rx,rz),d=Math.hypot(rx-ball.x,rz-ball.z);tagAt(ta,rx,hole.H(rx,rz),rz,'<b>'+Math.round(d)+' yd</b>'+(SURF[sf]?SURF[sf].n:'')+' · '+(left<1.5?'at the pin':Math.round(left)+' yd to pin'));}}
function gridFrame(show){if(!hole||!scene)return;if(!gridL){gridL=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.88,depthWrite:false}));gridL.renderOrder=3;gridL.userData.h=-1;}
 if(gridL.parent!==scene)scene.add(gridL);if(gridL.userData.h!==hole.idx||gridL.userData.c!==COURSE.id){gridL.userData.h=hole.idx;gridL.userData.c=COURSE.id;const g=hole.green,P=[],C=[],S=1.5,x0=Math.floor((g.x0-4)/S)*S,x1=g.x1+4,z0=Math.floor((g.z0-4)/S)*S,z1=g.z1+4,ok=(x,z)=>{const f=hole.surf(x,z);return f==='green'||f==='fringe';},
   col=(x,z)=>{const e=.6,sx=(hole.H(x+e,z)-hole.H(x-e,z))/(2*e),sz=(hole.H(x,z+e)-hole.H(x,z-e))/(2*e);let m=Math.hypot(sx,sz);if(m>.02)m=.02+(m-.02)*.35;return m<.008?[1,1,1]:m<.016?[.98,.9,.42]:m<.026?[.96,.62,.25]:[.9,.3,.22];},
   seg=(ax,az,bx,bz)=>{const mx=(ax+bx)/2,mz=(az+bz)/2;if(!ok(mx,mz))return;const k=col(mx,mz);P.push(ax,hole.H(ax,az)+.07,az,bx,hole.H(bx,bz)+.07,bz);C.push(k[0],k[1],k[2],k[0],k[1],k[2]);};
  for(let x=x0;x<=x1;x+=S)for(let z=z0;z<=z1;z+=S){seg(x,z,x+S,z);seg(x,z,x,z+S);}
  gridL.geometry.dispose();gridL.geometry=new THREE.BufferGeometry();gridL.geometry.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gridL.geometry.setAttribute('color',new THREE.Float32BufferAttribute(C,3));}
 gridL.visible=!!show;}
// (putt read helpers)
// Putt read: roll the putt in the head, with no scatter, to find the pace that finishes about a foot past the hole and the line that holds.
let PR=null,PRbusy=false,ptT=0,ptLast=0,putP=0,putOn=false,putHint=false,pvT=0,pvLast=0,ppull=null,putRib=null;
// Pull-back putting: while the ppull is held the line drifts a little from side to side, more on the harder tiers; let go when the hole is lit.
// The flagstick comes out while you putt from the green: hide this hole's stick in the course-wide set of pins.
function pinHide(i){const P=courseGrp&&courseGrp.userData.pins;if(!P||P.hid===i)return;const M=new THREE.Matrix4();if(P.hid>=0&&P.keep)P.ims.forEach((im,k)=>{im.setMatrixAt(P.hid,P.keep[k]);im.instanceMatrix.needsUpdate=true;});P.keep=null;if(i>=0&&i<P.ims[0].count){P.keep=P.ims.map(im=>{const o=new THREE.Matrix4();im.getMatrixAt(i,o);im.setMatrixAt(i,M.makeScale(0,0,0));im.instanceMatrix.needsUpdate=true;return o;});}P.hid=i;}
const NEEDT={easy:3.4,std:2.7,tour:2.1};
// The putt line never moves while you aim. Once the pull is on, a marker sweeps the release bar; let go as it crosses the centre.
function needleX(){if(!ppull||!ppull.tn)return 0;const ph=((performance.now()-ppull.tn)/1000/(NEEDT[DF()]||2.7)+.25)%1;return ph<.5?-1+ph*4:3-ph*4;}
function needleErr(x){const e=clamp(x/dirZ(),-3,3),a=Math.abs(e);return Math.sign(e)*(a<1?a*.3:.3+(a-1)*1.1);}
function swayNow(){return 0;}
function puttTry(a,p,rec,cup){const sv={x:ball.x,y:ball.y,z:ball.z,st,strokes,lie,club,pinD,aim,shot,maxPutt,treeHit,S:SIM},mx=clubMax(),ux=(hole.cup.x-sv.x)/Math.max(.01,sv.pinD),uz=(hole.cup.z-sv.z)/Math.max(.01,sv.pinD);
 SIM=SIMDET=SIMTRIAL=true;SIMNOCUP=!cup;shot={cn:'Putter',pw:p,fromX:ball.x,fromZ:ball.z,putt:true,la:0,first:true,side:0,kl:0,lastDry:{x:ball.x,z:ball.z},n:0,grip:0,spin:0,rpm:0};
 const v=Math.sqrt(2*SURF.green.mu*G*p*mx);ball.vx=Math.sin(a)*v;ball.vz=Math.cos(a)*v;ball.vy=0;st='roll';let k=0,cross=null,ex=ball.x,ez=ball.z;const pts=rec?[[ball.x,ball.z]]:null;
 try{while(st==='roll'&&k++<120*45){if(hole.surf(ball.x,ball.z)==='water')break;step(1/120);if(st==='roll'||k<3){ex=ball.x;ez=ball.z;}if(pts&&k%5===0&&st==='roll')pts.push([ball.x,ball.z]);if(cross==null&&(ex-sv.x)*ux+(ez-sv.z)*uz>=sv.pinD)cross=-(ex-sv.x)*uz+(ez-sv.z)*ux;}}catch(e){}
 const inCup=st==='holed';if(pts)pts.push(inCup?[hole.cup.x,hole.cup.z]:[ex,ez]);const r={holed:inCup,went:(ex-sv.x)*ux+(ez-sv.z)*uz,cross:cross==null?-(ex-sv.x)*uz+(ez-sv.z)*ux:cross,short:cross==null,pts};
 SIMDET=SIMTRIAL=SIMNOCUP=false;SIM=sv.S;ball.x=sv.x;ball.y=sv.y;ball.z=sv.z;ball.vx=ball.vy=ball.vz=0;st=sv.st;strokes=sv.strokes;lie=sv.lie;club=sv.club;pinD=sv.pinD;aim=sv.aim;shot=sv.shot;maxPutt=sv.maxPutt;treeHit=sv.treeHit;return r;}
function puttRead(){if(!hole||SIM||PRbusy||!CLUBS[club].putt||st!=='aim'||pinD<.25)return CLUBS[club].putt?PR:null;const key=hole.idx+'|'+ball.x.toFixed(2)+'|'+ball.z.toFixed(2)+'|'+maxPutt.toFixed(2);if(PR&&PR.key===key)return PR;PRbusy=true;
 try{const mx=clubMax(),a0=Math.atan2(hole.cup.x-ball.x,hole.cup.z-ball.z),want=pinD+.4;let a=a0,p=Math.min(1.08,want/mx);
  for(let q=0;q<7;q++){const r=puttTry(a,p);p=clamp(p*Math.pow(want/Math.max(.2,r.went),.9),.03,1.1);a+=Math.atan2(r.cross,pinD)*.85;}
  const off=a-a0;PR={key,need:p,aim:a,plays:Math.max(.3,p*mx-.4),breakIn:Math.tan(off)*pinD*36,elIn:(hole.H(hole.cup.x,hole.cup.z)-hole.H(ball.x,ball.z))*36};}catch(e){PR=null;}PRbusy=false;return PR;}
function hud(){
 const c=CLUBS[club],mx=clubMax();$('cName').textContent=c.n;$('cInfo').textContent=c.putt?'up to '+Math.round(mx*3)+' ft':Math.round(mx)+' yd'+(SURF[lie].lie<1?' from this lie':'')+' · '+(Math.round(spinOf(1)/100)/10).toFixed(1)+'k rpm';
 const el=Math.round((hole.H(hole.cup.x,hole.cup.z)-ball.y)*3);
 $('hDist').textContent=pinD<40&&(lie==='green'||lie==='fringe')?(pinD*3).toFixed(pinD<4?1:0)+' ft':Math.round(pinD)+' yd';
 {const pi=Math.round((hole.H(hole.cup.x,hole.cup.z)-ball.y)*36);$('hLie').textContent=SURF[lie].n+(c.putt&&(lie==='green'||lie==='fringe')?' · '+(Math.abs(pi)<1?'level':(pi>0?'up ':'down ')+Math.abs(pi)+' in'):Math.abs(el)>=1?' · '+(el>0?'up ':'down ')+Math.abs(el)+' ft':'');}
 $('hShot').textContent='Shot '+(strokes+1);
 const cur=store.cur,done=cur.scores.reduce((a,b)=>a+b,0)-parOf(cur.holes[0],cur.holes[0]+cur.scores.length);$('hTot').textContent=cur.name+' · '+(done===0?'Even':fmtPar(done));
 const pr=c.putt&&st==='aim'?puttRead():null,need=pr?pr.need:pinD/mx;{const e=$('hRead');if(e){if(pr&&(lie==='green'||lie==='fringe')){const b=Math.round(Math.abs(pr.breakIn)),pf=pr.plays*3;e.style.display='block';e.textContent='Plays '+(pf<10?pf.toFixed(1):Math.round(pf))+' ft · '+(b<1?'aim straight':'aim '+(b>=18?(b/12).toFixed(1)+' ft ':b+' in ')+(pr.breakIn>0?'left':'right'));}else e.style.display='none';}}
 $('mNeed').style.display=!c.putt&&need<=1.08?'':'none';$('mNeed').style.left=mPct(Math.min(need,1.08));
 {const dl=document.querySelector('#dirm .mlab');if(dl)dl.textContent=c.putt?'Release':'Direction';}{const ml=document.querySelector('#meter .mlab');if(ml)ml.textContent=c.putt?'Pace':'Distance';}
 if(c.putt&&st==='aim'){$('mFill').style.width=putP>0?mPct(putP):'0';$('mMark').style.display=putP>0?'block':'none';$('mMark').style.left=mPct(putP);}
 {const dz=dirZ();$('dZone').style.left=(50-dz*50)+'%';$('dZone').style.width=(dz*100)+'%';}shapeUI();
 const fx=Math.sin(aim),fz=Math.cos(aim),wr=wind.x*-fz+wind.z*fx,wf=wind.x*fx+wind.z*fz;$('windArrow').style.transform='rotate('+Math.atan2(wr,wf)*180/Math.PI+'deg)';$('hWind').textContent=wind.mph+' mph · '+WX.label;
 $('bellBtn').style.display=bellsNear(70).length?'':'none';
 aimGeo();
}
function aimGeo(){
 const mx=clubMax(),len=CLUBS[club].putt?Math.min(mx,pinD*1.15+1):mx,a=aimLine.geometry.attributes.position,fx=Math.sin(aim),fz=Math.cos(aim);
 let ex=ball.x+fx*len,ez=ball.z+fz*len;
 if(shapeK()){const Q=launch(1,0),P=simFlight(Q.a,Q.sp,Q.r,Q.kl,Q.side,ball.x,ball.z),n=P.length-1;for(let i=0;i<40;i++){const q=P[Math.round(n*i/39)];a.setXYZ(i,q[0],Math.max(q[1],hole.H(q[0],q[2])+.18),q[2]);}ex=P[n][0];ez=P[n][2];}
 else if(!(CLUBS[club].putt&&st==='aim'&&!SIM&&pinD>.05)){for(let i=0;i<40;i++){const d=len*i/39,x=ball.x+fx*d,z=ball.z+fz*d;a.setXYZ(i,x,hole.H(x,z)+.18,z);}a.needsUpdate=true;}
 let on=false;
 if(CLUBS[club].putt&&st==='aim'&&!SIM&&!PRbusy&&pinD>.05&&putRib){const now=performance.now(),pulling=ppull&&putP>=.05;
  if(pulling&&now-pvLast<40){on=putOn;}
  else{pvLast=now;const tr=DF()==='tour';let P;
   if(pulling){const r=puttTry(aim+swayNow(),putP,true,true);P=r.pts;if(tr)P=P.slice(0,Math.max(2,Math.round(P.length*.55)));on=r.holed&&!tr;}
   else{const L=Math.min(pinD,6);P=[[ball.x,ball.z],[ball.x+fx*L,ball.z+fz*L]];}
   putOn=on;const g=putRib.geometry.attributes.position,N=48,n=P.length-1,w=pulling?.035:.02;let px=0,pz=1;
   for(let i=0;i<N;i++){const f=n*i/(N-1),k=Math.min(n-1,Math.floor(f)),t=f-k,q0=P[k],q1=P[k+1],x=q0[0]+(q1[0]-q0[0])*t,z=q0[1]+(q1[1]-q0[1])*t,dx=q1[0]-q0[0],dz=q1[1]-q0[1],l=Math.hypot(dx,dz);if(l>1e-5){px=-dz/l;pz=dx/l;}const y=hole.H(x,z)+.035;g.setXYZ(i*2,x+px*w,y,z+pz*w);g.setXYZ(i*2+1,x-px*w,y,z-pz*w);}
   g.needsUpdate=true;putRib.material.color.setHex(on?0xf2c230:0xffffff);putRib.material.opacity=pulling?.95:.5;
   {const b=$('swing');if(!b.classList.contains('wait'))b.textContent=pulling?(on?'Let go on the centre mark':tr?'Let go on the centre mark':'Adjust until the hole lights'):'Pull back to putt';}}}
 aimLine.material.color.setHex(on?0xf2c230:0xffffff);
 if(CLUBS[club].putt){ring.position.set(hole.cup.x,hole.H(hole.cup.x,hole.cup.z)+.05,hole.cup.z);const s=on?.15:.0001;ring.scale.set(s,s,s);}
 else{const x=ex,z=ez;ring.position.set(x,hole.H(x,z)+.2,z);const s=Math.max(1,len/90);ring.scale.set(s,s,s);}
}
function toast(t,ms){if(SIM)return;const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),ms||1600);}

let fly=null,tour=null;
function startFly(tg){if(st!=='aim')return;reading=false;fly=tg===true?{t:0,dur:6.5,target:true}:{t:0,dur:Math.max(7,hole.C.len/42)};camP=null;$('game').classList.add('flying');$('map').classList.remove('show');}
function tapSwing(){
 if(fly){fly.t=fly.dur;return;}
 if(reading){reading=false;return;}
 if(st==='aim'&&!gpMayHit())return;
 if(st==='aim'&&CLUBS[club].putt){toast('Pull back anywhere on the screen, then let go to putt.',2600);return;}
 else if(st==='aim'){st='m1';meter.pos=0;meter.dir=1;$('mMark').style.display='block';$('swing').textContent='Tap for distance';}
 else if(st==='m1'){meter.p=clamp(meter.pos,.03,1.1);st='m2';meter.t=0;meter.x=-1;$('dMark').style.display='block';$('dirm').classList.add('live');$('swing').textContent='Tap for direction';}
 else if(st==='m2'){$('dirm').classList.remove('live');fire(meter.p,clamp(meter.x/dirZ(),-3,3));}
}
// Backspin in rpm. Base figures follow tour launch-monitor averages by club (about 2,700 driver, 7,100 seven iron, 9,300 pitching wedge);
// the lie, a wet ball, swing length and strike quality scale it. 9,300 rpm is the reference "1.0" the landing model uses.
const RPM=[2700,3650,4350,4850,5300,6200,7100,8000,8700,9300,9800,10200,10500,0];
function spinOf(p,q){const c=CLUBS[club];return c.putt?0:RPM[club]*({fairway:1,tee:1,fringe:.85,rough:.45,bunker:.6}[lie]||.7)*(WX.wet?.86:1)*clamp(.22+.78*p,.3,1)*(q==null?1:q);}
const spinLbl=v=>v>=8300?'High':v>=6000?'Medium':v>=3800?'Low':'Very low';
// The scorecard's handicap ranking: the No. 1 handicap hole plays tightest and No. 18 most forgiving.
function hcpK(){const h=COURSE.hcp&&hole?COURSE.hcp[hole.idx]:0;return h?1+(9.5-h)/8.5*DIFFP.hk:1;}
let pend=null;
function fire(p,err){if(st==='swing')return;if(!av||!av.g.visible){fireNow(p,err);return;}st='swing';pend={p,err,t:0};if(gp&&gp.rt)gp.rt.say('w',{pid:gp.me});$('swing').disabled=true;$('swing').textContent='…';$('mMark').style.display='none';}
function fireNow(p,err){
 const c=CLUBS[club],S=SURF[lie],mx=clubMax();strokes++;$('swing').disabled=true;$('swing').textContent='…';$('mMark').style.display='none';
 const over=p>1?(p-1)*8:0,dk=SIMDET?0:({easy:.72,std:.9,tour:1.12}[DF()]||.9)*hcpK();err+=(SIMDET?0:1)*(Math.random()-.5)*(.5+over)*S.disp*(Math.abs(err)<.3?.3:1)*(DF()==='easy'?.6:1);
 // No two swings are the same: every shot carries a little scatter in line and distance that good timing narrows but cannot remove.
 if(!c.putt)p*=1+gs()*(.022+.008*(1-club/12))*(S.disp>1?1.4:1)*dk*DIFFP.ds;
 reading=false;shot={cn:c.n,pw:p,fromX:ball.x,fromZ:ball.z,putt:c.putt,la:c.la,first:true,side:0,kl:0,lastDry:{x:ball.x,z:ball.z},n:0,grip:0,
  // backspin: more loft and a clean lie bite harder; rough and sand take most of it off
  spin:0,rpm:0};treeHit=new Set();
 if(c.putt){const K=DIFFP.pk[DF()]||DIFFP.pk.std,hk=SIMDET?0:hcpK(),sp_=clamp(.4+.6*pinD/5,.4,1),a=aim-err*K[0]*sp_+gs()*K[1]*hk*sp_,v=Math.sqrt(2*SURF.green.mu*G*p*mx*Math.max(.3,1+gs()*K[2]*hk));ball.vx=Math.sin(a)*v;ball.vz=Math.cos(a)*v;ball.vy=0;st='roll';const pd=Math.max(.01,pinD);shot.ux=(hole.cup.x-ball.x)/pd;shot.uz=(hole.cup.z-ball.z)/pd;shot.pd=pd;shot.cr=null;}
 else{let note='';const ae=Math.abs(err),dfc=DF();if(dfc!=='easy'&&ae>=(dfc==='tour'?2.5:2.95)){const fat=Math.random()<.5;p*=fat?.7:.84;note=fat?'Caught it fat':'Caught it thin';}else if(ae<.3&&p>.55){note='Flushed it';p*=1.02;}
  {const qm=note==='Caught it fat'?.45:note==='Caught it thin'?.6:note==='Flushed it'?1.05:1-.4*Math.pow(Math.min(1,ae/3),1.3),k=shapeK();shot.rpm=spinOf(shot.pw,qm*(1+(k>0?.03:.04)*k));shot.spin=shot.rpm/9300;}
  const Q=launch(p,err),a=Q.a+gs()*.0175*(1.45-.25*club/12)*(lie==='tee'&&club<=2?.72:1)*Math.pow(S.disp,.6)*dk*DIFFP.th,sp=Q.sp,r=note==='Caught it thin'?Q.r*.6:Q.r;ball.vx=Math.sin(a)*Math.cos(r)*sp;ball.vz=Math.cos(a)*Math.cos(r)*sp;ball.vy=Math.sin(r)*sp;ball.y+=.05;shot.side=Q.side;shot.kl=Q.kl;shot.la=r*180/Math.PI;st='fly';
  if(note||Q.k)toast(note||(SHN[shape]||''),1300);}
 shot.dx=Math.sin(aim);shot.dz=Math.cos(aim);
}
function penalty(msg,x,z){strokes++;if(shot)shot.pen=1;toast(msg,2200);ball.x=x;ball.z=z;ball.vx=ball.vy=ball.vz=0;settle();}
function settle(){
 if(shot&&!shot.ob&&!pip(hole.cp,ball.x,ball.z)&&edgeD(hole.cp,ball.x,ball.z)>4){shot.ob=1;return penalty('Out of bounds · stroke and distance',shot.fromX,shot.fromZ);}
 if(strokes>=10){toast('Picked up at 10');return holed(10);}
 if(shot&&!shot.putt&&!shot.pen&&shot.carry)toast(shot.cn+' · '+Math.round(shot.pw*100)+'% · carry '+Math.round(shot.carry)+' yd · total '+Math.round(Math.hypot(ball.x-shot.fromX,ball.z-shot.fromZ))+' yd · '+(Math.round(shot.rpm/100)*100).toLocaleString()+' rpm'+(shot.zip?' · spun back':''),3000);
 if(shot&&shot.putt&&!SIM&&shot.ux!=null){const al=(ball.x-shot.fromX)*shot.ux+(ball.z-shot.fromZ)*shot.uz-shot.pd,ft=Math.abs(al)*3,f=ft<1?Math.round(ft*12)+' in':ft.toFixed(ft<10?1:0)+' ft';let m='';if(shot.cr!=null){let d=Math.atan2(Math.sin(shot.cr),Math.cos(shot.cr));const inch=Math.round(Math.abs(Math.tan(d))*shot.pd*36);m=inch<1?'On line':'Missed '+(inch>=18?(inch/12).toFixed(1)+' ft ':inch+' in ')+(d>0?'left':'right');}
  toast(shot.cr==null?'Left it '+f+' short':m+' · '+f+' past',2600);}
 st='wait';if(!SIM)setTimeout(()=>{if(st==='wait'){atRest(false);gpSend();}},shot&&shot.putt?1100:650);
}
function outOf(){const g=GEO[COURSE.id].grid;return ball.x<g.x0+4||ball.x>g.x0+(g.nx-1)*g.s-4||ball.z<g.z0+4||ball.z>g.z0+(g.nz-1)*g.s-4;}
function wet(){let x=ball.x,z=ball.z;const dx=shot.fromX-x,dz=shot.fromZ-z,l=Math.hypot(dx,dz)||1;for(let d=0;d<l;d+=1){const px=x+dx/l*d,pz=z+dz/l*d;if(hole.surf(px,pz)!=='water'){x=px+dx/l*2;z=pz+dz/l*2;break;}if(d+1>=l){x=shot.fromX;z=shot.fromZ;}}penalty('In the water · 1 stroke penalty',x,z);}
function step(dt){
 if(st==='fly'){
  {const wk=windAt(ball.y-hole.H(ball.x,ball.z));acc(ball.vx,ball.vy,ball.vz,wind.x*wk,wind.z*wk,shot.kl,shot.side,_a);}ball.vx+=_a.x*dt;ball.vy+=_a.y*dt;ball.vz+=_a.z*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
  if(outOf())return penalty('Out of bounds · stroke and distance',shot.fromX,shot.fromZ);
  const gy=hole.H(ball.x,ball.z),ag=ball.y-gy;
  if(ag<22)for(const t of hole.trees){if(treeHit.has(t))continue;const d=Math.hypot(ball.x-t.x,ball.z-t.z);if(d<t.r*.85&&ag<t.h*.95&&(ag>t.h*.3||d<.5)){treeHit.add(t);
    // Leaves, branches or wood: most contact slows and nudges the ball; only the trunk or a big limb knocks it down hard.
    const trunk=d<.55&&ag<t.h*.45,edge=d/(t.r*.85),r=Math.random(),turn=a=>{const c=Math.cos(a),s=Math.sin(a),x=ball.vx*c-ball.vz*s;ball.vz=ball.vx*s+ball.vz*c;ball.vx=x;};
    if(trunk||r<.12*(1.3-edge)){const k=.3+Math.random()*.18;ball.vx*=k;ball.vz*=k;turn((Math.random()-.5)*2.2);ball.vy=ball.vy>0?ball.vy*.3:ball.vy*.6;shot.kl=0;shot.side=0;shot.spin*=.3;toast(trunk?'Solid off the trunk':'Hit a limb');}
    else if(r<.12+.5*(1.25-edge)){const k=.55+Math.random()*.25;ball.vx*=k;ball.vz*=k;turn((Math.random()-.5)*.6);ball.vy=ball.vy>0?ball.vy*.7:ball.vy;shot.kl*=.5;shot.side*=.4;shot.spin*=.6;toast('Clipped a branch');}
    else{const k=.86+Math.random()*.1;ball.vx*=k;ball.vz*=k;turn((Math.random()-.5)*.14);toast('Through the leaves');}}}
  if(ag<=0){ball.y=gy;const sf=hole.surf(ball.x,ball.z);if(sf==='water')return wet();const S=SURF[sf];
   const hx=(hole.H(ball.x+.4,ball.z)-hole.H(ball.x-.4,ball.z))/.8,hz=(hole.H(ball.x,ball.z+.4)-hole.H(ball.x,ball.z-.4))/.8,nl=Math.hypot(hx,1,hz),nx=-hx/nl,ny=1/nl,nz=-hz/nl;
   const vn=ball.vx*nx+ball.vy*ny+ball.vz*nz;let tx=ball.vx-vn*nx,ty=ball.vy-vn*ny,tz=ball.vz-vn*nz,keep=S.keep;let be=S.e;let zip=0;if(shot.first){const grn=sf==='green'||sf==='fringe',spd=Math.hypot(ball.vx,ball.vy,ball.vz)||1,steep=clamp((-vn/spd)/.766,.55,1.25);   // how steeply it meets the surface, so upslopes bite more and downslopes release
     keep*=(grn?1-clamp(.2+.66*shot.spin*Math.min(1.1,steep),0,.9):1-clamp((shot.la-18)/40,0,.62))*(WX.wet?.8:1);
     if(grn){be*=1-.4*Math.min(1,shot.spin);shot.grip=Math.min(1.2,shot.spin);zip=Math.max(0,shot.spin*steep-.93)*14*(sf==='green'?1:.5)*(WX.wet?1.1:1);}shot.first=false;shot.carry=Math.hypot(ball.x-shot.fromX,ball.z-shot.fromZ);}
   shot.kl=0;shot.side=0;const bn=-vn*be,tl=Math.hypot(tx,ty,tz)||1,zk=keep-zip/tl;if(zk<0)shot.zip=1;ball.vx=tx*zk+bn*nx;ball.vy=ty*zk+bn*ny;ball.vz=tz*zk+bn*nz;shot.n++;
   if(bn<1.3||shot.n>6){ball.vy=0;st='roll';}}
 }else if(st==='roll'){
  const sf=hole.surf(ball.x,ball.z);if(sf==='water')return wet();if(outOf())return penalty('Out of bounds · stroke and distance',shot.fromX,shot.fromZ);
  const S=SURF[sf];let hx=(hole.H(ball.x+.25,ball.z)-hole.H(ball.x-.25,ball.z))/.5,hz=(hole.H(ball.x,ball.z+.25)-hole.H(ball.x,ball.z-.25))/.5;const sp=Math.hypot(ball.vx,ball.vz);
  if(sf==='green'){const gd=Math.hypot(hx,hz);if(gd>.02){const k=(.02+(gd-.02)*.35)/gd;hx*=k;hz*=k;}}   // survey elevation is coarse; real putting surfaces rarely tilt past 4 to 5 percent
  const cd=Math.hypot(ball.x-hole.cup.x,ball.z-hole.cup.z);if(shot.putt&&shot.cr==null&&shot.ux!=null){const al=(ball.x-shot.fromX)*shot.ux+(ball.z-shot.fromZ)*shot.uz;if(al>=shot.pd)shot.cr=Math.atan2(ball.x-shot.fromX,ball.z-shot.fromZ)-Math.atan2(shot.ux,shot.uz);}if(!SIMNOCUP&&sp<DIFFP.capV&&cd<DIFFP.cap*(1-.5*sp/DIFFP.capV))return holed(strokes);   // the faster it arrives, the less of the cup it can use
  const gxa=-G*.714*hx,gza=-G*.714*hz,fr0=S.mu*G*(WX.wet?(sf==='green'?1.12:1.35):1),fr=fr0*(1+3.2*(shot.grip||0));if(shot.grip)shot.grip*=Math.exp(-dt*1.1);
  if(sp<.12&&Math.hypot(gxa,gza)<fr0*1.15){ball.vx=ball.vz=0;return settle();}   // the slope, not leftover spin, decides whether it stays put
  if(sp>1e-4){const dv=Math.min(sp,fr*dt);ball.vx-=ball.vx/sp*dv;ball.vz-=ball.vz/sp*dv;}
  ball.vx+=gxa*dt;ball.vz+=gza*dt;ball.x+=ball.vx*dt;ball.z+=ball.vz*dt;ball.y=hole.H(ball.x,ball.z);shot.t=(shot.t||0)+dt;if(shot.t>40){ball.vx=ball.vz=0;return settle();}
 }
}
function holed(n){
 if(SIM){if(!SIMTRIAL)simN=n;st='holed';return;}
 st='holed';const cur=store.cur,i=hole.idx,d=n-hole.par;cur.scores.push(n);save();if(cur.scores.length<cur.holes[1]-cur.holes[0])pubLive();gpSend();
 const nm=n===1?'Hole in one':d<=-3?'Albatross':d===-2?'Eagle':d===-1?'Birdie':d===0?'Par':d===1?'Bogey':d===2?'Double bogey':d===3?'Triple bogey':'+'+d;
 const lastHole=cur.holes[0]+cur.scores.length>=cur.holes[1];
 setTimeout(()=>{const p=$('paper');p.textContent='';p.append(elx('h2','',nm),elx('p','num','Hole '+(i+1)+' · par '+hole.par+' · '+n+(n===1?' stroke':' strokes')),cardTable());
  const b=elx('button','btn',lastHole?'Sign the card':'Next hole');b.type='button';b.onclick=()=>{if(lastHole)finish();else{gpHonors();$('sheet').classList.remove('show');loadHole(cur.holes[0]+cur.scores.length);}};p.append(b);if(gp&&!lastHole){const w=elx('p','','');p.append(w);const tick=()=>{if(st!=='holed'||!gp){b.disabled=false;b.style.opacity=1;w.textContent='';return;}const ok=gpAllDone()||Date.now()-gp.doneAt>120e3;b.disabled=!ok;b.style.opacity=ok?1:.45;w.textContent=ok?'':'Waiting for '+gpOthers().filter(q=>{const o=gp.S[q];return !(o.h>hole.idx||(o.h===hole.idx&&o.done));}).map(q=>gp.names[q]).join(', ')+' to finish the hole.';if(!ok)setTimeout(tick,700);};gp.doneAt=Date.now();tick();}$('sheet').classList.add('show');},n>=10?900:1300);
}
function cardTable(){
 const cur=store.cur,wrap=elx('div');for(const [a,b] of [[0,9],[9,18]]){if(b<=cur.holes[0]||a>=cur.holes[1])continue;const t=elx('table','sc num');const rows=[['Hole',k=>k+1],['Par',k=>COURSE.par[k]],['Yds',k=>yardFor(COURSE,store.tee||'g',k)],['Score',k=>{const s=cur.scores[k-cur.holes[0]];return s==null?'':s;}]];
  rows.forEach((r,ri)=>{const tr=elx('tr');tr.append(elx(ri?'td':'th','',r[0]));for(let k=a;k<b;k++){const v=r[1](k),c=elx(ri?'td':'th','',''+v);if(ri===3&&v!=='')c.className=v<COURSE.par[k]?'b':v>COURSE.par[k]?'o':'';tr.append(c);}t.append(tr);});wrap.append(t);t.style.marginBottom='8px';}
 return wrap;
}
function finish(){
 const cur=store.cur,total=cur.scores.reduce((a,b)=>a+b,0),par=parOf(cur.holes[0],cur.holes[1]);
 store.rounds.push({id:cur.id,golferId:cur.golferId,name:cur.name,course:COURSE.id,label:cur.label,holes:cur.holes,tee:store.tee||'g',scores:cur.scores,total,toPar:total-par,diff:DF(),date:Date.now(),pending:true});pubPost(store.rounds[store.rounds.length-1]);
 const p=$('paper');p.textContent='';const recap={name:cur.name,total,toPar:total-par,scores:cur.scores,holes:cur.holes};p.append(elx('h2','',cur.name+' shot '+total),elx('p','num',fmtPar(total-par)+' on '+COURSE.name+', par '+par),cardTable());store.cur=null;save();pushPending().then(renderHome);
 const b=elx('button','btn','Back to the clubhouse');b.type='button';b.onclick=exitGame;const c=elx('button','btn','Head to Coach’s Corner');c.type='button';c.onclick=()=>enterBar(recap);p.append(c,b);b.className='btn alt';
}
function exitGame(){gpEnd();running=false;plc.on=false;$('placeBar').style.display='none';$('placeBtn').textContent='Place';fly=null;$('game').classList.remove('flying','tour');if(tour){store.cur=tour.save;tour=null;save();}if(ed.on){ed.on=false;ed.sel=null;ed.type=null;}mode='golf';joy.x=joy.y=0;$('game').classList.remove('inbar');$('sheet').classList.remove('show');$('map').classList.remove('show');document.body.classList.remove('playing');renderHome();}
function loadUI(msg){const e=$('loader');if(!e)return;if(msg){$('loadMsg').textContent=msg;e.classList.add('show');}else e.classList.remove('show');}
const paint=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,30)));
async function startGame(){
 const pb=$('playBtn');pb.disabled=true;pb.textContent='Loading '+COURSE.name+'…';loadUI('Loading '+COURSE.name+' · terrain, trees and aerial photo');try{await Promise.all([loadGeo(COURSE.id),loadTrees()]);}catch(e){loadUI();pb.textContent='Could not load the course. Tap to retry';pb.disabled=false;return;}
 loadUI('Building hole '+(store.cur.holes[0]+store.cur.scores.length+1)+'…');await paint();
 document.body.classList.add('playing');
 if(!initGL()){loadUI();document.body.classList.remove('playing');$('sync').textContent='This browser could not start 3D graphics.';return;}
 resize();setLook(true);loadHole(store.cur.holes[0]+store.cur.scores.length);running=true;last=performance.now();requestAnimationFrame(frame);requestAnimationFrame(()=>loadUI());
}
function frame(t){
 if(!running)return;requestAnimationFrame(frame);let dt=Math.min(.05,(t-last)/1000);last=t;
 if(mode==='bar'){barFrame(dt);return;}
 if(st==='m1'){meter.pos+=meter.dir*dt/1.15;if(meter.pos>=1.1){meter.pos=1.1;meter.dir=-1;}if(meter.pos<=0&&meter.dir<0){st='aim';meter.pos=0;$('swing').textContent='Tap to swing';$('mMark').style.display='none';}$('mFill').style.width=mPct(meter.pos);$('mMark').style.left=mPct(meter.pos);}
 else if(st==='m2'){const T=3.2*meterSp();meter.t+=dt;{const ph=(meter.t/T)%1;meter.x=ph<.5?-1+ph*4:3-ph*4;}$('dMark').style.left=(50+meter.x*50)+'%';if(meter.t>=T*4){$('dirm').classList.remove('live');fire(meter.p,meter.x<0?-3:3);}}
 acu+=dt;while(acu>=1/120){acu-=1/120;if(st==='fly'||st==='roll')step(1/120);}
 render(dt);
}
function render(dt){
 const moving=st==='fly'||st==='roll'||st==='wait'||st==='holed',putt=shot&&shot.putt||CLUBS[club].putt,v3=THREE.Vector3;
 let fx=Math.sin(aim),fz=Math.cos(aim),tp,tl;let zoomT=1;
 if(fly&&fly.target){fly.t+=dt;const u=fly.t/fly.dur,len=clubMax(),tx=ball.x+fx*len,tz=ball.z+fz*len,k1=sm(u/.45),k2=sm((u-.5)/.35),bx=ball.x-fx*9,bz=ball.z-fz*9,ex=tx-fx*30,ez=tz-fz*30;
  tp=new v3(bx+(ex-bx)*k1,0,bz+(ez-bz)*k1);tp.y=hole.H(tp.x,tp.z)+4+11*k1;tl=new v3(tx+(hole.cup.x-tx)*k2*.6,hole.H(tx,tz),tz+(hole.cup.z-tz)*k2*.6);
  if(u>=1){fly=null;$('game').classList.remove('flying');camP=null;}}
 else if(fly){fly.t+=dt;const u=fly.t/fly.dur,C=hole.C,sv=-45+(C.len+35)*sm(u),a=polyAt(C,Math.max(0,sv)),bk=Math.min(0,sv),px=a.x+a.dx*bk,pz=a.z+a.dz*bk,la=polyAt(C,Math.min(C.len,Math.max(0,sv)+120)),hgt=24-10*sm((u-.75)/.25);
  tp=new v3(px-a.dx*34,0,pz-a.dz*34);tp.y=hole.H(px,pz)+hgt;const kc=sm((u-.6)/.4);tl=new v3(la.x+(hole.cup.x-la.x)*kc,hole.H(la.x,la.z),la.z+(hole.cup.z-la.z)*kc);
  if(u>=1){fly=null;$('game').classList.remove('flying');camP=null;if(tour){if(hole.idx<17){loadHole(hole.idx+1);startFly();}else exitGame();return;}}}
 else if(moving&&shot&&!shot.putt){fx=shot.dx;fz=shot.dz;const gy_=hole.H(ball.x,ball.z),out_=Math.hypot(ball.x-shot.fromX,ball.z-shot.fromZ);
  // TV-style: watch the ball leave from behind the golfer, then cut to a fixed camera short of where it comes down
  const cm_=store.shotCam||'tv';
  if(cm_==='follow'){tp=new v3(ball.x-fx*13,0,ball.z-fz*13);tp.y=Math.max(hole.H(tp.x,tp.z)+2.2,ball.y*.75+4);shot.lc=shot.lc||tp;}
  else{
   if(cm_==='tv'&&!shot.lc&&out_>45&&(st!=='fly'||ball.vy<0)){const hv=Math.hypot(ball.vx,ball.vz)||1,ux=st==='fly'?ball.vx/hv:fx,uz=st==='fly'?ball.vz/hv:fz,rem=st==='fly'?out_*.72:0,lx=ball.x+ux*rem,lz=ball.z+uz*rem;
    // candidate cameras around the landing area; take the one with the clearest view of the last part of the flight
    let best=null,bs_=1e9;for(const[al,sd]of[[-24,7],[-24,-7],[-6,30],[-6,-30],[30,7],[30,-7]]){const cx=lx+ux*al-uz*sd,cz=lz+uz*al+ux*sd,sf=hole.surf(cx,cz);let sc=(al>0?2:al>-10?1:0)+(sf==='water'?50:0);
     for(const q of[[ball.x,ball.z],[lx,lz]]){const dx=q[0]-cx,dz=q[1]-cz,L=Math.hypot(dx,dz)||1;for(const t of hole.trees){const w=((t.x-cx)*dx+(t.z-cz)*dz)/L;if(w<1||w>Math.min(L,140))continue;const d=Math.abs((t.x-cx)*dz-(t.z-cz)*dx)/L;if(d<t.r+1.5)sc+=w<45?6:2;}}
     if(sc<bs_){bs_=sc;best=[cx,cz];}}
    shot.lc=new v3(best[0],0,best[1]);shot.lc.y=Math.max(hole.H(best[0],best[1]),hole.H(lx,lz))+4.2;camP=null;}
   if(shot.lc)tp=shot.lc.clone();else{tp=new v3(shot.fromX-fx*8.5,0,shot.fromZ-fz*8.5);tp.y=hole.H(tp.x,tp.z)+3.3;zoomT=Math.max(cm_==='golfer'?.45:.7,Math.min(1,90/Math.max(1,out_)));}}
  tl=shot.lc?new v3(ball.x,ball.y,ball.z):new v3(ball.x,gy_+(ball.y-gy_)*.5,ball.z);}
 else if(moving&&shot){fx=shot.dx;fz=shot.dz;tp=new v3(shot.fromX-fx*5.5,0,shot.fromZ-fz*5.5);tp.y=hole.H(tp.x,tp.z)+2.3;tl=new v3(ball.x,ball.y,ball.z);}
 else if(reading){const g=hole.green,gx=(g.x0+g.x1)/2,gz=(g.z0+g.z1)/2,r=Math.max(g.x1-g.x0,g.z1-g.z0)/2;let dx=gx-ball.x,dz=gz-ball.z;const l=Math.hypot(dx,dz);if(l<3){dx=fx;dz=fz;}else{dx/=l;dz/=l;}
  tp=new v3(gx-dx*(r*.9+9),hole.H(gx,gz)+r*.95+7,gz-dz*(r*.9+9));tl=new v3(gx,hole.H(gx,gz),gz);}
 else{const back=putt?5.5:8.5;tp=new v3(ball.x-fx*back,0,ball.z-fz*back);tp.y=Math.max(hole.H(tp.x,tp.z)+1.4,ball.y+(putt?2.3:3.1));const look=putt?Math.min(14,pinD+2):45;tl=new v3(ball.x+fx*look,ball.y+(putt?0:1.5),ball.z+fz*look);}
 let gpW=false;{const w=gpWatch();if(w){tp=w.tp;tl=w.tl;gpW=true;}}
 if(!camP){camP=tp.clone();camL=tl.clone();}else{const k=1-Math.exp(-dt*(gpW?2.3:st==='fly'?3.2:6));camP.lerp(tp,k);camL.lerp(tl,1-Math.exp(-dt*(gpW?5:9)));}
 {const bf=cam.aspect<1?62:48,want=gpW?bf:bf*zoomT,nf=cam.fov+(want-cam.fov)*(1-Math.exp(-dt*(want<cam.fov?2.2:7)));if(Math.abs(nf-cam.fov)>.02){cam.fov=nf;cam.updateProjectionMatrix();}}cam.position.copy(camP);cam.lookAt(camL);skyM.position.set(camP.x,camP.y-60,camP.z);
 {const ah=moving?0:85,sx=Math.round((ball.x+fx*ah)/4)*4,sz=Math.round((ball.z+fz*ah)/4)*4;sunL.target.position.set(sx,ball.y,sz);sunL.position.set(sx-190,ball.y+250,sz-140);sunL.target.updateMatrixWorld();}
 const cd=cam.position.distanceTo(new v3(ball.x,ball.y,ball.z)),bs=Math.max(.045,Math.min(cd*.0042,.08+cd*.0016)*(cam.fov/(cam.aspect<1?62:48)));ballM.scale.setScalar(bs);ballM.position.set(ball.x,ball.y+bs*.9,ball.z);ballM.visible=st!=='holed';gpFrame();
 const gy=hole.H(ball.x,ball.z);shadowM.position.set(ball.x,gy+.04,ball.z);shadowM.scale.setScalar(bs*1.25);
 tagFrame();gridFrame(!tour&&mode!=='bar'&&!moving&&(reading||lie==='green'||lie==='fringe'||(pinD<130&&(st==='aim'||st==='m1'||st==='m2'))));{const sh=!fly&&(st==='aim'||st==='m1'||st==='m2'),pt=CLUBS[club].putt&&st==='aim';aimLine.visible=sh&&!pt;ring.visible=sh;if(putRib)putRib.visible=sh&&pt;if(pt){const lv=ppull&&ppull.tn;$('dMark').style.display=lv?'block':'none';$('dirm').classList.toggle('live',!!lv);if(lv)$('dMark').style.left=(50+needleX()*50)+'%';}if(flagGrp&&flagGrp.userData.stick){const off=CLUBS[club].putt&&lie==='green'&&st!=='holed'&&st!=='idle';for(const m of flagGrp.userData.stick)m.visible=!off;pinHide(off?hole.idx:-1);}}slopeL.visible=!moving&&(reading||((lie==='green'||lie==='fringe'||pinD<45)&&!(CLUBS[club].putt&&DF()!=='tour')));flowM.visible=false;if(flowM.visible){const a=flowM.geometry.attributes.position,tt=performance.now()/1000;for(let i=0;i<flowD.length;i++){const d=flowD[i],ph=(tt*(.25+d[4]*22)+i*.37)%1,x=d[0]+d[2]*ph*2.4,z=d[1]+d[3]*ph*2.4;a.setXYZ(i,x,hole.H(x,z)+.09,z);}a.needsUpdate=true;}
 wxFrame(dt);cartFrame(dt);avFrame(dt);
 if(st==='fly'){const a=tracer.geometry.attributes.position,n=tracer.geometry.drawRange.count;if(n<900){a.setXYZ(n,ball.x,ball.y,ball.z);a.needsUpdate=true;tracer.geometry.setDrawRange(0,n+1);}}
 if(flagGrp){const fd=cam.position.distanceTo(flagGrp.position),s=Math.max(1,fd/55);flagGrp.children[0].scale.set(s,1+(s-1)*.6,s);flagGrp.children[1].scale.setScalar(s);flagGrp.children[1].position.y=2.14*(1+(s-1)*.6);flagGrp.children[1].position.x=.38*s;flagGrp.rotation.y=Math.atan2(cam.position.x-flagGrp.position.x,cam.position.z-flagGrp.position.z)+Math.PI/2;}
 if(moving){pinD=pinDist();$('hDist').textContent=pinD<40&&shot&&shot.putt?(pinD*3).toFixed(pinD<4?1:0)+' ft':Math.round(pinD)+' yd';}
 R3.render(scene,cam);
}

/* ---------- input ---------- */
let drag=null;
$('gl').addEventListener('pointerdown',e=>{if(fly){fly.t=fly.dur;return;}if(mode==='golf'&&st==='aim'){drag={x:e.clientX};$('gl').setPointerCapture(e.pointerId);if(CLUBS[club].putt&&!reading&&!plc.on){ppull={y0:e.clientY,t0:performance.now()};putP=0;}}});
$('gl').addEventListener('pointermove',e=>{if(!drag||st!=='aim')return;const dx=e.clientX-drag.x,dy=e.clientY-(drag.y==null?e.clientY:drag.y);drag.x=e.clientX;drag.y=e.clientY;if(CLUBS[club].putt){if(Math.abs(dx)>Math.abs(dy)*.7)aim-=dx*.0007;if(ppull){putP=clamp((e.clientY-ppull.y0)/300,0,1.1);if(putP>=.05&&!ppull.tn)ppull.tn=performance.now();if(putP<.05)ppull.tn=0;}}else aim-=dx*.0032;hud();});
$('gl').addEventListener('pointerup',()=>{const pl=ppull;if(pl&&st==='aim'&&CLUBS[club].putt){const p=putP,nx=needleX();ppull=null;$('dMark').style.display='none';$('dirm').classList.remove('live');if(p>=.05&&!fly&&gpMayHit()){const e=needleErr(nx);if(!SIM&&Math.abs(nx)<=dirZ()*.35)toast('Pure',900);fire(clamp(p,.03,1.1),e);}else{putP=0;hud();}}else ppull=null;});
$('gl').addEventListener('pointercancel',()=>{if(ppull){ppull=null;putP=0;if(st==='aim')hud();}});
['pointerup','pointercancel'].forEach(n=>$('gl').addEventListener(n,()=>drag=null));
$('swing').addEventListener('pointerdown',e=>{e.preventDefault();tapSwing();});
$('swing').addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();tapSwing();}});
const setClub=d=>{if(st!=='aim')return;club=clamp(club+d,0,PUTTER);hud();};
let shape=0;const SHN={'-2':'Big draw','-1':'Draw','0':'Straight','1':'Fade','2':'Big fade'};
function shapeK(){if(CLUBS[club].putt||lie==='sand')return 0;return shape*(lie==='rough'?.5:1)*(CLUBS[club].c<95?.5:1);}
const DF=()=>store.diff||'std';
function zoneW(){const k=Math.abs(shapeK()),d=DF();return d==='tour'?.035*(1-.14*k)*(club<=2?.85:1)*(lie==='rough'?.85:lie==='sand'?.72:1):.035*(d==='easy'?1.5:1)*(1-.08*k);}
function dirZ(){return zoneW()/.035*.2;}
function meterSp(){const d=DF();return d==='easy'?1.3:d==='std'?1:CLUBS[club].putt?1.15:.82+.33*club/Math.max(1,PUTTER-1);}
const _sp={};
function launch(p,err,noisy){
 const c=CLUBS[club],S=SURF[lie],mx=clubMax(),k=shapeK(),la=c.la+k*1.3,pw=Math.max(2,Math.min(p,1.06)*mx*(1+(WX.temp-70)*.0012)*(WX.wet?.975:1)*(1-.012*Math.abs(k)-(k>0?.012*k:0)));
 const key=club+'|'+Math.round(pw*2)+'|'+k;let sp=_sp[key];if(sp===undefined)sp=_sp[key]=speedFor(pw,la,c.kl);
 const side0=k*.85,r=la*Math.PI/180;let off=0;
 if(k){const P=simFlight(aim,sp,r,c.kl,side0,ball.x,ball.z),e=P[P.length-1],dx=e[0]-ball.x,dz=e[2]-ball.z,rt=-Math.cos(aim)*dx+Math.sin(aim)*dz,fw=Math.sin(aim)*dx+Math.cos(aim)*dz;off=Math.atan2(rt,Math.max(1,fw))*.9;}
 return{a:aim+off-err*.022*S.disp,sp,r,kl:c.kl,side:side0+err*.55,k};
}
function simFlight(a,sp,r,kl,side,x0,z0){
 let x=x0,z=z0,y=hole.H(x0,z0)+.05,vx=Math.sin(a)*Math.cos(r)*sp,vz=Math.cos(a)*Math.cos(r)*sp,vy=Math.sin(r)*sp;const P=[[x,y,z]],dt=1/40,o={x:0,y:0,z:0};
 for(let i=0;i<520;i++){acc(vx,vy,vz,0,0,kl,side,o);vx+=o.x*dt;vy+=o.y*dt;vz+=o.z*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt;P.push([x,y,z]);if(vy<0&&y<=hole.H(x,z))break;}return P;
}
function shapeUI(){const on=!CLUBS[club].putt;$('shape').style.display=on?'':'none';document.querySelectorAll('#shape button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===shape));
 $('shapeNote').textContent=!on?'':lie==='sand'?'No shaping from sand':shape&&lie==='rough'?'Rough takes half the curve off':shape&&CLUBS[club].c<95?'Wedges curve half as much':'';}
$('shape').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||st!=='aim')return;shape=+b.dataset.s;hud();});
let actx=null,tap0=null;const plc={on:false,type:null};
function plcUI(){$('placeBar').style.display=plc.on?'flex':'none';$('placeBtn').textContent=plc.on?'Done':'Place';const tb=$('plcTypes');tb.textContent='';for(const [k,n] of MT){const b=elx('button','chip'+(plc.type===k?' on':''),n);b.type='button';b.onclick=()=>{plc.type=k;plcUI();};tb.append(b);}}
$('placeBtn').onclick=()=>{plc.on=!plc.on;if(plc.on)toast('Pick a landmark, then tap the exact spot on the ground.',2600);plcUI();};
function ringBell(){
 try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();const t0=actx.currentTime;
  for(const dt of [0,.32])for(const [f,g,d] of [[640,.5,1.5],[1282,.28,1.1],[1770,.2,.8],[2630,.12,.55],[3460,.07,.35]]){const o=actx.createOscillator(),v=actx.createGain();o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,t0+dt);v.gain.linearRampToValueAtTime(g*.5,t0+dt+.006);v.gain.exponentialRampToValueAtTime(.0005,t0+dt+d);o.connect(v);v.connect(actx.destination);o.start(t0+dt);o.stop(t0+dt+d+.05);}
 }catch(e){}
 toast('Ding ding. The green is clear.',1800);
}
const bellsNear=r=>hole?hole.marks.filter(m=>m.type==='bell'&&Math.hypot(m.x-ball.x,m.z-ball.z)<r):[];
$('bellBtn').onclick=ringBell;
$('gl').addEventListener('pointerdown',e=>{tap0={x:e.clientX,y:e.clientY};});
$('gl').addEventListener('pointerup',e=>{if(!tap0||mode!=='golf'||!hole||Math.hypot(e.clientX-tap0.x,e.clientY-tap0.y)>8)return;const r=$('gl').getBoundingClientRect(),v=new THREE.Vector3();
 if(plc.on){if(!plc.type){toast('Pick a landmark first');return;}v.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1,.5).unproject(cam).sub(cam.position).normalize();const o=cam.position;let hit=null;for(let t=1;t<700;t+=.5){const x=o.x+v.x*t,y=o.y+v.y*t,z=o.z+v.z*t;if(y<=hole.H(x,z)){hit=[x,z];break;}}if(!hit){toast('Tap a spot on the ground');return;}const mk={id:uid(),course:COURSE.id,type:plc.type,x:+hit[0].toFixed(1),z:+hit[1].toFixed(1),rot:Math.atan2(cam.position.x-hit[0],cam.position.z-hit[1]),pending:true};store.landmarks.push(mk);save();pushPending();buildScene(hole.idx);toast(MT.find(t=>t[0]===plc.type)[1]+' placed. Map, then Edit course, to nudge or delete it.',2600);return;}for(const m of hole.marks){if(m.type!=='bell')continue;v.set(m.x,hole.H(m.x,m.z)+1.6,m.z).project(cam);if(v.z<1&&Math.hypot((v.x*.5+.5)*r.width-(e.clientX-r.left),(-v.y*.5+.5)*r.height-(e.clientY-r.top))<46){ringBell();break;}}});
$('flyBtn').onclick=()=>startFly();$('tgtBtn').onclick=()=>startFly(true);$('readBtn').onclick=()=>{if(st!=='aim'||fly)return;reading=!reading;if(reading)toast('Arrows point downhill. Yellow, orange and red squares are steeper.',3200);};
$('wx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.wx=b.dataset.w;save();renderHome();});$('tourBtn').onclick=async()=>{tour={save:store.cur};store.cur={id:'tour',golferId:'',name:'Flyover',course:COURSE.id,label:'18',holes:[0,18],scores:[]};await startGame();if(running){$('game').classList.add('tour');startFly();}else{store.cur=tour.save;tour=null;}};
$('fly').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.autoFly=b.dataset.f==='1';save();renderHome();});
$('scam').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;store.shotCam=b.dataset.c;save();renderHome();});
$('clubUp').onclick=()=>setClub(-1);$('clubDn').onclick=()=>setClub(1);
const MT=[['flagpole','Flag pole'],['powerbox','Power box'],['shed','Shed'],['house','House'],['greenhouse','Greenhouse'],['flowers','Flower bed'],['bench','Bench'],['bell','Bell'],['fence','Fence'],['oak','Oak tree'],['pine','Pine tree'],['grove','Tree group'],['clear','Clear trees']];
const ed={on:false,type:null,sel:null,zoom:false,dirty:false};
function edUI(){
 $('edBtn').textContent=ed.on?'Done':'Edit course';$('edPanel').style.display=ed.on?'flex':'none';$('mapHint').textContent=ed.on?(ed.type?'Tap the map to place a '+MT.find(t=>t[0]===ed.type)[1].toLowerCase()+'.':'Pick a landmark, then tap the map. Tap a marker to select it.'):'Tap the map to aim there. Tap Map again to close.';
 const tb=$('edTypes');tb.textContent='';for(const [k,n] of MT){const b=elx('button','chip'+(ed.type===k?' on':''),n);b.type='button';b.onclick=()=>{ed.type=ed.type===k?null:k;ed.sel=null;edUI();drawMap();};tb.append(b);}
 $('edSel').style.display=ed.sel?'flex':'none';$('edZoom').textContent=ed.zoom?'Whole hole':'Zoom in';
}
function edTouch(m){m.pending=true;ed.dirty=true;save();pushPending();drawMap();}
function edDone(){ed.on=false;ed.type=null;ed.sel=null;ed.zoom=false;edUI();if(ed.dirty){ed.dirty=false;buildScene(hole.idx);if(st==='aim'){lie=hole.surf(ball.x,ball.z);hud();}}drawMap();}
function mapXf(){
 const c=$('mapC'),w=c.clientWidth,h=c.clientHeight,ph=-Math.PI/2-Math.atan2(hole.cup.z-hole.tee.z,hole.cup.x-hole.tee.x),cs=Math.cos(ph),sn=Math.sin(ph),b=hole.bb,ez=ed.on&&ed.zoom,ec=ed.sel||ball,cx=ez?ec.x:(b.minX+b.maxX)/2,cz=ez?ec.z:(b.minZ+b.maxZ)/2;
 let mx=1,my=1;for(const p of hole.C.pts.concat([[hole.cup.x,hole.cup.z]])){const x=p[0]-cx,z=p[1]-cz;mx=Math.max(mx,Math.abs(x*cs-z*sn));my=Math.max(my,Math.abs(x*sn+z*cs));}
 const k=ez?Math.min(w,h)/70:Math.min((w-30)/(2*(mx+50)),(h-140)/(2*(my+35)));
 return{w,h,k,ph,cx,cz,sx:(x,z)=>w/2+((x-cx)*cs-(z-cz)*sn)*k,sy:(x,z)=>h/2+((x-cx)*sn+(z-cz)*cs)*k,inv:(px,py)=>{const u=(px-w/2)/k,v=(py-h/2)/k;return[cx+u*cs+v*sn,cz-u*sn+v*cs];}};
}
function drawMap(){
 const c=$('mapC'),dpr=Math.min(2,window.devicePixelRatio||1),m=mapXf();c.width=m.w*dpr;c.height=m.h*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
 x.save();x.translate(m.w/2,m.h/2);x.rotate(m.ph);x.scale(m.k/hole.ppy,m.k/hole.ppy);x.drawImage(hole.tex,-(m.cx-hole.bb.minX)*hole.ppy,-(m.cz-hole.bb.minZ)*hole.ppy);x.restore();
 const len=clubMax(),ex=ball.x+Math.sin(aim)*len,ez=ball.z+Math.cos(aim)*len;x.strokeStyle='#fff';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.moveTo(m.sx(ball.x,ball.z),m.sy(ball.x,ball.z));x.lineTo(m.sx(ex,ez),m.sy(ex,ez));x.stroke();x.setLineDash([]);
 x.fillStyle='#d8412f';x.beginPath();x.arc(m.sx(hole.cup.x,hole.cup.z),m.sy(hole.cup.x,hole.cup.z),5,0,7);x.fill();x.strokeStyle='#fff';x.stroke();
 x.fillStyle='#fff';x.beginPath();x.arc(m.sx(ball.x,ball.z),m.sy(ball.x,ball.z),5,0,7);x.fill();x.strokeStyle='#14231d';x.stroke();
 for(const mk of store.landmarks){if(mk.course!==COURSE.id)continue;const sx=m.sx(mk.x,mk.z),sy=m.sy(mk.x,mk.z);x.fillStyle=mk===ed.sel?'#f2c230':'#14231d';x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.arc(sx,sy,9,0,7);x.fill();x.stroke();x.fillStyle=mk===ed.sel?'#14231d':'#fff';x.font='600 10px sans-serif';x.textAlign='center';x.fillText((MT.find(t=>t[0]===mk.type)||['','?'])[1].slice(0,2),sx,sy+3.5);}
 x.fillStyle='rgba(15,42,34,.85)';x.fillRect(0,0,m.w,48);x.font='600 18px "Barlow Condensed",sans-serif';x.fillStyle='#fff';x.textAlign='center';x.fillText('Hole '+(hole.idx+1)+' · par '+hole.par+' · '+Math.round(pinD)+' yd to the pin',m.w/2,30);
}
$('mapBtn').onclick=()=>{if(ed.on)edDone();const on=$('map').classList.toggle('show');if(on){edUI();drawMap();}};
$('edBtn').onclick=()=>{if(ed.on)edDone();else{ed.on=true;edUI();drawMap();}};
$('edZoom').onclick=()=>{ed.zoom=!ed.zoom;edUI();drawMap();};
$('edRot').onclick=()=>{if(ed.sel){ed.sel.rot=((ed.sel.rot||0)+Math.PI/8)%(Math.PI*2);edTouch(ed.sel);}};
$('edDel').onclick=()=>{if(!ed.sel)return;const id=ed.sel.id;store.landmarks=store.landmarks.filter(q=>q.id!==id);if(db)db.doc('landmarks/'+id).delete().catch(()=>{});ed.sel=null;ed.dirty=true;save();edUI();drawMap();};
document.querySelectorAll('#edSel [data-n]').forEach(b=>b.onclick=()=>{if(!ed.sel)return;const m=mapXf(),d=b.dataset.n.split(',').map(Number),o=m.inv(m.w/2,m.h/2),q=m.inv(m.w/2+d[0]*m.k,m.h/2+d[1]*m.k);ed.sel.x=+(ed.sel.x+q[0]-o[0]).toFixed(1);ed.sel.z=+(ed.sel.z+q[1]-o[1]).toFixed(1);edTouch(ed.sel);});
$('mapC').addEventListener('pointerdown',e=>{const r=$('mapC').getBoundingClientRect(),m=mapXf(),px=e.clientX-r.left,py=e.clientY-r.top;const [wx,wz]=m.inv(px,py);
 if(ed.on){const hitM=store.landmarks.find(q=>q.course===COURSE.id&&Math.hypot(m.sx(q.x,q.z)-px,m.sy(q.x,q.z)-py)<16);if(hitM){ed.sel=hitM;ed.type=null;}else if(ed.type){const mk={id:uid(),course:COURSE.id,type:ed.type,x:+wx.toFixed(1),z:+wz.toFixed(1),rot:0,pending:true};store.landmarks.push(mk);ed.sel=mk;ed.dirty=true;save();pushPending();}else ed.sel=null;edUI();drawMap();return;}
 if(st!=='aim')return;aim=Math.atan2(wx-ball.x,wz-ball.z);hud();drawMap();});
$('cardBtn').onclick=()=>{const p=$('paper');p.textContent='';p.append(elx('h2','','Scorecard'),elx('p','',store.cur.name+' · '+COURSE.name+' · '+teeName(COURSE,store.tee||'g')+' tees'),cardTable());const b=elx('button','btn','Back to the hole');b.type='button';b.onclick=()=>$('sheet').classList.remove('show');p.append(b);$('sheet').classList.add('show');};
function restartRound(){if(!store.cur||tour)return;pubLive(true);store.cur.scores=[];store.cur.id=uid();save();$('sheet').classList.remove('show');fly=null;$('game').classList.remove('flying');loadHole(store.cur.holes[0]);toast('Round restarted',1600);}
function scrapRound(){pubLive(true);store.cur=null;save();exitGame();renderHome();}
$('quitBtn').onclick=()=>{const p=$('paper'),done=store.cur?store.cur.scores.length:0;p.textContent='';p.append(elx('h2','','Leave the round?'),elx('p','','Finished holes are kept. You restart the current hole when you come back.'));
 const mk=(t,c,f)=>{const x=elx('button',c,t);x.type='button';x.onclick=f;return x;},close=()=>$('sheet').classList.remove('show');
 const sure=(msg,yes,f)=>{p.textContent='';p.append(elx('h2','',msg),elx('p','',done?'This wipes the '+done+' hole'+(done>1?'s':'')+' you have finished in this round. It cannot be undone.':'Nothing is saved from this round yet.'),mk(yes,'btn',f),mk('Go back','btn alt',close));};
 p.append(mk('Save and leave','btn',exitGame),mk('Start the round over','btn alt',()=>sure('Start this round over?','Yes, start over',restartRound)),mk('End round without saving','btn alt',()=>sure('End this round?','Yes, end it',scrapRound)),mk('Keep playing','btn alt',close));$('sheet').classList.add('show');};

/* ---------- Coach's Corner (spike) ---------- */
let mode='golf',bar=null;const keys={},joy={x:0,y:0};
function woodTex(a,b,rep){const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');for(let i=0;i<8;i++){k.fillStyle=i%2?b:a;k.fillRect(0,i*32,256,32);k.fillStyle='rgba(0,0,0,.28)';k.fillRect(0,i*32+31,256,1);k.fillRect((i*97)%256,i*32,1,32);}for(let q=0;q<420;q++){k.strokeStyle=q%3?'rgba(60,35,12,.10)':'rgba(255,225,170,.07)';k.lineWidth=1;const y=Math.random()*256,x=Math.random()*256;k.beginPath();k.moveTo(x,y);k.bezierCurveTo(x+30,y+(Math.random()-.5)*3,x+60,y+(Math.random()-.5)*3,x+90+Math.random()*60,y+(Math.random()-.5)*2);k.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;}
function ctex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);}return t;}
function buildBar(){
 // Layout follows the photos of the real room: bar on the right wall, runner aisle, high-tops, oak and glass divider, booths, window dining, fireplace wall at the far end.
 const s=new THREE.Scene();s.background=new THREE.Color(0xa9cfee);
 const c=new THREE.PerspectiveCamera(72,1,.05,80);c.rotation.order='YXZ';
 const HX=7,HZ=10,CH=3.6,cols=[],v3=THREE.Vector3,F='"Barlow Condensed","Arial Narrow",sans-serif';
 const L=(col,o)=>new THREE.MeshLambertMaterial(Object.assign({color:col},o||{})),sol=(x0,x1,z0,z1)=>cols.push([x0,x1,z0,z1]);
 const tile=ctex(256,256,k=>{k.fillStyle='#6e5540';k.fillRect(0,0,256,256);for(let i=0;i<2;i++)for(let j=0;j<2;j++){k.fillStyle=['#b9793f','#c2854a','#b07038','#bd7f45'][i*2+j];k.fillRect(i*128+2,j*128+2,124,124);}},7,18);
 const carpet=ctex(128,128,k=>{k.fillStyle='#5d6350';k.fillRect(0,0,128,128);for(let i=0;i<900;i++){k.fillStyle=['#6c725c','#4f5544','#767a60'][i%3];k.fillRect(Math.random()*128,Math.random()*128,3,2);}},6,18);
 const ceil=ctex(128,128,k=>{k.fillStyle='#ecebe4';k.fillRect(0,0,128,128);k.strokeStyle='#bdbab0';k.lineWidth=3;k.strokeRect(0,0,128,128);},12,17);
 const brickC=ctex(128,128,k=>{k.fillStyle='#8f8372';k.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let q=-1;q<4;q++){k.fillStyle=['#a5714c','#9a6643','#ad7a55','#946040'][(r*3+q+8)%4];k.fillRect(q*32+(r%2?16:0)+1,r*16+1,30,14);}}).image;
 const brick=(rx,ry)=>{const t=new THREE.CanvasTexture(brickC);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return new THREE.MeshLambertMaterial({map:t});};
 const blind=new THREE.MeshBasicMaterial({map:ctex(64,128,k=>{k.fillStyle='#f4f6f8';k.fillRect(0,0,64,128);for(let y=0;y<128;y+=6){k.fillStyle='#c5d0da';k.fillRect(0,y,64,2);}k.fillStyle='#6b4a2c';k.fillRect(0,0,3,128);k.fillRect(61,0,3,128);k.fillRect(0,0,64,3);})});
 const M={oak:new THREE.MeshLambertMaterial({map:woodTex('#b9803f','#a87235',1)}),oakD:L(0x8a5527),maple:L(0xe6bd7a),chL:L(0xd9a55c),chD:L(0x8f5226),red:L(0xb3262a),navy:L(0x1f2f5c),blue:L(0x3f5f94),cream:L(0xe8dfc4),granite:L(0x2b2b2e),booth:L(0x40604a),mat:L(0x18181a),black:L(0x0c0c0c),amber:L(0xd9a13a,{transparent:true,opacity:.85}),kred:L(0xc0261e),kyel:L(0xe2b61e),iron:L(0x16181a),umb:L(0x1f4fa3),paver:L(0x9a968c),glass:L(0xcfe6ee,{transparent:true,opacity:.28,depthWrite:false}),lite:new THREE.MeshBasicMaterial({color:0xffffff})};
 const inst={},ibox=(m,w,h,d,x,y,z,ry)=>{(inst[m]=inst[m]||[]).push([w,h,d,x,y,z,ry||0]);};
 const mesh=(g,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);s.add(o);return o;};
 const wp=(w,h,x,y,z,ry,m)=>mesh(new THREE.PlaneGeometry(w,h),m,x,y,z,0,ry);
 const sign=(txt,w,h,x,y,z,ry,bg,fg,two)=>{const t=ctex(512,Math.round(512*h/w),(k,W,H)=>{k.fillStyle=bg;k.fillRect(0,0,W,H);k.fillStyle=fg;k.textAlign='center';k.textBaseline='middle';let px=H*.62;k.font='700 '+px+'px '+F;const mw=k.measureText(txt).width;if(mw>W*.92){px*=W*.92/mw;k.font='700 '+px+'px '+F;}k.fillText(txt,W/2,H/2+2);});wp(w,h,x,y,z,ry,new THREE.MeshBasicMaterial({map:t,side:two?THREE.DoubleSide:THREE.FrontSide}));};
 mesh(new THREE.PlaneGeometry(8,20),new THREE.MeshLambertMaterial({map:tile}),3,0,0,-Math.PI/2);mesh(new THREE.PlaneGeometry(6,20),new THREE.MeshLambertMaterial({map:carpet}),-4,0,0,-Math.PI/2);mesh(new THREE.PlaneGeometry(14,20),new THREE.MeshBasicMaterial({map:ceil}),0,CH,0,Math.PI/2);
 for(const x of [-4.5,-1.5,1.5,4.5])for(let z=-8;z<=8;z+=4)ibox('lite',1.2,.03,.6,x,CH-.02,z);
 // TVs: one live recap channel plus two still channels
 const tvc=document.createElement('canvas');tvc.width=640;tvc.height=360;const tvt=new THREE.CanvasTexture(tvc);
 const ch2=ctex(320,180,(k,W,H)=>{const g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6db3e8');g.addColorStop(.5,'#bfe0f2');k.fillStyle=g;k.fillRect(0,0,W,H);k.fillStyle='#2f6a30';k.fillRect(0,80,W,30);k.fillStyle='#4d9a41';k.fillRect(0,100,W,80);k.fillStyle='#7fd163';k.beginPath();k.ellipse(190,132,90,20,0,0,7);k.fill();k.fillStyle='#fff';k.fillRect(214,84,2,46);k.fillStyle='#d8412f';k.fillRect(216,84,18,11);k.fillStyle='#14231d';k.fillRect(0,H-26,W,26);k.fillStyle='#f2c230';k.font='700 16px '+F;k.fillText('LIVE  ·  FOX CREEK  ·  HOLE 18',10,H-8);});
 const ch3=ctex(320,180,(k,W,H)=>{k.fillStyle='#152a52';k.fillRect(0,0,W,H);k.fillStyle='#d8412f';k.fillRect(0,0,W,34);k.fillStyle='#fff';k.font='700 22px '+F;k.fillText('LIVONIA GOLF TONIGHT',10,24);k.font='600 18px '+F;['Closest to the pin  ·  Hole 8','Long drive  ·  Hole 5','Skins game tees off at 6'].forEach((t,i)=>k.fillText(t,14,66+i*34));});
 const kc=document.createElement('canvas');kc.width=640;kc.height=360;const kt=new THREE.CanvasTexture(kc);
 const scv=document.createElement('canvas');scv.width=640;scv.height=360;const sct=new THREE.CanvasTexture(scv);
 const chans=[tvt,sct,kt,ch2,sct,ch3,kt];let tn=0;
 const tv=(w,x,y,z,ry)=>{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(w+.08,w*.5625+.08,.05),M.black));const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.5625),new THREE.MeshBasicMaterial({map:chans[tn++%3]}));p.position.z=.03;g.add(p);g.position.set(x,y,z);g.rotation.y=ry;s.add(g);};
 // far wall: brick, windows with blinds, fireplace, TVs, navy band
 mesh(new THREE.BoxGeometry(10.3,2.3,.2),brick(10.3,3),-1.85,1.15,-HZ-.1);mesh(new THREE.BoxGeometry(2.3,2.3,.2),brick(2.3,3),5.85,1.15,-HZ-.1);for(const x of [3.3,4.7])ibox('oak',.14,2.3,.3,x,1.15,-HZ-.1);ibox('glass',.05,2.1,1.4,3.2,1.05,-HZ-.85,.2);ibox('oakD',1.4,.04,.4,4,0,-HZ-.1);ibox('oakD',14,.7,.2,0,2.65,-HZ-.1);ibox('navy',14,.6,.2,0,3.3,-HZ-.1);ibox('cream',14,.04,.22,0,3.02,-HZ-.1);
 mesh(new THREE.BoxGeometry(2.2,CH,.6),brick(2,4),0,CH/2,-HZ+.3);ibox('black',.95,.75,.08,0,.6,-HZ+.6);ibox('oakD',1.5,.08,.25,0,1.25,-HZ+.68);sol(-1.1,1.1,-HZ,-HZ+.6);
 for(const x of [-5.6,-4,-2.4,2.4,4,5.6]){if(x!==4)wp(1.35,1.75,x,1.33,-HZ+.01,0,blind);tv(1.25,x,2.65,-HZ+.04,0);}tv(1.5,0,2.55,-HZ+.63,0);
 // left wall: windows the whole length
 mesh(new THREE.BoxGeometry(.2,2.3,.5),brick(.5,3),-HX-.1,1.15,-9.75);mesh(new THREE.BoxGeometry(.2,2.3,18.1),brick(18.1,3),-HX-.1,1.15,.95);for(const z of [-9.5,-8.1])ibox('oak',.3,2.3,.14,-HX-.1,1.15,z);ibox('glass',1.4,2.1,.05,-HX-.85,1.05,-9.6,.2);ibox('oakD',.4,.04,1.4,-HX-.1,0,-8.8);ibox('oakD',.2,.7,20,-HX-.1,2.65,0);ibox('navy',.2,.6,20,-HX-.1,3.3,0);ibox('cream',.22,.04,20,-HX-.1,3.02,0);
 for(let z=-8.8,i=0;z<=7.3;z+=1.6,i++){if(i>0)wp(1.35,1.75,-HX+.01,1.33,z,Math.PI/2,blind);if(i%2===0)tv(1.5,-HX+.04,2.65,z+.8,Math.PI/2);}
 // right wall behind the bar, near wall by the entrance
 ibox('cream',.2,2.3,20,HX+.1,1.15,0);ibox('red',.2,1.3,20,HX+.1,2.95,0);ibox('blue',7,CH,.2,-3.5,CH/2,HZ+.1);ibox('red',7,CH,.2,3.5,CH/2,HZ+.1);
 const duct=L(0xa3a8ad);mesh(new THREE.CylinderGeometry(.22,.22,20,14),duct,6.45,3.1,0,Math.PI/2);mesh(new THREE.CylinderGeometry(.2,.2,14,14),duct,0,3.2,-9.45,0,0,Math.PI/2);
 // the bar
 const barPts=[[7,-6.6],[5.5,-6.6],[4.35,-5.45],[4.35,2.45],[5.5,3.6],[7,3.6]],barSegs=[];
 for(let k=0;k<barPts.length-1;k++){const a=barPts[k],b=barPts[k+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,ry=Math.atan2(dx,dz);let nx=-dz/l,nz=dx/l;if((6.2-mx)*nx+(-1.5-mz)*nz>0){nx=-nx;nz=-nz;}
  ibox('oak',.7,1.05,l+.5,mx-nx*.05,.525,mz-nz*.05,ry);ibox('granite',.95,.06,l+.62,mx,1.08,mz,ry);ibox('oak',.12,.1,l+.7,mx+nx*.47,1.085,mz+nz*.47,ry);ibox('oakD',.06,.06,l+.6,mx+nx*.42,.22,mz+nz*.42,ry);barSegs.push({a,dx:dx/l,dz:dz/l,l,nx,nz});}
 for(let q=0;q<9;q++)ibox('amber',.07,.15,.07,4.2+(q%2)*.12,1.19,-4.6+q*.85);
 sol(4,HX,-6.9,3.95);sol(4.6,HX,-7.1,-6.2);
 ibox('oak',.6,1,9,6.7,.5,-1.25);ibox('cream',.05,1.15,9,6.97,1.65,-1.25);ibox('oakD',.3,.04,9,6.82,1.42,-1.25);ibox('oakD',.3,.04,9,6.82,1.82,-1.25);ibox('oak',.5,.25,9.4,6.75,2.3,-1.25);
 for(const z of [-5.85,-1.25,3.35])ibox('oak',.2,CH,.2,6.85,CH/2,z);
 const br=rng(77),bot=new THREE.InstancedMesh(new THREE.CylinderGeometry(.04,.045,.28,8),L(0xffffff),70),m4=new THREE.Matrix4(),col=new THREE.Color();for(let i=0;i<70;i++){m4.makeTranslation(6.82,i%2?1.58:1.98,-5.5+(i>>1)*.245);bot.setMatrixAt(i,m4);col.setHSL(br(),.65,.3+br()*.3);bot.setColorAt(i,col);}s.add(bot);
 for(let i=0;i<8;i++)ibox(i%2?'black':'lite',.05,.22,.05,4.75,1.22,-2+i*.16);
 for(const z of [-4.6,-2.4,-.2,2])tv(1.7,6.93,2.95,z,-Math.PI/2);
 sign("COACH'S CORNER",1.9,.5,6.94,1.72,2.35,-Math.PI/2,'#e8dfc4','#2f7a45');
 const chair=(x,z,ry,high,m)=>{const sh=high?.76:.46,sn=Math.sin(ry),cs=Math.cos(ry);ibox(m,.42,.05,.42,x,sh,z,ry);ibox(m,.42,.55,.04,x-sn*.2,sh+.33,z-cs*.2,ry);for(const [a,b] of [[.18,.18],[-.18,.18],[.18,-.18],[-.18,-.18]])ibox(m,.04,sh,.04,x+a*cs+b*sn,sh/2,z-a*sn+b*cs,ry);};
 for(const sg of barSegs){const n=Math.floor((sg.l-.3)/.74);for(let q=0;q<n;q++){const t=(sg.l-(n-1)*.74)/2+q*.74,x=sg.a[0]+sg.dx*t+sg.nx*.88,z=sg.a[1]+sg.dz*t+sg.nz*.88;if(x<6.6)chair(x,z,Math.atan2(-sg.nx,-sg.nz),true,'chD');}}
 for(const z of [-5,-1.2,2.6])ibox('mat',1,.015,3.3,2.7,.008,z);ibox('mat',1,.015,2.6,2.7,.008,6.4);
 // high-top tables
 for(const z of [-6.5,-3.5,-.5,2.5]){ibox('maple',.8,.07,1.5,1.2,1.05,z);ibox('black',.1,1.02,.1,1.2,.51,z);ibox('black',.5,.03,.5,1.2,.015,z);for(const dz of [-.38,.38]){chair(.55,z+dz,Math.PI/2,true,'chL');chair(1.85,z+dz,-Math.PI/2,true,'chL');}sol(.4,2,z-.75,z+.75);}
 // oak and glass divider, then booths on the carpet side
 ibox('oak',.14,1,12.5,-1,.5,-1.25);ibox('oakD',.2,.05,12.5,-1,1.02,-1.25);for(let i=0;i<=8;i++){const z=-7.5+i*1.5625;ibox('oak',.14,1.55,.14,-1,.775,z);ibox('oakD',.2,.05,.2,-1,1.57,z);if(i<8)ibox('glass',.03,.42,1.42,-1,1.25,z+.78);}sol(-1.15,-.85,-7.6,5.1);
 for(let i=0;i<6;i++){const z=-6.5+i*1.9;ibox('oak',1.2,.05,.7,-1.8,.75,z);ibox('black',.1,.73,.1,-1.8,.37,z);for(const d of [-1,1]){ibox('booth',1.25,.45,.45,-1.8,.225,z+d*.7);ibox('booth',1.25,1.15,.12,-1.8,.575,z+d*.95);ibox('oakD',1.27,.05,.16,-1.8,1.17,z+d*.95);}}sol(-2.45,-1.15,-7.6,4.1);
 // window-side dining tables
 for(let z=-8;z<=7.1;z+=2.5){if(z<-7.9)continue;ibox('kred',.05,.17,.05,-5.25,.86,z+.05);ibox('kyel',.05,.17,.05,-5.35,.86,z-.05);ibox('oakD',.8,.05,1.6,-5.3,.75,z);ibox('black',.1,.73,.1,-5.3,.37,z);for(const dz of [-.4,.4]){chair(-5.95,z+dz,Math.PI/2,false,'chD');chair(-4.65,z+dz,-Math.PI/2,false,'chD');}sol(-6.2,-4.4,z-.8,z+.8);}
 // entrance vestibule, host stand, hanging sign
 for(const x of [-3.7,-1.3])ibox('oak',.2,2.6,.25,x,1.3,9.85);ibox('oak',2.6,.5,.25,-2.5,2.45,9.85);for(const x of [-3.05,-1.95])ibox('glass',1.05,2.15,.05,x,1.08,9.92);
 sign("COACH'S CORNER",1.9,.34,-2.5,2.45,9.71,Math.PI,'#16233f','#e8dfc4');sign('Homemade Pizza',2.3,.42,-2.5,3.15,9.98,Math.PI,'#e8dfc4','#b3262a');sign('EXIT',.42,.2,-2.5,2.82,9.97,Math.PI,'#f4f4f4','#c81e1e');
 ibox('red',1.7,1.1,.7,4.9,.55,7.7);ibox('oak',1.8,.05,.8,4.9,1.12,7.7);sol(4.05,5.75,7.35,8.05);
 sign('GOLFERS & CARRY OUTS',2.1,.36,3.1,3.05,5.2,0,'#f4f4f4','#1a1a1a',true);
 // string lights across the ceiling
 const sp=[],sc=[],pal=[[1,.25,.2],[.3,1,.4],[1,1,.9]];for(const [a,b] of [[[-6.8,3.3,-9.5],[6.5,3.3,6]],[[-6.8,3.3,8],[6.5,3.3,-7]]])for(let i=0;i<=70;i++){const t=i/70;sp.push(a[0]+(b[0]-a[0])*t,a[1]-Math.sin(t*Math.PI)*.35,a[2]+(b[2]-a[2])*t);sc.push(...pal[i%3]);}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(sp),3));sg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(sc),3));s.add(new THREE.Points(sg,new THREE.PointsMaterial({size:.07,vertexColors:true})));
 // small things that make it read as the real room: caddies, chalkboard, arcade cabinet, pennant row, framed prints, floor shadows
 for(const z of [-6.5,-3.5,-.5,2.5]){ibox('kred',.05,.17,.05,1.15,1.17,z);ibox('kyel',.05,.17,.05,1.27,1.17,z+.06);}
 for(let i=0;i<6;i++){const z=-6.5+i*1.9;ibox('kred',.05,.17,.05,-1.45,.86,z);ibox('kyel',.05,.17,.05,-1.45,.86,z+.1);}
 sign("COACH'S SPECIALS",1.5,.9,6.94,1.75,-3.2,-Math.PI/2,'#1d2420','#e8e2c8');
 ibox('black',.75,1.75,.7,5.9,.875,9.3);sign('GOLF',.6,.45,5.9,1.45,8.94,Math.PI,'#123a1e','#f2c230');sol(5.4,6.4,8.9,9.7);
 ['#2f7a45','#f2c230','#27408f','#b3262a','#9aa0a6','#2f7a45','#f2c230','#27408f'].forEach((cl,i)=>{const t=ctex(64,48,(k,W,H)=>{k.fillStyle=cl;k.beginPath();k.moveTo(0,0);k.lineTo(W,H/2);k.lineTo(0,H);k.fill();});wp(.9,.5,-5.6+i*1.6,3.3,-HZ+.02,0,new THREE.MeshBasicMaterial({map:t,transparent:true}));});
 for(let i=0;i<4;i++){const t=ctex(96,72,(k,W,H)=>{k.fillStyle='#3a2a1a';k.fillRect(0,0,W,H);const g=k.createLinearGradient(0,6,0,H-6);g.addColorStop(0,'#9cc4e4');g.addColorStop(.55,'#cfe2ee');g.addColorStop(.56,'#4d8a3f');g.addColorStop(1,'#6fa449');k.fillStyle=g;k.fillRect(6,6,W-12,H-12);k.fillStyle='#fff';k.fillRect(W/2+i*4-8,30,1.5,16);k.fillStyle='#d8412f';k.fillRect(W/2+i*4-6.5,30,7,5);});wp(.7,.52,-5.2+i*.95,1.7,HZ-.02,Math.PI,new THREE.MeshBasicMaterial({map:t}));}
 const shT=ctex(64,64,(k)=>{const g=k.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=g;k.fillRect(0,0,64,64);}),shM=new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false});
 const shadow=(x,z,w,d)=>{const o=mesh(new THREE.PlaneGeometry(w,d),shM,x,.012,z,-Math.PI/2);o.renderOrder=1;};
 for(const z of [-6.5,-3.5,-.5,2.5])shadow(1.2,z,2.6,2.6);for(let i=0;i<6;i++)shadow(-1.8,-6.5+i*1.9,2,2.2);for(let z=-8;z<=7.1;z+=2.5)if(z>-7.9)shadow(-5.3,z,2.6,2.6);shadow(3.7,-1.5,1.6,10);shadow(5.3,3.3,3,1.6);
 // ---------- patio ----------
 const gy=-.02;
 mesh(new THREE.PlaneGeometry(260,260),L(0x4c7f3a),-20,gy-.02,-20,-Math.PI/2);
 const pav=(x0,x1,z0,z1)=>mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshLambertMaterial({map:ctex(128,128,k=>{k.fillStyle='#8f8b82';k.fillRect(0,0,128,128);for(let a=0;a<4;a++)for(let b=0;b<4;b++){k.fillStyle=['#a7a399','#9d998f','#b0aca2'][(a*3+b)%3];k.fillRect(a*32+1,b*32+1,30,30);}},(x1-x0)/2,(z1-z0)/2)}),(x0+x1)/2,gy,(z0+z1)/2,-Math.PI/2);
 pav(-19,-7.2,-17,0);pav(-7.2,8,-17,-10.2);
 mesh(new THREE.BoxGeometry(.12,1.3,20),brick(20,2),-HX-.26,2.95,0);mesh(new THREE.BoxGeometry(1.5,.12,20.6),L(0x3a3a3c),-HX-.8,3.62,0,0,0,-.28);
 mesh(new THREE.BoxGeometry(14.4,1.3,.12),brick(14,2),0,2.95,-HZ-.26);
 mesh(new THREE.BoxGeometry(1.5,6,1.3),brick(2,7),0,3,-HZ-.75);sol(-.75,.75,-11.4,-10.2);sign("COACH'S CORNER",1.1,.5,0,3.6,-HZ-1.42,Math.PI,'#f4f1e6','#2f7a45');
 sign("COACH'S CORNER  ·  BAR & GRILL",5.2,.6,-HX-.34,2.75,-3.5,-Math.PI/2,'#1d4a33','#f2c230');
 const fenceT=ctex(64,64,(k)=>{k.clearRect(0,0,64,64);k.fillStyle='#14161a';for(let x=2;x<64;x+=12)k.fillRect(x,6,3,58);k.fillRect(0,6,64,3);k.fillRect(0,50,64,3);}),fence=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1),t=fenceT.clone();t.needsUpdate=true;t.wrapS=THREE.RepeatWrapping;t.repeat.set(l/1.1,1);const o=mesh(new THREE.PlaneGeometry(l,1.25),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.5,side:THREE.DoubleSide}),(x1+x2)/2,.62,(z1+z2)/2,0,Math.atan2(z1-z2,x2-x1));for(let q=0;q<=Math.round(l/2.2);q++){const f=q/Math.round(l/2.2);ibox('iron',.07,1.35,.07,x1+(x2-x1)*f,.67,z1+(z2-z1)*f);}};
 fence(-19,-17,-19,0);fence(-19,0,-7.2,0);fence(-19,-17,8,-17);fence(8,-17,8,-10.2);
 for(const [x,z] of [[-10.5,-5.5],[-14.5,-3],[-15.5,-8.5],[-11,-13.5],[-16,-14],[-4,-14],[1.2,-13.2],[5.6,-14.5]]){ibox('iron',1.1,.05,1.1,x,.74,z,.5);ibox('iron',.08,.74,.08,x,.37,z);mesh(new THREE.CylinderGeometry(.03,.03,2.5,6),M.iron,x,1.25,z);mesh(new THREE.ConeGeometry(1.45,.55,8),M.umb,x,2.6,z);for(const a of [0,1.57,3.14,4.71])chair(x+Math.cos(a)*.95,z+Math.sin(a)*.95,Math.atan2(-Math.cos(a),-Math.sin(a)),false,'iron');shadow(x,z,3.2,3.2);sol(x-.6,x+.6,z-.6,z+.6);}
 for(const [x,z] of [[-18.5,-16.5],[-18.5,-.5],[7.5,-16.5]]){ibox('oakD',.9,.5,.9,x,.25,z);for(let q=0;q<7;q++)ibox(q%2?'kred':'kyel',.14,.14,.14,x+(q%3-1)*.22,.6,z+((q*2)%3-1)*.22);}
 const sl=[],slc=[],pal2=[[1,.85,.5],[1,.95,.75]];for(const [a,b] of [[[-7.4,3,-.5],[-18.8,2.7,-16.8]],[[-7.4,3,-10.4],[-18.8,2.7,-.2]],[[7,3,-10.4],[-7,2.7,-16.8]],[[-7,3,-10.4],[7.8,2.7,-16.8]]]){for(let i=0;i<=40;i++){const t=i/40;sl.push(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.4,a[2]+(b[2]-a[2])*t);slc.push(...pal2[i%2]);}}
 const slg=new THREE.BufferGeometry();slg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(sl),3));slg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(slc),3));s.add(new THREE.Points(slg,new THREE.PointsMaterial({size:.09,vertexColors:true})));
 for(const [x,z] of [[-18.8,-16.8],[-18.8,-.2],[7.8,-16.8],[-7,-16.8]])mesh(new THREE.CylinderGeometry(.04,.04,2.8,6),M.iron,x,1.4,z);
 // hostess station by the front doors
 ibox('oak',.75,1.12,.5,-.4,.56,8.3);ibox('oakD',.85,.05,.6,-.4,1.14,8.3);ibox('navy',.3,.05,.22,-.5,1.19,8.3);ibox('cream',.2,.02,.28,-.12,1.18,8.3);sign('PLEASE WAIT TO BE SEATED',.62,.4,-.4,.72,8.56,0,'#1d4a33','#f2c230');sol(-.8,0,8.05,8.55);shadow(-.4,8.3,1.6,1.4);
 pav(-8,8.2,10.2,14.5);for(const [w,cx] of [[3.4,-5.5],[8.4,3]])mesh(new THREE.BoxGeometry(w,CH,.1),brick(w,4),cx,CH/2,HZ+.26);mesh(new THREE.BoxGeometry(2.6,1.05,.1),brick(2.6,1),-2.5,3.08,HZ+.26);
 mesh(new THREE.BoxGeometry(23.5,4.4,19),brick(22,5),20,2.2,-.5);mesh(new THREE.BoxGeometry(24.5,.25,20),L(0x3a3a3c),20,4.5,-.5);sign("FOX CREEK GOLF COURSE",5,.7,3,3.05,HZ+.33,0,'#1d4a33','#f2c230');
 Promise.all([loadGeo('fox-creek'),loadTrees()]).then(([g,T])=>barOutside(s,g,T)).catch(()=>{});
 const sunB=new THREE.DirectionalLight(0xfff2dc,.5);sunB.position.set(-.6,1,.3);s.add(sunB);
 const ub=new THREE.BoxGeometry(1,1,1),q=new THREE.Quaternion(),up=new v3(0,1,0);for(const k in inst){const im=new THREE.InstancedMesh(ub,M[k],inst[k].length);inst[k].forEach((a,i)=>{q.setFromAxisAngle(up,a[6]);m4.compose(new v3(a[3],a[4],a[5]),q,new v3(a[0],a[1],a[2]));im.setMatrixAt(i,m4);});im.frustumCulled=false;s.add(im);}
 s.add(new THREE.AmbientLight(0xfff4e6,.5));s.add(new THREE.HemisphereLight(0xffffff,0x8a6a4a,.24));for(const [x,z,it] of [[0,-6,.42],[0,0,.42],[0,6,.42],[5.6,-1.5,.5],[-4.5,-3,.3]]){const p=new THREE.PointLight(0xffe9c8,it,13);p.position.set(x,3.1,z);s.add(p);}
 bar={s,c,cols,tvc,tvt,sc:scv,sct,scT:0,kc,kt,keno:{g:4000+Math.floor(Math.random()*900),t0:0,nums:[]},bx:HX-.35,bz:HZ-.35,x:2.7,z:8.7,yaw:0,pitch:0,recap:null,t:0,tvT:0,kT:0};
}
// Real surroundings for the bar: Fox Creek's aerial photo, trees, pins and the parking lot, placed around the clubhouse footprint.
// Beverage cart: drives a cart path on the hole now and then, and past the patio at the bar.
// Golfer avatar: stands at address beside the ball, swings with the meter, holds the finish.
let av=null;
function XMAS(){const d=new Date();return d.getMonth()===11&&d.getDate()===25;}
addEventListener('load',()=>{try{const k=document.querySelector('.kick');if(XMAS()&&k)k.textContent='Merry Christmas · '+k.textContent;}catch(e){}});
function mkGolfer(shirt){
 const L=c=>new THREE.MeshLambertMaterial({color:c}),B=(p,w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o;};
 const g=new THREE.Group(),body=new THREE.Group(),skin=L(0xd9a57e),tr=L(0x2b3140),sh=L(shirt),wh=L(0xf4f3ee),dk=L(0x1b1d20);g.add(body);
 for(const x of [-.14,.14]){B(body,.15,.86,.17,x,.5,0,tr);B(body,.16,.09,.3,x,.045,.05,wh);}
 const torso=new THREE.Group();torso.position.set(0,.93,0);torso.rotation.x=.5;body.add(torso);
 B(torso,.42,.17,.24,0,.04,0,tr);B(torso,.44,.5,.25,0,.36,0,sh);B(torso,.1,.07,.1,0,.65,0,skin);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.115,12,10),skin);head.position.set(0,.78,.02);head.castShadow=true;torso.add(head);
 if(XMAS()){ // Christmas Day: Santa hat instead of the cap
  const red=L(0xc8102e),hat=new THREE.Group();hat.position.set(0,.85,.01);hat.rotation.x=-.5;torso.add(hat);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.128,.128,.07,14),wh);band.position.y=.02;band.castShadow=true;hat.add(band);
  const cone=new THREE.Mesh(new THREE.ConeGeometry(.118,.3,14),red);cone.position.set(0,.2,0);cone.castShadow=true;hat.add(cone);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.05,.16,10),red);tip.position.set(0,.36,-.05);tip.rotation.x=-1.1;hat.add(tip);
  const pom=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),wh);pom.position.set(0,.385,-.13);pom.castShadow=true;hat.add(pom);}
 else{B(torso,.25,.08,.25,0,.87,.01,wh);B(torso,.22,.025,.14,0,.84,.17,wh);}
 const arms=new THREE.Group();arms.position.set(0,.56,.06);arms.rotation.x=-.8;torso.add(arms);
 for(const x of [-.24,.24]){const a=B(arms,.09,.66,.09,x*.5,-.3,.02,skin);a.rotation.z=x>0?-.36:.36;B(arms,.11,.2,.11,x*.92,-.05,.01,sh).rotation.z=x>0?-.36:.36;}
 const club=new THREE.Group();club.position.set(0,-.6,.03);club.rotation.x=-.42;arms.add(club);
 B(club,.022,1.02,.022,0,-.48,0,L(0xb9bcc2));const hp=new THREE.Group();hp.position.set(0,-1.0,0);hp.rotation.x=.72;club.add(hp);const hd=B(hp,.05,.055,.12,0,.01,.05,dk);B(club,.03,.2,.03,0,-.02,0,dk);
 g.scale.setScalar(1.0936);g.userData={arms,torso,hd,body,head(k){hd.scale.set(k==='putter'?.55:k==='wood'?2.1:1,k==='putter'?.6:k==='wood'?1.25:1,k==='putter'?1.05:k==='wood'?1.05:1);}};return g;
}
function avInit(){
 const act=store.golfers.find(q=>q.id===store.active),col=new THREE.Color(act&&act.color||'#f2c230').getHex();
 if(av&&av.col!==col){dispose(av.g);av=null;}
 if(!av){av={g:mkGolfer(col),col,th:0,fol:-1,off:null};av.g.updateMatrixWorld(true);const p=av.g.userData.hd.getWorldPosition(new THREE.Vector3());av.off={x:p.x+.075,z:p.z};}
 scene.add(av.g);av.th=0;av.fol=-1;
}
function avFrame(dt){
 if(!av||!hole)return;const u=av.g.userData,putt=CLUBS[club].putt||(shot&&shot.putt),A=putt?.38:2.25;let tg=0;
 if(st==='aim'||st==='m1'||st==='m2'||st==='swing'){const fx=-Math.cos(aim),fz=Math.sin(aim),ry=Math.atan2(fx,fz),c=Math.cos(ry),s=Math.sin(ry),ox=av.off.x*c+av.off.z*s,oz=-av.off.x*s+av.off.z*c,x=ball.x-ox,z=ball.z-oz;
  av.g.position.set(x,hole.H(x,z),z);av.g.rotation.y=ry;av.fol=-1;av.g.visible=!fly&&!reading&&!(gp&&gp.watchPid);
  if(st==='swing'&&pend){const pw=Math.max(.25,Math.min(1,pend.p)),T1=putt?.42:.62,T2=putt?.2:.2,B=A*(putt?pw:.45+.55*pw);pend.t+=dt;
   if(pend.t<T1){const k=pend.t/T1;av.th=-B*(1-(1-k)*(1-k));}else if(pend.t<T1+T2){const k=(pend.t-T1)/T2;av.th=-B*(1-k*k);}else{const q=pend;pend=null;av.th=0;fireNow(q.p,q.err);}}
  else av.th+=(0-av.th)*Math.min(1,dt*18);}
 else{if(av.fol<0)av.fol=0;av.fol+=dt;const k=Math.min(1,av.fol/.32),e=1-(1-k)*(1-k);av.th+=((putt?.5:2.5)*e-av.th)*Math.min(1,dt*22);}
 u.arms.rotation.z=av.th;u.torso.rotation.y=av.th*.3;u.body.rotation.y=av.th*.08;u.head(putt?'putter':club<=2?'wood':'iron');
}
// Test harness: plays whole rounds with a tapping "golfer" whose timing errors are drawn at random, with no drawing, to measure scoring.
let SIM=false,simN=0,SIMDET=false,SIMTRIAL=false,SIMNOCUP=false;const DIFFP={th:2.7,ds:2.9,pu:1.55,pp:1.2,cap:.062,capV:1.5,hk:.18,pk:{easy:[.016,.004,.02],std:[.026,.006,.03],tour:[.034,.009,.04]},gim:{easy:2.5,std:1.5,tour:0}};/* pk: per tier [radians of line per unit of direction-tap error, random line scatter in radians, random pace scatter]; gim: tap-in distance in feet *//* tuned with simRounds so a well-timed, well-read round lands around par */let _gs=null;function gs(){if(_gs!=null){const v=_gs;_gs=null;return v;}let u=0;while(!u)u=Math.random();const m=Math.sqrt(-2*Math.log(u)),a=6.2832*Math.random();_gs=m*Math.sin(a);return m*Math.cos(a);}
function simRounds(n,sp,sd,smart){
 const trial=(a,p)=>{const sv={x:ball.x,y:ball.y,z:ball.z,st,strokes,lie,club,pinD,aim,shot,maxPutt};SIMDET=SIMTRIAL=true;SIMNOCUP=!!CLUBS[club].putt;aim=a;const ux=(hole.cup.x-sv.x)/Math.max(.01,sv.pinD),uz=(hole.cup.z-sv.z)/Math.max(.01,sv.pinD);let cross=null;fireNow(p,0);let k=0;while((st==='fly'||st==='roll')&&k++<120*80){step(1/120);if(cross==null&&(ball.x-sv.x)*ux+(ball.z-sv.z)*uz>=sv.pinD)cross=-(ball.x-sv.x)*uz+(ball.z-sv.z)*ux;}
  const r={x:ball.x,z:ball.z,h:st==='holed',pen:strokes-sv.strokes>1,went:(ball.x-sv.x)*ux+(ball.z-sv.z)*uz,cross:cross==null?-(ball.x-sv.x)*uz+(ball.z-sv.z)*ux:cross};SIMDET=SIMTRIAL=SIMNOCUP=false;ball.x=sv.x;ball.y=sv.y;ball.z=sv.z;ball.vx=ball.vy=ball.vz=0;st=sv.st;strokes=sv.strokes;lie=sv.lie;club=sv.club;pinD=sv.pinD;aim=sv.aim;shot=sv.shot;maxPutt=sv.maxPutt;return r;};
 let spare=null;const gauss=()=>{if(spare!=null){const v=spare;spare=null;return v;}let u=0,v=0;while(!u)u=Math.random();v=Math.random();const m=Math.sqrt(-2*Math.log(u));spare=m*Math.sin(6.2832*v);return m*Math.cos(6.2832*v);};
 if(n<0){ // putting check: -n putts from sp feet at random angles on each green; returns make rate and putts to hole out
  const ft=sp,N=-n,gauss=()=>gs(),res={ft,make:0,putts:0,n:0},kp={hole,strokes,x:ball.x,z:ball.z};SIM=true;
  try{for(let i=0;i<18;i++){hole=buildHole(i);for(let j=0;j<N;j++){const an=Math.random()*6.2832;ball.x=hole.cup.x+Math.cos(an)*ft/3;ball.z=hole.cup.z+Math.sin(an)*ft/3;ball.vx=ball.vy=ball.vz=0;if(hole.surf(ball.x,ball.z)!=='green')continue;strokes=0;atRest(false);let g=0;
    while(st!=='holed'&&g++<8){const mx=clubMax();let a=aim,pp=Math.min(1.08,pinD/mx);for(let q=0;q<5;q++){const r=trial(a,pp);const ex=r.x-hole.cup.x-Math.sin(a)*.45,ez=r.z-hole.cup.z-Math.cos(a)*.45,al=ex*Math.sin(a)+ez*Math.cos(a),lat=-ex*Math.cos(a)+ez*Math.sin(a);{const pt=CLUBS[club].putt,want=pinD+(pt?.45:0),went=Math.max(.05,pt?r.went:want+al);pp=clamp(pp*Math.pow(want/went,pt?1:.9),.02,1.08);a+=Math.atan2(pt?r.cross:lat,Math.max(.5,pt?pinD:want))*.9;}}
     aim=a;fireNow(clamp(pp+gauss()*.012,.03,1.1),clamp(gauss()*smart,-3,3));let k=0;while(st==='roll'&&k++<9600)step(1/120);if(st==='roll'){ball.vx=ball.vz=0;settle();}if(st==='wait')atRest(false);if(g===1&&st==='holed'&&strokes===1)res.make++;}
    res.putts+=strokes;res.n++;}}}finally{SIM=false;hole=kp.hole;strokes=kp.strokes;ball.x=kp.x;ball.z=kp.z;if(hole)atRest(false);}
  return{ft,make:+(res.make/res.n*100).toFixed(0),avgPutts:+(res.putts/res.n).toFixed(2),n:res.n};}
 const keep={hole,strokes,x:ball.x,z:ball.z,wind},cache={},scores=[],S={fw:0,fwN:0,gir:0,putts:0,prox:0,proxN:0,holes:0,pen:0,dist:{}};SIM=true;
 try{for(let r=0;r<n;r++){let tot=0;for(let i=0;i<18;i++){
  hole=cache[i]||(cache[i]=buildHole(i));strokes=0;const mph=Math.max(0,Math.round(WX.wind*(.8+Math.random()*.4))),to=(WX.dir+180+(Math.random()-.5)*24)*Math.PI/180;wind={x:Math.sin(to)*mph*MPH,z:-Math.cos(to)*mph*MPH,mph};
  ball.x=hole.tee.x;ball.z=hole.tee.z;ball.vx=ball.vy=ball.vz=0;atRest(true);let guard=0,gir=false,reached=false;
  while(st!=='holed'&&guard++<45){const c=CLUBS[club],mx=clubMax(),need=pinD>mx*1.02?1:Math.min(1.08,pinD/mx),tee=strokes===0,wasPutt=c.putt,s0=strokes;let a=aim,pp=need;
   // a golfer who reads the shot: try it in the head, correct for slope, wind and elevation, then swing with human timing
   if(pinD<=mx*1.02&&smart)for(let q=0;q<(wasPutt?5:2);q++){const r=trial(a,pp);if(r.h||r.pen)break;const past=wasPutt?.45:0,ex=r.x-hole.cup.x-Math.sin(a)*past,ez=r.z-hole.cup.z-Math.cos(a)*past,al=ex*Math.sin(a)+ez*Math.cos(a),lat=-ex*Math.cos(a)+ez*Math.sin(a);{const pt=CLUBS[club].putt,want=pinD+(pt?.45:0),went=Math.max(.05,pt?r.went:want+al);pp=clamp(pp*Math.pow(want/went,pt?1:.9),.02,1.08);a+=Math.atan2(pt?r.cross:lat,Math.max(.5,pt?pinD:want))*.9;}}
   const p=clamp(pp+gauss()*(CLUBS[club].putt?.012:sp),.03,1.1),err=clamp(gauss()*sd,-3,3);aim=a;
   if(wasPutt)S.putts++;fireNow(p,err);let k=0;while((st==='fly'||st==='roll')&&k++<120*80)step(1/120);if(st==='fly'||st==='roll'){ball.vx=ball.vy=ball.vz=0;settle();}
   if(strokes-s0>1)S.pen++;if(st==='wait')atRest(false);if(st==='holed')break;
   if(tee&&hole.par>3){S.fwN++;if(lie==='fairway')S.fw++;}
   if(!reached&&(lie==='green')){reached=true;if(strokes<=hole.par-2)gir=true;if(!wasPutt){S.prox+=pinD*3;S.proxN++;}}}
  if(gir)S.gir++;S.holes++;tot+=simN;const d=simN-hole.par;S.dist[d]=(S.dist[d]||0)+1;S.byHole=S.byHole||Array(18).fill(0);S.byHole[i]+=d;}scores.push(tot);}}
 finally{SIM=false;hole=keep.hole;strokes=keep.strokes;ball.x=keep.x;ball.z=keep.z;wind=keep.wind;if(hole)atRest(false);}
 scores.sort((a,b)=>a-b);const par=COURSE.par.reduce((a,b)=>a+b,0),avg=scores.reduce((a,b)=>a+b,0)/n;
 return{par,avg:+avg.toFixed(1),best:scores[0],p10:scores[Math.floor(n*.1)],median:scores[n>>1],p90:scores[Math.floor(n*.9)],worst:scores[n-1],underPar:+(scores.filter(v=>v<par).length/n*100).toFixed(0),fairways:+(S.fw/S.fwN*100).toFixed(0),gir:+(S.gir/S.holes*100).toFixed(0),puttsPerRound:+(S.putts/n).toFixed(1),proxFt:+(S.prox/Math.max(1,S.proxN)).toFixed(1),penPerRound:+(S.pen/n).toFixed(1),holeScores:S.dist,byHole:S.byHole.map(v=>+(v/n).toFixed(2))};
}
function mkCart(u){
 const g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c}),B=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o;};
 const wh=L(0xf3f1ea),dk=L(0x1b1d20),gr=L(0x1d4a33),sk=L(0xe6b592);
 B(1.2,.3,2.5,0,.42,0,wh);B(1.15,.45,.75,0,.8,.95,wh);B(1.2,.08,2.2,0,1.92,-.05,gr);for(const [x,z] of [[-.55,.6],[.55,.6],[-.55,-.95],[.55,-.95]])B(.05,1.25,.05,x,1.28,z,dk);
 B(1.1,.12,.5,0,.78,.05,dk);B(1.1,.5,.1,0,1.02,-.22,dk);
 B(1.15,.6,.95,0,.87,-.8,L(0xdadde0));B(.5,.34,.4,-.28,1.34,-.8,L(0xc8322a));B(.5,.34,.4,.28,1.34,-.8,L(0x2a5db0));for(let i=0;i<4;i++)B(.09,.2,.09,-.4+i*.27,1.27,-.42,L(i%2?0xd9a13a:0x7a4a1c));
 for(const [x,z] of [[-.6,.85],[.6,.85],[-.6,-.85],[.6,-.85]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,.18,10),dk);w.rotation.z=Math.PI/2;w.position.set(x,.23,z);g.add(w);}
 B(.36,.5,.24,-.25,1.12,.02,L(0xe8518a));B(.34,.14,.4,-.25,.9,.2,L(0x2b3a67));const hd=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),sk);hd.position.set(-.25,1.53,.03);g.add(hd);
 B(.3,.05,.34,-.25,1.63,.1,wh);B(.09,.3,.09,-.25,1.45,-.15,L(0xd9b45a));B(.08,.08,.34,-.4,1.2,.25,sk);B(.08,.08,.34,-.1,1.2,.25,sk);B(.3,.04,.04,-.25,1.2,.44,dk);
 g.scale.setScalar(u);return g;
}
function cartRun(g,pts,sp,H){
 const seg=[];let len=0;for(let i=0;i+1<pts.length;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(l);len+=l;}let d=0;
 return dt=>{d+=sp*dt;if(d>=len)return false;let r=d,i=0;while(r>seg[i]&&i<seg.length-1)r-=seg[i++];const a=pts[i],b=pts[i+1],t=seg[i]?r/seg[i]:0,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;g.position.set(x,H?H(x,z):0,z);const ty=Math.atan2(b[0]-a[0],b[1]-a[1]);let dy=ty-g.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));g.rotation.y+=dy*Math.min(1,dt*4);return true;};
}
let cart=null;const CART_ON=false; // beverage cart switched off for now
function cartReset(first){if(cart&&cart.g)scene.remove(cart.g);cart={g:null,run:null,t:first?25+Math.random()*50:70+Math.random()*110};}
function cartFrame(dt){
 if(!CART_ON||!cart||!hole)return;if(cart.run){if(!cart.run(dt)){scene.remove(cart.g);cartReset(false);}return;}
 cart.t-=dt;if(cart.t>0)return;const bb=hole.bb,inb=(x,z)=>x>bb.minX+6&&x<bb.maxX-6&&z>bb.minZ+6&&z<bb.maxZ-6;let best=null,bl=0;
 for(const p of hole.paths||[]){let cur=[],l=0;const end=()=>{if(l>bl){bl=l;best=cur;}cur=[];l=0;};for(let i=0;i<p.length;i+=2){if(inb(p[i],p[i+1])){if(cur.length)l+=Math.hypot(p[i]-cur[cur.length-1][0],p[i+1]-cur[cur.length-1][1]);cur.push([p[i],p[i+1]]);}else end();}end();}
 if(!best||bl<60){cart.t=120;return;}if(Math.random()<.5)best=best.slice().reverse();
 if(!cart.g)cart.g=mkCart(1.0936);cart.g.rotation.y=Math.atan2(best[1][0]-best[0][0],best[1][1]-best[0][1]);scene.add(cart.g);cart.run=cartRun(cart.g,best,6.2,(x,z)=>hole.H(x,z));cart.run(0);toast('Beverage cart coming through',2200);
}
function barOutside(s,g,T){
 const CX=258,CZ=87,K=.9144,mx=x=>(x-CX)*K,mz=z=>(z-CZ)*K,v3=THREE.Vector3;
 if(g.aerial){const m=g.aerial.m,im=g.aerial.im,x0=Math.max(m.x0,CX-340),x1=Math.min(m.x1,CX+340),z0=Math.max(m.z0,CZ-340),z1=Math.min(m.z1,CZ+340),sx=im.width/(m.x1-m.x0),sz=im.height/(m.z1-m.z0);
  const c=document.createElement('canvas');c.width=2048;c.height=Math.round(2048*(z1-z0)/(x1-x0));const k=c.getContext('2d');k.drawImage(im,(x0-m.x0)*sx,(z0-m.z0)*sz,(x1-x0)*sx,(z1-z0)*sz,0,0,c.width,c.height);
  const S=c.width/(x1-x0),poly=(P,f)=>{k.beginPath();for(let i=0;i<P.p.length;i+=2)k[i?'lineTo':'moveTo']((P.p[i]-x0)*S,(P.p[i+1]-z0)*S);k.closePath();k.fillStyle=f;k.fill();};
  g.fairway.forEach(P=>poly(P,'rgba(98,162,74,.5)'));g.green.forEach(P=>poly(P,'rgba(132,202,104,.72)'));g.tee.forEach(P=>poly(P,'rgba(120,186,92,.65)'));g.water.forEach(P=>poly(P,'rgba(28,107,194,.88)'));g.bunker.forEach(P=>poly(P,'rgba(226,212,170,.75)'));
  g.park.forEach(P=>{poly(P,'rgba(74,76,80,.8)');k.save();k.clip();k.strokeStyle='rgba(240,240,235,.75)';k.lineWidth=Math.max(1,.12*S);for(let z=P.z0+4,r=0;z<P.z1-3;z+=(r++%2?13:6.2))for(let x=P.x0+1.5;x<P.x1;x+=3.05){k.beginPath();k.moveTo((x-x0)*S,(z-3-z0)*S);k.lineTo((x-x0)*S,(z+3-z0)*S);k.stroke();}k.restore();});
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;const o=new THREE.Mesh(new THREE.PlaneGeometry((x1-x0)*K,(z1-z0)*K),new THREE.MeshBasicMaterial({map:t,color:0xe2e2e2}));o.rotation.x=-Math.PI/2;o.position.set(mx((x0+x1)/2),-.03,mz((z0+z1)/2));s.add(o);}
 const near=(x,z,r)=>Math.hypot(x-CX,z-CZ)<r,inB=(x,z)=>x>-21&&x<33&&z>-19&&z<16;
 if(T&&T.imp){const by={};g.trees.forEach((t,i)=>{if(!near(t[0],t[1],330))return;const x=mx(t[0]),z=mz(t[1]);if(inB(x,z))return;const v=t[4]?i%3:Math.min(T.imp.length-1,3+i%2);(by[v]=by[v]||[]).push([x,z,t[2]*2.3*K,t[3]*K]);});
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new v3(0,1,0);for(const v in by){const a=by[v],im=new THREE.InstancedMesh(quadGeo(),new THREE.MeshBasicMaterial({map:T.imp[v],alphaTest:.4,side:THREE.DoubleSide,color:new THREE.Color(2.3,2.3,2.1)}),a.length);a.forEach((t,i)=>{q.setFromAxisAngle(up,i*1.7);const w=Math.max(.45*t[3],Math.min(t[3],t[2]));m4.compose(new v3(t[0],-.03,t[1]),q,new v3(w,t[3],w));im.setMatrixAt(i,m4);});im.frustumCulled=false;s.add(im);}}
 const pole=new THREE.MeshBasicMaterial({color:0xf4f4f0}),flag=new THREE.MeshBasicMaterial({color:0xd8322a,side:THREE.DoubleSide});
 const numT=(n,bg,fg)=>{const c=document.createElement('canvas');c.width=96;c.height=64;const k=c.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,96,64);k.fillStyle=fg;k.font='700 46px "Barlow Condensed","Arial Narrow",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(''+n,48,34);return new THREE.CanvasTexture(c);};
 const label=(txt,x,z)=>{const c=document.createElement('canvas');c.width=256;c.height=64;const k=c.getContext('2d');k.fillStyle='rgba(20,35,29,.82)';k.fillRect(0,0,256,64);k.fillStyle='#f2c230';k.font='700 38px "Barlow Condensed","Arial Narrow",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(txt,128,34);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),sizeAttenuation:false}));sp.scale.set(.15,.0375,1);sp.position.set(x,5.5,z);s.add(sp);};
 const TC={g:0xd4a514,w:0xf2f2ee,r:0xc8322a},dark=new THREE.MeshBasicMaterial({color:0x2a2a2a});
 g.holes.forEach((h,i)=>{
  if(near(h.cup[0],h.cup[1],330)){const x=mx(h.cup[0]),z=mz(h.cup[1]),ry=Math.atan2(-x,-z);const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.6,5),pole);a.position.set(x,1.3,z);s.add(a);label((i+1)+' GREEN',x,z);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.72),new THREE.MeshBasicMaterial({map:numT(i+1,'#d8322a','#fff'),side:THREE.DoubleSide}));f.position.set(x+Math.cos(ry)*.58,2.22,z-Math.sin(ry)*.58);f.rotation.y=ry;s.add(f);}
  const tw=h.tees.w;if(near(tw[0],tw[1],330)){for(const t in h.tees){const p=h.tees[t],x=mx(p[0]),z=mz(p[1]),dx=mx(h.c[1][0])-x,dz=mz(h.c[1][1])-z,l=Math.hypot(dx,dz)||1;for(const sd of [-1,1]){const b=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:TC[t]}));b.position.set(x-dz/l*2.2*sd,.08,z+dx/l*2.2*sd);s.add(b);}}
   const x=mx(tw[0]),z=mz(tw[1]),ry=Math.atan2(-x,-z),px=x+Math.cos(ry)*3,pz=z-Math.sin(ry)*3;const a=new THREE.Mesh(new THREE.BoxGeometry(.08,1.3,.08),dark);a.position.set(px,.65,pz);s.add(a);label((i+1)+' TEE',x,z);const f=new THREE.Mesh(new THREE.PlaneGeometry(.9,.6),new THREE.MeshBasicMaterial({map:numT(i+1,'#1d4a33','#f2c230'),side:THREE.DoubleSide}));f.position.set(px,1.45,pz);f.rotation.y=ry;s.add(f);}
 });
 {const cg=mkCart(1),route=[[-70,-2],[-40,-5],[-24.5,-7],[-24,-20],[-8,-23],[14,-22.5],[30,-27],[60,-40]];cg.visible=false;s.add(cg);let run=null,t=12+Math.random()*20,rev=false;
  bar.cartF=dt=>{if(run){if(!run(dt)){run=null;cg.visible=false;t=40+Math.random()*60;}return;}t-=dt;if(t>0)return;const r=rev?route.slice().reverse():route;rev=!rev;cg.rotation.y=Math.atan2(r[1][0]-r[0][0],r[1][1]-r[0][1]);run=cartRun(cg,r,4.6,null);run(0);cg.visible=true;};}
 // parked cars: rows inside the mapped lots, skipping anything against the building
 const cols=[0xb8bcc2,0x1c1d20,0xf1f1ee,0x7a1f22,0x23395d,0x6b7178,0x3c5a46],cars=[];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(const P of g.park){const a=P.x0,b=P.x1,c=P.z0,d=P.z1;if(!near((a+b)/2,(c+d)/2,300))continue;
  for(let z=c+4,r=0;z<d-3;z+=(r++%2?13:6.2))for(let x=a+3;x<b-3;x+=3.05){if(rnd()<.5||!pip(P,x,z)||!pip(P,x+1.4,z+2.6)||!pip(P,x-1.4,z-2.6))continue;const X=mx(x),Z=mz(z);if(inB(X,Z)&&Z<15.5)continue;cars.push([X,Z,Math.floor(rnd()*cols.length),rnd()<.3]);}}
 if(cars.length){const ub=new THREE.BoxGeometry(1,1,1),body=new THREE.InstancedMesh(ub,new THREE.MeshLambertMaterial(),cars.length),cab=new THREE.InstancedMesh(ub,new THREE.MeshLambertMaterial({color:0x15181c}),cars.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),col=new THREE.Color();
  cars.forEach((c,i)=>{const big=c[3];m4.compose(new v3(c[0],big?.62:.5,c[1]),q,new v3(1.85,big?.85:.62,big?4.9:4.4));body.setMatrixAt(i,m4);body.setColorAt(i,col.setHex(cols[c[2]]));m4.compose(new v3(c[0],big?1.3:1.02,c[1]+(big?.3:.15)),q,new v3(1.7,.5,big?2.9:2.2));cab.setMatrixAt(i,m4);});body.frustumCulled=cab.frustumCulled=false;s.add(body);s.add(cab);}
}
// Real football scores for the bar TVs. The public site reads ESPN's open scoreboard feed; where that is blocked the last saved snapshot is shown.
let SCORES=null;
function pullScores(){
 const L=[['NFL','nfl'],['NCAAF','college-football']];
 Promise.all(L.map(l=>fetch('https://site.api.espn.com/apis/site/v2/sports/football/'+l[1]+'/scoreboard').then(r=>r.json()).then(d=>(d.events||[]).map(e=>{const c=e.competitions[0],st=c.status||e.status,a=c.competitors.find(q=>q.homeAway==='away'),h=c.competitors.find(q=>q.homeAway==='home');
  return{lg:l[0],a:a.team.abbreviation,as:+a.score||0,h:h.team.abbreviation,hs:+h.score||0,st:st.type.state,det:st.type.shortDetail,dt:Date.parse(e.date)};})).catch(()=>null)))
 .then(r=>{const g=[].concat(...r.filter(Boolean));if(g.length)SCORES={t:Date.now(),live:true,games:g};}).catch(()=>{});
}
function drawScores(){
 const b=bar,k=b.sc.getContext('2d'),W=640,H=360,F='"Barlow Condensed","Arial Narrow",sans-serif',S=SCORES;k.fillStyle='#0b1622';k.fillRect(0,0,W,H);k.textBaseline='middle';
 k.fillStyle='#b3262a';k.fillRect(0,0,W,44);k.fillStyle='#fff';k.font='700 28px '+F;k.textAlign='left';k.fillText('SCOREBOARD',14,23);
 if(!S||!S.games||!S.games.length){k.font='600 26px '+F;k.textAlign='center';k.fillStyle='#9fb6cf';k.fillText('Scores unavailable right now',W/2,H/2);b.sct.needsUpdate=true;return;}
 const ord={in:0,post:1,pre:2},g=S.games.slice().sort((x,y)=>ord[x.st]-ord[y.st]||(x.st==='post'?y.dt-x.dt:x.dt-y.dt)),lgs=[...new Set(g.map(q=>q.lg))],lg=lgs[Math.floor(b.t/16)%lgs.length],G=g.filter(q=>q.lg===lg),pages=Math.max(1,Math.ceil(G.length/6)),pg=Math.floor(b.t/8)%pages,rows=G.slice(pg*6,pg*6+6);
 k.textAlign='right';k.font='600 18px '+F;k.fillText(lg+(pages>1?'   '+(pg+1)+'/'+pages:'')+'   ·   '+(S.live?'LIVE':'AS OF '+new Date(S.t).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).toUpperCase()),W-14,23);
 rows.forEach((q,i)=>{const x=10+(i%2)*315,y=54+Math.floor(i/2)*88,live=q.st==='in';k.fillStyle=live?'#16324f':'#122131';k.fillRect(x,y,305,80);if(live){k.fillStyle='#f2c230';k.fillRect(x,y,5,80);}
  const line=(ab,sc,yy,win)=>{k.textAlign='left';k.font=(win?'700':'500')+' 28px '+F;k.fillStyle=win?'#fff':'#b9c6d3';k.fillText(ab,x+16,yy);if(q.st!=='pre'){k.textAlign='right';k.fillText(''+sc,x+150,yy);}};
  line(q.a,q.as,y+24,q.st==='pre'||q.as>=q.hs);line(q.h,q.hs,y+58,q.st==='pre'||q.hs>=q.as);
  k.textAlign='right';k.font='600 17px '+F;k.fillStyle=live?'#f2c230':'#8fa3b6';const d=(q.st==='post'?'FINAL':String(q.det||'')).toUpperCase().replace(' - ','  ');k.fillText(d,x+295,y+41,135);});
 const tk=g.map(q=>q.st==='pre'?q.a+' at '+q.h+'  '+String(q.det||'').replace(' - ',' '):q.a+' '+q.as+'  '+q.h+' '+q.hs+(q.st==='post'?'  F':'  '+q.det)).join('      •      '),tw=(k.font='600 20px '+F,k.measureText(tk).width)+W;
 k.fillStyle='#f2c230';k.fillRect(0,H-34,W,34);k.fillStyle='#14231d';k.textAlign='left';k.font='600 20px '+F;k.fillText(tk,W-((b.t*70)%tw),H-16);
 b.sct.needsUpdate=true;
}
function drawKeno(){
 const b=bar,K=b.keno,k=b.kc.getContext('2d'),W=640,H=360,F='"Barlow Condensed","Arial Narrow",sans-serif';if(!K.nums.length||b.t-K.t0>42){K.t0=b.t;K.g++;const a=[];while(a.length<20){const n=1+Math.floor(Math.random()*80);if(!a.includes(n))a.push(n);}K.nums=a;}
 const el=b.t-K.t0,shown=Math.min(20,Math.floor(el/1.1)),hit=new Set(K.nums.slice(0,shown));
 k.fillStyle='#0b1e3a';k.fillRect(0,0,W,H);k.fillStyle='#b3262a';k.fillRect(0,0,W,46);k.fillStyle='#fff';k.textBaseline='middle';k.textAlign='left';k.font='700 32px '+F;k.fillText('KENO',16,24);k.font='600 20px '+F;k.textAlign='right';k.fillText('GAME '+K.g+'   ·   '+(shown<20?'DRAWING '+shown+' OF 20':'NEXT DRAW IN 0:'+String(Math.max(0,Math.ceil(42-el))).padStart(2,'0')),W-16,24);
 k.textAlign='center';k.font='600 19px '+F;for(let n=1;n<=80;n++){const c=(n-1)%10,r=Math.floor((n-1)/10),x=38+c*62.5,y=74+r*37+(r>3?8:0),on=hit.has(n);k.fillStyle=on?'#f2c230':'#16305a';k.beginPath();k.arc(x,y,15.5,0,7);k.fill();k.fillStyle=on?'#14231d':'#9fb6cf';k.fillText(''+n,x,y+1);}
 b.kt.needsUpdate=true;
}
function drawTV(){
 const b=bar,k=b.tvc.getContext('2d'),W=640,H=360,slide=Math.floor(b.t/7)%3,F='"Barlow Condensed","Arial Narrow",sans-serif';
 k.fillStyle='#0d2a4a';k.fillRect(0,0,W,H);k.fillStyle='#f2c230';k.fillRect(0,0,W,54);k.fillStyle='#14231d';k.font='700 34px '+F;k.textBaseline='middle';k.textAlign='left';
 const rs=store.rounds.filter(r=>r.course===COURSE.id).slice().sort((a,c)=>a.toPar-c.toPar),rc=b.recap||(rs[0]&&Object.assign({},rs[0],{holes:rs[0].holes||holesFor(rs[0].label)}));
 if(slide===0){k.fillText('ROUND RECAP',20,28);k.fillStyle='#fff';
  if(rc){k.font='700 46px '+F;k.fillText(rc.name,20,92);k.textAlign='right';k.fillText(rc.total+'  ('+fmtPar(rc.toPar)+')',W-20,92);k.textAlign='center';k.font='600 20px '+F;const n=rc.scores.length,cw=600/n;rc.scores.forEach((s,i)=>{const par=COURSE.par[rc.holes[0]+i],x=20+i*cw,h=Math.min(150,s*19);k.fillStyle=s<par?'#d8412f':s===par?'#f3f5ee':'#7f98b5';k.fillRect(x+3,300-h,cw-6,h);k.fillStyle='#fff';k.fillText(''+s,x+cw/2,288-h);k.fillStyle='#9fb6cf';k.fillText(''+(rc.holes[0]+i+1),x+cw/2,312);});}
  else{k.font='600 30px '+F;k.fillText('No rounds on the board yet',20,150);}}
 else if(slide===1){k.fillText(COURSE.name.toUpperCase()+' LEADERBOARD',20,28);k.font='600 30px '+F;if(!rs.length){k.fillStyle='#fff';k.fillText('First card in goes on top',20,150);}rs.slice(0,6).forEach((r,i)=>{const y=86+i*38;k.textAlign='left';k.fillStyle='#9fb6cf';k.fillText(''+(i+1),20,y);k.fillStyle='#fff';k.fillText(r.name,60,y);k.textAlign='right';k.fillText(''+r.total,W-110,y);k.fillStyle=r.toPar<0?'#ff7a66':'#f2c230';k.fillText(fmtPar(r.toPar),W-20,y);});}
 else{k.fillText('HOLE FLYOVER',20,28);if(hole&&hole.tex){const t=hole.tex,sc=Math.min(600/t.height,250/t.width);k.save();k.translate(W/2,54+135);k.rotate(Math.PI/2);k.drawImage(t,-t.width*sc/2,-t.height*sc/2,t.width*sc,t.height*sc);k.restore();k.fillStyle='#fff';k.font='600 24px '+F;k.textAlign='right';k.fillText('Hole '+(hole.idx+1)+' · par '+hole.par+' · '+hole.L+' yd',W-20,28);}else{k.fillStyle='#fff';k.font='600 30px '+F;k.fillText('Play a hole to see it here',20,150);}}
 k.textAlign='left';k.fillStyle='#14231d';k.fillRect(0,H-36,W,36);k.fillStyle='#fff';k.font='600 22px '+F;const msg='LIVONIA GOLF TONIGHT  ·  FOX CREEK  ·  WHISPERING WILLOWS  ·  IDYL WYLD  ·  ',w=k.measureText(msg).width,off=(b.t*60)%w;k.fillText(msg,-off,H-18);k.fillText(msg,w-off,H-18);
 b.tvt.needsUpdate=true;
}
function barFrame(dt){
 const b=bar;b.t+=dt;let mx=joy.x+((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)),my=joy.y+((keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0));const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l;}
 const sn=Math.sin(b.yaw),cs=Math.cos(b.yaw),sp=2.4*dt,dx=(-sn*my+cs*mx)*sp,dz=(-cs*my-sn*mx)*sp;
 const ok=(x,z)=>((Math.abs(x)<b.bx&&Math.abs(z)<b.bz)||(x>-7.7&&x<-6.3&&z>-9.3&&z<-8.3)||(x>3.5&&x<4.5&&z>-10.7&&z<-9.3)||(x>-18.6&&x<-7.5&&z>-16.6&&z<-.4)||(x>-7.6&&x<7.6&&z>-16.6&&z<-10.5)||(x>-3.4&&x<-1.6&&z>9.3&&z<10.8)||(x>-7.6&&x<7.8&&z>10.6&&z<14.2))&&!b.cols.some(c=>x>c[0]-.3&&x<c[1]+.3&&z>c[2]-.3&&z<c[3]+.3);
 if(ok(b.x+dx,b.z))b.x+=dx;if(ok(b.x,b.z+dz))b.z+=dz;
 b.c.position.set(b.x,1.62+(l>.1?Math.sin(b.t*9)*.025:0),b.z);b.c.rotation.y=b.yaw;b.c.rotation.x=b.pitch;
 if(CART_ON&&b.cartF)b.cartF(dt);b.scT-=dt;if(b.scT<=0){b.scT=45;pullScores();}b.tvT-=dt;if(b.tvT<=0){b.tvT=.1;drawTV();drawScores();}b.kT-=dt;if(b.kT<=0){b.kT=.5;drawKeno();}
 R3.render(b.s,b.c);
}
function enterBar(recap){
 document.body.classList.add('playing');if(!initGL()){document.body.classList.remove('playing');return;}
 if(!bar)buildBar();setLook(false);bar.recap=recap||null;bar.x=2.7;bar.z=8.7;bar.yaw=0;bar.pitch=0;mode='bar';$('game').classList.add('inbar');$('sheet').classList.remove('show');$('map').classList.remove('show');resize();
 if(!running){running=true;last=performance.now();requestAnimationFrame(frame);}
}
let look=null,sp=null;
$('gl').addEventListener('pointerdown',e=>{if(mode==='bar'){look={x:e.clientX,y:e.clientY,id:e.pointerId};}});
$('gl').addEventListener('pointermove',e=>{if(mode!=='bar'||!look||e.pointerId!==look.id)return;bar.yaw-=(e.clientX-look.x)*.005;bar.pitch=clamp(bar.pitch-(e.clientY-look.y)*.004,-1,1);look.x=e.clientX;look.y=e.clientY;});
['pointerup','pointercancel'].forEach(n=>$('gl').addEventListener(n,()=>look=null));
const stick=$('stick'),knob=stick.firstElementChild,mvStick=e=>{const r=stick.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}joy.x=x;joy.y=-y;knob.style.transform='translate('+x*34+'px,'+y*34+'px)';};
stick.addEventListener('pointerdown',e=>{sp=e.pointerId;stick.setPointerCapture(sp);mvStick(e);});
stick.addEventListener('pointermove',e=>{if(e.pointerId===sp)mvStick(e);});
['pointerup','pointercancel'].forEach(n=>stick.addEventListener(n,()=>{sp=null;joy.x=joy.y=0;knob.style.transform='';}));
addEventListener('keydown',e=>{if(mode==='bar')keys[e.key.toLowerCase()]=1;});
addEventListener('keydown',e=>{if(mode!=='golf'||!running||$('sheet').classList.contains('show')||e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();if(!e.repeat)tapSwing();}else if(st==='aim'){const f=CLUBS[club].putt?.004:.012;if(e.key==='ArrowLeft'){aim+=f;hud();}else if(e.key==='ArrowRight'){aim-=f;hud();}else if(e.key==='ArrowUp')setClub(-1);else if(e.key==='ArrowDown')setClub(1);else if(e.key.toLowerCase()==='m')$('mapBtn').click();}});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;});
$('barExit').onclick=exitGame;$('barBtn').onclick=()=>enterBar(null);

/* ---------- boot ---------- */
const hot=window.claude&&window.claude.hot;
try{hot&&hot.snapshot&&hot.snapshot(()=>({cur:store.cur}));}catch(e){}
renderHome();initDb();loadUI();pubRetry();pubProg(store.golfers.find(g=>g.id===store.active));if(SB){if(store.cur&&store.cur.scores&&store.cur.scores.length)pubLive();document.addEventListener('visibilitychange',()=>{if(!document.hidden){pubPull(true);ttPull(true);}});$('botBtn').onclick=()=>startBots(2);$('teeForm').addEventListener('submit',e=>{e.preventDefault();const v=$('teeAt').value,d=v?new Date(v):null;if(!d||isNaN(d)){ttMsg='Pick a date and time first.';renderTee();return;}ttDo('create_tee_time',{p_course:COURSE.id,p_tee:store.tee||'g',p_diff:DF(),p_label:['18','F9','B9'].includes(store.len)?store.len:'18',p_at:d.toISOString()},'Booked. Tap Invite to text the link to the group.');});setInterval(()=>{if(!document.hidden&&!running)pubPull(true);},45e3);}
// On a normal web host there is no shared database: load the course landmarks shipped with the site and read live weather directly.
fetch('landmarks.json').then(r=>r.ok?r.json():[]).then(L=>{let ch=false;for(const m of L)if(m&&m.id&&!store.landmarks.some(q=>q.id===m.id)){store.landmarks.push(m);ch=true;}if(ch)save();}).catch(()=>{});
for(const k_ in AREAS){fetch('https://api.open-meteo.com/v1/forecast?latitude='+AREAS[k_][0]+'&longitude='+AREAS[k_][1]+'&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&temperature_unit=fahrenheit&wind_speed_unit=mph').then(r=>r.json()).then(d=>{const c=d&&d.current;if(!c||typeof c.temperature_2m!=='number')return;const k=c.weather_code,cond=k<=1?'clear':k<=3||k===45||k===48?'overcast':(k>=71&&k<=77)||k===85||k===86?'snow':'rain';WXA[k_]={t:Date.now(),temp:c.temperature_2m,wind:Math.round(c.wind_speed_10m),dir:c.wind_direction_10m,cond};renderHome();}).catch(()=>{});}
window.__golf={get PR(){return PR},windAt,acc,get wind(){return wind},get putP(){return putP},set putP(v){putP=v;hud();},get putOn(){return putOn},loadHole,buildHole,pubPost,pubLive,openRoom,get room(){return room},get gp(){return gp},set gp(v){gp=v},gpMsg,gpTurn,gpUI,gpSend,gpAllDone,get TT(){return TT},simRounds,DIFFP,rest(){atRest();},get shot(){return shot;},set clubS(v){club=v;hud();},set scores(v){SCORES=v;},get scores(){return SCORES;},set aimS(v){aim=v;camP=null;aimGeo();},launch,simFlight,get aimA(){return aim;},set shape(v){shape=v;hud();},get cart(){return cart;},get bar(){return bar;},get st(){return st;},ball,get hole(){return hole;},fire,tapSwing,enterBar,CLUBS,flatCarry,speedFor,store,set club(v){club=v;hud();},get club(){return club;},get strokes(){return strokes;},get pinD(){return pinD;},set aim(v){aim=v;},get aim(){return aim;}};
})();
