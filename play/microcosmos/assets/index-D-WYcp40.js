(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Math.PI*2,t=(e,t=0,n=1)=>e<t?t:e>n?n:e,n=(e,t,n)=>e+(t-e)*n,r=(e,n,r)=>{let i=t((r-e)/(n-e));return i*i*(3-2*i)},i=t=>(t=(t+Math.PI)%e,(t<0?t+e:t)-Math.PI),a={add:(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],sub:(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],mul:(e,t)=>[e[0]*t,e[1]*t,e[2]*t],mad:(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],dot:(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cross:(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],len:e=>Math.hypot(e[0],e[1],e[2]),dist:(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),norm:e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},lerp:(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],flat:(e,t,n)=>{let r=a.dot(e,t),i=[e[0]-t[0]*r,e[1]-t[1]*r,e[2]-t[2]*r],o=a.len(i);return o>1e-5?a.mul(i,1/o):n??a.flat(Math.abs(t[1])<.9?[0,1,0]:[1,0,0],t)},turn:(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),o=a.dot(t,e)*(1-r),s=a.cross(t,e);return[e[0]*r+s[0]*i+t[0]*o,e[1]*r+s[1]*i+t[1]*o,e[2]*r+s[2]*i+t[2]*o]}},o=class{constructor(e){this.s=e>>>0}f(){let e=this.s=this.s+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}r(e,t){return e+(t-e)*this.f()}i(e){return Math.floor(this.f()*e)}pick(e){return e[this.i(e.length)]}g(){return(this.f()+this.f()+this.f()+this.f()-2)*1.732}chance(e){return this.f()<e}},s=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function c(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;return a=a*a*(3-2*a),o=o*o*(3-2*o),n(n(s(r,i),s(r+1,i),a),n(s(r,i+1),s(r+1,i+1),a),o)*2-1}var l=(e,t,n=3)=>{let r=0,i=.5;for(let a=0;a<n;a++)r+=c(e+a*17.3,t-a*9.1)*i,e*=2.03,t*=2.03,i*=.5;return r},u={x:235,z:-70,r:98,depth:15},d={x:165,z:118},f=[[-350,24,-110],[-190,31,-178],[-20,25,-246],[120,9,-292]],p=[44,41,35,27],m=.3,h={x:-165,z:120},g={x:-265,z:30,r:120},_=800,v=1.25,y={h:null};function b(e,t){let n=e/v+_/2,r=t/v+_/2,i=Math.floor(n),a=Math.floor(r);if(!(i>=0&&a>=0&&i<_&&a<_))return x(e,t);if(!y.h){y.h=new Float32Array(801*801);for(let e=0;e<=_;e++)for(let t=0;t<=_;t++)y.h[e*801+t]=x((t-_/2)*v,(e-_/2)*v)}let o=a*801+i,s=y.h,c=n-i,l=r-a;return(s[o]*(1-c)+s[o+1]*c)*(1-l)+(s[o+_+1]*(1-c)+s[o+_+2]*c)*l}function x(e,t){let i=11*l(e/230+3,t/230)+4*l(e/62,t/62+9)+1.1*l(e/13,t/13,2),a=Math.hypot(e-u.x,(t-u.z)*1.18)/u.r;return a+=.16*c(e/34,t/34),i=n(-u.depth+2*a*a*6,i,r(.35,1.25,a)),a=Math.hypot(e-d.x,t-d.z),i+=8.5*Math.exp(-((a/34)**2))*(1+.25*c(e/6,t/6)),i-=5*Math.exp(-((a/5.5)**2)),a=Math.hypot(e-g.x,t-g.z)/g.r,i+=9*Math.exp(-a*a*1.6),i+22*r(400,800,Math.hypot(e,t))*(.6+.4*c(e/90,t/90))}var S=[d.x,b(d.x,d.z),d.z],C=(e,t,n)=>[S[0]+e,S[1]+t,S[2]+n],w=[{p:C(0,0,0),r:5.2,name:`entrance`},{p:C(3,-17,5),r:5},{p:C(12,-33,9),r:6},{p:C(43,-37,18),e:[18,8,14],name:`brood`},{p:C(5,-60,-8),r:6},{p:C(-34,-61,-20),e:[18,8,13],name:`rest`},{p:C(12,-88,5),r:6},{p:C(43,-98,-13),e:[19,9.5,15],name:`queen`},{p:C(-26,-101,22),e:[13,7,11],name:`midden`},{p:C(-24,-36,26),e:[14,7.5,11],name:`pupae`}],T=[[0,1],[1,2],[2,3],[2,4],[4,5],[4,6],[6,7],[6,8],[2,9]],E=e=>w.findIndex(t=>t.name===e);function D(n=1){let i=new o(n*7919+13),s={seed:n,blades:[],stems:[],stones:[],leaves:[],twigs:[],tansy:null,log:null,web:null},c=(e,t)=>[e,b(e,t),t],l=(e,t,n)=>Math.hypot(e-d.x,t-d.z)>26+n&&Math.hypot(e-u.x,t-u.z)>u.r*.8+n,m=(e,t,n,r)=>Array.from({length:r+1},(i,a)=>{let o=a/r,s=1-o;return[0,1,2].map(r=>e[r]*s*s+2*t[r]*s*o+n[r]*o*o)});s.log={pts:f,r:p};let _=(e,n)=>{let r=1e9;for(let i=0;i<3;i++){let[a,o]=[f[i],f[i+1]],s=o[0]-a[0],c=o[2]-a[2],l=t(((e-a[0])*s+(n-a[2])*c)/(s*s+c*c));r=Math.min(r,Math.hypot(e-a[0]-s*l,n-a[2]-c*l))}return r};for(let[e,t,n,r,i,a]of[[330,175,66,44,52,.4],[-20,300,48,30,40,1.2],[60,-120,25,17,20,.3],[-330,250,60,46,50,2.1],[330,-230,38,24,30,.9],[128,24,13,9,11,.2],[-70,60,15,10,12,1.9],[215,210,17,12,14,2.6]])s.stones.push({c:[e,b(e,t)+r*.28,t],r:[n,r,i],a});let v=(e,t,n,r,i,a,o=`stalk`)=>{let l=c(e,t);l[1]-=3;let u={pts:m(l,[e+i*.3,l[1]+n*.55,t+a*.3],[e+i,l[1]+n,t+a],9),r,tip:r*.45,kind:o};return s.stems.push(u),u},y=v(140,-196,372,3.4,-10,3),x=v(-76,-188,350,3.2,14,-4),S=v(34,-168,84,2.2,5,4);v(-255,-40,300,2.6,-18,12),v(300,70,330,2.8,14,10),v(-90,330,340,3,8,-14),v(195,330,260,2.4,-10,8),s.web={stalks:[y,x,S]};{let e=v(h.x,h.z,330,4.2,12,-6,`tansy`),t=[];for(let n=0;n<9;n++){let r=.16+n*.085,i=r*9,o=Math.floor(i),s=a.lerp(e.pts[o],e.pts[Math.min(9,o+1)],i-o),c=n*2.4+.5,l=96*(1-r*.62);t.push({p:s,a:c,L:l,up:.55-r*.25})}s.tansy={stem:e,fronds:t,heads:[]};let n=e.pts[9];for(let t=0;t<7;t++){let r=t*2.4,a=t?9+5.5*Math.sqrt(t):0;s.tansy.heads.push({p:[n[0]+Math.cos(r)*a,n[1]+16-a*.28+i.r(-2,2),n[2]+Math.sin(r)*a],r:i.r(4.2,5.2),from:e.pts[8]})}}let C=(t,n,r,a)=>{let o=c(t,n);for(let c=0;c<r;c++){let l=c/r*e+i.r(-.25,.25),u=a*i.r(.75,1.1),d=i.r(.16,.5);s.leaves.push({c:[t+Math.cos(l)*u*.5,o[1]+4+u*.5*Math.sin(d),n+Math.sin(l)*u*.5],yaw:-l,pitch:d,roll:i.r(-.15,.15),L:u*.5,W:u*.13,curl:-i.r(.1,.24)*u,cup:.1,cell:11+i.i(5),kind:`dandelion`,flex:1})}};C(-20,92,9,125),C(262,-215,7,100),C(-300,170,8,120),C(60,390,8,120),s.clock={stem:v(-20,92,168,1.9,10,5,`dandelion`)},[[-15,-28],[82,62],[40,175],[-95,-70],[110,200],[230,75],[-210,210],[-120,230],[160,-120],[-40,210],[20,-70],[300,20],[-150,-20],[250,290],[-260,330],[370,100],[90,285],[-380,60],[-60,145],[-200,60],[150,380],[390,-80],[-10,400],[330,340],[60,-330],[-140,-340],[250,-320],[-350,-300],[-250,-300],[400,250]].forEach(([t,n],r)=>{if(t+=i.r(-12,12),n+=i.r(-12,12),_(t,n)<62)return;let a=r%5<3,o=r===6||r===15,c=a||o?i.r(34,48):i.r(26,36);s.leaves.push({c:[t,b(t,n)+i.r(3,7),n],yaw:i.r(0,e),pitch:i.r(-.16,.16),roll:i.r(-.2,.2),L:c,W:c*(a||o?.52:.47),curl:i.r(2,9),cup:i.r(.12,.3)*(i.chance(.7)?1:-1),cell:o?9+r%2:a?r%4:4+r%5,kind:`litter`,flex:0})});for(let t=0;t<30;t++){let t=i.r(-450,450),n=i.r(-450,450),r=i.r(20,75),o=i.r(0,e);if(!l(t,n,15)||_(t,n)<55)continue;let u=c(t-Math.cos(o)*r/2,n-Math.sin(o)*r/2),d=c(t+Math.cos(o)*r/2,n+Math.sin(o)*r/2),f=i.r(.8,2.6),p=a.lerp(u,d,.5);p[1]=Math.max(p[1],b(t,n))+i.r(0,3),u[1]+=f*.6,d[1]+=f*.6,p[1]+=f*.6,p[0]+=i.r(-3,3),p[2]+=i.r(-3,3),s.twigs.push({pts:[u,p,d],r:f})}let w=[];for(let e=0;e<900&&w.length<118;e++){let e=i.r(-450,450),t=i.r(-450,450),n=Math.hypot(e*.9,t*.8-20);i.f()>r(60,330,n)*.9+.06||!l(e,t,14)||_(e,t)<52||w.some(n=>Math.hypot(n.x-e,n.z-t)<26)||Math.hypot(e-g.x,t-g.z)<70||s.stones.some(n=>Math.hypot(n.c[0]-e,n.c[2]-t)<n.r[0]+6)||Math.abs(t+192)<58&&e>-90&&e<155&&n<400||w.push({x:e,z:t,k:i.r(.55,1.15)*(n>260?1.15:1)})}for(let t of w){let n=7+i.i(8);for(let r=0;r<n;r++){let n=i.r(0,e),r=i.r(0,9),a=t.x+Math.cos(n)*r,o=t.z+Math.sin(n)*r,l=i.chance(.17),u=i.r(95,235)*t.k*(l?.75:1),d=i.r(.12,.62)*u*(l?1.4:1),f=n+i.r(-.6,.6),p=c(a,o);p[1]-=1.5;let h=[p[0]+Math.cos(f)*d,p[1]+u*(1-d/u*.42),p[2]+Math.sin(f)*d],g=[p[0]+Math.cos(f)*d*.16,p[1]+u*.74,p[2]+Math.sin(f)*d*.16];s.blades.push({pts:m(p,g,h,6),w:i.r(1.5,3.1)*(l?.8:1),side:[-Math.sin(f),0,Math.cos(f)],strip:l?11+i.i(2):[0,1,3,4,5,6,7,8,9,10][i.i(10)],twist:i.r(-.5,.5),v:i.f()})}}return s.tufts=w,s.logGap=_,s}var O=(e,t,n)=>e.curl*t*t+e.cup*e.W*(n*n)+(e.kind===`litter`?1.3*Math.sin(t*5+e.yaw*9)*n:0);function k(e){let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=Math.cos(e.pitch),i=Math.sin(e.pitch),o=[t*r,i,-n*r],s=[n,0,t],c=a.cross(s,o);return s=a.turn(s,o,e.roll),c=a.cross(s,o),{X:o,Y:a.norm(c),Z:s}}var A=e=>(.6+.4*r(0,.22,e))*Math.max(0,1-e**2.6)**.85,j=(e,t)=>{let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=e[Math.max(0,r-1)],o=e[r],s=e[r+1],c=e[Math.min(e.length-1,r+2)];return[0,1,2].map(e=>.5*(2*o[e]+(s[e]-a[e])*i+(2*a[e]-5*o[e]+4*s[e]-c[e])*i*i+(3*o[e]-a[e]-3*s[e]+c[e])*i**3))},ee=(e,t)=>Array.from({length:t+1},(n,r)=>j(e,r/t)),M=24,N=13,te=Float64Array.from(T.flatMap(([e,t])=>{let n=w[e].p,r=a.sub(w[t].p,n);return[...n,...r,1/a.dot(r,r)]})),ne=w.filter(e=>e.e).map(e=>({p:e.p,e:e.e,lo:Math.min(...e.e),hi:Math.max(...e.e)})),re=class e{constructor(e){this.cells=new Map,this.prims=[],this.hit={d:0,p:[0,0,0],n:[0,1,0],flex:0,kind:``,id:-1};let t=(e,t,n,r,i,a)=>{for(let o=0;o<e.length-1;o++)this.add({k:0,a:e[o],b:e[o+1],ra:t+(n-t)*o/(e.length-1),rb:t+(n-t)*(o+1)/(e.length-1),kind:r,flex:i,ref:a})},n=e.log;for(let e=0;e<3;e++)this.add({k:0,a:n.pts[e],b:n.pts[e+1],ra:n.r[e],rb:n.r[e+1],kind:`log`,flex:0,cut:e===0?-1:+(e===2)});e.stems.forEach((e,n)=>t(e.pts,e.r,e.tip,e.kind,1,n)),e.twigs.forEach((e,n)=>t(e.pts,e.r,e.r*.7,`twig`,0,n)),e.stones.forEach((e,t)=>this.add({k:1,c:e.c,r:e.r,ca:Math.cos(e.a),sa:Math.sin(e.a),kind:`stone`,flex:0,ref:t})),e.leaves.forEach((e,t)=>this.add({k:2,l:e,f:k(e),kind:e.kind,flex:e.flex,ref:t})),e.blades.forEach((e,t)=>{let n=ee(e.pts,10),r=n.slice(1).map((e,t)=>a.dist(e,n[t])),i=r.reduce((e,t)=>e+t,0);for(let o=0;o<10;o++){i-=r[o];let s=a.norm(a.sub(n[o+1],n[o])),c=a.flat(a.turn(e.side,s,e.twist*(o+.5)/10),s);this.add({k:3,a:n[o],b:n[o+1],s:c,T:s,n:a.norm(a.cross(c,s)),w:e.w*A(o/10),w1:e.w*A((o+1)/10),left:i,len:r[o],kind:`grass`,flex:1,ref:t})}});for(let t of e.tansy?.heads??[])this.add({k:1,c:t.p,r:[t.r*1.02,t.r*.4,t.r*1.02],ca:1,sa:0,kind:`tansy`,flex:1,ref:-1})}add(e){e.id=this.prims.length,this.prims.push(e);let t,n;if(e.k===0){let r=Math.max(e.ra,e.rb);t=[0,1,2].map(t=>Math.min(e.a[t],e.b[t])-r),n=[0,1,2].map(t=>Math.max(e.a[t],e.b[t])+r)}else if(e.k===1){let r=Math.max(...e.r);t=e.c.map(e=>e-r),n=e.c.map(e=>e+r)}else if(e.k===2){let r=[0,1,2].map(t=>Math.abs(e.f.X[t])*e.l.L+Math.abs(e.f.Z[t])*e.l.W+Math.abs(e.f.Y[t])*(Math.abs(e.l.curl)+Math.abs(e.l.cup)*e.l.W+2));t=e.l.c.map((e,t)=>e-r[t]),n=e.l.c.map((e,t)=>e+r[t])}else t=[0,1,2].map(t=>Math.min(e.a[t],e.b[t])-e.w),n=[0,1,2].map(t=>Math.max(e.a[t],e.b[t])+e.w);e.stamp=0;for(let r=Math.floor((t[0]-N)/M);r<=Math.floor((n[0]+N)/M);r++)for(let i=Math.floor((t[1]-N)/M);i<=Math.floor((n[1]+N)/M);i++)for(let a=Math.floor((t[2]-N)/M);a<=Math.floor((n[2]+N)/M);a++){let t=(r+512)*1048576+(i+512)*1024+a+512,n=this.cells.get(t);n||this.cells.set(t,n=[]),n.push(e)}}static nest(e,n,r){e+=1.5*Math.sin(n*.13+r*.11),r+=1.5*Math.sin(n*.15+e*.09),n+=.9*Math.sin(e*.21+r*.17);let i=0xde0b6b3a7640000;for(let t=0;t<te.length;t+=7){let a=e-te[t],o=n-te[t+1],s=r-te[t+2],c=te[t+3],l=te[t+4],u=te[t+5],d=(a*c+o*l+s*u)*te[t+6];d=d<0?0:d>1?1:d;let f=a-c*d,p=o-l*d,m=s-u*d,h=f*f+p*p+m*m;h<i&&(i=h)}let a=Math.sqrt(i)-5.1;for(let i of ne){let o=i.e,s=e-i.p[0],c=n-i.p[1],l=r-i.p[2];if((Math.sqrt(s*s+c*c+l*l)/i.hi-1)*i.lo>a+4)continue;let u=c<0?c*1.25:c,d=s/o[0],f=u/o[1],p=l/o[2],m=d/o[0],h=f/o[1],g=p/o[2],_=Math.sqrt(d*d+f*f+p*p),v=Math.sqrt(m*m+h*h+g*g)||1e-6,y=_<.05?-i.lo:_*(_-1)/v,b=t(.5+.5*(y-a)/4);a=y+(a-y)*b-4*b*(1-b)}return a}logEnd(e,t,n,r){let i=e.cut<0?e.a:e.b,o=e.cut<0?e.ra:e.rb,s=e.D??=a.mul(a.norm(a.sub(e.b,e.a)),e.cut),c=t-i[0],l=n-i[1],u=r-i[2],d=c*s[0]+l*s[1]+u*s[2];if(d<=0)return!1;let f=c-s[0]*d,p=l-s[1]*d,h=u-s[2]*d,g=Math.hypot(f,p,h)||1e-6,_=d-o*m+3,v=g-o+3,y=this.end??=[0,0,0,0],b,x;if(_>0&&v>0){let e=Math.hypot(_,v);y[0]=e-3,b=_/e,x=v/e}else _>v?(y[0]=_-3,b=1,x=0):(y[0]=v-3,b=0,x=1);return x/=g,y[1]=s[0]*b+f*x,y[2]=s[1]*b+p*x,y[3]=s[2]*b+h*x,!0}static inNest(e,t,n){return Math.abs(e-d.x)<85&&Math.abs(n-d.z)<60&&t<b(e,n)+6}near(n,r=10,i=-1){let a=this.hit,[o,s,c]=n,l=!1,u=r,d=``,f=0,p=-1,m=0,h=0,g=0,_=0,v=1,y=0;{let t=s-b(o,c);if(t<r+6){let n=.7,r=(b(o+n,c)-b(o-n,c))/(2*n),i=(b(o,c+n)-b(o,c-n))/(2*n),a=1/Math.hypot(r,1,i),f=t*a,p=[-r*a,a,-i*a],x=!1;if(e.inNest(o,s,c)){let t=-e.nest(o,s,c);if(t>f){let r=e.nest,i=r(o-n,s,c)-r(o+n,s,c),a=r(o,s-n,c)-r(o,s+n,c),l=r(o,s,c-n)-r(o,s,c+n),u=1/(Math.hypot(i,a,l)||1);f=t,p=[i*u,a*u,l*u],x=!0}}f<u&&(u=f,l=!1,[_,v,y]=p,m=o-_*f,h=s-v*f,g=c-y*f,d=x?`nest`:`soil`)}}let x=this.cells.get((Math.floor(o/M)+512)*1048576+(Math.floor(s/M)+512)*1024+Math.floor(c/M)+512);if(x){for(let e of x)if(e.id!==i)if(e.cut&&this.logEnd(e,o,s,c)){let t=this.end;t[0]<u&&(u=t[0],l=!1,_=t[1],v=t[2],y=t[3],m=o-_*u,h=s-v*u,g=c-y*u,d=`log`,f=0,p=e.id)}else if(e.k===0){let n=e.a,r=e.b,i=r[0]-n[0],a=r[1]-n[1],b=r[2]-n[2],x=t(((o-n[0])*i+(s-n[1])*a+(c-n[2])*b)/(i*i+a*a+b*b)),S=n[0]+i*x,C=n[1]+a*x,w=n[2]+b*x,T=e.ra+(e.rb-e.ra)*x,E=o-S,D=s-C,O=c-w,k=Math.hypot(E,D,O)||1e-6,A=k-T;A<u&&(u=A,l=!1,_=E/k,v=D/k,y=O/k,m=S+_*T,h=C+v*T,g=w+y*T,d=e.kind,f=e.flex,p=e.id)}else if(e.k===1){let t=o-e.c[0],n=s-e.c[1],r=c-e.c[2],i=t*e.ca-r*e.sa,a=t*e.sa+r*e.ca,[b,x,S]=e.r,C=Math.hypot(i/b,n/x,a/S),w=Math.hypot(i/b/b,n/x/x,a/S/S)||1e-6,T=C*(C-1)/w;if(T<u){u=T,l=!1;let t=1/w,r=i/b/b*t,C=a/S/S*t;_=r*e.ca+C*e.sa,v=n/x/x*t,y=-r*e.sa+C*e.ca,m=o-_*T,h=s-v*T,g=c-y*T,d=e.kind,f=0,p=e.id}}else if(e.k===2){let t=e.l,{X:n,Y:r,Z:i}=e.f,a=o-t.c[0],b=s-t.c[1],x=c-t.c[2],S=(a*n[0]+b*n[1]+x*n[2])/t.L,C=(a*i[0]+b*i[1]+x*i[2])/t.W,w=a*r[0]+b*r[1]+x*r[2],T=Math.hypot(S,C);T>.93&&(S*=.93/T,C*=.93/T);let E=O(t,S,C),D=(O(t,S+.02,C)-E)/.02/t.L,k=(O(t,S,C+.02)-E)/.02/t.W,A=1/Math.hypot(D,1,k),j=w>=E?1:-1,ee=t.c[0]+n[0]*S*t.L+i[0]*C*t.W+r[0]*E,M=t.c[1]+n[1]*S*t.L+i[1]*C*t.W+r[1]*E,N=t.c[2]+n[2]*S*t.L+i[2]*C*t.W+r[2]*E,te=T>.93?Math.hypot(o-ee,s-M,c-N):Math.abs(w-E)*A;if(te<u){if(u=te,l=T>.93,m=ee,h=M,g=N,T>.97){let e=1/(te||1);_=(o-ee)*e,v=(s-M)*e,y=(c-N)*e}else _=(r[0]-n[0]*D-i[0]*k)*A*j,v=(r[1]-n[1]*D-i[1]*k)*A*j,y=(r[2]-n[2]*D-i[2]*k)*A*j;d=e.kind,f=e.flex,p=e.id}}else{let n=e.a,r=e.b,i=r[0]-n[0],a=r[1]-n[1],b=r[2]-n[2],x=t(((o-n[0])*i+(s-n[1])*a+(c-n[2])*b)/(i*i+a*a+b*b)),S=n[0]+i*x,C=n[1]+a*x,w=n[2]+b*x,T=e.w+(e.w1-e.w)*x,E=t((o-S)*e.s[0]+(s-C)*e.s[1]+(c-w)*e.s[2],-T*.92,T*.92);S+=e.s[0]*E,C+=e.s[1]*E,w+=e.s[2]*E;let D=o-S,O=s-C,k=c-w,A=Math.hypot(D,O,k);if(A<u){u=A,l=Math.abs(E)>T*.91;let t=D*e.n[0]+O*e.n[1]+k*e.n[2];if(Math.abs(t)>A*.5){let n=t>0?1:-1;_=e.n[0]*n,v=e.n[1]*n,y=e.n[2]*n}else{let e=1/(A||1);_=D*e,v=O*e,y=k*e}m=S,h=C,g=w,d=`grass`,f=1,p=e.id}}}return d?(a.d=u,a.p[0]=m,a.p[1]=h,a.p[2]=g,a.n[0]=_,a.n[1]=v,a.n[2]=y,a.kind=d,a.edge=l,a.flex=f,a.id=p,a):null}hold(e,n,r,i){let o=this.prims[e];if(!o)return null;if(o.k===0){let e=Math.min(o.ra,o.rb);return e>=i?null:{p:n,n:null,out:null,ax:o.T??=a.norm(a.sub(o.b,o.a)),hw:e}}if(o.k===3){let e=a.sub(n,o.a),s=t(a.dot(e,o.T),0,o.len),c=o.w+(o.w1-o.w)*s/o.len,l=Math.max(0,c-.5*i),u=i*.95-o.left-(o.len-s),d=a.dot(e,o.s),f=a.mad(o.a,o.T,s),p=null;u>0?(f=a.mad(f,o.T,-Math.min(u,1)),p=o.T):Math.abs(d)>l+.01&&(p=a.mul(o.s,Math.sign(d)));let m=a.dot(r,o.n);return{p:a.mad(f,o.s,t(d,-l,l)),n:Math.abs(m)<.12?null:a.mul(o.n,Math.sign(m)),out:p,ax:o.T,hw:c,tip:u>0}}if(o.k===2){let e=o.l,{X:t,Y:s,Z:c}=o.f,l=a.sub(n,e.c),u=Math.max(.5,.92-.45*i/e.W),d=a.dot(l,t)/e.L,f=a.dot(l,c)/e.W,p=Math.hypot(d,f);if(p<=u)return null;d*=u/p,f*=u/p;let m=O(e,d,f),h=(O(e,d+.02,f)-m)/.02/e.L,g=(O(e,d,f+.02)-m)/.02/e.W,_=a.norm([0,1,2].map(e=>s[e]-t[e]*h-c[e]*g)),v=a.add(e.c,a.add(a.add(a.mul(t,d*e.L),a.mul(c,f*e.W)),a.mul(s,m))),y=a.flat(a.add(a.mul(t,d/e.L),a.mul(c,f/e.W)),_),b=a.dot(r,_);return{p:v,n:a.mul(_,b<0?-1:1),out:y,ax:a.cross(y,_),hw:1e3,over:!0}}return null}sees(e,t){let n=a.dist(e,t),r=a.mul(a.sub(t,e),1/(n||1)),i=1.5;for(;i<n-2;){let t=this.near(a.mad(e,r,i),12);if(t&&t.d<.25)return!1;i+=t?Math.max(1.2,t.d):12}return!0}},P={anchor:0,frame:1,radius:2,hub:3,aux:4,sticky:5,signal:6},ie=[.004,.006,.0045,.02,.03,.05,.003],ae=.035,oe=[1,.95,.95,.4,.1,.035,.3],se=[.975,.975,.965,.95,.93,.86,.99],ce={wind:[1,.08,.01],rain:[.35,.7,.45],prey:[.25,.55,1],big:[1,.9,.35],own:[.6,.6,.1]},F=28,le=4,ue=25,de=29,fe=class{constructor(t,r){let i=new o(r+77),[s,c,l]=t.web.stalks,u=(e,t)=>{let n=t*9,r=Math.min(8,Math.floor(n));return a.lerp(e.pts[r],e.pts[r+1],n-r)},d=[u(s,.27),u(s,.8),u(c,.82),u(c,.26),u(l,.97)];this.c=[30,183,-193],this.U=[1,0,0],this.W=a.norm([0,.995,-.06]),this.n=a.norm(a.cross(this.U,this.W)),this.n[2]<0&&(this.n=a.mul(this.n,-1));let f=e=>{let t=a.sub(e,this.c);return[a.dot(t,this.U),a.dot(t,this.W)]},p=d.map(e=>a.lerp(e,this.c,.13)),m=p.map((e,t)=>t).sort((e,t)=>{let n=f(p[e]),r=f(p[t]);return Math.atan2(n[1],n[0])-Math.atan2(r[1],r[0])});this.count=852;let h=this.rest=Array(this.count);h[0]=this.c,this.N=F,this.S=de,this.H=le,this.K=ue,this.angles=[];let g=[];this.base=813,this.reach=[];for(let t=0;t<F;t++){let n=(t+i.r(-.13,.13))/F*e,r=Math.cos(n),a=Math.sin(n);this.angles.push(n);let o=1e9,s=0;for(let e=0;e<5;e++){let t=f(p[m[e]]),n=f(p[m[(e+1)%5]]),i=n[0]-t[0],c=n[1]-t[1],l=r*-c+i*a,u=(t[0]*-c+i*t[1])/l,d=(r*t[1]-a*t[0])/l;u>0&&d>=0&&d<=1&&u<o&&(o=u,s=e)}g.push({j:t,e:s,r:o})}for(let e of g){let t=(g[(e.j+1)%F].r+g[(e.j+F-1)%F].r)/2;e.R=n(e.r,Math.min(e.r,t),.35)}for(let e=0;e<F;e++){let t=g[e],n=this.angles[e],r=a.add(a.mul(this.U,Math.cos(n)),a.mul(this.W,Math.sin(n))),i=Math.min(t.R,g[(e+1)%F].R,g[(e+F-1)%F].R)*(Math.sin(n)>.3?.8:.88);this.reach[e]=i,h[813+e]=a.mad(this.c,r,t.R);for(let n=0;n<de;n++){let o=n<le?2.2+n*2.1+e/F*2.1:15+(i-15)*(n-le+e/F)/ue;h[1+e*de+n]=a.mad(this.c,r,Math.min(o,t.R-1))}}for(let e=0;e<5;e++)h[841+e]=p[e],h[846+e]=d[e];this.retreat=this.count-1,h[this.retreat]=u(s,.93),this.a=[],this.b=[],this.k=[],this.step=[];let _=(e,t,n)=>{this.a.push(e),this.b.push(t),this.k.push(n)};for(let e=0;e<5;e++)_(846+e,841+e,P.anchor);for(let e=0;e<5;e++){let t=g.filter(t=>t.e===e).sort((t,n)=>a.dist(h[813+t.j],p[m[e]])-a.dist(h[813+n.j],p[m[e]])),n=841+m[e];for(let e of t)_(n,813+e.j,P.frame),n=813+e.j;_(n,841+m[(e+1)%5],P.frame)}for(let e=0;e<F;e++){let t=(e%2?e*7+14:e*7)%F,n=this.radiusOrder??=[],r=t;for(;n.includes(r);)r=(r+1)%F;n.push(r);let i=0;for(let e=0;e<de;e++)_(i,1+r*de+e,P.radius),i=1+r*de+e;_(i,813+r,P.radius)}let v=(e,t)=>1+e*de+t,y=(e,t)=>{for(let n=0;n<F;n++){let r=n===F-1?e+1:e;r<de&&_(v(n,e),v((n+1)%F,r),t)}};for(let e=0;e<le-1;e++)y(e,P.hub);for(let e=le;e<de;e+=5)for(let t=0;t<F;t++){let n=Math.min(de-1,e+Math.floor(t*5/F)),r=Math.min(de-1,t===F-1?e+5:e+Math.floor((t+1)*5/F));e<de-1&&_(v(t,n),v((t+1)%F,r),P.aux)}for(let e=de-2;e>=le;e--)for(let t=F-1;t>=0;t--){let n=t===F-1?e+1:e;_(v((t+1)%F,n),v(t,e),P.sticky)}_(3,this.retreat,P.signal);let b=this.a.length;this.L=new Float32Array(b);for(let e=0;e<b;e++)this.L[e]=a.dist(h[this.a[e]],h[this.b[e]]);this.on=new Uint8Array(b).fill(1);for(let e=0;e<b;e++)this.k[e]===P.aux&&(this.on[e]=0);this.glue=1,this.age=.1,this.built=b,this.topology=1,this.adj=Array.from({length:this.count},()=>[]);for(let e=0;e<b;e++)this.adj[this.a[e]].push(e),this.adj[this.b[e]].push(e);this.p=new Float32Array(this.count*3),this.q=new Float32Array(this.count*3),this.fix=new Uint8Array(this.count);for(let e=0;e<5;e++)this.fix[846+e]=1;this.fix[this.retreat]=1,h.forEach((e,t)=>{for(let n=0;n<3;n++)this.p[t*3+n]=this.q[t*3+n]=e[n]}),this.loads=[],this.signals=[],this.acc=0,this.serial=0,this.kicks=[],this.id=v}at(e){return[this.p[e*3],this.p[e*3+1],this.p[e*3+2]]}move(e,t,n,r){this.acc=Math.min(this.acc+e,.05);let i=1/120,{p:a,q:o,a:s,b:c,k:l,on:u,L:d,fix:f}=this;for(;this.acc>=i;){this.acc-=i;for(let e=this.base+F+5;e<this.count;e++){let n=this.rest[e],i=r(n,t);for(let t=0;t<3;t++)a[e*3+t]=o[e*3+t]=n[t]+i[t]}let e=n.speed*n.speed*13;for(let r=0;r<this.base+F+5;r++){let s=r*3,c=e*(.55+.45*Math.sin(t*5.1+a[s]*.05+a[s+1]*.037)+.25*Math.sin(t*17+a[s]*.11));for(let e=0;e<3;e++){let t=(a[s+e]-o[s+e])*.985;o[s+e]=a[s+e],a[s+e]+=t+(this.n[e]*c*n.across+(e===1?-5:0))*i*i}}for(let e of this.loads){let t=e.i*3;for(let n=0;n<3;n++)a[t+n]+=e.f[n]*i*i}for(let e of this.kicks){let n=e.i*3,r=Math.sin(t*e.w+e.i)*e.a;for(let e=0;e<3;e++)a[n+e]+=this.n[e]*r*i;e.life-=i}this.kicks=this.kicks.filter(e=>e.life>0);for(let e=0;e<3;e++)for(let e=0;e<s.length;e++){if(!u[e])continue;let t=s[e]*3,n=c[e]*3,r=a[n]-a[t],i=a[n+1]-a[t+1],o=a[n+2]-a[t+2],p=Math.sqrt(r*r+i*i+o*o),m=d[e]*se[l[e]];if(p<=m)continue;let h=(p-m)/p*oe[l[e]]*.5,g=f[s[e]],_=f[c[e]],v=g?0:_?2*h:h,y=_?0:g?2*h:h;a[t]+=r*v,a[t+1]+=i*v,a[t+2]+=o*v,a[n]-=r*y,a[n+1]-=i*y,a[n+2]-=o*y}}}losses(e){if(this.cache?.from===e&&this.cache.topology===this.topology)return this.cache;let t=new Float64Array(this.count).fill(1e9),n=new Int32Array(this.count).fill(-1),r=[[0,e]];t[e]=0;let i=e=>{for(;e;){let t=e-1>>1;if(r[t][0]<=r[e][0])break;[r[e],r[t]]=[r[t],r[e]],e=t}},a=()=>{let e=0;for(;;){let t=2*e+1;if(t>=r.length||(t+1<r.length&&r[t+1][0]<r[t][0]&&t++,r[e][0]<=r[t][0]))break;[r[e],r[t]]=[r[t],r[e]],e=t}};for(;r.length;){let[e,o]=r[0],s=r.pop();if(r.length&&(r[0]=s,a()),!(e>t[o]))for(let a of this.adj[o]){if(!this.on[a])continue;let s=this.a[a]===o?this.b[a]:this.a[a],c=e+this.L[a]*ie[this.k[a]]+ae*(this.k[a]===P.radius?.25:this.k[a]===P.hub?3:1)+(s===0?.45:0);c<t[s]&&(t[s]=c,n[s]=o,r.push([c,s]),i(r.length-1))}}return this.cache={from:e,topology:this.topology,D:t,prev:n}}touch(e,t,n,r,i=!0){let a=this.losses(e),o=this.legNodes().map(e=>a.D[e]>1e8?0:t*Math.exp(-a.D[e])),s={id:++this.serial,t:r,node:e,amp:t,kind:n,bands:ce[n],legs:o,D:a.D,retreat:a.D[this.retreat]>1e8?0:t*Math.exp(-a.D[this.retreat])};return i&&(this.signals.push(s),this.signals.length>8&&this.signals.shift(),this.kicks.push({i:e,a:t*14,w:70+s.bands[2]*90,life:.25})),s}legNodes(){return this.legs??=[6,4,2,0,27,24,20,13].map((e,t)=>this.id(Math.round((t+.5)/8*F)%F,3))}legAngle(e){return this.angles[Math.round((e+.5)/8*F)%F]}polar(e){let t=a.sub(e,this.c),n=a.dot(t,this.U),r=a.dot(t,this.W);return{r:Math.hypot(n,r),a:Math.atan2(r,n),off:a.dot(t,this.n)}}nodeAt(n,r=1e9){let i=this.polar(n).r,a=Math.max(0,1-i/130),{r:o,a:s}=this.polar([0,1,2].map(e=>n[e]-(this.p[e]-this.rest[0][e])*a)),c=Math.round((s<0?s+e:s)/e*F)%F,l=-1,u=r;for(let e=-1;e<=1;e++){let r=(c+e+F)%F,i=this.reach[r],a=o<11?t(Math.round((o-2.2)/2.1),0,le-1):t(Math.round((o-15)/(i-15)*ue-r/F)+le,le,de-1);for(let e=Math.max(0,a-1);e<=Math.min(de-1,a+1);e++){let t=this.id(r,e);if(!this.held(t))continue;let i=Math.hypot(this.p[t*3]-n[0],this.p[t*3+1]-n[1],this.p[t*3+2]-n[2]);i<u&&(u=i,l=t)}if(o>i*.95){let e=this.base+r,t=Math.hypot(this.p[e*3]-n[0],this.p[e*3+1]-n[1],this.p[e*3+2]-n[2]);t<u&&this.held(e)&&(u=t,l=e)}}return l}held(e){for(let t of this.adj[e])if(this.on[t])return!0;return!1}catch(e,n,r){if(this.glue<.05)return-1;let i=a.sub(this.at(0),this.c),o=Math.max(0,1-this.polar(e).r/130),s=a.mad(this.c,i,o),c=a.dot(a.sub(e,s),this.n),l=a.dot(a.sub(n,s),this.n);if(c*l>0||Math.abs(c-l)<1e-6)return-1;let u=a.lerp(e,n,c/(c-l)),{r:d}=this.polar(u);if(d>130||d<9)return-1;let f=this.nodeAt(u,14);if(f<0)return-1;let p=1e9;for(let e of this.adj[f])if(this.on[e]&&this.k[e]===P.sticky){let n=this.at(this.a[e]),r=this.at(this.b[e]),i=a.sub(r,n),o=t(a.dot(a.sub(u,n),i)/(a.dot(i,i)||1));p=Math.min(p,a.dist(u,a.mad(n,i,o)))}return p<=r?f:-1}cut(e){return this.on[e]?(this.on[e]=0,this.topology++,!0):!1}tear(e,t,n){let r=0,i=new Set(this.adj[e]);for(let t of this.adj[e])for(let n of this.adj[this.a[t]===e?this.b[t]:this.a[t]])i.add(n);for(let e of i)this.on[e]&&n.chance(t*(this.k[e]===P.sticky?1:this.k[e]===P.radius?.22:.06))&&(r+=+!!this.cut(e));return r}whole(){let e=0,t=0;for(let n=0;n<this.k.length;n++)this.k[n]!==P.aux&&this.k[n]!==P.signal&&(t++,e+=this.on[n]);return e/t}save(){return{on:Array.from(this.on).join(``),glue:this.glue,age:this.age,serial:this.serial}}load(e){if(e.on?.length!==this.on.length)throw Error(`web of another shape`);for(let t=0;t<e.on.length;t++)this.on[t]=+e.on[t];this.glue=e.glue,this.age=e.age,this.serial=e.serial,this.topology++}},pe=6.1,me=e=>Math.sin((e-pe)/(20-pe)*Math.PI)*(e>6.1&&e<20?1:.55),he=class{constructor(e){this.seed=e,this.hour=7.2,this.day=0,this.dew=.85,this.wet=.15,this.rain=0,this.cloud=.1,this.ask=null,this.fell=0,this.sense(0)}showers(e){let t=new o(this.seed*31+e*977+5),n=[];if(e===0)n.push({from:10.3,to:11.7,mm:9});else{if(t.chance(.55)){let e=t.r(9,19);n.push({from:e,to:e+t.r(.6,2),mm:t.r(3,14)})}if(t.chance(.25)){let e=t.r(0,4);n.push({from:e,to:e+t.r(.6,2),mm:t.r(2,8)})}}return n}sense(e){let n=this.hour,i=0,a=.12+.3*r(.1,.8,c(this.day*3.1+n*.35,this.seed));for(let e of this.ask?[this.ask]:this.showers(this.day)){let t=r(e.from,e.from+.35,n)*(1-r(e.to-.4,e.to,n));i=Math.max(i,t*e.mm/(e.to-e.from)),a=Math.max(a,r(e.from-1.3,e.from-.1,n)*(1-r(e.to-.1,e.to+.9,n)))}this.rainRate=i,this.rain=t(i/8),this.cloud=t(a),this.sun=Math.max(0,me(n)),this.light=t(this.sun*1.6)*(1-.55*this.cloud)+.004,this.temp=13.5+9.5*r(6,14.5,n)*(1-r(16.5,28,n))-2.5*this.rain-2.2*this.cloud*this.sun,this.base=.12+.55*r(8,14,n)*(1-r(17,21,n))+.9*this.cloud*r(6,9,n);let o=c(e*.16,this.seed)*.5+.5;this.wind={speed:this.base*(.35+1.5*o*o),across:.75+.25*c(e*.05,7),dir:.5+.5*c(e*.013,3)},this.humid=t(.55+.4*(1-this.sun)+.4*this.rain+.2*this.wet-.1*this.wind.speed)}step(e,n){let r=e*30/3600;this.hour+=r,this.hour>=24&&(this.hour-=24,this.day++,this.ask=null),this.sense(n);let i=(this.sun*(1-.7*this.cloud)*.8+this.wind.speed*.12)*r;return this.dew=t(this.dew+(this.sun<.01&&this.humid>.8&&this.wind.speed<.5&&this.rain<.02?.16*r:0)-i),this.wet=t(this.wet+this.rain*6*r-i*.55),this.fell+=this.rainRate*r,r}call(e=9){this.ask={from:this.hour+.55,to:this.hour+1.9,mm:e}}},I=96,ge=10,_e=class{constructor(){this.g=I,this.c=ge,this.h=new Float32Array(I*I),this.w=new Float32Array(I*I),this.pool=new Uint8Array(I*I);for(let e=0;e<I;e++)for(let t=0;t<I;t++){let n=(t-I/2+.5)*ge,r=(e-I/2+.5)*ge,i=e*I+t;this.h[i]=b(n,r),Math.hypot(n-u.x,r-u.z)<u.r*1.1&&(this.pool[i]=1,this.w[i]=Math.max(0,-9.5-this.h[i]))}this.fell=this.sank=this.left=0,this.start=this.total(),this.acc=0}total(){let e=0;for(let t of this.w)e+=t;return e}step(e,t,n){if(this.acc+=e,this.dh=(this.dh??0)+t,this.acc<.25)return;this.acc=0,t=this.dh,this.dh=0;let{h:r,w:i,pool:a}=this,o=n.rainRate*t,s=n.wet;if(o>0)for(let e=0;e<i.length;e++)i[e]+=o,this.fell+=o;for(let e=0;e<i.length;e++)if(i[e]>0){let r=Math.min(i[e],(a[e]?.1:5-3.6*s)*t+n.sun*(1-n.cloud)*.12*t);i[e]-=r,this.sank+=r}for(let e=0;e<3;e++)for(let e=0;e<I;e++)for(let t=0;t<I;t++){let n=e*I+t;if(i[n]<.02)continue;if(t===0||e===0||t===I-1||e===I-1){this.left+=i[n],i[n]=0;continue}let a=r[n]+i[n],o=-1,s=a-.02;for(let e of[n-1,n+1,n-I,n+I]){let t=r[e]+i[e];t<s&&(s=t,o=e)}if(o>=0){let e=Math.min(i[n],(a-s)*.48);i[n]-=e,i[o]+=e}}}depth(e,t){let n=Math.floor(e/ge+I/2),r=Math.floor(t/ge+I/2);return n<0||r<0||n>=I||r>=I?0:this.w[r*I+n]}skin(e,t){let n=e/ge+I/2-.5,r=t/ge+I/2-.5,i=Math.floor(n),a=Math.floor(r);if(i<0||a<0||i>=I-1||a>=I-1)return null;let o=0,s=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let c=(a+t)*I+i+e,l=(e?n-i:1-n+i)*(t?r-a:1-r+a);this.w[c]>.35&&(o+=(this.h[c]+this.w[c])*l,s+=l)}if(s<.3)return null;let c=o/s;return c>b(e,t)+.15?c:null}},ve=5,ye=class{constructor(){this.m=new Map,this.age=0,this.tau=2820/10,this.laid=0}key(e){return(Math.floor(e[0]/ve)+512)*1048576+(Math.floor(e[1]/ve)+512)*1024+Math.floor(e[2]/ve)+512}step(e,t,n){if(this.age+=e/this.tau*(1+9*t.rain),n%900==0)for(let[e,t]of this.m)this.age-t[1]>5&&this.m.delete(e)}lay(e,t){let n=this.key(e),r=this.m.get(n);this.laid+=t,r?(r[0]=Math.min(40,r[0]*Math.exp(r[1]-this.age)+t),r[1]=this.age):this.m.set(n,[t,this.age,e[0],e[1],e[2]])}at(e){let t=this.m.get(this.key(e));return t?t[0]*Math.exp(t[1]-this.age):0}smell(e){let t=this.at(e)*2;for(let[n,r]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]])t+=this.at([e[0]+n,e[1],e[2]+r]);return t/6}};function be(e,t,n,r=1.6,i=t.f){if(t.roll)return xe(t,n);let o=a.flat(i,t.n,t.f),s=t.body,c=n,l=null;for(;c>1e-6;){let n=Math.min(c,r*.8);c-=n,t.since=(t.since??0)+n;let i=a.mad(a.mad(t.p,o,n),t.n,r),u=e.near(i,r*2.6);if(u||=(i=a.mad(a.mad(t.p,o,n*.5+r*.4),t.n,-r*.6),e.near(i,r*2.6)),!u)return!1;let d={p:[...u.p],n:[...u.n],id:u.id,kind:u.kind,flex:u.flex};if(l=s?e.hold(d.id,d.p,t.prim===d.id||!s?t.n:d.n,s):null,(s?l?.out&&a.dot(o,l.out)>.1:u.edge)&&t.span){let i=d.id;u.edge;let c=a.mad(t.p,o,n+r),f=e.near(a.add(c,[0,-t.span*.35,0]),t.span,i),p=f&&a.sub(f.p,t.p);f&&!(s&&f.id>=0&&e.prims[f.id].k===3&&e.prims[i]?.k===3&&e.prims[f.id].ref===e.prims[i].ref)&&a.len(p)<t.span*1.35&&a.dot(p,o)>-.2&&!((f.edge||s&&f.id>=0)&&t.last===f.id)&&(t.last=i,t.stepped=(t.stepped??0)+1,d={p:[...f.p],n:[...f.n],id:f.id,kind:f.kind,flex:f.flex},l=s?e.hold(d.id,d.p,d.n,s):null)}if(l&&(d.p=l.p,l.n&&(d.n=l.n),l.out&&a.dot(o,l.out)>0)){if(l.over&&t.since>45&&a.dot(t.f,l.out)>.8)return t.roll={t:0,p:l.p,rim:a.mad(l.p,l.out,s*.5),ax:a.cross(l.out,d.n),n:d.n,f:a.flat(t.f,d.n),len:s*2.2},t.since=0,t.p=d.p,t.on=d.kind,t.prim=d.id,!0;l.tip?(t.tip=!0,t.aim=a.mul(l.out,-1)):t.f=a.flat(a.mad(t.f,l.out,-a.dot(t.f,l.out)*.6),t.n,l.ax)}t.p=d.p;let f=1-Math.exp(-n/(r*.9));t.n=a.norm(a.lerp(t.n,d.n,Math.max(.25,f))),t.on=d.kind,t.flex=(t.flex??0)+(d.flex-(t.flex??0))*.3,t.prim=d.id}return t.f=a.flat(t.f,t.n,o),l&&l.hw<s&&L(t,l,s,n*.5),!0}function L(e,t,n,r){let i=a.flat(t.ax,e.n),o=e.aim?a.dot(e.aim,i):0,s=a.mul(i,(Math.abs(o)>.3?o:a.dot(e.f,i))<0?-1:1),c=Math.asin(Math.min(1,t.hw/n)*.8),l=Math.atan2(a.dot(a.cross(e.f,s),e.n),a.dot(e.f,s)),u=Math.abs(l)-c;u>0&&(e.f=a.flat(a.turn(e.f,e.n,Math.sign(l)*Math.min(u,r)),e.n,e.f))}function xe(e,t){let n=e.roll;n.t=Math.min(1,n.t+Math.max(t,.12)/n.len);let r=-Math.PI*n.t,i=Math.sin(Math.PI*n.t);return e.p=a.lerp(n.p,n.rim,i),e.n=a.turn(n.n,n.ax,r),e.f=a.turn(n.f,n.ax,r),n.t>=1&&(e.roll=null,e.aim=null),!0}function Se(e,t,n){let r=a.flat(t,e.n,e.f),i=a.dot(a.cross(e.f,r),e.n),o=Math.atan2(i,a.dot(e.f,r));return e.f=a.flat(a.turn(e.f,e.n,Math.max(-n,Math.min(n,o))),e.n,e.f),e.aim=r,o}function R(e,t,n,r=8){let i=e.near(n,r+4)??e.near(a.add(n,[0,6,0]),13);return i?(t.p=[...i.p],t.n=[...i.n],t.f=a.flat(t.f??[1,0,0],t.n),t.on=i.kind,t.flex=i.flex,t.prim=i.id,!0):!1}var z={orb:{name:`Araneus diadematus`,web:{least:.055,latency:.22,noise:.22},vision:null,note:`lives by the shaking of threads; its eyes see little more than light and dark`},jumper:{name:`Salticus scenicus`,vision:{front:190,side:120,fov:1.05,wide:2.75,least:.012,still:.35,latency:.12,noise:.08},note:`small side eyes notice movement almost all round; the big front pair looks at what it turned to (ranges: a)`},ant:{name:`Lasius niger`,chem:{reach:2.6,spread:.62,least:.35,noise:.25},smell:11,touch:3.2,vision:null,note:`antennae read the ground just ahead, left against right (reach: a)`},fly:{name:`small flies`,vision:{front:90,side:90,fov:3,wide:3,least:.1,still:0,latency:.06,noise:.15},note:`flee what grows quickly in their view (a)`},louse:{name:`Porcellio scaber`,light:!0,humidity:!0,touch:6,vision:null,note:`keeps to the dark and the damp`}};function Ce(e,n,r,i,o,s){let c=n.vision;if(!c)return null;let l=a.mad(r.p,r.n,r.eye??1.5),u=a.sub(i.p,l),d=a.len(u);if(d>c.front||d<.01)return null;let f=a.mul(u,1/d),p=Math.acos(t(a.dot(f,r.f),-1,1)),m=p<c.fov/2,h=t(i.speed/25);if(!m&&(p>c.wide||d>c.side))return null;let g=i.size/d*(m?Math.max(c.still,h):h)*t(o*3);return g*(1+s.g()*c.noise)<c.least||!e.sees(l,i.p)?null:{look:m?`front`:`side`,dir:f,dist:d*(1+s.g()*c.noise*.5),strength:g}}function B(e,t,n,r,i=!0){let a=e.web.noise,o=i?n.legs.map(e=>Math.max(0,e*(1+r.g()*a)+r.g()*.004)):[n.retreat],s=o.reduce((e,t)=>e+t,0),c=Math.max(...o);if(c<e.web.least)return null;let l=0,u=0;i&&o.forEach((e,n)=>{let r=(e/c)**7,i=t.legAngle(n);l+=Math.cos(i)*r,u+=Math.sin(i)*r});let d=n.bands.map(t=>Math.max(0,t+r.g()*.17/Math.max(.35,c/e.web.least*.2))),f=`wind`;return d[2]>.62?f=`prey`:d[0]>.6&&d[1]>.55&&c>.3?f=`big`:d[1]>.42&&(f=`rain`),{strength:c,sum:s,angle:Math.atan2(u,l),sharp:Math.hypot(l,u)/o.length,seems:f,legs:o}}var V=w.map((e,t)=>{let n=Array(w.length).fill(-1),r=[t];for(n[t]=t;r.length;){let e=r.shift();for(let[t,i]of T)for(let[a,o]of[[t,i],[i,t]])a===e&&n[o]<0&&(n[o]=e,r.push(o))}return n}),we=(e,t)=>{let n=[],r=t;for(;r!==e;)n.push(r),r=V[e][r];return n.reverse()},Te=E(`brood`),Ee=E(`rest`),De=E(`queen`),Oe=E(`pupae`),ke=E(`midden`),Ae=z.ant.chem,je=class{constructor(e,t=130,n=9){this.w=e,this.ants=[],this.serial=0,this.sugar=16e3,this.protein=5200,this.queen={room:De,p:[...w[De].p],n:[0,1,0],f:[1,0,0],eggs:0},this.stats={loads:0,pieces:0,recruited:0,scouted:0,found:0,stuck:0,lost:0,born:0,died:0,sugarIn:0,proteinIn:0,burned:0,grown:0,grownP:0,cleared:0},this.debris=0,this.brood=[];let r=e.rng;for(let e=0;e<28;e++)this.brood.push({kind:`egg`,age:r.r(0,1),food:0,s:r.f(),id:++this.serial});for(let e=0;e<36;e++)this.brood.push({kind:`larva`,age:r.r(0,1),food:r.r(0,700),s:r.f(),id:++this.serial});for(let e=0;e<46;e++)this.brood.push({kind:`pupa`,age:r.r(0,.97),food:0,s:r.f(),id:++this.serial});for(let e=0;e<t;e++)this.add(e<t*.5?`forager`:e<t*.82?`nurse`:e<t*.92?`attend`:`clean`);for(let t of this.ants)t.role===`forager`&&n-->0&&(t.mem=[...r.pick(e.eco.aphids).p]);let i={};this.sit(i,De),Object.assign(this.queen,{p:i.p,n:i.n,f:i.f})}add(e){let t=this.w.rng,n={id:++this.serial,role:e,size:t.r(.86,1.12),state:`idle`,node:e===`nurse`?Te:e===`attend`?De:Ee,path:[],crop:0,bit:0,home:[0,0],mem:null,t:t.r(0,60),wait:t.r(0,20),turn:0,walked:0,tick:t.r(0,.1),v:0,out:!1,d:0,span:6};return this.sit(n,n.node),this.ants.push(n),n}sit(t,n){let r=this.w.rng,i=w[n],o=i.e??[i.r,i.r,i.r],s=r.r(0,e),c=Math.sqrt(r.f())*.8;t.f=a.norm([r.g(),0,r.g()]);for(let e=0;e<6;e++)if(R(this.w.solid,t,[i.p[0]+Math.cos(s)*c*o[0],i.p[1]-o[1]*.4,i.p[2]+Math.sin(s)*c*o[2]],11)&&t.on===`nest`)return}go(e,t,n){e.path=we(e.node,t),e.state=`walk`,e.t=0,e.then=n,e.dest=t}step(e,n){let r=this.w.rng,i=this.stats,a=n/24*8;{let e=this.ants.length*13*a,n=Math.min(e,this.sugar);this.sugar-=n,i.burned+=n,this.hunger=t(1-this.sugar/26e3),n<e*.99?this.starving=(this.starving??0)+a:this.starving=0,this.starving>2&&r.chance(a*.5)&&this.kill(r.pick(this.ants),`hunger`)}this.broodStep(a),this.idle=this.ants.filter(e=>!e.out&&e.state===`idle`&&e.role===`forager`);for(let t of[...this.ants])t.t+=e,t.o=t.p,t.out?this.outside(t,e):this.inside(t,e);(this.room=(this.room??0)+1)%3==0&&this.makeRoom(e*3)}broodStep(e){let n=this.stats,r=this.w.rng,i=t((this.w.weather.temp-8)/14,.3,1.1);for(let t of this.brood)if(t.kind===`egg`)t.age+=e/14*i,t.age>=1&&(t.kind=`larva`,t.age=0,t.food=0,this.w.tell(`hatch`,this.spot(t),{what:`a larva`}));else if(t.kind===`larva`){let r=Math.min(1500*e/11*i,1500-t.food),a=Math.min(1,this.protein/(r*.4+1e-9),this.sugar/(r*.6+1e-9));t.food+=r*a,this.protein-=r*.4*a,this.sugar-=r*.6*a,n.grownP+=r*.4*a,n.grown+=r*.6*a,t.age=t.food/1500,t.age>=.999&&(t.kind=`pupa`,t.age=0,this.w.tell(`pupa`,this.spot(t),{}))}else if(t.age+=e/16*i,t.age>=1){t.gone=!0;let e=this.add(`nurse`);e.p=this.spot(t),n.born++,this.w.tell(`emerge`,e.p,{what:`a young worker`,id:e.id})}this.brood=this.brood.filter(e=>!e.gone),this.protein>600&&this.brood.length<110&&r.chance(e*5)&&(this.protein-=60,n.grownP+=60,this.queen.eggs++,this.brood.push({kind:`egg`,age:0,food:0,s:r.f(),id:++this.serial}))}spot(t){let n=w[t.kind===`egg`?De:t.kind===`larva`?Te:Oe],r=t.s*97%1*e,i=Math.sqrt(t.s*31%1)*.62;return[n.p[0]+Math.cos(r)*i*n.e[0],n.p[1]-n.e[1]*.74*Math.sqrt(1-i*i*.8),n.p[2]+Math.sin(r)*i*n.e[2]]}kill(e,t){let n=this.ants.indexOf(e);n<0||(this.ants.splice(n,1),this.stats.died++,this.stats.lostSugar=(this.stats.lostSugar??0)+e.crop,this.w.tell(`antdeath`,e.p,{why:t}))}makeRoom(e){let t=this.w,n=this.ants.filter(e=>!e.out),r=n.filter(e=>e.state!==`walk`),i=this.queen;for(let o of r){let r=0,s=0,c=0;for(let e of n){if(e===o)continue;let t=o.p[0]-e.p[0],n=o.p[1]-e.p[1],i=o.p[2]-e.p[2],a=t*t+n*n+i*i;if(a>14.5)continue;let l=Math.sqrt(a)||.01,u=(3.8-l)/3.8/l*(e.state===`walk`?.3:1),d=l<.02?o.id>e.id?1:-1:0;r+=t*u+d,s+=n*u,c+=i*u+d*.5}{let e=o.p[0]-i.p[0],t=o.p[1]-i.p[1],n=o.p[2]-i.p[2],a=Math.hypot(e,t,n)||.01;if(a<5.2){let i=(5.2-a)/5.2/a;r+=e*i,s+=t*i,c+=n*i}}let l=Math.hypot(r,s,c);if(l<.06)continue;let u=o.f;be(t.solid,o,Math.min(1,l*1.6)*2.4*e,1.5,[r,s,c]),o.f=a.flat(u,o.n,o.f),o.v=Math.max(o.v,2)}}inside(e,n){let r=this.w,i=r.rng,o=this.stats;if(e.state===`walk`){let s=e.path[0],c=w[s];if(s===void 0){e.state=e.then??`idle`,e.t=0;return}e.v=17;let l=c.p;c.e&&(l=[c.p[0],c.p[1]-c.e[1]*.5,c.p[2]]);let u=w[e.node].p,d=a.sub(l,u),f=a.len(d)||1,p=t(a.dot(a.sub(e.p,u),d)/(f*f)),m=s===e.node?l:a.mad(u,d,Math.min(1,p+9/f));Se(e,a.add(a.sub(m,e.p),[i.g()*3,i.g()*3,i.g()*3]),7*n);let h=be(r.solid,e,e.v*n,1.5);if(e.d+=e.v*n,a.dist(e.p,l)<(c.e?Math.min(...c.e)+6:c.r+2.6))e.path.shift(),e.node=s,e.t=0,s===0&&e.then===`leave`&&!e.path.length&&this.leave(e);else if(!h||e.t>25){o.stuck++,e.t=0;let t=w[e.node].p;R(r.solid,e,[t[0],t[1]-2,t[2]],14),e.path=we(e.node,e.dest)}return}if(e.v=0,e.state===`unload`){e.bit&&=(this.protein+=e.bit,o.proteinIn+=e.bit,o.pieces++,0);let t=Math.min(e.crop,45*n);if(e.crop-=t,this.sugar+=t,o.sugarIn+=t,e.crop<=.01){if(e.crop=0,e.good){o.loads++;let t=0;for(let n of this.idle)if(n.state===`idle`&&i.chance(.2*e.good*(1.15-r.weather.rain))&&(n.told=!0,n.wait=i.r(1,7),t++,t>=4))break;t&&(o.recruited+=t,r.tell(`recruit`,e.p,{n:t})),e.wait=i.r(4,14),e.told=!!e.mem}e.good=0,e.state=`idle`,e.t=0}return}if((e.wait-=n)>0){e.state===`fidget`&&(e.v=5,e.f=a.turn(e.f,e.n,i.g()*2*n),be(r.solid,e,e.v*n,1.5),e.d+=e.v*n,a.dist(e.p,w[e.node].p)>(w[e.node].e?.[0]??6)*.95&&Se(e,a.sub(w[e.node].p,e.p),1));return}if(e.state=`idle`,e.role===`forager`){let t=r.weather.rain<.12&&r.weather.temp>9,n=(.35+1.3*this.hunger)*(r.weather.sun>0?1:.45);if(t&&(e.told||i.chance(.05*n))){e.follow=!!e.told,e.told||o.scouted++,e.told=!1,this.go(e,0,`leave`);return}e.wait=i.r(3,9),i.chance(.4)&&(e.state=`fidget`);return}if(e.role===`clean`&&this.debris>0&&r.weather.rain<.1){if(e.node!==0){this.go(e,0,`idle`);return}e.crumb=!0,this.debris--,this.leave(e),e.job=`dump`;return}if(i.chance(.35)){let t=e.role===`nurse`?i.pick([Te,Te,Ee,Oe,De]):e.role===`attend`?i.pick([De,De,Te]):i.pick([ke,Ee,De]);if(t!==e.node){this.go(e,t,`idle`);return}}e.state=`fidget`,e.wait=i.r(1,5)}leave(t){t.out=!0,t.job=`search`,t.t=0,t.path=[],t.node=0;let n=this.w.rng,r=t.mem?Math.atan2(t.mem[2]-d.z,t.mem[0]-d.x):n.r(0,e);R(this.w.solid,t,[d.x+Math.cos(r)*7,b(d.x+Math.cos(r)*7,d.z+Math.sin(r)*7)+1,d.z+Math.sin(r)*7]),t.f=a.flat([Math.cos(r),0,Math.sin(r)],t.n),t.err=[0,0],t.last=[...t.p],t.seen=t.p,t.detour=0,t.near=void 0,t.patience=n.r(130,260)}enter(e){e.out=!1,e.node=0;let t=w[1].p;R(this.w.solid,e,[t[0],t[1]+5,t[2]],9),e.state=`walk`,this.go(e,Ee,e.crop>5||e.bit?`unload`:`idle`),e.wait=this.w.rng.r(10,50)}outside(e,n){e.body=2*e.size;let r=this.w,i=r.rng,o=this.stats,s=r.weather,c=t((s.temp-3)/17,.35,1.15);if(e.job===`feed`){e.v=0;let t=r.food.get(e.at);if(!t||t.gone||e.t>40){if(e.crop>40){this.full(e,e,e.crop/250);return}e.job=`search`,e.at=null;return}if(t.kind===`aphid`){let i=Math.min(t.drop,70*n,250-e.crop);if(t.drop-=i,e.crop+=i,r.eco.sugarTaken+=i,t.drop<1&&e.crop<250*.8){e.job=`search`,e.at=null,e.t=30,e.near=16,e.mem=[...t.p];return}e.crop>=250*.98&&this.full(e,t,1)}else if(e.t>5){let n=Math.min(140,t.mass);t.mass-=n,e.bit=n,r.eco.meatTaken+=n,t.mass<=1&&(t.gone=!0),this.full(e,t,.8)}return}let l=e.job===`home`;if((e.tick-=n)<=0){e.tick=.1,e.aim=null,e.tip&&(e.tip=!1,e.down=5);let t=null,n=i.g()*.14,u=d.x-e.p[0]+e.err[0],f=d.z-e.p[2]+e.err[1],p=Math.hypot(u,f),m=Math.hypot(d.x-e.p[0],d.z-e.p[2]),g=e.n[1]<.72,_=e.f,v=r.scent.smell(a.mad(e.p,a.turn(_,e.n,Ae.spread),Ae.reach))*(1+i.g()*Ae.noise),y=r.scent.smell(a.mad(e.p,a.turn(_,e.n,-Ae.spread),Ae.reach))*(1+i.g()*Ae.noise),x=v+y;if(e.scent=x,l)t=m<22?[d.x-e.p[0],0,d.z-e.p[2]]:[u,0,f],g&&(e.on===`tansy`||e.on===`stalk`||e.on===`grass`||e.on===`dandelion`)?t=[0,-60,0]:g&&e.on!==`nest`?t=[t[0]*.3,(e.n[0]*u+e.n[2]*f>0?-1:1)*p,t[2]*.3]:e.p[1]>b(e.p[0],e.p[2])+14&&(t[1]=-40),x>Ae.least&&(n+=.4*(v-y)/(x+2));else if(e.job===`dump`)t=[-u,0,-f],(m>24+e.id%9||e.t>14)&&(e.crumb=!1,o.cleared++,e.job=`home`,r.tell(`crumb`,e.p,{}));else{let c=r.smellFood(e.p,z.ant.smell,e);if(c){if(t=a.sub(c.p,e.p),a.len(t)<(c.kind===`aphid`?2.6:3.4)){e.job=`feed`,e.at=c.id,e.t=0,e.mem||o.found++,r.tell(`find`,e.p,{what:c.kind,id:e.id});return}n=0}else if(e.near>0)e.near-=.1,n=i.g()*.6,g&&i.chance(.25)&&(t=[0,i.pick([1,-1,1])*9,0]);else if(x>Ae.least?(n=1.15*(v-y)/(x+1.2)+i.g()*.1,e.on2=(e.on2??0)+1,!g&&e.f[0]*u+e.f[2]*f>.35*p&&m>25&&i.chance(.12)&&(n=Math.PI*i.pick([1,-1])),g&&e.f[1]<-.2&&i.chance(.15)&&(n=Math.PI)):e.on2=0,e.mem&&!(x>3)){let n=a.sub(e.mem,e.p);Math.hypot(n[0],n[2])>16?t=[n[0],g&&e.on!==`tansy`?-30:0,n[2]]:n[1]>12?t=g||e.on===`tansy`?[0,40,0]:[n[0]*3,5,n[2]*3]:e.mem=null}else g&&e.on!==`tansy`&&i.chance(.08)&&(t=[0,-20,0]);if(!t&&!e.mem&&e.near===void 0){let n=h.x-e.p[0],r=h.z-e.p[2];e.on===`tansy`?e.p[1]<300&&(t=[0,30,0]):Math.hypot(n,r)<38&&i.chance(.6)&&(t=[n,0,r])}if(e.near<=0&&e.crop>60&&e.job===`search`){this.full(e,{kind:`aphid`,p:e.mem??e.p},e.crop/250);return}(e.t>e.patience||s.rain>.18&&i.chance(.25))&&(e.job=`home`,e.t=0,e.empty=!0)}Math.max(Math.abs(e.p[0]),Math.abs(e.p[2]))>425&&(t=[-e.p[0],0,-e.p[2]]);let S=a.mad(e.p,e.f,7);if(r.water.depth(S[0],S[2])>1&&e.p[1]<b(e.p[0],e.p[2])+8&&(e.shore=2.6),e.shore>0){e.shore-=.1;let n=t?a.norm([t[0],0,t[2]]):e.f,i=e.id%2?1:-1,o=r.water.depth(S[0],S[2])>.7;t=a.turn(n,[0,1,0],i*(o?2.2:1.1))}if(e.down>0&&(e.down-=.1,e.on===`grass`?t=[0,-60,0]:e.down=0),e.detour>0&&(e.detour-=.1,t=null,n=i.g()*.3),t&&Se(e,t,l?.34:.26),e.f=a.flat(a.turn(e.f,e.n,n*(t?.5:1)),e.n,e.f),e.pause=i.chance(l?.004:.012)?i.r(.2,.9):(e.pause??0)-.1,(e.t-(e.chk??0)>6||e.t<(e.chk??0))&&(e.chk=e.t,a.dist(e.p,e.seen)<7&&(e.detour=i.r(.6,2.2),e.f=a.flat(a.norm([i.g(),i.g(),i.g()]),e.n,e.f),o.stuck++),e.seen=e.p),l&&m<6.5){this.enter(e);return}if(l&&e.t>400){this.kill(e,`lost`),o.lost++;return}e.v=(l?25:23)*c*(e.pause>0?0:1)*(e.crop>150?.9:1)}let u=e.p;be(r.solid,e,e.v*n,1.5)||R(r.solid,e,e.p,12),e.d+=e.v*n;let f=a.dist(u,e.p);e.err[0]+=i.g()*.05*f,e.err[1]+=i.g()*.05*f,l&&e.good&&(e.walked+=f)>3?(e.walked=0,r.scent.lay(e.p,1.6*e.good)):e.job===`search`&&e.mem&&(e.walked+=f)>5&&(e.walked=0,r.scent.lay(e.p,.5))}full(e,t,n){e.job=`home`,e.t=0,e.at=null,e.mem=[...t.p],e.good=n,e.empty=!1,this.w.tell(t.kind===`meat`?`bite`:`honeydew`,e.p,{id:e.id})}},Me=class{constructor(t){let n=t.rng,r=t.place;this.w=t,this.serial=0,this.aphids=[],this.falls=[],this.flies=[],this.lice=[],this.sugarTaken=0,this.meatTaken=0,this.sugarMade=0,this.meatFell=0,this.count={meadow:70,came:0,went:0,caught:0,freed:0,born:0,died:0,visits:0,pollen:0,hatchedOutside:0},this.stem=r.tansy.stem;for(let t=0;t<64;t++)this.aphid(n.r(.55,.93),n.r(0,e),n.r(.5,1));this.heads=r.tansy.heads.map(e=>({p:a.add(e.p,[0,e.r*.5,0]),nectar:n.r(20,60),pollen:1,dust:0})),this.perches=[];let i=(e,n)=>{let r=t.solid.near(a.mad(e,n,1.5),8);if(r&&r.p[1]>b(r.p[0],r.p[2])+2){let e=t.solid.hold(r.id,[...r.p],[...r.n],2.6),n={p:e?.p??[...r.p],n:e?.n??[...r.n],flex:r.flex,kind:r.kind};e&&e.hw<2.6&&(n.ax=e.ax,n.hw=e.hw),this.perches.push(n)}};for(let e of r.blades)if(n.chance(.16)){let t=e.pts[3+n.i(3)];i(t,[0,1,0])}for(let e of r.leaves)i(e.c,[0,1,0]);for(let e=0;e<16;e++){let e=n.f()*2.8,t=Math.floor(e),r=a.lerp(f[t],f[t+1],e-t);i([r[0],r[1]+46,r[2]+n.r(0,14)],[0,.2,0])}for(let e of r.stones)i([e.c[0],e.c[1]+e.r[1],e.c[2]],[0,1,0]);this.heads.forEach((e,t)=>{for(let e=0;e<4;e++)this.perches.push({p:a.add(r.tansy.heads[t].p,[0,r.tansy.heads[t].r*.4,0]),n:[0,1,0],flex:1,kind:`flower`,head:t})});for(let e=0;e<6;e++)this.arrive(!0);for(let e=0;e<4;e++){let r=e%3,i=a.lerp(f[r],f[r+1],n.r(.2,.8)),o={id:`louse`+e,size:n.r(.8,1.15),state:`rest`,t:n.r(0,50),f:[1,0,0],d:0,v:0,span:8,homeAt:[i[0]+8,b(i[0]+8,i[2]+40)+1,i[2]+40],eaten:0};R(t.solid,o,o.homeAt),this.lice.push(o)}}aphid(e,t,n){let r=e*9,i=Math.min(8,Math.floor(r)),o=a.lerp(this.stem.pts[i],this.stem.pts[i+1],r-i),s=a.norm(a.sub(this.stem.pts[i+1],this.stem.pts[i])),c=this.stem.r+(this.stem.tip-this.stem.r)*e,l=a.flat([Math.cos(t),0,Math.sin(t)],s),u={id:`aphid`+ ++this.serial,kind:`aphid`,p:a.mad(o,l,c),n:l,f:a.mul(s,-1),size:n,drop:this.w.rng.r(0,60),age:0,t0:e,a:t};return this.aphids.some(e=>a.dist(e.p,u.p)<1.9)?null:(this.aphids.push(u),u)}get(e){return this.aphids.find(t=>t.id===e)??this.falls.find(t=>t.id===e)}fall(t,n,r){let i=b(t[0],t[2]),a={id:`fall`+ ++this.serial,kind:`meat`,what:r,p:[t[0],i+.6,t[2]],mass:n,first:n,a:this.w.rng.r(0,e),age:0},o=this.w.solid.near([t[0],i+2.5,t[2]],6);return o&&(a.p=[...o.p],a.n=[...o.n]),this.falls.push(a),this.meatFell+=n,this.w.tell(`fall`,a.p,{what:r}),a}arrive(t){if(this.count.meadow<1)return;let n=this.w.rng,r=n.r(0,e),i=t?n.pick(this.perches):null,o=i?i.p:[Math.cos(r)*470,n.r(60,260),Math.sin(r)*470];this.count.meadow--,this.count.came++,this.flies.push({id:`fly`+ ++this.serial,size:n.r(.85,1.15),p:[...o],n:i?i.n:[0,1,0],f:a.norm([-Math.cos(r),0,-Math.sin(r)]),v:[0,0,0],state:i?`sit`:`fly`,perch:i,goal:i?null:n.pick(this.perches),t:0,wait:n.r(2,20),stay:n.r(120,500),flex:i?.flex??0,belly:n.r(0,.6),dust:0,mass:900})}step(e,n){let r=this.w,i=r.rng,a=r.weather,o=n/24;for(let e of this.aphids){e.age+=o;let n=760*o*e.size*t((a.temp-5)/14,.2,1.1),r=Math.min(n,90-e.drop);e.drop+=r,this.sugarMade+=r,e.size=Math.min(1,e.size+o*.25)}if(a.rain>.3)for(let t of this.aphids){let n=t.drop*.2*e;t.drop-=n,this.sugarMade-=n}if(this.aphids.length<92&&i.chance(o*14)){let e=i.pick(this.aphids);this.aphid(t(e.t0+i.r(-.03,.03),.5,.95),e.a+i.r(-.9,.9),.3)&&this.count.born++}for(let e of this.heads)e.nectar=Math.min(60,e.nectar+160*o*a.light);for(let e of this.falls)e.age+=o;this.falls=this.falls.filter(e=>!e.gone&&e.age<3),i.chance(o*20)&&this.fall([i.r(-260,260),0,i.r(-120,300)],i.r(500,1100),`an insect that died in the meadow`),i.chance(o*14)&&this.count.meadow<90&&(this.count.meadow++,this.count.hatchedOutside++);let s=8*t(a.light*1.5)*(1-a.rain)*t((a.temp-8)/8);this.flies.length<s&&i.chance(e*.12)&&this.arrive();for(let t of[...this.flies])this.fly(t,e);this.flies=this.flies.filter(e=>!e.gone);for(let t of this.lice)this.louse(t,e)}fly(e,n){let r=this.w,i=r.rng,o=r.weather;if(e.t+=n,e.o=e.p,e.state===`sit`){if(e.v=[0,0,0],e.perch?.head!==void 0){let t=this.heads[e.perch.head],i=Math.min(t.nectar,3*n,40);t.nectar-=i,e.belly+=i/60,e.been||(e.been=!0,this.count.visits++,e.dust>0&&t.dust<1&&(t.dust+=.3,this.count.pollen++,r.tell(`pollen`,t.p,{id:e.id})),e.dust=1,r.tell(`flower`,t.p,{id:e.id}))}if(e.fidget=(e.fidget??0)-n,e.fidget<0&&(e.fidget=i.r(.8,5),e.f=a.flat(a.turn(e.f,e.n,i.g()*.7),e.n,e.f)),e.perch?.ax&&(e.aim=null,L(e,e.perch,2.6*e.size,9*n)),(e.scare=(e.scare??0)-n)<0){e.scare=.1;for(let t of r.things){if(t.id===e.id||t.kind===`fly`)continue;let n=Ce(r.solid,z.fly,{...e,eye:1.2},t,o.light,i);if(n&&n.strength>(t.known?.3:.13)){e.state=`fly`,e.t=0,e.goal=this.goal(e,t.p),e.kick=1,r.tell(`startle`,e.p,{by:t.kind});return}}}e.t>e.wait&&o.rain<.1&&o.light>.2&&(e.state=`fly`,e.t=0,e.goal=e.t+e.stay<0||(e.stay-=20)<0?null:this.goal(e));return}if(e.state===`fly`){e.been=!1;let s=!e.goal,c=Math.atan2(e.p[2],e.p[0]),l=s?[Math.cos(c)*560,220,Math.sin(c)*560]:a.add(e.goal.p,a.mul(e.goal.n,e.near?.5:22)),u=a.sub(l,e.p),d=a.len(u);if((e.sac=(e.sac??0)-n)<0){e.sac=i.r(.08,.34);let t=d<70?.15:.55;e.want=a.norm(a.add(a.mul(u,1/(d||1)),[i.g()*t,i.g()*t*.7,i.g()*t]))}let f=t(d*3.2,45,e.kick?520:330);e.kick=e.kick&&e.t<.4;let p=a.mul(e.want,f),m=1-Math.exp(-n*16);e.v=a.lerp(e.v,p,m),e.v[0]+=o.wind.speed*40*n;let h=a.mad(e.p,e.v,n),g=b(h[0],h[2])+5;h[1]<g&&(h[1]=g);let _=r.solid.near(h,5);_&&_.d<4&&d>12&&(h=a.mad(h,_.n,4-_.d));let v=r.web.catch(e.p,h,1.7*e.size);if(v>=0){e.state=`web`,e.node=v,e.t=0,e.grip=r.web.glue*i.r(.6,1.2),e.next=0,r.web.kicks.push({i:v,a:60,w:60,life:.5}),this.count.caught++,r.tell(`caught`,r.web.at(v),{id:e.id}),r.signal(v,1.1,`prey`);return}e.p=h;let y=a.flat(e.v,[0,1,0],e.f);if(e.f=a.norm(a.lerp(e.f,y,.3)),e.n=a.norm([t(e.v[0]*8e-4,-.4,.4),1,t(e.v[2]*8e-4,-.4,.4)]),s&&Math.hypot(h[0],h[2])>480){e.gone=!0,this.count.meadow++,this.count.went++;return}if(!s&&d<(e.near?3:14)){if(!e.near){e.near=!0;return}e.near=!1,e.state=`sit`,e.perch=e.goal,e.p=[...e.goal.p],e.n=e.goal.n,e.flex=e.goal.flex,e.f=a.flat(e.f,e.n),e.t=0,e.wait=i.r(4,40)}else e.t>14&&(e.t=0,e.near=!1,e.goal=this.goal(e));!s&&(o.rain>.35||o.light<.06)&&e.t>3&&(e.goal??=this.goal(e));return}if(e.state===`web`){if(e.p=r.web.at(e.node),e.n=r.web.n,e.held)return;if(!r.web.held(e.node)){this.free(e);return}if((e.next-=n)<0){e.next=i.r(.18,e.t<12?.7:2.6);let n=i.r(.35,1)*t(1.1-e.t/90,.3,1);r.signal(e.node,n,`prey`),e.f=a.flat(a.turn(e.f,e.n,i.g()*.9),e.n),i.chance(.1)&&r.web.tear(e.node,.1*n,i),e.grip-=.008*n,(e.grip<0||i.chance(.004/Math.max(.1,e.grip)))&&this.free(e)}}}free(e){this.w.web.tear(e.node,.45,this.w.rng),e.state=`fly`,e.t=0,e.p=a.mad(e.p,this.w.web.n,7),e.goal=null,e.kick=1,this.count.freed++,this.w.tell(`escape`,e.p,{id:e.id})}goal(e,t){let n=this.w.rng;for(let r=0;r<8;r++){let r=n.pick(this.perches),i=a.dist(r.p,e.p);if(!(i<40||i>420||t&&a.dist(r.p,t)<120||this.flies.some(t=>t!==e&&t.perch===r&&t.state===`sit`)))return r}return n.pick(this.perches)}louse(e,t){let n=this.w,r=n.rng,i=n.weather.light<.12,o=a.dist(e.p,e.homeAt);if(e.t+=t,e.o=e.p,e.v=0,e.state===`rest`){i&&n.weather.rain<.5&&e.t>20&&r.chance(t*.05)&&(e.state=`roam`,e.t=0,n.tell(`louse`,e.p,{}));return}if(e.state===`nibble`){e.eaten+=2*t,e.t>e.wait&&(e.state=`roam`,e.t=0);return}if(!i&&e.state!==`home`&&(e.state=`home`),e.body=4.5*e.size,e.tip&&(e.tip=!1,e.down=5),(e.tick=(e.tick??0)-t)<0){e.tick=.2,e.aim=null,e.f=a.flat(a.turn(e.f,e.n,r.g()*.18),e.n,e.f),(e.state===`home`||o>190)&&Se(e,a.sub(e.homeAt,e.p),.4),((e.down=(e.down??0)-.2)>0&&e.on===`grass`||e.n[1]<.3&&r.chance(.3))&&Se(e,[0,-1,0],.6);let t=a.mad(e.p,e.f,12);n.water.depth(t[0],t[2])>.6&&(e.f=a.turn(e.f,e.n,.7)),e.state===`roam`&&e.on===`litter`&&r.chance(.05)&&(e.state=`nibble`,e.t=0,e.wait=r.r(8,40))}if(e.state===`home`&&o<14){e.state=`rest`,e.t=0;return}e.v=9*e.size,be(n.solid,e,e.v*t,2.4)||R(n.solid,e,e.p,14),e.d+=e.v*t}},Ne=class{constructor(e){this.w=e,this.id=`orb`,this.kind=`orb`,this.size=12.5,this.web=e.web,this.state=`hub`,this.t=0,this.node=0,this.path=[],this.p=[...e.web.c],this.n=e.web.n,this.f=a.mul(e.web.W,-1),this.v=0,this.d=0,this.belly=900,this.eggs=0,this.inbox=[],this.felt=[],this.nerve=0,this.rainT=0,this.prey=null,this.stats={webs:0,attacks:0,wrong:0,eaten:0,repairs:0,hides:0},this.lastBuilt=-1}get full(){return this.belly>3200}set(e){this.state=e,this.t=0}way(e){let{prev:t,D:n}=this.web.losses(e);if(n[this.node]>1e8)return null;let r=[],i=this.node;for(;i!==e&&i>=0&&r.length<200;)i=t[i],r.push(i);return r}walk(e,t){if(!this.path?.length)return!1;let n=this.path[0],r=a.mad(this.web.at(n),this.n,3.2),i=a.sub(r,this.p),o=a.len(i),s=Math.min(o,t*e);if(this.v=t,this.d+=s,o>.3){this.p=a.mad(this.p,i,s/o);let t=a.flat(i,this.web.n,this.f),n=1-Math.exp(-e*9);if(o>1){let e=a.dot(t,this.f)<-.98?a.turn(this.f,this.web.n,.1):this.f;this.f=a.flat(a.lerp(e,t,n),this.web.n,this.f)}}return o-s<.5&&(this.node=n,this.path.shift()),this.path.length>0}sit(e,t=this.node){this.v=0;let n=a.mad(this.web.at(t),this.n,3.2);this.p=a.lerp(this.p,n,1-Math.exp(-e*12))}face(e,t,n=5){this.f=a.flat(a.lerp(this.f,t,1-Math.exp(-e*n)),this.web.n,this.f)}step(e){let n=this.w,r=this.web,o=n.rng,s=n.weather,c=s.hour;this.t+=e,this.o=this.p,this.belly=Math.max(0,this.belly-e*.32),this.nerve=Math.max(0,this.nerve-e/40),this.rainT=Math.max(0,this.rainT-e*.25),this.loadWeb();let l=null,u=this.node===0&&!this.path?.length,d=this.state===`hide`;for(let e of this.inbox)if(n.t-e.t>z.orb.web.latency&&!e.done){if(e.done=!0,this.w.held===this)continue;if(this.state===`run`&&e.kind!==`wind`){let t=this.web.N,n=n=>e.D[r.id((this.jr+n+t)%t,Math.min(r.S-1,Math.max(4,this.edge)))]*(1+o.g()*.04),i=n(-1),a=n(0),s=n(1);Math.min(i,s)<a&&(this.jr=(this.jr+(i<s?-1:1)+t)%t,this.path=[r.id(this.jr,Math.max(4,this.edge))].filter(e=>r.held(e)));continue}if(!u&&!d)continue;let t=B(z.orb,r,e,o,u);if(!t)continue;t.t=n.t,t.node=e.node,this.felt.push(t),this.felt.length>6&&this.felt.shift(),t.seems===`rain`&&(this.rainT=Math.min(6,this.rainT+.35)),(!l||t.strength>l.strength)&&(l=t)}if(this.inbox=this.inbox.filter(e=>!e.done),this.w.held===this)return;let f=this.state===`hub`||this.state===`feed`;if(l&&f&&l.seems===`big`){if(this.nerve=Math.min(1.5,this.nerve+.5),this.nerve>1.05){this.set(`hide`),this.path=this.way(r.retreat),this.stats.hides++,n.tell(`hide`,this.p,{why:`a big disturbance`});return}if(this.state===`hub`){this.set(`shake`),n.tell(`shake`,this.p,{});return}}if(this.state===`hub`){if(this.sit(e,0),this.face(e,a.mul(r.W,-1),1.2),this.rainT>2.4||s.rain>.55&&this.rainT>1){this.set(`hide`),this.path=this.way(r.retreat),this.stats.hides++,n.tell(`hide`,this.p,{why:`rain`});return}if(l?.seems===`prey`&&l.strength>(this.full?.3:.08)){this.goal=l.angle,this.last=l,this.set(`turn`),n.tell(`signal`,this.p,{angle:l.angle,strength:l.strength});return}let t=n.dayTime()-this.lastBuilt;if(c>3.1&&c<5.6&&s.rain<.05&&t>.5){this.set(`eatweb`),this.stats.webs++,n.tell(`takedown`,this.p,{}),this.queue=null;return}if(this.t>25&&r.whole()<.985&&!this.full&&o.chance(e*.06)&&s.light>.05){let e=this.broken();if(e>=0){this.fix=e,this.set(`mend`),this.path=this.way(r.id(e,3)),this.edge=3,n.tell(`inspect`,this.p,{});return}}this.t>90&&o.chance(e*.02)&&(this.set(`groom`),n.tell(`groom`,this.p,{}));return}if(this.state===`groom`){this.sit(e,0),(this.t>9||l?.seems===`prey`)&&this.set(`hub`);return}if(this.state===`shake`){this.sit(e,0),this.t<1.6?r.kicks.push({i:0,a:26,w:38,life:.06}):this.set(`hub`);return}if(this.state===`turn`){this.sit(e,0);let t=a.add(a.mul(r.U,Math.cos(this.goal)),a.mul(r.W,Math.sin(this.goal)));if(this.face(e,t,11),l&&l.seems===`prey`&&(this.goal+=i(l.angle-this.goal)*.6),this.t>.35&&!this.plucked&&(this.plucked=!0,r.kicks.push({i:r.id(this.ray(this.goal),3),a:12,w:60,life:.1}),n.tell(`pluck`,this.p,{})),this.t>.75){this.plucked=!1;let e=this.ray(this.goal);this.path=[0,1,2,3,4].map(t=>r.id(e,t)).filter(e=>r.held(e)),this.edge=4,this.jr=e,this.set(`run`),this.stats.attacks++}return}if(this.state===`run`){let t=this.touchPrey(17);if(t){this.prey=t.id;let e=this.way(t.node);if(e&&e.length<14&&(this.path=e),a.dist(this.p,t.p)<7||!e?.length){t.held=!0,this.set(`wrap`),n.tell(`strike`,t.p,{id:t.id});return}}if(!this.walk(e,78)){this.edge=(this.edge??4)+1;let e=r.id(this.jr,this.edge);this.edge<r.S&&r.held(e)?this.path=[e]:(this.stats.wrong++,this.home(),n.tell(`nothing`,this.p,{}))}this.t>6&&this.home();return}let p=this.prey&&n.eco.flies.find(e=>e.id===this.prey);if(this.state===`wrap`){if(this.v=0,!p){this.home();return}let i=a.mad(r.at(p.node),r.n,2.5);this.p=a.lerp(this.p,a.mad(i,this.f,-5.5),1-Math.exp(-e*10)),p.wrapped=t(this.t/5.5),p.f=a.turn(p.f,r.U,e*7*(1-p.wrapped*.6)),this.t>7.5&&(r.tear(p.node,.5,o),p.state=`held`,this.set(`carry`),this.path=this.way(0)??[0],n.tell(`wrapped`,p.p,{id:p.id}));return}if(this.state===`carry`){p&&(p.p=a.mad(a.mad(this.p,this.f,-8.5),r.n,-1.5)),this.walk(e,34)||(this.node=0,this.set(`feed`),n.tell(`feed`,this.p,{}));return}if(this.state===`feed`){if(this.sit(e,0),this.face(e,a.mul(r.W,-1),1.5),!p){this.set(`hub`);return}p.p=a.mad(a.mad(this.p,this.f,6.4),r.n,-.8);let t=Math.min(p.mass-300,9*e);t>0&&!this.full?(p.mass-=t,this.belly+=t,this.stats.eatenUg=(this.stats.eatenUg??0)+t):(p.gone=!0,n.eco.count.died++,n.eco.fall([p.p[0],0,p.p[2]+6],p.mass,`what the spider dropped`),this.stats.eaten++,this.prey=null,this.set(`hub`));return}if(this.state===`back`){this.walk(e,48)||(this.node=0,this.set(`hub`));return}if(this.state===`hide`){if(this.path?.length){this.walk(e,62);return}if(this.node!==r.retreat){this.home();return}this.sit(e,r.retreat);let t=s.rain>.02?1e9:14+this.nerve*30;if(this.dry=s.rain>.02?0:(this.dry??0)+e,this.dry>t){this.dry=0,this.rainT=0;let e=this.way(0);e?(this.path=e,this.set(`back`)):(this.p=[...r.c],this.home()),n.tell(`return`,this.p,{})}return}if(this.state===`mend`){if(this.path?.length){this.walk(e,26);return}let t=this.edge+1,i=r.id(this.fix,this.edge),a=t<r.S?r.id(this.fix,t):r.base+this.fix,o=r.adj[i].find(e=>(r.a[e]===a||r.b[e]===a)&&r.k[e]===P.radius);if(o===void 0||t>r.S||this.t>60){this.home();return}r.on[o]||(r.on[o]=1,r.topology++,this.stats.repairs++,this.mended=!0),this.path=[a],this.edge=t,t>=r.S&&(this.mended&&n.tell(`repair`,this.p,{}),this.mended=!1,this.home());return}if(this.state===`eatweb`){let t=Math.min(r.N-1,Math.floor(this.t/42*r.N)),i=r.angles[t],o=a.add(r.c,a.add(a.mul(r.U,Math.cos(i)*r.reach[t]*.55),a.mul(r.W,Math.sin(i)*r.reach[t]*.55))),s=a.sub(a.mad(o,r.n,3.2),this.p);if(this.v=40,this.d+=this.v*e,this.p=a.mad(this.p,s,1-Math.exp(-e*2.2)),this.face(e,s,4),t!==this.lastJ){this.lastJ=t;for(let e=0;e<r.k.length;e++)r.on[e]&&[P.radius,P.hub,P.sticky,P.aux].includes(r.k[e])&&Math.floor((Math.min(r.a[e]||1e9,r.b[e]||1e9)-1)/r.S)<=t&&(r.on[e]=0);r.topology++,this.belly+=4}if(this.t>43){for(let e=0;e<r.k.length;e++)r.k[e]>=P.radius&&r.k[e]!==P.signal&&(r.on[e]=0);r.topology++,r.glue=0,this.set(`build`),this.queue=0,n.tell(`build`,r.c,{}),this.settle()}return}this.state===`build`&&this.build(e)}settle(){for(let e=0;e<this.web.base;e++)for(let t=0;t<3;t++)this.web.p[e*3+t]=this.web.q[e*3+t]=this.web.rest[e][t]}build(e){let n=this.web,r=this.w,i=44*e;for(this.v=40;i>0&&this.queue<n.k.length;){let r=this.queue;if(n.on[r]&&n.k[r]!==P.aux||n.k[r]===P.signal){this.queue++,this.along=0;continue}let o=n.at(n.a[r]),s=n.at(n.b[r]),c=a.dist(o,s);this.along??=0;let l=Math.min(i*(n.k[r]===P.radius?2.2:1),c-this.along);this.along+=l,i-=Math.max(.02,l/(n.k[r]===P.radius?2.2:1)),this.d+=l;let u=a.mad(a.lerp(o,s,t(this.along/(c||1))),n.n,3.2);this.p=a.lerp(this.p,u,Math.min(1,.25+l/6));let d=a.sub(s,o);this.face(e,n.k[r]===P.sticky?a.add(a.mul(a.norm(d),1),a.mul(a.norm(a.sub(u,n.c)),.35)):d,3),this.along>=c-.01&&(n.on[r]=1,n.topology++,n.k[r]===P.sticky&&this.takeAux(r),this.along=0,this.queue++)}if(this.stage=n.k[Math.min(this.queue,n.k.length-1)],this.queue>=n.k.length){for(let e=0;e<n.k.length;e++)n.k[e]===P.aux&&(n.on[e]=0);n.topology++,n.glue=1,n.age=0,this.lastBuilt=r.dayTime(),this.queue=null,r.tell(`built`,n.c,{}),this.node=n.nodeAt(this.p),this.home()}}takeAux(e){let t=this.web;for(let n of[t.a[e],t.b[e]])for(let e of t.adj[n])t.k[e]===P.aux&&t.on[e]&&(t.on[e]=0)}loadWeb(){let e=this.web;if(e.loads.length=0,this.state===`hide`&&!this.path?.length)return;let t=e.nodeAt(this.p,40);t>=0&&e.loads.push({i:t,f:[0,-900,0]})}home(){this.prey=null,this.path=this.way(0)??[],this.set(`back`)}ray(e){let t=0,n=9;return this.web.angles.forEach((r,a)=>{let o=Math.abs(i(r-e));o<n&&(n=o,t=a)}),t}touchPrey(e){let t=null,n=e;for(let e of this.w.eco.flies)if(e.state===`web`&&!e.held){let r=a.dist(e.p,this.p);r<n&&(n=r,t=e)}return t}broken(){let e=this.web;for(let t=0;t<e.N;t++)for(let n of[6,12,18,24])for(let r=n;r<n+6&&r<e.S-1;r++){let n=e.id(t,r),i=e.adj[n].find(t=>e.k[t]===P.radius&&(e.b[t]===n+1||e.a[t]===n+1));if(i!==void 0&&!e.on[i])return t}return-1}};f[2][0]-40;var Pe=class{constructor(e){this.w=e,this.id=`jumper`,this.kind=`jumper`,this.size=6,this.span=8,this.eye=1.7,this.state=`scan`,this.t=0,this.wait=1,this.f=[1,0,0],this.d=0,this.v=0,this.belly=500,this.seen=null,this.used={},this.stats={jumps:0,kills:0,looks:0,turns:0};let t=a.lerp(f[1],f[2],.45);this.homeAt=[t[0],t[1]-34,t[2]-20],R(e.solid,this,[t[0],t[1]+45,t[2]+8],12),this.tick=0,this.lines=[]}set(e,t=0){this.state=e,this.t=0,this.wait=t}hop(e,n){let r=a.sub(e,this.p),i=a.len(r),o=t(i/620,.055,.17);this.vel=[r[0]/o,r[1]/o+9810*o/2,r[2]/o],this.from=[...this.p],this.set(`air`),this.T=o,this.aim=e,this.stats.jumps++,this.lines.push({a:this.from,b:null,t:this.w.t}),this.lines.length>6&&this.lines.shift(),this.w.tell(`jump`,this.p,{L:i})}step(e){let n=this.w,r=n.rng,i=n.weather;if(this.t+=e,this.o=this.p,this.belly=Math.max(0,this.belly-e*.12),this.state===`air`){if(this.vel[1]-=9810*e*.5,this.p=a.mad(this.p,this.vel,e),this.vel[1]-=9810*e*.5,this.v=0,this.t>=this.T-1e-4){this.p=[...this.aim];let e=this.lines[this.lines.length-1];R(n.solid,this,this.aim,14)||R(n.solid,this,[this.aim[0],b(this.aim[0],this.aim[2])+2,this.aim[2]],14),e.b=[...this.p];let t=n.eco.flies.find(e=>e.id===this.prey);t&&!t.gone&&a.dist(t.p,this.p)<8?(t.state=`held`,t.held=!0,this.stats.kills++,this.set(`feed`),n.tell(`kill`,this.p,{id:t.id})):(this.prey=null,this.set(`scan`,n.held===this?.5:1.5))}return}if(n.held===this&&this.state!==`feed`)return;let o=i.temp>14.5&&i.light>.25&&i.rain<.06;if((this.tick-=e)<0&&o&&this.state!==`feed`){this.tick=.08;let e=null;for(let t of n.things){if(t.id===this.id)continue;let a=Ce(n.solid,z.jumper,this,t,i.light,r);if(!a)continue;let o=this.used[t.id]??0;a.strength*=Math.exp(-o)*(t.kind===`fly`?2.2:1),a.t=t,(!e||a.strength>e.strength)&&(e=a)}for(let e in this.used)this.used[e]*=.9992,this.used[e]<.02&&delete this.used[e];if(e&&e.strength>.012&&this.state!==`stalk`){let t=a.dot(a.flat(e.dir,this.n,this.f),this.f);if(this.used[e.t.id]=Math.min(4,(this.used[e.t.id]??0)+.05),e.t.kind===`fly`&&this.belly<1500&&e.dist<130&&t>.8&&e.t.sitting){this.prey=e.t.id,this.set(`stalk`),n.tell(`stalk`,this.p,{id:e.t.id});return}this.state!==`look`&&(this.set(`look`,r.r(1.2,3.4)),this.stats.looks++,t<.7&&this.stats.turns++,n.tell(`look`,this.p,{at:e.t.kind})),this.seen={...e,p:e.t.p}}let t=n.visitor;t&&this.state!==`back`&&a.dist(t.p,this.p)<16&&t.speed>14&&(this.set(`back`,.9),this.seen={p:t.p},n.tell(`retreat`,this.p,{}))}if(!o&&![`home`,`sleep`,`feed`,`stalk`].includes(this.state)&&this.set(`home`),this.state===`sleep`){this.v=0,o&&r.chance(e*.06)&&(this.set(`go`),this.goal=this.spot(),n.tell(`wake`,this.p,{}));return}if(this.state===`look`){if(this.v=0,this.seen){let n=Se(this,a.sub(this.seen.p,this.p),13*e);this.lift=t(a.dot(a.norm(a.sub(this.seen.p,this.p)),this.n),-.2,.8),Math.abs(n)<.05&&!this.stared&&(this.stared=!0)}this.t>this.wait&&(this.stared=!1,this.set(`scan`,r.r(.4,2)));return}if(this.lift=(this.lift??0)*.95,this.state===`back`){this.v=-22;let t=a.mul(a.flat(a.sub(this.seen.p,this.p),this.n,this.f),-1);Se(this,a.mul(t,-1),9*e),be(n.solid,this,22*e,1.8,t),this.d-=22*e,this.t>this.wait&&this.set(`look`,2);return}if(this.state===`stalk`){let t=n.eco.flies.find(e=>e.id===this.prey);if(!t||t.state!==`sit`||this.t>45){this.prey=null,this.set(`scan`,1);return}let r=a.sub(t.p,this.p),i=a.len(r);Se(this,r,8*e);let o=i<42;this.v=i<24?0:o?5:15,this.v&&(be(n.solid,this,this.v*e,1.8),this.d+=this.v*e),i<34&&this.t>.8&&n.solid.sees(a.mad(this.p,this.n,2.5),a.mad(t.p,t.n,2.5))&&(this.hop(t.p),this.prey=t.id);return}if(this.state===`feed`){this.v=0;let t=n.eco.flies.find(e=>e.id===this.prey);if(!t){this.set(`scan`,1);return}t.p=a.mad(a.mad(this.p,this.f,4.2),this.n,1.1),t.n=this.n;let r=Math.min(6*e,t.mass-350);r>0?(t.mass-=r,this.belly+=r):(t.gone=!0,n.eco.count.died++,n.eco.fall(this.p,t.mass,`what the jumping spider left`),this.prey=null,this.set(`scan`,2));return}if(this.state===`scan`){this.v=0,this.t>this.wait&&(r.chance(.45)?(this.turnBy=r.g()*1.1,this.f=a.flat(a.turn(this.f,this.n,t(this.turnBy,-.9,.9)),this.n),this.set(`scan`,r.r(.3,1.8)),this.stats.turns++):(this.goal??=this.spot(),this.set(`go`,r.r(.3,1.3))));return}if(this.state===`go`||this.state===`home`){let t=this.state===`home`?this.homeAt:this.goal??=this.spot(),i=a.dist(t,this.p);this.pulse=(this.pulse??0)-e;let o=this.pulse>0;if(this.pulse<-.5&&(this.pulse=r.r(.25,.8)),this.v=o?34:0,o){Se(this,a.sub(t,this.p),7*e);let r=this.p;be(n.solid,this,this.v*e,1.8)||R(n.solid,this,this.p,14),this.d+=a.dist(r,this.p)}i<13||this.t>24?this.state===`home`&&i<22?(this.set(`sleep`),n.tell(`shelter`,this.p,{})):this.state===`home`?(this.t=0,this.f=a.flat([r.g(),r.g(),r.g()],this.n),++this.tries>6&&(R(n.solid,this,this.homeAt,14),this.tries=0,n.stats.moved++),this.tries??=0):(this.goal=null,this.set(`scan`,r.r(1,5))):this.state===`go`&&this.t>this.wait+.6&&this.set(`scan`,r.r(.3,1.6))}}spot(){let e=this.w.rng,t=e.i(3),n=a.lerp(f[t],f[t+1],e.r(.1,.9)),r=e.r(-.9,1.1);return[n[0],n[1]+Math.cos(r)*40,n[2]+Math.sin(r)*40]}},Fe=1/30,Ie=(e,t=1)=>(n,r)=>{let i=Math.max(0,n[1])/100,a=i*Math.sqrt(i)*t*e.speed,o=Math.sin(r*1.7+n[0]*.011+n[2]*.008)*.6+Math.sin(r*4.3+n[0]*.031)*.22+.55;return[a*o*4.6,0,a*(o*.35+Math.sin(r*2.3+n[2]*.02)*.3)*4.6]},Le=class e{constructor(e=1,t=null){this.seed=e,this.rng=new o(e*2654435761),this.t=0,this.tick=0,this.place=t??D(1),this.solid=new re(this.place),this.web=new fe(this.place,1),this.weather=new he(e),this.water=new _e,this.scent=new ye,this.events=[],this.serial=0,this.totals={},this.stats={moved:0},this.things=[],this.visitor=null,this.held=null,this.hits=[],this.eco=new Me(this),this.food=this.eco,this.colony=new je(this),this.orb=new Ne(this),this.jumper=new Pe(this)}dayTime(){return this.weather.day+this.weather.hour/24}tell(e,t,n={}){this.totals[e]=(this.totals[e]??0)+1,this.events.push({id:++this.serial,type:e,p:[...t],t:this.t,day:this.weather.day,hour:this.weather.hour,...n}),this.events.length>240&&this.events.splice(0,60)}signal(e,t,n){let r=this.web.touch(e,t,n,this.t);return this.orb.inbox.length<40&&this.orb.inbox.push(r),r}smellFood(e,t,n){let r=null,i=t;for(let t of this.eco.aphids){if(t.drop<6)continue;let n=a.dist(t.p,e);n<i&&(i=n,r=t)}if(n.role!==`x`)for(let t of this.eco.falls){let n=a.dist(t.p,e)-3;n<i*1.5&&(i=n,r=t)}return r}step(e=Fe){this.t+=e,this.tick++;let n=this.weather.step(e,this.t);this.water.step(e,n,this.weather),this.scent.step(e,this.weather,this.tick);let r=this.web,i=this.weather,o=this.rng;if(r.age+=n/24,r.glue=t(r.glue-n/24*.8-i.rain*e*.004),i.wind.speed>.5&&o.chance(e*i.wind.speed*.8)&&this.signal(r.id(o.i(r.N),o.i(r.S)),.05+.12*i.wind.speed*o.f(),`wind`),i.rain>.01&&o.chance(e*i.rain*7)){let e=r.id(o.i(r.N),o.i(r.S));r.held(e)&&(this.signal(e,o.r(.2,.8),`rain`),o.chance(.05)&&r.tear(e,.12,o))}this.things.length=0;let s=this.visitor;s&&this.things.push({id:`visitor`,kind:`visitor`,p:s.p,speed:s.speed,size:s.size??5});for(let e of this.eco.flies)(e.state===`fly`||e.state===`sit`)&&this.things.push({id:e.id,kind:`fly`,p:a.mad(e.p,e.n,1.5),speed:e.state===`fly`?a.len(e.v):e.fidget>.8?3:11,size:4.5*e.size,sitting:e.state===`sit`});let c=this.jumper;this.things.push({id:`jumper`,kind:`jumper`,p:a.mad(c.p,c.n,2),speed:Math.abs(c.v??0)+(c.state===`air`?600:0),size:6,known:!0}),s?.touches>=0&&this.t-(this.lastTouch??-9)>.35&&(this.lastTouch=this.t,s.speed>2&&this.signal(s.touches,t(s.speed/40,.25,1.6),s.speed>26?`big`:`prey`)),this.eco.step(e,n),this.colony.step(e,n),this.orb.step(e),this.jumper.step(e),i.rain<.02&&this.wasRain?(this.wasRain=!1,this.colony.debris+=14,this.tell(`afterrain`,[d.x,b(d.x,d.z),d.z],{})):i.rain>.3&&!this.wasRain&&(this.wasRain=!0,this.tell(`rain`,[0,100,0],{}))}ledger(){let e=this.colony,t=e.ants.reduce((e,t)=>e+t.crop,0),n=e.ants.reduce((e,t)=>e+t.bit,0);return{sugar:{start:16e3,taken:this.eco.sugarTaken,held:e.sugar+t,gone:e.stats.burned+e.stats.grown+(e.stats.lostSugar??0)},protein:{start:5200,taken:this.eco.meatTaken,held:e.protein+n,gone:e.stats.grownP}}}save(){let e=new Set([`w`,`web`,`stem`,`perches`,`idle`,`things`]),t=(t,n)=>e.has(t)?void 0:n instanceof Float32Array?Array.from(n,e=>Math.round(e*1e4)/1e4):n,n=e=>JSON.parse(JSON.stringify(e,t));return{game:`microcosmos`,version:1,seed:this.seed,t:this.t,tick:this.tick,rng:this.rng.s,weather:n(this.weather),water:{w:n(this.water.w),fell:this.water.fell,sank:this.water.sank,left:this.water.left,start:this.water.start},scent:{age:this.scent.age,laid:this.scent.laid,m:[...this.scent.m].map(([e,t])=>[e,...t])},eco:n(this.eco),colony:n(this.colony),orb:n(this.orb),jumper:n(this.jumper),web:this.web.save(),events:n(this.events),totals:this.totals,serial:this.serial,stats:this.stats,wasRain:this.wasRain}}static load(t,n){if(!t||t.game!==`microcosmos`)throw Error(`not a MICROCOSMOS save`);if(t.version!==1)throw Error(`save of version `+t.version+`, this game reads 1`);for(let e of[`weather`,`water`,`scent`,`eco`,`colony`,`orb`,`jumper`,`web`])if(!t[e])throw Error(`the save is missing: `+e);if(!Array.isArray(t.colony.ants)||!Array.isArray(t.eco.flies)||t.water.w?.length!==9216||!Number.isFinite(t.t))throw Error(`the save is damaged`);let r=new e(t.seed,n);r.t=t.t,r.tick=t.tick,r.rng.s=t.rng,Object.assign(r.weather,t.weather),r.water.w.set(t.water.w);for(let e of[`fell`,`sank`,`left`,`start`])r.water[e]=t.water[e];return r.scent.age=t.scent.age,r.scent.laid=t.scent.laid,r.scent.m=new Map(t.scent.m.map(([e,...t])=>[e,t])),Object.assign(r.eco,t.eco),Object.assign(r.colony,t.colony),Object.assign(r.orb,t.orb),Object.assign(r.jumper,t.jumper),r.web.load(t.web),r.events=t.events,r.totals=t.totals,r.serial=t.serial,r.stats=t.stats,r.wasRain=t.wasRain,r.weather.sense(r.t),r}},Re=1e3,ze=1001,Be=1002,Ve=1003,He=1004,Ue=1005,We=1006,Ge=1007,Ke=1008,qe=1009,Je=1010,Ye=1011,Xe=1012,Ze=1013,Qe=1014,$e=1015,et=1016,tt=1017,nt=1018,rt=1020,it=35902,at=35899,ot=1021,st=1022,ct=1023,lt=1026,ut=1027,dt=1028,ft=1029,pt=1030,mt=1031,ht=1033,gt=33776,_t=33777,vt=33778,yt=33779,bt=35840,xt=35841,St=35842,Ct=35843,wt=36196,Tt=37492,Et=37496,Dt=37488,Ot=37489,kt=37490,At=37491,jt=37808,Mt=37809,Nt=37810,Pt=37811,Ft=37812,It=37813,Lt=37814,Rt=37815,zt=37816,Bt=37817,Vt=37818,Ht=37819,Ut=37820,Wt=37821,Gt=36492,Kt=36494,qt=36495,Jt=36283,Yt=36284,Xt=36285,Zt=36286,Qt=2300,$t=2301,en=2302,tn=2303,nn=2400,rn=2401,an=2402,on=3200,sn=`srgb`,cn=`srgb-linear`,ln=`linear`,un=`srgb`,dn=7680,fn=35044,pn=35048,mn=`300 es`,hn=2e3;function gn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _n(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yn(){let e=vn(`canvas`);return e.style.display=`block`,e}var bn={};function xn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Sn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Cn(...e){let t=e.join(` `);t in bn||(bn[t]=!0,H(...e))}function wn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Tn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),On=Math.PI/180,kn=180/Math.PI;function An(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[e&255]+Dn[e>>8&255]+Dn[e>>16&255]+Dn[e>>24&255]+`-`+Dn[t&255]+Dn[t>>8&255]+`-`+Dn[t>>16&15|64]+Dn[t>>24&255]+`-`+Dn[n&63|128]+Dn[n>>8&255]+`-`+Dn[n>>16&255]+Dn[n>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function jn(e,t,n){return Math.max(t,Math.min(n,e))}function Mn(e,t){return(e%t+t)%t}function Nn(e,t,n){return(1-n)*e+n*t}function Pn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Fn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var In=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rn.copy(this).projectOnVector(e),this.sub(Rn)}reflect(e){return this.sub(Rn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rn=new W,zn=new Ln,G=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Bn.makeScale(e,t)),this}rotate(e){return Cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Bn.makeRotation(-e)),this}translate(e,t){return Cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bn=new G,Vn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Un(){let e={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Gn(e.r),e.g=Gn(e.g),e.b=Gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Kn(e.r),e.g=Kn(e.g),e.b=Kn(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ln:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Cn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Cn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cn]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:Vn,fromXYZ:Hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:r,transfer:un,toXYZ:Vn,fromXYZ:Hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}var Wn=Un();function Gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Kn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var qn,Jn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qn===void 0&&(qn=vn(`canvas`)),qn.width=e.width,qn.height=e.height;let t=qn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=qn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Gn(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Gn(t[e]/255)*255):t[e]=Gn(t[e]);return{data:t,width:e.width,height:e.height}}else return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Yn=0,Xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yn++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Zn(r[t].image)):e.push(Zn(r[t]))}else e=Zn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Zn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Jn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Qn=0,$n=new W,er=class e extends En{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ze,i=ze,a=We,o=Ke,s=ct,c=qe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qn++}),this.uuid=An(),this.name=``,this.source=new Xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new In(0,0),this.repeat=new In(1,1),this.center=new In(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($n).x}get height(){return this.source.getSize($n).y}get depth(){return this.source.getSize($n).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){H(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Re:e.x-=Math.floor(e.x);break;case ze:e.x=e.x<0?0:1;break;case Be:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Re:e.y-=Math.floor(e.y);break;case ze:e.y=e.y<0?0:1;break;case Be:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this.w=jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this.w=jn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends En{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=new er({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ar=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=hn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=hn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new W,cr=new or,lr=new W(0,0,0),ur=new W(1,1,1),dr=new W,fr=new W,pr=new W,mr=new or,hr=new Ln,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-jn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(jn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-jn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(jn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},vr=0,yr=new W,br=new Ln,xr=new or,Sr=new W,Cr=new W,wr=new W,Tr=new Ln,Er=new W(1,0,0),Dr=new W(0,1,0),Or=new W(0,0,1),kr={type:`added`},Ar={type:`removed`},jr={type:`childadded`,child:null},Mr={type:`childremoved`,child:null},Nr=class e extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=An(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new gr,r=new Ln,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new G}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(Dr,e)}rotateZ(e){return this.rotateOnAxis(Or,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(Dr,e)}translateZ(e){return this.translateOnAxis(Or,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kr),jr.child=e,this.dispatchEvent(jr),jr.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ar),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kr),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Nr.DEFAULT_UP=new W(0,1,0),Nr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pr=class extends Nr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Fr={type:`move`},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Br(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Vr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Wn.workingColorSpace){if(e=Mn(e,1),t=jn(t,0,1),n=jn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Br(i,r,e+1/3),this.g=Br(i,r,e),this.b=Br(i,r,e-1/3)}return Wn.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Lr[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Wn.workingToColorSpace(Hr.copy(this),e),Math.round(jn(Hr.r*255,0,255))*65536+Math.round(jn(Hr.g*255,0,255))*256+Math.round(jn(Hr.b*255,0,255))}getHexString(e=sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wn.workingColorSpace){Wn.workingToColorSpace(Hr.copy(this),t);let n=Hr.r,r=Hr.g,i=Hr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Wn.workingColorSpace){return Wn.workingToColorSpace(Hr.copy(this),t),e.r=Hr.r,e.g=Hr.g,e.b=Hr.b,e}getStyle(e=sn){Wn.workingToColorSpace(Hr.copy(this),e);let t=Hr.r,n=Hr.g,r=Hr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(zr);let n=Nn(Rr.h,zr.h,t),r=Nn(Rr.s,zr.s,t),i=Nn(Rr.l,zr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hr=new Vr;Vr.NAMES=Lr;var Ur=class extends Nr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wr=new W,Gr=new W,Kr=new W,qr=new W,Jr=new W,Yr=new W,Xr=new W,Zr=new W,Qr=new W,$r=new W,ei=new tr,ti=new tr,ni=new tr,ri=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wr.subVectors(e,t),r.cross(Wr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wr.subVectors(r,t),Gr.subVectors(n,t),Kr.subVectors(e,t);let a=Wr.dot(Wr),o=Wr.dot(Gr),s=Wr.dot(Kr),c=Gr.dot(Gr),l=Gr.dot(Kr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qr)!==null&&qr.x>=0&&qr.y>=0&&qr.x+qr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qr.x),s.addScaledVector(a,qr.y),s.addScaledVector(o,qr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ei.setScalar(0),ti.setScalar(0),ni.setScalar(0),ei.fromBufferAttribute(e,t),ti.fromBufferAttribute(e,n),ni.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ei,i.x),a.addScaledVector(ti,i.y),a.addScaledVector(ni,i.z),a}static isFrontFacing(e,t,n,r){return Wr.subVectors(n,t),Gr.subVectors(e,t),Wr.cross(Gr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wr.subVectors(this.c,this.b),Gr.subVectors(this.a,this.b),Wr.cross(Gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Jr.subVectors(r,n),Yr.subVectors(i,n),Zr.subVectors(e,n);let s=Jr.dot(Zr),c=Yr.dot(Zr);if(s<=0&&c<=0)return t.copy(n);Qr.subVectors(e,r);let l=Jr.dot(Qr),u=Yr.dot(Qr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Jr,a);$r.subVectors(e,i);let f=Jr.dot($r),p=Yr.dot($r);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Jr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oi):oi.fromBufferAttribute(r,t),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),si.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),si.copy(e.boundingBox)),si.applyMatrix4(e.matrixWorld),this.union(si)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mi),hi.subVectors(this.max,mi),ci.subVectors(e.a,mi),li.subVectors(e.b,mi),ui.subVectors(e.c,mi),di.subVectors(li,ci),fi.subVectors(ui,li),pi.subVectors(ci,ui);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-pi.z,pi.y,di.z,0,-di.x,fi.z,0,-fi.x,pi.z,0,-pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-pi.y,pi.x,0];return!vi(t,ci,li,ui,hi)||(t=[1,0,0,0,1,0,0,0,1],!vi(t,ci,li,ui,hi))?!1:(gi.crossVectors(di,fi),t=[gi.x,gi.y,gi.z],vi(t,ci,li,ui,hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,si=new ii,ci=new W,li=new W,ui=new W,di=new W,fi=new W,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W;function vi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_i.fromArray(e,a);let o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),s=t.dot(_i),c=n.dot(_i),l=r.dot(_i);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yi=bi();function bi(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function xi(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=jn(e,-65504,65504),yi.floatView[0]=e;let t=yi.uint32View[0],n=t>>23&511;return yi.baseTable[n]+((t&8388607)>>yi.shiftTable[n])}function Si(e){let t=e>>10;return yi.uint32View[0]=yi.mantissaTable[yi.offsetTable[t]+(e&1023)]+yi.exponentTable[t],yi.floatView[0]}var Ci=class{static toHalfFloat(e){return xi(e)}static fromHalfFloat(e){return Si(e)}},wi=new W,Ti=new In,Ei=0,Di=class extends En{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ei++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fn,this.updateRanges=[],this.gpuType=$e,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix3(e),this.setXY(t,Ti.x,Ti.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),r=Fn(r,this.array),i=Fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Oi=class extends Di{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ki=class extends Di{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Di{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ai=new ii,ji=new W,Mi=new W,Ni=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ai.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);let t=ji.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ji,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(Mi)),this.expandByPoint(ji.copy(e.center).sub(Mi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=0,Fi=new or,Ii=new Nr,Li=new W,Ri=new ii,zi=new ii,Bi=new W,Vi=class e extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=An(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gn(e)?ki:Oi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Ii.lookAt(e),Ii.updateMatrix(),this.applyMatrix4(Ii.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ri.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zi.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(Ri.min,zi.min),Ri.expandByPoint(Bi),Bi.addVectors(Ri.max,zi.max),Ri.expandByPoint(Bi)):(Ri.expandByPoint(zi.min),Ri.expandByPoint(zi.max))}Ri.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Bi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Bi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Bi.fromBufferAttribute(a,t),o&&(Li.fromBufferAttribute(e,t),Bi.add(Li)),r=Math.max(r,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Di(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new In,f=new In,p=new In,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Di(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Di(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Hi=new W,Ui=new W,Wi=new G,Gi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hi.subVectors(n,t).cross(Ui.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wi.getNormalMatrix(e),r=this.coplanarPoint(Hi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ki=0,qi=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ki++}),this.uuid=An(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){H(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Vr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Gi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new In().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new In().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ji=new W,Yi=new W,Xi=new W,Zi=new W,Qi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yi.copy(e).add(t).multiplyScalar(.5),Xi.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Yi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Xi),o=Zi.dot(this.direction),s=-Zi.dot(Xi),c=Zi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yi).addScaledVector(Xi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),r=Ji.dot(Ji)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,P=E-te*D,ie=O-N*A,ae=k-te*A,oe=j-N*M,se=ee-te*M,ce=oe*ae-se*ie,F=re*se-P*oe,le=ie*P-ae*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=ne*(ce*D+F*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Vr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ea=new or,ta=new Qi,na=new Ni,ra=new W,ia=new W,aa=new W,oa=new W,sa=new W,ca=new W,la=new W,ua=new W,da=class extends Nr{constructor(e=new Vi,t=new $i){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ca.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sa.fromBufferAttribute(s,e),a?ca.addScaledVector(sa,r):ca.addScaledVector(sa.sub(t),r))}t.add(ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),ta.copy(e.ray).recast(e.near),!(na.containsPoint(ta.origin)===!1&&(ta.intersectSphere(na,ra)===null||ta.origin.distanceToSquared(ra)>(e.far-e.near)**2))&&(ea.copy(i).invert(),ta.copy(e.ray).applyMatrix4(ea),!(n.boundingBox!==null&&ta.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pa(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pa(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pa(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pa(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function fa(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ua.copy(s),ua.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ua);return l<n.near||l>n.far?null:{distance:l,point:ua.clone(),object:e}}function pa(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ia),e.getVertexPosition(c,aa),e.getVertexPosition(l,oa);let u=fa(e,t,n,r,ia,aa,oa,la);if(u){let e=new W;ri.getBarycoord(la,ia,aa,oa,e),i&&(u.uv=ri.getInterpolatedAttribute(i,s,c,l,e,new In)),a&&(u.uv1=ri.getInterpolatedAttribute(a,s,c,l,e,new In)),o&&(u.normal=ri.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ri.getNormal(ia,aa,oa,t.normal),u.face=t,u.barycoord=e}return u}var ma=class extends er{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ve,l=Ve,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ha=class extends Di{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ga=new Ni,_a=new In(.5,.5),va=new W,ya=class{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,i=new Gi,a=new Gi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ga)}intersectsSprite(e){return ga.center.set(0,0,0),ga.radius=.7071067811865476+_a.distanceTo(e.center),ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(ga)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(va.x=r.normal.x>0?e.max.x:e.min.x,va.y=r.normal.y>0?e.max.y:e.min.y,va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ba=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends er{constructor(e,t,n=Qe,r,i,a,o=Ve,s=Ve,c,l=lt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends xa{constructor(e,t=Qe,n=301,r,i,a=Ve,o=Ve,s,c=lt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wa=class e extends Vi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class e extends Vi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new In,s=new In,c=new In;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ea=class e extends Ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Da=class e extends Vi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Oa=class e extends Vi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ka(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ja(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(ja(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function Aa(e){let t={};for(let n=0;n<e.length;n++){let r=ka(e[n]);for(let e in r)t[e]=r[e]}return t}function ja(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ma(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wn.workingColorSpace}var Pa={clone:ka,merge:Aa},Fa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ia=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,La=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fa,this.fragmentShader=Ia,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ka(e.uniforms),this.uniformsGroups=Ma(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Vr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new In().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends La{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},za=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=on,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Va(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ha(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ua=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Wa=class extends Ua{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ga=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ka=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Ua{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1];i[p]=Ja(Xa(n,t,g,y,r),o,_,b,m)}return i}};function Ja(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ya(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Xa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ja(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ya(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Za=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ha(e.settings)&&(n.settings={inTangents:Va(e.settings.inTangents,Array),outTangents:Va(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qt:t=this.InterpolantFactoryMethodDiscrete;break;case $t:t=this.InterpolantFactoryMethodLinear;break;case en:t=this.InterpolantFactoryMethodSmooth;break;case tn:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qt;case this.InterpolantFactoryMethodLinear:return $t;case this.InterpolantFactoryMethodSmooth:return en;case this.InterpolantFactoryMethodBezier:return tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ha(this.settings)&&(Qa(this.settings.inTangents,e),Qa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_n(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===en,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ha(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Za.prototype.ValueTypeName=``,Za.prototype.TimeBufferType=Float32Array,Za.prototype.ValueBufferType=Float32Array,Za.prototype.DefaultInterpolation=$t;var $a=class extends Za{constructor(e,t,n){super(e,t,n)}};$a.prototype.ValueTypeName=`bool`,$a.prototype.ValueBufferType=Array,$a.prototype.DefaultInterpolation=Qt,$a.prototype.InterpolantFactoryMethodLinear=void 0,$a.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Za{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName=`color`;var to=class extends Za{constructor(e,t,n,r){super(e,t,n,r)}};to.prototype.ValueTypeName=`number`;var no=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},ro=class extends Za{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName=`quaternion`,ro.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Za{constructor(e,t,n){super(e,t,n)}};io.prototype.ValueTypeName=`string`,io.prototype.ValueBufferType=Array,io.prototype.DefaultInterpolation=Qt,io.prototype.InterpolantFactoryMethodLinear=void 0,io.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Za{constructor(e,t,n,r){super(e,t,n,r)}};ao.prototype.ValueTypeName=`vector`;var oo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(so(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!so(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function so(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var co=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lo=class{constructor(e){this.manager=e===void 0?co:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var uo=new WeakMap,fo=class extends lo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=oo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=uo.get(a);e===void 0&&(e=[],uo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vn(`img`);function s(){l(),t&&t(this);let n=uo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}uo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),oo.remove(`image:${e}`);let n=uo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}uo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oo.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},po=new W,mo=new Ln,ho=new W,go=class extends Nr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,ho),ho.x===1&&ho.y===1&&ho.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,ho.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(po,mo,ho),ho.x===1&&ho.y===1&&ho.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,ho.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_o=new W,vo=new In,yo=new In,bo=class extends go{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(On*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kn*2*Math.atan(Math.tan(On*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_o.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_o.x,_o.y).multiplyScalar(-e/_o.z),_o.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_o.x,_o.y).multiplyScalar(-e/_o.z)}getViewSize(e,t){return this.getViewBounds(e,vo,yo),t.subVectors(yo,vo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(On*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xo=class extends go{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},So=class extends Vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Co=-90,wo=1,To=class extends Nr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bo(Co,wo,e,t);r.layers=this.layers,this.add(r);let i=new bo(Co,wo,e,t);i.layers=this.layers,this.add(i);let a=new bo(Co,wo,e,t);a.layers=this.layers,this.add(a);let o=new bo(Co,wo,e,t);o.layers=this.layers,this.add(o);let s=new bo(Co,wo,e,t);s.layers=this.layers,this.add(s);let c=new bo(Co,wo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eo=class extends bo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Do=`\\[\\]\\.:\\/`,Oo=RegExp(`[\\[\\]\\.:\\/]`,`g`),ko=`[^\\[\\]\\.:\\/]`,Ao=`[^`+Do.replace(`\\.`,``)+`]`,jo=`((?:WC+[\\/:])*)`.replace(`WC`,ko),Mo=`(WCOD+)?`.replace(`WCOD`,Ao),No=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ko),Po=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ko),Fo=RegExp(`^`+jo+Mo+No+Po+`$`),Io=[`material`,`materials`,`bones`,`map`],Lo=class{constructor(e,t,n){let r=n||Ro.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ro=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Oo,``)}static parseTrackName(e){let t=Fo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Io.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;U(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ro.Composite=Lo,Ro.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ro.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ro.prototype.GetterByBindingType=[Ro.prototype._getValue_direct,Ro.prototype._getValue_array,Ro.prototype._getValue_arrayElement,Ro.prototype._getValue_toArray],Ro.prototype.SetterByBindingTypeAndVersioning=[[Ro.prototype._setValue_direct,Ro.prototype._setValue_direct_setNeedsUpdate,Ro.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_array,Ro.prototype._setValue_array_setNeedsUpdate,Ro.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_arrayElement,Ro.prototype._setValue_arrayElement_setNeedsUpdate,Ro.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ro.prototype._setValue_fromArray,Ro.prototype._setValue_fromArray_setNeedsUpdate,Ro.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function zo(e,t,n,r){let i=Bo(r);switch(n){case ot:return e*t;case dt:return e*t/i.components*i.byteLength;case ft:return e*t/i.components*i.byteLength;case pt:return e*t*2/i.components*i.byteLength;case mt:return e*t*2/i.components*i.byteLength;case st:return e*t*3/i.components*i.byteLength;case ct:return e*t*4/i.components*i.byteLength;case ht:return e*t*4/i.components*i.byteLength;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xt:case Ct:return Math.max(e,16)*Math.max(t,8)/4;case bt:case St:return Math.max(e,8)*Math.max(t,8)/2;case wt:case Tt:case Dt:case Ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Et:case kt:case At:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Nt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Pt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ft:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case It:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Lt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case zt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Bt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Vt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ht:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ut:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Wt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Gt:case Kt:case qt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Jt:case Yt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Xt:case Zt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Bo(e){switch(e){case qe:case Je:return{byteLength:1,components:1};case Xe:case Ye:case et:return{byteLength:2,components:1};case tt:case nt:return{byteLength:2,components:4};case Qe:case Ze:case $e:return{byteLength:4,components:1};case it:case at:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Vo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ho(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new Vr(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new In(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vr(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new Vr(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new Vr(16777215)},opacity:{value:1},center:{value:new In(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Uo={basic:{uniforms:Aa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Aa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Vr(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Aa([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Vr(0)},specular:{value:new Vr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Aa([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new Vr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Aa([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new Vr(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Aa([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Aa([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Aa([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Aa([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Aa([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Aa([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:Aa([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:Aa([J.lights,J.fog,{color:{value:new Vr(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Uo.physical={uniforms:Aa([Uo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new In(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new Vr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new In},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new Vr(0)},specularColor:{value:new Vr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new In},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Wo={r:0,b:0,g:0},Go=new or,Ko=new G;Ko.set(-1,0,0,0,1,0,0,0,1);function qo(e,t,n,r,i,a){let o=new Vr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new da(new wa(1,1,1),new La({name:`BackgroundCubeMaterial`,uniforms:ka(Uo.backgroundCube.uniforms),vertexShader:Uo.backgroundCube.vertexShader,fragmentShader:Uo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Go.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ko),l.material.toneMapped=Wn.getTransfer(i.colorSpace)!==un,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new da(new Da(2,2),new La({name:`BackgroundMaterial`,uniforms:ka(Uo.background.uniforms),vertexShader:Uo.background.vertexShader,fragmentShader:Uo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Wn.getTransfer(i.colorSpace)!==un,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Wo,Na(e)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Jo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Yo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Xo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Zo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Gi,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Qo=4,$o=6,es=20,ts=256,ns=new xo,rs=new Vr,is=null,as=0,os=0,ss=!1,cs=new W,ls=new W,us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cs}=i;is=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),os=this._renderer.getActiveMipmapLevel(),ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_s(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(is,as,os),this._renderer.xr.enabled=ss,e.scissorTest=!1,ps(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),is=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),os=this._renderer.getActiveMipmapLevel(),ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:et,format:ct,colorSpace:cn,depthBuffer:!1},r=fs(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fs(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ds(r)),this._blurMaterial=hs(r,e,t),this._ggxMaterial=ms(r,e,t)}return r}_compileMaterial(e){let t=new da(new Vi,e);this._renderer.compile(t,ns)}_sceneToCubeUV(e,t,n,r,i){let a=new bo(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(rs),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new da(new wa,new $i({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(rs),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;ps(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_s()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gs());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ps(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ns)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Qo?n-d+Qo:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,ps(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ns),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,ps(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ns)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];ps(t,3*l*(r>this._lodMax-Qo?r-this._lodMax+Qo:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ns)}};function ds(e){let t=[],n=[],r=e,i=e-Qo+1+$o;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?ls.set(1,r,n):e===1?ls.set(-n,1,-r):e===2?ls.set(-n,r,1):e===3?ls.set(-1,r,-n):e===4?ls.set(-n,-1,r):ls.set(n,r,-1),ls.toArray(l,(e*6+t)*3)}}let u=new Vi;u.setAttribute(`position`,new Di(c,3)),u.setAttribute(`outputDirection`,new Di(l,3)),n.push(new da(u,null)),r>Qo&&r--}return{lodMeshes:n,sizeLods:t}}function fs(e,t,n){let r=new rr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ps(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ms(e,t,n){return new La({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hs(e,t,n){return new La({name:`SphericalGaussianBlur`,defines:{SAMPLES:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gs(){return new La({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:vs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _s(){return new La({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ys=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wa(5,5,5),i=new La({name:`CubemapFromEquirect`,uniforms:ka(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new da(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=We),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function bs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new ys(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ss(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?ki:Oi)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Cs(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ws(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ts(e,t,n){let r=new WeakMap,i=new tr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ir(h,p,m,u);g.type=$e,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new In(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Es(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ds={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Os(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Vi;l.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let u=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new da(l,u),f=new xo(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new rr(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Wn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Ds[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var ks=new er,As=new xa(1,1),js=new ir,Ms=new ar,Ns=new ba,Ps=[],Fs=[],Is=new Float32Array(16),Ls=new Float32Array(9),Rs=new Float32Array(4);function zs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ps[i];if(a===void 0&&(a=new Float32Array(i),Ps[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Bs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Vs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Hs(e,t){let n=Fs[t];n===void 0&&(n=new Int32Array(t),Fs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bs(n,t))return;e.uniform2fv(this.addr,t),Vs(n,t)}}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Bs(n,t))return;e.uniform3fv(this.addr,t),Vs(n,t)}}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bs(n,t))return;e.uniform4fv(this.addr,t),Vs(n,t)}}function qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Vs(n,t)}else{if(Bs(n,r))return;Rs.set(r),e.uniformMatrix2fv(this.addr,!1,Rs),Vs(n,r)}}function Js(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Vs(n,t)}else{if(Bs(n,r))return;Ls.set(r),e.uniformMatrix3fv(this.addr,!1,Ls),Vs(n,r)}}function Ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Vs(n,t)}else{if(Bs(n,r))return;Is.set(r),e.uniformMatrix4fv(this.addr,!1,Is),Vs(n,r)}}function Xs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bs(n,t))return;e.uniform2iv(this.addr,t),Vs(n,t)}}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Bs(n,t))return;e.uniform3iv(this.addr,t),Vs(n,t)}}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bs(n,t))return;e.uniform4iv(this.addr,t),Vs(n,t)}}function ec(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bs(n,t))return;e.uniform2uiv(this.addr,t),Vs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Bs(n,t))return;e.uniform3uiv(this.addr,t),Vs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bs(n,t))return;e.uniform4uiv(this.addr,t),Vs(n,t)}}function ic(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(As.compareFunction=n.isReversedDepthBuffer()?518:515,a=As):a=ks,n.setTexture2D(t||a,i)}function ac(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ms,i)}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ns,i)}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||js,i)}function cc(e){switch(e){case 5126:return Us;case 35664:return Ws;case 35665:return Gs;case 35666:return Ks;case 35674:return qs;case 35675:return Js;case 35676:return Ys;case 5124:case 35670:return Xs;case 35667:case 35671:return Zs;case 35668:case 35672:return Qs;case 35669:case 35673:return $s;case 5125:return ec;case 36294:return tc;case 36295:return nc;case 36296:return rc;case 35678:case 36198:case 36298:case 36306:case 35682:return ic;case 35679:case 36299:case 36307:return ac;case 35680:case 36300:case 36308:case 36293:return oc;case 36289:case 36303:case 36311:case 36292:return sc}}function lc(e,t){e.uniform1fv(this.addr,t)}function uc(e,t){let n=zs(t,this.size,2);e.uniform2fv(this.addr,n)}function dc(e,t){let n=zs(t,this.size,3);e.uniform3fv(this.addr,n)}function fc(e,t){let n=zs(t,this.size,4);e.uniform4fv(this.addr,n)}function pc(e,t){let n=zs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mc(e,t){let n=zs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hc(e,t){let n=zs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gc(e,t){e.uniform1iv(this.addr,t)}function _c(e,t){e.uniform2iv(this.addr,t)}function vc(e,t){e.uniform3iv(this.addr,t)}function yc(e,t){e.uniform4iv(this.addr,t)}function bc(e,t){e.uniform1uiv(this.addr,t)}function xc(e,t){e.uniform2uiv(this.addr,t)}function Sc(e,t){e.uniform3uiv(this.addr,t)}function Cc(e,t){e.uniform4uiv(this.addr,t)}function wc(e,t,n){let r=this.cache,i=t.length,a=Hs(n,i);Bs(r,a)||(e.uniform1iv(this.addr,a),Vs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?As:ks;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tc(e,t,n){let r=this.cache,i=t.length,a=Hs(n,i);Bs(r,a)||(e.uniform1iv(this.addr,a),Vs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ms,a[e])}function Ec(e,t,n){let r=this.cache,i=t.length,a=Hs(n,i);Bs(r,a)||(e.uniform1iv(this.addr,a),Vs(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ns,a[e])}function Dc(e,t,n){let r=this.cache,i=t.length,a=Hs(n,i);Bs(r,a)||(e.uniform1iv(this.addr,a),Vs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||js,a[e])}function Oc(e){switch(e){case 5126:return lc;case 35664:return uc;case 35665:return dc;case 35666:return fc;case 35674:return pc;case 35675:return mc;case 35676:return hc;case 5124:case 35670:return gc;case 35667:case 35671:return _c;case 35668:case 35672:return vc;case 35669:case 35673:return yc;case 5125:return bc;case 36294:return xc;case 36295:return Sc;case 36296:return Cc;case 35678:case 36198:case 36298:case 36306:case 35682:return wc;case 35679:case 36299:case 36307:return Tc;case 35680:case 36300:case 36308:case 36293:return Ec;case 36289:case 36303:case 36311:case 36292:return Dc}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cc(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Oc(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Nc(e,t){e.seq.push(t),e.map[t.id]=t}function Pc(e,t,n){let r=e.name,i=r.length;for(Mc.lastIndex=0;;){let a=Mc.exec(r),o=Mc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nc(n,l===void 0?new kc(s,e,t):new Ac(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new jc(s),Nc(n,e)),n=e}}}var Fc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ic(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Lc=37297,Rc=0;function zc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bc=new G;function Vc(e){Wn._getMatrix(Bc,Wn.workingColorSpace,e);let t=`mat3( ${Bc.elements.map(e=>e.toFixed(4))} )`;switch(Wn.getTransfer(e)){case ln:return[t,`LinearTransferOETF`];case un:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zc(e.getShaderSource(t),r)}else return i}function Uc(e,t){let n=Vc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Wc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gc(e,t){let n=Wc[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kc=new W;function qc(){return Wn.getLuminanceCoefficients(Kc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kc.x.toFixed(4)}, ${Kc.y.toFixed(4)}, ${Kc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zc).join(`
`)}function Yc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zc(e){return e!==``}function Qc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var el=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(e){return e.replace(el,rl)}var nl=new Map;function rl(e,t){let n=q[t];if(n===void 0){let e=nl.get(t);if(e!==void 0)n=q[e],H(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return tl(n)}var il=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(e){return e.replace(il,ol)}function ol(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var cl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ll(e){return cl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ul={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function dl(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:ul[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var fl={302:`ENVMAP_MODE_REFRACTION`};function pl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ml={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ml[e.combine]||`ENVMAP_BLENDING_NONE`}function gl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function _l(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ll(n),l=dl(n),u=pl(n),d=hl(n),f=gl(n),p=Jc(n),m=Yc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Zc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Zc).join(`
`),_.length>0&&(_+=`
`)):(g=[sl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zc).join(`
`),_=[sl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:Gc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,Uc(`linearToOutputTexel`,n.outputColorSpace),qc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zc).join(`
`)),o=tl(o),o=Qc(o,n),o=$c(o,n),s=tl(s),s=Qc(s,n),s=$c(s,n),o=al(o),s=al(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ic(i,i.VERTEX_SHADER,y),S=Ic(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Hc(i,x,`vertex`),n=Hc(i,S,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Fc(i,h),T=Xc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Lc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var vl=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bl(e),t.set(e,n)),n}},bl=class{constructor(e){this.id=vl++,this.code=e,this.usedTimes=0}};function xl(e){return e===1030||e===37490||e===36285}function Sl(e,t,n,r,i,a){let o=new _r,s=new yl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Uo[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,I=i.transmission>0,ge=ue&&!!i.anisotropyMap,_e=de&&!!i.clearcoatMap,ve=de&&!!i.clearcoatNormalMap,ye=de&&!!i.clearcoatRoughnessMap,be=me&&!!i.iridescenceMap,L=me&&!!i.iridescenceThicknessMap,xe=he&&!!i.sheenColorMap,Se=he&&!!i.sheenRoughnessMap,R=!!i.specularMap,z=!!i.specularColorMap,Ce=!!i.specularIntensityMap,B=I&&!!i.transmissionMap,V=I&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:P,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&xl(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:be,iridescenceThicknessMap:L,sheen:he,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:R,specularColorMap:z,specularIntensityMap:Ce,transmission:I,transmissionMap:B,thicknessMap:V,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:P&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:ae&&m(i.bumpMap.channel),normalMapUv:oe&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:ce&&m(i.emissiveMap.channel),metalnessMapUv:F&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:L&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(i.sheenRoughnessMap.channel),specularMapUv:R&&m(i.specularMap.channel),specularColorMapUv:z&&m(i.specularColorMap.channel),specularIntensityMapUv:Ce&&m(i.specularIntensityMap.channel),transmissionMapUv:B&&m(i.transmissionMap.channel),thicknessMapUv:V&&m(i.thicknessMap.channel),alphaMapUv:Te&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(te||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Uo[t];n=Pa.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new _l(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Cl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function El(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wl),r.length>1&&r.sort(t||Tl),i.length>1&&i.sort(t||Tl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Dl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new El,e.set(t,[i])):n>=r.length?(i=new El,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ol(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Vr};break;case`SpotLight`:n={position:new W,direction:new W,color:new Vr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Vr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Vr,groundColor:new Vr};break;case`RectAreaLight`:n={color:new Vr,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=n,n}}}function kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new In};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new In};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new In,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Al=0;function jl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ml(e){let t=new Ol,n=kl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new or,o=new or;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(jl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Al++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nl(e){let t=new Ml(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Pl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nl(e),t.set(n,[a])):r>=i.length?(a=new Nl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Il=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ll=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Rl=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],zl=new or,Bl=new W,Vl=new W;function Hl(e,t,n){let r=new ya,i=new In,a=new In,o=new tr,s=new za,c=new Ba,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new In},radius:{value:4}},vertexShader:Fl,fragmentShader:Il}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Vi;m.setAttribute(`position`,new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new da(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rr(i.x,i.y,{format:pt,type:et,minFilter:We,magFilter:We,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xa(i.x,i.y,$e),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=lt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve}else l.isPointLight?(d.map=new ys(i.x),d.map.depthTexture=new Sa(i.x,Qe)):(d.map=new rr(i.x,i.y),d.map.depthTexture=new xa(i.x,i.y,Qe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=lt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=We,d.map.depthTexture.magFilter=We):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ve,d.map.depthTexture.magFilter=Ve);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Bl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Bl),Vl.copy(e.position),Vl.add(Ll[t]),e.up.copy(Rl[t]),e.lookAt(Vl),e.updateMatrixWorld(),n.makeTranslation(-Bl.x,-Bl.y,-Bl.z),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:pt,type:et}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ul(e,t){function n(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Vr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new tr().fromArray(P),oe=new tr().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function I(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function be(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function L(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function xe(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Se(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function R(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function B(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Pe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Vr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:I,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:L,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:R,compressedTexImage3D:z,texImage2D:De,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:Ce,texSubImage3D:B,compressedTexSubImage2D:V,compressedTexSubImage3D:we,scissor:je,viewport:Me,reset:Fe}}function Wl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new In,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):vn(`canvas`)}function g(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ln:Wn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function j(e){O=e}function ee(){let e=O;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function M(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){le(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){le(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){ue(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[Re]:e.REPEAT,[ze]:e.CLAMP_TO_EDGE,[Be]:e.MIRRORED_REPEAT},ie={[Ve]:e.NEAREST,[He]:e.NEAREST_MIPMAP_NEAREST,[Ue]:e.NEAREST_MIPMAP_LINEAR,[We]:e.LINEAR,[Ge]:e.LINEAR_MIPMAP_NEAREST,[Ke]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=M(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Wn.getPrimaries(Wn.workingColorSpace),r=o.colorSpace===``?null:Wn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===ut,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture)if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&F(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023)if(r!==null)if(C){if(T)if(o.layerUpdates.size>0){let t=zo(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0);else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}else if(o.isDataArrayTexture)if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T)if(o.layerUpdates.size>0){let i=zo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w)if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=R(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=R(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Wn.getPrimaries(Wn.workingColorSpace),r=o.colorSpace===``?null:Wn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);oe(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=R(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else N(i.depthTexture,0);let u=l.__webglTexture,d=be(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)}function I(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&me(t)}function ge(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let _e=[],ve=[];function ye(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,ve.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(_e.push(l),ve.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function be(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=N,this.setTexture2DArray=te,this.setTexture3D=ne,this.setTextureCube=re,this.rebindTextures=he,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Gl(e,t){function n(n,r=``){let i,a=Wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Kl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ql=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new La({vertexShader:Kl,fragmentShader:ql,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new da(new Da(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends En{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Jl,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new In,C=null,w=null,T=new bo;T.viewport=new tr;let E=new bo;E.viewport=new tr;let D=[T,E],O=new Eo,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ir,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ir,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ir,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ut:lt,a=_.stencil?rt:Qe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rr(d.textureWidth,d.textureHeight,{format:ct,type:qe,depthTexture:new xa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rr(f.framebufferWidth,f.framebufferHeight,{format:ct,type:qe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new W,te=new W;function ne(e,t,n){N.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;re(O,i);for(let e=0;e<a.length;e++)re(a[e],i);a.length===2?ne(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=kn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new bo,o.layers.enable(n),o.viewport=new tr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ca,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new Vo;oe.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Xl=new or,Zl=new G;Zl.set(-1,0,0,0,1,0,0,0,1);function Ql(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Xl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Zl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function $l(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return U(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var eu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tu=null;function nu(){return tu===null&&(tu=new ma(eu,16,16,pt,et),tu.name=`DFG_LUT`,tu.minFilter=We,tu.magFilter=We,tu.wrapS=ze,tu.wrapT=ze,tu.generateMipmaps=!1,tu.needsUpdate=!0),tu}var ru=class{constructor(e={}){let{canvas:t=yn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ht,mt,ft]),g=new Set([qe,Qe,Xe,rt,tt,nt]),_=new Uint32Array(4),v=new Int32Array(4),y=new W,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=sn;let j=0,ee=0,M=null,N=-1,te=null,ne=new tr,re=new tr,P=null,ie=new Vr(0),ae=0,oe=t.width,se=t.height,ce=1,F=null,le=null,ue=new tr(0,0,oe,se),de=new tr(0,0,oe,se),fe=!1,pe=new ya,me=!1,he=!1,I=new or,ge=new W,_e=new tr,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?ce:1}let L=n;function xe(e,n){return t.getContext(e,n)}let Se,R,z,Ce,B,V,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,Ue,!1),t.addEventListener(`webglcontextrestored`,We,!1),t.addEventListener(`webglcontextcreationerror`,Ge,!1),L===null){let t=`webgl2`;if(L=xe(t,e),L===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ve()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),U(`WebGLRenderer: `+e.message),e}function Ve(){Se=new xs(L),Se.init(),Re=new Gl(L,Se),R=new Xo(L,Se,e,Re),z=new Ul(L,Se),R.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Ce=new ws(L),B=new Cl,V=new Wl(L,Se,z,B,R,Re,Ce),we=new bs(T),Te=new Ho(L),ze=new Jo(L,Te),Ee=new Ss(L,Te,Ce,ze),De=new Es(L,Ee,Te,ze,Ce),Fe=new Ts(L,R,V),Me=new Zo(B),Oe=new Sl(T,we,Se,R,ze,Me),ke=new Ql(T,B),Ae=new Dl,je=new Pl(Se),Pe=new qo(T,we,z,De,p,s),Ne=new Hl(T,De,R),Be=new $l(L,Ce,R,z),Ie=new Yo(L,Se,Ce),Le=new Cs(L,Se,Ce),Ce.programs=Oe.programs,T.capabilities=R,T.extensions=Se,T.properties=B,T.renderLists=Ae,T.shadowMap=Ne,T.state=z,T.info=Ce}m!==1009&&(w=new Os(m,t.width,t.height,o,r,i));let He=new Yl(T,L);this.xr=He,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){if(He.isPresenting){H(`WebGLRenderer: Can't change size while VR device is presenting.`);return}oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.viewport(ne.copy(ue).multiplyScalar(ce).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),z.scissor(re.copy(de).multiplyScalar(ce).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){z.setScissorTest(fe=e)},this.setOpaqueSort=function(e){F=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),Pe.dispose(),Ae.dispose(),je.dispose(),B.dispose(),we.dispose(),De.dispose(),ze.dispose(),Be.dispose(),Oe.dispose(),He.dispose(),He.removeEventListener(`sessionstart`,ot),He.removeEventListener(`sessionend`,st),ct.stop()};function Ue(e){e.preventDefault(),xn(`WebGLRenderer: Context Lost.`),E=!0}function We(){xn(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=Ne.enabled,n=Ne.autoUpdate,r=Ne.needsUpdate,i=Ne.type;Ve(),Ce.autoReset=e,Ne.enabled=t,Ne.autoUpdate=n,Ne.needsUpdate=r,Ne.type=i}function Ge(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Ze(e),B.remove(e)}function Ze(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=xt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ze.setup(i,r,s,n,c);let h,g=Ie;if(c!==null&&(h=Te.get(c),g=Le,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh)if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function $e(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&Me.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_t(e,t,r),e.side=0,e.needsUpdate=!0,_t(e,t,r),e.side=2):_t(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=je.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,me=Me.init(this.clippingPlanes,he),me===!0&&Me.setGlobalState(this.clippingPlanes,t),D!==null&&Ne.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i)if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];$e(o,n,t,e),r.add(o)}else $e(i,n,t,e),r.add(i)}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let it=null;function at(e){it&&it(e)}function ot(){ct.stop()}function st(){ct.start()}let ct=new Vo;ct.setAnimationLoop(at),typeof self<`u`&&ct.setContext(self),this.setAnimationLoop=function(e){it=e,He.setAnimationLoop(e),e===null?ct.stop():ct.start()},He.addEventListener(`sessionstart`,ot),He.addEventListener(`sessionend`,st),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=He.enabled===!0&&He.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(t),t=He.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=je.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),I.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),pe.setFromProjectionMatrix(I,hn,t.reversedDepth),he=this.localClippingEnabled,me=Me.init(this.clippingPlanes,he),b=Ae.get(e,S.length),b.init(),S.push(b),He.enabled===!0&&He.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&lt(e,t,-1/0,T.sortObjects)}lt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(F,le),ye=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,ye&&Pe.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),me===!0&&Me.beginShadows();let i=x.state.shadowsArray;if(Ne.render(i,e,t),me===!0&&Me.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];dt(n,r,e,a)}ye&&Pe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ut(b,e,n,n.viewport)}}else r.length>0&&dt(n,r,e,t),ye&&Pe.render(e),ut(b,e,t)}M!==null&&ee===0&&(V.updateMultisampleRenderTarget(M),V.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ze.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),me===!0&&Me.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function lt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(pe)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(I);let i=De.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(pe))){let i=De.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(I)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)lt(i[e],t,n,r)}function ut(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&Me.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ne.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?et:qe,minFilter:Ke,samples:Math.max(4,R.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),ye&&Pe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&Me.setGlobalState(T.clippingPlanes,r),pt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gt(o,t,n,s,l,c)}}function gt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _t(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yt(e,s),d}else s.uniforms=Oe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Oe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Me.uniform),yt(e,s),r.needsLights=Ct(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function vt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function xt(e,t,n,r,i){t.isScene!==!0&&(t=ve),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=x.state.lights;if(me===!0&&(he===!0||e!==te)){let t=e===te&&r.id===N;Me.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Me.numPlanes||v.numIntersection!==Me.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=_t(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==N&&(N=r.id,w=!0),v.needsLights){let e=bt(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||te!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,ge.setFromMatrixPosition(e.matrixWorld)),R.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,V),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,V));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Fe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=nu()),w){if(O.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&St(k,E),a&&r.fog===!0&&ke.refreshFogUniforms(k,a),ke.refreshMaterialUniforms(k,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}Fc.upload(L,vt(v),k,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fc.upload(L,vt(v),k,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Be.update(n,S),Be.bind(n,S)}}return S}function St(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ct(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest,z.viewport(ne),z.scissor(re),z.setScissorTest(P),N=-1;return}else if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest}else ne.copy(ue).multiplyScalar(ce).floor(),re.copy(de).multiplyScalar(ce).floor(),P=fe;if(n!==0&&(r=O),z.bindFramebuffer(L.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ne),z.scissor(re),z.setScissorTest(P),i){let r=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}N=-1};function wt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=R.textureFormatReadable(e.format),t.__typeReadable=R.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=wt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Re.convert(c),Re.convert(l),a)}finally{let e=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=wt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Re.convert(l),Re.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wn(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Re.convert(t.format),_=Re.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=L.TEXTURE_2D),z.activeTexture(L.TEXTURE0),z.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(L.UNPACK_ROW_LENGTH),b=z.getParameter(L.UNPACK_IMAGE_HEIGHT),x=z.getParameter(L.UNPACK_SKIP_PIXELS),S=z.getParameter(L.UNPACK_SKIP_ROWS),C=z.getParameter(L.UNPACK_SKIP_IMAGES);z.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(L.UNPACK_SKIP_PIXELS,l),z.pixelStorei(L.UNPACK_SKIP_ROWS,u),z.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(L.READ_FRAMEBUFFER,k),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(L.UNPACK_ROW_LENGTH,y),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(L.UNPACK_SKIP_PIXELS,x),z.pixelStorei(L.UNPACK_SKIP_ROWS,S),z.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,z.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wn._getUnpackColorSpace()}},iu=(e=0,t=0,n=0)=>new W(e,t,n),Y={uSun:{value:iu(0,1,0)},uSunCol:{value:iu(3,2.8,2.4)},uSky:{value:iu(.5,.6,.8)},uMeadow:{value:iu(.2,.25,.08)},uGround:{value:iu(.1,.07,.04)},uHaze:{value:iu(.5,.6,.5)},uTime:{value:0},uWind:{value:0},uCam:{value:iu()},uWet:{value:0},uDew:{value:0},uLamp:{value:0},uLampPos:{value:iu()},uUnder:{value:0},uPx:{value:.001},uShA:{value:null},uShB:{value:null},uMatA:{value:new or},uMatB:{value:new or},uShade:{value:1}},au=`
vec3 sway(vec3 p, float flex){ float y = max(0., p.y) / 100., k = y * sqrt(y) * flex * uWind, t = uTime;
  float a = sin(t * 1.7 + p.x * .011 + p.z * .008) * .6 + sin(t * 4.3 + p.x * .031) * .22 + .55; return vec3(k * a * 4.6, 0., k * (a * .35 + sin(t * 2.3 + p.z * .02) * .3) * 4.6); }`,ou=`precision highp float; precision highp int; precision highp sampler2DShadow;
uniform vec3 uSun, uSunCol, uSky, uMeadow, uGround, uHaze, uCam, uLampPos; uniform float uTime, uWind, uWet, uDew, uLamp, uUnder, uPx, uShade;`,su=`
uniform sampler2DShadow uShA, uShB; uniform mat4 uMatA, uMatB;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float sunlight(vec3 P, vec3 N){
  if (uShade < .5) return 1.;
  vec3 a = (uMatA * vec4(P + N * .9, 1.)).xyz * .5 + .5, b = (uMatB * vec4(P + N * .12, 1.)).xyz * .5 + .5; float s = 1.;
  if (all(greaterThan(a, vec3(0.))) && all(lessThan(a, vec3(1.)))) { const float e = 1. / 2048.; s = .25 * (texture(uShA, a + vec3(-e, -e * .4, -.0006)) + texture(uShA, a + vec3(e * .4, -e, -.0006)) + texture(uShA, a + vec3(e, e * .4, -.0006)) + texture(uShA, a + vec3(-e * .4, e, -.0006))); }
  if (all(greaterThan(b, vec3(0.))) && all(lessThan(b, vec3(1.)))) { const float e = 1. / 1024.; s = min(s, .5 * (texture(uShB, b + vec3(-e, e * .3, -.0008)) + texture(uShB, b + vec3(e, -e * .3, -.0008)))); }
  return s; }
vec3 around(vec3 d){ float y = d.y; vec3 s = uSky * (1.15 + .5 * smoothstep(.1, 1., y)), m = uMeadow * (1. + .35 * sin(d.x * 9. + d.z * 5.) * sin(d.z * 11.)); return mix(mix(uGround, m, smoothstep(-.35, .02, y)), s, smoothstep(.12, .62, y)); }
struct Skin { vec3 c; float gloss, spec, trans, ao, fuzz; };
vec3 shade(Skin s, vec3 N, vec3 P){
  vec3 V = normalize(uCam - P), H = normalize(V + uSun); float nv = max(dot(N, V), .02), nl = dot(N, uSun), sh = uUnder > .5 ? 0. : sunlight(P, N), w = s.fuzz * .35;
  vec3 amb = mix(uGround, mix(uMeadow, uSky, smoothstep(-.1, .9, N.y)), smoothstep(-.9, .35, N.y)) * s.ao * (uUnder > .5 ? .035 : 1.18);
  vec3 col = s.c * (amb + uSunCol * sh * max(0., (nl + w) / (1. + w)));
  col += s.c * s.c * 1.9 * s.trans * uSunCol * sh * max(0., -nl * .9 + .1) + s.c * s.trans * uSky * .22 * s.ao * (uUnder > .5 ? 0. : 1.);
  float e = exp2(1. + s.gloss * 9.), f = s.spec + (1. - s.spec) * pow(1. - nv, 5.) * s.gloss * .8; col += uSunCol * sh * max(0., nl) * f * pow(max(0., dot(N, H)), e) * (e + 2.) * .06;
  if (uUnder < .5) col += around(reflect(-V, N)) * f * s.ao * mix(.35, 1., s.gloss);
  col += s.c * s.fuzz * pow(1. - nv, 2.5) * (amb + uSunCol * sh * .5) * 1.4;
  if (uLamp > 0.) { vec3 l = uLampPos - P; float d2 = dot(l, l), d = sqrt(d2); l /= d; col += vec3(1., .82, .58) * uLamp * 1.25 / (1. + d2 * .005) * (s.c * max(0., dot(N, l) * .75 + .25) * s.ao + f * pow(max(0., dot(N, normalize(l + V))), e) * 1.6 + s.spec * pow(1. - nv, 3.) * 1.3 * vec3(.8, .9, 1.) * s.ao); }
  return col; }
vec3 airy(vec3 d){ float s = max(0., dot(d, uSun)); return uHaze + uSunCol * vec3(.95, 1., .55) * (pow(s, 3.) * .05 + pow(s, 16.) * .10) * smoothstep(-.05, .45, uSun.y + .15); }
vec3 haze(vec3 c, vec3 P){ vec3 v = P - uCam; float d = length(v); return uUnder > .5 ? c * exp(-d * .003) : mix(c, airy(v / d), 1. - exp(-pow(d / 1150., 1.5))); }
`;function cu(e,{vert:t,frag:n,defines:r={},uniforms:i={},side:a=2,cut:o=``,transparent:s=!1,depthWrite:c=!0,blending:l=1,shadow:u=`a`}){let d=`void main(){ vec4 w = place(); gl_Position = projectionMatrix * viewMatrix * w; }`,f={...Y,...i},p=new La({glslVersion:mn,uniforms:f,defines:r,side:a,transparent:s,depthWrite:c,blending:l,vertexShader:ou+au+t+d,fragmentShader:ou+su+`out vec4 O;
`+n}),m=new da(e,p);return m.frustumCulled=!1,m.matrixAutoUpdate=!1,u?m.userData={shadow:u,lit:p,depth:new La({glslVersion:mn,uniforms:f,defines:{...r,DEPTH:1},side:2,vertexShader:ou+au+t+d,fragmentShader:`precision highp float; out vec4 O;`+(o||`void main(){ O = vec4(1.); }`),colorWrite:!1})}:m.userData={},m}var lu=class{constructor(e,t=2048){let n=e=>{let t=new rr(e,e,{depthBuffer:!0});return t.depthTexture=new xa(e,e,Qe),t.depthTexture.compareFunction=515,t.depthTexture.minFilter=t.depthTexture.magFilter=We,t};this.r=e,this.a=n(t),this.b=n(1024),this.ca=new xo(-640,640,640,-640,1,2600),this.cb=new xo(-1,1,1,-1,1,900),Y.uShA.value=this.a.depthTexture,Y.uShB.value=this.b.depthTexture,this.next=0}aim(e,t,n){e.position.copy(t).addScaledVector(Y.uSun.value,n),e.up.set(0,0,1),e.lookAt(t),e.updateMatrixWorld(),e.updateProjectionMatrix()}draw(e,t,n,r){let i=[],a=[];e.traverse(e=>{!e.isMesh&&!e.isPoints||(e.visible&&e.userData.shadow===n?(i.push(e),e.material=e.userData.depth):e.visible&&=(a.push(e),!1))});let o=this.r,s=o.getRenderTarget();o.setRenderTarget(r),o.setClearColor(0,1),o.clear(),o.render(e,t),o.setRenderTarget(s);for(let e of i)e.material=e.userData.lit;for(let e of a)e.visible=!0}update(e,t,n,r){if(r>=this.next){this.next=r+2.2;let t=Y.uWind.value,n=Y.uTime.value;this.aim(this.ca,iu(0,60,0),1200),Y.uMatA.value.multiplyMatrices(this.ca.projectionMatrix,this.ca.matrixWorldInverse),this.draw(e,this.ca,`a`,this.a),Y.uWind.value=t,Y.uTime.value=n}let i=this.cb;i.left=i.bottom=-n,i.right=i.top=n,this.aim(i,t,420),Y.uMatB.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.draw(e,i,`b`,this.b)}},{cos:X,sin:Z,PI:uu,abs:du,max:fu,min:pu,sqrt:mu,floor:hu}=Math,gu=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),_u=async(e,t)=>{let n=new er(await new fo().loadAsync(`./art/`+e+`.webp`));return n.wrapS=n.wrapT=Re,n.colorSpace=t?sn:``,n.anisotropy=4,n.needsUpdate=!0,n.flipY=!1,n};async function vu(e=()=>{}){let t=[`soil`,`moss`,`bark`,`rock`,`strips`,`leaves`].flatMap(e=>e===`strips`?[e]:[e,e+`_n`]),n={},r=0;await Promise.all(t.map(async i=>{n[i]=await _u(i,!i.endsWith(`_n`)),e(++r/t.length)})),n.index=await(await fetch(`./art/art.json`)).json();for(let e of[`strips`])n[e].wrapS=ze;return n}var yu=800,bu=`uniform sampler2D uHeight; float ground(vec2 p){ vec2 g = clamp(p / 1.25 + 400., vec2(0.), vec2(799.)); ivec2 i = ivec2(g); vec2 f = g - vec2(i); return mix(mix(texelFetch(uHeight, i, 0).r, texelFetch(uHeight, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(uHeight, i + ivec2(0, 1), 0).r, texelFetch(uHeight, i + ivec2(1, 1), 0).r, f.x), f.y); }`,xu=class{constructor(e,t,n,r){this.scene=e,this.place=t,this.art=n,this.q=r,this.group=new Pr,e.add(this.group),this.scatters=[],this.sky(),this.ground(),this.flora(),this.leaves(),this.rocks(),this.nest(),this.water(),this.small(),this.meadow()}put(e,t=0){return e.material.defines.FINE=this.q.detail<1?0:1,e.renderOrder=t,this.group.add(e),e}sky(){this.uSky={uNight:{value:0},uCloud:{value:0}};let e=cu(new Oa(2600,40,24),{side:1,shadow:null,uniforms:this.uSky,depthWrite:!1,vert:`out vec3 vD; vec4 place(){ vD = normalize(position); return vec4(position + uCam, 1.); }`,frag:`in vec3 vD; uniform float uNight, uCloud;
      float blot(vec2 p, float s, float soft){ vec2 g = p * s, i = floor(g), f = fract(g); float o = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = vec2(x, y), r = vec2(hash(i + c), hash(i + c + 7.7)); float d = length(c + r - f); o += smoothstep(.62, .62 - soft, d) * (hash(i + c + 3.1)); } return o; }
      void main(){ vec3 d = normalize(vD); float a = atan(d.z, d.x), y = d.y; vec2 p = vec2(a * 3.1831, y * 3.2);
        float cl = vnoise(d.xz / (abs(y) + .35) * 2.3 + uTime * .004) * .6 + vnoise(d.xz / (abs(y) + .35) * 5.1 + 3.) * .3; cl = smoothstep(.62 - uCloud * .62, 1.05 - uCloud * .5, cl + uCloud * .25);
        vec3 zen = uSky * vec3(.62, .82, 1.25), hor = uSky * vec3(1.5, 1.42, 1.25), s = mix(hor, zen, smoothstep(.05, .75, y)); s = mix(s, uSky * 1.7 + uSunCol * .05, cl * .8); float sd = max(0., dot(d, uSun)); s += uSunCol * (pow(sd, 900.) * 6. + pow(sd, 24.) * .10 + pow(sd, 5.) * .05) * (1. - .85 * uCloud); s += vec3(.55, .62, .8) * uNight * step(.9975, hash(floor(vec2(a * 90., y * 130.)))) * (1. - uCloud) * smoothstep(.2, .5, y) * .22;
        float t = .19 + .10 * sin(a * 2.) + .07 * sin(a * 5. + 1.) + .05 * vnoise(vec2(a * 9., 2.)); vec3 g = uMeadow; vec3 far = mix(g * vec3(.62, .78, .55), airy(d), .45); float leafy = blot(p + vec2(.3, 0.), 5., .5); far *= .65 + .55 * leafy; far += uSunCol * vec3(.05, .055, .018) * pow(leafy, 2.) * .7;
        vec3 c = mix(far, s, smoothstep(t - .05, t + .06, y + .05 * leafy)); float st = vnoise(vec2(a * 34. + y * 3., y * 2.2)) * .6 + vnoise(vec2(a * 80. - y * 6., y * 3. + 9.)) * .4, top = .10 + .06 * vnoise(vec2(a * 21., 1.)); vec3 near = airy(d) * mix(vec3(.66, .72, .62), vec3(1.28, 1.24, 1.05), st); c = mix(near, c, smoothstep(top - .06, top + .05, y));
        O = vec4(c, 1.); }`});e.onBeforeRender=()=>{},e.material.vertexShader=e.material.vertexShader.replace(`viewMatrix * w; }`,`viewMatrix * w; gl_Position = gl_Position.xyww; }`),e.material.depthFunc=3,this.put(e,5)}ground(){let e=new Float32Array(801**2);for(let t=0;t<=yu;t++)for(let n=0;n<=yu;n++)e[t*801+n]=b((n-yu/2)*1.25+(n===yu?-.001:0),(t-yu/2)*1.25+(t===yu?-.001:0));let n=this.height=new ma(e,801,801,dt,$e);n.needsUpdate=!0;let i=new Uint8Array(256*256*4),o=this.place,s=new Float32Array(256*256),d=(e,t,n,r)=>{let i=256/1e3,a=(e+500)*i,o=(t+500)*i,c=n*i;for(let e=fu(0,hu(o-c));e<=pu(255,o+c);e++)for(let t=fu(0,hu(a-c));t<=pu(255,a+c);t++){let n=Math.hypot(t+.5-a,e+.5-o)/c;n<1&&(s[e*256+t]=1-(1-s[e*256+t])*(1-r*(1-n*n)**1.5))}};for(let e of o.tufts)d(e.x,e.z,30,.62);for(let e of o.leaves)d(e.c[0],e.c[2],e.L*.85,e.kind===`litter`?.4:.25);for(let e of o.stones)d(e.c[0],e.c[2],e.r[0]*1.35,.75);for(let e=0;e<=60;e++){let t=e/20.001,n=hu(t),r=a.lerp(f[n],f[n+1],t-n);d(r[0],r[2],66,.16)}for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(t+.5)/256*1e3-500,a=(e+.5)/256*1e3-500,d=(e*256+t)*4,f=r(1.15,.45,Math.hypot(n-g.x,a-g.z)/g.r+.3*c(n/22,a/22)),p=r(80,50,o.logGap(n,a)+14*c(n/30,a/30))*.7,m=r(1.35,.75,Math.hypot(n-u.x,(a-u.z)*1.18)/u.r+.12*c(n/20,a/20));i[d]=255*s[e*256+t],i[d+1]=255*fu(f,p,.55*r(.25,.6,l(n/70+9,a/70))),i[d+2]=255*m,i[d+3]=255}this.cover=i;let p=new ma(i,256,256);p.minFilter=p.magFilter=We,p.needsUpdate=!0,this.coverT=p;let m=w[0].p,h=w[1].p,_=this.art,v=_.index.surfaces;this.uGround={uHeight:{value:n},uCover:{value:p},tSoil:{value:_.soil},tSoilN:{value:_.soil_n},tMoss:{value:_.moss},tMossN:{value:_.moss_n},uSoil:{value:v.soil},uMossC:{value:v.moss},uE0:{value:m},uE1:{value:h},uTrail:{value:0},uPool:{value:-99}};let y=`in vec3 vP; uniform sampler2D uCover, tSoil, tSoilN, tMoss, tMossN; uniform vec3 uSoil, uMossC, uE0, uE1; uniform float uPool; `+bu+`
vec4 scan(sampler2D m, sampler2D n, vec2 uv, float s, out vec3 bump, float d){ vec3 a = texture(m, uv / s).rgb, b = texture(m, uv.yx / (s * .213) + .3).rgb, c = texture(m, uv / (s * .047) + .7).rgb; vec3 na = texture(n, uv / s).xyz, nb = texture(n, uv.yx / (s * .213) + .3).xyz, nc = texture(n, uv / (s * .047) + .7).xyz;
  float k = 1. - smoothstep(20., 130., d), k2 = 1. - smoothstep(90., 420., d); bump = vec3((na.xy - .5) * 2. + (nb.yx - .5) * 1.7 * k2 + (nc.xy - .5) * 1.5 * k, 0.); vec3 q = a * 3.1; q *= mix(vec3(1.), b * 3., .58 * k2); q *= mix(vec3(1.), c * 3., .46 * k); q = mix(vec3(dot(q, vec3(.33))), q, .72); q = mix(q, q / (.45 + dot(q, vec3(.33))) * 1.35, .55); return vec4(q, na.z * .5 + nb.z * .3 + nc.z * .2); }
void fibre(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = 0., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3); vec2 o = c - q - .5 - (vec2(a, b) - .5) * .55; float r = .34 + .34 * hash(q + 5.1), h = r * r - dot(o, o * vec2(1., 1. + .8 * b)); if (h > bh) { bh = h; bo = o; id = a; R = r; } }
  float in1 = smoothstep(0., .05, bh); bump.xy += bo / R * 1.5 * in1 * k; t.rgb *= mix(1., mix(.50, mix(.72, 1.55, id * id) , in1), k); t.a = mix(t.a, .25 + .75 * in1, k * .6); }
void grit(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = -1., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3), g = hash(q + 5.1); if (g < .30) continue; g = (g - .30) / .70; vec2 o = c - q - .5 - (vec2(a, b) - .5) * .7; float an = a * 6.283 + b * 9.; o = vec2(o.x * cos(an) + o.y * sin(an), o.y * cos(an) - o.x * sin(an)); vec2 f = abs(o); float r = .14 + .40 * g * g, l = mix(length(o * vec2(1., 1. + .7 * b)), max(f.x * .92 + f.y * .5, f.y * 1.2), .55), h = r - l; if (h > bh) { bh = h; R = r; id = hash(q + 41.); bo = vec2(o.x * cos(an) - o.y * sin(an), o.y * cos(an) + o.x * sin(an)); } }
  float in1 = smoothstep(0., .05, bh), rim = smoothstep(-.16, 0., bh) * (1. - in1); bump.xy += bo / R * smoothstep(0., .7, length(bo) / R) * 1.15 * in1 * k; vec3 own = id > .93 ? vec3(1.55, 1.6, 1.6) : mix(vec3(.62, .60, .58), vec3(1.35, 1.28, 1.2), id); t.rgb *= mix(vec3(1.), own, in1 * k) * (1. - .45 * rim * k); t.a = mix(t.a, t.a * .5 + .5, in1 * k) * (1. - .5 * rim * k); }
      void main(){ vec3 P = vP; float d = distance(P, uCam);
        if (distance(P.xz, uE0.xz) < 14.) { vec3 q = P; q.x += 1.5 * sin(q.y * .13 + q.z * .11); q.z += 1.5 * sin(q.y * .15 + q.x * .09); q.y += .9 * sin(q.x * .21 + q.z * .17); vec3 b = uE1 - uE0; float t = clamp(dot(q - uE0, b) / dot(b, b), 0., 1.); if (distance(q, uE0 + b * t) < 5.1) discard; }
        float e = 1.3; vec3 N; if (abs(P.x) < 496. && abs(P.z) < 496.) N = normalize(vec3(ground(P.xz - vec2(e, 0)) - ground(P.xz + vec2(e, 0)), 2. * e, ground(P.xz - vec2(0, e)) - ground(P.xz + vec2(0, e)))); else N = normalize(cross(dFdy(P), dFdx(P))); if (N.y < 0.) N = -N;
        vec4 cv = texture(uCover, P.xz / 1000. + .5); if (max(abs(P.x), abs(P.z)) > 490.) cv = vec4(.45, .5, 0., 0.);
        vec3 b1, b2; vec4 s = scan(tSoil, tSoilN, P.xz, 150., b1, d), m = scan(tMoss, tMossN, P.xz, 110., b2, d); { float gk = 1. - smoothstep(18., 75., d); vec3 gb = vec3(0.); { grit(P.xz, 1.7, gk * .9, gb, s); grit(P.zx * 1.03 + 31., .62, (1. - smoothstep(8., 34., d)) * .9, gb, s); } b1 += vec3(gb.xy, 0.); } float mk = smoothstep(.22, .66, cv.g + (m.a - .5) * .6 + (vnoise(P.xz * .11) - .5) * .35); vec3 c = s.rgb * uSoil * mix(vec3(.84, 1.16, 1.12), vec3(1.12, 1.45, 1.28), vnoise(P.xz * .021)); 
        c = mix(c, m.rgb * uMossC * vec3(1.45, .86, 1.9), mk); vec3 b = mix(b1 * .85, b2 * 1.1, mk); N = normalize(N + vec3(b.x, 0., b.y) * .75); float glaze = 0., wet = clamp(uWet * 1.2, 0., 1.);
        if (cv.b > .02 && uPool > -90.) { float up = P.y - uPool + (vnoise(P.xz * .16) - .5) * 1.6 + (s.a - .5) * 1.2, by = smoothstep(.02, .3, cv.b), soak = by * smoothstep(9., .6, up); glaze = by * smoothstep(1.7, .1, up); wet = clamp(max(wet, max(cv.b * .45, soak)), 0., 1.);
          c = mix(c, c * vec3(1.9, 1.75, 1.5) + .012, by * smoothstep(.8, .0, abs(up - 4.6 - 1.2 * vnoise(P.xz * .05))) * .38 * (1. - uWet)); // where the water stood before it sank: a pale line
          N = normalize(mix(N, vec3(0., 1., 0.), glaze * .55));
          if (up < -.3) { vec2 q = P.xz * .13 + N.xz * .4; float a1 = vnoise(q + uTime * .35), a2 = vnoise(q * 1.7 - uTime * .28 + 5.), cz = pow(1. - abs(a1 + a2 - 1.), 7.); c *= .82 + 1.1 * cz * smoothstep(-.3, -3., up); } } c *= mix(1., .44, wet * (1. - .5 * mk));
        float ao = (1. - .72 * cv.r) * mix(.62, 1.12, mix(s.a, m.a, mk)); O = vec4(haze(shade(Skin(c, mix(mix(.18, .72, wet * (1. - mk) * smoothstep(.62, .35, s.a)), .93, glaze), .02, 0., ao, mk * .5), N, P), P), 1.); }`,x=e=>{let n=[],r=[];for(let r=-1;r<=e+1;r++)for(let i=-1;i<=e+1;i++)n.push(t(i,0,e)/e,i<0||r<0||i>e||r>e?-4:0,t(r,0,e)/e);let i=e+3;for(let e=0;e<i-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t;r.push(n,n+i,n+1,n+1,n+i,n+i+1)}let a=new So;return a.setAttribute(`position`,new K(n,3)),a.setIndex(r),a.setAttribute(`aAt`,new ha(new Float32Array(288),2)),a};this.lods=[60,60/2,60/4].map((e,t)=>this.put(cu(x(e),{vert:bu+`in vec2 aAt; out vec3 vP; vec4 place(){ vec2 p = aAt + position.xz * 75.; ivec2 i = ivec2(p / 1.25 + 400.5); vP = vec3(p.x, texelFetch(uHeight, i, 0).r + position.y, p.y); return vec4(vP, 1.); }`,frag:y,uniforms:this.uGround,side:0}),2));let S=[],C=[];for(let e=0;e<26;e++){let t=447*1.075**e;for(let n=0;n<96;n++){let r=n/96*4,i=hu(r),a=(r-i)*2-1,[o,s]=[[a,-1],[1,a],[-a,1],[-1,-a]][i];S.push(o*t,b(o*t,s*t)-(e?0:.6),s*t)}}for(let e=0;e<25;e++)for(let t=0;t<96;t++){let n=e*96+t,r=e*96+(t+1)%96;C.push(n,r,n+96,r,r+96,n+96)}let T=new Vi;T.setAttribute(`position`,new K(S,3)),T.setIndex(C),this.put(cu(T,{vert:bu+`out vec3 vP; vec4 place(){ vP = position; return vec4(vP, 1.); }`,frag:y,uniforms:this.uGround,shadow:null}),2)}flora(){let i=this.place;this.art.index;let s=new Map,l=new o(41),u=(e,t,n)=>{let r=hu((e+600)/170)+`,`+hu((t+600)/170)+`,`+n,i=s.get(r);return i||s.set(r,i={l:n,p:[],n:[],c:[],m:[],u:[],i:[]}),i},d=(e,t,n,r,i,a)=>(e.p.push(...t),e.n.push(...n),e.c.push(...r),e.m.push(...i),e.u.push(...a),e.p.length/3-1),f=(t,n,r,i,o,s,c=-1)=>{let l=t.p.length/3,u=[0,0,1];n.forEach((l,f)=>{let p=a.norm(a.sub(n[pu(f+1,n.length-1)],n[fu(f-1,0)]));u=a.flat(u,p);let m=a.cross(p,u),h=f/(n.length-1);for(let n=0;n<=i;n++){let f=n/i*e,p=a.add(a.mul(u,X(f)),a.mul(m,Z(f)));d(t,a.mad(l,p,r(h,f)),p,typeof o==`function`?o(h,f):o,s,[n/i,1-h,c])}});for(let e=0;e<n.length-1;e++)for(let n=0;n<i;n++){let r=l+e*(i+1)+n;t.i.push(r,r+1,r+i+1,r+1,r+i+2,r+i+1)}},p=(t,i,o,s=1)=>{let c=t.p.length/3,l=i.strip>10,u=i.v>.62||l;Math.hypot(...a.sub(i.pts.at(-1),i.pts[0])),Array.from({length:o+1},(t,n)=>{let r=n/o;return r-.085*Z(r*e)*(o>6?1:.3)}).forEach((e,c)=>{let f=j(i.pts,e),p=a.norm(a.sub(j(i.pts,pu(1,e+.02)),j(i.pts,fu(0,e-.02)))),m=a.flat(a.turn(i.side,p,i.twist*e),p),h=a.norm(a.cross(m,p)),g=fu(.02,i.w*A(e))*(1+.03*Z(e*37+i.v*9)),_=r(.02,.2,e),v=n(2.25,.55-.22*e,_)+(l?.5*r(.3,1,e):0),y=g/v,b=.82+.36*i.v,x=r(.09,0,e),S=Math.exp(-(((e-.17)/.012)**2))*+(o>6),C=u?r(.9-.16*(i.v-.6),1,e):0,w=[b*(1+.12*(i.v-.5)),b,b*.9];w=o>6?gu(w,[w[0]*2.3,w[1]*1.45,w[2]*2.1],x*.8+S*.5):gu(w,a.mul(w,.8),x),w=gu(w,[2.3,1,.7],C*.85);for(let n of[-1,-.5,0,.5,1]){let r=n*v,o=y*(X(r)-.5*(1+X(v)))-(n?0:-.05*g*_);d(t,a.mad(a.mad(f,m,y*Z(r)),h,o*-1),a.norm(a.mad(a.mul(h,X(r)),m,-Z(r))),w,[.42,l?.55:.85-.4*x,s,.25],[.5+n*.42,1-e,i.strip])}});for(let e=0;e<o;e++)for(let n=0;n<4;n++){let r=c+e*5+n;t.i.push(r,r+1,r+5,r+1,r+6,r+5)}};this.bladeOf=p;for(let e of i.blades){let[t,,n]=e.pts[0];p(u(t,n,0),e,this.q.detail<1?14:18),p(u(t,n,1),e,7)}let m=(e,t)=>u(e,t,2);for(let t of i.tufts)for(let n=0;n<(this.q.detail<1?6:9);n++){let r=l.r(0,e),i=l.r(2,8),a=t.x+X(r)*i,o=t.z+Z(r)*i,s=l.r(7,24),c=l.r(.1,.75),d=b(a,o)-.8,f=r+l.r(-.7,.7),m=[X(f),0,Z(f)],h=(e,t)=>[a+m[0]*s*e,d+s*t,o+m[2]*s*e];p(u(t.x,t.z,0),{pts:[h(0,0),h(c*.3,.45*(1-c*.3)),h(c*.7,.8*(1-c*.5)),h(c*1.15,.95*(1-c*.75))],w:l.r(.6,1.25),side:[-m[2],0,m[0]],strip:11+n%2,twist:l.r(-1.4,1.4),v:l.f()*.6},5,.2)}for(let e of i.stems){let[n,,i]=e.pts[0],a=e.kind===`tansy`,o=e.kind===`dandelion`,s=t=>e.r+(e.tip-e.r)*t;f(m(n,i),ee(e.pts,a?60:46),(e,t)=>s(e)*(a?1+.055*X(t*7):o?1:1+.03*X(t*9)+.1*Math.exp(-(((e*5%1-.5)/.035)**2))),a?22:12,a?(e,n)=>gu([.085,.135,.03],[.16,.055,.035],t(.65-e+.3*X(n*7))):o?(e,t)=>gu([.2,.1,.06],[.17,.24,.06],r(0,.35,e)):t=>{let n=1+.35*c(t*14,e.r*9);return[n,n*.94,n*.84]},a?[.45,.12,1,.5]:o?[.5,.4,1,.2]:[.4,.1,1,.2],a||o?-1:12)}i.twigs.forEach((e,t)=>{let[n,,r]=e.pts[1],i=ee(e.pts,14);f(m(n,r),i,(n,r)=>e.r*(1-.3*n)*(1+.12*c(n*18+t,r*1.3))*(n<.01||n>.99?.3:1),9,[.75,.72,.68],[.2,0,0,.1],13+t%3)});{let t=i.tansy,o=m(h.x,h.z),s=[.05,.105,.022],c=(e,t,n,r,i)=>{let c=a.norm(a.cross(t,n)),u=o.p.length/3;for(let u=0;u<=10;u++){let f=u/10,p=i*Z(uu*pu(.97,f*.86+.1))*(u%2?1:.52),m=a.mad(a.mad(e,t,f*r),n,-.1*r*f*f),h=gu(s,[.1,.17,.035],f*.6+l.f()*.3);d(o,a.mad(m,c,p),a.norm(a.mad(n,c,.4)),h,[.38,.8,1,.3],[0,0,-1]),d(o,m,n,gu(h,[.13,.19,.06],.4),[.38,.8,1,.3],[0,0,-1]),d(o,a.mad(m,c,-p),a.norm(a.mad(n,c,-.4)),h,[.38,.8,1,.3],[0,0,-1])}for(let e=0;e<10;e++)for(let t=0;t<2;t++){let n=u+e*3+t;o.i.push(n,n+1,n+3,n+1,n+4,n+3)}};for(let e of t.fronds){let t=[X(e.a),0,Z(e.a)],n=Array.from({length:13},(n,r)=>{let i=r/12;return[e.p[0]+t[0]*e.L*i,e.p[1]+e.L*(e.up*i-.42*i*i),e.p[2]+t[2]*e.L*i]});f(o,n,e=>.95*(1-.75*e),6,[.1,.15,.04],[.4,.2,1,.3]);for(let t=1;t<26;t++){let r=.08+t/26*.9,i=pu(11,hu(r*12)),o=a.lerp(n[i],n[i+1],r*12-i),s=a.norm(a.sub(n[i+1],n[i])),l=a.norm(a.cross(s,[0,1,0])),u=a.norm(a.cross(l,s)),d=e.L*.24*Z(uu*pu(1,r*.8+.16))+3;for(let e of[-1,1]){let t=a.norm(a.add(a.mul(l,e),a.add(a.mul(s,.55),a.mul(u,.12))));c(o,t,u,d,1.7);for(let e=1;e<4;e++)for(let n of[-1,1])c(a.mad(a.mad(o,t,d*e/4.4),u,-.012*d*e),a.norm(a.add(a.mul(t,.6),a.mul(s,n))),u,d*.24,.9)}}}for(let i of t.heads){let t=i.p;f(o,Array.from({length:6},(e,n)=>{let r=n/5;return a.add(a.lerp(i.from,a.add(t,[0,-i.r*.5,0]),r),[0,-9*r*(1-r),0])}),()=>.85,7,[.11,.16,.045],[.4,.2,1,.3]);let s=(t,r,i,a,s,c,l,u,f)=>{let p=o.p.length/3;for(let p=0;p<=a;p++)for(let m=0;m<=s;m++){let h=n(u,f,p/a),g=m/s*e,_=[Z(h)*X(g),X(h),Z(h)*Z(g)];d(o,[t[0]+_[0]*r,t[1]+_[1]*i,t[2]+_[2]*r],_,typeof c==`function`?c(p/a,g):c,l,[0,0,-1])}for(let e=0;e<a;e++)for(let t=0;t<s;t++){let n=p+e*(s+1)+t;o.i.push(n,n+1,n+s+1,n+1,n+s+2,n+s+1)}};s(t,i.r*1.02,i.r*.62,7,20,(e,t)=>gu([.1,.15,.04],[.16,.18,.07],.5+.5*Z(t*13+e*9)),[.3,.2,1,.4],1.45,uu);for(let e=0;e<95;e++){let n=mu((e+.5)/95),a=e*2.39996,o=X(a)*n*i.r*.98,c=Z(a)*n*i.r*.98,u=i.r*.3*(1-n*n);s([t[0]+o,t[1]+u,t[2]+c],.34*(i.r/4.6),.52,3,6,e=>gu([.78,.42,.012],[.42,.17,.006],r(.1,.9,e)*(.6+.5*l.f())),[.35,.35,1,.3],0,1.75)}}}{let t=i.clock.stem,n=a.add(t.pts[9],[0,1.2,0]),r=m(-20,92),o=[.8,.78,.74],s=(e,t,n,i,o)=>{let s=a.norm(a.sub(t,e)),c=a.flat([.3,.9,.2],s),l=a.cross(s,c),u=[[c,1],[a.add(a.mul(c,-.5),a.mul(l,.87)),1],[a.add(a.mul(c,-.5),a.mul(l,-.87)),1]].map(([t])=>d(r,a.mad(e,t,n),t,i,o,[0,0,-1])),f=d(r,t,s,i,o,[0,0,-1]);r.i.push(u[0],u[1],f,u[1],u[2],f,u[2],u[0],f)};f(r,[a.add(n,[0,-2.5,0]),n,a.add(n,[0,2,0])],e=>3.2*Z(uu*(.15+e*.75)),14,[.42,.4,.27],[.2,.2,1,.3]);for(let t=0;t<120;t++){let r=1-(t+.5)/120*1.86,i=mu(fu(0,1-r*r)),c=t*2.39996,u=[X(c)*i,r,Z(c)*i];if(l.chance(.13))continue;let d=a.mad(n,u,2.6),f=a.mad(d,u,3.1),p=a.mad(f,u,9.5);s(f,d,.42,[.16,.1,.05],[.3,0,1,.2]),s(a.mad(f,u,-.3),p,.085,[.55,.5,.4],[.4,.5,1,.3]);let m=a.flat([.3,.8,.4],u),h=a.cross(u,m);for(let t=0;t<26;t++){let n=t/26*e+l.r(-.1,.1),r=a.norm(a.add(a.add(a.mul(m,X(n)),a.mul(h,Z(n))),a.mul(u,l.r(.18,.42))));s(p,a.mad(p,r,l.r(4.4,5.6)),.036,o,[.5,.9,1,.8])}}}let g=this.art;this.uFlora={tStrips:{value:g.strips}},this.tiles=[];for(let e of s.values()){let t=new Vi;t.setAttribute(`position`,new K(e.p,3)),t.setAttribute(`normal`,new K(e.n,3)),t.setAttribute(`aCol`,new K(e.c,3)),t.setAttribute(`aMat`,new K(e.m,4)),t.setAttribute(`aTex`,new K(e.u,3)),t.setIndex(e.i),t.computeBoundingSphere(),t.boundingSphere.radius+=15;let n=this.put(cu(t,{vert:Su,frag:Cu,uniforms:this.uFlora}));n.frustumCulled=!0,this.tiles.push({m:n,l:e.l,s:t.boundingSphere})}}leaves(){let e=[],t=[],n=[],r=[],i=[],o=this.art.index.leaves;for(let s of this.place.leaves){let{X:l,Y:u,Z:d}=k(s),f=o[s.cell],p=e.length/3,m=f.h,h=f.w,g=s.cell%4,_=hu(s.cell/4);for(let i=0;i<=18;i++)for(let o=0;o<=10;o++){let f=i/18*2-1,p=o/10*2-1,v=e=>O(s,e[0],e[1]),y=v([f,p]),b=(v([f+.02,p])-y)/.02/s.L,x=(v([f,p+.02])-y)/.02/s.W;e.push(...[0,1,2].map(e=>s.c[e]+l[e]*f*s.L+d[e]*p*s.W+u[e]*y)),t.push(...a.norm([0,1,2].map(e=>u[e]-l[e]*b-d[e]*x)));let S=(s.cell,.5-f*.5*m);n.push((g+.5+p*.5*h)/4,(_+(s.cell<4?1-S:S))/4),r.push(s.flex,s.cell>8?1:.3,c(s.c[0],s.c[2]))}for(let e=0;e<18;e++)for(let t=0;t<10;t++){let n=p+e*11+t;i.push(n,n+1,n+10+1,n+1,n+10+2,n+10+1)}}let s=new Vi;s.setAttribute(`position`,new K(e,3)),s.setAttribute(`normal`,new K(t,3)),s.setAttribute(`uv`,new K(n,2)),s.setAttribute(`aK`,new K(r,3)),s.setIndex(i),this.art.leaves.anisotropy=8,this.put(cu(s,{uniforms:{tLeaf:{value:this.art.leaves},tLeafN:{value:this.art.leaves_n}},vert:`in vec3 aK; out vec3 vP, vN, vK; out vec2 vU; vec4 place(){ vP = position + sway(position, aK.x); vN = normal; vK = aK; vU = uv; return vec4(vP, 1.); }`,cut:`in vec2 vU; uniform sampler2D tLeaf; void main(){ if (texture(tLeaf, vU).a < .5) discard; O = vec4(1.); }`,frag:`in vec3 vP, vN, vK; in vec2 vU; uniform sampler2D tLeaf, tLeafN;
      void main(){ vec4 t = texture(tLeaf, vU); float d = distance(vP, uCam); if (t.a < .5) discard; vec3 N = normalize(vN), V = normalize(uCam - vP); float back = dot(N, V) < 0. ? 1. : 0.; vec3 m = texture(tLeafN, vU).xyz - .5, T = normalize(dFdx(vP) * dFdy(vU.y) - dFdy(vP) * dFdx(vU.y)), B = cross(N, T); if (back > .5) { N = -N; m.xy = -m.xy; }
        float k = 1. - smoothstep(20., 110., d); vec2 q = vU * vec2(4096.); float c1 = vnoise(q * .22), c2 = vnoise(q * .75), cell = abs(vnoise(q * .42 + 9.) - .5); N = normalize(N + (T * m.x + B * m.y) * 1.7 + (vec3(c1, c2, vnoise(q * .5 + 5.)) - .5) * .5 * k); vec3 c = t.rgb * mix(1., .72 + .5 * c1 * c2 + .55 * cell, k); c = mix(c, vec3(dot(c, vec3(.4, .5, .1))) * vec3(1.05, 1.02, .9), back * .35 + .12); c *= .72 + .12 * vK.z; if (vK.y > .5) c *= vec3(.52, .62, .42);
        O = vec4(haze(shade(Skin(c * mix(1., .72, uWet * (1. - vK.y)), .40 + .25 * uWet, .03, vK.y * .85, 1., .15), N, vP), vP), 1.); }`}))}logMoss(e,t,n){return r(.42,.72,n*.62+(c(e*.035+4,t*.035)-.5)*1.1+(c(e*.16,t*.16+7)-.5)*.5)}rocks(){let i=[],o=[],s=[],u=[],d=(e,t,n,r)=>{let c=i.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=.002,d=n(c/e,l/t),f=a.sub(n(pu(1,c/e+u),l/t),n(fu(0,c/e-u),l/t)),p=a.sub(n(c/e,l/t+u),n(c/e,l/t-u)),m=a.norm(a.cross(p,f));i.push(...d.slice(0,3)),(!isFinite(m[0])||a.len(m)<.5)&&(m=[0,1,0]),o.push(...m),s.push(r,d[3]??0,d[4]??0)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=c+n*(t+1)+e;u.push(r,r+t+1,r+1,r+1,r+t+1,r+t+2)}};this.place.stones.forEach((n,r)=>{let i=X(n.a),a=Z(n.a);d(44,64,(o,s)=>{let c=t(o,.004,.996)*uu,u=s*e,d=Z(c)*X(u),f=X(c),p=Z(c)*Z(u),m=1+.012*l(d*3+r*5,p*3+f*2),h=d*n.r[0]*m,g=p*n.r[2]*m;return[n.c[0]+h*i+g*a,n.c[1]+f*n.r[1]*m,n.c[2]-h*a+g*i]},0)});let h=[];for(let e=0;e<3;e++)for(let t=0;t<40;t++)h.push([a.lerp(f[e],f[e+1],t/40),n(p[e],p[e+1],t/40)]);h.push([f[3],p[3]]);let g=a.norm(a.sub(f[3],f[0])),_=a.norm(a.sub(f[0],f[1])),v=a.norm(a.sub(f[3],f[2]));for(let e=1;e<=5;e++)h.unshift([a.mad(f[0],_,p[0]*m*e/5),p[0]]),h.push([a.mad(f[3],v,p[3]*m*e/5),p[3]]);let y=a.norm(a.cross(g,[0,1,0])),b=a.cross(y,g),x=h.length-1;d(x,90,(r,i)=>{let o=t(r*x,0,x-.001),s=hu(o),l=a.lerp(h[s][0],h[s+1][0],o-s),u=i*e+uu,d=Z(u),f=X(u),p=du(c(o*.16+3,d*7+f*5)*2-1),m=n(h[s][1],h[s+1][1],o-s)*(1+.012*c(o*.35,d*4+f*2)-.022*p**2),g=fu(0,1-o/5,1-(x-o)/5),S=a.mad(a.mad(l,b,f*m),y,d*m);return[...g?a.mad(S,o<9?_:v,g*(3.2*c(d*5+3,f*5+o*0+(o<9?0:20))+1.4*c(d*17,f*17+5)-.6)):S,i*260,this.logMoss(S[0],S[2],f)]},1);for(let[t,n,i,o]of[[f[0],p[0],_,1],[f[3],p[3],v,2]]){let s=(e,t)=>{let n=Math.sin(e*127.1+t*311.7+o*74.7)*43758.5453;return n-hu(n)},l=a.norm(a.cross(i,[0,1,0])),u=a.cross(l,i),f=(t,i)=>{let a=Math.hypot(t,i)+1.5*c(t*.3,i*.3+o)+.6*c(t*.9,i*.9+o),l=Math.atan2(i,t)/e+.5+.03*c(t*.25+7,i*.25)+.008*c(t*.8,i*.8+4),u=(t,n)=>{let r=hu(a/t),i=fu(3,Math.round((r+.5)*t*e/(t*1.9)));return s(r+n,hu(l*i)%i)},d=u(5.2,0),f=u(1.9,50);return-.4-2.3*d*d-.8*f-.2*c(t*1.1,i*1.1)-1.8*fu(0,1-9*du((l*7+.3*c(a*.2,o))%1-.5))*r(.15,.6,a/n)+.9*c(t*.09+o*5,i*.09)-2.2*r(.55,.1,a/n)*c(t*.2+3,i*.2)};d(this.q.detail<1?44:72,this.q.detail<1?160:250,(r,o)=>{let s=1-r,c=o*e,d=n*(r<.001?.985:.965)*s,p=Z(c)*d,h=X(c)*d,g=f(p,h),_=r<.001?-6:r<.035?pu(-2.2,g):g;return[...a.mad(a.mad(a.mad(t,i,n*m+_),l,p),u,h),_,2]},1)}let S=new Vi;S.setAttribute(`position`,new K(i,3)),S.setAttribute(`normal`,new K(o,3)),S.setAttribute(`aK`,new K(s,3)),S.setIndex(u);let C=this.art,w=C.index.surfaces;this.put(cu(S,{uniforms:{tA:{value:C.rock},tAn:{value:C.rock_n},tB:{value:C.bark},tBn:{value:C.bark_n},tM:{value:C.moss},tMn:{value:C.moss_n},cA:{value:w.rock},cB:{value:w.bark},cM:{value:w.moss},uL0:{value:f[0]},uL1:{value:f[3]}},vert:`in vec3 aK; out vec3 vP, vN, vK; vec4 place(){ vP = position; vN = normal; vK = aK; return vec4(vP, 1.); }`,frag:`in vec3 vP, vN, vK; uniform sampler2D tA, tAn, tB, tBn, tM, tMn; uniform vec3 cA, cB, cM, uL0, uL1; 
vec4 scan(sampler2D m, sampler2D n, vec2 uv, float s, out vec3 bump, float d){ vec3 a = texture(m, uv / s).rgb, b = texture(m, uv.yx / (s * .213) + .3).rgb, c = texture(m, uv / (s * .047) + .7).rgb; vec3 na = texture(n, uv / s).xyz, nb = texture(n, uv.yx / (s * .213) + .3).xyz, nc = texture(n, uv / (s * .047) + .7).xyz;
  float k = 1. - smoothstep(20., 130., d), k2 = 1. - smoothstep(90., 420., d); bump = vec3((na.xy - .5) * 2. + (nb.yx - .5) * 1.7 * k2 + (nc.xy - .5) * 1.5 * k, 0.); vec3 q = a * 3.1; q *= mix(vec3(1.), b * 3., .58 * k2); q *= mix(vec3(1.), c * 3., .46 * k); q = mix(vec3(dot(q, vec3(.33))), q, .72); q = mix(q, q / (.45 + dot(q, vec3(.33))) * 1.35, .55); return vec4(q, na.z * .5 + nb.z * .3 + nc.z * .2); }
void fibre(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = 0., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3); vec2 o = c - q - .5 - (vec2(a, b) - .5) * .55; float r = .34 + .34 * hash(q + 5.1), h = r * r - dot(o, o * vec2(1., 1. + .8 * b)); if (h > bh) { bh = h; bo = o; id = a; R = r; } }
  float in1 = smoothstep(0., .05, bh); bump.xy += bo / R * 1.5 * in1 * k; t.rgb *= mix(1., mix(.50, mix(.72, 1.55, id * id) , in1), k); t.a = mix(t.a, .25 + .75 * in1, k * .6); }
void grit(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = -1., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3), g = hash(q + 5.1); if (g < .30) continue; g = (g - .30) / .70; vec2 o = c - q - .5 - (vec2(a, b) - .5) * .7; float an = a * 6.283 + b * 9.; o = vec2(o.x * cos(an) + o.y * sin(an), o.y * cos(an) - o.x * sin(an)); vec2 f = abs(o); float r = .14 + .40 * g * g, l = mix(length(o * vec2(1., 1. + .7 * b)), max(f.x * .92 + f.y * .5, f.y * 1.2), .55), h = r - l; if (h > bh) { bh = h; R = r; id = hash(q + 41.); bo = vec2(o.x * cos(an) - o.y * sin(an), o.y * cos(an) + o.x * sin(an)); } }
  float in1 = smoothstep(0., .05, bh), rim = smoothstep(-.16, 0., bh) * (1. - in1); bump.xy += bo / R * smoothstep(0., .7, length(bo) / R) * 1.15 * in1 * k; vec3 own = id > .93 ? vec3(1.55, 1.6, 1.6) : mix(vec3(.62, .60, .58), vec3(1.35, 1.28, 1.2), id); t.rgb *= mix(vec3(1.), own, in1 * k) * (1. - .45 * rim * k); t.a = mix(t.a, t.a * .5 + .5, in1 * k) * (1. - .5 * rim * k); }
      void main(){ vec3 N = normalize(vN), P = vP, b, w = pow(abs(N), vec3(4.)), D = vec3(.931, -.016, -.366); float d = distance(P, uCam); vec4 t; w /= w.x + w.y + w.z; if (dot(N, uCam - P) < 0.) N = -N;
        if (vK.x < .5) { vec2 uv = w.y > .5 ? P.xz : w.x > w.z ? P.zy : P.xy; t = scan(tA, tAn, uv, 90., b, d); vec3 T = w.y > .5 ? vec3(1, 0, 0) : w.x > w.z ? vec3(0, 0, 1) : vec3(1, 0, 0), B = w.y > .5 ? vec3(0, 0, 1) : vec3(0, 1, 0); N = normalize(N + (T * b.x + B * b.y) * .55); t.rgb *= cA * .62; float li = smoothstep(.62, .75, vnoise(P.xz * .13 + P.y * .1) * .7 + t.a * .4); t.rgb = mix(t.rgb, vec3(.30, .29, .12) * (.5 + t.a), li * .5); }
        else { vec2 uv = vec2(dot(P, D), vK.y); t = scan(tB, tBn, uv.yx, 120., b, d); vec2 fu = vec2(uv.y + .8 * vnoise(uv * vec2(.12, .3)), uv.x * .11); fibre(fu, .62, .62 * (1. - smoothstep(16., 80., d)), b, t); vec3 T = normalize(cross(D, N)); N = normalize(N + (T * b.x + D * b.y) * 1.0); t.rgb *= cB * vec3(.95, .92, 1.15); t.rgb = mix(vec3(dot(t.rgb, vec3(.35, .45, .2))) * vec3(1.12, 1., .82), t.rgb, .55); if (vK.z > 1.2) { vec3 C = P - (P.x > -100. ? uL1 : uL0), sx = normalize(cross(D, vec3(0., 1., 0.))); vec2 pc = vec2(dot(C, sx), C.y); float r = length(pc), wr = r + 1.6 * vnoise(pc * .16) + .5 * vnoise(pc * .6), ring = abs(fract(wr * .52) - .5) * 2., late = smoothstep(.62, .95, ring), an = atan(pc.y, pc.x);
            float pore = vnoise(pc * 4.2) * .6 + vnoise(pc * 9.) * .4, nk = 1. - smoothstep(25., 110., d), ray = smoothstep(.72, .95, vnoise(vec2(an * 34., r * .10))), big = vnoise(pc * .11 + 3.), deep = smoothstep(-.5, -4.5, vK.y); vec3 fc = normalize(cross(dFdx(P), dFdy(P))); if (dot(fc, uCam - P) < 0.) fc = -fc; float side = 1. - smoothstep(.45, .85, abs(dot(fc, D)));
            vec3 wood = mix(vec3(.235, .170, .108), vec3(.165, .140, .112), big); wood = mix(wood, vec3(.30, .225, .14), side * .55); wood *= mix(1., .66, late * (1. - side)) * (1. + .22 * ray) * mix(1., .62 + .75 * pore, nk) * (1. - .62 * deep); wood = mix(wood, vec3(.052, .038, .028), smoothstep(.60, .82, vnoise(pc * .13 + 11.) + .25 * deep) * .75); wood = mix(wood, vec3(.085, .105, .040), smoothstep(.62, .8, vnoise(pc * .10 + 27.)) * .45 * smoothstep(-.3, .6, pc.y / 30.));
            float str = vnoise(vec2(dot(P, D) * .5, an * r * 2.6)); float fz = vnoise(vec2(an * r * 3.4, r * .8)) * vnoise(pc * 2.3 + 8.); wood *= mix(1., .7 + 1.0 * fz, .7 * nk); wood *= mix(1., .7 + .6 * str, side); t.rgb = wood; t.a = .85 - .55 * deep - .2 * late + .15 * pore; vec3 V0 = normalize(uCam - P), vn = normalize(vN); if (dot(vn, V0) < 0.) vn = -vn; N = normalize(mix(vn, fc, .22) + (sx * (vnoise(pc * 3.1) - .5) + vec3(0., 1., 0.) * (vnoise(pc * 3.1 + 40.) - .5)) * .75 * nk * (1. - side)); } }
        vec3 b2; vec4 m = scan(tM, tMn, P.xz * 1.1, 80., b2, d); float mk = vK.x > .5 ? (vK.z > 1.2 ? 0. : smoothstep(.22, .74, vK.z + (t.a - .5) * .7 + (m.a - .5) * .5)) : smoothstep(.52, .72, N.y * .62 + (vnoise(P.xz * .035 + 4.) - .5) * 1.1 + (t.a - .5) * .5 - .28); vec3 c = mix(t.rgb, m.rgb * cM * vec3(1.5, .84, 1.9), mk); N = normalize(N + vec3(b2.x, 0, b2.y) * .7 * mk); float low = smoothstep(-6., 26., P.y);
        O = vec4(haze(shade(Skin(c * mix(1., .6, uWet), (.18 + .22 * uWet) * (1. - mk), .022, 0., mix(.55, 1., low) * mix(.7, 1.25, mix(t.a, m.a, mk)), mk * .5), N, P), P), 1.); }`,side:2}),1)}nest(){let e=w[0].p,t=[e[0]-62,e[1]-122,e[2]-48],n=1.2,r=[112,108,80],i=new Float32Array((r[0]+1)*(r[1]+1)*(r[2]+1)),o=(e,t,n)=>(n*(r[1]+1)+t)*(r[0]+1)+e,s=re.nest;for(let e=0;e<=r[2];e++)for(let a=0;a<=r[1];a++)for(let c=0;c<=r[0];c++)i[o(c,a,e)]=s(t[0]+c*n,t[1]+a*n,t[2]+e*n);let l=new Int32Array(i.length).fill(-1),u=[],d=[],f=[];for(let e=0;e<r[2];e++)for(let f=0;f<r[1];f++)for(let p=0;p<r[0];p++){let r=0,m=[0,0,0],h=0,g=[];for(let t=0;t<8;t++){let n=i[o(p+(t&1),f+(t>>1&1),e+(t>>2))];g.push(n),n<0&&(r|=1<<t)}if(r===0||r===255)continue;for(let e=0;e<8;e++)for(let t of[1,2,4])if(!(e&t)&&g[e]<0!=g[e|t]<0){let n=g[e]/(g[e]-g[e|t]);m[0]+=(e&1)+(t===1?n:0),m[1]+=(e>>1&1)+(t===2?n:0),m[2]+=(e>>2)+(t===4?n:0),h++}let _=[t[0]+(p+m[0]/h)*n,t[1]+(f+m[1]/h)*n,t[2]+(e+m[2]/h)*n],v=.5,y=a.norm([s(_[0]-v,_[1],_[2])-s(_[0]+v,_[1],_[2]),s(_[0],_[1]-v,_[2])-s(_[0],_[1]+v,_[2]),s(_[0],_[1],_[2]-v)-s(_[0],_[1],_[2]+v)]);_=a.mad(_,y,s(..._));{let e=-(.55*du(c(_[0]*.3+_[1]*.21,_[2]*.3-_[1]*.17))+.3*du(c(_[0]*.9-_[1]*.5,_[2]*.9+_[1]*.7)));_=a.mad(_,y,e)}l[o(p,f,e)]=u.length/3,u.push(..._),d.push(...y)}for(let e=1;e<r[2];e++)for(let t=1;t<r[1];t++)for(let n=1;n<r[0];n++){let r=i[o(n,t,e)]<0;for(let[a,s,c]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){if(i[o(n+a[0],t+a[1],e+a[2])]<0===r)continue;let u=l[o(n,t,e)],d=l[o(n-s[0],t-s[1],e-s[2])],p=l[o(n-c[0],t-c[1],e-c[2])],m=l[o(n-s[0]-c[0],t-s[1]-c[1],e-s[2]-c[2])];pu(u,d,p,m)<0||f.push(u,d,m,u,m,p)}}let p=new Vi;p.setAttribute(`position`,new K(u,3)),p.setAttribute(`normal`,new K(d,3)),p.setIndex(f),this.art,this.nestMesh=this.put(cu(p,{shadow:null,uniforms:{...this.uGround,uAnts:this.uAnts={value:Array.from({length:20},()=>new tr(0,1e4,0,1))}},vert:`out vec3 vP, vN; vec4 place(){ vP = position; vN = normal; return vec4(vP, 1.); }`,frag:`in vec3 vP, vN; uniform sampler2D tSoil, tSoilN; uniform vec3 uSoil, uE0; uniform vec4 uAnts[20]; `+bu+`
vec4 scan(sampler2D m, sampler2D n, vec2 uv, float s, out vec3 bump, float d){ vec3 a = texture(m, uv / s).rgb, b = texture(m, uv.yx / (s * .213) + .3).rgb, c = texture(m, uv / (s * .047) + .7).rgb; vec3 na = texture(n, uv / s).xyz, nb = texture(n, uv.yx / (s * .213) + .3).xyz, nc = texture(n, uv / (s * .047) + .7).xyz;
  float k = 1. - smoothstep(20., 130., d), k2 = 1. - smoothstep(90., 420., d); bump = vec3((na.xy - .5) * 2. + (nb.yx - .5) * 1.7 * k2 + (nc.xy - .5) * 1.5 * k, 0.); vec3 q = a * 3.1; q *= mix(vec3(1.), b * 3., .58 * k2); q *= mix(vec3(1.), c * 3., .46 * k); q = mix(vec3(dot(q, vec3(.33))), q, .72); q = mix(q, q / (.45 + dot(q, vec3(.33))) * 1.35, .55); return vec4(q, na.z * .5 + nb.z * .3 + nc.z * .2); }
void fibre(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = 0., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3); vec2 o = c - q - .5 - (vec2(a, b) - .5) * .55; float r = .34 + .34 * hash(q + 5.1), h = r * r - dot(o, o * vec2(1., 1. + .8 * b)); if (h > bh) { bh = h; bo = o; id = a; R = r; } }
  float in1 = smoothstep(0., .05, bh); bump.xy += bo / R * 1.5 * in1 * k; t.rgb *= mix(1., mix(.50, mix(.72, 1.55, id * id) , in1), k); t.a = mix(t.a, .25 + .75 * in1, k * .6); }
void grit(vec2 uv, float s, float k, inout vec3 bump, inout vec4 t){ if (k < .02 || (FINE == 0 && s < .9)) return; vec2 c = uv / s, i = floor(c - .5), bo = vec2(0.); float bh = -1., id = .5, R = .5;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 q = i + vec2(x, y); float a = hash(q), b = hash(q + 17.3), g = hash(q + 5.1); if (g < .30) continue; g = (g - .30) / .70; vec2 o = c - q - .5 - (vec2(a, b) - .5) * .7; float an = a * 6.283 + b * 9.; o = vec2(o.x * cos(an) + o.y * sin(an), o.y * cos(an) - o.x * sin(an)); vec2 f = abs(o); float r = .14 + .40 * g * g, l = mix(length(o * vec2(1., 1. + .7 * b)), max(f.x * .92 + f.y * .5, f.y * 1.2), .55), h = r - l; if (h > bh) { bh = h; R = r; id = hash(q + 41.); bo = vec2(o.x * cos(an) - o.y * sin(an), o.y * cos(an) + o.x * sin(an)); } }
  float in1 = smoothstep(0., .05, bh), rim = smoothstep(-.16, 0., bh) * (1. - in1); bump.xy += bo / R * smoothstep(0., .7, length(bo) / R) * 1.15 * in1 * k; vec3 own = id > .93 ? vec3(1.55, 1.6, 1.6) : mix(vec3(.62, .60, .58), vec3(1.35, 1.28, 1.2), id); t.rgb *= mix(vec3(1.), own, in1 * k) * (1. - .45 * rim * k); t.a = mix(t.a, t.a * .5 + .5, in1 * k) * (1. - .5 * rim * k); }float n3(vec3 p){ float i = floor(p.z), f = p.z - i; f = f * f * (3. - 2. * f); return mix(vnoise(p.xy + i * 37.7), vnoise(p.xy + i * 37.7 + 37.7), f); }
float clod(vec3 p, float k1, float k2){ vec3 a = vec3(p.x * .8 + p.z * .6, p.y, p.z * .8 - p.x * .6), b = vec3(p.x, p.y * .8 - p.z * .6, p.z * .8 + p.y * .6), q = vec3(a.x * .8 - a.y * .6, a.y * .8 + a.x * .6, a.z); float h = smoothstep(.0, .75, 1. - abs(2. * n3(q * .37) - 1.)) * 1.0 + n3(b * 1.05 + 7.) * .75 * k1; if (k2 > .01) h += n3(a.zxy * 2.7 + 3.) * .30 * k2; if (FINE > 0 && k2 > .01) h += n3(q.yzx * 6.3) * .10 * k2; return h; }
void main(){ if (vP.y > ground(vP.xz) - .02) discard; vec3 N = normalize(vN), P = vP, b, w = abs(N); float d = distance(P, uCam); vec2 uv = w.y > .6 ? P.xz : w.x > w.z ? P.zy : P.xy; vec4 t = scan(tSoil, tSoilN, uv, 60., b, d); vec3 T = w.y > .6 ? vec3(1, 0, 0) : w.x > w.z ? vec3(0, 0, 1) : vec3(1, 0, 0), B = w.y > .6 ? vec3(0, 0, 1) : vec3(0, 1, 0); N = normalize(N + (T * b.x + B * b.y) * .34);
        float k1 = 1. - smoothstep(30., 110., d), k2 = 1. - smoothstep(10., 45., d), c3 = n3(P.zxy * 2.9 + 3.); float H = clod(P, k1, k2); const float ee = .16; vec3 G = vec3(clod(P + vec3(ee, 0., 0.), k1, k2), clod(P + vec3(0., ee, 0.), k1, k2), clod(P + vec3(0., 0., ee), k1, k2)) - H; G /= ee; G -= N * dot(G, N); N = normalize(N - G * 1.35);
        float crev = smoothstep(.25, 1.75, H), hum = n3(P * .075 + 20.), layer = smoothstep(.35, .7, n3(vec3(P.x * .03, P.y * .13, P.z * .03) + 5.)); vec3 c = mix(vec3(.112, .082, .057), vec3(.190, .146, .102), layer) * mix(.78, 1.22, hum); c = mix(c, t.rgb * uSoil * vec3(1.3, 1.62, 1.6), .38) * mix(.50, 1.1, crev) * (.72 + .56 * c3); t.a = mix(t.a, 1., .4) * mix(.45, 1.1, crev);
        float oc = 1.; for (int i = 0; i < 20; i++) { vec3 v = uAnts[i].xyz - P; float q = dot(v, v), s2 = uAnts[i].w * uAnts[i].w; if (q > s2 * 16.) continue; oc *= 1. - .78 * clamp(s2 / (q + s2 * .25) * max(0., dot(N, v) / sqrt(q) * .7 + .3), 0., 1.) * smoothstep(16., 6., q / s2); } c *= oc;
        float day = exp(-(uE0.y + 4. - P.y) / 8.) * smoothstep(34., 4., distance(P.xz, uE0.xz)); vec3 o = c * (uSky * .9 + uSunCol * .12) * day * (.4 + .6 * max(0., N.y)) * t.a * 1.6; vec3 l = uLampPos - P; float d2 = dot(l, l); l *= inversesqrt(d2); o += c * vec3(1., .82, .58) * uLamp * 2.2 / (1. + d2 * .004) * max(0., dot(N, l) * .8 + .2) * (.4 + t.a); o += c * uLamp * .05; O = vec4(uUnder > .5 ? o * exp(-d * .004) : o, 1.); }`}),1),this.under=[this.nestMesh],this.nestSkin={p:u,nn:d}}below(r,i,s,c){let{p:l,nn:u}=this.nestSkin,d=new o(77),f=re.nest,p=[],m=l.length/3;for(let t=0;t<26e3;t++){let t=d.i(m)*3,n=[u[t],u[t+1],u[t+2]],r=[l[t]+d.r(-.7,.7),l[t+1]+d.r(-.7,.7),l[t+2]+d.r(-.7,.7)],i=a.mad(r,n,f(...r));if(i[1]>b(i[0],i[2])-1)continue;let o=n[1]>.4,s=d.f(),c=d.f(),h=(.12+.36*s**6)*(o?1.15:1),g=c>.8,_=c>.975?[.34,.3,.25]:g?gu([.17,.125,.08],[.27,.21,.15],d.f()):gu([.075,.048,.031],[.19,.128,.08],d.f());p.push([...a.mad(i,n,-h*.35),d.r(0,e),h,h*d.r(.6,.95),h*d.r(.7,1),d.r(-.4,.4),..._.map(e=>e*1.35),g?.7:.15])}let h=this.put(cu(r(i,2600),{vert:s,frag:c,shadow:null,defines:{RADIUS:`30.0`,FROM:`-1.0`,TILL:`1e5`}}));this.under.push(h),this.sand={m:h,G:p,at:[1e9,0,0]};let g=[],_=[],v=[],y=(t,r,i)=>{let o=g.length/3,s=t.length;t.forEach((c,l)=>{let u=a.norm(a.sub(t[pu(s-1,l+1)],t[fu(0,l-1)])),d=a.norm(a.cross(u,du(u[1])>.9?[1,0,0]:[0,1,0])),f=a.cross(u,d),p=n(r,i,l/(s-1));for(let t=0;t<5;t++){let n=t/5*e,r=a.add(a.mul(d,X(n)),a.mul(f,Z(n)));if(g.push(...a.mad(c,r,p)),_.push(...r),l<s-1){let e=o+l*5+t,n=o+l*5+(t+1)%5;v.push(e,e+5,n,n,e+5,n+5)}}})},x=e=>a.norm([f(e[0]-.5,e[1],e[2])-f(e[0]+.5,e[1],e[2]),f(e[0],e[1]-.5,e[2])-f(e[0],e[1]+.5,e[2]),f(e[0],e[1],e[2]-.5)-f(e[0],e[1],e[2]+.5)]),S=(e,n,r,i,o)=>{let s=[],c=n,l=-.2;for(let n=0;n<r;n++){let n=x(e);c=a.norm(a.add(a.mad(c,n,-a.dot(c,n)),a.mul([d.g(),d.g(),d.g()],.1))),l=t(l+d.r(-.14,.15),-.4,.6);let r=a.mad(a.mad(e,n,f(...e)),n,l);s.push(r),o&&d.chance(.17)&&S(r,a.norm(a.add(c,a.mul([d.g(),d.g(),d.g()],.8))),8+d.i(12),i*.4,0),e=a.mad(r,c,.7)}for(let e=0;e<3;e++)for(let e=1;e<s.length-1;e++)s[e]=a.lerp(s[e],a.lerp(s[e-1],s[e+1],.5),.6);y(s,i,i*.3)};for(let e=0,t=0;e<4e3&&t<34;e++){let e=d.i(m)*3;u[e+1]>-.35||l[e+1]>w[0].p[1]-12||(t++,S([l[e],l[e+1],l[e+2]],a.norm([d.g(),d.g()*.4,d.g()]),26+d.i(34),d.r(.07,.19),1))}let C=new Vi;C.setAttribute(`position`,new K(g,3)),C.setAttribute(`normal`,new K(_,3)),C.setIndex(v),this.under.push(this.put(cu(C,{shadow:null,vert:`out vec3 vP, vN; vec4 place(){ vP = position; vN = normal; return vec4(vP, 1.); }`,frag:`in vec3 vP, vN; void main(){ float a = vnoise(vP.xz * 1.3 + vP.y); O = vec4(haze(shade(Skin(mix(vec3(.17, .12, .07), vec3(.33, .26, .17), a), .3, .03, .3, .9, .3), normalize(vN), vP), vP), 1.); }`})))}water(){let e=[];for(let t=0;t<96;t++)for(let n=0;n<96;n++)e.push((n-96/2+.5)*10,0,(t-96/2+.5)*10);this.wn=96;let t=new Vi;t.setAttribute(`position`,this.wpos=new K(e,3)),this.wpos.setUsage(pn),t.setIndex(this.wix=new Di(new Uint16Array(9216*6),1)),this.uWater={uHeight:{value:this.height},uRain:{value:0},tMir:{value:null},uMirOn:{value:0},uMirM:{value:new or},uPoolY:this.uGround.uPool,uRing:{value:Array.from({length:6},()=>new tr(0,0,-99,0))}},this.waterMesh=this.put(cu(t,{shadow:null,transparent:!0,depthWrite:!0,defines:{RINGS:this.q.detail<1?1:2},uniforms:this.uWater,vert:`out vec3 vP; vec4 place(){ vP = position; return vec4(vP, 1.); }`,frag:`in vec3 vP; uniform float uRain, uMirOn, uPoolY; uniform vec4 uRing[6]; uniform sampler2D tMir; uniform mat4 uMirM; `+bu+`
      void main(){ vec3 P = vP; float dep = P.y - ground(P.xz); if (dep < .02) discard; vec2 g = vec2(0.); float t = uTime; for (int i = 0; i < 3; i++) { vec2 d = vec2(cos(float(i) * 2.1), sin(float(i) * 2.1)); g += d * cos(dot(P.xz, d) * (.09 + .05 * float(i)) + t * (1.6 + float(i))) * .018 * uWind; }
        if (uRain > .01) for (int k = 0; k < RINGS; k++) { vec2 c = P.xz / 17. + float(k) * 3.7, i = floor(c); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 q = i + vec2(x, y); float ph = hash(q + float(k) * 9.), T = t * 1.6 + ph * 7., a = fract(T), h = hash(q + floor(T)); if (h > uRain * 1.3) continue; vec2 o = c - q - vec2(hash(q + floor(T) + 3.), hash(q + floor(T) + 5.)); float r = length(o); g += o / (r + .01) * sin((r - a * 1.1) * 26.) * exp(-abs(r - a * 1.1) * 7.) * (1. - a) * .55; } }
        for (int i = 0; i < 6; i++) { float a = t - uRing[i].z; if (a > 3.) continue; vec2 o = P.xz - uRing[i].xy; float r = length(o); g += o / (r + .1) * sin((r - a * 26.) * .9) * exp(-abs(r - a * 26.) * .2) * exp(-a * 1.4) * uRing[i].w * .35; }
        vec2 e = vec2(.8, 0.), sl = vec2(ground(P.xz + e.xy) - ground(P.xz - e.xy), ground(P.xz + e.yx) - ground(P.xz - e.yx)) / 1.6; float steep = max(length(sl), .05), off = dep / steep, men = exp(-off / 1.7); // the skin climbs the bank over the last two or three millimetres
        vec3 N = normalize(vec3(-g.x, 1., -g.y) - vec3(sl.x, 0., sl.y) / steep * men * 1.35), V = normalize(uCam - P); bool under = V.y < 0.; if (under) N = -N; float nv = max(0., dot(N, V)), f = .02 + .98 * pow(1. - nv, 5.), sh = sunlight(P, vec3(0, 1, 0)); vec3 R = reflect(-V, N), r = around(R) * 1.1, H = normalize(V + uSun);
        if (uMirOn > .01 && !under && abs(P.y - uPoolY) < 1.2) { vec4 m = uMirM * vec4(P + vec3(N.x, 0., N.z) * min(26., 6. + .10 * distance(P, uCam)), 1.); vec2 u = clamp(m.xy / m.w, .003, .997); r = mix(r, texture(tMir, u).rgb, uMirOn * (1. - .6 * men)); }
        vec3 deep = mix(vec3(.050, .042, .020), uMeadow * vec3(.16, .17, .09), .5) * (.25 * uSky.g + .75 * sh * uSunCol.g * .4); float mu = (1. - exp(-dep * .085)) * .86, a = 1. - (1. - mu) * (1. - f), s = pow(max(0., dot(N, H)), 700.) * 40. * sh; vec3 o = (deep * mu * (1. - f) + r * f) / max(a, .001);
        a = max(a, clamp(s, 0., 1.)); o += uSunCol * s * .3 / max(a, .2); float line = smoothstep(.0, .5, off) * smoothstep(1.5, .5, off); a = mix(a, 1. - (1. - a) * .55, line * .7); a *= smoothstep(.0, .10, dep); O = vec4(haze(o, P), clamp(a, 0., 1.)); }`}),7),this.wlast=-1}setWater(e){this.uGround.uPool.value=e.skin(u.x,u.z)??-99;let t=this.wn,n=this.wpos.array,r=this.wix.array,i=0,a=t=>e.h[t]+e.w[t];for(let r=0;r<t;r++)for(let i=0;i<t;i++){let o=r*t+i;if(e.w[o]>.35)n[o*3+1]=a(o);else{let r=0,s=0;for(let n=-2;n<3;n++)for(let c=-2;c<3;c++){let l=o+n*t+c;if(i+c>=0&&i+c<t&&l>=0&&l<t*t&&e.w[l]>.35){let e=1/(c*c+n*n);r+=a(l)*e,s+=e}}n[o*3+1]=s?r/s:-500}}for(let e=0;e<t-1;e++)for(let a=0;a<t-1;a++){let o=e*t+a;n[o*3+1]<-400||n[o*3+4]<-400||n[(o+t)*3+1]<-400||n[(o+t)*3+4]<-400||(r[i++]=o,r[i++]=o+t,r[i++]=o+1,r[i++]=o+1,r[i++]=o+t,r[i++]=o+t+1)}this.wpos.needsUpdate=!0,this.wix.needsUpdate=!0,this.waterMesh.geometry.setDrawRange(0,i)}mirror(e,t,n,i,a){let o=this.uWater,s=this.uGround.uPool.value,c=n.position,l=this.fr,d=Math.hypot(c.x-u.x,c.z-u.z)-u.r;this.ball??=new Ni(new W,u.r),this.ball.center.set(u.x,s,u.z);let f=i>0&&s>-90&&c.y>s+.3&&d<170&&l.intersectsSphere(this.ball);if(o.uMirOn.value=f?r(170,125,d):0,!f){this.shown=!1;return}if(this.shown&&!a)return;this.shown=!0;let p=fu(64,Math.round(n.userData.w*i)),m=fu(64,Math.round(n.userData.h*i));this.mt??=new rr(p,m,{type:et,depthBuffer:!0}),(this.mt.width!==p||this.mt.height!==m)&&this.mt.setSize(p,m),o.tMir.value=this.mt.texture;let h=this.mc??=new bo,g=new W(0,0,-1).applyQuaternion(n.quaternion).add(c);h.fov=n.fov,h.aspect=n.aspect,h.near=n.near,h.far=n.far,h.updateProjectionMatrix(),h.position.set(c.x,2*s-c.y,c.z),h.up.set(0,-1,0),h.lookAt(g.x,2*s-g.y,g.z),h.updateMatrixWorld(),o.uMirM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse);{let e=new Gi(new W(0,1,0),-(s-.4)).applyMatrix4(h.matrixWorldInverse),t=new tr(e.normal.x,e.normal.y,e.normal.z,e.constant),n=h.projectionMatrix.elements,r=new tr((Math.sign(t.x)+n[8])/n[0],(Math.sign(t.y)+n[9])/n[5],-1,(1+n[10])/n[14]);t.multiplyScalar(2/t.dot(r)),n[2]=t.x,n[6]=t.y,n[10]=t.z+1,n[14]=t.w}let _=[],v=e=>{e.visible&&(e.visible=!1,_.push(e))},y=[];for(let e of this.scatters)v(e.m);v(this.waterMesh);let b=this.mf??=new ya,x=this.mm??=new or;b.setFromProjectionMatrix(x.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(let e of this.tiles){let t=Math.hypot(e.s.center.x-u.x,e.s.center.z-u.z)-e.s.radius;e.l===0||e.l===2&&t>120||!b.intersectsSphere(e.s)?v(e.m):e.l===1&&!e.m.visible&&(e.m.visible=!0,y.push(e.m))}let S=e.getRenderTarget(),C=Y.uCam.value.clone();Y.uCam.value.copy(h.position),e.setRenderTarget(this.mt),e.setClearColor(0,1),e.clear(),e.render(t,h),e.setRenderTarget(S),Y.uCam.value.copy(C);for(let e of _)e.visible=!0;for(let e of y)e.visible=!1}ring(e,t,n,r){this.uWater.uRing.value[this.ri=((this.ri??0)+1)%6].set(e,t,n,r)}small(){let i=(e,n,r)=>this.cover[(t(hu((n+500)/1e3*256),0,255)*256+t(hu((e+500)/1e3*256),0,255))*4+r]/255,s=(e,t)=>du(e)<470&&du(t)<470&&Math.hypot(e-d.x,t-d.z)>6.5,l=(e,t)=>this.place.stones.some(n=>Math.hypot(e-n.c[0],t-n.c[2])<n.r[0]*.9),u=this.q.scatter,m=(e,t)=>{let n=new Ea(1,e),r=new Map,i=n.attributes.position,a=[],o=[],s=[];for(let n=0;n<i.count;n++){let l=[i.getX(n),i.getY(n),i.getZ(n)],u=l.map(e=>e.toFixed(3)).join();if(!r.has(u)){r.set(u,a.length/3);let n=.84+.34*c(l[0]*1.9+t,l[1]*1.9+l[2]*1.3)+(e>1?.22*c(l[0]*4.3+l[1]*2+t,l[2]*4.3-l[1]*3):0);a.push(l[0]*n,l[1]*n,l[2]*n),o.push(...l)}s.push(r.get(u))}let l=new So;return l.setAttribute(`position`,new K(a,3)),l.setAttribute(`normal`,new K(o,3)),l.setIndex(s),l},h=t=>(n,r,a,o,c)=>{let u=t?3:30;for(let d=0;d<u;d++){let u=r+n.f()*o,d=a+n.f()*o,f=n.f(),p=n.f(),m=n.r(0,e),h=n.f(),g=i(u,d,1);if(!s(u,d)||h<g*.85||l(u,d))continue;let _=t?.8+1.5*f*f:.16+.55*f*f*f,v=1,y=t?n.r(.45,.75):.75,x;p<.7?(x=gu([.055,.036,.023],[.125,.084,.052],n.f()),t&&(v=n.r(.95,1.45))):p<.75?x=p>.735?[.36,.33,.28]:gu([.16,.125,.085],[.26,.21,.155],n.f()):p<.8?x=[.17,.1,.07]:(v=2.6+3*n.f(),y=.34,_*=.62,x=gu([.27,.18,.075],[.12,.07,.032],n.f())),c.push(u,b(u,d)+_*y*(t?.02:.15),d,m,_*v,_*y,_*(v>2?.55:.85),n.r(-.35,.35),...x,p>.7&&p<.75?.62:.2)}},g=`in vec4 aA, aB, aC; out vec3 vP, vN, vC, vL; out float vG; vec4 place(){ float far = distance(aA.xyz, uCam); float own = fract(sin(dot(aA.xz, vec2(12.99, 78.23))) * 43758.5) * 9.; if (far < FROM - own || far >= TILL - own) return vec4(0., -1e4, 0., 1.); float fade = 1. - smoothstep(.72, 1., far / RADIUS), c = cos(aA.w), s = sin(aA.w); vec3 p = position * aB.xyz * fade, n = normal / aB.xyz; p.y += p.x * aB.w; vL = position; vN = normalize(vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s)); vC = aC.rgb; vG = aC.w; vP = aA.xyz + vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); return vec4(vP, 1.); }`,_=`in vec3 vP, vN, vC, vL; in float vG; void main(){ float a = vnoise(vL.xy * 3.7 + vC.rg * 90.), b = vnoise(vL.zx * 9. + vC.gb * 70.); vec3 N = normalize(vN + (vec3(a, b, vnoise(vL.yz * 6.)) - .5) * 1.0 + (vec3(vnoise(vL.xy * 17.), vnoise(vL.yz * 19.), vnoise(vL.zx * 18.)) - .5) * .9); vec3 F = normalize(cross(dFdx(vP), dFdy(vP))); if (dot(F, uCam - vP) < 0.) F = -F; N = normalize(mix(N, F, .10)); O = vec4(haze(shade(Skin(vC * (.45 + .6 * a + .5 * b) * mix(1., .6, uWet), vG * .55 + .22 * uWet, .025, 0., smoothstep(-1.1, .5, vL.y), .1), N, vP), vP), 1.); }`,v=(e,t)=>{for(let[n,r]of[[`aA`,4],[`aB`,4],[`aC`,4]])e.setAttribute(n,new ha(new Float32Array(t*r),r).setUsage(pn));return e};this.below(v,m(1,5),g,_),this.scatter(v(m(0,3),7e3),62*u,12,h(!1),{vert:g,frag:_,shadow:null}),this.scatter(v(m(u<1?1:2,8),1500),130*u,20,h(!0),{vert:g,frag:_,shadow:null});{let t=new So,n=[0,0,0],r=[];for(let t=0;t<10;t++)n.push(X(t/10*e),0,Z(t/10*e)),r.push(0,1+(t+1)%10,1+t);t.setAttribute(`position`,new K(n,3)),t.setIndex(r),this.scatter(v(t,1500),90*u,20,h(!0),{transparent:!0,depthWrite:!1,shadow:null,uniforms:{uHeight:this.uGround.uHeight},vert:bu+`in vec4 aA, aB, aC; out vec2 vU; out float vF; vec4 place(){ vU = position.xz; float c = cos(aA.w), s = sin(aA.w); vec2 q = position.xz * aB.xz * 1.75, w = aA.xz + vec2(q.x * c + q.y * s, q.y * c - q.x * s); vF = 1. - smoothstep(.6, 1., distance(aA.xyz, uCam) / RADIUS); return vec4(w.x, ground(w) + .05 + .0012 * distance(aA.xyz, uCam), w.y, 1.); }`,frag:`in vec2 vU; in float vF; void main(){ float r = length(vU); O = vec4(0., 0., 0., .72 * smoothstep(1., .45, r) * vF); }`})}{let d=[],m=[],h=[],_=new o(3),y=u<1?14:21,x=this.mossNear();for(let e=0;e<y;e++){let t=e/(y-1),n=e*2.39996,r=.1+t*.9,i=.33*(1-.6*t)*(1+.2*_.g()),o=[0,r,0],s=a.norm([X(n),.75+t*.9,Z(n)]),c=[-Z(n),0,X(n)],l=y<20?.058:.044,u=d.length/3,f=a.norm(a.cross(c,s)),p=a.norm(a.add(a.mul(f[1]<0?a.mul(f,-1):f,.5),[X(n)*.7,.6,Z(n)*.7])),g=a.norm(a.cross(s,c)),v=a.mad(a.mad(o,s,i),[0,-1,0],i*.16);for(let[e,t]of[[a.mad(o,s,i*.04),0],[a.mad(a.mad(a.mad(o,s,i*.38),c,l),g,.02),1],[v,0],[a.mad(a.mad(a.mad(o,s,i*.38),c,-l),g,.02),-1]])d.push(...e),m.push(...a.norm(a.mad(p,c,t*.55)));h.push(u,u+1,u+2,u,u+2,u+3)}let S=new So;S.setAttribute(`position`,new K(d,3)),S.setAttribute(`normal`,new K(m,3)),S.setIndex(h);let C=(e,r)=>{for(let i=0;i<3;i++){let a=f[i],o=f[i+1],s=o[0]-a[0],c=o[2]-a[2],l=Math.hypot(s,c),u=((e-a[0])*s+(r-a[2])*c)/l,d=n(p[i],p[i+1],t(u/l));if(u>(i?0:-d*.3)&&u<l+(i<2?0:d*.3)&&du((e-a[0])*c-(r-a[2])*s)/l<d*.96)return!0}return!1},w=(n,a,o,u,d)=>{for(let f=0;f<74;f++){let f=a+n.f()*u,p=o+n.f()*u,m=n.f(),h=i(f,p,1),g=n.r(0,e),_=c(f*.1,p*.1+5)*.5+c(f*.31+2,p*.31)*.35,v=n.r(2.2,5.2)*(.6+.5*h)*(1+.55*_),y=t(n.f()*.7+.15+_*.5);if(!s(f,p)||m>r(.25,.85,h+_*.35))continue;let x=b(f,p);C(f,p)||l(f,p)||d.push(f,x-.4,p,g,v*n.r(.8,1.2),v,v*n.r(.8,1.2),n.r(-.6,.6),...gu([.05,.078,.016],[.15,.165,.036],y),.3)}},T={vert:g.replace(`vL = position;`,`vL = position; vH = position.y;`).replace(`out float vG;`,`out float vG, vH;`),frag:`in vec3 vP, vN, vC, vL; in float vG, vH; void main(){ vec3 N = normalize(vN); if (dot(N, uCam - vP) < -.4 * length(uCam - vP)) N = -N; float tip = length(vL.xz) * 3.2; O = vec4(haze(shade(Skin(vC * (.42 + .60 * vH + .46 * max(tip, .25)) * vec3(.92, 1., 1.), .3 + .3 * uWet, .03, 1.1,   .45 + .65 * vH, .6), N, vP), vP), 1.); }`,shadow:null},E=44*u,D={...T,near:E},O={...T,from:E};this.scatter(v(x,1500),E+8,24,w,D),this.scatter(v(S,9e3),185*u,24,w,O);let k=(t,r,i,a,o)=>{if(!(this.place.logGap(r+a/2,i+a/2)>62))for(let s=0;s<74;s++){let s=r+t.f()*a,c=i+t.f()*a,l=t.f(),u=t.r(0,e),d=t.f(),m=t.r(2.6,4.6),h=-99,g=0;for(let e=0;e<3;e++){let t=f[e],r=f[e+1],i=r[0]-t[0],a=r[2]-t[2],o=i*i+a*a,l=((s-t[0])*i+(c-t[2])*a)/o;if(l<0||l>1)continue;let u=n(p[e],p[e+1],l),d=Math.hypot(s-t[0]-i*l,c-t[2]-a*l);d<u*.8&&(g=mu(1-(d/u)**2),h=n(t[1],r[1],l)+u*g)}h<0||this.logMoss(s,c,g)<.3+l*.5||o.push(s,h-1.2,c,u,m,m,m,t.r(-.55,.55),...gu([.05,.082,.016],[.145,.175,.034],d),.3)}};this.scatter(v(x.clone(),800),E+8,24,k,D),this.scatter(v(S.clone(),3500),185*u,24,k,O)}{let t=[],n=[],r=[],a=[];for(let e=0;e<4;e++){let i=e*uu/2;for(let e of[0,1])t.push(X(i)*.035,e*.85,Z(i)*.035),n.push(X(i),0,Z(i)),r.push(.2)}for(let e=0;e<4;e++){let t=e*2,n=(e+1)%4*2;a.push(t,t+1,n,n,t+1,n+1)}for(let e of[-1,1]){let i=t.length/3;for(let i=0;i<=6;i++)for(let a of[-1,0,1]){let o=i/6,s=.21*mu(fu(0,Z(uu*(.06+o*.93))));t.push(e*(.02+o*.72),.85+.2*o-.22*o*o+du(a)*.05,a*s),n.push(-e*.2,1,-a*.3),r.push(1)}for(let e=0;e<6;e++)for(let t=0;t<2;t++){let n=i+e*3+t;a.push(n,n+1,n+3,n+1,n+4,n+3)}}let o=new So;o.setAttribute(`position`,new K(t,3)),o.setAttribute(`normal`,new K(n,3)),o.setIndex(a),this.scatter(v(o,500),240*u,40,(t,n,r,a,o)=>{for(let c=0;c<2;c++){let c=n+t.f()*a,u=r+t.f()*a,d=t.r(0,e),f=t.r(3,7),p=t.f();!s(c,u)||i(c,u,2)>.85||l(c,u)||p>.55||this.place.logGap(c,u)<46||o.push(c,b(c,u)-.3,u,d,f,f,f,t.r(-.15,.15),...gu([.055,.13,.018],[.12,.2,.035],t.f()),.45)}},{vert:g,frag:`in vec3 vP, vN, vC, vL; in float vG; void main(){ vec3 N = normalize(vN); if (dot(N, uCam - vP) < 0.) N = -N; float v = smoothstep(.02, .0, abs(vL.z)) * step(.8, vL.y); O = vec4(haze(shade(Skin(vC * (1. + .4 * v) * mix(.7, 1.1, vnoise(vL.xz * 30.)), vG, .035, .85, .9, .3), N, vP), vP), 1.); }`,shadow:null})}let y=new So;y.setAttribute(`position`,new K([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),y.setIndex([0,1,2,0,2,3]);let x=new Map,S=new o(77),C=(e,t,n,r)=>{let i=hu(e[0]/40)+`,`+hu(e[2]/40),a=x.get(i);a||x.set(i,a=[]),a.push(e[0],e[1],e[2],r,t[0],t[1],t[2],n,S.f(),S.f(),0,0)};for(let e of this.place.blades)for(let t=0;t<9;t++){let n=t?S.r(.22,.97):.995,r=j(e.pts,n),i=S.chance(.5)?1:-1,o=e.w*A(n)*.85;C(a.mad(r,e.side,i*o),a.norm([e.side[0]*i,.5,e.side[2]*i]),S.r(.22,.72),1)}for(let e of this.place.leaves){let t=k(e);for(let n=0;n<22;n++){let n=S.r(-.6,.62),r=S.r(-.42,.42)*(e.kind===`dandelion`?.55:1),i=O(e,n,r);C([0,1,2].map(a=>e.c[a]+t.X[a]*n*e.L+t.Z[a]*r*e.W+t.Y[a]*i),t.Y,S.r(.25,1.15),e.flex)}}for(let e of this.place.tansy.fronds)for(let t=0;t<14;t++){let t=S.f();C([e.p[0]+X(e.a)*e.L*t+S.r(-6,6),e.p[1]+e.L*(e.up*t-.42*t*t)+.5,e.p[2]+Z(e.a)*e.L*t+S.r(-6,6)],[0,1,0],S.r(.25,.6),1)}for(let e=0;e<5200;e++){let e=S.r(-330,330),t=S.r(-330,330);i(e,t,1)>.5&&C([e,b(e,t)+S.r(1.5,4),t],[0,1,0],S.r(.14,.34),0)}this.drops=this.scatter(v(y,2600),185*u,40,(e,t,n,r,i)=>{let a=x.get(hu((t+1)/40)+`,`+hu((n+1)/40));if(a)for(let e of a)i.push(e)},{vert:wu,frag:Tu,shadow:null})}mossNear(){let e=[],t=[],n=[],r=new o(5),i=this.q.detail<1?30:42;for(let r=0;r<5;r++)for(let i=0;i<4;i++){let a=i*uu/2,o=.022*(1-r*.15);if(e.push(X(a)*o,r/4*.96,Z(a)*o),t.push(X(a),.1,Z(a)),r<4){let e=r*4+i,t=r*4+(i+1)%4;n.push(e,e+4,t,t,e+4,t+4)}}for(let o=0;o<i;o++){let s=o/(i-1),c=o*2.39996+.25*r.g(),l=.4*(1-.56*s)*(1+.16*r.g()),u=.04*(1-.35*s),d=[X(c),0,Z(c)],f=[-Z(c),0,X(c)],p=.55+s*.8,m=e.length/3,h=[0,.06+s*.9,0];for(let n=0;n<=3;n++){let r=p-n/3*.95*(1-.55*s),i=[d[0]*X(r),Z(r),d[2]*X(r)],o=[-d[0]*Z(r),X(r),-d[2]*Z(r)],c=u*[.55,1,.62,.04][n];n&&(h=a.mad(h,i,l/3));for(let n of[-1,0,1])e.push(...a.mad(a.mad(h,f,c*n),o,du(n)*c*.55)),t.push(...a.norm(a.mad(o,f,-n*.7)))}for(let e=0;e<3;e++)for(let t=0;t<2;t++){let r=m+e*3+t;n.push(r,r+3,r+1,r+1,r+3,r+4)}}let s=new So;return s.setAttribute(`position`,new K(e,3)),s.setAttribute(`normal`,new K(t,3)),s.setIndex(n),s}sift(e){let t=this.sand;if(Math.hypot(e.x-t.at[0],e.y-t.at[1],e.z-t.at[2])<2.5)return;t.at=[e.x,e.y,e.z];let n=t.m.geometry.attributes,r=[];for(let n of t.G){let t=(n[0]-e.x)**2+(n[1]-e.y)**2+(n[2]-e.z)**2;t<1e3&&r.push([t,n])}r.sort((e,t)=>e[0]-t[0]);let i=pu(r.length,2600);for(let e=0;e<i;e++){let t=r[e][1];for(let r=0;r<4;r++)n.aA.array[e*4+r]=t[r],n.aB.array[e*4+r]=t[4+r],n.aC.array[e*4+r]=t[8+r]}t.m.geometry.instanceCount=i;for(let e of[`aA`,`aB`,`aC`])n[e].needsUpdate=!0}scatter(e,t,n,r,i){let a={m:this.put(cu(e,{...i,defines:{RADIUS:t.toFixed(1),FROM:(i.from??-1).toFixed(1),TILL:(i.near??1e5).toFixed(1)}})),radius:t,cell:n,gen:r,cache:new Map,key:``,max:e.attributes.aA.count};return this.scatters.push(a),a}meadow(){let t=new o(9),n={p:[],n:[],c:[],m:[],u:[],i:[]};for(let r=0;r<this.q.meadow;r++){let r=t.r(0,e),i=455+700*t.f()**1.5,a=fu(du(X(r)),du(Z(r))),o=X(r)*i/a,s=Z(r)*i/a,c=t.r(0,e),l=t.r(120,330),u=l*t.r(.1,.6),d=b(o,s)-2,f=[X(c),0,Z(c)];this.bladeOf(n,{pts:[[o,d,s],[o+f[0]*u*.15,d+l*.5,s+f[2]*u*.15],[o+f[0]*u*.5,d+l*.85,s+f[2]*u*.5],[o+f[0]*u,d+l*(1-u/l*.4),s+f[2]*u]],w:t.r(2,4.4)*(i>700?1.6:1),side:[-f[2],0,f[0]],strip:t.chance(.18)?11:7+t.i(4),twist:t.r(-.5,.5),v:t.f()},5)}let r=new Vi;r.setAttribute(`position`,new K(n.p,3)),r.setAttribute(`normal`,new K(n.n,3)),r.setAttribute(`aCol`,new K(n.c,3)),r.setAttribute(`aMat`,new K(n.m,4)),r.setAttribute(`aTex`,new K(n.u,3)),r.setIndex(n.i),this.put(cu(r,{vert:Su,frag:Cu,uniforms:this.uFlora,shadow:null}),3)}update(e,t){let n=e.position,r=this.fr??=new ya;r.setFromProjectionMatrix(this.pm??=new or().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(this.pm);for(let e of this.group.children)e.userData.keep||(e.visible=this.under.includes(e)?t||e===this.nestMesh:!t);if(t){this.sift(n);return}let i=[0,0,0],a=this.bx??=new ii;for(let e=0;e<12;e++)for(let t=0;t<12;t++){let o=-450+t*75,s=-450+e*75;if(a.min.set(o,-22,s),a.max.set(o+75,40,s+75),!r.intersectsBox(a))continue;let c=a.distanceToPoint(n),l=c<45*this.q.detail?0:c<190*this.q.detail?1:2,u=this.lods[l].geometry.attributes.aAt;u.array[i[l]*2]=o,u.array[i[l]++*2+1]=s}this.lods.forEach((e,t)=>{e.geometry.instanceCount=i[t],e.visible=i[t]>0,e.geometry.attributes.aAt.needsUpdate=!0});for(let e of this.tiles)e.m.visible=e.l===2||(e.s.center.distanceTo(n)-90<170*this.q.detail?0:1)===e.l;let s=Y.uDew.value>.03||Y.uWet.value>.25;this.drops.m.visible=s;for(let e of this.scatters){if(!e.m.visible)continue;let t=hu(n.x/e.cell),r=hu(n.z/e.cell),i=t+`,`+r;if(i===e.key)continue;e.key=i;let a=e.m.geometry.attributes,s=Math.ceil(e.radius/e.cell),c=0,l=[];for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){let a=Math.hypot(fu(0,du(i)-1),fu(0,du(n)-1))*e.cell;a<e.radius&&l.push([a,t+i,r+n])}l.sort((e,t)=>e[0]-t[0]);for(let[,t,n]of l){let r=t*4096+n,i=e.cache.get(r);i||(i=[],e.gen(new o(t*7349+n*9151+e.cell),t*e.cell,n*e.cell,e.cell,i),e.cache.set(r,i),e.cache.size>900&&e.cache.delete(e.cache.keys().next().value));for(let t=0;t<i.length&&c<e.max;t+=12,c++)for(let e=0;e<4;e++)a.aA.array[c*4+e]=i[t+e],a.aB.array[c*4+e]=i[t+4+e],a.aC.array[c*4+e]=i[t+8+e]}e.m.geometry.instanceCount=c;for(let e of[`aA`,`aB`,`aC`])a[e].clearUpdateRanges(),a[e].addUpdateRange(0,c*4),a[e].needsUpdate=!0}}},Su=`in vec3 aCol, aTex; in vec4 aMat; out vec3 vP, vN, vC, vT; out vec4 vM; vec4 place(){ vP = position + sway(position, aMat.z); vN = normal; vC = aCol; vT = aTex; vM = aMat; return vec4(vP, 1.); }`,Cu=`in vec3 vP, vN, vC, vT; in vec4 vM; uniform sampler2D tStrips;
void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP), c = vC; if (dot(N, V) < 0.) N = -N; float d = distance(vP, uCam), tr = vM.y; if (vT.z > -.5) { vec2 u = vec2((vT.z + .06 + vT.x * .88) / 16., vT.y); vec3 t = texture(tStrips, u).rgb; if (vT.z < 11.) t = mix(t, vec3(.085, .165, .022) * (.6 + 1.2 * dot(t, vec3(.33))/.12*.5), .45);
    float k = 1. - smoothstep(30., 170., d); if (vT.z < 12.5) { float w9 = fract(vT.x * 9. + .5) - .5, ve = abs(w9), rib = smoothstep(.05, .3, ve); tr *= .55 + .9 * rib;
      if (k > .02) { float fi = vnoise(vec2(vT.x * 46., vP.y * .35 + vP.x * .2)), ce = vnoise(vec2(vT.x * 90., (vP.y + vP.x) * 2.6)), mid = (vT.x - .5) / .035, m1 = max(0., 1. - mid * mid * .3); m1 *= m1; t *= mix(1., (.74 + .30 * fi + .28 * ce) * (1.28 - .45 * rib) * (1. + .55 * m1), k); tr *= 1. - .5 * m1; vec3 S = normalize(cross(N, vec3(0., 1., .01))); N = normalize(N + (S * (4. * w9 * (1. - 2. * ve) * .84 * 2. + mid * m1 * 1.1) + (vec3(ce, fi, ce) - .5) * .22) * k); } } c *= t; }
  else c *= .82 + .36 * vnoise(vP.xz * 3.1 + vP.y * 2.3); O = vec4(haze(shade(Skin(c, vM.x + .2 * uWet, .035, tr, mix(.42, 1., smoothstep(-4., 70., vP.y)), vM.w), N, vP), vP), 1.); }`,wu=`in vec4 aA, aB, aC; out vec2 vU; out vec3 vP, vX, vY, vZ; out float vR; vec4 place(){ float am = max(uDew, clamp(uWet * 1.6 - .25, 0., 1.) * step(aC.x, .7)), g = clamp((am - aC.x * .55) / .4, 0., 1.), f = 1. - smoothstep(.75, 1., distance(aA.xyz, uCam) / RADIUS); vR = aB.w * g * f; vec3 c = aA.xyz + sway(aA.xyz, aA.w) + aB.xyz * vR * .62; vZ = normalize(uCam - c); vX = normalize(cross(vec3(0., 1., 0.), vZ)); vY = cross(vZ, vX); vU = position.xy; vP = c + (vX * position.x + vY * position.y) * vR; return vec4(vP, 1.); }`,Tu=`in vec2 vU; in vec3 vP, vX, vY, vZ; in float vR; void main(){ float r = dot(vU, vU); if (r > 1. || vR < .015) discard; vec3 n = vec3(vU, sqrt(1. - r)), N = vX * n.x + vY * n.y + vZ * n.z, V = vZ, I = -V, T = refract(I, N, .75), Q = normalize(T - 1.15 * N * dot(T, N) * step(0., 1.) + T * .4); Q = normalize(reflect(-Q, V) * vec3(1.)); Q = normalize(I * .55 - N * .95); float f = .02 + .98 * pow(1. - n.z, 5.), sh = sunlight(vP, vec3(0, 1, 0)); vec3 c = around(Q) * .92 * mix(1., .45, smoothstep(.55, 1., r)); c = mix(c, around(reflect(I, N)), f); vec3 H = normalize(V + uSun); c += uSunCol * sh * pow(max(0., dot(N, H)), 260.) * 7.; c += uSunCol * sh * pow(max(0., dot(N, normalize(V * .6 - uSun))), 14.) * .55; O = vec4(haze(c, vP), 1.); }`,{cos:Eu,sin:Du,PI:Ou}=Math,ku=class{constructor(e=5){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.g=new o(e),this.k=1}v(e,t,n,r,i=.4,a=.3,o=-1,s=0){return this.p.push(...e),this.n.push(...t),this.c.push(n[0],n[1],n[2],r),this.m.push(i,a,o,s),this.p.length/3-1}skin(n,r,i,o,s,c={}){this.k<1&&(r=Math.max(3,Math.round(r*this.k)),i=Math.max(4,Math.round(i*this.k)));let l=this.p.length/3,u=.004;for(let l=0;l<=r;l++)for(let d=0;d<=i;d++){let f=l/r,p=d/i*e,m=t(f,.006,.994),h=o(f,p),g=a.sub(o(Math.min(1,m+u),p),o(Math.max(0,m-u),p)),_=a.sub(o(m,p+.02),o(m,p-.02)),v=a.norm(a.cross(g,_));c.flip&&(v=a.mul(v,-1)),this.v(h,v,typeof s==`function`?s(f,p,h):s,n,c.gloss,c.fuzz,c.map?f:-1,c.map?d/i:0)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=l+e*(i+1)+t;this.i.push(n,n+1,n+i+1,n+1,n+i+2,n+i+1)}return this}ball(e,t,n,r,i,a,o={}){return this.skin(e,r,i,(e,r)=>{let i=e*Ou,a=Du(i),s=[-Eu(i),a*Eu(r),a*Du(r)];return o.warp&&(s=o.warp(s)),[t[0]+s[0]*n[0],t[1]+s[1]*n[1],t[2]+s[2]*n[2]]},a,o)}limb(e,t,n,r,i={}){let a=typeof n==`function`?n:()=>n,o=i.over??.55,s=(i.from??0)-a(0)*o;t+=(a(0)+a(1))*o;let c=i.bow??0,l=i.y??0;return this.skin(e,i.nu??9,i.na??8,(e,n)=>{let r=i.cap??.055,o=e<r?Math.sqrt(Math.max(0,1-((r-e)/r)**2)):e>1-r?Math.sqrt(Math.max(0,1-((e-1+r)/r)**2)):1,u=a(e)*Math.max(.02,o);return[s+e*t,l+c*4*e*(1-e)+u*Eu(n),u*Du(n)*(i.flat??1)]},r,i)}rod(e,t,n,r,i,o={}){let s=a.dist(t,n),c=a.mul(a.sub(n,t),1/s),l=a.flat(o.up??[0,1,0],c,[1,0,0]),u=a.cross(c,l),d=typeof r==`function`?r:()=>r;return this.skin(e,o.nu??6,o.na??7,(e,n)=>{let r=e<.1?Math.sqrt(Math.max(0,1-((.1-e)/.1)**2)):e>.9?Math.sqrt(Math.max(0,1-((e-.9)/.1)**2)):1,i=d(e)*Math.max(.02,r);return a.mad(a.mad(a.mad(t,c,e*s),l,i*Eu(n)),u,i*Du(n)*(o.flat??1))},i,o)}spike(e,t,n,r,i,o,s=0){let c=a.flat([.3,.8,.5],n),l=a.cross(n,c),u=a.mad(a.mad(t,n,r),c,s*r),d=[c,a.add(a.mul(c,-.5),a.mul(l,.87)),a.add(a.mul(c,-.5),a.mul(l,-.87))].map(r=>this.v(a.mad(t,r,i),a.norm(a.add(r,a.mul(n,.3))),a.mul(o,.72),e,.05,.5)),f=this.v(u,n,a.mul(o,.8),e,.05,.5);this.i.push(d[0],d[1],f,d[1],d[2],f,d[2],d[0],f)}furLimb(t,n,r,i,o,s,c,l={}){let u=this.g;for(let d=0;d<i;d++){let i=u.r(l.a??.04,l.b??.97),d=u.r(0,e),f=r(i)*.96,p=u.r(.25,.75),m=a.norm([p*1.3,Eu(d),Du(d)]);this.spike(t,[(l.from??0)+i*n,f*Eu(d),f*Du(d)],m,o*u.r(.6,1.35),s,typeof c==`function`?c(i,d):c,-.15)}}furBall(t,n,r,i,o,s,c,l={}){let u=this.g;for(let d=0;d<i;d++){let i=Math.acos(u.r(-1,1)),d=u.r(0,e),f=Du(i),p=[-Eu(i),f*Eu(d),f*Du(d)],m=a.norm([p[0]/r[0],p[1]/r[1],p[2]/r[2]]);if(l.keep&&!l.keep(p))continue;let h=p;l.warp&&(p=l.warp(p)),this.spike(t,[n[0]+p[0]*r[0]*.985,n[1]+p[1]*r[1]*.985,n[2]+p[2]*r[2]*.985],a.norm(a.add(m,l.lean??[-.9,0,0])),o*u.r(.5,1.4),s,typeof c==`function`?c(h):c,-.1)}}geometry(){let e=new So;return e.setAttribute(`position`,new K(this.p,3)),e.setAttribute(`normal`,new K(this.n,3)),e.setAttribute(`aCol`,new K(this.c,4)),e.setAttribute(`aMat`,new K(this.m,4)),e.setIndex(this.i),e}get tris(){return this.i.length/3}},Au=`
uniform sampler2D uBones; in vec4 aCol, aMat; in float aRow; out vec3 vP, vN, vC, vL; out vec4 vM; out vec4 vX;
vec4 place(){ int b = int(aCol.w + .5) * 3, r = int(aRow + .5); vec4 A = texelFetch(uBones, ivec2(b, r), 0), B = texelFetch(uBones, ivec2(b + 1, r), 0), C = texelFetch(uBones, ivec2(b + 2, r), 0); vX = texelFetch(uBones, ivec2(PARTS * 3, r), 0);
  vec4 p = vec4(position, 1.); vP = vec3(dot(A, p), dot(B, p), dot(C, p)); vN = vec3(dot(A.xyz, normal), dot(B.xyz, normal), dot(C.xyz, normal)); vC = aCol.rgb; vM = aMat; vL = position; return vec4(vP, 1.); }`,ju=`
in vec3 vP, vN, vC, vL; in vec4 vM, vX; uniform sampler2D uMap; uniform float uHasMap;
void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < -.25) N = -N; vec3 c = vC; float gloss = vM.x, fuzz = vM.y;
  if (uHasMap > .5 && vM.z >= 0.) { vec4 t = texture(uMap, vM.zw); c *= t.rgb; gloss *= t.a; }
  float g = vnoise(vL.xz * 9. + vL.y * 7.) * .6 + vnoise(vL.xy * 31.) * .4; if (CHITIN > 0) g = .5 + (vnoise(vL.xz * 5. + vL.y * 1.7) - .5) * .4; c *= .78 + .44 * g;
  if (gloss < .85 && CHITIN == 0) N = normalize(N + (vec3(vnoise(vL.yz * 24.), vnoise(vL.zx * 24. + 7.), vnoise(vL.xy * 24. + 3.)) - .5) * .28 * (1. - gloss));
  float ao = 1.;
  if (CHITIN > 0) { float near = 1. - smoothstep(16., 60., distance(vP, uCam));
    if (gloss > .94) { vec2 h = vL.xy * (fuzz * 100.), r = vec2(1., 1.732), a = mod(h, r) - r * .5, b = mod(h - r * .5, r) - r * .5, g2 = dot(a, a) < dot(b, b) ? a : b; float e = length(g2); N = normalize(N + dFdx(vP) * 0. + (vec3(g2.x, g2.y, 0.)) * .5 * near); c *= mix(1., mix(1.35, .45, smoothstep(.25, .55, e)), near); gloss = .86; fuzz = 0.; }
    else { vec3 q = vL * 34.; float a1 = vnoise(q.xz + q.y * .37), a2 = vnoise(q.xz * 1.13 - q.y * .41 + 9.), a3 = vnoise(q.zx * .93 + q.y * .29 + 4.); N = normalize(N + (vec3(a1, a2, a3) - .5) * .26 * near); gloss *= .82 + .30 * a2 * near; c *= 1. + (a1 - .5) * .5 * near; } }
  c = mix(c, vec3(.75, .74, .70), vX.x); gloss = mix(gloss, .25, vX.x); c *= vX.y; 
  Skin s = Skin(c, clamp(gloss + uWet * .12, 0., .97), gloss > .7 ? .055 : .035, 0., mix(1.0, 1.45, smoothstep(-.8, .4, N.y)), fuzz); vec3 o = shade(s, N, vP); o += vC * vX.z; O = vec4(haze(o, vP), 1.); }`,Mu=class{constructor(e,t,n,r,i,{map:a=null,shadow:o=`b`,chitin:s=0}={}){this.parts=t,this.max=i,this.w=t*3+1,this.data=new Float32Array(this.w*i*4),this.tex=new ma(this.data,this.w,i,ct,$e),this.tex.needsUpdate=!0,this.n=0,this.lists=[[],[]],this.off=[0,0,0],this.mesh=[n,r].map(n=>{if(!n)return null;let r=n.geometry();r.setAttribute(`aRow`,new ha(new Float32Array(i),1));let c=cu(r,{vert:Au,frag:ju,defines:{PARTS:t,CHITIN:s},uniforms:{uBones:{value:this.tex},uMap:{value:a},uHasMap:{value:+!!a}},shadow:o});return c.visible=!1,e.add(c),c})}begin(){this.n=0,this.lists[0].length=this.lists[1].length=0}add(e,t=[0,1,0,0]){if(this.n>=this.max)return-1;let n=this.n++;return this.lists[this.mesh[e]?e:0].push(n),this.data.set(t,(n*this.w+this.parts*3)*4),n}bone(e,t,n,r,i,a,o=1,s=o,c=s){let l=this.data,u=(e*this.w+t*3)*4;for(let e=0;e<3;e++)l[u+e*4]=r[e]*o,l[u+e*4+1]=i[e]*s,l[u+e*4+2]=a[e]*c,l[u+e*4+3]=n[e]+this.off[e]}end(){this.n&&(this.tex.needsUpdate=!0),this.mesh.forEach((e,t)=>{if(!e)return;let n=this.lists[t],r=e.geometry.attributes.aRow;e.visible=n.length>0,e.geometry.instanceCount=n.length,n.length&&(r.array.set(n),r.needsUpdate=!0)})}},Nu=class{constructor(e,t,{stride:n=2,lift:r=.5}={}){this.rest=e,this.group=t,this.stride=n,this.lift=r,this.f=e.map(()=>({p:null,from:null,to:null,s:1})),this.turn=0}reset(){for(let e of this.f)e.p=null}carry(e,t){for(let n of this.f)n.p&&(n.p=a.add(n.p,e),n.from&&=a.add(n.from,e),n.to=a.add(n.to,e),n.s>=1&&(n.p=n.to=t(n.p)))}step(e,n,r,i,o,s,c,l){let u=this.stride*s,d=t(u/Math.max(Math.abs(c),3)*.5,.035,.22),f=[0,0];return this.f.forEach((e,t)=>{e.s<1&&f[this.group[t]]++}),this.f.forEach((t,p)=>{let[m,h]=this.rest[p],g=a.mad(a.mad(n,r,m*s),o,h*s);if(!t.p||a.dist(t.p,g)>u*5){t.p=t.to=l(g),t.s=1;return}if(t.s<1){t.s=Math.min(1,t.s+e/d);let n=t.s*t.s*(3-2*t.s);t.p=a.mad(a.lerp(t.from,t.to,n),i,Du(t.s*Ou)*this.lift*s)}else{let e=a.dist(t.p,g);e>u*.5&&(f[1-this.group[p]]===0||e>u*1.1)&&(t.from=t.p,t.to=l(a.mad(g,r,Math.sign(c||0)*u*.45)),t.s=0,f[this.group[p]]++)}}),this.f}};function Pu(e,n,r,i,o,s){let c=a.sub(n,e),l=a.flat(c,r,[1,0,0]),u=a.dot(c,l),d=a.dot(c,r),f=.32,p=i[0],m=Math.sqrt(i[1]**2+i[2]**2+2*i[1]*i[2]*Eu(f)),h,g,_,v=o;for(let e=0;e<12&&(h=u-Du(v)*i[3],g=d+Eu(v)*i[3],_=Math.hypot(h,g),!(_<(p+m)*.985));e++)v+=.13;if(_<Math.abs(p-m)*1.03){let e=Math.abs(p-m)*1.03/(_||1);h*=e,g*=e,_*=e}_=Math.min(_,(p+m)*.995);let y=Math.atan2(g,h),b=Math.acos(t((p*p+_*_-m*m)/(2*p*_),-1,1)),x=a.cross(l,r),S=e=>[0,1,2].map(t=>l[t]*Eu(e)+r[t]*Du(e)),C=(e,t,n)=>{let r=S(n);return s(e,t,r,S(n+Ou/2),x),r},w=C(0,e,y+b),T=a.mad(e,w,p),E=a.add(a.add(e,a.mul(l,h)),a.mul(r,g)),D=a.sub(E,T),O=Math.atan2(a.dot(D,r),a.dot(D,l)),k=Math.asin(t(i[2]*Du(f)/m,-1,1)),A=C(1,T,O+k),j=a.mad(T,A,i[1]),ee=C(2,j,O+k-f),M=a.mad(j,ee,i[2]),N=a.sub(n,M);C(3,M,Math.atan2(a.dot(N,r),a.dot(N,l)))}var{cos:Fu,sin:Iu,PI:Lu,abs:Ru,max:zu,min:Bu}=Math,Vu=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Hu=[.31,.185,.088],Uu=[.034,.014,.008],Wu=[.17,.066,.022],Gu=[.62,.47,.27],Ku=[[5.4,2.5,4.3,6.3],[5,2.3,3.7,5.7],[3.5,1.5,2.1,3.3],[4.8,2,3.3,4.9]],qu=[[1.75,1.25],[.7,1.5],[-.35,1.5],[-1.35,1.25]],Ju=[[11.6,5.4],[6.2,9.6],[-2.6,7.2],[-9.4,6.4]],Yu=e=>.5-.13*e+.13*Iu(e*Lu)**.8,Xu=e=>.37+.05*Iu(e*Lu),Zu=e=>.355-.1*e+.035*Iu(e*Lu),Qu=e=>.235-.11*e-.04*r(.62,.7,e),$u=(e,n,i)=>{let a=c(n*1.7+i,e*5)*.05,o=zu(r(.7,.8,e+a)*(i===1?.4:1),i===0?r(.38,.46,e+a)*(1-r(.55,.62,e+a))*.75:(1-r(.08,.2,e+a))*.55);return Vu(Vu(Hu,Wu,i===0?.55:.2),Uu,t(o*.92))},ed=e=>{let t=e[0],n=1+.17*Math.exp(-(((t-.42)/.3)**2))-.2*r(-.1,-1,t);return[t,e[1]*(1+.12*Math.exp(-(((t-.3)/.5)**2)))*(e[1]<0?.86:1),e[2]*n*(1-.07*e[1])]},td=e=>{let t=e[0],n=1-.42*r(.05,.8,t),i=e[1]>0?1-.1*Math.exp(-((t+.25)**2+(e[2]*2.4)**2)*16)-.12*r(.35,.5,t)*(1-r(.5,.62,t)):.5;return[t,e[1]*i,e[2]*n]};function nd(){let n=new Uint8Array(512*512*4);for(let i=0;i<512;i++)for(let a=0;a<512;a++){let o=a/512,s=-Fu(o*Lu),c=i/512*e,u=Iu(o*Lu)*Fu(c),d=Iu(o*Lu)*Iu(c),f=l(s*5+3,d*5+u*3,4),p=l(s*22,d*22+u*9,3),m=r(-.25,.15,u),h=Vu([.125,.058,.022],[.36,.225,.105],t(.42+f*1.5+p*1.1)),g=(.6-.52*r(.35,-1,s)+.055*Iu(s*17+1)*(1-r(.35,.6,s)))*(1-.55*r(.3,.72,s))-Ru(d)+p*.03,_=r(-.01,.035,g)*m;h=Vu(h,Vu([.04,.015,.007],[.12,.046,.017],t(.5+f*1.7+p*.6)),_*.94),h=Vu(h,[.66,.5,.28],(r(-.05,-.012,g)-r(-.012,.02,g))*m*(1-r(.55,.8,s))*.8);for(let e=0;e<5;e++){let t=s+.12+e*.17;h=Vu(h,[.045,.017,.008],r(.03,0,Ru(t+Ru(d)*.35))*_*r(.02,.1,Ru(d))*.55)}let v=0,y=(e,t,n,i)=>{for(let a of t?[-1,1]:[1])v=zu(v,r(1.12,.72,Math.hypot((s-e)/n,(d-a*t)/i)+p*.35))};y(.56,0,.13,.036),y(.36,0,.085,.042),y(.17,0,.1,.034),y(-.03,0,.06,.024),y(-.2,0,.045,.018),y(.4,.115,.036,.055),y(.385,.215,.036,.042),y(.37,.3,.03,.03),y(.08,.26,.03,.02),y(-.12,.22,.025,.018),y(-.3,.16,.02,.016),h=Vu(h,[.86,.8,.66],v*m*.96),h=Vu(h,Vu([.1,.055,.028],[.62,.5,.3],r(.06,.02,Ru(Ru(d)-.22))*r(.5,.2,Ru(s))),1-r(-.75,-.45,u));let b=t(.82+p*.5,0,1),x=(i*512+a)*4;for(let e=0;e<3;e++)n[x+e]=t(h[e]*(1+p*.35))**.5*255;n[x+3]=b*255}for(let e=0;e<n.length;e+=4)for(let t=0;t<3;t++)n[e+t]=(n[e+t]/255)**2*255;let i=new Uint16Array(512*512*4);for(let e=0;e<i.length;e++)i[e]=Ci.toHalfFloat(n[e]/255);let a=new ma(i,512,512,ct,et);return a.wrapT=Re,a.minFilter=Ke,a.magFilter=We,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var rd={parts:40,leg:2,palp:34,jaw:38};function id(e){let n=new ku(11),i=e?1:.45,o=e=>zu(5,Math.round(e*i)),s=t=>e?t:0,l=[2.75,1.45,2.25],u=[0,.1,0];n.ball(0,u,l,o(30),o(32),(e,n,i)=>{let a=Ru(i[2])/2.2,o=r(.5,.08,a+c(i[0]*2,i[2]*3)*.12)*.75+r(.72,.95,a)*.55;return Vu(Vu(Hu,Wu,.45),Uu,t(o))},{warp:td,gloss:.52,fuzz:.5}),n.ball(0,[-.1,-.55,0],[1.75,.5,1.25],o(12),o(14),[.05,.022,.011],{gloss:.5,fuzz:.4}),n.furBall(0,u,l,s(1900),.4,.014,e=>Vu(Gu,[.7,.6,.45],n.g.f()),{warp:td,keep:e=>e[1]>-.1,lean:[.7,.1,0]});for(let[e,t,r,i]of[[2.52,.78,.26,.15],[2.36,1.02,.23,.155],[2.36,.56,.8,.115],[2.22,.66,.9,.115]])for(let a of[-1,1])n.ball(0,[e,t,r*a],[i,i,i],o(10),o(10),[.006,.005,.005],{gloss:.97,fuzz:0});Ku.forEach((e,t)=>{for(let e of[-1,1]){let[r,i]=qu[t],s=a.norm([Ju[t][0],1.2,Ju[t][1]*e]),c=[r*.72,-.42,i*.62*e];n.skin(0,o(6),o(9),(e,t)=>{let n=a.mad(c,s,e*1.35-.2),r=s,i=a.flat([0,1,0],r),o=a.cross(r,i),l=.58*Math.sqrt(zu(.02,1-(2*e-1)**4));return a.add(n,a.add(a.mul(i,l*Fu(t)),a.mul(o,l*Iu(t))))},Vu(Hu,Uu,.35),{gloss:.5,fuzz:.5})}});let d=[4.35,3.15,3.45],f=[-3.75,.55,0];n.ball(1,f,d,o(56),o(64),[1,1,1],{warp:ed,map:!0,gloss:.46,fuzz:.55}),n.furBall(1,f,d,s(4200),.34,.013,e=>n.g.f()<.7?Vu(Gu,[.75,.66,.5],n.g.f()):Uu,{warp:ed,lean:[-1.1,.1,0]});for(let[e,t,r]of[[-7.35,.26,.9],[-7.6,.2,.75]])for(let i of[-1,1])n.ball(1,[e,-.62-(e<-7.5?-.16:0),t*i],[r*.55,.24,.22],o(8),o(9),Vu(Wu,Uu,.4),{gloss:.3,fuzz:.7});n.limb(1,.9,e=>.34-.1*e,Vu(Hu,Uu,.5),{from:-.45,na:o(9),nu:5}),Ku.forEach((t,i)=>{for(let c of[0,1]){let l=rd.leg+(i*2+c)*4,u=i===2?.88:i?.96:1.04,d=o(10),f=[Yu,Xu,Zu,Qu];t.forEach((t,i)=>{let c=e=>f[i](e)*u;n.limb(l+i,t,c,(e,t)=>i===3?Vu(Vu(Hu,Wu,.2),Uu,zu(r(.24,.32,e)*(1-r(.4,.48,e)),r(.56,.64,e)*(1-r(.7,.76,e)),r(.9,.98,e))*.92):$u(e,t,i),{na:d,nu:o(i===3?20:16),gloss:.5,fuzz:.55}),n.furLimb(l+i,t,c,s([420,170,360,330][i]),[.34,.32,.36,.22][i],.0115,e=>n.g.f()<.55?Vu(Gu,Hu,n.g.f()):Uu);let p=e?[7,2,11,6][i]:0;for(let e=0;e<p;e++){let r=.15+.75*(e+.5)/p,o=e*2.4+.4;n.spike(l+i,[r*t,c(r)*Fu(o)*.9,c(r)*Iu(o)*.9],a.norm([.9,Fu(o),Iu(o)]),[.9,.8,1.15,.75][i],.042,[.035,.018,.01])}if(i===3&&e)for(let e of[-1,1])n.spike(l+3,[t*.985,0,.03*e],a.norm([.8,-.6,.25*e]),.24,.03,[.02,.012,.01],-.5)})}});for(let e of[0,1]){let t=rd.palp+e*2;n.limb(t,1.7,e=>.24-.04*e,(e,t)=>$u(e,t,1),{na:o(8),nu:o(8),fuzz:.6}),n.limb(t+1,1.9,e=>.2-.04*e,(e,t)=>$u(e,t,2),{na:o(8),nu:o(9),fuzz:.6}),n.furLimb(t,1.7,e=>.23,s(50),.3,.013,Gu),n.furLimb(t+1,1.9,e=>.19,s(90),.34,.013,e=>n.g.f()<.5?Gu:Uu);let i=rd.jaw+e;n.ball(i,[0,-.62,0],[.42,.92,.4],o(14),o(14),(e,t,n)=>Vu(Vu(Wu,Uu,.55),Uu,r(-.4,-1.3,n[1])),{gloss:.72,fuzz:.2}),n.furBall(i,[0,-.62,0],[.42,.92,.4],s(110),.26,.012,Gu,{lean:[.3,-.8,0]})}return n}var ad=[.016,.012,.01],od=[.7,.64,.54],sd=[.13,.1,.075],cd=[[1.28,.72,.82,1.1],[1.1,.58,.66,.98],[1.12,.52,.66,1.05],[1.22,.6,.86,1.22]],ld=[[.78,.62],[.3,.72],[-.22,.72],[-.72,.6]],ud=[[2.75,1.45],[1.45,2.25],[-1,2.35],[-2.55,1.75]],dd=e=>{let t=e=>Math.sign(e)*Ru(e)**.72,n=e[0];return[t(n),e[1]>0?t(e[1])*(1-.36*r(.15,-1,n)):e[1]*.55,t(e[2])*(1-.1*r(0,1,n)-.16*r(0,-1,n))]},fd=e=>[e[0],e[1]*(e[1]<0?.8:1),e[2]*(1+.1*Math.exp(-(((e[0]-.1)/.5)**2))-.16*r(-.3,-1,e[0]))];function pd(t){let n=new ku(23),r=t?1:.5,i=e=>zu(5,Math.round(e*r)),o=e=>t?e:0,s=e=>Vu(e,sd,n.g.f()*.22),c=[1.42,.92,1.1],l=[0,.12,0],u=e=>e[0]>.5&&e[1]>.45&&Ru(e[2])<.3||Ru(e[2])>.62&&e[1]>-.15&&e[1]<.42||e[1]>.4&&Ru(e[0]+.1)<.16&&Ru(e[2])>.22&&Ru(e[2])<.62||e[0]>.8&&e[1]<.1;n.ball(0,l,c,i(30),i(34),(e,t,n)=>u([n[0]/1.42,(n[1]-.12)/.92,n[2]/1.1])?[.34,.3,.25]:ad,{warp:dd,gloss:.55,fuzz:.5}),n.furBall(0,l,c,o(2600),.16,.01,e=>u(dd(e))?s(od):s(ad),{warp:dd,lean:[-.9,.1,0]}),n.ball(0,[0,-.3,0],[.95,.28,.66],i(10),i(12),[.03,.02,.014],{gloss:.5});for(let[r,o,s,c]of[[1.3,.36,.335,.3],[1.22,.5,.82,.165],[.45,.8,.93,.055],[-.12,.82,.9,.15]])for(let l of[-1,1]){n.ball(0,[r-c*.18,o,s*l],[c*.85,c*1.1,c*1.1],i(14),i(14),[.05,.035,.025],{gloss:.4,fuzz:.4}),n.ball(0,[r+(c>.2?.05:.02),o+(r<0?.03:0),s*l*(r<1?1.03:1)],[c,c*.97,c*.97],i(18),i(18),[.004,.005,.006],{gloss:.97,fuzz:0});let u=t&&c>.1?46:0;for(let t=0;t<u;t++){let i=t/u*e;r>1&&n.spike(0,[r-.02,o+Fu(i)*c*1.08,s*l+Iu(i)*c*1.08],a.norm([.75,Fu(i),Iu(i)]),.13,.012,t%3?[.55,.36,.18]:od)}}cd.forEach((e,t)=>{for(let e of[-1,1]){let[r,o]=ld[t],s=a.norm([ud[t][0],.5,ud[t][1]*e]);n.skin(0,i(5),i(8),(t,n)=>{let i=a.mad([r*.8,-.3,o*.6*e],s,t*.55-.05),c=a.flat([0,1,0],s),l=a.cross(s,c),u=.26*Math.sqrt(zu(.02,1-(2*t-1)**4));return a.add(i,a.add(a.mul(c,u*Fu(n)),a.mul(l,u*Iu(n))))},sd,{gloss:.4,fuzz:.5})}});let d=[1.78,1.02,1.16],f=[-1.62,.16,0],p=e=>{let t=e[0]+Ru(e[2])*.3,n=(n,r)=>Ru(t-n)<r&&e[1]>-.35;return n(.74,.12)||n(.14,.09)&&Ru(e[2])>.1||n(-.38,.085)&&Ru(e[2])>.16||n(-.78,.06)&&Ru(e[2])>.1};n.ball(1,f,d,i(34),i(34),(e,t,n)=>p([(n[0]+1.62)/1.78,(n[1]-.16)/1.02,n[2]/1.16])?[.4,.36,.3]:n[1]<-.4?[.22,.19,.15]:ad,{warp:fd,gloss:.42,fuzz:.6}),n.furBall(1,f,d,o(4200),.19,.0105,e=>p(e)?s(od):e[1]<-.5?s(sd):s(ad),{warp:fd,lean:[-1.1,.15,0]});for(let e of[-1,1])n.ball(1,[-3.38,-.12,.11*e],[.22,.09,.085],6,7,sd,{});n.limb(1,.5,.17,ad,{from:-.25,na:7,nu:4}),cd.forEach((e,r)=>{for(let c of[0,1]){let l=rd.leg+(r*2+c)*4,u=r?.86:1.18,d=[e=>.25-.05*e+.05*Iu(e*Lu),e=>.195,e=>.185-.04*e,e=>.125-.055*e];e.forEach((e,r)=>{let c=e=>d[r](e)*u,f=e=>r===3?e>.1&&e<.28||e>.5&&e<.64:e>.28&&e<.55;if(n.limb(l+r,e,c,e=>f(e)?[.32,.28,.23]:[.035,.024,.016],{na:i(9),nu:i(14),gloss:.45,fuzz:.55}),n.furLimb(l+r,e,c,o([190,90,120,130][r]),.16,.0095,e=>f(e)?s(od):s([.05,.035,.025])),t&&r===2)for(let t=0;t<5;t++)n.spike(l+r,[e*(.2+t*.15),-c(.5)*.8,(t%2-.5)*.12],a.norm([.7,-1,t%2-.5]),.32,.017,ad);r===3&&n.ball(l+3,[e*.985,-.015,0],[.075,.055,.085],5,7,[.03,.024,.02],{gloss:.1,fuzz:1})})}});for(let e of[0,1]){let t=rd.palp+e*2;n.limb(t,.62,.13,[.3,.27,.22],{na:i(8),nu:i(7),fuzz:.8}),n.limb(t+1,.74,e=>.125-.02*e,[.45,.41,.35],{na:i(8),nu:i(8),fuzz:.8}),n.furLimb(t,.62,e=>.12,o(70),.19,.01,()=>s(od)),n.furLimb(t+1,.74,e=>.11,o(170),.23,.01,()=>s(od));let r=rd.jaw+e;n.ball(r,[0,-.26,0],[.17,.4,.19],i(10),i(10),[.07,.032,.014],{gloss:.75,fuzz:.2})}return n}var md={orb:{shape:id,L:Ku,hip:qu,reach:Ju,hipY:-.35,h:3.2,lean:.3,waist:[-2.35,.25,0],pitch:.2,jaw:[2.25,.3,.42],palp:[2.15,-.15,.72],palpA:[1,-.35,.32],stride:4.6,lift:1.2,hipR:1,wide:1},jumper:{shape:pd,L:cd,hip:ld,reach:ud,hipY:-.12,h:.92,lean:.12,waist:[-1.28,.12,0],pitch:.03,jaw:[1.12,-.02,.24],palp:[1.12,-.1,.42],palpA:[.75,-.35,.12],stride:1.25,lift:.4,hipR:1,wide:1}},hd=class{constructor(e,t){this.kind=t,this.s=md[t],this.herd=new Mu(e,rd.parts,this.s.shape(!0),this.s.shape(!1),1,{map:t===`orb`?nd():null}),this.feet=new Nu([0,1,2,3,4,5,6,7].map(e=>{let t=this.s.reach[e>>1];return[t[0],t[1]*(e%2?1:-1)]}),[0,1,1,0,0,1,1,0],this.s),this.X=[1,0,0],this.Y=[0,1,0],this.t=0,this.bob=0}draw(e,n,r,{lod:i=0,size:o=1,air:s=0,lift:c=0,tuck:l=0,reach:u=null,fat:d=1,light:f=1,busy:p=0}={}){let m=this.s,h=this.herd;this.t+=e;let g=1-Math.exp(-e*14);this.X=a.norm(a.lerp(this.X,n.f,a.dist(this.X,n.f)>1.6?1:g)),this.Y=a.flat(a.lerp(this.Y,n.n,g),this.X,n.n);let _=a.cross(this.X,this.Y),v=this.Y,y=this.X,b=(this.kind===`orb`?0:m.h*o)-l*m.h*.35*o,x=this.kind===`orb`?a.mad(n.p,v,-m.h*o):n.p,S=this.feet.step(e,x,y,v,_,o,n.v??0,r);this.bob+=((Ru(n.v??0)>1?Iu(this.t*17)*.05:Iu(this.t*1.3)*.018)-this.bob)*.3;let C=a.mad(n.p,v,b+this.bob*m.h*o),w=c*.55,T=a.add(a.mul(y,Fu(w)),a.mul(v,Iu(w))),E=a.sub(a.mul(v,Fu(w)),a.mul(y,Iu(w)));h.begin();let D=h.add(i,[0,f,0,0]),O=o,k=(e,t,n)=>a.mad(a.mad(a.mad(C,T,e*O),E,t*O),_,n*O);h.bone(D,0,C,T,E,_,O);{let e=m.pitch+Iu(this.t*1.1)*.012,t=k(...m.waist),n=a.add(a.mul(y,Fu(e)),a.mul(v,-Iu(e))),r=a.add(a.mul(v,Fu(e)),a.mul(y,Iu(e)));h.bone(D,1,t,n,r,_,O*(.94+.06*d),O*d,O*d)}for(let e=0;e<8;e++){let n=e>>1,r=e%2?1:-1,i=k(m.hip[n][0],m.hipY,m.hip[n][1]*r),o=S[e].p;if(s){let[t,i]=m.reach[n];o=a.lerp(o,k(t*(n<2?1.05:1.25)-(n<2?0:.3),-m.h*(n<2?.35:.75),i*r*.8),s),S[e].p=o}u&&n===0&&(o=a.lerp(o,a.mad(a.mad(u,_,r*.8*O),v,Iu(this.t*13+e*2)*.5),t(p))),p&&n===3&&(o=a.mad(o,v,zu(0,Iu(this.t*9+e*3))*1.4*p)),Pu(i,o,v,m.L[n].map(e=>e*O),m.lean,(t,n,r,i,a)=>h.bone(D,rd.leg+e*4+t,n,r,i,a,O))}for(let e of[0,1]){let t=e?1:-1,n=Iu(this.t*(this.kind===`orb`?2.1:7)+e*2.4)*(this.kind===`orb`?.07:.16)*(this.kind===`orb`?1:.5+.5*Iu(this.t*.9)),r=k(m.palp[0],m.palp[1],m.palp[2]*t),[i,o,s]=m.palpA,c=a.norm(a.add(a.add(a.mul(T,i),a.mul(E,o+.55+n)),a.mul(_,s*t))),l=a.flat(E,c),u=this.kind===`orb`?1.62:.58;h.bone(D,rd.palp+e*2,r,c,l,a.cross(c,l),O);let d=a.mad(r,c,u*O),f=a.norm(a.add(a.add(a.mul(T,.45),a.mul(E,-1+n)),a.mul(_,-.12*t))),p=a.flat(T,f);h.bone(D,rd.palp+e*2+1,d,f,p,a.cross(f,p),O),h.bone(D,rd.jaw+e,k(m.jaw[0],m.jaw[1],m.jaw[2]*t),T,E,_,O)}return h.end(),this}},{cos:gd,sin:Q,PI:_d,abs:vd,max:yd}=Math,bd=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),xd=(e,t,n,r,i,o,s,c,l,u,d,f)=>r.forEach(([r,p,m],h)=>Pu(a.mad(a.mad(a.mad(c,l,r*f),u,p*f),d,m*f),s[h],u,i[h>>1].map(e=>e*f),o,(r,i,a,o,s)=>e.bone(t,n+h*4+r,i,a,o,s,f))),Sd=[.02,.0145,.0115],Cd=[.052,.03,.018],wd=[.15,.115,.08],Td=[[.78,.16,.62,.92],[.8,.16,.66,1],[.95,.18,.86,1.25]],Ed=[[.42,-.16,-.2],[.42,-.16,.2],[.12,-.18,-.22],[.12,-.18,.22],[-.22,-.18,-.2],[-.22,-.18,.2]],Dd=[[1.55,1.05],[.05,1.62],[-1.75,1.25]],Od={parts:33,head:1,gaster:2,jaw:3,horn:4,leg:8,load:32};function kd(e){let t=new ku(3);e||(t.k=.72);let n=e?1:.5,i=e=>yd(4,Math.round(e*n)),o=t=>e?t:0,s={gloss:.66,fuzz:.05},l=(e,t,n)=>Math.exp(-(((e-t)/n)**2));t.skin(0,i(34),i(18),(e,t)=>{let n=.8-1.54*e,r=Math.sqrt(yd(.004,Math.min(1,(.8-n)/.16,(n+.74)/.16))),i=.15+.15*l(n,.34,.3)+.085*l(n,-.42,.22)-.035*l(n,.02,.05)-.03*l(n,.6,.035)-.045*l(n,-.16,.06),a=.15+.105*l(n,.42,.26)+.045*l(n,-.35,.28)-.03*l(n,-.1,.08),o=.22-.03*l(n,.1,.3),s=gd(t);return[n,(s>0?i:o)*s*r+.02,-a*Q(t)*r*(s<0?1+.28*s:1)]},e=>{let t=.8-1.54*e;return bd(bd(Sd,Cd,.25),[.008,.006,.005],.7*yd(l(t,.6,.02),l(t,.02,.025),l(t,-.16,.03)))},s),t.ball(0,[-.87,.06,0],[.055,.2,.15],i(8),i(11),Cd,s),t.rod(0,[-.7,-.09,0],[-1,-.07,0],e=>.075-.02*Q(e*_d),Cd,{na:i(8),...s}),t.furBall(0,[.1,.06,0],[.62,.26,.2],o(80),.1,.0045,wd,{keep:e=>e[1]>.1}),Ed.forEach(([e,n,r],a)=>{let o=Math.sign(r);t.rod(0,[e+[.1,.05,.03][a>>1],n+.13,r*.45],[e,n,r],e=>.098-.04*e,bd(Sd,Cd,.35),{nu:i(8),na:i(9),...s}),t.ball(0,[e,n-.005,r+.015*o],[.052,.048,.052],i(6),i(7),Cd,s)});let u=e=>[e[0]-.1*r(-.4,-1,e[0])*(1-vd(e[2])*1.6),e[1]*(.92-.14*e[0]),e[2]*(1.05-.3*r(-.15,1,e[0]))*(1-.06*r(-.75,-1,e[0]))],d=[.42,0,0],f=[.47,.27,.42];t.ball(1,d,f,i(24),i(24),(e,t,n)=>bd(bd(Sd,Cd,.12),Cd,r(.55,.95,n[0])*.9),{...s,warp:u});for(let e of[-1,1])t.ball(1,[.4,.1,.355*e],[.115,.09,.062],i(12),i(12),[.012,.01,.01],{gloss:.95,fuzz:.52}),t.ball(1,[.74,.1,.12*e],[.05,.045,.05],i(6),i(8),Cd,s);t.furBall(1,d,f,o(110),.08,.004,wd,{warp:u,lean:[.4,.2,0]});let p=[1.01,.42,-.08,-.52,-1.01],m=e=>{for(let t=0;t<4;t++)if(e>p[t+1])return[t,(p[t]-e)/(p[t]-p[t+1])];return[3,1]},h=e=>{let[,t]=m(e[0]),n=1+.04*t*t-.012;return[e[0],e[1]*n,e[2]*n*(1-.2*r(-.1,-1,e[0]))*(1-.1*r(.6,1,e[0]))]},g=[.74,.46,.52],_=[-.68,.05,0];t.ball(2,_,g,i(64),i(22),(e,t,n)=>{let[i,a]=m((n[0]-_[0])/g[0]);return i<3?bd(bd(Sd,Cd,.1),a>.985?[.012,.008,.006]:[.105,.068,.04],r(.86,.97,a)*.75):Sd},{warp:h,gloss:.62,fuzz:.06}),t.furBall(2,_,g,o(520),.1,.0042,wd,{warp:h,lean:[-1.5,.1,0]});for(let e=0;e<o(34);e++){let n=p[1+e%3]-.03,r=t.g.r(-1.7,1.7),i=Math.sqrt(1-n*n);t.spike(2,[_[0]+n*g[0],_[1]+i*gd(r)*g[1],i*Q(r)*g[2]],a.norm([-.8,gd(r),Q(r)]),.17,.0055,wd)}for(let e of[-1,1]){t.skin(3,i(9),i(8),(t,n)=>{let i=t*.34,a=.055+.055*r(.1,.75,t)-.1*r(.75,1,t);return[i+.03*Q(n)*-e*t,.028*gd(n)*(1-t*.4),e*(.155-.115*t*t)+a*.8*Q(n)]},e=>bd([.1,.045,.02],[.03,.012,.007],r(.6,1,e)),s);for(let n=0;n<4;n++)t.spike(3,[.17+n*.045,0,e*(.085-n*.013)],a.norm([.35,0,-e]),.055-n*.003,.016,[.035,.015,.008])}for(let n of[0,1]){let r=Od.horn+n*2;t.limb(r,.68,e=>.024+.016*e,bd(Sd,Cd,.8),{na:i(8),nu:i(9),...s}),t.limb(r+1,.95,t=>(.027+.018*t)*(e?.8+.2*Math.sqrt(vd(Q(t*11*_d))):1),e=>bd(Cd,[.1,.062,.036],e),{na:i(8),nu:e?55:5,gloss:.3,fuzz:.5}),e&&t.furLimb(r+1,.95,e=>.03+.018*e,70,.035,.003,wd)}return Td.forEach((n,r)=>{for(let o of[0,1]){let c=Od.leg+(r*2+o)*4,l=[e=>.034+.04*Q(_d*yd(0,Math.min(1,e))**.62)**.8,()=>.034,e=>.031+.014*Q(e*2.1),t=>(.025-.007*t)*(t<.46||!e?1:.78+.3*vd(Q((t-.46)/.54*4*_d)))],u=[.5,.9,.6,.5];if(n.forEach((n,r)=>{t.limb(c+r,n,l[r],bd(Sd,Cd,[.35,.5,.7,1][r]),{na:i(9),nu:[i(14),i(5),i(9),e?30:4][r],over:u[r],...s}),e&&t.furLimb(c+r,n,l[r],[22,0,34,40][r],.055,.0038,wd)}),e){t.spike(c+2,[n[2]*.96,-.03,0],a.norm([.8,-.7,0]),.11,.01,Cd);for(let e of[-1,1])t.spike(c+3,[n[3]-.01,0,.008*e],a.norm([.75,-.5,.55*e]),.06,.008,[.06,.03,.015],-.3)}}}),t.ball(Od.load,[0,0,0],[.42,.34,.38],i(12),i(12),[.105,.072,.045],{gloss:.15,fuzz:.2,warp:e=>a.mul(e,.78+.3*c(e[0]*3+5,e[2]*3+e[1]*2)+.12*c(e[0]*8+5,e[2]*8+e[1]*6))}),t}var Ad=class{constructor(e,t=170){this.herd=new Mu(e,Od.parts,kd(!0),kd(!1),t,{chitin:1}),this.feet=new Map,this.t=0}begin(e){this.t+=e,this.dt=e,this.herd.begin(),this.seen=new Set}add(e,t,{id:n,lod:r=0,size:i=1,full:o=0,load:s=null,busy:c=0,queen:l=!1,light:u=1}){let d=this.feet.get(n);d||this.feet.set(n,d={feet:new Nu([0,1,2,3,4,5].map(e=>[Dd[e>>1][0],Dd[e>>1][1]*(e%2?1:-1)]),[0,1,1,0,0,1],{stride:1.25,lift:.28}),X:e.f,Y:e.n,k:Math.random()*9}),this.seen.add(n);let f=this.herd,p=f.add(r,[0,u,0,0]);if(p<0)return;let m=1-Math.exp(-this.dt*16);d.X=a.norm(a.lerp(d.X,e.f,a.dist(d.X,e.f)>1.7?1:m)),d.Y=a.flat(a.lerp(d.Y,e.n,m),d.X,e.n);let h=d.X,g=d.Y,_=a.cross(h,g),v=i,y=d.feet.step(this.dt,e.p,h,g,_,v,e.v,t),b=this.t+d.k,x=a.mad(e.p,g,(.78+.02*Q(b*9))*v),S=(e,t,n)=>a.mad(a.mad(a.mad(x,h,e*v),g,t*v),_,n*v),C=c?.55:.28+.08*Q(b*1.7),w=c?0:.22*Q(b*2.3)*(e.v>1?.6:1),T=a.norm(a.add(a.add(a.mul(h,gd(C)*gd(w)),a.mul(g,-Q(C))),a.mul(_,Q(w)))),E=a.flat(g,T),D=a.cross(T,E),O=S(.7,.1,0);f.bone(p,0,x,h,g,_,v,v,l?v*1.25:v),f.bone(p,1,O,T,E,D,l?v*.8:v);let k=(e,t,n)=>a.mad(a.mad(a.mad(O,T,e*v),E,t*v),D,n*v),A=l?.8:1,j=a.norm(a.add(h,a.mul(g,.1-.06*Q(b*1.3)))),ee=a.flat(g,j),M=l?1.75:1+.26*o;f.bone(p,2,S(-.92,0,0),j,ee,a.cross(j,ee),v*M*(l?1.25:1),v*M,v*M);let N=c||s?.9+.1*Q(b*12):.9;f.bone(p,3,k(.8*A,-.1,0),T,E,D,v*.9,v,v*N);for(let e of[0,1]){let t=e?1:-1,n=Q(b*11+e*2)*.16,r=c?-.55:-.05+.15*Q(b*5.5+e*1.7),i=a.norm(a.add(a.add(a.mul(T,.62+n*.5),a.mul(E,.42)),a.mul(D,t*(.86-n*.4)))),o=a.flat(E,i),s=k(.72*A,.12,.13*t);f.bone(p,Od.horn+e*2,s,i,o,a.cross(i,o),v);let l=a.mad(s,i,.66*v),u=a.norm(a.add(a.add(a.mul(T,1),a.mul(g,r-.42)),a.mul(D,t*(-.12+n)))),d=a.flat(E,u);f.bone(p,Od.horn+e*2+1,l,u,d,a.cross(u,d),v)}xd(f,p,Od.leg,Ed,Td,.55,y.map(e=>e.p),x,h,g,_,v),f.bone(p,Od.load,k(1.22,-.12,0),T,E,D,s?v*s:0)}end(){if(this.herd.end(),this.feet.size>this.seen.size+60)for(let e of this.feet.keys())this.seen.has(e)||this.feet.delete(e)}},jd=[[.95,.22,.85,1],[1.05,.22,.95,1.15],[1.15,.24,1.1,1.35]],Md=[[.55,-.55,-.35],[.55,-.55,.35],[.15,-.62,-.42],[.15,-.62,.42],[-.3,-.55,-.38],[-.3,-.55,.38]],Nd=[[2,1.25],[.25,2.05],[-2,1.6]],Pd={parts:28,wing:2,leg:4};function Fd(e){let t=new ku(9);e||(t.k=.66);let n=e?1:.5,i=e=>yd(4,Math.round(e*n)),o=t=>e?t:0,s=[.135,.128,.11],l=[.014,.013,.013],u=[.155,.122,.072],d={gloss:.46,fuzz:.04},f=(e,t,n)=>Math.exp(-(((e-t)/n)**2)),p=e=>{let t=1+.1*(vd(e[1]*e[2])*2)**1.2,n=1-.045*f(e[0],.12,.045)*r(-.1,.5,e[1]);return[e[0],e[1]*t*n+.04*f(e[0],.45,.3),e[2]*t*n*(1-.1*r(.3,1,e[0]))]};t.ball(0,[0,0,0],[1.02,.8,.78],i(34),i(32),(e,t,n)=>bd(n[1]<-.15?bd(s,[.05,.047,.042],.5):s,l,yd(r(.085,.045,vd(vd(n[2])-.15)),r(.1,.05,vd(vd(n[2])-.42))*(.55+.45*r(.1,0,vd(n[0]-.12)-.1)))*r(.15,.4,n[1])),{...d,warp:p}),t.ball(0,[-1,.4,0],[.36,.2,.38],i(12),i(14),bd(s,u,.3),{...d,warp:e=>[e[0],e[1],e[2]*(1-.35*r(0,-1,e[0]))]});for(let e of[-1,1])t.ball(0,[-.62,.22,.74*e],[.24,.05,.17],i(8),i(9),[.3,.28,.22],{gloss:.3,fuzz:.2}),t.rod(0,[-.72,-.02,.58*e],[-.86,.02,.92*e],e=>.018+.05*r(.55,.95,e),[.26,.2,.1],{nu:i(9),na:i(7)}),m(e);function m(e){Md.forEach(([n,r,a],o)=>{Math.sign(a)===e&&(t.rod(0,[n+.06,r+.24,a*.5],[n,r,a],e=>.19-.085*e,l,{nu:i(8),na:i(9),...d}),t.ball(0,[n,r,a],[.095,.09,.095],i(6),i(8),l,d))})}let h=[1.01,.55,.12,-.32,-.7,-1.01],g=e=>{for(let t=0;t<5;t++)if(e>h[t+1])return[t,(h[t]-e)/(h[t]-h[t+1])];return[4,1]},_=e=>{let t=g(e[0])[1],n=(1+.035*t*t)*(1-.06*r(.6,1,e[0]))*(1-.22*r(-.2,-1,e[0]));return[e[0],e[1]*n*(e[1]<0?.82:1),e[2]*n]},v=[-.86,-.03,0],y=[1.26,.68,.77];t.ball(1,v,y,i(60),i(26),(e,t,n)=>{let i=(n[0]-v[0])/y[0],[a,o]=g(i),d=n[2]/y[2],f=(n[1]-v[1])/y[1];return bd(bd(bd(u,s,.35+.3*c(d*3+a,a*3)),[.05,.045,.038],r(.1,-.5,f)),l,yd(r(.8,.95,o)*.8,f>.1?r(.16,.07,vd(d))*r(.05,.35,o):0,f>-.1?.7*r(.16,.06,vd(vd(d)-.42-.06*a))*r(.25,.7,o):0))},{warp:_,gloss:.5,fuzz:.04}),t.rod(0,[.85,.02,0],[1.16,.04,0],.17,l,{nu:i(5),na:i(9)}),t.ball(0,[1.26,.05,0],[.34,.58,.62],i(18),i(22),(e,t,n)=>bd([.045,.04,.036],[.2,.18,.14],r(1.36,1.52,n[0])*r(.35,-.1,n[1])),{gloss:.35,fuzz:.2,warp:e=>[e[0]*(e[0]<0?.6:1),e[1],e[2]]});for(let e of[-1,1])t.ball(0,[1.3,.13,.4*e],[.365,.52,.33],i(24),i(24),(e,t,n)=>bd([.07,.01,.007],[.028,.005,.004],c(n[0]*2,n[1]*3)*.5+.5),{gloss:.95,fuzz:.23,warp:e=>[e[0]-.06*e[1],e[1],e[2]]}),t.rod(0,[1.6,.16,.075*e],[1.68,.05,.085*e],.045,l,{nu:i(5),na:i(7)}),t.rod(0,[1.67,.06,.085*e],[1.7,-.2,.1*e],e=>.055-.012*e,[.05,.038,.03],{nu:i(6),na:i(8)}),t.spike(0,[1.7,-.02,.1*e],a.norm([.9,.25,.5*e]),.4,.011,l,.2),t.rod(0,[1.42,-.42,.06*e],[1.62,-.5,.09*e],.035,[.06,.045,.03],{nu:i(5),na:i(6)}),t.ball(0,[1.44,-.86,.08*e],[.13,.06,.09],i(6),i(8),[.05,.04,.032],{gloss:.5});if(t.rod(0,[1.34,-.4,0],[1.28,-.66,0],e=>.13-.04*e,[.05,.045,.04],{nu:i(6),na:i(8)}),t.rod(0,[1.28,-.64,0],[1.42,-.84,0],.075,l,{nu:i(6),na:i(8)}),e){for(let e of[-1,1]){for(let n of[.62,.32,-.05,-.34,-.62])for(let[r,i]of[[.27,.52],[.56,.44]]){let o=Math.sqrt(yd(.05,1-(n/1.02)**2-(r/.82)**2))*.82;t.spike(0,[n,o,r*e],a.norm([-.55,1,.35*e*r]),i,.019,l,-.22)}for(let[n,r,i]of[[-1.28,.12,.75],[-1.12,.3,.7],[-.86,.34,.55]])t.spike(0,[n,.5,r*e],a.norm([-1,.55,.3*e]),i,.02,l,-.18);for(let[n,r,i]of[[.7,.25,.62],[.45,.05,.76],[.05,.12,.8],[-.35,.1,.78]])t.spike(0,[n,r,i*e],a.norm([-.4,.5,e]),.42,.016,l,-.2);for(let n=0;n<5;n++)t.spike(0,[1.36+.04*n,.56-.07*n,(.1+.012*n)*e],a.norm([.7-n*.1,.8,-.1*e]),.26,.012,l,-.2);t.spike(0,[1.12,.58,.14*e],a.norm([-.4,1,.35*e]),.34,.014,l,.1)}for(let e=1;e<5;e++)for(let n=0;n<14;n++){let i=(n/13-.5)*4.4,o=h[e+0]+.04,s=Math.sqrt(yd(.02,1-o*o))*(1-.22*r(-.2,-1,o));t.spike(1,[v[0]+o*y[0],v[1]+s*gd(i)*y[1],s*Q(i)*y[2]],a.norm([-1.1,gd(i)*.8,Q(i)*.8]),.22+.07*e,.013,l,-.15)}}t.furBall(0,[0,0,0],[1.02,.8,.78],o(260),.11,.007,l,{keep:e=>e[1]>-.5,lean:[-.7,.3,0],warp:p}),t.furBall(1,v,y,o(330),.12,.007,l,{lean:[-1.4,.1,0],warp:_});for(let n of[0,1]){let r=n?1:-1,i=e?5:3,a=t.p.length/3;for(let e=0;e<=12;e++)for(let a=0;a<=i;a++){let o=e/12,s=a/i,c=.92*Math.sqrt(yd(0,Q(_d*o**.72)))*(1-.1*o)+.03;t.v([-o*2.75,.03*Q(o*8+s*5),r*(s*c-.12*(1-o))],[0,1,0],[.5,.5,.5],Pd.wing+n,.9,0,o,s)}for(let e=0;e<12;e++)for(let n=0;n<i;n++){let r=a+e*(i+1)+n;t.i.push(r,r+1,r+i+1,r+1,r+i+2,r+i+1)}}return jd.forEach((n,r)=>{for(let o of[0,1]){let s=Pd.leg+(r*2+o)*4,c=[e=>.058+.052*Q(_d*yd(0,Math.min(1,e))**.7)**.8,()=>.054,e=>.05+.01*e,t=>(.036-.009*t)*(t<.4||!e?1:.8+.28*vd(Q((t-.4)/.6*4*_d)))],u=[.5,.9,.6,.5];if(n.forEach((n,r)=>{if(t.limb(s+r,n,c[r],bd(l,[.034,.028,.022],r/3),{na:i(9),nu:[i(12),i(5),i(9),e?30:4][r],over:u[r],...d}),e&&r!==1&&(t.furLimb(s+r,n,c[r],[30,0,34,40][r],.085,.006,l),r!==3))for(let e=0;e<5;e++)t.spike(s+r,[n*(.25+e*.16),(e%2?1:-1)*c[r](.5)*.9,0],a.norm([.6,e%2?1:-1,.4*(e%3-1)]),.22,.013,l,-.1)}),e)for(let e of[-1,1])t.spike(s+3,[n[3]-.02,0,.012*e],a.norm([.7,.35,.7*e]),.1,.011,l,-.4),t.ball(s+3,[n[3]+.02,-.012,.035*e],[.045,.012,.028],5,6,[.22,.19,.13],{gloss:.3})}}),t}function Id(e){let t=new ku(1),n=new Set([2,3]),r=new ku(1),i=(t,r)=>{let i=new Map;for(let a=0;a<e.i.length;a+=3){let o=[e.i[a],e.i[a+1],e.i[a+2]];if(n.has(e.c[o[0]*4+3])===r)for(let n of o)i.has(n)||(i.set(n,t.p.length/3),t.p.push(...e.p.slice(n*3,n*3+3)),t.n.push(...e.n.slice(n*3,n*3+3)),t.c.push(...e.c.slice(n*4,n*4+4)),t.m.push(...e.m.slice(n*4,n*4+4))),t.i.push(i.get(n))}};return i(t,!0),i(r,!1),[r,t]}var Ld=`uniform sampler2D uBones; in vec4 aCol, aMat; in float aRow; out vec3 vP, vN; out vec2 vU; out float vF; vec4 place(){ int b = int(aCol.w + .5) * 3, r = int(aRow + .5); vec4 A = texelFetch(uBones, ivec2(b, r), 0), B = texelFetch(uBones, ivec2(b + 1, r), 0), C = texelFetch(uBones, ivec2(b + 2, r), 0), p = vec4(position, 1.); vF = texelFetch(uBones, ivec2(PARTS * 3, r), 0).w; vP = vec3(dot(A, p), dot(B, p), dot(C, p)); vN = vec3(A.y, B.y, C.y); vU = aMat.zw; return vec4(vP, 1.); }`,Rd=`in vec3 vP, vN; in vec2 vU; in float vF; void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP); if (dot(N, V) < 0.) N = -N; float u = vU.x, v = vU.y, e = 1e9; for (int i = 0; i < 6; i++) { float k = float(i) / 5., q = mix(.12, k, smoothstep(0., .55, u)); e = min(e, abs(v - q - .05 * sin(u * 5. + k * 6.))); } e = min(e, abs(u - .42 - v * .12) * 1.4 + step(.75, v) + step(v, .3)); e = min(e, abs(u - .66 - v * .1) * 1.4 + step(.6, v) + step(v, .35)); e = min(e, min(v, 1. - v) * .8);
  float vein = 1. - smoothstep(.012, .035, e), d = pow(1. - abs(dot(N, V)), 1.5), film = 6. * (1.2 - .7 * u + .3 * v) / max(.3, abs(dot(N, V)) + .35); vec3 iris = .5 + .5 * cos(film * vec3(1., 1.25, 1.55) + vec3(0., 1., 2.4)), c = shade(Skin(mix(vec3(.22, .20, .16), vec3(.045, .034, .022), vein), .62, .04, .4, 1., 0.), N, vP) * mix(1., .55, vein) + iris * around(reflect(-V, N)) * .06; float a = mix(.07 + .24 * d, .80, vein); a = mix(a, .10, vF); O = vec4(haze(c, vP), a); }`,zd=class{constructor(e,t=24){let n=Id(Fd(!0)),r=Id(Fd(!1));this.herd=new Mu(e,Pd.parts,n[0],r[0],t,{chitin:1});let i=n[1].geometry();i.setAttribute(`aRow`,new ha(new Float32Array(t*5).map((e,n)=>n%t),1)),this.wing=cu(i,{vert:Ld,frag:Rd,defines:{PARTS:Pd.parts},uniforms:{uBones:{value:this.herd.tex}},transparent:!0,shadow:null}),this.wing.renderOrder=6,e.add(this.wing),this.feet=new Map,this.t=0}begin(e){this.t+=e,this.dt=e,this.herd.begin()}add(e,t,{id:n,lod:r=0,size:i=1,flying:o=!1,wrap:s=0,struggle:c=0,light:l=1}){let u=this.feet.get(n);u||this.feet.set(n,u={feet:new Nu([0,1,2,3,4,5].map(e=>[Nd[e>>1][0],Nd[e>>1][1]*(e%2?1:-1)]),[0,1,1,0,0,1],{stride:1.3,lift:.3}),k:Math.random()*9});let d=this.herd,f=d.add(r,[s*.9,l,0,+!!o]);if(f<0)return;let p=e.f,m=a.flat(e.n,p),h=a.cross(p,m),g=i,_=this.t+u.k,v=a.mad(e.p,m,o||s?0:1.12*g),y=(e,t,n)=>a.mad(a.mad(a.mad(v,p,e*g),m,t*g),h,n*g),b=1-(s>.2?s*.25:0);d.bone(f,0,v,p,m,h,g,g*b,g*b);let x=a.norm(a.add(p,a.mul(m,.16))),S=a.flat(m,x);d.bone(f,1,y(-.74,.02,0),x,S,h,g);for(let e of[0,1]){let t=e?1:-1,n=o?Q(_*90+f)*1.05:c?Q(_*70)*.8*c:0,r=o?1.35:c?.5+.5*c:.2,i=a.norm(a.add(a.add(a.mul(p,gd(r)),a.mul(h,-Q(r)*t*gd(n))),a.mul(m,-Q(n)*Q(r)))),l=a.flat(m,i);d.bone(f,Pd.wing+e,y(.12,.72,.3*t),i,l,a.cross(i,l),s>.4?g*.5:g)}let C;o||s||c?(u.feet.reset(),C=Nd.flatMap(([e,t],n)=>[-1,1].map(r=>y(e*.62-.3,-1.25+(c?.4*Q(_*23+n*2+r):.05*Q(_*9+n)),t*r*(s?.3:.55))))):C=u.feet.step(this.dt,e.p,p,m,h,g,0,t).map((e,t)=>t<2&&Q(_*.7)>.55?y(1.75+.15*Q(_*24),-.55,(t?1:-1)*(.1+.1*Q(_*24+t*3))):e.p),xd(d,f,Pd.leg,Md,jd,.5,C,v,p,m,h,g)}end(){this.herd.end();let e=this.herd.n;this.wing.geometry.attributes.aRow,this.wing.visible=e>0,this.wing.geometry.instanceCount=e,this.feet.size>60&&this.feet.clear()}};function Bd(){let e=new ku(4),t=[.115,.03,.016],n={gloss:.6,fuzz:.2};e.ball(0,[0,.52,0],[.98,.56,.66],18,16,(e,n,i)=>bd(t,[.03,.012,.009],r(.62,.85,i[1])*.7),{...n,warp:e=>[e[0],e[1],e[2]*(1-.28*r(-.1,1,e[0]))]}),e.ball(0,[.95,.46,0],[.24,.22,.3],9,10,t,n);for(let t of[-1,1]){e.ball(0,[1,.54,.26*t],[.07,.07,.06],6,6,[.01,.004,.004],{gloss:.8,fuzz:0}),e.spike(0,[-.62,.82,.3*t],a.norm([-.5,.8,.3*t]),.34,.045,[.02,.01,.01]),e.spike(0,[1.1,.56,.14*t],a.norm([.5,.55,.8*t]),.7,.026,[.05,.03,.02]),e.spike(0,[1.3,.78,.46*t],a.norm([-.9,.12,.55*t]),1.1,.02,[.05,.03,.02]);for(let n of[.55,.1,-.35]){let r=[n*1.4,.78,t*1.15],i=[n*2.1,0,t*1.6],o=[n,.42,t*.4];for(let[t,n,s]of[[o,r,.05],[r,i,.036]]){let r=a.sub(n,t);e.spike(0,t,a.norm(r),a.len(r)*1.05,s,[.045,.022,.014])}}}return e.spike(0,[-.96,.5,0],[-1,.1,0],.24,.08,[.03,.015,.01]),e.furBall(0,[0,.52,0],[.98,.56,.66],70,.16,.007,[.2,.15,.1]),e}var Vd={parts:31,horn:29},Hd=[.074,.07,.066],Ud=[.024,.022,.021],Wd=[.215,.2,.165];function Gd(e=1){let t=new ku(6);t.k=e;let n=[];for(let e=0;e<7;e++){let t=3.75-e*1.1;n.push({x:t,L:1.42,w:[2.3,2.72,2.98,3.08,3.04,2.88,2.62][e],h:[1.5,1.74,1.9,1.96,1.92,1.8,1.62][e],back:.22+.13*e,y:.74})}for(let e=0;e<5;e++)n.push({x:-3.92-e*.5,L:.74,w:[2.05,1.95,2.42,2.18,1.72][e],h:[1.38,1.26,1.14,.98,.82][e],back:.6+.12*e,y:.7});n.forEach((e,n)=>{let i=.13,o=(t,i,o)=>{let s=vd(i),l=Math.sign(i)*Math.min(1,s/.86)*_d/2,u=r(.8,1,s),d=(n<7?.22:.13)*t*t-.2*r(.35,0,t),f=n?0:r(.45,0,t),p=e.w*(1-.24*f)*(1+.035*t)*(.93*vd(Q(l))**.92*Math.sign(i)+.1*u*Math.sign(i)),m=e.y+(e.h-.15)*yd(0,gd(l))**.72+.16*(1-u)+d*(.55+.45*(1-s))-.42*f*gd(l),h=s**7,g=e.x+.3-(.3+e.L)*t-h*e.back*(.35+.9*t)+.12*h*(1-t),_=a.norm([0,gd(l)+.15,Q(l)]),v=n<12?.035*r(.35,.5,t)*r(1,.9,t)*yd(0,c(g*5.5,i*16+n*7)):0;return[g,m-_[1]*o+v,p-_[2]*o*.8]};t.skin(0,14,56,(e,t)=>{let n=t<=_d,a=n?1-2*t/_d:-1+2*(t-_d)/_d,s=r(.93,1,e);return o(e,-a,n?i*s*.5:i*(1-.5*s))},(e,t,i)=>{if(t>_d)return[.1,.09,.075];let a=1-2*t/_d,o=vd(a),s=c(i[0]*2.2+n,a*11)*.5+.5,l=bd(Hd,Ud,.55*r(.35,.75,c(i[0]*6+3,a*26+n*5)*.5+.5)+.25*r(.25,0,e));return l=bd(l,Wd,.6*r(.62,.85,s)*r(.12,.22,o)*r(.62,.48,o)),l=bd(l,Wd,.7*r(.86,.99,o)),l=bd(l,Wd,.55*r(.88,.95,e)),bd(l,[.01,.01,.012],.85*r(.42,.2,e))},{gloss:.6,fuzz:0})}),t.skin(0,8,16,(e,t)=>{let n=1.42*(1-e)**.75+.05;return[-5.55-e*1.75,.72-.22*e+.66*(1-e)**.8*yd(0,gd(t))-.14*yd(0,-gd(t)),n*Q(t)]},bd(Hd,Ud,.3),{gloss:.4,fuzz:.1});for(let e of[-1,1])t.rod(0,[-5.9,.62,.85*e],[-6.55,.5,1.1*e],e=>.2-.04*e,Hd,{nu:7,na:9}),t.rod(0,[-6.45,.5,1.06*e],[-7.5,.34,1.3*e],e=>.15*(1-e*.85),bd(Hd,Wd,.3),{nu:7,na:8});t.ball(0,[-4.6,.8,0],[1.9,.3,1.5],10,14,[.16,.145,.12],{gloss:.3}),t.ball(0,[-.4,.92,0],[4.3,.36,1.95],18,18,[.16,.145,.12],{gloss:.3}),t.ball(0,[4.22,1.2,0],[.86,.74,1.62],18,26,(e,t,n)=>bd(Hd,Wd,.35*r(.6,.85,c(n[0]*5,n[2]*5)*.5+.5)),{gloss:.58,fuzz:0,warp:e=>[e[0]*(1+.12*Kd(e[2],0,.3)),e[1]*(e[1]<0?.75:1),e[2]]});for(let e of[-1,1])t.ball(0,[4.6,1.28,1.42*e],[.3,.16,.28],9,10,Hd,{gloss:.4}),t.ball(0,[4.36,1.55,1.16*e],[.27,.19,.2],14,14,[.012,.011,.012],{gloss:.95,fuzz:.055}),t.rod(0,[4.75,.62,.2*e],[5.05,.45,.14*e],.13,[.06,.045,.03],{nu:5,na:7});for(let e of[0,1]){let n=Vd.horn+e,r=e?1:-1,i=[[0,0,0],[.45,.1,.28*r],[1.05,.42,.72*r],[2.1,.62,1.35*r],[3.35,.02,1.42*r],[3.95,-.3,1.3*r],[4.55,-.62,1.12*r]],o=[.17,.16,.15,.115,.075,.058];for(let e=0;e<6;e++){let r=a.norm(a.sub(i[e+1],i[e]));t.rod(n,a.mad(i[e],r,-o[e]*.55),a.mad(i[e+1],r,e<5?o[e]*.55:0),t=>o[e]*(.78+.3*t)*(e===5?1-.75*t:1),bd(Hd,Ud,.2+e%2*.1),{nu:8,na:9,gloss:.35,fuzz:.3})}}for(let e=0;e<14;e++){let n=1+e*2;t.limb(n,1,e=>.135-.02*e+.03*Q(e*_d),[.165,.148,.115],{na:9,nu:9,gloss:.4,fuzz:.2}),t.limb(n+1,1,e=>.11-.066*e,e=>bd([.17,.15,.115],[.075,.06,.045],e),{na:8,nu:10,gloss:.4,fuzz:.2}),t.spike(n+1,[1,0,0],[1,0,0],.14,.035,[.06,.035,.02],.1);for(let e=0;e<6;e++)t.spike(n+1,[.15+e*.13,-.07+e*.005,0],a.norm([.6,-1,.5*(e%2?1:-1)]),.13,.014,Ud)}return t}function Kd(e,t,n){return Math.exp(-(((e-t)/n)**2))}var qd=class{constructor(e){this.herd=new Mu(e,Vd.parts,Gd(),Gd(.42),6,{chitin:1}),this.t=0}begin(e){this.t+=e,this.herd.begin()}add(e,{size:t=1,d:n=0,lod:r=0},i=e=>e){let o=e.f,s=e.n,c=a.cross(o,s),l=this.herd,u=l.add(r);if(u<0)return;let d=t*.92,f=e.p,p=(e,t,n)=>a.mad(a.mad(a.mad(f,o,e*d),s,t*d),c,n*d);l.bone(u,0,f,o,s,c,d);for(let e=0;e<14;e++){let t=e>>1,r=e%2?1:-1,f=2.7*d,m=.64,h=((n/f+t*.15+(r>0?.5:0))%1+1)%1,g=h<m,_=(h-m)/(1-m),v=f*m*(g?.5-h/m:-.5+_*_*(3-2*_))/d,y=3.55-t*1.1+(3-t)*.16,b=p(3.35-t*1.08,.82,1.45*r),x=p(y+v,0,(2.95+.12*Q(_d*t/6))*r);x=g?i(x):a.mad(x,s,.38*d*Q(_*_d));let S=a.sub(x,b),C=a.len(S),w=1.02*d,T=1.12*d,E=Math.min(C,(w+T)*.995),D=(w*w-T*T+E*E)/(2*E),O=a.norm(S),k=a.flat(a.add(a.mul(s,.5),a.mul(c,r)),O),A=a.mad(a.mad(b,O,D),k,Math.sqrt(yd(0,w*w-D*D))),j=(e,t,n)=>{let r=a.sub(n,t),i=a.len(r)||1e-4,c=a.mul(r,1/i),f=a.flat(s,c,o);l.bone(u,e,t,c,f,a.cross(c,f),i,d,d)};j(1+e*2,b,A),j(2+e*2,A,x)}for(let e of[0,1]){let t=e?1:-1,n=.16*Q(this.t*3.1+e*2)+.08*Q(this.t*7.3+e),r=a.norm(a.add(o,a.add(a.mul(c,n*t),a.mul(s,.1*Q(this.t*2.3+e*1.6)-.05)))),i=a.flat(s,r);l.bone(u,Vd.horn+e,p(4.86,1.05,.72*t),r,i,a.cross(r,i),d)}}end(){this.herd.end()}},Jd=(e,t,n,r=`b`)=>new Mu(e,1,t,null,n,{shadow:r}),Yd=class{constructor(e){this.aphids=Jd(e,Bd(),110);let t=new ku(1);t.ball(0,[0,0,0],[.29,.17,.17],9,9,[.44,.4,.31],{gloss:.7,fuzz:.2});let n=new ku(2);n.skin(0,22,12,(e,t)=>{let n=(e-.5)*2.2,r=(.3+.035*vd(Q(e*13*_d)))*Math.sqrt(yd(.02,1-(2*e-1.12)**4*.92))*(1-.35*e);return[Q(n)*.95,.3+(1-gd(n))*.5+r*gd(t)*gd(n),-r*Q(t)]},[.4,.345,.235],{gloss:.6,fuzz:.5}),n.furBall(0,[0,.35,0],[.9,.3,.28],60,.12,.008,[.6,.55,.45]);let i=new ku(3);i.ball(0,[0,.52,0],[1.35,.55,.55],18,14,(e,t)=>bd([.5,.4,.24],[.1,.06,.03],r(.06,.02,e)),{gloss:.25,fuzz:.7}),this.eggs=Jd(e,t,120),this.larvae=Jd(e,n,120),this.pupae=Jd(e,i,120);let o=new ku(8);o.ball(0,[0,.5,0],[1.7,.75,.8],14,12,(e,t,n)=>bd([.05,.035,.025],[.14,.09,.05],c(n[0]*3,n[2]*4)*.5+.5),{gloss:.5,warp:e=>a.mul(e,.85+.25*c(e[0]*2.5+3,e[2]*2.5))});for(let e=0;e<6;e++){let t=e%2?1:-1,n=.7-(e>>1)*.6;o.spike(0,[n,.6,.5*t],a.norm([.2,.5,t]),.9,.06,[.04,.03,.02]),o.spike(0,[n+.18,1,1.25*t],a.norm([.1,.1,-t]),.8,.04,[.04,.03,.02])}this.falls=Jd(e,o,24)}put(e,t){e.begin();for(let[n,r,i,o,s]of t){let t=e.add(0,s);if(t<0)break;let c=a.flat(r,i);e.bone(t,0,n,c,i,a.cross(c,i),o)}e.end()}},Xd=class{constructor(e,t){this.web=t;let n=t.count,r=Math.ceil(n/64);this.data=new Float32Array(64*r*4),this.tex=new ma(this.data,64,r,ct,$e);let i=t.k.length,a=new So;a.setAttribute(`position`,new K([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),a.setIndex([0,1,2,0,2,3]),this.max=i,this.at=new ha(new Float32Array(i*4),4),a.setAttribute(`aT`,this.at);let s=[.03,.026,.017,.017,.012,.01,.018],c={uNodes:{value:this.tex},uSense:this.uSense={value:0}};this.W=s;let l=this.lines=cu(a,{shadow:null,transparent:!0,uniforms:c,vert:`uniform sampler2D uNodes; vec4 node(float i){ int k = int(i + .5); return texelFetch(uNodes, ivec2(k % 64, k / 64), 0); }
uniform float uSense; in vec4 aT; out vec3 vP, vD; out float vA, vS, vK, vY; vec4 place(){ vec4 a = node(aT.x), b = node(aT.y); vec3 p = mix(a.xyz, b.xyz, position.x), d = normalize(b.xyz - a.xyz + 1e-5), v = uCam - p; float L = length(v), px = L * uPx, r = aT.z, big = max(r, px * .72); vA = clamp(pow(r / big, .5), .34, 1.); vS = mix(a.w, b.w, position.x) * uSense; big = max(big, px * (1. + 2.2 * vS) * step(.001, vS)); vK = aT.w; vD = d; vY = position.y; vP = p + normalize(cross(d, v)) * big * position.y; return vec4(vP, 1.); }`,frag:`in vec3 vP, vD; in float vA, vS, vK, vY; uniform float uSense;
      void main(){ vec3 V = normalize(uCam - vP), D = normalize(vD); float tl = dot(D, uSun), tv = dot(D, V), s = pow(max(0., sqrt(max(0., 1. - tl * tl)) * sqrt(max(0., 1. - tv * tv)) - tl * tv), 60.), sh = sunlight(vP, vec3(0, 1, 0)); vec3 c = (uSky * .80 + uMeadow * .25) + uSunCol * sh * (.26 + 1.7 * s); float a = vA * (.62 + .38 * clamp(s * 1.6, 0., 1.)); if (uSense > .01) { c = mix(c, vec3(.35, .42, .5) * .35, uSense * .7); vec3 q = mix(vec3(.10, .75, 1.), vec3(1., .95, .7), clamp(vS * 1.4 - .3, 0., 1.)); c += q * vS * 3.2; a = max(a, max(uSense * .30, clamp(vS * 2., 0., 1.))); } O = vec4(haze(c, vP), a * (1. - .5 * vY * vY)); }`});l.renderOrder=8,e.add(l);let u=new o(5),d=[],f=t.k.map(e=>e===P.sticky?5:+(e===P.radius||e===P.frame));t.k.forEach((e,t)=>{for(let e=0;e<f[t];e++)d.push(t,(e+u.r(.25,.75))/f[t],u.f()**2*.55+.35,u.f())}),this.B=d;let p=new So;p.setAttribute(`position`,new K([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),p.setIndex([0,1,2,0,2,3]),this.ba=new ha(new Float32Array(d.length),4),p.setAttribute(`aT`,this.ba),this.uGlue={value:1};let m=this.beads=cu(p,{shadow:null,transparent:!0,uniforms:{...c,uGlue:this.uGlue},vert:`uniform sampler2D uNodes; vec4 node(float i){ int k = int(i + .5); return texelFetch(uNodes, ivec2(k % 64, k / 64), 0); }
uniform float uGlue; in vec4 aT; out vec2 vU; out vec3 vP, vX, vY, vZ; out float vA; vec4 place(){ float k = fract(aT.y); vec3 c = mix(node(aT.x).xyz, node(floor(aT.y)).xyz, k), v = uCam - c; float L = length(v), px = L * uPx, r = aT.z * (.045 * uGlue + .62 * smoothstep(aT.w * .45, 1., max(uDew, uWet * .8 - .2))); float R = max(r, px * .75); vA = clamp(r * r / (R * R) * 1.6, 0., 1.); vZ = v / L; vX = normalize(cross(vec3(0, 1, 0), vZ)); vY = cross(vZ, vX); vU = position.xy; c.y -= r * .25; vP = c + (vX * vU.x + vY * vU.y) * R; return vec4(vP, 1.); }`,frag:`in vec2 vU; in vec3 vP, vX, vY, vZ; in float vA; void main(){ float r = dot(vU, vU); if (r > 1. || vA < .02) discard; vec3 n = vec3(vU, sqrt(1. - r)), N = vX * n.x + vY * n.y + vZ * n.z, I = -vZ; float f = .02 + .98 * pow(1. - n.z, 5.), sh = sunlight(vP, vec3(0, 1, 0)); vec3 c = around(normalize(I * .55 - N * .95)) * mix(1.05, .5, smoothstep(.5, 1., r)); c = mix(c, around(reflect(I, N)), f); c += uSunCol * sh * pow(max(0., dot(N, normalize(vZ + uSun))), 160.) * 8.; c += uSunCol * sh * pow(max(0., dot(N, normalize(vZ * .6 - uSun))), 12.) * .7; O = vec4(haze(c, vP), vA * smoothstep(1., .82, r)); }`});m.renderOrder=9,e.add(m),this.topology=-1,this.act=new Float32Array(n)}update(e,t,n=!0){let r=this.web;if(this.lines.visible=this.beads.visible=n,!n)return;if(this.uSense.value=t,this.uGlue.value=r.glue,this.topology!==r.topology){this.topology=r.topology;let e=0,t=0,n=this.at.array,i=this.ba.array;for(let t=0;t<r.k.length;t++)r.on[t]&&(n[e*4]=r.a[t],n[e*4+1]=r.b[t],n[e*4+2]=this.W[r.k[t]],n[e++*4+3]=r.k[t]);for(let e=0;e<this.B.length;e+=4){let n=this.B[e];r.on[n]&&(i[t*4]=r.a[n],i[t*4+1]=r.b[n]+this.B[e+1]*.98+.01,i[t*4+2]=this.B[e+2],i[t++*4+3]=this.B[e+3])}this.lines.geometry.instanceCount=e,this.beads.geometry.instanceCount=t,this.at.needsUpdate=this.ba.needsUpdate=!0}let i=this.act;if(i.fill(0),t>.01)for(let t of r.signals){let n=e-t.t;if(n>1.6)continue;let a=n*3.2;for(let e=0;e<r.count;e++){let r=t.D[e];if(r>1e8)continue;let o=r-a;if(o>.12)continue;let s=t.amp*Math.exp(-r*.8)*Math.exp(Math.min(0,o)*2.3)*Math.exp(-n*1.3)*1.5;s>i[e]&&(i[e]=s)}}let a=this.data,o=r.p;for(let e=0;e<r.count;e++)a[e*4]=o[e*3],a[e*4+1]=o[e*3+1],a[e*4+2]=o[e*3+2],a[e*4+3]=Math.min(1.3,i[e]);this.tex.needsUpdate=!0}},Zd=`out vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Qd=class{constructor(e,t){this.r=e,this.q=t,this.cam=new xo(-1,1,1,-1,0,1),this.quad=new da(new Da(2,2)),this.quad.frustumCulled=!1,this.scene=new Ur,this.scene.add(this.quad);let n=(e,t)=>new La({glslVersion:mn,vertexShader:Zd,fragmentShader:`precision highp float; in vec2 vU; out vec4 O;
`+e,uniforms:t,depthTest:!1,depthWrite:!1});this.u={uNear:{value:.3},uFar:{value:3e3},uFocus:{value:40},uAp:{value:.5},uSlack:{value:.25},tC:{value:null},tD:{value:null},tB:{value:null},uPix:{value:new In},uExp:{value:1},uTint:{value:new W(1,1,1)},uFade:{value:1},uSense:{value:0},uDof:{value:1}},this.down=n(`uniform sampler2D tC, tD; uniform vec2 uPix; uniform float uExp;uniform float uNear, uFar, uFocus, uAp, uSlack; float dist(float z){ return uNear * uFar / (uFar - z * (uFar - uNear)); } float coc(float d){ float a = abs(d - uFocus) - uSlack * uFocus; return clamp(max(0., a) / d * uAp, 0., 1.); }void main(){ vec3 c = vec3(0.); float w = 0., k = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec2 u = vU + (vec2(x, y) * 2. - 1.) * uPix; vec3 s = min(texture(tC, u).rgb, vec3(3.2 / uExp)); float q = coc(dist(texture(tD, u).r)), e = .02 + q; c += s * e; w += e; k = max(k, q); } O = vec4(c / w, k); }`,this.u),this.blur=n(`uniform sampler2D tC; uniform vec2 uPix; void main(){ vec4 m = texture(tC, vU); vec3 c = m.rgb; float w = 1., k = m.a, R = 7.5 * max(k, .12); for (int i = 1; i < 22; i++) { float f = float(i), r = sqrt(f / 21.), a = f * 2.39996; vec2 o = vec2(cos(a), sin(a)) * r * 7.5; vec4 s = texture(tC, vU + o * uPix); float e = smoothstep(r - .25, r + .05, max(s.a, 0.) ) ; e = max(e, step(r * 7.5, R) * .6); float lum = 1. + dot(s.rgb, vec3(.35)); c += s.rgb * e * lum; w += e * lum; k = max(k, s.a * e * .8); } O = vec4(c / w, k); }`,{tC:{value:null},uPix:{value:new In}}),this.soft=n(`uniform sampler2D tC; uniform vec2 uPix; void main(){ vec4 m = texture(tC, vU), s = m; float w = 1., R = 2.4 * smoothstep(.05, .5, m.a); for (int i = 0; i < 8; i++) { float a = float(i) * .7854 + .4; vec4 q = texture(tC, vU + vec2(cos(a), sin(a)) * uPix * R * (i % 2 == 0 ? 1. : .55)); s += q; w += 1.; } O = s / w; }`,{tC:{value:null},uPix:{value:new In}}),this.final=n(`uniform sampler2D tC, tD, tB; uniform vec2 uPix; uniform vec3 uTint; uniform float uExp, uFade, uSense, uDof;uniform float uNear, uFar, uFocus, uAp, uSlack; float dist(float z){ return uNear * uFar / (uFar - z * (uFar - uNear)); } float coc(float d){ float a = abs(d - uFocus) - uSlack * uFocus; return clamp(max(0., a) / d * uAp, 0., 1.); }
      vec3 tone(vec3 x){ x *= uExp * uTint; vec3 a = x * (2.51 * x * .36 + .03) , b = x * (2.43 * x * .36 + .59 * .6) + .14; return clamp(a / b, 0., 1.); }
      vec3 at(vec2 u){ vec3 c = texture(tC, u).rgb; if (uDof > .5) { float q = coc(dist(texture(tD, u).r)); vec4 b = texture(tB, u); c = mix(c, b.rgb, smoothstep(.06, .34, max(q, (b.a - .3) * .9))); } return pow(tone(c), vec3(1. / 2.2)); }
      void main(){ vec3 m = at(vU), a = at(vU + vec2(-uPix.x, -uPix.y) * .5), b = at(vU + vec2(uPix.x, uPix.y) * .5), c = at(vU + vec2(uPix.x, -uPix.y) * .5), d = at(vU + vec2(-uPix.x, uPix.y) * .5); const vec3 L = vec3(.3, .59, .11); float la = dot(a, L), lb = dot(b, L), lc = dot(c, L), ld = dot(d, L), lm = dot(m, L), lo = min(lm, min(min(la, lb), min(lc, ld))), hi = max(lm, max(max(la, lb), max(lc, ld))); vec3 o = m; if (hi - lo > max(.04, hi * .10)) o = mix(m, (a + b + c + d) * .25, .75); else o += (m - (a + b + c + d) * .25) * .35;
        float l = dot(o, L); o = mix(vec3(l), o, 1.12 - .8 * uSense); o = mix(o, o * o * (3. - 2. * o), .22); o *= 1. - .22 * pow(length(vU - .5) * 1.25, 2.6); o *= uFade; O = vec4(o + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 255., 1.); }`,this.u)}size(e,t){for(let e of[this.main,this.a,this.b])e?.depthTexture?.dispose(),e?.dispose();let n=(e,t,n)=>new rr(e,t,{type:et,depthBuffer:n,minFilter:We,magFilter:We});this.main=n(e,t,!0),this.main.depthTexture=new xa(e,t,Qe),this.a=n(Math.ceil(e/3),Math.ceil(t/3),!1),this.b=n(Math.ceil(e/3),Math.ceil(t/3),!1),this.w=e,this.h=t}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}draw(e=!0){let t=this.u;t.tC.value=this.main.texture,t.tD.value=this.main.depthTexture,t.uPix.value.set(1/this.w,1/this.h),t.uDof.value=+!!e,e&&(this.pass(this.down,this.a),this.blur.uniforms.tC.value=this.a.texture,this.blur.uniforms.uPix.value.set(1/this.a.width,1/this.a.height),this.pass(this.blur,this.b),this.soft.uniforms.tC.value=this.b.texture,this.soft.uniforms.uPix.value.set(1/this.a.width,1/this.a.height),this.pass(this.soft,this.a),t.tB.value=this.a.texture),this.pass(this.final,null)}},$d={Mobile:{scale:.75,mirror:0,max:760,detail:.6,scatter:.62,meadow:700,shadow:1024,dof:!1,dpr:1},Performance:{scale:.8,mirror:.34,max:900,detail:.75,scatter:.8,meadow:1300,shadow:2048,dof:!0,dpr:1},Balanced:{scale:1,max:1080,mirror:.5,detail:1,scatter:1,meadow:2200,shadow:2048,dof:!0,dpr:1.25},Cinematic:{scale:1,max:2160,mirror:.7,detail:1.6,scatter:1.15,meadow:3200,shadow:4096,dof:!0,dpr:2}},ef=(e,t)=>{let n=e.o??e.p;return a.dist(n,e.p)>40?e.p:a.lerp(n,e.p,t)},tf=class{constructor(e,t,n,r=`Performance`){let i=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});if(!i)throw Error(`This browser has no WebGL 2`);this.q=$d[r],this.name=r;let a=this.r=new ru({canvas:e,context:i});if(a.outputColorSpace=cn,a.toneMapping=0,a.autoClear=!1,a.info.autoReset=!1,!i.getExtension(`EXT_color_buffer_float`))throw Error(`This graphics card cannot draw to floating point pictures`);this.canvas=e,this.w=t,this.scene=new Ur,this.cam=new bo(62,1,.3,3e3),this.post=new Qd(a,this.q),this.sh=new lu(a,this.q.shadow),this.hab=new xu(this.scene,t.place,n,this.q),this.orb=new hd(this.scene,`orb`),this.jumper=new hd(this.scene,`jumper`),this.ants=new Ad(this.scene),this.flies=new zd(this.scene),this.lice=new qd(this.scene),this.little=new Yd(this.scene),this.web=new Xd(this.scene,t.web),this.rainy(),this.trail(),this.focus=60,this.exposure=1,this.opt={dof:!0,calm:!1,sense:0,scent:0,focus:null},this.size()}setWorld(e){this.w=e,this.web.web=e.web,this.web.topology=-1,this.hab.wlast=-1,this.ants.feet.clear(),this.flies.feet.clear(),this.orb.feet.reset(),this.jumper.feet.reset(),this.sh.next=0,this.lit=!1}size(e=innerWidth,t=innerHeight){let n=this.q,r=Math.min(devicePixelRatio||1,n.dpr)*n.scale*Math.min(1,n.max/(t*Math.min(devicePixelRatio||1,n.dpr)*n.scale)),i=Math.max(320,Math.round(e*r)),a=Math.max(180,Math.round(t*r));this.r.setPixelRatio(1),this.r.setSize(i,a,!1),this.post.size(i,a),this.cam.aspect=e/t,this.pw=i,this.ph=a}daylight(e){let n=this.w.weather,i=me(n.hour),a=(t((n.hour-6.1)/13.9)-.5)*Math.PI*.92,o=Math.max(.07,i*.92),s=Math.sqrt(1-o*o),c=r(-.06,.12,i),l=1-r(.05,.5,i),u=1-n.cloud*.9;i>-.03?Y.uSun.value.set(-Math.sin(a)*s*.92,o,-Math.cos(a)*s*.7-.12).normalize():Y.uSun.value.set(.42,.66,-.62).normalize();let d=1-r(-.12,.1,i),f=c*u;i>-.03?Y.uSunCol.value.set(3.4*f,(3.15-1.25*l)*f,(2.7-1.95*l)*f):Y.uSunCol.value.set(.115,.14,.185).multiplyScalar(u);let p=.1+.9*c;Y.uSky.value.set((.5+.1*n.cloud+.12*l)*p,(.57+.04*n.cloud)*p,(.72-.02*n.cloud)*p).multiplyScalar(1-.35*n.rain).lerp(iu(.02,.026,.038),d),Y.uMeadow.value.set(.165,.205,.07).multiplyScalar(.35*p*(1-.3*n.cloud)+.65*f).add(iu(.05,.062,.028).multiplyScalar(p)).lerp(iu(.017,.022,.021),d),Y.uGround.value.set(.125,.092,.056).multiplyScalar(.35*p+.65*f).lerp(iu(.014,.0145,.015),d),Y.uHaze.value.copy(Y.uMeadow.value).multiplyScalar(1.35).lerp(Y.uSky.value,.22),Y.uDew.value=n.dew,Y.uWet.value=t(n.wet),Y.uWind.value=n.wind.speed,this.hab.uSky.uNight.value=d,this.hab.uSky.uCloud.value=n.cloud;let m=t(1.12/(.32*Y.uSunCol.value.y+1.2*Y.uSky.value.y+.012)**.72,.55,9)*(1-.12*d);this.want=Y.uUnder.value>.5?1.7:m,this.exposure=this.lit?this.exposure+(this.want-this.exposure)*(1-Math.exp(-e*1.8)):this.want,this.lit=!0}ground=e=>{let t=this.w.solid.near(e,6);return t?[t.p[0],t.p[1],t.p[2]]:e};thread=e=>{let n=this.w.web,r=n.nodeAt(e,26);if(r<0)return this.ground(e);let i=null,o=1e9;for(let s of n.adj[r]){if(!n.on[s])continue;let r=n.at(n.a[s]),c=n.at(n.b[s]),l=a.sub(c,r),u=t(a.dot(a.sub(e,r),l)/(a.dot(l,l)||1)),d=a.mad(r,l,u),f=a.dist(d,e);f<o&&(o=f,i=d)}return i??e};frame(e,n,r){let i=this.w,o=this.cam,s=i.t-(1-n)/30,c=this.opt;Y.uTime.value=s,o.position.set(...r.eye),o.up.set(0,1,0),o.lookAt(...r.at),r.fov&&(o.fov=r.fov),o.updateProjectionMatrix(),o.updateMatrixWorld(),Y.uCam.value.copy(o.position),Y.uPx.value=2*Math.tan(o.fov*Math.PI/360)/this.ph;let l=r.eye,u=re.inNest(...l)&&l[1]<b(l[0],l[2])-1&&re.nest(...l)<1;Y.uUnder.value=+!!u,this.under=u,Y.uLamp.value=u?1.5:0;let d=a.norm(a.sub(r.at,l));Y.uLampPos.value.set(...a.add(l,[0,2.5,0])),this.daylight(e);let f=Ie(i.weather.wind),p=(e,t)=>t>.01?a.mul(f(e,s),t):[0,0,0],m=(e,t)=>{let n=a.sub(e,l),r=a.len(n);return r>12+t&&a.dot(n,d)<-t*1.5?1e9:r};i.web.move(e,s,i.weather.wind,f);{let r=i.orb,o=m(r.p,40);if(o<900&&!u){let s=r.o&&a.dist(r.o,r.p)<20?a.lerp(r.o,r.p,n):r.p,l=i.web;!r.path?.length&&r.v===0&&r.node>=0&&(s=a.lerp(s,a.mad(l.at(r.node),r.n,3.2),.85));{let e=l.nodeAt(s,26);e>=0&&e===this.webN&&this.orb.feet.carry(a.sub(l.at(e),this.webP),this.thread),this.webN=e,this.webP=e>=0?l.at(e):null}let u=r.state===`wrap`&&i.eco.flies.find(e=>e.id===r.prey);this.orb.draw(e,{p:s,n:r.n,f:r.f,v:r.v},this.thread,{lod:c.calm||o>150?1:0,reach:u?.p,busy:+!!u,fat:.92+.16*t(r.belly/3200),tuck:r.state===`hide`&&!r.path?.length?.8:0})}else this.orb.herd.begin(),this.orb.herd.end()}{let t=i.jumper,o=m(t.p,20),s=this.jumper;if(o<500&&!u&&!r.hide?.jumper){let r=ef(t,n),l=i.held===t?a.lerp(t.of??t.f,t.f,n):t.f;s.herd.off=p(r,t.flex??0),this.air=(this.air??0)+(+(t.state===`air`)-(this.air??0))*(1-Math.exp(-e*40)),s.draw(e,{p:r,n:t.n,f:l,v:t.v},this.ground,{lod:c.calm||o>70?1:0,air:this.air>.05?this.air:0,lift:t.lift??0,tuck:t.crouch??(t.state===`stalk`?.5:t.state===`sleep`?.9:0)})}else s.herd.begin(),s.herd.end()}let h=this.ants;h.begin(e);for(let e of i.colony.ants){if(e.out===u&&!(u&&a.dist(e.p,w[0].p)<30)&&!(e.out===!1&&a.dist(e.p,w[0].p)<14))continue;let t=m(e.p,5);if(t>480||r.hide?.ant===e.id)continue;let i=ef(e,n);h.herd.off=p(i,e.out?e.flex??0:0),h.add({p:i,n:e.n,f:e.f,v:e.v},this.ground,{id:e.id,lod:t<32*this.q.detail?0:1,size:e.size,full:e.crop/250,load:e.crumb?.8:e.bit?.9:0,busy:+(e.job===`feed`||e.state===`unload`)})}if(u){let e=i.colony.queen;h.herd.off=[0,0,0],h.add({...e,v:0},this.ground,{id:`queen`,lod:0,size:1.75,queen:!0})}h.end();let g=this.flies;if(g.begin(e),!u)for(let e of i.eco.flies){let t=m(e.p,6);if(t>700)continue;let r=ef(e,n),i=e.state===`web`||e.state===`held`;g.herd.off=e.state===`sit`?p(r,e.flex??0):[0,0,0],g.add({p:r,n:e.n,f:e.f},this.ground,{id:e.id,lod:t<50*this.q.detail?0:1,size:e.size,flying:e.state===`fly`,wrap:e.wrapped??(e.state===`held`?.06:0),struggle:i&&!e.held?.5+.5*Math.sin(s*2.3):0})}g.end();let _=this.lice;if(_.begin(e),!u)for(let e of i.eco.lice)m(e.p,12)<500&&_.add({p:ef(e,n),n:e.n,f:e.f},{size:e.size,d:e.d,lod:m(e.p,12)<75*this.q.detail?0:1},this.ground);_.end();let v=this.little;if(u){let e=i.colony.brood,t=e=>[i.colony.spot(e),a.norm([Math.cos(e.s*40),0,Math.sin(e.s*40)]),[0,1,0],e.kind===`larva`?.45+.7*e.age:1];v.put(v.eggs,e.filter(e=>e.kind===`egg`).map(t)),v.put(v.larvae,e.filter(e=>e.kind===`larva`).map(t)),v.put(v.pupae,e.filter(e=>e.kind===`pupa`).map(t)),v.put(v.aphids,[]),v.put(v.falls,[])}else{for(let e of[v.eggs,v.larvae,v.pupae])v.put(e,[]);let e=a.dist([-165,200,120],l)<480;v.put(v.aphids,e?i.eco.aphids.map(e=>[a.add(e.p,p(e.p,1)),e.f,e.n,.55+.5*e.size]):[]),v.put(v.falls,i.eco.falls.map(e=>[e.p,[Math.cos(e.a),0,Math.sin(e.a)],e.n??[0,1,0],.55+.6*e.mass/e.first]))}if(this.web.update(s,c.sense,!u),this.showTrail(c.scent),this.fallRain(e,l,u),(i.water.acc<.04||this.hab.wlast<0)&&(this.hab.wlast=1,this.hab.setWater(i.water)),this.hab.uWater.uRain.value=i.weather.rain,this.hab.update(o,u),u){let e=this.hab.uAnts.value,t=i.colony.ants.filter(e=>!e.out).map(e=>[a.dist(e.p,l),e]).concat([[a.dist(i.colony.queen.p,l),i.colony.queen]]).sort((e,t)=>e[0]-t[0]);for(let r=0;r<20;r++){let o=t[r]?.[1];o?e[r].set(...a.mad(ef(o,n),o.n,.55),o===i.colony.queen?1.5:.85):e[r].set(0,1e4,0,1)}}if(!u||!this.shaded){this.shaded=!0;let e=iu(...a.mad(l,d,34));this.sh.update(this.scene,e,52,performance.now()/1e3+(this.fixed?this.sh.next:0))}let y=this.r,x=this.post,S=c.focus??r.focus??60;this.focus*=Math.exp((Math.log(S)-Math.log(this.focus))*(1-Math.exp(-e*5))),x.u.uFocus.value=this.focus,x.u.uSlack.value=r.slack??.5,x.u.uAp.value=r.aperture??.42,x.u.uNear.value=o.near,x.u.uFar.value=o.far,x.u.uExp.value=this.exposure,x.u.uFade.value=r.fade??1,x.u.uSense.value=Math.max(c.sense*.7,c.scent*.35),y.info.reset(),o.userData.w=this.pw,o.userData.h=this.ph,u||this.hab.mirror(y,this.scene,o,this.q.mirror,this.fixed||(this.odd=!this.odd)||this.q.detail>=1),y.setRenderTarget(x.main),y.setClearColor(0,1),y.clear(),y.render(this.scene,o),x.draw(c.dof&&this.q.dof)}trail(){let e=new So;e.setAttribute(`position`,new K([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),this.ta=new ha(new Float32Array(4*4e3),4),e.setAttribute(`aT`,this.ta),this.tm=cu(e,{shadow:null,transparent:!0,depthWrite:!1,uniforms:{uSense:this.ts={value:0}},vert:`in vec4 aT; out vec2 vU; out vec3 vP; out float vS; vec4 place(){ vU = position.xz; vS = aT.w; vec3 v = normalize(uCam - aT.xyz), x = normalize(cross(vec3(0, 1, 0), v)); vP = aT.xyz + v * min(9., distance(uCam, aT.xyz) * .3) + (x * vU.x + cross(v, x) * vU.y) * 3.6; return vec4(vP, 1.); }`,frag:`in vec2 vU; in vec3 vP; in float vS; uniform float uSense; void main(){ float r = dot(vU, vU), a = max(0., 1. - r); a = sqrt(a) * a * clamp(.12 + vS / 7., 0., 1.) * uSense * smoothstep(420., 200., distance(vP, uCam)) * smoothstep(12., 40., distance(vP, uCam)); O = vec4(mix(vec3(.16, .5, .95), vec3(1., .62, .12), clamp(vS / 9., 0., 1.)) * (.9 + .25 * sin(uTime * 2. - vP.x * .1)), a * .62); }`}),this.tm.renderOrder=10,this.scene.add(this.tm)}showTrail(e){if(this.ts.value=e,this.tm.visible=e>.01,!this.tm.visible||(this.tw=(this.tw??0)+1)%10>1)return;let t=this.w.scent,n=this.ta.array,r=0;for(let e of t.m.values()){let i=e[0]*Math.exp(e[1]-t.age);i<.12||r>=4e3||(n[r*4]=e[2],n[r*4+1]=e[3]+1,n[r*4+2]=e[4],n[r++*4+3]=i)}this.tm.geometry.instanceCount=r,this.ta.needsUpdate=!0}rainy(){let e=this.rn=170,t=new So;t.setAttribute(`position`,new K([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.ra=new ha(new Float32Array(e*4),4),t.setAttribute(`aT`,this.ra),this.rm=cu(t,{shadow:null,transparent:!0,depthWrite:!1,vert:`in vec4 aT; out vec3 vP; out vec2 vU; vec4 place(){ vec3 v = uCam - aT.xyz, x = normalize(cross(vec3(0, 1, 0), v)); vU = position.xy; vP = aT.xyz + x * position.x * aT.w + vec3(0, position.y * 95., 0); return vec4(vP, 1.); }`,frag:`in vec3 vP; in vec2 vU; void main(){ float a = (1. - vU.x * vU.x) * smoothstep(0., .12, vU.y) * smoothstep(1., .5, vU.y); vec3 c = around(vec3(vU.x, .4, .3)) * 1.5; O = vec4(haze(c, vP), a * .30); }`}),this.rm.renderOrder=11,this.scene.add(this.rm),this.drops=Array.from({length:e},()=>({y:-1,p:[0,0,0],end:0,w:1}));let n=new So;n.setAttribute(`position`,new K([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.sa=new ha(new Float32Array(4*700),4),n.setAttribute(`aT`,this.sa),this.sm=cu(n,{shadow:null,vert:`in vec4 aT; out vec2 vU; out vec3 vP, vX, vY, vZ; vec4 place(){ vZ = normalize(uCam - aT.xyz); vX = normalize(cross(vec3(0, 1, 0), vZ)); vY = cross(vZ, vX); vU = position.xy; vP = aT.xyz + (vX * vU.x + vY * vU.y) * aT.w; return vec4(vP, 1.); }`,frag:`in vec2 vU; in vec3 vP, vX, vY, vZ; void main(){ float r = dot(vU, vU); if (r > 1.) discard; vec3 n = vec3(vU, sqrt(1. - r)), N = vX * n.x + vY * n.y + vZ * n.z, I = -vZ; if (distance(vP, uCam) < 9.) discard; vec3 c = mix(around(normalize(I * .55 - N * .95)), around(reflect(I, N)), .02 + .98 * pow(1. - n.z, 5.)); c += uSunCol * pow(max(0., dot(N, normalize(vZ + uSun))), 200.) * 6.; O = vec4(haze(c, vP), 1.); }`}),this.scene.add(this.sm),this.spl=[]}fallRain(t,n,r){let i=r?0:this.w.weather.rain,o=this.ra.array,s=0;for(let r=0;r<this.rn;r++){let a=this.drops[r];if(a.y<a.end){if(a.hit&&(a.hit=!1,this.splash([a.p[0],a.end,a.p[2]],a.w,a.wet)),r/this.rn>i*1.05)continue;let t=Math.random()*e,o=Math.sqrt(Math.random())*260;a.p=[n[0]+Math.cos(t)*o,0,n[2]+Math.sin(t)*o],a.w=.5+Math.random()*.75;let s=b(a.p[0],a.p[2]),c=this.w.water.skin(a.p[0],a.p[2]);if(a.end=c??s,a.wet=c!==null,Math.random()<.5)for(let e=Math.min(170,n[1]+70);e>a.end+6;e-=9){let t=this.w.solid.near([a.p[0],e,a.p[2]],5);if(t&&t.d<4.5){a.end=t.p[1],a.wet=!1;break}}a.y=a.end+700+Math.random()*2200,a.hit=!0}a.y-=6200*t,a.y>a.end&&(o[s*4]=a.p[0],o[s*4+1]=a.y,o[s*4+2]=a.p[2],o[s++*4+3]=a.w)}this.rm.geometry.instanceCount=s,this.rm.visible=s>0,this.ra.needsUpdate=s>0;let c=this.sa.array,l=0;this.spl=this.spl.filter(e=>(e.t+=t,e.v[1]-=5200*t,e.p=a.mad(e.p,e.v,t),e.t<e.life&&e.p[1]>e.end-1));for(let e of this.spl)l<700&&(c[l*4]=e.p[0],c[l*4+1]=e.p[1],c[l*4+2]=e.p[2],c[l++*4+3]=e.r);this.sm.geometry.instanceCount=l,this.sm.visible=l>0,this.sa.needsUpdate=l>0}splash(t,n,r){if(this.spl.length>640)return;let i=6+Math.floor(n*7);for(let a=0;a<i;a++){let o=a/i*e+Math.random()*.5,s=150+Math.random()*330;this.spl.push({p:[...t],v:[Math.cos(o)*s*.55,s*(r?1.25:.9),Math.sin(o)*s*.55],r:(.14+.34*Math.random()**2)*n*1.4,t:0,life:.6,end:t[1]})}this.onDrop?.(t,n,r)}range(e,t,n=700){let r=2,i=this.w;for(let o=0;o<60&&r<n;o++){let o=a.mad(e,t,r);if(o[1]>420)return n;let s=i.solid.near(o,12);if(s&&s.d<.5+r*.012)return r;r+=s?Math.max(.6,s.d*.9):11}return r}info(){let e=this.r.info;return{calls:e.render.calls,tris:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,size:this.pw+`x`+this.ph,profile:this.name}}},nf=new Set([`grass`,`tansy`,`stalk`,`dandelion`,`twig`]),rf=(e,t)=>[Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)],af=class{constructor(e,t=[20,0,150],n=-1.75){this.w=e,this.yaw=n,this.pitch=.02,this.eye=3.4,this.speed=0,this.f=[1,0,0],this.n=[0,1,0],this.on=`soil`,this.flex=0,this.vy=null,this.bob=0,this.p=[t[0],b(t[0],t[2]),t[2]],R(e.solid,this,a.add(this.p,[0,2,0]),8),this.up=[0,1,0],this.smooth=[...this.p]}look(e,n){this.yaw=i(this.yaw+e),this.pitch=t(this.pitch+n,-1.5,1.5)}save(){return{p:this.p,yaw:this.yaw,pitch:this.pitch}}load(e){e&&e.p?.every(Number.isFinite)&&(this.p=[...e.p],this.yaw=e.yaw,this.pitch=e.pitch,R(this.w.solid,this,this.p,14),this.smooth=[...this.p])}step(e,n){let r=this.w,i=this.p,o=rf(this.yaw,this.pitch),s=nf.has(this.on),c=[-Math.sin(this.yaw),0,Math.cos(this.yaw)],l=Math.min(1,Math.hypot(n.x,n.y)),u=this.n[1]>.75&&Math.abs(this.pitch)<1.2?[Math.cos(this.yaw),0,Math.sin(this.yaw)]:o;if(this.vy){this.vy[1]-=900*e,this.vy[0]*=1-e,this.vy[2]*=1-e;let t=a.mad(this.p,this.vy,e),n=r.solid.near(t,4);n&&n.d<1&&this.vy[1]<0||t[1]<b(t[0],t[2])&&!re.inNest(...t)?(this.vy=null,R(r.solid,this,t,9)):(this.p=t,this.n=a.norm(a.lerp(this.n,[0,1,0],.1)))}else{if(l>.05){let t=(n.run?105:42)*l*(n.slow?.35:1),i=a.norm(a.add(a.mul(u,n.y),a.mul(c,n.x))),o={p:this.p,n:this.n,on:this.on,flex:this.flex,prim:this.prim};this.f=a.flat(i,this.n,this.f);let d=t*e;for(;d>0;){let e=Math.min(d,1.4);if(d-=e,!be(r.solid,this,e,1.6,a.flat(i,this.n,this.f))){R(r.solid,this,this.p,14);break}}if(nf.has(this.on)&&!s&&this.pitch<.42&&o.n[1]>.3){let n=a.mad(o.p,a.flat(i,[0,1,0]),t*e);Object.assign(this,o);let r=b(n[0],n[2]);Math.abs(o.p[1]-r)<6&&(this.p=[n[0],r,n[2]],this.n=[0,1,0],this.on=`soil`,this.flex=0)}}let t=r.water.skin(this.p[0],this.p[2]);t!==null&&this.p[1]<t&&!re.inNest(...this.p)?(this.p=[this.p[0],t,this.p[2]],this.n=[0,1,0],this.on=`water`,this.flex=0):this.on===`water`&&R(r.solid,this,this.p,8),n.jump&&(this.vy=a.add(a.mul(this.n,150),a.add(a.mul(o,n.y>.1?130:40),[0,60,0])),this.p=a.mad(this.p,this.n,1.6),this.on=`air`)}this.p=[t(this.p[0],-428,428),this.p[1],t(this.p[2],-428,428)];let d=a.dist(i,this.p);this.speed+=(d/Math.max(e,.001)-this.speed)*(1-Math.exp(-e*10)),this.walk=(this.walk??0)+d,this.up=a.norm(a.lerp(this.up,this.n,1-Math.exp(-e*7))),this.smooth=a.dist(this.smooth,this.p)>30?[...this.p]:a.lerp(this.smooth,this.p,1-Math.exp(-e*22))}view(e,n){let r=Ie(this.w.weather.wind)(this.smooth,e),i=this.vy?0:this.flex??0,o=n.still?0:Math.sin(this.walk*.55)*.16*t(this.speed/40),s=a.add(a.mad(a.add(this.smooth,a.mul(r,i)),this.up,this.eye),[0,o,0]),c=b(s[0],s[2]);!re.inNest(...s)&&s[1]<c+1.4&&(s[1]=c+1.4);for(let e=0;e<2;e++){let e=this.w.solid.near(s,2);e&&e.d<1.3&&(s=a.mad(s,e.n,1.3-e.d))}return{eye:s,at:a.add(s,a.mul(rf(this.yaw,this.pitch),10)),fov:n.fov}}},of=class{constructor(e){this.w=e;let t=this.j=e.jumper;e.held=t,t.state!==`feed`&&t.set(`scan`),t.v=0,this.yaw=Math.atan2(t.f[2],t.f[0]),this.pitch=-.12,this.cam=null,this.charge=0,this.first=!1}leave(){let e=this.j;this.w.held=null,e.crouch=void 0,e.state!==`air`&&e.state!==`feed`&&e.set(`scan`,1),e.v=0,e.goal=null}look(e,n){this.yaw=i(this.yaw+e),this.pitch=t(this.pitch+n,-1.2,1.2)}aim(){let e=this.j,t=rf(this.yaw,this.pitch),n=a.add(a.mad(e.p,e.n,2.6),a.mul(t,1)),r=3,i=this.w;this.fly=null;let o=9;for(let e of i.eco.flies){if(e.state!==`sit`)continue;let r=a.sub(a.mad(e.p,e.n,1),n),i=a.dot(r,t);if(i<4||i>85)continue;let s=a.dist(r,a.mul(t,i));s<3+i*.1&&s<o&&(o=s,this.fly=e)}if(this.fly)return this.fly.p;for(;r<88;){let e=a.mad(n,t,r),o=i.solid.near(e,9);if(o&&o.d<.7&&r>6)return[...o.p];r+=o?Math.max(.7,o.d*.85):8}let s=a.mad(n,t,60);for(let e=s[1];e>-20;e-=5){let t=i.solid.near([s[0],e,s[2]],5);if(t)return[...t.p]}return null}step(e,n){let r=this.j,i=this.w;if(r.of=r.f,this.target=null,r.state===`air`){this.charge=0;return}if(r.state===`feed`){r.v=0;return}let o=rf(this.yaw,this.pitch),s=a.flat(o,r.n,r.f),c=t(a.dot(s,r.f),-1,1),l=Math.acos(c),u=Math.sign(a.dot(a.cross(r.f,s),r.n))||1;r.f=a.flat(a.turn(r.f,r.n,u*Math.min(l,11*e)),r.n,r.f),r.lift=t(a.dot(o,r.n)*.8,-.15,.6);let d=Math.min(1,Math.hypot(n.x,n.y));if(d>.05&&!n.hold){let t=a.norm(a.add(a.mul(r.f,n.y),a.mul(a.cross(r.f,r.n),n.x))),o=(n.run?62:32)*d*(n.slow?.35:1),s=r.p;r.span=8,be(i.solid,r,o*e,1.8,t)||R(i.solid,r,r.p,14),r.v=o*Math.sign(n.y||1),r.d+=a.dist(s,r.p)}else r.v=0;let f=i.water.skin(r.p[0],r.p[2]);if(f!==null&&r.p[1]<f){let e=a.mad(r.p,r.f,-3);R(i.solid,r,[e[0],e[1]+2,e[2]],10)}if(n.hold)this.charge=Math.min(1,this.charge+e*4),this.target=this.aim(),r.crouch=this.charge;else{if(this.charge>.15||n.jump){let t=this.aim();t&&(r.prey=this.fly?.id??null,r.crouch=0,r.hop(t,e))}this.charge=0,r.crouch=void 0}}view(e,t,n,r){let i=this.j,o=a.dist(i.o??i.p,i.p)>40||i.state!==`air`?i.p:a.lerp(i.o,i.p,r),s=rf(this.yaw,this.pitch),c=a.mul(Ie(this.w.weather.wind)(o,e),i.state===`air`?0:i.flex??0),l=a.add(o,c),u=this.up=a.norm(a.lerp(this.up??i.n,i.n,1-Math.exp(-n*6)));if(this.at=this.at&&a.dist(this.at,l)<80?a.lerp(this.at,l,1-Math.exp(-n*(i.state===`air`?26:16))):l,this.first){let e=a.add(a.mad(l,u,2.3),a.mul(s,2.6));return{eye:e,at:a.add(e,a.mul(s,10)),fov:Math.min(95,t.fov+18),hide:{jumper:!0}}}let d=a.mad(a.mad(this.at,u,4.2),s,1),f=17;for(let e=2;e<=17;e+=1.5){let t=this.w.solid.near(a.mad(d,s,-e),3);if(t&&t.d<1.2){f=Math.max(3,e-1.5);break}}this.len=Math.min(f,(this.len??f)+n*20);let p=a.mad(d,s,-this.len);return{eye:p,at:a.add(p,a.mul(s,10)),fov:t.fov*.86,focus:this.len+4,slack:1.6,aperture:.3}}},sf=class{constructor(e,t,n){this.w=e,this.kind=t,this.id=n,this.yaw=t===`web`?1.25:-1.2,this.pitch=t===`web`?.05:.42,this.r=t===`web`?62:17}look(e,n){this.yaw=i(this.yaw+e),this.pitch=t(this.pitch-n,-.6,1.3)}subject(){if(this.kind===`web`)return this.w.web.at(0);let e=this.w.colony.ants.find(e=>e.id===this.id);return e||(e=this.w.colony.ants.find(e=>e.out)??this.w.colony.ants[0],this.id=e?.id),this.ant=e,e?a.lerp(e.o??e.p,e.p,this.k??1):[0,5,0]}next(){let e=this.w.colony.ants.filter(e=>e.out),t=e.findIndex(e=>e.id===this.id);e.length&&(this.id=e[(t+1)%e.length].id),this.at=null}step(e,n){this.r=t(this.r*(1-n.y*e*1.2),this.kind===`web`?26:9,this.kind===`web`?190:60),this.yaw+=n.x*e*.8}view(e,t,n,r){this.k=r;let i=a.add(this.subject(),this.kind===`ant`&&this.ant?.out?a.mul(Ie(this.w.weather.wind)(this.ant.p,e),this.ant.flex??0):[0,0,0]);this.at=this.at&&a.dist(this.at,i)<60?a.lerp(this.at,i,1-Math.exp(-n*9)):i;let o=a.mul(rf(this.yaw,this.pitch),1),s=+(this.kind===`ant`),c=a.add(this.at,[0,s,0]),l=this.r;for(let e=3;e<=this.r;e+=2){let t=a.mad(c,o,e),n=this.w.solid.near(t,3);if(n&&n.d<1){l=Math.max(4,e-2.5);break}}return this.len=Math.min(l,(this.len??l)+n*25),{eye:a.mad(c,o,this.len),at:c,fov:t.fov*.72,focus:this.len,slack:this.kind===`web`?.8:.35}}},cf=class{constructor(e,t={}){this.w=e,this.opt=t,this.t=0,this.until=0,this.past=[],this.fade=1,this.seed=t.seed??1}rnd(){return this.seed=(this.seed*1103515245+12345)%2147483648,this.seed/2147483648}subjects(){let e=this.w,t=[],n=this.opt.calm,r=e.weather.light,i=(e,n,r,i,a,o={})=>t.push({id:e,score:n,at:r,r:i,say:a,...o});if(!n){let t=e.orb;i(`orb`,{run:9,wrap:10,carry:8,turn:8,feed:5,build:7,eatweb:6,mend:6,hide:2.5}[t.state]??3.2,()=>t.p,t.state===`build`?95:44,()=>({hub:`The garden spider waits at the middle of her web, head down, a foot on every eighth of it.`,turn:`Something shook. She turns towards it and plucks the threads to be sure.`,run:`She runs out along the thread that shook most.`,wrap:`A fly. She wraps it before it can tear free.`,carry:`She carries it back to the middle.`,feed:`She feeds. This may take a long while.`,build:`Night work: a new web, thread after thread.`,eatweb:`She takes the old web down and eats it. The silk will be used again.`,hide:`She has gone up to her shelter. One thread still tells her about the web.`,mend:`She walks a broken ray and replaces it.`})[t.state]??`The garden spider.`,{side:e.web.n});let n=e.jumper;i(`jumper`,({stalk:9,air:10,feed:7,look:6,scan:4,go:4.4,back:5,sleep:1,home:3}[n.state]??3)*(r>.1?1:.3),()=>n.p,19,()=>({stalk:`A fly in reach. She goes down low and creeps.`,feed:`Caught.`,look:`Something moved. Her side eyes saw it; now the big front eyes look.`,scan:`She turns, stops, turns: the world a piece at a time.`,sleep:`Too cold or too dark for eyes like hers. She waits in a gap of the bark.`})[n.state]??`The zebra jumper builds no web. She lives by looking.`,{front:n}),i(`web`,3+2*e.weather.dew*r*2,()=>e.web.at(0),210,()=>e.weather.dew>.3?`The web in the morning, heavy with dew.`:`Some five hundred threads, laid in one night.`,{side:e.web.n,wide:!0})}let a=e.colony.ants.filter(e=>e.out),o=a.find(e=>e.job===`home`&&e.crop>100),s=a.find(e=>e.job===`feed`),c=a.find(e=>e.bit),l=o??a[Math.floor(this.rnd()*a.length)];if(s&&i(`feed`,6.5,()=>s.p,15,()=>`She strokes an aphid with her feelers and takes the sweet drop it gives.`),c&&i(`meat`,6.5,()=>c.p,17,()=>`Something died in the grass. A piece of it goes home.`),l&&i(`ant`,o?5:3.6,()=>l.p,18,()=>o?`Her crop is full. She walks home and leaves scent on the ground for others.`:`She does not know where the food is. Nobody does yet.`,{front:l}),!c&&e.eco.flies.length){let t=e.eco.flies.find(e=>e.state===`sit`&&e.perch?.head!==void 0)??e.eco.flies.find(e=>e.state===`sit`);t&&i(`fly`,3.8,()=>t.p,19,()=>t.perch?.head===void 0?`A small fly rests and cleans itself. It sees almost all round.`:`A fly drinks from the tansy and gets pollen on its feet.`)}let d=e.eco.lice.find(e=>e.state!==`rest`);return d&&i(`louse`,5,()=>d.p,34,()=>`Woodlice come out when it is dark and damp. They are crustaceans, and breathe with gills.`),i(`aphids`,3.2,()=>e.eco.aphids[7%e.eco.aphids.length]?.p??[0,0,0],26,()=>`Aphids on the tansy: they drink sap and let the sugar go.`),e.water.depth(u.x,u.z)>3&&i(`pool`,e.weather.rain>.1?7:3,()=>[u.x-20,-6,u.z],130,()=>e.weather.rain>.1?`Every drop is as wide as an ant is long.`:`What is a puddle to us is a lake here.`,{wide:!0,high:.16}),i(`glade`,3.4,()=>[-40,30,-40],220,()=>r>.3?`A corner of a garden, less than a metre across.`:`Night in the garden. Other animals now.`,{wide:!0,high:.08}),i(`nest`,3.4,()=>{let e=w[3].p;return[e[0]+4,e[1]-5,e[2]]},22,()=>`Under the ground, in the dark: larvae in the warm upper room. The light is ours, not theirs.`,{nest:!0}),t}choose(){let t=this.subjects();for(let e of t)e.k=e.score*(this.past.includes(e.id)?.28:1)*(.6+.8*this.rnd());t.sort((e,t)=>t.k-e.k);let n=this.w;for(let r of t.slice(0,7)){let t=r.at();if(!t)continue;let i=null,o=-1;for(let s=0;s<26;s++){let s;if(r.nest)s=a.norm([-1+this.rnd()*.6,.3,this.rnd()-.5]);else if(r.side)s=a.norm(a.add(a.mul(r.side,1),[(this.rnd()-.5)*1.7,(this.rnd()-.45)*.7,0]));else if(r.front)s=a.norm(a.add(a.mad(a.mul(r.front.f,.9),a.cross(r.front.f,r.front.n),(this.rnd()-.5)*2.6),a.mul(r.front.n,.12+this.rnd()*.6)));else{let t=this.rnd()*e;s=a.norm([Math.cos(t),r.high??.15+this.rnd()*.6,Math.sin(t)])}let c=r.r*(.8+.5*this.rnd())*(r.nest?.6:1),l=a.mad(t,s,c);if(!r.nest&&l[1]<b(l[0],l[2])+2.5||r.nest&&re.nest(...l)>-1.5||Math.max(Math.abs(l[0]),Math.abs(l[2]))>440)continue;let u=n.solid.near(l,8),d=1+this.rnd()*.6+(u?u.d/8:1);n.solid.sees(l,a.mad(t,s,3))||(d-=r.wide?.5:5),d>o&&(o=d,i={eye:l,d:s,r:c})}if(i&&o>0){this.s=r,this.eye=i.eye,this.at=t,this.off=a.sub(i.eye,t),this.drift=a.mul(a.flat([this.rnd()-.5,.1,this.rnd()-.5],i.d),i.r*.022),this.past.push(r.id),this.past.length>4&&this.past.shift(),this.until=this.t+8+this.rnd()*5,this.caption=r.say(),this.born=this.t,this.shots=(this.shots??0)+1;return}}}step(e){this.t+=e,(!this.s||this.t>this.until)&&this.choose()}view(e,n,r){if(!this.s)return{eye:[0,40,150],at:[0,40,0],fov:50};let i=this.s.at()??this.at,o=a.dist(i,this.at);this.at=a.lerp(this.at,i,1-Math.exp(-r*3.2)),o>this.s.r*2.2&&(this.until=Math.min(this.until,this.t+.6));let s=a.add(this.at,a.add(this.off,a.mul(this.drift,n.still?0:this.t-this.born))),c=a.lerp(this.eye,s,1-Math.exp(-r*1.6));if(!this.s.nest){let e=b(c[0],c[2])+2.2;c[1]<e&&(c=[c[0],e,c[2]]);let t=this.w.solid.near(c,3);t&&t.d<1.6&&(c=a.mad(c,t.n,1.6-t.d))}this.eye=c;let l=Math.min(1,(this.t-this.born)/.5,Math.max(0,(this.until-this.t)/.4));return{eye:c,at:this.at,fov:this.s.wide?52:38,focus:a.dist(c,this.at),slack:this.s.wide?.7:.22,fade:t(l)}}},lf=class{constructor(){this.on=!1,this.vol={environment:.8,creatures:.7,interpretive:.6,music:.25},this.said={}}start(e=null){if(this.on)return;let t=this.c=e??new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=2.6;let n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=8,this.master.connect(n).connect(t.destination),this.g={};for(let e in this.vol){let n=t.createGain();n.gain.value=this.vol[e],n.connect(this.master),this.g[e]=n}let r=t.sampleRate*3,i=this.noise=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0),o=0,s=7;for(let e=0;e<r;e++){s=s*16807%2147483647;let t=s/1073741823.5-1;o=o*.97+t*.03,a[e]=t*.5+o*3}for(let e=0;e<2e3;e++)a[e]=a[e]*e/2e3+a[r-2e3+e]*(1-e/2e3);let c=(e,n,r,a,o=0)=>{let s=t.createBufferSource();s.buffer=i,s.loop=!0,s.loopStart=0,s.loopEnd=3-2e3/t.sampleRate;let c=t.createBiquadFilter();c.type=e,c.frequency.value=n,c.Q.value=r;let l=t.createGain();l.gain.value=0;let u=t.createStereoPanner();return u.pan.value=o,s.connect(c).connect(l).connect(u).connect(a),s.start(0,o>0?1.3:.1),{F:c,g:l}};this.windL=c(`bandpass`,320,.5,this.g.environment,-.6),this.windR=c(`bandpass`,380,.5,this.g.environment,.6),this.leaf=c(`highpass`,2600,.3,this.g.environment,.1),this.rain=c(`bandpass`,1500,.25,this.g.environment,-.1),this.near=c(`lowpass`,420,.4,this.g.environment,0),this.buzz=[0,1].map(()=>{let e=t.createOscillator(),n=t.createOscillator(),r=t.createBiquadFilter(),i=t.createGain(),a=this.panner();return e.type=`sawtooth`,n.type=`triangle`,e.frequency.value=185,n.frequency.value=371,r.type=`lowpass`,r.frequency.value=1300,i.gain.value=0,e.connect(r),n.connect(r),r.connect(i).connect(a).connect(this.g.creatures),e.start(),n.start(),{o:e,o2:n,g:i,P:a}}),this.pad=[110,164.8,220,277.2].map((e,n)=>{let r=t.createOscillator(),i=t.createGain();return r.type=`sine`,r.frequency.value=e,i.gain.value=0,r.connect(i).connect(this.g.music),r.start(),{g:i,i:n,f:e,o:r}}),this.on=!0,this.next={}}panner(){let e=this.c.createPanner();return e.panningModel=`equalpower`,e.distanceModel=`inverse`,e.refDistance=22,e.rolloffFactor=1.25,e}set(e,t){this.vol[e]=t,this.on&&this.g[e].gain.setTargetAtTime(t,this.c.currentTime,.05)}put(e,t){let n=this.c.currentTime;e.positionX.setTargetAtTime(t[0],n,.03),e.positionY.setTargetAtTime(t[1],n,.03),e.positionZ.setTargetAtTime(t[2],n,.03)}blip(e,t,{f:n=1200,q:r=2,len:i=.05,vol:a=.2,tone:o=0,type:s=`sine`,to:c=null}){if(!this.on||this.c.state!==`running`&&!this.offline)return;let l=this.c,u=l.currentTime+(this.shift??0),d=l.createGain();d.gain.setValueAtTime(0,u),d.gain.linearRampToValueAtTime(a,u+Math.min(.004,i*.2)),d.gain.exponentialRampToValueAtTime(1e-4,u+i);let f;if(o)f=l.createOscillator(),f.type=s,f.frequency.setValueAtTime(o,u),c&&f.frequency.exponentialRampToValueAtTime(c,u+i),f.connect(d);else{f=l.createBufferSource(),f.buffer=this.noise;let e=l.createBiquadFilter();e.type=`bandpass`,e.frequency.value=n,e.Q.value=r,f.connect(e).connect(d)}if(t){let n=this.panner();n.positionX.value=t[0],n.positionY.value=t[1],n.positionZ.value=t[2],d.connect(n).connect(this.g[e])}else d.connect(this.g[e]);f.start(u,o?0:Math.random()*2),f.stop(u+i+.02)}update(e,n,r,i,o=()=>{}){if(!this.on)return;let s=this.c,c=s.currentTime,l=n.weather,u=s.listener,d=a.norm(a.sub(r.at,r.eye)),f=i.under?.12:1;u.positionX?(u.positionX.value=r.eye[0],u.positionY.value=r.eye[1],u.positionZ.value=r.eye[2],u.forwardX.value=d[0],u.forwardY.value=d[1],u.forwardZ.value=d[2]):(u.setPosition(...r.eye),u.setOrientation(...d,0,1,0));let p=(e,t,n=.25)=>e.setTargetAtTime(t,c,n),m=l.wind.speed;p(this.windL.g.gain,(.012+.11*m)*f),p(this.windR.g.gain,(.01+.1*m*l.wind.across)*f),p(this.windL.F.frequency,220+330*m),p(this.leaf.g.gain,.02*m*m*f),p(this.rain.g.gain,.16*l.rain*f),p(this.near.g.gain,i.under?.05:.015+.05*l.rain);let h=(e,t)=>{(this.said[e]??-99)<c-25&&(this.said[e]=c,o(t))};l.rain>.15?h(`rain`,`[rain on leaves and soil]`):m>.75&&h(`wind`,`[wind in the grass]`);let g=n.eco.flies.filter(e=>e.state===`fly`||e.state===`web`).map(e=>({a:e,d:a.dist(e.p,r.eye)})).sort((e,t)=>e.d-t.d);this.buzz.forEach((e,t)=>{let r=g[t],o=r&&!i.under&&r.d<420;if(p(e.g.gain,o?r.a.state===`web`?.1*(.5+.5*Math.sin(n.t*9)):.085:0,.05),o){this.put(e.P,r.a.p);let t=a.len(r.a.v??[0,0,0]);p(e.o.frequency,172+14*r.a.size+t*.06,.06),p(e.o2.frequency,346+t*.12,.06),r.d<130&&h(`buzz`,`[a fly buzzes]`)}});let _=(e,t,n,r)=>{this.next[e]??=c+t+Math.random()*(n-t),c>this.next[e]&&(this.next[e]=c+t+Math.random()*(n-t),r())},v=l.light;l.hour>5&&l.hour<20&&l.rain<.1&&!i.under&&_(`bird`,5,17,()=>{let e=Math.random()*6.28,t=a.add(r.eye,[Math.cos(e)*90,60,Math.sin(e)*90]),n=2+Math.floor(Math.random()*4),i=2300+Math.random()*1500;for(let e=0;e<n;e++)this.shift=e*(.11+e%2*.04),this.blip(`environment`,t,{tone:i*(1+e%3*.18),to:i*(.92+e%2*.3),len:.09,vol:.035});this.shift=0,h(`bird`,`[a bird, far away]`)}),(l.hour>19.3||l.hour<3)&&l.temp>10&&l.rain<.05&&!i.under&&_(`cricket`,1.4,3.4,()=>{for(let e=0;e<3;e++)this.shift=e*.035,this.blip(`creatures`,a.add(r.eye,[170,20,-160]),{f:8200,q:9,len:.028,vol:.5});this.shift=0,h(`cricket`,`[a bush-cricket calls]`)}),l.rain>.05&&!i.under&&_(`drop`,.02/l.rain,.16/l.rain,()=>{let e=Math.random()*6.28,t=15+Math.random()*120;this.blip(`environment`,a.add(r.eye,[Math.cos(e)*t,0,Math.sin(e)*t]),{f:500+Math.random()*1500,q:1.4,len:.03+Math.random()*.05,vol:.3})}),i.under&&_(`ants`,.05,.22,()=>{let e=n.colony.ants[Math.floor(Math.random()*n.colony.ants.length)];!e.out&&a.dist(e.p,r.eye)<60&&this.blip(`creatures`,e.p,{f:3e3+Math.random()*2500,q:3,len:.012,vol:.1})}),i.step>5.5&&this.blip(`creatures`,null,{f:i.on===`water`?700:i.on===`litter`?2600:1500,q:1.2,len:.035,vol:.028});for(let e of n.web.signals){if(e.id<=(this.lastSig??0))continue;this.lastSig=e.id;let o=a.dist(n.web.at(e.node),r.eye);if(o<330&&(i.sense||o<60)){let r={wind:70,rain:190,prey:150,big:55}[e.kind]??90;this.blip(`interpretive`,n.web.at(e.node),{tone:r*(1+.2*Math.random()),to:r*.8,type:`triangle`,len:.35,vol:.35*t(e.amp)}),i.sense&&h(`web`,`[the web hums: a sound made from its shaking]`)}}this.pad.forEach(e=>{let t=.05*(.5+.5*Math.sin(c*.05*(1+e.i*.23)+e.i*1.9));p(e.g.gain,t,1.5),p(e.o.frequency,e.f*(v>.2?1:.75),6)})}},uf=[{id:`orb`,on:[`signal`,`groom`,`return`],who:`orb`,title:`Garden cross spider`,latin:`Araneus diadematus`,text:`She sits at the middle of the web with her head down. Her eyes see little more than light and dark; the threads under her feet tell her the rest.`,model:`She learns of a shake only by what reaches her feet over whole threads. She can be wrong about what it was.`},{id:`pluck`,on:[`pluck`],title:`A pull on the threads`,text:`After a shake she turns towards it and pulls the threads there. A thread with something on it answers differently.`,model:`How strong a shake must be before she answers is a chosen number.`},{id:`strike`,on:[`strike`,`wrapped`],title:`Wrapped in silk`,text:`Prey is wrapped quickly, then carried to the middle and eaten there.`},{id:`web`,on:[`build`,`built`,`takedown`],title:`A new web`,text:`Many orb weavers take the web down and eat it, and build a new one, often every day: frame and rays first, then a helping spiral outwards, then the sticky one inwards.`,model:`The real work takes about half an hour or more. Here it takes some five minutes.`},{id:`hide`,on:[`hide`],title:`The shelter`,text:`In rain, or when something big shakes the web, she goes up to her shelter. A signal thread leads there from the middle.`},{id:`repair`,on:[`repair`],title:`A mended ray`,text:`She walked a broken ray and replaced it.`,model:`Orb weavers do repair, but how often this species does so in this way is an assumption here.`},{id:`jumper`,on:[`look`],who:`jumper`,title:`Zebra jumper`,latin:`Salticus scenicus`,text:`Eight eyes. The small ones at the side notice movement almost all round; then she turns, and the two big front eyes look at it.`,model:`The distance at which she notices something is assumed.`},{id:`jump`,on:[`jump`,`kill`],title:`The jump`,text:`She jumps by pushing blood into her hind legs, not with big muscles, and fixes a safety thread first.`},{id:`ant`,on:[`find`,`crumb`],title:`Black garden ant`,latin:`Lasius niger`,text:`Nobody gives orders. An ant that found food leaves scent on the way home, and others follow it.`,model:`Trail scent of this species lasts 47 minutes on average. Here it fades ten times faster, so that you can see a trail appear and go.`},{id:`recruit`,on:[`recruit`],title:`The message`,text:`Back in the nest she gives food from mouth to mouth. Some of those who were resting go out.`},{id:`honeydew`,on:[`honeydew`],title:`Honeydew`,latin:`Metopeurum fuscoviride`,text:`Aphids take in more sugar than they need and let it go. The ants collect it, and keep other animals away.`,model:`Aphids have no enemies in this version, so the guarding cannot be seen.`},{id:`meat`,on:[`bite`],title:`Nothing is left`,text:`Dead insects are cut up and carried home. The larvae need this food in order to grow.`},{id:`brood`,on:[`hatch`,`pupa`,`emerge`],nest:!0,title:`The brood`,text:`Egg, larva, pupa, ant. Workers move the brood to rooms that are warm and damp enough.`,model:`Growth runs eight times faster than the day in this world.`},{id:`caught`,on:[`caught`,`escape`],title:`In the web`,text:`The glue on the spiral holds only for a while. Many insects tear themselves free before the spider arrives.`},{id:`fly`,on:[`flower`,`pollen`],title:`A visitor to the tansy`,latin:`Tanacetum vulgare`,text:`Flies drink from the open yellow heads and carry pollen from one to the next.`},{id:`rain`,on:[`rain`],anywhere:!0,title:`Rain`,text:`A drop can weigh more than an ant and falls at several metres a second. Ants stay in; the trails on the ground are washed away.`},{id:`after`,on:[`afterrain`],anywhere:!0,title:`After the rain`,text:`The ants carry wet soil out of the entrance, and the hollow has become a lake.`},{id:`louse`,on:[`louse`],title:`Woodlouse`,latin:`Porcellio scaber`,text:`A crustacean on land. It loses water easily, so it comes out at night.`},{id:`startle`,on:[`startle`],title:`Seen in time`,text:`What grows quickly in a fly's view sends it into the air.`}],$=e=>document.getElementById(e),df=new URLSearchParams(location.search),ff=matchMedia(`(pointer: coarse)`).matches||df.has(`touch`),pf=`microcosmos.save`,mf=`microcosmos.settings`,hf=(e,t)=>$(e).classList.toggle(`hide`,!t),gf=Object.assign({quality:ff?`Mobile`:`Performance`,sens:1,fov:62,still:matchMedia(`(prefers-reduced-motion: reduce)`).matches,dof:!0,captions:!0,calm:!1,invert:!1,environment:.8,creatures:.7,interpretive:.6,music:.25},(()=>{try{return JSON.parse(localStorage.getItem(mf))??{}}catch{return{}}})());df.get(`q`)&&$d[df.get(`q`)]&&(gf.quality=df.get(`q`));var _f=class{async start(){let e=$(`go`);try{let t=await vu(t=>{e.textContent=`Loading `+Math.round(t*80)+`%`});this.world=new Le(+(df.get(`seed`)??1)),e.textContent=`Growing the garden…`,await new Promise(e=>setTimeout(e,30)),this.stage=new tf($(`view`),this.world,t,gf.quality)}catch(t){console.error(t),$(`lead`).textContent=`The garden could not be drawn: `+t.message+`. A browser with WebGL 2 is needed.`,e.textContent=`Not possible here`;return}this.sound=new lf;for(let e of[`environment`,`creatures`,`interpretive`,`music`])this.sound.vol[e]=gf[e];this.keys=new Set,this.input={x:0,y:0},this.found=new Set,this.acc=0,this.rate=1,this.times=[],this.mode=`film`,this.director=new cf(this.world,gf),this.body=this.director,this.seen=0,this.sense=!1,this.senseK=0,this.saved=this.peek(),this.bind(),this.settings(),e.textContent=this.saved?`Start again`:`Walk into the garden`,e.disabled=!1,$(`watch`).disabled=!1,hf(`cont`,!!this.saved),this.menu=!0,$(`view`).addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.say(`The graphics card lost the picture. Reload the page; your place was saved.`,1e9),this.save(!0)}),this.last=performance.now(),this.ready=!0,df.has(`manual`)||requestAnimationFrame(this.loop)}loop=e=>{if(this.lost)return;requestAnimationFrame(this.loop);let t=Math.min(.1,(e-this.last)/1e3);this.last=e,!document.hidden&&(this.frame(t),this.adapt(t))};frame(e){let n=this.world;if(!this.paused){this.control(e),this.acc+=e*this.rate;let t=0,r=performance.now();for(;this.acc>=Fe;)if(this.visit(),n.step(Fe),this.acc-=Fe,++t>=24||performance.now()-r>60){this.acc=Math.min(this.acc,Fe);break}this.simMs=performance.now()-r}let r=t(this.acc/Fe),i=this.body.view(n.t-(1-r)*Fe,gf,e,r);if(!i.focus){let e=a.norm(a.sub(i.at,i.eye));this.fr=(this.fr??0)+1,this.fr%4==1&&(this.dist=this.stage.range(i.eye,e)),i.focus=Math.max(8,this.dist??60),i.slack=.8,i.aperture=.19}this.look=i,this.senseK+=(+!!this.sense-this.senseK)*(1-Math.exp(-e*5));let o=this.stage.opt;o.dof=gf.dof,o.calm=gf.calm;let s=this.senseK;o.sense=this.mode===`jumper`?0:s,o.scent=this.mode===`jumper`||this.mode===`web`?0:s,this.stage.frame(e,r,i),this.watch(),this.hud(e);let c=this.body,l=0;this.mode===`walk`&&(this.walked=(this.walked??0)+c.speed*e,this.walked>5.6&&(l=this.walked,this.walked=0)),this.sound.update(e,n,i,{under:this.stage.under,sense:this.sense,step:l,on:c.on},e=>gf.captions&&this.caption(e)),(this.toSave=(this.toSave??45)-e)<0&&!this.menu&&(this.toSave=45,this.save(!0))}adapt(e){if(this.menu||this.paused||gf.quality===`Cinematic`||gf.quality===`Balanced`||df.has(`fixed`))return;let t=this.times;if(t.push(e),t.length<90)return;let n=[...t].sort((e,t)=>e-t)[45],r=t.filter(e=>e>.04).length/90,i=this.stage.q,a=this.base??=i.scale;t.length=0,this.quiet=n<.024&&r<.03?(this.quiet??0)+1:0,(n>.034||r>.08)&&i.scale>a*.66?(this.tooBig=i.scale,this.tooAt=performance.now(),i.scale=Math.max(a*.66,i.scale*.9),this.stage.size()):this.quiet>3&&i.scale<a&&!(i.scale*1.08>=this.tooBig&&performance.now()-this.tooAt<4e4)&&(this.quiet=0,i.scale=Math.min(a,i.scale*1.08),this.stage.size())}visit(){let e=this.world;if(this.mode!==`walk`||this.menu){e.visitor=null;return}let t=this.body,n=a.mad(t.p,t.n,3),r=a.dist(n,e.web.c)<190&&Math.abs(e.web.polar(n).off)<5?e.web.nodeAt(n,7):-1;e.visitor={p:n,speed:t.speed,size:6,touches:r}}control(e){let t=this.keys,n=this.input,r=this.stick??[0,0],i={x:(t.has(`KeyD`)||t.has(`ArrowRight`)?1:0)-(t.has(`KeyA`)||t.has(`ArrowLeft`)?1:0)+r[0],y:(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0)+r[1],run:t.has(`ShiftLeft`)||t.has(`ShiftRight`)||this.runOn,slow:t.has(`KeyC`),jump:n.jump,hold:t.has(`Space`)||this.held},a=navigator.getGamepads?.()[0];if(a){let t=e=>Math.abs(e)<.16?0:e;i.x+=t(a.axes[0]),i.y-=t(a.axes[1]),this.turn(t(a.axes[2])*e*620,t(a.axes[3])*e*460),i.hold||=a.buttons[0]?.pressed,i.run||=a.buttons[4]?.pressed||a.buttons[10]?.pressed,a.buttons[2]?.pressed&&!this.pb&&this.senses(),this.pb=a.buttons[2]?.pressed,a.buttons[0]?.pressed&&!this.pa&&this.mode===`walk`&&(i.jump=!0),this.pa=a.buttons[0]?.pressed}if(n.jump=!1,!(this.mode===`walk`&&this.menu)&&(this.body.step(e,i,this.world),this.mode===`jumper`)){let e=this.body.fly&&this.body.charge>0;$(`dot`).classList.toggle(`fly`,!!e)}}turn(e,t){let n=.0021*gf.sens;this.body.look?.(e*n,-t*n*(gf.invert?-1:1))}go(e,t){let n=this.world;if(e===`jumper`&&gf.calm){this.say(`Close spiders are switched off in the settings.`,4);return}this.mode===`walk`&&this.body instanceof af&&(this.walker=this.body),this.body.leave&&this.body.leave(),this.mode=e,this.sense=e===`web`||e===`ant`,n.visitor=null,e===`walk`?(this.walker?.w!==n&&(this.walker=new af(n)),this.body=this.walker):e===`jumper`?(this.body=new of(n),this.say(ff?`Hold Jump, look at a place, let go.`:`Look where you want to go. Hold Space (or the mouse button) to crouch, let go to jump. R: through her eyes.`,7)):e===`film`?this.body=this.director=new cf(n,{...gf,seed:Math.floor(n.t*7)+3}):(this.body=new sf(n,e,(n.colony.ants.find(e=>e.out&&e.job===`home`&&e.good)??n.colony.ants.find(e=>e.out))?.id),this.say(e===`web`?`Light on the threads shows how a shake travels, slowed down ten thousand times. `+(ff?`Pluck`:`Click`)+` to shake a thread yourself.`:`You go where she goes. `+(ff?`Next`:`Space`)+`: another ant.`,7));for(let t of $(`modes`).querySelectorAll(`[data-m]`))t.setAttribute(`aria-pressed`,t.dataset.m===e);$(`act`).textContent={walk:`Hop`,jumper:`Jump`,web:`Pluck`,ant:`Next`,film:`Cut`}[e],hf(`dot`,e===`walk`||e===`jumper`),hf(`stick`,ff),hf(`act`,ff),hf(`run`,ff&&(e===`walk`||e===`jumper`)),$(`bSense`).setAttribute(`aria-pressed`,this.sense),e!==`walk`&&e!==`jumper`&&document.exitPointerLock?.()}begin(e=`walk`){this.menu=!1,$(`menu`).classList.add(`gone`),setTimeout(()=>hf(`menu`,!1),600),hf(`top`,!0),hf(`modes`,!0);try{this.sound.start()}catch(e){console.warn(e)}this.go(e),e===`walk`&&this.say(ff?`Left thumb walks, right thumb looks. Look up at a stalk and walk into it to climb.`:`W A S D to walk, mouse to look, Shift to run, Space to hop. Look up at a stalk and walk into it to climb.`,8)}action(e){if(this.mode===`jumper`){this.held=e;return}e&&(this.mode===`walk`?this.input.jump=!0:this.mode===`ant`?this.body.next():this.mode===`film`?this.director.until=0:this.pluck())}pluck(e=0,t=0){let n=this.look,r=this.world,i=r.web,o=this.stage.cam,s=a.norm(a.sub(n.at,n.eye)),c=a.norm(a.cross(s,[0,1,0])),l=a.cross(c,s),u=Math.tan(o.fov*Math.PI/360),d=a.norm(a.add(s,a.add(a.mul(c,e*u*o.aspect),a.mul(l,t*u)))),f=a.dot(d,i.n);if(Math.abs(f)<.02)return;let p=a.dot(a.sub(i.c,n.eye),i.n)/f;if(p<0||p>420)return;let m=a.mad(n.eye,d,p);if(this.mode===`web`&&!e&&!t){let e=Math.random()*6.28;m=a.add(i.c,a.add(a.mul(i.U,Math.cos(e)*55),a.mul(i.W,Math.sin(e)*55)))}let h=i.nodeAt(m,16);h>0&&(r.signal(h,.9,`prey`),this.plucks=(this.plucks??0)+1)}senses(){this.sense=!this.sense,$(`bSense`).setAttribute(`aria-pressed`,this.sense),this.sense&&this.say({jumper:`Rings: what her eyes pick out. Dashed for the side eyes, whole for the big front pair.`,film:``,web:`The shaking of the threads.`}[this.mode]??`Blue to orange: trail scent, which ants smell and we cannot. On the web: its shaking.`,6)}watch(){let e=this.world,t=this.look,n=a.norm(a.sub(t.at,t.eye));for(let r of e.events){if(r.id<=this.seen||(this.seen=r.id,this.menu))continue;let i=a.sub(r.p,t.eye),o=a.len(i),s=this.stage.under;for(let c of uf)this.found.has(c.id)||!c.on.includes(r.type)||!c.anywhere&&(!!c.nest!==s||o>(c.nest?60:170)||o>14&&a.dot(i,n)/o<.55||o>20&&!s&&!e.solid.sees(t.eye,a.mad(r.p,i,-3/o)))||(this.found.add(c.id),this.note(`<b>`+c.title+`</b>New in your journal`))}}hud(e){if(this.menu)return;let t=this.world,n=t.weather;if((this.ht=(this.ht??0)-e)<0){this.ht=.25;let e=Math.floor(n.hour),r=Math.floor(n.hour%1*60/5)*5;if($(`clock`).innerHTML=`Day ${n.day+1}, ${e}:${String(r).padStart(2,`0`)}<small>${Math.round(n.temp)} °C, ${n.rain>.05?`rain`:n.cloud>.6?`cloud`:n.light<.03?`night`:n.dew>.3?`dew`:n.wind.speed>.7?`wind`:`fair`}</small>`,$(`bTime`).textContent=this.rate+`×`,this.mode===`film`&&this.director.caption!==this.lastCap&&(this.lastCap=this.director.caption,this.say(this.lastCap,7)),this.mode===`web`){let e=t.orb.felt.at(-1);if(e&&t.t-e.t<2.5&&e!==this.lf){this.lf=e;let n=t.web.signals.find(t=>t.node===e.node);this.say(`Her feet: ${e.strength>.4?`strong`:e.strength>.15?`clear`:`faint`}, ${e.angle>.4&&e.angle<2.7?`from above`:e.angle<-.4&&e.angle>-2.7?`from below`:Math.abs(e.angle)<1?`from her left`:`from her right`}. She takes it for ${{prey:`prey`,wind:`wind`,rain:`rain`,big:`something big`}[e.seems]}${n&&n.kind!==e.seems?` (it was `+(n.kind===`big`?`something big`:n.kind)+`)`:``}.`,3)}}}this.sayT>0&&(this.sayT-=e)<=0&&$(`say`).classList.add(`gone`),this.capT>0&&(this.capT-=e)<=0&&$(`cap`).classList.add(`gone`),this.noteT>0&&(this.noteT-=e)<=0&&$(`note`).classList.add(`gone`);let r=$(`marks`);if(this.mode===`jumper`&&this.sense){let e=t.jumper,i=[],a=this.srng??={g:()=>0};for(let r of t.things){if(r.id===`jumper`)continue;let o=Ce(t.solid,z.jumper,e,r,n.light,a);if(o){let e=this.stage.project(r.p);e&&i.push([e,o.look])}}for(;r.children.length<i.length;)r.append(document.createElement(`i`));[...r.children].forEach((e,t)=>{let n=i[t];e.style.opacity=+!!n,n&&(e.style.left=n[0][0]+`px`,e.style.top=n[0][1]+`px`,e.className=n[1])})}else r.children.length&&r.replaceChildren()}say(e,t){e&&($(`say`).textContent=e,$(`say`).classList.remove(`gone`),this.sayT=t)}caption(e){$(`cap`).textContent=e,$(`cap`).classList.remove(`gone`),this.capT=3}note(e){$(`note`).innerHTML=e,$(`note`).classList.remove(`gone`),this.noteT=5}pack(){let e=this.body instanceof af?this.body:this.walker;return{...this.world.save(),visitor:e?.save(),found:[...this.found]}}save(e){try{return localStorage.setItem(pf,JSON.stringify(this.pack())),e||this.note(`<b>Saved</b>on this device`),!0}catch(t){return e||this.note(`<b>Not saved</b>`+t.message),!1}}peek(){let e=null;try{e=localStorage.getItem(pf)}catch{return null}if(!e)return null;try{let t=JSON.parse(e);return Le.load(t,this.world.place),t}catch(t){try{localStorage.setItem(`microcosmos.save.aside`,e)}catch{}return setTimeout(()=>{$(`lead`).textContent=`Your saved garden could not be opened (`+t.message+`). It was kept aside, not deleted. You can start a new one.`},0),null}}open(e){let t=Le.load(e,this.world.place);this.body.leave&&this.body.leave(),this.adopt(t),this.found=new Set((e.found??[]).filter(e=>uf.some(t=>t.id===e))),this.walker=new af(t),this.walker.load(e.visitor)}adopt(e){this.world=e,this.stage.setWorld(e),this.seen=e.serial,this.acc=0,this.body=this.director=new cf(e,gf),this.mode=`film`,this.walker=null}bind(){let e=$(`view`),t=(e,t)=>$(e).addEventListener(`click`,t),n=(t,n)=>{hf(t,n),this.paused=n,n?(document.exitPointerLock?.(),$(t).querySelector(`button`).focus()):e.focus()};t(`go`,()=>{this.saved&&(this.adopt(new Le(+(df.get(`seed`)??1),this.world.place)),this.found.clear()),this.begin(`walk`)}),t(`cont`,()=>{this.open(this.saved),this.begin(`walk`)}),t(`watch`,()=>this.begin(`film`));for(let e of[`mSet`,`bSet`])t(e,()=>n(`opts`,!0));t(`bBook`,()=>{this.book(),n(`book`,!0)});for(let e of document.querySelectorAll(`[data-x]`))e.addEventListener(`click`,()=>n(e.closest(`.panel`).id,!1));t(`bTime`,()=>{this.rate={1:4,4:8,8:1}[this.rate]}),t(`bRain`,()=>{this.world.weather.call(9),this.say(`Rain is coming. It will take a minute to arrive.`,5)}),t(`bSense`,()=>this.senses());for(let t of $(`modes`).querySelectorAll(`[data-m]`))t.addEventListener(`click`,()=>{this.go(t.dataset.m),!ff&&(t.dataset.m===`walk`||t.dataset.m===`jumper`)&&e.requestPointerLock?.()?.catch?.(()=>{})});t(`sSave`,()=>this.save()),t(`sOut`,()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([JSON.stringify(this.pack())],{type:`application/json`})),e.download=`microcosmos-day`+(this.world.weather.day+1)+`.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}),t(`sIn`,()=>$(`file`).click()),$(`file`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(e.target.value=``,t)try{this.open(JSON.parse(await t.text())),n(`opts`,!1),this.begin(`walk`),this.note(`<b>Opened</b>`+t.name.replace(/[<>&]/g,``))}catch(e){this.note(`<b>Not opened</b>`+e.message.replace(/[<>&]/g,``)+`. Nothing was changed.`)}}),t(`sNew`,()=>{let e=$(`sNew`);e.dataset.sure?(delete e.dataset.sure,e.textContent=`Start again`,this.adopt(new Le(Math.floor(Math.random()*1e6),this.world.place)),this.found.clear(),n(`opts`,!1),this.begin(`walk`)):(e.dataset.sure=1,e.textContent=`Really? This garden will be gone`,setTimeout(()=>{delete e.dataset.sure,e.textContent=`Start again`},4e3))}),addEventListener(`keydown`,e=>{if(e.target.matches?.(`input,select`))return;if(e.code===`Escape`){for(let e of[`book`,`opts`])$(e).classList.contains(`hide`)||n(e,!1);return}if(this.menu||this.paused||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat))return;this.keys.add(e.code);let t={Digit1:`walk`,Digit2:`jumper`,Digit3:`web`,Digit4:`ant`,Digit5:`film`}[e.code];t&&this.go(t),(e.code===`KeyV`||e.code===`KeyQ`)&&this.senses(),e.code===`KeyJ`&&$(`bBook`).click(),e.code===`KeyT`&&$(`bTime`).click(),e.code===`KeyR`&&this.mode===`jumper`&&(this.body.first=!this.body.first),e.code===`Space`&&this.mode!==`jumper`&&this.action(!0)}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.held=!1}),addEventListener(`resize`,()=>this.stage.size()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.menu||this.save(!0),this.sound.c?.suspend()):(this.last=performance.now(),this.sound.c?.resume())});let r=null;e.addEventListener(`pointerdown`,t=>{if(!this.menu)if(e.focus(),t.pointerType===`mouse`){if(this.mode===`web`){r={id:t.pointerId,x:t.clientX,y:t.clientY,m:0};return}(this.mode===`walk`||this.mode===`jumper`)&&(document.pointerLockElement===e?this.mode===`jumper`?this.held=!0:this.pluck():e.requestPointerLock?.()?.catch?.(()=>{})),r={id:t.pointerId,x:t.clientX,y:t.clientY,m:0}}else{let n=this.touches??={};if(t.clientX<innerWidth*.42&&!Object.values(n).some(e=>e.k===`move`)){n[t.pointerId]={k:`move`,x:t.clientX,y:t.clientY};let e=$(`stick`);e.style.left=t.clientX-e.offsetWidth/2+`px`,e.style.top=t.clientY-e.offsetHeight/2+`px`,e.style.bottom=`auto`}else n[t.pointerId]={k:`look`,x:t.clientX,y:t.clientY,m:0};try{e.setPointerCapture(t.pointerId)}catch{}}}),addEventListener(`pointermove`,t=>{if(t.pointerType===`mouse`){document.pointerLockElement===e?this.turn(t.movementX,t.movementY):r&&t.buttons&&(this.turn((t.clientX-r.x)*1.6,(t.clientY-r.y)*1.6),r.m+=Math.hypot(t.clientX-r.x,t.clientY-r.y),r.x=t.clientX,r.y=t.clientY);return}let n=this.touches?.[t.pointerId];if(!n)return;let i=t.clientX-n.x,a=t.clientY-n.y;if(n.k===`move`){let e=Math.hypot(i,a),t=Math.min(1,e/52),n=e<6?0:t/e;this.stick=[i*n,-a*n],$(`stick`).firstChild.style.transform=`translate(${i*Math.min(1,46/(e||1))}px,${a*Math.min(1,46/(e||1))}px)`}else this.turn(i*2.3,a*2.3),n.m+=Math.hypot(i,a),n.x=t.clientX,n.y=t.clientY});let i=e=>{if(e.pointerType===`mouse`){r&&r.m<5&&this.mode===`web`&&this.pluck(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),r=null,this.held=!1;return}let t=this.touches?.[e.pointerId];if(t)if(delete this.touches[e.pointerId],t.k===`move`){this.stick=null;let e=$(`stick`);e.firstChild.style.transform=``,e.style.left=e.style.top=e.style.bottom=``}else t.m<8&&this.mode===`web`&&this.pluck(t.x/innerWidth*2-1,1-t.y/innerHeight*2)};addEventListener(`pointerup`,i),addEventListener(`pointercancel`,i),$(`act`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.action(!0)});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])$(`act`).addEventListener(e,()=>this.action(!1));$(`run`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.runOn=!this.runOn,$(`run`).style.background=this.runOn?`#fff5`:``}),addEventListener(`contextmenu`,e=>e.preventDefault())}book(){$(`count`).textContent=`${this.found.size} of ${uf.length} things seen. An entry opens when you see it happen.`,$(`pages`).innerHTML=uf.map(e=>this.found.has(e.id)?`<article><h4>${e.title}</h4>${e.latin?`<em>${e.latin}</em>`:``}<div>${e.text}</div>${e.model?`<div class="m">${e.model}</div>`:``}</article>`:`<article class="no"><h4>${e.title}</h4><div>Not seen yet.</div></article>`).join(``)}settings(){let e=$(`set`),t=()=>{try{localStorage.setItem(mf,JSON.stringify(gf))}catch{}},n=(t,n,r)=>{let i=document.createElement(`label`);i.htmlFor=n.id=`s`+e.children.length,i.innerHTML=t+(r?`<small>${r}</small>`:``),e.append(i,n)},r=(e,r,i,a,o,s,c)=>{let l=document.createElement(`input`);l.type=`range`,Object.assign(l,{min:i,max:a,step:o}),l.value=gf[e],l.oninput=()=>{gf[e]=+l.value,t(),s?.()},n(r,l,c)},i=(e,r,i)=>{let a=document.createElement(`input`);a.type=`checkbox`,a.checked=gf[e],a.onchange=()=>{gf[e]=a.checked,t()},n(r,a,i)},a=document.createElement(`select`);for(let e in $d)a.add(new Option(e,e,!1,e===gf.quality));a.onchange=()=>{gf.quality=a.value,t(),this.save(!0),this.note(`<b>Picture quality</b>Reload the page to use `+a.value+`. Your garden is saved.`)},n(`Picture quality`,a,`Mobile and Performance also make the picture smaller when it runs slowly`),r(`sens`,`Look speed`,.3,2.5,.05),r(`fov`,`Field of view`,45,85,1),i(`invert`,`Turn up and down round`),i(`still`,`Less camera motion`),i(`dof`,`Soft focus of a close lens`),i(`captions`,`Captions for sounds`),i(`calm`,`Ease for those uneasy with spiders`,`Spiders become plain pale shapes, and the film camera leaves them out`);for(let[e,t]of[[`environment`,`Sound of the garden`],[`creatures`,`Sound of animals`],[`interpretive`,`Sounds made from vibration`],[`music`,`Music`]])r(e,t,0,1,.05,()=>this.sound.set(e,gf[e]));$(`keys`).innerHTML=`<p style="line-height:1.6">Keys: W A S D or arrows, mouse, Shift run, C slow, Space hop or jump. 1 to 5: ways of looking. V senses, J journal, T time, R her eyes. A gamepad works too.</p>`}};tf.prototype.project=function(e){let t=this.cam,n=t.position.clone().set(...e).project(t);return n.z>1||Math.abs(n.x)>1.05||Math.abs(n.y)>1.05?null:[(n.x*.5+.5)*innerWidth,(.5-n.y*.5)*innerHeight]};var vf=window.game=new _f;Object.assign(window,{V:a,NODES:w,S:gf,dirOf:rf}),vf.start();