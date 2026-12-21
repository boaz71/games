// Bind poses in metres, +Z forward. Hip, knee and ankle landmarks refer to
// this particular set of source meshes, not to an abstract T pose.
// Bones 0 pelvis, 1 chest, 2 neck, 3-8 legs, 9-10 arms, 11 bag, 12 coat.
export const BONE_COUNT=13;
// Who can do what (Codex's people are sculpted figures with a small rig):
// walking needs a leg rig (limbs); a seated figure (sits) can only sit; a
// standing figure without limbs can stand or sit, never walk.
export const canWalk=id=>!!roles[id].limbs;
export const canStand=id=>!roles[id].sits;
export const canSit=id=>!!roles[id].sits||!!roles[id].limbs;
const pool=test=>roles.map((_,i)=>i).filter(test);
// A deterministic choice from the figures that can do it.
// A wrong figure for an activity: thrown, or listed when globalThis.castFaults is an array (tests).
export function castFault(message){if(Array.isArray(globalThis.castFaults))globalThis.castFaults.push(message);else throw new Error(message)}
export const cast=(kind,n)=>{const p=pool(kind==='walk'?canWalk:kind==='sit'?canSit:canStand);return p[((n%p.length)+p.length)%p.length]};
export const roles=[
  {name:'traveler-with-suitcase',height:1.67,
    neck:[.069,1.445,.022],chest:[.067,1.01,.046],hips:[.074,.897,.024],
    limbs:[[[.1,.897,.024],[.094,.449,.098],[.083,.078,.21],0],
           [[.116,.897,.024],[.105,.461,-.069],[.097,.142,-.283],.449]]},
  {name:'man-sitting-on-chair',height:1.327,sits:true,neck:[0,1.086,-.226],chest:[0,.641,-.246]},
  {name:'businessman-with-briefcase',height:1.819,
    neck:[0,1.567,-.009],chest:[0,1.035,-.009],hips:[0,.954,-.017],
    limbs:[[[-.073,.954,-.016],[-.078,.504,-.112],[-.067,.128,-.328],.39],
           [[.074,.954,-.022],[.071,.516,.066],[.058,.085,.197],0]]},
  {name:'indian-businessman-in-suit',height:1.81,
    hips:[0,.944,-.041],limbs:[-1,1].map(s=>[[.101*s,.944,-.041],[.121*s,.493,-.042],[.137*s,.079,-.072],0])},
  {name:'woman-in-blazer-and-jeans',height:1.687},
  {name:'woman-in-puffer-jacket',height:1.702},
  {name:'woman-in-leather-jacket',height:1.662,
    hips:[.022,.888,-.042],neck:[.024,1.413,-.03],
    limbs:[[[-.073,.888,-.043],[-.128,.459,.035],[-.182,.076,.018],0],
           [[.113,.888,-.042],[.115,.46,-.065],[.105,.077,-.114],0]]},
  {name:'man-in-bomber-jacket',height:1.807,
    hips:[0,.953,-.029],limbs:[-1,1].map(s=>[[.091*s,.953,-.029],[.095*s,.511,-.021],[.094*s,.089,-.063],0])},
  {name:'man-in-winter-jacket',height:1.861},
  {name:'realistic-young-woman',height:1.68},
  {name:'japanese-woman-in-casual-clothes',height:1.661},
  {name:'man-in-sweater',height:1.804},
  {name:'woman-in-jeans',height:1.686},
  {name:'realistic-young-man-in-hoodie',height:1.743,
    hips:[0,.916,.014],limbs:[-1,1].map(s=>[[.09*s,.916,.014],[.104*s,.493,.002],[.129*s,.089,-.033],.085])},
  {name:'old-man-sitting-on-bench',height:1.307,sits:true,neck:[0,1.045,-.161],chest:[0,.617,-.209]}
];
for(const r of roles){
  r.neck??=[0,r.height*.866,0];
  r.chest??=[0,r.height*.555,0];
}
// A briefcase in mid-stride has a rolled sole. Ease the instep out of
// the source form before reposing the foot about its heel and toe.
export function relaxSole(p,id){
  if(id!==2&&id!==0)return;
  for(let j=0;j<p.length;j+=3){
    const x=p[j],y=p[j+1],z=p[j+2];
    if(id===0&&x<.02||z>-.075||y>.245)continue;
    const back=id===2;
    const sample=back?[.11,.085,.074,.033,.016,.009,.003,.001,0,0,.001,.003,.008,.02]:
      [.148,.132,.119,.098,.083,.067,.056,.039,.032,.025,.016,.015,.015,.023];
    const t=Math.max(0,Math.min(sample.length-1,(z+.40)/.02)),k=Math.floor(t);
    const min=sample[k]+((sample[k+1]??sample[k])-sample[k])*(t-k);
    const tilt=roles[id].limbs[back?0:1][3],ankle=roles[id].limbs[back?0:1][2];
    const target=ankle[1]-(z-ankle[2])*Math.tan(tilt)-(back?.087:.086)/Math.cos(tilt);
    const fall=Math.max(0,1-Math.max(y-min-.043,0)*7);
    const roll=.023*Math.pow(Math.max(0,(z+.216)*12),2);
    p[j+1]+=(target-min+roll)*fall;
  }
}
