import {random,TAU,smooth} from './math.js';
// Original mono sound beds. Position, distance and the open-air transition
// are applied in the listener, so each element can move independently.
export function outdoorSamples(ctx,bank){
  const rate=24000,rng=random(34917),noise=()=>rng()*2-1;
  const buffer=(name,duration,fn)=>{
    const size=Math.ceil(duration*rate);
    const sound=ctx.createBuffer(1,size,rate);
    const channel=sound.getChannelData(0);
    fn(channel,size);bank[name]=sound;
  };
  buffer('cascade',9.4,(a,n)=>{
    let low=0,high=0,slow=0;
    for(let i=0;i<n;i++){
      const q=noise();
      low+=.267*(q-low);high+=.86*(q-high);slow+=.072*(low-slow);
      a[i]=(.143*(low-slow)+.036*(high-low))*(.937+.064*Math.sin(TAU*14*i/n));
    }
    for(let j=0;j<1693;j++){
      const start=Math.floor(rng()*n),h=.011+.091*rng(),p=534+3210*rng()**2;
      const len=.011+rng()*.051;
      for(let i=0;i<len*rate;i++){
        const t=i/rate,x=t/len;
        a[(start+i)%n]+=h*Math.sin(TAU*p*t*(1+.113*x))*Math.exp(-x*7.04)*smooth(0,.06,x);
      }
    }
  });
  buffer('sycamores',21.67,(a,n)=>{
    let rustle=0,lo=0;
    for(let i=0;i<n;i++){
      const u=i/n;
      rustle+=.13*(noise()-rustle);lo+=.017*(rustle-lo);
      a[i]=(.181*(rustle-lo)+lo*.43)*(.893+.241*Math.sin(4*TAU*u)+.096*Math.cos(11*TAU*u));
    }
    // A call and a quiet answer across the road.
    for(const [time,pitch,strength] of [[1.92,2321,.137],[5.83,2614,.052],[13.2,1967,.121],[18.831,2569,.049]]){
      let at=Math.round(time*rate);
      for(let j=0;j<4;j++){
        const duration=.058+.131*rng(),hz=pitch*(.929+rng()*.21);
        let phase=0;
        for(let i=0;i<duration*rate;i++){
          const f=i/(duration*rate),t=i/rate;
          phase+=TAU*hz/rate*(1+.129*Math.sin(4.9*f-j*.61)+.018*Math.sin(214*t));
          a[at+i]+=Math.sin(Math.PI*f)**2*strength*(Math.sin(phase)+.122*Math.sin(phase*1.998));
        }
        at+=Math.floor((duration+.04+.092*rng())*rate);
      }
    }
  });
  // The shuttle motor is close to a low D with an irregular four-stroke
  // pulsation. Breaking up its harmonics with the wake keeps it distant.
  buffer('launch',12,(a,n)=>{
    let wash=0,foam=0;
    for(let i=0;i<n;i++){
      const t=i/rate,u=i/n;
      wash+=.013*(noise()-wash);foam+=.064*(noise()-foam);
      const cycle=TAU*36.75*t+.619*Math.sin(TAU*7*u)+.153*Math.sin(TAU*19*u);
      const motor=.046*Math.sin(cycle*2)+.032*Math.sin(cycle*3)+.018*Math.cos(cycle*6)+.01*Math.sin(cycle*7.5);
      a[i]=(.71+.259*Math.sin(cycle)+.061*Math.sin(TAU*3*u))*motor+.36*wash+.061*foam;
    }
  });
  buffer('bells',8.75,(a,n)=>{
    // Quarter-hour response between the two cast bells across Via Orlo.
    for(const [delay,hz,amp]of [[0,392.37,.192],[1.37,329.19,.219],[3.18,293.84,.185]]){
      const start=Math.ceil(delay*rate);
      for(const [ratio,level,fade] of [[.499,.387,.946],[1,.716,.944],[1.0021,.349,1.277],[1.197,.493,1.205],[1.511,.226,1.639],[2.003,.475,1.741],[2.682,.322,2.43],[3.119,.286,3.936],[4.22,.144,6.114]]){
        for(let i=start;i<n;i++){
          const t=(i-start)/rate;
          a[i]+=amp*level*Math.sin(TAU*ratio*hz*t)*Math.exp(-fade*t)*smooth(0,.016,t)*(1-smooth(n-900,n,i));
        }
      }
    }
  });
  buffer('tramBell',2.213,(a,n)=>{
    for(const [start,peak]of [[0,.211],[.284,.16]]){
      const offset=Math.floor(rate*start);
      for(const [hz,amp,loss]of [[811.8,1,3.73],[814.1,.461,2.92],[1216.3,.234,4.39],[1942,.526,3.03],[2451,.214,6.46],[3989,.28,8.85]]){
        for(let i=offset;i<n;i++){
          const t=(i-offset)/rate;
          a[i]+=peak*amp*Math.sin(TAU*hz*t)*Math.exp(-t*loss)*smooth(0,.004,t);
        }
      }
    }
  });
}
