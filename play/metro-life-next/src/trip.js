// The traveller's own trip, brought over from Metro Life (Godot): a travel card that pays each ride, things to buy,
// missions with points, and the whole trip kept in the browser until "New trip".
// A ride taps the card at the doorway (FARE) unless a day pass is on it; with too little on the card the doors
// stay a step away until it is topped up from the ticket machine's day pass or a mission's reward.
import {merchants} from './market-guide.js';

export const FARE=2.4,DAY_PASS=7,START=40;
export const DUTY_FREE=[{name:'Violet chocolates',price:6.5,note:'A box of dark chocolates with candied violets, from the Old Market.'},{name:'Lume eau de parfum',price:18,note:'Fig leaf, river stone and bergamot. A travel spray.'},{name:'Aurelia single malt',price:24,note:'Twelve years in the old harbour warehouses. Sealed bag for the flight.'}];
export const PRICES={coffee:3.2,lume:3.6,guide:6,stall:[2.8,1.6,2.2,3.4,2.6]};
const KEY='aurelia-m1-trip-v1';
export const MISSIONS=[
  {id:'ride',text:'Ride the M1',pts:10},
  {id:'seat',text:'Take a seat on the train',pts:5},
  {id:'front',text:'Watch the line from the front window',pts:5},
  {id:'market',text:'Walk up to Market Square',pts:15},
  {id:'stall',text:'Buy something at a Market Square stall',pts:10},
  {id:'gardens',text:'Visit Civic Gardens',pts:15},
  {id:'lanterns',text:'Walk under the lanterns of Lantern Row',pts:15},
  {id:'kiln',text:'Walk in Kiln Hill Park',pts:15},
  {id:'change',text:'Change to the M2 at Central Plaza',pts:10},
  {id:'knock',text:'Knock at a regular\'s front door',pts:10},
  {id:'harbour',text:'Watch the boats at Harbour Gate',pts:15},
  {id:'observatory',text:'Visit Observatory Hill',pts:15},
  {id:'airport',text:'Ride all the way to Airport Terminal',pts:20},
  {id:'coffee',text:'Buy a coffee at Kettle & Co.',pts:10},
  {id:'departures',text:'Check the departures at the airport',pts:5},
  {id:'daypass',text:'Buy a day pass',pts:5},
  {id:'meet',text:'Meet three regulars of the line',pts:15},
  {id:'checkin',text:'Check in for a flight at desk 01',pts:10},
  {id:'security',text:'Go through security',pts:10},
  {id:'fly',text:'Board your flight at Gate A1',pts:20},
  {id:'friend',text:'Become friends with a regular',pts:15},
  {id:'bag',text:'Fly back and collect your bag at belt 1',pts:20}
];
const REWARD=3;                       // credits back on the card for each mission done

export class Trip{
  constructor(store=globalThis.localStorage){
    this.store=store;this.reset(false);
    try{
      const s=JSON.parse(store?.getItem(KEY)||'null');
      if(s&&typeof s.balance==='number')Object.assign(this,{balance:s.balance,dayPass:!!s.dayPass,rides:s.rides|0,done:new Set(s.done||[]),bought:s.bought||[],flight:s.flight||null,friends:s.friends&&typeof s.friends==='object'?s.friends:{},gifts:Array.isArray(s.gifts)?s.gifts:[],voucher:!!s.voucher,arrival:s.arrival||null,seen:s.seen&&typeof s.seen==='object'?s.seen:{},arenaSeen:s.arenaSeen&&typeof s.arenaSeen==='object'?s.arenaSeen:{}});
    }catch{}
  }
  reset(save=true){
    Object.assign(this,{balance:START,dayPass:false,rides:0,done:new Set(),bought:[],flight:null,friends:{},gifts:[],voucher:false,arrival:null,seen:{},arenaSeen:{}});
    if(save)this.save();
  }
  save(){
    try{this.store?.setItem(KEY,JSON.stringify({balance:+this.balance.toFixed(2),dayPass:this.dayPass,rides:this.rides,done:[...this.done],bought:this.bought,flight:this.flight,friends:this.friends,gifts:this.gifts,voucher:this.voucher,arrival:this.arrival,seen:this.seen,arenaSeen:this.arenaSeen}))}catch{}
  }
  get points(){return MISSIONS.filter(m=>this.done.has(m.id)).reduce((n,m)=>n+m.pts,0)}
  canRide(){return this.dayPass||this.balance>=FARE-1e-6}
  // The tap at the doorway: true when the ride is paid.
  ride(){
    if(!this.canRide())return false;
    if(!this.dayPass)this.balance-=FARE;
    this.rides++;this.save();
    return true;
  }
  // Buy something; false (and nothing spent) when the card is short.
  buy(price,what){
    if(this.balance<price-1e-6)return false;
    this.balance-=price;this.bought.push(what);this.save();
    return true;
  }
  buyDayPass(){
    if(this.dayPass||!this.buy(DAY_PASS,'Day pass'))return false;
    this.dayPass=true;this.save();
    return true;
  }
  // Mark a mission done; returns it the first time (for a message), else null.
  achieve(id){
    if(this.done.has(id))return null;
    const m=MISSIONS.find(q=>q.id===id);if(!m)return null;
    this.done.add(id);this.balance+=REWARD;this.save();
    return m;
  }
  // The airport, from Departure Gate: check in (a boarding pass), security, then the gate. stage: checked, screened, boarded.
  // taken(seat) says a seat is already occupied aboard; the desk gives the next free one
  checkIn(f,taken=()=>false){
    let seat=null;
    for(let k=0;k<88&&!seat;k++){
      const s=(8+(f.code.charCodeAt(3)+this.rides*7+(k>>2))%22)+(this.window?'AF'[k%2]:'ACDF'[(this.bought.length+f.code.length+k)%4]);
      if(!taken(s))seat=s;
    }
    // none of the preferred seats is free: any free seat in the cabin, else the flight is full
    for(let row=1;row<=30&&!seat;row++)for(const c of 'ACDF')if(!seat&&!taken(row+c))seat=row+c;
    if(!seat)return null;
    this.flight={code:f.code,city:f.city,time:f.time,gate:f.gate,seat,stage:'checked',departure:f.departure};this.save();
    return this.flight;
  }
  screen(){if(this.flight?.stage!=='checked')return false;this.flight.stage='screened';this.save();return true}
  // the flight does not wait: past its gate closing (90 s before departure) it is missed (departures.js)
  miss(){if(!this.flight||this.flight.stage==='boarded'||this.flight.stage==='missed')return false;this.flight.stage='missed';this.save();return true}
  board(){if(this.flight?.stage!=='screened')return false;this.flight.stage='boarded';this.save();return true}
  get window(){return this.gifts.includes('Window seat note')}
  endFlight(){this.flight=null;this.save()}
  money(v=this.balance){return v.toFixed(2)}
  stallPrice(i){return PRICES.stall[i]??2.5}
  stallItem(i){return merchants[i]?.item||'Souvenir'}
}
