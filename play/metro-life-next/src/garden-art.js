export function gardensArt(add,{label,rect,line,circle,badge,serif}) {
  for(const [name,title,glyph,accent] of [
    ['gardens','Civic Gardens','↑','#ffca55'],['platform','Trains','↓','#88c9ef']
  ])add(name,624,121,(c,w,h)=>{
    rect(c,0,0,w,h,'#142b3d');rect(c,0,0,118,h,accent);
    label(c,glyph,57,54,93,'#192831',700,'center');
    label(c,title,148,57,61,'#fff8df',600,'left',464);
    if(name==='platform')badge(c,418,39,42);
  },.49);
  const places=[
    ['Via Rosa','#732d2f'],['Caffè Lume','#1d453e'],['Cartoleria','#373549'],
    ['Levant','#2c4351'],['Alba','#4a3024'],['Aster & Fig','#26463c'],
    ['Piazza Hotel','#242a37'],['Galerie 17','#603720']
  ];
  for(const [i,[name,cocoa]] of places.entries()){
    add('arcade'+i,391,78,(c,w,h)=>{
      rect(c,0,0,w,h,cocoa);
      for(const y of [4,h-6])rect(c,3,y,w-6,1.5,'#d0aa6a');
      label(c,name,w*.5,h*.457,55,'#fff1cc',500,'center',w-29,serif);
      for(const x of [12,w-12])circle(c,x,h*.49,2.2,'#ffd28f');
    },.347,.462);
  }
  add('bistro',201,324,(c,w,h)=>{
    rect(c,0,0,w,h,'#18352d');rect(c,5,5,w-10,h-10,'#c49863');rect(c,7,7,w-14,h-14,'#14342e');
    label(c,'Caffè Lume',100,41,31,'#feeac4',500,'center',179,serif);
    label(c,'EST.  1932',100,74,12,'#c2af83',600,'center');
    for(const y of [97,254])line(c,[[33,y],[168,y]],'#d1af78',1.3);
    for(const [i,item]of ['Espresso','Cappuccino','Lemon tart','Affogato'].entries())label(c,item,100,123+i*35,21,'#e5e4d2',500,'center',162,serif);
    label(c,'OPEN  DAILY',100,283,15,'#efd295',700,'center');
  },.146);
  add('cityMetro',198,198,(c,w,h)=>{
    rect(c,0,0,w,h,'#0f3e72');circle(c,99,99,92,'#fff3da');circle(c,99,99,85,'#0f3e72');
    label(c,'M',99,91,117,'#fff6e1',740,'center');
    rect(c,64,149,73,7,'#f6b547');
  },.782);
  add('tramSign',338,67,(c,w,h)=>{
    rect(c,0,0,w,h,'#141819');
    label(c,'4   VIA LUME',w*.5,31,44,'#ffbe67',690,'center',w-8);
  },1.644);
}
