export const TAU=Math.PI*2, HALF=Math.PI/2;
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,f)=>a+(b-a)*f;
export function smooth(a,b,v){const u=clamp((v-a)/(b-a));return u*u*(3-2*u)}
export const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
export const seq=(a,b,step=1)=>range(Math.floor((b-a)/step+1.00001),i=>a+step*i);
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
export const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const norm=a=>mul(a,1/(Math.hypot(...a)||1));
export function random(seed=13){
  let s=seed;
  return ()=>{s=Math.imul(1664525,s)+1013904223|0;return (s>>>0)/4294967296;};
}
export const sides=[-1,1];
