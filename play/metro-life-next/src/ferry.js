// Local coordinates in the Orlo basin. One trace drives hull and engine.
export function ferryAt(t){
  const phase=t*.0577,s=Math.sin(phase),c=Math.cos(phase);
  return {x:68.75+2.761*s,z:56.093*c,yaw:Math.atan2(2.761*c,-56.093*s),
    roll:.022*Math.cos(phase*13),speed:Math.hypot(2.761*c,56.093*s)/56.093};
}
