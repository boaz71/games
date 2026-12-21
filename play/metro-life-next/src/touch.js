// Playing on a phone or tablet: a joystick to walk (bottom left), the right side
// of the screen to look, a large action button for whatever E does at that spot
// (board, sit, talk, change lines, knock) and small buttons for the line guide,
// missions, the front view and the menu. Shown only on touch screens (or ?touch=1).
export const touchScreen=()=>new URLSearchParams(location.search).get('touch')==='1'||
  matchMedia('(pointer: coarse)').matches&&('ontouchstart' in window||navigator.maxTouchPoints>0);

export class Touch{
  constructor(game){
    this.game=game;this.stick={x:0,y:0};this.id=null;
    document.documentElement.classList.add('touch');
    const root=this.root=document.createElement('div');root.id='touch';
    root.innerHTML=`<div class="stick"><div class="knob"></div></div>
      <button class="act" data-touch="act"><span>E</span><small></small></button>
      <div class="tbar"><button data-touch="guide">Line</button><button data-touch="missions">Missions</button><button data-touch="view">View</button><button data-touch="menu">☰</button></div>
      <div class="turn">Turn your phone sideways to play</div>`;
    document.body.appendChild(root);
    this.base=root.querySelector('.stick');this.knob=root.querySelector('.knob');this.act=root.querySelector('.act');
    const R=56;
    const move=ev=>{
      const r=this.base.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      let dx=ev.clientX-cx,dy=ev.clientY-cy;const d=Math.hypot(dx,dy);
      if(d>R){dx*=R/d;dy*=R/d}
      this.stick.x=dx/R;this.stick.y=-dy/R;
      this.knob.style.transform=`translate(${dx}px,${dy}px)`;
    };
    this.base.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();this.id=ev.pointerId;try{this.base.setPointerCapture?.(ev.pointerId)}catch{}move(ev)});
    this.base.addEventListener('pointermove',ev=>{if(ev.pointerId===this.id){ev.stopPropagation();move(ev)}});
    const end=ev=>{if(ev.pointerId!==this.id)return;this.id=null;this.stick.x=this.stick.y=0;this.knob.style.transform=''};
    this.base.addEventListener('pointerup',end);this.base.addEventListener('pointercancel',end);
    root.querySelectorAll('[data-touch]').forEach(b=>b.addEventListener('pointerdown',ev=>{
      ev.preventDefault();ev.stopPropagation();this.press(b.dataset.touch);
    }));
    // keep the stick as part of the keys the player reads (player.js)
    game.keys.stick=this.stick;
    // never leave the stick or the look held: the app goes to the background, the screen turns, a call comes
    const release=()=>{this.id=null;this.stick.x=this.stick.y=0;this.knob.style.transform='';game.drag=null};
    for(const ev of ['blur','orientationchange','pagehide'])window.addEventListener(ev,release);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
    this.base.addEventListener('lostpointercapture',ev=>{if(ev.pointerId===this.id)release()});
    this.release=release;
  }
  press(what){
    const g=this.game;
    if(g.mode!=='play'||g.panel)return;
    if(what==='act')g.player.interact(g.sim,(k,h)=>g.action(k,h));
    else if(what==='guide')g.open('guide');
    else if(what==='missions')g.open('missions');
    else if(what==='menu')g.open('pause');
    else if(what==='view'){const p=g.player;if(p.toggleCab()){g.ui.toast(p.cab?'Front view':'Back in the carriage')}else g.ui.toast('Board a train for the view from the cab')}
  }
  // each frame: show the controls only while playing, label the action button with the hint
  update(){
    const g=this.game,playing=g.mode==='play'&&!g.panel;
    this.root.classList.toggle('on',playing);
    if(!playing){this.stick.x=this.stick.y=0;return}
    const h=g.player.hint(g.sim);
    const label=h&&!h.passive?h.label:'';
    if(label!==this.label){this.label=label;this.act.querySelector('small').textContent=label;this.act.classList.toggle('ready',!!label)}
  }
}
