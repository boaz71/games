// Shared physical light space for the apron, terminal, glass and car.
export const sunShader=/* glsl */`
uniform vec3 uSun;
uniform sampler2D uSunMap;
uniform mat4 uSunProject;
uniform vec2 uShadowStep;
uniform float uSunReady;
uniform sampler2D uMovingMap;
uniform mat4 uMovingProject;
uniform float uMovingReady;
float travellerLight(vec3 p,vec3 n){
  if(uMovingReady<.5||p.y>10.24||p.x>95.2||p.x<1.56)return 1.;
  vec3 q=(uMovingProject*vec4(p+.017*n,1.)).xyz*.5+.5;
  if(min(q.x,q.y)<.002||max(q.x,q.y)>.998)return 1.;
  vec2 uv=q.xy;
  float z=q.z-.00032;
  float test=texture2D(uMovingMap,uv).r;
  if(uCapture>.5)return step(z,test);
  float softness=1.+min(1.26,abs(z-test)*21.);
  vec2 d=softness*vec2(.00023,.000916);
  float cover=step(z,texture2D(uMovingMap,uv+d).r)+step(z,texture2D(uMovingMap,uv-d).r);
  d.x*=-1.;
  cover+=step(z,texture2D(uMovingMap,uv+d).r)+step(z,texture2D(uMovingMap,uv-d).r);
  return .079+.921*cover*.25;
}
float sunVisibility(vec3 p,vec3 n) {
  vec3 q=(uSunProject*vec4(p+n*.029,1.)).xyz*.5+.5;
  if(min(q.x,q.y)<.001||max(q.x,q.y)>.999||uSunReady<.5)return 1.;
  float bias=.00011+.00021*(1.-sat(dot(n,uSun)));
  float ref=q.z-bias;
  if(uQuality<.5||uCapture>.5)return step(ref,texture2D(uSunMap,q.xy).r);
  vec2 at=q.xy/uShadowStep-.5;
  vec2 lo=(floor(at)+.5)*uShadowStep,hi=lo+uShadowStep;
  vec2 f=fract(at);
  float a=step(ref,texture2D(uSunMap,lo).r);
  float b=step(ref,texture2D(uSunMap,vec2(hi.x,lo.y)).r);
  float c=step(ref,texture2D(uSunMap,vec2(lo.x,hi.y)).r);
  float d=step(ref,texture2D(uSunMap,hi).r);
  float value=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  if(uQuality>1.5){
    vec2 u=uShadowStep*1.184;
    float ring=step(ref,texture2D(uSunMap,q.xy+u*vec2(.74,-.44)).r)
              +step(ref,texture2D(uSunMap,q.xy+u*vec2(-.74,.44)).r)
              +step(ref,texture2D(uSunMap,q.xy+u*vec2(.44,.74)).r)
              +step(ref,texture2D(uSunMap,q.xy+u*vec2(-.44,-.74)).r);
    value=value*.63+ring*.0925;
  }
  return value;
}
vec3 terminalLight(vec3 p,vec3 n,vec3 flatN,vec3 R,float rough,float nv,float pulse,inout vec3 sheen,inout float ao){
  float z=p.z-uStops.z;
  bool outside=p.x>32.293||abs(z)>40.2;
  float sky=smoothstep(7.46,32.411,p.x);
  float high=sat(.57+.57*n.y);
  float up=sat(.549+.478*n.x);
  float soft=exp(-.056*abs(32.36-p.x));
  float face=dot(flatN,uSun);
  float sunlight=face>-.085?sunVisibility(p,flatN)*travellerLight(p,flatN):0.;
  float nl=sat(dot(n,uSun));
  vec3 warm=vec3(1.,.639,.337);
  vec3 sunlightColor=vec3(1.,.694,.387);
  // Inside the jet bridge and the aircraft cabin at stand A1 (cabin.js): their own lamps and shade, not the sky.
  // The cabin is found in the aircraft's coordinates (placed at 44.67, -17.979, turned .131 rad).
  float bz=z+22.076;
  vec2 aq=vec2(p.x-44.67,z+17.979);
  float lx=aq.x*.99143-aq.y*.13063,lz=aq.x*.13063+aq.y*.99143;
  float inCabin=step(3.8,lx)*step(lx,29.)*step(abs(lz),2.05)*step(.3,p.y)*step(p.y,3.2);
  float inTube=step(32.2,p.x)*step(p.x,50.4)*step(-1.45,bz)*step(bz,1.6)*step(-.05,p.y)*step(p.y,3.15);
  vec3 lit;
  if(inCabin+inTube>.5){
    vec3 room=vec3(.085,.075,.066)*(.75+.5*high);
    if(inCabin>.5){
      float rx=repeatD(-lx,1.58);
      vec3 d=vec3(rx,2.69-p.y,-lz);
      room+=strip(n,R,vec3(d.x*.99143+d.z*.13063,d.y,-d.x*.13063+d.z*.99143),vec3(1.,.93,.82)*1.35,rough,sheen);
      vec3 wl=vec3(rx,2.03-p.y,1.13-lz),wr=vec3(rx,2.03-p.y,-1.13-lz);
      room+=strip(n,R,vec3(wl.x*.99143+wl.z*.13063,wl.y,-wl.x*.13063+wl.z*.99143),vec3(1.,.8,.55)*.75,rough,sheen);
      room+=strip(n,R,vec3(wr.x*.99143+wr.z*.13063,wr.y,-wr.x*.13063+wr.z*.99143),vec3(1.,.8,.55)*.75,rough,sheen);
      ao*=mix(.55,1.,smoothstep(.72,1.25,p.y));
    }else{
      room+=strip(n,R,vec3(repeatD(p.x-32.95,1.5),2.72-p.y,-bz),vec3(1.,.9,.76)*1.25,rough,sheen);
      room+=sunlightColor*nl*sunlight*1.6;
      ao*=mix(.6,1.,smoothstep(.2,.9,p.y));
    }
    lit=room;
  }else if(outside){
    lit=vec3(.216,.253,.321)+vec3(.272,.376,.532)*high;
    lit+=vec3(.169,.138,.116)*(1.-high);
    lit+=vec3(1.,.711,.421)*nl*sunlight*2.814;
    ao*=.81+.19*smoothstep(-2.63,-1.87,p.y);
  }else{
    vec3 bounce=vec3(.129,.096,.078)*(.88+.73*(1.-high));
    vec3 glassLight=vec3(.111,.177,.293)*(.36+.64*soft)*(.23+.76*up+.614*high);
    vec3 spill=warm*(.078+.183*sky)*sat(.72-.56*n.y);
    lit=bounce+glassLight+spill;
    lit+=sunlightColor*nl*sunlight*4.143;
    float rail=1.-smoothstep(7.01,11.389,p.x);
    if(rail>.01){
      vec3 x=vec3(2.67-p.x,4.379-p.y,repeatD(-z,4.));
      vec3 fill=strip(n,R,x,vec3(1.,.891,.743)*2.067,rough,sheen);
      fill+=strip(n,R,vec3(6.895-p.x,4.568-p.y,x.z),vec3(1.,.831,.667)*1.847,rough,sheen);
      lit+=rail*fill*(.935+.065*pulse);
      lit+=vec3(.039,.06,.096)*sat(n.x+.298);
      ao*=mix(1.,.34,sat(-p.y*.945));
    }
    if(p.x>10.&&p.x<22.&&abs(z-2.2)<9.) {
      // Small pendants above the coffee bar and the backlit serving counter.
      vec3 shade=vec3(17.677-p.x,2.37-p.y,repeatD(2.19-z,1.521));
      lit+=globe(n,R,shade,vec3(1.,.586,.327)*1.102,rough,1.521,.161,sheen)*sat(6.11-abs(z-2.2));
      lit+=vec3(.681,.337,.141)*sat(5.712-abs(z-2.2))/(1.+1.42*sq(15.92-p.x)+sq(p.y-1.42));
    }
    ao*=mix(.624,1.,smoothstep(-.023,.448,p.y)+sat(n.y)*sat(1.-p.y*5.));
    ao*=1.-.332*sat((p.x-31.563)*1.04)*sat(1.-p.y*2.77);
  }
  float align=max(.0001,dot(R,uSun));
  float lobe=pow(align,mix(987.,29.,sat(rough*1.426)));
  sheen+=vec3(1.,.661,.267)*sunlight*(lobe*mix(27.,4.,rough)+pow(align,18.)*.86);
  return lit;
}
`;
