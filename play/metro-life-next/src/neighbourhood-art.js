// Signs for the western extension: the two stair exits and the shops and
// workshops around Lantern Row and Kiln Hill Park.
export function neighbourhoodArt(add,{label,rect,line,circle,serif}) {
  for(const [name,title,accent] of [['exit3','Lantern Row','#f0a35a'],['exit4','Kiln Hill Park','#9fd38a'],['exit6','Harbour Gate','#7fc7d9'],['exit7','Observatory Hill','#c9b6ff']])
    add(name,624,121,(c,w,h)=>{
      rect(c,0,0,w,h,'#142b3d');rect(c,0,0,118,h,accent);
      label(c,'↑',57,54,93,'#192831',700,'center');
      label(c,title,148,57,58,'#fff8df',600,'left',464);
    },.49);
  const shops=[
    ['forno','Forno Lanterna','BREAD  ·  SINCE 1951','#6b2f1c','#ffd9a0'],
    ['bolle','Lavanderia Bolle','WASH  ·  DRY  ·  FOLD','#1f4f63','#d6f1ff'],
    ['fiori','Fiori di Via','FLOWERS  ·  PLANTS','#3d5a2a','#f5e6c4'],
    ['libri','Libreria Nove','BOOKS  ·  MAPS','#3a2d4f','#f3e3c3'],
    ['kiln','Kiln Hill Pottery','THROWN  ·  FIRED  ·  GLAZED','#7a3b22','#ffe2b8'],
    ['tea','Casa del Tè','TEA ROOM','#2f4a40','#f6e8c8'],
    ['park','Kiln Hill Park','OPEN DAWN TO DUSK','#244a2c','#f1efd8'],
    ['pesce','Mercato del Pesce','FISH  ·  EVERY MORNING','#1f4a63','#e6f4f7'],
    ['porto','Caffè del Porto','COFFEE  ·  BOATS  ·  NEWS','#7a2e1c','#ffe6c4'],
    ['libri2','Carte & Stelle','STAR CHARTS  ·  BOOKS','#3b2a20','#f3e3c3'],
    ['library','BIBLIOTECA  CIVICA','PUBLIC LIBRARY  ·  1888','#6e6a60','#fbf6ea'],
    ['observatory','AURELIA  OBSERVATORY','OPEN NIGHTS  ·  WEATHER PERMITTING','#2b2f45','#e9e4ff']
  ];
  for(const [key,name,sub,ground,ink] of shops){
    add(key,512,112,(c,w,h)=>{
      rect(c,0,0,w,h,ground);
      for(const y of [5,h-7])rect(c,6,y,w-12,2,ink+'99');
      label(c,name,w*.5,h*.42,44,ink,500,'center',w-30,serif);
      label(c,sub,w*.5,h*.8,15,ink,600,'center',w-40);
    },.4,.46);
  }
  add('toM1',624,121,(c,w,h)=>{
    rect(c,0,0,w,h,'#142b3d');rect(c,0,0,118,h,'#4d8fd6');
    label(c,'⇄',57,58,80,'#10213a',700,'center');
    label(c,'M1 · Airport Line',148,57,52,'#fff8df',600,'left',464);
  },.49);
  for(const [id,name] of [['brakk','B. TAMSIN'],['nyx','N. ORLAN'],['vesper','V. MOLL'],['teo','T. VARGA']])
    add('home'+id,200,74,(c,w,h)=>{
      rect(c,0,0,w,h,'#c9a25a');rect(c,4,4,w-8,h-8,'#2a2118');
      label(c,name,w/2,h/2+2,26,'#f1d9a0',600,'center',w-16,serif);
    },.3,.4,.6);
  add('sketch',160,122,(c,w,h)=>{
    rect(c,0,0,w,h,'#f3eee2');
    for(let i=0;i<9;i++)line(c,[[10+i*16,92-((i*37)%23)],[22+i*16,92-((i*53)%29)]],'#5a5048',1.4);
    line(c,[[6,96],[154,96]],'#5a5048',1.6);
    for(const x of [30,70,112])line(c,[[x,96],[x,40],[x+8,34],[x+16,40],[x+16,96]],'#6b6158',1.2);
    line(c,[[120,60],[150,60]],'#8a7f74',1);
  },.2);
  add('houseNo',96,96,(c,w,h)=>{
    rect(c,0,0,w,h,'#f4efe2');rect(c,4,4,w-8,h-8,'#1d3a5c');
    label(c,'★',w/2,h/2+2,48,'#f4efe2',600,'center');
  },.5);
  add('lrNotice',256,340,(c,w,h)=>{
    rect(c,0,0,w,h,'#efe7d2');rect(c,0,0,w,54,'#5a2a18');
    label(c,'LANTERN ROW',w/2,28,26,'#ffe2b8',700,'center');
    const lines=['Lantern night','every Friday','','Market of','old things —','Sunday mornings','','Choir rehearsal','at the tea room'];
    for(const [i,t] of lines.entries())label(c,t,w/2,86+i*27,19,'#3b2a20',500,'center',w-24,serif);
    circle(c,w/2,h-22,7,'#c0392b');
  },.36);
}

// Changing lines at Central Plaza.
export function changeArt(add,{label,rect,circle}){
  for(const [key,line,title,sub,colour] of [['changeM1','M2','Harbour Line','Change here  ·  Harbour Gate  ·  Observatory','#0f6f7a'],
    ['changeM2','M1','Airport Line','Change here  ·  Old Market  ·  Airport  ·  Lantern Row','#18458c']])
    add(key,560,210,(c,w,h)=>{
      rect(c,0,0,w,h,'#0d1a26');rect(c,0,0,w,12,colour);
      circle(c,74,98,50,colour);label(c,line,74,100,44,'#fff6e1',700,'center');
      label(c,'⇄  '+title,146,84,46,'#fff6e1',600,'left',w-160);
      label(c,sub,146,140,19,'#bcd4e0',500,'left',w-160);
      label(c,'Press E to change lines',146,180,17,'#ffc469',600,'left',w-160);
    },.5);
}
