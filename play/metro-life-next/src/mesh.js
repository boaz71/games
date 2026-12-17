import * as T from '../vendor/three.module.min.js';
import { TAU, HALF, range, add, sub, mul, norm, cross, clamp, sides } from './math.js';
import { shadowMat, halo } from './materials.js';

// A small parametric mesh workshop. Local Z is out of a panel, Y is up.
// Grid vertices can provide an explicit normal, UV and baked occlusion.
// All generated parts in a kit share one draw per blend mode.
const unit=new T.Matrix4();
const scratch=new T.Vector3();
const square=[[0,0],[1,0],[1,1],[0,1]];
const mapping=(m,u,v)=>m.rect ? [m.rect[0]+m.rect[2]*u,m.rect[1]+m.rect[3]*v] : [u/m.scale[0],v/m.scale[1]];
export function ring(w,h,r,segments=5) {
  r=Math.min(r,w*.5,h*.5);
  return range(4*(segments+1),i=>{
    const q=Math.floor(i/(segments+1)),a=(q+i%(segments+1)/segments)*HALF;
    return [(q===0||q===3?1:-1)*(w*.5-r)+Math.cos(a)*r,(q<2?1:-1)*(h*.5-r)+Math.sin(a)*r];
  });
}
export class Kit {
  constructor(sceneKit) {this.owner=sceneKit; this.matrix=unit; this.parts=new Map();this.ao=1}
  local(x,y,z,yaw,fn,pitch=0,roll=0) {
    const prev=this.matrix;
    this.matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')).setPosition(x,y,z).premultiply(prev);
    fn(this);this.matrix=prev;
  }
  part(m){
    if(!this.parts.has(m.mode))this.parts.set(m.mode,{p:[],n:[],uv:[],c:[],attr:[],idx:[]});
    return this.parts.get(m.mode);
  }
  vertex(b,m,p,n,u,v,ao=1) {
    const M=this.matrix.elements;
    const x=p[0],y=p[1],z=p[2];
    b.p.push(M[0]*x+M[4]*y+M[8]*z+M[12],M[1]*x+M[5]*y+M[9]*z+M[13],M[2]*x+M[6]*y+M[10]*z+M[14]);
    const a=n[0],d=n[1],c=n[2];
    b.n.push(M[0]*a+M[4]*d+M[8]*c,M[1]*a+M[5]*d+M[9]*c,M[2]*a+M[6]*d+M[10]*c);
    b.uv.push(...mapping(m,u,v));b.c.push(...m.rgb,Math.round(255*clamp(this.ao*ao)));b.attr.push(...m.finish);
  }
  // UVs use image coordinates (V down).
  quad(m,a,b,c,d,uv,ao) {
    const n=norm(cross(sub(b,a),sub(d,a))),g=this.part(m),k=g.p.length/3;
    if(!uv) {
      const w=m.rect?1:Math.hypot(...sub(a,b)),h=m.rect?1:Math.hypot(...sub(a,d));
      uv=[[0,0],[w,0],[w,h],[0,h]];
    }
    let i=0;
    for(const p of [a,b,c,d]){this.vertex(g,m,p,n,...uv[i],Array.isArray(ao)?ao[i]:ao);i++}
    g.idx.push(k,k+1,k+2,k,k+2,k+3);
  }
  grid(m,nx,ny,fn) {
    const g=this.part(m),base=g.p.length/3,w=nx+1,table=[];
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)table.push(fn(i/nx,j/ny,i,j));
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++) {
      const k=j*w+i,q=table[k];
      const n=q.n||norm(cross(sub(table[k+(i<nx?1:0)].p,table[k-(i?1:0)].p),sub(table[k+(j<ny?w:0)].p,table[k-(j?w:0)].p)));
      this.vertex(g,m,q.p,n,q.u??i/nx,q.v??j/ny,q.ao);
      if(i<nx&&j<ny) {const a=base+k;g.idx.push(a,a+1,a+w,a+1,a+1+w,a+w)}
    }
  }
  box(m,x,y,z,w,h,d,bevel=0) {
    const a=w/2,b=h/2,c=d/2;
    const r=Math.min(bevel,a*.98,b*.98,c*.98);
    if(!r) {
      const l=x-a,t=y+b,f=z+c,R=x+a,B=y-b,H=z-c;
      this.quad(m,[l,t,f],[R,t,f],[R,B,f],[l,B,f]);
      this.quad(m,[R,t,H],[l,t,H],[l,B,H],[R,B,H]);
      this.quad(m,[R,t,f],[R,t,H],[R,B,H],[R,B,f]);
      this.quad(m,[l,t,H],[l,t,f],[l,B,f],[l,B,H]);
      this.quad(m,[l,t,H],[R,t,H],[R,t,f],[l,t,f]);
      this.quad(m,[l,B,f],[R,B,f],[R,B,H],[l,B,H]);return;
    }
    const hsize=[a,b,c],point=[x,y,z];
    for(let i=0;i<3;i++)for(const sign of sides){
      const j=i===0?2:0,k=i===1?2:1;
      const ticks=q=>[-q,-q+r,q-r,q];
      const us=ticks(hsize[j]),vs=ticks(hsize[k]);
      this.grid(m,3,3,(_,__,u,v)=>{
        const p=[0,0,0];p[i]=hsize[i]*sign;p[j]=us[u];p[k]=-vs[v];
        const core=p.map((f,g)=>clamp(f,r-hsize[g],hsize[g]-r)),n=norm(sub(p,core));
        return {p:add(point,add(core,mul(n,r))),n,u:us[u]+hsize[j],v:vs[v]+hsize[k]};
      });
    }
  }
  // Front-facing panels, rounded trims, and framed apertures.
  face(m,x,y,z,w,h,r=0,seg=6) {
    if(!r){this.quad(m,[x-w/2,y+h/2,z],[x+w/2,y+h/2,z],[x+w/2,y-h/2,z],[x-w/2,y-h/2,z]);return}
    const path=ring(w,h,r,seg),g=this.part(m),k=g.p.length/3;
    for(const [a,b] of [[0,0],...path]) {
      this.vertex(g,m,[x+a,y+b,z],[0,0,1],m.rect ?a/w+.5:a+w/2,m.rect ? .5-b/h:h/2-b);
    }
    for(let i=0;i<path.length;i++)g.idx.push(k,k+i+1,k+(i+1)%path.length+1);
  }
  trim(m,x,y,z,w,h,r,width,depth=0,steps=5) {
    // Inner and outer rings can have different corner radii.
    this.rim(m,x,y,z,w,h,r,w-width*2,h-width*2,Math.max(.0001,r-width),depth,steps);
  }
  rim(m,x,y,z,w,h,r,wi,hi,ri,depth=0,steps=5) {
    const outer=ring(w,h,r,steps),inner=ring(wi,hi,ri,steps);
    for(let i=0;i<outer.length;i++){
      const j=(i+1)%outer.length;
      const v=(p,offset=0)=>[x+p[0],y+p[1],z+offset];
      this.quad(m,v(outer[i]),v(outer[j]),v(inner[j],depth),v(inner[i],depth));
    }
  }
  panel(m,x,y,z,w,h,d,r,steps=4){
    this.face(m,x,y,z+d/2,w,h,r,steps);
    this.face(m,x,y,z-d/2,w,h,r,steps);
    this.rim(m,x,y,z-d/2,w,h,r,w,h,r,d,steps);
  }
  floor(m,x,y,z,w,d,offset=[0,0],ao) {
    const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;
    const uv=m.rect?square:[[a,c],[b,c],[b,e],[a,e]].map(([u,v])=>[u+offset[0],v+offset[1]]);
    this.quad(m,[a,y,c],[b,y,c],[b,y,e],[a,y,e],uv,ao);
  }
  shade(x,y,z,w,d,strength=.54) {
    const a=this.ao;this.ao=strength;
    this.floor({...shadowMat,rect:[0,0,1,1]},x,y,z,w,d);
    this.ao=a;
  }
  glow(x,y,z,w,h,power=1,tint=0xffd9a4) {
    this.face({...halo(tint,power),rect:[0,0,1,1]},x,y,z,w,h);
  }
  lathe(m,x,y,z,profile,n=24) {
    for(let j=0;j<profile.length-1;j++) {
      const [y0,r0]=profile[j],[y1,r1]=profile[j+1],dy=y1-y0,dr=r1-r0;
      this.grid(m,n,1,(u,v)=>{
        const a=u*TAU,s=Math.sin(a),c=Math.cos(a),r=r0+v*dr;
        return {p:[x+s*r,y+y0+dy*v,z+c*r],n:norm([s*dy,-dr,c*dy]),u:u*Math.max(r0,r1)*TAU,v:-y0-dy*v};
      });
    }
  }
  rod(m,a,b,r,n=10,caps=true,r2=r) {
    const e=sub(b,a),L=Math.hypot(...e),axis=norm(e);
    if(L<.00001)return;
    const I=norm(cross(axis,Math.abs(axis[1])>.9?[0,0,1]:[0,1,0])),J=cross(axis,I);
    const edge=u=>add(mul(I,Math.cos(TAU*u)),mul(J,Math.sin(TAU*u)));
    this.grid(m,n,1,(u,v)=>{
      const t=edge(u);
      return {p:add(v?b:a,mul(t,v?r2:r)),n:r2===r?t:norm(add(t,mul(axis,(r-r2)/L))),u:u*TAU*r,v:-v*L};
    });
    if(caps)for(const [p,f] of [[a,r],[b,r2]]){
      const g=this.part(m),k=g.p.length/3;
      for(let i=0;i<n;i++)this.vertex(g,m,add(p,mul(edge(i/n),f)),axis,Math.cos(TAU*i/n)*f,Math.sin(TAU*i/n)*f);
      for(let i=1;i<n-1;i++)g.idx.push(k,k+i,k+i+1);
    }
  }
  tube(m,points,r,segments=16,radial=8,closed=false) {
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),closed);
    const {normals,binormals}=curve.computeFrenetFrames(segments,closed),path=curve.getSpacedPoints(segments);
    const L=curve.getLength();
    this.grid(m,radial,segments,(u,v,i,j)=>{
      const t=scratch.copy(normals[j]).multiplyScalar(Math.cos(TAU*u)).addScaledVector(binormals[j],Math.sin(TAU*u)).toArray();
      return {p:add(path[j].toArray(),mul(t,r)),n:t,u:u*r*TAU,v:v*L};
    });
  }
  ellipsoid(m,x,y,z,rx,ry,rz,n=12) {
    this.grid(m,n,Math.ceil(n*.6),(u,v)=>{
      const a=u*TAU,t=v*Math.PI,X=Math.cos(a)*Math.sin(t),Y=Math.cos(t),Z=Math.sin(a)*Math.sin(t);
      return {p:[x+rx*X,y+ry*Y,z+rz*Z],n:norm([X/rx,Y/ry,Z/rz]),u:u*rx*TAU,v:v*ry*Math.PI};
    });
  }
  build(name, parent, repeats=null, cutoff=0) {
    const group=new T.Group();group.name=name;parent.add(group);
    for(const [type,p] of this.parts) {
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p.p,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(p.n,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(p.uv,2));
      geo.setAttribute('pigment',new T.Uint8BufferAttribute(p.c,4,true));
      geo.setAttribute('finish',new T.Uint8BufferAttribute(p.attr,4,true));
      geo.setIndex(p.idx);geo.computeBoundingSphere();
      const material=this.owner.materials[type];
      let mesh;
      if(repeats && repeats.length){
        mesh=new T.InstancedMesh(geo,material,repeats.length);
        repeats.forEach((a,i)=>{
          const [x,y,z,yaw=0]=a;
          mesh.setMatrixAt(i,new T.Matrix4().makeRotationY(yaw).setPosition(x,y,z));
        });
        mesh.computeBoundingSphere();
      } else mesh=new T.Mesh(geo,material);
      mesh.name=name+' / '+type;
      if(type==='glass')mesh.renderOrder=3;
      if(type==='halo')mesh.renderOrder=5;
      if(type==='shade')mesh.renderOrder=1;
      mesh.userData.type=type;
      group.add(mesh);
    }
    if(cutoff)this.owner.lods.push({group,cutoff});
    this.parts.clear();
    return group;
  }
}
