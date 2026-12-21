import {toWorld,rowX,CABIN_FLOOR,A as PLANE} from './cabin.js';
import {flow} from './flow.js';
import {gateAt} from './departures.js';
import {Library} from './people.js';
import {stalls} from './traders.js';
import {traveller,pedestrian} from './journeys.js';
import {HALF} from './math.js';
import {luggage} from './furniture.js';
import {mat} from './materials.js';
import {HOMES,CAST} from './homes.js';
import {cast as castFor,canSit,canStand,roles,castFault} from './rigs.js';

const rust=[1.466,.389,.157],indigo=[.33,.642,1.46],denim=[.317,.637,.81];
function book(e,a){
  const k=e.kit(),paper=mat(0xefe4c9,'polymer',1,.62);
  k.local(0,.625,.347,0,b=>{
    for(const side of [-1,1])b.local(0,0,0,side*.16,q=>{
      q.box(paper,.096*side,0,0,.191,.274,.013,.004);
      q.face(e.art.get('paper'),.096*side,0,.007,.188,.271);
      q.face(e.art.get('paper'),.096*side,0,-.007,.188,.271);
    });
  },1.14);
  return k.build('The Aurelia Post',a.actor);
}
const cast=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];
export async function loadCast(e){
  const lib=new Library(e);
  await lib.load(cast);
  return lib;
}
export async function populate(e,world,lib=new Library(e),ready=false) {
  if(!ready)await lib.load(cast);
  const randomPhase=i=>i*3.70924+2.87;
  const actors=[],walkers=[];
  const [plaza,market,airport]=world.stations,train=world.train;
  function anchor(s,id,x,z,yaw,opts={}){
    const seated=!!opts.sit;
    if(seated?!canSit(id):!canStand(id))castFault('Cast '+id+' ('+roles[id].name+') cannot '+(seated?'sit':'stand')+' ('+(s.name||s.code||'train')+' '+x.toFixed(1)+','+z.toFixed(1)+')');
    const a=lib.make(id,s.parent,{seed:randomPhase(actors.length),still:true,...opts});a.cast=id;a.kind=seated?'sit':'stand';
    a.actor.position.set(x,0,z);a.actor.rotation.y=yaw;
    if(opts.paper)a.paper=book(e,a);
    if(opts.resident){a.resident=opts.resident;a.on=s===train?null:s.id;a.rode=true}
    const block={x:x+(seated?.379*Math.sin(yaw):0),z:z+(seated?.379*Math.cos(yaw):0),r:seated?.211:.248,low:true};
    s.blocks.push(block);
    a.tick=(sim)=>{
      if(!s.parent.visible)return;
      a.update(sim.t,0,0,s===train?.006*sim.accel:0);
      if(a.paper)a.paper.rotation.x=Math.sin(sim.t*1.74)*.009;
    };
    actors.push(a);
    return a;
  }
  function sit(s,id,x,z,opts={}){
    const seat=s.seats.reduce((a,b)=>Math.hypot(a.x-x,a.z-(s.z||0)-z)<Math.hypot(b.x-x,b.z-(s.z||0)-z)?a:b);
    if(seat.occupied)throw new Error('Seat already occupied');
    seat.occupied=true;
    return anchor(s,id,seat.x,seat.z-(s.z||0),seat.yaw,{sit:true,still:false,...opts});
  }
  function roller(s,x,z,color,yaw=0){
    const k=e.kit();
    k.local(x,0,z,yaw,b=>luggage(b,0,0,0,color));
    k.build('Carry-on bag',s.parent);
    s.blocks.push({x,z,r:.198,low:true});
  }

  // The first carriage is busiest at the end of the work day.
  sit(train,7,-1,17.82,{lookTint:rust,fabric:[.91,1.501,1,.88],look:-.397,bow:.047});
  sit(train,6,1,16.78,{look:.28,bow:.068});
  sit(train,1,-1,14.18,{lookTint:indigo,fabric:[.563,1.081,1,.86],bow:.385,paper:true,resident:'ilse'});
  sit(train,3,1,9.55,{look:-.49,bow:-.01});
  sit(train,13,-1,2.34,{bow:.287});
  sit(train,14,1,-1.82,{look:.247,bow:.154,lookTint:[1.18,.849,.621]});
  sit(train,6,-1,-10.07,{lookTint:[3.56,1.68,.38],look:-.43});
  sit(train,1,1,-17.82,{bow:.064,lookTint:[.778,.51,.192],fabric:[.599,1.113,.833,.52]});
  sit(train,7,-1,-14.7,{bow:.201,look:.52,scale:.951,lookTint:denim});
  // Keep a clear standing lane opposite the front pair of doors.
  anchor(train,4,-.785,-4.47,1.075,{look:.133,bow:.121,scale:.986});

  anchor(plaza,5,4.048,17.69,-1.98,{look:-.21,bow:-.072});
  roller(plaza,4.553,17.37,0x83432d,-.236);
  anchor(plaza,11,8.011,20.419,1.599,{bow:.262,scale:1.018});
  anchor(plaza,4,2.849,9.669,-1.979,{look:-.277,bow:-.051});
  anchor(plaza,3,3.273,-6.17,-2.183,{look:.191});
  roller(plaza,3.031,-6.735,0x354750);
  anchor(plaza,8,6.092,-23.827,2.615,{lookTint:[.55,.883,1.338],bow:-.113});
  sit(plaza,14,8.5,26.56,{look:.342,bow:.115});
  roller(plaza,7.798,27.147,0x276771,.29);
  sit(plaza,1,8.5,-7.66,{bow:.316,paper:true,lookTint:[1.342,.351,.482],fabric:[.555,1.06,.977,.833]});
  anchor(plaza,10,8.327,-29.056,1.579,{bow:.088});

  walkers.push(traveller(world,lib,0,{stride:1.101,seed:8.34,resident:'nyx'},
    {id:0,street:[-51.82,-28.38,[[20.254,29.15],[22.415,27.269],[25.458,26.461],[27.839,24.355],[28.021,21.176],[28.278,18.385],[26.415,17.172],[22.28,17.19],[17.724,17.19]],HALF,-HALF],
      enter:[-28.38,-8.57,[[17.724,17.19],[10.08,17.19],[7.286,19.367],[6.285,23.458],[5.733,26.42]],-HALF,-2.892],
      route:[-3.76,14.03,[[5.733,26.42],[5.627,22.34],[5.635,20.114],[5.471,17.822],[4.528,16.376],[3.579,13.372],[2.786,11.948],[1.382,11.795],[-.528,11.8]],-2.892,HALF]},
    {id:2,route:[126,181,[[-.528,11.8],[1.892,11.8],[5.67,12.615],[6.3,15.5],[6.6,19.0],[8.2,20.9],[9.6,21.4],[13.0,21.4],[15.6,21.4],[16.18,20.9],[16.18,19.6],[16.18,17.6],[16.18,16.0],[16.6,15.5],[17.2,14.6],[17.2,12.4],[17.2,9.6],[18.0,8.7],[20.4,8.4],[20.782,5.657],[20.39,-1.986],[20.974,-6.293],[22.585,-7.852],[24.158,-8.971],[26.224,-9.052],[28.847,-9.638],[29.359,-11.223],[29.374,-14.492],[29.444,-17.815]],HALF,Math.PI]}));
  walkers.push(traveller(world,lib,2,{stride:1.243,seed:2.88,resident:'brakk'},
    {id:0,street:[-44.722,-22.25,[[20.19,1.664],[25.571,1.401],[28.68,2.176],[29.376,5.445],[29.256,9.122],[29.587,12.483],[28.319,14.029],[26.474,14.66],[22.691,14.66],[17.73,14.66]],HALF,-HALF],
      enter:[-22.25,-4.442,[[17.73,14.66],[10.19,14.66],[6.45,14.54],[3.3,15.583],[2.79,18.457],[2.756,21.85]],-HALF,-2.032],
      route:[4.93,9.87,[[2.756,21.85],[2.65,20.778],[2.152,20.267],[1.476,20.2],[-.738,20.156]],-2.032,1.69]},
    {id:1,street:[82,105.6,[[17.781,17.18],[22.57,17.18],[26.71,17.18],[28.47,17.75],[29.461,20.276],[29.517,25.142],[27.574,28.314],[24.414,30.641]],HALF,-1.436],
      route:[66,82,[[-.738,20.156],[1.58,20.2],[3.343,19.794],[5.86,17.65],[9.093,17.18],[17.781,17.18]],1.69,HALF]}));
  walkers.push(pedestrian(world,lib,13,{stride:1.18,seed:21,lookTint:[1.54,1.39,2.133]},0,-18,92,[
    [-18,16,[[7.667,2.01],[6.474,1.913],[5.97,-4.918],[6.67,-18.431],[6.897,-23.825],[6.453,-29.341],[5.504,-32.04]],HALF,-1.65],
    [23,63,[[5.504,-32.04],[5.677,-27.534],[5.57,-22.261],[6.104,-14.233],[6.41,-1.213],[7.667,2.01]],-1.65,HALF]
  ]));
  walkers.push(pedestrian(world,lib,7,{stride:1.168,seed:5.53,lookTint:[.694,.72,.81]},0,-21,99,[
    [-21,17,[[3.051,-17.64],[3.64,-14.65],[3.837,-1.235],[3.502,5.006],[3.97,12.38],[5.777,14.521],[7.531,15.083]],-HALF,HALF],
    [24,61,[[7.531,15.083],[6.232,15.116],[4.706,14.363],[3.672,11.717],[3.61,2.436],[3.688,-10.353],[3.051,-17.64]],HALF,-HALF]
  ]));

  if(market){
    anchor(market,11,3.197,23.557,-1.91,{look:.23,scale:.961,lookTint:[1.11,.657,.483]});
    anchor(market,12,3.373,9.013,-1.197,{look:-.39,bow:-.09});
    anchor(market,9,8.045,-21.624,1.696,{bow:.273,look:.125});
    anchor(market,5,7.511,9.842,1.487,{bow:.162,scale:1.047,lookTint:[.411,.864,1.08]});
    anchor(market,3,3.67,-14.659,-1.654,{look:-.487,scale:1.049});
    anchor(market,4,6.125,30.164,2.41,{bow:-.176});
    sit(market,14,8.21,-5.767,{bow:.331,look:-.18});
    sit(market,6,8.21,26.63,{bow:.239,look:.176,lookTint:[1.81,1.068,.48]});
    roller(market,3.175,24.137,0xb78044,.387);
    roller(market,7.535,26.165,0x45322c,-.39);
    walkers.push(pedestrian(world,lib,13,{seed:6.77,stride:1.117,lookTint:[.376,.258,.121]},1,41,72,[
      [41,63,[[6.99,-8.33],[6.797,-5.942],[6.238,3.601],[6.271,8.3],[6.694,11.356],[8.127,12.13]],-HALF,HALF],
      [76,101,[[8.127,12.13],[6.733,11.556],[6.39,9.688],[6.217,1.691],[6.441,-4.867],[6.99,-8.33]],HALF,-HALF]
    ]));
    walkers.push(pedestrian(world,lib,7,{seed:11.14,stride:1.25,lookTint:[.741,.83,1.055]},1,43,101,[
      [43,82,[[3.152,-26.142],[3.965,-22.587],[4.39,-15.861],[4.12,-8.114],[3.727,-3.126],[3.88,7.57],[4.113,13.125],[3.432,16.278]],-HALF,-HALF],
      [94,133,[[3.432,16.278],[4.11,13.17],[4.184,7.349],[3.86,-3.116],[4.22,-8.237],[4.38,-15.285],[3.968,-21.431],[3.152,-26.142]],-HALF,-HALF]
    ]));
  }

  if(world.gardens){
    const park=world.gardens;
    sit(park,14,20.91,-9.43,{look:.337,bow:.146,lookTint:[.589,.997,1.386]});
    sit(park,3,23.925,-8.616,{look:-.133,bow:.061});
    sit(park,6,23.925,-7.111,{look:-.12,bow:.024,lookTint:[1.923,1.179,.843]});
    sit(park,7,20.91,-3.71,{look:-.467,bow:.234,lookTint:[.786,.998,1.163]});
    sit(park,6,35.23,-8.06,{bow:.16,look:-.38,lookTint:[.871,.642,1.556]});
    sit(park,7,34.061,8.06,{look:.31,bow:.038,lookTint:rust,fabric:[.927,1.493,1,.869]});
    sit(park,1,27.55,-6.94,{look:.126,bow:.331,paper:true});
    sit(park,14,41.159,5.11,{bow:.134,look:.221,lookTint:[1.314,.995,.789]});
    sit(park,3,34.65,-21.948,{bow:-.027,look:-.66});
    anchor(park,5,36.44,3.127,-2.519,{look:.141,bow:.024,scale:1.021});
    anchor(park,11,45.316,-4.261,1.924,{bow:.037,look:.272,lookTint:[2.11,.751,.515]});
    anchor(park,9,45.131,-5.268,.897,{bow:-.11,look:-.26});
    anchor(park,12,21.499,5.618,-1.554,{look:.146,bow:.045});
    anchor(park,8,23.371,30.719,.179,{bow:.009,lookTint:[1.223,1.913,.492]});
    anchor(park,4,28.414,-19.915,-2.487,{look:-.14,bow:.079});
    roller(park,28.796,-19.976,0xb94d24,.4);
    anchor(park,10,38.537,-20.398,-.946,{bow:.187,look:.07});
    const walk=(id,seed,rate,options,start,duration,path)=>{
      walkers.push(pedestrian(world,lib,id,{seed,stride:rate,gardens:true,...options},0,start,duration,path));
    };
    walk(13,22.06,1.17,{lookTint:[.453,.803,1.043]},-19,111,[
      [-19,22,[[31.687,27.803],[30.133,23.796],[30.276,16.756],[29.581,10.169],[29.016,3.118],[29.154,-6.79],[29.544,-14.163],[30.345,-18.402],[30.299,-24.226]],HALF,HALF],
      [30,72,[[30.299,-24.226],[30.056,-19.626],[29.616,-11.698],[29.59,-7.31],[29.368,-.473],[29.679,7.962],[29.983,15.172],[30.438,22.393],[31.687,27.803]],HALF,HALF]
    ]);
    walk(2,7.28,1.233,{lookTint:[.983,1.23,1.885]},-22,108,[
      [-22,19,[[39.812,-27.607],[39.34,-21.919],[39.88,-11.437],[39.558,-8.618],[39.661,3.189],[39.393,10.04],[39.788,19.567],[40.118,26.584]],-HALF,1.61],
      [27,71,[[40.118,26.584],[39.134,19.467],[39.24,11.694],[39.373,6.052],[39.168,-.489],[39.518,-9.796],[39.126,-21.323],[39.812,-27.607]],1.61,-HALF]
    ]);
    walk(7,16.431,1.223,{lookTint:[.377,.785,.826]},-15,105,[
      [-15,29,[[45.059,27.055],[44.71,23.633],[44.593,20.169],[44.843,11.834],[44.537,6.222],[44.435,-4.537],[44.428,-14.676],[44.493,-23.621],[44.616,-28.619]],1.613,-1.661],
      [34,79,[[44.616,-28.619],[44.473,-21.849],[44.592,-13.574],[44.225,-4.479],[44.886,8.397],[44.863,13.912],[44.749,21.445],[45.059,27.055]],-1.661,1.613]
    ]);
    walk(13,33.918,1.163,{lookTint:[2.264,1.233,.665]},-8,106,[
      [-8,41,[[31.165,-26.646],[31.331,-22.37],[32.84,-17.19],[35.02,-14.263],[37.435,-13.4],[38.531,-9.714],[38.532,2.254],[38.182,9.637],[37.738,12.759],[35.865,16.256],[32.254,19.22]],HALF,-HALF],
      [48,91,[[32.254,19.22],[35.994,16.126],[37.69,12.134],[38.323,9.223],[38.377,4.723],[38.414,.252],[38.599,-9.853],[37.793,-13.159],[35.881,-14.882],[32.435,-18.655],[31.309,-23.644],[31.165,-26.646]],-HALF,HALF]
    ]);
  }

  if(airport){
    // The café tables are on the rail side of the island.
    sit(airport,1,11.87,-1.17,{bow:.201,look:.047,lookTint:[.557,.727,1.481],fabric:[.541,1.081,1,.831]});
    sit(airport,6,11.91,.399,{bow:.053,look:.21,lookTint:[.924,.761,.621]});
    sit(airport,7,11.884,4.164,{look:-.22,bow:.224,scale:.97,lookTint:[.482,.521,.849]});
    // Check-in and the west information island have their own staff.
    anchor(airport,11,14.99,26.772,.182,{bow:.148,look:-.227,lookTint:[.561,.953,.551]});
    anchor(airport,12,13.02,24.107,1.48,{bow:.197,look:.26,lookTint:[.761,.39,.42]});
    roller(airport,12.836,23.555,0x355b6f,.136);
    anchor(airport,3,15.291,-13.849,-1.627,{look:.058,bow:.145,scale:.986,lookTint:[.388,.487,.692]});
    anchor(airport,5,13.169,-14.967,1.391,{look:-.34,scale:.978,lookTint:[.92,.515,.322]});
    roller(airport,12.841,-15.456,0x497a6d,-.33);
    anchor(airport,4,13.447,36.661,3.139,{look:-.247,bow:.097,scale:.956,lookTint:[.276,.452,.714]});
    anchor(airport,11,16.471,36.67,2.895,{look:-.164,bow:.209,scale:1.016,lookTint:[.227,.444,.642]});
    anchor(airport,10,19.439,36.643,3.254,{look:.132,bow:.158,lookTint:[.377,.423,.666]});
    anchor(airport,9,13.42,33.886,.105,{look:-.18,bow:.051,lookTint:[1.138,.717,.489]});
    anchor(airport,8,19.375,33.822,.13,{look:.233,bow:.193,scale:.984,lookTint:[.551,.596,.647]});
    anchor(airport,3,18.771,32.129,.295,{look:.451,bow:.019,scale:1.051});
    roller(airport,18.85,32.9,0xae662f,-.026);       // (moved off the queue belt at x 18.41)
    anchor(airport,5,19.368,31.862,-.121,{look:-.643,bow:.105,lookTint:[.225,.467,.634]});
    roller(airport,19.823,31.647,0xa8a198,-.577);
    sit(airport,6,27.875,28.766,{look:-.628,bow:.105,lookTint:[.476,.922,.737]});
    sit(airport,1,26.51,28.766,{look:.234,bow:.31,lookTint:[1.262,.79,.612],fabric:[.548,1.045,1,.84],paper:true});
    sit(airport,14,28.422,22.14,{look:-.271,bow:.158,scale:.985,lookTint:[.634,.778,.978]});
    roller(airport,29.09,22.923,0x415e63,.209);
    sit(airport,7,24.783,13.996,{look:-.301,bow:.077,lookTint:[.553,.767,.983]});
    roller(airport,24.127,13.146,0x61412c,-.18);
    sit(airport,13,28.603,6.069,{look:.306,bow:.175,lookTint:[.635,.674,.397]});
    sit(airport,14,8.273,-31.107,{look:.511,bow:.16,lookTint:[.811,.684,.617]});
    anchor(airport,11,26.237,17.917,1.091,{look:.561,bow:.086,lookTint:[.684,.392,.343]});
    roller(airport,26.506,17.424,0x294782,-.234);

    // Inbound passengers board the opposite end and leave through real
    // open doors, including the trip across the timetable wrap at t=246.
    walkers.push(traveller(world,lib,7,{stride:1.146,seed:31.16,lookTint:[.401,.648,.826],scale:.969,resident:'vesper'},   // (a man, as in IronCrypt)
      {id:2,enter:[102,123,[[11.268,-38.887],[11.057,-32.468],[10.512,-27.773],[9.946,-24.317],[7.69,-23.912],[5.038,-22.653],[3.637,-20.724]],-.035,-1.657],
        route:[133.29,138.178,[[3.637,-20.724],[2.706,-20.277],[1.712,-20.203],[.393,-20.21],[-.681,-20.236]],-1.657,1.433]},
      {id:1,street:[211.11,236.214,[[17.671,-17.217],[22.356,-17.217],[26.753,-17.217],[28.665,-17.748],[29.434,-20.821],[28.68,-25.324],[26.19,-28.151],[21.516,-29.877]],HALF,-HALF],
        route:[191.411,211.11,[[-.681,-20.236],[1.533,-20.202],[3.274,-19.92],[4.379,-19.014],[5.763,-18.526],[7.273,-17.667],[9.691,-17.217],[17.671,-17.217]],1.433,HALF]}));
    walkers.push(traveller(world,lib,3,{stride:1.287,seed:57.92,lookTint:[.526,.687,.914],scale:1.03,resident:'teo'},
      {id:1,street:[148.438,174.28,[[20.179,29.109],[23.694,27.417],[26.189,25.593],[28.615,23.138],[28.999,20.071],[28.114,17.837],[26.113,17.208],[21.219,17.154],[17.787,17.13]],HALF,-HALF],
        enter:[174.28,189.86,[[17.787,17.13],[11.084,17.19],[8.664,17.217],[6.343,17.267],[4.988,15.139],[3.138,12.714]],-HALF,-1.88],
        route:[196.153,201.19,[[3.138,12.714],[2.753,12.037],[1.601,11.813],[.395,11.764],[-.61,11.825]],-1.88,1.411]},
      {id:0,street:[265.212,286.43,[[17.795,14.731],[22.136,14.731],[26.736,14.731],[29.177,14.369],[31.829,15.141],[34.627,17.14],[36.934,19.62],[38.251,23.39]],HALF,0],
        route:[249.831,265.212,[[-.61,11.825],[1.796,11.831],[3.061,12.174],[4.197,13.195],[5.572,13.726],[6.921,14.292],[9.53,14.731],[17.795,14.731]],1.411,HALF]}));
    walkers.push(pedestrian(world,lib,6,{stride:1.187,seed:14.63,lookTint:[1.61,.531,.367]},2,85.12,118,[
      [85.12,124.79,[[30.725,36.689],[31.0,34.0],[29.4,32.4],[27.4,32.8],[25.9,34.4],[25.2,36.5]],-2.22,Math.PI],
      [144.916,186.927,[[25.2,36.5],[25.9,34.4],[27.4,32.8],[29.4,32.4],[31.0,34.0],[30.725,36.689]],Math.PI,-2.22]
    ]));
    walkers.push(pedestrian(world,lib,13,{stride:1.198,seed:37.44,lookTint:[1.319,.688,.391],scale:.973},2,114.71,113,[
      [114.71,143.21,[[16.9,30.2],[17.6,27.0],[17.7,24.6],[17.5,22.0],[16.6,21.4],[16.18,20.6],[16.18,18.6],[16.18,16.4],[16.4,12.4],[16.2,9.6],[14.4,9.1]],.137,-2.657],
      [150,226,[[14.4,9.1],[12.9,9.4],[11.6,9.5],[10.6,8.9],[10.3,7.6],[10.3,4],[10.3,-8],[10.3,-14.5],[10.3,-21.0],[10.0,-23.6],[8.6,-24.2],[6.6,-23.8],[6.5,-10],[6.5,4],[6.5,16],[7.6,20.8],[10.0,24.4],[11.2,27.0],[11.4,30.4],[13.0,30.5],[16.9,30.2]],-2.657,.137]
    ]));
    // Travellers waiting in the queue for lane 2 (security.js), facing the arch.
    anchor(airport,10,19.62,20.75,Math.PI,{bow:.1,look:-.15,lookTint:[.75,.6,.5]});
    roller(airport,19.25,21.25,0x3a4a5e,.1);
    anchor(airport,8,19.6,21.7,Math.PI+.15,{bow:.18,look:.2,lookTint:[.9,1,1.2]});
    anchor(airport,5,19.66,22.65,Math.PI-.1,{bow:.06,look:-.3,scale:.97,lookTint:[1.3,.8,.6]});
    roller(airport,19.98,23.05,0x7a3b2b,-.2);
    // Security officers beyond the two open arches, the Duty Free assistant behind the till, two shoppers.
    anchor(airport,11,15.25,17.55,.35,{staff:true,bow:.06,look:.12,lookTint:[.35,.42,.58]});
    anchor(airport,4,20.55,17.55,-.35,{staff:true,bow:.08,look:-.1,lookTint:[.35,.42,.58]});
    anchor(airport,12,21.9,9.05,0,{staff:true,bow:.12,look:.05,lookTint:[.2,.2,.24]});
    anchor(airport,9,12.55,12.35,Math.PI,{bow:.24,look:-.12,lookTint:[1.05,.7,.5]});
    roller(airport,11.95,12.6,0x6b3b2a,.3);
    anchor(airport,6,19.95,15.0,Math.PI-.2,{bow:.2,look:.3,lookTint:[.62,.75,.95]});
    // Landside and gate staff stay at their counters.
    anchor(airport,11,16.648,1.958,HALF-.117,{staff:true,bow:.102,look:.077});
    anchor(airport,4,25.289,-13.817,.261,{bow:.152,look:-.26});
    anchor(airport,3,26.262,-11.68,3.434,{look:.28,bow:.213});
    roller(airport,26.789,-11.593,0x294872,-.157);
    anchor(airport,8,18.846,.451,-1.227,{look:-.171,bow:.117,lookTint:[.672,.441,.333]});
    roller(airport,19.295,.603,0x763c37,-.044);
    anchor(airport,5,31.186,3.773,1.312,{bow:-.151,look:.318});
    roller(airport,31.245,3.16,0xd6af74,-.216);
    anchor(airport,12,16.877,-6.181,2.637,{bow:-.16,look:.284});
    roller(airport,17.423,-6.312,0x2a706f,.223);
    anchor(airport,10,14.683,17.636,-1.548,{bow:.053,look:-.17});
    anchor(airport,9,24.668,25.417,-.663,{bow:.356});
    roller(airport,24.232,24.877,0xa1643c,.03);
    sit(airport,14,26.506,6.812,{look:.486,bow:.194});
    roller(airport,25.796,7.638,0x345260,.244);
    sit(airport,1,25.24,-.013,{look:-.09,bow:.337,paper:true,lookTint:[.487,.764,1.213],fabric:[.563,1.081,1,.84]});
    sit(airport,6,28.4,-.013,{look:.421,bow:.058,lookTint:[1.762,1.791,1.749]});
    sit(airport,7,26.544,-6.899,{look:.424,bow:.083,lookTint:[1.629,.883,.274],fabric:[.879,1.502,1,.88]});
    sit(airport,13,24.627,-7.654,{look:-.139,bow:.256,lookTint:[1.814,.553,.436]});
    roller(airport,24.029,-8.152,0x884114,.05);
    sit(airport,3,26.81,13.956,{look:.527,bow:-.047,lookTint:[.841,.881,1.091]});
    sit(airport,1,25.766,22.134,{look:.42,bow:.141,lookTint:[1.019,.384,.341],fabric:[.563,1.081,1,.845]});
    sit(airport,6,8.212,-14.681,{look:.345,bow:.231});
    sit(airport,14,8.212,17.184,{look:-.216,scale:.956});
    anchor(airport,10,3.328,21.783,-1.784,{look:.311,scale:1.064,lookTint:[.687,.621,.564]});
    roller(airport,3.179,22.415,0x663546,.521);
    anchor(airport,9,3.847,-7.263,-1.376,{look:-.492});
    anchor(airport,5,7.513,6.771,1.14,{bow:.321,lookTint:[.264,.419,.458]});
    walkers.push(pedestrian(world,lib,2,{stride:1.257,seed:12.16,lookTint:[.858,.916,1.277]},2,101,119,[
      [101,147,[[10.359,-26.51],[10.8,-21.291],[11.0,-14.466],[11.0,-4],[10.95,4.22],[11.4,6.8]],-HALF,1.21],
      [159,207,[[11.4,6.8],[10.95,4.0],[11.0,-4.4],[11.0,-15.491],[10.8,-21.291],[10.359,-26.51]],1.21,-HALF]
    ]));
    walkers.push(pedestrian(world,lib,7,{stride:1.22,seed:7.13,lookTint:[1.541,.548,.203],fabric:[.895,1.493,1,.877]},2,105,117,[
      [105,152,[[23.6,15.7],[23.55,14.6],[23.4,12.0],[23.3,9.4],[23.014,5.371],[22.886,-1.284],[22.863,-6.946],[22.812,-9.45],[21.369,-12.657],[18.731,-19.468]],-1.46,-2.033],
      [161,210,[[18.731,-19.468],[21.277,-13.55],[22.999,-9.083],[23.334,-1.922],[23.083,6.469],[23.3,9.4],[23.4,12.0],[23.55,14.6],[23.6,15.7]],-2.033,-1.46]
    ]));
    walkers.push(pedestrian(world,lib,13,{stride:1.138,seed:19.756,lookTint:[.699,1.265,1.65]},2,94,113,[
      [94,137,[[5.043,-27.18],[4.837,-21.717],[5.368,-11.117],[5.794,-4.12],[5.577,6.374],[5.478,14.577],[5.271,20.258]],-HALF,-HALF],
      [148,193,[[5.271,20.258],[5.236,9.571],[5.471,-2.271],[5.566,-12.817],[4.773,-22.233],[5.043,-27.18]],-HALF,-HALF]
    ]));
    // While the A1 flight is boarding, passengers line up in the belt lane to the gate desk.
    for(const [i,[id,x,z,yaw]] of [[3,25.55,-11.3,Math.PI],[8,25.5,-10.5,Math.PI+.1],[12,25.6,-9.75,Math.PI-.15]].entries()){
      const a=anchor(airport,id,x,z,yaw,{bow:.06+i*.03,look:(i%2?.2:-.2),lookTint:[[.7,.8,1.1],[1.2,.8,.6],[.9,.9,.9],[.6,.75,.95]][i]});
      const tick=a.tick;a.tick=sim=>{const st=gateAt(sim.t).status;a.actor.visible=st==='Boarding'||st==='Final call'&&i<2;if(a.actor.visible)tick(sim)};
      airport.blocks.at(-1).open=()=>!a.actor.visible;     // solid only while they stand there
    }
    // Baggage claim (terminal.js): two passengers wait at belt 1, and two arrivals come out of the Gate A1 doors
    // while they are open (162-170 s), wait at the belt, then leave by the arrivals exit for the M1.
    anchor(airport,5,14.75,-19.6,Math.PI,{bow:.12,look:.25,lookTint:[.8,.7,.6]});
    anchor(airport,13,14.6,-23.95,0,{bow:.15,look:.1,lookTint:[1.2,.9,.7]});
    const timed=(a,t0,t1)=>{const tick=a.tick;a.tick=(sim,avoid)=>{const t=((sim.t%246)+246)%246;a.actor.visible=t>=t0&&t<=t1;if(a.actor.visible)tick(sim,avoid)};return a};
    const fromGate=[[29.43,-14.3],[27.7,-13.95],[26.6,-14.2],[25.6,-16.0],[23.6,-17.5]];
    const arrivals=[
      {t0:160.9,id:6,wait:9,leg1:[...fromGate,[21.9,-17.95],[20.0,-18.5],[16,-18.6],[13.4,-19.0],[12.3,-20.0],[12.35,-22.5]],
        leg2:[[12.35,-22.5],[11.1,-22.4],[9.9,-22.5],[8.6,-22.4],[6.5,-21.8]]},
      // the second waits on the far side of the belt, clear of the way to the escalators
      {t0:169.6,id:13,wait:24,leg1:[...fromGate,[22.9,-20.2],[22.2,-23.0],[20.5,-24.3],[18.2,-24.15]],
        leg2:[[18.2,-24.15],[15.6,-24.75],[13.4,-25.3],[11.6,-25.1],[10.2,-24.2],[8.4,-24.0],[6.6,-24.2]]}];
    for(const [i,{t0,id,wait,leg1,leg2}] of arrivals.entries()){
      const len=q=>q.slice(1).reduce((n,p,j)=>n+Math.hypot(p[0]-q[j][0],p[1]-q[j][1]),0);
      const t1=t0+len(leg1)/1.15,t2=t1+wait,t3=t2+len(leg2)/1.15;
      walkers.push(timed(pedestrian(world,lib,id,{stride:1.12,seed:63.1+i*5,lookTint:[[.7,.8,1.1],[1.1,.75,.55]][i]},2,t0,246,
        [[t0,t1,leg1,-2.2,i?0:Math.PI],[t2,t3,leg2,i?-HALF:Math.PI,-HALF]]),t0,t3+.3));
    }
    // Aboard the AM-38 at stand A1 (cabin.js): passengers in their seats, a flight attendant at the door, and two
    // late passengers who walk down the jet bridge while the gate doors are open (162-170 s) and take their seats.
    // They are drawn only while the camera is in the bridge or the cabin.
    const C0=Math.cos(PLANE.yaw),S0=Math.sin(PLANE.yaw),PERIOD_A=246;
    const cam=e.camera.position,inPlane=()=>cam.x>30.5&&Math.abs(cam.z-airport.z+20.3)<4.6;
    const wrap=(a,extra=()=>true)=>{const tick=a.tick;a.tick=(sim,avoid)=>{a.actor.visible=inPlane()&&extra(sim);if(a.actor.visible)tick(sim,avoid);};return a};
    const seat=code=>airport.seats.find(q=>q.cabin===code);
    const aboard=(id,code,opts={})=>{
      const q=seat(code),a=sit(airport,id,q.x,q.z-airport.z,opts);
      a.actor.position.y=CABIN_FLOOR;return a;
    };
    const ids=[1,3,6,7,13,14],tints=[[.55,.72,1.4],[1.2,.8,.6],[.62,.75,.95],[1.5,.6,.3],[.7,1.1,1.5],[.9,.9,.9],[1.3,.5,.45]];
    ['1A','1C','2D','3F','4A','5C','5D','6F','7A','8C','9D','9F','10A','11C','12D','13A','13F','15C','16A','16D',
     '17F','18C','19A','20D','21F','22A','23D','25A','27C','28F','29A'].forEach((code,i)=>{
      wrap(aboard(ids[i%ids.length],code,{look:((i*37)%11-5)*.06,bow:.05+((i*13)%7)*.03,lookTint:tints[i%tints.length],scale:.96+((i*7)%5)*.02}),()=>!flow.arriving);   // after landing they have gone ahead of you
    });
    {
      const [x,z]=toWorld(5.25,.62),a=anchor(airport,12,x,z,Math.atan2(-S0,-C0)+Math.PI/2,{staff:true,bow:.08,look:.2,lookTint:[.18,.3,.55]});
      a.actor.position.y=CABIN_FLOOR;wrap(a);
    }
    const BZ=-22.076,door=toWorld(4.759,-2.6);
    for(const [i,[t0,code,id]] of [[159.5,'24C',3],[162.6,'26D',7]].entries()){
      const row=parseInt(code),aisle=toWorld(rowX(row)+.05,0),galley=toWorld(4.85,-.35),inside=toWorld(4.78,-1.3);
      const leg1=[[29.2,-9.2],[29.43,-12.6],[29.43,-14.9],[29.43,-17.5],[29.43,-21.2],[30.4,BZ],[32.6,BZ],[40.3,BZ],[47.6,BZ],[48.6,BZ+.25],[door[0],door[1]-.4],[door[0],door[1]+.25]];
      const leg2=[[door[0],door[1]+.25],inside,galley,toWorld(5.7,-.05),toWorld(6.6,0)];
      for(let x=9;x<rowX(row)-1;x+=3.5)leg2.push(toWorld(x,0));
      leg2.push(aisle);
      const len=q=>q.slice(1).reduce((n,p,j)=>n+Math.hypot(p[0]-q[j][0],p[1]-q[j][1]),0);
      const tm=t0+len(leg1)/1.2,t1=tm+.6+len(leg2)/1.0;
      const w=pedestrian(world,lib,id,{stride:1.15,seed:41.3+i*7,lookTint:tints[(i+3)%tints.length]},2,t0,PERIOD_A,
        [[t0,tm,leg1,-2.4,null],[tm+.6,t1,leg2,null,-HALF]]);
      wrap(w,sim=>{const t=((sim.t%PERIOD_A)+PERIOD_A)%PERIOD_A;return t>=t0&&t<=t1+.4});
      walkers.push(w);
      // the same passenger, in the seat once they have reached it (until the next boarding)
      const twin=aboard(id,code,{bow:.08,look:.1,lookTint:tints[(i+3)%tints.length]});
      wrap(twin,sim=>{const t=((sim.t%PERIOD_A)+PERIOD_A)%PERIOD_A;return !flow.arriving&&(t>t1+.4||t<t0)});
    }
  }

  if(world.square){
    const square=world.square;
    // Counters face the centre aisle. Leave space for the customer at the till.
    const sellers=[
      [10,-.36,.091,[1.617,.981,.794]],[8,.675,-.185,[.91,1.351,.983]],
      [12,.261,.09,[1.398,.467,.576]],[11,-1.056,.167,[1.622,.88,.482]],
      [4,-.945,-.214,[.481,.848,1.556]],[9,.564,.117,[1.615,1.681,1.422]],
      [5,.746,-.11,[.718,1.354,.767]],[7,-.664,.019,[.651,.838,1.412]]
    ];
    for(const [i,{x,z,id}] of stalls.entries()){
      const [person,offset,turn,lookTint]=sellers[i];
      const side=x<38.52?1:-1;
      anchor(square,person,x+.106*side,z+offset,side*HALF+turn,
        {look:turn*1.39,bow:.134+.067*Math.cos(4.56*i),lookTint,staff:true,stall:id});
    }
    anchor(square,3,36.521,10.403,-1.686,{look:-.057,bow:.142,scale:1.012});
    anchor(square,5,40.567,7.949,1.382,{look:.269,bow:.311,lookTint:denim});
    anchor(square,8,36.465,2.932,-1.266,{bow:.279,lookTint:[1.74,.974,.641]});
    anchor(square,9,40.389,-1.685,1.842,{look:.372,bow:.145});
    anchor(square,4,36.59,-8.466,-1.463,{look:-.219,bow:.216,scale:.974});
    anchor(square,10,40.55,-10.253,1.408,{look:.204,bow:.142,lookTint:[.441,.683,.381]});
    anchor(square,11,33.743,15.787,-1.174,{look:.19,bow:.047,lookTint:[.62,.844,1.084]});
    anchor(square,12,32.806,16.293,1.927,{look:.12,bow:.096});
    sit(square,6,47.8,-6.766,{look:.537,bow:.014,lookTint:[1.392,.611,.372]});
    sit(square,14,47.8,7.319,{look:-.483,bow:.12});
    sit(square,1,47.8,20.88,{bow:.352,paper:true,lookTint:[.578,.761,.982]});
    sit(square,7,86.7,-4.811,{bow:.185,look:-.117,lookTint:rust,fabric:[.91,1.501,1,.88]});
    sit(square,3,86.7,9.345,{bow:.01,look:.43});
    anchor(square,4,53.759,-11.66,1.136,{look:.103,bow:.229,scale:1.029});
    anchor(square,8,53.428,-10.967,1.967,{look:.168,bow:.096});
    anchor(square,12,83.465,16.419,-1.324,{look:.148,bow:.074});
    anchor(square,9,84.476,-19.683,-1.926,{look:-.127,bow:.093,lookTint:[1.428,.851,.68]});
    const stroll=(id,seed,stride,lookTint,start,duration,path)=>{
      walkers.push(pedestrian(world,lib,id,{seed,stride,market:true,lookTint},1,start,duration,path));
    };
    stroll(13,11.412,1.131,[1.758,.723,.436],58,76,[
      [58,81,[[36.669,13.841],[37.863,11.155],[37.962,6.864],[38.053,1.819],[37.771,-5.151],[37.692,-10.475],[37.342,-14.154]],-HALF,-2.982],
      [90,114,[[37.342,-14.154],[37.888,-9.393],[37.898,-2.821],[37.684,4.437],[37.797,9.937],[36.669,13.841]],-2.982,-HALF]
    ]);
    stroll(7,33.73,1.209,[.369,.76,1.419],52,71,[
      [52,75,[[41.207,-13.83],[39.294,-11.166],[39.072,-4.787],[39.245,1.317],[39.096,7.827],[39.237,12.437],[41.018,15.834]],HALF,1.25],
      [82,107,[[41.018,15.834],[39.271,12.158],[39.083,4.372],[39.152,-2.533],[39.216,-8.37],[39.39,-11.466],[41.207,-13.83]],1.25,HALF]
    ]);
    stroll(0,27.83,1.126,[.663,1.195,.991],55,111,[
      [55,98,[[31.644,27.406],[31.287,22.134],[31.414,11.673],[31.064,2.225],[31.468,-10.779],[31.557,-20.073],[31.589,-25.779]],HALF,-1.79],
      [112,154,[[31.589,-25.779],[31.362,-19.324],[31.057,-9.87],[31.236,-2.086],[31.617,8.421],[31.191,18.561],[31.644,27.406]],-1.79,HALF]
    ]);
    stroll(2,17.49,1.221,[1.738,1.246,.939],48,99,[
      [48,82,[[46.812,-19.934],[50.976,-15.683],[57.623,-15.382],[65.246,-15.112],[77.47,-15.298],[85.377,-15.288],[90.824,-11.265]],HALF,HALF],
      [98,137,[[90.824,-11.265],[85.598,-14.917],[78.348,-15.167],[69.362,-15.306],[58.442,-15.183],[51.298,-15.448],[46.812,-19.934]],HALF,HALF]
    ]);
    stroll(13,49.327,1.124,[.458,.881,.564],35,116,[
      [35,80,[[51.703,-28.316],[52.317,-21.711],[52.016,-10.445],[52.246,-3.13],[52.277,8.466],[52.859,18.414],[52.098,26.287]],HALF,HALF],
      [93,140,[[52.098,26.287],[52.137,17.471],[52.511,4.333],[52.155,-3.943],[52.003,-15.877],[52.185,-22.815],[51.703,-28.316]],HALF,HALF]
    ]);
    stroll(7,8.917,1.246,[1.537,.584,.241],44,119,[
      [44,87,[[88.054,27.458],[89.208,20.73],[89.183,12.247],[89.467,5.38],[88.931,-8.098],[89.176,-19.635],[89.886,-26.32]],HALF,-HALF],
      [101,146,[[89.886,-26.32],[89.461,-15.852],[89.063,-6.273],[89.367,7.881],[89.344,17.058],[88.054,27.458]],-HALF,HALF]
    ]);
  }

  // The new stops and streets (western extension, Harbour Line): a few people
  // waiting on each platform and out in each neighbourhood.
  const tints=[[.55,.72,1.4],[1.2,.8,.6],[.62,.75,.95],[1.5,.6,.3],[.7,1.1,1.5],[.9,.9,.9],[1.3,.5,.45],[.8,1.2,.7]];
  for(const [n,s] of [3,4,5,6,7].map(i=>world.stations[i]).filter(Boolean).entries()){
    const pick=(j,kind='stand')=>castFor(kind,n*5+j*3),tint=j=>tints[(n+j)%tints.length];
    anchor(s,pick(0),3.3,-12.4+n,-HALF+.2,{look:.2,bow:.05,lookTint:tint(0)});
    anchor(s,pick(1),6.7,18.6-n*.7,-HALF-.4,{look:-.25,lookTint:tint(1)});
    if(n%2===0)roller(s,7.2,19.3-n*.7,0x5a3d2b,.3);
    sit(s,pick(2,'sit'),8.5,-7,{bow:.2,paper:n%2===1,lookTint:tint(2)});
    sit(s,pick(3,'sit'),8.5,26.5,{look:.3,bow:.1,lookTint:tint(3)});
  }
  const outside=[[world.lanterns,[[31,-8,.6],[38.5,6,-2.4],[24.6,24,2.9]],[[36.4,-23],[44,18]]],
    [world.kiln,[[33.2,-4.5,1.1],[38.4,10,-1.8],[26.4,20.5,-.4]],[[37.6,-6.4],[43.2,0]]],
    [world.harbour,[[45.8,-21.5,HALF],[40,8,-.8],[45.6,4,HALF+.3]],[[44.6,-12],[36,-22]]],
    [world.hill,[[34,-2.2,1.4],[40,-9,.2],[27,14,2.2]],[[36,-4.2],[44,12]]]];
  for(const [n,[street,standing,seats]] of outside.entries()){
    if(!street)continue;
    standing.forEach(([x,z,yaw],j)=>anchor(street,castFor('stand',n*4+j*5+2),x,z,yaw,{look:(j-1)*.2,bow:.04+j*.03,lookTint:tints[(n*3+j)%tints.length]}));
    seats.forEach(([x,z],j)=>sit(street,castFor('sit',n*3+j*7+1),x,z,{bow:.15,lookTint:tints[(n+j*2)%tints.length]}));
  }

  // Round 4, the life of each square: people at the café tables, vendors behind the fish stalls and
  // their customers, someone at the bakery window, by the pond, at the statue.
  const tint=i=>[[.7,.8,1.1],[1.2,.8,.6],[.62,.75,.95],[1.5,.6,.3],[.9,.9,.9],[1.3,.5,.45],[.8,1.2,.7]][i%7];
  const life=[
    [world.lanterns,{sit:[[24.5,27.75],[27.5,29.25],[30.5,27.75]],stand:[[29,31,0],[25.2,30.9,-.2]]}],
    [world.kiln,{sit:[[23,27.75],[29,29.25]],stand:[[33.9,-1.6,HALF+.3],[25.4,30.8,.15]]}],
    [world.harbour,{sit:[[23,-27.75],[26,-29.25],[29,-27.75]],stand:[[36.5,22.15,Math.PI],[38.6,21.95,Math.PI],[35.4,19.2,0],[38.1,19.4,.3],[47.2,10,HALF]]}],
    [world.hill,{sit:[[32,27.75],[35,29.25]],stand:[[36.6,-19.6,-.2],[31.2,30.8,0]]}]];
  for(const [n,[street,{sit:seats,stand}]] of life.entries()){
    if(!street)continue;
    seats.forEach(([x,z],j)=>{try{sit(street,castFor('sit',n*7+j*4+3),x,z,{bow:.18,look:(j-1)*.2,lookTint:tint(n+j)})}catch{}});
    stand.forEach(([x,z,yaw],j)=>anchor(street,castFor('stand',n*5+j*3+6),x,z,yaw,{look:(j%2?.25:-.2),bow:.06,lookTint:tint(n*2+j)}));
  }
  // People strolling across the new squares: out along one lane and back.
  const lanes={3:[42.5,28.5],4:[41.2,29],6:[42.6,31],7:[42.6,33]};
  for(const [n,[sid,[xa,xb]]] of Object.entries(lanes).entries()){
    const s=world.stations[sid];if(!s?.street)continue;
    for(const [j,x] of [xa,xb].entries()){
      const z0=j?25:-27,z1=-z0,id=castFor('walk',n*5+j*7+4),lead=n*9+j*31;
      walkers.push(pedestrian(world,lib,id,{stride:1.12+.05*j,seed:71.3+n*11+j*5,street:true,lookTint:[[.7,.8,1.1],[1.2,.8,.6],[.62,.75,.95],[1.5,.6,.3]][(n+j)%4]},sid,lead,104,[
        [lead,lead+48,[[x,z0],[x+.05,z0*.5],[x,0],[x-.05,z1*.5],[x,z1]],null,null],
        [lead+52,lead+100,[[x,z1],[x-.05,z1*.5],[x,0],[x+.05,z0*.5],[x,z0]],null,null]]));
    }
  }
  // Each regular's double at their own front door (residents.js shows it while they are at home).
  const tintOf={vesper:{lookTint:[.401,.648,.826],scale:.969},teo:{lookTint:[.526,.687,.914],scale:1.03}};
  for(const [id,h] of Object.entries(HOMES)){
    const street=world.districts?.find(z=>z.id===h.station);if(!street)continue;
    const out=h.yaw===0?1:-1;
    const a=anchor(street,CAST[id],h.door[0]+.15,h.door[1]+out*.7,h.yaw,{look:.15,bow:.03,...(tintOf[id]||{})});
    a.homeOf=id;a.street=street;a.actor.visible=false;
    street.blocks.at(-1).open=()=>!a.actor.visible;
  }

  return {lib,actors,walkers,anchor,roller,sit,
    update(sim,avoid){
      for(const a of actors)a.tick(sim);
      for(const a of walkers)a.tick(sim,avoid);
    }
  };
}
