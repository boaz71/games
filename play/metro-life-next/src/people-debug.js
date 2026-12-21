// ?debug=people: a label over everyone within 14 m - their figure, what they are doing (people-diag.js),
// speed, step rate, and how long they have made no progress if they should be walking.
import {diagnose} from './people-diag.js';
export class PeopleDebug{
  constructor(game){
    this.game=game;this.memo=new Map();this.els=new Map();
    this.box=Object.assign(document.createElement('div'),{id:'people-debug'});
    this.box.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:7;font:600 11px/1.25 ui-monospace,monospace';
    document.body.appendChild(this.box);
  }
  update(){
    const g=this.game,c=g.engine.camera,crowd=g.world.crowd;if(!crowd)return;
    const v=c.position.clone(),t=g.sim.t,W=innerWidth,H=innerHeight;
    for(const [i,a] of [...crowd.walkers,...crowd.actors].entries()){
      const d=diagnose(a,t,this.memo);
      let el=this.els.get(a);
      a.actor.getWorldPosition(v);const dist=v.distanceTo(c.position);
      const show=a.actor.visible&&dist<14&&g.mode==='play';
      if(!show){if(el)el.hidden=true;continue}
      if(!el){el=document.createElement('div');el.style.cssText='position:absolute;white-space:nowrap;padding:2px 5px;border-radius:4px;background:#0b1622cc;color:#e8f2f4';this.box.appendChild(el);this.els.set(a,el)}
      v.y+=1.95;v.project(c);
      if(v.z>1){el.hidden=true;continue}
      el.hidden=false;
      el.style.transform='translate('+((v.x+1)/2*W).toFixed(0)+'px,'+((1-v.y)/2*H).toFixed(0)+'px) translate(-50%,-100%)';
      el.style.color=d.faults.length?'#ff8a7a':'#e8f2f4';
      el.textContent='#'+i+' '+(d.role||'').split('-').slice(0,2).join(' ')+' · '+d.state+(d.speed>.05?' '+d.speed.toFixed(2)+' m/s · '+d.cadence.toFixed(1)+' st/s':'')+(d.stuckFor>.5?' · no progress '+d.stuckFor.toFixed(1)+' s':'')+(d.faults.length?' · '+d.faults.join(','):'');
    }
  }
}
