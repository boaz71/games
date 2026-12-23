(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,te=35841,I=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,R=2301,je=2302,Me=2303,Ne=2400,z=2401,Pe=2402,B=3200,Fe=`srgb`,Ie=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=35048,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in qe||(qe[t]=!0,V(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var lt=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dt.copy(this).projectOnVector(e),this.sub(dt)}reflect(e){return this.sub(dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dt=new U,ft=new ut,W=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pt=new W,mt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ht=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gt(){let e={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Xe(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Xe(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:mt,fromXYZ:ht,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var _t=gt();function vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bt,xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bt===void 0&&(bt=Ge(`canvas`)),bt.width=e.width,bt.height=e.height;let t=bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vt(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vt(t[e]/255)*255):t[e]=vt(t[e]);return{data:t,width:e.width,height:e.height}}else return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},St=0,Ct=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:St++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wt(r[t].image)):e.push(wt(r[t]))}else e=wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Tt=0,Et=new U,Dt=class r extends $e{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=rt(),this.name=``,this.source=new Ct(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Et).x}get height(){return this.source.getSize(Et).y}get depth(){return this.source.getSize(Et).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){V(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x);break}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y);break}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=300,Dt.DEFAULT_ANISOTROPY=1;var Ot=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=new Dt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ct(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},At=class extends kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nt=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Pt.setFromMatrixColumn(e,0).length(),i=1/Pt.setFromMatrixColumn(e,1).length(),a=1/Pt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(It,e,Lt)}lookAt(e,t,n){let r=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Rt.crossVectors(n,Bt),Rt.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Rt.crossVectors(n,Bt)),Rt.normalize(),zt.crossVectors(Bt,Rt),r[0]=Rt.x,r[4]=zt.x,r[8]=Bt.x,r[1]=Rt.y,r[5]=zt.y,r[9]=Bt.y,r[2]=Rt.z,r[6]=zt.z,r[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Pt.set(r[0],r[1],r[2]).length(),o=Pt.set(r[4],r[5],r[6]).length(),s=Pt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ft.copy(this);let c=1/a,l=1/o,u=1/s;return Ft.elements[0]*=c,Ft.elements[1]*=c,Ft.elements[2]*=c,Ft.elements[4]*=l,Ft.elements[5]*=l,Ft.elements[6]*=l,Ft.elements[8]*=u,Ft.elements[9]*=u,Ft.elements[10]*=u,t.setFromRotationMatrix(Ft),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pt=new U,Ft=new Nt,It=new U(0,0,0),Lt=new U(1,1,1),Rt=new U,zt=new U,Bt=new U,Vt=new Nt,Ht=new ut,Ut=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ht.setFromEuler(this),this.setFromQuaternion(Ht,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ut.DEFAULT_ORDER=`XYZ`;var Wt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Gt=0,Kt=new U,qt=new ut,Jt=new Nt,Yt=new U,Xt=new U,Zt=new U,Qt=new ut,$t=new U(1,0,0),en=new U(0,1,0),tn=new U(0,0,1),nn={type:`added`},rn={type:`removed`},an={type:`childadded`,child:null},on={type:`childremoved`,child:null},sn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Ut,r=new ut,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new W}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qt.setFromAxisAngle(e,t),this.quaternion.multiply(qt),this}rotateOnWorldAxis(e,t){return qt.setFromAxisAngle(e,t),this.quaternion.premultiply(qt),this}rotateX(e){return this.rotateOnAxis($t,e)}rotateY(e){return this.rotateOnAxis(en,e)}rotateZ(e){return this.rotateOnAxis(tn,e)}translateOnAxis(e,t){return Kt.copy(e).applyQuaternion(this.quaternion),this.position.add(Kt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($t,e)}translateY(e){return this.translateOnAxis(en,e)}translateZ(e){return this.translateOnAxis(tn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yt.copy(e):Yt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jt.lookAt(Xt,Yt,this.up):Jt.lookAt(Yt,Xt,this.up),this.quaternion.setFromRotationMatrix(Jt),r&&(Jt.extractRotation(r.matrixWorld),qt.setFromRotationMatrix(Jt),this.quaternion.premultiply(qt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xt,e,Zt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xt,Qt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};sn.DEFAULT_UP=new U(0,1,0),sn.DEFAULT_MATRIX_AUTO_UPDATE=!0,sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends sn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ln={type:`move`},un=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},pn={h:0,s:0,l:0};function mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mn(i,r,e+1/3),this.g=mn(i,r,e),this.b=mn(i,r,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=dn[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return _t.workingToColorSpace(hn.copy(this),e),Math.round(it(hn.r*255,0,255))*65536+Math.round(it(hn.g*255,0,255))*256+Math.round(it(hn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,i=hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Fe){_t.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(pn);let n=ot(fn.h,pn.h,t),r=ot(fn.s,pn.s,t),i=ot(fn.l,pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new G;G.NAMES=dn;var gn=class extends sn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ut,this.environmentIntensity=1,this.environmentRotation=new Ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new U,vn=new U,yn=new U,bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new Ot,On=new Ot,kn=new Ot,An=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_n.subVectors(r,t),vn.subVectors(n,t),yn.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(vn),s=_n.dot(yn),c=vn.dot(vn),l=vn.dot(yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bn.x),s.addScaledVector(a,bn.y),s.addScaledVector(o,bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Dn.setScalar(0),On.setScalar(0),kn.setScalar(0),Dn.fromBufferAttribute(e,t),On.fromBufferAttribute(e,n),kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dn,i.x),a.addScaledVector(On,i.y),a.addScaledVector(kn,i.z),a}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),vn.subVectors(e,t),_n.cross(vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),_n.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xn.subVectors(r,n),Sn.subVectors(i,n),wn.subVectors(e,n);let s=xn.dot(wn),c=Sn.dot(wn);if(s<=0&&c<=0)return t.copy(n);Tn.subVectors(e,r);let l=xn.dot(Tn),u=Sn.dot(Tn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(xn,a);En.subVectors(e,i);let f=xn.dot(En),p=Sn.dot(En);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Nn):Nn.fromBufferAttribute(r,t),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Pn.copy(e.boundingBox)),Pn.applyMatrix4(e.matrixWorld),this.union(Pn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vn),Hn.subVectors(this.max,Vn),Fn.subVectors(e.a,Vn),In.subVectors(e.b,Vn),Ln.subVectors(e.c,Vn),Rn.subVectors(In,Fn),zn.subVectors(Ln,In),Bn.subVectors(Fn,Ln);let t=[0,-Rn.z,Rn.y,0,-zn.z,zn.y,0,-Bn.z,Bn.y,Rn.z,0,-Rn.x,zn.z,0,-zn.x,Bn.z,0,-Bn.x,-Rn.y,Rn.x,0,-zn.y,zn.x,0,-Bn.y,Bn.x,0];return!Gn(t,Fn,In,Ln,Hn)||(t=[1,0,0,0,1,0,0,0,1],!Gn(t,Fn,In,Ln,Hn))?!1:(Un.crossVectors(Rn,zn),t=[Un.x,Un.y,Un.z],Gn(t,Fn,In,Ln,Hn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,Pn=new jn,Fn=new U,In=new U,Ln=new U,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U;function Gn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Wn.fromArray(e,a);let o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),s=t.dot(Wn),c=n.dot(Wn),l=r.dot(Wn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Kn=new U,qn=new lt,Jn=0,Yn=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXY(t,qn.x,qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=st(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=st(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=st(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=st(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=st(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Xn=class extends Yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zn=class extends Yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qn=class extends Yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$n=new jn,er=new U,tr=new U,nr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?$n.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(er,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(tr)),this.expandByPoint(er.copy(e.center).sub(tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rr=0,ir=new Nt,ar=new sn,or=new U,sr=new jn,cr=new jn,lr=new U,ur=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ue(e)?Zn:Xn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ir.makeRotationFromQuaternion(e),this.applyMatrix4(ir),this}rotateX(e){return ir.makeRotationX(e),this.applyMatrix4(ir),this}rotateY(e){return ir.makeRotationY(e),this.applyMatrix4(ir),this}rotateZ(e){return ir.makeRotationZ(e),this.applyMatrix4(ir),this}translate(e,t,n){return ir.makeTranslation(e,t,n),this.applyMatrix4(ir),this}scale(e,t,n){return ir.makeScale(e,t,n),this.applyMatrix4(ir),this}lookAt(e){return ar.lookAt(e),ar.updateMatrix(),this.applyMatrix4(ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Qn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sr.setFromBufferAttribute(n),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,sr.min),this.boundingBox.expandByPoint(lr),lr.addVectors(this.boundingBox.max,sr.max),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(sr.min),this.boundingBox.expandByPoint(sr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(sr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(lr.addVectors(sr.min,cr.min),sr.expandByPoint(lr),lr.addVectors(sr.max,cr.max),sr.expandByPoint(lr)):(sr.expandByPoint(cr.min),sr.expandByPoint(cr.max))}sr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lr.fromBufferAttribute(a,t),o&&(or.fromBufferAttribute(e,t),lr.add(or)),r=Math.max(r,n.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new lt,f=new lt,p=new lt,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Yn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yn(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=new U,fr=new U,pr=new W,mr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dr.subVectors(n,t).cross(fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(dr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pr.getNormalMatrix(e),r=this.coplanarPoint(dr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hr=0,gr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){V(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new lt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_r=new U,vr=new U,yr=new U,br=new U,xr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vr.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(vr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=br.dot(this.direction),s=-br.dot(yr),c=br.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vr).addScaledVector(yr,d),f}intersectSphere(e,t){if(e.radius<0)return null;_r.subVectors(e.center,this.origin);let n=_r.dot(this.direction),r=_r.dot(_r)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*A,re=k-P*A,ie=ee-N*M,ae=j-P*M,oe=ie*re-ae*ne,L=te*ae-I*ie,se=ne*I-re*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=F*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sr=class extends gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cr=new Nt,wr=new xr,Tr=new nr,Er=new U,Dr=new U,Or=new U,kr=new U,Ar=new U,jr=new U,Mr=new U,Nr=new U,Pr=class extends sn{constructor(e=new ur,t=new Sr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){jr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ar.fromBufferAttribute(s,e),a?jr.addScaledVector(Ar,r):jr.addScaledVector(Ar.sub(t),r))}t.add(jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(i),wr.copy(e.ray).recast(e.near),!(Tr.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Tr,Er)===null||wr.origin.distanceToSquared(Er)>(e.far-e.near)**2))&&(Cr.copy(i).invert(),wr.copy(e.ray).applyMatrix4(Cr),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ir(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ir(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ir(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ir(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Fr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Nr.copy(s),Nr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Nr);return l<n.near||l>n.far?null:{distance:l,point:Nr.clone(),object:e}}function Ir(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Dr),e.getVertexPosition(c,Or),e.getVertexPosition(l,kr);let u=Fr(e,t,n,r,Dr,Or,kr,Mr);if(u){let e=new U;An.getBarycoord(Mr,Dr,Or,kr,e),i&&(u.uv=An.getInterpolatedAttribute(i,s,c,l,e,new lt)),a&&(u.uv1=An.getInterpolatedAttribute(a,s,c,l,e,new lt)),o&&(u.normal=An.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};An.getNormal(Dr,Or,kr,t.normal),u.face=t,u.barycoord=e}return u}var Lr=class extends Dt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rr=class extends Yn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new nr,Br=new lt(.5,.5),Vr=new U,Hr=class{constructor(e=new mr,t=new mr,n=new mr,r=new mr,i=new mr,a=new mr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476+Br.distanceTo(e.center),zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vr.x=r.normal.x>0?e.max.x:e.min.x,Vr.y=r.normal.y>0?e.max.y:e.min.y,Vr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ur=class extends gr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr=new Nt,Gr=new xr,Kr=new nr,qr=new U,Jr=class extends sn{constructor(e=new ur,t=new Ur){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Kr.radius+=i,e.ray.intersectsSphere(Kr)===!1)return;Wr.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(Wr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);qr.fromBufferAttribute(l,n),Yr(qr,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)qr.fromBufferAttribute(l,a),Yr(qr,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Yr(e,t,n,r,i,a,o){let s=Gr.distanceSqToPoint(e);if(s<n){let n=new U;Gr.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends Dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends Dt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends Qr{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ei=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class e extends ur{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Qn(c,3)),this.setAttribute(`normal`,new Qn(l,3)),this.setAttribute(`uv`,new Qn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ni=class e extends ur{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Qn(u,3)),this.setAttribute(`normal`,new Qn(d,3)),this.setAttribute(`uv`,new Qn(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new lt,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class e extends ur{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Qn(i,3)),this.setAttribute(`normal`,new Qn(i.slice(),3)),this.setAttribute(`uv`,new Qn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new lt,s=new lt,c=new lt;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ii=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new lt:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new Nt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(it(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(it(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function ai(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oi=new U,si=new U,ci=new ai,li=new ai,ui=new ai,di=class extends ii{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(si.subVectors(r[0],r[1]).add(r[0]),c=si);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ci.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),li.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ui.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ci.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),li.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ui.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ci.calc(s),li.calc(s),ui.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},fi=class e extends ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pi=class e extends ur{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Qn(p,3)),this.setAttribute(`normal`,new Qn(m,3)),this.setAttribute(`uv`,new Qn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mi=class e extends ur{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Qn(p,3)),this.setAttribute(`normal`,new Qn(m,3)),this.setAttribute(`uv`,new Qn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_i(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(_i(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function gi(e){let t={};for(let n=0;n<e.length;n++){let r=hi(e[n]);for(let e in r)t[e]=r[e]}return t}function _i(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_t.workingColorSpace}var bi={clone:hi,merge:gi},xi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Si=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends gr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xi,this.fragmentShader=Si,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hi(e.uniforms),this.uniformsGroups=vi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new lt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wi=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ti=class extends gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=B,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ei=class extends gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Di(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Oi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ai=class extends ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ne,endingEnd:Ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case Pe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case Pe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ji=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Mi=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class extends ki{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1];i[p]=Pi(Ii(n,t,g,y,r),o,_,b,m)}return i}};function Pi(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Fi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ii(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Pi(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Fi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Li=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Di(t,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Di(e.times,Array),values:Di(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Oi(e.settings)&&(n.settings={inTangents:Di(e.settings.inTangents,Array),outTangents:Di(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ji(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ai(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ni(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case R:t=this.InterpolantFactoryMethodLinear;break;case je:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return R;case this.InterpolantFactoryMethodSmooth:return je;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Oi(this.settings)&&(Ri(this.settings.inTangents,e),Ri(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Oi(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ri(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Li.prototype.ValueTypeName=``,Li.prototype.TimeBufferType=Float32Array,Li.prototype.ValueBufferType=Float32Array,Li.prototype.DefaultInterpolation=R;var zi=class extends Li{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName=`bool`,zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=Ae,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName=`color`;var Vi=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}};Vi.prototype.ValueTypeName=`number`;var Hi=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ut.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ui=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Hi(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName=`quaternion`,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Li{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName=`string`,Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=Ae,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName=`vector`;var Ki=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},qi=class{constructor(e){this.manager=e===void 0?Ki:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ji=new U,Yi=new ut,Xi=new U,Zi=class extends sn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ji,Yi,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ji,Yi,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ji,Yi,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ji,Yi,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new U,$i=new lt,ea=new lt,ta=class extends Zi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,$i,ea),t.subVectors(ea,$i)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},na=class extends Zi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ra=class extends ur{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ia=-90,aa=1,oa=class extends sn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ta(ia,aa,e,t);r.layers=this.layers,this.add(r);let i=new ta(ia,aa,e,t);i.layers=this.layers,this.add(i);let a=new ta(ia,aa,e,t);a.layers=this.layers,this.add(a);let o=new ta(ia,aa,e,t);o.layers=this.layers,this.add(o);let s=new ta(ia,aa,e,t);s.layers=this.layers,this.add(s);let c=new ta(ia,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sa=class extends ta{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ca=`\\[\\]\\.:\\/`,la=RegExp(`[\\[\\]\\.:\\/]`,`g`),ua=`[^\\[\\]\\.:\\/]`,da=`[^`+ca.replace(`\\.`,``)+`]`,fa=`((?:WC+[\\/:])*)`.replace(`WC`,ua),pa=`(WCOD+)?`.replace(`WCOD`,da),ma=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ua),ha=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ua),ga=RegExp(`^`+fa+pa+ma+ha+`$`),_a=[`material`,`materials`,`bones`,`map`],va=class{constructor(e,t,n){let r=n||ya.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ya=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(la,``)}static parseTrackName(e){let t=ga.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_a.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ya.Composite=va,ya.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ya.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ya.prototype.GetterByBindingType=[ya.prototype._getValue_direct,ya.prototype._getValue_array,ya.prototype._getValue_arrayElement,ya.prototype._getValue_toArray],ya.prototype.SetterByBindingTypeAndVersioning=[[ya.prototype._setValue_direct,ya.prototype._setValue_direct_setNeedsUpdate,ya.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_array,ya.prototype._setValue_array_setNeedsUpdate,ya.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_arrayElement,ya.prototype._setValue_arrayElement_setNeedsUpdate,ya.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ya.prototype._setValue_fromArray,ya.prototype._setValue_fromArray_setNeedsUpdate,ya.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ba(e,t,n,r){let i=xa(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case ne:return Math.max(e,16)*Math.max(t,8)/4;case F:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xa(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Sa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ca(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},wa={basic:{uniforms:gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:gi([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:gi([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:gi([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:gi([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:gi([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:gi([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:gi([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:gi([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:gi([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:gi([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};wa.physical={uniforms:gi([wa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Ta={r:0,b:0,g:0},Ea=new Nt,Da=new W;Da.set(-1,0,0,0,1,0,0,0,1);function Oa(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Pr(new ti(1,1,1),new Ci({name:`BackgroundCubeMaterial`,uniforms:hi(wa.backgroundCube.uniforms),vertexShader:wa.backgroundCube.vertexShader,fragmentShader:wa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ea.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Da),l.material.toneMapped=_t.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Pr(new pi(2,2),new Ci({name:`BackgroundMaterial`,uniforms:hi(wa.background.uniforms),vertexShader:wa.background.vertexShader,fragmentShader:wa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_t.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ta,yi(e)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ka(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Aa(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ja(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ma(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Na=4,Pa=6,Fa=20,Ia=256,La=new na,Ra=new G,za=null,Ba=0,Va=0,Ha=!1,Ua=new U,Wa=new U,Ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ua}=i;za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(za,Ba,Va),this._renderer.xr.enabled=Ha,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Ie,depthBuffer:!1},r=qa(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qa(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ka(r)),this._blurMaterial=Xa(r,e,t),this._ggxMaterial=Ya(r,e,t)}return r}_compileMaterial(e){let t=new Pr(new ur,e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,r,i){let a=new ta(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Ra),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pr(new ti,new Sr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Ra),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Ja(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Za());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Ja(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Na?n-d+Na:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Ja(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,La),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Ja(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,La)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Ja(t,3*l*(r>this._lodMax-Na?r-this._lodMax+Na:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,La)}};function Ka(e){let t=[],n=[],r=e,i=e-Na+1+Pa;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Wa.set(1,r,n):e===1?Wa.set(-n,1,-r):e===2?Wa.set(-n,r,1):e===3?Wa.set(-1,r,-n):e===4?Wa.set(-n,-1,r):Wa.set(n,r,-1),Wa.toArray(l,(e*6+t)*3)}}let u=new ur;u.setAttribute(`position`,new Yn(c,3)),u.setAttribute(`outputDirection`,new Yn(l,3)),n.push(new Pr(u,null)),r>Na&&r--}return{lodMeshes:n,sizeLods:t}}function qa(e,t,n){let r=new At(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Ja(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ya(e,t,n){return new Ci({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Ia,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xa(e,t,n){return new Ci({name:`SphericalGaussianBlur`,defines:{SAMPLES:Fa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Za(){return new Ci({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qa(){return new Ci({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $a(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var eo=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ti(5,5,5),i=new Ci({name:`CubemapFromEquirect`,uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Pr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new oa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function to(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new eo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ga(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ga(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function no(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ro(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Zn:Xn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function io(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ao(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function oo(e,t,n){let r=new WeakMap,i=new Ot;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new jt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new lt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function so(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var co={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lo(e,t,n,r,i,a){let o=new At(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ur;l.setAttribute(`position`,new Qn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Qn([0,2,0,0,2,0],2));let u=new wi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Pr(l,u),f=new na(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new At(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new At(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},_t.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=co[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var uo=new Dt,fo=new Qr(1,1),po=new jt,mo=new Mt,ho=new Xr,go=[],_o=[],vo=new Float32Array(16),yo=new Float32Array(9),bo=new Float32Array(4);function xo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=go[i];if(a===void 0&&(a=new Float32Array(i),go[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function So(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Co(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wo(e,t){let n=_o[t];n===void 0&&(n=new Int32Array(t),_o[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function To(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2fv(this.addr,t),Co(n,t)}}function Do(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(So(n,t))return;e.uniform3fv(this.addr,t),Co(n,t)}}function Oo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4fv(this.addr,t),Co(n,t)}}function ko(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;bo.set(r),e.uniformMatrix2fv(this.addr,!1,bo),Co(n,r)}}function Ao(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;yo.set(r),e.uniformMatrix3fv(this.addr,!1,yo),Co(n,r)}}function jo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;vo.set(r),e.uniformMatrix4fv(this.addr,!1,vo),Co(n,r)}}function Mo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function No(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2iv(this.addr,t),Co(n,t)}}function Po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(So(n,t))return;e.uniform3iv(this.addr,t),Co(n,t)}}function Fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4iv(this.addr,t),Co(n,t)}}function Io(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2uiv(this.addr,t),Co(n,t)}}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(So(n,t))return;e.uniform3uiv(this.addr,t),Co(n,t)}}function zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4uiv(this.addr,t),Co(n,t)}}function Bo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(fo.compareFunction=n.isReversedDepthBuffer()?518:515,a=fo):a=uo,n.setTexture2D(t||a,i)}function Vo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mo,i)}function Ho(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ho,i)}function Uo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||po,i)}function Wo(e){switch(e){case 5126:return To;case 35664:return Eo;case 35665:return Do;case 35666:return Oo;case 35674:return ko;case 35675:return Ao;case 35676:return jo;case 5124:case 35670:return Mo;case 35667:case 35671:return No;case 35668:case 35672:return Po;case 35669:case 35673:return Fo;case 5125:return Io;case 36294:return Lo;case 36295:return Ro;case 36296:return zo;case 35678:case 36198:case 36298:case 36306:case 35682:return Bo;case 35679:case 36299:case 36307:return Vo;case 35680:case 36300:case 36308:case 36293:return Ho;case 36289:case 36303:case 36311:case 36292:return Uo}}function Go(e,t){e.uniform1fv(this.addr,t)}function Ko(e,t){let n=xo(t,this.size,2);e.uniform2fv(this.addr,n)}function qo(e,t){let n=xo(t,this.size,3);e.uniform3fv(this.addr,n)}function Jo(e,t){let n=xo(t,this.size,4);e.uniform4fv(this.addr,n)}function Yo(e,t){let n=xo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Xo(e,t){let n=xo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Zo(e,t){let n=xo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qo(e,t){e.uniform1iv(this.addr,t)}function $o(e,t){e.uniform2iv(this.addr,t)}function es(e,t){e.uniform3iv(this.addr,t)}function ts(e,t){e.uniform4iv(this.addr,t)}function ns(e,t){e.uniform1uiv(this.addr,t)}function rs(e,t){e.uniform2uiv(this.addr,t)}function is(e,t){e.uniform3uiv(this.addr,t)}function as(e,t){e.uniform4uiv(this.addr,t)}function os(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fo:uo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ss(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mo,a[e])}function cs(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ho,a[e])}function ls(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||po,a[e])}function us(e){switch(e){case 5126:return Go;case 35664:return Ko;case 35665:return qo;case 35666:return Jo;case 35674:return Yo;case 35675:return Xo;case 35676:return Zo;case 5124:case 35670:return Qo;case 35667:case 35671:return $o;case 35668:case 35672:return es;case 35669:case 35673:return ts;case 5125:return ns;case 36294:return rs;case 36295:return is;case 36296:return as;case 35678:case 36198:case 36298:case 36306:case 35682:return os;case 35679:case 36299:case 36307:return ss;case 35680:case 36300:case 36308:case 36293:return cs;case 36289:case 36303:case 36311:case 36292:return ls}}var ds=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wo(t.type)}},fs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=us(t.type)}},ps=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ms=/(\w+)(\])?(\[|\.)?/g;function hs(e,t){e.seq.push(t),e.map[t.id]=t}function gs(e,t,n){let r=e.name,i=r.length;for(ms.lastIndex=0;;){let a=ms.exec(r),o=ms.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hs(n,l===void 0?new ds(s,e,t):new fs(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new ps(s),hs(n,e)),n=e}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gs(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function vs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ys=37297,bs=0;function xs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ss=new W;function Cs(e){_t._getMatrix(Ss,_t.workingColorSpace,e);let t=`mat3( ${Ss.elements.map(e=>e.toFixed(4))} )`;switch(_t.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ws(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+xs(e.getShaderSource(t),r)}else return i}function Ts(e,t){let n=Cs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Es={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ds(e,t){let n=Es[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Os=new U;function ks(){return _t.getLuminanceCoefficients(Os),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Os.x.toFixed(4)}, ${Os.y.toFixed(4)}, ${Os.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function As(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ns).join(`
`)}function js(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ms(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ns(e){return e!==``}function Ps(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Is=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ls(e){return e.replace(Is,zs)}var Rs=new Map;function zs(e,t){let n=K[t];if(n===void 0){let e=Rs.get(t);if(e!==void 0)n=K[e],V(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Ls(n)}var Bs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vs(e){return e.replace(Bs,Hs)}function Hs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Us(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ws={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Gs(e){return Ws[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ks={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function qs(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Ks[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Js={302:`ENVMAP_MODE_REFRACTION`};function Ys(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Js[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Xs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Zs(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Xs[e.combine]||`ENVMAP_BLENDING_NONE`}function Qs(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function $s(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Gs(n),l=qs(n),u=Ys(n),d=Zs(n),f=Qs(n),p=As(n),m=js(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ns).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ns).join(`
`),_.length>0&&(_+=`
`)):(g=[Us(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ns).join(`
`),_=[Us(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Ds(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Ts(`linearToOutputTexel`,n.outputColorSpace),ks(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ns).join(`
`)),o=Ls(o),o=Ps(o,n),o=Fs(o,n),s=Ls(s),s=Ps(s,n),s=Fs(s,n),o=Vs(o),s=Vs(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=vs(i,i.VERTEX_SHADER,y),S=vs(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ws(i,x,`vertex`),n=ws(i,S,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new _s(i,h),T=Ms(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,ys)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bs++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ec=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}},nc=class{constructor(e){this.id=ec++,this.code=e,this.usedTimes=0}};function rc(e){return e===1030||e===37490||e===36285}function ic(e,t,n,r,i,a){let o=new Wt,s=new tc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=wa[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,ve=le&&!!i.clearcoatRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=me&&!!i.transmissionMap,De=me&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,R=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&rc(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:me,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:R,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:I&&m(i.aoMap.channel),lightMapUv:ne&&m(i.lightMap.channel),bumpMapUv:re&&m(i.bumpMap.channel),normalMapUv:ie&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:L&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(i.sheenRoughnessMap.channel),specularMapUv:Ce&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:Ee&&m(i.transmissionMap.channel),thicknessMapUv:De&&m(i.thicknessMap.channel),alphaMapUv:ke&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||ke),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&_t.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&_t.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=wa[t];n=bi.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new $s(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ac(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function oc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||oc),r.length>1&&r.sort(t||sc),i.length>1&&i.sort(t||sc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function lc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new cc,e.set(t,[i])):n>=r.length?(i=new cc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function uc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function dc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var fc=0;function pc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mc(e){let t=new uc,n=dc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Nt,o=new Nt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(pc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function hc(e){let t=new mc(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function gc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hc(e),t.set(n,[a])):r>=i.length?(a=new hc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var _c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yc=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],bc=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xc=new Nt,Sc=new U,Cc=new U;function wc(e,t,n){let i=new Hr,a=new lt,s=new lt,c=new Ot,l=new Ti,u=new Ei,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:_c,fragmentShader:vc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ur;y.setAttribute(`position`,new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Pr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new At(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Qr(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new eo(a.x),p.map.depthTexture=new $r(a.x,m)):(p.map=new At(a.x,a.y),p.map.depthTexture=new Qr(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sc),Cc.copy(e.position),Cc.add(yc[t]),e.up.copy(bc[t]),e.lookAt(Cc),e.updateMatrixWorld(),n.makeTranslation(-Sc.x,-Sc.y,-Sc.z),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new At(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tc(e,t){function n(){let t=!1,n=new Ot,r=null,i=new Ot(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,te={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ot().fromArray(I),ie=new Ot().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(se(e.BLEND),g=!1);return}if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)}function xe(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function z(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Pe(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Fe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:R,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:B,uniformBlockBinding:Fe,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:z,viewport:Pe,reset:Ie}}function Ec(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new lt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ge(`canvas`)}function T(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function D(e){return e.generateMipmaps}function O(e){l.generateMipmap(e)}function k(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Le:_t.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ee(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),P(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),te(t)}function P(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function F(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function te(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let I=0;function ne(){I=0}function re(){return I}function ie(e){I=e}function ae(){let e=I;return e>=p.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),I+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function L(e,t){let n=f.get(e);if(e.isVideoTexture&&R(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function se(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){_e(n,e,t);return}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){_e(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){ve(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,M));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=oe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&F(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=_t.getPrimaries(_t.workingColorSpace),n=t.colorSpace===``?null:_t.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=je(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ee(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ge(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023)if(s!==null)if(g){if(v)if(t.layerUpdates.size>0){let e=ba(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0);else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}else if(t.isDataArrayTexture)if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v)if(t.layerUpdates.size>0){let n=ba(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_)if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Me(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Me(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=_t.getPrimaries(_t.workingColorSpace),o=t.colorSpace===``?null:_t.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=je(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);pe(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Me(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&O(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,ke(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ee(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ae(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ke(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,ke(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);Ae(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ke(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,ke(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,M)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else L(t.depthTexture,0);let a=i.__webglTexture,o=ke(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer)if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)}function we(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,N);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ae(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=ke(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&O(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&O(i),d.unbindTexture()}e.depthBuffer&&Se(e)}function Te(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let Ee=[],De=[];function Oe(e){if(e.samples>0){if(Ae(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,De.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(Ee.push(a),De.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,De)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function ke(e){return Math.min(p.maxSamples,e.samples)}function Ae(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function R(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_t.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ae,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=ie,this.setTexture2D=L,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=le,this.rebindTextures=Ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Dc(e,t){function n(n,r=``){let i,a=_t.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Oc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kc=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ei(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ci({vertexShader:Oc,fragmentShader:kc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pr(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Ac,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new lt,k=null,A=null,ee=new ta;ee.viewport=new Ot;let j=new ta;j.viewport=new Ot;let M=[ee,j],N=new sa,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Qr(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new At(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let re=new U,ie=new U;function ae(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;oe(N,i);for(let e=0;e<a.length;e++)oe(a[e],i);a.length===2?ae(N,ee,j):N.projectionMatrix.copy(ee.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),L(e,N,i)};function L(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new ta,o.layers.enable(n),o.viewport=new Ot,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ei,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let le=new Sa;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Mc=new Nt,Nc=new W;Nc.set(-1,0,0,0,1,0,0,0,1);function Pc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,yi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Mc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Nc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Fc(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return H(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Ic=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Lc=null;function Rc(){return Lc===null&&(Lc=new Lr(Ic,16,16,k,g),Lc.name=`DFG_LUT`,Lc.minFilter=o,Lc.magFilter=o,Lc.wrapS=t,Lc.wrapT=t,Lc.generateMipmaps=!1,Lc.needsUpdate=!0),Lc}var zc=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new U,k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Fe;let ae=0,oe=0,L=null,se=-1,ce=null,le=new Ot,ue=new Ot,de=null,fe=new G(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Ot(0,0,me,he),be=new Ot(0,0,me,he),xe=!1,Se=new Hr,Ce=!1,we=!1,Te=new Nt,Ee=new U,De=new Ot,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?ge:1}let R=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,z,Pe,B,Ie,Le,Re,ze,Be,Ve,Ue,We,Ge,qe,Ye,Xe,Qe,$e,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),R===null){let t=`webgl2`;if(R=je(t,e),R===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),H(`WebGLRenderer: `+e.message),e}function it(){Me=new no(R),Me.init(),tt=new Dc(R,Me),Ne=new ja(R,Me,e,tt),z=new Tc(R,Me),Ne.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),re=R.createFramebuffer(),ie=R.createFramebuffer(),Pe=new ao(R),B=new ac,Ie=new Ec(R,Me,z,B,Ne,tt,Pe),Le=new to(F),Re=new Ca(R),nt=new ka(R,Re),ze=new ro(R,Re,Pe,nt),Be=new so(R,ze,Re,nt,Pe),Qe=new oo(R,Ne,Ie),qe=new Ma(B),Ve=new ic(F,Le,Me,Ne,nt,qe),Ue=new Pc(F,B),We=new lc,Ge=new gc(Me),Xe=new Oa(F,Le,z,Be,x,s),Ye=new wc(F,Be,Ne),rt=new Fc(R,Pe,Ne,z),$e=new Aa(R,Me,Pe),et=new io(R,Me,Pe),Pe.programs=Ve.programs,F.capabilities=Ne,F.extensions=Me,F.properties=B,F.renderLists=We,F.shadowMap=Ye,F.state=z,F.info=Pe}S!==1009&&(P=new lo(S,t.width,t.height,o,r,i));let at=new jc(F,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){if(at.isPresenting){V(`WebGLRenderer: Can't change size while VR device is presenting.`);return}me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(ge).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(ge).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Xe.dispose(),We.dispose(),Ge.dispose(),B.dispose(),Le.dispose(),Be.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,mt),at.removeEventListener(`sessionend`,ht),gt.stop()};function ot(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),te=!0}function st(){Je(`WebGLRenderer: Context Restored.`),te=!1;let e=Pe.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Pe.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),B.remove(e)}function dt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh)if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=Ge.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),Ce===!0&&qe.setGlobalState(this.clippingPlanes,t),I!==null&&Ye.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i)if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let W=null;function pt(e){W&&W(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new Sa;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){W=e,at.setAnimationLoop(e),e===null?gt.stop():gt.start()},at.addEventListener(`sessionstart`,mt),at.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=P!==null&&(L===null||n)&&P.begin(F,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,L),j=Ge.get(e,N.length),j.init(t),j.state.textureUnits=Ie.getTextureUnits(),N.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Se.setFromProjectionMatrix(Te,He,t.reversedDepth),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),k=We.get(e,M.length),k.init(),M.push(k),at.enabled===!0&&at.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,F.sortObjects)}vt(e,t,0,F.sortObjects),k.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(_e,ve),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Xe.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ce===!0&&qe.beginShadows();let i=j.state.shadowsArray;if(Ye.render(i,e,t),Ce===!0&&qe.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}ke&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),ke&&Xe.render(e),yt(k,e,t)}L!==null&&oe===0&&(Ie.updateMultisampleRenderTarget(L),Ie.updateRenderTargetMipmap(L)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),nt.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(j=N[N.length-1],Ie.setTextureUnits(j.state.textureUnits),Ce===!0&&qe.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Se)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Be.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Se))){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&qe.setGlobalState(F.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new At(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),pe=F.getClearAlpha(),pe<1&&F.setClearColor(16777215,.5),F.clear(),ke&&Xe.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&qe.setGlobalState(F.clippingPlanes,r),xt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Ct(e,t,n){t.isScene!==!0&&(t=Oe);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Ve.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Tt(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_s.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?F.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_t.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=j.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;qe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ct(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(z.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==se&&(se=r.id,C=!0),v.needsLights){let e=Et(j.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(R,`projectionMatrix`,e.projectionMatrix),T.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(R,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&T.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(R,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&T.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&T.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&T.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){T.setOptional(R,i,`bindMatrix`),T.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(R,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(T.setOptional(R,i,`batchingTexture`),T.setValue(R,`batchingTexture`,i._matricesTexture,Ie),T.setOptional(R,i,`batchingIdTexture`),T.setValue(R,`batchingIdTexture`,i._indirectTexture,Ie),T.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(R,`batchingColorTexture`,i._colorsTexture,Ie));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Qe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Rc()),C){if(T.setValue(R,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&kt(E,w),a&&r.fog===!0&&Ue.refreshFogUniforms(E,a),Ue.refreshMaterialUniforms(E,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}_s.upload(R,wt(v),E,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_s.upload(R,wt(v),E,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(R,`center`,i.center),T.setValue(R,`modelViewMatrix`,i.modelViewMatrix),T.setValue(R,`normalMatrix`,i.normalMatrix),T.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,x),rt.bind(n,x)}}return x}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}else if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=ne),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Mt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ze(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,re),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},Bc={schema:`abyss.world/1`,name:`Horizon Reach`,seed:7319,bounds:{minX:-270,maxX:390,minZ:-230,maxZ:490,cell:2},limit:{x:55,z:120,r:335},station:{x:0,z:0,floor:-20,bed:-25.6},sun:{dir:[.34,.86,-.38]}},Vc={station:{name:`Horizon Station`,at:[[0,4,46]],water:{clear:.98,tint:[.034,.185,.285]},light:1,color:`#9fe3e6`},reef:{name:`Sunlit Reef`,at:[[22,-98,78],[92,-60,52]],water:{clear:1.08,tint:[.04,.225,.325]},light:1.12,color:`#ffb48a`},kelp:{name:`Kelp Forest`,at:[[-122,-22,82],[-150,60,40]],water:{clear:.66,tint:[.075,.195,.135]},light:.95,color:`#a9d67c`},blue:{name:`Open Blue`,at:[[262,-40,118]],water:{clear:1.4,tint:[.014,.145,.33]},light:1,color:`#6fb4ff`},canyon:{name:`Forgotten Canyon`,at:[[20,112,42],[38,170,46],[-20,158,34]],water:{clear:.82,tint:[.034,.165,.225]},light:.95,color:`#d9b98a`},twilight:{name:`Twilight Zone`,at:[[86,262,78],[160,210,70]],water:{clear:.85,tint:[.012,.085,.2]},light:1.35,color:`#a58bff`},abyss:{name:`Abyssal Edge`,at:[[70,390,92]],water:{clear:.8,tint:[.009,.04,.085]},light:1.7,color:`#ff7a59`}},Hc=Object.keys(Vc),Uc=[[6,62,9,-31],[16,92,10,-46],[22,122,13,-57],[40,152,12,-66],[52,186,15,-78],[72,226,26,-98]],Wc=[[21,126,7,-56],[2,138,6.5,-54],[-18,150,7,-53],[-36,164,9,-51]],Gc={station:`Raked sand, seagrass and the hum of the pumps. Everything that swims here has learned to ignore us, or to use our lights.`,reef:`Spurs of living rock with sand running between them. The light comes down in pieces.`,kelp:`Thirty metres of plant, holding on at the bottom and reaching the sky at the top. Sound goes soft in here.`,blue:`The shelf ends and there is only colour. Turn off the lights and wait: things come to you.`,canyon:`A river cut this before the sea came. The walls still step down in the terraces it left.`,twilight:`The last daylight ends about here. Everything below makes its own, or does without.`,abyss:`Black water, warm in places. The chimneys were growing before anyone had a word for sea.`},Kc=[{id:`gatearch`,name:`The Reading Arch`,at:[-6,-16,-56],r:11,text:`An arch of old coral rock, framed exactly by the lounge windows. Somebody chose where to build the station by looking through this.`},{id:`eastarch`,name:`The Needle's Eye`,at:[64,-10,-84],r:9,text:`A smaller arch on the eastern reef. The current always runs through it the same way, so fish queue on one side.`},{id:`stack`,name:`The Leaning Stack`,at:[-148,-18,-4],r:11,text:`A tower of rock in the kelp, leaning north. The plants grow in a ring round it but never on it.`},{id:`longline`,name:`The Long Line`,at:[216,-17,-40],r:14,text:`A plankton line the Meridian crew moored over seventy metres of nothing. Its nets are gardens now. In open water anything that stays in one place becomes a town.`},{id:`gate`,name:`The Canyon Gate`,at:[8,-30,71],r:13,text:`Harder rock that the river could not cut, so it went under. This is the only easy way down.`},{id:`highbridge`,name:`The Long Bridge`,at:[33,-58,143],r:14,text:`Fifteen metres of stone in one span, with nothing under it but dark.`},{id:`nave`,name:`The Nave`,at:[-8,-47,146],r:12,text:`Seven ribs of stone over a side gorge. At noon the light falls between them in bars, and moves along the floor like a slow clock.`},{id:`pillars`,name:`The Drowned Pillars`,at:[100,-92,262],r:26,text:`Pinnacles thirty metres high, standing on a plain. Lanternlings use them as a town uses streets.`},{id:`edge`,name:`The Edge`,at:[70,-128,338],r:26,text:`The floor drops sixty metres here. The instruments go quiet, then hear something further down.`},{id:`choir`,name:`The Choir`,at:[70,-163,389],r:20,text:`Six chimneys, each a different height, each breathing. The water passing through them makes the note the hydrophones have been hearing for nineteen years. It was never a signal. It was only singing.`}],qc=[{id:`buoy`,kind:`buoy`,at:[-20,-40],name:`Marker buoy M-1`,text:`Meridian Expedition, year one. Ilse Maren: "First marker down. Tomas says we should name them. I said numbers do not get homesick."`},{id:`quadrat`,kind:`frame`,at:[31,-76],name:`Survey frame`,text:`A metre-square frame, half grown over. The slate beside it has one tally, repeated: 41 species inside one square metre. Under it: "count again, does not seem possible". Under that: 43.`},{id:`camera`,kind:`camera`,at:[84,-66],name:`Time-lapse camera`,text:`Its last roll covers eleven months. Every frame is the same coral head. In the last forty, one turtle is asleep on it.`},{id:`cage`,kind:`crate`,at:[-104,-46],name:`Sample crate`,text:`Labelled KELP HOLDFASTS, DO NOT OPEN. Somebody opened it. Inside, a new holdfast has taken root and is holding the crate down.`},{id:`hammock`,kind:`lander`,at:[-138,38],name:`Drift lander`,text:`Tomas Adeyi, on the recorder: "Lander two is stuck in the forest. Left it. It is measuring exactly what it was built to measure, only longer."`},{id:`lamp`,kind:`lamppost`,at:[14,84],name:`Descent lamp`,text:`One of a line of lamps leading down the canyon. The others are dark. The battery in this one should have failed fourteen years ago; crabs have been keeping its panel clean.`},{id:`wreck`,kind:`wreck`,at:[46,142],name:`The Tern`,text:`Their first submersible. A slide opened her side long after: the hatch was already up, the seat folded, a note under the visor. "Ballast stuck, swam home, water beautiful. Bring a spanner. I. M."`},{id:`phone`,kind:`phone`,at:[-24,154],name:`Hydrophone array`,text:`Pointing down the canyon, not up. The log lists the tone at 41 hertz every night, and in the margin: "like someone humming in the next room".`},{id:`bell`,kind:`lander`,at:[118,250],name:`Deep lander`,text:`It carries a small lamp that blinks in a pattern. The lanternlings here blink in the same one. It is not clear who taught whom.`},{id:`chair`,kind:`chair`,at:[66,340],name:`A folding chair`,text:`Bolted to the rock, facing over the Edge. The plate reads: "For whoever comes next. You do not have to find anything. I. M. and T. A."`},{id:`last`,kind:`phone`,at:[77,377],name:`The last hydrophone`,text:`"We thought it was a machine, then an animal, then us. It is hot water and hollow stone. We stayed another month anyway, to listen."`}],Jc={"log:mess":{name:`Note on the mess table`,text:`"Welcome to Horizon. Coffee is in the second tin. The Petrel pulls a little to the left. The pool is colder than it looks. If the whale passes while you are working, stop working."`},"log:pump":{name:`Pump tag`,text:`Serviced by T. Adeyi. Under "faults found": none. Under "remarks": "number two hums a semitone below number one. I have decided this is a feature".`},"log:locker":{name:`Locker 6`,text:`A dry suit, folded with care, and a shell with a hole worn through it. On the label: MAREN. On the back of the label: "yours now, if it fits".`}},Yc={scatter:{name:`The flash`,text:`A school broke open all at once and closed again behind the danger. No one gave the order.`},loop:{name:`Somersaults`,text:`A manta feeding in loops, belly to the light and over again, through the same mouthful of sea.`},hunt:{name:`The stalk`,text:`A hunter picked one animal out of hundreds and began, without hurry, to follow it.`},strike:{name:`The strike`,text:`All the patience ended in about a second.`},catch:{name:`The catch`,text:`One less. The school was already closing the gap.`},escape:{name:`The miss`,text:`The hunter missed, and simply went back to swimming. Most hunts end like this one.`},breath:{name:`One breath`,text:`It rose to the surface, took one breath, and came back down to us.`},birth:{name:`A new one`,text:`Smaller than all the others, and already keeping up.`},passing:{name:`The passing`,text:`The whales came by the station, the small one tucked in beside the great one. Nothing else happened for four minutes.`},song:{name:`Longsong`,text:`You feel it in the hull before you hear it.`}},J=(e,t=0,n=1)=>e<t?t:e>n?n:e,Xc=(e,t,n)=>e+(t-e)*n,Y=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},Zc=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function Qc(e,t=0,n=0,r=0){let i=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,2147423154)^Math.imul(r|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,2246822519),(i^i>>>13)>>>0}var $c=(e,t,n,r)=>Qc(e,t,n,r)/4294967296,el=class{constructor(e){this.s=e>>>0}next(){let e=this.s=this.s+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[Math.floor(this.next()*e.length)]}sign(){return this.next()<.5?-1:1}},tl=e=>e*e*e*(e*(e*6-15)+10);function nl(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=tl(e-r),o=tl(t-i),s=$c(r,i,n),c=$c(r+1,i,n),l=$c(r,i+1,n),u=$c(r+1,i+1,n);return(s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o)*2-1}function rl(e,t,n,r=0){let i=Math.floor(t),a=tl(t-i);return Xc(nl(e,n,r+i*131),nl(e,n,r+(i+1)*131),a)}function il(e,t,n=0,r=4){let i=0,a=.5;for(let o=0;o<r;o++){i+=a*nl(e,t,n+o*17);let r=e*1.62+t*1.18;t=t*1.62-e*1.18,e=r,a*=.5}return i}var al=(e,t,n,r=4)=>{let i=0,a=.5;for(let o=0;o<r;o++){let r=1-Math.abs(nl(e,t,n+o*19));i+=a*r*r,e*=2.03,t*=2.03,a*=.5}return i};function ol(e,t,n,r){let i=1e9;for(let a=0;a<n.length-1;a++){let o=n[a],s=n[a+1],c=s[0]-o[0],l=s[1]-o[1],u=J(((e-o[0])*c+(t-o[1])*l)/(c*c+l*l)),d=Math.hypot(e-o[0]-c*u,t-o[1]-l*u);d<i&&(i=d,r.w=Xc(o[2],s[2],u),r.y=Xc(o[3],s[3],u),r.t=(a+u)/(n.length-1))}return i}var sl=class{constructor(e=Bc){this.world=e;let t=e.bounds;this.nx=Math.round((t.maxX-t.minX)/t.cell)+1,this.nz=Math.round((t.maxZ-t.minZ)/t.cell)+1,this.h=new Float32Array(this.nx*this.nz);for(let e=0,n=0;e<this.nz;e++)for(let r=0;r<this.nx;r++)this.h[n++]=this.shape(t.minX+r*t.cell,t.minZ+e*t.cell);for(let e=0;e<4;e++){let e=this.h,n=e.slice(),r=this.nx;for(let i=1;i<this.nz-1;i++)for(let a=1;a<r-1;a++){let o=i*r+a,s=(n[o-1]+n[o+1]+n[o-r]+n[o+r])*.17+(n[o-r-1]+n[o-r+1]+n[o+r-1]+n[o+r+1])*.08,c=Math.hypot(n[o+1]-n[o-1],n[o+r]-n[o-r])/(4*t.cell/2);e[o]=Xc(n[o],s,Y(.9,1.9,c)*.8)}}this.solids=[],this.cell=12,this.hash=new Map,this.g=[0,0,0]}shape(e,t){let n=this.world.seed,r={},i=-27+il(e*.012,t*.012,n)*9+il(e*.05,t*.05,n+5,3)*1.6,a=Y(55,330,t+nl(e*.02,3,n)*22);i-=a*88+Y(300,365,t+nl(e*.03,9,n)*18)*62;let o=Y(150,235,e-t*.12+il(t*.02,1,n+2)*40);i-=o*62;let s=Math.max(1-Math.hypot((e-22)/84,(t+98)/58),.92-Math.hypot((e-92)/52,(t+58)/44));if(s>0){let r=Y(0,.42,s),a=Math.sin(e*.19+il(e*.03,t*.03,n+8)*5)*.5+.5;i=Xc(i,-9.5+il(e*.06,t*.06,n+3)*4-(1-a)*4.2*(1-Y(.3,.75,s)),r*.94)}let c=1-Math.hypot(e+122,(t+10)*.8)/95;c>0&&(i=Xc(i,-27+al(e*.03,t*.03,n+11,3)*7-3,Y(0,.4,c)*.85));for(let a of[Uc,Wc]){let o=ol(e,t,a,r)+il(e*.07,t*.07,n+21,3)*5,s=11+4*nl(e*.04,t*.04,n+4);if(o<r.w+s){let c=J((o-r.w)/s);c=c*.55+.45*(Math.floor(c*4)+Y(.25,.75,c*4%1))/4;let l=a===Wc?Math.max(i,-34):i;i=Math.min(l,Xc(r.y+il(e*.09,t*.09,n+31,3)*2.4,l+1,c))}}let l=Math.hypot(e-70,t-392);l<80&&(i+=Math.max(0,al(e*.045,t*.045,n+41,3)-.35)*26*(1-l/80));let u=Math.hypot(e,(t-2)*.9);return i=Xc(this.world.station.bed+il(e*.05,t*.05,n+9,2)*.9,i,Y(30,52,u)),i}height(e,t){let n=this.world.bounds,r=J((e-n.minX)/n.cell,0,this.nx-1.001),i=J((t-n.minZ)/n.cell,0,this.nz-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=o*this.nx+a,u=this.h;return s+c<=1?u[l]+(u[l+1]-u[l])*s+(u[l+this.nx]-u[l])*c:u[l+this.nx+1]+(u[l+this.nx]-u[l+this.nx+1])*(1-s)+(u[l+1]-u[l+this.nx+1])*(1-c)}normal(e,t,n=[0,1,0],r=1.5){let i=this.height(e-r,t)-this.height(e+r,t),a=this.height(e,t-r)-this.height(e,t+r),o=Math.hypot(i,2*r,a);return n[0]=i/o,n[1]=2*r/o,n[2]=a/o,n}add(e){let t={...e},n,r,i,a;if(t.kind===`ball`){t.sx??=1,t.sy??=1,t.sz??=1;let e=t.r*Math.max(t.sx,t.sz);n=t.x-e,r=t.x+e,i=t.z-e,a=t.z+e}else if(t.kind===`bar`){let e=Math.max(t.ra,t.rb);n=Math.min(t.a[0],t.b[0])-e,r=Math.max(t.a[0],t.b[0])+e,i=Math.min(t.a[2],t.b[2])-e,a=Math.max(t.a[2],t.b[2])+e}else{t.yaw??=0,t.c=Math.cos(t.yaw),t.s=Math.sin(t.yaw);let e=Math.hypot(t.hx,t.hz);n=t.x-e,r=t.x+e,i=t.z-e,a=t.z+e}let o=this.cell;this.solids.push(t);for(let e=Math.floor((n-8)/o);e<=Math.floor((r+8)/o);e++)for(let n=Math.floor((i-8)/o);n<=Math.floor((a+8)/o);n++){let r=e*4096+n,i=this.hash.get(r);i?i.push(t):this.hash.set(r,[t])}return t}dist(e,t,n){let r=(t-this.height(e,n))*.8,i=this.hash.get(Math.floor(e/this.cell)*4096+Math.floor(n/this.cell));if(i)for(let a=0;a<i.length;a++){let o=i[a],s;if(o.kind===`ball`){let r=(e-o.x)/o.sx,i=(t-o.y)/o.sy,a=(n-o.z)/o.sz;s=(Math.sqrt(r*r+i*i+a*a)-o.r)*Math.min(o.sx,o.sy,o.sz)}else if(o.kind===`bar`){let r=o.b[0]-o.a[0],i=o.b[1]-o.a[1],a=o.b[2]-o.a[2],c=e-o.a[0],l=t-o.a[1],u=n-o.a[2],d=J((c*r+l*i+u*a)/(r*r+i*i+a*a||1));s=Math.hypot(c-r*d,l-i*d,u-a*d)-(o.ra+(o.rb-o.ra)*d)}else{let r=e-o.x,i=n-o.z,a=Math.abs(r*o.c-i*o.s)-o.hx,c=Math.abs(r*o.s+i*o.c)-o.hz,l=Math.abs(t-o.y)-o.hy;s=Math.hypot(Math.max(a,0),Math.max(l,0),Math.max(c,0))+Math.min(Math.max(a,l,c),0)}s<r&&(r=s)}return r}away(e,t,n,r=this.g,i=.35){let a=this.dist(e+i,t,n)-this.dist(e-i,t,n),o=this.dist(e,t+i,n)-this.dist(e,t-i,n),s=this.dist(e,t,n+i)-this.dist(e,t,n-i),c=Math.hypot(a,o,s);return c<1e-6?(r[0]=0,r[1]=1,r[2]=0):(r[0]=a/c,r[1]=o/c,r[2]=s/c),r}clear(e,t,n,r,i,a,o=.2){let s=Math.hypot(r-e,i-t,a-n);for(let c=0;c<s;){let l=c/s,u=this.dist(e+(r-e)*l,t+(i-t)*l,n+(a-n)*l);if(u<o)return!1;c+=Math.min(Math.max(u*.8,.3),6)}return!0}biome(e,t,n=new Float32Array(Hc.length)){let r=0;for(let i=0;i<Hc.length;i++){let a=0;for(let[n,r,o]of Vc[Hc[i]].at){let i=Math.hypot(e-n,t-r)/o;a=Math.max(a,Math.exp(-i*i*1.6))}a*=a,n[i]=a,r+=a}for(let e=0;e<n.length;e++)n[e]=r>1e-12?n[e]/r:+(e===3);return n}biomeAt(e,t){let n=this.biome(e,t,this._w??=new Float32Array(Hc.length)),r=0;for(let e=1;e<n.length;e++)n[e]>n[r]&&(r=e);return Hc[r]}current(e,t,n,r,i=[0,0,0]){let a=Math.sin(r/210),o=.028;if(i[0]=.1+a*.16+Math.sin(n*o+r*.021)*.14,i[1]=Math.sin(e*.05+n*.043+r*.05)*.03,i[2]=.06*a+Math.cos(e*o-r*.017)*.14,t>-26){let a=Math.exp(t/9)*.42,o=Math.sin(r*.86+e*.045+n*.02)*(.65+.35*Math.sin(r*.071+e*.004));i[0]+=o*a,i[2]+=o*a*.35}let s=this.world.limit,c=e-s.x,l=n-s.z,u=Math.hypot(c,l);if(u>s.r-30){let e=Y(s.r-30,s.r+25,u)*5;i[0]-=c/u*e,i[2]-=l/u*e}return i}},cl=[[62,-92,17,4.6,1],[70,-80,11,3.4,1],[27,-99,17,4.6,1],[98,-62,15,4.2,1],[38,-88,10,3.2,.7],[15,-86,11,3.2,.7],[48,-104,13,3.6,.8],[3,-100,12,3.4,.6],[80,-70,10,3,.8],[-14,-80,9,2.8,.5],[-24,-104,11,3.2,.5],[30,-72,8,2.6,.5],[84,-100,10,3,.5],[10,-118,12,3.4,.5],[52,-124,11,3.2,.4],[112,-50,9,2.8,.7],[90,-44,9,2.8,.6],[-2,-68,7,2.4,.6],[51,-79,8,2.4,.9],[57,-70,6,2,.7],[40,-76,5,1.8,.8],[22,-78,6,2,.7],[73,-94,7,2.2,.8],[36,-103,6,2.2,.7],[86,-86,6,2,.7]];function ll(e,t){let n=0;for(let[r,i,a,o]of cl){let s=Math.hypot(e-r,t-i);s<a&&(n=Math.max(n,1-Math.max(0,s-a*.42)/(o+2.5)))}return n}function ul(e,t){let n=new el(e.world.seed^48853),r=[0,0,0];for(let[i,a,o,s,c]of cl){e.normal(i,a,r);let l=Math.atan2(r[2],r[0]);Math.hypot(r[0],r[2])<.05&&(l=nl(i*.1,a*.1,3)*6);let u=n.range(-.05,.05);for(let d=-o/2;d<o/2;d+=n.range(.9,1.5)){let f=1-Math.abs(d)/(o/2),p=s*(.35+.65*Math.sqrt(f)),m=1+Math.round(p/1.7);for(let o=0;o<m;o++){if(n.next()>.45+.6*f)continue;let h=(m>1?o/(m-1)*2-1:0)*p*.8+n.range(-.6,.6),g=l+u*d,_=i+Math.cos(g)*d-Math.sin(g)*h,v=a+Math.sin(g)*d+Math.cos(g)*h,y=f*(1-Math.abs(h)/s*.6),b=n.range(.75,1.25)*(.75+.95*y);if(Math.hypot(_,v)<36||qc.some(e=>Math.hypot(_-e.at[0],v-e.at[1])<b+2.6))continue;e.normal(_,v,r);let x=e.height(_,v)-Math.hypot(r[0],r[2])*b*.75,S=n.range(.42,.72),C={kind:`ball`,x:_,y:x+b*S*n.range(-.15,.35)+y*n.range(0,.55),z:v,r:b,sx:n.range(.85,1.3),sy:S,sz:n.range(.85,1.3)};e.add(C),t.push({...C,look:{seed:n.int(1e6),reef:1,bed:c}})}}}}function dl(e){let t=e.world.seed,n=new el(t^20907),r=[],i=(t,n={})=>{e.add(t),r.push({...t,look:n})},a=(t,n)=>e.height(t,n),o=(e,t,r,o,s=.35)=>i({kind:`ball`,x:e,y:a(e,t)+r*(.62-s),z:t,r,sx:n.range(.8,1.25),sy:n.range(.6,.95),sz:n.range(.8,1.25)},{seed:n.int(1e6),...o}),s=(e,r,i,o,s,l,u={})=>{let d=Math.cos(i),f=Math.sin(i),p=[],m=Math.min(a(e-d*o,r-f*o),a(e+d*o,r+f*o))-2;for(let i=0;i<=9;i++){let a=i/9*Math.PI,c=Math.cos(a)*o*(1+.12*nl(i,4,t));p.push([e-d*c+n.range(-.5,.5),m+Math.sin(a)**.8*(s+2)+n.range(-.4,.4),r-f*c+n.range(-.5,.5)])}c(p,e=>l*(1.25-.55*Math.sin(Math.PI*e/9))*n.range(.9,1.12),u)},c=(t,i,a={})=>{let o=t.map((e,t)=>i(t)),s=n.int(1e6);for(let n=0;n<t.length-1;n++)e.add({kind:`bar`,a:t[n],b:t[n+1],ra:o[n],rb:o[n+1]});r.push({kind:`chain`,pts:t,rs:o,look:{seed:s,...a}})};for(let e=0;e<46;e++){let e=n.range(0,6.28),t=Math.sqrt(n.next()),r=22+Math.cos(e)*t*74,i=-98+Math.sin(e)*t*50;Math.hypot(r,i)<34||o(r,i,n.range(1.2,3.8),{reef:1})}for(let e=0;e<18;e++)o(n.range(58,126),n.range(-88,-30),n.range(1.2,3.4),{reef:1});s(-6,-56,.25,8.5,9,2.1,{reef:1}),s(64,-84,.6,6,6,1.7,{reef:1});for(let[e,t,n]of[[-17,-31,2.2],[-20,-28,1.3],[19,-33,2.8],[23,-30,1.4],[-31,12,2.4],[30,-9,1.9],[27,30,2.6],[-24,33,1.9]])o(e,t,n,{reef:.8});for(let e=0;e<40;e++){let e=n.range(0,6.28),t=Math.sqrt(n.next())*84;o(-122+Math.cos(e)*t,-14+Math.sin(e)*t,n.range(1,3.6),{moss:1},.45)}for(let[e,t,n,r]of[[-96,-58,15,3],[-146,-4,18,-4],[-120,44,13,3]]){let i=a(e,t);c([[e,i-2,t],[e+r*.3,i+n*.4,t+1],[e+r*.8,i+n*.75,t-.6],[e+r,i+n,t]],e=>[4.6,3.3,2.7,1.5][e],{moss:1})}s(8,71,.12,13,13,3.1),s(33,143,.75,14,15,2.7);for(let e=0;e<44;e++){let e=n.next()*(Uc.length-1.01),t=e|0,r=e-t,i=Uc[t],a=Uc[t+1],s=Xc(i[0],a[0],r)+n.range(-9,9),c=Xc(i[1],a[1],r)+n.range(-9,9);Math.hypot(s-27,c-128)>9&&o(s,c,n.range(.7,2.6),{},.5)}for(let e=0;e<7;e++){let t=.46+e*.36+n.range(-.11,.11),r=t|0,i=t-r,a=Wc[r],o=Wc[r+1],s=Xc(a[0],o[0],i),l=Xc(a[1],o[1],i),u=o[0]-a[0],d=o[1]-a[1],f=Math.hypot(u,d),p=-d/f,m=u/f,h=-38-n.range(0,3.4),g=[];for(let e=0;e<=6;e++){let t=e/6*2-1;g.push([s+p*14*t+n.range(-1,1),h-t*t*5+n.range(-.5,.5),l+m*14*t+n.range(-1,1)])}let _=n.range(1.5,3.3);c(g,()=>_*n.range(.8,1.25))}for(let[e,t,n]of[[74,250,26],[100,272,34],[128,236,28],[168,216,30],[60,286,22],[146,262,24]]){let r=a(e,t);c([[e,r-3,t],[e+1.5,r+n*.35,t+1],[e+.5,r+n*.7,t-1],[e+2,r+n,t]],e=>[7.5,5,3.4,1.2][e],{dark:1})}for(let[e,t,n]of[[62,384,11],[68,390,15],[75,384,9],[80,396,12],[58,400,8],[90,380,7]]){let r=a(e,t);c([[e,r-1.5,t],[e+.4,r+n*.45,t],[e-.3,r+n*.8,t+.3],[e,r+n,t]],e=>[2.6,1.5,1.15,.8][e],{vent:1})}for(let e=0;e<40;e++)o(n.range(10,175),n.range(225,440),n.range(1,4),{dark:1});let l=[Uc,Wc],u=(e,t,n)=>l.some((r,i)=>r.some((a,o)=>{let s=r[o+1];if(!s)return!1;let c=s[0]-a[0],l=s[1]-a[1],u=J(((e-a[0])*c+(t-a[1])*l)/(c*c+l*l));return Math.hypot(e-a[0]-c*u,t-a[1]-l*u)<n+(i?2.6:3.6)})),d=(e,t,n)=>!u(e,t,Math.max(0,n-3.5))&&qc.every(r=>Math.hypot(e-r.at[0],t-r.at[1])>n)&&Math.hypot(e-8,t-71)>10;for(let e of[Uc,Wc])for(let t=0;t<e.length-1;t++){let r=e[t],s=e[t+1],c=s[0]-r[0],l=s[1]-r[1],u=Math.hypot(c,l),f=-l/u,p=c/u,m=e===Wc;for(let e=n.range(0,3);e<u;e+=n.range(3.4,6.2))for(let t of[-1,1]){let s=r[0]+c*e/u,h=r[1]+l*e/u,g=a(s,h),_=2;for(;_<34&&a(s+f*t*_,h+p*t*_)<g+3.5;)_+=.5;if(_>32||_<4)continue;let v=(e,n=0)=>[s+f*t*(_+e)+c/u*n,h+p*t*(_+e)+l/u*n],y=()=>({seed:n.int(1e6)}),[b,x]=v(n.range(1.4,3)),S=n.range(2.2,m?3.4:4.6);d(b,x,S+3.5)&&i({kind:`ball`,x:b,y:a(b,x)+S*n.range(-.45,.15),z:x,r:S,sx:n.range(.7,1.05),sy:n.range(1.1,1.9),sz:n.range(.7,1.05)},y()),n.next()<.6&&([b,x]=v(n.range(4.5,9),n.range(-2,2)),S=n.range(2.8,5),d(b,x,S+4)&&i({kind:`ball`,x:b,y:a(b,x)+n.range(-.4,1.2),z:x,r:S,sx:n.range(.8,1.2),sy:n.range(.32,.6),sz:n.range(.8,1.2)},y()));for(let e=0;e<4;e++)[b,x]=v(n.range(-2.4,.4),n.range(-2.5,2.5)),d(b,x,3)&&o(b,x,.35+n.next()**2*1.1,{},.3)}}ul(e,r);for(let[e,t,r,i,a,s]of[[-6,-56,.25,8.5,2.1,{reef:1}],[64,-84,.6,6,1.7,{reef:1}],[8,71,.12,13,3.1,{}],[33,143,.75,14,2.7,{}]])for(let c of[-1,1])for(let l=0;l<5;l++){let u=l*1.26+n.range(-.3,.3),f=l?a*n.range(.7,1.3):0,p=e+Math.cos(r)*i*c+Math.cos(u)*f,m=t+Math.sin(r)*i*c+Math.sin(u)*f;(d(p,m,3)||s.reef||Math.hypot(p-8,m-71)>9)&&o(p,m,a*(l?n.range(.4,.8):1.35),s,.42)}return r}var fl=[[62,384,11],[68,390,15],[75,384,9],[80,396,12],[58,400,8],[90,380,7]],pl={spark:{name:`Ember Anthias`,kind:`Schooling reef fish`,cover:1,len:.2,n:640,cap:780,home:[`reef`],depth:[-5,-17],cruise:.55,burst:3.2,turn:5,school:1,gap:.4,eats:`plankton`,hunger:.05,food:.22,life:260,breed:.03,shy:1,body:`fish`,note:`Hangs over the coral heads in glowing clouds and drops into the branches the moment a shadow passes.`},glint:{name:`Silver Glint`,kind:`Schooling fish`,len:.27,n:520,cap:640,home:[`station`,`reef`],depth:[-9,-21],cruise:.8,burst:3.8,turn:5.5,school:1,gap:.55,eats:`plankton`,hunger:.05,food:.22,life:260,breed:.03,shy:1,body:`fish`,note:`Mirrors on the move. The station lights draw plankton, and the plankton draws them past the windows.`},banner:{name:`Banner Angelfish`,kind:`Reef fish, in pairs`,cover:1,len:.42,n:60,cap:76,home:[`reef`,`station`],depth:[-6,-21],cruise:.4,burst:2.4,turn:3.4,school:.25,gap:.8,eats:`algae`,hunger:.035,food:.2,life:700,breed:.016,shy:.8,body:`fish`,note:`Usually two together. They inspect sponges as if they were shop windows.`},clown:{name:`Lantern Clownfish`,kind:`Lives in an anemone`,len:.16,n:54,cap:66,home:[`reef`],depth:[-5,-20],cruise:.3,burst:1.8,turn:6,tied:1.1,school:0,gap:.2,eats:`plankton`,hunger:.03,food:.25,life:800,breed:.012,shy:.6,body:`fish`,note:`Never more than a dash from its own anemone, and brave exactly that far.`},snapper:{name:`Copper Snapper`,kind:`Schooling hunter of the kelp`,len:.55,n:140,cap:170,home:[`kelp`,`station`],depth:[-10,-25],cruise:.7,burst:4.2,turn:3,school:.8,gap:.75,eats:`plankton`,hunger:.035,food:.2,life:700,breed:.018,shy:.9,body:`fish`,note:`Moves between the stems as one slow, coppery crowd; splits round a hunter and closes again behind it.`},jack:{name:`Tidewheel Jack`,kind:`Schooling fish of open water`,len:.82,n:190,cap:236,post:[216,-17,-40,20],home:[`blue`,`blue`,`reef`],depth:[-9,-36],cruise:1.05,burst:5,turn:2.6,open:1,school:1,gap:1.15,eats:`plankton`,hunger:.035,food:.2,life:800,breed:.016,shy:.7,body:`fish`,note:`A hundred bright flanks turning as one wheel. Nobody is steering; everybody is following.`},grouper:{name:`Stone Grouper`,kind:`Ambush hunter`,len:1.05,n:7,cap:7,home:[`reef`,`canyon`,`kelp`],depth:[-9,-52],cruise:.35,burst:4.4,turn:1.8,ambush:1,gap:6,eats:[`spark`,`glint`,`clown`,`snapper`],hunger:.012,food:.45,body:`fish`,note:`Lies against the rock, the colour of the rock. Then the rock opens its mouth.`},shark:{name:`Greyfin Reef Shark`,kind:`Patrolling hunter`,len:1.9,n:5,cap:5,home:[`reef`,`canyon`,`blue`],depth:[-9,-48],cruise:1.25,burst:6.4,turn:.85,gap:9,eats:[`snapper`,`jack`,`glint`,`spark`,`banner`],hunger:.026,food:.34,body:`shark`,note:`Never stops. Most of its passes are only passes, and every school knows the difference.`},turtle:{name:`Green-backed Turtle`,kind:`Grazer, breathes air`,len:1.15,n:6,cap:6,home:[`reef`,`station`,`kelp`],depth:[-3,-24],cruise:.6,burst:1.7,turn:.8,air:.14,gap:4,eats:`algae`,hunger:.018,food:.14,body:`turtle`,note:`Grazes the seagrass, dozes under ledges, and every so often rises to the light for one breath.`},manta:{name:`Veil Manta`,kind:`Filter feeder`,len:2.2,n:4,cap:4,home:[`station`,`reef`,`blue`],depth:[-6,-20],cruise:1.3,burst:3,turn:.55,loops:1,gap:7,eats:`plankton`,hunger:.018,food:.13,body:`manta`,note:`Where the plankton is thick it somersaults, again and again, mouth open.`},moray:{name:`Ribbon Moray`,kind:`Night hunter`,len:1.35,n:8,cap:8,home:[`reef`,`canyon`],depth:[-7,-56],cruise:.4,burst:2.6,turn:2.4,den:1,night:1,gap:2,eats:[`spark`,`glint`,`clown`,`crab`],hunger:.011,food:.45,body:`eel`,note:`By day a face in a hole, breathing. By night the whole ribbon comes out.`},jelly:{name:`Moon Bell`,kind:`Drifting jellyfish`,len:.5,n:96,cap:120,home:[`kelp`,`blue`,`station`],depth:[-5,-34],cruise:.12,burst:.2,turn:.4,drift:1,gap:1.4,eats:`plankton`,hunger:.02,food:.1,life:500,breed:.012,body:`jelly`,note:`Ninety-five parts water. Goes where the current goes, and pulses only to stay up.`},crab:{name:`Vermilion Crab`,kind:`Scavenger`,len:.26,n:34,cap:46,home:[`reef`,`station`,`kelp`,`canyon`],depth:[-6,-60],cruise:.16,burst:.9,turn:4,crawl:1,gap:.6,eats:`algae`,hunger:.02,food:.12,life:900,breed:.012,shy:.7,body:`crab`,note:`Walks sideways into every decision.`},lantern:{name:`Lanternling`,kind:`Glowing schooling fish`,len:.24,n:280,cap:330,home:[`twilight`],depth:[-62,-104],cruise:.6,burst:2.8,turn:4.5,school:1,gap:.55,eats:`plankton`,hunger:.035,food:.2,life:400,breed:.02,shy:.8,glow:1,body:`fish`,note:`Each carries a row of small blue lights. Together they look like a town seen from the air.`},comb:{name:`Aurora Comb`,kind:`Comb jelly`,len:.3,n:44,cap:56,home:[`twilight`,`abyss`,`canyon`],depth:[-48,-165],cruise:.14,burst:.2,turn:.4,drift:1,gap:2,eats:`plankton`,hunger:.015,food:.1,life:600,breed:.01,glow:1,body:`comb`,note:`Eight rows of beating hairs split what little light there is into every colour.`},whale:{name:`Longsong Whale`,kind:`The great traveller`,len:13,n:2,cap:2,home:[`blue`],depth:[-9,-42],cruise:1.7,burst:3,turn:.16,air:.22,travel:1,gap:14,eats:`plankton`,hunger:.006,food:.06,body:`whale`,note:`You hear it an hour before you see it. The smaller one is never far from its side.`}},ml=Object.keys(pl),hl={fish:{f0:.9,f1:.75,cap:9,drag:1.3,lo:.78,hi:1.08,pulse:0,quick:8},shark:{f0:.22,f1:1,cap:4,drag:.22,lo:.93,hi:1.07,pulse:.35,twice:1,quick:1.8},eel:{f0:.4,f1:1.3,cap:4,drag:1,lo:.9,hi:1.08,pulse:0,quick:5},turtle:{f0:.2,f1:.34,cap:4,drag:.42,lo:.72,hi:1.12,pulse:.85,quick:2.6},manta:{f0:.09,f1:.33,cap:4,drag:.2,lo:.84,hi:1.05,pulse:.45,quick:1.3},whale:{f0:.05,f1:.62,cap:3,drag:.055,lo:.9,hi:1.05,pulse:.6,twice:1,quick:.5}},gl={rate:.52,close:.3,push:1.15,drag:1.1,sink:.075},_l=[[210,-22,-70],[130,-17,-8],[62,-14,-34],[6,-13,-44],[-44,-15,-24],[-52,-17,34],[4,-20,58],[70,-26,88],[150,-30,60],[228,-30,10],[262,-28,-60]],vl=.1,yl=3200,bl=3,xl=2.5,Sl=16384,Cl=20,wl=[`cruise`,`forage`,`rest`,`flee`,`stalk`,`chase`,`surface`,`loop`,`hide`],X=Object.fromEntries(wl.map((e,t)=>[e,t])),Tl=[`x`,`y`,`z`,`vx`,`vy`,`vz`,`px`,`py`,`pz`,`tx`,`ty`,`tz`,`energy`,`size`,`age`,`span`,`fear`,`air`,`wait`,`hx`,`hy`,`hz`,`stuck`],El=[`ph`,`ef`,`gl`],Dl=[`sp`,`alive`,`act`,`school`,`prey`,`rng`,`uid`,`mate`],Ol=class{constructor(e,{seed:t=1,anemones:n=[],dens:r=[],shelters:i=[],start:a=9.5}={}){this.shelters=new Map;for(let e of i){let t=Math.floor(e[0]/6)*5e3+Math.floor(e[2]/6);this.shelters.has(t)||this.shelters.set(t,[]),this.shelters.get(t).push(e)}this.field=e,this.seed=t,this.t=0,this.tick=0,this.start=a,this.acc=0,this.uid=1;for(let e of Tl)this[e]=new Float32Array(yl);for(let e of El)this[e]=new Float32Array(yl);this.pph=new Float32Array(yl);for(let e of Dl)this[e]=new Int32Array(yl);this.top=0,this.count=Object.fromEntries(ml.map(e=>[e,0])),this.stats={births:0,arrivals:0,eaten:0,starved:0,old:0,hunts:0,kills:0,escapes:0,freed:0},this.events=[],this.log=[],this.visitors=[],this.head=new Int32Array(Sl).fill(-1),this.next=new Int32Array(yl),this.anemones=n,this.dens=r;let o=e.world.bounds;this.fx=Math.ceil((o.maxX-o.minX)/Cl),this.fz=Math.ceil((o.maxZ-o.minZ)/Cl),this.foodCap={plankton:new Float32Array(this.fx*this.fz),algae:new Float32Array(this.fx*this.fz)};let s=new Float32Array(7);for(let t=0;t<this.fz;t++)for(let n=0;n<this.fx;n++){e.biome(o.minX+(n+.5)*Cl,o.minZ+(t+.5)*Cl,s);let r=t*this.fx+n;this.foodCap.plankton[r]=.55+s[0]*.55+s[1]*.45+s[2]*.35+s[3]*.25,this.foodCap.algae[r]=.05+s[0]*.8+s[1]*1+s[2]*1+s[4]*.3}this.food={plankton:this.foodCap.plankton.slice(),algae:this.foodCap.algae.slice()},this.nearest=new Int32Array(8),this._c=[0,0,0],this._g=[0,0,0],this.master=new el(Qc(t,99)),ml.forEach((e,n)=>{let r=pl[e],i=new el(Qc(t,n,7)),a=r.n,o=0;for(;a>0;){let e=r.school>=.8?Math.min(a,26+i.int(34)):r.school?2:1,s=this.place(r,i,o++),c=Qc(t,n,o)&2147483647;for(let t=0;t<e&&a>0;t++,a--)this.spawn(n,s[0]+i.range(-1,1)*e*.03,s[1]+i.range(-1,1)*e*.02,s[2]+i.range(-1,1)*e*.03,i,c,i.range(.75,1))}});let c=this.of(`whale`);c.length===2&&(this.size[c[1]]=.46,this.mate[c[1]]=c[0]+1,this.x[c[1]]=this.px[c[1]]=this.x[c[0]]+6,this.z[c[1]]=this.pz[c[1]]=this.z[c[0]]+4,this.y[c[1]]=this.py[c[1]]=this.y[c[0]]-2)}get hour(){return this.start+this.t/60}get clock(){return this.hour%24}get day(){return Math.floor(this.hour/24)+1}get light(){let e=this.clock;return Y(5,7.5,e)*(1-Y(18,20.5,e))}rand(e){let t=this.rng[e]=this.rng[e]+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(e,t,n){return t+(n-t)*this.rand(e)}place(e,t,n=0){let r=typeof t==`number`?()=>this.rand(t):()=>t.next(),i=[0,0,0];if(e.post&&r()<.6){let t=r()*6.2832,n=3+r()*e.post[3];return i[0]=e.post[0]+Math.cos(t)*n,i[1]=e.post[1]+(r()-.5)*12,i[2]=e.post[2]+Math.sin(t)*n,i}for(let t=0;t<40;t++){let n=Vc[e.home[t<30?Math.min(e.home.length-1,Math.floor(r()**1.25*e.home.length)):0]].at,a=n[Math.floor(r()*n.length)],o=r()*6.2832,s=Math.sqrt(r())*a[2]*.85,c=a[0]+Math.cos(o)*s,l=a[1]+Math.sin(o)*s,u=this.field.height(c,l),d=Math.max(e.depth[1],u+(e.crawl||e.den||e.ambush?.15:.8+e.len)),f=Math.min(e.depth[0],e.school&&!e.open?u+9:0);if(e.crawl){if(u>e.depth[0]||u<e.depth[1]||Math.hypot(c,l-6)<28)continue;return i[0]=c,i[1]=u,i[2]=l,i}if(f<d)continue;let p=e.ambush?d+.3:d+(f-d)*r();if(i[0]=c,i[1]=p,i[2]=l,this.field.dist(c,p,l)>.35+e.len*.45)return i}let a=Vc[e.home[0]].at[0];return i[0]=a[0],i[2]=a[1],i[1]=e.crawl?this.field.height(a[0],a[1]):Math.max(e.depth[1],Math.min(e.depth[0],this.field.height(a[0],a[1])+6+e.len)),i}spawn(e,t,n,r,i,a,o){let s=0;for(;s<this.top&&this.alive[s];)s++;if(s>=yl)return-1;s===this.top&&this.top++;let c=pl[ml[e]],l=i.range(0,6.2832);if(this.sp[s]=e,this.alive[s]=1,this.uid[s]=this.uid0=this.uid0?this.uid0+1:1,this.rng[s]=Qc(this.seed,e,this.uid[s],3)|0,c.tied&&this.anemones.length){let e=this.anemones[Math.floor(i.next()*this.anemones.length)];t=e[0],n=e[1]+.5,r=e[2],this.hx[s]=t,this.hy[s]=n,this.hz[s]=r}else if(c.den&&this.dens.length){let e=this.dens[this.uid[s]*7%this.dens.length];t=e[0],n=e[1],r=e[2],this.hx[s]=t,this.hy[s]=n,this.hz[s]=r}else this.hx[s]=t,this.hy[s]=n,this.hz[s]=r;return n=c.crawl?this.field.height(t,r):J(n,this.field.height(t,r)+.2,-.8),this.x[s]=this.px[s]=t,this.y[s]=this.py[s]=n,this.z[s]=this.pz[s]=r,this.vx[s]=Math.cos(l)*c.cruise*.6,this.vy[s]=0,this.vz[s]=Math.sin(l)*c.cruise*.6,this.tx[s]=t,this.ty[s]=n,this.tz[s]=r,this.wait[s]=0,this.act[s]=X.cruise,this.school[s]=a,this.prey[s]=-1,this.mate[s]=0,this.energy[s]=i.range(.55,.95),this.size[s]=o,this.age[s]=c.life?i.range(0,c.life*.6)*+(o>.6):100,this.span[s]=c.life?c.life*i.range(.8,1.25):1e9,this.fear[s]=0,this.air[s]=i.range(.3,1),this.stuck[s]=0,this.begin(s),this.count[ml[e]]++,s}begin(e){this.ph[e]=this.pph[e]=this.own(e)*37+this.uid[e]*.7549%1,this.ef[e]=.6,this.gl[e]=+(this.uid[e]%3==0)}own(e){return this.uid[e]*.61803%1}beat(e,t){return this.pph[e]=this.ph[e],this.ph[e]+=t*vl,this.ph[e]>1e3&&(this.ph[e]-=1e3,this.pph[e]-=1e3),this.ph[e]%1}of(e){let t=ml.indexOf(e),n=[];for(let e=0;e<this.top;e++)this.alive[e]&&this.sp[e]===t&&n.push(e);return n}note(e,t,n){let r={t:this.t,type:e,id:this.uid[t],i:t,species:ml[this.sp[t]],x:this.x[t],y:this.y[t],z:this.z[t],...n};this.events.push(r),this.log.push(r),this.log.length>240&&this.log.shift()}die(e,t,n){this.alive[e]=0,this.count[ml[this.sp[e]]]--,this.stats[t]++,this.note(t===`eaten`?`eaten`:`death`,e,{why:t,by:n})}advance(e){this.acc+=e;let t=0;for(;this.acc>=vl-1e-9;)this.acc-=vl,this.step(),t++;return t}step(){this.tick++,this.t+=vl;let e=this.top;this.head.fill(-1);for(let t=0;t<e;t++)if(this.alive[t]){let e=this.key(Math.floor(this.x[t]/xl),Math.floor(this.y[t]/xl),Math.floor(this.z[t]/xl));this.next[t]=this.head[e],this.head[e]=t}let t=this.hunters??=[];t.length=0;for(let n=0;n<e;n++)this.alive[n]&&Array.isArray(pl[ml[this.sp[n]]].eats)&&t.push(n);for(let t=0;t<e;t++){if(!this.alive[t])continue;let e=pl[ml[this.sp[t]]];(this.tick+t)%bl===0&&this.think(t,e,vl*bl),this.move(t,e)}this.tick%10==0&&this.live(vl*10)}key(e,t,n){return(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))&Sl-1}cellOf(e,t){let n=this.field.world.bounds;return J(Math.floor((t-n.minZ)/Cl),0,this.fz-1)*this.fx+J(Math.floor((e-n.minX)/Cl),0,this.fx-1)}live(e){let t=e/60,n=this.light;for(let e of[`plankton`,`algae`]){let r=this.food[e],i=this.foodCap[e],a=(e===`plankton`?.3:.12)*t*(.5+.5*n);for(let e=0;e<r.length;e++)r[e]+=(i[e]-r[e])*a}for(let e=0;e<this.top;e++){if(!this.alive[e])continue;let n=ml[this.sp[e]],r=pl[n],i=this.act[e];if(this.age[e]+=t,this.size[e]=Math.min(this.mate[e]?.46:1,this.size[e]+t*.012),this.energy[e]-=r.hunger*t*(i===X.rest||i===X.hide?.5:i===X.chase||i===X.flee?3:1),typeof r.eats==`string`&&(i===X.forage||i===X.loop||r.drift||r.travel)){let n=this.food[r.eats],i=this.cellOf(this.x[e],this.z[e]),a=Math.min(r.food*t*J(n[i]/.4),1-this.energy[e]);a>0&&(this.energy[e]+=a,n[i]=Math.max(0,n[i]-a*.007*Math.min(4,1+r.len)))}if(r.air&&(this.air[e]-=r.air*t),this.energy[e]<=0){this.die(e,`starved`);continue}if(this.age[e]>this.span[e]){this.die(e,`old`);continue}if(r.breed&&this.energy[e]>.62&&this.size[e]>.9&&this.count[n]<r.cap&&this.rand(e)<r.breed*t*4*(1-this.count[n]/r.cap)){let t=new el(Qc(this.rng[e],this.tick)),n=this.spawn(this.sp[e],this.x[e],this.y[e],this.z[e],t,this.school[e],.4);n>=0&&(this.age[n]=0,this.energy[e]-=.22,r.tied&&(this.hx[n]=this.hx[e],this.hy[n]=this.hy[e],this.hz[n]=this.hz[e]),this.stats.births++,this.note(`birth`,n,{parent:this.uid[e]}))}}let r=Math.floor(this.hour/3);if(r!==this.h3){this.h3=r;for(let e=0;e<ml.length;e++){let t=ml[e],n=pl[t];if(this.count[t]<Math.ceil(n.n*(n.breed?.3:.75))){let t=this.place(n,this.master),r=this.spawn(e,t[0],t[1],t[2],this.master,Qc(this.seed,e,1)&2147483647,.8);r>=0&&(this.stats.arrivals++,this.note(`arrival`,r))}}}}think(e,t,n){let r=this.x[e],i=this.y[e],a=this.z[e],o=Array.isArray(t.eats),s=this.light,c=t.len*this.size[e],l=this.act[e];if(this.wait[e]-=n,this.fear[e]=Math.max(0,this.fear[e]-n*.55),t.shy){let n=0,o=0,s=0,c=0;for(let t of this.hunters){if(!this.danger(t,e))continue;let l=r-this.x[t],u=i-this.y[t],d=a-this.z[t],f=Math.sqrt(l*l+u*u+d*d),p=1-f/(this.act[t]===X.chase?9:this.act[t]===X.stalk?4.6:this.act[t]===X.hide||this.act[t]===X.rest?1:3.4);p>n&&(n=p,o=l/f,s=u/f,c=d/f)}for(let e of this.visitors){let t=r-e.x,l=i-e.y,u=a-e.z,d=Math.hypot(t,l,u)||1,f=1-d/(e.r+.7+e.speed*.9);f>n&&(n=f,o=t/d,s=l/d,c=u/d)}if(n>0){if(this.fear[e]<.15&&(t.school&&this.rand(e)<.35&&(this.school[e]=(this.school[e]^23505)&2147483647),n>.35&&this.rand(e)<.08&&this.note(`scatter`,e)),this.fear[e]=Math.min(1,this.fear[e]+.35+n),this.tx[e]=r+o*5+this.range(e,-1.5,1.5),this.ty[e]=i+s*5*.6-(t.tied?1:.4),this.tz[e]=a+c*5+this.range(e,-1.5,1.5),t.tied)this.tx[e]=this.hx[e],this.ty[e]=this.hy[e]-.35,this.tz[e]=this.hz[e];else if(t.cover){let t=this.cover(e,r+o*2,a+c*2);t&&Math.hypot(t[0]-r,t[1]-i,t[2]-a)<7&&(this.tx[e]=t[0]+o*.3,this.ty[e]=t[1]+.35,this.tz[e]=t[2]+c*.3)}this.act[e]=X.flee,this.wait[e]=1.2;return}if(l===X.flee&&this.fear[e]<.12&&(this.act[e]=l=X.cruise,this.wait[e]=0),l===X.flee)return}if(!t.shy&&!t.travel&&!t.drift&&!t.crawl&&!t.den&&l!==X.chase&&l!==X.surface)for(let t of this.visitors){let n=r-t.x,o=i-t.y,s=a-t.z,u=Math.hypot(n,o,s)||1;if(u>t.r+.8+c*.7+Math.max(0,t.speed-.8)*1.6)continue;let d=this.uid[e]&1?1:-1,f=7+c*2;this.tx[e]=r+n/u*f+s/u*d*4,this.tz[e]=a+s/u*f-n/u*d*4,this.ty[e]=Math.max(i+o/u*2,this.field.height(r,a)+.6+c*.4),this.act[e]=l=X.cruise,this.wait[e]=Math.max(this.wait[e],5),this.fear[e]=Math.min(1,.3+t.speed*.2);return}if(t.air)if(l===X.surface)if(i>-.9-c*.12)this.air[e]=1,this.act[e]=l=X.cruise,this.wait[e]=0,this.note(`breath`,e);else{this.ty[e]=.5;let t=Math.hypot(this.vx[e],this.vz[e])||1,n=Math.max(2,-i*1.1);this.tx[e]=r+this.vx[e]/t*n,this.tz[e]=a+this.vz[e]/t*n,this.act[e]=l;return}else if(this.air[e]<.15&&!this.mate[e]){this.act[e]=X.surface;return}else this.mate[e]&&(this.air[e]=1);if(o){let n=this.prey[e];if(l===X.chase||l===X.stalk)if(n<0||!this.alive[n]||this.wait[e]<0)n>=0&&l===X.chase&&this.alive[n]&&(this.stats.escapes++,this.note(`escape`,e,{prey:ml[this.sp[n]]})),this.prey[e]=-1,this.act[e]=l=X.cruise,this.wait[e]=this.range(e,6,14),this.newGoal(e,t);else{let o=Math.hypot(this.x[n]-r,this.y[n]-i,this.z[n]-a),s=Math.min(.6,o/t.burst);this.tx[e]=this.x[n]+this.vx[n]*s,this.ty[e]=this.y[n]+this.vy[n]*s,this.tz[e]=this.z[n]+this.vz[n]*s,l===X.stalk&&o<(t.ambush||t.den?3.2:6)&&(l=X.chase,this.wait[e]=t.ambush||t.den?2.2:4.5,this.note(`strike`,e,{prey:ml[this.sp[n]]})),this.act[e]=l;return}else if(this.energy[e]<.55&&this.wait[e]<3&&(!t.night||s<.4)){let n=t.ambush?9:t.den?7:26,o=Math.floor(this.rand(e)*this.top),s=-1,c=n;for(let e=0;e<this.top;e+=3){let n=(o+e)%this.top;if(!this.alive[n]||!t.eats.includes(ml[this.sp[n]]))continue;let l=Math.hypot(this.x[n]-r,this.y[n]-i,this.z[n]-a);l<c&&(c=l,s=n)}if(s>=0&&this.field.clear(r,i,a,this.x[s],this.y[s],this.z[s],.05)){this.prey[e]=s,this.act[e]=X.stalk,this.wait[e]=t.ambush||t.den?9:22,this.stats.hunts++,t.ambush||this.note(`hunt`,e,{prey:ml[this.sp[s]]});return}}}if(t.den){let t=Math.hypot(this.hx[e]-r,this.hy[e]-i,this.hz[e]-a);if(s>.4||this.energy[e]>.8){this.tx[e]=this.hx[e],this.ty[e]=this.hy[e],this.tz[e]=this.hz[e],this.act[e]=t<.5?X.hide:X.cruise;return}else if(l===X.hide||this.wait[e]<0){let t=this.range(e,0,6.28),n=this.range(e,1,6),r=this.hx[e]+Math.cos(t)*n,i=this.hz[e]+Math.sin(t)*n;this.tx[e]=r,this.tz[e]=i,this.ty[e]=this.field.height(r,i)+.35,this.wait[e]=this.range(e,6,12),this.act[e]=X.cruise}return}let u=this.wait[e]<0,d=Math.hypot(this.tx[e]-r,this.ty[e]-i,this.tz[e]-a)<1.2+c*1.2;if(t.travel){this.travel(e,t,d);return}if(t.tied){if(u||d){let n=t.tied*(s>.3?1:.35);this.tx[e]=this.hx[e]+this.range(e,-n,n),this.ty[e]=this.hy[e]+this.range(e,-.25,.6)*n,this.tz[e]=this.hz[e]+this.range(e,-n,n),this.wait[e]=this.range(e,.8,3),this.act[e]=this.energy[e]<.95?X.forage:X.cruise}return}if(t.drift){if(u){this.wait[e]=this.range(e,14,40);let n=s>.5?.35:.8,i=this.field.height(r,a)+1.5,o=Math.max(t.depth[1],i),c=Math.max(o+1,t.depth[0]);this.ty[e]=o+(c-o)*J(n+this.range(e,-.35,.35)),Math.hypot(this.hx[e]-r,this.hz[e]-a)>60||this.rand(e)<.3?(this.tx[e]=this.hx[e],this.tz[e]=this.hz[e]):(this.tx[e]=r+this.range(e,-8,8),this.tz[e]=a+this.range(e,-8,8))}return}if(t.loops&&l===X.loop){if(u)this.act[e]=X.cruise,this.newGoal(e,t);else{let t=Math.hypot(this.vx[e],this.vy[e],this.vz[e])||1,n=this.hx[e],o=this.hz[e],s=(this.vx[e]*n+this.vz[e]*o)/t,c=this.vy[e]/t;this.tx[e]=r+n*-c*6+this.vx[e],this.tz[e]=a+o*-c*6+this.vz[e],this.ty[e]=i+s*6+this.vy[e]}return}if(u||d&&!t.school||d&&t.school&&this.rand(e)<.2){let n=this.energy[e],l=s<.3?.55:.06;if(t.loops&&n<.97&&s>.2&&i<-7&&i>this.field.height(r,a)+8&&this.rand(e)<.4){let t=Math.hypot(this.vx[e],this.vz[e])||1;this.hx[e]=this.vx[e]/t,this.hz[e]=this.vz[e]/t,this.act[e]=X.loop,this.wait[e]=this.range(e,16,34),this.note(`loop`,e);return}if(!t.travel&&!t.loops&&!o&&this.rand(e)<l&&n>.35){this.act[e]=X.rest,this.wait[e]=this.range(e,12,40);let n=this.field.height(r,a);if(this.tx[e]=r,this.tz[e]=a,this.ty[e]=Math.max(n+.25+c*.3,t.len>1?n+.35:i-2),t.cover){let t=this.cover(e,r,a);t&&(this.tx[e]=t[0],this.ty[e]=t[1]+.3,this.tz[e]=t[2])}}else this.act[e]=!o&&n<.93?X.forage:X.cruise,this.newGoal(e,t),this.wait[e]=t.ambush?this.range(e,25,80):this.range(e,9,26)}t.ambush&&d&&(this.act[e]=X.hide)}cover(e,t,n){let r=this.shelters.get(Math.floor(t/6)*5e3+Math.floor(n/6));return r?r[this.uid[e]%r.length]:null}danger(e,t){return pl[ml[this.sp[e]]].eats.includes(ml[this.sp[t]])}newGoal(e,t){if(t.school){let n=Math.floor((this.t+this.school[e]%97*.4)/38),r=this._r??=new el(1);r.s=Qc(this.seed,this.school[e],n);let i=this.place(t,r);this.tx[e]=i[0],this.ty[e]=i[1],this.tz[e]=i[2];let a=Math.hypot(i[0]-this.x[e],i[2]-this.z[e]);if(a>30){let t=30/a;this.tx[e]=this.x[e]+(i[0]-this.x[e])*t,this.tz[e]=this.z[e]+(i[2]-this.z[e])*t,this.ty[e]=Math.max(this.y[e]+(i[1]-this.y[e])*t,this.field.height(this.tx[e],this.tz[e])+1.2)}return}let n=this.place(t,e);if(t.crawl){this.tx[e]=this.hx[e]+this.range(e,-7,7),this.tz[e]=this.hz[e]+this.range(e,-7,7),this.ty[e]=0;return}this.tx[e]=n[0],this.ty[e]=n[1],this.tz[e]=n[2];let r=this.field.height(n[0],n[2]);typeof t.eats==`string`&&t.eats===`algae`&&this.act[e]===X.forage&&t.len>.5&&(this.ty[e]=r+.45),t.loops&&this.rand(e)<.3&&r>t.depth[1]-6&&(this.ty[e]=Math.max(r+1.9,t.depth[1]))}travel(e,t,n){if(this.mate[e]){let t=this.mate[e]-1,n=Math.hypot(this.vx[t],this.vz[t])||1,r=this.vx[t]/n,i=this.vz[t]/n;this.tx[e]=this.x[t]+r*9-i*5.5,this.tz[e]=this.z[t]+i*9+r*5.5,this.ty[e]=Math.min(this.y[t]+1.5,-2.2),this.act[e]=X.cruise;return}let r=_l,i=this.prey[e];if(i<0){i=0;let t=1e9;r.forEach((n,r)=>{let a=Math.hypot(n[0]-this.x[e],n[2]-this.z[e]);a<t&&(t=a,i=r)})}Math.hypot(r[i][0]-this.x[e],r[i][2]-this.z[e])<17&&(i=(i+1)%r.length,i===3&&this.note(`passing`,e),this.rand(e)<.5&&this.note(`song`,e)),this.prey[e]=i,this.tx[e]=r[i][0],this.ty[e]=r[i][1],this.tz[e]=r[i][2],this.act[e]=X.cruise;let a=this.visitors[0];if(this.wait[e]>0||!a)return;let o=a.x-this.x[e],s=a.z-this.z[e],c=Math.hypot(o,s),l=Math.hypot(this.vx[e],this.vz[e])||1,u=(o*this.vx[e]+s*this.vz[e])/l;if(c<62&&u>4&&a.speed<2.6&&a.y<-4){let n=o*this.vz[e]-s*this.vx[e]>0?-1:1,r=s/c*n,i=-o/c*n,u=9+a.r;this.tx[e]=a.x+r*u+this.vx[e]/l*6,this.tz[e]=a.z+i*u+this.vz[e]/l*6,this.ty[e]=J(a.y+1.5,t.depth[1],-5)}else c<24&&u<0&&(this.wait[e]=150,this.note(`regard`,e))}move(e,t){let n=this.field,r=this.x[e],i=this.y[e],a=this.z[e],o=this.act[e],s=t.len*this.size[e],c=this._g,l=this._c;this.px[e]=r,this.py[e]=i,this.pz[e]=a;let u=this.tx[e]-r,d=this.ty[e]-i,f=this.tz[e]-a,p=Math.hypot(u,d,f)||1e-6,m=o===X.flee?t.burst*(.45+.55*this.fear[e]):o===X.chase?t.burst:o===X.stalk?t.cruise*1.35:o===X.rest||o===X.hide?t.cruise*.25:o===X.loop?t.cruise*1.25:o===X.forage?t.cruise*.85:t.cruise;if(o!==X.chase&&o!==X.surface&&o!==X.loop&&!t.travel&&(m*=Math.min(1,p/(.6+s))),(t.body===`shark`||t.body===`manta`||t.travel)&&(m=Math.max(m,t.cruise*.7)),t.crawl){m=Math.sin(this.t*.7+e*1.7)>-.2||o===X.flee?m:0;let t=Math.hypot(u,f)||1,s=r+u/t*m*vl,c=a+f/t*m*vl;this.vx[e]=u/t*m,this.vz[e]=f/t*m,this.vy[e]=0;let l=n.height(s,c);n.dist(s,l+.35,c)>.2&&Math.abs(l-i)<.3?(this.x[e]=s,this.z[e]=c,this.y[e]=l):(this.tx[e]=this.hx[e],this.tz[e]=this.hz[e],this.rand(e)<.05&&(this.hx[e]=r,this.hz[e]=a));return}if(t.drift){n.current(r,i,a,this.t,l);let o=this.axis(e,t),u=gl,f=0;if(t.body===`jelly`){let t=this.beat(e,this.gl[e]?0:u.rate*(1.25-.4*this.size[e])*(.85+.3*this.own(e))*J(1+d*.2,.5,1.45));this.gl[e]>0?this.gl[e]=Math.max(0,this.gl[e]-vl):t>.94&&this.rand(e)<.05&&(this.gl[e]=this.range(e,1.5,6)),this.ef[e]+=((this.gl[e]>0?.15:1)-this.ef[e])*.2,t<u.close&&(f=Math.sin(t/u.close*Math.PI)*u.push*(.55+.45*s*2)*.62)}else this.beat(e,.2),f=.075*J(.75+d*.2,.1,1.6);let p=1-Math.exp(-u.drag*vl);this.vx[e]+=(l[0]*.8-this.vx[e])*p+o[0]*f*vl,this.vz[e]+=(l[2]*.8-this.vz[e])*p+o[2]*f*vl,this.vy[e]+=(l[1]*.8-u.sink-this.vy[e])*p+o[1]*f*vl;let m=r+this.vx[e]*vl,h=Math.min(i+this.vy[e]*vl,-1),g=a+this.vz[e]*vl,_=n.dist(m,h,g);if(this.x[e]=m,this.y[e]=h,this.z[e]=g,_<s+.3){n.away(m,h,g,c);let t=s+.3-_;this.x[e]+=c[0]*t,this.y[e]+=c[1]*t,this.z[e]+=c[2]*t,this.vx[e]+=c[0]*.05,this.vy[e]+=c[1]*.05,this.vz[e]+=c[2]*.05}return}let h=u/p,g=d/p,_=f/p;if((t.school||t.gap<3)&&(this.tick+e)%2==0&&this.crowd(e,t),(t.school||t.gap<3)&&(h+=this.cx?.[e]??0,g+=this.cy?.[e]??0,_+=this.cz?.[e]??0),o!==X.surface&&o!==X.loop&&o!==X.chase){i>t.depth[0]&&(g-=(i-t.depth[0])*.3),i<t.depth[1]&&(g+=(t.depth[1]-i)*.3);let e=Math.hypot(h,_)||1,n=o===X.flee?1:.55;g=J(g,-e*n,e*n)}let v=Math.hypot(this.vx[e],this.vy[e],this.vz[e])||1e-6,y=.5+s*.7+v*(t.turn<1?2.6/Math.sqrt(t.turn)*.7:.7),b=y/v,x=.12+s*(t.den?.06:t.body===`manta`?.9:.35),S=n.dist(r+this.vx[e]*b,i+this.vy[e]*b,a+this.vz[e]*b),C=x+y*.45,w=0;if(S<C&&!(t.den&&p<.8)){n.away(r+this.vx[e]*b*.8,i+this.vy[e]*b*.8,a+this.vz[e]*b*.8,c);let t=(1-S/C)*2.4;w=Math.min(1,t),h+=c[0]*t,g+=c[1]*t,_+=c[2]*t}let T=Math.hypot(h,g,_)||1;h/=T,g/=T,_/=T;let E=this.vx[e]/v,D=this.vy[e]/v,O=this.vz[e]/v,k=J(E*h+D*g+O*_,-1,1),A=Math.acos(k),ee=t.turn*vl*(o===X.chase?t.turn<1.5?3.6:2.2:o===X.flee?1.6:1)*(1+w*.8),j=hl[t.body]??hl.fish,M=this.own(e),N=o===X.flee||o===X.chase;if(o===X.loop){this.gl[e]=0,this.ef[e]+=(.95-this.ef[e])*Math.min(1,j.quick*vl),this.beat(e,(j.f0+j.f1*Math.min(v/s,j.cap))*(.88+.24*M)),E=this.hx[e],O=this.hz[e];let t=Math.atan2(this.vy[e],this.vx[e]*E+this.vz[e]*O)+.32*vl,n=Math.cos(t),r=Math.sin(t);this.vx[e]=E*n*m,this.vz[e]=O*n*m,this.vy[e]=r*m}else{if(A>ee){k<-.98&&(h+=O*.4,_-=E*.4);let e=ee/A;E+=(h-E)*e,D+=(g-D)*e,O+=(_-O)*e,T=Math.hypot(E,D,O)||1,E/=T,D/=T,O/=T}else E=h,D=g,O=_;m=Math.max(m*(t.school?1:.92+.16*M),.02),N||w>.6&&v<m?this.gl[e]=0:this.gl[e]?v<m*j.lo&&(this.gl[e]=0):v>m*j.hi&&(this.gl[e]=1);let n=(m*1.2-v)/m,r=this.gl[e]?0:N?1+.5*J(n*2):J(.5+n*1.5,.35,1.25);this.ef[e]+=(r-this.ef[e])*Math.min(1,j.quick*vl*(N?3:1));let i=this.beat(e,(j.f0+j.f1*Math.min(v/s,j.cap))*(.88+.24*M)*(.15+.85*Math.min(1,this.ef[e]))),a=j.twice?2*Math.sin(i*6.28319)**2:Math.max(0,-Math.cos(i*6.28319))*3.1416,o=N?1:1-j.pulse+j.pulse*a,c=Math.max(j.drag*m*2*this.ef[e]*o,N?5*(m-v):0),l=v>m*1.35?(v-m)*(t.travel?.1:1.1):0,u=Math.max(.01,v+(c-j.drag*v-l)*vl);this.vx[e]=E*u,this.vy[e]=D*u,this.vz[e]=O*u}n.current(r,i,a,this.t,l);let P=s<.6?.35:.1,F=r+(this.vx[e]+l[0]*P)*vl,te=i+(this.vy[e]+l[1]*P)*vl,I=a+(this.vz[e]+l[2]*P)*vl;t.ambush&&o===X.hide&&(F=r+this.vx[e]*vl*.2,te=i+this.vy[e]*vl*.2,I=a+this.vz[e]*vl*.2),te=Math.min(te,-.35-s*.09);let ne=n.dist(F,te,I);if(ne<x){n.away(F,te,I,c);let t=Math.min(x-ne,.6);F+=c[0]*t,te=Math.min(te+c[1]*t,-.35-s*.09),I+=c[2]*t;let r=this.vx[e]*c[0]+this.vy[e]*c[1]+this.vz[e]*c[2];r<0&&(this.vx[e]-=c[0]*r,this.vy[e]-=c[1]*r,this.vz[e]-=c[2]*r)}if(this.x[e]=F,this.y[e]=te,this.z[e]=I,p>2&&o!==X.rest&&o!==X.hide&&o!==X.loop){let t=Math.hypot(F-r,te-i,I-a);this.stuck[e]=t<m*.1*.2?this.stuck[e]+vl:Math.max(0,this.stuck[e]-vl*2),this.stuck[e]>5&&(this.stuck[e]=0,this.stats.freed++,this.wait[e]=-1,this.tx[e]=F+this.range(e,-4,4),this.ty[e]=te+3,this.tz[e]=I+this.range(e,-4,4))}if(o===X.chase){let n=this.prey[e];n>=0&&this.alive[n]&&Math.hypot(this.x[n]-F-E*s*.4,this.y[n]-te-D*s*.4,this.z[n]-I-O*s*.4)<.4+s*.2&&(this.energy[e]=Math.min(1,this.energy[e]+t.food*(.5+pl[ml[this.sp[n]]].len)),this.stats.kills++,this.note(`catch`,e,{prey:ml[this.sp[n]]}),this.die(n,`eaten`,this.uid[e]),this.prey[e]=-1,this.act[e]=X.cruise,this.wait[e]=12,this.newGoal(e,t))}}axis(e,t,n=this._a??=[0,1,0]){let r=this.tx[e]-this.x[e],i=this.tz[e]-this.z[e],a=Math.hypot(r,i)||1,o=(t.body===`jelly`?.5:.9)*Math.min(1,a/5),s=.16,c=this.t*.11+e*2.4,l=r/a*o+Math.sin(c)*s,u=i/a*o+Math.cos(c*.83)*s,d=Math.hypot(l,1,u);return n[0]=l/d,n[1]=1/d,n[2]=u/d,n}crowd(e,t){this.cx??=new Float32Array(yl),this.cy??=new Float32Array(yl),this.cz??=new Float32Array(yl);let n=this.x[e],r=this.y[e],i=this.z[e],a=Math.floor(n/xl),o=Math.floor(r/xl),s=Math.floor(i/xl),c=this.sp[e],l=t.gap*(.6+.4*this.size[e])*(this.act[e]===X.flee?.8:this.act[e]===X.rest?1.6:1+.35*Math.sin(this.t*.13+this.school[e]%50)),u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;scan:for(let t=-1;t<=1;t++)for(let x=-1;x<=1;x++)for(let S=-1;S<=1;S++)for(let C=this.head[this.key(a+t,o+x,s+S)];C>=0;C=this.next[C]){if(C===e||this.sp[C]!==c)continue;let t=this.x[C]-n,a=this.y[C]-r,o=this.z[C]-i,s=t*t+a*a+o*o;if(s>xl*xl||s<1e-8)continue;let x=Math.sqrt(s);if(x<l){let e=(1-x/l)/x;_-=t*e,v-=a*e,y-=o*e}let S=this.school[C]===this.school[e]?1:.35;if(d+=t*S,f+=a*S,p+=o*S,m+=this.vx[C]*S,h+=this.vy[C]*S,g+=this.vz[C]*S,this.fear[C]>b&&(b=this.fear[C]),++u>=14)break scan}let x=t.school*(this.uid[e]%13==0?.3:.85+this.uid[e]%7*.05),S=_*1.7,C=v*1.7,w=y*1.7;if(u&&x){let a=Math.hypot(m,h,g)||1,o=Math.hypot(d,f,p)||1,s=Math.min(1,o/u/(l*2))*.55*x;S+=m/a*.7*x+d/o*s,C+=h/a*.5*x+f/o*s,w+=g/a*.7*x+p/o*s,b>.55&&this.fear[e]<b-.3&&t.shy&&(this.fear[e]=b-.22,this.act[e]!==X.flee&&(this.act[e]=X.flee,this.wait[e]=1,this.tx[e]=n+m/a*5,this.ty[e]=r+h/a*3,this.tz[e]=i+g/a*5))}this.cx[e]=S,this.cy[e]=C,this.cz[e]=w}hash(){let e=17,t=new Float32Array(1),n=new Uint32Array(t.buffer);for(let r=0;r<this.top;r++)if(this.alive[r])for(let i of[`x`,`y`,`z`,`energy`])t[0]=this[i][r],e=Math.imul(e^n[0],16777619);return e>>>0}total(){let e=0;for(let t in this.count)e+=this.count[t];return e}save(){let e=this.top,t=e=>{let t=new Uint8Array(e.buffer,0,e.length*4),n=``;for(let e=0;e<t.length;e+=8192)n+=String.fromCharCode(...t.subarray(e,e+8192));return btoa(n)},n={};for(let r of[...Tl,...Dl])n[r]=t(this[r].slice(0,e));for(let r of[`cx`,`cy`,`cz`,...El])this[r]&&(n[r]=t(this[r].slice(0,e)));return{v:1,seed:this.seed,t:this.t,tick:this.tick,start:this.start,acc:this.acc,uid0:this.uid0,h3:this.h3??null,master:this.master.s,top:e,count:{...this.count},stats:{...this.stats},arrays:n,plankton:t(this.food.plankton),algae:t(this.food.algae)}}load(e){if(e?.v!==1||!(e.top>=0&&e.top<=yl))throw Error(`This ecosystem was saved by another version`);let t=(e,t,n)=>{let r=atob(e),i=new Uint8Array(r.length);for(let e=0;e<r.length;e++)i[e]=r.charCodeAt(e);let a=new t(i.buffer);if(n!=null&&a.length!==n)throw Error(`Damaged save`);return a},n={};for(let r of Tl)n[r]=t(e.arrays[r],Float32Array,e.top);for(let r of Dl)n[r]=t(e.arrays[r],Int32Array,e.top);for(let r of[`cx`,`cy`,`cz`,...El])e.arrays[r]&&(n[r]=t(e.arrays[r],Float32Array,e.top));let r=t(e.plankton,Float32Array,this.food.plankton.length),i=t(e.algae,Float32Array,this.food.algae.length);for(let e in n)this[e]??=new Float32Array(yl),this[e].fill(0),this[e].set(n[e]);this.food.plankton.set(r),this.food.algae.set(i),this.master.s=e.master,this.h3=e.h3??void 0;for(let t of[`seed`,`t`,`tick`,`start`,`acc`,`uid0`,`top`])this[t]=e[t];if(this.count=Object.fromEntries(ml.map(t=>[t,e.count[t]??0])),this.stats={...this.stats,...e.stats},this.events=[],this.log=[],n.ph)this.pph.set(this.ph);else for(let e=0;e<this.top;e++)this.begin(e);this.rehome()}rehome(){for(let e=0;e<this.top;e++){if(!this.alive[e])continue;let t=pl[ml[this.sp[e]]],n=t.tied?this.anemones:t.den?this.dens:null;if(!n?.length)continue;let r=t.tied?.5:0,i=null,a=1e9;for(let t of n){let n=Math.hypot(t[0]-this.hx[e],t[1]+r-this.hy[e],t[2]-this.hz[e]);n<a&&(a=n,i=t)}a>.01&&(this.hx[e]=i[0],this.hy[e]=i[1]+r,this.hz[e]=i[2])}}};function kl(e,t,n){let r=new Map,i=[`acro`,`stag`,`table`,`elk`,`brain`,`leafc`,`lobes`].flatMap(e=>(n[e]??[]).filter(e=>e[3]>.6).map(e=>[e[0],e[1]+e[3]*.25,e[2]])),a=(e,t)=>Math.floor(e/2)*5e3+Math.floor(t/2);for(let e in n)for(let t of n[e]){let e=a(t[0],t[2]);r.has(e)||r.set(e,[]),r.get(e).push(t)}let o=(e,t)=>{for(let n=-1;n<2;n++)for(let i=-1;i<2;i++)for(let o of r.get(a(e+n*2,t+i*2))??[])if(Math.hypot(o[0]-e,o[2]-t)<.95)return!1;return!0},s=n.anemone.filter(e=>!e[11]).map(e=>[e[0],e[1],e[2]]).filter(t=>t[1]>-20&&e.dist(t[0],t[1]+.7,t[2])>.3),c=[];for(let n of t)if(n.kind===`ball`&&n.r>1.5&&!n.look.moss&&!n.look.dark)for(let t=0;t<3;t++){let r=n.look.seed+t*2.1,i=n.x+Math.cos(r)*n.r*n.sx*1.06,a=n.z+Math.sin(r)*n.r*n.sz*1.06,s=e.height(i,a)+.3,l=e.dist(i,s,a),u=Math.hypot(e.height(i+.6,a)-e.height(i-.6,a),e.height(i,a+.6)-e.height(i,a-.6))<.45;if(l>.12&&l<.8&&u&&o(i,a)){c.push([i,s,a,r]);break}}return{anemones:s,dens:c,shelters:i}}var Al={shapes:null,pictures:{},ground:null,relief:null,missing:[]},jl={shark:`blacktip-reef-shark`,turtle:`green-sea-turtle`,manta:`giant-manta-ray`,whale:`humpback-whale`,grouper:`giant-grouper`,snapper:`red-snapper`,acropora:`staghorn-coral-specimen`,massive:`brain-coral-specimen`,elkhorn:`elkhorn-coral`,brainlive:`brain-coral-live`,staghorn:`staghorn-live`},Ml=e=>new URL(`art/`+e,document.baseURI).href,Nl=new Map;async function Pl(e){if(Nl.has(e))return Nl.get(e);let t=new AbortController,n=setTimeout(()=>t.abort(),2e4);try{let n=await fetch(Ml(e),{signal:t.signal});if(!n.ok)throw Error(e+` `+n.status);let r=await n.blob();return Nl.set(e,r),r}finally{clearTimeout(n)}}async function Fl(e){return createImageBitmap(await Pl(e),{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}function Il(e,t,n){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,t,n);let a=i.getImageData(0,0,t,n).data;return e.close?.(),r.width=r.height=0,a}var Ll=(t,n)=>(t.wrapS=t.wrapT=e,t.magFilter=o,t.minFilter=c,t.generateMipmaps=!0,t.anisotropy=n,t.onUpdate=()=>{t.image.data=null,t.onUpdate=null},t.needsUpdate=!0,t);function Rl(e,t,n){let r=Math.round(e.height/e.width);return Ll(new jt(new Uint8Array(Il(e,t,t*r).buffer),t,t,r),n)}async function zl(e){let t={ground:Al.ground,relief:Al.relief,pictures:{...Al.pictures}};await Bl(e);let n=(e,t)=>!e||!t||e===t?t:(e.image.data=t.image.data,e.onUpdate=t.onUpdate&&(()=>{e.image.data=null,e.onUpdate=null}),e.needsUpdate=!0,e);Al.ground=n(t.ground,Al.ground),Al.relief=n(t.relief,Al.relief);for(let e in t.pictures)Al.pictures[e]=n(t.pictures[e],Al.pictures[e])}async function Bl(e){let t=e.art??1024,n=[],r=(e,t)=>n.push(t().catch(t=>{Al.missing.push(e),console.warn(`art:`,e,t.message)}));r(`shapes`,async()=>{if(Al.shapes)return;let e=await(await Pl(`shapes.bin`)).arrayBuffer();Nl.delete(`shapes.bin`);let t=new DataView(e).getUint32(0,!0);Al.shapes={head:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),b:e,o:4+t}});for(let e in jl)r(e,async()=>{let n=await Fl(jl[e]+`.webp`),r=Math.min(t,n.width),i=new Lr(new Uint8Array(Il(n,r,r).buffer),r,r,w);Al.pictures[e]=Ll(i,4)});r(`ground`,async()=>{let[e,n]=await Promise.all([Fl(`ground-colour.webp`),Fl(`ground-relief.webp`)]);Al.ground=Rl(e,t,4),Al.relief=Rl(n,t/2,2)}),await Promise.all(n)}function Vl(e,t){let n=Al.shapes,r=n?.head[e]?.[t];if(!r)return null;let{b:i,o:a}=n;return{p:Float32Array.from(new Int16Array(i,a+r.p,r.n*3),e=>e/32767*r.r),n:Float32Array.from(new Int8Array(i,a+r.q,r.n*3),e=>e/127),t:Float32Array.from(new Uint16Array(i,a+r.t,r.n*2),e=>e/65535),c:Float32Array.from(new Uint8Array(i,a+r.c,r.n*3),e=>(e/255)**2.2),w:new Uint8Array(i,a+r.w,r.n*2),i:new Uint16Array(i,a+r.i,r.count),map:r.map}}function Hl(e,t,n=()=>1){let r=Vl(e,t);if(!r)return null;let i=r.p.length/3,a=new Float32Array(i*4),o=new ur;for(let e=0;e<i;e++)a[e*4]=n(r.p[e*3],r.p[e*3+1],r.p[e*3+2],r.n[e*3+1]),a[e*4+1]=r.w[e*2]/255,a[e*4+2]=r.map?0:-1,a[e*4+3]=r.w[e*2+1];return o.setAttribute(`position`,new Yn(r.p,3)),o.setAttribute(`normal`,new Yn(r.n,3)),o.setAttribute(`color`,new Yn(r.c,3)),o.setAttribute(`uv`,new Yn(r.t,2)),o.setAttribute(`aux`,new Yn(a,4)),o.setIndex(new Yn(r.i,1)),o}function Ul(t=256){let n=new Uint8Array(t*t*4),r=(e,t)=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=$c(e,t);return(t,r)=>{let i=t*e,a=r*e,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=(t,r)=>n[(r+e)%e*e+(t+e)%e];return(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l}},i=[4,8,16,32,64].map((e,t)=>r(e,11+t)),a=[r(5,71),r(5,72)],s=[];for(let e=0;e<9;e++)for(let t=0;t<9;t++)s.push([(t+.15+.7*$c(t,e,5))/9,(e+.15+.7*$c(t,e,6))/9]);let l=(e,t)=>{let n=9,r=9,i=Math.floor(e*9),a=Math.floor(t*9);for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=s[(a+o+18)%9*9+(i+c+18)%9],u=Math.abs(e-l[0]),d=Math.abs(t-l[1]);u=Math.abs(u-Math.round(u)),d=Math.abs(d-Math.round(d));let f=Math.hypot(u,d)*9;f<n?(r=n,n=f):f<r&&(r=f)}return[n,r]};for(let e=0,r=0;e<t;e++)for(let o=0;o<t;o++){let s=o/t,c=e/t,u=0,d=.5;for(let e of i)u+=e(s,c)*d,d*=.5;let f=l(s,c),p=l((s+(a[0](s,c)-.5)*.16+1)%1,(c+(a[1](s,c)-.5)*.16+1)%1);n[r++]=J((u-.2)*1.55)*255,n[r++]=$c(o,e,9)*130+i[4](s,c)*125,n[r++]=J(f[0])*255,n[r++]=J(1-(p[1]-p[0])*1.5)**2.2*255}let u=new Lr(n,t,t,w);return u.wrapS=u.wrapT=e,u.magFilter=o,u.minFilter=c,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var Wl=e=>{let t=new At(e,e,{depthBuffer:!0});return t.depthTexture=new Qr(e,e,m),t.depthTexture.compareFunction=515,t.depthTexture.minFilter=t.depthTexture.magFilter=o,t},Z={uRoom:{value:.7},uTime:{value:0},uTex:{value:null},uGnd:{value:null},uRel:{value:null},uSunDir:{value:new U(.34,.86,-.38).normalize()},uSun:{value:new G(1.3,1.12,.9)},uAmb:{value:new G(.22,.34,.42)},uAbs:{value:new G(.021,.0125,.0095)},uSig:{value:new G(.066,.031,.026)},uTint:{value:new G(.05,.32,.42)},uDry:{value:0},uExpo:{value:1},uSpotP:{value:new U},uSpotD:{value:new U(0,0,-1)},uSpotC:{value:new G(0,0,0)},uSpotK:{value:new lt(.86,.96)},uLampP:{value:[0,1,2,3].map(()=>new Ot(0,0,0,1))},uLampC:{value:[0,1,2,3].map(()=>new G(0,0,0))},uCur:{value:new lt(.4,.2)},uShadow:{value:null},uShadowM:{value:new Nt},uShadowOn:{value:0},uEye:{value:new U},uPush:{value:new Ot(0,0,0,0)}},Gl=`
uniform float uTime, uDry, uExpo; uniform sampler2D uTex; uniform vec3 uSunDir, uSun, uAmb, uAbs, uSig, uTint, uEye;
uniform vec3 uSpotP, uSpotD, uSpotC; uniform vec2 uSpotK;
vec3 byDepth(float y){ return exp(min(y,0.)*uAbs); }
// light the water itself sends back along a ray
vec3 scatter(vec3 dir, float y){
  float up=dir.y*.5+.5, s=max(dot(dir,uSunDir),0.);
  vec3 c=uTint*(.30+1.05*up*up+.55*pow(up,6.)) + uTint*uSun*(pow(s,5.)*.22+pow(s,40.)*.3);
  return c*exp(min(y,0.)*(uAbs*1.25+vec3(.006)));
}
// the sea is not mixed evenly: banks of milky water and clear lanes between them, carried by the current. 0 clear, 1 thick
float bank(vec3 p){ return smoothstep(-.75,.85,sin(p.x*.061+sin(p.z*.047+uTime*.011)*1.7+p.y*.11)*.62+sin(p.z*.093-p.x*.034+p.y*.17-uTime*.017)*.42); }
// what a headlight lights up on its way, before it reaches anything: the light along the line of sight, summed exactly
// for a lamp in clear air and dimmed by the water; the cone is judged a little beyond the nearest point
vec3 veil(vec3 dir, float d, float b0){
  vec3 L=uSpotP-uEye; float b=dot(L,dir), h=sqrt(max(dot(L,L)-b*b,0.)+.16); float s=clamp(b+2.6,.6,max(d,.6)); vec3 q=dir*s-L;
  float c=smoothstep(uSpotK.x-.22,1.,dot(q/max(length(q),.05),uSpotD)); c*=c*(.6+.8*b0); float a=(d-b)/h, e=b/h, I=(a/(1.+.637*abs(a))+e/(1.+.637*abs(e)))/h; // near enough to two arctangents
  return uSpotC*c*min(I,3.4)*(.0004+.0014*b0)*(vec3(.42,.74,.84)+uTint*.7);
}
vec3 throughBank(vec3 col, vec3 p, float k){
  vec3 v=p-uEye; float d=length(v); vec3 dir=v/max(d,1e-4); d=max(d-uDry,0.);
  vec3 T=exp(-d*uSig*(.72+.62*k));
  col=col*T+scatter(dir,uEye.y+dir.y*min(d,34.)*.5)*(1.-T)*(.90+.22*k);
  if(uSpotC.r>.01&&dot(dir,uSpotD)>.35) col+=veil(dir,d,k);
  return col;
}
/** the bank a line of sight goes through; smooth enough to be worked out at the corners of a mesh */
float bankOn(vec3 p){ vec3 v=p-uEye; float d=length(v); return bank(uEye+v/max(d,1e-4)*min(d,26.)*.55); }
vec3 throughWater(vec3 col, vec3 p){ return throughBank(col,p,bankOn(p)); }
vec3 tone(vec3 c){
  c*=uExpo; c=c*(2.35*c+.06)/(c*(2.2*c+.62)+.13); c=pow(clamp(c,0.,1.),vec3(1./2.2));
  return c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;
}`,Kl=`
attribute vec4 aux; 
#ifdef PLACED
attribute vec4 iPos, iRot; attribute vec3 iCol;
#endif
#ifdef DRY
attribute vec3 light;
varying vec3 vLight;
#endif
uniform float uTime; uniform vec2 uCur; uniform vec4 uPush;
varying float vBank; varying vec3 vW, vN, vCol; varying vec4 vAux; varying vec2 vUv2; uniform vec3 uEye;
float bank(vec3 p){ return smoothstep(-.75,.85,sin(p.x*.061+sin(p.z*.047+uTime*.011)*1.7+p.y*.11)*.62+sin(p.z*.093-p.x*.034+p.y*.17-uTime*.017)*.42); }
float bankOn(vec3 p){ vec3 v=p-uEye; float d=length(v); return bank(uEye+v/max(d,1e-4)*min(d,26.)*.55); }
#ifdef LOCAL
varying vec3 vL;
#endif
vec3 turn(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x); }
#include <swim>
void main(){
  vec3 p=position, n=normal; vCol=color; vAux=aux; vUv2=uv;
#ifdef DRY
  vLight=light;
#endif
#ifdef LOCAL
  vL=position;
#endif
#ifdef PLACED
  p*=iPos.w; p=turn(p,iRot.x); n=turn(n,iRot.x); vCol*=iCol;
  if(abs(iRot.y)+abs(iRot.z)>.001){ vec3 u=normalize(vec3(iRot.y,1.,iRot.z)), a=vec3(u.z,0.,-u.x); float c=u.y; p=p*c+cross(a,p)+a*dot(a,p)/(1.+c); n=n*c+cross(a,n)+a*dot(a,n)/(1.+c); } // it stands off the rock it grows on
  p+=iPos.xyz; vec4 w=modelMatrix*vec4(p,1.);
  float ph=iRot.w;
#else
  #include <swimmain>
  float ph=dot(w.xz,vec2(.11,.07));
#endif
#ifdef SWAY
  float k=aux.y*SWAY;
  vec2 dir=uCur+vec2(1e-3);
  float a=uTime*.75-dot(w.xyz,vec3(.09,.16,.07))+ph*2.;
  w.xz+=k*(dir*(1.1+.5*sin(uTime*.31+ph))+vec2(sin(a)+.4*sin(a*2.3+1.),cos(a*.83+ph)+.35*sin(a*1.9))*.32);
  w.y-=k*k*.018*dot(dir,dir);
  vec3 aw=w.xyz-cameraPosition; float al=length(aw); w.xyz+=aw/max(al,.01)*max(1.7-al,0.)*step(.01,k); aw=w.xyz-uPush.xyz; al=length(aw); w.xyz+=aw/max(al,.01)*max(uPush.w-al,0.)*min(k*1.5,1.); // leaves part round the swimmer
#endif
  vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vBank=bankOn(vW);
  gl_Position=projectionMatrix*viewMatrix*w;
}`,ql=`
${Gl}
varying float vBank; varying vec3 vW, vN, vCol; varying vec4 vAux; varying vec2 vUv2;
#ifdef DRY
varying vec3 vLight; uniform float uRoom;
#endif
#ifdef LOCAL
varying vec3 vL;
#endif
#ifdef MAP
uniform sampler2D uMap;
#endif
uniform vec4 uLampP[4]; uniform vec3 uLampC[4];
#ifdef SHADOW
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM; uniform float uShadowOn;
#endif
#ifdef PHOTO
// photographed surfaces, one to a layer: 0 sand, 1 coral gravel, 2 mud with shells, 3 cliff, 4 boulder
uniform highp sampler2DArray uGnd, uRel;
#endif
#include <skin>
vec3 bump(vec3 n, float h, float k){
  vec3 dx=dFdx(vW), dy=dFdy(vW), r1=cross(dy,n), r2=cross(n,dx); float det=dot(dx,r1);
  float lim=.35*length(dx+dy); float hx=clamp(dFdx(h),-lim,lim), hy=clamp(dFdy(h),-lim,lim);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*n-k*g);
}
// relief from the picture itself (screen derivatives come out in 2 x 2 blocks)
vec3 relief(vec3 n, vec2 q, float s, vec4 m, float k, vec3 an){
  const float e=.006; vec2 u=q*s; float h=dot(texture2D(uTex,u),m); vec2 g=vec2(dot(texture2D(uTex,u+vec2(e,0.)),m)-h,dot(texture2D(uTex,u+vec2(0.,e)),m)-h)*k/e*s;
  vec3 t=an.y>max(an.x,an.z)?vec3(g.x,0.,g.y):an.x>an.z?vec3(0.,g.y,g.x):vec3(g.x,g.y,0.);
  return normalize(n-(t-n*dot(n,t)));
}
vec3 lamps(vec3 n, vec3 p, float wrap){
  vec3 s=vec3(0.);
  for(int i=0;i<LAMPS;i++){ vec3 v=uLampP[i].xyz-p; float d2=dot(v,v), r=uLampP[i].w; float a=max(1.-d2/(r*r),0.); s+=uLampC[i]*a*a*(max(dot(n,v)/sqrt(d2+.01),0.)*(1.-wrap)+wrap)/(1.+d2*.06)*exp(-sqrt(d2)*uSig); }
  vec3 v=uSpotP-p; float d=length(v); v/=max(d,.01);
  float c=smoothstep(uSpotK.x,uSpotK.y,dot(-v,uSpotD));
  return s+uSpotC*c*(max(dot(n,v),0.)*(1.-wrap)+wrap)*min(.34+d*.055,1.)/(1.+d*d*.007)*exp(-d*uSig*.8);
}
void main(){
  vec3 n=normalize(vN); 
#ifdef TWOSIDE
  if(!gl_FrontFacing) n=-n;
#endif
  vec3 alb=vCol; float glow=vAux.z, surf=vAux.w, ao=vAux.x, gloss=0., wrap=.0;
  float dist=length(vW-uEye), near=1.-smoothstep(14.,42.,dist);
#ifdef SKIN
  skin(alb,n,glow,gloss,wrap);
#else
  vec3 an=abs(n); 
  #ifdef LOCAL
    #define PT vL
  #else
    #define PT vW
  #endif
  vec2 q=an.y>max(an.x,an.z)?PT.xz:an.x>an.z?PT.zy:PT.xy;
  // textures inside branches: the detail level is worked out beforehand, or their edges sparkle
  float lod=log2(max(length(dFdx(vW)),length(dFdy(vW)))*256.+1e-5)-.4;
  #define TX(u,s) textureLod(uTex,(u)*(s),max(lod+log2(s),0.))
  #ifdef TERRAIN
    vec4 sa=texture2D(uTex,vW.xz*.021), sb=texture2D(uTex,vW.xz*.27);
    float rocky=smoothstep(.86,.70,n.y+(texture2D(uTex,vW.xz*.045).r-.5)*.22);
    rocky=max(rocky,smoothstep(.35,.6,vAux.y+(texture2D(uTex,vW.xz*.11).r-.5)*.6)); rocky+=(sb.r-.5)*.75+(texture2D(uTex,vW.xz*.9+vW.y*.3).r-.5)*.5; surf=rocky>.5?1.:2.; float edge=smoothstep(.0,.35,abs(rocky-.5)*2.);
  #endif
  #ifndef TERRAIN
    float edge=1.;
  #endif
  #ifdef PHOTO
  vec3 gx=dFdx(PT), gy=dFdy(PT);
  #define GC(uv,L,ax,s) (textureGrad(uGnd,vec3((uv)*(s),L),gx.ax*(s),gy.ax*(s)).rgb)
  #define GR(uv,L,ax,s) (textureGrad(uRel,vec3((uv)*(s),L),gx.ax*(s),gy.ax*(s)).rgb)
  if(surf<.5){}
  else if(surf<1.5){
    // stone: one photograph laid on from three sides. Its joints and grain are real; the broad stains are ours
    vec4 a=TX(PT.xz+PT.y*vec2(.41,-.33),.047); vec3 pc=vec3(0.), pn=vec3(0.); float ph=0., cl=1.-smoothstep(2.5,6.5,dist);
    vec3 tw=max(an-SPLIT*max(an.x,max(an.y,an.z)),0.); tw/=tw.x+tw.y+tw.z;
  #ifdef TERRAIN
    float L=3., S=.17;
  #else
    float L=uLayer, S=uStoneS;
  #endif
    for(int i=0;i<3;i++){ float wt=i==0?tw.x:i==1?tw.y:tw.z; if(wt<.04) continue;
  #ifdef TERRAIN
      L=i==1?4.:3.; S=i==1?.21:.17; // beds show in a wall; from above one sees worn stone
  #endif
      vec2 u=(i==0?PT.zy:i==1?PT.xz:PT.xy)+float(i)*3.7, du=i==0?gx.zy:i==1?gx.xz:gx.xy, dv=i==0?gy.zy:i==1?gy.xz:gy.xy;
      vec3 c=textureGrad(uGnd,vec3(u*S,L),du*S,dv*S).rgb, r=textureGrad(uRel,vec3(u*S,L),du*S,dv*S).rgb; r.xy=r.xy*2.-1.;
  #ifdef FINE
      if(cl>.02){ vec2 u2=u*S*4.3+.37; vec3 c2=textureGrad(uGnd,vec3(u2,4.),du*S*4.3,dv*S*4.3).rgb, r2=textureGrad(uRel,vec3(u2,4.),du*S*4.3,dv*S*4.3).rgb; c*=mix(vec3(1.),c2*1.48,cl*.8); r.xy+=(r2.xy*2.-1.)*.7*cl; }
  #endif
      if(cl<.98){ float far=textureGrad(uGnd,vec3(u.yx*S*.29+.61,L),du.yx*S*.29,dv.yx*S*.29).g; c*=mix(1.,.45+1.05*far,1.-cl); } // from afar a second, larger reading hides the tile
      pc+=c*c*wt; ph+=r.b*wt; pn+=wt*(i==0?vec3(0.,-r.y,r.x):i==1?vec3(r.x,0.,-r.y):vec3(r.x,-r.y,0.)); }
    alb*=pc*2.2*(.62+.70*a.r); alb=mix(alb,alb*vec3(1.13,1.0,.86),a.b*.8);
    n=normalize(n+(pn-n*dot(n,pn))*(uCrust>.5?1.5:1.25));
  #ifdef TERRAIN
    // no two parts of a wall have the same history: beds of other stone, rust and black drapes where water once ran, pale falls of silt
    if(n.y<.76){ float bed=TX(vec2((PT.x+PT.z)*.05+a.g*.5,PT.y*.9+a.r*2.2),.06).r, run=TX(vec2((PT.x-PT.z)*.75+a.b*1.5,PT.y*.085),.21).r, w=smoothstep(.75,.45,n.y);
      alb*=mix(1.,.58+.95*smoothstep(.30,.70,bed),w); alb=mix(alb,alb*vec3(1.32,.86,.58),w*smoothstep(.56,.74,run*.7+bed*.4)); alb=mix(alb,alb*.42,w*smoothstep(.44,.30,run)*.8); }
  #endif
    // sediment settles where it can lie, first in the hollows
    float dust=smoothstep(.50,.92,vN.y-ph*.42+a.r*.30)*(1.-uCrust*vAux.y*.7);
    alb=mix(alb,uSand*(.55+.6*a.g)*(.7+.5*ph),dust*uDust); ao*=.55+.68*ph;
    // a film of turf algae on what faces the light, in patches
    float turf=smoothstep(.10,.75,n.y+a.r*.9-.45)*smoothstep(.42,.62,a.r)*(1.-dust)*uTurf*exp(min(vW.y+8.,0.)*.035);
    alb=mix(alb,vec3(.105,.115,.045)*(.5+ph),turf*.62);
  #ifndef TERRAIN
    // living rock: patches of coralline crust, thin sheets of coral and sponge, each with a raised pale rim where it is still growing
    if(vAux.y>.02){ vec4 k1=TX(q+PT.yx*.3,.16), k2=TX(q*vec2(1.,.8)+5.3,.37), k3=dist<18.?TX(q,1.9):vec4(.5); float al=vAux.y, f1=k1.r+k2.b*.22+(k3.r-.5)*.16, f2=k2.r+(k1.g-.5)*.4+(k3.g-.5)*.2;
      float p1=smoothstep(.70-.30*al,.74-.30*al,f1), rim1=p1*(1.-smoothstep(.74-.30*al,.80-.30*al,f1)), p2=smoothstep(.80-.28*al,.83-.28*al,f2), rim2=p2*(1.-smoothstep(.83-.28*al,.87-.28*al,f2));
      vec3 c1=mix(vec3(.205,.105,.110),vec3(.27,.18,.145),k1.b), c2=k1.a>.5?vec3(.235,.185,.095):vec3(.155,.165,.095); c2=mix(c2,vec3(.36,.145,.05),smoothstep(.62,.70,k2.g)*step(n.y,.5));
      float cell=dist<18.?mix(.75,smoothstep(.10,.42,TX(q,4.6).b),near):.75; alb=mix(alb,c1*(.55+.6*ph)*(.8+.5*k3.r),p1*.80); alb=mix(alb,c2*(.6+.7*cell),p2*.92); alb*=1.+.55*max(rim1*(1.-p2),rim2); wrap=.12*max(p1,p2);
      if(dist<9.&&p2>.02) n=relief(n,q,4.6,vec4(0.,0.,-1.,0.),.010*(1.-dist/9.)*p2,an); }
  #endif
  } else if(surf<2.5){
  #ifdef TERRAIN
    vec4 a=sa, b=sb; float gv=vUv2.x, md=vUv2.y;
  #else
    vec4 a=TX(vW.xz,.021), b=TX(vW.xz,.27); float gv=0., md=0.;
  #endif
    float farK=smoothstep(9.,34.,dist);
    vec3 c=GC(vW.xz,0.,xz,.29), r=GR(vW.xz,0.,xz,.29); c=mix(c,GC(vW.zx+3.1,0.,zx,.071),.35+.4*farK);
    float wm=smoothstep(.30,.62,md+(b.r-.5)*.55+(a.b-.5)*.3); if(wm>.02){ { vec3 m1=GC(vW.xz,2.,xz,.33), m2=GC(vW.zx-1.7,2.,zx,.13); m1=mix(m1,m2,smoothstep(.35,.65,a.g*.5+b.r*.5)); m1=mix(vec3(dot(m1,vec3(.33))),m1,.7); c=mix(c,.655+(m1-.655)*(.62-.3*farK),wm); } r=mix(r,GR(vW.xz,2.,xz,.33),wm); }
    float wg=0.; if(gv>.02){ vec3 g1=GC(vW.xz,1.,xz,.41), r1=GR(vW.xz,1.,xz,.41); wg=smoothstep(.40,.60,gv+(b.r-.5)*.9+(r1.b-.5)*.35); c=mix(c,g1,wg); r=mix(r,r1,wg); alb=mix(alb,uSand*vec3(.88,.80,.72),wg*.5); }
    // ripples only where the current has loose sand to work on, and never the same way for long
    float dirn=(a.g-.5)*2.4; vec2 rd=vec2(sin(1.17+dirn),cos(1.17+dirn)); float ph=dot(vW.xz,vec2(.8,1.9))*2.3+a.r*19.+b.r*2.2, rk=smoothstep(.44,.66,a.r)*(1.-wg)*(1.-wm)*(1.-smoothstep(16.,38.,dist));
    float rip=sin(ph)*.5+.5; rip*=rip;
    vec2 sl=(r.xy*2.-1.)*vec2(1.,-1.)*(1.1-.6*farK)+vec2(.35,.9)*cos(ph)*.13*rk;
    n=normalize(n+vec3(sl.x,0.,sl.y)); alb*=c*c*2.2*(.72+.52*a.r)*(1.-.12*rip*rk); alb=mix(alb,alb*vec3(.80,.86,.72),smoothstep(.5,.75,b.r*.4+a.b*.7)*.5); ao*=.70+.45*r.b;
  #else
  if(surf<.5){}
  else if(surf<1.5){
    // stone is painted from three sides and blended, so no wall shows a seam; cliffs are drawn out sideways into beds
    vec4 a=vec4(0.), b=vec4(0.); vec3 tg=vec3(0.); float cl=1.-smoothstep(5.,15.,dist), fine=0.;
    vec3 tw=max(an-.42*max(an.x,max(an.y,an.z)),0.); tw/=tw.x+tw.y+tw.z;
    for(int i=0;i<3;i++){ float wt=i==0?tw.x:i==1?tw.y:tw.z; if(wt<.03) continue;
      vec2 st=vec2(1.); 
  #ifdef TERRAIN
      if(i!=1) st=vec2(.6,1.1);
  #endif
      vec2 u=(i==0?PT.zy:i==1?PT.xz:PT.xy)*st; float e=.006+dist*.0035;
      vec4 ta=TX(u,.055), tb=TX(u+1.6,.23); a+=ta*wt; b+=tb*wt;
      vec2 g=vec2(TX(u+vec2(e/.055,0.),.055).r-ta.r,TX(u+vec2(0.,e/.055),.055).r-ta.r)*(1.5-.6*uCrust)/e*.055;
      if(near>.01){ const vec4 m=vec4(.8,0.,.5,0.); float hb=dot(tb,m); g+=vec2(dot(TX(u+1.6+vec2(e/.23,0.),.23),m)-hb,dot(TX(u+1.6+vec2(0.,e/.23),.23),m)-hb)*.5*near/e*.23;
        if(cl>.01){ float hc=TX(u,.93).r; fine+=(hc-.5)*wt; g+=vec2(TX(u+vec2(e/.93,0.),.93).r-hc,TX(u+vec2(0.,e/.93),.93).r-hc)*.08*cl/e*.93; } }
      g*=st; tg+=wt*(i==0?vec3(0.,g.y,g.x):i==1?vec3(g.x,0.,g.y):vec3(g.x,g.y,0.)); }
    alb*=mix(.60+.50*a.r+.32*b.r,.74+.30*a.r+.20*b.r,uCrust); alb=mix(alb,alb*vec3(1.16,1.0,.86),a.b); alb*=1.+fine*.5*cl; 
  #ifdef TERRAIN
    tg*=.5; // a whole wall of deep relief under a grazing sun reads as smears
  #endif
    n=normalize(n-(tg-n*dot(n,tg)));
    // beds of stone, tilted a little
    if(an.y<.8){ float st=TX(vec2((PT.x+PT.z)*.16,PT.y*3.1+a.g*1.6+PT.x*.12),.05).r; alb*=mix(1.,.68+.64*st,smoothstep(.66,.36,an.y)*(1.-smoothstep(22.,44.,dist))); }
    float dust=smoothstep(.62,.95,n.y+b.g*.12)*(1.-uCrust*vAux.y);
    alb=mix(alb,uSand*(.8+.3*b.r),dust*uDust); ao*=.72+.4*b.r;
  } else if(surf<2.5){
    
  #ifdef TERRAIN
    vec4 a=sa, b=sb;
  #else
    vec4 a=TX(vW.xz,.021), b=TX(vW.xz,.27);
  #endif
    float rip=sin((vW.x*.8+vW.z*1.9)*2.1+a.r*17.)*.5+.5; rip*=smoothstep(.35,.62,a.r);
    alb*=.80+.28*a.r+.16*b.g*near; n.x+=(rip-.5)*.10*near; n.z+=(rip-.5)*.24*near; n=normalize(n);
    alb*=1.-.10*rip;
  #endif
  } else if(surf<3.5){
    vec4 b=TX(q,5.2); float t=mix(.7,smoothstep(.12,.5,b.b),near);
    alb*=(.80+.28*t)*(.72+.5*TX(q,.6).r); if(dist<9.) n=relief(n,q,5.2,vec4(0.,0.,-1.,0.),.012*(1.-dist/9.),an); wrap=.22;
  } else if(surf<4.5){
    vec4 b=TX(q,.31); gloss=.35; alb*=.9+.16*b.r;
    alb=mix(alb,alb*vec3(.72,.80,.66),smoothstep(.55,.8,b.r+.25*TX(q,.05).r)*uGrime);
  } else if(surf<5.5){
    float w=TX(q,.55).r, t=smoothstep(.0,.22,abs(fract(w*5.)-.5));
    alb*=.5+.62*t; if(near>.3) n=relief(n,q,.55,vec4(1.,0.,0.,0.),.35*near,an); wrap=.15;
  } else if(surf<6.5){ wrap=.42;
    // a blade: pale midline, dark puckers across it, worn and spotted towards the tip
    float cx=abs(vUv2.x-.5)*2., pk=texture2D(uTex,vec2(vUv2.y*5.+vUv2.x*.3,vUv2.x*.5+vCol.r*3.)).r, sp=texture2D(uTex,vUv2*vec2(.5,2.)+vCol.r*7.).r;
    alb*=(.66+.62*pk)*(1.+.25*smoothstep(.25,.0,cx)); alb=mix(alb,alb*vec3(.62,.50,.45),smoothstep(.52,.72,sp)*vUv2.y); n=normalize(n+(pk-.5)*near*vec3(.7,.5,.7)); }
  else if(surf<7.5){}
  else if(surf<8.5){ vec2 g=abs(fract(q/vec2(1.2,1.1)+.25)-.5); float e=max(g.x,g.y), near2=1.-smoothstep(5.,16.,dist); alb*=1.-.42*smoothstep(.488,.496,e)*near2; vec2 r=abs(g-.46); alb*=1.-.35*smoothstep(.016,.008,length(r))*near2; alb*=.93+.12*TX(q,.4).r; gloss=.22; }
  else if(surf<9.5){ vec2 g=abs(fract(q)-.5); alb*=1.-.5*smoothstep(.485,.495,max(g.x,g.y)); vec2 d=fract(q*8.)-.5; alb*=.86+.3*smoothstep(.34,.2,length(d))*(1.-smoothstep(2.,7.,dist)); alb*=.8+.35*TX(q,.21).r; gloss=.5; }
  else { float w=TX(q*vec2(.35,5.),.5).r; alb*=.66+.6*w; vec2 g=fract(q*vec2(.5,5.)); alb*=1.-.4*smoothstep(.04,.0,g.y); gloss=.3; }
#endif
#if defined(PHOTO) && !defined(SKIN) && !defined(PHOTOMAP)
  // years in the sea: film and crust, thickest low down and on what looks up; scrapes and streaks on the paint
  if((surf>3.5&&surf<4.5)||(surf>7.5&&surf<8.5)){
    vec4 g0=TX(q,.085), g1=TX(q*vec2(1.,.22),.42); float gr=smoothstep(.40,.82,g0.r*.62+g1.r*.34+max(n.y,0.)*.10-n.y*step(n.y,-.5)*.12+(uGrime-.75)*.55);
    vec3 cr=textureLod(uGnd,vec3(q*.9,4.),max(lod+log2(3.6),0.)).rgb; cr*=cr; float sp=smoothstep(.50,.62,TX(q,1.7).r*.5+g0.r*.5);
    alb*=.80+.30*g1.r; alb=mix(alb,mix(vec3(.13,.125,.075),vec3(.24,.21,.17),sp)*cr*2.2,gr*.86); gloss*=1.-gr;
    ao*=1.-.25*gr*sp;
  }
#endif
#ifdef PHOTOMAP
  #ifdef MAP
  { vec3 m=pow(texture2D(uMap,vUv2).rgb,vec3(2.2)); if(vAux.z<-.5) m=vec3(1.); alb*=m*uGain; if(near>.2){ vec4 pb=TX(q,6.3); alb*=1.+near*(.55*smoothstep(.10,.5,pb.b)-.32+.25*(pb.r-.5)); } }
  #endif
  glow=0.; wrap=.18;
#elif defined(MAP) && !defined(SKIN)
  if(surf>6.5){ vec4 m=texture2D(uMap,vUv2); alb*=m.rgb*m.rgb; }
#endif
  vec3 v=normalize(uEye-vW), col;
#ifdef DRY
  vec3 L=vLight; vec3 hv=normalize(v+vec3(0.,1.,0.)); 
  // inside: warm lamps turned low, and what the sea lets in by the windows, moving as the surface above moves
  float web=0.; { vec2 cq=vW.xz*.11+vW.y*vec2(.05,.08); web=texture2D(uTex,cq+uTime*vec2(.010,.006),2.6).a*texture2D(uTex,cq*1.6-uTime*vec2(.007,.011)+.4,2.6).a*3.0; }
  vec3 inSea=(byDepth(vW.y+7.)*uSun*.36+uTint*2.0)*vAux.y*(.74+.30*web);
  L=L*uRoom+inSea;
  col=alb*L*ao+L*pow(max(dot(n,hv),0.),28.)*(.05+gloss*.35)+alb*glow*(.55+.45*uRoom);
  // the sea's own light through the windows
  col+=alb*ao*uTint*byDepth(vW.y)*(.10+.10*max(-n.y*.3+abs(n.z)*.6,0.));
  if(uDry<.01) col=throughBank(col,vW,vBank);
#else
  float sh=1.;
  #ifdef SHADOW
  if(uShadowOn>.5){ vec4 s=uShadowM*vec4(vW+n*.35,1.); vec3 c=s.xyz*.5+.5; vec2 e=abs(s.xy);
    if(max(e.x,e.y)<1.){ float k=0.; vec2 px=vec2(1.3/SHADOW,0.);
    #ifdef LITE
      k=4.*texture(uShadow,c);
    #else
      k=texture(uShadow,c+px.xyy)+texture(uShadow,c-px.xyy)+texture(uShadow,c+px.yxy)+texture(uShadow,c-px.yxy);
    #endif
      sh=mix(k*.25,1.,smoothstep(.8,1.,max(e.x,e.y))); } }
  #endif
  vec3 dl=byDepth(vW.y); float nl=dot(n,uSunDir), lit=mix(max(nl,0.),nl*.5+.5,wrap);
  float ca=1.;
  #ifdef CAUSTIC
  if(vW.y>-32.){
    vec2 cp=(vW.xz-uSunDir.xz/uSunDir.y*vW.y)*.125;
    cp+=(texture2D(uTex,vW.xz*.013+uTime*.003).rb-.5)*.55; float bl=clamp(-vW.y*.13,0.,3.6);
    float c1=texture2D(uTex,cp+uTime*vec2(.011,.007),bl).a, c2=texture2D(uTex,cp*1.63-uTime*vec2(.008,.012)+.4,bl).a;
    float web=c1*c2*2.6+.25*c1, here=smoothstep(.30,.72,texture2D(uTex,vW.xz*.009-uTime*.0035).r);
    ca=mix(1.,.72+web*1.65,exp(vW.y*.075)*(.40+.60*here)*(1.-smoothstep(12.,42.,dist))*smoothstep(.1,.8,vN.y));
  }
  #endif
  vec3 sky=uAmb*(.30+.70*(n.y*.5+.5)), bounce=uAmb*vec3(.8,.75,.6)*.28*max(-n.y,0.);
  col=alb*dl*(uSun*lit*sh*ca*1.15+(sky+bounce)*ao);
  col+=alb*lamps(n,vW,wrap)*(.6+.4*ao);
  #ifdef LITE
  if(surf>5.5) col+=alb*alb*vec3(2.0,2.2,.7)*dl*uSun*sh*max(-nl,0.)*(.35+.65*pow(max(dot(-v,uSunDir),0.),3.));
  #endif
  #ifdef RIM
  col+=dl*uTint*pow(1.-max(dot(n,v),0.),3.)*.5*RIM;
  #endif
  if(gloss>.01){ vec3 h=normalize(v+uSunDir); col+=dl*uSun*sh*pow(max(dot(n,h),0.),42.)*gloss; vec3 hs=normalize(v+normalize(uSpotP-vW)); col+=lamps(hs,vW,0.)*pow(max(dot(n,hs),0.),40.)*gloss*.6; }
  col+=alb*glow;
  col=throughBank(col,vW,vBank);
#endif
  #ifdef CLEAR
  float al=vAux.w<.5?.13+.62*pow(1.-abs(dot(n,v)),1.7)+glow*.4:vAux.w<1.5?.55:vAux.w<2.5?.50:.62; gl_FragColor=vec4(tone(col),clamp(al,0.,1.));
#else
  gl_FragColor=vec4(tone(col),1.);
#endif
}`,Jl=class{constructor(e){this.q=e,Z.uTex.value??=Ul(),this.list=[],e.shadow&&(this.shadow=Wl(e.shadow),Z.uShadow.value=this.shadow.depthTexture,this.cam=new na(-1,1,1,-1,1,400),this.center=new U(1e9,0,0))}make(e={}){let t={LAMPS:this.q.lamps},n={...Z,uSand:{value:new G(.42,.37,.27)},uDust:{value:e.dust??.6},uGrime:{value:e.grime??.5},uCrust:{value:+!!e.terrain},uLayer:{value:e.layer??4},uStoneS:{value:e.stoneScale??.36},uTurf:{value:e.turf??.8},uGain:{value:e.gain??1},...e.uniforms};Al.ground&&Al.relief&&!e.dry&&!e.skinCode&&(t.PHOTO=1,Z.uGnd.value=Al.ground,Z.uRel.value=Al.relief,n.uGnd=Z.uGnd,n.uRel=Z.uRel),this.q.fine!==!1&&(t.FINE=1),t.SPLIT=this.q.fine===!1?`.72`:`.42`,e.photo&&(t.PHOTOMAP=1),e.lite&&(t.LITE=1),e.placed&&(t.PLACED=1),e.sway&&(t.SWAY=e.sway.toFixed(2)),e.dry&&(t.DRY=1),e.terrain&&(t.TERRAIN=1),e.twoSide&&(t.TWOSIDE=1),e.skinCode&&(t.SKIN=1),e.map&&(t.MAP=1,n.uMap={value:e.map}),e.clear&&(t.CLEAR=1),e.local&&(t.LOCAL=1),e.rim&&(t.RIM=e.rim.toFixed(2)),this.q.caustic&&!e.dry&&!e.lite&&(t.CAUSTIC=1),this.shadow&&!e.dry&&e.shadow!==!1&&(t.SHADOW=this.q.shadow.toFixed(1));let r=Kl.replace(`#include <swim>`,e.swim??``).replace(`#include <swimmain>`,e.swimMain??`vec4 w=modelMatrix*vec4(p,1.);`),i=e.twoSide?2:0,a=new Ci({defines:t,uniforms:n,vertexShader:r,fragmentShader:`uniform vec3 uSand; uniform float uDust, uGrime, uCrust, uLayer, uStoneS, uTurf, uGain;
`+ql.replace(`#include <skin>`,e.skinCode??``),side:i,vertexColors:!0,transparent:!!e.clear});return e.cast!==!1&&this.shadow&&!e.dry&&(a.userData.depth=new Ci({defines:t,uniforms:n,vertexShader:r,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,side:2,vertexColors:!0})),this.list.push(a),a}drawShadows(e,t,n,r){if(!this.shadow)return;let i=this.q.shadowReach;if(!r&&Math.hypot(n.x-this.center.x,n.z-this.center.z)<i*.22)return;this.center.copy(n);let a=this.cam,o=2*i/this.q.shadow;a.left=a.bottom=-i,a.right=a.top=i;let s=new U(Math.round(n.x/o)*o,-40,Math.round(n.z/o)*o);a.position.copy(s).addScaledVector(Z.uSunDir.value,200),a.lookAt(s),a.near=1,a.far=420,a.updateProjectionMatrix(),a.updateMatrixWorld();let c=[],l=[];t.traverseVisible(e=>{if(!e.isMesh&&!e.isPoints)return;let t=e.material.userData?.depth;t&&e.userData.still?l.push([e,e.material,t]):c.push(e)});for(let e of c)e.visible=!1;for(let[e,,t]of l)e.material=t;e.setRenderTarget(this.shadow),e.setClearColor(16777215,1),e.clear(),e.render(t,a),e.setRenderTarget(null);for(let e of c)e.visible=!0;for(let[e,t]of l)e.material=t;Z.uShadowM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Z.uShadowOn.value=1}};function Yl(){let e=new Ci({uniforms:Z,side:1,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position*50.,1.); gl_Position=p.xyww; }`,fragmentShader:`${Gl} varying vec3 vD;
    void main(){ vec3 d=normalize(vD); float bk=bank(uEye+d*14.3); vec3 col=scatter(d,uEye.y+d.y*17.)*(.90+.22*bk);
      if(d.y>.02){ float t=-uEye.y/d.y; vec3 p=uEye+d*t; vec2 q=p.xz*.018;
        vec4 a=texture2D(uTex,q+uTime*.004), b=texture2D(uTex,q*2.7-uTime*vec2(.009,.006)); vec2 g=vec2(a.r-.5,b.r-.5)*.5+vec2(b.r-.5,a.r-.5)*.35;
        vec3 n=normalize(vec3(g.x,-1.,g.y)); float c=-dot(n,d); 
        float win=smoothstep(.62,.74,c); // Snell's window: about 48 degrees
        vec3 sky=mix(vec3(.55,.85,1.),vec3(1.25,1.35,1.35),smoothstep(.7,1.,c)); vec3 rd=normalize(vec3(d.x+g.x*.35,d.y,d.z+g.y*.35)); sky+=uSun*pow(max(dot(rd,uSunDir),0.),70.)*7.;
        vec4 w2=texture2D(uTex,q.yx*.37+uTime*.0021); float web=a.a*b.a*smoothstep(.25,.8,w2.r); vec3 under=scatter(vec3(d.x,-d.y,d.z),-1.)*(.95+.35*(a.r+b.r-1.)+.25*(w2.r-.5))+uTint*web*.28;
        vec3 s=mix(under,sky*(.8+web*.8),win); vec3 T=exp(-max(t-uDry,0.)*uSig*(.58+.5*bk));
        col=mix(col,s,T); }
      if(uSpotC.r>.01) col+=veil(d,60.,bk);
      gl_FragColor=vec4(tone(col),1.); }`}),t=new Pr(new fi(1,3),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var Xl={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201};function Zl(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4]=$c(n,1),t[n*4+1]=$c(n,2),t[n*4+2]=$c(n,3),t[n*4+3]=$c(n,4);let n=new ur;n.setAttribute(`position`,new Yn(new Float32Array(e*3),3)),n.setAttribute(`seed`,new Yn(t,4));let r=new Jr(n,new Ci({uniforms:{...Z,uDrift:{value:new U},uPx:{value:700},uGlow:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 seed; uniform vec3 uDrift; uniform float uPx, uGlow; varying vec4 vC;
    // three kinds of speck: fine dust through all of it, motes close to the eye, and a few large flakes that tumble as they sink
    varying vec2 vR;
    void main(){ float kind=fract(seed.w*17.13+seed.y*3.); bool mote=kind<.26, flake=kind>.90; float B=mote?7.:flake?15.:24.;
      float sz=fract(seed.w*7.31+seed.x), s=mote?.0016+.0022*sz:flake?.012+.034*sz*sz:.004+.017*pow(sz,7.);
      vec3 q=seed.xyz*B+uDrift*(.6+seed.w)*(flake?1.15:1.)+vec3(0.,flake?-uTime*.022:0.,0.)+vec3(sin(uTime*(.2+.3*seed.y)+seed.w*40.),cos(uTime*.23+seed.x*40.),sin(uTime*(.17+.3*seed.x)+seed.y*40.))*(mote?.10:.25);
      vec3 p=mod(q-uEye+B*.5,B)-B*.5; float d=length(p); p+=uEye; vec4 v=viewMatrix*vec4(p,1.);
      float a=smoothstep(mote?.18:.4,mote?.5:1.3,d)*(uDry>.01?smoothstep(uDry+.5,uDry+2.,d):1.)*(1.-smoothstep(B*.3,B*.5,d));
      float pz=uPx*s/max(-v.z,.1); float soft=smoothstep(2.6,.5,d); pz*=1.+soft*1.3; gl_PointSize=clamp(pz,1.,flake?20.:7.); // too close to be sharp
      a*=min(pz*pz,1.)*(1.-.62*soft)*(.25+1.15*bank(p))*(flake?.62:mote?.75:1.);
      vec3 L=byDepth(p.y)*(uSun*.35+uAmb*.5)*.62; vec3 w=p-uSpotP; float l=length(w); L+=uSpotC*smoothstep(uSpotK.x-.04,uSpotK.y,dot(w/max(l,.05),uSpotD))*.95/(1.+l*l*.030);
      float turn=uTime*(.3+seed.x)+seed.y*40.; vR=flake?vec2(.45+.4*abs(sin(turn)),seed.x*6.28):vec2(.8,0.);
      vC=vec4(L*uExpo*1.4+vec3(.1,.5,.6)*uGlow*step(.93,seed.w)*(flake?0.:1.),a*(p.y<-.3?1.:0.)*.62); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec4 vC; varying vec2 vR; void main(){ vec2 c=gl_PointCoord-.5; float s=sin(vR.y), k=cos(vR.y); c=vec2(k*c.x-s*c.y,s*c.x+k*c.y); c.y/=vR.x; float a=smoothstep(.25,.02,dot(c,c)); gl_FragColor=vec4(pow(min(vC.rgb,1.),vec3(.6)),a*vC.a); }`}));return r.frustumCulled=!1,r.renderOrder=20,r}function Ql(e){let t=new ra,n=new pi(1,1,1,6);t.index=n.index,t.setAttribute(`position`,n.attributes.position),t.setAttribute(`uv`,n.attributes.uv);let r=new Float32Array(e*4);for(let t=0;t<e*4;t++)r[t]=$c(t,77);t.setAttribute(`seed`,new Rr(r,4)),t.instanceCount=e;let i=new Pr(t,new Ci({uniforms:{...Z,uGain:{value:1}},...Xl,side:2,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 seed; uniform float uGain; varying vec2 vU; varying vec3 vC;
    void main(){ const float B=74.; vec2 c=mod(seed.xy*B-uEye.xz+B*.5,B)-B*.5+uEye.xz; float w=mix(.8,4.2,seed.z*seed.z), len=34.+seed.w*16.;
      vec3 top=vec3(c.x,0.,c.y)+uSunDir*vec3(1.,0.,1.)*4.; vec3 ax=-normalize(uSunDir); vec3 mid=top+ax*(.5-position.y)*len;
      vec3 side=normalize(cross(ax,uEye-mid)); vec3 p=mid+side*position.x*w*(1.+(.5-position.y)*.7);
      float d=length(p-uEye); vU=uv; float fl=.5+.5*sin(uTime*(.25+seed.z*.3)+seed.w*30.); fl*=.6+.4*sin(uTime*.71+seed.x*50.);
      float fade=smoothstep(2.,10.,d)*(1.-smoothstep(B*.32,B*.5,length(c-uEye.xz)));
      vC=uTint*uSun*fl*fade*uGain*.095*exp(p.y*.035)*exp(-d*uSig*.7); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main(){ float x=vU.x*2.-1.; float a=(1.-x*x); a*=a*smoothstep(0.,.35,vU.y); gl_FragColor=vec4(vC*a,1.); }`}));return i.frustumCulled=!1,i.renderOrder=18,i}var $l=class{constructor(e=256){this.max=e,this.n=0;let t=this.g=new ra,n=new pi(1,1);t.index=n.index,t.setAttribute(`position`,n.attributes.position),this.a=new Rr(new Float32Array(e*4),4),this.c=new Rr(new Float32Array(e*4),4),t.setAttribute(`iA`,this.a),t.setAttribute(`iC`,this.c),t.instanceCount=0;let r=new Ci({uniforms:Z,...Xl,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 iA, iC; varying vec2 vU; varying vec3 vC;
      void main(){ vU=position.xy*2.; vec4 v=viewMatrix*vec4(iA.xyz,1.); float d=length(v.xyz); v.xyz*=1.-min(.35/d,.5); v.xy+=position.xy*iA.w*(1.+d*.012);
        float k=iC.w>0.?smoothstep(.82,1.,sin(uTime*2.2+iC.w)):1.; vC=iC.rgb*k*exp(-max(d-uDry,0.)*uSig*.8)*smoothstep(.2,1.5,d); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main(){ float r=length(vU); float a=max(1.-r,0.); a=a*a*a*.8+smoothstep(.16,.03,r)*.8; gl_FragColor=vec4(vC*a,1.); }`});this.mesh=new Pr(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=19}add(e,t,n,r=0){let i=this.n++;return i>=this.max?-1:(this.a.setXYZW(i,...e,n),this.c.setXYZW(i,...t,r),this.g.instanceCount=this.n,this.a.needsUpdate=this.c.needsUpdate=!0,i)}move(e,t,n,r){this.a.setXYZ(e,t,n,r),this.a.needsUpdate=!0}tint(e,t,n,r){this.c.setXYZ(e,t,n,r),this.c.needsUpdate=!0}};function eu(e=34,t=.12,n=9){let r=new ni(t,n,e,24,8,!0);r.translate(0,-e/2,0),r.rotateX(Math.PI/2);let i=new Pr(r,new Ci({uniforms:{...Z,uGain:{value:1},uLen:{value:e}},...Xl,side:2,vertexShader:`varying vec3 vP,vN,vV; void main(){ vP=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Gl} uniform float uGain,uLen; varying vec3 vP,vN,vV; void main(){ float t=-vP.z/uLen; float e=abs(dot(normalize(vN),vV)); float n=texture2D(uTex,vP.xz*.05+uTime*.01).r;
      gl_FragColor=vec4(vec3(.75,.92,1.)*uGain*pow(e,1.5)*pow(1.-t,2.2)*(.5+.7*n)*.11,1.); }`}));return i.frustumCulled=!1,i.renderOrder=21,i}var tu={Mobile:{fine:!1,art:512,fry:160,fryFar:16,height:540,lamps:2,caustic:!0,shadow:0,shadowReach:0,snow:420,shafts:9,flora:.45,floraFar:46,fishFar:52,far:105,dpr:1},Performance:{fine:!1,art:512,fry:300,fryFar:22,height:720,lamps:3,caustic:!0,shadow:1536,shadowReach:80,snow:900,shafts:18,flora:.8,floraFar:68,fishFar:74,far:135,dpr:1},Balanced:{art:1024,fry:460,fryFar:28,height:900,lamps:4,caustic:!0,shadow:2048,shadowReach:95,snow:1500,shafts:26,flora:.9,floraFar:80,fishFar:90,far:150,dpr:1.25},Cinematic:{art:1024,fry:900,fryFar:38,height:1440,lamps:4,caustic:!0,shadow:4096,shadowReach:130,snow:2800,shafts:44,flora:1,floraFar:125,fishFar:130,far:190,dpr:2}};function nu(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),r=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||4,a=matchMedia(`(pointer: coarse)`).matches&&navigator.maxTouchPoints>0;return/swiftshader|llvmpipe|software|basic render/i.test(n)||/adreno|mali|powervr|apple gpu|xclipse/i.test(n)||a?[`Mobile`,n]:/(rtx|radeon rx|radeon pro|arc\(tm\) [ab]|apple m\d)/i.test(n)&&r>=8?[`Balanced`,n]:/intel|hd graphics|uhd|iris|vega \d|radeon\(tm\) graphics/i.test(n)||r<6||i<4?[`Performance`,n]:[`Balanced`,n]}var ru=[.05,.029,.0235],iu=Z.uSun.value.clone(),au=Z.uAmb.value.clone(),ou={sun:1};function su(e,t=1,n=1,r=0){let i=[0,0,0],a=0,o=0;Hc.forEach((t,n)=>{let r=Vc[t];for(let t=0;t<3;t++)i[t]+=r.water.tint[t]*e[n];a+=r.water.clear*e[n],o+=r.light*e[n]}),a*=1-.24*r;for(let e=0;e<3;e++)i[e]*=1+r*[.35,.1,-.05][e];let s=e[2],c=[ru[0]/a,ru[1]*(1-.06*s)/a,ru[2]*(1+.36*s)/a],l=Math.sin(Math.PI*n),u=(e,n,r=1,i=t)=>{e.r+=(n[0]*r-e.r)*i,e.g+=(n[1]*r-e.g)*i,e.b+=(n[2]*r-e.b)*i};ou.sun=n;let d=.05+.95*n;u(Z.uTint.value,[i[0]*(d+l*.25),i[1]*d,i[2]*(.03+.97*d)]),u(Z.uSig.value,c),Z.uExpo.value+=(o-Z.uExpo.value)*t,Z.uSun.value.setRGB(iu.r*(d+l*.22),iu.g*(d+l*.02),iu.b*(.02+d*.98)),Z.uAmb.value.setRGB(au.r*(.05+.95*d),au.g*(.06+.94*d),au.b*(.1+.9*d))}var cu={plain:0,rock:1,sand:2,polyp:3,metal:4,brain:5,leaf:6,screen:7,panel:8,floor:9,wood:10},lu=(e,t,n)=>new U(e,t,n),uu=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.i=[],this.uv=[],this.m=new Nt,this.stack=[],this.color=[1,1,1],this.aux=[1,0,0,0],this._v=lu(),this._n=lu(),this._nm=new W}set(e,{ao:t=1,sway:n=0,glow:r=0,surf:i=0}={}){let a=typeof e==`number`?new G(e):null;return this.color=a?[a.r,a.g,a.b]:e,this.aux=[t,n,r,i],this}push(e=0,t=0,n=0,r=0,i=0,a=0,o=1){return this.stack.push(this.m.clone()),this.m.multiply(new Nt().compose(lu(e,t,n),new ut().setFromEuler(new Ut(i,r,a,`YXZ`)),typeof o==`number`?lu(o,o,o):lu(...o))),this}pop(){return this.m=this.stack.pop(),this}at(e,t,n,r,i=0,a=0,o=0,s=1){return this.push(e,t,n,i,a,o,s),r(this),this.pop()}vert(e,t,n,r,i,a,o=0,s=0,c=this.color,l=this.aux){return this._v.set(e,t,n).applyMatrix4(this.m),this._n.set(r,i,a).applyNormalMatrix(this._nm.getNormalMatrix(this.m)),this.p.push(this._v.x,this._v.y,this._v.z),this.n.push(this._n.x,this._n.y,this._n.z),this.c.push(c[0],c[1],c[2]),this.a.push(l[0],l[1],l[2],l[3]),this.uv.push(o,s),this.p.length/3-1}tri(e,t,n){this.i.push(e,t,n)}quad(e,t,n,r){this.i.push(e,t,n,e,n,r)}face(e,t,n,r,i=1,a=1){let o=lu(...t).sub(lu(...e)),s=lu(...r).sub(lu(...e)),c=o.cross(s).normalize(),l=this.p.length/3;for(let o=0;o<=a;o++)for(let s=0;s<=i;s++){let l=s/i,u=o/a,d=i=>(e[i]*(1-l)+t[i]*l)*(1-u)+(r[i]*(1-l)+n[i]*l)*u;this.vert(d(0),d(1),d(2),c.x,c.y,c.z,l,u)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=l+e*(i+1)+t;this.quad(n,n+1,n+i+2,n+i+1)}return this}box(e,t,n,r,i,a,o=Math.min(r,i,a)*.12){let s=r/2,c=i/2,l=a/2;o=Math.min(o,s*.9,c*.9,l*.9),this.push(e,t,n);let u=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]],d=[s,c,l],f={},p=(e,t)=>Math.abs(e[0])*t[0]+Math.abs(e[1])*t[1]+Math.abs(e[2])*t[2];if(u.forEach(([e,t,n],r)=>{let i=p(e,d),a=p(t,d)-o,s=p(n,d)-o,c=[];for(let[o,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=[0,1,2].map(r=>e[r]*i+t[r]*o*a+n[r]*l*s);c.push(this.vert(...u,...e,o*.5+.5,l*.5+.5)),f[r+`:`+u.map(e=>+(e>0)).join(``)]=c[c.length-1]}this.quad(...c)}),o>.0015){let e=e=>u.findIndex(t=>t[0][0]===e[0]&&t[0][1]===e[1]&&t[0][2]===e[2]);for(let t=0;t<3;t++)for(let n of[-1,1])for(let r of[-1,1]){let i=(t+1)%3,a=(t+2)%3,o=[0,0,0],s=[0,0,0];o[i]=n,s[a]=r;let c=e=>{let o=[0,0,0];return o[t]=e,o[i]=+(n>0),o[a]=+(r>0),o.join(``)},l=f[e(o)+`:`+c(0)],u=f[e(o)+`:`+c(1)],d=f[e(s)+`:`+c(1)],p=f[e(s)+`:`+c(0)];n*r>0?this.quad(l,p,d,u):this.quad(l,u,d,p)}for(let t of[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[-1,1,1],[-1,1,-1],[-1,-1,1],[-1,-1,-1]]){let n=t.map(e=>+(e>0)).join(``),r=[[t[0],0,0],[0,t[1],0],[0,0,t[2]]].map(t=>f[e(t)+`:`+n]);t[0]*t[1]*t[2]>0?this.tri(...r):this.tri(r[0],r[2],r[1])}}return this.pop()}lathe(e,t,n,r,i=16,{sharp:a=!0,wob:o=null,arc:s=Math.PI*2}={}){this.push(e,t,n);for(let e=0;e<r.length-1;e++){let[t,n]=r[e],[c,l]=r[e+1],u=l-n,d=t-c,f=Math.hypot(u,d)||1,p=this.p.length/3,m=e=>{if(a)return[u/f,d/f];let t=r[Math.max(e-1,0)],n=r[Math.min(e+1,r.length-1)],i=n[1]-t[1],o=t[0]-n[0],s=Math.hypot(i,o)||1;return[i/s,o/s]},h=m(e),g=m(e+1);for(let a=0;a<=i;a++){let u=a/i*s,d=Math.cos(u),f=Math.sin(u),p=o?o(u,e):1,m=o?o(u,e+1):1;this.vert(d*t*p,n,f*t*p,d*h[0],h[1],f*h[0],a/i,e/r.length),this.vert(d*c*m,l,f*c*m,d*g[0],g[1],f*g[0],a/i,(e+1)/r.length)}for(let e=0;e<i;e++){let t=p+e*2;this.quad(t,t+1,t+3,t+2)}}return this.pop()}cyl(e,t,n,r,i,a=14,o=r){return this.lathe(e,t,n,[[0,0],[r,0],[o,i],[0,i]],a)}ball(e,t,n,r,i=12,a=1){let o=[];for(let e=0;e<=i/2;e++){let t=-Math.PI/2+Math.PI*e/(i/2);o.push([Math.cos(t)*r,Math.sin(t)*r*a])}return this.lathe(e,t,n,o,i,{sharp:!1})}tube(e,t,n=8,{caps:r=!0,flat:i=1,each:a=null}={}){let o=e.map(e=>lu(...e)),s=typeof t==`function`?t:()=>t,c=this.p.length/3,l=lu(.13,1,.21).normalize();for(let e=0;e<o.length;e++){let t=o[Math.min(e+1,o.length-1)].clone().sub(o[Math.max(e-1,0)]).normalize(),r=t.clone().cross(l);r.lengthSq()<1e-4&&r.set(1,0,0).cross(t),r.normalize(),l=r.clone().cross(t).normalize(),a?.(e);let c=s(e),u=s(Math.max(e-1,0)),d=s(Math.min(e+1,o.length-1)),f=o[Math.min(e+1,o.length-1)].distanceTo(o[Math.max(e-1,0)])||1,p=(u-d)/f;for(let a=0;a<=n;a++){let s=a/n*Math.PI*2,u=Math.cos(s),d=Math.sin(s),f=r.clone().multiplyScalar(u).addScaledVector(l,d);this.vert(o[e].x+r.x*u*c+l.x*d*c*i,o[e].y+r.y*u*c+l.y*d*c*i,o[e].z+r.z*u*c+l.z*d*c*i,f.x+t.x*p,f.y+t.y*p,f.z+t.z*p,a/n,e/(o.length-1))}}for(let e=0;e<o.length-1;e++)for(let t=0;t<n;t++){let r=c+e*(n+1)+t;this.quad(r,r+1,r+n+2,r+n+1)}if(r)for(let[e,t]of[[0,-1],[o.length-1,1]]){let r=o[Math.min(e+1,o.length-1)].clone().sub(o[Math.max(e-1,0)]).normalize().multiplyScalar(t),i=c+e*(n+1),a=s(e)*.35,l=this.vert(o[e].x+r.x*a,o[e].y+r.y*a,o[e].z+r.z*a,r.x,r.y,r.z);for(let e=0;e<n;e++)t>0?this.tri(i+e,i+e+1,l):this.tri(i+e+1,i+e,l)}return this}get count(){return this.p.length/3}geometry(){let e=new ur;e.setAttribute(`position`,new Qn(this.p,3));let t=new Int8Array(this.count*4);for(let e=0;e<this.count;e++){let n=Math.hypot(this.n[e*3],this.n[e*3+1],this.n[e*3+2])||1;for(let r=0;r<3;r++)t[e*4+r]=Math.round(this.n[e*3+r]/n*127)}return e.setAttribute(`normal`,new Yn(t,4,!0)),e.setAttribute(`color`,new Qn(this.c,3)),e.setAttribute(`aux`,new Qn(this.a,4)),e.setAttribute(`uv`,new Qn(this.uv,2)),e.setIndex(this.i),e.computeBoundingSphere(),e}},du=[`stoneA`,`stoneB`,`stoneC`],fu=32,pu=16,mu={};function hu(e){if(mu[e])return mu[e];let t=Vl(e,0);if(!t)return null;let n=new Float32Array(fu*pu),r=new Uint16Array(fu*pu),i=t.p,a=(e,t,n)=>{let r=Math.hypot(e,t,n)||1,i=Math.min(fu-1,(Math.atan2(n,e)/6.28318+1)%1*fu|0);return[Math.min(pu-1,Math.max(0,(Math.asin(t/r)/Math.PI+.5)*pu|0))*fu+i,r]},o=(e,t,i)=>{let[o,s]=a(e,t,i);n[o]+=s,r[o]++};for(let e=0;e<t.i.length;e+=3)for(let[n,r]of[[.33,.33],[.1,.1],[.8,.1],[.1,.8],[.45,.45],[.05,.45],[.45,.05]]){let a=1-n-r,[s,c,l]=[t.i[e]*3,t.i[e+1]*3,t.i[e+2]*3];o(i[s]*a+i[c]*n+i[l]*r,i[s+1]*a+i[c+1]*n+i[l+1]*r,i[s+2]*a+i[c+2]*n+i[l+2]*r)}for(let e=0;e<n.length;e++)n[e]=r[e]?n[e]/r[e]:.85;return mu[e]={m:n,at:a}}var gu=new Ut,_u=new ut,vu=new U;function yu(e){let t=e.look?.seed??Math.round(e.x*31+e.z*17),n=e=>$c(t%99991,e);return gu.set((n(2)-.5)*.5,n(3)*6.283,(n(4)-.5)*.5),{id:du[n(1)*3|0],q:_u.setFromEuler(gu).clone()}}function bu(e){if(Vl(`stoneA`,0))for(let t in e)for(let n of e[t]){let e=n[11];if(!e||n[12])continue;e._stone??=yu(e);let t=hu(e._stone.id);vu.set((n[0]-e.x)/(e.r*e.sx),(n[1]-e.y)/(e.r*e.sy),(n[2]-e.z)/(e.r*e.sz)).applyQuaternion(e._stone.q.clone().invert());let[r,i]=t.at(vu.x,vu.y,vu.z),a=(t.m[r]-.05/e.r)/i;n[0]=e.x+(n[0]-e.x)*a,n[1]=e.y+(n[1]-e.y)*a,n[2]=e.z+(n[2]-e.z)*a,n[12]=1}}function xu(e,t,n){let r=t._stone??=yu(t),i=Vl(r.id,t.r>(t.look.bed?1.5:1.1)?0:1);if(!i)return!1;let a=e.count,o=new U,s=t.r*t.sx,c=t.r*t.sy,l=t.r*t.sz;for(let n=0;n<i.p.length/3;n++)vu.fromArray(i.p,n*3).applyQuaternion(r.q),o.fromArray(i.n,n*3).applyQuaternion(r.q),o.set(o.x/s,o.y/c,o.z/l).normalize(),e.p.push(t.x+vu.x*s,t.y+vu.y*c,t.z+vu.z*l),e.n.push(o.x,o.y,o.z),e.uv.push(0,0),e.c.push(1,1,1),e.a.push(1,0,0,1);for(let t of i.i)e.i.push(a+t);return n(a),!0}var Su={station:[.38,.32,.22],reef:[.44,.37,.26],kelp:[.3,.29,.2],blue:[.6,.6,.52],canyon:[.42,.32,.23],twilight:[.34,.35,.4],abyss:[.27,.23,.22]},Cu={station:[.32,.27,.23],reef:[.38,.26,.22],kelp:[.31,.33,.23],blue:[.34,.36,.38],canyon:[.58,.37,.25],twilight:[.25,.25,.32],abyss:[.2,.15,.14]},wu=(e,t,n)=>il(e*.055,t*.055,31,3)+Y(-24,-10,n)*.55-.18,Tu=(e,t,n)=>(n[0]=n[1]=n[2]=0,Hc.forEach((r,i)=>{for(let a=0;a<3;a++)n[a]+=e[r][a]*t[i]}),n);function Eu(e,t){let n=t.make({terrain:!0,dust:.5}),r=new cn,i=e.world.bounds,a=new Float32Array(Hc.length),o=[0,0,0],s=[0,0,0],c=[0,0,0];r.name=`ground`;for(let t=0;t<e.nz-1;t+=32)for(let l=0;l<e.nx-1;l+=32){let u=Math.min(32,e.nx-1-l),d=Math.min(32,e.nz-1-t),f=(u+1)*(d+1),p=new Float32Array(f*3),m=new Float32Array(f*3),h=new Float32Array(f*4),g=new Float32Array(f*2),_=new Int8Array(f*4),v=[];for(let n=0,r=0;n<=d;n++)for(let f=0;f<=u;f++,r++){let y=i.minX+(l+f)*i.cell,b=i.minZ+(t+n)*i.cell,x=e.h[(t+n)*e.nx+l+f];e.normal(y,b,c,i.cell),e.biome(y,b,a),Tu(Su,a,o),Tu(Cu,a,s);let S=Y(.9,.66,c[1]),C=.88+.2*nl(y*.06,b*.06,3),w=J(1+(x-(e.height(y+7,b)+e.height(y-7,b)+e.height(y,b+7)+e.height(y,b-7))/4)*.11,.35,1),T=1;if(a[3]>.05){let t=0;for(let n=0;n<8;n++){let r=n*.785,i=n%2?10:20;t+=Math.atan(Math.max(0,e.height(y+Math.cos(r)*i,b+Math.sin(r)*i)-x)/i)}T=1-a[3]*.72*Y(.1,.62,t/8)}let E=.84+.26*nl(x*.55+il(y*.03,b*.03,8)*3,2,5),D=J(wu(y,b,x)*2.2)*Y(.2,.7,a[1]);p.set([y,x,b],r*3),_.set([c[0]*127,c[1]*127,c[2]*127,0],r*4),h.set([w*T,D,0,0],r*4);for(let e=0;e<3;e++)m[r*3+e]=o[e]*C*(1-S)+s[e]*E*1.15*S;if(D>0){let e=nl(y*.17,b*.17,61),t=nl(y*.4,b*.4,62)*.12,n=e>.3?[.36,.23,.24]:e>-.15?[.33,.26,.16]:[.22,.23,.13];for(let e=0;e<3;e++)m[r*3+e]+=(n[e]+t-m[r*3+e])*D*.85}let O=x>-120?Y(3.2,.3,e.dist(y,x+.5,b)):0;if(g[r*2]=J(O*.62+(1-w)*.7+Y(.985,.9,c[1])*.4+a[1]*Y(-.25,.25,wu(y,b,x))*.62+a[4]*.22+(a[1]>.05?ll(y,b)*.55:0)),g[r*2+1]=J(a[2]*.55+a[5]*.75+a[6]*.6+a[4]*.3+a[0]*.18+nl(y*.021,b*.021,44)*.35),f<u&&n<d){let e=r,t=r+1,n=r+u+1,i=n+1;v.push(e,n,t,t,n,i)}}let y=new ur;y.setAttribute(`position`,new Yn(p,3)),y.setAttribute(`normal`,new Yn(_,4,!0)),y.setAttribute(`color`,new Yn(m,3)),y.setAttribute(`aux`,new Yn(h,4)),y.setAttribute(`uv`,new Yn(g,2)),y.setIndex(v),y.computeBoundingSphere();let b=new Pr(y,n);b.userData.still=!0,b.renderOrder=-1,r.add(b)}return r}function Du(e,t,n){let r=n.make({dust:.75,layer:3,stoneScale:.27}),i=new Map,a=new Float32Array(Hc.length),o=new cn;o.name=`rocks`;let s=(e,t)=>{let n=Math.floor(e/60)+`:`+Math.floor(t/60);return i.has(n)||i.set(n,new uu),i.get(n)},c=(t,n,r,i)=>(Tu(Cu,e.biome(t,n,a),i),r.vent&&(i[0]=.3,i[1]=.2,i[2]=.15),i),l=[0,0,0],u=(t,n,r,i,a,o,s)=>{let u=t.n,d=t.c,f=t.a,p=l;c(r,a,s,p);let m=.86+o*.42,h=J((i-e.height(r,a))/1.6,0,1);for(let e=0;e<3;e++)d[n*3+e]=p[e]*m;let g=rl(r*.5,i*.5,a*.5,77);if(s.reef&&g>.02){let e=Y(.02,.3,g)*.75,t=nl(r*.21,a*.21,5)>0?[.4,.24,.27]:[.42,.32,.18];for(let r=0;r<3;r++)d[n*3+r]+=(t[r]-d[n*3+r])*e*s.reef}if(s.moss&&u[n*3+1]>0){let e=Y(-.2,.5,g+u[n*3+1]*.4)*.6;for(let t=0;t<3;t++)d[n*3+t]+=([.27,.34,.12][t]-d[n*3+t])*e}f[n*4]=.34+.66*h*(.7+.3*J(u[n*3+1]+1)),f[n*4+1]=s.reef?J((.45+.5*(s.bed??.4))*Y(0,.35,h+.1)):0,f[n*4+3]=cu.rock},d=(e,t,n,r,i,a,o,s)=>{let c=e.p,l=e.n,d=new U,f=new Map;for(let n=t;n<e.count;n++){let t=c[n*3],o=c[n*3+1],d=c[n*3+2],f=rl(t*i,o*i,d*i,a)*.6+(1-Math.abs(rl(t*i*2.1,o*i*2.1,d*i*2.1,a+9)))*.42-.2+rl(t*i*4.6,o*i*4.6,d*i*4.6,a+4)*.2+(Math.abs(((o*i*1.9+nl(t*i,d*i,a)*.6)%1+1)%1-.5)-.25)*.34;c[n*3]+=l[n*3]*f*r,c[n*3+1]+=l[n*3+1]*f*r*.9,c[n*3+2]+=l[n*3+2]*f*r,u(e,n,t,o,d,f,s)}let p=e=>c[e*3].toFixed(2)+`,`+c[e*3+1].toFixed(2)+`,`+c[e*3+2].toFixed(2),m=new U,h=new U,g=new U;for(let t=n;t<e.i.length;t+=3){let[n,r,i]=[e.i[t],e.i[t+1],e.i[t+2]];m.fromArray(c,n*3),h.fromArray(c,r*3).sub(m),g.fromArray(c,i*3).sub(m),h.cross(g);for(let e of[n,r,i]){let t=p(e),n=f.get(t);n?n.add(h):f.set(t,h.clone())}}for(let n=t;n<e.count;n++)d.copy(f.get(p(n))??d.set(0,1,0)).normalize(),l[n*3]=d.x,l[n*3+1]=d.y,l[n*3+2]=d.z};for(let e of t)if(!(e.kind===`ball`&&xu(s(e.x,e.z),e,t=>{let n=s(e.x,e.z);for(let r=t;r<n.count;r++)u(n,r,n.p[r*3],n.p[r*3+1],n.p[r*3+2],rl(n.p[r*3]*.7,n.p[r*3+1]*.7,n.p[r*3+2]*.7,5)*.4,e.look)})))if(e.kind===`ball`){let t=s(e.x,e.z),n=t.count,r=t.i.length,i=e.r>2?30:20,a=[];for(let t=0;t<=i/2;t++){let n=-Math.PI/2+Math.PI*t/(i/2);a.push([Math.cos(n)*e.r,Math.sin(n)*e.r])}t.push(e.x,e.y,e.z,0,0,0,[e.sx,e.sy,e.sz]),t.lathe(0,0,0,a,i,{sharp:!1}),t.pop(),d(t,n,r,e.r*.5,1.25/e.r,e.look.seed%997,e.x,e.look)}else{let t=e.pts[e.pts.length>>1],n=s(t[0],t[2]),r=n.count,i=n.i.length,a=[],o=[],c=Math.max(2,Math.round(Math.hypot(e.pts[1][0]-e.pts[0][0],e.pts[1][1]-e.pts[0][1],e.pts[1][2]-e.pts[0][2])/(e.rs[0]*.45))),l=new di(e.pts.map(e=>new U(...e))),u=(e.pts.length-1)*Math.min(c,7);for(let t=0;t<=u;t++){let n=t/u,r=l.getPoint(n),i=n*(e.pts.length-1),s=Math.min(i|0,e.pts.length-2);a.push([r.x,r.y,r.z]),o.push(e.rs[s]+(e.rs[s+1]-e.rs[s])*(i-s))}n.tube(a,e=>o[e],e.look.vent?12:26),d(n,r,i,e.look.vent?.5:e.rs[1]*.62,.8/e.rs[1],e.look.seed%997,t[0],e.look)}for(let e of i.values()){let t=new Pr(e.geometry(),r);t.userData.still=!0,t.renderOrder=-2,o.add(t)}return o}var Ou=(e,t,n,r,i=0)=>i?[[e+i,n],[t-i,n],[t,n+i],[t,r-i],[t-i,r],[e+i,r],[e,r-i],[e,n+i]]:[[e,n],[t,n],[t,r],[e,r]],ku=(e,t,n,r)=>Array.from({length:r},(i,a)=>{let o=(a+.5)/r*Math.PI*2-Math.PI/2;return[e+Math.cos(o)*n,t+Math.sin(o)*n]}),Au=(e,t,n=1.8)=>({kind:`door`,at:[e,t],w:n,b:0,t:2.45}),ju=(e,t,n,r=.85,i=2.9)=>({kind:`window`,at:[e,t],w:n,b:r,t:i}),Mu=ku(0,-16,9,16),Nu=[{id:`hub`,name:`Arrivals`,poly:Ou(-6,6,-5,5,2),h:3.6,open:[Au(0,-5),Au(6,0),Au(-6,0),Au(0,5),ju(5,-4,1.5,.9,2.6),ju(-5,-4,1.5,.9,2.6)],wall:[.8,.8,.76],floor:[.23,.26,.28]},{id:`lounge`,name:`Observation Lounge`,poly:Mu,h:4.4,open:[Au(0,-7.17,2.2),...Mu.map((e,t)=>{let n=Mu[(t+1)%16];return[(e[0]+n[0])/2,(e[1]+n[1])/2]}).filter(e=>e[1]<-11.6).map(e=>ju(e[0],e[1],3.16,.42,3.95))],wall:[.72,.73,.7],floor:[.3,.2,.13],wood:1},{id:`lab`,name:`Marine Laboratory`,poly:Ou(8,20,-5,5),h:3.4,open:[Au(8,0),Au(15,5),ju(11.4,-5,4.2),ju(16.8,-5,4.2),ju(20,0,5)],wall:[.86,.88,.88],floor:[.4,.44,.46]},{id:`control`,name:`Control Room`,poly:Ou(11,21,8,17),h:3.4,open:[Au(15,8),ju(21,11,2.6),ju(21,14.4,2.6)],wall:[.34,.38,.42],floor:[.14,.16,.18]},{id:`dock`,name:`Docking Bay`,poly:Ou(-9,9,8,26),h:6,open:[Au(0,8,2.2),Au(-9,16.5),Au(9,23),ju(-4.4,26,5.5,1.2,4),ju(4.4,26,5.5,1.2,4)],wall:[.62,.65,.66],floor:[.22,.24,.26],pool:[-4,4,13,21]},{id:`airlock`,name:`Airlock`,poly:Ou(-14,-10.5,14,19),h:2.9,open:[Au(-10.5,16.5),{...Au(-14,16.5),kind:`hatch`}],wall:[.7,.52,.2],floor:[.2,.2,.2]},{id:`equipment`,name:`Equipment Room`,poly:Ou(11,19,20,27),h:3.2,open:[Au(11,23),ju(19,23.5,2.4)],wall:[.6,.64,.62],floor:[.2,.23,.24]},{id:`quarters`,name:`Living Quarters`,poly:Ou(-20,-8,-5,5),h:3.1,open:[Au(-8,0),Au(-16,5),ju(-11.4,-5,3.4,.9,2.5),ju(-17,-5,2.6,.9,2.5),ju(-20,-1.4,3,.9,2.5)],wall:[.8,.72,.6],floor:[.33,.22,.14],wood:1},{id:`maintenance`,name:`Maintenance`,poly:Ou(-20,-12,7,13),h:3,open:[Au(-16,7)],wall:[.42,.45,.44],floor:[.16,.17,.17]},...[[`t1`,[-1.15,1.15,-7.17,-5]],[`t2`,[6,8,-1.1,1.1]],[`t3`,[13.9,16.1,5,8]],[`t4`,[-1.2,1.2,5,8]],[`t5`,[-10.5,-9,15.4,17.6]],[`t6`,[9,11,21.9,24.1]],[`t7`,[-8,-6,-1.1,1.1]],[`t8`,[-17.1,-14.9,5,7]]].map(([e,t])=>({id:e,link:1,poly:Ou(...t),h:2.6,open:[],wall:[.62,.65,.65],floor:[.2,.22,.24]}))],Pu=[1,.86,.68],Fu=[.72,.9,1],Iu=[1,.58,.24],Lu=[.3,.85,.9],Ru=(e,t,n,r,i,a,o)=>({room:e,p:[t,-20+n,r],c:i.map(e=>e*a),reach:o}),zu=[Ru(`hub`,0,3.3,0,Pu,.75,9),Ru(`hub`,0,1.2,0,Lu,.35,4),Ru(`hub`,-4.4,3,2.8,Pu,.35,6),Ru(`hub`,4.4,3,2.8,Pu,.35,6),Ru(`lounge`,0,3.9,-16,Pu,.42,12),Ru(`lounge`,-5.5,2.4,-10.6,Iu,.42,6),Ru(`lounge`,5.5,2.4,-10.6,Iu,.42,6),Ru(`lounge`,0,.5,-20.5,Lu,.12,6),Ru(`lab`,11,3.1,0,Fu,.65,8),Ru(`lab`,17,3.1,0,Fu,.65,8),Ru(`lab`,9.2,1.7,3.6,Lu,.5,4),Ru(`control`,16,3.1,12.5,Fu,.32,9),Ru(`control`,14,1.4,15.8,Lu,.5,5),Ru(`control`,18,1.4,15.8,Lu,.5,5),Ru(`dock`,-5.5,5.4,11,Fu,.75,11),Ru(`dock`,5.5,5.4,11,Fu,.75,11),Ru(`dock`,-5.5,5.4,23,Pu,.75,11),Ru(`dock`,5.5,5.4,23,Pu,.75,11),Ru(`dock`,0,-1.2,17,Lu,.9,8),Ru(`airlock`,-12.2,2.6,16.5,Iu,.7,6),Ru(`equipment`,15,2.9,23.5,Fu,.75,8),Ru(`equipment`,12.2,2.4,26,Pu,.3,5),Ru(`quarters`,-11,2.7,1.5,Pu,.6,7),Ru(`quarters`,-17.5,2.7,1,Iu,.5,6.5),Ru(`quarters`,-13.4,1.6,4.4,Pu,.35,4),Ru(`maintenance`,-16,2.7,10,Fu,.55,7),Ru(`maintenance`,-19,1.3,12,Iu,.6,4),...[`t1`,`t2`,`t3`,`t4`,`t5`,`t6`,`t7`,`t8`].map(e=>{let t=Nu.find(t=>t.id===e).poly;return Ru(e,(t[0][0]+t[2][0])/2,2.4,(t[0][1]+t[2][1])/2,Fu,.4,4)})],Bu={box:[[14,0,2.6,.55],[9.3,4.45,1.1,.5],[18.6,4.3,1.2,.65],[19.4,-3.9,.5,.9],[11.4,4.5,.75,.45],[16,15.3,4.2,.55],[12,12.6,.55,1.6],[16,16.8,4.9,.3],[-7.9,11,.8,1.6],[7.9,11.2,.8,1.9],[-7.8,23.6,.9,1.5],[6.7,9,1.2,.7],[-5.6,25.2,1.6,.5],[15.4,26.4,3.2,.55],[18.4,21.4,.5,1],[14.6,20.5,2.4,.45],[15,23.6,1.1,.45],[-18.8,3.5,1.15,1.35],[-13,4.45,1.7,.5],[-11.6,-2.6,.95,.6],[-19.2,-3.9,.7,.9],[-9.4,4.3,.9,.6],[-9,-3.6,.6,1],[-18.8,10.6,1,1.9],[-13.2,10.4,.8,1.7],[-16,12.5,1.8,.4],[-12.3,14.4,1.1,.35]],round:[[0,0,1.05],[-3.9,-13.4,.5],[3.9,-13.4,.5],[0,-22.6,.4],[-4.3,3.4,.45],[4.3,3.4,.45],[0,-15.4,1.25],[-13.9,.4,.85]],arc:[[0,-16,4.6,.55,1.05,.5],[0,-16,4.6,2.09,2.59,.5]]},Vu=[...Bu.round.filter(e=>e[2]>0),...Bu.arc.flatMap(([e,t,n,r,i,a])=>{let o=[];for(let s=r;s<=i+.01;s+=.1)o.push([e+Math.cos(s)*n,t+Math.sin(s)*n,a]);return o})];function Hu(e){let t=e.poly,n=[],r=0;for(let e=0;e<t.length;e++){let n=t[e],i=t[(e+1)%t.length];r+=n[0]*i[1]-i[0]*n[1]}for(let i=0;i<t.length;i++){let a=t[i],o=t[(i+1)%t.length],s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=[(o[0]-a[0])/s,(o[1]-a[1])/s],l=r>0?[-c[1],c[0]]:[c[1],-c[0]],u=[];for(let t of e.open){let e=t.at[0]-a[0],n=t.at[1]-a[1],r=e*c[0]+n*c[1];Math.abs(e*l[0]+n*l[1])<.3&&r>0&&r<s&&u.push({...t,s:r})}n.push({a,b:o,L:s,d:c,n:l,open:u.sort((e,t)=>e.s-t.s)})}return n}var Uu=(e,t)=>Nu.some(n=>!n.link&&n.open.some(n=>n.kind===`door`&&Math.hypot(n.at[0]-e,n.at[1]-t)<.9)),Wu=Nu.flatMap(e=>Hu(e).flatMap(t=>{let n=t.open.filter(e=>e.kind===`door`);if(e.link&&Uu((t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2))return[];let r=[],i=0;for(let e of[...n,{s:t.L+9,w:18}]){let n=Math.min(e.s-e.w/2,t.L);n>i+.01&&r.push([t.a[0]+t.d[0]*i,t.a[1]+t.d[1]*i,t.a[0]+t.d[0]*n,t.a[1]+t.d[1]*n]),i=e.s+e.w/2}return r})),Gu={x0:-4,x1:4,z0:13,z1:21,y:-20.35};Wu.push([-4.15,12.85,4.15,12.85],[-4.15,12.85,-4.15,21.15],[4.15,12.85,4.15,21.15],[-4.15,21.15,4.15,21.15]);function Ku(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o[1]>n!=s[1]>n&&t<(s[0]-o[0])*(n-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r}var qu=(e,t)=>Nu.find(n=>Ku(n.poly,e,t))??null;function Ju(e,t=.34){let n=!1;for(let r=0;r<3;r++){let r=!1,i=(t,i,a,o)=>{a<o&&a>1e-6&&(e.x+=t/a*(o-a),e.z+=i/a*(o-a),r=n=!0)};for(let[n,r,a,o]of Wu){let s=a-n,c=o-r,l=Math.max(0,Math.min(1,((e.x-n)*s+(e.z-r)*c)/(s*s+c*c))),u=e.x-n-s*l,d=e.z-r-c*l;i(u,d,Math.hypot(u,d),t)}for(let[a,o,s,c]of Bu.box){let l=e.x-a,u=e.z-o,d=Math.max(-s,Math.min(s,l)),f=Math.max(-c,Math.min(c,u));if(d===l&&f===u){let i=s-Math.abs(l),a=c-Math.abs(u);i<a?e.x+=Math.sign(l||1)*(i+t):e.z+=Math.sign(u||1)*(a+t),r=n=!0}else i(l-d,u-f,Math.hypot(l-d,u-f),t)}for(let[n,r,a]of Vu)i(e.x-n,e.z-r,Math.hypot(e.x-n,e.z-r),a+t);if(!r)break}return n}var Yu=[{id:`sub`,at:[0,12.3],r:1.7,label:`Board the Petrel`},{id:`sub`,at:[4.7,17],r:1.4,label:`Board the Petrel`},{id:`sub`,at:[-4.7,17],r:1.4,label:`Board the Petrel`},{id:`dive`,at:[0,21.9],r:1.7,label:`Dive from the moon pool`},{id:`airlock`,at:[-12.6,16.5],r:1.5,label:`Cycle the airlock`},{id:`journal`,at:[14,-1.1],r:1.5,label:`Open the field journal`},{id:`journal`,at:[14,1.1],r:1.5,label:`Open the field journal`},{id:`map`,at:[0,0],r:1.9,label:`Study the chart`},{id:`map`,at:[16,14.3],r:1.5,label:`Study the chart`},{id:`watch`,at:[0,-22.6],r:1.5,label:`Look through the long glass`},{id:`rest`,at:[-17.3,2.4],r:1.5,label:`Rest until the light changes`},{id:`documentary`,at:[12.9,12.6],r:1.5,label:`Start documentary mode`},{id:`log:mess`,at:[-11.6,-1.6],r:1.3,label:`Read the note on the table`},{id:`log:pump`,at:[-14.4,10.4],r:1.3,label:`Read the pump tag`},{id:`log:locker`,at:[14.6,21.4],r:1.3,label:`Open locker 6`}],Xu=[{id:`welcome`,at:[-2.35,1.95,4.86],yaw:Math.PI,w:1.9,h:1.07},{id:`conditions`,at:[2.35,1.95,4.86],yaw:Math.PI,w:1.9,h:1.07},{id:`map`,at:[16,2.05,16.62],yaw:Math.PI,w:3.2,h:1.8},{id:`population`,at:[13,2.05,16.62],yaw:Math.PI,w:2.4,h:1.35},{id:`sub`,at:[19,2.05,16.62],yaw:Math.PI,w:2.4,h:1.35},{id:`sightings`,at:[11.14,1.95,12.6],yaw:Math.PI/2,w:2.4,h:1.35},{id:`species`,at:[12.6,2,4.86],yaw:Math.PI,w:2.2,h:1.24},{id:`conditions`,at:[17.6,2,4.86],yaw:Math.PI,w:1.9,h:1.07},{id:`sub`,at:[-2.9,1.95,8.14],yaw:0,w:1.9,h:1.07},{id:`sightings`,at:[-13,1.95,4.86],yaw:Math.PI,w:1.7,h:.96},{id:`species`,at:[-4.1,2,-8.35],yaw:-.42,w:1.7,h:.96}],Zu=Math.PI*2;function Qu(e,t,n,r,i,a,o,s){let c=[n.toArray()],l=n.clone(),u=r.clone(),d=s.steps??3;for(let e=0;e<d;e++)u.x+=t.range(-1,1)*s.bend,u.y+=t.range(-.3,1)*s.bend*s.rise,s.flat||(u.z+=t.range(-1,1)*s.bend),u.normalize(),l.addScaledVector(u,a/d),c.push(l.toArray());if(e.tube(c,e=>i*(1-e/d*.35),o?s.seg:Math.max(3,s.seg-1),{caps:o===0,each:t=>{let n=1-(o-t/d)/s.depth,r=s.base,i=s.tip;e.color=r.map((e,t)=>e+(i[t]-e)*J(n)**2),e.aux=[.5+.5*J(l.y*s.open),(s.sway??0)*l.y,o===0?(s.glow??0)*(t/d):0,cu.polyp]}}),o>0)for(let n=0;n<s.fork;n++){let r=t.range(0,Zu),c=s.spread,d=u.clone().add(new U(Math.cos(r)*c,t.range(-.1,.4),s.flat?0:Math.sin(r)*c));s.flat&&(d.x=u.x+(n%2?1:-1)*c*t.range(.6,1.1)),Qu(e,t,l,d.normalize(),i*.68,a*s.shrink,o-1,s)}}function $u(e,t,n,r=t.length-1){let i=e.count;for(let i=0;i<=r;i++){let[a,o,s,c,l]=t[i],u=i/r,d=n(u);e.aux[1]=t[i][5]??e.aux[1];let f=Math.hypot(c,l)||1;e.vert(a-c/f*d,o,s-l/f*d,l/f,.35,-c/f,0,u),e.vert(a+c/f*d,o,s+l/f*d,l/f,.35,-c/f,1,u)}for(let t=0;t<r;t++){let n=i+t*2;e.quad(n,n+1,n+3,n+2)}}var ed=()=>new U(0,1,0),td=()=>new U,nd={acro:{scan:`acropora`,gain:1.7,near:6.5,build:(e,t,n)=>nd.stag.build(e,t,n)},elk:{scan:`elkhorn`,gain:1.5,near:12,build:(e,t,n)=>nd.stag.build(e,t,n)},stone:{stone:!0,build:(e,t,n)=>e.at(0,.4,0,()=>nd.rubble.build(e,t,n))},stag:{scan:`staghorn`,gain:1.5,near:6.5,size:[1.15,1.2,1.15],drop:.04,build(e,t,n){let r=n?5:8;for(let i=0;i<r;i++){let a=i/r*Zu+t.range(-.3,.3);Qu(e,t,td(),new U(Math.cos(a)*.9,.8,Math.sin(a)*.9).normalize(),.05,.34,n?1:2,{depth:3,bend:.22,rise:.8,fork:2,spread:.75,shrink:.72,seg:n?3:5,steps:n?1:2,open:1.6,base:[.62,.55,.5],tip:[1.25,1.22,1.15]})}}},table:{scan:`acropora`,gain:1.6,near:11,size:[2.1,1.05,2.1],build(e,t,n){e.set([.5,.45,.42],{surf:cu.polyp,ao:.5}).lathe(0,-.1,0,[[.26,0],[.14,.3],[.2,.52]],9,{sharp:!1});let r=n?14:30,i=(e,t)=>1+.12*Math.sin(e*3+1)+.07*Math.sin(e*7)+(t>1?.05*Math.sin(e*17):0);e.set([.55,.5,.48],{surf:cu.polyp,ao:.4}).lathe(0,.4,0,[[.1,0],[.7,.1],[1.15,.16]],r,{sharp:!1,wob:i}),e.set([1,1,1],{surf:cu.polyp}).lathe(0,.4,0,[[1.15,.16],[1.18,.2],[1.1,.235],[.6,.2],[0,.17]],r,{sharp:!1,wob:i})}},knob:{scan:`massive`,gain:1.5,near:7.5,size:[1.05,.8,1.05],drop:.25,build:(e,t,n)=>nd.brain.build(e,t,n)},lobes:{build(e,t,n){let r=n?7:15;for(let i=0;i<r;i++){let a=i*2.4,o=Math.sqrt(i/r)*.42,s=t.range(.15,.24)*(1.15-o*.6);e.set([.92,.92,.92],{surf:cu.polyp,ao:.75});let c=e.count;e.ball(Math.cos(a)*o,.1+(.42-o)*.55,Math.sin(a)*o,s,n?5:9,t.range(.8,1.1));for(let t=c;t<e.count;t++){let n=e.p[t*3+1];e.a[t*4]=J(.35+n*1.5)}}}},brain:{scan:`brainlive`,gain:1.5,near:7.5,size:[.8,.72,.8],drop:.13,build(e,t,n){e.set([1,1,1],{surf:cu.brain}),e.lathe(0,-.15,0,[[.5,0],[.62,.2],[.58,.42],[.42,.62],[.2,.73],[0,.76]],n?10:22,{sharp:!1,wob:(e,t)=>1+.06*Math.sin(e*2+t)})}},fan:{sway:1,build(e,t,n){Qu(e,t,td(),ed(),.034,.3,n?3:5,{depth:6,flat:!0,bend:.12,rise:.4,fork:2,spread:.62,shrink:.84,seg:3,steps:n?1:2,open:1,sway:.18,base:[.7,.7,.7],tip:[1.1,1.1,1.1]})}},tubes:{build(e,t,n){for(let r=0;r<7;r++){let i=r*2.1+t.range(-.4,.4),a=t.range(.22,.95),o=t.range(.06,.24),s=Math.cos(i)*o,c=Math.sin(i)*o,l=t.range(.045,.085);e.at(s,-.05,c,()=>{e.set([.85,.85,.85],{surf:cu.polyp,ao:.8}).lathe(0,0,0,[[l*.7,0],[l*.95,a*.3],[l*.86,a*.6],[l*1.1,a],[l*.9,a+.02],[l*.62,a-.02]],n?6:11,{sharp:!1,wob:(e,t)=>1+.12*Math.sin(e*2+r+t*1.3)+.06*Math.sin(e*5+t)}),e.set([.12,.1,.12]).lathe(0,0,0,[[l*.62,a-.02],[0,a-.16]],n?6:11)},0,Math.sin(i)*.28,-Math.cos(i)*.28)}}},barrel:{build(e,t,n){let r=(e,t)=>1+.1*Math.sin(e*11+Math.sin(e*2)*2)+.09*Math.sin(e*2+t*.7);e.set([1,1,1],{surf:cu.polyp,ao:.85}).lathe(0,-.1,0,[[.34,0],[.5,.35],[.5,.75],[.36,1.02],[.3,1.05],[.25,.98]],n?12:30,{sharp:!1,wob:r}),e.set([.1,.06,.07],{ao:.5}).lathe(0,-.1,0,[[.25,.98],[.17,.7],[0,.6]],n?12:30,{wob:r})}},leafc:{build(e,t,n){let r=n?6:13,i=n?5:12,a=n?2:5;for(let t=0;t<r;t++){let n=t/r,o=t*2.4,s=.52-n*.27,c=.28+n*.95,l=.02+n*.12,u=(e,n)=>{let r=(e/i-.5)*2,u=o+r*1.5*.5,d=n/a,f=.03+d*s*(1-.32*r*r)*(1+.05*Math.sin(r*9+t));return[Math.cos(u)*f,l+f*c*(1-.3*d)+.12*r*r*d*s+d*d*.035*s*Math.sin(r*11+t*2),Math.sin(u)*f]};for(let t of[1,-1]){e.set(t>0?[1,1,1]:[.8,.76,.74],{surf:cu.polyp});let n=e.count;for(let n=0;n<=a;n++)for(let r=0;r<=i;r++){let i=u(r,n),o=u(r+.5,n),s=u(r-.5,n),c=u(r,n+.5),l=u(r,Math.max(0,n-.5)),d=o.map((e,t)=>e-s[t]),f=c.map((e,t)=>e-l[t]),p=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],m=Math.hypot(...p)||1,h=(p[1]<0?-1:1)/m;e.aux=[(t>0?.55:.4)+.45*n/a,0,0,cu.polyp],e.vert(i[0],i[1]+t*.012,i[2],p[0]*h*t,t>0?p[1]*h:.05,p[2]*h*t)}for(let r=0;r<a;r++)for(let a=0;a<i;a++){let o=n+r*(i+1)+a;t>0?e.quad(o,o+1,o+i+2,o+i+1):e.quad(o,o+i+1,o+i+2,o+1)}}}}},fingers:{build(e,t,n){for(let r=0;r<(n?9:22);r++){let i=r*2.4,a=Math.sqrt(r/22)*.42,o=t.range(.16,.36)*(1.2-a);e.set([.75,.75,.75],{surf:cu.polyp,ao:.6}),e.tube([[Math.cos(i)*a,-.05,Math.sin(i)*a],[Math.cos(i)*a*1.15,o*.6,Math.sin(i)*a*1.15],[Math.cos(i)*a*1.25,o,Math.sin(i)*a*1.25]],e=>[.05,.062,.05][e],n?4:6,{each:t=>{let n=.6+t*.27;e.color=[n,n,n],e.aux[0]=.45+t*.27}})}}},anemone:{sway:1,build(e,t,n){e.set([.55,.3,.38],{ao:.7}).lathe(0,-.05,0,[[.16,0],[.13,.12],[.24,.2],[0,.22]],10,{sharp:!1});for(let r=0;r<(n?26:74);r++){let i=r*2.399,a=Math.sqrt(r/74)*.24,o=a*1.7,s=.2+t.range(.12,.24);e.tube([[Math.cos(i)*a,.17,Math.sin(i)*a],[Math.cos(i)*(a+o*.3),s*.85,Math.sin(i)*(a+o*.3)],[Math.cos(i)*(a+o*.62),s+.02-a*.2,Math.sin(i)*(a+o*.62)]],e=>[.017,.016,.02][e],n?3:4,{each:t=>{let n=t/2;e.color=[.8+n*.5,.75+n*.4,.75+n*.55],e.aux=[.6+n*.4,n*.16,n*.05,0]}})}}},kelp:{sway:1,two:!0,build(e,t,n){let r=n?2:4;if(!n)for(let n=0;n<17;n++){let r=n*2.4+t.range(-.3,.3),i=t.range(.01,.027),a=t.range(.012,.026),o=t.range(.8,1.3);e.set([.44*o,.31*o,.14*o],{surf:0,ao:.95}),e.tube([[0,a,0],[Math.cos(r)*i*.45,a*.85,Math.sin(r)*i*.45],[Math.cos(r+.2)*i*.85,a*.35,Math.sin(r+.2)*i*.85],[Math.cos(r)*i,-.004,Math.sin(r)*i]],e=>[.0024,.002,.0015,8e-4][e],4,{caps:!1})}for(let i=0;i<r;i++){let r=i*2.4+.5,a=t.range(0,6),o=n?7:13,s=[1,.93,.7,.46][i]*t.range(.95,1),c=s>.85,l=.008+i*.006,u=e=>[Math.cos(r+e*2.6)*l*(.4+e*1.6)+Math.sin(e*5+a)*.02*e,e*s,Math.sin(r+e*2.6)*l*(.4+e*1.6)+Math.cos(e*4.3+a)*.02*e],d=e=>(e*s)**1.5*2.4+(c?Y(.86,1,e)*2.6:0),f=[];for(let e=0;e<=o;e++)f.push(u(e/o));e.tube(f,e=>55e-5*(1.3-e/o*.6),3,{caps:!1,each:t=>{let n=t/o;e.color=[.25+.14*n,.2+.14*n,.06],e.aux=[.6+.3*n,d(n),0,0]}});let p=Math.round((n?21:46)*s);for(let r=1;r<=p;r++){let a=(r-.4+t.range(-.3,.3))/p;if(a<.34&&t.next()<.75)continue;let o=u(a),s=r*2.05+i+t.range(-.5,.5),l=c?Y(.84,.97,a):0,f=t.range(.032,.056)*(.7+.4*a)*(1+l*.55),m=f*(n?.15:.115),h=Math.cos(s),g=Math.sin(s),_=d(a),v=t.next()<.22?.62:1,y=(.6+.5*a)*v*t.range(.85,1.15),b=n?2:5,x=[],S=t.range(-.7,.7),C=t.range(.3,1.15)*(1-l*.8);e.set([(.33+.06*(1-v))*y,.27*y,.055*y],{surf:cu.leaf,ao:.5+.5*a});for(let e=0;e<=b;e++){let t=e/b,i=S*(.3+t)+(n?0:Math.sin(t*10+r)*.65*t);x.push([o[0]+h*f*t*.9,o[1]+f*(.22*t-C*t*t),o[2]+g*f*t*.9,-g+h*i,h+g*i,_+t*(.55+.4*a)])}$u(e,x,e=>m*Math.max(.05,e<.1?e*3:Math.min(1,.3+(e-.1)*5)*(1-e**3.2))),!n&&r%3==0&&(e.set([.36*y,.29*y,.08*y],{sway:_}),e.ball(o[0]+h*.0028,o[1]+8e-4,o[2]+g*.0028,.0013,7,1.9))}}}},grass:{sway:1,two:!0,build(e,t,n){for(let r=0;r<(n?9:24);r++){let r=t.range(0,Zu),i=Math.sqrt(t.next())*.32,a=t.range(.35,.95),o=t.range(-.2,.2),s=t.range(0,Zu),c=n?2:4,l=[],u=t.range(.7,1.15);e.set([u,u,u],{surf:cu.leaf});for(let e=0;e<=c;e++){let t=e/c;l.push([Math.cos(r)*i+o*t*t,a*t,Math.sin(r)*i+o*t*t*.5,Math.cos(s),Math.sin(s),t*t*.55*a])}e.aux[0]=.8,$u(e,l,e=>.018*(1-e*e*.85)*(n?1.7:1))}}},broad:{sway:1,two:!0,build(e,t,n){for(let r=0;r<(n?6:11);r++){let i=r*2.4+t.range(-.3,.3),a=t.range(.5,1.1),o=t.range(.15,.5),s=n?3:6,c=[],l=t.range(.75,1.15);e.set([l,l,l],{surf:cu.leaf,ao:.85});for(let e=0;e<=s;e++){let t=e/s;c.push([Math.cos(i)*(.03+o*t*t),a*(t-.22*t*t),Math.sin(i)*(.03+o*t*t),-Math.sin(i)+.25*Math.sin(t*9),Math.cos(i),t*.4*a])}$u(e,c,e=>e<.2?.012:.085*Math.sin(Math.PI*(e*.86+.06))*(1+.16*Math.sin(e*26)))}}},whip:{sway:1,build(e,t,n){for(let r=0;r<5;r++){let i=t.range(0,Zu),a=t.range(.9,2),o=n?4:9,s=[];for(let e=0;e<=o;e++){let t=e/o;s.push([Math.cos(i)*(.05+.25*t)+Math.sin(t*9+r)*.05*t,a*t,Math.sin(i)*(.05+.25*t)+Math.cos(t*8+r)*.05*t])}e.tube(s,()=>.012,4,{each:t=>{e.color=[1,1,1],e.aux=[.8,(t/o)**2*.7,0,cu.polyp]}})}}},glass:{sway:1,build(e,t,n){for(let r=0;r<4;r++){let i=r*1.7,a=t.range(.35,.8),o=Math.cos(i)*.16,s=Math.sin(i)*.16;e.tube([[o*.4,0,s*.4],[o,a*.6,s],[o*1.1,a,s*1.1]],.014,5,{each:t=>{e.color=[.5,.55,.6],e.aux=[1,t*.05,0,0]}}),e.set([1,1,1],{glow:.5,sway:.12}).lathe(o*1.1,a-.02,s*1.1,[[.02,0],[.09,.09],[.1,.17],[.075,.22]],n?6:10,{sharp:!1}),e.set([1,1,1],{glow:2.4,sway:.12}).ball(o*1.1,a+.1,s*1.1,.035,6)}}},worms:{sway:1,build(e,t,n){for(let r=0;r<(n?9:20);r++){let r=t.range(0,Zu),i=Math.sqrt(t.next())*.4,a=t.range(.4,1.15),o=Math.cos(r)*i,s=Math.sin(r)*i,c=t.range(-.15,.15);e.tube([[o,-.05,s],[o+c*.5,a*.6,s],[o+c,a,s+c*.5]],.028,n?4:6,{each:()=>{e.color=[.78,.74,.66],e.aux=[.8,0,0,0]}}),e.set([1,.13,.08],{glow:.1,sway:.06}).lathe(o+c,a-.02,s+c*.5,[[.02,0],[.055,.08],[.03,.2],[0,.23]],6,{sharp:!1})}}},rubble:{build(e,t,n){for(let r=0;r<(n?5:12);r++){let r=t.range(0,Zu),i=Math.sqrt(t.next())*.7,a=t.range(.03,.12)*(1.1-i*.5),o=t.range(.75,1.1);e.set([o,o,o],{surf:cu.rock,ao:.7}),e.at(Math.cos(r)*i,a*.15,Math.sin(r)*i,()=>e.ball(0,0,0,a,n?4:5,t.range(.45,.8)),t.range(0,6),t.range(-.4,.4),t.range(-.4,.4),[1,1,t.range(.5,1)])}for(let r=0;r<(n?4:13);r++){let r=t.range(0,Zu),i=Math.sqrt(t.next())*.75,a=Math.cos(r)*i,o=Math.sin(r)*i,s=t.range(0,Zu),c=t.range(.07,.2),l=t.range(.9,1.5);e.set([l,l*.97,l*.9],{surf:cu.polyp,ao:.75}),e.tube([[a,.012,o],[a+Math.cos(s)*c*.5,t.range(.012,.05),o+Math.sin(s)*c*.5],[a+Math.cos(s+.4)*c,.015,o+Math.sin(s+.4)*c]],e=>[.017,.015,.009][e],n?3:4)}}},star:{build(e,t){e.set([1,1,1],{surf:cu.polyp}),e.ball(0,.03,0,.065,8,.6);for(let t=0;t<5;t++){let n=t/5*Zu,r=Math.cos(n),i=Math.sin(n);e.tube([[r*.03,.035,i*.03],[r*.12,.03,i*.12],[r*.21,.012,i*.21]],e=>[.045,.032,.012][e],6,{flat:.7})}}},urchin:{build(e,t,n){e.set([.6,.6,.6]).ball(0,.09,0,.09,8,.8);for(let t=0;t<(n?24:64);t++){let n=1-t/64*1.35,r=Math.sqrt(Math.max(1-n*n,0)),i=t*2.4;e.tube([[Math.cos(i)*r*.08,.09+n*.07,Math.sin(i)*r*.08],[Math.cos(i)*r*.26,.09+n*.25,Math.sin(i)*r*.26]],e=>e?.002:.007,3,{caps:!1})}}}},rd={lobes:[[.47,.42,.25],[.42,.4,.28],[.5,.42,.32],[.4,.33,.24]],knob:[[.44,.38,.24],[.42,.36,.28]],acro:[[.5,.4,.25],[.44,.39,.28],[.55,.47,.34],[.42,.37,.4]],table:[[.42,.35,.22],[.46,.41,.29],[.38,.36,.26]],elk:[[.75,.62,.42],[.62,.55,.38]],stone:[[.4,.35,.29],[.34,.32,.28],[.44,.38,.3]],stag:[[.5,.38,.2],[.46,.42,.28],[.38,.36,.45],[.42,.43,.24]],brain:[[.5,.44,.24],[.44,.35,.22],[.36,.42,.27]],fan:[[.42,.2,.36],[.5,.33,.14],[.34,.22,.32]],tubes:[[.44,.37,.2],[.34,.27,.28],[.4,.29,.19]],barrel:[[.25,.15,.11],[.22,.17,.13]],leafc:[[.42,.32,.19],[.34,.36,.22],[.41,.29,.25]],fingers:[[.48,.39,.22],[.42,.43,.25],[.47,.36,.33],[.38,.33,.22]],anemone:[[.62,.48,.32],[.46,.54,.34],[.6,.42,.44]],grass:[[.2,.32,.09],[.25,.32,.11]],broad:[[.27,.13,.05],[.3,.22,.05],[.29,.1,.09]],whip:[[.55,.47,.31],[.52,.25,.14]],glass:[[.02,.6,.95],[.26,.28,.95],[.02,.88,.66]],star:[[.62,.22,.08],[.2,.26,.55],[.58,.42,.14]],urchin:[[.09,.07,.1],[.2,.07,.12]],rubble:[[.33,.29,.22],[.28,.25,.19],[.38,.34,.27]],kelp:[[1,1,1],[.88,1,.85],[1.08,.95,.85]],worms:[[1,1,1]]},id={lobes:[.4,.36,.52],acro:[.36,.38,.66],stag:[.34,.36,.68],fingers:[.72,.3,.36],fan:[.8,.16,.13],tubes:[.82,.6,.05],brain:[.36,.55,.22],anemone:[.78,.36,.55]};function ad(e,t){let n=new el(e.world.seed^40465),r={},i=[0,0,0];for(let e in nd)r[e]=[];let a=(e,t,i,a,o,s=0,c=1)=>{let l=id[e]&&c===1&&n.next()<.08?id[e]:n.pick(rd[e]),u=c*n.range(.86,1.14);return r[e].push([t,i,a,o,n.range(0,Zu),s,0,n.range(0,40),l[0]*u,l[1]*u,l[2]*u,null,0]),r[e].at(-1)},o=(e,t)=>Math.hypot(e,(t-6)*.86)>27,s=(t,n,r,i)=>e.dist(t,n+i+.15,r)>i*.55,c=(t,n,r,i,c=.04)=>{let l=e.height(n,r);o(n,r)&&s(n,l,r,Math.min(i*.4,.5))&&a(t,n,l-(t===`stone`?.42:c)*i,r,i)},l=(e,t)=>{let n=0;for(let[r,i,a]of Vc.reef.at)n=Math.max(n,1-Math.hypot(e-r,t-i)/a);return n},u=(e,t)=>{let n=0;for(let[r,i,a]of[[65,-87,14],[27,-98,11],[98,-62,12]])n=Math.max(n,1-Math.hypot(e-r,t-i)/a);return Y(0,.45,n)},d=new Map;for(let e of t)if(e.kind===`ball`&&e.look.reef){let t=e.r*Math.max(e.sx,e.sz)+1.4;for(let n=Math.floor((e.x-t)/4);n<=Math.floor((e.x+t)/4);n++)for(let r=Math.floor((e.z-t)/4);r<=Math.floor((e.z+t)/4);r++){let t=n*9999+r;d.has(t)||d.set(t,[]),d.get(t).push(e)}}let f=(e,t)=>{let n=9;for(let r of d.get(Math.floor(e/4)*9999+Math.floor(t/4))??[])n=Math.min(n,Math.hypot((e-r.x)/r.sx,(t-r.z)/r.sz)-r.r*.95);return n};for(let t=-70;t<150;t+=1.05)for(let r=-165;r<0;r+=1.05){let a=t+n.range(-.6,.6),o=r+n.range(-.6,.6);if(l(a,o)<=.02)continue;let s=e.height(a,o),d=u(a,o),p=wu(a,o,s)+d*1.5,m=nl(a*.19,o*.19,57)+nl(a*.43,o*.43,58)*.35,h=Y(-.02,.42,m+p*.42),g=Y(.3,.48,nl(a*.034,o*.034,113))*(1-d*.85);e.normal(a,o,i);{let e=nl(a*.075,o*.075,163)+nl(a*.31,o*.31,164)*.4;if(e>.3&&s<-7&&f(a,o)>.5&&n.next()<Y(.3,.62,e)*.8&&(c(`grass`,a,o,n.range(.35,.8)),n.next()<.8))continue}let _=f(a,o);if(_<-.2)continue;if(_<1.4){let e=n.next();e<.62-_*.25?(c(`rubble`,a,o,n.range(.7,1.6)),e<.2&&c(`stone`,a+n.range(-.5,.5),o+n.range(-.5,.5),n.range(.15,.5))):e>.86&&c(n.pick([`fingers`,`lobes`,`brain`,`fan`,`urchin`]),a,o,n.range(.3,.75));continue}if(n.next()>.05+d*.05){let e=n.next();e<.035+.09*Y(.1,.4,m)?c(`rubble`,a,o,n.range(.6,1.4)):e<.3*ll(a,o)?c(`rubble`,a,o,n.range(.7,1.7)):e>.985&&c(`stone`,a,o,n.range(.15,.5));continue}if(p<0||h<.12){let e=n.next();e<.05+.1*Y(-.1,.1,p)?c(`rubble`,a,o,n.range(.7,1.5)):e>.965?c(`stone`,a,o,n.range(.15,.55)):e>.955&&c(`star`,a,o,n.range(.7,1.2));continue}if(n.next()>.24+h*.68){n.next()<.22&&c(`rubble`,a,o,n.range(.7,1.3));continue}if(n.next()<g){c(n.next()<.6?`rubble`:`stone`,a,o,n.range(.3,1));continue}let v=nl(a*.075,o*.075,91)+(s+14)*.03,y=n.next(),b=(.35+.55*h)*n.range(.6,1.15);for(let e=0;e<3;e++)c(e?`rubble`:`stone`,a+n.range(-.35,.35)*e,o+n.range(-.35,.35)*e,b*n.range(.7,1.2));v>.22?c(y<.5?`acro`:y<.62?`table`:y<.72?`stag`:y<.77?`elk`:`fingers`,a,o,b*(y<.62?1.25:1)):v>-.18?c(y<.36?`brain`:y<.44||y<.62?`fingers`:y<.72?`acro`:y<.82?`fan`:y<.9?`tubes`:`anemone`,a,o,b*(y<.3?1.2:.9)):c(y<.2?`tubes`:y<.225?`barrel`:y<.54?`fan`:y<.66?`fingers`:y<.8?`whip`:`brain`,a,o,b),n.next()<.1&&c(`urchin`,a+n.range(-.6,.6),o+n.range(-.6,.6),n.range(.6,1.1))}for(let r of t){if(!r.look.reef)continue;let t=nl(r.kind===`ball`?r.x*.13:r.pts[0][0],r.kind===`ball`?r.z*.13:r.pts[0][2],211),i=t>.12?[`acro`,`acro`,`stag`,`fingers`,`acro`]:t>-.12?[`lobes`,`brain`,`fingers`,`lobes`,`acro`]:[`stag`,`stag`,`fingers`,`lobes`,`elk`],o=t>0?[`brain`,`lobes`,`fingers`,`leafc`,`lobes`]:[`lobes`,`leafc`,`knob`,`brain`,`fingers`],s=[`fan`,`tubes`,`leafc`,`fan`,`whip`,`anemone`,`tubes`,`barrel`],c=(e,t,r,c,l,u,d=.7)=>a(n.pick(d>.95?i:d>.5?o:s.slice(0,7)),e,t,r,u,J(c*.7,-.8,.8));if(r.kind===`ball`){let t=r.look.bed??.6,c=r.r*r.r*(.6+.4*r.sy),l=[],u=(t,i)=>{let a=n.range(0,Zu),o=Math.asin(n.range(Math.sin(t),Math.sin(i))),s=Math.cos(o),c=r.x+Math.cos(a)*s*r.r*r.sx,l=r.y+Math.sin(o)*r.r*r.sy,u=r.z+Math.sin(a)*s*r.r*r.sz;if(l<e.height(c,u)+.08)return null;let d=Math.cos(a)*s/r.sx,f=Math.sin(o)/r.sy,p=Math.sin(a)*s/r.sz,m=Math.hypot(d,f,p);return[c,l,u,d/m,f/m,p/m]},f=(e,t,n)=>{for(let i of d.get(Math.floor(e/4)*9999+Math.floor(n/4))??[])if(i!==r&&Math.hypot((e-i.x)/i.sx,(t-i.y)/i.sy,(n-i.z)/i.sz)<i.r*.93)return!0;return!1},p=(e,t,n,i,o)=>{let s=a(e,t[0]-t[3]*o*n,t[1]-t[4]*o*n,t[2]-t[5]*o*n,n,J(t[3]/Math.max(t[4],.35)*i,-1.4,1.4));return s[6]=J(t[5]/Math.max(t[4],.35)*i,-1.4,1.4),s[11]=r,s};for(let e=0,a=c*(5+15*t),d=0;e<a&&d<a*3;d++){let a=u(.05,1.5);if(!a||f(a[0],a[1],a[2]))continue;if(nl(a[0]*.33,a[2]*.33,23)<-.28+(1-t)*.22){e+=.5;continue}let c=n.next()<.6,d=a[4]>.8?i:a[4]>.45?o:s,m=c?d[0]:n.pick(d),h=m===`lobes`||m===`brain`||m===`knob`,g=(.24+.8*n.next()**1.8)*(m===`barrel`?.6:h?.8:1)*Math.min(1,.45+r.r*.4);l.some(e=>Math.hypot(a[0]-e[0],a[1]-e[1],a[2]-e[2])<(g+e[3])*.31)||(l.push([a[0],a[1],a[2],g]),e++,p(m,a,g,m===`fan`||m===`whip`?.55:m===`tubes`?.5:m===`barrel`?.1:h?.6:.85,h?.16:.08))}}else for(let t=0;t<r.pts.length-1;t++){let i=r.pts[t],a=r.pts[t+1],o=new U(a[0]-i[0],a[1]-i[1],a[2]-i[2]).normalize(),s=new U;for(let l=0;l<30;l++){let l=n.next(),u=(r.rs[t]+(r.rs[t+1]-r.rs[t])*l)*1;s.set(n.range(-1,1),n.range(-.7,1.3),n.range(-1,1)).addScaledVector(o,-s.dot(o)).normalize();let d=i[0]+(a[0]-i[0])*l+s.x*u,f=i[1]+(a[1]-i[1])*l+s.y*u,p=i[2]+(a[2]-i[2])*l+s.z*u;if(!(s.y<-.15||nl(d*.35+f*.3,p*.35,19)<-.12||f<e.height(d,p)+.1)){let e=c(d,f-.05,p,s.x,s.z,n.range(.35,.8),s.y);e[5]=J(s.x/Math.max(s.y,.4)*.8,-1.2,1.2),e[6]=J(s.z/Math.max(s.y,.4)*.8,-1.2,1.2)}}}}for(let t=-215;t<-38;t+=3.1)for(let r=-105;r<105;r+=3.1){let i=t+n.range(-1.5,1.5),o=r+n.range(-1.5,1.5),l=0;for(let[e,t,n]of Vc.kelp.at)l=Math.max(l,1-Math.hypot(i-e,o-t)/n);if(l<=0)continue;let u=e.height(i,o),d=Y(.07,.22,Math.abs(nl(i*.026,o*.026,91)))*Y(0,.3,l);n.next()<d*.62&&u>-33&&s(i,u,o,.5)&&a(`kelp`,i,u-.2,o,(-u-n.range(.2,1.6))*(n.next()<.16?n.range(.4,.8):1),n.range(-.05,.05)),n.next()<.5*l+.1&&c(`broad`,i+n.range(-1.4,1.4),o+n.range(-1.4,1.4),n.range(.7,1.6)),n.next()<.3&&c(`grass`,i+n.range(-1.5,1.5),o+n.range(-1.5,1.5),n.range(.7,1.3)),n.next()<.06&&c(n.next()<.5?`urchin`:`star`,i,o,n.range(.8,1.4)),n.next()<.1&&c(`rubble`,i,o,n.range(1,2))}for(let e=-62;e<70;e+=1.7)for(let t=-52;t<74;t+=1.7){let r=e+n.range(-.8,.8),i=t+n.range(-.8,.8),a=il(r*.05,i*.05,13,3);if(!(l(r,i)>.1))if(a>.1)n.next()<Y(.1,.24,a)*.85&&c(`grass`,r,i,n.range(.6,1.25));else if(a<-.2&&n.next()<.035){let e=n.pick([`fingers`,`tubes`,`leafc`,`stag`]);for(let t=0;t<9;t++){let a=n.range(0,Zu),o=n.next()**.7*2.1;c(t<4?e:n.pick([`fan`,`whip`,`rubble`,`brain`,`fingers`,`rubble`,`urchin`]),r+Math.cos(a)*o,i+Math.sin(a)*o,n.range(.5,1.4)*(1.1-o*.2))}}else n.next()<.03&&c(n.next()<.7?`rubble`:`star`,r,i,n.range(.8,1.6))}for(let t=0;t<1500;t++){let t=n.range(-60,90),r=n.range(62,228),a=e.height(t,r);if(e.normal(t,r,i),e.biomeAt(t,r)!==`canyon`)continue;let o=n.next();i[1]<.55?o<.35&&c(`whip`,t,r,n.range(.6,1.3)):(a>-40?o<.3:o<.42)&&c(n.pick([`fan`,`tubes`,`rubble`,`whip`,`stone`,`rubble`]),t,r,n.range(.6,1.5))}for(let e of t){let t=e.kind===`ball`?[e.x,e.z,e.r*Math.max(e.sx,e.sz)]:null;if(!t)continue;let r=Math.min(9,2+t[2]*1.6);for(let e=0;e<r;e++){let e=n.range(0,Zu),r=t[2]*n.range(.85,1.25)+n.next()**2*1.6;c(n.next()<.62?`stone`:`rubble`,t[0]+Math.cos(e)*r,t[1]+Math.sin(e)*r,n.next()**2*.65+.14)}}for(let t=0;t<2600;t++){let t=n.range(-60,90),r=n.range(62,228),a=e.height(t,r);if(e.biomeAt(t,r)!==`canyon`)continue;let o=Math.max(e.height(t+4,r),e.height(t-4,r),e.height(t,r+4),e.height(t,r-4))-a;e.normal(t,r,i),i[1]>.62&&o>2.2&&c(n.next()<.7?`stone`:`rubble`,t,r,n.next()**2*.75+.15)}for(let t of Nu)if(!t.link){let r=t.poly.length>8?t.poly.filter((e,t)=>t%4==1):t.poly.length===8?t.poly.filter((e,t)=>t%2):t.poly;for(let[t,i]of r)for(let r=0;r<6;r++){let r=n.range(0,Zu),o=n.range(.7,1.7),s=t+Math.cos(r)*o,c=i+Math.sin(r)*o,l=n.pick([`rubble`,`rubble`,`stone`,`fingers`,`fan`,`grass`,`urchin`]),u=n.range(.25,.7);a(l,s,e.height(s,c)-(l===`stone`?.42:.04)*u,c,u)}}for(let t=0;t<1500;t++){let t=n.range(0,230),r=n.range(195,350);e.biomeAt(t,r)!==`twilight`||nl(t*.05,r*.05,8)<0||c(n.next()<.6?`glass`:n.next()<.5?`whip`:`rubble`,t,r,n.range(.6,1.8))}for(let e=0;e<240;e++){let e=n.range(0,Zu),t=3+n.next()**2*26,r=71+Math.cos(e)*t,i=389+Math.sin(e)*t;c(n.next()<.66?`worms`:`rubble`,r,i,n.range(.7,1.6))}for(let[e,t,r,i]of[[-5,69.4,9,110],[21,72.6,9,110],[8,58,15,46]])for(let a=0;a<i;a++){let i=n.range(0,Zu),a=Math.sqrt(n.next())*r,o=e+Math.cos(i)*a,s=t+Math.sin(i)*a;nl(o*.3,s*.3,77)<-.05||c(n.pick([`fan`,`fan`,`whip`,`tubes`,`fingers`,`stone`,`rubble`,`grass`,`grass`]),o,s,n.range(.6,1.7))}for(let r of t)if(r.kind===`ball`&&!r.look.reef&&Math.hypot(r.x-8,r.z-71)<24)for(let t=0;t<r.r*r.r*2;t++){let t=n.range(0,Zu),i=n.range(.25,1.4),o=Math.cos(i),s=r.x+Math.cos(t)*o*r.r*r.sx,c=r.z+Math.sin(t)*o*r.r*r.sz,l=r.y+Math.sin(i)*r.r*r.sy;l>e.height(s,c)+.2&&(a(n.pick([`fan`,`whip`,`tubes`,`fingers`,`leafc`]),s,l-.06,c,n.range(.4,1),Math.cos(t)*o*.3)[11]=r)}let p=new Map,m=(e,t)=>Math.floor(e/2)*5e3+Math.floor(t/2);for(let e of r.table)for(let t=-1;t<2;t++)for(let n=-1;n<2;n++){let r=m(e[0]+t*2,e[2]+n*2);p.has(r)||p.set(r,new Set),p.get(r).add(e)}let h={stag:.75,acro:.5,elk:.7,stone:.6,fingers:.55,tubes:.9,barrel:.8,fan:1.1,whip:1.6,leafc:.6,brain:.5,knob:.5,lobes:.4,anemone:.45,table:.62};for(let e in h)r[e]=r[e].filter(t=>{for(let n of p.get(m(t[0],t[2]))??[])if(n!==t&&Math.hypot(t[0]-n[0],t[2]-n[2])<n[3]*1.2+t[3]*.25&&t[1]<n[1]+.6*n[3]&&t[1]+h[e]*t[3]>n[1]+.5*n[3]&&(e!==`table`||t[3]<n[3]))return!1;return!0});return r}var od=class{constructor(e,t,n){bu(e),this.q=n,this.group=new cn,this.group.name=`flora`,this.kinds=[],this.T=16,this.sphere=new nr(new U,16);let r=e=>t.make({placed:!0,dust:0,...e}),i={still:r({}),sway:r({sway:1}),two:r({sway:1,twoSide:!0,lite:!0}),stone:r({dust:.35,stoneScale:.55})},a={},o=(e,t)=>{let n=e.size??[1,1,1],r=Hl(e.scan,t,(e,t,n,r)=>J(.28+t*1.35+Math.hypot(e,n)*.35));if(t){let e=r.attributes.color,t=[0,0,0];for(let n=0;n<e.count;n++)for(let r=0;r<3;r++)t[r]+=e.array[n*3+r]/e.count;let n=(t[0]+t[1]+t[2])/3;for(let t=0;t<e.array.length;t++)e.array[t]=.13+.23*Math.min(2,e.array[t]/n)}return r.scale(...n),e.drop&&r.translate(0,-e.drop,0),r},s=e=>{let t=Hl([`stoneB`,`stoneA`][e],1,(e,t)=>J(.75+t*.35)),n=t.attributes.aux;for(let e=0;e<n.count;e++)n.setZ(e,0),n.setW(e,cu.rock);return t.scale(1,.72,.9),t};for(let t in nd){let c=nd[t],l=e[t];if(!l.length)continue;let u=c.scan&&Al.shapes&&Al.pictures[c.scan],d=c.stone&&Al.shapes,f=new Map,p=t===`kelp`;l.forEach((e,t)=>{if(!p&&n.flora<1&&t*.618%1>n.flora||p&&n.flora<.6&&t%3==0)return;let r=Math.floor(e[0]/this.T)*1e3+Math.floor(e[2]/this.T),i=f.get(r);i||f.set(r,i={x:(Math.floor(e[0]/this.T)+.5)*this.T,z:(Math.floor(e[2]/this.T)+.5)*this.T,y0:1e9,y1:-1e9,d:[]}),i.y0=Math.min(i.y0,e[1]),i.y1=Math.max(i.y1,e[1]+(p?e[3]:e[3]*1.5)),i.d.push(e)});let m=[0,1].map(e=>{let n;if(u)n=o(c,e);else if(d)n=s(e);else{let r=new uu;if(c.build(r,new el(77+t.length*13+t.charCodeAt(0)),e),n=r.geometry(),t===`rubble`){let e=n.attributes.normal,t=n.attributes.aux;for(let n=0;n<e.count;n++){let r=e.getX(n)*.45,i=Math.abs(e.getY(n))*.45+.75,a=e.getZ(n)*.45,o=Math.hypot(r,i,a);e.setXYZ(n,r/o,i/o,a/o),t.setX(n,.95)}}}let f=new ra;f.index=n.index;for(let e in n.attributes)f.setAttribute(e,n.attributes[e]);let p=l.length,m=[4,4,3].map(e=>{let t=new Rr(new Float32Array(p*e),e);return t.setUsage(Ve),t});f.setAttribute(`iPos`,m[0]),f.setAttribute(`iRot`,m[1]),f.setAttribute(`iCol`,m[2]),f.instanceCount=0;let h=new Pr(f,u?a[c.scan]??=r({photo:!0,map:Al.pictures[c.scan],gain:c.gain}):d?i.stone:c.two?i.two:c.sway?i.sway:i.still);return h.frustumCulled=!1,h.userData.still=!0,h.name=t+e,h.renderOrder=-3+e*.5,this.group.add(h),{g:f,A:m,m:h,n:0,tris:n.index.count/3}});this.kinds.push({id:t,tiles:[...f.values()],lods:m,far:p?2.2:t===`stone`?.75:t===`grass`||t===`rubble`||t===`star`||t===`urchin`?.6:1,near:p?20:c.near??10})}this.last={x:1e9,y:0,z:0,dx:0,dy:0,dz:0}}fill(e,t){for(let n of this.kinds){if(t){for(let t of n.tiles)t.q=Math.hypot(t.x-e.x,t.z-e.z);n.tiles.sort((e,t)=>e.q-t.q)}let r=Math.min(this.q.floraFar*n.far,this.q.far);for(let e of n.lods)e.n=0;for(let i of n.tiles)if(!(Math.hypot(i.x-e.x,i.z-e.z)>r+11)){if(t){let e=this.sphere,n=(i.y1-i.y0)/2;if(e.center.set(i.x,(i.y0+i.y1)/2,i.z),e.radius=Math.hypot(12.5,n),!t.intersectsSphere(e))continue}for(let a of i.d){let i=Math.hypot(a[0]-e.x,a[1]-e.y>0||n.id===`kelp`?0:a[1]-e.y,a[2]-e.z);if(i>r)continue;let o=n.lods[i<n.near&&t?0:1],s=o.n++,c=o.A[0].array,l=o.A[1].array,u=o.A[2].array,d=Math.min(1,(r-i)/(r*.12));c[s*4]=a[0],c[s*4+1]=a[1],c[s*4+2]=a[2],c[s*4+3]=a[3]*(n.id===`kelp`?1:d),l[s*4]=a[4],l[s*4+1]=a[5],l[s*4+2]=a[6],l[s*4+3]=a[7],u[s*3]=a[8],u[s*3+1]=a[9],u[s*3+2]=a[10]}}for(let e of n.lods)e.g.instanceCount=e.n,e.m.visible=e.n>0,e.n&&e.A.forEach((t,n)=>{t.clearUpdateRanges(),t.addUpdateRange(0,e.n*[4,4,3][n]),t.needsUpdate=!0})}}update(e,t){let n=e.position,r=e.matrixWorld.elements,i=this.last;Math.hypot(n.x-i.x,n.y-i.y,n.z-i.z)<.6&&r[8]*i.dx+r[9]*i.dy+r[10]*i.dz>.9995||(Object.assign(i,{x:n.x,y:n.y,z:n.z,dx:r[8],dy:r[9],dz:r[10]}),this.fill(n,t))}};function sd(e,t,n){let r=new uu,i=[.34,.17,.09],a=[.42,.44,.43],o=[.62,.42,.1],s=[.09,.1,.11],c=new cn,l=new el(5),u={surf:cu.metal},d=(e,t,n)=>{for(let i=0;i<e;i++){let e=l.range(0,6.28),i=l.range(.3,1)*t;r.set(l.pick([[.62,.22,.26],[.6,.42,.14],[.3,.42,.22],[.42,.24,.48]]),{surf:cu.polyp,ao:.85}).ball(Math.cos(e)*i,l.range(0,n),Math.sin(e)*i,l.range(.05,.14),7,.7)}},f={buoy(){return r.set(s,u).lathe(0,0,0,[[.4,0],[.42,.18],[.2,.22],[0,.22]],14),r.tube([[0,.2,0],[.15,1.6,0],[.05,3.2,.1]],.014,5),r.set(o,u).ball(.05,3.5,.1,.34,16),r.set(s,u).lathe(.05,3.42,.1,[[.345,0],[.35,.03],[.345,.14]],16),d(5,.4,.2),[[.05,3.95,.1],[1,.3,.1],1.1,2.1]},frame(){r.set(a,u);for(let[e,t,n,i]of[[0,-.7,1.5,.05],[0,.7,1.5,.05],[-.7,0,.05,1.5],[.7,0,.05,1.5]])r.box(e,.28,t,n,.05,i,.01);for(let e of[-1,1])for(let t of[-1,1])r.box(e*.7,.12,t*.7,.05,.4,.05);r.set([.7,.7,.66]).at(1.1,.1,.3,()=>r.box(0,0,0,.3,.02,.4),.4,.2),d(14,.7,.3)},camera(){r.set(s,u);for(let e=0;e<3;e++){let t=e*2.09;r.tube([[Math.cos(t)*.6,0,Math.sin(t)*.6],[0,1.2,0]],.03,6)}r.at(0,1.35,0,()=>{r.set(o,u).box(0,0,0,.34,.3,.5,.03),r.set([.05,.12,.16],{glow:.2}).lathe(0,0,0,[[.12,.24],[.13,.33],[.1,.34],[0,.3]],14)},.6,1.3),d(5,.6,.2)},crate(){r.at(0,.36,0,()=>{r.set(o,u).box(0,0,0,1.4,.8,.9,.05),r.set(s);for(let e of[-1,1])r.box(e*.45,0,0,.07,.83,.93,.01);r.set(o,u).at(0,.44,-.5,()=>r.box(0,0,0,1.4,.06,.9),0,-1.1)},.4,.06,.08),r.set([.4,.36,.12],{sway:0});for(let e=0;e<14;e++){let t=e*.45;r.tube([[0,.9,0],[Math.cos(t)*.5,.75,Math.sin(t)*.4],[Math.cos(t)*.9,.02,Math.sin(t)*.75]],.03,5)}},lander(){r.set(a,u);for(let e=0;e<3;e++){let t=e*2.09+.3;r.tube([[Math.cos(t)*1.1,0,Math.sin(t)*1.1],[Math.cos(t)*.35,1.7,Math.sin(t)*.35]],.05,7),r.cyl(Math.cos(t)*1.1,-.05,Math.sin(t)*1.1,.24,.06,10)}return r.set(o,u).ball(0,1.75,0,.46,18),r.set(s,u).lathe(0,1.7,0,[[.47,0],[.49,.04],[.47,.1]],18),r.set(a,u).cyl(0,.7,0,.2,.7,12),r.tube([[.2,2.1,0],[.24,2.9,0]],.012,5),d(8,.9,.4),[[.24,3,0],[.3,.8,1],1.3,3.7]},lamppost(){return r.set(i,u).cyl(0,0,0,.32,.12,12),r.cyl(0,0,0,.05,2.7,8),r.set(s,u).lathe(0,2.7,0,[[.2,.3],[.24,.3],[.06,.46],[0,.46]],12),r.set([1,.75,.4],{glow:2}).ball(0,2.86,0,.11,10),d(6,.3,.3),[[0,2.86,0],[1,.62,.28],3.2,0]},wreck(){let e=[.66,.4,.1],t=e=>e<-1.4?.62+(e+2)*.55:e<.7?.98:Math.max(.22,.98-(e-.7)**1.6*.42);r.at(0,.85,0,()=>{r.set(e,u).at(0,0,-2,()=>r.lathe(0,0,0,[[.6,0],[.86,.35],[.96,.7],[.98,1.1]],26,{sharp:!1}),0,Math.PI/2),r.set(e,u).at(0,0,.55,()=>r.lathe(0,0,0,[[.98,0],[.95,.4],[.8,.95],[.5,1.5],[.24,1.9],[0,1.95]],26,{sharp:!1}),0,Math.PI/2),r.set([.3,.31,.29],u);for(let e=0;e<9;e++){let t=2+e*.36;r.at(0,0,-.18,()=>r.at(Math.cos(t)*.96,Math.sin(t)*.96,0,()=>r.box(0,0,0,.05,.36,1.55-e%3*.14,.01),0,0,t))}r.set(i,u);for(let e of[-1.55,-.92,-.45,.05,.55,1.15]){let n=t(e)+.02;r.tube(Array.from({length:27},(t,r)=>{let i=r/26*6.2832;return[Math.cos(i)*n,Math.sin(i)*n,e]}),.045,6,{caps:!1})}for(let e of[-1.55,-.92,.55])for(let n=0;n<22;n++){let i=n*.2856,a=t(e)+.05;r.ball(Math.cos(i)*a,Math.sin(i)*a,e+.09,.022,5)}r.set([.02,.03,.035]).at(0,0,-.9,()=>r.lathe(0,0,0,[[.94,0],[0,.02]],22),0,Math.PI/2),r.at(0,0,.53,()=>r.lathe(0,0,0,[[0,0],[.94,.02]],22),0,Math.PI/2),r.set(e,u);for(let e=0;e<6;e++){let t=.35+e*.36;r.at(Math.cos(t)*1.02,Math.sin(t)*1.02,-.78+e%2*.1,()=>r.box(.05,0,.12,.03,.3,.42+e%3*.14,.008),.55+e%3*.2,0,t)}r.set(s,u).at(0,0,-2,()=>r.lathe(0,0,0,[[.62,0],[.62,-.1],[.44,-.14],[.44,0]].reverse(),24),0,Math.PI/2),r.set([.1,.2,.22],{glow:.15}).at(0,0,-2.03,()=>r.ball(0,0,0,.44,18,1),0,0,0);for(let e of[-1,1])for(let n of[-1.25,.95])r.at(e*t(n)*.98,.12,n,()=>{r.set(i,u).lathe(0,0,0,[[.13,.02],[.19,.02],[.19,.08],[.13,.08]],14),r.set([.05,.1,.12]).lathe(0,0,0,[[.13,.05],[0,.06]],12)},0,0,-e*1.57);r.set(i,u).lathe(0,.93,-1.2,[[.36,0],[.38,.2],[.3,.2],[.3,.02],[0,.02]],18),r.at(.5,1.15,-1.2,()=>r.lathe(0,0,0,[[0,0],[.36,0],[.36,.06],[0,.1]],18),0,0,-1.25),r.set(a,u);for(let e of[-1,1]){r.tube([[e*.8,-.8,-1.9],[e*.95,-.96,-.9],[e*.95,-.96,1],[e*.7,-.75,1.9]],.08,8);for(let t of[-1.2,.8])r.tube([[e*.6,-.5,t],[e*.93,-.92,t]],.05,6)}for(let e=0;e<4;e++)r.at(0,0,2.2,()=>r.box(0,.42,0,.05,.5,.5,.01),0,0,e*1.571+.78);r.set(s,u).at(0,0,2.45,()=>{r.ball(0,0,0,.1,8);for(let e=0;e<3;e++)r.at(0,0,0,()=>r.box(0,.24,0,.13,.36,.03,.01),0,.3,e*2.09)}),r.set([.07,.07,.08]);for(let e=0;e<7;e++)r.tube([[l.range(-.5,.5),.5,-.4+e*.12],[l.range(-.3,.9),.1,-.2+e*.1],[l.range(.5,1.3),-.8,-.3+e*.16]],.018,5)},.5,.05,.2);for(let t=0;t<16;t++){let t=l.range(0,6.28),n=l.range(1.5,4);r.set(l.pick([e,i,a]),u).at(Math.cos(t)*n,.06,Math.sin(t)*n,()=>r.box(0,0,0,l.range(.12,.6),.03,l.range(.1,.45),.006),t,l.range(-.3,.3),l.range(-.3,.3))}return d(34,1.5,1.4),[[.5,2.3,-.6],[1,.72,.4],1.5,0]},phone(){r.set(a,u).cyl(0,0,0,.5,.1,14),r.cyl(0,0,0,.045,1.6,8);for(let e of[.8,1.2,1.6]){r.tube([[-.8,e,0],[.8,e,0]],.025,6);for(let t of[-.8,0,.8])r.set(s,u).ball(t,e,0,.085,10);r.set(a,u)}return r.set(s,u).box(.3,.2,.25,.5,.28,.34),d(5,.5,.3),[[.3,.42,.25],[.2,1,.5],.7,1.3]},chair(){r.set(a,u);for(let e of[-1,1])r.tube([[e*.28,0,.3],[e*.28,.9,-.28]],.02,6),r.tube([[e*.28,0,-.3],[e*.28,.48,.26]],.02,6);r.set([.2,.34,.36]).box(0,.47,0,.56,.03,.5),r.box(0,.8,-.24,.56,.3,.03),r.set([.7,.55,.2],{surf:cu.metal}).at(.55,.12,.3,()=>r.box(0,0,0,.3,.02,.2),.3,.5)}},p=qc.map(t=>{let i=e.height(t.at[0],t.at[1]),a=l.range(0,6.28),o;if(r.at(t.at[0],i-.04,t.at[1],()=>{o=f[t.kind]()},a),o){let e=Math.cos(a),r=Math.sin(a),s=[t.at[0]+e*o[0][0]+r*o[0][2],i+o[0][1],t.at[1]-r*o[0][0]+e*o[0][2]];n.add(s,o[1],o[2],o[3])}return t.kind===`wreck`?e.add({kind:`ball`,x:t.at[0],y:i+.8,z:t.at[1],r:1.4}):t.kind!==`frame`&&t.kind!==`chair`&&e.add({kind:`ball`,x:t.at[0],y:i+.7,z:t.at[1],r:.6}),{...t,p:[t.at[0],i+1,t.at[1]]}});{let t=e.height(216,-40),c=-6.5;r.at(216,0,-40,()=>{r.set(s,u).lathe(0,t-.2,0,[[1.3,0],[1.3,.7],[.5,.9],[0,.9]],16),r.tube(Array.from({length:24},(e,n)=>{let r=n/23;return[Math.sin(r*9)*.25*(1-r),t+.5+(c-t-.5)*r,Math.cos(r*7)*.2*(1-r)]}),.055,6),r.set(o,u).ball(0,c,0,.95,20),r.set(s,u).lathe(0,c-.14,0,[[.955,0],[.98,.04],[.98,.24],[.955,.28]],24),r.set(a,u).cyl(0,-5.6,0,.05,1.1,8);for(let[e,t]of[[-10,1.5],[-13.5,2.1],[-17.5,2.5],[-22,1.9]]){let n=(t,n,a)=>{r.set(i,u),r.tube(Array.from({length:29},(r,i)=>{let a=i/28*6.2832;return[Math.cos(a)*t,e+n,Math.sin(a)*t]}),a,6,{caps:!1})};n(t,0,.06),n(t*.8,-1.5,.05);for(let n=0;n<6;n++){let a=n*1.0472;r.set(s,u),r.tube([[0,e+1.3,0],[Math.cos(a)*t,e,Math.sin(a)*t]],.022,5),r.set(i,u).tube([[Math.cos(a)*t,e,Math.sin(a)*t],[Math.cos(a)*t*.8,e-1.5,Math.sin(a)*t*.8]],.03,5)}for(let n=0;n<44;n++){let n=l.range(0,6.28),i=l.next()<.4,a=(i?t*.8:t)+l.range(-.1,.1),o=i?-1.5:0;r.set(l.pick([[.86,.26,.32],[.9,.56,.16],[.42,.56,.24],[.56,.3,.66],[.92,.84,.66]]),{surf:cu.polyp,ao:.85}).ball(Math.cos(n)*a,e+o+l.range(-.12,.12),Math.sin(n)*a,l.range(.09,.3),7)}for(let n=0;n<26;n++){let n=l.range(0,6.28),i=t*l.range(.78,1.02),a=l.range(.8,2.6),o=l.range(-.3,.3);r.set(l.pick([[.34,.4,.12],[.44,.34,.1],[.24,.4,.18]]),{surf:cu.polyp,ao:.9}),r.tube([[Math.cos(n)*i,e,Math.sin(n)*i],[Math.cos(n)*i+o*.4,e-a*.5,Math.sin(n)*i+.1],[Math.cos(n)*i+o,e-a,Math.sin(n)*i]],e=>[.06,.05,.01][e],5)}}}),n.add([216,-4.45,-40],[1,.75,.4],2.6,0),r.set([1,.75,.4],{glow:2.4}).ball(216,-4.45,-40,.12,8),e.add({kind:`ball`,x:216,y:c,z:-40,r:1});for(let t of[-11,-14.5,-18.5,-23])e.add({kind:`ball`,x:216,y:t,z:-40,r:1.2})}for(let[t,i,a]of fl){let o=e.height(t,i);{let e=.62;r.set([.21,.145,.11],{surf:1}).lathe(t,o+a+.05,i,[[e*1.45,-.75],[e*1.22,-.3],[e*1.1,.3],[e*.92,.62],[e*.72,.58],[e*.6,.1]],13,{sharp:!1,wob:(e,n)=>1+.16*Math.sin(e*3+t+n)+.08*Math.sin(e*7+i)}),r.set([1,.24,.05],{glow:.9}).lathe(t,o+a+.12,i,[[e*.62,0],[0,.02]],11)}for(let n=0;n<5;n++){let n=l.range(0,6.28),s=o+a*l.range(.15,.95),c=4;for(;c>.2&&e.dist(t+Math.cos(n)*c,s,i+Math.sin(n)*c)>.03;)c-=.04;c>.3&&r.set([1,.22,.04],{glow:.5}).ball(t+Math.cos(n)*c,s,i+Math.sin(n)*c,l.range(.03,.06),6,1.8)}n.add([t,o+a+.7,i],[1,.3,.08],2.2)}let m=new Pr(r.geometry(),t.make({grime:1}));return m.userData.still=!0,c.add(m),c.name=`relics`,c.add(cd(e)),{group:c,list:p}}function cd(e){let t=fl.length*26,n=new ra,r=new pi(1,1);n.index=r.index,n.setAttribute(`position`,r.attributes.position);let i=new Float32Array(t*4);fl.forEach(([t,n,r],a)=>{for(let o=0;o<26;o++)i.set([t,e.height(t,n)+r+.6,n,o/26+a*.013],(a*26+o)*4)}),n.setAttribute(`seed`,new Rr(i,4)),n.instanceCount=t;let a=new Pr(n,new Ci({uniforms:Z,transparent:!0,depthWrite:!1,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 seed; varying vec2 vU; varying vec4 vC; void main(){ float t=fract(seed.w+uTime*.045); vec3 p=seed.xyz-vec3(0.,.35,0.)+vec3(sin(seed.w*60.+t*5.)*t*2.2+t*t*3.,t*17.,cos(seed.w*47.+t*4.)*t*2.); vec4 v=viewMatrix*vec4(p,1.); float d=length(v.xyz); float s=.8+t*5.2; float r=seed.w*30.+uTime*.1; vec2 q=position.xy; q=vec2(q.x*cos(r)-q.y*sin(r),q.x*sin(r)+q.y*cos(r)); v.xy+=q*s; vU=position.xy*2.; vC=vec4(mix(vec3(.16,.085,.05),vec3(.060,.066,.074),smoothstep(0.,.16,t)),(1.-t)*.78*smoothstep(0.,.03,t)*exp(-d*.018)); gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform sampler2D uTex; varying vec2 vU; varying vec4 vC; void main(){ float r=length(vU); float n=texture2D(uTex,vU*.21+vC.a).r; gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(1.,.35,r+n*.55)*smoothstep(.22,.6,n+.25*(1.-r))); }`}));return a.frustumCulled=!1,a.renderOrder=17,a}var ld=Math.PI*2,ud={body:0,fin:1,limb:2,eye:3},dd=e=>t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=e[n],[a,o]=e[n+1],s=e[Math.max(n-1,0)],c=e[Math.min(n+2,e.length-1)],l=a-r,u=J((t-r)/l),d=(o-s[1])/(a-s[0]||1)*l,f=(c[1]-i)/(c[0]-r||1)*l,p=u*u,m=p*u;return(2*m-3*p+1)*i+(m-2*p+u)*d+(-2*m+3*p)*o+(m-p)*f},fd=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function pd(e,t){let n=t.rings,r=t.seg,i=[],a=t.y??(()=>0);for(let e=0;e<=n;e++){let o=(e/n)**(t.even?1:1.25),s=Xc(t.z0,t.z1,o),c=Math.max(t.w(o),8e-4),l=Math.max(t.t(o),8e-4),u=Math.max(t.b(o),8e-4),d=[];for(let e=0;e<=r;e++){let n=e/r*ld-Math.PI/2,i=Math.cos(n),f=Math.sin(n),p=t.pow??1;d.push([Math.sign(i)*Math.abs(i)**p*c,a(o)+(f>0?l:u)*Math.sign(f)*Math.abs(f)**p,s,o,f])}i.push(d)}let o=e.count;for(let o=0;o<=n;o++)for(let s=0;s<=r;s++){let c=i[o][s],l=i[Math.min(o+1,n)][s],u=i[Math.max(o-1,0)][s],d=i[o][s===r?1:s+1],f=i[o][s===0?r-1:s-1],p=[l[0]-u[0],l[1]-u[1],l[2]-u[2]],m=[d[0]-f[0],d[1]-f[1],d[2]-f[2]],h=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]];h[0]*c[0]+h[1]*(c[1]-a(c[3]))<0&&(h=h.map(e=>-e)),!h[0]&&!h[1]&&!h[2]&&(h=[0,0,o?-1:1]),e.color=t.paint(c[3],c[4]),e.aux=[.72+.28*J(c[4]+.9),0,0,0],e.vert(c[0],c[1],c[2],...h,c[3],c[4])}for(let t=0;t<n;t++)for(let n=0;n<r;n++){let i=o+t*(r+1)+n;e.quad(i,i+1,i+r+2,i+r+1)}}function md(e,t,n,{n:r=6,m:i=2,color:a,tip:o=a,part:s=ud.fin,flap:c=0,bow:l=null,flapRoot:u=0}){let d=e.count,f=(e,r)=>{let i=t(e),a=n(e),o=l?l(e,r):[0,0,0];return[0,1,2].map(e=>i[e]+(a[e]-i[e])*r+o[e])};for(let t=0;t<=i;t++)for(let n=0;n<=r;n++){let l=n/r,d=t/i,p=f(l,d),m=f(Math.min(l+.05,1),d),h=f(Math.max(l-.05,0),d),g=f(l,Math.min(d+.05,1)),_=f(l,Math.max(d-.05,0)),v=m.map((e,t)=>e-h[t]),y=g.map((e,t)=>e-_[t]);e.color=fd(a,o,d),e.aux=[.9,u+(c-u)*d,0,s],e.vert(...p,v[1]*y[2]-v[2]*y[1],v[2]*y[0]-v[0]*y[2],v[0]*y[1]-v[1]*y[0],l,d)}for(let t=0;t<i;t++)for(let n=0;n<r;n++){let i=d+t*(r+1)+n;e.quad(i,i+1,i+r+2,i+r+1)}}var hd=(e,t,n,r,i,a,o)=>{for(let s of[1,-1])e.set(a,{surf:ud.eye}).ball(s*t,n,r,i,o?5:10),e.set([.01,.012,.02],{surf:ud.eye}).ball(s*(t+i*.34),n,r+i*.12,i*.74,o?5:10)};function gd(e,t,n){let r=n.body??.8,i=.5,a=.5-r,o=dd(n.top),s=dd(n.bot),c=dd(n.wide),l=n.arch?dd(n.arch):()=>0;pd(e,{z0:i,z1:a,w:c,t:o,b:s,y:l,seg:t?7:16,rings:t?7:20,paint:n.paint,pow:n.pow??.92});let u=e=>i-e*r,d=o(1)*.9,f=n.tail,p=a+.015;md(e,e=>[0,l(1)+(e-.5)*2*d,p],e=>{let t=(e-.5)*2,n=Math.abs(t);return[0,l(1)+t*f.h,p-f.l*(1-f.fork*(1-n**f.sharp))]},{n:t?4:12,m:t?1:3,color:f.c,tip:f.c2??f.c});for(let r of n.fins??[]){let n=r.under?-1:1,i=dd(r.h);md(e,e=>{let t=Xc(r.u0,r.u1,e);return[0,l(t)+n*(n>0?o(t):s(t))*.94,u(t)]},e=>{let t=Xc(r.u0,r.u1,e);return[0,l(t)+n*((n>0?o(t):s(t))*.94+i(e)),u(t)-(r.lean??.05)*(.3+e)-i(e)*.35]},{n:t?3:10,m:t?1:2,color:r.c,tip:r.c2??r.c})}let m=n.side??{u:.3,y:-.2,l:.14,w:.05,c:n.tail.c};for(let n of[1,-1]){let r=c(m.u)*.92,i=l(m.u)+m.y*s(m.u);md(e,e=>[n*r,i+(.5-e)*m.w,u(m.u)-e*m.w*.3],e=>[n*(r+m.l*.62),i-m.l*.28+Math.cos(e*Math.PI)*m.w*1.15,u(m.u)-m.l*(.42+.5*Math.sin(e*Math.PI))],{n:t?2:5,m:t?1:2,color:m.c,tip:m.c2??m.c,part:ud.limb,flap:1})}if(n.belly)for(let t of[1,-1]){let r=n.belly,i=c(r.u)*.4,a=l(r.u)-s(r.u)*.9;md(e,e=>[t*i,a,u(r.u+e*.05)],e=>[t*(i+r.l*.25),a-r.l*(.8-e*.45),u(r.u)-r.l*(.5+e*.4)],{n:2,m:1,color:r.c})}let h=n.eye;hd(e,c(h.u)*(h.x??.86),l(h.u)+h.y*o(h.u),u(h.u),h.r,h.c??[.8,.62,.2],t)}var _d=(e,t,n,r=.35)=>(i,a)=>a>0?fd(t,e,Y(.05,.9,a)):fd(t,n,Y(0,r+.35,-a)),vd={spark:{move:`fish`,wave:5.5,amp:.075,build(e,t){gd(e,t,{body:.74,top:[[0,.012],[.1,.085],[.32,.158],[.6,.125],[1,.045]],bot:[[0,.012],[.12,.075],[.36,.142],[.65,.105],[1,.042]],wide:[[0,.01],[.15,.052],[.38,.072],[.7,.045],[1,.014]],paint:_d([1,.27,.05],[1,.4,.1],[1,.62,.45]),tail:{h:.19,l:.25,fork:.62,sharp:1.7,c:[1,.35,.1],c2:[.85,.25,.7]},fins:[{u0:.26,u1:.9,h:[[0,.03],[.12,.13],[.3,.085],[.8,.075],[1,.01]],c:[1,.36,.12],c2:[.95,.4,.72]},{under:1,u0:.62,u1:.9,h:[[0,.04],[.3,.08],[1,.01]],c:[1,.45,.3]}],belly:{u:.38,l:.13,c:[1,.5,.55]},eye:{u:.13,y:.32,r:.026,c:[.75,.3,.85]}})},pat:`alb=mix(alb,vec3(.9,.25,.85),smoothstep(.06,.0,abs(v+.02-(u-.16)*-.7))*step(.12,u)*step(u,.34)*.8);`},glint:{move:`fish`,wave:6,amp:.07,gloss:1.3,build(e,t){gd(e,t,{body:.82,top:[[0,.01],[.12,.06],[.36,.092],[.7,.066],[1,.026]],bot:[[0,.01],[.14,.066],[.38,.112],[.7,.07],[1,.026]],wide:[[0,.008],[.18,.04],[.4,.052],[.75,.03],[1,.01]],paint:_d([.1,.24,.32],[.62,.74,.8],[.9,.94,.94]),tail:{h:.13,l:.19,fork:.68,sharp:1.1,c:[.55,.62,.5]},fins:[{u0:.42,u1:.6,h:[[0,.07],[.3,.06],[1,.01]],c:[.45,.55,.5]},{under:1,u0:.64,u1:.86,h:[[0,.05],[1,.01]],c:[.7,.75,.7]}],eye:{u:.1,y:.1,r:.026,c:[.8,.82,.75]}})},pat:`float line=smoothstep(.12,.02,abs(v-.22)); alb=mix(alb,vec3(.95,.78,.22),line*.75*step(.1,u)); alb*=.85+.3*step(.5,fract(u*34.+floor(v*9.)*.5));`},banner:{move:`fish`,wave:4,amp:.05,build(e,t){gd(e,t,{body:.72,top:[[0,.015],[.1,.1],[.3,.27],[.55,.31],[.85,.15],[1,.06]],bot:[[0,.015],[.1,.09],[.32,.25],[.6,.27],[.86,.14],[1,.06]],wide:[[0,.012],[.18,.062],[.42,.075],[.75,.045],[1,.013]],paint:_d([.95,.7,.1],[.98,.86,.32],[.98,.94,.72]),tail:{h:.12,l:.2,fork:.12,sharp:2,c:[1,.78,.12]},fins:[{u0:.24,u1:.96,h:[[0,.02],[.35,.12],[.72,.24],[.84,.13],[1,.02]],lean:.12,c:[.95,.72,.12],c2:[.15,.3,.75]},{under:1,u0:.5,u1:.96,h:[[0,.03],[.5,.17],[.75,.15],[1,.02]],lean:.1,c:[.98,.78,.2],c2:[.15,.3,.75]}],belly:{u:.36,l:.17,c:[1,.85,.4]},eye:{u:.13,y:.42,r:.024}})},pat:`float b=smoothstep(.34,.5,sin(u*23.-v*v*1.2+.6)); alb=mix(alb,vec3(.03,.07,.28),b*step(.06,u)); alb=mix(alb,vec3(.2,.5,.95),smoothstep(.2,.34,sin(u*23.-v*v*1.2+.6))*(1.-b)*step(.06,u));`},clown:{move:`fish`,wave:4.5,amp:.1,build(e,t){gd(e,t,{body:.78,top:[[0,.02],[.1,.115],[.32,.19],[.62,.165],[1,.07]],bot:[[0,.02],[.12,.1],[.36,.175],[.66,.15],[1,.07]],wide:[[0,.02],[.15,.085],[.38,.105],[.7,.065],[1,.02]],paint:_d([.95,.22,.02],[1,.36,.03],[1,.52,.1]),tail:{h:.13,l:.2,fork:-.1,sharp:2,c:[1,.4,.04],c2:[.06,.03,.02]},fins:[{u0:.22,u1:.94,h:[[0,.03],[.25,.1],[.5,.065],[.75,.12],[1,.03]],c:[1,.38,.03],c2:[.06,.03,.02]},{under:1,u0:.64,u1:.94,h:[[0,.03],[.5,.11],[1,.03]],c:[1,.38,.03],c2:[.06,.03,.02]}],side:{u:.32,y:-.15,l:.2,w:.07,c:[1,.45,.06],c2:[.1,.05,.03]},belly:{u:.38,l:.14,c:[.9,.3,.03]},eye:{u:.12,y:.35,r:.028,c:[.9,.45,.1]}})},pat:`float c1=abs(u-.235-.03*v), c2=abs(u-.56+.05*(1.-v*v)-.02*v), c3=abs(u-.93); float d=min(c1/.055,min(c2/.075,c3/.04)); alb=mix(alb,vec3(.02,.015,.02),smoothstep(1.35,1.2,d)); alb=mix(alb,vec3(.92,.96,1.),smoothstep(1.06,.92,d));`},jack:{move:`fish`,wave:5,amp:.065,gloss:1.2,build(e,t){gd(e,t,{body:.8,top:[[0,.012],[.12,.095],[.32,.158],[.66,.112],[1,.036]],bot:[[0,.012],[.14,.082],[.36,.122],[.68,.09],[1,.034]],wide:[[0,.012],[.16,.06],[.4,.078],[.72,.045],[1,.013]],paint:_d([.1,.2,.3],[.55,.66,.72],[.9,.93,.92]),tail:{h:.19,l:.22,fork:.72,sharp:1.5,c:[.85,.72,.15]},fins:[{u0:.27,u1:.9,h:[[0,.03],[.2,.095],[.55,.05],[.8,.075],[1,.01]],c:[.62,.6,.25]},{under:1,u0:.66,u1:.88,h:[[0,.03],[.3,.08],[1,.01]],c:[.75,.72,.35]}],belly:{u:.36,l:.12,c:[.75,.4,.25]},eye:{u:.13,y:.38,r:.022}})},pat:`vec2 sc=vec2(u*42.,v*11.); sc.x+=.5*mod(floor(sc.y),2.); vec2 f=fract(sc)-.5; alb*=.82+.32*smoothstep(.5,.2,length(f)); alb=mix(alb,alb*.55,smoothstep(.2,.7,sin(u*30.))*smoothstep(-.1,.7,v)*.6);`},snapper:{move:`fish`,wave:5,amp:.065,gloss:.7,build(e,t){gd(e,t,{body:.8,top:[[0,.012],[.12,.095],[.32,.158],[.66,.112],[1,.036]],bot:[[0,.012],[.14,.082],[.36,.122],[.68,.09],[1,.034]],wide:[[0,.012],[.16,.06],[.4,.078],[.72,.045],[1,.013]],paint:_d([.36,.13,.06],[.68,.3,.14],[.9,.68,.52]),tail:{h:.16,l:.2,fork:.4,sharp:1.5,c:[.62,.22,.1]},fins:[{u0:.27,u1:.9,h:[[0,.03],[.2,.095],[.55,.05],[.8,.075],[1,.01]],c:[.52,.18,.09]},{under:1,u0:.66,u1:.88,h:[[0,.03],[.3,.08],[1,.01]],c:[.7,.35,.2]}],belly:{u:.36,l:.12,c:[.75,.4,.25]},eye:{u:.13,y:.38,r:.022}})},pat:`vec2 sc=vec2(u*42.,v*11.); sc.x+=.5*mod(floor(sc.y),2.); vec2 f=fract(sc)-.5; alb*=.82+.32*smoothstep(.5,.2,length(f)); alb=mix(alb,alb*.55,smoothstep(.2,.7,sin(u*30.))*smoothstep(-.1,.7,v)*.6);`},grouper:{move:`fish`,wave:3.4,amp:.05,build(e,t){gd(e,t,{body:.82,top:[[0,.03],[.1,.1],[.32,.168],[.68,.13],[1,.058]],bot:[[0,.05],[.12,.13],[.36,.158],[.7,.11],[1,.055]],wide:[[0,.05],[.14,.11],[.36,.128],[.72,.072],[1,.022]],paint:_d([.24,.17,.11],[.42,.31,.21],[.62,.52,.4]),tail:{h:.135,l:.17,fork:-.18,sharp:2,c:[.3,.21,.14],c2:[.18,.13,.1]},fins:[{u0:.27,u1:.93,h:[[0,.03],[.15,.075],[.55,.055],[.8,.1],[1,.02]],c:[.32,.23,.15],c2:[.16,.12,.09]},{under:1,u0:.68,u1:.92,h:[[0,.03],[.5,.1],[1,.02]],c:[.34,.25,.17]}],side:{u:.32,y:-.35,l:.17,w:.08,c:[.42,.3,.18]},belly:{u:.32,l:.13,c:[.36,.26,.18]},eye:{u:.13,y:.66,x:.78,r:.02}})},pat:`float m=texture2D(uTex,vec2(u*1.4,v*.35)+vS.x).r; alb*=.55+.9*smoothstep(.35,.62,m); float sp=texture2D(uTex,vec2(u*2.2,v*.5)+vS.x).b; alb=mix(alb,vec3(.72,.40,.20),smoothstep(.22,.12,sp)*.7); float lip=u*9.; alb*=1.-.75*smoothstep(.16,.0,abs(v+.12+lip*.32))*step(u,.16);`},lantern:{move:`fish`,wave:5.5,amp:.07,gloss:.6,build(e,t){gd(e,t,{body:.8,top:[[0,.03],[.1,.1],[.3,.125],[.65,.072],[1,.024]],bot:[[0,.03],[.12,.095],[.32,.118],[.66,.068],[1,.024]],wide:[[0,.02],[.14,.066],[.36,.068],[.7,.036],[1,.01]],paint:_d([.03,.04,.07],[.09,.12,.19],[.16,.2,.28]),tail:{h:.12,l:.18,fork:.55,sharp:1.3,c:[.1,.13,.2]},fins:[{u0:.4,u1:.62,h:[[0,.08],[1,.02]],c:[.1,.13,.2]}],eye:{u:.12,y:.25,r:.05,c:[.2,.55,.6]}})},pat:`float r=fract(u*9.); float row=max(smoothstep(.30,.05,length(vec2((r-.5)*.9,(v+.55)*3.2))),smoothstep(.26,.05,length(vec2((fract(u*6.+.3)-.5)*.9,(v+.1)*3.6)))*step(.3,u)); float tw=.65+.35*sin(uTime*1.7+vS.x*40.); alb=mix(alb,vec3(.25,.8,1.),row*step(.12,u)); glow+=row*step(.12,u)*2.6*tw;`},shark:{move:`fish`,wave:3.1,amp:.085,gloss:.25,build(e,t){let n=.8,r=dd([[0,.006],[.06,.035],[.2,.075],[.4,.098],[.7,.055],[.93,.02],[1,.02]]),i=dd([[0,.006],[.07,.03],[.2,.06],[.42,.082],[.7,.045],[.93,.018],[1,.016]]),a=dd([[0,.012],[.05,.045],[.16,.072],[.38,.088],[.7,.045],[.93,.018],[1,.012]]),o=e=>.5-e*n,s=[.24,.29,.33],c=[.8,.83,.82];pd(e,{z0:.5,z1:.5-n,w:a,t:r,b:i,seg:t?9:18,rings:t?10:26,paint:(e,t)=>fd(s,c,Y(.02,-.28,t-.06*Math.sin(e*9)))});let l=(n,r,i={})=>md(e,n,r,{n:t?3:8,m:t?1:3,color:s,...i});l(e=>[0,r(.4+e*.16)*.95,o(.4+e*.16)],e=>[0,.08+.135*(1-e*.88),o(.5+e*.09)-.02],{tip:[.12,.15,.17]}),l(e=>[0,r(.78+e*.05)*.95,o(.78+e*.05)],e=>[0,.04+.032*(1-e),o(.83+e*.05)]),l(e=>[0,-i(.78+e*.05)*.95,o(.78+e*.05)],e=>[0,-.035-.03*(1-e),o(.83+e*.05)]);for(let e of[1,-1])l(t=>[e*a(.27+t*.12)*.85,-.035,o(.27+t*.12)],t=>[e*(.1+.17*(1-t*.72)),-.035-.055*(1-t*.6),o(.4+t*.035)],{part:ud.limb,flap:.35,tip:[.13,.16,.18]}),l(t=>[e*a(.64+t*.06)*.6,-.045,o(.64+t*.06)],t=>[e*(.05+.04*(1-t)),-.07,o(.71+t*.02)]);l(e=>[0,(e-.5)*.036,-.28],e=>e>.4?[0,Xc(0,.185,(e-.4)/.6),-.33-.19*((e-.4)/.6)**1.1]:[0,-.095*(1-e/.4),-.33-.05*(1-e/.4)],{n:t?5:14,tip:[.13,.16,.18]}),hd(e,a(.095)*.93,.012,o(.095),.0085,[.55,.58,.42],t)},pat:`float g=smoothstep(.0035,.001,abs(mod(u-.2,.018)-.009))*step(.2,u)*step(u,.29)*smoothstep(.55,.3,abs(v)); alb*=1.-.8*g; float mo=smoothstep(.09,.02,abs(v+.62-u*1.5))*step(u,.13)*step(.045,u); alb*=1.-.7*mo; alb*=.88+.2*texture2D(uTex,vec2(u*1.5,v*.3)).r;`},eel:{move:`fish`,wave:11,amp:.075,head:.4,build(e,t){let n=dd([[0,.006],[.03,.022],[.09,.036],[.2,.037],[.6,.03],[1,.003]]),r=dd([[0,.008],[.03,.02],[.1,.034],[.2,.036],[.6,.027],[1,.003]]),i=dd([[0,.006],[.04,.017],[.12,.026],[.5,.022],[1,.002]]);pd(e,{z0:.5,z1:-.5,w:i,t:n,b:r,seg:t?7:12,rings:t?18:44,even:1,paint:_d([.42,.33,.06],[.62,.5,.1],[.8,.7,.34])}),md(e,e=>[0,n(.08+e*.92)*.9,.42-e*.92],e=>[0,n(.08+e*.92)*.9+.03*Math.sin(Math.PI*Math.min(1,e*4+.05)*.5)*(1-e*.5),.41-e*.92],{n:t?16:40,m:1,color:[.5,.38,.08],tip:[.75,.85,.7]}),hd(e,i(.045)*.9,.012,.455,.0052,[.9,.85,.7],t)},pat:`float m=texture2D(uTex,vec2(u*3.2,v*.16)+vS.x).b; alb=mix(alb,vec3(.06,.045,.02),smoothstep(.42,.30,m)*.85); alb*=1.-.8*smoothstep(.13,.03,abs(v+.25-u*3.))*step(u,.055);`},turtle:{move:`turtle`,build(e,t){let n=[.24,.2,.09];pd(e,{z0:.27,z1:-.36,w:dd([[0,.05],[.12,.19],[.4,.262],[.72,.21],[.93,.09],[1,.01]]),t:dd([[0,.03],[.15,.085],[.42,.128],[.75,.085],[1,.008]]),b:dd([[0,.02],[.2,.05],[.6,.052],[1,.005]]),seg:t?12:26,rings:t?9:20,even:1,pow:.86,paint:(e,t)=>t>-.12?n:[.78,.7,.46]});let r=[.36,.38,.22];pd(e,{z0:.5,z1:.24,w:dd([[0,.012],[.2,.046],[.5,.058],[.75,.046],[1,.07]]),t:dd([[0,.012],[.25,.048],[.55,.052],[.8,.036],[1,.05]]),b:dd([[0,.018],[.3,.036],[.6,.04],[1,.045]]),y:()=>.012,seg:t?7:14,rings:t?5:12,even:1,paint:(e,t)=>fd(r,[.74,.68,.46],Y(-.1,-.7,t))});for(let t=0;t<e.count;t++)e.p[t*3+2]>.235&&(e.a[t*4+3]=ud.limb);let i={n:t?3:9,m:t?3:6,color:r,tip:[.26,.28,.16],part:ud.limb};for(let n of[1,-1])md(e,e=>[n*.17,-.005,.2-e*.1],e=>[n*(.52-.03*e),-.03,0-e*.022],{...i,flap:1,bow:(e,t)=>[0,0,(e<.5?1:-1)*.035*Math.sin(t*Math.PI)*Math.abs(e-.5)*2+.05*Math.sin(t*Math.PI)]}),md(e,e=>[n*.13,-.01,-.25-e*.07],e=>[n*(.25-e*.03),-.03,-.42-e*.03],{...i,m:t?1:3,flap:.25});hd(e,.049,.026,.42,.0105,[.5,.42,.2],t)},pat:`if(v>-.12){ vec2 p=vec2(vP0.x*7.5,vP0.z*6.2+.3); vec2 g=p; g.y+=.5*mod(floor(g.x+.5),2.); vec2 f=abs(fract(g+vec2(.5,0.))-.5); float e=max(f.x*1.1+f.y*.55,f.y*1.02); float ln=smoothstep(.40,.47,e); vec2 c=fract(g+vec2(.5,0.))-.5; float rays=sin(atan(c.x,c.y)*9.+vS.x*9.)*.5+.5; alb=mix(alb*(.7+.9*rays*smoothstep(.05,.35,length(c))),vec3(.62,.54,.28),ln*.75); gloss=.45; }`,limb:`vec2 c=vP0.xz*46.; c.y+=.5*mod(floor(c.x),2.); float e=length(fract(c)-.5); alb=mix(vec3(.72,.66,.42),alb,smoothstep(.52,.36,e)); wrap=.1;`},manta:{move:`manta`,build(e,t){let n=t?14:40,r=t?7:16,i=[.045,.055,.075],a=e=>.27-.23*e**1.35-.24*e**7,o=e=>-.24+.13*e**.8+.055*Math.sin(e*3.1)-.105*e**6;for(let t of[1,-1]){let s=e.count;for(let s=0;s<=r;s++)for(let c=0;c<=n;c++){let l=c/n*2-1,u=Math.abs(l),d=s/r,f=Xc(a(u),o(u),d),p=Math.exp(-((u*1.02/.17)**2)),m=(.062*p+.02*(1-u)**.7)*Math.sin(Math.PI*J(d*.93+.035))**.6,h=-2*(u*1.02/.17**2)*p*.062*Math.sign(l);e.color=t>0?i:[.86,.89,.9],e.aux=[1,u**1.55,0,0],e.vert(l*1.02,t*m,f,-h*.9,t,Math.cos(Math.PI*d)*.35,d,l)}for(let i=0;i<r;i++)for(let r=0;r<n;r++){let a=s+i*(n+1)+r;t>0?e.quad(a,a+n+1,a+n+2,a+1):e.quad(a,a+1,a+n+2,a+n+1)}}for(let n of[1,-1])e.set(i,{surf:ud.limb}).tube([[n*.13,0,.23],[n*.145,-.012,.31],[n*.115,-.03,.375]],e=>[.036,.028,.012][e],t?5:8,{flat:.45});e.set(i,{surf:ud.limb}).tube([0,1,2,3,4,5,6].map(e=>[0,.01-e*.002,-.22-e*.12]),e=>.014*(1-e/6.6),5),md(e,e=>[0,.03,-.17-e*.05],e=>[0,.075-e*.03,-.235-e*.02],{n:3,m:1,color:i}),hd(e,.152,0,.225,.0125,[.2,.2,.2],t)},pat:`if(n0>0.){ float a=abs(v); float sh=smoothstep(.10,.16,a)*smoothstep(.36,.26,a)*smoothstep(.12,.2,u)*smoothstep(.46,.32,u+a*.3); alb=mix(alb,vec3(.62,.68,.72),sh*.85); alb*=.8+.5*texture2D(uTex,vec2(u,v)*.6+vS.x).r; gloss=.3; } else { float sp=texture2D(uTex,vec2(v*.7,u*.7)+vS.x).b; alb=mix(alb,vec3(.10,.12,.15),smoothstep(.13,.09,sp)*step(abs(v),.35)); alb=mix(alb,vec3(.16,.18,.22),smoothstep(.55,1.,abs(v))*.8+smoothstep(.85,1.,u)*.5); float g=smoothstep(.010,.004,abs(mod(u-.2,.05)-.025))*step(.2,u)*step(u,.45)*step(.05,abs(v))*step(abs(v),.12); alb*=1.-.6*g; }`},whale:{move:`whale`,build(e,t){let n=.86,r=dd([[0,.012],[.06,.036],[.2,.064],[.42,.083],[.7,.056],[.9,.033],[1,.022]]),i=dd([[0,.016],[.05,.05],[.2,.092],[.38,.1],[.68,.058],[.9,.034],[1,.022]]),a=dd([[0,.014],[.05,.045],[.2,.078],[.4,.092],[.7,.052],[.92,.02],[1,.018]]),o=e=>.5-e*n,s=[.075,.1,.135];pd(e,{z0:.5,z1:.5-n,w:a,t:r,b:i,seg:t?14:32,rings:t?16:44,paint:(e,t)=>fd(s,[.62,.66,.68],Y(-.28,-.72,t)*Y(.75,.5,e))});let c={n:t?4:10,m:t?4:10,color:s};for(let t of[1,-1])md(e,e=>[t*a(.27)*.9,-.035,o(.255+e*.05)],e=>[t*(.265-e*.012),-.1,o(.41+e*.028)],{...c,part:ud.limb,flap:1,tip:[.55,.6,.62],bow:(e,t)=>[0,0,.028*Math.sin(t*Math.PI)+(e<.5?1:-1)*.017*Math.sin(t*2.9)+(e<.2?.0035*Math.sin(t*38):0)]}),md(e,e=>[0,0,o(.965+e*.05)],e=>[t*(.165-e*.014),.03,o(1.07+e*.03)],{...c,part:ud.body,bow:(e,t)=>[0,.03*t*t+(e<.5?1:-1)*.006*Math.sin(t*2.6),.018*Math.sin(t*Math.PI)-(e>.5?.016*Math.sin(t*Math.PI):0)]});md(e,e=>[0,r(.62+e*.09)*.95,o(.62+e*.09)],e=>[0,.07+.02*(1-e),o(.7+e*.015)],{n:8,m:4,color:s,part:ud.body});for(let n=0;n<(t?0:18);n++){let t=.02+n%6*.018,i=Math.floor(n/6)-1;e.set(s).ball(i*a(t)*.55,r(t)*(i?.8:.98),o(t),.0034,6)}hd(e,a(.15)*.97,-.028,o(.15),.0052,[.2,.16,.12],t)},pat:`float g=smoothstep(.25,.85,sin(atan(vP0.x,-vP0.y-.0)*34.)*.5+.5); float th=smoothstep(-.12,-.3,v)*smoothstep(.62,.5,u)*smoothstep(.03,.07,u); alb*=1.-.62*g*th; n.x+=0.; float m=texture2D(uTex,vec2(u*2.,v*.4)+vS.x).r; alb*=.8+.45*m; float ba=texture2D(uTex,vec2(u*9.,v*1.4)).b; alb=mix(alb,vec3(.6,.62,.58),smoothstep(.16,.10,ba)*smoothstep(.62,.72,texture2D(uTex,vec2(u*1.3,v*.3)+.3).r)*.8); alb*=1.-.75*smoothstep(.05,.012,abs(v+.18-.55*u*(1.-u*2.)-u*u*3.))*step(u,.16); gloss=.16;`},jelly:{move:`jelly`,clear:1,build(e,t){let n=t?14:36,r=t?5:13,i=dd([[0,.4],[.25,.385],[.5,.325],[.72,.225],[.88,.115],[1,.02]]),a=dd([[0,0],[.25,.17],[.5,.31],[.72,.405],[.88,.44],[1,.425]]),o=(t,o,s,c)=>{let l=e.count,u=(e,r)=>{let s=r/n*ld,c=1+(e>.86?(e-.86)*.3*Math.cos(s*16):0),l=a(e)*t*c;return[Math.cos(s)*l,Math.sin(s)*l,i(e)*(t*.4+.6)-o*(1-e*e)]};for(let t=0;t<=r;t++)for(let i=0;i<=n;i++){let a=t/r,o=u(a,i),l=u(Math.min(a+.03,1),i),d=u(Math.max(a-.03,0),i),f=u(Math.max(a,.02),i+.5),p=u(Math.max(a,.02),i-.5),m=l.map((e,t)=>e-d[t]),h=f.map((e,t)=>e-p[t]),g=[m[1]*h[2]-m[2]*h[1],m[2]*h[0]-m[0]*h[2],m[0]*h[1]-m[1]*h[0]];g[2]<0&&a<.6&&(g=g.map(e=>-e)),t||(g=[0,0,1]),e.color=s,e.aux=[1,a,c,0],e.vert(...o,...g,i/n,a)}for(let t=0;t<r;t++)for(let r=0;r<n;r++){let i=l+t*(n+1)+r;e.quad(i,i+1,i+n+2,i+n+1)}};for(let n=0;n<4;n++){let r=n*1.5708+.78,i=t?6:14,a=[];for(let e=0;e<=i;e++){let t=e/i*ld*.78+.7;a.push([Math.cos(r)*.145+Math.cos(t+r)*.078,Math.sin(r)*.145+Math.sin(t+r)*.078,.29+.012*Math.sin(e*1.9)])}e.set([.92,.5,.58],{glow:.05,surf:3}).tube(a,e=>.021+.006*Math.sin(e*2.3),t?3:6)}o(.84,.07,[.62,.5,.5],.01),o(1,0,[.8,.84,.88],.02);for(let n=0;n<4;n++){let r=n*1.5708,i=1.05+.18*Math.sin(n*2.1),a=t?6:42,o=t?2:4,s=t?1.75:.95,c=e.count,l=Math.cos(r),u=Math.sin(r);for(let t=0;t<=a;t++)for(let r=0;r<=o;r++){let c=t/a,d=r/o*2-1,f=.115*Math.sin(Math.PI*Math.min(1,.16+c*.86))**.8*(1-.35*c),p=.045+(d*d*Math.sin(t*s+d*1.3+n)*(.05+.025*c)+.012*Math.sin(t*s*2.3+n*2)),m=d*f*(1+.16*Math.sin(t*s*.53+n*1.7));e.color=fd([.86,.66,.66],[.95,.86,.84],Math.abs(d)),e.aux=[.9,c*i,0,ud.limb],e.vert(l*p-u*m,u*p+l*m,.24-c*i,l,u,.6*Math.cos(t*s+d),.1+n*.23,c)}for(let t=0;t<a;t++)for(let n=0;n<o;n++){let r=c+t*(o+1)+n;e.quad(r,r+1,r+o+2,r+o+1)}}let s=t?11:30;for(let n=0;n<s;n++){let r=(n+.35*Math.sin(n*5.1))/s*ld,i=.55+1.35*(n*.618%1)**1.6,a=t?4:13,o=[],c=n*.7549%1;for(let e=0;e<=a;e++)o.push([Math.cos(r)*.425,Math.sin(r)*.425,.02-i*e/a]);let l=e.count;e.set([.86,.8,.8],{surf:ud.fin}).tube(o,e=>.0052*(1-e/a*.7),3,{caps:!1,each:t=>{e.aux=[1,i*t/a,0,ud.fin]}});for(let t=l;t<e.count;t++)e.uv[t*2]=c}},pat:`float a=u*6.2832; float can=smoothstep(.80,1.,abs(sin(a*8.+.7*sin(v*9.))))*smoothstep(.25,.5,v)*(1.-smoothstep(.9,1.,v)); float hem=smoothstep(.88,.97,v); alb*=.80+.35*can+.35*hem; alb=mix(alb,vec3(.55,.30,.26),.35*can+.25*hem); wrap=.6; gloss=.35;`,limb:`wrap=.6; if(part<2.5) alb*=.75+.45*texture2D(uTex,vec2(u*3.,v*4.)).r;`},comb:{move:`comb`,clear:1,build(e,t){pd(e,{z0:.5,z1:-.5,w:dd([[0,.05],[.15,.2],[.5,.29],[.85,.24],[1,.12]]),t:dd([[0,.04],[.15,.17],[.5,.24],[.85,.2],[1,.1]]),b:dd([[0,.04],[.15,.17],[.5,.24],[.85,.2],[1,.1]]),seg:t?12:24,rings:t?7:16,even:1,paint:()=>[.42,.55,.68]}),e.set([1,.45,.4],{glow:.4,surf:2}).tube([[0,0,.35],[0,0,0],[0,0,-.35]],e=>[.03,.07,.05][e],6)},pat:`float a=atan(vP0.y,vP0.x)/6.2832*8.; float r=smoothstep(.16,.04,abs(fract(a)-.5)); float w=fract(u*5.-uTime*.8+vS.x*7.+floor(a)*.13); vec3 rb=.5+.5*cos(6.2832*(w+vec3(0.,.33,.67))); alb=mix(alb,rb,r); glow+=r*smoothstep(0.,.3,w)*1.5; wrap=.6; gloss=.6;`,limb:`wrap=.5;`},crab:{move:`crab`,build(e,t){let n=[1.9,.2,.04],r=[1.3,.12,.03],i=[1.2,.85,.6];pd(e,{z0:.2,z1:-.2,w:dd([[0,.16],[.2,.27],[.5,.29],[.8,.2],[1,.1]]),t:dd([[0,.02],[.25,.085],[.6,.095],[1,.02]]),b:dd([[0,.02],[.3,.05],[.7,.05],[1,.02]]),y:()=>.17,seg:t?10:18,rings:t?5:10,even:1,paint:(e,t)=>t>-.2?fd(n,r,Y(.4,1,e)):i});for(let a of[1,-1]){for(let i=0;i<4;i++){let o=.08-i*.075,s=.16-i*.12;e.uvx=i;let c=e.count;e.set(n,{surf:ud.limb}),e.tube([[a*.23,.16,o],[a*.39,.25,o+s*.5],[a*.5,.12,o+s*.9],[a*.56,0,o+s]],e=>[.027,.024,.017,.005][e],t?4:6,{flat:.7,each:t=>{e.color=t>1?r:n,e.aux=[.9,[0,.4,.8,1][t],0,ud.limb]}});for(let t=c;t<e.count;t++)e.uv[t*2]=i+(a>0?0:.5)}let o=e.count;e.set(n,{surf:ud.limb}),e.tube([[a*.2,.16,.13],[a*.34,.2,.24],[a*.27,.19,.36]],e=>[.03,.036,.045][e],t?5:8);for(let r of[.028,-.016])e.set(yd(r,i,n),{surf:ud.limb}).tube([[a*.27,.19+r*.4,.36],[a*(.25-r),.19+r,.43],[a*.19,.19+r*.3,.49]],e=>[.032,.024,.006][e],t?4:7);for(let t=o;t<e.count;t++)e.uv[t*2]=9;e.set(n).tube([[a*.07,.2,.19],[a*.08,.26,.22]],.01,4)}hd(e,.08,.27,.22,.019,[.03,.03,.04],t)},pat:`alb*=.75+.5*texture2D(uTex,vP0.xz*1.7+vS.x).r; float sp=texture2D(uTex,vP0.xz*2.6).b; alb=mix(alb,vec3(.95,.62,.4),smoothstep(.16,.08,sp)*.5*step(0.,v)); gloss=.5;`,limb:`gloss=.4; wrap=.05;`}},yd=(e,t,n)=>e>0?n:t;vd.moray=vd.eel;var bd={fish:`float s=.5-p.z; float f=mix(HEAD,1.,smoothstep(.12,1.,s)); f*=f; float ph0=iAnim.x-s*WAVE; float a=iAnim.y*AMP*f; p.x+=a*sin(ph0)+iAnim.z*s*s*.34; float sl=a*WAVE*cos(ph0)-iAnim.z*s*.68; n.z+=n.x*-sl; p.z+=0.;
    if(aux.w>1.5&&aux.w<2.5){ float q=aux.y*sin(iAnim.x*.55+iAnim.w*9.)*.05; p.y+=q*(1.+iAnim.y*.2); p.z+=aux.y*cos(iAnim.x*.55+iAnim.w*9.)*.018; }`,whale:`float s=.5-p.z; float f=smoothstep(.25,1.05,s); float ph0=iAnim.x-s*3.; float a=iAnim.y*.085*f; p.y+=a*sin(ph0); n.z+=n.y*-a*3.*cos(ph0); p.x+=iAnim.z*s*s*.22;
    if(aux.w>1.5&&aux.w<2.5){ float q=aux.y*aux.y; p.y+=q*(.05*sin(iAnim.x*.5+.7)+.012); p.z-=q*.03*cos(iAnim.x*.5); }`,manta:`float q=aux.y; float ph0=iAnim.x-abs(p.x)*1.5; float lag=(p.z-.1)*1.4; p.y+=q*iAnim.y*.36*sin(ph0+lag)+q*.05; float sl=iAnim.y*.52*pow(abs(p.x),.55)*sin(ph0+lag)*sign(p.x); n.x-=n.y*sl; p.x*=1.-q*.10*abs(sin(ph0)); 
    float t=max(-.22-p.z,0.); p.y+=t*.12*sin(iAnim.x*.6-t*5.)*1.4; p.x+=t*(.14*sin(iAnim.x*.43-t*4.)+iAnim.z*.8);`,turtle:`if(aux.w>1.5&&aux.w<2.5&&aux.y>0.){ float q=aux.y, c=iAnim.x, big=step(-.15,p.z); float st=sin(c); p.y+=q*iAnim.y*(big>.5?.27*st:.05*sin(c*.5)); p.z+=q*iAnim.y*(big>.5?.13*cos(c)-.03:0.); p.x*=1.-q*.12*abs(st)*iAnim.y; n.x-=sign(p.x)*n.y*q*st*.55; n.z+=n.y*q*cos(c)*.5; } else if(p.z>.22) p.x+=iAnim.z*(p.z-.22)*-.9;`,jelly:`{ float A=iAnim.y, own=uv.x; if(aux.w<.5||aux.w>2.5){ float y=aux.w<.5?aux.y:.35, c=bell(iAnim.x/6.2832-.05*y);
        // closing: the rim draws in and down and the crown rises; opening: the rim flares before it settles
        float r=1.+A*(y*y*(.10-.46*c)+.05*y*(1.-c)); p.xy*=r; p.z+=A*(c*(.075*(1.-y)-.10*y*y)+.02*y); n.xy*=1.+A*c*.5*y; n.z-=A*c*.35*y; }
      else { float d=aux.y, root=aux.w<1.5?1.:.12, c0=bell(iAnim.x/6.2832-.05), c=bell(iAnim.x/6.2832-.05-d*.30)*exp(-d*.7);
        // the jet runs down what hangs: drawn in and stretched, then slack; further down it only follows
        p.xy*=1.+A*root*(.15-.46*mix(c0,c,min(d*3.,1.)))*exp(-d*.5); p.z+=d*(.20-.20*A*c)-A*root*.08*c0;
        float t1=uTime*(.33+.22*own)+own*37., t2=uTime*(.21+.17*fract(own*7.3))+own*61., k=d*d/(d+.35), f=aux.w<1.5?1.:.55;
        p.xy+=f*k*vec2(.17*sin(t1-d*(3.2+2.*own))+.09*sin(t2*1.7-d*5.3),.17*cos(t2-d*(2.7+2.4*fract(own*3.1)))+.08*sin(t1*1.3-d*6.1));
        p.xy+=vec2(iAnim.z,iFwd.w)*d*(.55+.45*min(d,1.6))*(.75+.5*own); } }`,comb:`p.xy*=1.+.015*sin(iAnim.x);`,crab:`if(aux.w>1.5&&uv.x<8.&&aux.y>0.){ float id=uv.x*2.; float c=iAnim.x+id*1.571*1.1; p.y+=aux.y*max(sin(c),0.)*.075*iAnim.y; p.x+=aux.y*cos(c)*.075*iAnim.y; } else p.y+=.008*sin(iAnim.x*2.)*iAnim.y;`};function xd(e,t){let n=vd[t===`fish`?e:t];return{swim:`attribute vec4 iPos, iFwd, iAnim; attribute vec4 iUp; attribute vec3 iCol; varying vec4 vS; varying vec3 vP0; varying float vN0;\n#define WAVE ${(n.wave??4).toFixed(1)}\n#define AMP ${(n.amp??.06).toFixed(3)}\n#define HEAD ${(n.head??.22).toFixed(2)}\n${n.move===`jelly`?`float bell(float u){ u=fract(u); float a=${gl.close.toFixed(2)}; return u<a?.5-.5*cos(3.1416*u/a):pow(1.-(u-a)/(1.-a),2.2); }`:``}`,swimMain:`vS=vec4(iAnim.w,iUp.w,0.,0.); vP0=p; vN0=n.y; vCol*=iCol; ${bd[n.move]}
      vec3 F=iFwd.xyz, X=normalize(cross(iUp.xyz,F)), Y=cross(F,X); p*=iPos.w; vec4 w=vec4(iPos.xyz+X*p.x+Y*p.y+F*p.z,1.); n=X*n.x+Y*n.y+F*n.z;${n.move===`jelly`?` if(aux.w>1.5&&aux.w<2.5){ float far=length(w.xyz-cameraPosition); w.xyz+=n*max(far*.0011-.0040*iPos.w,0.); }`:``}`,skinCode:`varying vec4 vS; varying vec3 vP0; varying float vN0;
      void skin(inout vec3 alb, inout vec3 n, inout float glow, inout float gloss, inout float wrap){ float u=vUv2.x, v=vUv2.y, part=vAux.w, n0=vN0;
        if(part>2.5){ gloss=1.6; return; }
        if(part>1.5){ wrap=.2; ${n.limb??`alb*=.8+.25*sin(u*40.); wrap=.4;`} return; }
        if(part>.5){ float r=sin(u*70.)*.5+.5; alb*=.72+.4*r; wrap=.5; return; }
        gloss=${(n.gloss??.4).toFixed(2)}; wrap=.1; ${n.pat??``} }`,twoSide:!0,cast:!1,dust:0,clear:n.clear,rim:n.clear?2.2:.35}}function Sd(e,t,n){let r=new uu;return vd[t===`fish`?e:t].build(r,n),r.geometry()}var Cd=`float b=iAnim.z; p.x+=b*s*s*.30; n.z+=n.x*b*s*.60;`,wd=(e,t,n)=>`float s=.5-p.z; float e=${e.toFixed(3)}*(${n.toFixed(2)}*(1.-s)*(1.-s)+smoothstep(.22,1.05,s)*(.25+.75*s)); float k=${(t*6.283).toFixed(2)}; float c=iAnim.x-s*k; p.x+=iAnim.y*e*sin(c); n.z+=n.x*-(iAnim.y*e*k*cos(c)); ${Cd}`,Td={shark:`${wd(.15,.85,.16)} if(aux.w>.5){ float t=aux.y*(.035*sin(iAnim.x*.31+iAnim.w*9.)-iAnim.z*.10*sign(p.x)); p.y+=t; n.x-=sign(p.x)*n.y*t*2.; }`,bony:`${wd(.1,.95,.12)} if(aux.w>.5){ float f=iAnim.x*.62+iAnim.w*9.+sign(p.x)*.9; float t=aux.y*(.35+.65*(1.-min(iAnim.y,1.))); p.z-=t*.085*(.5+.5*sin(f)); p.y+=t*.060*cos(f); p.x-=sign(p.x)*t*.035*(.5-.5*sin(f)); p.x-=sign(p.x)*aux.y*.05*smoothstep(.9,1.4,iAnim.y); }`,turtle:`if(aux.w>.5&&aux.w<1.5){
      // down fast and hard, up slower; the tip follows late and the blade turns to grip
      float sd=sign(p.x), c=iAnim.x-aux.y*.55; float st=sin(c+.45*sin(c)), A=iAnim.y, w=smoothstep(0.,.35,aux.y);
      vec3 q=vec3(abs(p.x)-.20,p.y+.03,p.z-.20), m=vec3(abs(n.x)*sign(n.x*sd+1e-5),n.y,n.z);
      float tw=w*A*.55*cos(c); float ct=cos(tw), sn=sin(tw); q.yz=vec2(ct*q.y-sn*q.z,sn*q.y+ct*q.z); m.yz=vec2(ct*m.y-sn*m.z,sn*m.y+ct*m.z);
      float a=w*(.22+A*(1.02*st-.08)); ct=cos(a); sn=sin(a); q.xy=vec2(ct*q.x-sn*q.y,sn*q.x+ct*q.y); m.xy=vec2(ct*m.x-sn*m.y,sn*m.x+ct*m.y);
      a=w*(-.34*(1.-min(A,1.)*.7)+A*.36*cos(c)+iAnim.z*.25*sd); ct=cos(a); sn=sin(a); q.xz=vec2(ct*q.x-sn*q.z,sn*q.x+ct*q.z); m.xz=vec2(ct*m.x-sn*m.z,sn*m.x+ct*m.z);
      p=vec3((q.x+.20)*sd,q.y-.03,q.z+.20); n=vec3(m.x*sd,m.y,m.z);
    } else if(aux.w>1.5){ float t=aux.y; p.y+=t*.03*sin(iAnim.x*.5+sign(p.x)); p.x+=t*iAnim.z*.10; }
    else if(p.z>.24) { float h=p.z-.24; p.x-=iAnim.z*h*.8; p.y+=h*.10*sin(iAnim.x*.21+iAnim.w*7.); }`,manta:`{ float r=abs(p.x), u=clamp((r-.07)/.54,0.,1.), A=iAnim.y, c=iAnim.x-u*1.55-(.12-p.z)*1.1; float st=sin(c)+.18*sin(c*2.-.6);
      float lift=u*u*(.23+.12*u); p.y+=A*lift*st+u*u*.02; float sl=A*(2.*.23*u+.36*u*u)/.54*st; n.x-=n.y*sl*sign(p.x); n.y+=n.x*sl*sign(p.x)*.5; n.z+=n.y*A*lift*cos(c)*1.1;
      p.x*=1.-A*A*u*.075*st*st; p.x+=iAnim.z*u*.0;
      float t=max(-.24-p.z,0.); p.y+=t*.22*sin(iAnim.x*.55-t*6.); p.x+=t*(.20*sin(iAnim.x*.41-t*5.)+iAnim.z*.9); }`,whale:`float s=.5-p.z; float e=.012*(1.-s)*(1.-s)+.115*pow(smoothstep(.18,1.05,s),1.4); float c=iAnim.x-s*2.7; float A=iAnim.y; p.y+=A*e*sin(c); n.z+=n.y*-(A*e*2.7*cos(c));
      float fl=smoothstep(.87,1.,s); p.y-=A*fl*(.030*cos(c)+.05*abs(p.x)*sin(c-.9)); n.z+=n.y*A*fl*.35*sin(c); p.x+=iAnim.z*s*s*.20; n.z+=n.x*iAnim.z*s*.4;
      if(aux.w>.5){ float t=aux.y*aux.y; float g=sin(iAnim.x*.42+sign(p.x)*.35); p.y+=t*(.075*g+.03); p.z-=t*.035*(1.+g); n.x-=sign(p.x)*n.y*t*.35*g; }`},Ed={shark:`float gr=texture2D(uTex,vP0.zy*vec2(3.,5.)+vS.x).r; alb*=.84+.30*gr; float bk=smoothstep(-.35,.45,vN0); alb*=mix(vec3(.74,.75,.72),vec3(.30,.33,.33),bk); float gl=smoothstep(.0045,.0015,abs(fract((vP0.z-.215)/.020)-.5)*.020)*step(.215,vP0.z)*step(vP0.z,.315)*smoothstep(.045,.03,abs(vP0.y+.008)); alb*=1.-.6*gl; wrap=.12;`,turtle:`float gr=texture2D(uTex,vP0.xz*4.+vS.x).r; alb=mix(vec3(dot(alb,vec3(.4,.5,.1))),alb,.42)*vec3(.62,.60,.44)*(.62+.62*gr); float al=smoothstep(.62,.8,texture2D(uTex,vP0.xz*1.3+vS.x*3.).r)*smoothstep(-.2,.6,vN0); alb=mix(alb,vec3(.10,.13,.05),al*.55); wrap=.12; gloss=.10;`,manta:`float gr=texture2D(uTex,vP0.xz*2.2+vS.x).r; alb*=.78+.4*gr; alb+=vec3(.010,.013,.017); if(vN0<-.2){ float sp=texture2D(uTex,vP0.xz*1.15+vS.x).b; alb*=1.-.75*smoothstep(.12,.07,sp)*step(abs(vP0.x),.32); } wrap=.2; gloss=.06;`,whale:`float gr=texture2D(uTex,vP0.zy*vec2(2.,3.)+vS.x).r; alb*=.72+.5*gr; float bz=texture2D(uTex,vP0.zx*vec2(5.,6.)+.3).b; float pt=smoothstep(.60,.75,texture2D(uTex,vP0.zx*1.1+vS.x).r); alb=mix(alb,vec3(.30,.31,.28),smoothstep(.17,.10,bz)*pt*.8); float sc=smoothstep(.985,1.,sin((vP0.y*3.+vP0.z*1.3+vS.x)*46.+gr*5.)); alb+=.10*sc*smoothstep(.5,.7,gr); alb+=vec3(.008,.011,.014); wrap=.14; gloss=.06;`,grouper:`float gr=texture2D(uTex,vP0.zy*3.4+vS.x).r, bl=texture2D(uTex,vP0.zy*1.1+vS.x*2.).r; alb*=vec3(.44,.38,.31)*(.55+.55*gr)*(.55+.9*bl); wrap=.16; gloss=.05;`,snapper:`float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; alb=mix(vec3(dot(alb,vec3(.4,.5,.1))),alb,.5)*vec3(.86,.70,.58)*(.70+.5*gr); wrap=.18; gloss=.22;`};Object.assign(Ed,{spark:`float gy=dot(alb,vec3(.30,.55,.15)); float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; float back=smoothstep(-.05,.13,vP0.y), hd=smoothstep(.30,.44,vP0.z); if(vAux.z<-.5) gy=.22; gy=.55+gy*1.6; wrap=.2; gloss=.12;alb=mix(vec3(.62,.30,.20),vec3(.62,.20,.07),back)*gy*(.8+.4*gr); alb=mix(alb,vec3(.42,.16,.24)*gy,smoothstep(.12,.19,abs(vP0.y))*.7);`,glint:`float gy=dot(alb,vec3(.30,.55,.15)); float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; float back=smoothstep(-.05,.13,vP0.y), hd=smoothstep(.30,.44,vP0.z); if(vAux.z<-.5) gy=.22; gy=.55+gy*1.6; wrap=.2; gloss=.12;alb=mix(vec3(.34,.38,.39),vec3(.06,.10,.12),smoothstep(-.04,.05,vP0.y))*gy*(.8+.4*gr); alb+=vec3(.16,.20,.20)*smoothstep(.02,.0,abs(vP0.y-.03))*(1.-back); gloss=.7;`,jack:`float gy=dot(alb,vec3(.30,.55,.15)); float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; float back=smoothstep(-.05,.13,vP0.y), hd=smoothstep(.30,.44,vP0.z); if(vAux.z<-.5) gy=.22; gy=.55+gy*1.6; wrap=.2; gloss=.12;alb=mix(vec3(.30,.33,.33),vec3(.08,.12,.14),smoothstep(-.05,.07,vP0.y))*gy*(.8+.4*gr); alb=mix(alb,vec3(.40,.34,.10)*gy,smoothstep(-.36,-.46,vP0.z)*.6); gloss=.3;`,banner:`float gy=dot(alb,vec3(.30,.55,.15)); float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; float back=smoothstep(-.05,.13,vP0.y), hd=smoothstep(.30,.44,vP0.z); if(vAux.z<-.5) gy=.22; gy=.55+gy*1.6; wrap=.2; gloss=.12;float bar=smoothstep(.035,.022,abs(vP0.z-.335))+smoothstep(.055,.040,abs(vP0.z-.13+vP0.y*.12))+smoothstep(.055,.040,abs(vP0.z+.13+vP0.y*.18)); alb=mix(vec3(.62,.58,.44),vec3(.58,.44,.12),back)*gy*(.8+.4*gr); alb=mix(alb,vec3(.045,.05,.07),min(bar,1.)*.9); alb=mix(alb,vec3(.50,.36,.06)*gy,smoothstep(-.30,-.38,vP0.z)*.8);`,clown:`float gy=dot(alb,vec3(.30,.55,.15)); float gr=texture2D(uTex,vP0.zy*5.+vS.x).r; float back=smoothstep(-.05,.13,vP0.y), hd=smoothstep(.30,.44,vP0.z); if(vAux.z<-.5) gy=.22; gy=.55+gy*1.6; wrap=.2; gloss=.12;float bar=smoothstep(.055,.045,abs(vP0.z-.24))+smoothstep(.06,.05,abs(vP0.z+.02-vP0.y*.2))+smoothstep(.03,.022,abs(vP0.z+.27)); alb=vec3(.60,.20,.035)*gy*(.8+.4*gr); alb=mix(alb,vec3(.66,.66,.62),min(bar,1.)); alb=mix(alb,vec3(.03),smoothstep(-.44,-.49,vP0.z)*.8);`});var Dd={spark:[.8,.74,1],glint:[.62,.5,1],jack:[.72,.7,1],banner:[.62,1.22,.92],clown:[.9,.8,1]},Od={spark:`bony`,glint:`bony`,jack:`bony`,banner:`bony`,clown:`bony`,shark:`shark`,turtle:`turtle`,manta:`manta`,whale:`whale`,grouper:`bony`,snapper:`bony`},kd=e=>!!(Od[e]&&Al.shapes?.head[Dd[e]?`fish`:e]&&Al.pictures[Dd[e]?`snapper`:e]),Ad=(e,t)=>{let n=Hl(Dd[e]?`fish`:e,t,(e,t,n,r)=>.62+.38*Math.min(1,r+1.15));return Dd[e]&&n.scale(...Dd[e]),n};function jd(e){return{swim:`attribute vec4 iPos, iFwd, iAnim; attribute vec4 iUp; attribute vec3 iCol; varying vec4 vS; varying vec3 vP0; varying float vN0;`,swimMain:`vS=vec4(iAnim.w,iUp.w,0.,0.); vP0=p; vN0=n.y; vCol*=iCol; { ${Td[Od[e]]} }
      vec3 F=iFwd.xyz, X=normalize(cross(iUp.xyz,F)), Y=cross(F,X); p*=iPos.w; vec4 w=vec4(iPos.xyz+X*p.x+Y*p.y+F*p.z,1.); n=normalize(X*n.x+Y*n.y+F*n.z);`,skinCode:`varying vec4 vS; varying vec3 vP0; varying float vN0;
      void skin(inout vec3 alb, inout vec3 n, inout float glow, inout float gloss, inout float wrap){ if(vAux.z>-.5) alb*=pow(texture2D(uMap,vUv2).rgb,vec3(2.2)); glow=0.; ${Ed[e]} }`,map:Al.pictures[Dd[e]?`snapper`:e],twoSide:!1,cast:!1,dust:0,rim:.1}}var Md=3200,Nd=wl.indexOf(`loop`),Pd=wl.indexOf(`hide`),Fd=wl.indexOf(`rest`),Id={turtle:.035,manta:.028,whale:.007},Ld=class{constructor(e,t,n,r){this.eco=e,this.field=t,this.q=r,this.group=new cn,this.group.name=`life`;for(let e of[`fx`,`fy`,`fz`,`ux`,`uy`,`uz`,`phase`,`amp`,`bend`,`uid`,`lx`,`ly`,`lz`])this[e]=new Float32Array(Md);this.sphere=new nr,this.n=[0,1,0],this.shown=0,this.kinds=ml.map(e=>{let t=pl[e],i=kd(e),a=n.make(i?jd(e):xd(e,t.body));return{id:e,S:t,lods:[0,1].map(n=>{let r=i?Ad(e,n):Sd(e,t.body,n),o=new ra;o.index=r.index;for(let e in r.attributes)o.setAttribute(e,r.attributes[e]);let s={iPos:4,iFwd:4,iUp:4,iAnim:4,iCol:3},c={};for(let e in s)c[e]=new Rr(new Float32Array(Math.max(t.cap,t.n)*1.2*s[e]|0),s[e]).setUsage(Ve),o.setAttribute(e,c[e]);o.instanceCount=0;let l=new Pr(o,a);return l.frustumCulled=!1,l.name=e,this.group.add(l),{g:o,buf:c,m:l,n:0,max:c.iPos.count}}),heave:Id[t.body]??0,far:Math.min(r.far*1.05,r.fishFar*J(.42+t.len*1.1,.5,3)),near:5+t.len*9}})}update(e,t,n){let r=this.eco,i=J(r.acc/vl),a=this.kinds;for(let e of a)for(let t of e.lods)t.n=0;this.shown=0;for(let o=0;o<r.top;o++){if(!r.alive[o])continue;let s=a[r.sp[o]],c=s.S,l=r.px[o]+(r.x[o]-r.px[o])*i,u=r.py[o]+(r.y[o]-r.py[o])*i,d=r.pz[o]+(r.z[o]-r.pz[o])*i,f=c.len*r.size[o],p=Math.hypot(l-t.x,u-t.y,d-t.z),m=this.uid[o]!==r.uid[o],h=r.act[o];if(p>s.far&&!m){this.uid[o]=-1;continue}let g=r.vx[o],_=r.vy[o],v=r.vz[o],y=Math.hypot(g,_,v),b=t=>m?1:1-Math.exp(-e*t),x,S,C,w=0,T=1,E=0,D=0;if(c.drift)[x,S,C]=r.axis(o,c),w=1,T=0;else if(c.crawl)this.field.normal(l,d,this.n,.4),w=this.n[0],T=this.n[1],E=this.n[2],y>.02?(x=-v/y,C=g/y):(x=this.fx[o],C=this.fz[o],!x&&!C&&(x=1)),S=-(x*w+C*E)/Math.max(T,.2);else if(h===Pd&&c.den){let e=(r.dens[r.uid[o]*7%r.dens.length]?.[3]??0)+.35*Math.sin(r.t*.23+o*2.4);x=Math.cos(e),S=.12+.08*Math.sin(r.t*.4+o),C=Math.sin(e)}else y<.04?(x=this.fx[o]||1,S=this.fy[o]*.9,C=this.fz[o]):(x=g/y,S=_/y*(c.len>1?.9:.75),C=v/y);m&&(this.uid[o]=r.uid[o],this.phase[o]=$c(r.uid[o],5)*40,this.lx[o]=x,this.ly[o]=S,this.lz[o]=C,this.ux[o]=w,this.uy[o]=T,this.uz[o]=E,this.amp[o]=.7,this.bend[o]=0,this.fx[o]=x,this.fy[o]=S,this.fz[o]=C);let O=this.fx[o],k=this.fy[o],A=this.fz[o],ee=b(c.drift?.8:c.len>1?4:9),j=Math.hypot(x,S,C)||1;x/=j,S/=j,C/=j,D=e>0&&!m?A*x-O*C:0,O+=(x-O)*ee,k+=(S-k)*ee,A+=(C-A)*ee;let M=Math.hypot(O,k,A);M<.05&&(O=-C,k=S,A=x,M=Math.hypot(O,k,A)||1),O/=M,k/=M,A/=M;let N=this.ux[o],P=this.uy[o],F=this.uz[o],te=J(D*(c.body===`manta`?5:c.body===`turtle`||c.len>1.5?3.5:1.6),-.95,.95),I=A,ne=-O;if(h!==Nd){let e=b(c.len>1?1.6:5);N+=(w+I*te-N)*e,P+=(T-P)*e,F+=(E+ne*te-F)*e}let re=N*O+P*k+F*A;N-=O*re,P-=k*re,F-=A*re,M=Math.hypot(N,P,F),M<.02&&(N=0,P=A,F=-k,M=Math.hypot(P,F)||1),N/=M,P/=M,F/=M,this.fx[o]=O,this.fy[o]=k,this.fz[o]=A,this.ux[o]=N,this.uy[o]=P,this.uz[o]=F;let ie=r.pph[o]+(r.ph[o]-r.pph[o])*i;if(this.bend[o]+=(J(-D*2.2,-1,1)-this.bend[o])*b(5),c.crawl)this.amp[o]+=(J(y*9)-this.amp[o])*b(2),this.phase[o]+=e*43.98*Math.min(y/f,9);else{let e=h===Pd?.12:h===Fd?Math.min(r.ef[o],.3):c.drift?r.ef[o]:.07+.93*r.ef[o];this.amp[o]+=(e-this.amp[o])*b(c.len>5?2:6),this.phase[o]=ie*6.28319}let ae=this.bend[o],oe=0;if(c.drift){let e=b(.45);this.lx[o]+=(O-this.lx[o])*e,this.ly[o]+=(k-this.ly[o])*e,this.lz[o]+=(A-this.lz[o])*e;let t=P*A-F*k,n=F*O-N*A,i=N*k-P*O,a=r.field.current(l,u,d,r.t,this.cur??=[0,0,0]),s=this.lx[o]+(g-a[0]*.8)*1.6,c=this.ly[o],f=this.lz[o]+(v-a[2]*.8)*1.6;ae=-(s*t+c*n+f*i),oe=-(s*N+c*P+f*F)}if(p>s.far||(this.sphere.center.set(l,u,d),this.sphere.radius=f*(c.drift?2.2:1.1),n&&!n.intersectsSphere(this.sphere)))continue;let L=s.lods[p<s.near?0:1],se=L.n;if(se>=L.max)continue;L.n++,this.shown++;let ce=L.buf,le=se*4,ue=$c(r.uid[o],9),de=Math.min(1,(s.far-p)/(s.far*.08));ce.iPos.array.set([l,u-Math.sin(this.phase[o])*this.amp[o]*f*s.heave,d,f*de],le);let fe=ce.iFwd.array,pe=ce.iUp.array,me=ce.iAnim.array,he=ce.iCol.array;fe[le]=O,fe[le+1]=k,fe[le+2]=A,fe[le+3]=oe,pe[le]=N,pe[le+1]=P,pe[le+2]=F,pe[le+3]=1,me[le]=this.phase[o],me[le+1]=this.amp[o],me[le+2]=ae,me[le+3]=ue;let ge=(c.body===`fish`&&!c.ambush?1.18:.86)+ue*.24;he[se*3]=ge*(1+($c(r.uid[o],2)-.5)*.14),he[se*3+1]=ge,he[se*3+2]=ge*(1+($c(r.uid[o],3)-.5)*.14)}for(let e of a)for(let t of e.lods)if(t.g.instanceCount=t.n,t.m.visible=t.n>0,t.n)for(let e in t.buf){let n=t.buf[e];n.clearUpdateRanges(),n.addUpdateRange(0,t.n*n.itemSize),n.needsUpdate=!0}}},Rd=[[.5,.72,1],[.95,.8,.42],[.62,.85,.75],[.9,.7,.66]],zd=class{constructor(e,t,n,r){let i=new el(77);this.spots=[],this.eye=new U(1e9,0,0),this.near=[],this.cap=r.fry??300,this.far=r.fryFar??24;for(let[n,r]of[[`table`,1],[`stag`,3],[`acro`,3],[`brain`,5],[`tubes`,6],[`barrel`,3],[`fan`,7],[`fingers`,6],[`leafc`,6]])(e[n]??[]).forEach((e,n)=>{if(n%r||e[1]<-26||t.dist(e[0],e[1]+1.1,e[2])<.45)return;let a=9+i.int(12);this.spots.push({x:e[0],y:e[1]+.25,z:e[2],n:a,hue:Rd[Math.floor((Math.sin(e[0]*.06)+Math.cos(e[2]*.07)+2)*.999)%4],fear:0,fish:Array.from({length:a},()=>({a:i.range(0,6.28),r:i.range(.2,1.25),h:i.range(.35,1.9),w:i.range(.35,.8)*(i.next()<.5?-1:1),s:i.range(.1,.17),k:i.range(.7,1.7),q:i.next()}))})});let a=kd(`glint`),o=a?Ad(`glint`,1):Sd(`glint`,`fish`,1),s=this.g=new ra;s.index=o.index;for(let e in o.attributes)s.setAttribute(e,o.attributes[e]);this.buf={};for(let[e,t]of[[`iPos`,4],[`iFwd`,4],[`iUp`,4],[`iAnim`,4],[`iCol`,3]])this.buf[e]=new Rr(new Float32Array(this.cap*t),t).setUsage(Ve),s.setAttribute(e,this.buf[e]);this.mesh=new Pr(s,n.make(a?jd(`glint`):xd(`glint`,`fish`))),this.mesh.frustumCulled=!1,this.mesh.name=`fry`}update(e,t,n,r,i){this.eye.distanceTo(n)>3&&(this.eye.copy(n),this.near=this.spots.filter(e=>Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<this.far+3).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)));let a=0,o=this.buf.iPos.array,s=this.buf.iFwd.array,c=this.buf.iUp.array,l=this.buf.iAnim.array,u=this.buf.iCol.array,d=this.ball??=new nr(void 0,1.8);for(let f of this.near){let p=0;for(let e of i)p=Math.max(p,J(1.6-Math.hypot(e.x-f.x,e.y-f.y-.7,e.z-f.z)/e.r));if(f.fear+=(p-f.fear)*Math.min(1,e*(p>f.fear?5:.5)),d.center.set(f.x,f.y+.7,f.z),r&&!r.intersectsSphere(d))continue;let m=Math.hypot(f.x-n.x,f.y-n.y,f.z-n.z),h=J((this.far-m)/4);if(h){for(let e of f.fish){if(a>=this.cap)break;let n=e.a+t*e.w,r=1-f.fear*.82,i=(e.r+.12*Math.sin(t*e.k+e.a))*r,d=e.w*i,p=Math.cos(t*e.k+e.a)*.12*e.k*r,m=Math.cos(n),g=Math.sin(n),_=-g*d+m*p,v=m*d+g*p,y=Math.cos(t*.6*e.k+e.a*3)*.05,b=Math.hypot(_,y,v)||1,x=a*4;o[x]=f.x+m*i,o[x+1]=f.y+e.h*r+Math.sin(t*.6*e.k+e.a*3)*.08,o[x+2]=f.z+g*i,o[x+3]=e.s*h,s[x]=_/b,s[x+1]=y/b,s[x+2]=v/b,c[x]=0,c[x+1]=1,c[x+2]=0,c[x+3]=1,l[x]=t*(9+e.k*5)+e.a*9,l[x+1]=.8,l[x+2]=0,l[x+3]=e.q;let S=1.25+e.q*.4;u[a*3]=f.hue[0]*S,u[a*3+1]=f.hue[1]*S,u[a*3+2]=f.hue[2]*S,a++}if(a>=this.cap)break}}if(this.g.instanceCount=a,this.mesh.visible=a>0,a)for(let e in this.buf){let t=this.buf[e];t.clearUpdateRanges(),t.addUpdateRange(0,a*t.itemSize),t.needsUpdate=!0}}},Bd=cu,Vd=Math.PI/2;function Hd(e,t,n,r,i,a,o,s,c=.8){if(i-r<.01||o-a<.01)return;let l=(e,r)=>[t.a[0]+t.d[0]*e+t.n[0]*n,r,t.a[1]+t.d[1]*e+t.n[1]*n],u=l(r,a),d=l(i,a),f=l(i,o),p=l(r,o),m=(d[1]-u[1])*(p[2]-u[2])-(d[2]-u[2])*(p[1]-u[1]),h=(d[0]-u[0])*(p[1]-u[1])-(d[1]-u[1])*(p[0]-u[0]),g=Math.max(1,Math.round((i-r)/c)),_=Math.max(1,Math.round((o-a)/c));(m*t.n[0]+h*t.n[1])*s>0?e.face(u,d,f,p,g,_):e.face(d,u,p,f,g,_)}function Ud(e,t,n,r,i,a,o,s){let c=-n*t.trim0,l=t.L+n*t.trim1*1;for(let l of o)Hd(e,t,n,c,l.s-l.w/2,r,i,a,s),Hd(e,t,n,l.s-l.w/2,l.s+l.w/2,r,r+l.b,a,s),Hd(e,t,n,l.s-l.w/2,l.s+l.w/2,r+l.t,i,a,s),c=l.s+l.w/2;Hd(e,t,n,c,l,r,i,a,s)}var Wd=(e,t)=>{let n=1e9,r=-1e9;for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=Math.min(a[1],o[1]),c=Math.max(a[1],o[1]);if(!(t<s-1e-6||t>c+1e-6))if(c-s<1e-6)n=Math.min(n,a[0],o[0]),r=Math.max(r,a[0],o[0]);else{let e=a[0]+(o[0]-a[0])*(t-a[1])/(o[1]-a[1]);n=Math.min(n,e),r=Math.max(r,e)}}return[n,r]};function Gd(e,t,n,r,i=.9){let a=[...new Set(t.map(e=>e[1]))].sort((e,t)=>e-t),o=[];for(let e=0;e<a.length-1;e++){let t=Math.max(1,Math.round((a[e+1]-a[e])/i));for(let n=0;n<t;n++)o.push(a[e]+(a[e+1]-a[e])*n/t)}o.push(a[a.length-1]);let s=Math.max(...t.map(e=>e[0]))-Math.min(...t.map(e=>e[0])),c=Math.max(1,Math.round(s/i)),l=e.count;for(let i of o){let[a,o]=Wd(t,i);for(let t=0;t<=c;t++)e.vert(a+(o-a)*t/c,n,i,0,r,0,t/c,0)}for(let t=0;t<o.length-1;t++)for(let n=0;n<c;n++){let i=l+t*(c+1)+n;r>0?e.quad(i,i+c+1,i+c+2,i+1):e.quad(i,i+1,i+c+2,i+c+1)}}var Kd=(e,t,n,r)=>[[e,n],[t,n],[t,r],[e,r]];function qd(e,t){let n=e.length,r=0;for(let t=0;t<n;t++){let i=e[t],a=e[(t+1)%n];r+=i[0]*a[1]-a[0]*i[1]}let i=r>0?1:-1;return e.map((r,a)=>{let o=e[(a+n-1)%n],s=e[(a+1)%n],c=[r[0]-o[0],r[1]-o[1]],l=[s[0]-r[0],s[1]-r[1]],u=Math.hypot(...c),d=Math.hypot(...l),f=[c[1]/u*i,-c[0]/u*i],p=[l[1]/d*i,-l[0]/d*i],m=1+f[0]*p[0]+f[1]*p[1];return[r[0]+(f[0]+p[0])/m*t,r[1]+(f[1]+p[1])/m*t]})}var Jd=Nu.filter(e=>!e.link).flatMap(e=>Hu(e).flatMap(t=>t.open.filter(e=>e.kind===`window`).flatMap(n=>[.25,.75].flatMap(r=>[.25,.75].map(i=>{let a=n.s+(r-.5)*n.w;return{room:e.id,p:[t.a[0]+t.d[0]*a,-20+n.b+(n.t-n.b)*i,t.a[1]+t.d[1]*a],n:t.n,k:n.w*(n.t-n.b)/4}})))));function Yd(e,t,n,r,i,a,o){let s=0;for(let c of Jd){if(c.room!==e)continue;let l=c.p[0]-t,u=c.p[1]+.9-n,d=c.p[2]-r,f=l*l+u*u+d*d,p=Math.sqrt(f)||1,m=Math.max(0,(l*i+u*a+d*o)/p)*.85+.15,h=Math.max(0,-(l*c.n[0]+d*c.n[1])/p);s+=c.k*m*h/(f+.6)}return Math.min(1,s*.62)}function Xd(e){let t=e.attributes.position.array,n=e.attributes.normal.array,r=new Float32Array(t.length),i=e.attributes.aux.array,a=Nu.map(e=>{let t=e.poly.map(e=>e[0]),n=e.poly.map(e=>e[1]);return{r:e,x0:Math.min(...t)-.4,x1:Math.max(...t)+.4,z0:Math.min(...n)-.4,z1:Math.max(...n)+.4}}),o=(e,t)=>{let n=null,r=1e9;for(let i of a){if(e<i.x0||e>i.x1||t<i.z0||t>i.z1)continue;let a=Ku(i.r.poly,e,t)?0:.5+(i.r.link?0:.1);a<r&&(r=a,n=i.r)}return n};for(let e=0,a=0;e<t.length;e+=3,a+=4){let s=n[a]/127,c=n[a+1]/127,l=n[a+2]/127,u=t[e]+s*.12,d=t[e+1],f=t[e+2]+l*.12,p=o(u,f),m=p?.id,h=.06,g=.068,_=.078;for(let e of zu){let t=e.p[0]-u,n=e.p[1]-d,r=e.p[2]-f,i=Math.hypot(t,n,r),a=e.room===m;if(i>e.reach*(a?1.3:.75))continue;let o=Math.max(0,1-i/(e.reach*1.35))**2*(Math.max(0,(t*s+n*c+r*l)/(i||1))*.8+.28)*(a?1:.22)/(.34+i*.1);h+=e.c[0]*o,g+=e.c[1]*o,_+=e.c[2]*o}if(p){let e=d- -20,t=J(e/.5),n=J((p.h-e)/.45),r=c>.7?1:(.62+.38*t)*(.72+.28*n);i[a]*=r,i[a+1]=p.link?0:Yd(m,u,d,f,s,c,l)}r[e]=h,r[e+1]=g,r[e+2]=_}return e.setAttribute(`light`,new Yn(r,3)),e}function Zd(e,t){let n=new cn,r=new uu,i=new uu,a=new uu;new uu;let o=new el(e.world.seed^22439),s=[.6,.61,.58],l=[.8,.3,.07],u=[.3,.33,.35],d=[.1,.115,.13];n.name=`station`;for(let t of Nu){let n=Hu(t),o=t.link?.18:.42,c=-20+t.h,f=qd(t.poly,o).map(([e,n])=>t.link?[`t2`,`t5`,`t6`,`t7`].includes(t.id)?[J(e,t.poly[0][0]+.3,t.poly[1][0]-.3),n]:[e,J(n,t.poly[0][1]+.3,t.poly[2][1]-.3)]:[e,n]),p=e=>t.link&&(()=>{let t=(e.a[0]+e.b[0])/2,n=(e.a[1]+e.b[1])/2;return Nu.some(e=>!e.link&&e.open.some(e=>e.kind!==`window`&&Math.hypot(e.at[0]-t,e.at[1]-n)<.9))})();for(let e of n){if(e.trim0=e.trim1=0,p(e))continue;i.set(t.wall,{surf:t.wood?Bd.plain:Bd.panel}),Ud(i,e,0,-20,c,1,e.open,.7);let m=(t,n,r,a,o)=>{let s=0;for(let c of[...e.open.filter(e=>t- -20<e.t&&t+n- -20>e.b),{s:e.L+9,w:18}]){let l=Math.min(c.s-c.w/2,e.L);if(l-s>.05){i.set(a,o),Hd(i,e,r,s,l,t,t+n,1,1);let c=t+n,u=(t,n)=>[e.a[0]+e.d[0]*t+e.n[0]*n,c,e.a[1]+e.d[1]*t+e.n[1]*n];i.face(u(s,0),u(l,0),u(l,r),u(s,r)),i.face(u(s,r),u(l,r),u(l,0),u(s,0))}s=c.s+c.w/2}};if(m(-20,.14,.03,d,{surf:Bd.plain}),t.link||(m(c-.16,.06,.05,[.9,.95,1],{glow:t.id===`control`?.35:.9}),t.wood||m(-19.22,.07,.025,t.id===`airlock`?[.1,.1,.1]:l,{})),t.wood){for(let n=.2;n<e.L-.1;n+=.42)if(!e.open.some(e=>Math.abs(e.s-n)<e.w/2+.12)){i.set([.34,.21,.12],{surf:Bd.wood});let r=e.a[0]+e.d[0]*n+e.n[0]*.03,a=e.a[1]+e.d[1]*n+e.n[1]*.03;i.at(r,-20+t.h/2-.05,a,()=>i.box(0,0,0,.09,t.h-.5,.05),Math.atan2(-e.d[1],e.d[0]))}}let h={...e,trim0:0,trim1:0},g=n.indexOf(e),_=t.poly.length,v=f[g],y=f[(g+1)%_],b=Math.hypot(y[0]-v[0],y[1]-v[1]),x=(e.a[0]-v[0])*e.d[0]+(e.a[1]-v[1])*e.d[1];Object.assign(h,{a:v,b:y,L:b});let S=e.open.map(e=>({...e,s:e.s+x}));if(r.set(s,{surf:Bd.panel,ao:.92}),Ud(r,h,0,-20.55,c+.1,-1,S.filter(e=>e.kind!==`door`).map(e=>({...e,b:e.b+.55,t:e.t+.55})),3),t.link||(r.set(l,{surf:Bd.metal}),Hd(r,h,-.03,.1,b-.1,-20.42,-20.2,-1,9)),!t.link)for(let n of[0,b])r.set(u,{surf:Bd.metal}),r.at(v[0]+e.d[0]*n,0,v[1]+e.d[1]*n,()=>r.box(0,(-20+c)/2-.25,0,.3,t.h+.9,.3),Math.atan2(-e.d[1],e.d[0]));for(let t of e.open){let n=[e.a[0]+e.d[0]*t.s,e.a[1]+e.d[1]*t.s],s=Math.atan2(-e.d[1],e.d[0]),c=e.n[0]*-Math.sin(-s)+e.n[1]*Math.cos(-s)>0?1:-1,f=t.t-t.b,p=-20+(t.t+t.b)/2,m=t.kind===`window`?o+.16:o+.1;for(let[e,a]of[[i,1],[r,0]])e.at(n[0],p,n[1],()=>{let n=a?c*-.02:c*-(o-.04),r=a?.1:.17,i=a?t.kind===`window`?d:l:u;if(e.set(i,{surf:Bd.metal}),!(!a&&t.kind===`door`)){if(e.box(0,f/2+r/2,n,t.w+r*2,r,.2),t.b>0&&e.box(0,-f/2-r/2,n,t.w+r*2,r,a?.34:.2),e.box(t.w/2+r/2,0,n,r,f,.2),e.box(-t.w/2-r/2,0,n,r,f,.2),a){e.set(t.kind===`window`?[.24,.26,.28]:[.35,.37,.38],{surf:Bd.plain,ao:.8});let n=.04*c,r=-c*m,i=t.w/2,a=f/2,o=(...t)=>c>0?e.face(...t):e.face(...t.reverse());o([-i,a,r],[i,a,r],[i,a,n],[-i,a,n]),o([-i,-a,n],[i,-a,n],[i,-a,r],[-i,-a,r]),o([-i,-a,n],[-i,-a,r],[-i,a,r],[-i,a,n]),o([i,-a,r],[i,-a,n],[i,a,n],[i,a,r])}t.w>4&&(e.set(u,{surf:Bd.metal}),e.box(0,0,n,.09,f,.12))}},s);t.kind===`window`&&a.at(n[0],p,n[1],()=>{a.set([.6,.9,1]),a.face([-t.w/2,-f/2,-c*o*.6],[t.w/2,-f/2,-c*o*.6],[t.w/2,f/2,-c*o*.6],[-t.w/2,f/2,-c*o*.6])},s),t.kind===`hatch`&&(i.set([.75,.5,.1],{surf:Bd.metal}).at(n[0],p,n[1],()=>{i.box(0,0,0,t.w,f,.18),i.set(d).tube(Array.from({length:17},(e,t)=>[Math.cos(t/16*6.2832)*.3,Math.sin(t/16*6.2832)*.3,c*.18]),.03,6,{caps:!1}),i.box(0,0,c*.16,.56,.05,.05),i.box(0,0,c*.16,.05,.56,.05)},s),r.set([.75,.42,.08],{surf:Bd.metal}).at(n[0],p,n[1],()=>r.box(0,0,-c*(o-.1),t.w,f,.16),s))}}let m={surf:t.wood?Bd.wood:Bd.floor};if(t.pool){let[e,n,a,o]=t.pool,s=t.poly.map(e=>e[0]),c=t.poly.map(e=>e[1]),l=Math.min(...s),d=Math.max(...s),f=Math.min(...c),p=Math.max(...c);i.set(t.floor,m);for(let t of[Kd(l,e,f,p),Kd(n,d,f,p),Kd(e,n,f,a),Kd(e,n,o,p)])Gd(i,t,-20,1);r.set(u,{surf:Bd.panel,ao:.7});for(let t of[Kd(l,e,f,p),Kd(n,d,f,p),Kd(e,n,f,a),Kd(e,n,o,p)])Gd(r,t,-20.55,-1,4)}else i.set(t.floor,m),Gd(i,t.poly,-20,1,.8),r.set(u,{surf:Bd.panel,ao:.6}),Gd(r,f,-20.55,-1,5);i.set(t.id===`control`?[.2,.22,.24]:t.wood?[.52,.46,.38]:[.66,.68,.68],{surf:Bd.panel,ao:.9}),Gd(i,t.poly,c,-1,.8);let h=t.id===`lounge`?[[0,0],[-1.1,.9],[-2.8,1.75],[-5,2.3],[-7.4,2.5]]:t.link?[[0,0],[-.35,.18]]:[[0,0],[-.55,.42],[-1.5,.72]];for(let e=0;e<h.length;e++){let n=qd(f,h[e][0]),i=c+.1+h[e][1];if(e===h.length-1){r.set(s,{surf:Bd.panel}),Gd(r,n,i,1,4);break}let a=qd(f,h[e+1][0]),o=c+.1+h[e+1][1];r.set(e===1&&!t.link?l:s,{surf:Bd.panel});for(let e=0;e<n.length;e++){let t=(e+1)%n.length;r.face([n[t][0],i,n[t][1]],[n[e][0],i,n[e][1]],[a[e][0],o,a[e][1]],[a[t][0],o,a[t][1]])}}if(!t.link){let n=qd(t.poly,-.6),i=n.length>8?n.filter((e,t)=>t%4==1):n.length===8?n.filter((e,t)=>t%2):n;for(let[n,a]of i){let i=e.height(n,a);r.set(u,{surf:Bd.metal}),r.cyl(n,i-.4,a,.24,-20.5-i+.4,10),r.cyl(n,i-.25,a,.85,.45,12,.6),r.set(l,{surf:Bd.metal}).cyl(n,-21.5,a,.3,.3,10);let o=[t.poly.reduce((e,t)=>e+t[0],0)/t.poly.length,t.poly.reduce((e,t)=>e+t[1],0)/t.poly.length];r.set(u,{surf:Bd.metal}).tube([[n,i+.8,a],[n+(o[0]-n)*.4,-20.6,a+(o[1]-a)*.4]],.09,6)}}}r.set(u,{surf:Bd.metal}).cyl(3.8,-16.4,2.6,.12,6.4,8,.05),r.set(l,{surf:Bd.metal}).ball(3.8,-9.9,2.6,.2,8);for(let e=0;e<3;e++)r.set(u).box(3.8,-14+e*1.3,2.6,1.6-e*.4,.05,.05);r.set([.75,.76,.72],{surf:Bd.metal}),r.at(-3.4,-15.3,2.2,()=>{r.lathe(0,0,0,[[0,0],[.4,.08],[.75,.3],[.95,.6]],16,{sharp:!1}),r.lathe(0,.02,0,[[.93,.6],[.73,.3],[.38,.1],[0,.03]],16,{sharp:!1})},.6,-.5,.2);for(let[t,n]of[[-11.5,21.6],[-11.5,24]]){r.set(s,{surf:Bd.metal}).at(t,-19.4,n,()=>r.lathe(0,-1.7,0,[[0,0],[.6,.12],[.95,.5],[.95,2.9],[.6,3.3],[0,3.42]],18,{sharp:!1}),0,0,Vd),r.set(l,{surf:Bd.metal});for(let e of[-.8,.8])r.at(t+e,-19.4,n,()=>r.lathe(0,-.08,0,[[.97,0],[1,.02],[1,.14],[.97,.16]],18),0,0,Vd);r.set(u,{surf:Bd.metal});for(let i of[-1,1])r.box(t+i,(-20.4+e.height(t,n))/2,n,.16,-20.4-e.height(t,n)+.6,1.2)}for(let[e,t]of[[[6.6,-5],[8.6,-5.5]],[[-9,9],[-12.4,8]],[[9.4,18],[11,19.8]],[[-6.4,5.4],[-8.6,8.4]]])for(let n=0;n<3;n++)r.set(n===1?l:u,{surf:Bd.metal}).tube([[e[0],-19.7+n*.28,e[1]],[(e[0]+t[0])/2,-19.9+n*.28,(e[1]+t[1])/2+.3],[t[0],-19.7+n*.28,t[1]]],.09,6);i.set([.55,.42,.1],{surf:Bd.metal});let{x0:f,x1:p,z0:m,z1:h}=Gu;for(let[e,t]of[[[f,m],[f,h]],[[p,h],[p,m]],[[p,m],[f,m]],[[f,h],[p,h]]])i.set([.4,.44,.46],{surf:Bd.panel}),i.face([e[0],-20.6,e[1]],[t[0],-20.6,t[1]],[t[0],-20,t[1]],[e[0],-20,e[1]],8,1),i.face([t[0],-20.6,t[1]],[e[0],-20.6,e[1]],[e[0],-20,e[1]],[t[0],-20,t[1]],8,1);r.set(l,{surf:Bd.metal});for(let[e,t]of[[f,m],[p,m],[f,h],[p,h]])r.box(e,-21.4,t,.2,1.8,.2);for(let[e,t,n,i]of[[0,m,8,.16],[0,h,8,.16],[f,17,.16,8],[p,17,.16,8]])r.box(e,-22.25,t,n,.16,i);$d(i,-20,o);{let t=.9,n=e.world.bounds,r=Math.max(n.maxX-n.minX,n.maxZ-n.minZ)/2/t*.78,a=(n.minX+n.maxX)/2,o=(n.minZ+n.maxZ)/2,s=new Int32Array(85**2).fill(-1),c=(t,n)=>-19+Math.max(0,.2+e.height(a+t*r,o+n*r)/800);for(let n=0;n<=84;n++)for(let l=0;l<=84;l++){let u=(l/84*2-1)*t,d=(n/84*2-1)*t;if(u*u+d*d>t*t)continue;let f=.03,p=-e.height(a+u*r,o+d*r),m=c(u-f,d)-c(u+f,d),h=c(u,d-f)-c(u,d+f),g=Math.hypot(m,2*f,h),_=J(p/150),v=Math.abs(p%15-7.5)>6.3?1.9:1,y=J((22-p)/14),b=J(.5+(m*.7+h*.5)/g*1.6,.25,1.5);i.set([(.03+.62*y*y)*v*b,(.1+.34*y+.12*(1-_))*v*b,(.2+.12*y+.1*(1-_))*v*b],{glow:.5}),s[n*85+l]=i.count,i.vert(u,c(u,d),d,m/g,2*f/g,h/g)}for(let e=0;e<84;e++)for(let t=0;t<84;t++){let n=e*85+t,r=s[n],a=s[n+1],o=s[n+84+2],c=s[n+84+1];r>=0&&a>=0&&o>=0&&c>=0&&i.quad(r,c,o,a)}i.set([1,.55,.15],{glow:2}).ball((0-a)/r,c((0-a)/r,(0-o)/r)+.02,(0-o)/r,.018,8)}Qd(e,t,n,-20);let g=t.make({grime:.75}),_=t.make({dry:!0,grime:.08,twoSide:!1}),v=new Pr(r.geometry(),g);v.userData.still=!0,v.name=`hull`;let y=new Pr(Xd(i.geometry()),_);y.name=`inside`,y.renderOrder=-5;let b=new Ci({uniforms:Z,transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec3 vW,vN; varying vec2 vU; void main(){ vU=uv; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Gl} varying vec3 vW,vN; varying vec2 vU; void main(){ vec3 v=normalize(uEye-vW); float f=pow(1.-abs(dot(v,normalize(vN))),3.); vec2 e=min(vU,1.-vU); float edge=1.-smoothstep(0.,.06,min(e.x,e.y)); float sm=texture2D(uTex,vU*1.7).r; float st=smoothstep(.02,.0,abs(fract(vU.x*1.3+vU.y*.35)-.4)-.05)*.02; float film=smoothstep(.10,.0,min(e.x,e.y)-.09*texture2D(uTex,vU*2.3+vW.xz*.1).r)*smoothstep(.35,.65,texture2D(uTex,vU*vec2(9.,6.)+vW.y*.3).r); vec3 c=mix(mix(vec3(.75,.9,1.),vec3(.35,.6,.65),edge),vec3(.10,.13,.07),film*.8); gl_FragColor=vec4(c,film*.24+(.018+f*.22+edge*.10+st+.02*sm)*step(.01,uDry)+(.10+f*.25)*step(uDry,.01)); }`}),x=new Pr(a.geometry(),b);x.renderOrder=6,x.name=`glass`;let S=new Ci({uniforms:Z,transparent:!0,side:2,depthWrite:!1,vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Gl} varying vec3 vW; void main(){ vec2 q=vW.xz*.16; vec4 a=texture2D(uTex,q+uTime*.02), b=texture2D(uTex,q*1.9-uTime*vec2(.025,.017)); vec3 v=normalize(uEye-vW); vec3 n=normalize(vec3(a.r-b.r,3.2,b.r-a.g*.6-.2)); float f=.05+.75*pow(1.-abs(dot(v,n)),4.); float w=min(a.a,b.a); vec3 h=normalize(v+normalize(vec3(.3,1.,.2))); vec3 c=mix(vec3(.02,.20,.24),vec3(.55,.72,.78),f)+vec3(.35,.85,.85)*w*.5+vec3(1.,.95,.85)*pow(max(dot(n,h),0.),90.)*.9; if(uDry<.01) c=throughWater(c,vW); gl_FragColor=vec4(tone(c*.9),mix(.55,.92,f)); }`}),C=new pi(8,8,1,1);C.rotateX(-Vd);let w=new Pr(C,S);w.position.set(0,Gu.y,17),w.renderOrder=5,w.name=`pool`,n.add(v,y,x,w);let T={},E=[];for(let e of Nu)for(let t of Hu(e))for(let e of t.open)if(e.kind===`door`){let r=e.w;if(!T[r]){let t=new uu;t.set([.5,.53,.54],{surf:Bd.plain}).box(0,1.225,0,e.w/2,2.45,.07),t.set(l).box(0,1.25,0,e.w/2-.16,.08,.085),t.set([.03,.05,.06],{glow:0}).box(0,1.75,0,e.w/4,.5,.08),t.set([.2,.9,.8],{glow:1.2}).box(0,2.2,0,.3,.03,.082),T[r]=t.geometry();let n=T[r].attributes.position.count,i=new Float32Array(n*3).fill(.55);T[r].setAttribute(`light`,new Yn(i,3))}let i=.24,a={x:t.a[0]+t.d[0]*e.s-t.n[0]*i,z:t.a[1]+t.d[1]*e.s-t.n[1]*i,dx:t.d[0],dz:t.d[1],w:e.w,open:0,leaves:[-1,1].map(e=>{let i=new Pr(T[r],_);return i.rotation.y=Math.atan2(-t.d[1],t.d[0]),i.userData.s=e,i.renderOrder=-5,n.add(i),i})};E.push(a)}let D=new Map,O=new Map,k=Xu.map(e=>{if(!D.has(e.id)){let n=document.createElement(`canvas`);n.width=640,n.height=360;let r=new Zr(n);r.generateMipmaps=!0,r.minFilter=c,r.anisotropy=4,D.set(e.id,{id:e.id,canvas:n,tex:r,mat:t.make({dry:!0,map:r})})}let r=e.w+`x`+e.h;if(!O.has(r)){let t=new uu;t.set([1,1,1],{surf:Bd.screen,glow:1.5}).face([-e.w/2,-e.h/2,0],[e.w/2,-e.h/2,0],[e.w/2,e.h/2,0],[-e.w/2,e.h/2,0]);let n=t.geometry();n.setAttribute(`light`,new Yn(new Float32Array(12).fill(.05),3)),O.set(r,n)}let i=new Pr(O.get(r),D.get(e.id).mat);return i.position.set(e.at[0],-20+e.at[1],e.at[2]),i.rotation.y=e.yaw,i.renderOrder=-4,n.add(i),i}),A=(t,n,r,i,a,o=0,s=-.55)=>e.add({kind:`box`,x:t,y:-20+(a+s)/2,z:n,hx:r,hy:(a-s)/2,hz:i,yaw:o});for(let t of Nu){if(t.pool){A(0,8,9.4,.42,t.h+.6),A(0,26,9.4,.42,t.h+.6),A(-9,17,.42,9,t.h+.6),A(9,17,.42,9,t.h+.6),e.add({kind:`box`,x:0,y:-20+t.h+.4,z:17,hx:9.4,hy:.5,hz:9.4});for(let[t,n,r,i]of[[-6.6,17,2.7,9],[6.6,17,2.7,9],[0,10.4,4,2.6],[0,23.6,4,2.6]])e.add({kind:`box`,x:t,y:-17.4,z:n,hx:r,hy:3.15,hz:i});continue}if(t.id===`lounge`){for(let e=0;e<4;e++)A(0,-16,9.1,3.75,t.h+1.2,e*Math.PI/4+Math.PI/8*0);continue}let n=t.poly.map(e=>e[0]),r=t.poly.map(e=>e[1]);A((Math.min(...n)+Math.max(...n))/2,(Math.min(...r)+Math.max(...r))/2,(Math.max(...n)-Math.min(...n))/2+.42,(Math.max(...r)-Math.min(...r))/2+.42,t.h+.7)}e.add({kind:`box`,x:0,y:-17.3,z:17,hx:9,hy:3.05,hz:9});for(let e of[21.6,24])A(-11.5,e,1.8,.95,1.6);return{group:n,doors:E,boards:D,screens:k,hull:v,inner:y,pool:w,glass:x}}function Qd(e,t,n,r){let i=document.createElement(`canvas`);i.width=1024,i.height=160;let a=i.getContext(`2d`);a.fillStyle=`#dfe2dc`,a.fillRect(0,0,1024,160),a.fillStyle=`#b8551c`,a.fillRect(0,0,26,160),a.fillRect(0,148,1024,12),a.font=`600 108px "Segoe UI",system-ui,sans-serif`,a.textBaseline=`middle`,a.fillStyle=`#1b2a30`,a.fillText(`HORIZON`,62,76),a.font=`400 40px "Segoe UI",system-ui,sans-serif`,a.fillText(`Marine Research Station`,562,56),a.fillText(`Depth 20 m`,562,104);let o=new Zr(i);o.anisotropy=4;let s=t.make({map:o}),c=new uu;c.set([.9,.9,.9],{surf:cu.screen,glow:.05}).face([-3.6,-.56,0],[3.6,-.56,0],[3.6,.56,0],[-3.6,.56,0]);let l=c.geometry();for(let[e,t,i,a]of[[-9.6,21.4,-Vd,4.9],[9.6,14.2,Vd,4.9],[0,26.6,0,5.1]]){let o=new Pr(l,s);o.position.set(e,r+a,t),o.rotation.y=i,n.add(o)}}function $d(e,t,n){let r=[.44,.28,.15],i=[.1,.27,.3],a=[.74,.7,.62],o=[.46,.49,.51],s=[.08,.09,.1],c=[.8,.82,.82],l=[.8,.32,.08],u=[.1,.75,.72],d=[.16,.36,.12],f=(n,r,i,a=0)=>e.at(n,t,r,i,a),p=(t,n,r,i=s)=>{e.set(i,{surf:4});for(let i of[-1,1])for(let a of[-1,1])e.box(i*(t/2-.06),r/2,a*(n/2-.06),.05,r,.05)},m=(t,n,i,a=r)=>{e.set(a,{surf:a===r?10:0}).box(0,i-.025,0,t,.05,n,.015),p(t,n,i-.05)},h=(t=i)=>{e.set(t).box(0,.46,0,.5,.09,.5,.03),e.box(0,.8,-.23,.48,.56,.08,.03),e.set(s,{surf:4}).cyl(0,.05,0,.035,.38,8);for(let t=0;t<5;t++)e.at(0,.05,0,()=>e.box(.14,0,0,.28,.04,.05),t*1.2566)},g=(t=1,r=14)=>{e.set([.75,.73,.68]).lathe(0,0,0,[[.2,0],[.27,.32],[.29,.36],[.25,.36]],14),e.set([.09,.06,.04]).cyl(0,.3,0,.25,.03,12);for(let i=0;i<r;i++){let a=i*2.4,o=i/r,s=t*(.5+.5*n.next()),c=.25+.35*n.next();e.set(d.map(e=>e*n.range(.7,1.35)),{ao:.6+.4*o}),e.count;for(let t of[1,-1]){let n=e.count;for(let n=0;n<=5;n++){let r=n/5,i=.055*Math.sin(Math.PI*(.1+.88*r)),o=Math.cos(a)*c*r*r,l=Math.sin(a)*c*r*r,u=.33+s*(r-.35*r*r);e.vert(o-Math.sin(a)*i,u,l+Math.cos(a)*i,Math.cos(a)*-.6*t,.7*t,Math.sin(a)*-.6*t),e.vert(o+Math.sin(a)*i,u,l-Math.cos(a)*i,Math.cos(a)*-.6*t,.7*t,Math.sin(a)*-.6*t)}for(let r=0;r<5;r++){let i=n+r*2;t>0?e.quad(i,i+1,i+3,i+2):e.quad(i,i+2,i+3,i+1)}}}},_=(t,n,r,i=l)=>e.set(i).lathe(t,n,r,[[.036,0],[.04,.09],[.034,.09],[.03,.02],[0,.02]],10),v=(t,r,i,a)=>{let o=0;for(let s=0;s<a;s++){let a=n.range(.025,.05),s=n.range(.18,.27);e.set(n.pick([[.5,.12,.1],[.12,.25,.4],[.7,.6,.35],[.15,.33,.25],[.65,.62,.55],[.3,.16,.3]])).box(t+o+a/2,r+s/2,i,a*.92,s,.17,.004),o+=a}},y=(t,n,r,i,a,o=2.2,c=[1,.97,.9])=>{e.set(s).box(t,n+.045,r,i+.08,.07,a+.08,.01),e.set(c,{glow:o}).box(t,n,r,i,.03,a,.005)};f(0,0,()=>{e.set(s,{surf:4}).lathe(0,0,0,[[.62,0],[.55,.1],[.5,.7],[.95,.86],[1.02,.92],[1.02,.98],[.94,.98]],28),e.set([.02,.1,.13],{glow:.6}).lathe(0,0,0,[[.94,.975],[0,.975]],28),e.set(u,{glow:1.5}).lathe(0,0,0,[[1.025,.935],[1.035,.95],[1.025,.965]],28)}),f(0,0,()=>{for(let e=0;e<4;e++)y(Math.cos(e*Vd)*1.7,3.5,Math.sin(e*Vd)*1.7,e%2?1.6:.16,e%2?.16:1.6)});for(let e of[-1,1])f(e*4.3,3.4,()=>g(1.1,16));for(let t of[-1,1])f(t*3.2,-4.35,()=>{e.set(r,{surf:10}).box(0,.42,0,1.3,.07,.42,.02),p(1.3,.42,.4),e.set(i).box(0,.48,0,1.24,.06,.4,.025)});for(let t=0;t<5;t++)f(5.72,1.7+t*.32,()=>{e.set(o,{surf:4}).box(.1,1.72,0,.12,.03,.03),e.set([l,i,[.75,.6,.2],l,[.2,.25,.3]][t]).box(.02,1.25,0,.16,.86,.26,.07)});for(let[n,r]of[[.55,1.05],[2.09,2.59]]){(e=>{for(let t=0;t<9;t++)e(n+(r-n)*(t+.5)/9,(r-n)/9)})((n,r)=>e.at(Math.cos(n)*4.6,t,-16+Math.sin(n)*4.6,()=>{let t=r*4.6+.03;e.set(i.map(e=>e*1.15)).box(0,.3,0,.86,.26,t,.05),e.box(.38,.66,0,.2,.62,t*1.08,.06),e.set(s).box(0,.09,0,.7,.16,t)},-n));for(let i of[.2,.8])e.at(Math.cos(n+(r-n)*i)*4.55,t+.56,-16+Math.sin(n+(r-n)*i)*4.55,()=>e.set(i<.5?l:a).box(.12,.05,0,.14,.36,.38,.06),-(n+(r-n)*i),0,-.25)}for(let t of[-1,1])f(t*3.9,-13.4,()=>{e.set(r,{surf:10}).lathe(0,0,0,[[0,.38],[.46,.38],[.48,.41],[.46,.44],[0,.44]],22),e.set(s,{surf:4}).lathe(0,0,0,[[.24,0],[.2,.03],[.05,.08],[.05,.38]],14),_(.12,.44,.1,t>0?l:a),t>0?v(-.2,.44,-.1,3):e.set(a).box(-.1,.45,0,.21,.015,.29)});f(0,-22.6,()=>{e.set(o,{surf:4}).lathe(0,0,0,[[.36,0],[.32,.05],[.07,.12],[.06,1.2]],16),e.at(0,1.38,0,()=>{e.set([.62,.44,.16],{surf:4}).lathe(0,-.55,0,[[.055,0],[.055,.25],[.075,.27],[.075,.8],[.1,.84],[.1,1.1],[.08,1.1]],16),e.set([.05,.12,.15],{glow:.3}).lathe(0,.5,0,[[.08,.02],[0,.03]],14)},0,-1.45,0)}),f(0,-15.4,()=>{e.set([.09,.22,.25]).lathe(0,0,0,[[3.1,0],[3.08,.018],[2.7,.02]],48),e.set(a).lathe(0,0,0,[[2.7,.02],[2.5,.021]],48),e.set([.12,.3,.33]).lathe(0,0,0,[[2.5,.021],[0,.022]],48),e.set(r,{surf:10}).lathe(0,0,0,[[1.1,.02],[1.1,.36],[1.16,.38],[1.2,.42],[1.16,.46],[.68,.46],[.66,.4],[.62,.4]],36),e.set(i).lathe(0,0,0,[[1.14,.46],[1.12,.51],[.74,.51],[.72,.46]],36),e.set([.07,.05,.035]).lathe(0,0,0,[[.68,.42],[0,.44]],20)});for(let n=0;n<6;n++){let r=n*1.05+.3;e.at(Math.cos(r)*.36,t+.12,-15.4+Math.sin(r)*.36,()=>g(.62,11))}{let n=(n,r,i,a)=>e.at(Math.cos(n)*r,t+i,-16+Math.sin(n)*r,a,-n+Vd);n(.72,4.62,.44,()=>{e.set([.46,.2,.1]);for(let t=0;t<5;t++)e.at(-.26+t*.13,.012*Math.sin(t*2.1),0,()=>e.box(0,0,.02*Math.sin(t*1.7),.14,.035,.74,.015),.05*Math.sin(t*3),0,.09*Math.cos(t*2.3));e.box(.02,.14,-.4,.58,.3,.04,.018)}),f(-1,-14.8,()=>{e.set([.13,.17,.22]).box(0,.47,0,.36,.012,.25,.004),e.set(a);for(let t of[-1,1])e.at(t*.085,.482,0,()=>e.box(0,0,0,.16,.01,.23,.003),0,0,t*.05);e.set([.25,.27,.3]);for(let t=0;t<7;t++)e.box(-.085,.489,-.08+t*.026,.12-t%3*.02,.001,.004,0);e.set(l).at(.12,.494,.03,()=>e.box(0,0,0,.13,.009,.009,.002),.7)},.5),f(-.62,-14.62,()=>{for(let t of[-1,1])e.set(s).at(t*.036,.505,0,()=>e.lathe(0,-.08,0,[[0,0],[.034,0],[.036,.05],[.026,.09],[.022,.16],[0,.16]],12),0,Vd);e.box(0,.51,0,.05,.03,.05,.008)},-.6),n(-1.02,6.9,0,()=>{e.set(s,{surf:4});for(let t=0;t<3;t++){let n=t*2.094;e.tube([[Math.cos(n)*.42,0,Math.sin(n)*.42],[Math.cos(n)*.05,1.12,Math.sin(n)*.05]],e=>.013+e*.004,6)}e.cyl(0,1.08,0,.022,.22,8),e.set([.09,.09,.1]).box(0,1.37,0,.16,.12,.09,.015),e.at(0,1.37,0,()=>e.lathe(0,.04,0,[[.045,0],[.05,.12],[.056,.13],[.056,.17],[.046,.17],[0,.14]],14),0,Vd),e.set([.3,.12,.05]).tube([[-.08,1.4,0],[-.14,1.2,.03],[-.02,1,.06],[.12,1.2,.03],[.08,1.4,0]],.008,5)});for(let t of[0,1])f(1.72+t*.17,-8.1,()=>{e.set([.13,.14,.12]).box(0,.05,.05,.1,.09,.27,.035),e.lathe(0,.05,-.04,[[.055,0],[.058,.2],[.066,.24],[.052,.24]],10)},.12-t*.3);e.set([.44,.46,.46],{surf:4});for(let n of[-1,1]){let r=(e,r)=>Array.from({length:15},(i,a)=>{let o=(n>0?-1.35:Math.PI-1.35+.35)+a/14*2.35;return[Math.cos(o)*e,t+r,-16+Math.sin(o)*e]});e.tube(r(6.9,4.16),.13,9),e.set(s),e.tube(r(6.55,4.33),.018,5),e.tube(r(6.5,4.33),.018,5),e.set(o,{surf:4});for(let t of r(6.9,4.16).filter((e,t)=>t%3==1))e.box(t[0],t[1]+.1,t[2],.05,.24,.05),e.lathe(t[0],t[1]-.15,t[2],[[0,0],[.09,0],[.11,.05]],12);e.set([.44,.46,.46],{surf:4})}}for(let e of[.12,Math.PI-.12])f(Math.cos(e)*7.9,-16+Math.sin(e)*7.9+.6,()=>g(1.5,20));e.set([.55,.57,.58],{surf:4});for(let n=0;n<20;n++){let r=e=>-Math.PI-.32+e/20*(Math.PI+.64),i=r(n),a=r(n+1),o=8.05;e.tube([[Math.cos(i)*o,t+1.02,-16+Math.sin(i)*o],[Math.cos(a)*o,t+1.02,-16+Math.sin(a)*o]],.03,8,{caps:!1}),n%2==0&&e.cyl(Math.cos(i)*o,t,-16+Math.sin(i)*o,.022,1.02,6)}e.at(0,t,-16,()=>{e.set(s).lathe(0,4.24,0,[[1.5,0],[1.8,0],[1.8,.16]],32),e.set([1,.9,.72],{glow:1.5}).tube(Array.from({length:41},(e,t)=>[Math.cos(t/40*6.2832)*1.62,4.16,Math.sin(t/40*6.2832)*1.62]),.07,8,{caps:!1})}),f(-13.9,.4,()=>{e.set([.42,.16,.1]).lathe(0,0,0,[[2,0],[1.98,.016],[1.75,.018]],40),e.set(a).lathe(0,0,0,[[1.75,.018],[1.66,.019]],40),e.set([.5,.22,.12]).lathe(0,0,0,[[1.66,.019],[0,.02]],40),e.set(r,{surf:10}).lathe(0,0,0,[[0,.7],[.72,.7],[.75,.73],[.72,.76],[0,.76]],32),e.set(s,{surf:4}).lathe(0,0,0,[[.36,.02],[.3,.05],[.06,.1],[.05,.7]],16),_(.3,.76,.2),_(-.34,.76,.05,i),e.set(a).box(-.05,.765,-.3,.3,.01,.42),e.set([.7,.72,.72]).lathe(.02,.76,.1,[[.06,0],[.13,.05],[.12,.05],[.05,.015],[0,.015]],16);for(let[t,n]of[[.03,.12],[-.03,.07],[.05,.05]])e.set([.85,.42,.08]).ball(t,.81,n,.035,8)});for(let n=0;n<4;n++){let i=n*Vd+.7;e.at(-13.9+Math.cos(i)*1.02,t,.4+Math.sin(i)*1.02,()=>{e.set(r,{surf:10}).lathe(0,0,0,[[0,.42],[.2,.42],[.21,.45],[0,.46]],18),e.set(s,{surf:4});for(let t=0;t<3;t++){let n=t*2.09;e.tube([[Math.cos(n)*.2,0,Math.sin(n)*.2],[Math.cos(n)*.1,.42,Math.sin(n)*.1]],.016,6)}})}f(14,0,()=>{e.set(c).box(0,.45,0,5,.84,.96,.03),e.set([.16,.18,.2]).box(0,.9,0,5.2,.06,1.1,.015),e.set(o);for(let t=-4;t<=4;t++)e.box(t*.55,.62,.485,.18,.02,.02);e.set([.88,.9,.9]).box(-1.6,1,0,.26,.05,.34),e.box(-1.6,1.2,-.12,.09,.4,.09),e.at(-1.6,1.38,-.02,()=>e.set(s).cyl(0,-.16,0,.045,.34,10),0,.5),e.set([.88,.9,.9]).box(-1.6,1.12,.03,.2,.02,.2);for(let t=0;t<7;t++)e.set([[.2,.7,.75],[.9,.6,.2],[.6,.3,.7],[.3,.75,.4]][t%4],{glow:.35}).lathe(-.6+t*.16,.93,.22,[[.03,0],[.035,.12],[.015,.16],[.015,.2],[0,.2]],8);e.set(a).box(.9,.94,.1,.3,.02,.42),e.box(1.02,.955,.02,.21,.01,.3),_(1.5,.93,-.2,i),e.set(s).box(1.9,1.12,0,.5,.32,.03,.01),e.set(s).box(1.9,.95,0,.2,.05,.16)});for(let t of[-1,1])for(let n=0;n<2;n++)f(13+n*2.4,t*1.05,()=>{e.set(o,{surf:4}).cyl(0,0,0,.17,.03,12),e.cyl(0,0,0,.03,.6,8),e.set(i).cyl(0,.6,0,.17,.06,14)});let b=(t,r,i,a,o)=>f(t,r,()=>{let t=r>0?-1:1;e.set([.2,.22,.24],{surf:4}).box(0,.35,0,i,.7,a),e.set(o,{glow:.28}).box(0,1.2,t*(.04-a/2),i-.06,.96,.03),e.set(o.map(e=>e*.7),{glow:.2});for(let t of[-1,1])e.box(t*(i/2-.04),1.2,0,.03,.96,a-.08);e.set([.62,.55,.4],{glow:.1,surf:2}).box(0,.76,0,i-.06,.12,a-.06);for(let t=0;t<Math.round(i*6+a*3);t++){let r=n.range(-.44,.44)*i,o=n.range(-.4,.36)*a,s=n.pick([[.85,.3,.34],[.86,.58,.16],[.5,.28,.66],[.3,.55,.3],[.8,.7,.55]]),c=n.range(.14,.42);if(e.set(s,{glow:.22,surf:cu.polyp}),t%3==0)e.ball(r,.84,o,n.range(.06,.15),9,.7);else for(let n=0;n<5;n++){let i=n*1.3+t;e.tube([[r,.8,o],[r+Math.cos(i)*c*.25,.82+c*.55,o+Math.sin(i)*c*.25],[r+Math.cos(i)*c*.4,.82+c,o+Math.sin(i)*c*.3]],.016,5)}}e.set([.75,.95,1],{glow:1.1}).box(0,1.655,0,i-.3,.02,.12),e.set(s,{surf:4}).box(0,1.71,0,i,.09,a);for(let t of[-1,1])for(let n of[-1,1])e.box(t*(i/2-.02),1.2,n*(a/2-.02),.04,1,.04);e.box(0,.72,t*(a/2-.02),i,.05,.04)});b(9.3,4.45,2.2,.95,[.05,.3,.36]),b(18.6,4.3,2.4,1.2,[.04,.22,.34]),b(19.4,-3.9,.9,1.7,[.06,.32,.3]),f(11.4,4.5,()=>{e.set(c).box(0,.45,0,1.5,.9,.85),e.set(o,{surf:4}).box(0,.905,0,1,.02,.55),e.tube([[0,.9,.2],[0,1.2,.2],[0,1.24,.05],[0,1.18,0]],.015,6)}),f(14,0,()=>{e.set([.12,.13,.14],{surf:4}).box(.35,.932,-.12,.62,.006,.44,.003),e.set(o,{surf:4}).tube([[.35,.93,-.42],[.35,1.26,-.42],[.35,1.32,-.34],[.35,1.3,-.2],[.35,1.22,-.18]],.016,7);for(let t of[-1,1])e.cyl(.35+t*.12,.93,-.42,.022,.07,8);e.set([.62,.65,.66]);for(let t=-4;t<5;t++)for(let n of[-1,1])e.box(t*.555,.42,n*.482,.012,.76,.006,.001);e.set(r,{surf:10}).box(-1.05,1,-.3,.42,.02,.12),e.box(-1.05,1.08,-.3,.42,.02,.12);for(let t=0;t<6;t++)e.set([[.3,.75,.8],[.9,.7,.3],[.7,.35,.4]][t%3],{glow:.2}).cyl(-1.22+t*.068,.94,-.3,.016,.2,7);e.set(s,{surf:4}).tube([[-2.3,.93,-.3],[-2.3,1.35,-.34],[-2.05,1.55,-.2]],.014,6),e.set(l).at(-2,1.54,-.17,()=>e.lathe(0,0,0,[[.03,.05],[.09,-.04],[.085,-.04]],14),0,.3),e.set([1,.88,.65],{glow:1.6}).ball(-2,1.52,-.17,.03,8);for(let t=0;t<4;t++)e.set(a).at(-2.15+t*.03,.935+t*.004,.18,()=>e.box(0,0,0,.21,.003,.29,.001),t*.3)}),f(14,0,()=>{e.set(u,{glow:.8}).box(1.9,1.12,.018,.44,.26,.004,.001),e.set([.03,.1,.12],{glow:.3}).box(1.9,1.12,.021,.42,.24,.004,.001),e.set(u,{glow:1.2});for(let t=0;t<9;t++)e.box(1.74+t*.04,1.03+.05*(1+Math.sin(t*1.3)),.025,.014,.1*(1+Math.sin(t*1.3))+.02,.003,.001)}),f(16,15.3,()=>{_(-2.6,.84,.05,l),_(1.2,.84,.02),e.set(a).at(2.8,.85,0,()=>e.box(0,0,0,.3,.02,.22,.004),.3,.16),e.set(s).tube([[-1.1,.84,.1],[-1.1,1.02,0],[-1.05,1.12,-.16]],.012,5),e.ball(-1.05,1.13,-.18,.03,8)});for(let e of[10.6,14,17.4])f(e,0,()=>y(0,3.3,0,.2,5));f(16,15.3,()=>{e.set([.2,.23,.26]).box(0,.36,.1,8.3,.72,.7,.03),e.at(0,.8,-.12,()=>{e.set([.13,.15,.17]).box(0,0,0,8.4,.06,.75,.02);for(let t=0;t<74;t++){let r=-4+t%37*.222+n.range(-.02,.02),i=-.18+Math.floor(t/37)*.2;e.set(n.pick([u,l,[.8,.85,.9],[.2,.22,.25],[.2,.22,.25],[.3,.9,.4]]),{glow:n.next()<.45?1.1:0}).box(r,.045,i,n.range(.04,.12),.03,.05,.006)}},0,.16),e.set(u,{glow:1.1}).box(0,.74,-.31,8.2,.012,.01)}),e.set([.16,.18,.2]).box(16,t+1.75,16.82,9.6,2.5,.28,.04);for(let e of[13.6,16,18.4])f(e,13.7,()=>h([.12,.14,.16]),.1*(e-16));f(12,12.6,()=>{e.set([.2,.23,.26]).box(0,.4,0,1,.8,3.1,.03);for(let t=0;t<16;t++)e.set(n.pick([u,l,c]),{glow:.9}).box(.2+t%2*.18,.815,-1.3+t*.17,.07,.03,.05,.006)});for(let e of[10.5,13])f(16,e,()=>y(0,3.3,0,4.4,.12,1.1,[.8,.93,1]));e.set(l,{surf:4});for(let n of[-1,1]){for(let r=13;r<=21;r+=2)e.cyl(n*4.12,t,r,.03,1.05,8);for(let r of[.55,1.05])e.tube([[n*4.12,t+r,13],[n*4.12,t+r,21]],.03,8)}e.set([.82,.66,.08],{surf:4});for(let[n,r,i,a]of[[0,12.8,8.6,.22],[0,21.2,8.6,.22],[-4.2,17,.22,8.6],[4.2,17,.22,8.6]])e.box(n,t+.02,r,i,.04,a,.01);e.set([.34,.37,.4],{surf:4});for(let n of[-1,1])e.box(n*5.2,t+5.35,17,.3,.3,17.6);e.set(l,{surf:4}).box(0,t+5.1,17,10.7,.42,.5),e.set(o,{surf:4}).box(0,t+4.75,17,.8,.5,.7);for(let n of[-.7,.7])e.tube([[n*.3,t+4.6,17],[n,t+1.5,17]],.016,5);e.set(s,{surf:4}).box(0,t+1.45,17,1.6,.1,.14);let x=(t,n,r,i,a,o,c=0,l=0)=>f(t,n,()=>{e.set(o,{surf:4}).box(0,l+i/2,0,r,i,a,.04),e.set(s);for(let t of[-1,1])e.box(t*r*.32,l+i/2,0,.05,i+.02,a+.02,.01)},c);x(-7.9,10.4,1.3,.9,1.4,[.2,.36,.38]),x(-7.8,11.9,1.1,.7,1,l,.1),x(-7.95,10.5,.8,.5,.9,[.6,.6,.55],.2,.9),x(-7.8,23.2,1.3,1,1.3,[.55,.5,.4]),x(-7.8,24.6,1.2,.8,1,[.2,.36,.38],-.12);for(let t=0;t<5;t++)f(7.95,9.9+t*.62,()=>{e.set(t%2?[.75,.75,.7]:l,{surf:4}).lathe(0,.05,0,[[.2,0],[.22,.06],[.22,1.15],[.14,1.32],[.05,1.36],[.05,1.46]],14,{sharp:!1}),e.set(o,{surf:4}).box(0,1.46,0,.16,.06,.06)});e.set(o,{surf:4}).box(8,t+.7,11.15,.5,.06,3.4),f(6.7,9,()=>{e.set([.24,.27,.3]).box(0,.5,0,2.3,1,1.2,.04),e.set([.05,.3,.34],{glow:.9}).box(0,1.02,0,1.6,.03,.7,.01)}),f(-5.6,25.2,()=>{e.set(r,{surf:10}).box(0,.86,0,3.1,.07,.9),p(3.1,.9,.84),e.set(o,{surf:4}).box(-1,.98,0,.32,.18,.22),e.set([.7,.15,.1]).box(.2,1,0,.6,.22,.3,.02),e.set(s).tube([[.8,.93,.1],[1.1,.93,-.1]],.025,6)});for(let n of[-.5,.5])e.set(o,{surf:4}).tube([[.32*(n>0?1:-1),t+1,21.5],[.32*(n>0?1:-1),t+1,21.02],[.32*(n>0?1:-1),t-1.6,20.92]],.028,7);for(let n=0;n<5;n++)e.set(o,{surf:4}).box(0,t-.1-n*.32,20.93,.64,.035,.07);for(let e of[-1,1])for(let t of[11,23])f(e*5.5,t,()=>y(0,5.7,0,.26,3,2.6));for(let n=0;n<3;n++)e.set([.3,.33,.35],{surf:4}).tube([[-8.7,t+4.4+n*.3,8.2],[-8.7,t+4.4+n*.3,25.8]],.08,8);for(let[n,r]of[[19.2,l],[21.4,u]])e.at(8.82,t+1.5,n,()=>{e.set(s,{surf:4}).box(.08,0,0,.12,.8,.8,.02),e.set(r);for(let t=0;t<4;t++)e.tube(Array.from({length:21},(e,n)=>{let r=n/20*6.283,i=.36-t*.045;return[-.06-t%2*.05,Math.sin(r)*i,Math.cos(r)*i]}),.026,6,{caps:!1});e.tube([[-.1,-.36,0],[-.12,-.9,.05],[-.2,-1.42,.2],[-.7,-1.47,.5]],.026,6)});f(5.2,12.1,()=>{e.set([.24,.27,.3],{surf:4}).box(0,.6,0,.36,1.2,.3,.04),e.set(u,{glow:1.4}).box(0,1.02,.155,.2,.1,.01),e.set([.3,.95,.4],{glow:2}).ball(-.1,.86,.155,.02,6),e.set([.05,.05,.06]).tube([[0,.6,.16],[0,.25,.4],[-.4,.04,.7],[-1,.03,.55],[-1.5,.03,.75],[-1.75,-.5,1.1]],.03,7)}),e.set([.08,.09,.1],{surf:4});for(let n of[-6.2,6.2])for(let r=0;r<40;r++)e.box(n,t+.012,12+r*.26,.34,.015,.09);e.set([.13,.15,.16]);for(let n=0;n<9;n++)e.box(-1-n*.62,t+.006,21.9+Math.sin(n*.6)*.5+n%2*.24,.27,.006,.1,.002);f(-8.72,21,()=>{e.set(r,{surf:10}).box(0,1.75,0,.06,1.3,2.6,.01);for(let t=0;t<9;t++)e.set(t%3==0?l:o,{surf:4}).at(.07,2.2-t%2*.62,-1.1+t*.27,()=>{e.box(0,-.12,0,.03,.34,.045,.008),e.box(0,.08,0,.04,.07,.13,.01)})});let S=t=>{e.set([.36,.25,.15],{surf:10}).box(0,0,0,.05,1.1,1.7,.01);for(let r=0;r<t;r++)e.set(n.pick([[.85,.83,.74],[.92,.78,.3],[.5,.75,.78],[.9,.55,.42],[.85,.83,.74]])).at(.032,-.34+r%3*.32+n.range(-.04,.04),-.66+Math.floor(r/3)*.32,()=>e.box(0,0,0,.006,n.range(.18,.27),n.range(.15,.24),.001),0)};f(-8.76,14,()=>e.at(0,1.7,0,()=>S(13))),f(8,25.2,()=>{e.set([.2,.36,.38],{surf:4}).box(0,.5,0,.9,.9,1.3,.04),e.set(s).box(-.46,.62,0,.01,.02,1.1),e.set([.85,.83,.74]).box(-.1,.96,.2,.3,.012,.22),e.set(l).lathe(.1,.95,-.3,[[.13,0],[.165,.05],[.178,.15],[.14,.26],[0,.31]],18,{sharp:!1})}),f(-5.86,2.2,()=>{e.set(r,{surf:10}).box(.02,1.72,0,.05,.14,1.5,.01);for(let t=0;t<4;t++){let n=-.55+t*.37,r=[l,[.12,.2,.3],[.7,.66,.5],[.2,.36,.38]][t];if(e.set(o,{surf:4}).tube([[.04,1.72,n],[.12,1.7,n],[.13,1.76,n]],.01,5),t!==3){e.set(r).box(.12,1.3,n,.14,.7,.3,.06),e.box(.12,1.02,n,.16,.3,.34,.05);for(let t of[-1,1])e.tube([[.12,1.58,n+t*.12],[.14,1.3,n+t*.19],[.14,1,n+t*.17]],.05,7)}}}),f(3.1,4.86,()=>e.at(0,1.62,0,()=>S(11),Math.PI/2)),f(4.85,2.7,()=>{e.set([.2,.36,.38]).box(0,.19,0,.46,.36,.78,.12),e.set(s).tube([[0,.36,-.2],[0,.48,-.1],[0,.48,.1],[0,.36,.2]],.018,6)},.5),f(4.3,3.3,()=>{e.set(l).box(0,.16,0,.36,.3,.6,.1),e.set(s).tube([[0,.3,-.15],[0,.4,0],[0,.3,.15]],.016,6)},-.4),f(-4.6,-3.2,()=>g(1.1)),f(15.4,26.4,()=>{e.set(o,{surf:4}).tube([[-3.1,1.82,0],[3.1,1.82,0]],.022,8),e.set(r,{surf:10}).box(0,2.12,.02,6.2,.05,.46);for(let t of[-3,-1,1,3])e.set(s,{surf:4}).box(t,1.98,.12,.04,.3,.3);for(let t=0;t<6;t++)e.at(-2.6+t*1.04,0,0,()=>{let n=t%3==1?l:[.07,.1,.13],i=t%3==1?[.12,.14,.16]:[.62,.3,.1];if(t!==4){e.set(o,{surf:4}).tube([[0,1.83,0],[.03,1.88,0],[.05,1.82,0],[0,1.74,0]],.008,5),e.set(r,{surf:10}).tube([[-.23,1.6,0],[0,1.74,0],[.23,1.6,0]],.018,6),e.set(n),e.box(0,1.44,0,.42,.38,.1,.045),e.box(0,1.17,0,.34,.26,.085,.04),e.box(0,.98,0,.36,.2,.09,.04);for(let t of[-1,1])e.tube([[t*.19,1.58,0],[t*.265,1.35,.01],[t*.255,1,.015],[t*.25,.8,0]],e=>[.062,.055,.046,.04][e],8,{flat:.6}),e.tube([[t*.09,.93,0],[t*.1,.62,.01],[t*.095,.28,0]],e=>[.082,.066,.05][e],8,{flat:.6}),e.set(i).box(t*.255,1.22,.01,.1,.05,.08,.02),e.set(n);e.set(s).lathe(0,1.6,0,[[.1,0],[.105,.03],[.09,.07],[.075,.07],[.08,0]],16),e.set(i).box(0,1.4,-.052,.018,.36,.006),e.set([.75,.75,.7]).box(-.12,1.5,-.053,.1,.04,.006)}if(e.set(t%3==1?l:[.82,.8,.7],{surf:4}).lathe(0,2.145,.02,[[.13,0],[.165,.05],[.178,.15],[.14,.26],[.06,.31],[0,.32]],20,{sharp:!1}),e.set([.03,.09,.11],{surf:4}).box(0,2.3,-.13,.2,.13,.08,.035),t!==4)for(let t of[-1,1])e.set(s).box(t*.09,.1,0,.1,.2,.12,.03),e.box(t*.09,.04,-.07,.1,.08,.26,.03)})}),f(14.6,20.5,()=>{for(let t=0;t<7;t++){e.set(t%2?[.28,.4,.42]:[.32,.45,.47],{surf:4}).box(-2.05+t*.68,1.02,0,.66,2,.8,.02),e.set(s).box(-1.85+t*.68,1.1,.41,.04,.14,.03);for(let n=0;n<3;n++)e.box(-2.05+t*.68,1.7-n*.06,.402,.3,.02,.01)}}),f(15,23.6,()=>{e.set(r,{surf:10}).box(0,.44,0,2.2,.07,.6),p(2.2,.6,.42),e.set(s),e.at(-.5,.5,0,()=>e.box(0,0,0,.22,.03,.55),.3),e.at(-.2,.5,.02,()=>e.box(0,0,0,.22,.03,.55),.1),e.set([.9,.75,.1]).box(.6,.56,0,.3,.16,.24,.03)}),f(18.4,21.4,()=>{e.set([.3,.33,.35],{surf:4}).box(0,.9,0,.9,1.8,1.9),e.set(u,{glow:1}).box(-.46,1.4,0,.01,.2,.5)}),f(15,23.5,()=>y(0,3.1,0,5,.2)),f(-18.8,3.5,()=>{for(let t of[.35,1.6])e.set(r,{surf:10}).box(0,t,0,2.3,.14,2.6,.02),e.set(a).box(0,t+.17,0,2.1,.2,2.4,.07),e.set(t<1?i:[.55,.25,.14]).box(.05,t+.26,.5,2,.1,1.35,.04),e.set([.88,.86,.8]).box(0,t+.31,-.9,.9,.13,.42,.06);e.set(r,{surf:10});for(let[t,n]of[[-1.1,-1.25],[1.1,-1.25],[1.1,1.25]])e.box(t,1.3,n,.1,2.6,.1);e.set([1,.75,.4],{glow:1.6}).box(-.9,1.2,-1.2,.2,.06,.06),e.set([.5,.4,.28]);for(let t=0;t<6;t++)e.box(1.16,1.75,.5+t*.14,.05+t%2*.03,1.6,.15,.02)}),f(-13,4.45,()=>{e.set([.75,.7,.6]).box(0,.45,0,3.4,.88,.95,.02),e.set([.18,.18,.18]).box(0,.91,0,3.45,.05,1),e.set(s,{glow:.02}).box(.9,.94,0,.6,.015,.5),e.set(o,{surf:4}).lathe(.9,.95,-.05,[[.11,0],[.14,.05],[.12,.15],[.03,.18]],14);for(let e=0;e<3;e++)_(-.9+e*.13,.935,-.1,[l,i,a][e]);e.set(d).ball(-1.4,1.05,0,.12,8)}),f(-11.6,-2.6,()=>{m(1.8,1.1,.74),_(-.3,.74,.1),e.set(a).box(.15,.745,.2,.2,.012,.28),e.set([.3,.2,.1]).box(.5,.76,-.2,.34,.04,.34,.005);for(let t=0;t<12;t++)e.set(t%2?a:s).cyl(.38+t%4*.08,.78,-.31+Math.floor(t/4)*.1,.02,.04,6)});for(let[t,n,i]of[[-12.1,-1.6,Math.PI],[-11,-1.6,Math.PI+.2],[-11.7,-3.6,.1]])f(t,n,()=>{e.set(r,{surf:10}).box(0,.45,0,.44,.05,.44),e.box(0,.82,-.2,.42,.3,.04),p(.44,.44,.44,r)},i);f(-19.2,-3.9,()=>{e.set(r,{surf:10});for(let t of[.05,.6,1.15,1.7,2.2])e.box(0,t,0,.5,.05,1.8);for(let t of[-1,1])e.box(0,1.12,t*.9,.5,2.2,.05);e.at(.05,0,0,()=>{for(let e of[.625,1.175,1.725])v(-.85,e,0,14+n.int(8))},Vd),e.set([.9,.6,.4]).ball(.05,1.86,.6,.12,10)}),f(-9.4,4.3,()=>{e.set(i).box(0,.32,0,1.6,.3,.9,.06),e.box(0,.7,.38,1.6,.6,.2,.06),e.set(l).box(-.5,.62,.2,.4,.36,.14,.06)}),f(-9,-3.6,()=>{e.set(r,{surf:10}).box(0,.5,0,1,1,1.9,.03),e.set([.2,.2,.2]).box(0,1.12,-.4,.34,.24,.6,.03),e.set([.75,.55,.3],{surf:10}).lathe(0,1,.5,[[.15,0],[.16,.02],[.03,.05],[.03,.3],[.14,.32],[.1,.5]],12)});for(let t of[-11,-17])f(t,.6,()=>{e.set(s).cyl(0,2.55,0,.012,.5,5),e.set([1,.78,.48],{glow:1.4}).lathe(0,2.3,0,[[.22,0],[.2,.14],[.06,.24]],16)});f(-15.5,-4.8,()=>g(.9)),f(-18.8,10.6,()=>{e.set([.18,.34,.36],{surf:4}).box(0,.75,0,1.7,1.5,3.5,.08),e.set(s,{surf:4});for(let t=0;t<9;t++)e.box(.86,.8,-1.3+t*.2,.04,1,.08);e.set([.3,.9,.4],{glow:1.4}).box(.88,1.35,1.1,.02,.06,.2),e.set(o,{surf:4}).tube([[0,1.5,-1],[0,2.4,-1],[.4,2.7,-1],[3,2.7,-1]],.14,10)}),f(-13.2,10.4,()=>{for(let t of[-.9,.9])e.at(0,.55,t,()=>e.set([.5,.26,.08],{surf:4}).lathe(0,-.6,0,[[0,0],[.42,.04],[.46,.2],[.46,1],[.38,1.16],[0,1.2]],18,{sharp:!1}),0,0,Vd),e.set(s,{surf:4}).box(0,.1,t,1.4,.2,.9),e.set(o,{surf:4}).tube([[.2,1,t],[.2,1.7,t],[.2,2.6,t*.6]],.1,9),e.set(a).at(-.62,1.15,t,()=>e.cyl(0,0,0,.12,.05,14),0,0,Vd)}),f(-16,12.5,()=>{e.set(r,{surf:10}).box(0,.88,0,3.6,.07,.8),p(3.6,.8,.86),e.set([.25,.27,.28]).box(0,1.75,.38,3.6,1.1,.04);for(let t=0;t<13;t++)e.set(t%3?o:l,{surf:4}),e.box(-1.6+t*.26,1.8,.33,.045,n.range(.25,.6),.03),e.box(-1.6+t*.26,2.05,.33,.12,.07,.035)}),f(-16,10,()=>y(0,2.9,0,.2,3.4)),f(-12.3,14.4,()=>{e.set(o,{surf:4}).box(0,.42,0,2.2,.06,.55),p(2.2,.55,.4)}),f(-12.25,16.5,()=>{e.set([1,.55,.15],{glow:2}).box(0,2.84,0,1.6,.05,.2)});for(let n of zu)/^t\d/.test(n.room)&&e.set([.9,.96,1],{glow:1.6}).box(n.p[0],t+2.57,n.p[2],.5,.03,.5,.005)}var ef=[[-6.6,-16.8,-5.4],[6.6,-16.8,-5.4],[-9.5,-14.6,8],[9.5,-14.6,8],[-9.5,-14.6,26.4],[9.5,-14.6,26.4],[20.6,-17,5.4],[-20.6,-17.2,-5.4],[-14.6,-17.3,14.2],[-14.6,-17.3,18.8],[19.6,-17.2,27.4],[21.6,-17,17.4],[-4.1,-22.3,12.9],[4.1,-22.3,12.9],[-4.1,-22.3,21.1],[4.1,-22.3,21.1]],tf={x:0,y:-21.12,z:17,yaw:0},nf=cu,rf=Math.PI/2,af=(e,t,n=1)=>{let r=e.attributes.position.array,i=e.attributes.normal.array,a=new Float32Array(r.length);for(let e=0,o=0;e<r.length;e+=3,o+=4){let s=t[0]-r[e],c=t[1]-r[e+1],l=t[2]-r[e+2],u=Math.hypot(s,c,l)||1,d=n*(.07+.34*Math.max(0,(s*i[o]+c*i[o+1]+l*i[o+2])/127/u)/(.5+u));a[e]=d*.95,a[e+1]=d,a[e+2]=d*1.02}return e.setAttribute(`light`,new Yn(a,3)),e},of=class{constructor(e){this.group=new cn,this.group.name=`petrel`,this.p=new U(tf.x,tf.y,tf.z),this.v=new U,this.yaw=tf.yaw,this.pitch=0,this.roll=0,this.yawV=0,this.pitchV=0,this.docked=!0,this.lights=!0,this.thrust=0,this.lift=0,this.spin=0,this.hit=0,this.battery=1;let t=new uu,n=[.86,.5,.06],r=[.78,.79,.75],i=[.07,.08,.09],a=[.34,.37,.39],o=(e,n,r,i,a,o)=>t.at(e,n,r,()=>t.lathe(0,0,0,i,a,o),0,rf);t.set(n,{surf:nf.metal}),o(0,0,-.55,[[1.13,0],[1.2,.08],[1.22,.5],[1.2,1.2],[1.04,1.95],[.74,2.6],[.4,3.05],[.16,3.2],[0,3.22]],34,{sharp:!1}),t.set(r,{surf:nf.metal}),o(0,0,.35,[[1.225,0],[1.235,.03],[1.225,.42],[1.21,.45]],34),t.set(a,{surf:nf.metal}),o(0,0,-.68,[[1.02,.02],[1.13,0],[1.2,.05],[1.2,.2],[1.13,.22]],34);for(let e=0;e<14;e++){let n=e/14*6.283;t.set(i).ball(Math.cos(n)*1.16,Math.sin(n)*1.16,-.68,.028,6)}t.set(a,{surf:nf.metal}).lathe(0,1.06,.35,[[.46,0],[.46,.16],[.4,.2],[.4,.25],[0,.32]],22,{sharp:!1}),t.set(i).tube(Array.from({length:13},(e,t)=>[Math.cos(t/12*6.283)*.2,1.42,.35+Math.sin(t/12*6.283)*.2]),.022,6,{caps:!1}),t.set(n,{surf:nf.metal}).box(0,.98,2,.09,.95,.8,.04),t.set(r,{surf:nf.metal}).box(0,1.35,2.1,.1,.24,.66,.04);for(let e of[-1,1])t.at(e*.85,.1,2.05,()=>t.set(n,{surf:nf.metal}).box(0,0,0,.9,.07,.55,.03),0,0,e*.06);t.set(r,{surf:nf.metal}),o(0,0,1.98,[[.835,0],[.82,.03],[.47,.5],[.21,.67],[0,.7]],30,{sharp:!1}),t.set(i,{surf:nf.metal}),o(0,0,1.36,[[1.06,0],[1.075,.02],[1.06,.06],[1.04,.08]],34),o(0,0,1.93,[[.8,0],[.82,.02],[.79,.07]],30),t.set(n,{surf:nf.metal}),o(0,0,2.35,[[.92,0],[.96,.03],[.95,.34],[.91,.38],[.89,.34],[.89,.03],[.92,0]],34),t.set(a,{surf:nf.metal});for(let e=0;e<4;e++)t.at(0,0,2.5,()=>t.box(.62,0,0,.6,.045,.3,.015),0,0,e*rf+rf/2);t.set([1,.2,.12],{glow:2.2});for(let e of[-1,1])t.ball(e*.93,0,2.72,.05,8);for(let e of[-1,1]){t.set(r,{surf:nf.metal}),o(e*1.18,-.88,-1.35,[[0,0],[.18,.08],[.33,.4],[.36,.9],[.36,2.6],[.3,3.2],[.14,3.6],[0,3.66]],20,{sharp:!1}),t.set(n,{surf:nf.metal}),o(e*1.18,-.88,-.35,[[.363,0],[.37,.03],[.37,.2],[.363,.23]],20),t.set(a,{surf:nf.metal});for(let n of[-.3,1.1])t.tube([[e*1,-.55,n],[e*1.2,-.75,n]],.07,8);for(let n of[-.5,1.4])t.tube([[e*1.18,-1.2,n],[e*1.25,-1.5,n]],.05,7);t.tube([[e*1.25,-1.46,-1.1],[e*1.25,-1.52,-.8],[e*1.25,-1.52,1.7],[e*1.25,-1.46,2]],.055,8),t.set(i,{surf:nf.metal}),o(e*1.32,.12,1.85,[[.34,0],[.38,.05],[.37,.32],[.33,.38],[.31,.32],[.31,.05],[.34,0]],22),t.set(a,{surf:nf.metal}).box(e*1.05,.12,2,.4,.09,.22),t.set(i,{surf:nf.metal}).lathe(e*1.5,-.02,.35,[[.28,0],[.32,.04],[.32,.26],[.28,.3],[.26,.26],[.26,.04],[.28,0]],20),t.set(a,{surf:nf.metal}).box(e*1.26,.13,.35,.2,.09,.22),t.set(a,{surf:nf.metal}).tube([[e*.4,1.1,-.62],[e*.86,1.02,-.95]],.035,7),t.set(i,{surf:nf.metal}),o(e*.86,1.02,-1.2,[[.15,0],[.16,.04],[.13,.22],[.06,.3],[0,.3]],16),t.set([1,.98,.9],{glow:2.2}),t.at(e*.86,1.02,-1.205,()=>t.lathe(0,0,0,[[0,0],[.14,0]].reverse(),16),0,rf),t.set(e>0?[.1,1,.4]:[1,.15,.1],{glow:2.4}).ball(e*1.24,.32,.9,.045,8)}t.set(a,{surf:nf.metal}),t.tube([[.45,-.95,-.7],[.72,-.72,-1.25],[.35,-.98,-1.75]],.05,8),t.ball(.72,-.72,-1.25,.08,8),t.tube([[.35,-.98,-1.75],[.29,-1.06,-1.92]],.022,6),t.tube([[.35,-.98,-1.75],[.4,-1.08,-1.9]],.022,6),t.set(i,{surf:nf.metal}).box(-.25,-1.16,-.95,.9,.05,.5,.01);for(let[e,n,r,i]of[[-.25,-1.2,.9,.03],[-.25,-.7,.9,.03],[-.7,-.95,.03,.5],[.2,-.95,.03,.5]])t.box(e,-1.04,n,r,.2,i,.008);let s=new Pr(t.geometry(),e.make({grime:.35,local:!0,cast:!1}));this.group.add(s),this.hull=s;let c=new uu,l=[.11,.13,.15],u=[.3,.33,.35],d=[.36,.2,.1],f=[.15,.8,.78],p=[1,.62,.2];c.at(0,0,-.55,()=>{c.set(l,{surf:0,ao:.85});let e=c.count;c.lathe(0,0,0,[[1.08,0],[1.1,.5],[1.05,1],[.9,1.5],[0,1.6]],30,{sharp:!1});for(let t=e;t<c.count;t++)c.n[t*3]*=-1,c.n[t*3+1]*=-1,c.n[t*3+2]*=-1},0,rf);for(let e=0;e<c.i.length;e+=3){let t=c.i[e];c.i[e]=c.i[e+1],c.i[e+1]=t}c.set(u).at(0,0,-.62,()=>c.lathe(0,0,0,[[1.1,-.05],[1.03,-.05],[1,.05],[1.03,.16]].reverse(),34,{sharp:!1}),0,rf),c.set([.16,.18,.2]).box(0,-.52,-.98,1,.3,.42,.05),c.at(0,-.33,-1,()=>{c.set(u).box(0,0,0,.98,.05,.4,.02),c.set(i).box(0,.05,-.1,.66,.05,.05,.01);for(let[e,t]of[[-.31,3],[0,4],[.31,3]]){let n=t*.056+.03;c.set([.1,.11,.12],{surf:nf.metal}).box(e,.029,.09,n,.008,.11,.003),c.set([.5,.5,.46]).box(e,.034,.133,n*.62,.002,.01,0);for(let t of[-1,1])for(let r of[-1,1])c.set([.42,.44,.45],{surf:nf.metal}).cyl(e+t*(n/2-.008),.032,.09+r*.046,.004,.003,6);for(let n=0;n<t;n++){let r=e+(n-(t-1)/2)*.056;c.set([.55,.57,.58],{surf:nf.metal}).cyl(r,.032,.093,.009,.007,8),c.at(r,.036,.093,()=>c.cyl(0,0,0,.0036,.028,6,.0052),0,n%3?.4:-.4),n%3==0&&c.set(e?p:f,{glow:.7}).cyl(r,.032,.064,.0042,.004,7)}}},0,.32);for(let e of[-1,1])c.at(e*.66,-.42,-.72,()=>{if(c.set([.16,.18,.2]).box(0,-.1,0,.34,.3,.66,.05),c.set(u).box(0,.06,0,.32,.03,.62,.012),e>0)c.set([.07,.08,.09]).box(0,.078,-.02,.27,.006,.44,.003),c.at(-.01,.088,-.03,()=>{c.set([.62,.62,.56]).box(0,0,0,.19,.008,.27,.003),c.set([.22,.24,.26]);for(let e=0;e<6;e++)c.box(-.02+e%2*.008,.005,-.09+e*.03,.12-e%3*.022,.0012,.004,0);c.set(u,{surf:nf.metal}).box(0,.008,-.13,.08,.012,.022,.003)},.16),c.set([.75,.45,.12]).at(.095,.09,.06,()=>c.box(0,0,0,.008,.008,.14,.002),.3);else{c.set([.09,.1,.11],{surf:nf.metal}).box(0,.08,-.02,.22,.008,.46,.003);for(let e=0;e<8;e++)c.set([.04,.045,.05]).box(.02,.09,-.2+e*.05,.05,.014,.03,.003),c.set([.5,.5,.46]).box(-.055,.085,-.2+e*.05,.05,.002,.012,0);c.set(u,{surf:nf.metal}).tube([[-.13,.08,-.26],[-.13,.13,-.23],[-.13,.13,.2],[-.13,.08,.23]],.01,7)}},e*-.42),c.set(i).tube([[e*.42,-.4,-.72],[e*.42,-.24,-.74]],.018,7),c.set([.12,.13,.14]).box(e*.42,-.2,-.745,.06,.12,.05,.02),c.set(u).tube([[e*.98,-.3,-.55],[e*1,.05,-.58],[e*.82,.6,-.6]],.025,7);c.at(.42,-.245,-1.09,()=>{c.set(i).lathe(0,-.05,0,[[.05,0],[.042,.03],[.046,.05]],14),c.set([.62,.63,.58]).lathe(0,-.002,0,[[.038,0],[.041,.012],[.038,.026],[0,.03]],16),c.set([.55,.1,.06]).box(0,.014,.041,.004,.018,.003,0)}),c.set([.045,.05,.055]);for(let e of[-1,1]){c.tube([[e*.2,-.2,-1.17],[e*.3,-.27,-1.2],[e*.46,-.36,-1.12],[e*.62,-.52,-.98]],.011,5);for(let t=0;t<3;t++)c.tube(Array.from({length:8},(n,r)=>{let i=-.25+r*.17,a=1.045-t*.004;return[e*Math.cos(i)*a,Math.sin(i)*a,-.33+t*.03]}),.01,5)}c.at(0,0,.32,()=>{c.set(d).box(0,-.62,.02,.56,.14,.56,.05),c.box(0,-.18,.34,.54,.86,.13,.05),c.box(0,.36,.36,.3,.2,.12,.05)});for(let e of[-1,1])c.set(i,{surf:nf.metal}).tube(Array.from({length:13},(t,n)=>{let r=-1.2+n/12*2.4,i=.62;return[e*i*(.86+.14*Math.cos(r)),Math.sin(r)*.9*1.02,-.62-Math.sqrt(Math.max(0,1-i*i-Math.sin(r)**2*.62))*1.05]}),.016,6);c.set(i).box(0,.93,-.3,.5,.06,.5,.02);for(let e=0;e<6;e++)c.set(e%3?[.4,.42,.44]:f,{glow:e%3?0:1}).box(-.16+e%3*.16,.89,-.4+Math.floor(e/3)*.16,.05,.03,.03,.004);c.set([1,.9,.7],{glow:.9}).box(0,.9,-.12,.3,.015,.03);let m=e.make({dry:!0,local:!0,twoSide:!0}),h=new Pr(af(c.geometry(),[0,.7,-.4]),m);h.renderOrder=-5,this.group.add(h),this.cabin=h,this.canvas=document.createElement(`canvas`),this.canvas.width=512,this.canvas.height=224,this.tex=new Zr(this.canvas),this.tex.anisotropy=4;let g=new uu;g.set([1,1,1],{surf:nf.screen,glow:1.5}).face([-.32,-.14,0],[.32,-.14,0],[.32,.14,0],[-.32,.14,0]);let _=g.geometry();_.setAttribute(`light`,new Yn(new Float32Array(12).fill(.04),3)),this.screen=new Pr(_,e.make({dry:!0,local:!0,map:this.tex})),this.screen.scale.setScalar(.9),this.screen.position.set(0,-.095,-1.15),this.screen.rotation.x=-.42,this.screen.renderOrder=-4,this.group.add(this.screen);let v=new uu;v.set([.55,.45,.2],{surf:nf.metal}),v.at(0,0,0,()=>v.lathe(0,-.05,0,[[.06,0],[.06,.1],[0,.13]],10),0,rf);for(let e=0;e<4;e++)v.at(0,0,0,()=>v.at(.16,0,0,()=>v.box(0,0,0,.26,.1,.015,.004),0,.6),0,0,e*rf);let y=v.geometry(),b=e.make({local:!0,cast:!1,twoSide:!0});this.screws=[[1.32,.12,2.03,0],[-1.32,.12,2.03,0],[1.5,.13,.35,1],[-1.5,.13,.35,1]].map(([e,t,n,r])=>{let i=new cn,a=new Pr(y,b);return a.scale.setScalar(r?.85:1),i.position.set(e,t,n),r&&(i.rotation.x=rf),i.add(a),this.group.add(i),a});let x=new mi(1.12,34,20,0,6.2832,0,rf*1.02);x.rotateX(-rf);let S=new Ci({uniforms:{...Z,uIn:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec3 vW,vN; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 uEye,uSunDir,uTint; uniform float uIn; varying vec3 vW,vN; void main(){ vec3 v=normalize(uEye-vW), n=normalize(vN); float f=pow(1.-abs(dot(v,n)),3.); float s=pow(max(dot(n,normalize(v+uSunDir)),0.),60.)*.6*exp(vW.y*.02); vec3 c=mix(vec3(.55,.85,.95),uTint*3.+.2,.4); gl_FragColor=vec4(c+s,mix(.07+f*.5+s,.012+f*.10,uIn)); }`});this.bubble=new Pr(x,S),this.bubble.position.z=-.6,this.bubble.renderOrder=7,this.group.add(this.bubble),this.beams=[-1,1].map(e=>{let t=eu(26,.12,5.4);return t.position.set(e*.86,1.02,-1.3),t.rotation.x=-.09,t.rotation.y=e*-.03,this.group.add(t),t}),this.eye=new U(0,.17,.16)}move(e,t,n,r){let i=this.v,a=t.fast?1.65:1;this.thrust+=(t.y*a-this.thrust)*Math.min(1,e*1.8),this.lift+=(t.up-this.lift)*Math.min(1,e*2.4),this.wantYaw=(this.wantYaw??this.yaw)-t.lookX-t.x*e*.95,this.wantPitch=J((this.wantPitch??0)-t.lookY,-.72,.62);let o=this.wantYaw-this.yaw;Math.abs(o)>1.5&&(this.wantYaw=this.yaw+Math.sign(o)*1.5,o=this.wantYaw-this.yaw),this.yawV+=(J(o*2.6,-1.05,1.05)-this.yawV)*Math.min(1,e*3.2),this.yaw+=this.yawV*e,this.pitchV+=(J((this.wantPitch-this.pitch)*2.6,-.7,.7)-this.pitchV)*Math.min(1,e*3.2),this.pitch+=this.pitchV*e,!t.y&&Math.abs(t.lookY)<1e-4&&(this.wantPitch*=Math.exp(-e*.12)),this.roll+=(J(this.yawV*.16*Math.min(1,i.length()/3),-.2,.2)-this.roll)*Math.min(1,e*2);let s=Math.cos(this.pitch),c=-Math.sin(this.yaw)*s,l=Math.sin(this.pitch),u=-Math.cos(this.yaw)*s,d=this.thrust*(this.thrust<0?1.7:2.9);i.x+=c*d*e,i.y+=(l*d+this.lift*2.1)*e,i.z+=u*d*e;let f=i.x*c+i.y*l+i.z*u,p=i.x-c*f,m=i.y-l*f,h=i.z-u*f,g=Math.exp(-e*(.22+.055*Math.abs(f))),_=Math.exp(-e*(.85+.2*Math.hypot(p,m,h)));i.set(c*f*g+p*_,l*f*g+m*_,u*f*g+h*_);let v=n.current(this.p.x,this.p.y,this.p.z,r,this._c??=[0,0,0]),y=Math.sin(r*.7)*.02;this.p.x+=(i.x+v[0]*.5)*e,this.p.y+=(i.y+v[1]*.4+y)*e,this.p.z+=(i.z+v[2]*.5)*e,this.p.y>-1.7&&(this.p.y=-1.7,i.y>0&&(i.y=0)),this.hit=0;let b=this._g??=[0,0,0];for(let[e,t,r]of[[-1.1,-.1,1.3],[.4,-.25,1.5],[1.9,0,1.15]]){let a=this.p.x-c*e,o=this.p.y-l*e+t,s=this.p.z-u*e,d=n.dist(a,o,s);if(d<r){n.away(a,o,s,b);let e=Math.min(r-d,.8);this.p.x+=b[0]*e,this.p.y+=b[1]*e,this.p.z+=b[2]*e;let t=i.x*b[0]+i.y*b[1]+i.z*b[2];t<0&&(this.hit=Math.max(this.hit,-t),i.x-=b[0]*t*1.15,i.y-=b[1]*t*1.15,i.z-=b[2]*t*1.15)}}}settle(e){let t=this.p,n=Math.min(1,e*1.1),r=Math.atan2(Math.sin(tf.yaw-this.yaw),Math.cos(tf.yaw-this.yaw)),i=Math.hypot(t.x-tf.x,t.z-tf.z)>.5;return t.x+=(tf.x-t.x)*n,t.z+=(tf.z-t.z)*n,t.y+=((i?Math.min(t.y,-24):tf.y)-t.y)*n,this.yaw+=r*n,this.pitch*=1-n,this.roll*=1-n,this.v.set(0,0,0),this.wantYaw=this.yaw,this.wantPitch=0,this.thrust*=1-n,this.lift=i?-.2:.5,!i&&Math.abs(t.y-tf.y)<.05&&Math.abs(r)<.03?(t.set(tf.x,tf.y,tf.z),this.yaw=tf.yaw,this.docked=!0,this.lift=0,!0):!1}speed(){return this.v.length()}update(e,t,n){let r=this.group;r.position.copy(this.p),r.rotation.set(this.pitch,this.yaw,this.roll,`YXZ`),this.docked&&(r.position.y+=Math.sin(t*.9)*.025),r.updateMatrixWorld(),this.spin+=e*this.thrust*16,this.spinV=(this.spinV??0)+e*this.lift*16,this.screws[0].rotation.z=this.spin,this.screws[1].rotation.z=-this.spin,this.screws[2].rotation.z=this.spinV,this.screws[3].rotation.z=-this.spinV,this.bubble.material.uniforms.uIn.value=+!!n,this.hull.visible=!0;for(let e of this.beams)e.visible=this.lights&&!this.docked}},sf=1.64,cf=class{constructor(e,t){this.field=e,this.sub=t,this.mode=`walk`,this.p=new U(0,-20,3.6),this.v=new U,this.yaw=0,this.pitch=0,this.eye=new U,this.roll=0,this.outside=!1,this.lens=0,this.wantLens=!1,this.lights=!1,this.step=0,this.stride=0,this.dip=0,this.pending=null,this.events=[],this.comfort=!1,this.docking=!1,this.chase=new U,this.g=[0,0,0],this.c=[0,0,0],this.cyc=0,this.shake=0}say(e,t){this.events.push({type:e,...t})}get busy(){return!!this.pending||this.docking||this.cyc>0}get indoors(){return this.mode===`walk`}get room(){return this.mode===`walk`?qu(this.p.x,this.p.z):null}behind(e,t=.4){this.pending||={fn:e,t:0,time:t,done:!1}}use(){if(this.busy)return null;let{x:e,y:t,z:n}=this.p,r=this.sub;if(this.mode===`walk`){let t=null,i=1e9,a=-Math.sin(this.yaw),o=-Math.cos(this.yaw);for(let s of Yu){let c=s.at[0]-e,l=s.at[1]-n,u=Math.hypot(c,l);if(u>s.r||s.id===`sub`&&!r.docked)continue;let d=u-(c*a+l*o)/(u||1)*.6;d<i&&(i=d,t=s)}return t}return this.mode===`swim`?e>Gu.x0&&e<Gu.x1&&n>Gu.z0&&n<Gu.z1&&t>-23.4&&t<-18?{id:`climb`,label:`Climb out of the pool`}:Math.hypot(e+15,t+18.8,n-16.5)<2.4?{id:`enter`,label:`Enter the airlock`}:Math.hypot(e-r.p.x,t-r.p.y,n-r.p.z)<4.2?{id:`board`,label:`Board the Petrel`}:this.extra?.(this.p)??null:r.docked?{id:`leave`,label:`Leave the Petrel`}:!this.touring&&Math.hypot(r.p.x-tf.x,r.p.z-tf.z)<6&&r.p.y<-21&&r.p.y>-27.5?{id:`dock`,label:`Dock in the moon pool`}:this.extra?.(r.p,5)||(r.speed()<.35&&!this.outside?{id:`exit`,label:`Go for a swim`,quiet:!0}:null)}act(e){let t=this.sub,n=(e,t,n,r,i,a=0)=>{this.mode=e,this.p.set(t,n,r),this.v.set(0,0,0),this.yaw=i,this.pitch=a,this.roll=0,this.lens=0,this.wantLens=!1,this.say(`mode`,{mode:e})};e.id===`sub`?this.behind(()=>{n(`sub`,t.p.x,t.p.y,t.p.z,0),t.wantYaw=t.yaw,t.wantPitch=0,this.outside=!1,this.say(`hatch`)}):e.id===`board`?this.behind(()=>{n(`sub`,t.p.x,t.p.y,t.p.z,t.yaw),t.wantYaw=t.yaw,t.wantPitch=t.pitch,this.outside=!1,this.say(`hatch`)}):e.id===`leave`?this.behind(()=>{n(`walk`,0,-20,12.25,Math.PI),this.say(`hatch`)}):e.id===`exit`?this.behind(()=>{let e=Math.cos(t.yaw),r=Math.sin(t.yaw),i=null;for(let[n,a]of[[2.9,0],[-2.9,0],[0,2.8]]){let o=t.p.x+e*n,s=t.p.y+a,c=t.p.z-r*n;if(this.field.dist(o,s,c)>.6){i=[o,s,c];break}}i?(n(`swim`,...i,t.yaw),t.v.set(0,0,0),t.thrust=t.lift=0,this.say(`splash`)):this.say(`blocked`)}):e.id===`dive`?this.behind(()=>{n(`swim`,0,-21.7,19.2,0,-.5),this.v.y=-.9,this.say(`splash`)}):e.id===`climb`?this.behind(()=>{n(`walk`,0,-20,21.95,0),this.say(`surface`)}):e.id===`airlock`?(this.cyc=3.4,this.to=`out`,this.say(`airlock`)):e.id===`enter`?(this.cyc=3.4,this.to=`in`,this.say(`airlock`)):e.id===`dock`?(this.docking=!0,this.say(`docking`)):this.say(`use`,{id:e.id,u:e})}update(e,t,n){if(this.t=n,this.pending){let n=this.pending;n.t+=e,!n.done&&n.t>=n.time&&(n.fn(),n.done=!0),this.dip=J(n.t<n.time?n.t/n.time:1-(n.t-n.time-.08)/n.time),n.t>n.time*2+.1&&(this.pending=null,this.dip=0),t={x:0,y:0,up:0,fast:!1,lookX:t.lookX,lookY:t.lookY}}if(this.cyc>0&&(this.cyc-=e,t={x:0,y:0,up:0,fast:!1,lookX:t.lookX,lookY:t.lookY},this.cyc<=0)){this.cyc=0;let e=this.to===`out`;this.behind(()=>{this.mode=e?`swim`:`walk`,e?this.p.set(-15.6,-18.7,16.5):this.p.set(-12.2,-20,16.5),this.v.set(0,0,0),this.yaw=e?Math.PI/2:-Math.PI/2,this.pitch=0,this.roll=0,this.say(`mode`,{mode:this.mode}),this.say(e?`splash`:`surface`)})}this.lens=Zc(this.lens,this.wantLens&&this.mode!==`sub`?1:0,8,e);let r=1-this.lens*.66;this.mode===`sub`?this.ride(e,t,n):(this.yaw-=t.lookX*r,this.pitch=J(this.pitch-t.lookY*r,-1.45,1.45),this.mode===`walk`?this.walk(e,t):this.swim(e,t,n),this.outside=!1),this.shake=Math.max(0,this.shake-e*1.6)}walk(e,t){let n=t.fast?4.3:2.5,r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=(t.x*i-t.y*r)*n,o=(-t.x*r-t.y*i)*n,s=Math.min(1,e*10);this.v.x+=(a-this.v.x)*s,this.v.z+=(o-this.v.z)*s,this.v.y=0;let c=Math.max(1,Math.ceil(Math.hypot(this.v.x,this.v.z)*e/.12)),l=this.p.x,u=this.p.z;for(let t=0;t<c;t++){let t=this.p.x,n=this.p.z;this.p.x+=this.v.x*e/c,this.p.z+=this.v.z*e/c,Ju(this.p),qu(this.p.x,this.p.z)||(this.p.x=t,this.p.z=n)}let d=Math.hypot(this.p.x-l,this.p.z-u);this.stride+=d,this.stride>.78&&(this.stride=0,this.say(`step`)),this.step+=d*4;let f=this.comfort?0:Math.min(1,d/e/2.5||0);this.p.y=-20,this.eye.set(this.p.x,-20+sf+Math.sin(this.step*2)*.018*f,this.p.z),this.roll=Zc(this.roll,0,8,e)}swim(e,t,n){let r=Math.cos(this.pitch),i=[-Math.sin(this.yaw)*r,Math.sin(this.pitch),-Math.cos(this.yaw)*r],a=[Math.cos(this.yaw),0,-Math.sin(this.yaw)],o=this.v,s=t.fast?6.6:3.6,c=this.comfort?1:1+.22*Math.sin(n*(t.fast?5.6:3.6))*Math.abs(t.y);o.x+=(i[0]*t.y*c+a[0]*t.x*.75)*s*e,o.y+=(i[1]*t.y*c+t.up*.8)*s*e,o.z+=(i[2]*t.y*c+a[2]*t.x*.75)*s*e;let l=o.length(),u=Math.exp(-e*(.75+.42*l));o.multiplyScalar(u),this.field.current(this.p.x,this.p.y,this.p.z,n,this.c),this.p.x+=(o.x+this.c[0]*.8)*e,this.p.y+=(o.y+this.c[1]*.8+.012)*e,this.p.z+=(o.z+this.c[2]*.8)*e,this.p.y>-.75&&(this.p.y=-.75,o.y>0&&(o.y=0));for(let e=0;e<2;e++){let e=this.field.dist(this.p.x,this.p.y,this.p.z),t=.5;if(e>=t)break;this.field.away(this.p.x,this.p.y,this.p.z,this.g);let n=Math.min(t-e,.6),r=this.g;this.p.x+=r[0]*n,this.p.y+=r[1]*n,this.p.z+=r[2]*n;let i=o.x*r[0]+o.y*r[1]+o.z*r[2];i<0&&(o.x-=r[0]*i,o.y-=r[1]*i,o.z-=r[2]*i)}let d=this.sub.p,f=this.p.x-d.x,p=this.p.y-d.y,m=this.p.z-d.z,h=Math.hypot(f,p,m);if(h<2.1&&h>.001){let e=(2.1-h)/h;this.p.x+=f*e,this.p.y+=p*e,this.p.z+=m*e}this.roll=Zc(this.roll,this.comfort?0:-t.x*.05-J(t.lookX*1.2,-.05,.05),3,e),this.eye.copy(this.p),this.comfort||(this.eye.y+=Math.sin(n*.9)*.03)}ride(e,t,n){let r=this.sub;this.docking?r.settle(e)&&(this.docking=!1,this.say(`docked`)):r.docked?(t.up<-.2&&(r.docked=!1,this.leaving=2.6,this.say(`undock`)),r.wantYaw=r.yaw):this.leaving>0?(this.leaving-=e,r.p.y=Math.max(r.p.y-e*1.5,-23.4),r.lift=-.6,r.v.set(0,-.8,0),r.wantYaw=r.yaw):r.move(e,t,this.field,n),r.hit>.6&&(this.say(`bump`,{k:r.hit}),this.shake=Math.min(1,r.hit*.25)),this.p.copy(r.p),this.v.copy(r.v),this.yaw=r.yaw,this.pitch=r.pitch,this.roll=r.roll;let i=t.headX!==void 0;r.docked||i?(this.head=J((this.head??0)-(i?t.headX:t.lookX),-1.3,1.3),this.nod=J((this.nod??0)-(i?t.headY:t.lookY),-.7,.7)):(this.head=Zc(this.head??0,0,2.5,e),this.nod=Zc(this.nod??0,0,2.5,e))}aim(e,t){let n=this.comfort?0:this.shake*.03,r=()=>(Math.sin(this.t*91)+Math.sin(this.t*57))*n;if(this.mode===`sub`&&this.outside&&!(this.tight&&!this.freeBehind())){let n=this.sub,r=(n.wantYaw??n.yaw)+(this.head??0),i,a,o,s=0;for(let e of[.12,.5,.9,-.35]){let t=J((n.wantPitch??0)*.7-e,-1.3,1.2),c=Math.cos(t),l=Math.sin(r)*c,u=-Math.sin(t),d=Math.cos(r)*c,f=8.6;for(let e=1.8;e<8.6;e+=.4)if(this.field.dist(n.p.x+l*e,n.p.y+.9+u*e,n.p.z+d*e)<.45){f=e-.3;break}if(f>s+1.5&&(s=f,i=l,a=u,o=d),s>6)break}this.tight=s<(this.tight?4.2:3.4),this.far=Zc(this.far??s,s,s<(this.far??s)?14:2,t);let c=(this._w??=new U).set(n.p.x+i*this.far,Math.min(n.p.y+.9+a*this.far,-.7),n.p.z+o*this.far);return this.chase.distanceTo(c)>14&&this.chase.copy(c),this.chase.lerp(c,1-Math.exp(-t*7)),e.position.copy(this.chase),e.lookAt(n.p.x-i*2.4,n.p.y+.5-a*1.6,n.p.z-o*2.4),0}if(this.mode===`sub`){let t=this.sub;return this.eye.copy(t.eye).applyMatrix4(t.group.matrixWorld),e.position.copy(this.eye),e.rotation.set(t.pitch+(this.nod??0)-.05+r(),t.yaw+(this.head??0),t.roll,`YXZ`),e.updateMatrixWorld(),1.15}return e.position.copy(this.eye),e.rotation.set(this.pitch+r(),this.yaw,this.roll,`YXZ`),e.updateMatrixWorld(),this.mode===`walk`?Math.max(1.2,this.room?.id===`lounge`?8.4-Math.hypot(this.p.x,this.p.z+16)*.7:3):0}freeBehind(){let e=this.sub,t=e.yaw,n=1.8;for(;n<6&&!(this.field.dist(e.p.x+Math.sin(t)*n,e.p.y+.9+n*.3,e.p.z+Math.cos(t)*n)<.45);n+=.4);return n>4.6&&(this.tight=!1),!this.tight}save(){let e=this.sub;return{mode:this.mode,p:this.p.toArray(),yaw:this.yaw,pitch:this.pitch,outside:this.outside,sub:{p:e.p.toArray(),v:e.v.toArray(),yaw:e.yaw,pitch:e.pitch,docked:e.docked,lights:e.lights}}}load(e){let t=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);if(![`walk`,`swim`,`sub`].includes(e?.mode)||!t(e.p,3)||!t(e.sub?.p,3))throw Error(`Damaged position`);this.mode=e.mode,this.p.fromArray(e.p),this.yaw=e.yaw||0,this.pitch=e.pitch||0,this.outside=!!e.outside,this.v.set(0,0,0),this.pending=null,this.dip=0,this.cyc=0,this.docking=!1,this.leaving=0;let n=this.sub;n.p.fromArray(e.sub.p),n.v.fromArray(t(e.sub.v,3)?e.sub.v:[0,0,0]),n.yaw=n.wantYaw=e.sub.yaw||0,n.pitch=n.wantPitch=e.sub.pitch||0,n.docked=!!e.sub.docked,n.lights=e.sub.lights!==!1,!n.docked&&Math.hypot(n.p.x,n.p.z-17)<4&&n.p.y>-24&&(n.docked=!0,n.p.set(tf.x,tf.y,tf.z),n.yaw=0),this.mode===`walk`&&!qu(this.p.x,this.p.z)&&this.p.set(0,-20,3.6),this.mode===`sub`&&this.p.copy(n.p)}},lf=[{id:`arch`,name:`The Reading Arch`,at:[-3,-17,-40],look:[-6,-17,-56],text:`Old coral rock, framed by the lounge windows behind you. Small fish live in its shade and leave it only as far as they can hurry back.`},{id:`needle`,name:`The Sunlit Reef`,at:[50,-8,-68],look:[64,-11,-84],text:`Spurs of living rock with sand between them. Look for turtles asleep under the ledges, and for the arch called the Needle’s Eye.`},{id:`line`,name:`The Open Blue`,at:[198,-16,-36],look:[216,-17,-40],text:`The shelf ends here and seventy metres of nothing begin. The mooring line gathers a small town of its own. Mantas and larger animals pass outside it.`},{id:`kelp`,name:`The Kelp Forest`,at:[-126,-13,10],look:[-147,-14,-4],text:`Thirty metres of plant, holding on at the bottom and reaching the sky at the top. The rock ahead is the Leaning Stack.`},{id:`gate`,name:`The Canyon Gate`,at:[7,-25,52],look:[8,-30,71],text:`A river cut this before the sea came. The gate is harder rock that it could not cut, so it went under. From here the way leads down.`},{id:`nave`,name:`The Nave`,at:[6,-47,136],look:[-12,-47,148],text:`Ribs of stone over a side gorge. Near noon the light falls between them in bars.`},{id:`tern`,name:`The Tern`,at:[50,-58.6,154],look:[46,-62.5,142],text:`The first submersible that came this way. Her pilot swam home and left a note: bring a spanner.`},{id:`pillars`,name:`The Twilight Zone`,at:[84,-86,240],look:[100,-90,262],text:`The last daylight ends about here. The lights moving between the pillars are alive. Switch off your lamps to see more of them.`},{id:`edge`,name:`The Edge`,at:[70,-121,322],look:[70,-134,344],text:`The floor drops sixty metres. Someone left a folding chair here, facing out.`},{id:`choir`,name:`The Choir`,at:[70,-156,368],look:[69,-164,389],text:`Hot water and hollow stone. The note that the hydrophones heard for nineteen years comes from these chimneys.`},{id:`home`,name:`Horizon Station`,at:[0,-22.7,21],look:null,text:`Home again. The Petrel docks by itself.`}],uf=3,df=1.5,ff=2.05,pf=e=>Math.atan2(Math.sin(e),Math.cos(e)),mf=(e,t,n)=>(e+512)*1048576+(t+512)*1024+(n+512),hf=class{constructor(e,t,n){this.f=e,this.a=t,this.b=n,this.at=new Map,this.heap=[],this.done=!1,this.path=null,this.n=0;let r=this.cell(t);this.goal=this.cell(n),this.put({i:r[0],j:r[1],k:r[2],g:0,from:null})}cell(e){return[Math.round(e[0]/uf),Math.round(e[1]/df),Math.round(e[2]/uf)]}h(e,t,n){let[r,i,a]=this.goal;return Math.hypot((e-r)*uf,(t-i)*df,(n-a)*uf)*1.25}put(e){e.w=e.g+this.h(e.i,e.j,e.k),this.at.set(mf(e.i,e.j,e.k),e);let t=this.heap,n=t.push(e)-1;for(;n;){let r=n-1>>1;if(t[r].w<=e.w)break;t[n]=t[r],n=r}t[n]=e}pop(){let e=this.heap,t=e[0],n=e.pop();if(e.length){let t=0;for(;;){let r=t*2+1;if(r>=e.length||(r+1<e.length&&e[r+1].w<e[r].w&&r++,e[r].w>=n.w))break;e[t]=e[r],t=r}e[t]=n}return t}room(e,t,n){if(t>-4)return-1;let r=this.f.dist(e,t,n);return r>(Math.min(Math.hypot(e-this.a[0],t-this.a[1],n-this.a[2]),Math.hypot(e-this.b[0],t-this.b[1],n-this.b[2]))<16?1.55:ff)?r:-1}step(e=500){for(;e>0&&!this.done;e--){if(!this.heap.length||this.n>16e4){this.done=!0;break}let e=this.pop();if(!e.shut){if(e.shut=!0,this.n++,Math.abs(e.i-this.goal[0])<=1&&Math.abs(e.j-this.goal[1])<=1&&Math.abs(e.k-this.goal[2])<=1){this.finish(e);break}for(let t=-1;t<2;t++)for(let n=-1;n<2;n++)for(let r=-1;r<2;r++){if(!t&&!n&&!r)continue;let i=e.i+t,a=e.j+n,o=e.k+r,s=mf(i,a,o),c=this.at.get(s);if(c?.shut||c?.no)continue;let l=c?.d,u=i*uf,d=a*df,f=o*uf;if(l===void 0&&(l=this.room(u,d,f),l<0)){this.at.set(s,{no:!0});continue}let p=d-this.f.height(u,f),m=e.g+Math.hypot(t*uf,n*df,r*uf)*(1+Math.max(0,4.5-l)*.35+J((p-11)/40)*.3+(n?.08:0));c&&c.g<=m||this.put({i,j:a,k:o,g:m,d:l,from:e})}}}return this.done}finish(e){let t=[this.b];for(let n=e;n?.from;n=n.from)t.unshift([n.i*uf,n.j*df,n.k*uf]);t.unshift(this.a);let n=[t[0]];for(let e=0;e<t.length-1;){let r=Math.min(t.length-1,e+9);for(;r>e+1&&!this.f.clear(...t[e],...t[r],2.4);)r--;n.push(t[r]),e=r}this.path=n,this.done=!0}},gf=class{constructor(e,t){this.field=e,this.sub=t,this.on=!1,this.i=0,this.begun=!1,this.over=!1,this.state=``,this.hold=0,this.news=[],this.stops=lf}get stop(){return lf[this.i]}get waiting(){return this.begun&&!this.on&&!this.over}start(e){(e||this.over)&&(this.i=0,this.hold=0),this.on=this.begun=!0,this.over=!1,this.free=!1,this.fails=0,this.clearWay(),this.news.push({type:`start`,fresh:!this.i&&!this.hold})}pause(e=``){if(!this.on)return;this.on=!1,this.clearWay();let t=this.sub;t.wantYaw=t.yaw,this.news.push({type:`pause`,why:e})}skip(){this.over||this.i>=lf.length-1||(this.i++,this.hold=0,this.clearWay())}clearWay(){this.way=null,this.path=null,this.state=``,this.stuck=0,this.back=0}arrive(){this.state=`stop`,this.told=this.hold=this.hold||9+this.stop.text.length*.055,this.news.push({type:`stop`,stop:this.stop})}steer(e,t,n){if(!this.on)return t;let r=this.sub,i={x:0,y:0,up:0,fast:!1,lookX:0,lookY:0,headX:t.lookX,headY:t.lookY},a=Math.abs(t.x)>.2||Math.abs(t.y)>.2||Math.abs(t.up)>.2;if(a||(this.free=!0),n.docking)return i;if(a&&this.free)return this.pause(`hands`),n.mode===`sub`?t:i;if(n.busy)return i;if(n.mode!==`sub`)return this.pause(`left`),t;if(r.docked)return this.stop.id===`home`?(this.end(),i):{...i,up:-1};if(n.leaving>0)return i;let o=this.stop.at,s=Math.hypot(o[0]-r.p.x,o[1]-r.p.y,o[2]-r.p.z);return this.state===`stop`?this.rest(e,i,s,n):this.path?this.follow(e,i,s):s<3?(this.arrive(),i):(this.way??=new hf(this.field,[r.p.x,r.p.y,r.p.z],[...o]),this.way.step()&&(this.way.path?(this.path=this.way.path,this.seg=0,this.along=0,this.best=1e9,this.stuck=0):++this.fails>3&&this.pause(`lost`),this.way=null),this.brake(i))}brake(e){let t=this.sub;return e.y=J(-(-Math.sin(t.yaw)*t.v.x-Math.cos(t.yaw)*t.v.z)*.7,-1,1),e.up=J(-t.v.y*.8,-1,1),e}aim(e,t,n,r,i=.75){let a=this.sub,o=pf(n-a.wantYaw),s=r-a.wantPitch;t.lookX=-J(o,-i*e,i*e),t.lookY=-J(s,-.4*e,.4*e)}rest(e,t,n,r){let i=this.sub,a=this.stop;if(!a.look)return i.speed()<.8&&r.act({id:`dock`}),this.brake(t);this.brake(t);let o=a.look[0]-i.p.x,s=a.look[1]-i.p.y,c=a.look[2]-i.p.z,l=Math.atan2(-o,-c);return this.aim(e,t,l,J(Math.atan2(s,Math.hypot(o,c)),-.45,.35),.5),t.up=J((a.at[1]-i.p.y)*.5-i.v.y,-.6,.6),n>9?(this.clearWay(),t):(this.hold-=e,this.hold<=0&&(this.hold=0,this.i++,this.clearWay()),t)}follow(e,t,n){let r=this.sub,i=this.path,a=[r.p.x,r.p.y,r.p.z],o=1e9,s=this.seg,c=0;for(let e=this.seg;e<Math.min(i.length-1,this.seg+3);e++){let t=i[e],n=i[e+1],r=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],l=r[0]**2+r[1]**2+r[2]**2||1,u=J(((a[0]-t[0])*r[0]+(a[1]-t[1])*r[1]+(a[2]-t[2])*r[2])/l),d=Math.hypot(t[0]+r[0]*u-a[0],t[1]+r[1]*u-a[1],t[2]+r[2]*u-a[2]);d<o-.05&&(o=d,s=e,c=u)}this.seg=s;let l=e=>{let t=s,n=c;for(;t<i.length-1;t++,n=0){let r=i[t],a=i[t+1],o=Math.hypot(a[0]-r[0],a[1]-r[1],a[2]-r[2]),s=o*(1-n);if(e<=s){let t=n+e/(o||1);return[r[0]+(a[0]-r[0])*t,r[1]+(a[1]-r[1])*t,r[2]+(a[2]-r[2])*t]}e-=s}return i[i.length-1]};if(n<2.6||n<5&&r.speed()<.4)return this.arrive(),this.brake(t);if(o>9)return this.clearWay(),t;let u=4+r.speed()*.9,d=u,f=l(d);for(;d>3&&!this.field.clear(...a,...f,1.7);)d*=.7,f=l(d);let p=f[0]-a[0],m=f[1]-a[1],h=f[2]-a[2],g=Math.hypot(p,h),_=g>.7?Math.atan2(-p,-h):r.wantYaw;this.aim(e,t,_,J(Math.atan2(m,Math.max(g,2)),-.6,.5));let v=Math.abs(pf(_-r.yaw)),y=l(u+9),b=Math.abs(pf(Math.atan2(-(y[0]-f[0]),-(y[2]-f[2]))-_))*+(Math.hypot(y[0]-f[0],y[2]-f[2])>2),x=this.field.dist(...a),S=7;S*=J(1-v*1.1,0,1)*J(1.15-b*.6,.35,1),S=Math.min(S,2.2+Math.max(0,x-1.5)*1.3,Math.sqrt(Math.max(0,n-1.2)*1.7)+.35);let C=-Math.sin(r.yaw)*r.v.x-Math.cos(r.yaw)*r.v.z;t.fast=S>4.5&&S>C,t.y=J((S-C)*.8+S*.09,-.8,1),t.up=J(m*.35-r.v.y*.4,-1,1);let w=n+o;return w<this.best-.5||this.seg>(this.lastSeg??0)?(this.best=w,this.stuck=0,this.lastSeg=this.seg):this.stuck+=e,this.back>0?(this.back-=e,t.y=-.8,t.up=.3,this.back<=0&&this.clearWay()):this.stuck>14&&(this.back=2.5,this.lastSeg=0,++this.fails>6&&this.pause(`lost`)),t}end(){this.on=!1,this.over=!0,this.hold=0,this.clearWay(),this.news.push({type:`end`})}save(){return{begun:this.begun,over:this.over,stop:this.stop.id,hold:this.hold}}load(e){this.on=!1,this.clearWay();let t=lf.findIndex(t=>t.id===e?.stop);this.i=Math.max(0,t),this.begun=!!e?.begun&&t>=0,this.over=!!e?.over,this.hold=Number.isFinite(e?.hold)?J(e.hold,0,60):0,this.news.length=0}},_f={ahead:[`KeyW`,`ArrowUp`],back:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],up:[`Space`],down:[`ControlLeft`,`KeyC`],fast:[`ShiftLeft`,`ShiftRight`],use:[`KeyE`,`Enter`],lights:[`KeyF`],camera:[`KeyV`],map:[`KeyM`],journal:[`KeyJ`,`Tab`],photo:[`KeyP`],tour:[`KeyT`],pause:[`Escape`]},vf={ahead:`Forward`,back:`Back`,left:`Left`,right:`Right`,up:`Ascend`,down:`Descend`,fast:`Faster`,use:`Interact`,lights:`Headlights`,camera:`Camera / long lens`,map:`Map`,journal:`Journal`,photo:`Photograph`,tour:`Guided tour, on or off`,pause:`Pause`},yf=[`use`,`lights`,`camera`,`map`,`journal`,`photo`,`tour`,`pause`],bf=e=>{let t=new Set(Object.values(e).flat()),n={...e};for(let e in _f)n[e]??=_f[e].filter(e=>!t.has(e));return n},xf=e=>(e??`no key`).replace(/^Key|^Digit/,``).replace(`Arrow`,``).replace(`ControlLeft`,`Ctrl`).replace(`ShiftLeft`,`Shift`).replace(`ShiftRight`,`R-Shift`).replace(`Escape`,`Esc`),Sf=class{constructor(e,t){this.surface=e,this.touch=t,this.keys={..._f},this.down=new Set,this.fns={},this.lx=this.ly=0,this.active=!1,this.sens=1,this.touchSens=1,this.invert=!1,this.lastKind=matchMedia(`(pointer: coarse)`).matches?`touch`:`keys`,this.stick={id:null,x:0,y:0,ox:0,oy:0},this.look={id:null,x:0,y:0},this.hold=new Map,this.drag=null,this.toggleFast=!1;let n=window;n.addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault(),this.capture(e.code);return}if(!this.active){(e.code===`Escape`||e.code===`Tab`&&this.menuTab)&&this.fire(`escape`,e);return}let t=this.actionOf(e.code);t&&(e.preventDefault(),this.kind(`keys`),!e.repeat&&(this.down.add(e.code),yf.includes(t)&&this.fire(t)))}),n.addEventListener(`keyup`,e=>this.down.delete(e.code)),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e,!this.locked&&this.active&&!this.freeing&&this.fire(`unlocked`),this.freeing=!1}),document.addEventListener(`pointerlockerror`,()=>{this.noLock=!0}),e.addEventListener(`mousedown`,e=>{!this.active||e.button!==0||(this.kind(`keys`),!this.locked&&!this.noLock&&this.lock(),this.drag=[e.clientX,e.clientY])}),n.addEventListener(`mouseup`,()=>{this.drag=null}),n.addEventListener(`mousemove`,e=>{if(!(!this.active||this.lastKind===`touch`))if(this.locked){let t=e.movementX,n=e.movementY;Math.abs(t)<400&&Math.abs(n)<400&&this.turn(t*.0021*this.sens,n*.0021*this.sens)}else this.drag&&=(this.turn((e.clientX-this.drag[0])*.0042*this.sens,(e.clientY-this.drag[1])*.0042*this.sens),[e.clientX,e.clientY])}),e.addEventListener(`contextmenu`,e=>e.preventDefault());for(let e of[`blur`,`orientationchange`,`pagehide`])n.addEventListener(e,()=>this.release());document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.release()}),this.wireTouch()}actionOf(e){for(let t in this.keys)if(this.keys[t].includes(e))return t;return null}held(e){for(let t of this.keys[e])if(this.down.has(t))return!0;return this.hold.has(e)}on(e,t){return(this.fns[e]??=[]).push(t),this}fire(e,t){for(let n of this.fns[e]??[])n(t)}kind(e){this.lastKind!==e&&(this.lastKind=e,this.fire(`kind`,e))}turn(e,t){this.lx+=e,this.ly+=this.invert?-t:t}lock(){try{(this.surface.requestPointerLock?.())?.catch?.(()=>{this.noLock=!0})}catch{this.noLock=!0}}unlock(){document.pointerLockElement&&(this.freeing=!0,document.exitPointerLock())}release(){this.down.clear(),this.hold.clear(),this.drag=null,this.stick.id=this.look.id=null,this.stick.x=this.stick.y=0,this.lx=this.ly=0,this.toggleFast=!1,this.touch?.querySelectorAll(`.on`).forEach(e=>e.classList.remove(`on`)),this.drawStick()}setActive(e){this.active!==e&&(this.active=e,e||(this.release(),this.unlock()))}wireTouch(){let e=this.touch;if(!e)return;let t=e.querySelector(`.t-move`),n=e.querySelector(`.t-look`),r=(e,t)=>{try{e.setPointerCapture(t.pointerId)}catch{}},i=e=>{e.cancelable&&e.preventDefault()};t.addEventListener(`pointerdown`,e=>{if(i(e),this.kind(`touch`),!this.active||this.stick.id!==null)return;r(t,e);let n=this.stick,a=t.getBoundingClientRect();n.id=e.pointerId,n.ox=Math.min(Math.max(e.clientX,a.left+58),a.right-58),n.oy=Math.min(Math.max(e.clientY,a.top+58),a.bottom-58*.7),this.moveStick(e,58)}),t.addEventListener(`pointermove`,e=>{e.pointerId===this.stick.id&&(i(e),this.moveStick(e,58))}),n.addEventListener(`pointerdown`,e=>{i(e),this.kind(`touch`),!(!this.active||this.look.id!==null)&&(r(n,e),this.look.id=e.pointerId,this.look.x=e.clientX,this.look.y=e.clientY)}),n.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.look.id)return;i(e);let t=.0052*this.touchSens;this.turn((e.clientX-this.look.x)*t,(e.clientY-this.look.y)*t),this.look.x=e.clientX,this.look.y=e.clientY});let a=e=>{e.pointerId===this.stick.id&&(this.stick.id=null,this.stick.x=this.stick.y=0,this.drawStick()),e.pointerId===this.look.id&&(this.look.id=null)};for(let e of[t,n])for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,a);for(let t of e.querySelectorAll(`[data-hold]`)){let e=t.dataset.hold;t.addEventListener(`pointerdown`,n=>{i(n),this.kind(`touch`),this.active&&(r(t,n),this.hold.set(e,n.pointerId),t.classList.add(`on`))});let n=n=>{this.hold.get(e)===n.pointerId&&(this.hold.delete(e),t.classList.remove(`on`))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,n)}for(let t of e.querySelectorAll(`[data-press]`))t.addEventListener(`pointerdown`,e=>{i(e),this.kind(`touch`),this.active&&(t.dataset.press===`fast`?(this.toggleFast=!this.toggleFast,t.classList.toggle(`on`,this.toggleFast)):this.fire(t.dataset.press))});for(let t of[`touchstart`,`touchmove`,`gesturestart`,`dblclick`])e.addEventListener(t,i,{passive:!1})}moveStick(e,t){let n=this.stick,r=(e.clientX-n.ox)/t,i=(e.clientY-n.oy)/t,a=Math.hypot(r,i);a>1&&(r/=a,i/=a);let o=.12,s=Math.min(a,1),c=s<o?0:(s-o)/(1-o)/(s||1);n.x=r*c,n.y=i*c,n.px=r*t,n.py=i*t,this.drawStick()}drawStick(){let e=this.touch;if(!e)return;let t=e.querySelector(`.stick`),n=this.stick;if(!t)return;if(n.id===null){t.classList.remove(`on`),t.style.transform=``,t.firstElementChild.style.transform=``;return}let r=e.querySelector(`.t-move`).getBoundingClientRect();t.classList.add(`on`),t.style.transform=`translate(${n.ox-r.left-58}px, ${n.oy-r.top-58}px)`,t.firstElementChild.style.transform=`translate(${n.px}px, ${n.py}px)`}read(){let e=!!this.held(`right`)-+!!this.held(`left`)+this.stick.x,t=!!this.held(`ahead`)-+!!this.held(`back`)-this.stick.y,n=!!this.held(`up`)-+!!this.held(`down`),r=this.held(`fast`)||this.toggleFast,i=this.active&&navigator.getGamepads?[...navigator.getGamepads()].find(e=>e?.connected):null;if(i){let a=e=>Math.abs(e)<.15?0:e;e+=a(i.axes[0]),t-=a(i.axes[1]),this.turn(a(i.axes[2])*.035,a(i.axes[3])*.03),n+=(i.buttons[7]?.value??0)-(i.buttons[6]?.value??0),r||=i.buttons[10]?.pressed;let o={0:`use`,1:`tour`,2:`lights`,3:`camera`,8:`map`,9:`pause`};this.pad??={};for(let e in o){let t=i.buttons[e]?.pressed;t&&!this.pad[e]&&this.fire(o[e]),this.pad[e]=t}}let a=Math.hypot(e,t);a>1&&(e/=a,t/=a);let o={x:e,y:t,up:Math.max(-1,Math.min(1,n)),fast:r,lookX:this.lx,lookY:this.ly};return this.lx=this.ly=0,this.active?o:{x:0,y:0,up:0,fast:!1,lookX:0,lookY:0}}},Cf={reef:`reef`,humpback:`humpback`,blue:`bluewhale`},wf=class{constructor(){this.on=!1,this.volume=.8,this.t=0,this.next={}}start(){if(this.ctx){this.ctx.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:`interactive`})}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=8,n.attack.value=.004,n.release.value=.2,this.ears=t.createBiquadFilter(),this.ears.type=`lowpass`,this.ears.frequency.value=16e3,this.ears.Q.value=.3,this.master.connect(this.ears),this.ears.connect(n),n.connect(t.destination),this.meter=t.createAnalyser(),this.meter.fftSize=2048,n.connect(this.meter);let r=t.sampleRate*3.2,i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++)n+=(Math.random()*2-1-n)*.22,t[e]=n*(1-e/r)**2.6}this.echo=t.createConvolver(),this.echo.buffer=i;let a=t.createGain();a.gain.value=.9,this.echo.connect(a),a.connect(this.master);let o=t.sampleRate*7,s=this.noise=t.createBuffer(1,o,t.sampleRate),c=s.getChannelData(0),l=0;for(let e=0;e<o;e++)l=(l+.02*(Math.random()*2-1))/1.02,c[e]=l*3.5;let u=4e3;for(let e=0;e<u;e++){let t=e/u;c[e]=c[e]*t+c[o-u+e]*(1-t)}let d=(this.white=t.createBuffer(1,t.sampleRate,t.sampleRate)).getChannelData(0);for(let e=0;e<d.length;e++)d[e]=Math.random()*2-1;let f=(e,n,r,i=o)=>{let a=t.createBufferSource(),c=t.createBiquadFilter(),l=t.createGain();return a.buffer=s,a.loop=!0,a.loopEnd=(i-u)/t.sampleRate,a.playbackRate.value=.7+Math.random()*.5,c.type=e,c.frequency.value=n,c.Q.value=r,l.gain.value=0,a.connect(c),c.connect(l),l.connect(this.master),a.start(0,Math.random()*5),{g:l.gain,f:c.frequency,s:a}},p=(e,n,r)=>{let i=t.createOscillator(),a=t.createBiquadFilter(),o=t.createGain();return i.type=e,i.frequency.value=n,a.type=`lowpass`,a.frequency.value=r,o.gain.value=0,i.connect(a),a.connect(o),o.connect(this.master),i.start(),{g:o.gain,f:i.frequency,cut:a.frequency}};this.beds={sea:f(`lowpass`,420,.4),surf:f(`bandpass`,900,.6),deep:f(`lowpass`,90,1.2),air:f(`bandpass`,340,.5),wash:f(`bandpass`,520,.7),jet:f(`bandpass`,260,1.1)},this.hums={pump:p(`sawtooth`,49,130),pump2:p(`triangle`,98.6,260),motor:p(`sawtooth`,62,240),motor2:p(`square`,93,190),choir:p(`sine`,82,400),choir2:p(`sine`,123.2,500)},this.on=!0,this.takes={};for(let e in Cf)fetch(`./sound/${Cf[e]}.m4a`).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>t.decodeAudioData(e)).then(n=>{if(this.takes[e]=n,e===`reef`){let e=t.createBufferSource(),r=t.createGain();e.buffer=n,e.loop=!0,e.loopStart=.06,e.loopEnd=n.duration-.06,r.gain.value=0,e.connect(r),r.connect(this.master),e.start(0,Math.random()*20),this.beds.reef={g:r.gain,s:e}}}).catch(()=>{})}take(e,t,{gain:n=1,rate:r=1,near:i=30,wet:a=1}={}){let o=this.takes?.[e];if(!o)return!1;let s=this.ctx,c=s.createBufferSource(),l=s.createGain();if(c.buffer=o,c.playbackRate.value=r,l.gain.value=n,c.connect(l),l.connect(this.place(t,i)),a){let e=s.createGain();e.gain.value=a*n*.6,c.connect(e),e.connect(this.echo)}return c.start(),!0}set(e,t,n=.4){e.setTargetAtTime(t,this.ctx.currentTime,n)}place(e,t=4){let n=this.ctx,r=n.createGain(),i=n.createStereoPanner?.()??n.createGain(),a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=9e3,r.connect(a),a.connect(i),i.connect(this.master);let o=n.createGain();if(o.gain.value=.35,i.connect(o),o.connect(this.echo),e&&this.ear){let n=e[0]-this.ear.x,s=e[1]-this.ear.y,c=e[2]-this.ear.z,l=Math.hypot(n,s,c)||1,u=(n*Math.cos(this.yaw)-c*Math.sin(this.yaw))/l;r.gain.value=Math.min(1,t/l),i.pan&&(i.pan.value=J(u*.75,-.8,.8)),a.frequency.value=J(12e3/(1+l*.12),500,12e3),o.gain.value=Math.min(1,.3+l*.02)}return r}env(e,t,n,r,i=this.ctx.currentTime){e.gain.setValueAtTime(1e-4,i),e.gain.linearRampToValueAtTime(n,i+t),e.gain.exponentialRampToValueAtTime(1e-4,i+t+r)}burst(e,{f:t=800,f2:n=t,q:r=1,a:i=.005,d:a=.2,k:o=.3,type:s=`bandpass`,near:c}){if(!this.on)return;let l=this.ctx,u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain(),p=l.currentTime;u.buffer=this.white,u.loop=!0,d.type=s,d.Q.value=r,d.frequency.setValueAtTime(t,p),d.frequency.exponentialRampToValueAtTime(Math.max(n,20),p+i+a),this.env(f,i,o,a),u.connect(d),d.connect(f),f.connect(this.place(e,c)),u.start(p,Math.random()*.9),u.stop(p+i+a+.05)}tone(e,{f:t=400,f2:n=t,a:r=.01,d:i=.4,k:a=.2,type:o=`sine`,wait:s=0,near:c,vib:l=0}){if(!this.on)return;let u=this.ctx,d=u.createOscillator(),f=u.createGain(),p=u.currentTime+s;if(d.type=o,d.frequency.setValueAtTime(t,p),d.frequency.exponentialRampToValueAtTime(Math.max(n,15),p+r+i),l){let e=u.createOscillator(),t=u.createGain();e.frequency.value=4.2,t.gain.value=l,e.connect(t),t.connect(d.frequency),e.start(p),e.stop(p+r+i)}this.env(f,r,a,i,p),d.connect(f),f.connect(this.place(e,c)),d.start(p),d.stop(p+r+i+.05)}play(e,t,n=1){this.on&&{step:()=>this.burst(null,{f:190+Math.random()*60,f2:90,d:.09,k:.1,q:.8,type:`lowpass`}),door:()=>{this.burst(t,{f:500,f2:1500,a:.05,d:.35,k:.1}),this.tone(t,{f:90,f2:60,d:.2,k:.1})},hatch:()=>{this.tone(null,{f:130,f2:70,d:.5,k:.25,type:`triangle`}),this.burst(null,{f:300,f2:90,d:.3,k:.2})},splash:()=>{this.burst(null,{f:1500,f2:260,a:.02,d:.9,k:.35,q:.4}),this.bubbles(null,14)},surface:()=>this.burst(null,{f:500,f2:2200,a:.03,d:.6,k:.22,q:.4}),airlock:()=>{this.burst(null,{f:260,f2:900,a:1.2,d:2.2,k:.3,q:.5}),this.tone(null,{f:440,d:.25,k:.08,type:`square`}),this.tone(null,{f:440,d:.25,k:.08,type:`square`,wait:1.1}),this.tone(null,{f:110,f2:48,a:.02,d:.7,k:.3,wait:3})},bump:()=>{this.tone(null,{f:82,f2:40,d:.7,k:.34*n,type:`triangle`}),this.burst(null,{f:420,f2:120,d:.35,k:.25*n})},dock:()=>{this.tone(null,{f:96,f2:52,d:.9,k:.3,type:`triangle`}),this.tone(null,{f:660,d:.3,k:.06,wait:.4}),this.tone(null,{f:880,d:.5,k:.06,wait:.6})},ping:()=>this.tone(t,{f:1480,f2:1440,a:.004,d:1.5,k:.05,near:60}),find:()=>[523,659,784].forEach((e,t)=>this.tone(null,{f:e,a:.03,d:1.3,k:.045,wait:t*.11})),click:()=>this.tone(null,{f:900,f2:700,d:.05,k:.05}),lamp:()=>this.burst(null,{f:2400,d:.04,k:.08}),shutter:()=>{this.burst(null,{f:3e3,d:.05,k:.12}),this.burst(null,{f:1800,a:.07,d:.06,k:.1})},creak:()=>this.tone(null,{f:118+Math.random()*60,f2:74,a:.3,d:1.2,k:.07,type:`sawtooth`,vib:7}),rumble:()=>this.tone(t,{f:38,f2:24,a:.9,d:4,k:.35,near:40}),inhale:()=>{this.burst(null,{f:1500,f2:2300,a:.55-.2*n,d:.55,k:.045+.03*n,q:1.1}),this.burst(null,{f:380,f2:520,a:.4,d:.5,k:.03,q:2})},exhale:()=>{this.burst(null,{f:240,f2:170,a:.12,d:1.5,k:.1+.04*n,q:.8});for(let e=0;e<16;e++){let e=170+Math.random()**2*620;this.tone(null,{f:e,f2:e*(1.4+Math.random()*.5),a:.008,d:.05+Math.random()*.09,k:.02+Math.random()*.028,wait:.05+Math.random()*1.5})}},lap:()=>this.burst(t,{f:330+Math.random()*200,f2:700,a:.12,d:.5,k:.09,q:.9,near:5}),drip:()=>{let e=900+Math.random()*700;this.tone(t,{f:e,f2:e*1.8,a:.003,d:.08,k:.05,near:4})},call:()=>{this.take(`blue`,t,{gain:.5,rate:1.55,near:60})||this.tone(t,{f:70,f2:58,a:2,d:7,k:.2,near:60})},song:()=>{if(this.take(`humpback`,t,{gain:.55,rate:.86+Math.random()*.1,near:26,wet:1.4}))return;let e=110+Math.random()*50;[[e,e*1.5,1.4,2.4,0],[e*1.45,e*.8,.8,3,3.1],[e*.7,e*.62,1,3.4,6.3],[e*2.1,e*1.3,.3,1.6,9.4]].forEach(([e,n,r,i,a])=>{this.tone(t,{f:e,f2:n,a:r,d:i,k:.26,wait:a,near:30,vib:3}),this.tone(t,{f:e*2.01,f2:n*2,a:r,d:i,k:.05,wait:a,near:30})})},rush:()=>this.burst(t,{f:700,f2:300,a:.03,d:.4,k:.18,q:.6,near:3}),snap:()=>{for(let e=0;e<5;e++)this.tone(t,{f:2600+Math.random()*2600,f2:1800,a:.001,d:.02,k:.03,wait:Math.random()*.7,near:5})}}[e]?.()}bubbles(e,t){for(let n=0;n<t;n++){let n=380+Math.random()*900;this.tone(e,{f:n,f2:n*1.7,a:.006,d:.06+Math.random()*.07,k:.05,wait:Math.random()*t*.055})}}update(e,t,n){if(!this.on)return;this.ear=t.ear,this.yaw=t.yaw;let r=this.beds,i=this.hums;if(this.slow=(this.slow??0)+e,this.set(this.master.gain,n?0:this.volume,n?.12:.5),this.slow<.08||(e=this.slow,this.slow=0,n))return;let a=t.mode===`walk`,o=t.mode===`sub`,s=!a&&!o,c=J(t.depth/110),l=J(1-t.depth/26),u=t.room===`maintenance`?1:t.room===`control`||t.room===`dock`?.5:a?.24:0;this.hush??={at:t.t+70,until:0,k:1};let d=this.hush;t.t>d.at&&(d.until=t.t+16+Math.random()*16,d.at=d.until+90+Math.random()*120),d.k+=((t.t<d.until?.22:1)-d.k)*Math.min(1,e*.35);let f=d.k,p=t.whale??0;this.set(this.ears.frequency,a?15e3:o?7e3:5200-c*2200,.35),this.set(r.sea.g,(a?.05:o?.1:.2*(1-c*.6))*f),this.set(r.sea.f,a?150:o?200:420-c*280),this.set(r.surf.g,(a?0:o?.015:.1)*l*(.55+.45*Math.sin(t.t*.86))*f),this.set(r.deep.g,(a?.06:.12)*f+c*.34*(.4+.6*f)+p*.35),this.set(r.air.g,a?.085:o?.05:0),this.set(r.wash.g,s?J(t.speed/3)**1.5*.26:o?J(t.speed/7)*.12:0,.25),r.reef&&this.set(r.reef.g,t.biome===`reef`&&!a?(o?.1:.34)*J(1.3-t.depth/30)*(.35+.65*f)*(1+.5*(t.night??0)):a&&t.room===`lounge`?.02:0,1.2);let m=o?Math.abs(t.thrust):0,h=o?Math.abs(t.lift):0;this.set(r.jet.g,(m+h*.6)*.2,.3),this.set(i.motor.g,o?.01+m*.055:0,.35),this.set(i.motor.f,44+m*44,.5),this.set(i.motor2.g,h*.03,.2),this.set(i.motor2.f,84+h*36,.3),this.set(i.pump.g,u*.04),this.set(i.pump2.g,u*.026);let g=t.vents??0;this.set(i.choir.g,g*.16*(.7+.3*Math.sin(t.t*.33)),1),this.set(i.choir2.g,g*.09*(.6+.4*Math.sin(t.t*.21+2)),1);let _=this.next,v=(e,n,r,i)=>{_[e]??=t.t+n+Math.random()*r,t.t>_[e]&&(_[e]=t.t+n+Math.random()*r,i())},y=(e,n=-10)=>{let r=Math.random()*6.28;return[t.ear.x+Math.cos(r)*e,t.ear.y+n,t.ear.z+Math.sin(r)*e]};o?(v(`ping`,14,10,()=>this.play(`ping`)),v(`creak`,34-c*20,30,()=>this.play(`creak`)),Math.abs(t.depth-(this.lastD??t.depth))>7&&(this.lastD=t.depth,this.play(`creak`)),this.lastD??=t.depth):this.lastD=void 0,s&&t.biome===`reef`&&f>.5&&v(`snap`,1.2,4,()=>this.play(`snap`,y(3+Math.random()*9,-2))),!a&&t.depth>60&&v(`rumble`,40,70,()=>this.play(`rumble`,y(45,-20))),!a&&t.depth>24&&v(`call`,130,220,()=>this.play(`call`,y(120,-10))),a&&(v(`hull`,34,50,()=>this.play(`creak`)),t.pool>.1&&(v(`lap`,1.8,3.2,()=>this.play(`lap`,[(Math.random()-.5)*7,-20,13+Math.random()*8])),v(`drip`,3,7,()=>this.play(`drip`,[(Math.random()-.5)*9,-20,12+Math.random()*10]))))}peak(){if(!this.meter)return 0;let e=new Float32Array(2048);this.meter.getFloatTimeDomainData(e);let t=0;for(let n of e)t=Math.max(t,Math.abs(n));return t}suspend(){this.ctx?.suspend?.()}resume(){this.on&&this.ctx?.resume?.()}},Tf=class{constructor(){this.reset()}reset(){this.found={species:{},region:{},place:{},relic:{},behaviour:{},log:{}},this.sightings=[],this.photos=[],this.news=[],this.watch={i:-1,t:0,uid:0},this.stay={id:null,t:0}}static totals={species:ml.length,region:Object.keys(Gc).length,place:Kc.length,relic:qc.length,behaviour:Object.keys(Yc).length,log:Object.keys(Jc).length};has(e,t){return!!this.found[e][t]}add(e,t,n,r){let i=this.found[e];if(i[t])return i[t].n++,!1;i[t]={hour:n,n:1,where:r??null};let a=this.entry(e,t);return this.news.push({kind:e,id:t,...a}),!0}entry(e,t){return{species:()=>({name:pl[t].name,sub:pl[t].kind,text:pl[t].note}),region:()=>({name:Vc[t].name,sub:`Region`,text:Gc[t]}),place:()=>{let e=Kc.find(e=>e.id===t);return{name:e.name,sub:`Landmark`,text:e.text}},relic:()=>{let e=qc.find(e=>e.id===t);return{name:e.name,sub:`Meridian Expedition`,text:e.text}},behaviour:()=>({name:Yc[t].name,sub:`Behaviour`,text:Yc[t].text}),log:()=>({name:Jc[t].name,sub:`Found aboard`,text:Jc[t].text})}[e]()}look(e,t,n,r,i,a,o){let s=this.watch,c=-1,l=0;if(this.tick=(this.tick??0)+e,this.tick<.15)return;e=this.tick,this.tick=0;for(let e=0;e<t.top;e++){if(!t.alive[e])continue;let n=pl[ml[t.sp[e]]],o=t.x[e]-r.x,u=t.y[e]-r.y,d=t.z[e]-r.z,f=Math.hypot(o,u,d),p=Math.min((4.5+n.len*7)*(1+a*1.6),48);if(f>p||f<.2)continue;let m=(o*i.x+u*i.y+d*i.z)/f;if(m<.94)continue;let h=(m-.93)*14*(1-f/p)+n.len*.02+(this.has(`species`,ml[t.sp[e]])?0:.4)+(s.uid===t.uid[e]?.3:0);h>l&&(l=h,c=e)}if(c>=0&&!n.clear(r.x,r.y,r.z,t.x[c],t.y[c],t.z[c],-.02)&&(c=-1),c<0){s.t=Math.max(0,s.t-e*2),s.t||(s.i=-1);return}let u=ml[t.sp[c]];if((s.i<0||s.id!==u)&&(s.t=0,s.id=u),s.i=c,s.uid=t.uid[c],s.t+=e,s.t>(this.has(`species`,u)?2.2:1.1)&&s.done!==s.uid){s.done=s.uid;let e=this.add(`species`,u,t.hour,o);return this.sightings.unshift({id:u,hour:t.hour,depth:Math.round(-t.y[c]),biome:o,act:t.act[c]}),this.sightings.length>60&&this.sightings.pop(),e}}events(e,t,n,r,i,a=30){for(let o of e){if(!Yc[o.type])continue;let e=o.x-t.x,s=o.y-t.y,c=o.z-t.z,l=Math.hypot(e,s,c)||1;l>(o.type===`song`?150:o.type===`passing`?60:a)||o.type!==`song`&&(e*n.x+s*n.y+c*n.z)/l<.55||this.add(`behaviour`,o.type,r,i)}}visit(e,t,n,r,i){if(this.stay.id!==n&&(this.stay={id:n,t:0}),this.stay.t+=e,this.stay.t>1.5&&(n!==`station`||!i||this.stay.t>4)&&this.add(`region`,n,r,n),!i)for(let e of Kc)!this.has(`place`,e.id)&&Math.hypot(t.x-e.at[0],t.y-e.at[1],t.z-e.at[2])<e.r&&this.add(`place`,e.id,r,n)}count(e){return Object.keys(this.found[e]).length}save(){return{v:1,found:this.found,sightings:this.sightings,photos:this.photos}}load(e){if(e?.v!==1||typeof e.found!=`object`)throw Error(`Damaged journal`);this.reset();for(let t in this.found)for(let n in e.found[t]??{})this.known(t,n)&&(this.found[t][n]=e.found[t][n]);this.sightings=(Array.isArray(e.sightings)?e.sightings:[]).filter(e=>pl[e.id]).slice(0,60),this.photos=(Array.isArray(e.photos)?e.photos:[]).filter(e=>typeof e?.src==`string`&&e.src.startsWith(`data:image/jpeg`)).slice(0,12)}known(e,t){return{species:()=>pl[t],region:()=>Gc[t],place:()=>Kc.some(e=>e.id===t),relic:()=>qc.some(e=>e.id===t),behaviour:()=>Yc[t],log:()=>Jc[t]}[e]?.()}},Ef=`"Segoe UI Variable Display","Avenir Next","Segoe UI",system-ui,sans-serif`,Df={cruise:`swimming`,forage:`feeding`,rest:`resting`,flee:`fleeing`,stalk:`stalking`,chase:`hunting`,surface:`rising to breathe`,loop:`feeding in loops`,hide:`lying in wait`},Of=e=>Df[wl[e]]??`swimming`,kf=e=>{let t=Math.floor((e%24+24)%24*60);return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},Af=e=>`Day ${Math.floor(e/24)+1}, ${kf(e)}`;function jf(e){let t=e.nx,n=e.nz,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createImageData(t,n),o=[[0,150,214,205],[12,96,184,188],[28,44,128,150],[60,24,82,118],[105,16,46,86],[180,8,18,44]];for(let r=0,i=0;r<n;r++)for(let r=0;r<t;r++,i++){let r=-e.h[i],s=e.h[Math.min(i+1,t*n-1)]-e.h[Math.max(i-1,0)],c=e.h[Math.min(i+t,t*n-1)]-e.h[Math.max(i-t,0)],l=J(1+(s+c)*-.09,.45,1.5),u=0;for(;u<o.length-2&&r>o[u+1][0];)u++;let d=o[u],f=o[u+1],p=J((r-d[0])/(f[0]-d[0])),m=Math.abs(r%10-5)>4.75&&Math.abs(s)+Math.abs(c)<7?1.14:1;for(let e=0;e<3;e++)a.data[i*4+e]=J((d[e+1]+(f[e+1]-d[e+1])*p)*l*m/255)*255;a.data[i*4+3]=255}return i.putImageData(a,0,0),r}var Mf=(e,t)=>{let n=Bc.bounds;return[(e-n.minX)/(n.maxX-n.minX),(t-n.minZ)/(n.maxZ-n.minZ)]};function Nf(e,t,n,r,i,a,{big:o=!1}={}){let s=(e,a)=>{let[o,s]=Mf(e,a);return[t+o*r,n+s*i]},c=a.journal;e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.imageSmoothingEnabled=!0,e.drawImage(a.chart,t,n,r,i),e.textAlign=`center`;let l=o?Math.max(11,r*.027):r*.045;for(let t in Vc){let n=Vc[t].at[0],[r,i]=s(n[0],n[1]),a=c.has(`region`,t);e.font=`600 ${l}px ${Ef}`,e.fillStyle=a?`rgba(235,250,248,.95)`:`rgba(235,250,248,.4)`,e.shadowColor=`rgba(0,20,30,.9)`,e.shadowBlur=5,e.fillText(a?Vc[t].name:`?`,r,i+(t===`station`?l*2.1:0)),e.shadowBlur=0}if(o){for(let t of Kc)if(c.has(`place`,t.id)){let[n,r]=s(t.at[0],t.at[2]);e.fillStyle=`#ffd9a0`,e.beginPath(),e.moveTo(n,r-5),e.lineTo(n+5,r+4),e.lineTo(n-5,r+4),e.fill()}for(let t of qc)if(c.has(`relic`,t.id)){let[n,r]=s(t.at[0],t.at[1]);e.strokeStyle=`#ff9a6b`,e.lineWidth=2,e.strokeRect(n-3.5,r-3.5,7,7)}}for(let t of a.eco.of(`whale`)){let[n,r]=s(a.eco.x[t],a.eco.z[t]);e.strokeStyle=`rgba(200,235,255,.8)`,e.lineWidth=1.5,e.beginPath(),e.arc(n,r,l*.38*(.7+.5*(a.time*.5%1)),0,7),e.stroke()}let u=(t,n,r,i,a)=>{let[o,c]=s(t,n);e.save(),e.translate(o,c),e.rotate(-r),e.fillStyle=i,e.strokeStyle=`rgba(0,20,30,.8)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-a*1.4),e.lineTo(a,a),e.lineTo(0,a*.5),e.lineTo(-a,a),e.closePath(),e.fill(),e.stroke(),e.restore()},d=a.sub;u(d.p.x,d.p.z,d.yaw,`#ffb02e`,l*.36),a.player.mode!==`sub`&&u(a.player.p.x,a.player.p.z,a.player.yaw,`#fff`,l*.36),e.restore()}function Pf(e,t,n){let r=t.getContext(`2d`),i=t.width,a=t.height,o=n.eco,s=n.journal,c=`#7ff0e4`,l=`rgba(190,232,232,.62)`,u=r.createLinearGradient(0,0,0,a);u.addColorStop(0,`#04202b`),u.addColorStop(1,`#021019`),r.fillStyle=u,r.fillRect(0,0,i,a),r.textBaseline=`alphabetic`,r.textAlign=`left`;let d=(e,t,n,i,a=`#e6fbf8`,o=500,s=`left`)=>{r.font=`${o} ${i}px ${Ef}`,r.fillStyle=a,r.textAlign=s,r.fillText(e,t,n)},f=e=>{d(e,28,48,28,c,600),d(Af(o.hour),i-28,46,21,l,500,`right`),r.fillStyle=`rgba(127,240,228,.28)`,r.fillRect(28,62,i-56,2)};if(e===`welcome`)d(`Horizon`,34,122,84,`#fff`,300),d(`Marine research station, 20 m`,38,160,24,l),d(Af(o.hour),38,236,42,c,400),d(o.light>.6?`Daylight above`:o.light>.1?`The light is changing`:`Night above`,38,268,22,l),d(`${o.total()} animals tracked nearby`,38,318,24,`#ffb46b`);else if(e===`conditions`){f(`Water`);let e=o.field.current(0,-14,-30,o.t,[]),t=Math.hypot(e[0],e[2]),n=[[`Current`,`${t.toFixed(2)} m/s`,t/.6],[`Daylight`,`${Math.round(o.light*100)}%`,o.light]],a=o.food.plankton,s=o.cellOf(0,-10),l=o.cellOf(22,-98);n.push([`Plankton, station`,`${Math.round(a[s]/o.foodCap.plankton[s]*100)}%`,a[s]/o.foodCap.plankton[s]],[`Plankton, reef`,`${Math.round(a[l]/o.foodCap.plankton[l]*100)}%`,a[l]/o.foodCap.plankton[l]]),n.forEach(([e,t,n],a)=>{let o=112+a*62;d(e,28,o,25),d(t,i-28,o,27,c,600,`right`),r.fillStyle=`rgba(127,240,228,.14)`,r.fillRect(28,o+12,i-56,7),r.fillStyle=c,r.fillRect(28,o+12,(i-56)*J(n),7)})}else if(e===`population`){f(`Population`);let e=Math.max(...ml.map(e=>Math.sqrt(o.count[e])));ml.forEach((t,n)=>{let a=n%2,u=n>>1,f=28+a*(i/2-10),p=100+u*33,m=s.has(`species`,t);d(m?pl[t].name:`Unidentified`,f,p,19,m?`#e6fbf8`:l),d(String(o.count[t]),f+i/2-62,p,20,c,600,`right`),r.fillStyle=m?c:`rgba(127,240,228,.35)`,r.fillRect(f,p+6,(i/2-62)*(Math.sqrt(o.count[t])/e),3)})}else if(e===`sub`){f(`Petrel`);let e=n.sub;d(e.docked?`In the cradle`:n.player.mode===`sub`?`Under way`:`Holding position`,28,112,34,`#fff`,400),[[`Depth`,`${Math.max(0,-e.p.y).toFixed(0)} m`],[`Speed`,`${e.speed().toFixed(1)} m/s`],[`From station`,`${Math.hypot(e.p.x,e.p.z-17).toFixed(0)} m`],[`Headlights`,e.lights?`On`:`Off`]].forEach(([e,t],n)=>{let r=28+n%2*300,i=178+(n>>1)*84;d(e,r,i,21,l),d(t,r,i+36,34,c,500)})}else if(e===`map`)f(`Horizon Reach`),Nf(r,i/2-128,72,256,280,n),d(`Whales are ringed`,28,336,18,l);else if(e===`sightings`)f(`Sightings`),s.sightings.length||d(`Nothing recorded yet. Go and look.`,28,130,25,l),s.sightings.slice(0,6).forEach((e,t)=>{let n=106+t*42;d(pl[e.id].name,28,n,24),d(`${Of(e.act)}, ${e.depth} m`,330,n,20,l),d(kf(e.hour),i-28,n,21,c,500,`right`)});else if(e===`species`){f(`Catalogue`);let e=s.count(`species`);d(`${e}`,28,150,84,`#fff`,300),d(`of ${ml.length} species identified`,40+r.measureText(``).width+(e>9?104:62),146,25,l);let t=s.sightings[0];if(t){let e=pl[t.id];d(e.name,28,214,32,c,500),d(e.kind,28,244,21,l),r.font=`400 21px ${Ef}`,r.fillStyle=`#d6efec`,Ff(r,e.note,28,280,i-56,27,3)}else d(`Look at an animal for a moment to know it.`,28,220,24,l)}}function Ff(e,t,n,r,i,a,o=9){let s=``,c=0;for(let l of t.split(` `)){if(e.measureText(s+l).width>i&&(e.fillText(s,n,r+c*a),s=``,++c>=o))return;s+=l+` `}e.fillText(s,n,r+c*a)}function If(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height,a=t.sub,o=Math.max(0,-a.p.y),s=Math.max(0,a.p.y-t.field.height(a.p.x,a.p.z)-1.5),c=Math.round((-a.yaw*180/Math.PI%360+360)%360),l=(e,t,r,i,a=`#dffaf5`,o=500,s=`left`)=>{n.font=`${o} ${i}px ${Ef}`,n.fillStyle=a,n.textAlign=s,n.fillText(e,t,r)};n.fillStyle=`#021016`,n.fillRect(0,0,r,i),l(`Depth`,20,36,20,`#7fb9b8`),l(o.toFixed(1),20,98,66,`#fff`,300),l(`m`,20+n.measureText(o.toFixed(1)).width+6,98,24,`#7fb9b8`),l(`Speed`,20,142,20,`#7fb9b8`),l(a.speed().toFixed(1)+` m/s`,20,180,34,`#7ff0e4`),l(`Under keel`,172,142,20,`#7fb9b8`),l(s.toFixed(0)+` m`,172,180,34,s<4?`#ffb02e`:`#7ff0e4`);let u=Math.floor(t.time*.8*24)/24;n.strokeStyle=`rgba(127,240,228,.35)`,n.lineWidth=1.5;for(let e of[92,92*.5])n.beginPath(),n.arc(402,112,e,0,7),n.stroke();for(let e=0;e<40;e++){let r=e/40*6.283,i=Math.sin(r),o=-Math.cos(r),s=Math.cos(a.yaw),c=Math.sin(a.yaw),l=i*s+o*c,d=-i*c+o*s;for(let r=3;r<44;r+=3)if(t.field.height(a.p.x+l*r,a.p.z+d*r)>a.p.y-.6||r<26&&t.field.dist(a.p.x+l*r,a.p.y,a.p.z+d*r)<.4){n.fillStyle=`rgba(255,190,90,${.35+.65*(1-((u-e/40)%1+1)%1)})`,n.beginPath(),n.arc(402+i*r*92/44,112+o*r*92/44,4,0,7),n.fill();break}}-(Math.atan2(-a.p.x,-(a.p.z-17))-0)-0;let d=-a.p.x*Math.cos(a.yaw)+(a.p.z-17)*Math.sin(a.yaw),f=-a.p.x*Math.sin(a.yaw)-(a.p.z-17)*Math.cos(a.yaw),p=Math.hypot(d,f)||1;n.fillStyle=`#ffb02e`,n.beginPath(),n.arc(402+d/p*92,112- -f/p*92,6,0,7),n.fill(),n.fillStyle=`#fff`,n.beginPath(),n.moveTo(402,104),n.lineTo(407,118),n.lineTo(397,118),n.fill(),l(String(c).padStart(3,`0`)+`°`,300,36,22,`#7ff0e4`,500,`right`)}var Lf={loop:5,chase:6,stalk:5,surface:3.5,forage:1.4,cruise:1,rest:.8,flee:3,hide:1.2},Rf=class{constructor(e,t,n=3){this.eco=e,this.field=t,this.rng=new el(n),this.pos=new U,this.aim=new U,this.seen={},this.shot=null,this.t=0,this.caption=null,this.places=new Set}choose(){let e=this.eco,t=[];for(let n=0;n<90;n++){let n=Math.floor(this.rng.next()*e.top);if(!e.alive[n])continue;let r=ml[e.sp[n]],i=pl[r];if(e.y[n]<-110&&e.light>.2&&this.rng.next()<.5)continue;let a=(Lf[wl[e.act[n]]]??1)+Math.min(i.len,5)*.5+(i.school>=.8?1.2:0)-Math.max(0,6-(this.t-(this.seen[r]??-99))/22)+this.rng.next()*1.6;t.push([a,n])}for(let n of[`whale`,`manta`,`shark`,`turtle`])for(let r of e.of(n))t.push([(Lf[wl[e.act[r]]]??1)+2.4+Math.min(zf(n).len,5)*.5-Math.max(0,7-(this.t-(this.seen[n]??-99))/26)+this.rng.next(),r]);return t.sort((e,t)=>t[0]-e[0]).slice(0,5).map(e=>e[1])}plan(e){let t=this.eco,n=zf(ml[t.sp[e]]),r=Math.max(n.len*t.size[e],.14),i=Math.hypot(t.vx[e],t.vz[e])||1,a=t.vx[e]/i,o=t.vz[e]/i,s=null,c=n.school>=.8?1.9:r<.6?r*4+.25:r*2+1.2;for(let i=0;i<26;i++){let i=this.rng.pick(n.crawl||n.den||n.ambush?[`still`,`creep`]:[`side`,`lead`,`still`,`still`,`below`,`wide`,`still`]),l=i===`lead`?this.rng.range(-.6,.6):this.rng.range(.8,2.3)*(this.rng.next()<.5?-1:1),u=Math.min(c*this.rng.range(.9,1.7)*(i===`wide`?2.1:1),Bf(r)),d=Math.cos(l),f=Math.sin(l),p=(a*d-o*f)*u,m=(o*d+a*f)*u,h=i===`below`?-u*.55:this.rng.range(-.12,.35)*u,g=t.x[e]+p,_=Math.min(t.y[e]+h,-1),v=t.z[e]+m,y=this.field.dist(g,_,v);if(y<.4||!this.field.clear(g,_,v,t.x[e],t.y[e]+(n.crawl?r*.5:0),t.z[e],.02))continue;let b=this.field.dist(g+t.vx[e]*4,_,v+t.vz[e]*4),x=Math.min(y,3)*.4+(b>.6?1:-1)+this.rng.next()*.8-Math.abs(h/u)*.4+(y<5?.5:0);(!s||x>s.sc)&&(s={sc:x,kind:i,o:[p,_-t.y[e],m],x:g,y:_,z:v,d:u,L:r})}return s}next(){for(let e of this.choose()){let t=this.plan(e);if(!t)continue;let n=ml[this.eco.sp[e]];return this.seen[n]=this.t,this.shot={...t,i:e,uid:this.eco.uid[e],id:n,t:0,len:this.rng.range(11,18)*(n===`whale`?1.5:1),sm:new U(this.eco.x[e],this.eco.y[e],this.eco.z[e]),sp:new U(t.x,t.y,t.z),fov:this.rng.range(38,52)},this.pos.copy(this.shot.sp),this.aim.copy(this.shot.sm),this.fresh=!0,!0}return!1}update(e,t=0){let n=this.eco;this.t+=e;let r=this.shot;if(this.fresh=!1,!r||r.t>r.len||!n.alive[r.i]||n.uid[r.i]!==r.uid||r.bad>.8){if(r&&n.uid[r.i]===r.uid&&!n.alive[r.i]&&!r.over)r.over=!0,r.len=Math.min(r.len,r.t+3);else if(!this.next()&&!r)return;r=this.shot}r.t+=e;let i=n.alive[r.i]&&n.uid[r.i]===r.uid,a=i?n.px[r.i]+(n.x[r.i]-n.px[r.i])*t:r.sm.x,o=i?n.py[r.i]+(n.y[r.i]-n.py[r.i])*t:r.sm.y,s=i?n.pz[r.i]+(n.z[r.i]-n.pz[r.i])*t:r.sm.z,c=zf(r.id);r.sm.x+=(a-r.sm.x)*Math.min(1,e*3),r.sm.y+=(o-r.sm.y)*Math.min(1,e*3),r.sm.z+=(s-r.sm.z)*Math.min(1,e*3);let l,u,d,f=r.t/r.len;if(r.kind===`still`||r.kind===`creep`){let e=r.kind===`creep`?.16*f:.02*f;l=r.x+(r.sm.x-r.x)*e,u=r.y,d=r.z+(r.sm.z-r.z)*e}else{let e=1-.1*f,t=.12*(f-.5),n=Math.cos(t),i=Math.sin(t);l=r.sm.x+(r.o[0]*n-r.o[2]*i)*e,d=r.sm.z+(r.o[2]*n+r.o[0]*i)*e,u=r.sm.y+r.o[1]*e}u=Math.min(u,-.9);let p=[0,0,0];for(let e=0;e<2;e++){let e=this.field.dist(l,u,d);e<.5&&(this.field.away(l,u,d,p),l+=p[0]*(.5-e),u+=p[1]*(.5-e),d+=p[2]*(.5-e))}r.sp.lerp({x:l,y:u,z:d},1-Math.exp(-e*1.7)),this.pos.copy(r.sp),this.aim.lerp(r.sm,1-Math.exp(-e*2));let m=this.pos.distanceTo(r.sm);r.bad=(r.bad??0)+(this.field.clear(this.pos.x,this.pos.y,this.pos.z,r.sm.x,r.sm.y+.05,r.sm.z,-.05)&&m<Math.min(6+r.d*3.4,Bf(r.L)*1.5)?-e:e),r.bad=J(r.bad,0,1),this.caption={name:c.name,text:i?`${Of(n.act[r.i])}, ${Math.round(-r.sm.y)} m`:`taken`,kind:c.kind}}},zf=e=>pl[e],Bf=e=>8+e*.55,Q=e=>document.querySelector(e),$=(e,t={},...n)=>{let r=document.createElement(e);for(let e in t)if(e===`on`)for(let e in t.on)r.addEventListener(e,t.on[e]);else e in r?r[e]=t[e]:r.setAttribute(e,t[e]);return r.append(...n.filter(e=>e!=null)),r},Vf=class{constructor(e){this.g=e,this.panel=null,this.queue=[],this.hintT=0,this.last={},Q(`#stay`).onclick=()=>{document.body.classList.add(`upright`)},Q(`#use`).addEventListener(`click`,()=>this.g.press(`use`)),Q(`#tour`).addEventListener(`click`,()=>this.g.press(`tour`)),Q(`#panel`).addEventListener(`pointerdown`,e=>{e.target.id===`panel`&&this.close()})}progress(e,t){Q(`.bar i`).style.width=`${Math.round(e*100)}%`,Q(`#loadtext`).textContent=t}fail(e,t){Q(`#title`).classList.remove(`off`),Q(`#load`).hidden=!1,Q(`#load`).innerHTML=``,Q(`#load`).append($(`b`,{textContent:e}),$(`p`,{textContent:t}))}title(e){Q(`#load`).hidden=!0;let t=Q(`#menu`);t.hidden=!1,t.innerHTML=``,Q(`#title`).classList.remove(`off`);let n=(e,n)=>t.append($(`button`,{type:`button`,textContent:e,on:{click:n}}));e&&n(`Continue, ${Af(e.hour)}`,()=>this.g.enter(!0)),n(e?`Start again`:`Go down`,()=>e?this.confirm(`Start again?`,`The saved world, its journal and its animals will be replaced once you begin.`,`Start again`,()=>this.g.enter(!1)):this.g.enter(!1)),n(e?.tour?`Return to the guided tour`:`Take the guided tour`,()=>e&&!e.tour?this.g.enter(!0,!1,!0):this.g.enter(!!e,!1,!0)),n(`Watch the documentary`,()=>this.g.enter(!!e,!0)),n(`Settings`,()=>this.open(`settings`)),n(`Controls`,()=>this.open(`controls`))}hideTitle(){Q(`#title`).classList.add(`off`),setTimeout(()=>{Q(`#title`).classList.contains(`off`)&&(Q(`#menu`).hidden=!0)},700)}hint(e,t=6){Q(`#hint`).textContent=e,Q(`#hint`).style.opacity=1,this.hintT=t}mode(){let e=this.g,t=e.state===`play`,n=e.input.lastKind===`touch`;Q(`#hud`).hidden=!t,Q(`#touch`).hidden=!(t&&n),Q(`#doc`).hidden=e.state!==`doc`,document.body.classList.toggle(`touch`,n),document.body.classList.toggle(`left`,!!e.prefs.left)}frame(e){let t=this.g,n=t.player,r=this.last,i=(e,t,n)=>{r[e]!==n&&(r[e]=n,Q(t).textContent=n)};if(this.hintT>0&&(this.hintT-=e)<=0&&(Q(`#hint`).style.opacity=0),n.dip!==r.dip&&(r.dip=n.dip,Q(`#dip`).style.opacity=n.dip),t.state===`doc`){let e=t.doc.caption;e&&(i(`dn`,`#doccap b`,e.name),i(`dt`,`#doccap span`,e.text));return}if(this.panel===`map`&&this.drawMap(),t.state!==`play`)return;i(`depth`,`#depth`,String(Math.max(0,Math.round(-t.cam.position.y)))),i(`place`,`#place`,n.room&&!n.room.link?n.room.name:n.mode===`walk`?`Horizon Station`:Vc[t.biome].name);let a=n.mode===`sub`;a!==r.sub&&(r.sub=a,document.body.classList.toggle(`sub`,a)),i(`extra`,`#extra`,a?n.sub.docked?`Descend to leave the cradle`:`${n.sub.speed().toFixed(1)} m/s`:kf(t.eco.hour));let o=n.use();o?.label!==r.use&&(r.use=o?.label,Q(`#use`).hidden=!o,Q(`#uselabel`).textContent=o?.label??``,Q(`#touch .big`).classList.toggle(`ready`,!!o),this.useAge=performance.now()),Q(`#use`).classList.toggle(`faded`,!!o?.quiet&&performance.now()-this.useAge>4e3),i(`uk`,`#usekey`,xf(t.input.keys.use[0]));let s=t.journal.watch,c=s.i>=0&&t.canSee?Math.min(1,s.t/(t.journal.has(`species`,s.id)?2.2:1.1)):0,l=Math.round(113*(1-c));l!==r.off&&(r.off=l,Q(`#dot circle`).style.strokeDashoffset=l);let u=s.i>=0&&t.canSee&&s.t>.25&&t.eco.alive[s.i]?t.journal.has(`species`,s.id)?`${pl[s.id].name}, ${Of(t.eco.act[s.i])}`:`Something new`:``;u!==r.nm&&(r.nm=u,u&&(Q(`#subject`).textContent=u),Q(`#subject`).style.opacity=+!!u);let d=t.tour,f=`${d.on}${d.i}${d.state}${d.begun}${d.over}${t.input.lastKind}${t.input.keys.tour[0]}`;if(f!==r.tour){r.tour=f;let e=Q(`#tour`),n=t.input.lastKind===`touch`,i=xf(t.input.keys.tour[0]),a=d.on&&d.state===`stop`&&d.stop.look;e.hidden=!d.begun||d.over,e.classList.toggle(`wait`,!d.on),document.body.classList.toggle(`tourbar`,!e.hidden),Q(`#tour small`).textContent=d.on?a?`Stop ${d.i+1} of ${d.stops.length}`:`On the way to`:`The tour is waiting at`,Q(`#tour b`).textContent=d.stop.name,Q(`#tour p`).textContent=a?d.stop.text:``,Q(`#tour span`).textContent=d.on?n?`Tap to take the controls`:`${i} to take the controls`:n?`Tap to return to the tour`:`${i} to return to the tour`,Q(`#touch [data-press=tour]`).classList.toggle(`on`,d.on)}if(this.findT=(this.findT??0)-e,t.journal.news.length&&this.findT<0){let e=t.journal.news.shift(),n=Q(`#find`);n.innerHTML=``,n.append($(`small`,{textContent:e.kind===`species`?`New species`:e.kind===`region`?`New region`:e.sub}),$(`b`,{textContent:e.name}),$(`p`,{textContent:e.text})),n.classList.add(`on`),this.findT=6.5,t.sound.play(`find`),t.found(e)}else this.findT<.6&&this.findT>0&&Q(`#find`).classList.remove(`on`)}open(e,...t){let n=Q(`#panel`);this.panel=e,n.hidden=!1,n.innerHTML=``,this[e+`Panel`](n,...t),this.g.input.menuTab=!0,n.querySelector(`.x, button`)?.focus({preventScroll:!0})}close(){if(this.asking){let e=this.asking;this.asking=null,e();return}Q(`#panel`).hidden=!0,Q(`#panel`).innerHTML=``;let e=this.panel;this.panel=null,this.g.panelClosed(e)}sheet(e,t,n){let r=$(`section`,{className:`sheet`+(n?` small`:``),role:`dialog`}),i=$(`header`,{},$(`h2`,{textContent:t}),$(`button`,{type:`button`,className:`x`,textContent:`×`,"aria-label":`Close`,on:{click:()=>this.close()}}));return r.append(i),e.append(r),r}confirm(e,t,n,r){let i=this.panel,a=Q(`#panel`);a.hidden=!1,a.innerHTML=``,this.panel=`confirm`;let o=()=>{a.innerHTML=``,i&&i!==`confirm`?this.open(i):(a.hidden=!0,this.panel=null)};this.asking=o;let s=this.sheet(a,e,!0),c=$(`div`,{className:`body`},$(`p`,{textContent:t,style:`margin-top:0`}),$(`div`,{className:`bar2`},$(`button`,{type:`button`,className:`btn warn`,textContent:n,on:{click:()=>{this.asking=null,a.hidden=!0,a.innerHTML=``,this.panel=null,r()}}}),$(`button`,{type:`button`,className:`btn`,textContent:`Cancel`,on:{click:()=>this.close()}})));s.append(c)}pausePanel(e){let t=this.g,n=this.sheet(e,`Paused`,!0),r=$(`div`,{className:`list`}),i=(e,t)=>r.append($(`button`,{type:`button`,textContent:e,on:{click:t}}));i(`Continue`,()=>this.close());{let e=t.tour,n=e=>()=>{this.close(),e()};i(e.on?`Leave the guided tour`:e.waiting?`Return to the guided tour`:`Guided tour`,n(()=>t.toggleTour())),e.begun&&!e.over&&(e.i<e.stops.length-1&&i(`Skip to ${e.stops[e.i+1].name}`,n(()=>{e.skip(),e.on||t.toggleTour()})),e.i&&i(`Start the tour again`,n(()=>t.toggleTour(!0))))}i(`Journal`,()=>this.open(`journal`)),i(`Map`,()=>this.open(`map`)),i(`Documentary mode`,()=>{this.panel=null,Q(`#panel`).hidden=!0,t.startDoc()}),i(`Settings`,()=>this.open(`settings`)),i(`Controls`,()=>this.open(`controls`)),i(`Save and leave`,()=>{this.panel=null,Q(`#panel`).hidden=!0,t.leave()}),n.append(r)}journalPanel(e,t=`species`){let n=this.g.journal,r=this.sheet(e,`Field journal`),i=Tf.totals,a=$(`div`,{className:`tabs`,role:`tablist`}),o=$(`div`,{className:`body`}),s={species:`Species`,region:`Places`,behaviour:`Behaviour`,relic:`Meridian`,sightings:`Sightings`,photos:`Photographs`},c=(e,t,r)=>{let i=n.found[e][t];if(!i)return $(`div`,{className:`card un`},$(`div`,{className:`none`,textContent:`?`}),$(`div`,{className:`t`},$(`b`,{textContent:r})));let a=n.entry(e,t);return $(`div`,{className:`card`},i.pic?$(`img`,{src:i.pic,alt:a.name,loading:`lazy`}):null,$(`div`,{className:`t`},$(`small`,{textContent:`${a.sub}${i.n>1?`, seen ${i.n} times`:``}`}),$(`b`,{textContent:a.name}),$(`p`,{textContent:a.text}),e===`species`?$(`p`,{textContent:`First seen ${Af(i.hour)}${i.where?`, ${Vc[i.where].name}`:``}. ${this.g.eco.count[t]} alive now.`,style:`color:#8fb0b0`}):null))},l=e=>{[...a.children].forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),o.innerHTML=``,o.scrollTop=0;let t=$(`div`,{className:`cards`});if(e===`species`)t.append(...ml.map(e=>c(`species`,e,`Not yet seen. Try the ${Vc[pl[e].home[0]].name}.`)));else if(e===`region`)t.append(...Object.keys(Gc).map(e=>c(`region`,e,`An unvisited region`)),...Kc.map(e=>c(`place`,e.id,`A landmark not yet found`)));else if(e===`behaviour`)t.append(...Object.keys(Yc).map(e=>c(`behaviour`,e,`Something you have not witnessed`)));else if(e===`relic`)t.append(...qc.map(e=>c(`relic`,e.id,`Left behind, somewhere`)),...Object.keys(Jc).map(e=>c(`log`,e,`Somewhere aboard`)));else if(e===`sightings`){o.append(n.sightings.length?$(`div`,{className:`rows`},...n.sightings.map(e=>$(`div`,{},$(`b`,{textContent:pl[e.id].name}),$(`small`,{textContent:Af(e.hour)}),$(`small`,{textContent:`${Of(e.act)}, ${e.depth} m, ${Vc[e.biome]?.name??``}`})))):$(`p`,{textContent:`Rest your eye on an animal for a moment and it is written down here.`}));return}else{if(!n.photos.length){o.append($(`p`,{textContent:`Press ${xf(this.g.input.keys.photo[0])}, or the camera button, to take a photograph. The last twelve are kept.`}));return}t.append(...n.photos.map((e,t)=>$(`div`,{className:`card`},$(`img`,{src:e.src,alt:`Photograph`}),$(`div`,{className:`t`},$(`b`,{textContent:e.text}),$(`small`,{textContent:Af(e.hour)}),$(`div`,{className:`bar2`,style:`margin-top:8px`},$(`a`,{className:`btn`,href:e.src,download:`abyss-${t+1}.jpg`,textContent:`Save image`,style:`color:inherit;text-decoration:none`}))))))}o.append(t)};for(let e in s){let t=e===`sightings`||e===`photos`?n[e].length:e===`region`?`${n.count(`region`)+n.count(`place`)}/${i.region+i.place}`:e===`relic`?`${n.count(`relic`)+n.count(`log`)}/${i.relic+i.log}`:`${n.count(e)}/${i[e]}`;a.append($(`button`,{type:`button`,role:`tab`,"data-t":e,on:{click:()=>l(e)}},s[e],$(`em`,{textContent:t}))),a.lastChild.dataset.t=e}r.append(a,o),l(t)}mapPanel(e){let t=this.sheet(e,`Horizon Reach`),n=$(`canvas`,{width:660,height:720}),r=this.g,i=Kc.filter(e=>r.journal.has(`place`,e.id));t.append($(`div`,{className:`body`},$(`div`,{id:`mapbox`},n,$(`aside`,{},$(`p`,{style:`margin-top:0`},$(`b`,{textContent:`White`}),` is you, `,$(`b`,{textContent:`amber`}),` is the Petrel. A ring marks the whales. North is up.`),$(`p`,{textContent:`Lighter ground is shallow. The canyon to the south is the way down.`}),$(`p`,{},$(`b`,{textContent:`${i.length} of ${Kc.length} landmarks`}),i.length?`: `+i.map(e=>e.name).join(`, `)+`.`:`. They appear here as triangles once you have found them.`),$(`p`,{id:`maptext`}))))),this.mapc=n,this.mapt=0,this.drawMap()}drawMap(){let e=this.g;if(this.mapt&&e.time-this.mapt<.2&&e.time>=this.mapt)return;this.mapt=e.time||.001,Nf(this.mapc.getContext(`2d`),0,0,660,720,e,{big:!0});let t=e.player.p,n=Math.hypot(t.x,t.z-17),r=Q(`#maptext`);r&&(r.textContent=`You are ${Math.round(n)} m from the docking bay, at ${Math.round(-t.y)} m depth.`)}settingsPanel(e){let t=this.g,n=t.prefs,r=this.sheet(e,`Settings`),i=$(`div`,{className:`set`}),a=(e,t,n)=>{let r=`s`+i.children.length;t.id=r,i.append($(`label`,{htmlFor:r,textContent:e}),t),n&&i.append($(`small`,{textContent:n}))},o=(e,r)=>{n[e]=r,t.applyPrefs(e)},s=(e,t,r,i)=>{let s=$(`select`,{on:{change:()=>o(e,s.value)}},...t.map(([e,t])=>$(`option`,{value:e,textContent:t})));s.value=n[e],a(i,s,r)},c=(e,t,r,i,s)=>{let c=$(`input`,{type:`range`,on:{input:()=>o(e,+c.value)}});c.min=r,c.max=i,c.step=s,c.value=n[e],a(t,c)},l=(e,t,r)=>{let i=$(`input`,{type:`checkbox`,checked:!!n[e],on:{change:()=>o(e,i.checked)}});a(t,i,r)};s(`profile`,[[`Auto`,`Automatic (${t.guess[0]})`],...Object.keys(tu).map(e=>[e,e])],`Changing this reloads the page; your place is saved first.`,`Picture quality`),l(`dynamic`,`Lower the resolution when it is slow`),c(`volume`,`Sound`,0,1,.05),c(`sens`,`Look speed`,.3,2.5,.05),l(`invert`,`Invert up and down`),l(`comfort`,`Steady camera`,`No bobbing, leaning or shaking.`),l(`left`,`Left-handed touch controls`),l(`fps`,`Show frame rate`);let u=$(`input`,{type:`file`,accept:`application/json,.json`,hidden:!0,on:{change:async()=>{let e=u.files[0];e&&t.importSave(await e.text())}}}),d=$(`div`,{className:`bar2`},$(`button`,{type:`button`,className:`btn`,textContent:`Save now`,on:{click:async e=>{let n=e.target;n.textContent=await t.save()?`Saved`:`Could not save`}}}),$(`button`,{type:`button`,className:`btn`,textContent:`Export save`,on:{click:()=>t.exportSave()}}),$(`button`,{type:`button`,className:`btn`,textContent:`Import save`,on:{click:()=>u.click()}}),$(`button`,{type:`button`,className:`btn warn`,textContent:`Reset the world`,on:{click:()=>this.confirm(`Reset the world?`,`This deletes the saved world, journal and photographs on this device. It cannot be undone. Export first if you want to keep them.`,`Delete and restart`,()=>t.reset())}}),u);r.append($(`div`,{className:`body`},i,d,$(`p`,{style:`color:#8fb0b0;font-size:14px;margin-top:22px`,textContent:`Saves stay on this device. Build 9700037. ${t.guess[1]}`})))}controlsPanel(e){let t=this.g,n=this.sheet(e,`Controls`),r=$(`div`,{className:`keys`});r.append($(`h3`,{textContent:`Keyboard and mouse`,style:`margin-top:0`})),r.append($(`span`,{textContent:`Look, steer`}),$(`kbd`,{textContent:`Mouse`}));for(let e in vf){let n=$(`button`,{type:`button`,on:{click:()=>{n.innerHTML=``,n.append($(`kbd`,{textContent:`Press a key`})),t.input.capture=n=>{if(t.input.capture=null,n!==`Escape`||e===`pause`){for(let r in t.input.keys)t.input.keys[r]=t.input.keys[r].filter(t=>t!==n||r===e);t.input.keys[e]=[n,...t.input.keys[e].filter(e=>e!==n)].slice(0,2),t.prefs.keys=t.input.keys,t.applyPrefs(`keys`)}this.open(`controls`)}}}},...(t.input.keys[e].length?t.input.keys[e]:[`none`]).map(e=>$(`kbd`,{textContent:xf(e),style:`margin-left:6px`})));r.append($(`span`,{textContent:vf[e]}),n)}r.append($(`h3`,{textContent:`Touch`}),...[[`Left thumb`,`Move`],[`Right thumb, drag`,`Look, steer`],[`Arrows`,`Ascend, descend`],[`Amber button`,`Interact, board, dock`],[`Double arrow`,`Faster, on or off`]].flatMap(([e,t])=>[$(`span`,{textContent:t}),$(`span`,{textContent:e,style:`color:#9dc4c4`})])),n.append($(`div`,{className:`body`},r,$(`div`,{className:`bar2`},$(`button`,{type:`button`,className:`btn`,textContent:`Restore the original keys`,on:{click:()=>{t.input.keys=structuredClone(_f),t.prefs.keys=null,t.applyPrefs(`keys`),this.open(`controls`)}}}))))}},Hf=`abyss.save/1`,Uf=`abyss-the-world-below`,Wf=()=>new Promise((e,t)=>{let n=indexedDB.open(Uf,1);n.onupgradeneeded=()=>n.result.createObjectStore(`saves`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Gf=async(e,t)=>{let n=await Wf();try{return await new Promise((r,i)=>{let a=n.transaction(`saves`,e),o=t(a.objectStore(`saves`));a.oncomplete=()=>r(o?.result),a.onerror=a.onabort=()=>i(a.error)})}finally{n.close()}},Kf=Promise.resolve(),qf=e=>{let t=Kf.then(e);return Kf=t.catch(()=>{}),t},Jf={write(e){return qf(()=>Gf(`readwrite`,t=>{let n=t.get(`current`);return n.onsuccess=()=>{n.result&&t.put(n.result,`previous`),t.put(e,`current`)},n}))},async read(){return await Gf(`readonly`,e=>e.get(`current`))??null},async previous(){return await Gf(`readonly`,e=>e.get(`previous`))??null},clear(){return qf(()=>Gf(`readwrite`,e=>e.clear()))}};function Yf(e){if(!e||typeof e!=`object`)throw Error(`This is not an ABYSS save file`);if(e.schema!==`abyss.save/1`)throw Error(/^abyss\.save\//.test(e.schema??``)?`This save comes from another version of ABYSS`:`This is not an ABYSS save file`);for(let t of[`player`,`eco`,`journal`])if(!e[t])throw Error(`The save file is incomplete`);return e}function Xf(e){let t=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:`application/json`})),n=document.createElement(`a`);n.href=t,n.download=`abyss-day-${Math.floor((e.eco.start+e.eco.t/60)/24)+1}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}var Zf=`abyss.prefs/1`,Qf={read(){try{return JSON.parse(localStorage.getItem(Zf))??{}}catch{return{}}},write(e){try{localStorage.setItem(Zf,JSON.stringify(e))}catch{}}},$f=class{constructor(e=110){this.max=e,this.i=0,this.born=new Float32Array(e).fill(-1e3),this.age=0,this.debt=0;let t=this.g=new ur;t.setAttribute(`position`,new Yn(new Float32Array(e*3),3)),t.setAttribute(`vel`,new Yn(new Float32Array(e*4),4)),t.setAttribute(`info`,new Yn(new Float32Array(e*4),4));let n=new Ci({uniforms:{...Z,uNow:{value:0},uPx:{value:700}},transparent:!0,depthWrite:!1,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 vel, info; uniform float uNow, uPx; uniform vec2 uCur; varying vec4 vC; varying float vR;
      void main(){ float a=uNow-info.x, t=a/info.y; vR=vel.w; if(t>1.||a<0.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.; vC=vec4(0.); return; }
        float k=1.-exp(-a*1.1); vec3 p=position+vel.xyz*k/1.1; p.xz+=uCur*a*.22; p.y+=.05*a-.012*a*a; float s=info.z*(.35+1.5*sqrt(t)); vec4 v=viewMatrix*vec4(p,1.); float d=-v.z;
        gl_PointSize=min(uPx*s/max(d,.3),uPx*.42); vec3 L=byDepth(p.y)*(uSun*.40+uAmb*.8); vec3 w=p-uSpotP; float l=length(w); L+=uSpotC*smoothstep(uSpotK.x,uSpotK.y,dot(w/max(l,.01),uSpotD))*.35/(1.+l*l*.04);
        vC=vec4(vec3(.40,.35,.26)*L,info.w*smoothstep(0.,.12,t)*(1.-t)*(1.-t)*smoothstep(.5,2.,d)); vec3 T=exp(-max(d-uDry,0.)*uSig); vC.rgb=vC.rgb*T+scatter(normalize(p-uEye),uEye.y)*(1.-T); gl_Position=projectionMatrix*v; }`,fragmentShader:`${Gl} varying vec4 vC; varying float vR; void main(){ vec2 c=gl_PointCoord-.5; float r=dot(c,c)*4.; if(r>1.) discard; float cs=cos(vR), sn=sin(vR); vec2 q=vec2(cs*c.x-sn*c.y,sn*c.x+cs*c.y)*.42+vR*.13; float n=texture2D(uTex,q).r*.75+texture2D(uTex,q*2.7).r*.35; gl_FragColor=vec4(tone(vC.rgb),vC.a*(1.-r)*smoothstep(.22,.78,n)); }`});this.mesh=new Jr(t,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=17,this.u=n.uniforms}puff(e,t,n,r,i,a,o,s,c){let l=this.i++%this.max,u=this.g.attributes;u.position.setXYZ(l,e,t,n),u.vel.setXYZW(l,r,i,a,Math.random()*6.28),u.info.setXYZW(l,this.age,s,o,c);for(let e in u)u[e].needsUpdate=!0;this.last=this.age+s}update(e,t,n,r){this.age+=e,this.u.uNow.value=this.age,this.u.uPx.value=r;let i=()=>Math.random()-.5;for(let r of t){let t=n.height(r.x,r.z),a=r.y-t;if(!(a>r.r*2.2||r.push<.12||n.dist(r.x,t+.3,r.z)<.05))for(this.debt+=e*13*r.push*(1-a/(r.r*2.2));this.debt>1;){--this.debt;let e=Math.random()*6.28,t=r.r*(.3+Math.random()*.7),a=r.x+Math.cos(e)*t,o=r.z+Math.sin(e)*t;this.puff(a,n.height(a,o)+.06,o,Math.cos(e)*r.push*.7+i()*.3,.12+Math.random()*.25*r.push,Math.sin(e)*r.push*.7+i()*.3,(.35+Math.random()*.5)*(.5+r.r*.45),3.5+Math.random()*5,.2+.22*Math.min(1,r.push))}}this.mesh.visible=this.age<(this.last??0)}},ep=class{constructor(e=260){this.max=e,this.i=0,this.t=0;let t=this.g=new ur;for(let[n,r]of[[`position`,3],[`info`,4]]){let i=new Yn(new Float32Array(e*r),r);i.setUsage(Ve),t.setAttribute(n,i)}for(let n=0;n<e;n++)t.attributes.info.setXYZW(n,-99,0,0,0);let n=new Ci({uniforms:{...Z,uNow:{value:0},uPx:{value:700}},transparent:!0,depthWrite:!1,vertexShader:`${Gl.replace(/vec3 tone[\s\S]*$/,``)} attribute vec4 info; uniform float uNow, uPx; uniform vec2 uCur; varying vec4 vC;
      void main(){ float a=uNow-info.x, s=info.y; vec3 p=position; float up=(.22+4.5*sqrt(s))*a*smoothstep(-.3,.5,a); p.y+=up; float w=info.z*6.28; p.x+=sin(a*7.+w)*s*1.6+uCur.x*a*.8; p.z+=cos(a*6.1+w*1.7)*s*1.6+uCur.y*a*.8;
        vec4 v=viewMatrix*vec4(p,1.); float d=length(v.xyz); if(a<0.||a>14.||p.y>-.05||s<=0.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.; vC=vec4(0.); return; }
        s*=1.+up*.03; float px=uPx*s*1.7/max(-v.z,.12); gl_PointSize=clamp(px,1.,uPx*.045); vec3 L=byDepth(p.y)*(uSun*.6+uAmb); vec3 q=p-uSpotP; float l=length(q); L+=uSpotC*smoothstep(uSpotK.x-.05,uSpotK.y,dot(q/max(l,.05),uSpotD))*.35/(1.+l*l*.04);
        vC=vec4(L*uExpo*exp(-d*uSig),smoothstep(.30,1.1,d)*min(px,1.)*smoothstep(0.,.08,a)); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec4 vC; void main(){ vec2 c=gl_PointCoord*2.-1.; float r=length(c); if(r>1.) discard; float rim=smoothstep(.55,.95,r)*(1.-smoothstep(.95,1.,r)), top=smoothstep(.35,.0,length(c-vec2(-.25,-.42))); float a=(rim*(.35+.45*step(c.y,.2))+top*.9+.05)*vC.a; gl_FragColor=vec4(pow(min(vC.rgb*1.5,1.),vec3(.6)),a); }`});this.mesh=new Jr(t,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=18}add(e,t,n,r,i=0){let a=this.i++%this.max,o=this.g.attributes.position,s=this.g.attributes.info;o.setXYZ(a,e,t,n),s.setXYZW(a,this.t+i,r,Math.random(),0),this.lo=Math.min(this.lo??a,a),o.needsUpdate=s.needsUpdate=!0,this.live=this.t+15+i}puff(e,t,n,r=16,i=.06,a=.018,o=1.1){for(let s=0;s<r;s++){let r=Math.random();this.add(e+(Math.random()-.5)*i*2,t+(Math.random()-.5)*i,n+(Math.random()-.5)*i*2,a*(.16+.84*r**3),Math.random()*o)}}update(e,t){this.t+=e,this.t>5e3&&(this.t=0,this.g.attributes.info.array.fill(-99),this.g.attributes.info.needsUpdate=!0),this.mesh.material.uniforms.uNow.value=this.t,this.mesh.material.uniforms.uPx.value=t,this.mesh.visible=this.t<(this.live??0)}},tp={profile:`Auto`,dynamic:!0,volume:.8,sens:1,invert:!1,comfort:!1,left:!1,fps:!1,keys:null},np=new class{constructor(e){this.canvas=e,this.state=`loading`,this.time=0,this.prefs={...tp,...Qf.read()},this.input=new Sf(e,document.getElementById(`touch`)),this.sound=new wf,this.ui=new Vf(this),this.journal=new Tf,this.scale=1,this.slow=0,this.quick=0,this.boardT=0,this.w=new Float32Array(7),this.dir=new U,this.fr=new Hr,this.pm=new Nt,this.saveT=0,this.stats={ms:[]}}async build(){let e=async(e,t)=>{this.ui.progress(e,t),await new Promise(e=>setTimeout(e))},t=performance.now(),n=new URLSearchParams(location.search),r=this.canvas.getContext(`webgl2`,{antialias:!1,powerPreference:`high-performance`,alpha:!1,preserveDrawingBuffer:n.has(`keep`)});if(!r)throw Object.assign(Error(`WebGL 2 is not available`),{friendly:[`This browser cannot show the sea`,`ABYSS needs WebGL 2. Update the browser, or turn on hardware acceleration in its settings, and open the page again.`]});this.guess=nu(r);let i=n.get(`q`)||(this.prefs.profile===`Auto`?this.guess[0]:this.prefs.profile);this.profile=tu[i]?i:this.guess[0];let a=this.q=tu[this.profile];this.renderer=new zc({canvas:this.canvas,context:r}),this.renderer.outputColorSpace=Ie,this.renderer.info.autoReset=!1,this.scene=new gn,this.cam=new ta(62,1,.09,420),this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.input.release(),this.save(),this.ui.hint(`The picture was interrupted. Restoring it.`,30)}),this.canvas.addEventListener(`webglcontextrestored`,()=>{zl(this.q).finally(()=>{this.lost=!1,this.shadowsDue=!0}),this.ui.hint(``,.1)}),await e(.05,`Sounding the sea floor`);let o=Bl(a),s=this.field=new sl,c=dl(s);await e(.22,`Planting the forest`);let l=this.items=ad(s,c),u=this.mats=new Jl(a),d=this.scene,f=[Date.now()&2147483647];await e(.3,`Laying the sand`),await o,d.add(Yl(),Eu(s,u)),await e(.42,`Setting the rocks`),d.add(Du(s,c,u)),await e(.5,`Growing the reef`),this.home=kl(s,c,l),this.flora=new od(l,u,a),d.add(this.flora.group),await e(.6,`Opening Horizon Station`),this.glows=new $l,this.st=Zd(s,u),d.add(this.st.group),this.outGlow=ef.map(e=>this.glows.add(e,[.95,.8,.55],1.7)),this.glows.add([3.8,-9.9,2.6],[1,.25,.1],2.2,1),this.relics=sd(s,u,this.glows),d.add(this.relics.group,this.glows.mesh),this.lampList=[...ef.map(e=>({p:e,c:[1.5,1.25,.85],r:15})),{p:[14,s.height(14,84)+2.86,84],c:[2.6,1.6,.7],r:13},...[[62,384,11],[68,390,15],[75,384,9],[80,396,12],[58,400,8],[90,380,7]].map(([e,t,n])=>({p:[e,s.height(e,t)+n+1.2,t],c:[8,2.4,.7],r:27}))],await e(.7,`Waking the animals`);let p=n.has(`seed`)?+n.get(`seed`):f[0]%1e5;this.eco=new Ol(s,{seed:p,...this.home}),this.life=new Ld(this.eco,s,u,a),this.fry=new zd(l,s,u,a),d.add(this.life.group,this.fry.mesh),await e(.8,`Checking the Petrel`),this.sub=new of(u),d.add(this.sub.group),this.snow=Zl(a.snow),this.shafts=Ql(a.shafts),this.silt=new $f(a.lamps>2?110:50),this.bubbles=new ep,this.scene.add(this.bubbles.mesh),d.add(this.snow,this.shafts,this.silt.mesh),this.player=new cf(s,this.sub),this.tour=new gf(s,this.sub),this.player.extra=(e,t=3)=>{let n=this.relics.list.find(n=>Math.hypot(n.p[0]-e.x,n.p[1]-e.y,n.p[2]-e.z)<t);return n?{id:`relic`,relic:n,label:`Examine the ${n.name.replace(/^(A|The) /,``).toLowerCase()}`}:null},this.chart=jf(s),this.doc=new Rf(this.eco,s,p+5);for(let e of this.st.boards.values())Pf(e.id,e.canvas,this);If(this.sub.canvas,this),this.resize(),addEventListener(`resize`,()=>this.resize()),addEventListener(`orientationchange`,()=>setTimeout(()=>this.resize(),250)),this.wire(),this.applyPrefs(),await e(.86,`Mixing the light`),this.cam.position.set(14,-13,-40),this.cam.lookAt(-4,-17,-14),this.place();let m=[];d.traverse(e=>{e.isMesh&&!e.visible&&(m.push(e),e.visible=!0)}),await this.renderer.compileAsync(d,this.cam);for(let e of m)e.visible=!1;await e(.97,`Letting the light in`),this.player.aim(this.cam,0),this.cam.position.set(14,-13,-40),this.shadowsDue=!0,this.render(),this.loadMs=Math.round(performance.now()-t);let h=null;try{let e=await Jf.read();e&&(Yf(e),h={hour:e.eco.start+e.eco.t/60,tour:!!e.tour?.begun&&!e.tour.over},this.pendingSave=e)}catch{try{let e=await Jf.previous();e&&(Yf(e),h={hour:e.eco.start+e.eco.t/60,tour:!!e.tour?.begun&&!e.tour.over},this.pendingSave=e)}catch{}}this.state=`title`,this.ui.title(h)}wire(){let e=this.input;for(let t of[`use`,`lights`,`camera`,`map`,`journal`,`photo`,`tour`,`pause`])e.on(t,()=>this.press(t));e.on(`unlocked`,()=>{this.state===`play`&&this.pause()}),e.on(`escape`,()=>{this.ui.panel&&this.ui.close()}),e.on(`kind`,()=>this.ui.mode());let t=e=>{this.state===`doc`&&this.docT>.6&&(e.preventDefault?.(),this.stopDoc())};addEventListener(`keydown`,t),this.canvas.addEventListener(`pointerdown`,t),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.state===`play`&&this.pause(),this.save(),this.sound.suspend()):this.sound.resume()}),addEventListener(`pagehide`,()=>this.save())}press(e){if(this.state!==`play`)return;let t=this.player,n=this.sub;if(e===`use`){let e=t.use();e&&t.act(e)}else e===`lights`?(t.mode===`sub`?n.lights=!n.lights:t.lights=!t.lights,this.sound.play(`lamp`)):e===`camera`?(t.mode===`sub`?(t.outside=!t.outside,t.far=null,t.chase.set(1e6,0,0)):t.wantLens=!t.wantLens,this.sound.play(`click`)):e===`photo`?this.shoot=!0:e===`tour`?this.toggleTour():e===`pause`?this.pause():(this.state=`paused`,this.input.setActive(!1),this.ui.open(e),this.ui.mode())}toggleTour(e){let t=this.tour,n=this.player,r=this.sub;if(t.on&&!e)return t.pause(`key`);if(n.busy||this.resting)return this.ui.hint(`In a moment.`,2);if(n.mode===`sub`)return t.start(e);n.behind(()=>{n.mode=`sub`,n.p.copy(r.p),n.v.set(0,0,0),n.roll=n.head=n.nod=0,n.lens=0,n.wantLens=!1,r.wantYaw=r.yaw,r.wantPitch=r.pitch,n.outside=!1,(this.told??={}).sub=1,n.say(`mode`,{mode:`sub`}),n.say(`hatch`),t.start(e)})}tourNews(){let e=xf(this.input.keys.tour[0]),t=this.input.lastKind===`keys`;for(let n of this.tour.news.splice(0))n.type===`start`?(this.ui.hint(n.fresh?`The Petrel drives herself. Look around freely. ${t?`Any driving key gives you the controls; ${e} brings the tour back`:`Move the left thumb to take the controls; tap the tour to bring it back`}.`:`Back to the tour. The Petrel finds the way from here.`,n.fresh?9:5),this.sound.play(`click`)):n.type===`pause`?this.ui.hint(n.why===`lost`?`The Petrel found no way through. Drive to open water and call the tour again.`:`The controls are yours. ${t?`${e}`:`Tap the tour`} to go on with it.`,6):n.type===`end`&&this.ui.hint(`That was the tour. The sea is yours now.`,9),n.type!==`stop`&&(this.saveT=15)}pause(){this.state=`paused`,this.input.setActive(!1),this.ui.open(`pause`),this.ui.mode()}panelClosed(){this.state===`paused`&&this.play()}play(){this.state=`play`,this.input.setActive(!0),this.input.lastKind===`keys`&&this.input.lock(),this.ui.mode()}enter(e,t,n){if(this.sound.start(),this.sound.volume=this.prefs.volume,e&&this.pendingSave)try{this.restore(this.pendingSave)}catch(e){console.warn(e),this.ui.hint(`The save could not be read, so this is a new world.`,8)}this.pendingSave=null,this.ui.hideTitle(),this.shadowsDue=!0,this.input.lastKind===`touch`&&document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation?.lock?.(`landscape`)).catch(()=>{}),t?this.startDoc():(this.play(),n?this.toggleTour(!this.tour.waiting):e||this.ui.hint(`Horizon Station, twenty metres down. The lounge is ahead; the docking bay is behind you.`,9))}startDoc(){this.docFrom=(this.state,`play`),this.state=`doc`,this.docT=0,this.input.setActive(!1),this.doc.shot=null,this.ui.mode()}stopDoc(){this.shadowsDue=!0,this.play()}async leave(){this.tour.pause(),this.tour.news.length=0,await this.save(),this.input.setActive(!1),this.pendingSave=this.snapshot(),this.state=`title`,this.ui.mode(),this.ui.title({hour:this.eco.hour,tour:this.tour.waiting})}applyPrefs(e){let t=this.prefs;this.input.sens=this.input.touchSens=t.sens,this.input.invert=t.invert,t.keys&&(this.input.keys=bf(t.keys)),this.player&&(this.player.comfort=t.comfort),this.sound.volume=t.volume,t.dynamic||(this.scale=1,this.renderer&&this.resize()),e&&(Qf.write(t),this.ui.mode(),e===`profile`&&this.save().then(()=>location.reload()))}snapshot(){return{schema:Hf,when:new Date().toISOString(),player:this.player.save(),eco:this.eco.save(),journal:this.journal.save(),tour:this.tour.save()}}async save(){if(!this.eco||this.state===`title`||this.state===`loading`)return!1;try{return await Jf.write(this.snapshot()),this.saveFailed=!1,!0}catch{return this.saveFailed||(this.saveFailed=!0,this.ui.hint(`This browser will not keep saves. Export one from Settings before you leave.`,9)),!1}}restore(e){Yf(e);let t=this.eco.save(),n=this.player.save(),r=this.journal.save();try{this.eco.load(e.eco),this.player.load(e.player),this.journal.load(e.journal)}catch(e){throw this.eco.load(t),this.player.load(n),this.journal.load(r),e}this.tour.load(e.tour),this.life.uid.fill(-1),this.shadowsDue=!0,this.player.chase.set(1e6,0,0)}exportSave(){Xf(this.snapshot())}async importSave(e){try{let t=Yf(JSON.parse(e));this.restore(t),this.ui.close(),this.ui.hint(`Save loaded.`,4),this.state===`title`?(this.pendingSave=t,this.ui.title({hour:this.eco.hour,tour:this.tour.waiting})):this.save()}catch(e){this.ui.confirm(`That file could not be loaded`,e instanceof SyntaxError?`It is not a save file from ABYSS.`:e.message+`.`,`All right`,()=>{this.state===`paused`&&this.play()})}}async reset(){this.state=`loading`;try{await Jf.clear()}catch{}location.reload()}found(e){e.kind===`species`&&(this.snap=e.id),this.saveT=Math.max(this.saveT,14)}resize(){let e=innerWidth,t=innerHeight,n=this.q;if(!e||!t)return;let r=Math.min(devicePixelRatio||1,n.dpr*1.5),i=Math.min(r,n.height/Math.min(t,e*1.2))*this.scale;this.renderer.setPixelRatio(1),this.renderer.setSize(Math.max(2,Math.round(e*i)),Math.max(2,Math.round(t*i)),!1),this.cam.aspect=e/t,this.px=Math.round(t*i),this.fov(this.cam.fov,!0),this.snow.material.uniforms.uPx.value=this.px}fov(e,t){!t&&Math.abs(this.cam.fov-e)<.02||(this.cam.fov=e,this.cam.updateProjectionMatrix())}frame(e){if(this.lost||this.state===`loading`)return;e=Math.min(e,.1),this.time+=e;let t=this.player,n=this.eco,r=this.state!==`paused`;if(r){let r=this.tour.steer(e,this.input.read(),t);t.touring=this.tour.on,t.update(e,r,this.time),this.tourNews(),document.body.classList.toggle(`tour`,this.tour.on&&this.state===`play`),this.heard(),n.visitors.length=0,this.state===`play`&&(t.mode===`swim`&&n.visitors.push({x:t.p.x,y:t.p.y,z:t.p.z,speed:t.v.length(),r:1.1}),this.sub.docked||n.visitors.push({x:this.sub.p.x,y:this.sub.p.y,z:this.sub.p.z,speed:this.sub.speed(),r:2.3})),this.resting?this.sleep():n.advance(e)}this.sub.update(e,this.time,t.mode===`sub`&&(!t.outside||t.tight));let i=this.filmAir??0;if(this.state===`doc`||this.state===`title`)this.docT=(this.docT??0)+e,this.doc.update(e,J(n.acc/.1)),this.cam.position.copy(this.doc.pos),this.cam.lookAt(this.doc.aim),this.fov(this.doc.shot?.fov??55),this.doc.fresh&&(this.shadowsDue=!0);else{i=t.aim(this.cam,e);let n=this.cam.aspect<1?78:62;this.fov(n*(1-t.lens*.66))}this.cam.updateMatrixWorld(),Z.uDry.value=i,this.place(e),this.cam.getWorldDirection(this.dir),this.canSee=this.state===`play`&&!t.busy;let a=this.field.biomeAt(this.cam.position.x,this.cam.position.z);this.biome=a,this.state===`play`&&r&&(this.canSee&&this.journal.look(e,n,this.field,this.cam.position,this.dir,t.lens,a),this.journal.events(n.events,this.cam.position,this.dir,n.hour,a),this.journal.visit(e,t.p,a,n.hour,t.mode===`walk`));for(let e of n.events){let t=[e.x,e.y,e.z];e.type===`song`?this.sound.play(`song`,t):(e.type===`scatter`||e.type===`strike`)&&Math.hypot(e.x-this.cam.position.x,e.z-this.cam.position.z)<22&&this.sound.play(`rush`,t)}n.events.length=0,this.things(e),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse)),this.life.update(r?e:0,this.cam.position,this.fr);let o=this._th??=[];o.length=0,this.state!==`doc`&&this.state!==`title`&&t.mode!==`walk`&&o.push({x:t.p.x,y:t.p.y,z:t.p.z,r:t.mode===`sub`?3.6:1.3});for(let e of[`shark`,`grouper`,`turtle`])for(let t of(this.big??={})[e]??[])n.alive[t]&&o.push({x:n.x[t],y:n.y[t],z:n.z[t],r:2.4});if(!this.bigT||(this.bigT-=e)<0){this.bigT=5;for(let e of[`shark`,`grouper`,`turtle`,`manta`,`crab`])this.big[e]=n.of(e)}this.fry.update(r?e:0,this.time,this.cam.position,this.fr,o),this.stir(r?e:0),this.render();let s=J(1-Math.hypot(this.cam.position.x-70,this.cam.position.y+163,this.cam.position.z-389)/95);this.sound.update(e,{mode:this.state===`play`?t.mode:`swim2`,depth:-this.cam.position.y,speed:t.v.length(),thrust:this.sub.thrust,lift:this.sub.lift,room:t.room?.id,ear:this.cam.position,yaw:this.cam.rotation.y,vents:s*s,t:this.time,biome:a,whale:this.whaleNear(),pool:t.mode===`walk`?J(1-Math.hypot(t.p.x,t.p.z-17)/12):0,night:1-this.eco.light,busy:t.busy},!r),this.ui.frame(e),this.state===`play`&&(this.saveT+=e)>20&&(this.saveT=0,this.save())}stir(e){let t=this.player,n=this.sub,r=this.eco,i=this._st??=[],a=this.cam.position;if(i.length=0,Z.uPush.value.set(n.p.x,n.p.y,n.p.z,n.docked?0:3.4),!n.docked){let e=Math.hypot(this.sub.v.x,this.sub.v.z);i.push({x:n.p.x+Math.sin(n.yaw)*2.4,y:n.p.y-1.3,z:n.p.z+Math.cos(n.yaw)*2.4,r:1.7,push:Math.min(1.6,Math.abs(n.thrust)*.8+Math.max(0,-n.lift)*.9+e*.12)})}t.mode===`swim`&&i.push({x:t.p.x,y:t.p.y-.5,z:t.p.z,r:.75,push:Math.min(.9,t.v.length()*.35)});for(let e of[`turtle`,`grouper`,`manta`,`crab`])for(let t of this.big?.[e]??[])r.alive[t]&&Math.hypot(r.x[t]-a.x,r.z[t]-a.z)<26&&i.push({x:r.x[t],y:r.y[t],z:r.z[t],r:e===`crab`?.16:e===`manta`?1.2:.55,push:Math.min(.7,Math.hypot(r.vx[t],r.vy[t],r.vz[t])*.55)});this.silt.update(e,i,this.field,this.px),this.breathe(e)}whaleNear(){let e=0,t=this.cam.position;(!this.whales||(this.wt=(this.wt??0)-1)<0)&&(this.wt=200,this.whales=this.eco.of(`whale`));for(let n of this.whales)this.eco.alive[n]&&(e=Math.max(e,J(1-(Math.hypot(this.eco.x[n]-t.x,this.eco.y[n]-t.y,this.eco.z[n]-t.z)-8)/45)));return e}breathe(e){let t=this.player,n=this.sub,r=this.br??={t:0,hard:0,out:!0,tank:0},i=this.bubbles,a=t.eye;if(r.hard+=(Math.min(1,t.v.length()/2.6)-r.hard)*Math.min(1,e*.12),t.mode===`swim`&&this.state===`play`){let t=5.6-2.4*r.hard;if(r.t+=e/t,r.t>1&&(--r.t,r.out=!0,this.sound.play(`inhale`,null,r.hard)),r.out&&r.t>.42){r.out=!1;let e=this.dir;i.puff(a.x+e.x*.3,a.y-.26,a.z+e.z*.3,26,.09,.022,1.3),this.sound.play(`exhale`,null,r.hard)}}else r.t=.6;if(!n.docked){let t=Math.max(0,n.lift);for(r.tank+=t*e*9;r.tank>1;){--r.tank;let e=Math.random()<.5?-1:1;i.puff(n.p.x+Math.cos(n.yaw)*e*1.2,n.p.y-.9,n.p.z-Math.sin(n.yaw)*e*1.2,2,.12,.03,.2)}}i.update(e,this.px)}heard(){for(let e of this.player.events){let t=this.sound,n=e.type;if(n===`step`)t.play(`step`);else if(n===`bump`)t.play(`bump`,null,Math.min(1,e.k*.3));else if([`hatch`,`splash`,`surface`,`airlock`].includes(n))t.play(n);else if(n===`docked`||n===`undock`)t.play(`dock`),this.saveT=15;else if(n===`blocked`)this.ui.hint(`No room to open the hatch here.`,4);else if(n===`mode`){this.shadowsDue=!0;let t=this.input.lastKind===`keys`,n=!this.told?.[e.mode];(this.told??={})[e.mode]=1,n&&e.mode===`sub`&&this.ui.hint(t?`Hold Ctrl to sink out of the cradle. W ahead, mouse to steer, Space to rise, F lights, V outside view.`:`Hold the down arrow to sink out of the cradle. Left thumb for power, right thumb to steer.`,11),n&&e.mode===`swim`&&this.ui.hint(t?`You swim where you look. Space up, Ctrl down, Shift faster, V long lens.`:`You swim where you look. Double arrow for faster.`,8)}else n===`use`&&this.useThing(e)}this.player.events.length=0}useThing({id:e,u:t}){if(e===`relic`){this.journal.add(`relic`,t.relic.id,this.eco.hour,this.biome)||this.ui.hint(t.relic.text,9);return}if(e.startsWith(`log:`)){this.journal.add(`log`,e,this.eco.hour,`station`)||this.ui.hint(this.journal.entry(`log`,e).text,9);return}e===`journal`||e===`map`?this.press(e):e===`watch`?this.player.wantLens=!this.player.wantLens:e===`documentary`?(this.player.wantLens=!1,this.startDoc()):e===`rest`&&(this.resting={until:this.eco.hour+(this.eco.light>.5?(21-this.eco.clock+24)%24:(8-this.eco.clock+24)%24)},this.player.behind(()=>{},.5),this.ui.hint(`Resting. The sea goes on without you.`,60))}sleep(){let e=performance.now(),t=this.resting,n=this.player;if(n.pending){if(!n.pending.done)return;n.pending.t=n.pending.time,n.dip=1}for(;this.eco.hour<t.until&&performance.now()-e<24;)this.eco.step();this.eco.hour>=t.until&&(this.resting=null,this.ui.hint(this.eco.light>.5?`Morning. The light is back.`:`Night. Other things are awake.`,5),this.life.uid.fill(-1),this.shadowsDue=!0)}place(e=1){let t=this.cam.position,n=this.player,r=this.sub;Z.uEye.value.copy(t),Z.uTime.value=this.time%3600,this.field.biome(t.x,t.z,this.w),su(this.w,e>=1||this.shadowsDue?1:1-Math.exp(-e*.9),this.eco.light,nl(t.x*.017+this.eco.t*.0011,t.z*.017-this.eco.t*8e-4,207)*1.2+(t.y<this.field.height(t.x,t.z)+3?.25:0));let i=this.field.current(t.x,t.y,t.z,this.eco.t,this._cur??=[0,0,0]);Z.uCur.value.set(i[0],i[2]),this.snow.material.uniforms.uDrift.value.x+=i[0]*(e<1?e:0),this.snow.material.uniforms.uDrift.value.z+=i[2]*(e<1?e:0),this.snow.material.uniforms.uDrift.value.y-=.03*(e<1?e:0),this.snow.material.uniforms.uGlow.value=J((-t.y-45)/50)*.5,this.shafts.material.uniforms.uGain.value=this.eco.light,this.shafts.visible=t.y>-58&&this.eco.light>.05;let a=!r.docked&&r.lights,o=n.mode===`swim`&&n.lights&&this.state===`play`,s=Z.uSpotP.value,c=Z.uSpotD.value;o?(s.copy(n.eye),c.set(0,0,-1).applyQuaternion(this.cam.quaternion),Z.uSpotC.value.setRGB(2.6,2.5,2.2),Z.uSpotK.value.set(.9,.985)):a?(s.set(0,.9,-1.5).applyMatrix4(r.group.matrixWorld),c.set(0,-.09,-1).transformDirection(r.group.matrixWorld),Z.uSpotC.value.setRGB(9.5,9.1,8),Z.uSpotK.value.set(.84,.965)):Z.uSpotC.value.setRGB(0,0,0);for(let e of r.beams)e.visible=a&&(n.mode!==`sub`||n.outside&&!n.tight);for(let e of r.beams)e.material.uniforms.uGain.value=.28+.72*J((-r.p.y-15)/50+(1-this.eco.light)*.7);let l=this.eco.clock;Z.uRoom.value=.78+.2*J((l-16.5)/2)*J((23.5-l)/1.5)-.22*(l>23||l<6)*J(Math.min(Math.abs(l-23),Math.abs(l-6))+(l>23||l<6?.2:0));let u=this.lampList,d=this.q.lamps;for(let e of u)e.d=Math.hypot(e.p[0]-t.x,e.p[1]-t.y,e.p[2]-t.z)-e.r;u.sort((e,t)=>e.d-t.d);let f=.35+.65*(1-this.eco.light);for(let e=0;e<d;e++){let t=u[e],n=J(-(t.d-(u[d]?.d??99))/4)*J((90-t.d)/20)*(t.r===15?f:1);Z.uLampP.value[e].set(...t.p,t.r),Z.uLampC.value[e].setRGB(t.c[0]*n,t.c[1]*n,t.c[2]*n)}}things(e){let t=this.player,n=this.cam.position,r=t.mode===`walk`&&this.state!==`doc`&&this.state!==`title`,i=Math.hypot(n.x,n.z-5);this.st.group.visible=i<175,this.st.inner.visible=i<85,this.st.glass.visible=i<70;for(let e of this.st.screens)e.visible=i<40;this.relics.group.visible=!0;for(let n of this.st.doors){let a=r&&Math.hypot(n.x-t.p.x,n.z-t.p.z)<2.3,o=n.want;n.want=+!!a,n.want!==o&&o!==void 0&&this.state===`play`&&this.sound.play(`door`,[n.x,-19,n.z]),n.open+=(n.want-n.open)*Math.min(1,e*6);for(let e of n.leaves){let t=e.userData.s*(n.w/4+n.open*n.w*.47);e.position.set(n.x+n.dx*t,-20,n.z+n.dz*t),e.visible=i<60}}if(this.boardT+=e,r&&this.boardT>.45){this.boardT=0;let e=[...this.st.screens].filter(e=>e.position.distanceTo(n)<14),t=[...new Set(e.map(e=>{for(let t of this.st.boards.values())if(t.mat===e.material)return t.id}))];if(t.length){this.bi=((this.bi??0)+1)%t.length;let e=this.st.boards.get(t[this.bi]);Pf(e.id,e.canvas,this),e.tex.needsUpdate=!0}}t.mode===`sub`&&!t.outside&&this.boardT>.2&&(this.boardT=0,If(this.sub.canvas,this),this.sub.tex.needsUpdate=!0)}render(){let e=this.renderer,t=this.cam;if(e.info.reset(),this.mats.shadow){let n=this.q.shadowReach,r=this.mats.center;(this.shadowsDue||Math.hypot(t.position.x-r.x,t.position.z-r.z)>n*.22)&&(this.flora.fill(t.position,null),this.flora.last.x=1e9,this.mats.drawShadows(e,this.scene,t.position,!0))}if(this.shadowsDue=!1,t.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.flora.update(t,this.fr),e.setRenderTarget(null),e.render(this.scene,t),this.shoot||this.snap){let e=this.shoot,t=e?640:256,n=e?360:144,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=this.canvas,a=e?1:.55,o=Math.min(i.width/t,i.height/n)*a;r.getContext(`2d`).drawImage(i,(i.width-t*o)/2,(i.height-n*o)/2,t*o,n*o,0,0,t,n);let s=r.toDataURL(`image/jpeg`,e?.82:.7);if(e){let e=this.journal.watch.i,t=e>=0?ml[this.eco.sp[e]]:null;this.journal.photos.unshift({src:s,hour:this.eco.hour,text:t&&this.journal.has(`species`,t)?pl[t].name:this.player.room?.name??this.ui.last.place??`The sea`}),this.journal.photos.length=Math.min(this.journal.photos.length,12),this.sound.play(`shutter`);let n=document.createElement(`div`);n.className=`photo`,document.body.append(n),n.animate([{opacity:.7},{opacity:0}],350).onfinish=()=>n.remove(),this.ui.hint(`Photograph kept in the journal.`,2.5)}else this.journal.found.species[this.snap]&&(this.journal.found.species[this.snap].pic=s);this.shoot=!1,this.snap=null}}tune(e){!this.prefs.dynamic||this.state===`loading`||document.hidden||e>.25||(this.avg=(this.avg??.02)+(e-(this.avg??.02))*.06,this.tuneT=(this.tuneT??0)+e,this.avg>1/33?(this.slow+=e,this.quick=0):this.avg<1/52?(this.quick+=e,this.slow=0):this.slow=this.quick=0,this.slow>1.5&&this.scale>.56?(this.ceil=this.scale,this.ceilT=this.tuneT,this.scale=Math.max(.55,this.scale*.88),this.slow=0,this.resize()):this.quick>5&&this.scale<1&&(this.scale*1.09<(this.ceil??9)||this.tuneT-this.ceilT>60)&&(this.scale=Math.min(1,this.scale*1.09),this.quick=0,this.resize()))}run(){let e=performance.now(),t=document.createElement(`div`);t.style.cssText=`position:fixed;right:8px;bottom:6px;font:13px monospace;color:#9fe;pointer-events:none`,document.body.append(t);let n=0,r=0,i=a=>{requestAnimationFrame(i);let o=(a-e)/1e3;if(e=a,this.manual)return;let s=this.stats.ms;s.length<2e4&&s.push(o*1e3),this.frame(o),this.tune(o),n++,r+=o,r>.5&&(t.textContent=this.prefs.fps?`${Math.round(n/r)} fps  ${this.renderer.domElement.width}x${this.renderer.domElement.height}  ${this.profile}`:``,n=r=0)};requestAnimationFrame(i)}}(document.getElementById(`view`));window.game=np,np.build().then(()=>{new URLSearchParams(location.search).has(`manual`)||np.run(),window.ready=np.loadMs}).catch(e=>{console.error(e);let[t,n]=e.friendly??[`The dive could not start`,`Something went wrong while the sea was being prepared. Reload the page; if it happens again, choose the Mobile picture quality in Settings.`];np.ui.fail(t,n),window.failed=e.message});