import {central} from './station.js';
import {createGardens} from './gardens.js';
import {marketSquare} from './market-square.js';
import {airport} from './airport.js';
import {market} from './market.js';
import {Train} from './train.js';
import {tunnels} from './infrastructure.js';
import {createBasin,LUME} from './basin.js';
import {TAU} from './math.js';
import {Egress} from './egress.js';
import {lanternRow,kilnHill,harbourGate,observatoryHill} from './neighbourhoods.js';
import {M2} from './timetable.js';

export class World{
  constructor(engine){
    this.e=engine;
    this.stations=[];
    this.egress=new Egress();
    this.gardens=createGardens(engine,central(engine,this));
    this.square=marketSquare(engine,market(engine,this));
    this.districts=[this.gardens,this.square];
    airport(engine,this);
    // The western extension (ids 3 and 4), each with a neighbourhood above.
    this.lanterns=lanternRow(engine,central(engine,this,3));
    this.kiln=kilnHill(engine,central(engine,this,4));
    this.districts.push(this.lanterns,this.kiln);
    // M2, the Harbour Line: the other half of the Central Plaza interchange
    // and two more neighbourhoods.
    central(engine,this,5);
    this.harbour=harbourGate(engine,central(engine,this,6));
    this.hill=observatoryHill(engine,central(engine,this,7));
    this.districts.push(this.harbour,this.hill);
    this.basin=createBasin(engine);
    tunnels(engine);
    tunnels(engine,M2.stops);
    this.train=new Train(engine);
    this.train2=new Train(engine);this.train2.parent.name='M2 train';
  }
  // sim: the M1; second: the M2; mine: the line the player is on (signs in
  // the train and on the cab screen follow it).
  update(sim,avoid=null,second=M2.tripAt(sim.t),mine=sim){
    this.e.art.update(mine,this.e.camera.position.z);
    this.train.update(sim);
    this.train2.update(second);
    const c=this.e.camera.position;
    // Old Market reaches z=360, including its outer aisle and both exits.
    // Crossing to the far side of a platform must never switch scenery.
    const onWater=Math.abs(c.z-LUME)<117;
    this.basin.parent.visible=onWater;
    const district=this.districts.reduce((a,b)=>Math.abs(c.z-a.z)<Math.abs(c.z-b.z)?a:b);
    this.egress.update(this.e.camera,this.uncut,district.z);
    const above=!onWater&&this.egress.street;
    this.train.parent.visible=(!above||this.egress.lower)&&c.z<1500;
    this.train2.parent.visible=(!above||this.egress.lower)&&c.z>=1500;
    for(const zone of this.districts){
      zone.stairs.visible=!onWater&&Math.abs(c.z-zone.z)<116.98;
      zone.parent.visible=above&&zone===district;
    }
    if(above)for(const tick of district.motion)tick(sim.t);
    if(onWater)for(const update of this.basin.motion)update(sim.t);
    for(const s of this.stations){
      // An underground eye cannot see through the 40 m of lined bore
      // between the reservoir and the platforms.
      s.parent.visible=(!above||this.egress.lower)&&!onWater&&Math.abs(s.z-c.z)<(s.id===2?142:120);
      if(s.sky)s.sky.visible=above||onWater||s.parent.visible;
      if(s.parent.visible&&s.motion)for(const update of s.motion)update(sim.t);
      const time=sim.t+17*3600+42*60+16;
      for(const {hand,index} of s.clocks)hand.rotation.z=-time*TAU/[43200,3600,60][index];
    }
    this.crowd?.update(sim,avoid);
    this.residents?.update();
  }
}
