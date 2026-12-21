// The link to IronCrypt Arena. Vesper, Brakk and Nyx are IronCrypt's three regulars, and when this game is served
// by the IronCrypt dedicated server (at /aurelia/), they share one memory with the arena: what they remember of
// a player there (kills, deaths, games) and what happened in Aurelia (meetings, topics, gifts) is kept on that
// server (IronCrypt's game/scripts/Aurelia.gd). Anywhere else (GitHub Pages, a local server) the link is off and
// the game plays as before.
const API='/aurelia-api/',KEY='aurelia-arena-name',TOKEN='aurelia-arena-token';
export const arena={online:false,name:'',memory:null,taken:false,token:''};
try{arena.name=localStorage.getItem(KEY)||''}catch{}
// This browser's secret: the server gives a name to the first browser that claims it (Aurelia.gd).
function token(){
  if(arena.token)return arena.token;
  try{arena.token=localStorage.getItem(TOKEN)||''}catch{}
  if(!arena.token){
    const b=new Uint8Array(16);crypto.getRandomValues(b);
    arena.token=[...b].map(v=>v.toString(16).padStart(2,'0')).join('');
    try{localStorage.setItem(TOKEN,arena.token)}catch{}
  }
  return arena.token;
}
async function claim(){
  if(!arena.online||!arena.name)return false;
  arena.taken=false;
  try{
    const r=await fetch(API+'claim',{method:'POST',body:JSON.stringify({name:arena.name,token:token()})}).then(r=>r.json());
    arena.taken=r.error==='taken';
    return !!r.ok;
  }catch{return true}       // an older server has no claim: carry on as before
}

// Is the arena's server behind this page? (Answers JSON only on the IronCrypt server.)
export async function connect(){
  if(!location.pathname.startsWith('/aurelia/'))return false;     // only the IronCrypt server serves it there
  try{
    const r=await fetch(API+'memory?name=Aurelia',{cache:'no-store'});
    arena.online=r.ok&&(r.headers.get('content-type')||'').includes('json');
  }catch{arena.online=false}
  if(arena.online&&arena.name&&await claim())await remember();
  return arena.online;
}
export function setName(name){
  arena.name=String(name||'').trim().slice(0,24);
  try{localStorage.setItem(KEY,arena.name)}catch{}
  return claim().then(ok=>ok?remember():(arena.memory=null));
}
export async function remember(){
  if(!arena.online||!arena.name)return null;
  try{
    const r=await fetch(API+'memory?name='+encodeURIComponent(arena.name),{cache:'no-store'});
    const j=await r.json();arena.memory=j.regulars?j:null;
  }catch{arena.memory=null}
  return arena.memory;
}
// A meeting in the city, for the regular `who` (Vesper, Brakk or Nyx). Fire and forget.
export function meet(who,event,extra={}){
  if(!arena.online||!arena.name||!who||arena.taken)return;
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);    // one event, counted once
  fetch(API+'meet',{method:'POST',body:JSON.stringify({name:arena.name,regular:who,event,...extra,token:token(),id})})
    .then(r=>r.json()).then(j=>{if(j.aurelia&&arena.memory?.regulars?.[who])arena.memory.regulars[who].aurelia=j.aurelia}).catch(()=>{});
}
// What `who` remembers of the arena: {k: their kills on you, d: yours on them, games} or null.
export function record(who){
  const r=arena.memory?.regulars?.[who];
  return r?{k:r.kills|0,d:r.deaths|0,games:r.games|0}:null;
}
