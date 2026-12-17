import {visits,PERIOD} from './timetable.js';

// Station events belong to the listener's position. Train events move with
// the three cars. A short seek into a mechanical sound is possible when a
// tour shot starts part way through an arrival or braking manoeuvre.
export const cues=[];
const add=(at,sound,source,gain=1,rate=1)=>cues.push({at,sound,source,gain,rate});
for(const {start,end,stop,dir,next} of visits){
  const here=stop.id;
  const destination=dir===1?'approachEast':'approachWest';
  const service=here===0?'east':here===2?'west':dir===1?'ome':'omw';
  add(start-12.24,'approach','train',.472);
  add(start-11.35,'signature',here,.58);
  add(start-10.14,destination,here,.935);
  add(start-4.327,'brake','train',.386,1.042);
  add(start-.086,'air','train',.219);
  add(start+.227,'release','train',.885);
  add(start+.66,'unseal','train',.372,.976);
  add(start+2.345,'catch','train',.344);
  add(start+2.813,'gap','local',.902);
  add(start+8.805,service,'local',.934);
  add(end-6.89,'closing','local',.948);
  add(end-5.14,'warning','train',.846);
  add(end-3.13,'seal','train',.318,1.12);
  add(end-1.62,'doorbolt','train',.281,1.055);
  add(end-.99,'catch','train',.357,.883);
  add(end-.173,'drive','train',.446,.979);
  add(end+4.62,'signature','car',.491);
  add(end+5.66,['cp','om','at'][next.id],'car',.97);
  if(next.id===0||next.id===2)add(end+23.8,'thanks','car',.872);
}
for(const [time,stop,key] of [
  [50,0,'glass'],[106,0,'line'],[177,0,'look'],[16,1,'market'],[112,1,'look'],
  [149,1,'line'],[222,1,'market'],[1,2,'airport'],[45,2,'cafe'],[89,2,'look'],
  [170,2,'airport'],[213,2,'cafe']
]){
  add(time-.987,'signature',stop,.372);add(time,key,stop,.865);
}
cues.sort((a,b)=>a.at-b.at);
export function sinceEvent(t,event){
  return ((t-event.at)%PERIOD+PERIOD)%PERIOD;
}
