import {TAU,random,range} from './math.js';

// Hand-built cityscape with individually glazed tesserae. All motifs are
// specific to the fictional river district at Aurelia's old covered market.
export function heritagePrints(add,{rect,line,label,circle,path,gradient,serif}) {
  const cream='#f1e2b9',deep='#123d37',brass='#ddb478',brown='#6f402a';
  function tiles(c,w,h,pitch,seed){
    const rng=random(seed);
    for(let x=0;x<w;x+=pitch)for(let y=0;y<h;y+=pitch) {
      rect(c,x,y,pitch,pitch,rng()<.5?'rgba(20,12,0,'+rng()*.17+')':'rgba(255,228,184,'+rng()*.23+')');
      line(c,[[x,y+pitch],[x,y],[x+pitch,y]],'#2a271a72',Math.max(.9,pitch*.055));
      line(c,[[x+1.5,y+pitch-1],[x+1.5,y+1.5],[x+pitch-1,y+1.5]],'#fffbca76',Math.max(.65,pitch*.038));
    }
  }
  add('faience',1536,576,(c,w,h)=>{
    const rng=random(974);
    rect(c,0,0,w,h,gradient(c,530,'#437278','#deca92'));
    for(let i=0;i<40;i++){
      const a=TAU*i/40;
      path(c,[[1050,281],[1050+694*Math.sin(a),281+694*Math.cos(a)],[1050+694*Math.sin(a+.051),281+694*Math.cos(a+.051)]],'#ebc8834a');
    }
    circle(c,1050,238,144,'#e1a653');circle(c,1050,238,121,'#f8d992');
    for(let j=0;j<3;j++){
      const pts=range(61,k=>[k*27,218+37*j+Math.sin(k*.26+j*1.68)*49-rng()*27]);
      path(c,[[0,h],...pts,[1618,h]],['#85a080','#5d8170','#3e5d55'][j]);
    }
    for(let i=0;i<23;i++) {
      const x=i*72,y=236+rng()*69;
      rect(c,x,y,68,151,i%2?cream:'#d29463');
      path(c,[[x-4,y],[x+34,y-32-rng()*43],[x+72,y]],i%3?brown:deep);
      for(let j=0;j<3;j++)for(let k=0;k<3;k++)rect(c,x+7+21*j,y+13+32*k,11,22,deep,[5,5,0,0]);
    }
    for(const x of [369,441,1256]){
      rect(c,x-26,131,52,231,brass);
      rect(c,x-34,176,68,13,brown);
      rect(c,x-34,126,68,13,brown);
      path(c,[[x-34,126],[x,30],[x+34,126]],deep);
      for(let j=-1;j<=1;j++)rect(c,x+16*j-5,142,10,29,brown,[6,6,0,0]);
      circle(c,x,218,19,cream);line(c,[[x,201],[x,218],[x+9,223]],deep,4);
    }
    rect(c,0,367,w,193,'#357278');
    for(let k=0;k<189;k++)rect(c,rng()*w,372+rng()*185,13+82*rng(),rng()*5,'#e7d4849e',3);
    for(let j=0;j<3;j++){
      const x=199+j*456;
      c.beginPath();c.arc(x,474,220,Math.PI,TAU);c.lineWidth=16;c.strokeStyle='#98583d';c.stroke();
      for(let k=0;k<35;k++){
        const a=k*Math.PI/34;
        line(c,[[x+221*Math.cos(a),474-221*Math.sin(a)],[x+201*Math.cos(a),474-201*Math.sin(a)]],cream,4);
      }
    }
    rect(c,-1,270,1538,26,deep);
    for(let j=0;j<18;j++)rect(c,j*94,246,13,31,deep);
    rect(c,0,246,w,6,deep);
    for(let j=0;j<4;j++){
      const x=411+j*456;
      rect(c,x-24,283,56,174,'#cd8852');
      rect(c,x-33,304,73,18,brown);
      rect(c,x-26,427,59,41,brown);
    }
    for(const x of [276,1081,1173]){
      const y=x===1081?473:503;
      path(c,[[x-53,y],[x+58,y],[x+32,y+21],[x-31,y+21]],brown);
      rect(c,x,y-124,5,124,brown);
      path(c,[[x-44,y-15],[x-5,y-111],[x-5,y-15]],cream);
      path(c,[[x+10,y-19],[x+10,y-93],[x+43,y-19]],brass);
    }
    for(const x of [89,154,1453,1384]){
      c.beginPath();c.ellipse(x,290,26,213-51*rng(),0,0,TAU);c.fillStyle='#193f36';c.fill();
      rect(c,x-6,331,13,211,deep);
    }
    for(let i=0;i<7;i++){
      const x=674+rng()*260,y=75+rng()*113;
      line(c,[[x-17,y-9],[x-5,y-5],[x,y+2],[x+8,y-5],[x+18,y-8]],deep,4);
    }
    rect(c,499,361,540,104,deep,48);
    label(c,'OLD  MARKET',769,412,60,cream,600,'center',516,serif);
    for(let j=0;j<3;j++){
      c.strokeStyle=[deep,brass,brown][j];c.lineWidth=[24,13,5][j];
      const m=[12,28,39][j];c.strokeRect(m,m,w-2*m,h-2*m);
    }
    tiles(c,w,h,12,855);
  },.095,.28,.112);
  add('tileName',1320,336,(c,w,h)=>{
    rect(c,0,0,w,h,cream);
    for(const j of [6,22,38,45]){
      c.strokeStyle=j===38?brown:deep;c.lineWidth=j===22?16:4;c.strokeRect(j,j,w-2*j,h-2*j);
    }
    for(const x of [104,w-104])for(const y of [104,h-104]){
      c.save();c.translate(x,y);c.rotate(TAU/8);
      rect(c,-35,-35,70,70,deep);rect(c,-26,-26,52,52,brass);circle(c,0,0,16,brown);c.restore();
    }
    label(c,'OLD  MARKET',w/2,164,146,deep,580,'center',980,serif);
    tiles(c,w,h,24,943);
  },.12,.27,.12);
  add('roundel1908',384,384,(c,w,h)=>{
    rect(c,0,0,w,h,deep);
    const disk=(r,col)=>circle(c,192,192,r,col);
    disk(189,brown);disk(181,brass);disk(172,deep);
    for(let j=0;j<48;j++){
      const a=j*TAU/48;
      circle(c,192+153*Math.cos(a),192+153*Math.sin(a),j%3?2.7:5,brass);
    }
    disk(135,brass);disk(130,deep);
    label(c,'A U R E L I A',192,122,21,cream,500,'center');
    label(c,'1908',192,189,73,cream,500,'center',221,serif);
    label(c,'M E R C A T O',192,253,19,cream,600,'center');
    tiles(c,w,h,32,359);
  },.096,.38,.28);
  add('omExit',928,180,(c,w,h)=>{
    rect(c,0,0,w,h,deep);
    c.lineWidth=4;c.strokeStyle=brass;c.strokeRect(9,9,w-18,h-18);
    label(c,'↗   Exit',46,85,75,cream,550);
    line(c,[[338,29],[338,151]],brass,3);
    label(c,'Market Square',392,89,66,cream,450,'left',491,serif);
  },.392);
  add('omHistory',540,663,(c,w,h)=>{
    rect(c,0,0,w,h,deep);
    c.strokeStyle=brass;c.lineWidth=2;c.strokeRect(11,11,w-22,h-22);
    label(c,'A U R E L I A   /   W A L K S',45,68,18,brass,580);
    label(c,'Old Market',45,149,75,cream,450,'left',455,serif);
    label(c,'1908   —   2025',45,221,29,brass,550);
    line(c,[[45,265],[495,265]],brass,2);
    const lines=['The first train arrived at dawn,','bringing flowers, milk and fresh','bread to the river stalls. Today the','original market clock still keeps','time above the brass stairway.','','For the Saturday market, take the','east exit and turn onto Via Orlo.'];
    lines.forEach((t,i)=>label(c,t,45,319+i*37,25,cream,400,'left',452,serif));
  },.145,.39,.19);
}
