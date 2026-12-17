import {mix,smooth,clamp} from './math.js';
import {tripAt} from './timetable.js';

// Metres and seconds. On-car cameras use the same transform as the rider.
// One second on screen is one second of service between editorial cuts.
export const TOUR_DURATION=60;
const shots=[
  [0,-13.9,false,[2.739,1.327,-31.677],[2.139,1.203,-34.054],[.217,1.444,-42.312],[.046,1.394,-41.778],47,'Central Plaza'],
  [5.4,-8.5,false,[2.228,.548,6.732],[2.109,.767,5.556],[.166,1.508,-9.815],[.626,1.324,-3.116],51,'Central Plaza'],
  [9.5,-4.4,false,[3.723,1.553,29.724],[3.325,1.631,28.957],[3.41,1.516,16.559],[2.443,1.441,19.694],59,'Central Plaza'],
  [14.1,.2,false,[3.685,1.548,19.518],[2.821,1.461,19.83],[1.317,1.301,20.168],[.215,1.305,20.266],56,'M1   /   Airport Line'],
  [18.55,4.65,true,[.077,1.642,19.959],[.071,1.516,17.638],[-.147,1.235,9.051],[.025,1.314,9.413],65,'M1   /   CR-41'],
  [22.5,10.07,true,[.108,1.449,14.589],[.263,1.582,14.262],[1.492,1.411,11.811],[-.132,1.251,11.736],57,'M1   /   CR-41'],
  [26.88,21.41,true,[-.922,1.171,15.204],[-.936,1.205,15.161],[.816,1.298,13.688],[1.479,1.323,12.402],64,'Airport Line'],
  [32.44,26.97,false,[3.966,1.583,32.871],[3.223,1.561,32.441],[.458,1.382,23.894],[1.354,1.385,27.627],53,'Airport Line'],
  [36.59,50.948,true,[-.937,1.173,15.236],[-.921,1.21,15.245],[1.663,1.377,14.631],[1.682,1.461,15.696],60,'Beneath Aurelia'],
  [40.17,58.419,false,[3.597,1.596,350.454],[3.432,1.651,349.31],[3.865,1.643,336.103],[2.976,1.456,338.732],61,'Old Market'],
  [44.52,93.425,true,[0,1.525,22.654],[0,1.525,22.654],[0,.527,27.654],[.103,.729,27.654],69,'Lume Viaduct'],
  [48.42,100.216,true,[-.788,1.192,15.273],[-.848,1.214,15.243],[1.51,1.296,14.289],[1.453,1.416,15.941],64,'Lume Basin'],
  [51.92,139.772,false,[19.987,1.617,694.903],[20.254,1.661,693.76],[22.54,1.487,676.52],[24.207,1.782,676.313],61,'Airport Terminal'],
  [55.92,143.772,false,[23.592,1.566,675.778],[23.991,1.627,674.877],[26.481,1.897,666.527],[27.724,1.718,666.543],61,'Airport Terminal   /   A1']
];

export function directTour(t) {
  const i=Math.max(0,shots.findLastIndex(q=>t>=q[0]));
  const [start,clock,onboard,first,last,aim,finish,fov,label]=shots[i];
  const end=shots[i+1]?.[0]??TOUR_DURATION;
  const elapsed=clamp(t-start,0,end-start),f=elapsed/(end-start);
  const w=f*.37+smooth(0,1,f)*.63;
  const sim=tripAt(clock+elapsed);
  const interp=(p,q)=>p.map((n,j)=>mix(n,q[j],w)+(j===2&&onboard?sim.z:0));
  return {eye:interp(first,last),at:interp(aim,finish),fov,time:sim.t,label,sim,shot:i};
}
